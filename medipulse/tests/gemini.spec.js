// IA con Gemini (js/gemini.js): convive con Claude. Se elige en Fuentes; las funciones con IA usan el proveedor elegido,
// con Neon para lo pesado y Hydrogen para lo ligero; los límites o caídas solo se informan. Nunca se usa la API real.
const { test, expect } = require("@playwright/test");
const { vigilarErrores, simularIA, simularGemini, abrirConGemini, abrirConClave, subirPdf } = require("./ayudas");

const FICHAS = {questions: [], fichas: [
  {specialty: "Medicina Interna", title: "AAV2-GAD fase II", badge: "Ensayo fase II", thresholds: [{label: "UPDRS (GAD)", val: "23.1 %"}], redFlag: "", trap: "", relevance: 5, why: "Ensayo", page: 1}]};
const TOOL = {name: "t", input_schema: {type: "object", properties: {a: {type: "string"}}}};
const llamar = (page, extra = {}) => page.evaluate(async extra => {
  try { return {ok: await callForTool(Object.assign({system: "Sistema", tools: [TOOL_PRUEBA], user: "Hola"}, extra), "t")}; } catch(e) { return {error: e.userMsg || e.message}; }
}, extra);

let errores;
test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await page.addInitScript(() => { window.TOOL_PRUEBA = {name: "t", input_schema: {type: "object", properties: {a: {type: "string"}}}}; }); });
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

test("Fuentes: dos campos de clave; con solo la de Gemini, la IA la usa sola y se puede volver a Claude", async ({ page }) => {
  await page.goto("/"); await page.click("nav [data-go=lib]"); await page.click("#aiDet > summary");
  await expect(page.locator("#keyIn")).toBeVisible(); await expect(page.locator("#gKeyIn")).toBeVisible();
  await expect(page.locator("#aiEstado")).toContainText("sin clave");
  await page.fill("#gKeyIn", "corta"); await page.click("#gKeySave");
  await expect(page.locator("#toast")).toContainText("completa, sin espacios");
  // las claves de Google no siempre empiezan por «AIza» (las nuevas, por ejemplo, empiezan por «AQ.»)
  await page.fill("#gKeyIn", "AQ.Ab8RN6Jprueba1234567890xyz"); await page.click("#gKeySave");
  await expect(page.locator("#aiEstado")).toContainText("usa Gemini");
  expect(await page.evaluate(() => [proveedor(), !!getKey(), !!claveWeb()])).toEqual(["gemini", true, false]);
  await expect(page.locator('[data-prov="claude"]')).toBeDisabled();
  // con las dos claves se elige
  await page.fill("#keyIn", "sk-ant-prueba"); await page.click("#keySave");
  await expect(page.locator('[data-prov="gemini"]')).toHaveClass(/on/);
  await page.click('[data-prov="claude"]');
  await expect(page.locator("#aiEstado")).toContainText("usa Claude");
  expect(await page.evaluate(() => [proveedor(), !!claveWeb(), S.aiProv])).toEqual(["claude", true, "claude"]);
  // las claves no van a la copia de seguridad ni a S
  expect(await page.evaluate(() => JSON.stringify(S).includes("AQ.Ab8"))).toBe(false);
});

test("callForTool con Gemini: modelo Neon (Hydrogen si es ligero), clave en el encabezado y esquema de la herramienta", async ({ page }) => {
  const peticiones = await simularGemini(page, () => ({json: {a: "hola"}}));
  await abrirConGemini(page);
  expect(await llamar(page)).toEqual({ok: {a: "hola"}});
  expect(await llamar(page, {light: true})).toEqual({ok: {a: "hola"}});
  expect(peticiones[0].url).toContain("/gemini-4-neon:generateContent");
  expect(peticiones[1].url).toContain("/gemini-4-hydrogen:generateContent");
  expect(peticiones[0].clave).toBe("AIzaPrueba123");
  expect(peticiones[0].body.generationConfig.responseJsonSchema.properties.a.type).toBe("string");
  expect(peticiones[0].body.contents[0].parts[0].text).toBe("Hola");
});

test("Gemini no reemplaza a Claude: con Claude elegido las llamadas siguen yendo a Anthropic", async ({ page }) => {
  const g = await simularGemini(page, () => ({json: {a: "g"}}));
  const c = await simularIA(page, () => ({tool: "t", input: {a: "c"}}));
  await abrirConClave(page);
  await page.evaluate(() => { setKeyGemini("AIzaPrueba123"); elegirProveedor("claude"); });
  expect((await llamar(page)).ok).toEqual({a: "c"});
  expect(g.length).toBe(0); expect(c.length).toBe(1);
  expect(c[0].model).toBe("claude-sonnet-5-5");
});

test("límite de uso, caída, clave inválida y respuesta cortada: solo se informa, sin cambiar de proveedor", async ({ page }) => {
  let caso = {status: 429, msg: "Resource has been exhausted (quota)"};
  const peticiones = await simularGemini(page, () => caso);
  await abrirConGemini(page);
  expect((await llamar(page)).error).toContain("límite de uso");
  caso = {status: 503, msg: "overloaded"};
  expect((await llamar(page)).error).toContain("no responde ahora");
  caso = {status: 400, msg: "API key not valid. Please pass a valid API key."};
  expect((await llamar(page)).error).toContain("clave de Gemini no es válida");
  caso = {json: {a: "x"}, fin: "MAX_TOKENS"};
  expect((await llamar(page)).error).toContain("incompleta");
  expect(await page.evaluate(() => proveedor())).toBe("gemini");
  expect(peticiones.length).toBe(4);   // sin reintentos ni cambio de proveedor
  // el navegador anota en consola cada respuesta con error HTTP: es lo esperado aquí
  expect(errores.every(e => /Failed to load resource/.test(e))).toBe(true); errores.length = 0;
});

test("la búsqueda web es de Claude: con Gemini lo dice y no envía nada", async ({ page }) => {
  const peticiones = await simularGemini(page, () => ({json: {}}));
  await abrirConGemini(page);
  const r = await llamar(page, {tools: [{type: "web_search_20260209", name: "web_search"}, {name: "t", input_schema: {type: "object"}}]});
  expect(r.error).toContain("búsqueda web de Claude");
  expect(peticiones.length).toBe(0);
});

test("generar fichas desde un PDF con Gemini: pasa por la revisión y sin costo", async ({ page }) => {
  const peticiones = await simularGemini(page, () => ({json: FICHAS}));
  await abrirConGemini(page);
  await subirPdf(page);
  await page.click('#genCard [data-gt="ai"]');
  await expect(page.locator("#genCard")).toContainText("Gemini Neon, gratis");
  await page.click("#aGo");
  await expect(page.locator("#candList")).toBeVisible();
  expect(peticiones[0].url).toContain("gemini-4-neon");
  expect(peticiones[0].body.generationConfig.responseJsonSchema.properties.fichas).toBeTruthy();
  expect(peticiones[0].body.contents[0].parts.map(p => p.text).join("\n")).toContain("23.1%");
  expect(await page.evaluate(() => S.userH.length)).toBe(0);   // nada se guarda sin revisión
  await page.click("#candSave");
  expect(await page.evaluate(() => [S.userH.length, S.userH[0].ai, Object.keys(S.aiSpend || {}).length])).toEqual([1, true, 0]);
});
