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
