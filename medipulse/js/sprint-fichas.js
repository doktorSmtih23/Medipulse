// ===================================================================
// SPRINT DE FICHAS: único modo de estudio de fichas HY. Un dato nuevo se enseña con una tarjeta corta
// (sin autocalificación); un dato que ya tiene repaso se examina con una pregunta de opción múltiple
// cuyos distractores son valores reales de otras fichas del banco (nunca inventados).
// ===================================================================

// Umbrales de todas las fichas salvo la indicada, para buscar distractores reales.
function hyTodosUmbrales(excluirId){
  return HYS.filter(h => String(h.id) !== String(excluirId)).flatMap(h => (h.thresholds || []).map(t => ({h, t})));
}
// "Tipo de dato" aproximado de un valor (p. ej. "mmHg" vs texto libre), para no mezclar umbrales
// numéricos con unidades distintas o con texto no comparable (regla de "mismo tipo de dato" del spec).
function hyTipoDato(val){
  const m = String(val).match(/-?\d+(?:[.,]\d+)?\s*([a-zA-Zµ%\/°]+)/);
  return m ? "num:" + norm(m[1]) : "txt";
}
// 3 valores reales distintos del de la ficha, o null si no hay suficientes candidatos comparables.
// Orden: misma etiqueta en otra ficha > otros umbrales de la MISMA ficha (siempre sobre el mismo
// tema) > misma especialidad con el mismo tipo de dato > todo el banco con el mismo tipo de dato.
// Nunca se usa un umbral de otra ficha sin relación ni del mismo tipo de dato como último recurso:
// si no hay suficientes candidatos comparables, cae a la tarjeta de enseñanza (hyPreguntaSprint).
function hyDistractores(h, idx){
  const objetivo = h.thresholds[idx], todos = hyTodosUmbrales(h.id), vUsados = new Set([norm(objetivo.val)]);
  const distinto = c => { const v = norm(c.t.val); if (vUsados.has(v)) return false; vUsados.add(v); return true; };
  const probar = pool => { vUsados.clear(); vUsados.add(norm(objetivo.val)); const r = pool.filter(distinto); return r.length >= 3 ? r : null; };
  const tipoObjetivo = hyTipoDato(objetivo.val);
  const comparable = c => hyTipoDato(c.t.val) === tipoObjetivo;
  const propios = h.thresholds.filter((_, i) => i !== idx).map(t => ({h, t}));
  const pool = probar(todos.filter(c => norm(c.t.label) === norm(objetivo.label)))
    || probar(propios)
    || probar(todos.filter(c => c.h.specialty === h.specialty && comparable(c)))
    || probar(todos.filter(comparable));
  return pool ? shuffle(pool).slice(0, 3).map(c => c.t.val) : null;
}
// Elige qué umbral de la ficha preguntar (si tiene varios) y sus distractores; null si ninguno alcanza.
function hyPreguntaSprint(h){
  for (const idx of shuffle((h.thresholds || []).map((_, i) => i))) {
    const distractores = hyDistractores(h, idx); if (distractores) return {idx, distractores};
  }
  return null;
}

// Tarjeta de enseñanza: un dato nuevo (o uno que no se pudo convertir en pregunta) se muestra entero,
// sin pedir autocalificación. "Entendido" agenda el repaso para el día siguiente.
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
  $("#entendidoBtn").onclick = (e)=>confirmarEntendido(h, e);
}
// Un doble clic (o doble toque) cae, por posición en pantalla, sobre el botón ya redibujado de la
// SIGUIENTE ficha (el primer clic la reemplaza de forma síncrona antes de que llegue el segundo).
// `event.detail` del navegador cuenta los clics de una misma secuencia rápida sin importar qué
// elemento haya debajo en cada uno, así que un detail > 1 identifica el segundo clic y se ignora.
function hyClicValido(e){ return !e || !e.detail || e.detail <= 1; }
function confirmarEntendido(h, e){
  if (sess.state!=="read" || !hyClicValido(e)) return; sess.state="done"; addTime();
  repasoDe("h"+h.id).due = Date.now() + DAY; logToday().c++; save();
  sess.results.push({t:"h", id:h.id, ok:true});
  sess.i++; renderItem();
}

// Pregunta de opción múltiple: un dato que ya tiene repaso se examina sobre uno de sus umbrales,
// con 3 distractores reales de otras fichas. Si no se puede armar (hyPreguntaSprint devuelve null),
// cae a la tarjeta de enseñanza en vez de reventar.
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
  document.querySelectorAll("#opts .opt").forEach(b=>b.onclick=(e)=>answerHQuiz(+b.dataset.o, e));
}
function answerHQuiz(o, e){
  if (sess.state!=="ask" || !hyClicValido(e)) return; sess.state="fb"; addTime();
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
  $("#nextBtn").onclick = (e)=>{ if (!hyClicValido(e)) return; sess.i++; renderItem(); };
}
