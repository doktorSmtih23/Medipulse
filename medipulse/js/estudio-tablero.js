// ===================================================================
// SESIÓN DE ESTUDIO CON IA · Fase 3: ver cuánto se avanza solo y comprobarlo sin la IA.
//   - Tablero de destrezas («🧭 Tus destrezas»): cuatro cifras sacadas de tus propias sesiones, sin IA y sin inventar nada:
//     recuerdo de lo que escribes (revisiones), memoria sin apoyo (preguntas que «tenías»), calibración (¿tu seguridad
//     coincide con tus aciertos?) y autonomía (cómo te va en las sesiones de control frente a las que tuvieron IA).
//     Cada una con su tendencia (últimas 5 sesiones frente a las 5 anteriores) solo cuando hay datos para compararla.
//   - Sesión de control: una sesión normal pero sin IA en ningún paso (ni pre-test, ni plantilla, ni preguntas de enfoque).
//     Sirve para medir lo que haces por tu cuenta. Al final puedes pedir la revisión de la IA, que ahí solo mide, no ayuda.
//     Para llegar al nivel de apoyo «bajo» hace falta haber pasado una sesión de control.
// Las cifras describen tus sesiones; no prometen un resultado en el examen.
// ===================================================================
const EST_CONTROL_DIAS = 14;
const estPct = (ok, n) => n ? Math.round(ok / n * 100) : null;
const estSumRev = rs => rs.reduce((t, s) => ({n: t.n + s.rev.n, ok: t.ok + s.rev.ok}), {n: 0, ok: 0});
// Tendencia: las últimas 5 sesiones frente a las 5 anteriores; solo si hay al menos 3 en cada grupo.
function estTendencia(xs, pct){
  const rec = xs.slice(-5), ant = xs.slice(-10, -5); if (rec.length < 3 || ant.length < 3) return null;
  const d = pct(rec) - pct(ant); return Math.abs(d) < 5 ? "igual" : d > 0 ? "sube" : "baja";
}
function estDestrezas(){
  const ses = estD().ses, conRev = ses.filter(s => s.rev && s.rev.n), pRev = rs => { const t = estSumRev(rs); return estPct(t.ok, t.n) || 0; };
  const rev = conRev.length ? {pct: estPct(...Object.values(estSumRev(conRev.slice(-10))).reverse()), sesiones: conRev.length, tend: estTendencia(conRev, pRev)} : null;
  const prg = ses.filter(s => (s.guia && s.guia.n) || (s.enfoque && s.enfoque.n)), cnt = s => ({n: (s.guia ? s.guia.n : 0) + (s.enfoque ? s.enfoque.n : 0), si: (s.guia ? s.guia.si : 0) + (s.enfoque ? s.enfoque.si : 0)});
  const pMem = xs => { const t = xs.reduce((a, s) => ({n: a.n + cnt(s).n, si: a.si + cnt(s).si}), {n: 0, si: 0}); return estPct(t.si, t.n) || 0; };
  const mem = prg.length ? {pct: pMem(prg.slice(-10)), sesiones: prg.length, tend: estTendencia(prg, pMem)} : null;
  const cal = ses.filter(s => s.calib && (s.calib.seguro || s.calib.dudo || s.calib.adivino)), seg = cal.reduce((t, s) => ({n: t.n + s.calib.seguro, ok: t.ok + s.calib.seguroOk, mal: t.mal + s.calib.malSeguro.length}), {n: 0, ok: 0, mal: 0});
  const calib = cal.length ? {sesiones: cal.length, seguro: seg.n, seguroOk: seg.ok, malSeguro: seg.mal, pct: estPct(seg.ok, seg.n)} : null;
  const ctl = conRev.filter(s => s.control), ayu = conRev.filter(s => !s.control), tc = estSumRev(ctl), ta = estSumRev(ayu);
  const auto = {control: ctl.length, conIA: ayu.length, pctControl: estPct(tc.ok, tc.n), pctConIA: estPct(ta.ok, ta.n)};
  const ultimoControl = ses.filter(s => s.control).at(-1);
  const hace = ultimoControl ? (Date.now() - ultimoControl.ini) / DAY : Infinity;
  return {rev, mem, calib, auto, nivel: estNivel(), controlSugerido: !!getKey() && estNivel().nivel !== "alto" && hace > EST_CONTROL_DIAS, diasUltimoControl: isFinite(hace) ? Math.round(hace) : null};
}
const EST_TEND = {sube: ["↑", "subió frente a tus 5 sesiones anteriores"], baja: ["↓", "bajó frente a tus 5 sesiones anteriores"], igual: ["→", "igual que en tus 5 sesiones anteriores"]};
function estBarra(pct, titulo, txt, tend){
  const t = tend && EST_TEND[tend];
  return `<div class="stack" style="gap:2px"><div class="row" style="justify-content:space-between;gap:8px"><b class="small">${titulo}</b><span class="small"><b>${pct == null ? "—" : pct + " %"}</b>${t ? ` <span title="${t[1]}" aria-label="${t[1]}">${t[0]}</span>` : ""}</span></div>
    <div style="height:8px;border-radius:4px;background:var(--line,#ddd);overflow:hidden" role="img" aria-label="${titulo}: ${pct == null ? "sin datos" : pct + " por ciento"}"><div style="height:100%;width:${pct || 0}%;background:var(--accent,#2e7d6b)"></div></div>
    <div class="xs muted">${txt}</div></div>`;
}
function estTableroHTML(){
  const d = estDestrezas();
  if (!d.rev && !d.mem && !d.calib) return `<p class="xs muted" style="margin:0" id="estTabVacio">Aún no hay datos: tras unas sesiones con «Revisar lo que escribí» y las preguntas de enfoque, aquí verás cómo evolucionan tus destrezas.</p>`;
  const a = d.auto, dif = a.pctControl != null && a.pctConIA != null ? a.pctControl - a.pctConIA : null;
  return `<div class="stack" id="estTablero">
    ${d.rev ? estBarra(d.rev.pct, "🧠 Recuerdo de lo que escribes", `Lo que salió correcto en la revisión de tus últimas ${Math.min(10, d.rev.sesiones)} sesiones.`, d.rev.tend) : ""}
    ${d.mem ? estBarra(d.mem.pct, "🔎 Memoria sin apoyo", "De las preguntas que respondiste de memoria, las que marcaste «la tenía».", d.mem.tend) : ""}
    ${d.calib && d.calib.pct != null ? estBarra(d.calib.pct, "🎚️ Calibración", `Cuando marcaste «seguro» acertaste ${d.calib.seguroOk} de ${d.calib.seguro}${d.calib.malSeguro ? `; ${d.calib.malSeguro === 1 ? "1 error" : d.calib.malSeguro + " errores"} con seguridad` : ""}.`) : ""}
    ${a.control ? estBarra(a.pctControl, "🧪 Autonomía (sesiones de control)", dif == null ? `${a.control} sesión${a.control === 1 ? "" : "es"} de control; aún sin sesiones con IA para comparar.` : `En control, sin IA: ${a.pctControl} %. Con IA: ${a.pctConIA} %. ${dif >= -10 ? "Tu desempeño por tu cuenta se parece al que tienes con apoyo." : "Por tu cuenta te va menos bien que con apoyo: todavía conviene estudiar con él."}`)
      : `<div class="xs muted">🧪 Autonomía: aún no has hecho una sesión de control (sin IA), que es la que mide lo que haces por tu cuenta.</div>`}
    <div class="xs muted">🪜 Nivel de apoyo de la IA: <b>${d.nivel.nivel}</b>${d.nivel.pideControl ? " · para pasar a «bajo» falta pasar una sesión de control." : ""}</div>
    ${d.controlSugerido ? `<div class="note" style="margin:0"><b class="small">🧪 Te toca una sesión de control</b><div class="xs">${d.diasUltimoControl == null ? "Aún no has hecho ninguna." : `La última fue hace ${d.diasUltimoControl} días.`} Estudia un tema sin ninguna ayuda de la IA para ver cuánto avanzaste por tu cuenta.</div><button class="btn sm" id="estHacerControl" style="margin-top:6px">Hacer una sesión de control</button></div>` : ""}
  </div>`;
}
function estBindTablero(){
  $("#estHacerControl") && ($("#estHacerControl").onclick = () => { estNuevo.control = true; renderEstudio(); window.scrollTo({top: 0, behavior: "smooth"}); });
}
