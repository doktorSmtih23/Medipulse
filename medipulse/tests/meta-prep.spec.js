const { test, expect } = require("@playwright/test");
const { vigilarErrores } = require("./ayudas");

let errores;
test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await page.goto("/"); });
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

test.describe("Meta de preparación: conteo de casos nuevos", () => {
  test("empieza en 0 y solo sube la primera vez que se responde cada caso, no en repasos", async ({ page }) => {
    const r = await page.evaluate(() => {
      const inicial = S.casosNuevos;
      const q = QUESTIONS[0];
      grade("q" + q.id, 2); contarCaso(q.specialty, true, S.srs["q" + q.id].n === 1);
      const trasPrimera = S.casosNuevos;
      grade("q" + q.id, 2); contarCaso(q.specialty, true, S.srs["q" + q.id].n === 1);
      const trasRepaso = S.casosNuevos;
      const q2 = QUESTIONS[1];
      grade("q" + q2.id, 0); contarCaso(q2.specialty, false, S.srs["q" + q2.id].n === 1);
      const trasOtroCaso = S.casosNuevos;
      return { inicial, trasPrimera, trasRepaso, trasOtroCaso };
    });
    expect(r.inicial).toBe(0);
    expect(r.trasPrimera).toBe(1);
    expect(r.trasRepaso).toBe(1);
    expect(r.trasOtroCaso).toBe(2);
  });

  test("no cuenta como nuevo un caso que ya tenía repaso antes (no retroactivo)", async ({ page }) => {
    const r = await page.evaluate(() => {
      const q = QUESTIONS[0];
      S.srs["q" + q.id] = {b: 1, due: 0, n: 3, ok: 2};   // ya respondido antes de activar la meta
      grade("q" + q.id, 2); contarCaso(q.specialty, true, S.srs["q" + q.id].n === 1);
      return S.casosNuevos;
    });
    expect(r).toBe(0);
  });

  test("«Borrar progreso» también reinicia el contador de casos nuevos", async ({ page }) => {
    await page.click("nav [data-go=prog]");
    await page.evaluate(() => {
      const q = QUESTIONS[0];
      grade("q" + q.id, 2); contarCaso(q.specialty, true, S.srs["q" + q.id].n === 1); save();
    });
    await page.click("#resetBtn");
    const r = await page.evaluate(() => S.casosNuevos);
    expect(r).toBe(0);
  });
});

test.describe("Meta de preparación: tarjeta en Progreso", () => {
  test("muestra el conteo y la meta de 3500/7000, y sube al responder un caso nuevo", async ({ page }) => {
    await page.click("nav [data-go=prog]");
    await expect(page.locator("#metaPrepCard")).toContainText("0");
    await expect(page.locator("#metaPrepCard")).toContainText("3500");
    await expect(page.locator("#metaPrepCard")).toContainText("7000");
    await page.evaluate(() => {
      const q = QUESTIONS[0];
      grade("q" + q.id, 2); contarCaso(q.specialty, true, S.srs["q" + q.id].n === 1); save(); renderProg();
    });
    await expect(page.locator("#metaPrepCard")).toContainText("1");
  });
});
