// Fase 2 (estudio-destrezas.js): calibración, nivel de apoyo que se retira, «primero intenta», autoexplicación y
// confusiones que pasan al pre-test de la sesión siguiente.
const { test, expect } = require("@playwright/test");
const { abrirOpciones, vigilarErrores, simularIA, abrirConClave, subirPdf, sinDesborde, conTodoElBanco } = require("./ayudas");

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));
const w = i => "zq" + String.fromCharCode(97 + i % 26) + String.fromCharCode(97 + (i / 26 | 0)) + "x";
const fraseDe = i => `El hallazgo ${w(i)} del cuadro exige una conducta ${w(i + 7)} con dosis específica de ${i + 3} miligramos`;
const terminarBloque = page => page.evaluate(() => { S.estudio.actual.fase.ini -= 3600000; estTic(); });
async function docCorto(page, n = 10){
  await subirPdf(page);
  await page.evaluate(n => { const w = i => "zq" + String.fromCharCode(97 + i % 26) + String.fromCharCode(97 + (i / 26 | 0)) + "x", s = S.sources.at(-1), r = recCache[s.id];
    r.pages = Array.from({length: n}, (_, i) => `Capítulo ${w(i + 50)}\nEl hallazgo ${w(i + 1)} del cuadro exige una conducta ${w(i + 8)} con dosis específica de ${i + 4} miligramos`); delete r._info; s.pages = n; s.design = "REV"; save(); }, n);
  await page.click("nav [data-go=estudio]");
  await page.selectOption("#estDoc", await page.evaluate(() => S.sources.at(-1).id));
  await expect(page.locator("#estTema")).not.toHaveValue("");
}
// Historial con n sesiones revisadas, ok de cada 10 ítems correctos.
const conHistorial = (page, n, ok, control = false) => page.evaluate(({n, ok, control}) => { const D = estD(); for (let i = 0; i < n; i++) D.ses.push({id: "x" + i + (control ? "c" : ""), control, tema: "T", ini: Date.now() - i * 1000, fin: Date.now(), ritmo: "25/5", hora: 10, bloques: 1, completos: 1, min: 10, puntos: 2, auto: [], pausas: 0, rev: {n: 10, ok, parcial: 10 - ok, mal: 0, expl: 0}}); save(); }, {n, ok, control});

test("calibración: se marca seguro/dudo/adivino (opcional) y al cierre se avisan los errores con seguridad", async ({ page }) => {
  errores = vigilarErrores(page); await page.goto("/"); await conTodoElBanco(page);
  await page.click("nav [data-go=estudio]");
  await page.fill("#estTema", "Kawasaki"); await page.click("#estGo");
  const n = await page.evaluate(() => S.estudio.actual.pre.ids.length);
  expect(n).toBeGreaterThan(1);
  await expect(page.locator("#estConf")).toContainText("Seguro");
  await page.click('[data-econf="seguro"]'); await expect(page.locator('[data-econf="seguro"]')).toHaveClass(/on/);
  await page.click("[data-eo] >> nth=0");                       // la primera: sin marcar nada también avanza
  for (let i = 1; i < n; i++) await page.click("[data-eo] >> nth=0");
  await page.click("#estLeer"); await terminarBloque(page);
  await page.fill("#estRec", "1. Algo"); await page.click("#estComp"); await page.click("#estCerrar");
  // el pre-test se mide como calibración si no hay post-test: se fuerza una respuesta incorrecta marcada «seguro»
  await page.evaluate(() => { const a = S.estudio.actual, id = a.pre.ids[0], q = estQ(a, id); a.pre.resp[id] = (q.correct + 1) % q.options.length; a.pre.conf = {[id]: "seguro"}; save(); renderEstudio(); });
  await expect(page.locator("#estBox")).toContainText("1 error con seguridad");
  await expect(page.locator("#estBox")).toContainText("Seguro: 0/1");
  await page.click("#estGuardar");
  expect(await page.evaluate(() => S.estudio.ses.at(-1).calib.malSeguro.length)).toBe(1);
  expect(await sinDesborde(page)).toBe(true);
});

test("el nivel de apoyo sale de las revisiones: sin historial no aparece; con buen desempeño sostenido sube de medio a bajo", async ({ page }) => {
  errores = vigilarErrores(page); await page.goto("/");
  await page.click("nav [data-go=estudio]");
  await expect(page.locator("#estNivel")).toHaveCount(0);
  const nivel = () => page.evaluate(() => estNivel());
  await conHistorial(page, 2, 10); expect((await nivel()).nivel).toBe("alto");     // pocas sesiones
  await page.evaluate(() => { estD().ses = []; save(); });
  await conHistorial(page, 3, 8); expect((await nivel()).nivel).toBe("medio");
  await page.evaluate(() => { estD().ses = []; save(); });
  await conHistorial(page, 3, 5); expect((await nivel()).nivel).toBe("alto");      // mucho error: el apoyo no se retira
  await page.evaluate(() => { estD().ses = []; save(); });
  await conHistorial(page, 6, 9); expect(await nivel()).toMatchObject({nivel: "medio", pideControl: true});   // sin sesión de control no se llega a «bajo»
  await conHistorial(page, 1, 5, true); expect((await nivel()).nivel).toBe("medio");                           // control mal: sigue en medio
  await conHistorial(page, 1, 9, true); expect(await nivel()).toMatchObject({nivel: "bajo", pideControl: false});
  await page.reload(); await page.click("nav [data-go=estudio]");
  await expect(page.locator("#estNivel")).toContainText("nivel de apoyo: bajo");
});

test("primero intenta: con apoyo medio, la plantilla de la IA se abre solo después de escribir lo que se sabe", async ({ page }) => {
  errores = vigilarErrores(page);
  await simularIA(page, b => b.tools[0].name === "report_plantilla" ? {tool: "report_plantilla", input: Object.fromEntries(Object.keys(b.tools[0].input_schema.properties).map(k => [k, {texto: "Dato de prueba", page: 1}]))} : {tool: b.tools[0].name, input: {preguntas: []}});
  await abrirConClave(page); await docCorto(page);
  await conHistorial(page, 3, 8);
  await abrirOpciones(page); await page.click('[data-estpl="ia"]');
  await page.uncheck("#estPreIA"); await page.uncheck("#estGuiaIA");
  await page.click("#estGo");
  await expect.poll(() => page.evaluate(() => S.estudio.actual.paso)).not.toBe("preparando");
  expect(await page.evaluate(() => ({intenta: S.estudio.actual.intenta, plIA: S.estudio.actual.plIA}))).toEqual({intenta: true, plIA: true});
  if (await page.locator("#estSaltar").count()) await page.click("#estSaltar");
  await page.click("#estLeer");
  await expect(page.locator("#estGate")).toContainText("Primero intenta tú");
  await expect(page.locator('[data-pleg="estplant"]')).toBeHidden();
  await page.click("#estVerPl");                                   // vacío: no abre
  await expect(page.locator("#estGate")).toBeVisible();
  await page.fill("#estIntento", "Espero encontrar la conducta y la dosis");
  await page.click("#estVerPl");
  await expect(page.locator("#estGate")).toHaveCount(0);
  await expect(page.locator('[data-pleg="estplant"]')).toBeVisible();
  expect(await sinDesborde(page)).toBe(true);
});

test("con apoyo alto no hay compuerta: la plantilla de la IA se ve directo", async ({ page }) => {
  errores = vigilarErrores(page);
  await page.goto("/");
  await page.click("nav [data-go=estudio]");
  await page.fill("#estTema", "Kawasaki"); await page.click("#estGo");
  expect(await page.evaluate(() => S.estudio.actual.intenta)).toBe(false);
});

test("autoexplicación: lo marcado como incorrecto pide explicarlo con las propias palabras y se guarda; lo correcto no", async ({ page }) => {
  errores = vigilarErrores(page);
  await simularIA(page, () => ({tool: "report_revision_memoria", input: {items: [
    {ref: "p1", veredicto: "incorrecto", comentario: "Dosis mal.", correccion: "Dosis específica de 6 miligramos", page: 3, cita: fraseDe(3)},
    {ref: "p2", veredicto: "correcto", comentario: "Bien.", correccion: "", page: 0, cita: ""}],
    resumen: {entiende_bien: [], confusiones: ["Mezcla dosis total con dosis por kg"], repasar: []}}}));
  await abrirConClave(page); await docCorto(page);
  await abrirOpciones(page); await page.uncheck("#estGuiaIA"); await page.uncheck("#estPreIA");
  await page.click("#estGo"); await page.click("#estLeer"); await terminarBloque(page);
  await page.fill("#estRec", "1. dosis de 60 mg por kg\n2. algo correcto"); await page.click("#estComp");
  await page.click("#estRevMem");
  await expect(page.locator("[data-expl]")).toHaveCount(1);        // solo el incorrecto
  await page.fill('[data-expl="p1"]', "Confundí la dosis total con la dosis por kilo");
  await page.click("#estCerrar"); await page.click("#estGuardar");
  const ses = await page.evaluate(() => S.estudio.ses.at(-1));
  expect(ses.rev.expl).toBe(1);
});

test("las confusiones de una sesión pasan al pre-test de la siguiente, y «Cómo estudias» las cuenta", async ({ page }) => {
  errores = vigilarErrores(page);
  const pet = await simularIA(page, b => ({
    report_revision_memoria: {tool: "report_revision_memoria", input: {items: [{ref: "p1", veredicto: "incorrecto", comentario: "Mal.", correccion: "", page: 0, cita: ""}], resumen: {entiende_bien: [], confusiones: ["Mezcla dosis total con dosis por kg"], repasar: []}}},
    report_enfoque: {tool: "report_enfoque", input: {antes: [], previo: []}}, report_pretest: {tool: "report_pretest", input: {preguntas: []}}, report_preguntas: {tool: "report_preguntas", input: {preguntas: []}},
    report_mapa: {tool: "report_mapa", input: {conceptos: []}}}[b.tools[0].name]));
  await abrirConClave(page); await docCorto(page, 30);
  await abrirOpciones(page); await page.uncheck("#estGuiaIA"); await page.click('[data-estpl="yo"]');
  await page.click("#estGo"); await expect.poll(() => page.evaluate(() => S.estudio.actual.paso)).not.toBe("preparando");
  if (await page.locator("#estSaltar").count()) await page.click("#estSaltar");
  await page.click("#estLeer"); await terminarBloque(page);
  await page.fill("#estRec", "1. dosis de 60 mg por kg"); await page.click("#estComp"); await page.click("#estRevMem");
  await expect(page.locator("#estRevBox")).toContainText("Confusiones");
  await page.click("#estCerrar"); await page.click("#estGuardar");
  expect(await page.evaluate(() => estPlanes()[0].rangos[0].confusiones)).toEqual(["Mezcla dosis total con dosis por kg"]);
  await page.click("[data-estseg]");
  await expect.poll(() => pet.some(x => x.tools[0].name === "report_pretest" && /sesión 2 de/.test(x.messages[0].content[1].text))).toBe(true);
  const req = pet.filter(x => x.tools[0].name === "report_pretest" && /sesión 2 de/.test(x.messages[0].content[1].text)).at(-1);
  expect(req.messages[0].content[1].text).toContain("Mezcla dosis total con dosis por kg");
  const m = await page.evaluate(() => estMetricas());
  expect(m.revision30).toMatchObject({sesiones: 1, items: 1, porCorregir: 1});
});
