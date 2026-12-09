// Sprint de fichas (js/sprint-fichas.js): selección de umbral y distractores reales del banco,
// tarjeta de enseñanza para lo nuevo, pregunta de opción múltiple para lo ya visto.
const { test, expect } = require("@playwright/test");
const { vigilarErrores } = require("./ayudas");

let errores;
test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await page.goto("/"); });
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

test("elige 3 distractores reales de otra ficha con la misma etiqueta", async ({ page }) => {
  const r = await page.evaluate(() => {
    HYS.push(
      {id: "sp1", specialty: "Medicina Interna", title: "A", thresholds: [{label: "Umbral X", val: "100"}]},
      {id: "sp2", specialty: "Medicina Interna", title: "B", thresholds: [{label: "Umbral X", val: "200"}]},
      {id: "sp3", specialty: "Medicina Interna", title: "C", thresholds: [{label: "Umbral X", val: "300"}]},
      {id: "sp4", specialty: "Medicina Interna", title: "D", thresholds: [{label: "Umbral X", val: "400"}]});
    return hyPreguntaSprint(HYS.find(h => h.id === "sp1"));
  });
  expect(r.idx).toBe(0);
  expect(r.distractores.sort()).toEqual(["200", "300", "400"]);
});

test("sin candidatos reales comparables en todo el banco, no genera pregunta (null)", async ({ page }) => {
  const r = await page.evaluate(() => {
    // Se reemplaza HYS entero (no se agrega a él): con el banco real cargado siempre hay >=3
    // valores en alguna otra ficha, así que el último recurso ("todo el banco") nunca da null.
    HYS = [{id: "sp5", specialty: "Medicina Interna", title: "Única", thresholds: [{label: "Umbral único e irrepetible", val: "42"}]}];
    return hyPreguntaSprint(HYS[0]);
  });
  expect(r).toBeNull();
});

test("ficha con un solo umbral: igual genera pregunta sobre ese umbral", async ({ page }) => {
  const r = await page.evaluate(() => {
    HYS.push(
      {id: "sp6", specialty: "Cirugía", title: "Único umbral", thresholds: [{label: "Umbral Y", val: "7"}]},
      {id: "sp7", specialty: "Cirugía", title: "Otra", thresholds: [{label: "Umbral Y", val: "8"}, {label: "Umbral Y", val: "9"}, {label: "Umbral Y", val: "10"}]});
    return hyPreguntaSprint(HYS.find(h => h.id === "sp6"));
  });
  expect(r.idx).toBe(0);
  expect(r.distractores.sort()).toEqual(["10", "8", "9"]);
});

test("ficha nueva: tarjeta de enseñanza con bandera roja y trampa, sin autocalificación", async ({ page }) => {
  await page.evaluate(() => startSession({label: "Prueba", tag: "norm", stages: [{name: "Uno", items: [{t: "h", id: "hy1"}]}]}));
  await expect(page.locator("#flipBtn")).toHaveCount(0);
  await expect(page.locator("#sessBody")).toContainText(await page.evaluate(() => hyById("hy1").title));
  await page.click("#entendidoBtn");
  expect(await page.evaluate(() => !!S.srs["hhy1"])).toBe(true);
  expect(await page.evaluate(() => S.srs["hhy1"].n)).toBe(0);   // "Entendido" no cuenta como acierto
});
