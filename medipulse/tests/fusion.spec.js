const { test, expect } = require("@playwright/test");

// sincFusionar (js/fusion.js) combina S entre dos dispositivos cada vez que hay un conflicto de
// sincronización. S.log (minutos, casos, aciertos por día) no debe duplicarse si el mismo estado ya
// fusionado antes vuelve a fusionarse: eso es justo lo que pasa cuando dos dispositivos sincronizan
// varias veces en la semana sin generar actividad nueva real entre medio.
test.describe("Fusión entre dispositivos: S.log no se infla", () => {
  test("fusionar el mismo log consigo mismo no duplica minutos ni casos (idempotencia)", async ({ page }) => {
    await page.goto("/");
    const r = await page.evaluate(() => {
      const k = todayKey();
      const merged = Object.assign({}, S, {log: {[k]: {sec: 600, q: 8, ok: 6, c: 1, esp: {"Cirugía": [8, 6]}}}});
      // Como si ambos lados llegaran ya con el mismo estado fusionado antes (sin actividad nueva real).
      return sincFusionar(merged, merged).log[k];
    });
    expect(r.q).toBe(8);
    expect(r.sec).toBe(600);
    expect(r.ok).toBe(6);
    expect(r.c).toBe(1);
    expect(r.esp["Cirugía"]).toEqual([8, 6]);
  });

  test("un día con actividad real distinta en cada lado se combina sin perder lo más alto", async ({ page }) => {
    await page.goto("/");
    const r = await page.evaluate(() => {
      const k = todayKey();
      const loc = Object.assign({}, S, {log: {[k]: {sec: 300, q: 5, ok: 4, c: 0, esp: {"Pediatría": [5, 4]}}}});
      const rem = Object.assign({}, S, {log: {[k]: {sec: 700, q: 3, ok: 1, c: 2, esp: {"Pediatría": [3, 1]}}}});
      return sincFusionar(loc, rem).log[k];
    });
    expect(r.sec).toBe(700);
    expect(r.q).toBe(5);
    expect(r.ok).toBe(4);
    expect(r.c).toBe(2);
    expect(r.esp["Pediatría"]).toEqual([5, 4]);
  });
});
