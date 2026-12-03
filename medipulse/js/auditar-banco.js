// ===================================================================
// AUDITAR EL BANCO · la IA propone reforzar distractores flojos de los casos incluidos
// ===================================================================
// Pantalla Vigencia (#auditBanco). Eliges una especialidad, la IA lee sus casos incluidos y propone qué distractores cambiaría y
// por qué (qProponer, calidad-preguntas.js). Tú apruebas uno por uno; lo aprobado se guarda como corrección tuya (corregirIncluido,
// S.over): el banco original no se toca y la respuesta correcta nunca cambia.
let ab = {spec: "", busy: false, prog: null, res: null, err: ""};

// Casos incluidos de una especialidad, con tus correcciones ya aplicadas.
const abCasos = spec => BUILTIN_Q.filter(q => q.specialty === spec && !S.hidden["q" + q.id]).map(q => Object.assign({}, q, S.over["q" + q.id] || {}));
const abEspecialidades = () => [...new Set(BUILTIN_Q.map(q => q.specialty))].filter(e => abCasos(e).length);

function renderAuditBanco(){
  const box = $("#auditBanco"); if (!box) return;
  const specs = abEspecialidades();
  if (!ab.spec || !specs.includes(ab.spec)) ab.spec = specs[0] || "";
  const n = ab.spec ? abCasos(ab.spec).length : 0, lotes = Math.ceil(n / AUDIT_LOTE);
  let html = `<h3 style="font-size:16px;margin:0">Reforzar las preguntas del banco</h3>
    <p class="small muted" style="margin:0">La IA lee los casos incluidos de una especialidad y propone cambiar los distractores que se descartan sin saber el tema. Tú apruebas cada cambio; se guardan como corrección tuya y el banco original no se toca. La respuesta correcta nunca cambia.</p>`;
  if (!claveActiva()) html += `<p class="small" style="margin:0">Necesitas una clave de IA (<button class="linkbtn" data-go="guide">cómo conseguirla</button>).</p>`;
  else {
    html += `<label class="fld">Especialidad<select id="abSpec" ${ab.busy ? "disabled" : ""}>${specs.map(e => `<option ${e === ab.spec ? "selected" : ""}>${esc(e)}</option>`).join("")}</select></label>
      <div class="xs muted">${n} caso${n === 1 ? "" : "s"} · ${lotes} llamada${lotes === 1 ? "" : "s"} a la IA (10 casos por llamada; se cobra a tu cuenta)</div>
      <button class="btn primary block" id="abGo" ${ab.busy || !n ? "disabled" : ""}>Auditar ${n} caso${n === 1 ? "" : "s"} de ${esc(ab.spec)}</button>`;
  }
  if (ab.busy) html += `<div class="small"><span class="spin"></span> Revisando… ${ab.prog ? `${ab.prog[0]} de ${ab.prog[1]} casos` : ""}</div>`;
  if (ab.err) html += `<div class="small" style="color:var(--bad)">${esc(ab.err)}</div>`;
  if (ab.res && !ab.busy) html += abResultado();
  box.innerHTML = html;
  $("#abSpec") && ($("#abSpec").onchange = e => { ab.spec = e.target.value; ab.res = null; ab.err = ""; renderAuditBanco(); });
  $("#abGo") && ($("#abGo").onclick = abCorrer);
  box.querySelectorAll("[data-abc]").forEach(cb => cb.onchange = () => {
    const [i, j] = cb.dataset.abc.split(".").map(Number); ab.res.propuestas[i].cambios[j].on = cb.checked;
    cb.closest(".cand").classList.toggle("off", !cb.checked); abResumen();
  });
  box.querySelectorAll("[data-abtodo]").forEach(b => b.onclick = () => {
    ab.res.propuestas.forEach(p => p.cambios.forEach(c => { c.on = b.dataset.abtodo === "1"; })); renderAuditBanco();
  });
  $("#abApply") && ($("#abApply").onclick = abAplicar);
  $("#abClose") && ($("#abClose").onclick = () => { ab.res = null; renderAuditBanco(); });
}

function abContar(){ return ab.res.propuestas.reduce((a, p) => a + p.cambios.filter(c => c.on).length, 0); }
function abResumen(){ const b = $("#abApply"); if (b) { const n = abContar(); b.textContent = `Aplicar ${n} cambio${n === 1 ? "" : "s"}`; b.disabled = !n; } }

function abResultado(){
  const r = ab.res, total = r.propuestas.reduce((a, p) => a + p.cambios.length, 0);
  if (!r.propuestas.length) return `<div class="card small">${r.fallos ? `No se pudo revisar ${r.fallos === 1 ? "una tanda" : r.fallos + " tandas"}; inténtalo de nuevo.` : `La IA no encontró distractores flojos en los ${r.total} casos.`} <button class="btn sm" id="abClose">Cerrar</button></div>`;
  return `<div class="stack"><div class="row"><b class="small">${total} cambio${total === 1 ? "" : "s"} propuesto${total === 1 ? "" : "s"} en ${r.propuestas.length} caso${r.propuestas.length === 1 ? "" : "s"}</b><div class="spacer"></div>
      <button class="btn ghost sm" data-abtodo="1">Marcar todos</button><button class="btn ghost sm" data-abtodo="0">Ninguno</button></div>
    ${r.fallos ? `<p class="xs" style="margin:0;color:var(--warn)">${r.fallos === 1 ? "Una tanda" : r.fallos + " tandas"} no se pudo revisar; vuelve a auditar para cubrirla.</p>` : ""}
    <p class="xs muted" style="margin:0">La IA puede equivocarse: confirma tú que cada opción nueva es incorrecta para ese caso. Solo se guardan las que dejes marcadas.</p>
    <div>${r.propuestas.map((p, i) => abCaso(p, i)).join("")}</div>
    <div class="row"><button class="btn ghost" id="abClose">Cerrar</button><div class="spacer"></div><button class="btn primary" id="abApply">Aplicar ${abContar()} cambios</button></div></div>`;
}
function abCaso(p, i){
  const q = p.q, vig = esc(strip(q.vignette)), corta = vig.length > 260 ? vig.slice(0, 260) + "…" : vig;
  return p.cambios.map((c, j) => `<div class="cand ${c.on ? "" : "off"}">
    <input type="checkbox" data-abc="${i}.${j}" ${c.on ? "checked" : ""} aria-label="Aplicar este cambio">
    <div class="small" style="min-width:0">${j === 0 ? `<div class="xs muted">🩺 ${esc(q.topic || "Caso clínico")}</div><div class="xs" style="margin-top:2px">${corta}</div><div class="xs" style="margin-top:4px"><b>Correcta:</b> ${esc(q.options[q.correct])}</div>` : `<div class="xs muted">Mismo caso</div>`}
      <div class="xs" style="margin-top:6px"><b>Opción ${"ABCDE"[c.opcion]} · antes:</b> <s>${esc(c.antes)}</s></div>
      <div class="xs" style="margin-top:4px;border-left:3px solid var(--ok);padding-left:8px"><b>Después:</b> ${esc(c.nueva)}<div class="muted" style="margin-top:2px">${esc(c.nota)}</div></div></div></div>`).join("");
}

async function abCorrer(){
  if (ab.busy) return;
  const casos = abCasos(ab.spec); if (!casos.length) return;
  ab.busy = true; ab.res = null; ab.err = ""; ab.prog = [0, casos.length]; renderAuditBanco();
  try {
    const res = await qProponer(casos, "Auditar el banco", (a, t) => { ab.prog = [a, t]; renderAuditBanco(); });
    res.propuestas.forEach(p => p.cambios.forEach(c => { c.on = true; }));
    ab.res = res;
    if (res.fallos && res.fallos * AUDIT_LOTE >= res.total) { ab.err = "No se pudo conectar con la IA. Revisa tu clave y tu conexión, e inténtalo de nuevo."; ab.res = null; }
  } catch(e) { ab.err = "No se pudo auditar: " + (e && e.message || e); }
  ab.busy = false; renderAuditBanco();
}

function abAplicar(){
  let nc = 0, nq = 0;
  ab.res.propuestas.forEach(p => {
    const ok = p.cambios.filter(c => c.on); if (!ok.length) return;
    const key = "q" + p.q.id, base = Object.assign({}, BUILTIN_Q.find(x => x.id === p.q.id) || p.q, S.over[key] || {});
    const options = base.options.slice(), porOpcion = Array.isArray(base.porOpcion) && base.porOpcion.length === options.length ? base.porOpcion.slice() : null;
    ok.forEach(c => { if (c.opcion === base.correct) return; options[c.opcion] = c.nueva; if (porOpcion) porOpcion[c.opcion] = c.nota; nc++; });
    const cambios = {options, upd: Date.now()}; if (porOpcion) cambios.porOpcion = porOpcion;
    corregirIncluido(key, cambios); nq++;
  });
  ab.res = null; rebuild(); save();
  toast(`Listo: ${nc} distractor${nc === 1 ? "" : "es"} reforzado${nc === 1 ? "" : "s"} en ${nq} caso${nq === 1 ? "" : "s"}.`);
  renderAuditBanco();
}
