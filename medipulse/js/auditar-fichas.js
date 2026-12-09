// ===================================================================
// AUDITAR LAS FICHAS · la IA revisa en lote las fichas high-yield incluidas
// ===================================================================
// Pantalla Vigencia (#auditFichas). Eliges una especialidad, la IA lee sus fichas incluidas y señala las que
// tienen un dato dudoso, ambiguo, con pista o de estilo (hProponer, calidad-fichas.js). No cambia nada por su
// cuenta: cada ficha señalada se corrige a mano con el mismo editor de «Corregir» (corregir.js, openCorregir).
let afi = {spec: "", busy: false, prog: null, res: null, err: ""};

// Fichas incluidas de una especialidad, con tus correcciones ya aplicadas.
const afiFichas = spec => HY_CARDS.filter(h => h.specialty === spec && !S.hidden["h" + h.id]).map(h => Object.assign({}, h, S.over["h" + h.id] || {}));
const afiEspecialidades = () => [...new Set(HY_CARDS.map(h => h.specialty))].filter(e => afiFichas(e).length);

function renderAuditFichas(){
  const box = $("#auditFichas"); if (!box) return;
  const specs = afiEspecialidades();
  if (!afi.spec || !specs.includes(afi.spec)) afi.spec = specs[0] || "";
  const n = afi.spec ? afiFichas(afi.spec).length : 0, lotes = Math.ceil(n / AUDIT_FICHAS_LOTE);
  let html = `<h3 style="font-size:16px;margin:0">Auditar las fichas</h3>
    <p class="small muted" style="margin:0">La IA lee las fichas incluidas de una especialidad y señala las que tienen un dato dudoso, ambiguo, con pista o de estilo — el mismo criterio que al revisar una ficha nueva, pero en lote. No cambia nada por su cuenta: cada una se corrige a mano.</p>`;
  if (!claveActiva()) html += `<p class="small" style="margin:0">Necesitas una clave de IA (<button class="linkbtn" data-go="guide">cómo conseguirla</button>).</p>`;
  else {
    html += `<label class="fld">Especialidad<select id="afiSpec" ${afi.busy ? "disabled" : ""}>${specs.map(e => `<option ${e === afi.spec ? "selected" : ""}>${esc(e)}</option>`).join("")}</select></label>
      <div class="xs muted">${n} ficha${n === 1 ? "" : "s"} · ${lotes} llamada${lotes === 1 ? "" : "s"} a la IA (10 fichas por llamada; se cobra a tu cuenta)</div>
      <button class="btn primary block" id="afiGo" ${afi.busy || !n ? "disabled" : ""}>Auditar ${n} ficha${n === 1 ? "" : "s"} de ${esc(afi.spec)}</button>`;
  }
  if (afi.busy) html += `<div class="small"><span class="spin"></span> Revisando… ${afi.prog ? `${afi.prog[0]} de ${afi.prog[1]} fichas` : ""}</div>`;
  if (afi.err) html += `<div class="small" style="color:var(--bad)">${esc(afi.err)}</div>`;
  if (afi.res && !afi.busy) html += afiResultado();
  box.innerHTML = html;
  $("#afiSpec") && ($("#afiSpec").onchange = e => { afi.spec = e.target.value; afi.res = null; afi.err = ""; renderAuditFichas(); });
  $("#afiGo") && ($("#afiGo").onclick = afiCorrer);
  $("#afiClose") && ($("#afiClose").onclick = () => { afi.res = null; renderAuditFichas(); });
  box.querySelectorAll("[data-afifix]").forEach(b => b.onclick = () => openCorregir("h", hyById(b.dataset.afifix), box.querySelector(`[data-afibox="${b.dataset.afifix}"]`)));
}

function afiResultado(){
  const r = afi.res, ic = {error: "🚨", ambigua: "⚖️", pista: "🙈", estilo: "✍️"};
  if (!r.propuestas.length) return `<div class="card small">${r.fallos ? `No se pudo revisar ${r.fallos === 1 ? "una tanda" : r.fallos + " tandas"}; inténtalo de nuevo.` : `La IA no encontró problemas en las ${r.total} fichas.`} <button class="btn sm" id="afiClose">Cerrar</button></div>`;
  return `<div class="stack"><b class="small">${r.propuestas.length} ficha${r.propuestas.length === 1 ? "" : "s"} con algo que revisar</b>
    ${r.fallos ? `<p class="xs" style="margin:0;color:var(--warn)">${r.fallos === 1 ? "Una tanda" : r.fallos + " tandas"} no se pudo revisar; vuelve a auditar para cubrirla.</p>` : ""}
    <p class="xs muted" style="margin:0">La IA puede equivocarse: verifica en la fuente lo que marque como error.</p>
    <div>${r.propuestas.map((p, i) => `<div class="small" style="padding:12px 0${i ? ";border-top:1px solid var(--border)" : ""}">
      <div class="xs muted">💎 ${esc(p.h.title)}</div>
      <ul class="small" style="margin:4px 0 0;padding-left:18px">${p.observaciones.map(o => `<li>${ic[o.tipo] || "•"} ${esc(o.texto)}</li>`).join("")}</ul>
      <button class="linkbtn xs" style="margin-top:4px" data-afifix="${esc(String(p.h.id))}">✏️ Corregir esta ficha</button><div data-afibox="${esc(String(p.h.id))}"></div></div>`).join("")}</div>
    <button class="btn ghost" id="afiClose">Cerrar</button></div>`;
}

async function afiCorrer(){
  if (afi.busy) return;
  const fichas = afiFichas(afi.spec); if (!fichas.length) return;
  afi.busy = true; afi.res = null; afi.err = ""; afi.prog = [0, fichas.length]; renderAuditFichas();
  try {
    const res = await hProponer(fichas, "Auditar fichas", (a, t) => { afi.prog = [a, t]; renderAuditFichas(); });
    afi.res = res;
    if (res.fallos && res.fallos * AUDIT_FICHAS_LOTE >= res.total) { afi.err = "No se pudo conectar con la IA. Revisa tu clave y tu conexión, e inténtalo de nuevo."; afi.res = null; }
  } catch(e) { afi.err = "No se pudo auditar: " + (e && e.message || e); }
  afi.busy = false; renderAuditFichas();
}
