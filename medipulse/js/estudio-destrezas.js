// ===================================================================
// SESIÓN DE ESTUDIO CON IA · Fase 2: que el estudiante dependa cada vez menos de la IA.
//   - Calibración: en el pre-test y el post-test se puede marcar «seguro / dudo / adivino»; al cierre se ve si la
//     seguridad coincide con el acierto (un error con seguridad es un concepto mal aprendido, el que más conviene corregir).
//   - Nivel de apoyo: sale de cómo salieron tus revisiones («Revisar lo que escribí»). Con buen desempeño sostenido,
//     la IA se retira poco a poco: la plantilla de la IA se desbloquea solo después de que intentas tú primero.
//   - Autoexplicación: lo marcado como incorrecto o a medias se explica con las propias palabras antes de seguir.
//   - Las confusiones detectadas pasan al pre-test de la sesión siguiente del mismo tema (ver estGenPretest).
// Todo es sin IA, salvo lo que ya hace la revisión. El nivel es una sugerencia calculada con cifras; no se publica ninguna cifra de eficacia.
// ===================================================================
const EST_CONF = [["seguro", "Seguro"], ["dudo", "Dudo"], ["adivino", "Adivino"]];

// ---------- calibración ----------
function estConfHTML(a, cual, q){
  const c = (a[cual].conf || {})[q.id];
  return `<div class="xs muted" style="margin-top:2px">¿Qué tan seguro estás? <span class="muted">(opcional)</span></div>
    <div class="chips" id="estConf">${EST_CONF.map(([k, t]) => `<button class="chip2${c === k ? " on" : ""}" data-econf="${k}">${t}</button>`).join("")}</div>`;
}
function estBindConf(box, a, cual, q){
  box.querySelectorAll("[data-econf]").forEach(b => b.onclick = () => { const c = a[cual].conf || (a[cual].conf = {}); c[q.id] = c[q.id] === b.dataset.econf ? undefined : b.dataset.econf; save(); renderEstudio(); });
}
// Con post-test se mide ahí (ya vio el texto); si no, con el pre-test.
function estCalibra(a){
  const cual = Object.keys(a.post.resp).length ? "post" : "pre", conf = a[cual].conf || {}, r = {cual, seguro: 0, seguroOk: 0, adivino: 0, adivinoOk: 0, dudo: 0, dudoOk: 0, malSeguro: []};
  Object.keys(conf).forEach(id => { const q = estQ(a, id), k = conf[id]; if (!q || !k || a[cual].resp[id] === undefined || !(k in r)) return;
    const ok = a[cual].resp[id] === q.correct; r[k]++; if (ok) r[k + "Ok"]++; if (k === "seguro" && !ok) r.malSeguro.push(id); });
  return r.seguro + r.dudo + r.adivino ? r : null;
}
function estCalibraHTML(a){
  const c = estCalibra(a); if (!c) return "";
  const parte = (n, ok, t) => n ? `${t}: ${ok}/${n}` : "";
  const aviso = c.malSeguro.length ? `<b>${c.malSeguro.length === 1 ? "1 error" : c.malSeguro.length + " errores"} con seguridad</b>: ${c.malSeguro.length === 1 ? "es un concepto" : "son conceptos"} mal aprendido${c.malSeguro.length === 1 ? "" : "s"}, justo lo que más conviene corregir.`
    : c.seguro && c.seguroOk === c.seguro ? "Tu seguridad coincide con tus aciertos." : "";
  return `<div class="note" style="margin:0"><b class="small">🎚️ ¿Tu seguridad coincide con tus aciertos?</b> <span class="xs muted">(${c.cual === "post" ? "post-test" : "pre-test"})</span>
    <div class="small">${[parte(c.seguro, c.seguroOk, "Seguro"), parte(c.dudo, c.dudoOk, "Dudo"), parte(c.adivino, c.adivinoOk, "Adivino")].filter(Boolean).join(" · ")}</div>${aviso ? `<div class="small">${aviso}</div>` : ""}</div>`;
}

// ---------- nivel de apoyo de la IA ----------
// Se calcula con las revisiones de las últimas sesiones: mientras más estable lo correcto, menos apoyo se ofrece.
function estNivel(){
  const rs = estD().ses.filter(s => s.rev && s.rev.n).slice(-6), n = rs.reduce((t, s) => t + s.rev.n, 0), ok = rs.reduce((t, s) => t + s.rev.ok, 0), pct = n ? ok / n : 0;
  // Para llegar a «bajo» no basta con lo que sale con ayuda: hace falta haber pasado una sesión de control (sin IA).
  const ctl = estD().ses.filter(s => s.control && s.rev && s.rev.n).slice(-2), cn = ctl.reduce((t, s) => t + s.rev.n, 0), cok = ctl.reduce((t, s) => t + s.rev.ok, 0), controlOk = cn > 0 && cok / cn >= 0.7;
  const alcanzaBajo = rs.length >= 6 && pct >= 0.8;
  const nivel = alcanzaBajo && controlOk ? "bajo" : alcanzaBajo || (rs.length >= 3 && pct >= 0.7) ? "medio" : "alto";
  return {nivel, sesiones: rs.length, pct: Math.round(pct * 100), pideControl: alcanzaBajo && !controlOk};
}
const EST_NIVEL_TXT = {alto: "La IA te acompaña: plantilla y preguntas ya hechas.", medio: "La plantilla de la IA se abre después de que intentes tú primero.", bajo: "Ya recuerdas bien: prueba escribir tú las preguntas de búsqueda y llenar la plantilla a mano."};
function estNivelHTML(){
  const n = estNivel(); if (!n.sesiones) return "";
  return `<div class="xs muted" id="estNivel">🪜 Tu nivel de apoyo: <b>${n.nivel}</b> · ${n.pct} % de tus últimas revisiones salió correcto. ${EST_NIVEL_TXT[n.nivel]}${n.pideControl ? " Para pasar a «bajo» falta una sesión de control sin IA." : ""}</div>`;
}
// «Primero intenta»: con apoyo medio o bajo, la plantilla de la IA se desbloquea después de escribir lo que ya sabes.
const estPlOculta = a => !!(a.plIA && a.intenta && !a.verPl);
function estPlGate(a){
  if (!estPlOculta(a)) return "";
  return `<div class="card stack" id="estGate"><b class="small">✋ Primero intenta tú</b>
    <p class="xs muted" style="margin:0">Antes de abrir la plantilla de la IA, escribe en una o dos líneas lo que esperas encontrar o ya sabes de este tema. Intentarlo primero, aunque falles, hace que lo leído se fije más.</p>
    <textarea id="estIntento" rows="3" placeholder="Lo que sé o espero encontrar…">${esc(a.intento || "")}</textarea>
    <button class="btn sm" id="estVerPl">Ver la plantilla de la IA</button></div>`;
}
function estBindGate(a){
  $("#estIntento") && ($("#estIntento").oninput = e => { a.intento = e.target.value; save(); });
  $("#estVerPl") && ($("#estVerPl").onclick = () => { if (!String(a.intento || "").trim()) return toast("Escribe primero lo que sabes o esperas encontrar."); a.verPl = true; save(); renderEstudio(); });
}

// ---------- confusiones que pasan a la siguiente sesión ----------
const estConfusiones = a => [...new Set(a.bloques.flatMap(b => b.rev ? [...b.rev.resumen.confusiones, ...b.rev.resumen.repasar] : []))].slice(0, 6);
function estConfusionesPlan(a){
  const p = a.plan && estPlanes().find(x => x.id === a.plan.id); if (!p) return [];
  return [...new Set(p.rangos.slice(0, a.plan.k).flatMap(r => r.confusiones || []))].slice(-6);
}
