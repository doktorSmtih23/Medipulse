// Sesión de estudio con IA, fase 1 (estudio-plan.js): documento largo → varias sesiones, pre-test de la IA por
// sesión (con cita verificada) y recuerdo de la sesión anterior al empezar la siguiente.
const { test, expect } = require("@playwright/test");
const { abrirOpciones, vigilarErrores, simularIA, abrirConClave, subirPdf, sinDesborde, conTodoElBanco } = require("./ayudas");

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));
const terminarBloque = page => page.evaluate(() => { S.estudio.actual.fase.ini -= 60 * 60 * 1000; estTic(); });
// Palabras distintas por página: la app quita como encabezado lo que se repite en todas las páginas (las cifras no cuentan).
const w = i => "zq" + String.fromCharCode(97 + i % 26) + String.fromCharCode(97 + (i / 26 | 0)) + "x";
const fraseDe = i => `El hallazgo ${w(i)} del cuadro exige una conducta ${w(i + 7)} con dosis específica de ${i + 3} miligramos`;

// Sube el PDF de prueba y lo vuelve un documento de n páginas, cada una con su frase propia.
async function docLargo(page, n = 30, conIndice = false){
  await subirPdf(page);
  await page.evaluate(({n, conIndice}) => { const s = S.sources.at(-1), r = recCache[s.id];
    const w = i => "zq" + String.fromCharCode(97 + i % 26) + String.fromCharCode(97 + (i / 26 | 0)) + "x", fraseDe = i => `El hallazgo ${w(i)} del cuadro exige una conducta ${w(i + 7)} con dosis específica de ${i + 3} miligramos`;
    r.pages = Array.from({length: n}, (_, i) => `Capítulo ${w(i + 50)}\n${fraseDe(i + 1)}`);
    delete r._info; s.pages = n; s.design = "REV"; s.indice = {v: IND_VERSION, fuente: "prueba", items: conIndice ? [{title: "Introducción", from: 1, to: 9}, {title: "Diagnóstico", from: 10, to: 21}, {title: "Tratamiento", from: 22, to: n}] : []}; save(); }, {n, conIndice});
  await page.click("nav [data-go=estudio]");
  await page.selectOption("#estDoc", await page.evaluate(() => S.sources.at(-1).id));
  await expect(page.locator("#estTema")).not.toHaveValue("");
}
const cierreRapido = async (page, punto) => {
  if (await page.locator("#estSaltar").count()) await page.click("#estSaltar");
  await page.click("#estLeer"); await terminarBloque(page);
  await page.fill("#estRec", punto); await page.click("#estComp"); await page.click("#estCerrar");
  await page.click("#estGuardar");
};

test.describe("plan por sesiones", () => {
  test("un documento largo propone varias sesiones que cubren todas las páginas, sin IA", async ({ page }) => {
    errores = vigilarErrores(page); await page.goto("/");
    await docLargo(page, 30);
    await expect(page.locator("#estPlan")).toContainText("Te recomiendo 3 sesiones");
    const lista = page.locator("#estPlanLista li");
    await expect(lista).toHaveCount(3);
    await expect(lista.first()).toContainText("págs. 1–10");
    await expect(lista.last()).toContainText("–30");
    await expect(page.locator("#estPlanIA")).toHaveCount(0);   // sin clave no hay botón de IA
    expect(await sinDesborde(page)).toBe(true);
    await page.click('[data-nses="4"]');
    await expect(page.locator("#estPlanLista li")).toHaveCount(4);
    await page.click("#estGo");
    const a = await page.evaluate(() => ({plan: S.estudio.actual.plan, d: S.estudio.actual.desde, h: S.estudio.actual.hasta, tema: S.estudio.actual.tema, planes: S.estudio.planes}));
    expect(a.plan.n).toBe(4); expect(a.plan.k).toBe(0); expect(a.d).toBe(1); expect(a.tema).toContain("sesión 1 de 4");
    expect(a.planes[0].rangos.map(r => r.desde)[0]).toBe(1); expect(a.planes[0].rangos.at(-1).hasta).toBe(30);
  });

  test("el corte sin IA respeta el índice del documento y nunca deja huecos ni solapes", async ({ page }) => {
    errores = vigilarErrores(page); await page.goto("/");
    const r = await page.evaluate(() => {
      const items = [{title: "A", from: 1, to: 9}, {title: "B", from: 10, to: 21}, {title: "C", from: 22, to: 30}], malos = [];
      for (const P of [16, 17, 24, 30, 31, 55, 100]) for (const n of [2, 3, 4, 5, 8]) for (const it of [[], items]) {
        const pl = estPlanHeur({pages: P}, it, n, 1, P);
        if (pl[0].desde !== 1 || pl.at(-1).hasta !== P || pl.some((x, i) => x.hasta < x.desde || (i && x.desde !== pl[i - 1].hasta + 1))) malos.push([P, n, it.length]);
      }
      return {malos, cortes: estPlanHeur({pages: 30}, items, 3, 1, 30).map(x => [x.desde, x.hasta, x.titulo])};
    });
    expect(r.malos).toEqual([]);
    expect(r.cortes).toEqual([[1, 9, "A"], [10, 21, "B"], [22, 30, "C"]]);
    // con índice, ningún corte cae a mitad de un tema (siempre en el inicio de uno)
    const mitad = await page.evaluate(() => { const items = [{title: "A", from: 1, to: 9}, {title: "B", from: 10, to: 21}, {title: "C", from: 22, to: 30}], malos = [];
      for (const n of [2, 3]) estPlanHeur({pages: 30}, items, n, 1, 30).slice(1).forEach(x => { if (![10, 22].includes(x.desde)) malos.push([n, x.desde]); }); return malos; });
    expect(mitad).toEqual([]);
  });

  test("un documento corto no se divide, y se puede elegir estudiarlo todo de una vez", async ({ page }) => {
    errores = vigilarErrores(page); await page.goto("/");
    await docLargo(page, 10);
    await expect(page.locator("#estPlan")).toHaveCount(0);
    await page.goto("/"); await docLargo(page, 30);
    await page.click("#estUna");
    await expect(page.locator("#estPlan")).toContainText("Una sola sesión");
    await page.click("#estGo");
    expect(await page.evaluate(() => ({plan: S.estudio.actual.plan, hasta: S.estudio.actual.hasta, planes: (S.estudio.planes || []).length}))).toEqual({hasta: 30, planes: 0});
  });

  test("la IA propone los cortes; si no cubren el documento se avisa y queda el corte automático", async ({ page }) => {
    errores = vigilarErrores(page);
    let bueno = true;
    const pet = await simularIA(page, () => ({tool: "report_plan", input: {sesiones: bueno
      ? [{desde: 1, hasta: 14, titulo: "Fisiopatología"}, {desde: 15, hasta: 30, titulo: "Manejo"}]
      : [{desde: 1, hasta: 10, titulo: "Uno"}, {desde: 14, hasta: 30, titulo: "Con hueco"}]}}));
    await abrirConClave(page); await docLargo(page, 30);
    await page.click("#estPlanIA");
    await expect(page.locator("#estPlanLista li")).toHaveCount(2);
    await expect(page.locator("#estPlanLista")).toContainText("págs. 15–30 · Manejo");
    await expect(page.locator("#estPlan")).toContainText("Cortes propuestos por la IA");
    expect(pet.at(-1).tools.map(t => t.name)).toEqual(["report_plan"]);
    expect(pet.at(-1).messages[0].content).toContain("[pág. 30]");
    bueno = false; await page.click('[data-nses="3"]'); await page.click("#estPlanIA");
    await expect(page.locator("#estPlanMsg")).toContainText("no devolvió unos cortes");
    await expect(page.locator("#estPlanLista li")).toHaveCount(3);
  });

  test("seguir con la sesión 2: primero se recuerda la anterior, se compara con los puntos escritos y luego sigue el pre-test", async ({ page }) => {
    errores = vigilarErrores(page); await page.goto("/");
    await docLargo(page, 30, true);
    await page.click("#estGo");
    await cierreRapido(page, "1. Punto uno de la sesión uno\n2. Punto dos → 5 mg");
    await expect(page.locator("#estEnCurso")).toContainText("1 de 3 sesiones hechas");
    await expect(page.locator("#estEnCurso")).toContainText("págs. 10–21");
    await page.click("[data-estseg]");
    expect(await page.evaluate(() => ({paso: S.estudio.actual.paso, k: S.estudio.actual.plan.k, d: S.estudio.actual.desde, h: S.estudio.actual.hasta}))).toEqual({paso: "previo", k: 1, d: 10, h: 21});
    await expect(page.locator("#estBox")).toContainText("recuerdo de la anterior");
    // sin IA, la pregunta sale del punto «dato → valor» que se escribió: corta, no un cuadro libre de «todo lo que recuerdas»
    await expect(page.locator('[data-enf="previo:0"]')).toBeVisible();
    await expect(page.locator("#estBox")).toContainText("¿Punto dos?");
    await expect(page.locator("#estPrevTx")).toHaveCount(0);
    await page.fill('[data-enf="previo:0"]', "5 mg creo");
    await page.click("#estPrevComp");
    await expect(page.locator("#estBox")).toContainText("5 mg");
    await page.click('[data-pe="0:medio"]');
    await page.click("#estPrevSig");
    await expect(page.locator("#estSaber")).toBeVisible();
    await cierreRapido(page, "1. Punto de la sesión dos");
    const ses = await page.evaluate(() => S.estudio.ses.at(-1));
    expect(ses.plan.k).toBe(1); expect(ses.plan.n).toBe(3); expect(ses.previo).toBe("mitad");
    await expect(page.locator("#estEnCurso")).toContainText("2 de 3 sesiones hechas");
  });

  test("al terminar la última sesión el tema sale de «en curso»; también se puede quitar", async ({ page }) => {
    errores = vigilarErrores(page); await page.goto("/");
    await docLargo(page, 20);
    await page.click("#estGo");
    await cierreRapido(page, "1. Algo");
    await expect(page.locator("#estEnCurso")).toBeVisible();
    await page.click("[data-estquitar]");
    await expect(page.locator("#estEnCurso")).toHaveCount(0);
    expect(await page.evaluate(() => S.estudio.ses.length)).toBe(1);   // la sesión hecha se conserva
  });
});

test.describe("pre-test de la IA por sesión", () => {
  const buenas = () => ({preguntas: [
    {concepto: "Dosis", vignette: "Paciente con el cuadro descrito en la sesión. ¿Cuál es la conducta indicada?", options: ["Conducta A", "Conducta B", "Conducta C", "Conducta D"], correct: 0, page: 4, cita: fraseDe(4)},
    {concepto: "Inventada", vignette: "Otra pregunta cuya cita no está en el documento en ningún lado.", options: ["Uno", "Dos", "Tres", "Cuatro"], correct: 1, page: 2, cita: "Esta frase no existe en ninguna página del documento de prueba"},
    {concepto: "Mal formada", vignette: "Pregunta con solo tres opciones para descartar.", options: ["Uno", "Dos", "Tres"], correct: 1, page: 3, cita: fraseDe(3)}]});

  test("la IA hace el pre-test con las páginas de la sesión; solo quedan las preguntas con cita verificada, y no cuentan en Casos", async ({ page }) => {
    errores = vigilarErrores(page);
    const pet = await simularIA(page, b => b.tools[0].name === "report_pretest" ? {tool: "report_pretest", input: buenas()} : {tool: "report_preguntas", input: {preguntas: []}});
    await abrirConClave(page); await docLargo(page, 30);
    await page.click("#estGo");
    await expect(page.locator("#estBox")).toContainText("que la IA hizo con las páginas de esta sesión");
    const req = pet.find(x => x.tools[0].name === "report_pretest");
    expect(req.system).toContain("Hasta 8 preguntas");
    expect(req.messages[0].content[0].text).toContain("[pág. 10]");
    expect(req.messages[0].content[0].text).not.toContain("[pág. 11]");   // solo las páginas de esta sesión
    const pre = await page.evaluate(() => S.estudio.actual.pre);
    expect(pre.ids).toHaveLength(1);   // la de cita inventada y la de 3 opciones se descartan
    const q = pre.ia[pre.ids[0]];
    expect(q.options).toHaveLength(4); expect(q.options[q.correct]).toBe("Conducta A"); expect(q.page).toBe(4);
    await expect(page.locator("#estBox")).toContainText("1 de 1");
    const resp = await page.evaluate(() => JSON.stringify([S.resp, S.srs]));
    await page.click(`[data-eo] >> nth=${q.correct}`);
    expect(await page.evaluate(() => JSON.stringify([S.resp, S.srs]))).toBe(resp);
    await page.click("#estLeer"); await terminarBloque(page);
    await page.fill("#estRec", "1. Algo"); await page.click("#estComp"); await page.click("#estCerrar");
    await page.click("#estPost"); await page.click("[data-eo] >> nth=0");
    expect(await page.evaluate(() => JSON.stringify([S.resp, S.srs]))).toBe(resp);   // el post-test tampoco toca el progreso del banco
    await expect(page.locator("#estBox")).toContainText("Pre-test 1/1");
  });

  test("cada sesión tiene su propio pre-test, hecho con sus páginas", async ({ page }) => {
    errores = vigilarErrores(page);
    const pet = await simularIA(page, b => b.tools[0].name === "report_pretest" ? {tool: "report_pretest", input: {preguntas: [
      {concepto: "Dosis", vignette: "Pregunta de la segunda sesión, ¿qué conducta corresponde?", options: ["A", "B", "C", "D"], correct: 2, page: 15, cita: fraseDe(15)}]}} : {tool: "report_preguntas", input: {preguntas: []}});
    await abrirConClave(page); await docLargo(page, 30);
    await page.evaluate(() => { estNuevo.guiaIA = false; });
    await page.click("#estGo");
    await expect.poll(() => page.evaluate(() => S.estudio.actual.paso)).not.toBe("preparando");
    await page.evaluate(() => { const a = S.estudio.actual; a.pre = {ids: [], resp: {}}; a.paso = "antes"; save(); });
    await page.evaluate(() => { const a = S.estudio.actual; a.bloques.push({ini: Date.now(), fin: Date.now(), completo: true, recuerdo: "1. x", auto: ""}); a.paso = "cierre"; save(); renderEstudio(); });
    await page.click("#estGuardar");
    await page.click("[data-estseg]");
    await page.click("#estPrevSaltar");
    await expect(page.locator("#estBox")).toContainText("Pre-test");
    const req = pet.filter(x => x.tools[0].name === "report_pretest").at(-1), texto = req.messages[0].content[0].text;
    expect(texto).toContain("[pág. 11]"); expect(texto).not.toContain("[pág. 10]\n"); expect(texto).not.toContain("[pág. 1]\n");
  });

  test("si la IA falla, se usa el banco de casos y la sesión sigue", async ({ page }) => {
    errores = vigilarErrores(page);
    await simularIA(page, b => b.tools[0].name === "report_pretest" ? {status: 500} : {tool: "report_preguntas", input: {preguntas: []}});
    await abrirConClave(page); await conTodoElBanco(page); await docLargo(page, 12);
    await page.fill("#estTema", "Kawasaki");
    await page.click("#estGo");
    await expect(page.locator("#estBox")).toContainText("del banco sobre este tema", {timeout: 20_000});
    expect(await page.evaluate(() => !!S.estudio.actual.pre.ia)).toBe(false);
    expect(errores.every(e => /Failed to load resource/.test(e))).toBe(true); errores.length = 0;   // el 500 simulado
  });

  test("se puede apagar el pre-test de la IA; sin clave no se ofrece", async ({ page }) => {
    errores = vigilarErrores(page);
    const pet = await simularIA(page, () => ({tool: "report_preguntas", input: {preguntas: []}}));
    await abrirConClave(page); await docLargo(page, 12);
    await abrirOpciones(page);
    await expect(page.locator("#estPreIA")).toBeChecked();
    await page.uncheck("#estPreIA");
    await page.click("#estGo");
    expect(pet.some(x => x.tools[0].name === "report_pretest")).toBe(false);
    await page.evaluate(() => { S.estudio.actual = null; save(); });
    await page.goto("/"); await page.evaluate(() => localStorage.removeItem("medipulse_api_key")); await page.reload();
    await page.click("nav [data-go=estudio]");
    await abrirOpciones(page);
    await expect(page.locator("#estPreIA")).toHaveCount(0);
  });
});
