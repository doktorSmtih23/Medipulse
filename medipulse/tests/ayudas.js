// Utilidades compartidas por las pruebas.
const path = require("path"), fs = require("fs");
const { expect } = require("@playwright/test");

// ---------- Servidor de la beta (Supabase) simulado: Auth y REST (esta última, para sincronizar entre
// dispositivos). Nunca se llega al servidor real: todo lo intercepta Playwright. ----------
const URL_SB = fs.readFileSync(path.join(__dirname, "..", "data", "servidor.js"), "utf8").match(/url: "(https:\/\/[^"]+)"/)[1];
const b64 = o => Buffer.from(JSON.stringify(o)).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
const token = email => `${b64({alg: "HS256"})}.${b64({email, role: "authenticated"})}.firma`;
const SESION = email => ({access_token: token(email), refresh_token: "r-" + email, expires_in: 3600, user: {email}});
const jsonRoute = (route, status, body) => route.fulfill({status, headers: {"content-type": "application/json", "access-control-allow-origin": "*", "access-control-allow-headers": "*"}, body: JSON.stringify(body)});

// Activa el servidor en data/servidor.js y simula su API. authResponder(ruta, body) → [status, json] para
// /auth/v1/; restResponder(metodo, ruta, body) → [status, json] para /rest/v1/ (donde vive el progreso
// sincronizado). Sin restResponder, REST responde 204 sin datos, para que ninguna prueba sin sincronizar
// toque la red real por accidente.
async function conServidor(page, authResponder, {anon = "anon-publica", restResponder} = {}){
  const llamadas = [];
  await page.route("**/data/servidor.js", r => r.fulfill({contentType: "text/javascript", body: `const MP_SERVIDOR = {url: "${URL_SB}", anon: "${anon}"};`}));
  await page.route(URL_SB + "/auth/v1/**", async r => {
    if (r.request().method() === "OPTIONS") return jsonRoute(r, 200, {});
    const ruta = r.request().url().slice((URL_SB + "/auth/v1/").length), body = r.request().postDataJSON();
    llamadas.push({ruta, body, apikey: r.request().headers()["apikey"]});
    const [st, d] = await authResponder(ruta, body); return jsonRoute(r, st, d);
  });
  await page.route(URL_SB + "/rest/v1/**", async r => {
    if (r.request().method() === "OPTIONS") return jsonRoute(r, 200, {});
    const ruta = r.request().url().slice((URL_SB + "/rest/v1/").length), body = r.request().postDataJSON();
    const [st, d] = restResponder ? await restResponder(r.request().method(), ruta, body) : [204, null];
    return jsonRoute(r, st, d);
  });
  return llamadas;
}

// La app practica por defecto solo casos auditados. Las pruebas de otra cosa que necesitan casos concretos del
// banco entero hacen lo que haría el usuario: marcar «Incluir casos sin auditar» (tests/auditados.spec.js).
const conTodoElBanco = page => page.evaluate(() => { prac().sinAuditar = true; save(); rebuild(); if (currentView === "banco") renderBanco(); });

const PDF_PRUEBA = path.join(__dirname, "fixtures", "articulo-prueba.pdf");

// Junta los errores de JavaScript de la página. Al final de cada prueba: expect(errores).toEqual([]).
function vigilarErrores(page, {ignorar = []} = {}){
  const errores = [];
  const ok = m => ignorar.some(r => r.test(m));
  page.on("pageerror", e => { if (!ok(e.message)) errores.push(e.message); });
  page.on("console", m => { if (m.type() === "error" && !ok(m.text())) errores.push(m.text()); });
  page.on("dialog", d => d.accept());
  return errores;
}

// Simula la API de Claude. `responder(body)` devuelve:
//   {tool: "nombre", input: {...}}  → respuesta con herramienta (callForTool)
//   {json: {...}}                    → respuesta de texto JSON (output_config.format)
//   {status: 500}                    → error del servicio
// Devuelve la lista de peticiones recibidas para revisar qué se envió.
async function simularIA(page, responder){
  const peticiones = []; peticiones.auditorias = [];
  const ev = (t, d) => `event: ${t}\ndata: ${JSON.stringify(d)}\n\n`;
  await page.route("https://api.anthropic.com/**", async route => {
    const body = route.request().postDataJSON();
    // La revisión de distractores (segunda pasada) se lleva aparte: las pruebas que cuentan o leen «la última petición» miran solo lo que pidieron ellas.
    if (body.tools && body.tools[0] && body.tools[0].name === "report_auditoria") peticiones.auditorias.push(body); else peticiones.push(body);
    const r = await responder(body);
    if (r.status) return route.fulfill({status: r.status, headers: {"content-type": "application/json", "access-control-allow-origin": "*"},
      body: JSON.stringify({type: "error", error: {type: "api_error", message: "simulado"}})});
    const block = r.tool ? {type: "tool_use", id: "toolu_1", name: r.tool, input: {}} : {type: "text", text: ""};
    const delta = r.tool ? {type: "input_json_delta", partial_json: JSON.stringify(r.input)} : {type: "text_delta", text: JSON.stringify(r.json)};
    const sse = ev("message_start", {type: "message_start", message: {id: "msg_1", type: "message", role: "assistant", model: "simulado", content: [], stop_reason: null, stop_sequence: null, usage: {input_tokens: 1, output_tokens: 1}}})
      + ev("content_block_start", {type: "content_block_start", index: 0, content_block: block})
      + ev("content_block_delta", {type: "content_block_delta", index: 0, delta})
      + ev("content_block_stop", {type: "content_block_stop", index: 0})
      + ev("message_delta", {type: "message_delta", delta: {stop_reason: r.tool ? "tool_use" : "end_turn", stop_sequence: null}, usage: {output_tokens: 5}})
      + ev("message_stop", {type: "message_stop"});
    await route.fulfill({status: 200, headers: {"content-type": "text/event-stream", "access-control-allow-origin": "*"}, body: sse});
  });
  return peticiones;
}

// Igual que simularIA, pero para Gemini: la respuesta es un JSON dentro de candidates[0].content.parts[0].text.
// responder(body) devuelve {json} (respuesta buena), {status, msg} (error) o {json, fin: "MAX_TOKENS"}.
async function simularGemini(page, responder){
  const peticiones = [];
  const cors = {"access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "POST, OPTIONS"};
  await page.route("https://generativelanguage.googleapis.com/**", async route => {
    const req = route.request();
    if (req.method() === "OPTIONS") return route.fulfill({status: 204, headers: cors});
    const body = req.postDataJSON(); peticiones.push({url: req.url(), clave: req.headers()["x-goog-api-key"], body});
    const r = await responder(body);
    if (r.status) return route.fulfill({status: r.status, headers: {...cors, "content-type": "application/json"}, body: JSON.stringify({error: {message: r.msg || "simulado"}})});
    await route.fulfill({status: 200, headers: {...cors, "content-type": "application/json"},
      body: JSON.stringify({candidates: [{content: {parts: [{text: JSON.stringify(r.json)}]}, finishReason: r.fin || "STOP"}]})});
  });
  return peticiones;
}
async function abrirConGemini(page){
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("medipulse_gemini_key", "AIzaPrueba123"));
  await page.reload();
}

async function abrirConClave(page){
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("medipulse_api_key", "sk-ant-prueba"));
  await page.reload();
}

// Sube el PDF de prueba desde Fuentes y espera a que abra su detalle.
async function subirPdf(page, archivo = PDF_PRUEBA){
  await page.click("nav [data-go=lib]");
  await page.setInputFiles("#pdfIn", archivo);
  await expect(page.locator('#genCard [data-gt="read"]')).toBeVisible({timeout: 30_000});
}

// Sin desplazamiento horizontal en la pantalla actual.
const sinDesborde = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

// Abre las «Opciones de la sesión». Si la pantalla se vuelve a dibujar justo después del clic, el plegable
// se cierra de nuevo: se reintenta hasta que quede abierto (y visible el contenido).
async function abrirOpciones(page){
  await expect(async () => {
    if (!(await page.locator('[data-pleg="estopc"]').evaluate(d => d.open))) await page.click('[data-pleg="estopc"] summary', {timeout: 2000});
    await expect(page.locator('[data-pleg="estopc"] .pleg-in').first()).toBeVisible({timeout: 1000});
    // La app anota que quedó abierto en un evento posterior al clic; si se redibuja antes, el panel vuelve cerrado.
    expect(await page.evaluate(() => PLEG.estopc)).toBe(true);
  }).toPass({timeout: 15000});
}

module.exports = {conTodoElBanco,  abrirOpciones, PDF_PRUEBA, vigilarErrores, simularIA, simularGemini, abrirConGemini, abrirConClave, subirPdf, sinDesborde, conServidor, token, SESION, b64 };
