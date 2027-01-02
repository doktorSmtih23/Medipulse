// Hoy (diarias.js): «Las 10 de hoy» (primero los casos nuevos del lote, fijas durante el día) y el simulacro
// semanal de 70 con la mezcla del examen (7 de conducta, 2 de diagnóstico, 1 de datos).
const { test, expect } = require("@playwright/test");
const { vigilarErrores, sinDesborde } = require("./ayudas");

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));
test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await page.goto("/"); });

// Marca como lote de un día (hoy si no se dice) los casos del banco en esas posiciones y devuelve sus id.
const lote = (page, posiciones, diasAtras = 0) => page.evaluate(([pos, atras]) => {
  const dia = todayKey(new Date(Date.now() - atras * DAY));
  const ids = pos.map(i => { const q = QUESTIONS_BANCO[i]; q.lote = dia; return String(q.id); });
  renderHoy(); return ids;
}, [posiciones, diasAtras]);
const guardadas = page => page.evaluate(() => S.diarias.ids.map(String));

test("las 10 de hoy traen primero los casos nuevos y no cambian durante el día", async ({ page }) => {
  const nuevos = await lote(page, [20, 30, 40]);
  await expect(page.locator("#diariasCard")).toContainText("Las 10 de hoy");
  await expect(page.locator("#diariasCard")).toContainText("0 de 10");
  await expect(page.locator("#diariasCard")).toContainText("3 nuevas");
  const ids = await guardadas(page);
  expect(ids).toHaveLength(10);
  expect(new Set(ids).size).toBe(10);
  expect(ids.slice(0, 3).sort()).toEqual(nuevos.sort());
  await page.evaluate(() => renderHoy());
  expect(await guardadas(page)).toEqual(ids);
  expect(await sinDesborde(page)).toBe(true);
});

test("al responder avanza el contador y «Seguir» trae solo las que faltan", async ({ page }) => {
  await page.click("#diariasGo");
  await expect(page.locator("#sessCount")).toHaveText("1 / 10");
  const ok = await page.evaluate(() => qById(S.diarias.ids[0]).correct);
  await page.click(`#opts .opt >> nth=${ok}`);
  await page.evaluate(() => { endSession(false); go("hoy"); });
  await expect(page.locator("#diariasCard")).toContainText("1 de 10");
  await expect(page.locator("#diariasGo")).toContainText("Seguir · 9");
  await page.click("#diariasGo");
  await expect(page.locator("#sessCount")).toHaveText("1 / 9");
});

test("con las 10 respondidas se dice cuántas acertó, y al día siguiente hay otras 10", async ({ page }) => {
  const antes = await guardadas(page);
  await page.evaluate(() => {
    S.diarias.ids.forEach((id, i) => { const q = qById(id); grade("q" + id, i < 7 ? 2 : 0); registrarRespuesta(q, q.correct, i < 7, false); });
    renderHoy();
  });
  await expect(page.locator("#diariasCard")).toContainText("10 de 10");
  await expect(page.locator("#diariasCard")).toContainText("7 aciertos");
  await expect(page.locator("#diariasGo")).toHaveCount(0);
  await page.evaluate(() => { S.diarias.dia = todayKey(new Date(Date.now() - DAY)); S.resp.forEach(r => r.d -= DAY); renderHoy(); });
  await expect(page.locator("#diariasCard")).toContainText("0 de 10");
  const despues = await guardadas(page);
  expect(despues.filter(id => antes.includes(id))).toEqual([]);
});

test("si el lote llega cuando aún no se ha respondido nada, entra en las de hoy", async ({ page }) => {
  await expect(page.locator("#diariasCard")).toContainText("0 de 10");
  const nuevos = await lote(page, [50, 60]);
  expect((await guardadas(page)).slice(0, 2).sort()).toEqual(nuevos.sort());
});

test("el simulacro semanal trae 70 casos en modo examen con la mezcla del examen y queda contado", async ({ page }) => {
  await expect(page.locator("#sim70")).toContainText("70");
  await page.click("#sim70");
  await expect(page.locator("#sessCount")).toHaveText("1 / 70");
  const r = await page.evaluate(() => {
    const st = sess.stages[0], tipos = {};
    st.items.forEach(it => { const t = qById(it.id).tipo; tipos[t] = (tipos[t] || 0) + 1; });
    return {tipos, exam: st.exam, limit: st.limit, unicos: new Set(st.items.map(it => String(it.id))).size, hoy: st.items.filter(it => S.diarias.ids.map(String).includes(String(it.id))).length};
  });
  expect(r).toEqual({tipos: {conducta: 49, diagnostico: 13, datos: 8}, exam: true, limit: 70 * 72, unicos: 70, hoy: 0});
  await page.evaluate(() => { finishExam(false); endSession(false); go("hoy"); });
  await expect(page.locator("#diariasCard")).toContainText("Esta semana: 1 simulacro");
});

test("sin diagnóstico el simulacro está cerrado y lleva a él; las 10 de hoy no", async ({ page }) => {
  await page.evaluate(() => { localStorage.removeItem("medipulse_prueba"); renderHoy(); });
  await expect(page.locator("#diariasGo")).toBeVisible();
  await expect(page.locator("#sim70")).toContainText("🔒");
  await page.click("#sim70");
  await expect(page.locator("#v-diag")).toHaveClass(/on/);
});
