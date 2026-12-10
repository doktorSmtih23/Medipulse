const { test, expect } = require("@playwright/test");
const { vigilarErrores } = require("./ayudas");

let errores;
test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await page.goto("/"); });
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

test.describe("Especialidades núcleo: base", () => {
  test("S.nucleo empieza vacío y la semana ISO agrupa lunes a domingo", async ({ page }) => {
    const r = await page.evaluate(() => ({
      nucleo: S.nucleo,
      lunes: isoWeekKey(new Date("2026-12-07T10:00:00")),
      domingo: isoWeekKey(new Date("2026-12-13T10:00:00")),
      lunesSig: isoWeekKey(new Date("2026-12-14T10:00:00")),
    }));
    expect(r.nucleo).toBeNull();
    expect(r.lunes).toBe(r.domingo);
    expect(r.lunes).not.toBe(r.lunesSig);
  });
});

test.describe("Especialidades núcleo: lógica", () => {
  test("fijarNucleo guarda specs y semana; nucleoVigente exige exactamente 4", async ({ page }) => {
    const r = await page.evaluate(() => {
      fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría"]);
      const con3 = nucleoVigente();
      fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]);
      return { con3, con4: nucleoVigente(), semana: S.nucleo.semana, igualAHoy: S.nucleo.semana === isoWeekKey() };
    });
    expect(r.con3).toBe(false);
    expect(r.con4).toBe(true);
    expect(r.igualAHoy).toBe(true);
  });

  test("nucleoAvisoPendiente se activa cuando la semana guardada no es la actual", async ({ page }) => {
    const r = await page.evaluate(() => {
      fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]);
      const antes = nucleoAvisoPendiente();
      S.nucleo.semana = "2000-W01";
      const despues = nucleoAvisoPendiente();
      confirmarSemanaNucleo();
      return { antes, despues, trasConfirmar: nucleoAvisoPendiente(), specsIntactas: S.nucleo.specs.length };
    });
    expect(r.antes).toBe(false);
    expect(r.despues).toBe(true);
    expect(r.trasConfirmar).toBe(false);
    expect(r.specsIntactas).toBe(4);
  });

  test("nucleoItems solo trae preguntas de las 4 especialidades fijadas", async ({ page }) => {
    const specs = await page.evaluate(() => {
      fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]);
      return nucleoItems(5).map(i => qById(i.id).specialty);
    });
    expect(specs.length).toBeGreaterThan(0);
    expect(specs.every(s => ["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"].includes(s))).toBe(true);
  });

  test("nucleoItems no revienta con un pool chico (especialidades poco comunes)", async ({ page }) => {
    const n = await page.evaluate(() => { fijarNucleo(["Urología", "Mastología", "Psiquiatría", "Toxicología"]); return nucleoItems(5).length; });
    expect(n).toBeGreaterThan(0);
  });

  test("practicarNucleo arma una sesión y lo que falles entra al SRS", async ({ page }) => {
    await page.evaluate(() => { fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]); practicarNucleo(); });
    const idsAntes = await page.evaluate(() => sess.stages[0].items.map(i => i.id));
    expect(idsAntes.length).toBeGreaterThan(0);
    await page.click("#opts .opt >> nth=0");
    const key = await page.evaluate(() => "q" + sess.stages[0].items[0].id);
    expect(await page.evaluate(k => !!S.srs[k], key)).toBe(true);
  });
});
