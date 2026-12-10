# Especialidades Núcleo (con aviso semanal) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dejar que el usuario fije 4 "especialidades núcleo" (el peso real del examen: Medicina Interna, Cirugía, Pediatría, Ginecología, u otras) y practicarlas cada semana desde Hoy, de forma manual, sin tocar el área-más-débil automática ni las cajas de Leitner.

**Architecture:** Un archivo nuevo `js/nucleo.js` (dueño de `S.nucleo`) con la lógica de selección, el chequeo de semana ISO y el armado de sesión; una tarjeta nueva en Hoy (`#nucleoBox`) con tres estados posibles (elegir, aviso semanal, practicar) que se renderiza igual que `renderFocusBox()`.

**Tech Stack:** JS plano (scripts globales, sin build), Playwright Test para pruebas E2E contra la app real.

**Spec:** Diseño corto acordado en la conversación (no hay archivo de spec aparte, por ser cambio pequeño): el usuario fija 4 especialidades núcleo; cada semana ISO nueva, Hoy muestra un aviso para mantenerlas o cambiarlas; hay una tarjeta manual "Practicar núcleo" (5 casos, prioriza no visto + vencido de esas 4); lo que se responda ahí entra al SRS normal (`S.srs`), sin cambios en `weakestSpec`, el refuerzo automático ni las cajas de Leitner.

## Global Constraints

- `S` vive en `localStorage` bajo la clave `medipulse_v2` (`js/estado.js:4`); todo campo nuevo de `S` se inicializa en `BLANK()` (`js/estado.js:10`).
- Cada campo de `S` tiene un archivo dueño en `DUENOS` (`tools/regla-dueno-estado.js:8-31`); solo ese archivo puede escribirlo.
- Todo texto dinámico en HTML pasa por `esc()` (regla de seguridad del proyecto, AGENTS.md).
- Cualquier archivo JS nuevo debe agregarse a `FILES` en `medipulse/sw.js` y subir `CACHE` (hoy `"medipulse-v230"`, `sw.js:3`) para que las PWA instaladas no sirvan código viejo.
- Mobile-first: la UI nueva reutiliza clases ya existentes (`focusbox`, `chip2`, `btn sm`, `linkbtn xs`) en vez de crear estilos propios.
- Los tests son Playwright E2E contra la app real (`npm test`), no hay runner de unidad aparte; el estado se inspecciona con `page.evaluate`.

## Review Focus

- **Semana sin `S.nucleo` configurado todavía** (usuario nuevo): Hoy debe mostrar el selector, nunca el aviso ni la tarjeta de practicar — cubierto en Task 3.
- **Exactamente 4 elegidas, ni más ni menos**: el botón "Confirmar" debe quedar deshabilitado con 3 o con 5 (intentar una 5ª no debe agregarse) — cubierto en Task 3.
- **`nucleoItems` con un pool pequeño** (menos de 5 preguntas disponibles en esas 4 especialidades): no debe lanzar error ni repetir preguntas; debe devolver lo que haya — cubierto en Task 2.
- **"Cambiar" especialidades a mitad de semana** (sin que haya cambiado la semana ISO): debe volver al selector inmediatamente, no esperar al aviso — cubierto en Task 3.
- **Falla en una pregunta de núcleo**: debe quedar en `S.srs` igual que cualquier otra, y por tanto aparecer luego en "Repasar ahora" (`dueKeys`) — cubierto en Task 2.

---

### Task 1: Semana ISO + estado base

**Files:**
- Modify: `medipulse/js/estado.js:10` (agregar `nucleo: null` a `BLANK()`)
- Modify: `medipulse/js/estado.js:49` (agregar `isoWeekKey` junto a `todayKey`)
- Modify: `medipulse/tools/regla-dueno-estado.js:21` (agregar `nucleo: "nucleo"` a `DUENOS`, en la zona alfabética cercana a `metaPdf`)
- Create: `medipulse/tests/nucleo.spec.js`

**Interfaces:**
- Produce: `isoWeekKey(d = new Date()) -> string` ("AAAA-Www", ISO 8601: semana de lunes a domingo, semana 1 es la que contiene el primer jueves del año). Usada por Task 2.
- Produce: `S.nucleo` existe desde el arranque, valor inicial `null`. Usado por Task 2 y 3.

- [ ] **Step 1: Escribir el test que falla**

En `medipulse/tests/nucleo.spec.js`:
```js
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
```

- [ ] **Step 2: Correr el test y confirmar que falla**

Run: `npx playwright test tests/nucleo.spec.js`
Expected: FAIL — `isoWeekKey is not defined` (o `S.nucleo` es `undefined`, no `null`).

- [ ] **Step 3: Implementar `isoWeekKey` y `S.nucleo` en `js/estado.js`**

En `BLANK()` (línea 10), agregar `, nucleo: null` antes del `}` de cierre.

Junto a `todayKey` (línea 49), agregar:
```js
const isoWeekKey = (d=new Date()) => {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  t.setUTCDate(t.getUTCDate() + 3 - (t.getUTCDay() + 6) % 7);
  const first = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  const semana = 1 + Math.round(((t - first) / DAY - 3 + (first.getUTCDay() + 6) % 7) / 7);
  return `${t.getUTCFullYear()}-W${String(semana).padStart(2, "0")}`;
};
```

- [ ] **Step 4: Agregar `nucleo: "nucleo"` a `DUENOS` en `tools/regla-dueno-estado.js`**

- [ ] **Step 5: Correr el test y confirmar que pasa**

Run: `npx playwright test tests/nucleo.spec.js`
Expected: PASS (1/1).

- [ ] **Step 6: Commit**

```bash
git add medipulse/js/estado.js medipulse/tools/regla-dueno-estado.js medipulse/tests/nucleo.spec.js
git commit -m "feat: agregar S.nucleo y helper de semana ISO"
```

---

### Task 2: Lógica de núcleo (`js/nucleo.js`)

**Files:**
- Create: `medipulse/js/nucleo.js`
- Modify: `medipulse/tests/nucleo.spec.js` (agregar casos)

**Interfaces:**
- Consume: `isoWeekKey()`, `S.nucleo` (Task 1); `QUESTIONS`, `S.srs`, `isDue(key)`, `shuffle(arr)`, `startSession(cfg)` (ya existentes en `js/estado.js` y `js/sesion.js`); `SPECS`, `SPECS_MODULOS` (`data/especialidades.js:3,6`).
- Produce (usado por Task 3):
  - `NUCLEO_OPCIONES() -> string[]` (las especialidades elegibles: `[...SPECS, ...SPECS_MODULOS]`, sin incluir las propias del usuario).
  - `nucleoVigente() -> boolean` (true si `S.nucleo.specs` tiene exactamente 4 elementos).
  - `nucleoAvisoPendiente() -> boolean` (true si `nucleoVigente()` y `S.nucleo.semana !== isoWeekKey()`).
  - `fijarNucleo(specs: string[])` — escribe `S.nucleo = {specs, semana: isoWeekKey()}`.
  - `confirmarSemanaNucleo()` — actualiza solo `S.nucleo.semana` a la semana actual, sin tocar `specs`.
  - `nucleoItems(n: number) -> {t:"q", id}[]` — pool de `QUESTIONS` cuyo `specialty` está en `S.nucleo.specs`; igual orden que `pickQuestions` (vencidas, luego no vistas, luego el resto por caja), sin duplicados, recorta a `n`.
  - `practicarNucleo()` — `startSession({label:"Núcleo", tag:"norm", stages:[{name:"Núcleo", items: nucleoItems(5)}]})`.

- [ ] **Step 1: Escribir los tests que fallan**

Agregar a `medipulse/tests/nucleo.spec.js`:
```js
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
```

- [ ] **Step 2: Correr los tests y confirmar que fallan**

Run: `npx playwright test tests/nucleo.spec.js`
Expected: FAIL — `fijarNucleo is not defined` (y similares para las demás funciones).

- [ ] **Step 3: Implementar `medipulse/js/nucleo.js`**

```js
// ===================================================================
// ESPECIALIDADES NÚCLEO: práctica semanal manual de lo que más pesa en el examen,
// aparte de la debilidad automática y sin tocar las cajas de Leitner.
// ===================================================================
const NUCLEO_OPCIONES = () => [...SPECS, ...SPECS_MODULOS];
const nucleoVigente = () => !!(S.nucleo && Array.isArray(S.nucleo.specs) && S.nucleo.specs.length === 4);
const nucleoAvisoPendiente = () => nucleoVigente() && S.nucleo.semana !== isoWeekKey();
const fijarNucleo = specs => { S.nucleo = {specs, semana: isoWeekKey()}; };
const confirmarSemanaNucleo = () => { if (S.nucleo) S.nucleo.semana = isoWeekKey(); };
function nucleoItems(n){
  const specs = (S.nucleo && S.nucleo.specs) || [];
  const pool = QUESTIONS.filter(q => specs.includes(q.specialty));
  const due = pool.filter(q => isDue("q"+q.id));
  const unseen = shuffle(pool.filter(q => !S.srs["q"+q.id]));
  const rest = pool.filter(q => S.srs["q"+q.id] && !isDue("q"+q.id)).sort((a,b)=>S.srs["q"+a.id].b - S.srs["q"+b.id].b || S.srs["q"+a.id].due - S.srs["q"+b.id].due);
  const out = []; for (const q of [...due, ...unseen, ...rest]) { if (!out.includes(q)) out.push(q); if (out.length>=n) break; }
  return shuffle(out).map(q => ({t:"q", id:q.id}));
}
function practicarNucleo(){ startSession({label:"Núcleo", tag:"norm", stages:[{name:"Núcleo", items: nucleoItems(5)}]}); }
```

Nota: `qById` y el click en `#opts .opt` para registrar un fallo/acierto ya existen (usados igual en `tests/app.spec.js:70-77`); no hace falta tocarlos.

- [ ] **Step 4: Correr los tests y confirmar que pasan**

Run: `npx playwright test tests/nucleo.spec.js`
Expected: PASS (6/6).

- [ ] **Step 5: Commit**

```bash
git add medipulse/js/nucleo.js medipulse/tests/nucleo.spec.js
git commit -m "feat: logica de especialidades nucleo (sin UI todavia)"
```

---

### Task 3: Tarjeta en Hoy (selector, aviso semanal, practicar)

**Files:**
- Modify: `medipulse/index.html` (agregar `#nucleoBox` y el `<script>` de `js/nucleo.js`)
- Modify: `medipulse/js/hoy.js` (llamar `renderNucleoBox()`)
- Modify: `medipulse/js/nucleo.js` (agregar las funciones de render)
- Modify: `medipulse/tests/nucleo.spec.js` (agregar casos de UI)

**Interfaces:**
- Consume: todo lo de Task 2, más `$(sel)` (helper de `querySelector`, ya usado en todo el proyecto, ej. `js/perfil.js:120`), `esc()`, `save()`, `renderHoy()`, `toast()` (patrones ya usados en `renderFocusBox`, `js/perfil.js:59-76`).
- Produce: nada nuevo para otras tareas — esta es la última.

- [ ] **Step 1: Escribir los tests que fallan**

Agregar a `medipulse/tests/nucleo.spec.js`:
```js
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
    expect(await page.evaluate(() => S.nucleo.specs.sort())).toEqual(["Cirugía", "Ginecología", "Medicina Interna", "Pediatría"].sort());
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
```

- [ ] **Step 2: Correr los tests y confirmar que fallan**

Run: `npx playwright test tests/nucleo.spec.js`
Expected: FAIL — `#nucleoBox` no existe / no tiene contenido.

- [ ] **Step 3: Agregar el contenedor y el script en `medipulse/index.html`**

Después del cierre del bloque `#enfoqueBox` (línea 39), agregar:
```html
<div class="card" id="nucleoBox"></div>
```
Después de `<script src="js/perfil.js"></script>` (línea 446), agregar:
```html
<script src="js/nucleo.js"></script>
```

- [ ] **Step 4: Llamar `renderNucleoBox()` desde `js/hoy.js`**

Justo después de `renderFocusSel();` (`js/hoy.js:7`), agregar `renderNucleoBox();`.

- [ ] **Step 5: Implementar el render en `medipulse/js/nucleo.js`**

Aproximación (el diseño exacto del DOM queda a criterio de quien implemente, siempre que cumpla los tests de arriba: mismos ids `#nucleoChips`/`[data-nuc]`/`#nucleoConfirma`/`#nucGo`/`#nucleoSeguir`/`#nucleoEditar`, misma clase `.on` en el chip elegido, mismo texto clave "Especialidades núcleo" / "Elige 4" / "Nueva semana" / "Practicar núcleo"):

```js
function renderNucleoBox(){
  const box = $("#nucleoBox"); if (!box) return;
  if (!nucleoVigente()) return renderNucleoSelector(box);
  if (nucleoAvisoPendiente()) return renderNucleoAviso(box);
  renderNucleoCard(box);
}
function renderNucleoSelector(box){
  const act = (S.nucleo && S.nucleo.specs) || [];
  box.innerHTML = `<b class="small">Especialidades núcleo</b>
    <p class="xs muted">Elige 4: se practican cada semana aunque no sean tu debilidad.</p>
    <div class="chips" id="nucleoChips">${NUCLEO_OPCIONES().map(o=>`<button class="chip2${act.includes(o)?" on":""}" data-nuc="${esc(o)}">${esc(o)}</button>`).join("")}</div>
    <button class="btn sm" id="nucleoConfirma" ${act.length===4?"":"disabled"}>Confirmar</button>`;
  box.querySelectorAll("[data-nuc]").forEach(b => b.onclick = () => {
    let sel = [...box.querySelectorAll("[data-nuc].on")].map(x=>x.dataset.nuc);
    if (sel.includes(b.dataset.nuc)) sel = sel.filter(x=>x!==b.dataset.nuc);
    else if (sel.length < 4) sel = [...sel, b.dataset.nuc];
    fijarNucleoTemp(sel); renderNucleoSelector(box); // sel se guarda solo en el DOM hasta Confirmar
  });
  // ... onclick de #nucleoConfirma: fijarNucleo(sel), save(), renderHoy()
}
```

(nota: usar el propio DOM —clases `.on`— como fuente de verdad de la selección en curso, sin escribir `S.nucleo` hasta tocar "Confirmar", para no ensuciar el estado con selecciones a medias).

```js
function renderNucleoAviso(box){
  const specs = S.nucleo.specs;
  box.innerHTML = `<b class="small">Nueva semana</b>
    <p class="xs muted">¿Sigues con ${specs.map(esc).join(", ")}, o cambias?</p>
    <button class="btn sm" id="nucleoSeguir">Seguir igual</button>
    <button class="linkbtn xs" id="nucleoEditar">Cambiar</button>`;
  $("#nucleoSeguir").onclick = () => { confirmarSemanaNucleo(); save(); renderHoy(); };
  $("#nucleoEditar").onclick = () => { S.nucleo = null; save(); renderHoy(); };
}
function renderNucleoCard(box){
  const specs = S.nucleo.specs;
  box.innerHTML = `<b class="small">🧩 Núcleo</b>
    <p class="xs muted">${specs.map(esc).join(", ")}</p>
    <button class="btn sm" id="nucGo">Practicar núcleo</button>
    <button class="linkbtn xs" id="nucleoEditar">Cambiar</button>`;
  $("#nucGo").onclick = practicarNucleo;
  $("#nucleoEditar").onclick = () => { S.nucleo = null; save(); renderHoy(); };
}
```

- [ ] **Step 6: Correr los tests y confirmar que pasan**

Run: `npx playwright test tests/nucleo.spec.js`
Expected: PASS (11/11 contando los de Task 1 y 2).

- [ ] **Step 7: Commit**

```bash
git add medipulse/index.html medipulse/js/hoy.js medipulse/js/nucleo.js medipulse/tests/nucleo.spec.js
git commit -m "feat: tarjeta de especialidades nucleo en Hoy"
```

---

### Task 4: Cache de la PWA y verificación completa

**Files:**
- Modify: `medipulse/sw.js` (agregar `js/nucleo.js` a `FILES`, subir `CACHE`)

**Interfaces:**
- Consume: nada nuevo.
- Produce: nada (tarea de cierre).

- [ ] **Step 1: Agregar `"js/nucleo.js"` a `FILES` en `medipulse/sw.js`**

Insertarlo junto a `"js/perfil.js"` (línea 28, mismo bloque).

- [ ] **Step 2: Subir `CACHE`**

Cambiar `const CACHE = "medipulse-v230";` a `const CACHE = "medipulse-v231";` (`sw.js:3`).

- [ ] **Step 3: Correr la suite completa**

Run: `npm run revisar && npx playwright test`
Expected: `revisar` (ESLint + reglas propias, incluida `dueno-del-estado`) sin errores; Playwright en verde, incluyendo los 11 casos nuevos de `tests/nucleo.spec.js` y sin regresiones en el resto (en particular `tests/revisor.spec.js`, `tests/hoy.spec.js`, `tests/app.spec.js`).

- [ ] **Step 4: Commit**

```bash
git add medipulse/sw.js
git commit -m "chore: registrar js/nucleo.js en el cache de la PWA"
```

---

## Self-Review

1. **Cobertura del spec:** elegir 4 núcleo ✅ (Task 3), aviso semanal con mantener/cambiar ✅ (Task 3), tarjeta manual de practicar ✅ (Task 2+3), prioriza no visto+vencido ✅ (Task 2, `nucleoItems`), falla entra al SRS normal ✅ (Task 2, test de `practicarNucleo`), no toca `weakestSpec`/refuerzo/Leitner ✅ (ningún task los modifica), cache de PWA ✅ (Task 4).
2. **Pasos:** cada paso de código trae firma exacta y valores del proyecto (ids, clases, claves de `DUENOS`); los únicos cuerpos completos son `isoWeekKey` (algoritmo ISO 8601, no deducible de la firma) y las funciones de `nucleo.js` (cortas, ya fijadas por los tests); el render del selector deja el detalle de layout libre, pero pinphea ids/clases/textos exactos vía los tests.
3. **Consistencia de tipos:** `isoWeekKey`, `nucleoVigente`, `nucleoAvisoPendiente`, `fijarNucleo`, `confirmarSemanaNucleo`, `nucleoItems`, `practicarNucleo` se nombran igual en todas las tareas que las usan.
4. **Review Focus:** las 5 líneas de arriba tienen su test: selector sin configurar (Task 3, test 1), exactamente 4 (Task 3, test 2), pool chico (Task 2, test 4), cambiar a mitad de semana (Task 3, test 5), falla entra al SRS (Task 2, test 5).
5. **Proporción:** el plan es más largo que el cambio en líneas de producción esperadas (~90 líneas de `nucleo.js` + unas 10 de integración) porque trae el texto completo de los 11 tests Playwright, que es gran parte del valor real del cambio (la garantía de que funciona); no hay relleno de secciones que no decidan nada.
