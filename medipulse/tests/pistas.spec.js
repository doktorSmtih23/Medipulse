// Pistas que delatan la respuesta (taller-revision.js, sin IA): el año de la guía en el enunciado, coletillas
// absolutas o comparativas en una opción y la correcta mucho más larga. Las reglas que recibe la IA piden lo mismo.
const { test, expect } = require("@playwright/test");
const { vigilarErrores, simularIA, abrirConClave, subirPdf } = require("./ayudas");

let errores = [];
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

test("detecta el año de la guía, las coletillas y la correcta larga; una pregunta limpia no tiene pistas", async ({ page }) => {
  errores = vigilarErrores(page); await page.goto("/");
  const r = await page.evaluate(() => {
    const base = {vignette: "Lactante de 4 meses en choque séptico. ¿Cuál es la meta de presión?", correct: 0,
      options: ["PAM sobre el percentil 10 para la edad", "PAS sobre el percentil 5 para la edad", "PAM mayor de 65 mmHg", "PAS sobre el percentil 50"]};
    return {
      limpia: pistasDe(base),
      anio: pistasDe(Object.assign({}, base, {vignette: "Según las guías de 2025, ¿cuál es la meta de presión?"})).length,
      coletilla: pistasDe(Object.assign({}, base, {options: [base.options[0], base.options[1], "PAM mayor de 65 mmHg, como en adultos", base.options[3]]}))[0] || "",
      siempreQue: pistasDe(Object.assign({}, base, {options: ["El videolaringoscopio siempre que sea posible", "El directo, y el video solo si falla", "Cualquiera: no cambian el primer intento", "El directo, por menos intubación esofágica"]})).length,
      larga: pistasDe(Object.assign({}, base, {options: ["PAM sobre el percentil 10 para la edad con lactato y llenado capilar", "PAS > p5", "PAM > 65", "PAS > p50"]})).length};
  });
  expect(r.limpia).toEqual([]);
  expect(r.anio).toBe(1);
  expect(r.coletilla).toContain("opción C");
  expect(r.coletilla).toContain("como en adultos");
  expect(r.siempreQue).toBe(0);   // «siempre que sea posible» es la redacción de la guía, no una coletilla
  expect(r.larga).toBe(1);
});

test("ningún caso incluido en la app tiene esas pistas", async ({ page }) => {
  errores = vigilarErrores(page); await page.goto("/");
  const con = await page.evaluate(() => QUESTIONS.filter(q => !q.editada && !q.externa && !S.userQ.includes(q)).filter(q => pistasDe(q).length).map(q => q.id));
  expect(con).toEqual([]);
});

test("al revisar lo generado con IA, una pregunta con pistas lo avisa antes de guardar", async ({ page }) => {
  errores = vigilarErrores(page);
  await simularIA(page, () => ({json: {fichas: [], questions: [
    {qtype: "caso", clase: "otro", specialty: "Pediatría", area: "Cuidado crítico", topic: "Choque séptico · Meta de presión", page: 1, citas: [],
      vignette: "Lactante de 4 meses en choque séptico. Según las guías de 2025, ¿cuál es la meta de presión?",
      options: ["PAM sobre el percentil 10", "PAS sobre el percentil 5", "PAM mayor de 65 mmHg, como en adultos", "PAS sobre el percentil 50"],
      correct: 0, whyCorrect: "Texto inventado para la prueba.", porOpcion: ["Correcta: a.", "No: b.", "No: c.", "No: d."], pearl: "", trap: ""}]}}));
  await abrirConClave(page); await subirPdf(page);
  await page.click('#genCard [data-gt="ai"]'); await page.click("#aGo");
  await expect(page.locator("#candList")).toBeVisible();
  const aviso = page.locator("#cand0 .note.trap");
  await expect(aviso).toContainText("Posibles pistas");
  await expect(aviso).toContainText("año o la versión de la guía");
  await expect(aviso).toContainText("como en adultos");
});

test("las reglas que recibe la IA piden distractores competitivos y un enunciado sin el año de la guía", async ({ page }) => {
  errores = vigilarErrores(page);
  const peticiones = await simularIA(page, () => ({json: {fichas: [], questions: []}}));
  await abrirConClave(page); await subirPdf(page);
  await page.click('#genCard [data-gt="ai"]'); await page.click("#aGo");
  await expect.poll(() => peticiones.length).toBeGreaterThan(0);
  const sys = JSON.stringify(peticiones.at(-1).system);
  expect(sys).toContain("Distractores competitivos");
  expect(sys).toContain("no nombres el año ni la versión de la guía");
});

// Auditoría del banco (dic. 2026): distractores absurdos o que se contradecían solos se reemplazaron por escenarios vecinos.
// Esta lista evita que vuelvan: ningún archivo de contenido conserva el texto flojo de antes.
test("los distractores flojos que se reforzaron en el banco no vuelven", async () => {
  const fs = require("fs"), path = require("path");
  const dir = path.join(__dirname, "..", "data", "contenido");
  const textos = fs.readdirSync(dir).filter(f => f.endsWith(".js")).map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
  const viejos = ["Tomar 5 litros de agua al día o incluso más", "Solo se deja en los hombres", "Naloxona en dosis alta antes que el desfibrilador",
    "Naloxona 2 mg IV en bolo", "Trasplante hepático urgente sin más medidas", "Esperar 15 minutos el efecto completo", "Mastectomía bilateral como única opción",
    "Biopsia repetida cada año", "Una benzodiacepina hasta que mejore", "Nada antes; el control metabólico empieza a los 3 meses"];
  expect(viejos.filter(v => textos.includes(v))).toEqual([]);
  expect(textos).toContain("Orinar 1,5 L al día (tomar 2 L)");   // el reemplazo quedó guardado
});
