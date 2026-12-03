// «🩺 Casos» del Taller (js/taller-casos.js): los tipos de caso y las cantidades se adaptan al documento
// (guía, revisión o estudio), solo se muestran los conteos que existen, y cada caso se guarda con su tipo.
const { test, expect } = require("@playwright/test");
const { vigilarErrores, simularIA, abrirConClave, subirPdf, sinDesborde } = require("./ayudas");

const CASOS = {fichas: [], questions: [
  {qtype: "caso", clase: "diferenciales", specialty: "Medicina Interna", area: "Neurología", topic: "Parkinson · Diferenciales", vignette: "Hombre de 70 años con temblor…",
    options: ["Parkinson", "Temblor esencial", "Parálisis supranuclear", "Atrofia multisistémica"], correct: 0, whyCorrect: "Por el temblor de reposo.", pearl: "", trap: "", page: 1, citas: [],
    porOpcion: ["Correcta: temblor de reposo.", "No: es de acción.", "No: da caídas tempranas.", "No: da disautonomía."]},
  {qtype: "critica", clase: "diseno", specialty: "Medicina Interna", area: "Neurología", topic: "Ensayo · Diseño", vignette: "¿Qué sesgo…?",
    options: ["Selección", "Memoria", "Detección", "Ninguno"], correct: 2, whyCorrect: "Por el cegamiento.", pearl: "", trap: "", page: 1, citas: []}]};

let errores, peticiones;
test.beforeEach(async ({ page }) => {
  errores = vigilarErrores(page);
  peticiones = await simularIA(page, () => ({json: CASOS}));
  await abrirConClave(page);
  await subirPdf(page);
});
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

// Abre la sección de casos con el documento marcado como «design» (GPC, REV, ECA…).
async function abrirCasos(page, design){
  await page.evaluate(d => { const s = S.sources[0]; s.design = d; gen.casos = null; save(); }, design);
  await page.click('#genCard [data-gt="ai"]');
  await page.click('[data-gsub="casos"]');
  await expect(page.locator("#casosBox")).toBeVisible();
}

test("la pestaña se llama «Fichas y casos» y tiene dos secciones; las fichas automáticas siguen igual", async ({ page }) => {
  await expect(page.locator('#genCard [data-gt="ai"]')).toContainText("Fichas y casos");
  await page.click('#genCard [data-gt="ai"]');
  await expect(page.locator('[data-gsub="fichas"]')).toHaveClass(/on/);
  await expect(page.locator("#aGo")).toBeVisible();
  await expect(page.locator("#gBody")).not.toContainText("Preguntas directas");
  await expect(page.locator("#gBody")).not.toContainText("Personalizar");
});

test("con una revisión: sus cuatro tipos de caso, sin «Lo que encontré» si no hay recomendaciones graduadas, y sin desbordar", async ({ page }) => {
  await abrirCasos(page, "REV");
  await expect(page.locator("#casosBox .tag")).toContainText("Revisión");
  await expect(page.locator("#casosBox .ct b")).toHaveText(["🩺 Conducta", "🔎 Diagnóstico", "🔀 Diferenciales", "📏 Datos duros"]);
  await expect(page.locator("#casosBox")).not.toContainText("Lo que encontré");
  await expect(page.locator("#casosBox")).not.toContainText("recomendaciones graduadas");
  await expect(page.locator("#cGo")).toHaveText("🩺 Crear 10 casos");
  await page.click('[data-cmas="diferenciales"]');
  await expect(page.locator("#cGo")).toHaveText("🩺 Crear 11 casos");
  await page.click('[data-cmenos="conducta"]');
  await expect(page.locator("#cGo")).toHaveText("🩺 Crear 10 casos");
  expect(await sinDesborde(page)).toBe(true);
});

test("con un estudio original: diseño, resultados, aplicabilidad y desenlace sustituto", async ({ page }) => {
  await abrirCasos(page, "ECA");
  await expect(page.locator("#casosBox .ct b")).toHaveText(["🔬 Diseño y sesgos", "📊 Resultados con cifras", "🩺 ¿Cambia tu conducta?", "⚖️ Desenlace sustituto"]);
});

test("con una guía: «Lo que no se hace» y los conteos solo aparecen si el tema tiene esas recomendaciones", async ({ page }) => {
  const prop = (recs) => page.evaluate(recs => { const orig = recsPorGrado; recsPorGrado = () => recs;
    try { const sel = {pages: ["x"], nums: [1]}; return {tipos: casosPropuesta("guia", sel).tipos.map(t => t.k), hall: casosHallazgos("guia", sel)}; } finally { recsPorGrado = orig; } }, recs);
  const sinNo = await prop([{grupo: "hace", cifras: []}, {grupo: "hace", cifras: ["5 días"]}]);
  expect(sinNo.tipos).toEqual(["conducta", "diagnostico", "umbrales"]);
  expect(sinNo.hall).toEqual([[2, "recomendaciones «hacer»"], [1, "con cifras o dosis"]]);
  const conNo = await prop([{grupo: "hace", cifras: []}, {grupo: "no", cifras: []}]);
  expect(conNo.tipos).toEqual(["conducta", "nohacer", "diagnostico", "umbrales"]);
  expect(conNo.hall.map(h => h[1])).toEqual(["recomendaciones «hacer»", "«no hacer»"]);
});

test("crear casos: la petición pide cada clase con su cantidad, sin fichas, y cada caso se guarda con su tipo de pregunta", async ({ page }) => {
  await abrirCasos(page, "REV");
  await page.click("#cGo");
  await expect(page.locator("#candList")).toBeVisible();
  await expect(page.locator("#cStatus .spin")).toHaveCount(0);
  // Se piden en tandas de hasta 6: entre todas están todas las clases pedidas
  const pide = peticiones.map(p => p.messages[0].content.map(b => b.text).join("\n")).join("\n");
  expect(pide).toContain("Genera solo casos");
  expect(pide).toContain('de clase "diferenciales"');
  expect(pide).not.toContain('de clase "nohacer"');
  expect(peticiones.at(-1).system).toContain("La opción correcta no debe delatarse por ser la más larga");
  await page.click("#candSave");
  expect(await page.evaluate(() => S.userQ.map(q => [q.topic, q.tipo]))).toEqual([["Parkinson · Diferenciales", "diagnostico"], ["Ensayo · Diseño", "critica"]]);
  // El análisis de cada opción se pide y se guarda (el segundo caso no lo trae: queda sin él)
  expect(peticiones.at(-1).system).toContain('"porOpcion" tiene una frase por opción');
  expect(await page.evaluate(() => S.userQ.map(q => q.porOpcion && q.porOpcion[1]))).toEqual(["No: es de acción.", undefined]);
});

test("dificultad: cuatro niveles, y debajo se lee qué significa el elegido (en el celular no hay texto emergente)", async ({ page }) => {
  await abrirCasos(page, "REV");
  await expect(page.locator("[data-lv]")).toHaveText(["Básica", "Examen de residencia", "Difícil", "Especialista"]);
  await expect(page.locator("#cNivel")).toContainText("Examen de residencia: aplicación clínica");
  await page.click('[data-lv="avanzada"]');
  await expect(page.locator("#cNivel")).toContainText("Especialista: nivel de subespecialidad");
  await expect(page.locator("#cNivel")).toContainText("residentes y especialistas");
  await page.click('[data-lv="dificil"]'); await page.click("#cGo");
  await expect(page.locator("#candList")).toBeVisible();
  expect(peticiones.at(-1).messages[0].content.map(b => b.text).join("\n")).toContain("Dificultad: Difícil (distractores muy parecidos");
  // el nivel elegido queda guardado en cada caso, con la misma escala del banco
  await page.click('[data-lv="basica"]');   // cambiar el nivel después de generar no altera lo ya generado
  await page.click("#candSave");
  expect(await page.evaluate(() => S.userQ.map(q => [q.difficulty, nivelCaso(q)]))).toEqual([["dificil", "dificil"], ["dificil", "dificil"]]);
});

test("desde Casos → Crear → «Generar desde tu PDF», el documento abre directamente en «🩺 Casos»", async ({ page }) => {
  await page.click("nav [data-go=banco]");
  await page.click('[data-go="new"]'); await page.click('[data-nt="g"]');
  await page.click("[data-gen]");
  await expect(page.locator("#casosBox")).toBeVisible();
  await expect(page.locator('[data-gsub="casos"]')).toHaveClass(/on/);
});

test("el tema se elige dentro de la sección y la cantidad de cada tipo se escribe; hay un tope por vez", async ({ page }) => {
  await page.evaluate(() => { const s = S.sources[0]; s.indice = {v: 99, fuente: "ia", items: [{title: "Diagnóstico", from: 1, to: 1, lvl: 1}, {title: "Tratamiento", from: 2, to: 2, lvl: 1}]}; save(); });
  await abrirCasos(page, "REV");
  await expect(page.locator("#cTema option")).toHaveText([/Todo el documento/, /Diagnóstico/, /Tratamiento/]);
  await page.selectOption("#cTema", "1");
  await expect(page.locator("#cTema")).toHaveValue("1");
  expect(await page.evaluate(() => temaActual().title)).toBe("Tratamiento");
  // Escribir la cantidad: 12 casos de diferenciales.
  await page.fill('[data-ccant="diferenciales"]', "12"); await page.locator('[data-ccant="diferenciales"]').dispatchEvent("change");
  await expect(page.locator("#cGo")).toHaveText("🩺 Crear 20 casos");
  // Más de 30 por vez: lo dice y no deja crear.
  await page.fill('[data-ccant="conducta"]', "20"); await page.locator('[data-ccant="conducta"]').dispatchEvent("change");
  await expect(page.locator("#casosBox")).toContainText("Máximo 30 casos por vez");
  await expect(page.locator("#cGo")).toBeDisabled();
  expect(await sinDesborde(page)).toBe(true);
});

test("estilo de examen: se elige de las reconstrucciones, reparte los casos como ese examen y va en la petición", async ({ page }) => {
  await page.evaluate(() => { S.recons = [{id: "rc1", univ: "UdeA", anio: "2026", fecha: 1, titulo: "x", muestras: ["Paciente de 42 años con fiebre y cefalea de 3 días, ¿cuál es la conducta inicial?"],
    perfil: {n: 100, areas: {}, tipos: {conducta: 50, diagnostico: 30, critica: 0, datos: 20}, casos: 80, conOpc: 90, palabras: 35, temas: []}}]; save(); });
  await abrirCasos(page, "REV");
  await page.click('[data-cest="rc1"]');
  await expect(page.locator("#cRepartir")).toBeVisible();
  const total = await page.evaluate(() => casosTotal(gen.casos));
  await page.click("#cRepartir");
  expect(await page.evaluate(() => casosTotal(gen.casos))).toBe(total);
  expect(await page.evaluate(() => gen.casos.cant.conducta)).toBe(Math.round(total * 0.5));
  expect(await sinDesborde(page)).toBe(true);
  await page.click("#cGo");
  await expect(page.locator("#candList")).toBeVisible();
  const pide = peticiones.at(-1).messages[0].content.map(b => b.text).join("\n");
  expect(pide).toContain("Estilo del examen UdeA 2026");
  expect(pide).toContain("nunca de los ejemplos");
});

test("30 casos se piden en tandas de hasta 6 (ninguna respuesta llega al máximo de la IA) y cada tanda sabe lo que ya se creó", async ({ page }) => {
  await abrirCasos(page, "REV");
  for (const [k, v] of [["conducta", 15], ["diferenciales", 15], ["diagnostico", 0], ["datos", 0]]) {
    await page.fill(`[data-ccant="${k}"]`, String(v)); await page.locator(`[data-ccant="${k}"]`).dispatchEvent("change"); }
  const n = await page.evaluate(() => casosTotal(gen.casos));
  await expect(page.locator("#cEst")).toContainText(`en ${Math.ceil(n / 6)} tandas de hasta 6`);
  const antes = peticiones.length;
  await page.click("#cGo");
  await expect(page.locator("#candList")).toBeVisible();
  await expect(page.locator("#cStatus .spin")).toHaveCount(0, {timeout: 30_000});
  await expect.poll(() => peticiones.length - antes).toBe(Math.ceil(n / 6));
  const pedidos = peticiones.slice(antes).map(p => p.messages[0].content.map(b => b.text).join("\n"));
  const cuantos = t => [...t.matchAll(/- (\d+) de clase/g)].reduce((a, m) => a + +m[1], 0);
  expect(pedidos.map(cuantos).every(x => x <= 6)).toBe(true);
  expect(pedidos.map(cuantos).reduce((a, b) => a + b, 0)).toBe(n);
  expect(pedidos[0]).not.toContain("Ya creaste casos");
  expect(pedidos[1]).toContain("Ya creaste casos sobre estos temas");
  expect(pedidos[1]).toContain("Parkinson · Diferenciales");
});

test("si una tanda falla, se conservan los casos de las anteriores y se dice qué pasó", async ({ page }) => {
  let llamadas = 0;
  errores.splice(0); page.removeAllListeners("console"); page.removeAllListeners("pageerror");
  page.on("pageerror", e => errores.push(e.message));   // el 400 simulado sale en la consola como recurso fallido: es esperado
  await page.unrouteAll({behavior: "ignoreErrors"});
  await simularIA(page, b => (b.tools && b.tools[0].name === "report_auditoria" ? {json: {}} : ++llamadas === 2 ? {status: 400} : {json: CASOS}));   // la revisión de distractores no cuenta como tanda
  await abrirCasos(page, "REV");
  await page.fill('[data-ccant="diferenciales"]', "10"); await page.locator('[data-ccant="diferenciales"]').dispatchEvent("change");
  await page.click("#cGo");
  await expect(page.locator("#cStatus")).toContainText("Se conservan los 2 casos de las tandas anteriores", {timeout: 60_000});
  await expect(page.locator("#candList .cand")).toHaveCount(2);
});
