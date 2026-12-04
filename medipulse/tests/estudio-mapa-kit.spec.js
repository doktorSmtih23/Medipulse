// Mapa de conceptos centrales (js/estudio-mapa.js) y Kit de repaso (js/estudio-kit.js): dos piezas nuevas del
// método de Sesión de estudio inspiradas en los prompts de NotebookLM para aprender un tema. El mapa se probó con
// respuestas simuladas, no con IA real; el kit no usa IA.
const { test, expect } = require("@playwright/test");
const { abrirOpciones, vigilarErrores, simularIA, abrirConClave, subirPdf, sinDesborde } = require("./ayudas");

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

test("Mapa de conceptos: aparece antes del pre-test en la sesión 1 con documento y clave; descarta el concepto sin cita verificable", async ({ page }) => {
  errores = vigilarErrores(page);
  await abrirConClave(page); await subirPdf(page);
  const frase = await page.evaluate(() => recCache[cur().id].pages[0].replace(/\s+/g, " ").slice(0, 120).trim());
  const pet = await simularIA(page, b => b.tools[0].name === "report_mapa" ? {tool: "report_mapa", input: {conceptos: [
      {nombre: "Idea base", explicacion: "Explicación sencilla", importancia: "Cambia la conducta", relaciona: ["Otra idea"], error_tipico: "Confundir X con Y", ejemplo: "Un caso real", page: 1, cita: frase},
      {nombre: "Sin respaldo", explicacion: "e", importancia: "i", relaciona: [], error_tipico: "e", ejemplo: "", page: 1, cita: "Esta frase no está en ninguna página del documento de prueba"}]}}
    : {json: {}});
  await page.click("nav [data-go=estudio]");
  await page.selectOption("#estDoc", await page.evaluate(() => S.sources.at(-1).id));
  await abrirOpciones(page); await page.uncheck("#estGuiaIA"); await page.uncheck("#estPreIA");
  await page.click("#estGo");
  await expect.poll(() => page.evaluate(() => S.estudio.actual && S.estudio.actual.paso), {timeout: 20000}).toBe("mapa");
  await expect(page.locator("#estBox")).toContainText("Idea base");
  await expect(page.locator("#estBox")).toContainText("Confundir X con Y");
  await expect(page.locator("#estBox")).not.toContainText("Sin respaldo");   // sin cita verificable, se descarta
  expect(await sinDesborde(page)).toBe(true);
  await page.click("#estMapaGo");
  await expect.poll(() => page.evaluate(() => S.estudio.actual.paso)).toBe("antes");
  // ya visto: no vuelve a aparecer si se revisita la pantalla
  await page.click("nav [data-go=hoy]"); await page.click("nav [data-go=estudio]");
  expect(await page.evaluate(() => S.estudio.actual.paso)).toBe("antes");
});

test("Sin documento, o desde la sesión 2 de un plan, no se genera el mapa", async ({ page }) => {
  errores = vigilarErrores(page);
  await page.goto("/");
  const r = await page.evaluate(async () => [await estGenMapa({src: null}), estMapaAplica({src: "x"}, {k: 1, n: 3})]);
  expect(r).toEqual([false, false]);
});

test("Kit de repaso: hoja de una página, errores típicos con trap/pearl, preguntas por dificultad y plan de 7 días", async ({ page }) => {
  errores = vigilarErrores(page);
  await page.goto("/");
  await page.evaluate(() => {
    S.userH.push({id: "ku1", specialty: "Urología", title: "Litiasis urinaria", thresholds: [{label: "Estudio inicial", val: "TC de abdomen sin contraste"}], trap: "No pedir TC si la ecografía sale normal."});
    S.srs["hku1"] = {b: 1, due: Date.now() + 2 * 864e5, n: 1, ok: 1, last: 2};
    save();
  });
  await page.click("nav [data-go=estudio]");
  await page.fill("#estTema", "Litiasis urinaria");
  await page.click("#estGo");
  const nPre = await page.evaluate(() => S.estudio.actual.pre.ids.length);
  expect(nPre).toBeGreaterThan(0);   // el banco incluido trae casos de litiasis
  await page.evaluate(() => {
    const a = S.estudio.actual;
    a.pre.ids.forEach(id => { const q = (a.pre.ia && a.pre.ia[id]) || qById(id); a.pre.resp[id] = (q.correct + 1) % 4; });   // todas mal, a propósito
    save(); renderEstudio();
  });
  await page.click("#estLeer");
  await page.evaluate(() => { S.estudio.actual.fase.ini -= 3600000; estTic(); });
  await page.fill("#estRec", "1. Dato recordado en esta sesión");
  await page.click("#estComp");
  await page.click("#estCerrar");
  await expect(page.locator("#estKit")).toBeVisible();
  await expect(page.locator("#estKit")).toContainText("Litiasis urinaria");
  await expect(page.locator("#estKit")).toContainText("TC de abdomen sin contraste");
  await expect(page.locator("#estKit")).toContainText("No pedir TC si la ecografía sale normal");
  await expect(page.locator("#estKit")).toContainText("Dato recordado en esta sesión");
  await expect(page.locator("#estKit")).toContainText("Errores típicos y cómo corregirlos");
  await expect(page.locator("#estKit")).toContainText("Preguntas de repaso");
  await expect(page.locator("#estKit")).toContainText("Plan de repaso");
  await expect(page.locator("#estKit")).toContainText("próximos 7 días");
  expect(await sinDesborde(page)).toBe(true);
});

test("Sin kit de repaso cuando aún falta una sesión del plan", async ({ page }) => {
  errores = vigilarErrores(page);
  await page.goto("/");
  const r = await page.evaluate(() => estEsFinalDeTema({plan: {k: 0, n: 3}}));
  expect(r).toBe(false);
  const r2 = await page.evaluate(() => estEsFinalDeTema({plan: {k: 2, n: 3}}));
  expect(r2).toBe(true);
});
