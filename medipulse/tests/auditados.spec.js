// Por defecto la app pone a practicar solo los casos auditados (y los que creó el usuario). Los demás
// se abren con «Incluir casos sin auditar» y van marcados «Sin auditar».
const { test, expect } = require("@playwright/test");
const { vigilarErrores, sinDesborde } = require("./ayudas");
const BLOQUES = require("../tools/auditoria/auditados.json").bloques;
const AUDITADOS = Object.values(BLOQUES).flat();

let errores;
test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await page.goto("/"); });
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

test("la app lleva la misma lista de auditados que la auditoría", async ({ page }) => {
  const lista = await page.evaluate(() => MP_AUDITADOS);
  expect([...lista].sort()).toEqual([...AUDITADOS].sort());
});

test("por defecto, lo que la app propone son solo casos auditados", async ({ page }) => {
  const r = await page.evaluate(() => ({banco: QUESTIONS_BANCO.map(q => String(q.id)), todo: QUESTIONS.length}));
  expect(r.banco.sort()).toEqual([...AUDITADOS].sort());
  expect(r.todo).toBeGreaterThan(r.banco.length);
});

// Deja vencidos un caso auditado, uno sin auditar y uno propio.
const vencerTres = page => page.evaluate(() => {
  const propio = {id: "u-mio", specialty: "Medicina Interna", topic: "Propio · prueba", vignette: "Caso propio", options: ["a", "b", "c", "d"], correct: 0, whyCorrect: "x"};
  S.userQ.push(propio); rebuild();
  const aud = String(QUESTIONS_BANCO[0].id), sin = String(QUESTIONS.find(q => !estaAuditado(q)).id);
  [aud, sin, "u-mio"].forEach(id => S.srs["q" + id] = {b: 1, due: Date.now() - 1000, n: 2, ok: 0, last: 0});
  save();
  return {aud, sin};
});

test("el repaso, el recuerdo libre y los fallos repetidos dejan fuera lo sin auditar hasta que se pida", async ({ page }) => {
  const {aud, sin} = await vencerTres(page);
  const ver = () => page.evaluate(() => ({repaso: dueKeys().sort(), recuerdo: recuerdoVulnerables().sort(), repetidos: rendimiento().repetidos.map(q => String(q.id)).sort()}));
  const solo = await ver();
  expect(solo.repaso).toEqual(["q" + aud, "qu-mio"].sort());
  expect(solo.recuerdo).toEqual([aud, "u-mio"].sort());
  expect(solo.repetidos).toEqual([aud, "u-mio"].sort());
  await page.evaluate(() => { prac().sinAuditar = true; rebuild(); });
  expect((await ver()).repaso).toEqual(["q" + aud, "q" + sin, "qu-mio"].sort());
});

test("estudiar una fuente no saca casos sin auditar", async ({ page }) => {
  const r = await page.evaluate(() => {
    const sin = QUESTIONS.find(q => !estaAuditado(q) && !QUESTIONS_BANCO.some(x => x.src === q.src));
    return {antes: itemsOfSource(sin.src).filter(i => i.t === "q").length, despues: (prac().sinAuditar = true, rebuild(), itemsOfSource(sin.src).filter(i => i.t === "q").length)};
  });
  expect(r.antes).toBe(0);
  expect(r.despues).toBeGreaterThan(0);
});

test("Hoy no sugiere una especialidad sin casos para practicar", async ({ page }) => {
  const r = await page.evaluate(() => {
    const st = specStats();
    return {totales: Object.fromEntries(SPECS.map(s => [s, st[s].total])), debil: weakestSpec(),
      reales: Object.fromEntries(SPECS.map(s => [s, QUESTIONS_BANCO.filter(q => q.specialty === s).length])),
      sugeridas: [...document.querySelectorAll("#directCard [data-dspec], #directCard [data-dbank]")].map(b => b.dataset.dspec || b.dataset.dbank)};
  });
  expect(r.totales).toEqual(r.reales);
  expect(r.reales[r.debil]).toBeGreaterThan(0);
  expect(r.sugeridas.length).toBeGreaterThan(0);
  r.sugeridas.forEach(s => expect(r.reales[s], s).toBeGreaterThan(0));
});

// Una especialidad sin ningún caso auditado. Con los bloques puede que ya no quede ninguna: entonces se arma
// la condición quitando, solo en esta sesión, los auditados de una.
const sinAuditados = page => page.evaluate(() => {
  const vacia = e => QUESTIONS.some(q => q.specialty === e) && !QUESTIONS_BANCO.some(q => q.specialty === e);
  let especialidad = [...SPECS, ...SPECS_MODULOS].find(vacia);
  if (!especialidad) {
    especialidad = QUESTIONS_BANCO[0].specialty;
    QUESTIONS.filter(q => q.specialty === especialidad).forEach(q => AUDITADOS.delete(String(q.id)));
    rebuild();
  }
  return {especialidad, auditados: QUESTIONS_BANCO.length};
});

test("en Practicar se pueden incluir los casos sin auditar, y los conteos dicen lo que hay", async ({ page }) => {
  const {especialidad: vacia, auditados} = await sinAuditados(page);
  await page.evaluate(() => go("banco"));
  const casilla = page.locator("#qSinAud"), todas = page.locator('#qSpecs [data-sp=""] .cnt'), sp = page.locator(`#qSpecs [data-sp="${vacia}"]`);
  await expect(casilla).not.toBeChecked();
  await expect(todas).toHaveText(String(auditados));
  await expect(sp).toBeDisabled();
  await casilla.check();
  const total = await page.evaluate(() => QUESTIONS.length);
  await expect(todas).toHaveText(String(total));
  await expect(sp).toBeEnabled();
  await page.reload();
  await page.evaluate(() => go("banco"));
  await expect(casilla).toBeChecked();
  await sinDesborde(page);
});

test("una especialidad sin auditados que quedó elegida se puede quitar y explica por qué está vacía", async ({ page }) => {
  const {especialidad: vacia} = await sinAuditados(page);
  await page.evaluate(s => { prac().specs = [s]; save(); go("banco"); }, vacia);
  await expect(page.locator("#qSinCasos")).toContainText("sin auditar");
  await page.locator(`#qSpecs [data-sp="${vacia}"]`).click();
  await expect(page.locator("#qSinCasos")).toHaveCount(0);
});

test("el caso sin auditar va marcado y el auditado no", async ({ page }) => {
  const ids = await page.evaluate(() => ({aud: String(QUESTIONS_BANCO[0].id), sin: String(QUESTIONS.find(q => !estaAuditado(q)).id)}));
  await page.evaluate(id => estudiarCasos([qById(id)], "Prueba"), ids.sin);
  await expect(page.locator("#sessBody .card").first()).toContainText("Sin auditar");
  await page.evaluate(id => estudiarCasos([qById(id)], "Prueba"), ids.aud);
  await expect(page.locator("#sessBody .vignette")).toBeVisible();
  await expect(page.locator("#sessBody .card").first()).not.toContainText("Sin auditar");
});

test("Mi enfoque cuenta solo lo practicable y, si no hay nada de ese tipo, dice cómo abrir lo demás", async ({ page }) => {
  await page.selectOption("#focusSel", "critica");
  const n = await page.evaluate(() => QUESTIONS_BANCO.filter(q => qKind(q) === "critica").length);
  await expect(page.locator("#focusBox")).toContainText(`${n} pregunta${n === 1 ? "" : "s"} en tu banco`);
  if (n < 3) {
    await expect(page.locator("#focGo")).toHaveCount(0);
    await expect(page.locator("#focusBox")).toContainText("sin auditar");
  }
});

test("el diagnóstico se arma con casos auditados", async ({ page }) => {
  const sin = await page.evaluate(() => diagSeleccion().map(qById).filter(q => !estaAuditado(q)).length);
  expect(sin).toBe(0);
});
