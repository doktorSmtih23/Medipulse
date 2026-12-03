// «Revisar lo que escribí» (estudio-revision.js): la IA lee los puntos y respuestas del usuario y dice cómo entiende el tema.
const { test, expect } = require("@playwright/test");
const { vigilarErrores, simularIA, abrirConClave, subirPdf, sinDesborde } = require("./ayudas");

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));
const w = i => "zq" + String.fromCharCode(97 + i % 26) + String.fromCharCode(97 + (i / 26 | 0)) + "x";
const fraseDe = i => `El hallazgo ${w(i)} del cuadro exige una conducta ${w(i + 7)} con dosis específica de ${i + 3} miligramos`;

async function sesionConPuntos(page, puntos){
  await subirPdf(page);
  await page.evaluate(() => { const w = i => "zq" + String.fromCharCode(97 + i % 26) + String.fromCharCode(97 + (i / 26 | 0)) + "x", s = S.sources.at(-1), r = recCache[s.id];
    r.pages = Array.from({length: 10}, (_, i) => `Capítulo ${w(i + 50)}\nEl hallazgo ${w(i + 1)} del cuadro exige una conducta ${w(i + 8)} con dosis específica de ${i + 4} miligramos`); delete r._info; s.pages = 10; s.design = "REV"; save(); });
  await page.click("nav [data-go=estudio]");
  await page.selectOption("#estDoc", await page.evaluate(() => S.sources.at(-1).id));
  await page.click('[data-pleg="estopc"] summary'); await page.uncheck("#estGuiaIA"); await page.uncheck("#estPreIA");
  await page.click("#estGo");
  await page.click("#estLeer"); await page.evaluate(() => { S.estudio.actual.fase.ini -= 3600000; estTic(); });
  await page.fill("#estRec", puntos); await page.click("#estComp");
}

test("la IA revisa lo que escribió el usuario: corrige con cita verificada y no da por buena una corrección sin cita en el PDF", async ({ page }) => {
  errores = vigilarErrores(page);
  const pet = await simularIA(page, () => ({tool: "report_revision_memoria", input: {
    items: [
      {ref: "p1", veredicto: "incorrecto", comentario: "Tienes la conducta, pero la dosis está mal.", correccion: "Dosis específica de 6 miligramos", page: 3, cita: fraseDe(3)},
      {ref: "p2", veredicto: "parcial", comentario: "Falta el umbral.", correccion: "Umbral inventado de 99", page: 2, cita: "Esta frase no está en ninguna página del documento de prueba"},
      {ref: "p9", veredicto: "correcto", comentario: "Ítem que el usuario no escribió", correccion: "", page: 0, cita: ""}],
    resumen: {entiende_bien: ["Reconoce la conducta"], confusiones: ["Mezcla dosis total con dosis por kg"], repasar: ["Las dosis de la sección 3"]}}}));
  await abrirConClave(page);
  await sesionConPuntos(page, "1. dosis de 60 mg por kg\n2. umbral alto");
  await expect(page.locator("#estRevMem")).toContainText("Revisar lo que escribí");
  await page.click("#estRevMem");
  await expect(page.locator("#estRevBox")).toContainText("Cómo estás entendiendo el tema");
  await expect(page.locator("#estRevBox")).toContainText("1 a medias · 1 por corregir");
  await expect(page.locator("#estRevBox")).toContainText("Mezcla dosis total con dosis por kg");
  await expect(page.locator("#estRevBox")).toContainText("Dosis específica de 6 miligramos");
  await expect(page.locator("#estRevBox")).toContainText("pág. 3");
  await expect(page.locator("#estRevBox")).toContainText("no encontré en el documento");   // la corrección con cita inventada
  await expect(page.locator("#estRevBox")).not.toContainText("Umbral inventado");
  await expect(page.locator("#estRevBox")).not.toContainText("Ítem que el usuario no escribió");   // solo se revisa lo escrito
  const req = pet.at(-1);
  expect(req.tools.map(t => t.name)).toEqual(["report_revision_memoria"]);
  expect(req.messages[0].content[0].text).toContain("[pág. 10]");
  expect(req.messages[0].content[1].text).toContain("dosis de 60 mg por kg");
  expect(req.system).toContain("Revisa SOLO lo que el estudiante escribió");
  expect(await sinDesborde(page)).toBe(true);
  // la revisión queda en el bloque y se resume en la sesión guardada
  await page.click("#estCerrar"); await page.click("#estGuardar");
  expect(await page.evaluate(() => S.estudio.ses.at(-1).rev)).toEqual({n: 2, ok: 0, parcial: 1, mal: 1, expl: 0});
});

test("sin clave no se ofrece la revisión; con la IA caída el error se muestra y se puede reintentar", async ({ page }) => {
  errores = vigilarErrores(page);
  await page.goto("/");
  await page.click("nav [data-go=estudio]");
  await page.fill("#estTema", "Kawasaki"); await page.click("#estGo");
  if (await page.locator("#estSaltar").count()) await page.click("#estSaltar");
  await page.click("#estLeer"); await page.evaluate(() => { S.estudio.actual.fase.ini -= 3600000; estTic(); });
  await page.fill("#estRec", "1. Fiebre de 5 días"); await page.click("#estComp");
  await expect(page.locator("#estRevBox")).toHaveCount(0);
  await simularIA(page, () => ({status: 500}));
  await page.evaluate(() => { localStorage.setItem("medipulse_api_key", "sk-ant-prueba"); renderEstudio(); });
  await expect(page.locator("#estRevMem")).toBeVisible();
  await page.click("#estRevMem");
  await expect(page.locator("#estRevMsg")).not.toBeEmpty({timeout: 30_000});
  await expect(page.locator("#estRevMem")).toBeEnabled();
  expect(errores.every(e => /Failed to load resource/.test(e))).toBe(true); errores.length = 0;   // el 500 simulado
});
