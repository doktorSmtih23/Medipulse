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

  test("nucleoItems con un pool más chico que lo pedido: devuelve todo el pool, sin repetir", async ({ page }) => {
    const r = await page.evaluate(() => {
      fijarNucleo(["Urología", "Mastología", "Psiquiatría", "Toxicología"]);
      const pool = QUESTIONS_BANCO.filter(q => S.nucleo.specs.includes(q.specialty));
      const items = nucleoItems(10000);
      return { pedidos: pool.length, devueltos: items.length, unicos: new Set(items.map(i => i.id)).size };
    });
    expect(r.devueltos).toBe(r.pedidos);
    expect(r.unicos).toBe(r.pedidos);
  });

  test("fallar una pregunta de núcleo la deja en caja 0, lista para repasar pronto (no acertada)", async ({ page }) => {
    await page.evaluate(() => { fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]); practicarNucleo(); });
    const idsAntes = await page.evaluate(() => sess.stages[0].items.map(i => i.id));
    expect(idsAntes.length).toBeGreaterThan(0);
    const key = await page.evaluate(() => "q" + sess.stages[0].items[0].id);
    const correctIdx = await page.evaluate(k => qById(k.slice(1)).correct, key);
    const malaIdx = (correctIdx + 1) % 4;
    await page.click(`#opts .opt >> nth=${malaIdx}`);
    const r = await page.evaluate(k => ({ b: S.srs[k].b, last: S.srs[k].last, due: S.srs[k].due }), key);
    expect(r.b).toBe(0);
    expect(r.last).toBeFalsy();
    expect(r.due).toBeGreaterThan(Date.now());
  });

  test("practicarNucleo arma una sesión y lo que acierte entra al SRS igual", async ({ page }) => {
    await page.evaluate(() => { fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]); practicarNucleo(); });
    const key = await page.evaluate(() => "q" + sess.stages[0].items[0].id);
    const correctIdx = await page.evaluate(k => qById(k.slice(1)).correct, key);
    await page.click(`#opts .opt >> nth=${correctIdx}`);
    expect(await page.evaluate(k => !!S.srs[k], key)).toBe(true);
  });
});

test.describe("Especialidades núcleo: sincronización y borrado de progreso", () => {
  test("sincFusionar conserva S.nucleo (no lo borra al fusionar con otro dispositivo)", async ({ page }) => {
    const r = await page.evaluate(() => {
      const loc = Object.assign({}, S, {nucleo: {specs: ["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"], semana: isoWeekKey()}});
      const rem = Object.assign({}, S, {nucleo: null});
      return sincFusionar(loc, rem).nucleo;
    });
    expect(r).not.toBeNull();
    expect(r.specs).toEqual(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]);
  });

  test('"Borrar progreso" conserva las especialidades núcleo', async ({ page }) => {
    await page.evaluate(() => { fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]); save(); });
    await page.click("nav [data-go=prog]");
    await page.click("#resetBtn");
    expect(await page.evaluate(() => S.nucleo && S.nucleo.specs)).toEqual(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]);
  });
});

test.describe("Especialidades núcleo: tarjeta en Hoy", () => {
  test("sin núcleo fijado, Hoy muestra el selector con las especialidades disponibles", async ({ page }) => {
    await expect(page.locator("#nucleoBox")).toContainText("Especialidades núcleo");
    const n = await page.locator("#nucleoBox [data-nuc]").count();
    expect(n).toBeGreaterThanOrEqual(10); // SPECS + SPECS_MODULOS
    await expect(page.locator("#nucleoConfirma")).toBeDisabled();
  });

  test("elegir 4 habilita Confirmar; una 5ª no se agrega; Confirmar guarda y oculta el selector", async ({ page }) => {
    for (const nombre of ["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]) {
      await page.click(`#nucleoBox [data-nuc="${nombre}"]`);
    }
    await expect(page.locator("#nucleoConfirma")).toBeEnabled();
    await page.click(`#nucleoBox [data-nuc="Ortopedia y Traumatología"]`);
    expect(await page.evaluate(() => document.querySelectorAll("#nucleoBox [data-nuc].on").length)).toBe(4);
    await page.click("#nucleoConfirma");
    expect(await page.evaluate(() => S.nucleo.specs.slice().sort())).toEqual(["Cirugía", "Ginecología", "Medicina Interna", "Pediatría"].sort());
    await expect(page.locator("#nucleoBox")).not.toContainText("Elige 4");
  });

  test("con el núcleo fijado y la misma semana, se ve la tarjeta de practicar, no el aviso", async ({ page }) => {
    await page.evaluate(() => { fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]); save(); renderHoy(); });
    await expect(page.locator("#nucleoBox")).toContainText("Practicar núcleo");
    await page.click("#nucGo");
    expect(await page.evaluate(() => sess.stages[0].items.length)).toBeGreaterThan(0);
  });

  test("al cambiar la semana guardada, Hoy avisa y deja mantener o cambiar", async ({ page }) => {
    await page.evaluate(() => { fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]); S.nucleo.semana = "2000-W01"; save(); renderHoy(); });
    await expect(page.locator("#nucleoBox")).toContainText("Nueva semana");
    await expect(page.locator("#nucleoBox")).toContainText("Medicina Interna");
    await page.click("#nucleoSeguir");
    expect(await page.evaluate(() => S.nucleo.semana === isoWeekKey() && S.nucleo.specs.length)).toBe(4);
    await expect(page.locator("#nucleoBox")).toContainText("Practicar núcleo");
  });

  test("Cambiar especialidades a mitad de semana vuelve al selector", async ({ page }) => {
    await page.evaluate(() => { fijarNucleo(["Medicina Interna", "Cirugía", "Pediatría", "Ginecología"]); save(); renderHoy(); });
    await page.click("#nucleoEditar");
    await expect(page.locator("#nucleoBox")).toContainText("Especialidades núcleo");
    expect(await page.evaluate(() => S.nucleo)).toBeNull();
  });
});
