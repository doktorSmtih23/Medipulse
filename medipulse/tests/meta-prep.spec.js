const { test, expect } = require("@playwright/test");
const { vigilarErrores } = require("./ayudas");

let errores;
test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await page.goto("/"); });
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

test.describe("Meta de preparación: conteo de casos nuevos", () => {
  test("empieza en 0 y solo sube la primera vez que se responde cada caso, no en repasos", async ({ page }) => {
    const r = await page.evaluate(() => {
      const inicial = Object.keys(S.casosMeta).length;
      const q = QUESTIONS[0];
      const k1 = "q" + q.id;
      grade(k1, 2); contarCaso(q.specialty, true, S.srs[k1].n === 1 ? k1 : null);
      const trasPrimera = Object.keys(S.casosMeta).length;
      grade(k1, 2); contarCaso(q.specialty, true, S.srs[k1].n === 1 ? k1 : null);
      const trasRepaso = Object.keys(S.casosMeta).length;
      const q2 = QUESTIONS[1], k2 = "q" + q2.id;
      grade(k2, 0); contarCaso(q2.specialty, false, S.srs[k2].n === 1 ? k2 : null);
      const trasOtroCaso = Object.keys(S.casosMeta).length;
      return { inicial, trasPrimera, trasRepaso, trasOtroCaso };
    });
    expect(r.inicial).toBe(0);
    expect(r.trasPrimera).toBe(1);
    expect(r.trasRepaso).toBe(1);
    expect(r.trasOtroCaso).toBe(2);
  });

  test("no cuenta como nuevo un caso que ya tenía repaso antes (no retroactivo)", async ({ page }) => {
    const r = await page.evaluate(() => {
      const q = QUESTIONS[0], k = "q" + q.id;
      S.srs[k] = {b: 1, due: 0, n: 3, ok: 2};   // ya respondido antes de activar la meta
      grade(k, 2); contarCaso(q.specialty, true, S.srs[k].n === 1 ? k : null);
      return Object.keys(S.casosMeta).length;
    });
    expect(r).toBe(0);
  });

  test("«Borrar progreso» también reinicia el contador de casos nuevos", async ({ page }) => {
    await page.click("nav [data-go=prog]");
    await page.evaluate(() => {
      const q = QUESTIONS[0], k = "q" + q.id;
      grade(k, 2); contarCaso(q.specialty, true, S.srs[k].n === 1 ? k : null); save();
    });
    await page.click("#resetBtn");
    const r = await page.evaluate(() => Object.keys(S.casosMeta).length);
    expect(r).toBe(0);
  });
});

test.describe("Meta de preparación: fusión entre dispositivos", () => {
  test("sincFusionar combina los casos nuevos de ambos dispositivos (unión de claves)", async ({ page }) => {
    const r = await page.evaluate(() => {
      const loc = {casosMeta: {q1: 1000, q2: 1000}};
      const rem = {casosMeta: {q3: 2000}};
      return Object.keys(sincFusionar(loc, rem, {}).casosMeta).sort();
    });
    expect(r).toEqual(["q1", "q2", "q3"]);
  });

  test("si los dos dispositivos marcan el MISMO caso como nuevo antes de sincronizar entre sí, no se duplica", async ({ page }) => {
    const r = await page.evaluate(() => {
      const loc = {casosMeta: {q7: 1000}};   // el iPad lo respondió primero por su cuenta
      const rem = {casosMeta: {q7: 1500}};   // el celular también, sin haber sincronizado con el iPad todavía
      return Object.keys(sincFusionar(loc, rem, {}).casosMeta);
    });
    expect(r).toEqual(["q7"]);
  });

  test("fusionar no borra los casos nuevos que un lado ya tenía y el otro no menciona", async ({ page }) => {
    const r = await page.evaluate(() => {
      const loc = {casosMeta: {q1: 1000}};
      const rem = {};   // dispositivo que nunca tocó esta meta (versión vieja, o sin casos nuevos todavía)
      return Object.keys(sincFusionar(loc, rem, {}).casosMeta);
    });
    expect(r).toEqual(["q1"]);
  });
});

test.describe("Meta de preparación: tarjeta en Progreso", () => {
  test("muestra el conteo y la meta de 3500/7000, y sube al responder un caso nuevo", async ({ page }) => {
    await page.click("nav [data-go=prog]");
    await expect(page.locator("#metaPrepCard")).toContainText("0");
    await expect(page.locator("#metaPrepCard")).toContainText("3500");
    await expect(page.locator("#metaPrepCard")).toContainText("7000");
    await page.evaluate(() => {
      const q = QUESTIONS[0], k = "q" + q.id;
      grade(k, 2); contarCaso(q.specialty, true, S.srs[k].n === 1 ? k : null); save(); renderProg();
    });
    await expect(page.locator("#metaPrepCard")).toContainText("1");
  });
});
