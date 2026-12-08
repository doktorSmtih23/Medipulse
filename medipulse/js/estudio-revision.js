// ===================================================================
// SESIÓN DE ESTUDIO · «Revisar lo que escribí»: después de recordar de memoria y de ver el documento, la IA lee
// lo que el usuario escribió (sus puntos del bloque y sus respuestas a las preguntas de búsqueda) y dice cómo lo está
// entendiendo: qué está bien, qué quedó a medias, qué está mal (un dato, una dosis, un umbral) y qué repasar.
// Con documento, cada corrección cita el PDF y la app comprueba que la cita esté en las páginas de la sesión; una
// corrección sin cita verificable no se muestra como hecho. Solo se revisa lo que el usuario escribió: nunca se
// inventan respuestas por él. El resultado queda en el bloque (b.rev) y no toca el progreso de Casos.
// ===================================================================
const T_REVMEM = {name: "report_revision_memoria", description: "Entrega la revisión de lo que el estudiante escribió de memoria.", strict: true,
  input_schema: {type: "object", additionalProperties: false, required: ["items", "resumen"], properties: {
    items: {type: "array", items: {type: "object", additionalProperties: false, required: ["ref", "veredicto", "comentario", "correccion", "page", "cita"], properties: {
      ref: {type: "string"}, veredicto: {type: "string", enum: ["correcto", "parcial", "incorrecto"]}, comentario: {type: "string"}, correccion: {type: "string"}, page: {type: "integer"}, cita: {type: "string"}}}},
    resumen: {type: "object", additionalProperties: false, required: ["entiende_bien", "confusiones", "repasar"], properties: {
      entiende_bien: {type: "array", items: {type: "string"}}, confusiones: {type: "array", items: {type: "string"}}, repasar: {type: "array", items: {type: "string"}}}}}}};
const EST_VEREDICTO = {correcto: ["✅", "Correcto"], parcial: ["🟡", "A medias"], incorrecto: ["❌", "Hay que corregir"]};

// Lo que el usuario escribió en este bloque, cada cosa con su referencia para que la IA responda sobre ella.
function estEscritos(a, b){
  const pts = String(b.recuerdo || "").split("\n").map(l => l.replace(/^\s*(?:\d+[.)]|[-•*])\s*/, "").trim()).filter(Boolean).map((texto, i) => ({ref: "p" + (i + 1), tipo: "punto de memoria", texto}));
  const resp = (a.guia || []).map((g, i) => ({ref: "g" + (i + 1), tipo: "respuesta a una pregunta", pregunta: g.p, texto: String(g.mia || "").trim()})).filter(x => x.texto);
  // Las preguntas de enfoque (antes de leer y recuerdo de la sesión anterior) se revisan con el primer bloque.
  const enf = a.bloques[0] === b ? [...(a.enfoque ? a.enfoque.antes : []).map((g, i) => ({ref: "e" + (i + 1), tipo: "respuesta a una pregunta de enfoque", pregunta: g.p, texto: String(g.mia || "").trim()})),
    ...(a.enfoque ? (a.enfoque.previo.length ? a.enfoque.previo : a.enfoque.previoLocal || []) : []).map((g, i) => ({ref: "r" + (i + 1), tipo: "respuesta sobre la sesión anterior", pregunta: g.p, texto: String(g.mia || "").trim()}))].filter(x => x.texto) : [];
  const post = (a.enfoque ? a.enfoque.antes : []).map((g, i) => ({ref: "f" + (i + 1), tipo: "respuesta después de leer a una pregunta de enfoque", pregunta: g.p, texto: String(g.post || "").trim()})).filter(x => x.texto);
  return [...pts, ...resp, ...enf, ...post];
}
const estPuedeRevisar = (a, b) => !!getKey() && estEscritos(a, b).length > 0 && !estEsPaper(a.src && S.sources.find(x => x.id === a.src));

async function estRevMemoria(a, b){
  const s = a.src && S.sources.find(x => x.id === a.src), escritos = estEscritos(a, b);
  let texto = "", textoPag = "";
  if (s) {
    await getRec(s.id); const info = docInfo(s.id), nums = [];
    for (let p = a.desde || 1; p <= (a.hasta || s.pages); p++) if (info && info.pages[p - 1]) nums.push(p);
    texto = nums.map(p => `[pág. ${p}]\n${info.pages[p - 1]}`).join("\n\n").slice(0, AN_MAX_CHARS); textoPag = nums.map(p => info.pages[p - 1]).join("\n");
  }
  const system = `Eres un profesor de medicina que revisa lo que un médico escribió DE MEMORIA mientras estudia para el examen de residencia, para decirle cómo está entendiendo el tema. Es una revisión formativa, para aprender, no una nota.
Reglas:
- Revisa SOLO lo que el estudiante escribió, ítem por ítem (campo "ref" igual al de cada ítem). Nunca respondas por él ni agregues ítems que no escribió.
- "veredicto": "correcto" si la idea y los datos son correctos; "parcial" si la idea es correcta pero falta algo importante o hay imprecisión; "incorrecto" si hay un error o una confusión.
- Sé exigente con lo que no puede fallar en un examen ni en la práctica: dosis, unidades (mg vs mg/kg), umbrales, rangos, tiempos, recomendación a favor o en contra, y qué fármaco o conducta va primero. Si la idea es correcta pero la cifra o la unidad está mal, es "incorrecto" o "parcial" según el riesgo, y dilo.
- "comentario": una o dos frases, dirigidas al estudiante, que digan QUÉ entendió bien y QUÉ le falta o confundió. Sin regaños, sin elogios vacíos.
- "correccion": si no es "correcto", el dato correcto, breve y exacto; si es "correcto", cadena vacía.
${s ? `- El dato correcto sale SOLO del documento. "cita" es una frase COPIADA TAL CUAL del documento que lo respalda y "page" su página según las marcas [pág. N]. Si el documento no permite comprobarlo, deja "correccion" y "cita" vacías y "page" 0 y di en el comentario que el documento no lo aclara. No uses otro conocimiento para contradecir al documento.` : `- No hay documento: usa el conocimiento médico vigente, deja "cita" vacía y "page" 0, y avisa si algo depende de la guía o del país.`}
- "resumen": "entiende_bien" (lo que domina), "confusiones" (errores o confusiones concretas, con el patrón si lo hay, p. ej. «mezcla dosis total con dosis por kg») y "repasar" (qué volver a mirar primero). Listas cortas, de 0 a 4 elementos.
Español neutro, sin markdown.${focusLine()}`;
  const datos = `<tema>${a.tema}</tema>\n<escrito_por_el_estudiante>\n${JSON.stringify(escritos)}\n</escrito_por_el_estudiante>\nRevisa cada ítem y entrega el resultado llamando a la herramienta ${T_REVMEM.name}.`;
  const r = await callForTool({light: true, label: "Revisión de lo que escribí", tools: [T_REVMEM], system,
    user: s ? [{type: "text", text: `<documento titulo="${s.title.replace(/"/g, "'")}">\n${texto}\n</documento>`, cache_control: {type: "ephemeral"}}, {type: "text", text: datos}] : datos}, T_REVMEM.name);
  const refs = new Set(escritos.map(x => x.ref)), vistos = new Set();
  const items = (r.items || []).filter(x => x && refs.has(x.ref) && EST_VEREDICTO[x.veredicto] && !vistos.has(x.ref) && vistos.add(x.ref)).map(x => {
    const cita = String(x.cita || "").trim(), ok = !!s && x.veredicto !== "correcto" && !!cita && citaEnTexto(cita, textoPag), corr = String(x.correccion || "").trim();
    // Con documento, una corrección sin cita que esté de verdad en el PDF no se muestra como dato.
    return {ref: x.ref, veredicto: x.veredicto, comentario: String(x.comentario || "").trim(), correccion: x.veredicto === "correcto" || (s && !ok) ? "" : corr,
      cita: ok ? cita : "", page: ok && x.page > 0 && x.page <= s.pages ? x.page : 0, sinVerificar: !!s && x.veredicto !== "correcto" && !!corr && !ok};
  });
  if (!items.length) throw uerr("La IA no devolvió una revisión de lo que escribiste. Inténtalo de nuevo.");
  const lista = k => ((r.resumen && r.resumen[k]) || []).map(x => String(x).trim()).filter(Boolean).slice(0, 4);
  b.rev = {at: Date.now(), conDoc: !!s, items, resumen: {bien: lista("entiende_bien"), confusiones: lista("confusiones"), repasar: lista("repasar")}};
}

function estRevisionMemHTML(a, b){
  const rev = b.rev, escritos = estEscritos(a, b);
  if (!rev) return estPuedeRevisar(a, b) ? `<div class="guiabox stack" id="estRevBox"><b class="small">${ICONO_IA}¿Cómo estás entendiendo el tema?</b>
    <p class="xs muted" style="margin:0">La IA lee lo que escribiste (tus ${escritos.length} punto${escritos.length === 1 ? "" : "s"} y respuestas) y te dice qué está bien, qué quedó a medias y qué corregir${a.src ? ", citando el documento" : ""}.</p>
    <button class="btn sm" id="estRevMem">${ICONO_IA}Revisar lo que escribí (${aiEstimateLine(a.src ? 20000 : 1500, {outTokens: 1500})})</button><div id="estRevMsg" class="small"></div></div>` : "";
  const por = Object.fromEntries(escritos.map(x => [x.ref, x])), cuenta = k => rev.items.filter(x => x.veredicto === k).length, lis = xs => `<ul class="small" style="margin:2px 0 0;padding-left:18px">${xs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const src = a.src && S.sources.find(x => x.id === a.src), pdf = !!src && (src.kind === "pdf" || !src.kind);
  return `<div class="guiabox stack" id="estRevBox"><b class="small">${ICONO_IA}Cómo estás entendiendo el tema</b>
    <div class="xs muted">${cuenta("correcto")} correcto${cuenta("correcto") === 1 ? "" : "s"} · ${cuenta("parcial")} a medias · ${cuenta("incorrecto")} por corregir</div>
    ${rev.resumen.bien.length ? `<div><b class="small">Lo que dominas</b>${lis(rev.resumen.bien)}</div>` : ""}
    ${rev.resumen.confusiones.length ? `<div><b class="small">Confusiones</b>${lis(rev.resumen.confusiones)}</div>` : ""}
    ${rev.resumen.repasar.length ? `<div><b class="small">Repasa primero</b>${lis(rev.resumen.repasar)}</div>` : ""}
    <div class="stack" style="gap:6px">${rev.items.map(x => { const e = por[x.ref], [ic, tx] = EST_VEREDICTO[x.veredicto]; if (!e) return "";
      return `<div class="gcierre"><div class="xs muted">${e.pregunta ? esc(e.pregunta) : "Tu punto"}</div><div class="small"><i>«${esc(e.texto)}»</i></div>
        <div class="small" style="margin-top:2px">${ic} <b>${tx}.</b> ${esc(x.comentario)}</div>
        ${x.correccion ? `<div class="small" style="margin-top:2px"><b>Correcto:</b> ${esc(x.correccion)}${x.page ? ` ${pdf ? `<button class="linkbtn xs" data-revpag="${x.page}">pág. ${x.page}</button>` : `<span class="xs muted">(pág. ${x.page})</span>`}` : ""}</div>${x.cita ? `<div class="xs muted">«${esc(x.cita)}»</div>` : ""}` : ""}
        ${x.sinVerificar ? `<div class="xs" style="color:var(--warn)">La IA propuso una corrección que no encontré en el documento: no la tomes como dato; búscalo en la página.</div>` : ""}
        ${x.veredicto !== "correcto" ? `<label class="fld" style="margin-top:4px"><span class="xs">✍️ Explícalo con tus palabras: ¿por qué estaba así?</span><textarea rows="2" data-expl="${esc(x.ref)}" placeholder="Una o dos frases">${esc(x.expl || "")}</textarea></label>` : ""}</div>`; }).join("")}</div>
    <p class="xs muted" style="margin:0">Revisión de la IA ${rev.conDoc ? "con el documento de esta sesión" : "sin documento: verifícala en tu fuente"}. Puede equivocarse: ante la duda, manda lo que dice la página.</p></div>`;
}
function estBindRevMem(a, b){
  $("#estRevMem") && ($("#estRevMem").onclick = async () => {
    const bt = $("#estRevMem"); bt.disabled = true; bt.innerHTML = `<span class="spin"></span> Leyendo lo que escribiste…`;
    try { await estRevMemoria(a, b); save(); if (estAct() === a && currentView === "estudio") renderEstudio(); }
    catch(e) { $("#estRevMsg").innerHTML = `<span style="color:var(--bad)">${esc(e.userMsg || e.message)}</span>`; bt.disabled = false; bt.innerHTML = `${ICONO_IA}Revisar lo que escribí`; }
  });
  document.querySelectorAll("[data-expl]").forEach(t => t.oninput = () => { const x = b.rev && b.rev.items.find(i => i.ref === t.dataset.expl); if (x) { x.expl = t.value; save(); } });
  document.querySelectorAll("[data-revpag]").forEach(x => x.onclick = e => { e.preventDefault(); openPdf(a.src, +x.dataset.revpag); });
}
// Cifras para el historial de la sesión: cuántos ítems revisados salieron correctos, a medias o por corregir.
function estRevCuenta(a){
  const revs = a.bloques.map(b => b.rev).filter(Boolean); if (!revs.length) return null;
  const todos = revs.flatMap(r => r.items); return {n: todos.length, ok: todos.filter(x => x.veredicto === "correcto").length, parcial: todos.filter(x => x.veredicto === "parcial").length, mal: todos.filter(x => x.veredicto === "incorrecto").length,
    expl: todos.filter(x => x.veredicto !== "correcto" && String(x.expl || "").trim()).length};
}
