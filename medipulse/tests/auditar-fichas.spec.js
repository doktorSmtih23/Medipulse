// Auditar las fichas incluidas (js/auditar-fichas.js, js/calidad-fichas.js): la IA revisa en lote las fichas de una
// especialidad y señala las que tienen algo dudoso. No cambia nada por su cuenta: se corrige a mano (openCorregir).
// Con respuestas simuladas: no se probó con IA real.
const { test, expect } = require("@playwright/test");
const { vigilarErrores, simularIA, abrirConClave, sinDesborde } = require("./ayudas");

let errores;
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

const propuesta = b => b.tools && b.tools[0].name === "report_revision_fichas"
  ? {tool: "report_revision_fichas", input: {items: [
      {i: 0, veredicto: "revisar", observaciones: [{tipo: "ambigua", texto: "El rótulo «Dosis» no dice la vía ni la población."}]},
      {i: 1, veredicto: "bien", observaciones: []}]}}
  : {json: {}};

async function abrirAuditoria(page){
  await abrirConClave(page);
  await page.evaluate(() => go("check"));
  await expect(page.locator("#auditFichas")).toBeVisible();
  await page.selectOption("#afiSpec", {index: 0});
}

test("señala las fichas con algo que revisar, sin cambiar nada por su cuenta", async ({ page }) => {
  errores = vigilarErrores(page);
  await simularIA(page, propuesta);
  await abrirAuditoria(page);
  await page.click("#afiGo");
  // Medicina Interna son 13 fichas = 2 tandas; esta respuesta simulada marca la ficha [0] de cada tanda.
  await expect(page.locator("#auditFichas")).toContainText("2 fichas con algo que revisar");
  await expect(page.locator("#auditFichas")).toContainText("El rótulo «Dosis» no dice la vía ni la población.");
  expect(await page.evaluate(() => Object.keys(S.over).length)).toBe(0);   // solo señala; no corrige nada sola
});

test("corregir esta ficha abre el editor de siempre (openCorregir) y guarda como S.over", async ({ page }) => {
  errores = vigilarErrores(page);
  await simularIA(page, propuesta);
  await abrirAuditoria(page);
  await page.click("#afiGo");
  await expect(page.locator("[data-afifix]").first()).toBeVisible();
  const id = await page.evaluate(() => document.querySelector("[data-afifix]").dataset.afifix);
  await page.locator("[data-afifix]").first().click();
  await expect(page.locator(".hedit")).toBeVisible();
  await page.fill(".hedit [data-he=title]", "Título corregido");
  await page.locator("[data-corr-save]").click();
  await expect(page.locator("#toast")).toContainText("Corregido");
  const over = await page.evaluate(id => S.over["h" + id], id);
  expect(over.title).toBe("Título corregido");
});

test("si la IA no encuentra nada o falla, no se cambia nada y se dice", async ({ page }) => {
  errores = vigilarErrores(page);
  await simularIA(page, b => b.tools && b.tools[0].name === "report_revision_fichas" ? {tool: "report_revision_fichas", input: {items: []}} : {json: {}});
  await abrirAuditoria(page);
  await page.click("#afiGo");
  await expect(page.locator("#auditFichas")).toContainText("no encontró problemas");
  expect(await page.evaluate(() => Object.keys(S.over).length)).toBe(0);
});

test("con la IA caída avisa y deja las fichas como estaban", async ({ page }) => {
  errores = vigilarErrores(page, {ignorar: [/Failed to load resource/]});
  await simularIA(page, () => ({status: 500}));
  await abrirAuditoria(page);
  await page.click("#afiGo");
  await expect(page.locator("#auditFichas")).toContainText("No se pudo conectar con la IA");
  expect(await page.evaluate(() => Object.keys(S.over).length)).toBe(0);
});

test("sin clave pide la clave; con clave la pantalla cabe en el celular", async ({ page }) => {
  errores = vigilarErrores(page);
  await page.goto("/"); await page.evaluate(() => go("check"));
  await expect(page.locator("#auditFichas")).toContainText("Necesitas una clave de IA");
  await simularIA(page, propuesta);
  await abrirAuditoria(page);
  await page.click("#afiGo");
  await expect(page.locator("#auditFichas")).toContainText("2 fichas con algo que revisar");
  expect(await sinDesborde(page)).toBe(true);
});
