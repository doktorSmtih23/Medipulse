# Sprint como único modo de estudio de fichas — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Eliminar el modo clásico de fichas (flashcard + autocalificación de 3 niveles) en toda la app y sustituirlo por un único flujo: tarjeta corta de enseñanza para un dato nuevo, pregunta de opción múltiple (con distractores reales del banco) para un dato que ya tiene repaso.

**Architecture:** Un módulo nuevo (`js/sprint-fichas.js`) calcula qué umbral preguntar y de dónde saca los distractores reales, y dibuja las dos pantallas (tarjeta, pregunta). `js/sesion.js` sigue siendo el único despachador: decide tarjeta vs. pregunta mirando si `S.srs["h"+id]` existe, sin que importe quién armó la sesión (Hoy, Enfoque, refuerzo de fallos, la pestaña Fichas). El motor de repetición espaciada (`grade`/`repasoDe`/`isDue`, `js/estado.js`) no cambia: ya es genérico por prefijo de clave.

**Tech Stack:** JS vanilla (sin build), Playwright para tests (`tests/*.spec.js`), servidor estático de pruebas (`tests/servidor.js`).

**Spec:** `docs/superpowers/specs/2026-12-09-sprint-fichas-design.md`

## Global Constraints

- Ningún distractor puede ser un valor inventado: debe ser un `val` literal que ya existe en otro umbral del banco (`data/contenido/*.js` o `S.userH`) — regla de citación de AGENTS.md.
- La forma de `S.srs[key]` (`{b,due,n,ok}`, en `js/estado.js`) no cambia.
- El cambio aplica a toda ficha en cualquier sesión (Hoy, Enfoque, refuerzo de fallos, pestaña Fichas), no solo a las que se abren desde un botón nuevo.
- La lista/buscador/filtro/eliminar de la pestaña Fichas (`renderHY` en `js/fichas-hy.js`) sigue igual; solo cambia el botón de arriba.
- Bandera roja y trampa se siguen mostrando tanto en la tarjeta de enseñanza como en la pregunta (tras responder).

## Review Focus

- Una ficha con menos de 3 valores reales comparables en todo el banco: debe caer al modo tarjeta (nunca mostrar menos de 4 opciones ni un valor inventado).
- Una ficha con un solo umbral (`thresholds.length === 1`): la pregunta debe poder generarse igual, sin reventar por índice fuera de rango.
- Una ficha ya "dominada" (`b >= 3`) que vuelve a tocar por estar vencida: debe entrar como pregunta, igual que una "en repaso" reciente — nunca como tarjeta de enseñanza otra vez.
- Doble clic rápido en "Entendido" o en una opción de la pregunta: el segundo clic no debe duplicar el registro en `S.srs` ni avanzar dos veces el índice de la sesión.
- Una ficha propia del usuario (`S.userH`) sin repaso todavía: debe entrar al mismo flujo de tarjeta/pregunta que una ficha del banco incluido, sin trato especial.

---

## Task 1: Selección de umbral y distractores reales

**Files:**
- Create: `js/sprint-fichas.js`
- Test: `tests/sprint-fichas.spec.js`

**Interfaces:**
- Consumes: `HYS` (arreglo global de fichas, `js/estado.js`/`data/contenido/armar.js`), `shuffle(arr)` y `norm(s)` (ya globales).
- Produces: `hyPreguntaSprint(h) -> {idx: number, distractores: string[3]} | null`, usado por la Tarea 3.

- [ ] **Step 1: Escribir las pruebas que fallan**

```js
const { test, expect } = require("@playwright/test");
const { vigilarErrores } = require("./ayudas");

let errores;
test.beforeEach(async ({ page }) => { errores = vigilarErrores(page); await page.goto("/"); });
test.afterEach(() => expect(errores, "errores de JavaScript").toEqual([]));

test("elige 3 distractores reales de otra ficha con la misma etiqueta", async ({ page }) => {
  const r = await page.evaluate(() => {
    HYS.push(
      {id: "sp1", specialty: "Medicina Interna", title: "A", thresholds: [{label: "Umbral X", val: "100"}]},
      {id: "sp2", specialty: "Medicina Interna", title: "B", thresholds: [{label: "Umbral X", val: "200"}]},
      {id: "sp3", specialty: "Medicina Interna", title: "C", thresholds: [{label: "Umbral X", val: "300"}]},
      {id: "sp4", specialty: "Medicina Interna", title: "D", thresholds: [{label: "Umbral X", val: "400"}]});
    return hyPreguntaSprint(HYS.find(h => h.id === "sp1"));
  });
  expect(r.idx).toBe(0);
  expect(r.distractores.sort()).toEqual(["200", "300", "400"]);
});

test("sin candidatos reales comparables, no genera pregunta (null)", async ({ page }) => {
  const r = await page.evaluate(() => {
    HYS.push({id: "sp5", specialty: "Medicina Interna", title: "Única", thresholds: [{label: "Umbral único e irrepetible", val: "42"}]});
    return hyPreguntaSprint(HYS.find(h => h.id === "sp5"));
  });
  expect(r).toBeNull();
});

test("ficha con un solo umbral: igual genera pregunta sobre ese umbral", async ({ page }) => {
  const r = await page.evaluate(() => {
    HYS.push(
      {id: "sp6", specialty: "Cirugía", title: "Único umbral", thresholds: [{label: "Umbral Y", val: "7"}]},
      {id: "sp7", specialty: "Cirugía", title: "Otra", thresholds: [{label: "Umbral Y", val: "8"}, {label: "Umbral Y", val: "9"}, {label: "Umbral Y", val: "10"}]});
    return hyPreguntaSprint(HYS.find(h => h.id === "sp6"));
  });
  expect(r.idx).toBe(0);
  expect(r.distractores.sort()).toEqual(["10", "8", "9"]);
});
```

- [ ] **Step 2: Ejecutar y verificar que fallan**

Run: `npx playwright test sprint-fichas -g "distractores|genera pregunta" `
Expected: FAIL con `hyPreguntaSprint is not defined`

- [ ] **Step 3: Implementar en `js/sprint-fichas.js`**

```js
function hyTodosUmbrales(excluirId){
  return HYS.filter(h => String(h.id) !== String(excluirId)).flatMap(h => (h.thresholds || []).map(t => ({h, t})));
}
function hyDistractores(h, idx){
  const objetivo = h.thresholds[idx], todos = hyTodosUmbrales(h.id), vUsados = new Set([norm(objetivo.val)]);
  const distinto = c => { const v = norm(c.t.val); if (vUsados.has(v)) return false; vUsados.add(v); return true; };
  const probar = pool => { vUsados.clear(); vUsados.add(norm(objetivo.val)); const r = pool.filter(distinto); return r.length >= 3 ? r : null; };
  const pool = probar(todos.filter(c => norm(c.t.label) === norm(objetivo.label)))
    || probar(todos.filter(c => c.h.specialty === h.specialty)) || probar(todos);
  return pool ? shuffle(pool).slice(0, 3).map(c => c.t.val) : null;
}
function hyPreguntaSprint(h){
  for (const idx of shuffle((h.thresholds || []).map((_, i) => i))) {
    const distractores = hyDistractores(h, idx); if (distractores) return {idx, distractores};
  }
  return null;
}
```

Prioriza candidatos con la misma etiqueta de umbral (más comparables); si no hay 3, amplía a la misma especialidad; si tampoco, a todo el banco. Si ningún umbral de la ficha junta 3 distractores reales, devuelve `null`.

- [ ] **Step 4: Ejecutar y verificar que pasan**

Run: `npx playwright test sprint-fichas -g "distractores|genera pregunta"`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add js/sprint-fichas.js tests/sprint-fichas.spec.js
git commit -m "feat: generar pregunta de ficha con distractores reales del banco"
```

---

## Task 2: Tarjeta de enseñanza y retiro del modo clásico

**Files:**
- Modify: `js/fichas-hy.js:27-58` (quitar `renderH`/`flipH`/`gradeH`)
- Modify: `js/sesion.js:36-45` (dispatch de `renderItem`), `js/sesion.js:213-217` (quitar `renderHYItem`), `js/sesion.js:364-367` (teclado)
- Modify: `js/sprint-fichas.js` (agregar `renderHNueva`, `confirmarEntendido`)
- Modify: `js/hoy.js:104` (quitar el tipo `"hy"`)
- Test: `tests/sprint-fichas.spec.js`

**Interfaces:**
- Consumes: `repasoDe(key)`, `DAY` (`js/estado.js`); `hyAccent(h)`, `imgTag`, `srcLine`, `openReportForm`, `openCorregir` (ya globales, usados igual que en el `renderH` que se quita).
- Produces: `renderHNueva(h)` y `confirmarEntendido(h)`, usados por `js/sesion.js` y por la Tarea 3 (como fallback).

- [ ] **Step 1: Escribir la prueba que falla**

```js
test("ficha nueva: tarjeta de enseñanza con bandera roja y trampa, sin autocalificación", async ({ page }) => {
  await page.evaluate(() => startSession({label: "Prueba", tag: "norm", stages: [{name: "Uno", items: [{t: "h", id: "hy1"}]}]}));
  await expect(page.locator("#flipBtn")).toHaveCount(0);
  await expect(page.locator("#sessBody")).toContainText(hyById("hy1").title);   // nota: evaluar título en la propia prueba si no se conoce de antemano
  await page.click("#entendidoBtn");
  expect(await page.evaluate(() => !!S.srs["hhy1"])).toBe(true);
  expect(await page.evaluate(() => S.srs["hhy1"].n)).toBe(0);   // "Entendido" no cuenta como acierto
});

test("doble clic en «Entendido» no duplica el avance", async ({ page }) => {
  await page.evaluate(() => startSession({label: "Prueba", tag: "norm", stages: [{name: "Uno", items: [{t: "h", id: "hy1"}, {t: "h", id: "hy2"}]}]}));
  await page.click("#entendidoBtn"); await page.click("#entendidoBtn");
  expect(await page.evaluate(() => sess.i)).toBe(1);
});
```

- [ ] **Step 2: Ejecutar y verificar que fallan**

Run: `npx playwright test sprint-fichas -g "tarjeta de enseñanza|doble clic"`
Expected: FAIL (no existe `#entendidoBtn`, todavía aparece `#flipBtn`)

- [ ] **Step 3: Implementar `renderHNueva(h)` y `confirmarEntendido(h)` en `js/sprint-fichas.js`**

```js
function renderHNueva(h){
  sess.state = "read";
  $("#sessBody").innerHTML = `<div class="card hycard" style="border-top-color:${hyAccent(h)}">
      <div class="row"><span class="tag">🆕 Nueva</span><span class="xs muted">${esc(h.specialty)}</span></div>
      <h3 style="margin-top:8px;font-size:18px">${esc(h.title)}</h3>${imgTag(h.img)}
      <div class="th">${h.thresholds.map(t=>`<div><span class="muted">${esc(t.label)}</span><b>${esc(t.val)}</b></div>`).join("")}</div>
      ${h.redFlag ? `<div class="note" style="border-color:var(--bad)"><b>🚩 Bandera roja:</b> ${esc(h.redFlag)}</div>` : ""}
      ${h.trap ? `<div class="note trap" style="margin-top:8px;border-color:var(--warn)"><b>⚠️ Trampa:</b> ${esc(h.trap)}</div>` : ""}
      ${h.ctx && h.ctx.length >= 40 ? `<div class="ctx">"${esc(h.ctx.length > 300 ? h.ctx.slice(0,300) + "…" : h.ctx)}"</div>` : ""}${srcLine(h)}
      <div style="font-size:13px;margin-top:8px"><button class="linkbtn" id="repBtnH">🚩 Reportar</button> · <button class="linkbtn" id="fixBtnH">✏️ Corregir</button><div id="repBoxH"></div><div id="fixBoxH"></div></div></div>
    <p class="xs muted" style="margin:8px 0 0;text-align:center">${S.srs["h"+h.id] ? "Repasemos esta ficha otra vez." : "Es la primera vez que ves esta ficha — léela. Las próximas veces te la preguntaremos."}</p>
    <button class="btn primary block" id="entendidoBtn" style="margin-top:8px">Entendido, seguir ➜</button>`;
  $("#repBtnH").onclick = ()=>openReportForm("h"+h.id, $("#repBoxH"));
  $("#fixBtnH").onclick = ()=>openCorregir("h", h, $("#fixBoxH"));
  $("#entendidoBtn").onclick = ()=>confirmarEntendido(h);
}
function confirmarEntendido(h){
  if (sess.state!=="read") return; sess.state="done"; addTime();
  repasoDe("h"+h.id).due = Date.now() + DAY; logToday().c++; save();
  sess.results.push({t:"h", id:h.id, ok:true});
  sess.i++; renderItem();
}
```

El mensaje bajo la tarjeta distingue "primera vez" de "repasemos otra vez" mirando si ya existía `S.srs["h"+h.id]` — así la Tarea 3 puede reusar esta misma función como su propio fallback.

- [ ] **Step 4: Cablear el despacho en `js/sesion.js`**

En `renderItem` (línea 42), cambiar `else if (it.t==="h") renderH(hyById(it.id));` por:
```js
else if (it.t==="h") renderHNueva(hyById(it.id));
```
(En la Tarea 3 esta línea cambia a `S.srs["h"+h.id] ? renderHQuiz(h) : renderHNueva(h)`; por ahora toda ficha pasa por la tarjeta, porque `renderHQuiz` aún no existe.)

Quitar `renderHYItem` (líneas 213-217) y, en el manejador de teclado (líneas 364-367), cambiar:
```js
} else if (it.t==="h"){
  if (sess.state==="read" && (e.key===" "||e.key==="Enter")){ e.preventDefault(); $("#entendidoBtn")?.click(); }
}
```

- [ ] **Step 5: Quitar el modo clásico de `js/fichas-hy.js`**

Eliminar `renderH`, `flipH` y `gradeH` (líneas 27-58).

- [ ] **Step 6: Quitar el tipo `"hy"` de `js/hoy.js`**

Línea 104: `{t:"hy",id:hy.id}` → `{t:"h",id:hy.id}` (el "Leer una ficha" de "Sin ganas" entra al mismo despacho; si la ficha elegida al azar ya tiene repaso, sale como pregunta en vez de tarjeta — correcto según el alcance aprobado).

- [ ] **Step 7: Ejecutar y verificar que pasan**

Run: `npx playwright test sprint-fichas -g "tarjeta de enseñanza|doble clic"`
Expected: PASS

- [ ] **Step 8: Actualizar las pruebas que dependían del modo clásico**

En `tests/app.spec.js` (test "modo sin ganas: 5 fichas rápidas", líneas 32-36): cambiar el `for` para clicar `#entendidoBtn` en vez de `#flipBtn` + `[data-g="2"]`:
```js
test("modo sin ganas: 5 fichas rápidas", async ({ page }) => {
  await page.click("[data-mode=lazy]"); await page.click("[data-lazy=fichas]");
  for (let i = 0; i < 3; i++) await page.click("#entendidoBtn");
  expect(await page.evaluate(() => Object.keys(S.srs).filter(k => k[0] === "h").length)).toBe(3);
});
```
En `tests/corregir.spec.js` (test "corregir una ficha incluida mientras se estudia", líneas 51-58): quitar `await page.keyboard.press("Space");` (ya no hace falta voltear la tarjeta para ver `#fixBtnH`).

- [ ] **Step 9: Ejecutar toda la suite**

Run: `npx playwright test`
Expected: PASS (incluye las pruebas actualizadas)

- [ ] **Step 10: Commit**

```bash
git add js/fichas-hy.js js/sesion.js js/sprint-fichas.js js/hoy.js tests/app.spec.js tests/corregir.spec.js tests/sprint-fichas.spec.js
git commit -m "feat: tarjeta de enseñanza para fichas nuevas, retira el modo clásico"
```

---

## Task 3: Pregunta de opción múltiple para fichas ya vistas

**Files:**
- Modify: `js/sprint-fichas.js` (agregar `renderHQuiz`, `answerHQuiz`)
- Modify: `js/sesion.js:36-45` (completar el `? :` de la Tarea 2), `js/sesion.js:364-367` (teclado)
- Test: `tests/sprint-fichas.spec.js`, `tests/corregir.spec.js`

**Interfaces:**
- Consumes: `hyPreguntaSprint(h)` (Tarea 1), `renderHNueva(h)` (Tarea 2, usada como fallback), `grade(key, g)` (`js/estado.js`).
- Produces: `renderHQuiz(h)`, usado por `js/sesion.js`.

- [ ] **Step 1: Escribir las pruebas que fallan**

```js
test("ficha ya vista: pregunta de opción múltiple sobre uno de sus umbrales", async ({ page }) => {
  await page.evaluate(() => {
    HYS.push({id: "sq1", specialty: "Medicina Interna", title: "Con repaso", thresholds: [{label: "Umbral Z", val: "5"}]},
      {id: "sq2", specialty: "Medicina Interna", title: "Otra", thresholds: [{label: "Umbral Z", val: "6"}, {label: "Umbral Z", val: "7"}, {label: "Umbral Z", val: "8"}]});
    S.srs.hsq1 = {b: 3, due: 0, n: 4, ok: 4};   // «dominada» (b>=3) y vencida: también debe salir como pregunta, no como tarjeta
    startSession({label: "Prueba", tag: "norm", stages: [{name: "Uno", items: [{t: "h", id: "sq1"}]}]});
  });
  await expect(page.locator("#opts .opt")).toHaveCount(4);
  await expect(page.locator("#entendidoBtn")).toHaveCount(0);
  await page.click("#opts .opt >> nth=0");
  await expect(page.locator(".fb")).toBeVisible();
  const n = await page.evaluate(() => S.srs.hsq1.n);
  expect(n).toBe(5);
});

test("ficha ya vista sin distractores reales suficientes: cae a la tarjeta en vez de reventar", async ({ page }) => {
  await page.evaluate(() => {
    HYS.push({id: "sq3", specialty: "Medicina Interna", title: "Sola", thresholds: [{label: "Umbral irrepetible único", val: "9"}]});
    S.srs.hsq3 = {b: 1, due: 0, n: 1, ok: 1};
    startSession({label: "Prueba", tag: "norm", stages: [{name: "Uno", items: [{t: "h", id: "sq3"}]}]});
  });
  await expect(page.locator("#entendidoBtn")).toBeVisible();
  await expect(page.locator("#sessBody")).toContainText("Repasemos esta ficha otra vez.");
});
```

- [ ] **Step 2: Ejecutar y verificar que fallan**

Run: `npx playwright test sprint-fichas -g "pregunta de opción múltiple|cae a la tarjeta"`
Expected: FAIL (`renderHQuiz is not defined`, y el despacho de `js/sesion.js` todavía manda todo a `renderHNueva`)

- [ ] **Step 3: Implementar `renderHQuiz(h)` y `answerHQuiz(o)` en `js/sprint-fichas.js`**

```js
function renderHQuiz(h){
  const preg = hyPreguntaSprint(h); if (!preg) return renderHNueva(h);
  sess.state = "ask";
  const objetivo = h.thresholds[preg.idx], opciones = shuffle([objetivo.val, ...preg.distractores]);
  sess.hyQuiz = {h, opciones, correcto: opciones.indexOf(objetivo.val)};
  $("#sessBody").innerHTML = `<div class="card hycard" style="border-top-color:${hyAccent(h)}">
      <div class="row"><span class="tag">${esc(h.badge || "Ficha HY")}</span><span class="xs muted">${esc(h.specialty)}</span></div>
      <h3 style="margin-top:8px;font-size:18px">${esc(h.title)}</h3>${imgTag(h.img)}
      <p class="small" style="margin:8px 0 0"><b>${esc(objetivo.label)}</b></p>
      <div id="opts">${opciones.map((v,i)=>`<div class="optrow"><button class="opt" data-o="${i}"><span class="l">${"ABCD"[i]}</span><span>${esc(v)}</span></button></div>`).join("")}</div></div>
    <p class="xs muted center kbhint" style="margin-top:10px">Atajos: <kbd>1</kbd>–<kbd>4</kbd> elegir</p>`;
  document.querySelectorAll("#opts .opt").forEach(b=>b.onclick=()=>answerHQuiz(+b.dataset.o));
}
function answerHQuiz(o){
  if (sess.state!=="ask") return; sess.state="fb"; addTime();
  const {h, opciones, correcto} = sess.hyQuiz, ok = o===correcto;
  grade("h"+h.id, ok?2:0); logToday().c++; save();
  sess.results.push({t:"h", id:h.id, ok});
  document.querySelectorAll("#opts .opt").forEach((b,i)=>{ b.disabled=true;
    if (i===correcto) b.classList.add("right"); else if (i===o) b.classList.add("wrong"); });
  $("#sessBody").insertAdjacentHTML("beforeend", `<div class="stack" style="margin-top:14px">
      <div class="fb ${ok?"ok":"bad"}"><h4>${ok?"✓ Correcto":"✗ Incorrecto"}</h4><div>${esc(opciones[correcto])}</div></div>
      ${h.redFlag ? `<div class="note" style="border-color:var(--bad)"><b>🚩 Bandera roja:</b> ${esc(h.redFlag)}</div>` : ""}
      ${h.trap ? `<div class="note trap" style="border-color:var(--warn)"><b>⚠️ Trampa:</b> ${esc(h.trap)}</div>` : ""}${srcLine(h)}
      <div style="font-size:13px"><button class="linkbtn" id="repBtnH">🚩 Reportar</button> · <button class="linkbtn" id="fixBtnH">✏️ Corregir</button><div id="repBoxH"></div><div id="fixBoxH"></div></div>
      <button class="btn primary block" id="nextBtn">Siguiente →</button></div>`);
  $("#repBtnH").onclick = ()=>openReportForm("h"+h.id, $("#repBoxH"));
  $("#fixBtnH").onclick = ()=>openCorregir("h", h, $("#fixBoxH"));
  $("#nextBtn").onclick = ()=>{ sess.i++; renderItem(); };
}
```

- [ ] **Step 4: Completar el despacho en `js/sesion.js`**

Cambiar la línea de la Tarea 2 (`else if (it.t==="h") renderHNueva(hyById(it.id));`) por:
```js
else if (it.t==="h") { const h = hyById(it.id); S.srs["h"+h.id] ? renderHQuiz(h) : renderHNueva(h); }
```
Y completar el teclado:
```js
} else if (it.t==="h"){
  if (sess.state==="read" && (e.key===" "||e.key==="Enter")){ e.preventDefault(); $("#entendidoBtn")?.click(); }
  else if (/^[1-4]$/.test(e.key) && sess.state==="ask"){ document.querySelectorAll("#opts .opt")[+e.key-1]?.click(); }
  else if (e.key==="Enter" && sess.state==="fb"){ e.preventDefault(); $("#nextBtn")?.click(); }
}
```

- [ ] **Step 5: Ejecutar y verificar que pasan**

Run: `npx playwright test sprint-fichas`
Expected: PASS (todas las pruebas de la Tarea 1, 2 y 3)

- [ ] **Step 6: Agregar la prueba de "Corregir" desde la pregunta (no solo desde la tarjeta)**

En `tests/corregir.spec.js`, agregar junto a la prueba existente:
```js
test("corregir una ficha ya vista, desde la pregunta de opción múltiple", async ({ page }) => {
  await page.evaluate(() => {
    HYS.push({id: "cq1", specialty: "Medicina Interna", title: "Con repaso", thresholds: [{label: "Umbral W", val: "1"}]},
      {id: "cq2", specialty: "Medicina Interna", title: "Otra", thresholds: [{label: "Umbral W", val: "2"}, {label: "Umbral W", val: "3"}, {label: "Umbral W", val: "4"}]});
    S.srs.hcq1 = {b: 1, due: 0, n: 1, ok: 1};
    startSession({label: "Prueba", tag: "norm", stages: [{name: "Uno", items: [{t: "h", id: "cq1"}]}]});
  });
  await page.click("#opts .opt >> nth=0");
  await page.click("#fixBtnH");
  await page.fill("#fixBoxH [data-hv='0']", "Valor corregido");
  await page.click("#fixBoxH [data-corr-save]");
  expect(await page.evaluate(() => hyById("cq1").thresholds[0].val)).toBe("Valor corregido");
});
```

- [ ] **Step 7: Ejecutar toda la suite**

Run: `npx playwright test`
Expected: PASS

- [ ] **Step 8: Commit**

```bash
git add js/sprint-fichas.js js/sesion.js tests/sprint-fichas.spec.js tests/corregir.spec.js
git commit -m "feat: pregunta de opción múltiple con distractores reales para fichas en repaso"
```

---

## Task 4: Entrada "⚡ Sprint" en la pestaña Fichas

**Files:**
- Modify: `js/fichas-hy.js:175,177` (botón `#hyTop`)
- Test: `tests/high-yield.spec.js`

**Interfaces:**
- Consumes: `hyEstado(h)` (ya existente, sin cambios), `list` (arreglo ya filtrado dentro de `renderHY`).

- [ ] **Step 1: Escribir la prueba que falla**

```js
test("el botón de arriba es Sprint, con las nuevas y las pendientes", async ({ page }) => {
  await page.click("nav [data-go=banco]"); await page.click(".grupotabs [data-go=tarjetas]");
  await expect(page.locator("#hyStudy")).toContainText("⚡ Sprint");
  const nuevas = await page.evaluate(() => HYS.filter(h => !S.srs["h"+h.id]).length);
  await expect(page.locator("#hyStudy")).toContainText(String(nuevas) + " nuevas");
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx playwright test high-yield -g "botón de arriba es Sprint"`
Expected: FAIL (el botón todavía dice "💎 Repasar…")

- [ ] **Step 3: Cambiar el botón en `js/fichas-hy.js`**

Reemplazar, dentro de `renderHY` (línea 175), el texto del botón `#hyStudy`:
```js
const nuevas = base.filter(h => !S.srs["h"+h.id]).length;
$("#hyTop").innerHTML = `<button class="btn primary" id="hyStudy" ${list.length ? "" : "disabled"}>⚡ Sprint · ${nuevas} nuevas${due ? ` · ${due} pendientes` : ""}</button><button class="btn" data-go="new" id="hyNew">➕ Crear ficha</button>`;
```
(deja intacto el resto de `renderHY`: filtros, lista, `#hyStudy`'s `onclick`, que ya usa `ordenHY(list).slice(0, 10)` y sigue funcionando igual porque el despacho nuevo vive en `sesion.js`, no aquí).

- [ ] **Step 4: Ejecutar y verificar que pasa**

Run: `npx playwright test high-yield`
Expected: PASS (incluida la prueba existente de la línea 49-50, que no depende del texto del botón)

- [ ] **Step 5: Commit**

```bash
git add js/fichas-hy.js tests/high-yield.spec.js
git commit -m "feat: el botón de Fichas pasa a ser Sprint, con conteo de nuevas y pendientes"
```

---

## Task 5: Cablear el script nuevo y revisión final

**Files:**
- Modify: `index.html:422` (agregar `<script src="js/sprint-fichas.js"></script>` después de `fichas-hy.js`)

**Interfaces:** ninguna nueva — solo carga el archivo de la Tarea 1-3.

- [ ] **Step 1: Agregar la etiqueta `<script>`**

En `index.html`, justo después de `<script src="js/fichas-hy.js"></script>` (línea 422), agregar:
```html
<script src="js/sprint-fichas.js"></script>
```

- [ ] **Step 2: Ejecutar toda la suite de pruebas**

Run: `npx playwright test`
Expected: PASS (todas, sin regresiones)

- [ ] **Step 3: Revisar manualmente en el navegador de pruebas**

Abrir `tests/servidor.js` en el puerto 8080, navegar a la pestaña Fichas, tocar "⚡ Sprint" y confirmar a simple vista: una ficha nueva se enseña con tarjeta + "Entendido"; una ficha ya vista (forzar con `S.srs` desde la consola) aparece como pregunta de 4 opciones; bandera roja y trampa se siguen viendo en ambas pantallas.

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "feat: carga js/sprint-fichas.js"
```
