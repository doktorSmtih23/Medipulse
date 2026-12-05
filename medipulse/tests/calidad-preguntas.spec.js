// Calidad de las preguntas de IA: reglas de distractores finos (estilo Valle/UdeA) y segunda pasada que refuerza
// los distractores flojos. Con respuestas simuladas: no se probó con la IA real.
const { test, expect } = require("@playwright/test");
const { abrirOpciones, vigilarErrores, simularIA, abrirConClave, subirPdf } = require("./ayudas");

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

const flojo = () => ({qtype: "caso", clase: "otro", specialty: "Medicina Interna", area: "Neumología", topic: "NAC", page: 1, citas: [],
  vignette: "Hombre de 70 años con tos, fiebre y CURB-65 de 3. ¿Cuál es la conducta indicada?",
  options: ["Hospitalizar en UCI", "Alta con amoxicilina", "Dar jugo de naranja", "Operar el pulmón"], correct: 0,
  whyCorrect: "CURB-65 ≥ 3 es neumonía grave.", porOpcion: ["Correcta: CURB-65 3", "No: es para CURB-65 de 0 a 1", "No: sin sentido", "No: sin sentido"], pearl: "p", trap: "t"});

test("las reglas de calidad (dato decisivo, escenarios vecinos, misma forma) viajan en el Taller, el pre-test y «hazla más difícil»", async ({ page }) => {
  errores = vigilarErrores(page);
  await page.goto("/");
  const r = await page.evaluate(() => [GEN_SYSTEM.includes("DATO DECISIVO"), GEN_SYSTEM.includes("escenario vecino"), AUDIT_SYSTEM.includes("Universidad de Antioquia")]);
  expect(r).toEqual([true, true, true]);
  const src = await page.evaluate(async () => (await (await fetch("js/estudio-plan.js")).text()).includes("${CALIDAD_Q}") && (await (await fetch("js/editar.js")).text()).includes("${CALIDAD_Q}"));
  expect(src).toBe(true);
});

test("auditAplicar: cambia solo distractores; nunca la correcta, ni repetidos, ni sin el dato que los descarta; actualiza «porOpcion»", async ({ page }) => {
  errores = vigilarErrores(page);
  await page.goto("/");
  const r = await page.evaluate(() => {
    const q = {vignette: "v", options: ["A", "B", "C", "D"], correct: 0, porOpcion: ["Correcta: x", "No: b", "No: c", "No: d"]};
    const hechos = auditAplicar(q, [
      {opcion: 0, nueva: "Cambia la correcta", descarta: "no debe pasar"},          // la correcta no se toca
      {opcion: 1, nueva: "Doble de CURB-65 en el embarazo", descarta: "Descartada porque la paciente no está embarazada"},
      {opcion: 2, nueva: "a", descarta: "repite la opción A"},                           // repetida (igual a otra opción)
      {opcion: 3, nueva: "Otra conducta", descarta: ""},                                // sin dato que la descarte
      {opcion: 9, nueva: "Fuera de rango", descarta: "x"}]);
    return {hechos, options: q.options, por: q.porOpcion};
  });
  expect(r.hechos).toEqual([1]);
  expect(r.options).toEqual(["A", "Doble de CURB-65 en el embarazo", "C", "D"]);
  expect(r.por[1]).toBe("No: la paciente no está embarazada");
  expect(r.por[0]).toBe("Correcta: x");
});

test("Taller: tras generar, la IA revisa las preguntas y refuerza los distractores flojos; se avisa y la correcta no cambia", async ({ page }) => {
  errores = vigilarErrores(page);
  await abrirConClave(page); await subirPdf(page);
  const pet = await simularIA(page, b => b.tools && b.tools[0].name === "report_auditoria"
    ? {tool: "report_auditoria", input: {items: [{i: 0, reforzar: [
        {opcion: 2, nueva: "Hospitalizar en sala general con amoxicilina IV", descarta: "Descartada porque el CURB-65 de 3 exige manejo de neumonía grave"},
        {opcion: 3, nueva: "Alta con vigilancia a las 48 h", descarta: "Descartada porque tiene 70 años y CURB-65 de 3"}]}]}}
    : {json: {questions: [flojo()], fichas: []}});
  await page.click('#genCard [data-gt="ai"]'); await page.click("#aGo");
  await expect(page.locator("#candList")).toBeVisible();
  expect(pet.auditorias).toHaveLength(1);
  const aud = pet.auditorias[0];
  expect(aud.messages[0].content).toContain("CURB-65 de 3");
  await expect(page.locator("#cand0")).toContainText("Hospitalizar en sala general con amoxicilina IV");
  await expect(page.locator("#cand0")).not.toContainText("Dar jugo de naranja");
  await expect(page.locator("#cand0")).toContainText("Hospitalizar en UCI");   // la correcta sigue igual
  await page.click("#candSave");
  const g = await page.evaluate(() => { const q = S.userQ.at(-1); return [q.options, q.correct, q.porOpcion]; });
  expect(g[0][g[1]]).toBe("Hospitalizar en UCI");
  expect(g[0]).toContain("Alta con vigilancia a las 48 h");
});

test("Taller: si la revisión falla, la pregunta original se queda tal cual (no se pierde lo generado)", async ({ page }) => {
  errores = vigilarErrores(page, {ignorar: [/Failed to load resource/]});
  await abrirConClave(page); await subirPdf(page);
  await simularIA(page, b => b.tools && b.tools[0].name === "report_auditoria" ? {status: 500} : {json: {questions: [flojo()], fichas: []}});
  await page.click('#genCard [data-gt="ai"]'); await page.click("#aGo");
  await expect(page.locator("#candList")).toBeVisible();
  await expect(page.locator("#cand0")).toContainText("Dar jugo de naranja");
});

test("Estudio · pre-test: la IA también refuerza los distractores flojos, y la correcta se mantiene en su sitio tras mezclar", async ({ page }) => {
  errores = vigilarErrores(page);
  await abrirConClave(page); await subirPdf(page);
  const frase = await page.evaluate(() => recCache[cur().id].pages[0].replace(/\s+/g, " ").slice(0, 120).trim());
  const pet = await simularIA(page, b => {
    const t = b.tools[0].name;
    if (t === "report_pretest") return {tool: "report_pretest", input: {preguntas: [{concepto: "Conducta", page: 1, cita: frase,
      vignette: "Hombre de 70 años con neumonía y CURB-65 de 3. ¿Cuál es la conducta indicada?", options: ["Hospitalizar en UCI", "Alta con amoxicilina", "Dar jugo de naranja", "Operar el pulmón"], correct: 0}]}};
    if (t === "report_auditoria") return {tool: "report_auditoria", input: {items: [{i: 0, reforzar: [{opcion: 3, nueva: "Hospitalizar en sala con ceftriaxona sola", descarta: "Descartada porque el CURB-65 de 3 exige cubrir atípicos"}]}]}};
    return {tool: t, input: t === "report_preguntas" ? {preguntas: []} : {antes: [], previo: []}};
  });
  await page.click("nav [data-go=estudio]");
  await page.selectOption("#estDoc", await page.evaluate(() => S.sources.at(-1).id));
  await abrirOpciones(page); await page.uncheck("#estGuiaIA"); await page.click('[data-estpl="yo"]');
  await page.click("#estGo");
  await expect.poll(() => pet.auditorias.length, {timeout: 20000}).toBe(1);
  await expect.poll(() => page.evaluate(() => S.estudio.actual && S.estudio.actual.paso), {timeout: 20000}).not.toBe("preparando");
  const q = await page.evaluate(() => { const p = S.estudio.actual.pre; return p.ids.length ? p.ia[p.ids[0]] : null; });
  expect(q).not.toBeNull();
  expect(q.options).toContain("Hospitalizar en sala con ceftriaxona sola");
  expect(q.options).not.toContain("Operar el pulmón");
  expect(q.options[q.correct]).toBe("Hospitalizar en UCI");
});
