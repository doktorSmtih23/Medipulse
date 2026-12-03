// Fase 3 (estudio-tablero.js): tablero de destrezas con tendencias y sesión de control sin IA.
const { test, expect } = require("@playwright/test");
const { vigilarErrores, simularIA, abrirConClave, subirPdf, sinDesborde } = require("./ayudas");

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));
const terminarBloque = page => page.evaluate(() => { S.estudio.actual.fase.ini -= 3600000; estTic(); });
// Historial: lista de sesiones {ok, control, guia, calib, dias} más antiguas primero.
const historial = (page, ses) => page.evaluate(ses => { const D = estD(); D.ses = ses.map((x, i) => ({id: "h" + i, tema: "T", ini: Date.now() - (ses.length - i) * 864e5 * (x.dias || 0.5), fin: Date.now(), ritmo: "25/5", hora: 10, bloques: 1, completos: 1, min: 10, puntos: 2, auto: [], pausas: 0,
  control: !!x.control, rev: x.ok == null ? undefined : {n: 10, ok: x.ok, parcial: 10 - x.ok, mal: 0, expl: 0}, guia: x.si == null ? undefined : {n: 4, respondidas: 4, si: x.si, medio: 0, no: 4 - x.si},
  calib: x.calib})); save(); }, ses);
const abrirEstudio = async page => { await page.goto("/"); await page.click("nav [data-go=estudio]"); await page.click('[data-pleg="esttab"] summary'); };

test("sin datos el tablero lo dice, sin cifras inventadas", async ({ page }) => {
  errores = vigilarErrores(page); await abrirEstudio(page);
  await expect(page.locator("#estTabVacio")).toContainText("Aún no hay datos");
  await expect(page.locator("#estTablero")).toHaveCount(0);
});

test("el tablero muestra recuerdo, memoria sin apoyo, calibración y autonomía, con tendencia solo cuando se puede comparar", async ({ page }) => {
  errores = vigilarErrores(page); await page.goto("/");
  const antes = Array.from({length: 5}, () => ({ok: 5, si: 1}));
  const ahora = Array.from({length: 5}, () => ({ok: 8, si: 3, calib: {cual: "post", seguro: 2, seguroOk: 1, dudo: 0, dudoOk: 0, adivino: 0, adivinoOk: 0, malSeguro: ["a"]}}));
  await historial(page, [...antes, ...ahora]);
  await page.click("nav [data-go=estudio]"); await page.click('[data-pleg="esttab"] summary');
  const t = page.locator("#estTablero");
  await expect(t).toContainText("Recuerdo de lo que escribes");
  await expect(t).toContainText("65 %");                      // últimas 10 sesiones revisadas: (5·5 + 5·8) / 100
  await expect(t.locator('[title="subió frente a tus 5 sesiones anteriores"]').first()).toBeVisible();
  await expect(t).toContainText("Memoria sin apoyo");
  await expect(t).toContainText("Cuando marcaste «seguro» acertaste 5 de 10; 5 errores con seguridad");
  await expect(t).toContainText("aún no has hecho una sesión de control");
  expect(await sinDesborde(page)).toBe(true);
  // con pocas sesiones no hay flecha: no se inventa una tendencia
  await historial(page, [{ok: 8}, {ok: 9}]);
  await page.reload(); await page.click("nav [data-go=estudio]"); await page.click('[data-pleg="esttab"] summary');
  await expect(page.locator("#estTablero")).toContainText("Recuerdo de lo que escribes");
  await expect(page.locator('#estTablero [title^="s"], #estTablero [title^="b"], #estTablero [title^="i"]')).toHaveCount(0);
});

test("autonomía: se compara lo que sale en control (sin IA) con lo que sale con IA", async ({ page }) => {
  errores = vigilarErrores(page); await page.goto("/");
  await historial(page, [...Array.from({length: 4}, () => ({ok: 9})), {ok: 8, control: true}]);
  await page.click("nav [data-go=estudio]"); await page.click('[data-pleg="esttab"] summary');
  await expect(page.locator("#estTablero")).toContainText("En control, sin IA: 80 %. Con IA: 90 %.");
  await expect(page.locator("#estTablero")).toContainText("se parece");
  await historial(page, [...Array.from({length: 4}, () => ({ok: 9})), {ok: 4, control: true}]);
  await page.reload(); await page.click("nav [data-go=estudio]"); await page.click('[data-pleg="esttab"] summary');
  await expect(page.locator("#estTablero")).toContainText("Por tu cuenta te va menos bien");
});

test("se sugiere una sesión de control solo con apoyo medio o bajo y si pasaron más de 14 días; el botón la prepara", async ({ page }) => {
  errores = vigilarErrores(page);
  await abrirEstudio(page);
  await historial(page, Array.from({length: 3}, () => ({ok: 8})));
  await page.reload(); await page.click("nav [data-go=estudio]"); await page.click('[data-pleg="esttab"] summary');
  await expect(page.locator("#estHacerControl")).toHaveCount(0);   // sin clave todo es ya sin IA: no se sugiere
  await page.evaluate(() => localStorage.setItem("medipulse_api_key", "sk-ant-prueba")); await page.reload();
  await page.click("nav [data-go=estudio]"); await page.click('[data-pleg="esttab"] summary');
  await expect(page.locator("#estHacerControl")).toBeVisible();
  await page.click("#estHacerControl");
  await expect(page.locator("#estControl")).toBeChecked();
  await expect(page.locator("#estControlNota")).toContainText("estudias por tu cuenta");
  // un control reciente: ya no se sugiere
  await historial(page, [...Array.from({length: 3}, () => ({ok: 8, dias: 1})), {ok: 8, control: true, dias: 0.1}]);
  await page.reload(); await page.click("nav [data-go=estudio]"); await page.click('[data-pleg="esttab"] summary');
  await expect(page.locator("#estHacerControl")).toHaveCount(0);
  // apoyo alto (pocas sesiones): tampoco
  await historial(page, [{ok: 8}]);
  await page.reload(); await page.click("nav [data-go=estudio]"); await page.click('[data-pleg="esttab"] summary');
  await expect(page.locator("#estHacerControl")).toHaveCount(0);
});

test("sesión de control: no hace ninguna llamada a la IA, se marca como control y se guarda así; la revisión sigue disponible para medir", async ({ page }) => {
  errores = vigilarErrores(page);
  const pet = await simularIA(page, b => b.tools[0].name === "report_revision_memoria"
    ? {tool: b.tools[0].name, input: {items: [{ref: "p1", veredicto: "correcto", comentario: "Bien.", correccion: "", page: 0, cita: ""}], resumen: {entiende_bien: [], confusiones: [], repasar: []}}}
    : {tool: b.tools[0].name, input: {preguntas: [], antes: [], previo: []}});
  await abrirConClave(page); await subirPdf(page);
  await page.click("nav [data-go=estudio]");
  await page.selectOption("#estDoc", await page.evaluate(() => S.sources.at(-1).id));
  await expect(page.locator("#estTema")).not.toHaveValue("");
  await page.check("#estControl");
  await page.click("#estGo");
  expect(await page.evaluate(() => ({control: S.estudio.actual.control, paso: S.estudio.actual.paso, plIA: S.estudio.actual.plIA, guia: S.estudio.actual.guia.length}))).toEqual({control: true, paso: "antes", plIA: false, guia: 0});
  await expect(page.locator("#estBox")).toContainText("control sin IA");
  if (await page.locator("#estSaltar").count()) await page.click("#estSaltar");
  await page.click("#estLeer"); await terminarBloque(page);
  await page.fill("#estRec", "1. Algo"); await page.click("#estComp");
  expect(pet.length).toBe(0);                                  // ni pre-test, ni plantilla, ni preguntas, ni enfoque
  await page.click("#estRevMem");
  await expect(page.locator("#estRevMem")).toHaveCount(0);
  expect(pet.map(x => x.tools[0].name)).toEqual(["report_revision_memoria"]);
  await page.click("#estCerrar"); await page.click("#estGuardar");
  const ses = await page.evaluate(() => S.estudio.ses.at(-1));
  expect(ses.control).toBe(true); expect(ses.rev.n).toBe(1);
  expect(await page.evaluate(() => estNuevo.control)).toBe(false);   // la siguiente sesión no queda en control por inercia
});

test("sin clave no se ofrece la sesión de control (todo ya es sin IA)", async ({ page }) => {
  errores = vigilarErrores(page); await page.goto("/");
  await page.click("nav [data-go=estudio]");
  await expect(page.locator("#estControl")).toHaveCount(0);
});
