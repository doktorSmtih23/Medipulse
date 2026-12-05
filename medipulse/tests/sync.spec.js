// Sincronizar entre dispositivos (js/sync.js) con la cuenta de la beta: el progreso también se guarda en
// el servidor simulado y se trae en otro dispositivo. Nunca se llega al servidor real.
const { test, expect } = require("@playwright/test");
const { vigilarErrores, conServidor, SESION } = require("./ayudas");

let errores;
test.beforeEach(({ page }) => { errores = vigilarErrores(page); });
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

// Entra con el código del correo (como en cuenta.spec.js) para activar la sesión y, con ella, sincronizar.
async function entrar(page, correo = "ana@ejemplo.com"){
  await page.goto("/");
  await page.fill("#lgMail", correo); await page.click("#lgGo");
  await page.fill("#lgTok", "123456"); await page.click("#lgVer");
  await expect(page.locator("#loginGate")).toBeHidden();
}
const conDatos = page => page.evaluate(() => { grade("q2", 2); });   // progreso real: hasData() pasa a true

test("primera vez: sin nada en el servidor, sube lo que hay aquí", async ({ page }) => {
  let subido = null;
  await conServidor(page, () => [200, SESION("ana@ejemplo.com")], {restResponder: (metodo, ruta, body) => {
    if (metodo === "GET") return [200, []];
    if (metodo === "POST") { subido = body[0].datos; return [200, [{user_id: "u1", datos: body[0].datos, actualizado: "2026-01-01T00:00:00Z"}]]; }
    return [204, null];
  }});
  await entrar(page);
  await conDatos(page);
  await page.evaluate(() => sincFlush());
  await expect.poll(() => subido).not.toBeNull();
  expect(Object.keys(subido.srs).length).toBe(1);
  await page.click("nav [data-go=prog]");
  await expect(page.locator("#cuentaBox")).toContainText("Sincronizado con tu cuenta");
});

test("sin datos propios en juego, lo del servidor se trae sin preguntar", async ({ page }) => {
  await conServidor(page, () => [200, SESION("ana@ejemplo.com")], {restResponder: metodo => metodo === "GET"
    ? [200, [{datos: {srs: {q7: {b: 1, due: Date.now(), n: 1, ok: 1, last: Date.now()}}, log: {}, userH: [{id: "u9", specialty: "Pediatría", title: "Del otro", thresholds: []}]}, actualizado: "2026-01-01T00:00:00Z"}]]
    : [204, null]});
  await entrar(page);
  await expect.poll(() => page.evaluate(() => S.userH.map(h => h.title))).toEqual(["Del otro"]);
  await expect.poll(() => page.evaluate(() => Object.keys(S.srs))).toEqual(["q7"]);
});

test("cambios en los dos dispositivos sin combinar: pregunta y respeta lo elegido (el diálogo se acepta solo)", async ({ page }) => {
  // Datos propios ya presentes antes del primer contacto con el servidor (nunca se sincronizó este
  // dispositivo): un conflicto real, no una secuencia. vigilarErrores acepta todo diálogo (confirm)
  // automáticamente: por eso esta prueba cubre la rama «usar lo remoto».
  await page.addInitScript(() => localStorage.setItem("medipulse_v2", JSON.stringify({srs: {q2: {b: 1, due: Date.now(), n: 1, ok: 1, last: Date.now()}}, log: {}})));
  await conServidor(page, () => [200, SESION("ana@ejemplo.com")], {restResponder: (metodo) => metodo === "GET"
    ? [200, [{datos: {srs: {q9: {b: 1, due: Date.now(), n: 1, ok: 1, last: Date.now()}}, log: {}}, actualizado: "2026-01-01T00:00:00Z"}]]
    : [204, null]});
  await entrar(page);
  await expect.poll(() => page.evaluate(() => Object.keys(S.srs))).toEqual(["q9"]);   // ganó lo remoto (diálogo aceptado)
});

test("si falla la conexión, no se pierde nada local ni se rompe la pantalla", async ({ page }) => {
  errores = vigilarErrores(page, {ignorar: [/status of 500/]});
  await conServidor(page, () => [200, SESION("ana@ejemplo.com")], {restResponder: () => [500, {}]});
  await entrar(page);
  await conDatos(page);
  await page.click("nav [data-go=prog]");
  await expect(page.locator("#cuentaBox")).toContainText("No se pudo sincronizar");
  expect(await page.evaluate(() => Object.keys(S.srs))).toEqual(["q2"]);
});

test("sin cuenta activa, nada intenta sincronizar", async ({ page }) => {
  await page.goto("/");
  await conDatos(page);
  expect(await page.evaluate(() => typeof sincActiva === "function" && sincActiva())).toBe(false);
});
