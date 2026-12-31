// ===================================================================
// MOTOR DE SESIÓN
// ===================================================================
let sess = null, tick = null, hyUltimaTecla = 0;
function confirmLeave(){ if(!sess) return true; if(confirm("¿Salir de la sesión? Lo que ya respondiste queda guardado.")){ endSession(false); return true; } return false; }
$("#quitBtn").onclick = ()=>{ if (sess && sess.prueba) return terminarPrueba(); if(confirmLeave()) go("hoy"); };
// Probar una versión editada: sin calificar ni registrar nada; al terminar se vuelve al editor tal como estaba.
function terminarPrueba(){ if (sess) endSession(false); PRUEBA_Q = null; newType = "e"; go("new"); }

function startSession(cfg){
  cfg.stages = cfg.stages.filter(s=>s.items.length);
  if (!cfg.stages.length) return toast("No hay contenido para esta sesión todavía.");
  sess = Object.assign({si:0, i:0, answers:{}, results:[], start:Date.now(), last:Date.now(), stageStart:Date.now(), state:"ask"}, cfg);
  currentView="sess"; document.body.classList.add("en-sesion");
  document.querySelectorAll(".view").forEach(el=>el.classList.toggle("on", el.id==="v-sess"));
  document.querySelectorAll("nav.bottom button").forEach(b=>b.classList.remove("on"));
  const tag=$("#sessTag"); tag.className="tag "+(cfg.tag||""); tag.textContent=cfg.label;
  clearInterval(tick); tick=setInterval(updTimer,1000); updTimer();
  renderItem();
}
function stage(){ return sess.stages[sess.si]; }
function addTime(){ const now=Date.now(); const d=Math.min((now-sess.last)/1000, 300); logToday().sec+=d; sess.last=now; save(); }
function updTimer(){
  if(!sess) return;
  const st=stage(), el=(Date.now()-sess.start)/1000;
  if (st.exam && st.limit){ const left=st.limit-(Date.now()-sess.stageStart)/1000; $("#sessTimer").textContent="⏱ "+fmt(left); $("#sessTimer").style.color=left<60?"var(--bad)":""; if(left<=0 && sess.state==="ask") finishExam(true); }
  else if (sess.limit){ const left=sess.limit-el; $("#sessTimer").textContent=left>0?"⏳ "+fmt(left):"✓ "+fmt(el); if(left<=0 && !sess._warned){sess._warned=1; toast("⏰ Se cumplió tu tiempo. Termina esta y descansa.");} }
  else { $("#sessTimer").textContent=fmt(el); $("#sessTimer").style.color=""; }
}
function renderHead(){
  const st=stage(), n=st.items.length;
  $("#sessStage").textContent = (sess.stages.length>1?`Parte ${sess.si+1}/${sess.stages.length} · `:"")+st.name;
  $("#sessCount").textContent = `${Math.min(sess.i+1,n)} / ${n}`;
  $("#sessBar").style.width = (sess.i/n*100)+"%";
}
function renderItem(){
  const st=stage(); if (sess.i>=st.items.length) return st.exam ? finishExam(false) : nextStage();
  sess.state="ask"; renderHead();
  const it=st.items[sess.i];
  if (it.t==="q") renderQ(qById(it.id), st.exam);
  else if (it.t==="c") renderC(cById(it.id));
  else if (it.t==="h") { const h = hyById(it.id); S.srs["h"+h.id] ? renderHQuiz(h) : renderHNueva(h); }
  else if (it.t==="o") renderO(qById(it.id));
}

function renderQ(q, exam){
  const k = sess.si+":"+sess.i, sel = sess.answers[k];
  sess.struck = sess.struck || {}; sess.flags = sess.flags || {}; sess.conf = sess.conf || {};
  const struck = sess.struck[k] || (sess.struck[k] = []), flagged = !!sess.flags[k], hints = !exam && S.hints;
  const items = stage().items;
  $("#sessBody").innerHTML = `
    ${sess.prueba ? `<div class="note" style="margin-bottom:10px"><b>▶ Probando tu versión</b> tal como la verá quien la responda. No se guarda ni cuenta en tu progreso.</div>` : ""}
    <div class="card">
      <div class="row xs"><span class="tag" style="color:${SPEC_COLOR[q.specialty]}">${esc(q.specialty)}</span>${exam ? (q.qtype && q.qtype!=="caso" ? `<span class="muted">${qtLabel(q.qtype)}</span>` : "") : tipoChip(q) + nivelChip(q)}${origenChip(q)}${auditoriaChip(q)}<div class="spacer"></div>
        ${exam ? `<button class="btn sm${flagged?" flagon":""}" id="flagBtn">🚩 ${flagged?"Marcada":"Marcar para revisar"}</button>` : `<button class="sw" id="hintBtn" role="switch" aria-checked="${hints?"true":"false"}" title="Resalta los datos clave del caso">🔍 Pistas <i aria-hidden="true"></i><span class="xs">${hints?"sí":"no"}</span></button>`}</div>
      ${imgTag(q.img)}<p class="vignette${hints?" hints":""}" style="margin:12px 0 4px">${sanitizeVig(q.vignette)}</p>
      <div id="opts">${q.options.map((o,i)=>`<div class="optrow${struck.includes(i)?" struck":""}"><button class="opt${sel===i?" sel":""}" data-o="${i}"><span class="l">${"ABCDE"[i]}</span><span>${esc(o)}</span></button><button class="xbtn" data-x="${i}" aria-label="Tachar la opción ${"ABCDE"[i]}" title="Tachar"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 17 10 7l4 10M7.6 13h4.8"/><path d="M4 12h16" stroke-width="2.2"/></svg></button></div>`).join("")}</div>
      ${tacharAyuda()}
      <div id="confRow">${exam ? confRowHTML(k) : ""}</div>
      ${exam ? "" : metodoPregunta(q)}
      <div id="fbBox"></div>
      ${exam || sess.prueba ? "" : `<div class="row" id="skipRow" style="margin-top:10px"><div class="spacer"></div><button class="btn ghost sm" id="skipBtn">Pasar esta pregunta →</button></div>`}
    </div>
    ${exam ? `<div class="row" style="margin-top:12px">${sess.i>0?'<button class="btn" id="prevBtn">← Anterior</button>':""}<div class="spacer"></div><button class="btn primary" id="nextBtn">${sess.i+1<items.length?"Siguiente →":"Terminar simulacro"}</button></div>
      <div class="card" style="margin-top:12px;padding:14px"><div class="row xs muted"><b style="color:var(--text)">${sess.diagBloque!=null?"Mapa del bloque":"Mapa del simulacro"}</b><div class="spacer"></div><span>${items.filter((_,j)=>sess.answers[sess.si+":"+j]!=null).length}/${items.length} respondidas</span></div>
        <div class="simmap">${items.map((_,j)=>{ const kk = sess.si+":"+j; return `<button data-j="${j}" class="${[j===sess.i?"cur":"", sess.answers[kk]!=null?"ans":"", sess.flags[kk]?"flag":""].join(" ")}" aria-label="Ir a la pregunta ${j+1}">${j+1}</button>`; }).join("")}</div>
        <p class="xs muted" style="margin:8px 0 0">Azul: respondida · Naranja: marcada 🚩 · Blanco: pendiente</p></div>` : ""}
    <p class="xs muted center kbhint" style="margin-top:10px">Atajos: <kbd>1</kbd>–<kbd>4</kbd> elegir · <kbd>Enter</kbd> seguir</p>`;
  document.querySelectorAll("#opts .opt").forEach(b=>b.onclick=()=>answerQ(q,+b.dataset.o,exam));
  document.querySelectorAll("#opts .xbtn").forEach(b=>b.onclick=()=>{ const i = +b.dataset.x, at = struck.indexOf(i);
    at>=0 ? struck.splice(at,1) : struck.push(i); b.parentElement.classList.toggle("struck", at<0);
    if (!tacharVisto()) { try { localStorage.setItem("medipulse_tachar", "1"); } catch(e) {} const h = $("#tacharAyuda"); if (h) h.remove(); } });
  $("#hintBtn") && ($("#hintBtn").onclick = ()=>{ S.hints = !S.hints; save(); renderQ(q, exam); });
  // Pasar sin responder: no cuenta como fallo ni como acierto, y la pregunta sigue nueva o donde estaba en el repaso.
  $("#skipBtn") && ($("#skipBtn").onclick = ()=>{ addTime(); sess.skipped = (sess.skipped||0) + 1; sess.i++; renderItem(); });
  $("#flagBtn") && ($("#flagBtn").onclick = ()=>{ sess.flags[k] = !sess.flags[k]; renderQ(q, exam); });
  if (exam) bindConfRow(k);
  if (exam) {
    $("#nextBtn").onclick = ()=>{
      if (sess.i+1 >= items.length) {
        const pend = items.filter((_,j)=>sess.answers[sess.si+":"+j]==null).length, fl = items.filter((_,j)=>sess.flags[sess.si+":"+j]).length;
        if ((pend || fl) && !confirm(`${pend ? pend+" sin responder" : ""}${pend && fl ? " y " : ""}${fl ? fl+" marcada"+(fl>1?"s":"")+" para revisar" : ""}. ¿Terminar de todos modos?`)) return;
      }
      addTime(); sess.i++; renderItem(); };
    $("#prevBtn") && ($("#prevBtn").onclick = ()=>{ sess.i--; renderItem(); });
    document.querySelectorAll(".simmap [data-j]").forEach(b=>b.onclick=()=>{ addTime(); sess.i = +b.dataset.j; renderItem(); });
  }
}
// Ayuda para el botón de tachar, hasta que se use por primera vez.
const tacharVisto = () => { try { return localStorage.getItem("medipulse_tachar") === "1"; } catch(e) { return true; } };
const tacharAyuda = () => tacharVisto() ? "" : `<p class="xs muted" id="tacharAyuda" style="margin:8px 0 0">Toca el botón de la derecha de una opción para <b>tacharla</b> cuando la descartes.</p>`;
function answerQ(q, o, exam, c){
  if (sess.state!=="ask") return;
  if (exam){ const k = sess.si+":"+sess.i;
    if (sess.answers[k] !== o) delete sess.conf[k];   // si cambias de opción, vuelves a marcar cómo la respondiste
    sess.answers[k]=o; document.querySelectorAll("#opts .opt").forEach((b,i)=>b.classList.toggle("sel",i===o));
    $("#confRow").innerHTML = confRowHTML(k); bindConfRow(k);
    const m = document.querySelector('.simmap [data-j="'+sess.i+'"]'); m && m.classList.add("ans"); return; }
  // Práctica: antes de ver la respuesta, cómo la respondiste (un toque; se puede saltar o apagar).
  if (c === undefined && !sess.prueba && confPractica()) {
    document.querySelectorAll("#opts .opt").forEach((b,i)=>b.classList.toggle("sel",i===o));
    $("#confRow").innerHTML = confPreguntaHTML();
    document.querySelectorAll("#confRow [data-confp]").forEach(b=>b.onclick=()=>answerQ(q, o, false, b.dataset.confp));
    $("#confVer").onclick = ()=>answerQ(q, o, false, null);
    $("#confNo").onclick = ()=>{ ponerConfPractica(false); answerQ(q, o, false, null); };
    return; }
  sess.state="fb"; $("#confRow").innerHTML = ""; const ayuda = $("#tacharAyuda"); if (ayuda) ayuda.remove();
  const ok = o===q.correct, prueba = !!sess.prueba;
  let ri = null;
  const cl = c ? clasifConfianza(ok, c) : null;
  if (!prueba) { addTime(); grade("q"+q.id, ok?2:0); const claveNueva = S.srs["q"+q.id].n === 1 ? "q"+q.id : null; if (ok) ajustarPorConfianza("q"+q.id, c);
    contarCaso(q.specialty, ok, claveNueva);
    ri = registrarRespuesta(q, o, ok, false, c); save(); }
  sess.results.push({t:"q",id:q.id,ok,ri,c:c||undefined});
  // Pinta la tarjeta con lo que haya en q en ese momento: se vuelve a llamar tras una corrección,
  // para que el cambio se vea sin salir de la pregunta ni repetir la calificación.
  function pintarFb(){
    $(".vignette").innerHTML = sanitizeVig(q.vignette);
    $("#opts").classList.add("done"); $(".vignette").classList.add("hints"); $("#skipRow") && $("#skipRow").remove();
    document.querySelectorAll("#opts .opt").forEach((b,i)=>{ b.disabled=true; b.classList.remove("right","wrong");
      b.querySelector("span:last-child").textContent = q.options[i]; if(i===q.correct) b.classList.add("right"); else if(i===o) b.classList.add("wrong"); });
    $("#fbBox").innerHTML = `
      <div class="stack" style="margin-top:14px">
        <div class="xs muted">Tema: <b>${esc(q.topic || "Caso clínico")}</b>${q.area ? ` · Área: ${esc(q.area)}` : ""}</div>
        <div class="fb ${ok?"ok":"bad"}"><h4>${ok?"✓ Correcto":"✗ Incorrecto"}</h4><div>${esc(q.whyCorrect)}</div>
          ${cl && cl.msg ? `<div class="fbpie audnota ${cl.k}"><b>${cl.t}.</b> ${esc(cl.msg)}</div>` : !ok && !prueba ? `<div class="fbpie">↻ Volverá en tu repaso.</div>` : ""}</div>
        ${ok || prueba ? "" : motivoHTML(ri)}
        ${porOpcionHTML(q, o)}
        ${q.pearl ? `<div class="note pearl"><b>💎 Perla:</b> ${esc(q.pearl)}</div>` : ""}
        ${q.trap ? `<div class="note trap" style="white-space:pre-line"><b>⚠️ Trampa:</b> ${esc(q.trap)}</div>` : ""}
        ${srcLine(q)}
        ${enfoqueTrasResponder(q)}
        ${prueba ? `<div class="note xs" style="margin:0">▶ Era una prueba de tu versión: no se guardó ni cuenta en tu progreso.</div>` : ""}
        <div ${prueba ? "hidden" : ""}><div class="acciones-caso"><button class="btn sm ghost" id="markBtn" title="Guárdala para revisarla después, sin salir de aquí">🔖 Marcar para revisión</button><button class="btn sm ghost" id="repBtn" title="¿Error o dato desactualizado? Repórtalo">🚩 Reportar error</button><button class="btn sm ghost" id="fixBtn">✏️ Corregir</button><button class="btn sm ghost" id="verBtn">📝 Mi versión</button><button class="btn sm ghost" id="archBtn">🗄️ Archivar</button></div><div id="repBox"></div><div id="fixBox"></div></div>
        <button class="btn primary block" id="nextBtn">${prueba ? "← Volver a editar" : "Siguiente →"}</button>
      </div>`;
    $("#markBtn").onclick = ()=>{
      if (reportarRapido("q"+q.id, "Distractores poco plausibles o muy fáciles")) {
        $("#markBtn").replaceWith(Object.assign(document.createElement("span"), {className: "xs muted archivado", textContent: "🔖 Marcada: la revisas en Fuentes → Reportes."}));
      } else toast("Ya estaba marcada.");
    };
    $("#repBtn").onclick = ()=>openReportForm("q"+q.id, $("#repBox"));
    $("#fixBtn").onclick = ()=>openCorregir("q", q, $("#fixBox"), nq => { q = nq; pintarFb(); });
    $("#verBtn").onclick = ()=>{ if (confirmLeave()) { go("new"); editarCaso(q); } };
    $("#archBtn").onclick = ()=>{ archivar("q"+q.id); olvidarRepaso("q"+q.id); rebuild(); save(); refreshChips();
      $("#archBtn").replaceWith(Object.assign(document.createElement("span"), {className: "xs muted archivado", textContent: "🗄️ Archivado: no volverá a salir. Lo restauras en Casos, al final de la lista."})); };
    $("#nextBtn").onclick=()=>{ if (prueba) return terminarPrueba(); sess.i++; renderItem(); };
    $("#nextBtn").focus({preventScroll:true});
  }
  pintarFb();
  // La explicación queda debajo de las opciones: se sube para que se vea sin adivinar que hay que bajar.
  requestAnimationFrame(() => { const r = $("#fbBox").getBoundingClientRect();
    if (r.top > innerHeight * .55) scrollBy({top: r.top - innerHeight * .4, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); });
}

// Confianza en la práctica: se pregunta al elegir la opción y antes de ver la respuesta. Se apaga con
// «No preguntarme» y se vuelve a prender en Practicar. Es una preferencia de este dispositivo.
const confPractica = () => { try { return localStorage.getItem("medipulse_confianza") !== "0"; } catch(e) { return true; } };
const ponerConfPractica = on => { try { localStorage.setItem("medipulse_confianza", on ? "1" : "0"); } catch(e) {} };
function confPreguntaHTML(){
  return `<div class="confrow"><p class="xs" style="margin:10px 0 6px"><b>¿Qué tan seguro estás?</b> <span class="muted">Al tocar ves la respuesta.</span></p>
    <div class="chips">${CONFIANZA.map(x=>`<button class="chip2" data-confp="${x.k}" title="${esc(x.d)}">${x.t}</button>`).join("")}</div>
    <div class="row" style="margin-top:4px"><button class="linkbtn xs" id="confVer">Ver sin marcar</button><div class="spacer"></div><button class="linkbtn xs muted" id="confNo">No preguntarme más</button></div></div>`;
}

// Auditoría a ciegas mientras respondes (modo examen): al elegir una opción, marcas cómo la respondiste.
// No se ve si acertaste; así no hay que repasar todo al final.
function confRowHTML(k){
  if (sess.answers[k] == null) return "";
  const c = sess.conf[k];
  return `<div class="confrow"><p class="xs" style="margin:10px 0 6px"><b>¿Cómo la respondiste?</b> <span class="muted">No te dice si acertaste.</span></p>
    <div class="chips">${CONFIANZA.map(x=>`<button class="chip2${c===x.k?" on":""}" data-conf="${x.k}" title="${esc(x.d)}">${x.t}</button>`).join("")}</div></div>`;
}
function bindConfRow(k){
  document.querySelectorAll("#confRow [data-conf]").forEach(b=>b.onclick=()=>{
    sess.conf[k] = sess.conf[k] === b.dataset.conf ? undefined : b.dataset.conf;
    $("#confRow").innerHTML = confRowHTML(k); bindConfRow(k); });
}

// Análisis de cada opción (preguntas importadas de otra IA o de otro banco): la que elegiste, abierta.
function porOpcionHTML(q, elegida){
  if (!Array.isArray(q.porOpcion) || !q.porOpcion.some(Boolean)) return "";
  return `<details class="custom" open><summary>🔎 Análisis de cada opción</summary><div class="stack" style="gap:6px;margin-top:8px">${q.options.map((op, i) => !q.porOpcion[i] ? "" : `
    <div class="small porop${i === q.correct ? " ok" : i === elegida ? " mia" : ""}"><b>${"ABCDE"[i]}) ${esc(op)}</b>${i === q.correct ? " ✓" : i === elegida ? " · tu respuesta" : ""}<div class="xs muted" style="margin-top:2px">${esc(q.porOpcion[i])}</div></div>`).join("")}</div></details>`;
}
function renderC(c){
  $("#sessBody").innerHTML = `
    <div class="card flash" id="flash">
      <div class="xs muted" style="font-weight:600;margin-bottom:10px;color:${SPEC_COLOR[c.specialty]}">${esc(c.specialty)}</div>
      <div>${esc(c.front)}</div>
      <div id="back"></div>
    </div>
    <div id="cBtns" style="margin-top:12px"><button class="btn primary block" id="flipBtn">Mostrar respuesta <kbd>espacio</kbd></button></div>`;
  $("#flipBtn").onclick=()=>flipC(c);
}
function flipC(c){
  if (sess.state!=="ask") return; sess.state="flip";
  $("#back").innerHTML = `<div class="back">${esc(c.back)}${c.ctx?`<div class="ctx">“${esc(c.ctx)}”</div>`:""}</div>${srcLine(c)}<div style="font-size:13px;font-weight:400;margin-top:8px"><button class="linkbtn" id="repBtnC">🚩 Reportar</button><div id="repBoxC" style="text-align:left"></div></div>`;
  $("#repBtnC").onclick = ()=>openReportForm("c"+c.id, $("#repBoxC"));
  $("#cBtns").innerHTML = `<div class="grid3">
    <button class="btn" data-g="0" style="border-color:var(--bad)">✗ No la sabía <kbd>1</kbd></button>
    <button class="btn" data-g="1" style="border-color:var(--warn)">~ Dudé <kbd>2</kbd></button>
    <button class="btn" data-g="2" style="border-color:var(--ok)">✓ La sabía <kbd>3</kbd></button></div>`;
  document.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>gradeC(c,+b.dataset.g));
}
function gradeC(c,g){
  if (sess.state!=="flip") return; sess.state="done"; addTime();
  grade("c"+c.id,g); logToday().c++; save();
  sess.results.push({t:"c",id:c.id,ok:g===2});
  sess.i++; renderItem();
}
function nextStage(){
  addTime();
  if (sess.si+1 < sess.stages.length){
    const done=sess.si+1, nxt=sess.stages[sess.si+1];
    sess.state="break";
    $("#sessBar").style.width="100%";
    $("#sessBody").innerHTML = `<div class="card center stack">
      <div class="big">✅</div><h3>Parte ${done} completada</h3>
      ${sess.breaks?`<p class="muted small" style="margin:0">Levántate, toma agua, mira lejos 2–5 minutos. El descanso consolida la memoria.</p>`:""}
      ${planHTML()}
      <button class="btn primary block" id="contBtn">Seguir: ${esc(nxt.name)}</button>
      <button class="btn ghost block" id="stopBtn">Terminar aquí</button></div>`;
    $("#contBtn").onclick=()=>{ sess.si++; sess.i=0; sess.stageStart=Date.now(); sess.last=Date.now(); renderItem(); };
    $("#stopBtn").onclick=()=>endSession(true);
  } else endSession(true);
}
function planHTML(){
  if (sess.stages.length<2) return "";
  return `<ol class="plan small" style="text-align:left;margin:0 auto;max-width:360px">${sess.stages.map((s,i)=>`<li class="${i<=sess.si?"done":i===sess.si+1?"cur":""}">${esc(s.name)} <span class="muted">(${s.items.length})</span></li>`).join("")}</ol>`;
}

function finishExam(timeUp){
  if (sess.state==="examdone" || sess.state==="audit") return; sess.state="examdone"; addTime();
  const st=stage(); let ok=0;
  const rs = st.items.map((it,i)=>{
    const q=qById(it.id), a=sess.answers[sess.si+":"+i], good=a===q.correct; if(good) ok++;
    grade("q"+q.id, good?2:0); contarCaso(q.specialty, good, S.srs["q"+q.id].n === 1 ? "q"+q.id : null);
    const ri = registrarRespuesta(q, a, good, true);
    sess.results.push({t:"q",id:q.id,ok:good,ri});
    return {q, a, good, ri, i};
  });
  if (sess.diagBloque == null) S.sims.push({d:Date.now(),n:st.items.length,ok});   // los bloques del diagnóstico no son simulacros
  save();
  if (sess.diagBloque != null) diagRegistrarBloque(sess.diagBloque, rs);
  sess.exRes = {rs, ok, timeUp};
  $("#sessBar").style.width="100%";
  // Lo que marcaste mientras respondías (auditoría a ciegas) se aplica aquí, ya con el resultado.
  rs.forEach(r=>{ const c = sess.conf && sess.conf[sess.si+":"+r.i]; if (r.a!=null && c) marcarConfianza(r, c); });
  const falta = rs.filter(r=>r.a!=null && !r.c).length;
  if (!falta) return examResults();
  // Solo si quedó alguna sin marcar: se ofrece marcarla antes de ver la nota (si ves primero que acertaste, tiendes a decir «estaba seguro»).
  $("#sessBody").innerHTML = `<div class="card center stack">
      ${timeUp?'<span class="tag" style="background:var(--bad-soft);color:var(--bad)">Se acabó el tiempo</span>':""}
      <div class="big">🔍</div><h3 style="margin:0">Te falta${falta===1?"":"n"} ${falta} por marcar</h3>
      <p class="small muted" style="margin:0">No marcaste cómo respondiste ${falta===1?"una pregunta":falta+" preguntas"}. Puedes hacerlo ahora, <b>sin saber si acertaste</b>, o ver tu nota sin ${falta===1?"ella":"ellas"} en la auditoría.</p>
      <button class="btn primary block" id="auditGo">🔍 Marcar ${falta===1?"la que falta":"las que faltan"}</button>
      <button class="btn ghost block" id="auditSkip">Ver resultados</button></div>`;
  $("#auditGo").onclick = ()=>auditar(0);
  $("#auditSkip").onclick = ()=>examResults();
}
function auditar(j){
  const rs = sess.exRes.rs;
  if (!sess.exRes.pend) sess.exRes.pend = rs.filter(r=>r.a!=null && !r.c);
  const pend = sess.exRes.pend, r = pend.find((x,k)=>k>=j && !x.c);
  if (!r) return examResults();
  sess.state="audit";
  const k = pend.indexOf(r);
  $("#sessStage").textContent = "Auditoría a ciegas"; $("#sessCount").textContent = `${k+1} / ${pend.length}`;
  $("#sessBar").style.width = (k/pend.length*100)+"%";
  $("#sessBody").innerHTML = `<div class="card">
      <div class="row xs"><span class="tag" style="color:${SPEC_COLOR[r.q.specialty]}">${esc(r.q.specialty)}</span><span class="muted">Pregunta ${r.i+1}</span></div>
      ${imgTag(r.q.img)}<p class="vignette" style="margin:12px 0 4px">${sanitizeVig(r.q.vignette)}</p>
      <div id="opts" class="done">${r.q.options.map((o,i)=>`<div class="optrow"><button class="opt${i===r.a?" sel":""}" disabled><span class="l">${"ABCDE"[i]}</span><span>${esc(o)}</span></button></div>`).join("")}</div>
      <p class="small" style="margin:12px 0 6px"><b>¿Cómo respondiste la ${"ABCDE"[r.a]}?</b></p>
      <div class="grid2" id="confBtns">${CONFIANZA.map((c,i)=>`<button class="btn" data-conf="${c.k}"><b>${c.t}</b><br><span class="xs muted">${esc(c.d)}</span> <kbd>${i+1}</kbd></button>`).join("")}</div>
      <div class="row" style="margin-top:10px"><div class="spacer"></div><button class="linkbtn xs" id="auditEnd">Terminar la auditoría y ver resultados</button></div></div>`;
  window.scrollTo(0, 0);
  document.querySelectorAll("#confBtns [data-conf]").forEach(b=>b.onclick=()=>{ marcarConfianza(r, b.dataset.conf); auditar(k+1); });
  $("#auditEnd").onclick = ()=>examResults();
}
function examResults(){
  sess.state="examdone";
  const st=stage(), {rs, ok, timeUp} = sess.exRes, pct=Math.round(ok/st.items.length*100);
  const more = sess.si+1 < sess.stages.length;
  $("#sessBar").style.width="100%"; $("#sessStage").textContent = st.name; $("#sessCount").textContent = "";
  const rows = rs.map(({q, a, good, ri, i, c})=>{ const cf = CONFIANZA.find(x=>x.k===c), cl = clasifConfianza(good, c);
    return `<details class="card" style="padding:12px 14px;margin-top:10px"><summary style="cursor:pointer"><b style="color:${good?"var(--ok)":"var(--bad)"}">${good?"✓":"✗"}</b> ${i+1}. ${esc(q.topic)}${sess.flags && sess.flags[sess.si+":"+i] ? " 🚩" : ""}${cl ? ` <span class="audtag ${cl.k}">${cl.t}</span>` : ""}</summary>
      ${imgTag(q.img)}<p class="small" style="margin:10px 0">${sanitizeVig(q.vignette)}</p>
      <p class="small" style="margin:0">Tu respuesta: <b>${a==null?"(sin responder)":esc(q.options[a])}</b>${cf ? ` · la marcaste como <b>${cf.t}</b>` : ""}<br>Correcta: <b style="color:var(--ok)">${esc(q.options[q.correct])}</b></p>
      ${cl && cl.msg ? `<p class="xs" style="margin:6px 0 0">${esc(cl.msg)}</p>` : ""}
      <p class="small muted" style="margin:8px 0 0">${esc(q.whyCorrect)}</p>${porOpcionHTML(q, a)}${good ? "" : motivoHTML(ri)}${q.pearl ? `<div class="note pearl" style="margin-top:8px"><b>💎</b> ${esc(q.pearl)}</div>` : ""}${q.trap ? `<div class="note trap" style="margin-top:8px;white-space:pre-line"><b>⚠️</b> ${esc(q.trap)}</div>` : ""}${srcLine(q)}<div style="margin-top:6px"><button class="linkbtn xs" data-rep="q${q.id}">🚩 Reportar un error</button><div class="repslot"></div></div></details>`; });
  $("#sessBody").innerHTML = `<div class="card center stack">
      ${timeUp?'<span class="tag" style="background:var(--bad-soft);color:var(--bad)">Se acabó el tiempo</span>':""}
      <div class="big" style="color:${pct>=70?"var(--ok)":pct>=50?"var(--warn)":"var(--bad)"}">${pct}%</div>
      <p style="margin:0">${ok} de ${st.items.length} correctas</p>
      ${auditoriaResumen(rs, st.items.length)}
      <p class="muted small" style="margin:0">${pct>=70?"Nivel competitivo. Las falladas ya están en tu repaso.":pct>=50?"Vas bien. Revisa las falladas abajo: es donde más aprendes.":"Normal al principio. Cada falla queda programada para volver."}</p>
      <button class="btn primary block" id="contBtn">${more?"Seguir con el plan →":sess.diagBloque!=null?"Volver al diagnóstico →":"Terminar"}</button></div>
    <h3 style="margin-top:18px;font-size:16px">Revisión</h3>${rows.join("")}`;
  window.scrollTo(0, 0);
  document.querySelectorAll("[data-rep]").forEach(b=>b.onclick=()=>openReportForm(b.dataset.rep, b.nextElementSibling));
  // Un bloque del diagnóstico vuelve al diagnóstico, donde se ve el avance y el bloque siguiente.
  $("#contBtn").onclick = ()=> more ? (sess.state="ask", sess.i=st.items.length, nextStage())
    : sess.diagBloque!=null ? (endSession(false), go("diag"), scrollTo(0, 0)) : endSession(true);
}

function endSession(showSummary){
  if(!sess) return; if (!sess.prueba) addTime(); clearInterval(tick);
  const s=sess; sess=null; refreshChips(); document.body.classList.remove("en-sesion");
  if (!showSummary) return;
  // Recuerdo libre, fichas de fallos y bloque de refuerzo son 3 sugerencias independientes del resumen:
  // elegir una no debe hacer perder las otras. Si esta sesión era justo una de esas 3 (el usuario venía
  // de elegir una), seguirA trae las que quedaban pendientes del resumen ANTERIOR; sin eso, esta sesión
  // apenas generó resultados de su propio tipo (p. ej. "o" de recuerdo) y recuerdoDeSesion/fichasDeFallos
  // (que miran s.results, solo de "q") darían 0 de las otras dos, perdiéndolas para siempre.
  const q=s.results.filter(r=>r.t==="q"), c=s.results.filter(r=>r.t!=="q" && r.t!=="o");
  const rec = s.prueba ? [] : (s.seguirA && s.seguirA.rec !== undefined ? s.seguirA.rec : recuerdoDeSesion(s.results));
  const ff = s.prueba ? {n: 0} : (s.seguirA && s.seguirA.ff !== undefined ? s.seguirA.ff : fichasDeFallos(s.results));
  const ref = s.prueba ? null : (s.seguirA && s.seguirA.ref !== undefined ? s.seguirA.ref : refuerzoPendiente());
  const qok=q.filter(r=>r.ok).length, mins=Math.max(1,Math.round((Date.now()-s.start)/6e4));
  currentView="sess"; document.body.classList.remove("en-sesion");   // en el resumen vuelve la barra
  $("#sessBar").style.width="100%";
  $("#sessStage").textContent="Resumen"; $("#sessCount").textContent=""; $("#sessTimer").textContent=fmt((Date.now()-s.start)/1000);
  $("#sessBody").innerHTML = `<div class="card center stack">
    <div class="sess-head">
      <div class="sess-badge${s.lazy?" lazy":""}"><span class="big">${s.lazy?"🌱":s.tag==="fire"?"🏆":"🎯"}</span></div>
      <h3>${s.lazy?"¡Listo! Hoy sí estudiaste.":"Sesión terminada"}</h3>
    </div>
    <div class="grid3">
      <div class="kpi"><b>${mins}</b><span>min</span></div>
      <div class="kpi${q.length && qok===q.length?" ok":""}"><b>${q.length?qok+"/"+q.length:"—"}</b><span>casos</span></div>
      <div class="kpi"><b>${c.length}</b><span>fichas</span></div>
    </div>
    ${s.skipped ? `<p class="xs muted" style="margin:0">Pasaste ${s.skipped} pregunta${s.skipped===1?"":"s"} sin responder: siguen disponibles.</p>` : ""}
    ${s.diag ? diagSummary(q) : ""}
    ${enfoqueResumen(s.results)}
    ${vulnResumen(s.results)}
    ${recuerdoResumenHTML(s.results)}
    ${rec.length ? `<button class="btn block" id="recBtn">✍️ Recuerdo libre de lo que fallaste (${rec.length})</button>` : ""}
    ${fichasFallosHTML(ff)}
    ${ref ? `<div class="note trap" style="text-align:left"><b>🧱 Bloque de refuerzo: ${esc(refuerzoTitulo(ref))}</b><div class="xs" style="margin-top:4px">${refuerzoPor(ref)}</div><button class="btn sm" id="refBtn" style="margin-top:8px">Hacer el bloque · ${ref.items.length} casos</button></div>` : ""}
    <div class="note" style="text-align:left"><b>🔥 Racha: ${streak()} día${streak()===1?"":"s"}</b><div class="xs muted" style="margin-top:4px">${s.lazy?"Lo difícil era empezar. ¿Y si haces otros 5 minutos ahora que ya entraste en ritmo?":"Lo que fallaste vuelve en tu repaso en el momento justo."}</div></div>
    ${s.lazy?'<button class="btn primary block" id="moreBtn">Otros 5 minutos 💪</button>':""}
    <button class="btn ${s.lazy?"ghost":"primary"} block" data-go="hoy">Volver a Hoy</button></div>`;
  $("#diagGo") && ($("#diagGo").onclick = ()=>{ const sp = $("#diagGo").dataset.spec; startSession({label:sp, tag:"norm", stages:[{name:sp, items:pickQuestions(5,{spec:sp})}]}); });
  $("#fichasFallo") && ($("#fichasFallo").onclick = ()=>startSession({label:"Fichas de lo que fallaste", tag:"norm", stages:[{name:"Umbrales, dosis y algoritmos", items:ff.fichas.map(h=>({t:"h", id:h.id}))}], seguirA:{rec, ref}}));
  $("#refBtn") && ($("#refBtn").onclick = ()=>empezarRefuerzo(ref, {seguirA:{rec, ff}}));
  $("#recBtn") && ($("#recBtn").onclick = ()=>empezarRecuerdo(rec, "Lo que fallaste", {seguirA:{ff, ref}}));
  $("#moreBtn") && ($("#moreBtn").onclick=()=>startSession({label:"Sin ganas (+5)",tag:"lazy",lazy:true,stages:[{name:"5 casos rápidos",items:pickQuestions(3)},{name:"Fichas",items:pickHY(3)}]}));
}

document.addEventListener("keydown", e=>{
  if (!sess || currentView!=="sess" || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const it = stage()?.items[sess.i];
  if (sess.state==="audit"){ if (/^[1-4]$/.test(e.key)) document.querySelectorAll("#confBtns [data-conf]")[+e.key-1]?.click(); return; }
  if (!it) { if(e.key==="Enter"){ $("#contBtn")?.click(); } return; }
  if (it.t==="q"){
    if (/^[1-5]$/.test(e.key) && sess.state==="ask"){ document.querySelectorAll("#opts .opt")[+e.key-1]?.click(); }
    else if (e.key==="Enter"){ e.preventDefault(); ($("#confVer") || $("#nextBtn"))?.click(); }
  } else if (it.t==="c"){
    if ((e.key===" "||e.key==="Enter") && sess.state==="ask"){ e.preventDefault(); flipC(cById(it.id)); }
    else if (/^[1-3]$/.test(e.key) && sess.state==="flip"){ gradeC(cById(it.id), +e.key-1); }
  } else if (it.t==="h"){
    // Tecla sostenida (e.repeat) o Enter repetido muy rápido no debe avanzar dos fichas (misma razón
    // por la que un doble clic se ignora en sprint-fichas.js: el redibujo síncrono deja el mismo atajo
    // apuntando a la SIGUIENTE ficha antes de que llegue el segundo evento de teclado).
    if (e.repeat || (hyUltimaTecla && Date.now() - hyUltimaTecla < 250)) return;
    if (sess.state==="read" && (e.key===" "||e.key==="Enter")){ e.preventDefault(); hyUltimaTecla = Date.now(); $("#entendidoBtn")?.click(); }
    else if (/^[1-4]$/.test(e.key) && sess.state==="ask"){ hyUltimaTecla = Date.now(); document.querySelectorAll("#opts .opt")[+e.key-1]?.click(); }
    else if (e.key==="Enter" && sess.state==="fb"){ e.preventDefault(); hyUltimaTecla = Date.now(); $("#nextBtn")?.click(); }
  } else if (e.key==="Enter") $("#nextBtn")?.click();
});
