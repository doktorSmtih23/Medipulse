const { test, expect } = require("@playwright/test");

// sincFusionar (js/fusion.js) combina S entre dos dispositivos cada vez que hay un conflicto de
// sincronización. S.log (minutos, casos, aciertos por día) no debe duplicarse si el mismo estado ya
// fusionado antes vuelve a fusionarse (varios sync en la semana sin actividad nueva), pero tampoco debe
// perder casos reales hechos el mismo día en dispositivos distintos (p. ej. 20 en el celular y 20 en el
// iPad). Por eso sync.js pasa un tercer argumento, `base`: el último S que este dispositivo sabía igual
// al servidor (lo que guardó sincMarcaGuardar la última vez). Con `base`, se suma solo lo nuevo desde ahí.
test.describe("Fusión entre dispositivos: S.log no se infla ni se pierde actividad real", () => {
  test("sin actividad nueva desde el último sync, fusionar otra vez no duplica (idempotencia)", async ({ page }) => {
    await page.goto("/");
    const r = await page.evaluate(() => {
      const k = todayKey();
      const estado = {log: {[k]: {sec: 600, q: 8, ok: 6, c: 1, esp: {"Cirugía": [8, 6]}}}};
      // loc y rem ya coinciden con lo último que este dispositivo supo del servidor (`base`): no hay nada
      // nuevo que sumar, aunque haya un choque de sincronización.
      return sincFusionar(estado, estado, estado).log[k];
    });
    expect(r).toEqual({sec: 600, q: 8, ok: 6, c: 1, esp: {"Cirugía": [8, 6]}});
  });

  test("actividad nueva real en dos dispositivos el mismo día se suma, no se pierde", async ({ page }) => {
    await page.goto("/");
    const r = await page.evaluate(() => {
      const k = todayKey();
      const base = {log: {}};   // ninguno de los dos había sincronizado nada de este día todavía
      const loc = {log: {[k]: {sec: 300, q: 5, ok: 4, c: 0, esp: {"Pediatría": [5, 4]}}}};
      const rem = {log: {[k]: {sec: 700, q: 3, ok: 1, c: 2, esp: {"Pediatría": [3, 1]}}}};
      return sincFusionar(loc, rem, base).log[k];
    });
    expect(r).toEqual({sec: 1000, q: 8, ok: 5, c: 2, esp: {"Pediatría": [8, 5]}});
  });

  test("20 casos en el trabajo, 20 en el celular y 20 en el iPad el mismo día: 60 en total, sin duplicar en syncs sin novedades", async ({ page }) => {
    await page.goto("/");
    const r = await page.evaluate(() => {
      const k = todayKey();
      const caso = n => ({sec: n * 30, q: n, ok: n, c: 0, esp: {}});
      // PC: primero en sincronizar, el servidor todavía no tiene nada de hoy.
      let servidor = {log: {[k]: caso(20)}};
      // Celular: hizo sus 20 casos sin haber sincronizado hoy (base vacía), el servidor ya trae los 20 del PC.
      servidor = {log: {[k]: sincFusionar({log: {[k]: caso(20)}}, servidor, {log: {}}).log[k]}};
      const trasCelular = servidor.log[k].q;
      // iPad: lo mismo, sin sincronizar hoy.
      servidor = {log: {[k]: sincFusionar({log: {[k]: caso(20)}}, servidor, {log: {}}).log[k]}};
      const trasIpad = servidor.log[k].q;
      // El PC vuelve a sincronizar sin haber hecho nada nuevo: su base ya es la de sus 20 propios.
      servidor = {log: {[k]: sincFusionar({log: {[k]: caso(20)}}, servidor, {log: {[k]: caso(20)}}).log[k]}};
      return {trasCelular, trasIpad, trasPcOtraVez: servidor.log[k].q};
    });
    expect(r.trasCelular).toBe(40);
    expect(r.trasIpad).toBe(60);
    expect(r.trasPcOtraVez).toBe(60);   // no vuelve a subir: el PC no aportó nada nuevo esta vez
  });

  test("sin base (llamada que no la pasa), nunca duplica: se queda con el mayor de los dos lados", async ({ page }) => {
    await page.goto("/");
    const r = await page.evaluate(() => {
      const k = todayKey();
      const loc = {log: {[k]: {sec: 300, q: 5, ok: 4, c: 0, esp: {}}}};
      const rem = {log: {[k]: {sec: 700, q: 3, ok: 1, c: 2, esp: {}}}};
      return sincFusionar(loc, rem).log[k];
    });
    expect(r).toEqual({sec: 700, q: 5, ok: 4, c: 2, esp: {}});
  });
});

test.describe("Fusión entre dispositivos: varias rondas en el mismo día", () => {
  test("mañana 20 y tarde otros 20 en cada uno de 3 dispositivos: 120 en total, no se pierde nada entre rondas", async ({ page }) => {
    await page.goto("/");
    const total = await page.evaluate(() => {
      const k = todayKey();
      const caso = n => ({sec: n * 30, q: n, ok: n, c: 0, esp: {}});
      const sync = (localQ, servidor, baseQ) => sincFusionar({log: {[k]: caso(localQ)}}, servidor, {log: {[k]: caso(baseQ)}}).log[k];

      let servidor = {log: {[k]: caso(0)}};
      // Mañana: cada uno sincroniza sus 20 casos, sin haber sincronizado nada hoy (base 0).
      let pc = sync(20, servidor, 0); servidor = {log: {[k]: pc}};
      let cel = sync(20, servidor, 0); servidor = {log: {[k]: cel}};
      let ipad = sync(20, servidor, 0); servidor = {log: {[k]: ipad}};
      // Tarde: cada uno hizo 20 más sobre lo que ya tenía localmente, y sincroniza con su propia base
      // (lo que le quedó la última vez que sincronizó esta mañana).
      pc = sync(pc.q + 20, servidor, pc.q); servidor = {log: {[k]: pc}};
      cel = sync(cel.q + 20, servidor, cel.q); servidor = {log: {[k]: cel}};
      ipad = sync(ipad.q + 20, servidor, ipad.q); servidor = {log: {[k]: ipad}};
      return servidor.log[k].q;
    });
    expect(total).toBe(120);
  });
});

test.describe("Fusión entre dispositivos: S.aiSpend (gasto de IA por mes) no se infla al fusionar repetido", () => {
  test("sin gasto nuevo desde el último sync, fusionar otra vez no duplica (idempotencia)", async ({ page }) => {
    await page.goto("/");
    const r = await page.evaluate(() => {
      const estado = {aiSpend: {"2026-12": 0.5}};
      return sincFusionar(estado, estado, estado).aiSpend;
    });
    expect(r).toEqual({"2026-12": 0.5});
  });

  test("gasto nuevo real en dos dispositivos el mismo mes se suma, no se pierde", async ({ page }) => {
    await page.goto("/");
    const r = await page.evaluate(() => {
      const base = {aiSpend: {"2026-12": 0.2}};
      const loc = {aiSpend: {"2026-12": 0.2 + 0.3}}; // este dispositivo gastó 0.3 más desde la última base
      const rem = {aiSpend: {"2026-12": 0.2 + 0.4}}; // el servidor ya tiene 0.4 más de otro dispositivo
      return sincFusionar(loc, rem, base).aiSpend["2026-12"];
    });
    expect(r).toBeCloseTo(0.9, 10); // 0.2 base + 0.3 + 0.4, ninguno perdido ni duplicado
  });
});

test.describe("Fusión entre dispositivos: S.srs (repaso espaciado) no se infla al fusionar repetido", () => {
  test("fusionar el mismo estado varias veces no suma repasos de más", async ({ page }) => {
    await page.goto("/");
    const n = await page.evaluate(() => {
      // Un ítem con 3 repasos hechos (n=3), fusionado contra sí mismo 3 veces seguidas, como
      // pasaría si dos dispositivos sincronizan de ida y vuelta sin hacer repasos nuevos.
      let estado = {srs: {q1: {b: 2, due: 1000, n: 3, ok: 2}}};
      for (let i = 0; i < 3; i++) estado = sincFusionar(estado, estado);
      return estado.srs.q1.n;
    });
    expect(n).toBe(3);
  });

  test("repaso real hecho en un dispositivo mientras el otro no repasó nada: no se pierde", async ({ page }) => {
    await page.goto("/");
    const r = await page.evaluate(() => {
      // El servidor y el teléfono coinciden en n=2; el PC hace un repaso más (n=3) sin
      // haber sincronizado antes. Al fusionar, debe quedar el repaso nuevo del PC.
      const servidor = {srs: {q1: {b: 1, due: 1000, n: 2, ok: 1}}};
      const pc = {srs: {q1: {b: 2, due: 2000, n: 3, ok: 2}}};
      return sincFusionar(pc, servidor).srs.q1;
    });
    expect(r).toEqual({b: 2, due: 2000, n: 3, ok: 2});
  });
});
