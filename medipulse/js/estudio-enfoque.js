// ===================================================================
// SESIÓN DE ESTUDIO · Preguntas de enfoque: en vez de pedir «escribe todo lo que recuerdas», la sesión arranca con
// 2 o 3 preguntas puntuales de respuesta corta que orientan hacia lo central.
//   - Antes de leer (reemplaza a «¿Qué sabes ya?»): preguntas sobre lo que debe quedar claro en ESTAS páginas.
//   - Al empezar la sesión 2 o posteriores (reemplaza al recuerdo libre): preguntas sobre la sesión anterior.
// No son las preguntas de búsqueda activa (5 a 6 sobre todo el tema, que se leen buscando la respuesta) ni el pre-test
// (opción múltiple): son pocas, cortas y orientan la sesión. La IA las hace con el documento y cada respuesta lleva su cita
// verificada; sin IA, las de la sesión anterior salen de los puntos «dato → valor» que el usuario escribió. El cuadro libre
// queda solo como opcional. Lo que el usuario responde lo revisa «Revisar lo que escribí» (estudio-revision.js).
// ===================================================================
const EST_ENF_MAX = 3;
const T_ENFOQUE = {name: "report_enfoque", description: "Entrega las preguntas de enfoque.", strict: true,
  input_schema: {type: "object", additionalProperties: false, required: ["antes", "previo"], properties: Object.fromEntries(["antes", "previo"].map(k => [k, {type: "array", items: {type: "object", additionalProperties: false,
    required: ["pregunta", "respuesta", "page", "cita"], properties: {pregunta: {type: "string"}, respuesta: {type: "string"}, page: {type: "integer"}, cita: {type: "string"}}}}]))}};
const estEnf = a => a.enfoque || (a.enfoque = {antes: [], previo: []});

// Páginas de un rango como texto con marcas [pág. N] y como texto plano (para verificar citas).
async function estTextoRango(s, desde, hasta){
  await getRec(s.id); const info = docInfo(s.id), nums = [];
  for (let p = desde || 1; p <= (hasta || s.pages); p++) if (info && info.pages[p - 1]) nums.push(p);
  return {marcado: nums.map(p => `[pág. ${p}]\n${info.pages[p - 1]}`).join("\n\n"), plano: nums.map(p => info.pages[p - 1]).join("\n")};
}
// Sin IA: de los puntos «dato → valor» de la sesión anterior se sacan preguntas cortas («¿dato?»).
function estEnfoqueLocal(rango){
  // Primero las preguntas que ya tenían respuesta del documento en esa sesión; si no hubo, los puntos «dato → valor».
  const pg = (rango && rango.preg || []).slice(0, EST_ENF_MAX).map(g => ({p: g.p, r: g.r, page: g.page || 0, cita: g.cita || "", fuente: "mis preguntas", mia: "", auto: ""}));
  if (pg.length) return pg;
  return (rango && rango.puntos || []).map(x => x.split(AP_SEP).map(y => y.trim()).filter(Boolean)).filter(p => p.length >= 2 && p[0].length <= 80)
    .slice(0, EST_ENF_MAX).map(p => ({p: `¿${p[0].replace(/[¿?]/g, "")}?`, r: p.slice(1).join(" → "), page: 0, cita: "", fuente: "mis puntos", mia: "", auto: ""}));
}
async function estGenEnfoque(a){
  const s = a.src && S.sources.find(x => x.id === a.src); if (!s || estEsPaper(s)) return false;
  const p = a.plan && estPlanes().find(x => x.id === a.plan.id), prev = p && a.plan.k > 0 ? p.rangos[a.plan.k - 1] : null;
  try {
    const act = await estTextoRango(s, a.desde, a.hasta), ant = prev ? await estTextoRango(s, prev.desde, prev.hasta) : null;
    const doc = `<sesion_actual>\n${act.marcado}\n</sesion_actual>${ant ? `\n<sesion_anterior>\n${ant.marcado}\n</sesion_anterior>` : ""}`.slice(0, AN_MAX_CHARS);
    const r = await callForTool({light: true, label: "Preguntas de enfoque", tools: [T_ENFOQUE], system: `Eres un profesor de medicina que prepara a médicos para el examen de residencia. Diseñas PREGUNTAS DE ENFOQUE: pocas preguntas puntuales que orientan la sesión hacia lo central, para que el médico NO tenga que escribir «todo lo que recuerda».
Reglas:
- "antes": ${EST_ENF_MAX} preguntas como máximo, solo sobre lo que debe quedar claro en la <sesion_actual> (lo que más pesa en la conducta, el diagnóstico o un umbral). "previo": ${ant ? `${EST_ENF_MAX} preguntas como máximo sobre lo más importante de la <sesion_anterior>, para recordarlo antes de seguir` : "lista vacía (no hay sesión anterior)"}.
- Cada pregunta es corta, concreta y se responde en una sola frase («¿Qué dato separa X de Y?», «¿Cuál es la primera línea?»). Sin opciones múltiples. No reveles la respuesta en la pregunta.
- NO son las preguntas de búsqueda activa (una batería amplia de todo el tema) ni un pre-test: son pocas y orientan.
- "respuesta": la respuesta breve y exacta, tomada SOLO del documento; "cita" es una frase COPIADA TAL CUAL de la sesión que la respalda y "page" su página según las marcas [pág. N]. Si no puedes citarla, no hagas la pregunta.
Español neutro, sin markdown.${focusLine()}`,
      user: [{type: "text", text: `<documento titulo="${s.title.replace(/"/g, "'")}">\n${doc}\n</documento>`, cache_control: {type: "ephemeral"}}, {type: "text", text: `Tema de la sesión: ${a.tema}.`}]}, "report_enfoque");
    const buenas = (xs, texto) => (xs || []).filter(x => x && String(x.pregunta || "").trim() && String(x.respuesta || "").trim() && citaEnTexto(String(x.cita || ""), texto)).slice(0, EST_ENF_MAX)
      .map(x => ({p: String(x.pregunta).trim(), r: String(x.respuesta).trim(), page: x.page > 0 && x.page <= s.pages ? x.page : 0, cita: String(x.cita).trim(), fuente: "doc", mia: "", post: "", auto: ""}));
    const e = estEnf(a); e.antes = buenas(r.antes, act.plano); e.previo = ant ? buenas(r.previo, ant.plano) : [];
    return !!(e.antes.length || e.previo.length);
  } catch(err) { toast((err.userMsg || err.message) + " · Sin preguntas de enfoque de la IA."); return false; }
}
// Las del recuerdo de la sesión anterior: las de la IA si hay; si no, las de los puntos del usuario.
function estEnfoquePrevio(a){
  const e = estEnf(a); if (e.previo.length) return e.previo;
  if (!e.previoLocal) { const p = a.plan && estPlanes().find(x => x.id === a.plan.id); e.previoLocal = estEnfoqueLocal(p && p.rangos[a.plan.k - 1]); }
  return e.previoLocal;
}

// ---------- lista de preguntas con respuesta corta ----------
const estEnfCampos = (xs, k) => xs.map((g, i) => `<label class="fld">${i + 1}. ${esc(g.p)}<textarea rows="1" data-enf="${k}:${i}" placeholder="Una frase, sin mirar">${esc(g.mia)}</textarea></label>`).join("");
function estBindEnfCampos(box, a, k, xs){
  box.querySelectorAll(`[data-enf^="${k}:"]`).forEach(t => t.oninput = () => { xs[+t.dataset.enf.split(":")[1]].mia = t.value; save(); });
}
const estEnfRespuesta = (g, id) => g.r ? plegable(id, `<span class="xs">Ver la respuesta${g.page ? ` (pág. ${g.page})` : ""}</span>`, `<div class="small" style="margin-top:4px">${esc(g.r)}</div>${g.cita ? `<div class="xs muted">«${esc(g.cita)}»</div>` : ""}`) : "";

// ---------- paso «previo»: recuerdo de la sesión anterior ----------
function estPrevio(box, a){
  const p = estPlanes().find(x => x.id === a.plan.id), prev = p && p.rangos[a.plan.k - 1], pr = a.previo || (a.previo = {texto: "", comp: false, auto: ""}), qs = estEnfoquePrevio(a);
  const rango = prev ? ` (págs. ${prev.desde}–${prev.hasta}${prev.titulo ? ` · ${esc(prev.titulo)}` : ""})` : "";
  box.innerHTML = `<div class="card stack">${estCabecera(a, `sesión ${a.plan.k + 1} de ${a.plan.n} · recuerdo de la anterior`)}
    ${qs.length ? `<p class="small" style="margin:0"><b>Antes de abrir nada nuevo:</b> responde de memoria, en una frase cada una, estas ${qs.length === 1 ? "pregunta" : qs.length + " preguntas"} sobre la sesión anterior${rango}.</p>
      <div class="stack" style="gap:8px">${estEnfCampos(qs, "previo")}</div>
      <p class="xs muted" style="margin:0">Si no te acuerdas, déjala en blanco: justo eso es lo que muestra qué repasar. Recordar después de un intervalo fija más que releer.</p>`
    : `<p class="small" style="margin:0"><b>Antes de abrir nada nuevo:</b> ¿qué recuerdas de la sesión anterior${rango}? Una o dos líneas bastan; puedes dejarlo en blanco.</p>
      <textarea id="estPrevTx" rows="3" ${pr.comp ? "readonly" : ""} placeholder="Lo que recuerdes (opcional)…">${esc(pr.texto)}</textarea>`}
    ${pr.comp ? `<div class="note" style="margin:0"><b>Compara:</b>
        ${qs.length ? qs.map((g, i) => `<div style="margin-top:6px"><div class="small"><b>${i + 1}. ${esc(g.p)}</b></div><div class="xs"><span class="muted">Tú:</span> ${g.mia.trim() ? esc(g.mia) : "<i class=\"muted\">(en blanco)</i>"}</div>${estEnfRespuesta(g, "pv" + i)}
          <div class="chips" style="margin-top:4px">${[["si", "✓ La tenía"], ["medio", "~ A medias"], ["no", "✗ No"]].map(([k, t]) => `<button class="chip2${g.auto === k ? " on" : ""}" data-pe="${i}:${k}">${t}</button>`).join("")}</div></div>`).join("")
          : prev && prev.puntos && prev.puntos.length ? `<ol class="small" style="margin:4px 0 0;padding-left:18px">${prev.puntos.map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : `<div class="xs muted">No dejaste puntos escritos en esa sesión.</div>`}</div>
      ${qs.length ? "" : `<div class="xs muted">¿Cuánto recordaste?</div><div class="chips">${EST_AUTO.map(([k, t]) => `<button class="chip2${pr.auto === k ? " on" : ""}" data-pauto="${k}">${t}</button>`).join("")}</div>`}
      <button class="btn primary block" id="estPrevSig">Seguir con el pre-test de esta sesión</button>`
      : `<button class="btn primary block" id="estPrevComp">Comparar con ${qs.length ? "las respuestas" : "mis puntos de la sesión anterior"}</button><button class="linkbtn xs" id="estPrevSaltar" style="align-self:flex-start">Saltar este paso</button>`}</div>`;
  estBindCab(box, a); estBindEnfCampos(box, a, "previo", qs);
  $("#estPrevTx") && ($("#estPrevTx").oninput = e => { pr.texto = e.target.value; save(); });
  $("#estPrevComp") && ($("#estPrevComp").onclick = () => { pr.comp = true; save(); renderEstudio(); });
  $("#estPrevSaltar") && ($("#estPrevSaltar").onclick = () => { a.paso = "antes"; save(); renderEstudio(); });
  $("#estPrevSig") && ($("#estPrevSig").onclick = () => { if (qs.length) { const hay = qs.filter(g => g.auto); pr.auto = !hay.length ? "" : qs.filter(g => g.auto === "si").length * 2 >= qs.length ? "todo" : qs.some(g => g.auto === "si" || g.auto === "medio") ? "mitad" : "poco"; }
    a.paso = "antes"; save(); renderEstudio(); });
  box.querySelectorAll("[data-pauto]").forEach(b => b.onclick = () => { pr.auto = b.dataset.pauto; save(); renderEstudio(); });
  box.querySelectorAll("[data-pe]").forEach(b => b.onclick = () => { const [i, k] = b.dataset.pe.split(":"); qs[+i].auto = k; save(); renderEstudio(); });
}

// ---------- paso «antes de leer»: enfoque de la sesión ----------
const estEnfoqueAntesHTML = a => { const qs = estEnf(a).antes; return qs.length
  ? `<div class="guiabox stack"><b class="small">🎯 Para enfocar esta sesión</b><p class="xs muted" style="margin:0">Responde en una frase lo que puedas, sin mirar nada. No es un examen: te marca qué buscar. Las respuestas las verás al cierre.</p>${estEnfCampos(qs, "antes")}</div>`
  : `<label class="fld">¿Qué sabes ya de este tema? <span class="xs muted">(opcional, una o dos líneas)</span><textarea id="estSaber" rows="2" placeholder="Lo que recuerdes: definición, causas, cómo se trata…">${esc(a.saber)}</textarea></label>`; };
function estBindEnfoqueAntes(box, a){
  const qs = estEnf(a).antes; estBindEnfCampos(box, a, "antes", qs);
  $("#estSaber") && ($("#estSaber").oninput = e => { a.saber = e.target.value; save(); });
}
// Cierre: tus respuestas frente a las correctas, con la marca de si las tenías.
function estEnfoqueCierreHTML(a){
  const qs = estEnf(a).antes; if (!qs.length) return "";
  return `<div class="guiabox stack"><b class="small">🎯 Tus preguntas de enfoque</b><p class="xs muted" style="margin:0">Mira la respuesta y marca si la tenías.</p>
    ${qs.map((g, i) => `<div class="gcierre"><b class="small">${i + 1}. ${esc(g.p)}</b><div class="xs" style="margin-top:4px"><span class="muted">Antes de leer:</span> ${g.mia.trim() ? esc(g.mia) : "<i class=\"muted\">(en blanco)</i>"}</div>${(g.post || "").trim() ? `<div class="xs"><span class="muted">Después de leer:</span> ${esc(g.post)}</div>` : ""}${estEnfRespuesta(g, "en" + i)}
      <div class="chips" style="margin-top:6px">${[["si", "✓ La tenía"], ["medio", "~ A medias"], ["no", "✗ No la tenía"]].map(([k, t]) => `<button class="chip2${g.auto === k ? " on" : ""}" data-ea="${i}:${k}">${t}</button>`).join("")}</div></div>`).join("")}</div>`;
}
function estBindEnfoqueCierre(box, a){
  box.querySelectorAll("[data-ea]").forEach(b => b.onclick = () => { const [i, k] = b.dataset.ea.split(":"); estEnf(a).antes[+i].auto = k; save(); renderEstudio(); });
}
const estEnfoqueCuenta = a => { const e = estEnf(a), xs = [...e.antes, ...e.previo, ...(e.previoLocal || [])]; return xs.length ? {n: xs.length, respondidas: xs.filter(g => g.mia.trim()).length, si: xs.filter(g => g.auto === "si").length} : null; };
