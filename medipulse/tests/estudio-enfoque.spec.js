// Preguntas de enfoque (estudio-enfoque.js): 2 o 3 preguntas puntuales en vez de «escribe todo lo que recuerdas»,
// antes de leer y al empezar la sesión siguiente. Distintas de las preguntas de búsqueda activa y del pre-test.
const { test, expect } = require("@playwright/test");
const { vigilarErrores, simularIA, abrirConClave, subirPdf, sinDesborde } = require("./ayudas");

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));
const w = i => "zq" + String.fromCharCode(97 + i % 26) + String.fromCharCode(97 + (i / 26 | 0)) + "x";
const fraseDe = i => `El hallazgo ${w(i)} del cuadro exige una conducta ${w(i + 7)} con dosis específica de ${i + 3} miligramos`;
// El cuadro libre de «lo que recuerdas» va plegado cuando hay preguntas puntuales: se abre si hace falta.
const llenaRec = async (page, x) => { if (!(await page.locator("#estRec").isVisible())) await page.click('[data-pleg="estrecfree"] summary'); await page.fill("#estRec", x); };
const terminarBloque = page => page.evaluate(() => { S.estudio.actual.fase.ini -= 3600000; estTic(); });
async function docLargo(page, n = 30){
  await subirPdf(page);
  await page.evaluate(n => { const w = i => "zq" + String.fromCharCode(97 + i % 26) + String.fromCharCode(97 + (i / 26 | 0)) + "x", s = S.sources.at(-1), r = recCache[s.id];
    r.pages = Array.from({length: n}, (_, i) => `Capítulo ${w(i + 50)}\nEl hallazgo ${w(i + 1)} del cuadro exige una conducta ${w(i + 8)} con dosis específica de ${i + 4} miligramos`); delete r._info; s.pages = n; s.design = "REV"; s.indice = {v: IND_VERSION, fuente: "prueba", items: []}; save(); }, n);
  await page.click("nav [data-go=estudio]");
  await page.selectOption("#estDoc", await page.evaluate(() => S.sources.at(-1).id));
  await expect(page.locator("#estTema")).not.toHaveValue("");
}
const listo = page => expect.poll(() => page.evaluate(() => S.estudio.actual.paso)).not.toBe("preparando");

test("con IA: antes de leer salen preguntas de enfoque (solo las que se pueden citar), no el cuadro libre; al cierre se ven con su respuesta", async ({ page }) => {
  errores = vigilarErrores(page);
  const pet = await simularIA(page, b => b.tools[0].name === "report_enfoque" ? {tool: "report_enfoque", input: {previo: [], antes: [
    {pregunta: "¿Qué conducta exige el hallazgo clave?", respuesta: "La conducta específica con su dosis", page: 3, cita: fraseDe(3)},
    {pregunta: "¿Pregunta inventada?", respuesta: "No se puede comprobar", page: 2, cita: "Esta frase no está en ninguna página del documento de prueba"}]}} : {tool: b.tools[0].name, input: {preguntas: []}});
  await abrirConClave(page); await docLargo(page, 30);
  await page.click('[data-pleg="estopc"] summary'); await page.uncheck("#estGuiaIA");
  await page.click("#estGo"); await listo(page);
  if (await page.locator("#estSaltar").count()) await page.click("#estSaltar");
  await expect(page.locator("#estBox")).toContainText("Para enfocar esta sesión");
  await expect(page.locator("[data-enf^='antes:']")).toHaveCount(1);       // la de cita inventada se descartó
  await expect(page.locator("#estSaber")).toHaveCount(0);
  const req = pet.find(x => x.tools[0].name === "report_enfoque");
  expect(req.system).toContain("NO son las preguntas de búsqueda activa");
  expect(req.messages[0].content[0].text).toContain("<sesion_actual>");
  expect(req.messages[0].content[0].text).not.toContain("<sesion_anterior>");   // sesión 1: no hay anterior
  expect(req.messages[0].content[0].text).not.toContain("[pág. 11]");
  expect(await sinDesborde(page)).toBe(true);
  await page.fill('[data-enf="antes:0"]', "La conducta con su dosis");
  await page.click("#estLeer"); await terminarBloque(page);
  await llenaRec(page, "1. Algo"); await page.click("#estComp"); await page.click("#estCerrar");
  await expect(page.locator("#estBox")).toContainText("Tus preguntas de enfoque");
  await page.locator('[data-pleg="en0"] summary').click();
  await expect(page.locator('[data-pleg="en0"]')).toContainText("La conducta específica con su dosis");
  await page.click('[data-ea="0:si"]');
  await page.click("#estGuardar");
  expect(await page.evaluate(() => S.estudio.ses.at(-1).enfoque)).toEqual({n: 1, respondidas: 1, si: 1});
});

test("sesión siguiente con IA: las preguntas del recuerdo son sobre la sesión anterior, con su cita; la revisión las incluye", async ({ page }) => {
  errores = vigilarErrores(page);
  const pet = await simularIA(page, b => {
    const n = b.tools[0].name;
    if (n === "report_enfoque") return {tool: n, input: {antes: [], previo: /<sesion_anterior>/.test(b.messages[0].content[0].text) ? [{pregunta: "¿Qué exigía el hallazgo de la sesión anterior?", respuesta: "Una conducta específica", page: 3, cita: fraseDe(3)}] : []}};
    if (n === "report_revision_memoria") return {tool: n, input: {items: [{ref: "r1", veredicto: "correcto", comentario: "Bien.", correccion: "", page: 0, cita: ""}], resumen: {entiende_bien: [], confusiones: [], repasar: []}}};
    return {tool: n, input: {preguntas: []}};
  });
  await abrirConClave(page); await docLargo(page, 30);
  await page.click('[data-pleg="estopc"] summary'); await page.uncheck("#estGuiaIA");
  await page.click("#estGo"); await listo(page);
  await page.evaluate(() => { const a = S.estudio.actual; a.bloques.push({ini: Date.now(), fin: Date.now(), completo: true, recuerdo: "1. x → y", auto: ""}); a.paso = "cierre"; save(); renderEstudio(); });
  await page.click("#estGuardar");
  await page.click("[data-estseg]"); await listo(page);
  await expect(page.locator("#estBox")).toContainText("recuerdo de la anterior");
  await expect(page.locator('[data-enf="previo:0"]')).toBeVisible();
  await expect(page.locator("#estBox")).toContainText("¿Qué exigía el hallazgo de la sesión anterior?");
  const req = pet.filter(x => x.tools[0].name === "report_enfoque").at(-1);
  expect(req.messages[0].content[0].text).toContain("<sesion_anterior>");
  expect(req.messages[0].content[0].text).toContain("[pág. 3]");   // las páginas de la sesión 1
  await page.fill('[data-enf="previo:0"]', "Una conducta");
  await page.click("#estPrevComp");
  await expect(page.locator('[data-pleg="pv0"]')).toBeVisible();
  await page.locator('[data-pleg="pv0"] summary').click();
  await expect(page.locator('[data-pleg="pv0"]')).toContainText("Una conducta específica");
  await page.click('[data-pe="0:si"]'); await page.click("#estPrevSig");
  expect(await page.evaluate(() => S.estudio.actual.previo.auto)).toBe("todo");
  if (await page.locator("#estSaltar").count()) await page.click("#estSaltar");
  await page.click("#estLeer"); await terminarBloque(page);
  await llenaRec(page, "1. Algo"); await page.click("#estComp"); await page.click("#estRevMem");
  await expect(page.locator("#estRevMem")).toHaveCount(0);   // ya hay revisión
  const rev = pet.filter(x => x.tools[0].name === "report_revision_memoria").at(-1);
  expect(rev.messages[0].content[1].text).toContain("respuesta sobre la sesión anterior");
  expect(rev.messages[0].content[1].text).toContain("Una conducta");
});

test("sin IA: antes de leer queda un cuadro corto opcional, no «escríbelo todo»", async ({ page }) => {
  errores = vigilarErrores(page); await page.goto("/");
  await page.click("nav [data-go=estudio]");
  await page.fill("#estTema", "Kawasaki"); await page.click("#estGo");
  if (await page.locator("#estSaltar").count()) await page.click("#estSaltar");
  for (let i = 0; i < 6 && !(await page.locator("#estSaber").count()); i++) await page.click("[data-eo] >> nth=0");
  await expect(page.locator("#estSaber")).toBeVisible();
  await expect(page.locator("#estBox")).toContainText("opcional");
  await expect(page.locator("#estBox")).not.toContainText("2 minutos");
  expect(await page.evaluate(() => document.querySelector("#estSaber").rows)).toBeLessThanOrEqual(2);
  await page.click("#estLeer");     // se puede empezar sin escribir nada
  await expect(page.locator("#estReloj")).toBeVisible();
});

test("el enfoque local: de los puntos «dato → valor» salen preguntas cortas, máximo 3", async ({ page }) => {
  errores = vigilarErrores(page); await page.goto("/");
  const r = await page.evaluate(() => estEnfoqueLocal({puntos: ["Umbral de PIC → > 20 mmHg", "Primera línea → solución salina hipertónica", "Sin flecha, no sirve", "Tercero → c", "Cuarto → d"]}));
  expect(r.map(x => x.p)).toEqual(["¿Umbral de PIC?", "¿Primera línea?", "¿Tercero?"]);
  expect(r[0].r).toBe("> 20 mmHg");
  expect(await page.evaluate(() => estEnfoqueLocal(null))).toEqual([]);
});

test.describe("recuerdo al terminar el bloque: preguntas puntuales, no «escribe todo»", () => {
  test("con preguntas, se responden de memoria una por una; el cuadro libre queda plegado y opcional; se puede comparar sin escribir puntos", async ({ page }) => {
    errores = vigilarErrores(page);
    const pet = await simularIA(page, b => b.tools[0].name === "report_enfoque" ? {tool: "report_enfoque", input: {previo: [], antes: [{pregunta: "¿Qué conducta exige el hallazgo clave?", respuesta: "La conducta específica", page: 3, cita: fraseDe(3)}]}}
      : b.tools[0].name === "report_revision_memoria" ? {tool: b.tools[0].name, input: {items: [{ref: "f1", veredicto: "parcial", comentario: "Falta la dosis.", correccion: "", page: 0, cita: ""}], resumen: {entiende_bien: [], confusiones: [], repasar: []}}}
      : {tool: b.tools[0].name, input: {preguntas: []}});
    await abrirConClave(page); await docLargo(page, 30);
    await page.click('[data-pleg="estopc"] summary'); await page.uncheck("#estGuiaIA");
    await page.click("#estGo"); await listo(page);
    if (await page.locator("#estSaltar").count()) await page.click("#estSaltar");
    await page.click("#estLeer"); await terminarBloque(page);
    await expect(page.locator("#estBox")).toContainText("responde de memoria lo que puedas, en una frase cada una");
    await expect(page.locator("#estBox")).not.toContainText("3 a 5 puntos");
    await expect(page.locator("#estBox")).toContainText("Las preguntas de enfoque, ahora que leíste");
    await expect(page.locator("#estRec")).toBeHidden();                    // plegado: no hay que escribir todo
    await expect(page.locator('[data-pleg="estrecfree"] summary')).toContainText("opcional");
    expect(await sinDesborde(page)).toBe(true);
    await page.click("#estComp");                                           // vacío: no deja comparar
    await expect(page.locator("#estComp")).toBeVisible();
    await page.fill('[data-ep="0"]', "La conducta, creo que con dosis");
    await page.click("#estComp");                                           // con solo una respuesta puntual, sí
    await expect(page.locator("#estBox")).toContainText("Ahora compara");
    await page.click("#estRevMem");
    await expect(page.locator("#estRevMem")).toHaveCount(0);
    const rev = pet.filter(x => x.tools[0].name === "report_revision_memoria").at(-1);
    expect(rev.messages[0].content[1].text).toContain("respuesta después de leer a una pregunta de enfoque");
    expect(rev.messages[0].content[1].text).toContain("La conducta, creo que con dosis");
    await page.click("#estCerrar");
    await expect(page.locator("#estBox")).toContainText("Después de leer:");
    await expect(page.locator("#estBox")).toContainText("La conducta, creo que con dosis");
  });

  test("sin preguntas (sin IA): se pide lo más importante, 1 a 3 puntos, y el cuadro está a la vista", async ({ page }) => {
    errores = vigilarErrores(page); await page.goto("/");
    await page.click("nav [data-go=estudio]");
    await page.fill("#estTema", "Kawasaki"); await page.click("#estGo");
    if (await page.locator("#estSaltar").count()) await page.click("#estSaltar");
    for (let i = 0; i < 6 && !(await page.locator("#estLeer").count()); i++) await page.click("[data-eo] >> nth=0");
    await page.click("#estLeer"); await terminarBloque(page);
    await expect(page.locator("#estBox")).toContainText("1 a 3 puntos");
    await expect(page.locator("#estBox")).not.toContainText("3 a 5 puntos");
    await expect(page.locator("#estRec")).toBeVisible();
    await page.click("#estComp");
    await expect(page.locator("#estComp")).toBeVisible();                  // sin nada escrito no compara
    await page.fill("#estRec", "1. Fiebre ≥ 5 días"); await page.click("#estComp");
    await expect(page.locator("#estBox")).toContainText("Ahora compara");
  });

  test("las preguntas con respuesta del documento pasan a la sesión siguiente como preguntas del recuerdo, aunque no se escribieran puntos", async ({ page }) => {
    errores = vigilarErrores(page); await page.goto("/");
    const r = await page.evaluate(() => estEnfoqueLocal({preg: [{p: "¿Qué conducta exige el hallazgo?", r: "La específica", page: 3, cita: "x"}], puntos: ["Otro → dato"]}));
    expect(r).toHaveLength(1); expect(r[0]).toMatchObject({p: "¿Qué conducta exige el hallazgo?", r: "La específica", page: 3});   // primero las preguntas
    expect((await page.evaluate(() => estEnfoqueLocal({preg: [], puntos: ["Otro → dato"]})))[0].p).toBe("¿Otro?");   // si no hubo, los puntos
  });
});
