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

test("cambios en los dos dispositivos sin combinar: se fusionan, sin preguntar nada", async ({ page }) => {
  // Datos propios ya presentes antes del primer contacto con el servidor (nunca se sincronizó este
  // dispositivo): un conflicto real, no una secuencia. Antes esto abría un confirm() preguntando cuál
  // conservar (y se perdía el otro); ahora se combinan los dos y no debe aparecer ningún diálogo.
  await page.addInitScript(() => localStorage.setItem("medipulse_v2", JSON.stringify({srs: {q2: {b: 1, due: Date.now(), n: 1, ok: 1, last: Date.now()}}, log: {"2026-01-01": {sec: 300, q: 5, ok: 4, c: 0}}})));
  let subido = null, dialogos = 0;
  page.on("dialog", () => { dialogos++; });
  await conServidor(page, () => [200, SESION("ana@ejemplo.com")], {restResponder: (metodo, ruta, body) => {
    if (metodo === "GET") return [200, [{datos: {srs: {q9: {b: 1, due: Date.now(), n: 1, ok: 1, last: Date.now()}}, log: {"2026-01-01": {sec: 600, q: 3, ok: 2, c: 1}}}, actualizado: "2026-01-01T00:00:00Z"}]];
    if (metodo === "POST") { subido = body[0].datos; return [200, [{user_id: "u1", datos: body[0].datos, actualizado: "2026-01-02T00:00:00Z"}]]; }
    return [204, null];
  }});
  await entrar(page);
  // Los dos ítems de progreso quedan: nada se pierde ni se pregunta.
  await expect.poll(() => page.evaluate(() => Object.keys(S.srs).sort())).toEqual(["q2", "q9"]);
  await expect.poll(() => page.evaluate(() => S.log["2026-01-01"])).toEqual({sec: 900, q: 8, ok: 6, c: 1, esp: {}});
  expect(dialogos).toBe(0);
  // Y lo combinado se sube al servidor, para que el otro dispositivo también lo vea la próxima vez.
  await expect.poll(() => subido && Object.keys(subido.srs).sort()).toEqual(["q2", "q9"]);
});

test("importar un respaldo no deja la marca de sincronización vieja: el próximo sync no lo suma como si fuera actividad nueva", async ({ page }) => {
  await page.goto("/");
  const q = await page.evaluate(async () => {
    const k = todayKey();
    // Este dispositivo ya había sincronizado antes (tiene una marca de un estado previo, de antes de importar nada).
    S.log[k] = {sec: 100, q: 2, ok: 2, c: 0, esp: {}}; save(); sincMarcaGuardar("srv-1");
    // El usuario importa un respaldo viejo con 20 casos de ese mismo día.
    await aplicarRespaldo({srs: {}, log: {[k]: {sec: 600, q: 20, ok: 18, c: 0, esp: {}}}, userQ: [], notes: []}, {avisar: false});
    // El servidor, mientras tanto, ya tiene sus propios 20 casos de hoy (de otro dispositivo real).
    const marca = JSON.parse(localStorage.getItem("medipulse_sync_marca"));
    const base = JSON.parse(marca.local);
    const remoto = {log: {[k]: {sec: 600, q: 20, ok: 18, c: 0, esp: {}}}};
    return sincFusionar(S, remoto, base).log[k].q;
  });
  expect(q).toBe(20);   // no 40: el respaldo importado no debe sumarse como si fuera actividad nueva
});

test("si el servidor responde 200 sin la fila (POST sin return=representation útil), la marca no se queda vieja: el siguiente sync no vuelve a sumar lo mismo", async ({ page }) => {
  // Esto puede pasar de verdad: PostgREST/Supabase puede devolver 200 con cuerpo vacío o sin filas
  // aunque el dato sí haya quedado escrito (p. ej. bajo ciertas combinaciones de cabeceras o una
  // resolución de conflicto concurrente). sincEmpujar() antes solo guardaba la marca "if (fila)": si la
  // respuesta no traía la fila, la marca se quedaba con la de ANTES de este push, y el próximo sync creía
  // que todo lo de aquí seguía sin subir y lo sumaba de nuevo encima de lo que el servidor ya tenía.
  await conServidor(page, () => [200, SESION("ana@ejemplo.com")], {restResponder: (metodo) => metodo === "POST" ? [200, null] : [204, null]});
  await entrar(page);
  const r = await page.evaluate(async () => {
    const k = todayKey();
    S.log[k] = {sec: 300, q: 7, ok: 7, c: 0, esp: {}}; S.srs.q1 = {b: 1, due: Date.now(), n: 1, ok: 1, last: Date.now()}; save();
    await sincEmpujar();   // el servidor "guarda" los 7 casos pero responde 200 sin fila
    const marca = sincMarcaLeer();
    // El otro lado de la sincronización confirma que el push SÍ llegó: el servidor ya tiene estos 7 casos.
    const remoto = {datos: JSON.parse(JSON.stringify(S)), actualizado: "srv-1"};
    const cambioLocal = sincLocalCambio();
    const remotoNuevo = !!remoto && (!marca || marca.srv !== remoto.actualizado);
    const base = marca ? JSON.parse(marca.local) : {};
    return {marca, cambioLocal, remotoNuevo, fusionQ: sincFusionar(S, remoto.datos, base).log[k].q};
  });
  expect(r.cambioLocal).toBe(false);   // la marca ya refleja lo que de verdad se subió: no hay "cambio sin subir"
  expect(r.fusionQ).toBe(7);           // y si de todos modos se fusionara, no debe duplicar los 7 casos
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
