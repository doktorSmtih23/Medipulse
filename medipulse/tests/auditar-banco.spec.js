// Auditar el banco incluido (js/auditar-banco.js): la IA propone reforzar distractores, la persona aprueba uno por uno y
// lo aprobado queda como corrección propia (S.over) sin tocar el banco original. Con respuestas simuladas: no se probó con IA real.
const { test, expect } = require("@playwright/test");
const { vigilarErrores, simularIA, abrirConClave, sinDesborde } = require("./ayudas");

// El banco crece: el número de casos se cuenta en la app en vez de dejarlo fijo.
const casosUro = page => page.evaluate(() => BUILTIN_Q.filter(q => q.specialty === "Urología").length);

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

const propuesta = b => b.tools && b.tools[0].name === "report_auditoria"
  ? {tool: "report_auditoria", input: {items: b.messages[0].content.includes("primer episodio de litiasis") ? [   // solo la tanda que trae uro-c05
      {i: 4, reforzar: [{opcion: 3, nueva: "Tomar 3 litros sin medir la diuresis", descarta: "Descartada porque la meta es medir una diuresis de 2 a 2,5 L"},
                        {opcion: 0, nueva: "Cambia la correcta", descarta: "no debe pasar"}]},
      {i: 5, reforzar: [{opcion: 0, nueva: "Oxalato de calcio por hiperoxaluria", descarta: "Descartada porque el pH alcalino y el Proteus indican estruvita"}]}] : []}}
  : {json: {}};

async function abrirAuditoria(page){
  await abrirConClave(page);
  await page.evaluate(() => go("check"));
  await expect(page.locator("#auditBanco")).toBeVisible();
  await page.selectOption("#abSpec", "Urología");
}

test("propone cambios, se aprueban uno por uno y se guardan como corrección sin tocar el banco ni la correcta", async ({ page }) => {
  errores = vigilarErrores(page);
  const pet = await simularIA(page, propuesta);
  await abrirAuditoria(page);
  const n = await casosUro(page), tandas = Math.ceil(n / 10);
  expect(n).toBeGreaterThan(10);
  await expect(page.locator("#auditBanco")).toContainText(`${n} casos · ${tandas} llamadas`);
  await page.click("#abGo");
  await expect(page.locator("[data-abc]")).toHaveCount(2);          // la «correcta» propuesta por la IA se descartó sola
  expect(pet.auditorias.length).toBe(tandas);                         // tandas de 10
  await expect(page.locator("#auditBanco")).toContainText("Tomar 3 litros sin medir la diuresis");
  await page.uncheck('[data-abc="1.0"]');                              // el segundo cambio no se aprueba
  await expect(page.locator("#abApply")).toHaveText("Aplicar 1 cambio");
  await page.click("#abApply");
  const r = await page.evaluate(() => {
    const orig = BUILTIN_Q.find(q => q.id === "uro-c05"), ov = S.over["quro-c05"], vivo = QUESTIONS.find(q => q.id === "uro-c05");
    return {over: ov, vivo: vivo.options, origDistractor: orig.options[3], correct: vivo.correct, origCorrect: orig.correct, otro: S.over["quro-c06"] || null};
  });
  expect(r.over.options[3]).toBe("Tomar 3 litros sin medir la diuresis");
  expect(r.over.porOpcion[3]).toBe("No: la meta es medir una diuresis de 2 a 2,5 L");
  expect(r.vivo[3]).toBe("Tomar 3 litros sin medir la diuresis");
  expect(r.origDistractor).not.toBe("Tomar 3 litros sin medir la diuresis");   // el banco original no se toca
  expect(r.correct).toBe(r.origCorrect);
  expect(r.otro).toBeNull();
  await expect(page.locator("#toast")).toContainText("1 distractor reforzado en 1 caso");
});

test("si la IA no encuentra nada o falla, no se cambia nada y se dice", async ({ page }) => {
  errores = vigilarErrores(page);
  await simularIA(page, b => b.tools && b.tools[0].name === "report_auditoria" ? {tool: "report_auditoria", input: {items: []}} : {json: {}});
  await abrirAuditoria(page);
  await page.click("#abGo");
  await expect(page.locator("#auditBanco")).toContainText(`no encontró distractores flojos en los ${await casosUro(page)} casos`);
  expect(await page.evaluate(() => Object.keys(S.over).length)).toBe(0);
});

test("con la IA caída avisa y deja el banco como estaba", async ({ page }) => {
  errores = vigilarErrores(page, {ignorar: [/Failed to load resource/]});
  await simularIA(page, () => ({status: 500}));
  await abrirAuditoria(page);
  await page.click("#abGo");
  // Con la IA caída la app reintenta tanda por tanda: la espera crece con el número de casos.
  await expect(page.locator("#auditBanco")).toContainText("No se pudo conectar con la IA", {timeout: 25000});
  expect(await page.evaluate(() => Object.keys(S.over).length)).toBe(0);
});

test("sin clave pide la clave; con clave la pantalla cabe en el celular", async ({ page }) => {
  errores = vigilarErrores(page);
  await page.goto("/"); await page.evaluate(() => go("check"));
  await expect(page.locator("#auditBanco")).toContainText("Necesitas una clave de IA");
  await simularIA(page, propuesta);
  await abrirAuditoria(page);
  await page.click("#abGo");
  await expect(page.locator("[data-abc]")).toHaveCount(2);
  expect(await sinDesborde(page)).toBe(true);
});
