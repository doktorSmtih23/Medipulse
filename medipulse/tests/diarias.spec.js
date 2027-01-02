// Hoy (diarias.js): «Las 10 de hoy» (primero los casos nuevos del lote, fijas durante el día) y el simulacro
// semanal de 70 con la mezcla del examen (7 de conducta, 2 de diagnóstico, 1 de datos).
const { test, expect } = require("@playwright/test");
const { vigilarErrores, sinDesborde } = require("./ayudas");

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));
test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await page.goto("/"); });

// Marca como lote de un día (hoy si no se dice) los casos del banco en esas posiciones y devuelve sus id.
// Antes quita los lotes reales que traiga el contenido: la prueba decide cuáles son los nuevos.
const lote = (page, posiciones, diasAtras = 0) => page.evaluate(([pos, atras]) => {
  const dia = todayKey(new Date(Date.now() - atras * DAY));
  QUESTIONS_BANCO.forEach(q => delete q.lote);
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

// Temario: las dos listas se llenan con un caso por tema prioritario, empezando por los menos practicados.
const temasElegidos = page => page.evaluate(() => S.diarias.ids.map(id => temasDe(qById(id))));

test("las 10 de hoy son de 10 temas distintos de la lista prioritaria", async ({ page }) => {
  const t = await temasElegidos(page);
  expect(t.filter(x => x.length)).toHaveLength(10);
  expect(new Set(t.flat()).size).toBe(t.flat().length);
});

test("un tema ya practicado espera a que pasen los demás", async ({ page }) => {
  const r = await page.evaluate(() => {
    const hechos = S.diarias.ids.map(id => temasDe(qById(id))).flat();
    S.diarias.ids.forEach(id => { const q = qById(id); grade("q" + id, 2); registrarRespuesta(q, q.correct, true, false); });
    S.resp.forEach(x => x.d -= DAY); S.diarias.dia = todayKey(new Date(Date.now() - DAY)); renderHoy();
    return S.diarias.ids.map(id => temasDe(qById(id))).flat().filter(t => hechos.includes(t));
  });
  expect(r).toEqual([]);
});

test("los tipos escasos eligen tema primero, y la mezcla no obliga a repetirlo", async ({ page }) => {
  const ids = await page.evaluate(() => {
    const q = (id, tipo, topic) => ({id, tipo, topic, specialty: "Medicina Interna"});
    return conMezcla([q(1, "conducta", "Asma"), q(2, "diagnostico", "Asma"), q(3, "conducta", "EPOC")], 2, {conducta: 1, diagnostico: 1}).map(x => x.id);
  });
  expect(ids).toEqual([2, 3]);
});

test("el simulacro no repite tema", async ({ page }) => {
  await page.click("#sim70");
  const t = await page.evaluate(() => sess.stages[0].items.map(it => temasDe(qById(it.id))).flat());
  expect(new Set(t).size).toBe(t.length);
  expect(t.length).toBeGreaterThanOrEqual(65);
});

test("las expresiones de los temas no confunden palabras parecidas", async ({ page }) => {
  const r = await page.evaluate(() => [
    temasDe({topic: "Hematología · Linfoma y glaucoma"}), temasDe({topic: "Dermatología · Piel y faneras"}),
    temasDe({topic: "Urgencias · Mordedura humana cada semana"}),
    temasDe({specialty: "Pediatría", topic: "Pediatría · Neumonía"}), temasDe({specialty: "Medicina Interna", topic: "Infectología · Neumonía"}),
    temasDe({specialty: "Medicina Interna", topic: "Gastroenterología · Hemorragia digestiva baja"}),
    temasDe({specialty: "Medicina Interna", topic: "Infectología · Sífilis latente"}),
    temasDe({specialty: "Ginecología", topic: "Obstetricia · Sífilis en el embarazo"}),
    temasDe({specialty: "Medicina Interna", topic: "Nefrología · Episodio sistémico de plasmaféresis"}),
    temasDe({specialty: "Medicina Interna", topic: "Reumatología · Fascitis, antifosfolípido e hiperparatiroidismo"}),
    temasDe({specialty: "Pediatría", topic: "Pediatría · Invaginación"}),
    temasDe({specialty: "Medicina Interna", topic: "Endocrinología · Hipotiroidismo y dislipidemia"}),
    temasDe({specialty: "Medicina Interna", topic: "Gastroenterología · Hematoquecia con choque"}),
    temasDe({specialty: "Ginecología", topic: "Ginecología · Sangrado posmenopáusico: episodios repetidos"}),
  ]);
  expect(r[0]).not.toContain("Otitis media");
  expect(r[1]).not.toContain("Pie y tobillo");
  expect(r[2]).not.toContain("Trauma de mano");
  expect(r[2]).not.toContain("Autoanticuerpos");
  expect(r[3]).toEqual(["Neumonía pediátrica"]);
  expect(r[4]).toEqual(["Neumonía"]);
  expect(r[5]).toEqual(["HDB"]);
  expect(r[6]).toEqual(["Sífilis"]);
  expect(r[7]).toContain("Sífilis gestacional y congénita");
  expect(r[8]).toEqual([]);
  expect(r[9]).toEqual(["Piel y tejidos blandos"]);
  expect(r[10]).toEqual(["Abdomen agudo pediátrico"]);
  expect(r[11]).toEqual(["Dislipidemia", "Hipo e hipertiroidismo"]);
  expect(r[12]).toEqual(["HDB"]);
  expect(r[13]).toContain("Hemorragia uterina anormal");
  expect(r[13]).not.toContain("Sodio");
  const otros = await page.evaluate(() => [
    "Neonatología · Tamizaje neonatal: galactosemia", "Oncología · Terapia CAR-T: confusión y afasia", "Neumología · Neumonía que no resuelve: radiografía a las tres semanas",
    "Salud pública · Próstata: tamizaje de cáncer", "Epidemiología · Variable de confusión", "Traumatología · Fractura: radiografía inicial",
  ].map(topic => temasDe({specialty: "Medicina Interna", topic})));
  expect(otros[0]).not.toContain("Tamizaje de cáncer");
  expect(otros[1]).not.toContain("Sesgos y confusión");
  expect(otros[2]).not.toContain("Radiología osteomuscular");
  expect(otros[3]).toContain("Tamizaje de cáncer");
  expect(otros[4]).toContain("Sesgos y confusión");
  expect(otros[5]).toContain("Radiología osteomuscular");
});
