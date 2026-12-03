// ===================================================================
// SESIÓN DE ESTUDIO CON IA · Fase 1: plan por sesiones, pre-test de la IA y recuerdo espaciado.
//   - Un documento largo se parte en sesiones de ~12 páginas (carga cognitiva razonable). El corte sale sin IA
//     (por el índice del documento) o, si el usuario lo pide, la IA propone los cortes; siempre se pueden cambiar.
//   - Cada sesión tiene su propio pre-test: hasta 5 preguntas que la IA saca de SUS páginas, cada una con su cita
//     textual verificada contra el PDF. Esas preguntas no cuentan en el progreso de Casos (no son del banco).
//   - Desde la sesión 2, empieza recordando de memoria lo de la sesión anterior (recuperación espaciada).
// Sin clave de API todo sigue funcionando: el corte es el heurístico y el pre-test sale del banco.
// El plan vive en S.estudio.planes; la sesión en curso lleva a.plan = {id, k, n}.
// ===================================================================
const EST_PAG_SES = 12, EST_PAG_MIN_PLAN = 16, EST_PRE_MAX = 8;
const estPlanes = () => { const D = estD(); return D.planes || (D.planes = []); };
// Pregunta de una sesión: las de la IA viven en la propia sesión; las demás, en el banco.
const estQ = (a, id) => (a.pre.ia && a.pre.ia[id]) || qById(id);

// ---------- corte sin IA ----------
function estPlanHeur(s, items, n, desde = 1, hasta = s.pages){
  const P = hasta - desde + 1; n = Math.max(1, Math.min(n || Math.ceil(P / EST_PAG_SES), P));
  const bordes = [...new Set((items || []).map(x => x.from).filter(p => p > desde && p <= hasta))].sort((x, y) => x - y);
  const cortes = [];
  for (let k = 1; k < n; k++) {
    const ideal = desde + Math.round(k * P / n), prev = cortes.at(-1) || desde;
    // Se corta solo donde empieza un tema del índice: el más cercano al punto ideal que deje lugar a las demás sesiones.
    const libres = bordes.filter(b => b > prev && b <= hasta - (n - k));
    let c = libres.reduce((best, b) => Math.abs(b - ideal) < Math.abs(best - ideal) ? b : best, Infinity);
    if (!isFinite(c)) c = ideal;   // sin índice (o sin temas libres) no hay dónde apoyarse: corte por páginas
    cortes.push(Math.min(Math.max(c, prev + 1), hasta - (n - k)));
  }
  const ini = [desde, ...cortes];
  return ini.map((d, i) => { const h = i + 1 < ini.length ? ini[i + 1] - 1 : hasta, it = (items || []).find(x => x.from >= d && x.from <= h);
    return {desde: d, hasta: h, titulo: it ? it.title : ""}; });
}
const estPlanRecomendado = (s, desde = 1, hasta = s ? s.pages : 0) => s && hasta - desde + 1 >= EST_PAG_MIN_PLAN ? Math.ceil((hasta - desde + 1) / EST_PAG_SES) : 1;

// ---------- corte con IA ----------
const T_PLAN = {name: "report_plan", description: "Entrega los cortes del documento en sesiones de estudio.", strict: true,
  input_schema: {type: "object", additionalProperties: false, required: ["sesiones"], properties: {sesiones: {type: "array", items: {type: "object", additionalProperties: false,
    required: ["desde", "hasta", "titulo"], properties: {desde: {type: "integer"}, hasta: {type: "integer"}, titulo: {type: "string"}}}}}}};
// Los cortes sirven solo si cubren el documento de seguido, sin huecos ni solapes, y ninguna sesión es enorme.
function estPlanValido(r, desde, hasta){
  if (!Array.isArray(r) || r.length < 2 || r.length > 12) return false;
  return r.every((x, i) => x && Number.isInteger(x.desde) && Number.isInteger(x.hasta) && x.hasta >= x.desde && x.hasta - x.desde + 1 <= 20 && x.desde === (i ? r[i - 1].hasta + 1 : desde)) && r.at(-1).hasta === hasta;
}
async function estPlanIA(s, desde, hasta){
  await getRec(s.id); const info = docInfo(s.id), lineas = [];
  for (let p = desde; p <= hasta; p++) lineas.push(`[pág. ${p}] ${String((info && info.pages[p - 1]) || "").replace(/\s+/g, " ").slice(0, 220)}`);
  const r = await callForTool({light: true, label: "Plan de sesiones", tools: [T_PLAN], system: `Eres un profesor de medicina que organiza el estudio de un documento para un médico que prepara el examen de residencia.
Parte las páginas ${desde} a ${hasta} en sesiones de estudio de unas 10 a 14 páginas (nunca más de 20), POR TEMAS: cada corte va donde empieza una sección o tema nuevo, nunca a mitad de un tema; si hace falta, una sesión puede ser algo más corta o más larga para no partir un tema. Las sesiones cubren TODO el rango, de seguido, sin huecos ni solapes: la primera empieza en la pág. ${desde} y la última termina en la pág. ${hasta}. Si el documento es corto, devuelve 2 sesiones como mínimo solo si de verdad hay dos temas; si no, una. "titulo": de qué trata la sesión, en pocas palabras. Español neutro.`,
    user: `<documento titulo="${s.title.replace(/"/g, "'")}" paginas="${s.pages}">\nInicio de cada página:\n${lineas.join("\n").slice(0, 40000)}\n</documento>`}, "report_plan");
  const rangos = (r.sesiones || []).map(x => ({desde: x.desde, hasta: x.hasta, titulo: String(x.titulo || "").trim().slice(0, 80)}));
  if (!estPlanValido(rangos, desde, hasta)) throw uerr("La IA no devolvió unos cortes que cubran el documento. Se queda el corte automático.");
  return rangos;
}

// ---------- tarjeta del plan en el inicio ----------
// Rango que se va a estudiar: el subtema elegido o todo el documento.
function estRangoNuevo(s, items){ const it = estNuevo.indice >= 0 ? items[estNuevo.indice] : null; return it ? [it.from, it.to] : [1, s ? s.pages : 0]; }
function estPlanActual(s, items){
  if (!s || estEsPaper(s)) return null;
  const [d, h] = estRangoNuevo(s, items), rec = estPlanRecomendado(s, d, h);
  if (rec < 2 || estNuevo.dividir === false) return null;
  const n = estNuevo.nSes || rec;
  return estNuevo.planIA && estNuevo.planIA.clave === `${s.id}:${d}:${h}` ? estNuevo.planIA.rangos : estPlanHeur(s, items, n, d, h);
}
function estPlanHTML(s, items){
  if (!s || estEsPaper(s)) return "";
  const [d, h] = estRangoNuevo(s, items), rec = estPlanRecomendado(s, d, h);
  if (rec < 2) return "";
  const plan = estPlanActual(s, items), n = plan ? plan.length : 1, clave = !!getKey();
  if (!plan) return `<div class="guiabox stack" id="estPlan"><b class="small">✂️ Una sola sesión</b>
    <p class="xs muted" style="margin:0">Elegiste estudiar las ${h - d + 1} páginas de una vez. Con tanto texto se aprende menos por sesión: lo recomendable son ${rec} sesiones.</p>
    <button class="btn sm" id="estDividir">Dividir en ${rec} sesiones</button></div>`;
  const opts = [...new Set([Math.max(2, rec - 1), rec, rec + 1])].filter(x => x <= h - d + 1);
  return `<div class="guiabox stack" id="estPlan"><b class="small">✂️ Te recomiendo ${rec} sesiones, no una</b>
    <p class="xs muted" style="margin:0">Son ${h - d + 1} páginas. Estudiar unas ${EST_PAG_SES} páginas por sesión, con descanso entre ellas y repasando al empezar la siguiente, se recuerda más que leerlo todo de una vez. ${items.length ? "Los cortes van donde empieza un tema, para no partirlos." : "Este documento no tiene índice: el corte automático es por páginas; la IA puede cortarlo por temas."}${estNuevo.planIA && estNuevo.planIA.clave === `${s.id}:${d}:${h}` ? " Cortes propuestos por la IA." : ""}</p>
    <div class="chips" id="estNSes">${opts.map(x => `<button class="chip2${x === n ? " on" : ""}" data-nses="${x}">${x} sesiones</button>`).join("")}</div>
    <ol class="small" style="margin:0;padding-left:18px" id="estPlanLista">${plan.map(x => `<li>págs. ${x.desde}–${x.hasta}${x.titulo ? ` · ${esc(x.titulo)}` : ""}</li>`).join("")}</ol>
    <div class="row" style="gap:6px;flex-wrap:wrap">${clave ? `<button class="btn sm ghost" id="estPlanIA">🤖 Que la IA proponga los cortes (${aiEstimateLine(Math.min(40000, (h - d + 1) * 220), {outTokens: 400})})</button>` : ""}<button class="btn sm ghost" id="estUna">Mejor todo de una vez</button></div>
    <div id="estPlanMsg" class="xs"></div></div>`;
}
function estBindPlan(box, s, items){
  box.querySelectorAll("[data-nses]").forEach(b => b.onclick = () => { estNuevo.nSes = +b.dataset.nses; estNuevo.planIA = null; renderEstudio(); });
  $("#estUna") && ($("#estUna").onclick = () => { estNuevo.dividir = false; renderEstudio(); });
  $("#estDividir") && ($("#estDividir").onclick = () => { estNuevo.dividir = true; renderEstudio(); });
  $("#estPlanIA") && ($("#estPlanIA").onclick = async () => {
    const bt = $("#estPlanIA"), [d, h] = estRangoNuevo(s, items); bt.disabled = true; bt.innerHTML = `<span class="spin"></span> Leyendo el documento…`;
    try { const rangos = await estPlanIA(s, d, h); estNuevo.planIA = {clave: `${s.id}:${d}:${h}`, rangos}; estNuevo.nSes = rangos.length; renderEstudio(); }
    catch(e) { $("#estPlanMsg").innerHTML = `<span style="color:var(--bad)">${esc(e.userMsg || e.message)}</span>`; bt.disabled = false; bt.textContent = "🤖 Que la IA proponga los cortes"; }
  });
}

// ---------- temas en curso: seguir con la siguiente sesión ----------
const estPlanSig = p => p.rangos.findIndex(r => !r.hecha);
function estEnCursoHTML(){
  const ps = estPlanes().filter(p => estPlanSig(p) >= 0);
  if (!ps.length) return "";
  return `<div class="card stack" id="estEnCurso"><h3 style="font-size:16px">📚 Temas en curso</h3>${ps.map(p => { const k = estPlanSig(p), r = p.rangos[k];
    return `<div class="qrow"><div style="flex:1;min-width:0"><b class="small" style="overflow-wrap:anywhere">${esc(p.tema)}</b>
      <div class="xs muted">${k} de ${p.rangos.length} sesiones hechas · sigue: págs. ${r.desde}–${r.hasta}${r.titulo ? ` · ${esc(r.titulo)}` : ""}</div></div>
      <div class="row" style="gap:4px"><button class="btn sm" data-estseg="${esc(p.id)}">▶ Sesión ${k + 1}</button><button class="linkbtn xs" data-estquitar="${esc(p.id)}" aria-label="Quitar este tema en curso">✕</button></div></div>`; }).join("")}</div>`;
}
function estBindEnCurso(box){
  box.querySelectorAll("[data-estseg]").forEach(b => b.onclick = () => { const p = estPlanes().find(x => x.id === b.dataset.estseg); if (p) estCrearSesion({plan: p, k: estPlanSig(p)}); });
  box.querySelectorAll("[data-estquitar]").forEach(b => b.onclick = () => { if (!confirm("¿Quitar este tema en curso? Las sesiones ya guardadas se conservan.")) return; const D = estD(); D.planes = estPlanes().filter(x => x.id !== b.dataset.estquitar); save(); renderEstudio(); });
}
// Al guardar una sesión de un plan: queda marcada como hecha y sus puntos sirven para el recuerdo de la siguiente.
function estPlanCerrarSesion(a, ses){
  if (!a.plan) return;
  const p = estPlanes().find(x => x.id === a.plan.id), r = p && p.rangos[a.plan.k];
  if (r) { r.hecha = a.id; r.puntos = estPuntos(a).slice(0, 10); r.confusiones = estConfusiones(a); }
  ses.plan = {id: a.plan.id, k: a.plan.k, n: a.plan.n};
  if (a.previo) ses.previo = a.previo.auto || (a.previo.texto && a.previo.texto.trim() ? "sin_marcar" : "");
}

// ---------- recuerdo de la sesión anterior ----------
function estPrevio(box, a){
  const p = estPlanes().find(x => x.id === a.plan.id), prev = p && p.rangos[a.plan.k - 1], pr = a.previo || (a.previo = {texto: "", comp: false, auto: ""});
  box.innerHTML = `<div class="card stack">${estCabecera(a, `sesión ${a.plan.k + 1} de ${a.plan.n} · recuerdo de la anterior`)}
    <p class="small" style="margin:0"><b>Antes de abrir nada nuevo:</b> escribe de memoria lo que recuerdas de la sesión anterior${prev ? ` (págs. ${prev.desde}–${prev.hasta}${prev.titulo ? ` · ${esc(prev.titulo)}` : ""}).` : "."}</p>
    <textarea id="estPrevTx" rows="5" ${pr.comp ? "readonly" : ""} placeholder="Lo que recuerdes, sin mirar…">${esc(pr.texto)}</textarea>
    <p class="xs muted" style="margin:0">Recordar después de un intervalo, aunque cueste, fija más que releer. No pasa nada si se te olvidó mucho: eso es justo lo que muestra.</p>
    ${pr.comp ? `<div class="note" style="margin:0"><b>Lo que escribiste al final de la sesión anterior:</b>${prev && prev.puntos && prev.puntos.length ? `<ol class="small" style="margin:4px 0 0;padding-left:18px">${prev.puntos.map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : `<div class="xs muted">No dejaste puntos escritos en esa sesión.</div>`}</div>
      <div class="xs muted">¿Cuánto recordaste?</div><div class="chips">${EST_AUTO.map(([k, t]) => `<button class="chip2${pr.auto === k ? " on" : ""}" data-pauto="${k}">${t}</button>`).join("")}</div>
      <button class="btn primary block" id="estPrevSig">Seguir con el pre-test de esta sesión</button>`
      : `<button class="btn primary block" id="estPrevComp">Comparar con mis puntos de la sesión anterior</button><button class="linkbtn xs" id="estPrevSaltar" style="align-self:flex-start">Saltar este paso</button>`}</div>`;
  estBindCab(box, a);
  $("#estPrevTx").oninput = e => { pr.texto = e.target.value; save(); };
  $("#estPrevComp") && ($("#estPrevComp").onclick = () => { if (!pr.texto.trim()) return toast("Escribe lo que recuerdes antes de comparar."); pr.comp = true; save(); renderEstudio(); });
  $("#estPrevSaltar") && ($("#estPrevSaltar").onclick = () => { a.paso = "antes"; save(); renderEstudio(); });
  $("#estPrevSig") && ($("#estPrevSig").onclick = () => { a.paso = "antes"; save(); renderEstudio(); });
  box.querySelectorAll("[data-pauto]").forEach(b => b.onclick = () => { pr.auto = b.dataset.pauto; save(); renderEstudio(); });
}
const estPasoInicial = a => a.plan && a.plan.k > 0 ? "previo" : "antes";

// ---------- pre-test de la IA ----------
const T_PRETEST = {name: "report_pretest", description: "Entrega las preguntas del pre-test.", strict: true,
  input_schema: {type: "object", additionalProperties: false, required: ["preguntas"], properties: {preguntas: {type: "array", items: {type: "object", additionalProperties: false,
    required: ["concepto", "vignette", "options", "correct", "page", "cita"], properties: {concepto: {type: "string"}, vignette: {type: "string"}, options: {type: "array", items: {type: "string"}},
      correct: {type: "integer"}, page: {type: "integer"}, cita: {type: "string"}}}}}}};
// Una pregunta sirve si tiene 4 opciones distintas, una correcta y una cita que de verdad está en esas páginas.
function estPreguntaValida(x, textoPag){
  if (!x || typeof x.vignette !== "string" || x.vignette.trim().length < 20 || !Array.isArray(x.options) || x.options.length !== 4) return false;
  const ops = x.options.map(o => String(o).trim()); if (ops.some(o => !o) || new Set(ops.map(o => o.toLowerCase())).size !== 4) return false;
  if (!Number.isInteger(x.correct) || x.correct < 0 || x.correct > 3) return false;
  return typeof x.cita === "string" && citaEnTexto(x.cita, textoPag);
}
async function estGenPretest(a){
  const s = a.src && S.sources.find(x => x.id === a.src);
  if (!s || estEsPaper(s)) return false;   // sin documento no hay de dónde citar; los estudios originales no gastan IA aquí
  try {
    await getRec(s.id); const info = docInfo(s.id), nums = [];
    for (let p = a.desde || 1; p <= (a.hasta || s.pages); p++) if (info && info.pages[p - 1]) nums.push(p);
    const conf = estConfusionesPlan(a);
    const doc = nums.map(p => `[pág. ${p}]\n${info.pages[p - 1]}`).join("\n\n").slice(0, AN_MAX_CHARS), textoPag = nums.map(p => info.pages[p - 1]).join("\n");
    const r = await callForTool({light: true, label: "Pre-test de la sesión", tools: [T_PRETEST], system: `Eres un profesor de medicina que prepara a médicos para el examen de residencia. Diseñas el PRE-TEST de una sesión de estudio: preguntas que el médico responde ANTES de leer, para activar lo que ya sabe y mostrarle qué buscar. Un error aquí no es grave; la pregunta fallada se aprende mejor después.
Reglas:
- Hasta ${EST_PRE_MAX} preguntas (menos si el texto no da para tantas), de opción múltiple con exactamente 4 opciones y una sola correcta, repartidas entre los distintos temas de estas páginas (una por tema principal cuando se pueda, sin repetir el mismo tema), sobre lo FUNDAMENTAL de cada uno: lo que cambia una conducta, un diagnóstico, un umbral o una dosis. Material: ${estTipo(a.tipo).n.replace(/^\S+\s/, "").toLowerCase()}; pregunta por ${estTipo(a.tipo).foco}.
- Formato examen: un caso clínico breve («Mujer de 45 años con…») o una pregunta directa. Los distractores deben ser plausibles (diagnósticos o conductas vecinas), nunca absurdos.
- NO preguntes características basales, número de pacientes ni detalles que no cambian la conclusión.
- La respuesta correcta debe poder comprobarse SOLO con el documento: "cita" es una frase COPIADA TAL CUAL del documento que la respalda y "page" su página según las marcas [pág. N]. Si no puedes citarla, no hagas la pregunta.
- "concepto": qué concepto fundamental trabaja la pregunta, en pocas palabras.
Español neutro, sin markdown.${focusLine()}`,
      user: [{type: "text", text: `<documento titulo="${s.title.replace(/"/g, "'")}">\n${doc}\n</documento>`, cache_control: {type: "ephemeral"}}, {type: "text", text: `Tema de la sesión: ${a.tema}.${conf.length ? `\nConfusiones que el estudiante mostró en sesiones anteriores de este tema: ${conf.join(" | ")}. Si estas páginas lo permiten, incluye 1 o 2 preguntas que pongan a prueba esos puntos (sin decir que vienen de sus errores).` : ""}`}]}, "report_pretest");
    const ia = {}, ids = [];
    (r.preguntas || []).filter(x => estPreguntaValida(x, textoPag)).slice(0, EST_PRE_MAX).forEach((x, i) => {
      const orden = shuffle([0, 1, 2, 3]), id = `ia${a.id}_${i}`;   // el modelo tiende a poner la correcta en la misma letra
      ia[id] = {id, ia: true, topic: String(x.concepto || "").trim().slice(0, 80) || "Pregunta del pre-test", vignette: String(x.vignette).trim(), options: orden.map(j => String(x.options[j]).trim()),
        correct: orden.indexOf(x.correct), page: x.page > 0 && x.page <= s.pages ? x.page : 0, cita: String(x.cita).trim(), specialty: s.spec || "Medicina Interna"};
      ids.push(id);
    });
    if (!ids.length) throw uerr("La IA no logró preguntas que se puedan comprobar en el documento.");
    a.pre = {ids, resp: {}, ia}; return true;
  } catch(e) { toast((e.userMsg || e.message) + " · Uso el banco de casos para el pre-test."); return false; }
}

// ---------- crear la sesión (desde el formulario o desde «Temas en curso») ----------
// o = {base, tema, s, desde, hasta, paper, plan:{…plan guardado…}, k}
function estCrearSesion(o){
  const D = estD(), plan = o.plan || null, k = o.k || 0;
  let s = o.s, base = o.base, desde = o.desde, hasta = o.hasta, tema = o.tema, tipo, op;
  if (plan) {
    s = plan.src ? S.sources.find(x => x.id === plan.src) : null; base = plan.tema; desde = plan.rangos[k].desde; hasta = plan.rangos[k].hasta;
    tema = `${base} · sesión ${k + 1} de ${plan.rangos.length}`; tipo = plan.tipo; op = plan.opts;
    if (plan.src && !s) return toast("El documento de este tema ya no está en tu biblioteca.");
  } else { tipo = o.paper ? "enf" : estNuevo.tipo || estTipoAuto(s, base); op = {guiaIA: estNuevo.guiaIA, plIA: estNuevo.plIA, preIA: estNuevo.preIA !== false}; }
  const paper = estEsPaper(s), r = estRitmo();
  const guiaMia = !o.fromForm ? [] : estNuevo.mias.split("\n").map(x => x.replace(/^\s*(?:\d+[.)]|[-•*])\s*/, "").trim()).filter(Boolean).slice(0, 10).map(p => ({p, r: "", page: 0, propia: true, mia: "", auto: ""}));
  const a = D.actual = {id: "e" + Date.now(), ini: Date.now(), tema, src: s ? s.id : null, desde, hasta, ritmo: r.k, paso: "antes", saber: "", pre: {ids: estCasos(base, s ? s.id : ""), resp: {}}, post: {resp: {}},
    bloques: [], tipo, plantilla: {}, auto: [], ia: null, fase: null, guia: guiaMia};
  if (plan) a.plan = {id: plan.id, k, n: plan.rangos.length};
  const clave = !!getKey(), conIA = clave && op.guiaIA && !paper, conPl = clave && op.plIA && !paper, conPre = clave && op.preIA !== false && !!s && !paper;
  a.intenta = estNivel().nivel !== "alto"; a.plIA = !!conPl; a.prepGuia = !!conIA; a.preparaPre = !!conPre;
  estNuevo = {src: "", tema: "", indice: -1, guiaIA: true, mias: "", tipo: null, plIA: false, preIA: true};
  if (conIA || conPl || conPre) { a.paso = "preparando"; save(); renderEstudio(); estPreparar(a, {guia: conIA, plantilla: conPl, pretest: conPre}); }
  else { a.paso = estPasoInicial(a); save(); renderEstudio(); }
}
