// Que al combinar o sincronizar no se pierdan, mezclen ni revivan datos (js/sync.js, js/fusion.js),
// y que todo lo que carga index.html esté disponible sin internet (sw.js).
const fs = require("fs"), path = require("path");
const { test, expect } = require("@playwright/test");
const { vigilarErrores, conServidor, SESION } = require("./ayudas");

let errores;
test.beforeEach(({ page }) => { errores = vigilarErrores(page, {ignorar: [/status of 500/]}); });
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

async function entrar(page, correo = "ana@ejemplo.com"){
  await page.fill("#lgMail", correo); await page.click("#lgGo");
  await page.fill("#lgTok", "123456"); await page.click("#lgVer");
  await expect(page.locator("#loginGate")).toBeHidden();
}

test("lo borrado o desarchivado en un lado no vuelve al combinar; lo editado en el otro se conserva", async ({ page }) => {
  await page.goto("/");
  const r = await page.evaluate(() => {
    const nota = (id, text, at = 1) => ({id, text, at});
    const comun = {notes: [nota("a", "uno"), nota("b", "dos")], hidden: {q1: 1}, srs: {q1: {n: 1}}, userQ: [{id: 1, q: "propia"}]};
    const base = {log: {}, ids: fusHuellas(comun)};
    const aqui = {notes: [], hidden: {}, srs: {}, userQ: []};
    const alla = JSON.parse(JSON.stringify(comun)); alla.notes[1] = nota("b", "dos editada", 5);
    const x = sincFusionar(aqui, alla, base), y = sincFusionar(alla, aqui, base);
    return [x, y].map(m => ({notas: m.notes.map(n => n.text), ocultas: Object.keys(m.hidden), srs: Object.keys(m.srs), propias: m.userQ.length}));
  });
  for (const m of r) expect(m).toEqual({notas: ["dos editada"], ocultas: [], srs: [], propias: 0});
});

test("dos preguntas distintas con el mismo número se conservan aunque una esté editada", async ({ page }) => {
  await page.goto("/");
  const r = await page.evaluate(() => {
    const aqui = {seq: 5, userQ: [{id: 5, q: "A", updated: 10}]}, alla = {seq: 5, userQ: [{id: 5, q: "B"}]};
    return [sincFusionar(aqui, alla, {}), sincFusionar(aqui, alla, {ids: fusHuellas({userQ: []})})].map(m => m.userQ.map(x => x.q).sort());
  });
  expect(r).toEqual([["A", "B"], ["A", "B"]]);
});

test("la misma pregunta con los campos en otro orden (así la devuelve el servidor) no se duplica", async ({ page }) => {
  await page.goto("/");
  const r = await page.evaluate(() => sincFusionar({userQ: [{id: 1, q: "A", src: "s"}], sims: [{d: 1, ok: 2}]},
    {userQ: [{src: "s", q: "A", id: 1}], sims: [{ok: 2, d: 1}]}, {}));
  expect([r.userQ.length, r.sims.length]).toEqual([1, 1]);
});

test("con datos de otra cuenta en el dispositivo, no se suben ni se mezclan; se puede empezar limpio", async ({ page }) => {
  let subidas = 0, correo = "ana@ejemplo.com";
  await conServidor(page, () => [200, SESION(correo)], {restResponder: metodo => {
    if (metodo === "GET") return [200, []];
    subidas++; return [200, [{actualizado: "t" + subidas}]];
  }});
  await page.goto("/"); await entrar(page);
  // Primero termina la sincronización que dispara el inicio de sesión: si sigue en curso, la de abajo queda en cola y
  // sube otra vez (este servidor simulado siempre responde vacío).
  await expect.poll(() => page.evaluate(() => sincEstado)).toBe("sincronizado");
  await page.evaluate(() => { grade("q2", 2); return sincronizar(); });
  await expect.poll(() => subidas).toBe(1);
  await page.evaluate(() => cerrarSesion());
  correo = "beto@ejemplo.com";
  await entrar(page, correo);
  await page.click("nav [data-go=prog]");
  await expect(page.locator("#cuentaBox")).toContainText("de otra cuenta");
  await page.evaluate(() => { grade("q3", 2); return sincronizar(); });
  expect(subidas).toBe(1);
  await page.click("#otraCuentaBtn");
  await expect.poll(() => page.evaluate(() => Object.keys(S.srs))).toEqual([]);
  await expect(page.locator("#cuentaBox")).toContainText("Sincronizado");
});

test("traer datos del servidor no toca la copia para deshacer una importación", async ({ page }) => {
  await conServidor(page, () => [200, SESION("ana@ejemplo.com")], {restResponder: metodo => metodo === "GET"
    ? [200, [{datos: {srs: {q7: {n: 1}}, log: {}}, actualizado: "t1"}]] : [204, null]});
  await page.addInitScript(() => localStorage.setItem("medipulse_v2_antes_de_importar", "COPIA"));
  await page.goto("/"); await entrar(page);
  await expect.poll(() => page.evaluate(() => Object.keys(S.srs))).toEqual(["q7"]);
  expect(await page.evaluate(() => localStorage.getItem("medipulse_v2_antes_de_importar"))).toBe("COPIA");
});

test("si la subida falla después de combinar, el siguiente intento no pisa lo de aquí", async ({ page }) => {
  let falla = true, subido = null;
  await conServidor(page, () => [200, SESION("ana@ejemplo.com")], {restResponder: (metodo, ruta, body) => {
    if (metodo === "GET") return [200, [{datos: {srs: {q9: {n: 1}}, log: {}}, actualizado: "t1"}]];
    if (falla) return [500, {}];
    subido = body[0].datos; return [200, [{actualizado: "t2"}]];
  }});
  await page.addInitScript(() => { if (!localStorage.getItem("medipulse_v2")) localStorage.setItem("medipulse_v2", JSON.stringify({srs: {q2: {n: 1}}, log: {}})); });
  await page.goto("/"); await entrar(page);
  await expect.poll(() => page.evaluate(() => sincEstado)).toBe("error");
  falla = false;
  await page.evaluate(() => sincronizar());
  await expect.poll(() => subido && Object.keys(subido.srs).sort()).toEqual(["q2", "q9"]);
  expect(await page.evaluate(() => Object.keys(S.srs).sort())).toEqual(["q2", "q9"]);
});

test("lo que se cambia mientras se sube queda pendiente de subir", async ({ page }) => {
  let soltar;
  await conServidor(page, () => [200, SESION("ana@ejemplo.com")], {restResponder: async metodo => {
    if (metodo === "GET") return [200, []];
    await new Promise(r => soltar = r); return [200, [{actualizado: "t1"}]];
  }});
  await page.goto("/"); await entrar(page);
  // Primero termina la sincronización que dispara el inicio de sesión: si sigue en curso cuando se marca una respuesta,
  // sube por su cuenta y se queda con «soltar», y la subida de la prueba no se libera nunca.
  await expect.poll(() => page.evaluate(() => sincEstado)).toBe("sincronizado");
  await page.evaluate(() => { grade("q2", 2); window.subida = sincEmpujar(); });
  await expect.poll(() => !!soltar).toBe(true);
  await page.evaluate(() => { grade("q3", 2); });
  soltar();
  expect(await page.evaluate(async () => { await window.subida; return sincLocalCambio(); })).toBe(true);
});

test("todo lo que carga index.html está en la lista sin conexión", () => {
  const leer = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  const sw = leer("sw.js");
  const faltan = [...leer("index.html").matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => !sw.includes(`"${f}"`));
  expect(faltan).toEqual([]);
});
