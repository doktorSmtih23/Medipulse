// ===================================================================
// SESIÓN DE ESTUDIO · Mapa de conceptos centrales: antes del pre-test de la primera sesión de un tema (con documento
// y clave de IA), la IA entrega de 3 a 5 ideas base del tema —las que una persona experta da por sentadas pero un
// principiante no sabría conectar— cada una con su relación con las demás, el error típico de quien no la domina y
// una cita verificada del documento. No es un resumen por fuente: es el mapa que orienta qué buscar al leer.
// Solo en la sesión 1 de cada tema (en la 2 en adelante ya se vio). Sin documento no hay de dónde citar: se omite.
// ===================================================================
const T_MAPA = {name: "report_mapa", description: "Entrega los conceptos centrales del tema.", strict: true,
  input_schema: {type: "object", additionalProperties: false, required: ["conceptos"], properties: {conceptos: {type: "array", items: {type: "object", additionalProperties: false,
    required: ["nombre", "explicacion", "importancia", "relaciona", "error_tipico", "ejemplo", "page", "cita"], properties: {
      nombre: {type: "string"}, explicacion: {type: "string"}, importancia: {type: "string"}, relaciona: {type: "array", items: {type: "string"}},
      error_tipico: {type: "string"}, ejemplo: {type: "string"}, page: {type: "integer"}, cita: {type: "string"}}}}}}};
const EST_MAPA_MAX = 5;

// Un concepto sirve si trae sus textos y una cita que de verdad está en esas páginas.
function estConceptoValido(x, textoPag){
  if (!x || typeof x.nombre !== "string" || !x.nombre.trim() || typeof x.explicacion !== "string" || !x.explicacion.trim()) return false;
  if (typeof x.importancia !== "string" || !x.importancia.trim() || typeof x.error_tipico !== "string" || !x.error_tipico.trim()) return false;
  return typeof x.cita === "string" && citaEnTexto(x.cita, textoPag);
}
// Solo tiene sentido en la primera sesión de un tema (desde la 2, ya se vio el mapa) y con documento (hace falta de dónde citar).
const estMapaAplica = (a, plan) => !!a.src && !estEsPaper(S.sources.find(x => x.id === a.src)) && (!plan || plan.k === 0);

async function estGenMapa(a){
  const s = a.src && S.sources.find(x => x.id === a.src);
  if (!s || estEsPaper(s)) return false;
  try {
    await getRec(s.id); const info = docInfo(s.id), nums = [];
    for (let p = a.desde || 1; p <= (a.hasta || s.pages); p++) if (info && info.pages[p - 1]) nums.push(p);
    const doc = nums.map(p => `[pág. ${p}]\n${info.pages[p - 1]}`).join("\n\n").slice(0, AN_MAX_CHARS), textoPag = nums.map(p => info.pages[p - 1]).join("\n");
    const r = await callForTool({light: true, label: "Mapa de conceptos centrales", tools: [T_MAPA], system: `Eres un profesor de medicina que prepara a médicos para el examen de residencia. Antes de que el estudiante lea estas páginas, le entregas el MAPA MENTAL del tema: no un resumen de cada parte, sino las IDEAS BASE que sostienen todo el tema.
Reglas:
- De 3 a ${EST_MAPA_MAX} conceptos centrales: los principios que una persona experta da por sentados, pero que alguien que solo repasó el tema por encima no sabría conectar. Prioriza lo que se repite o conecta varias partes del documento.
- "nombre": el concepto en una frase clara. "explicacion": sencilla, sin tecnicismos innecesarios. "importancia": por qué importa para dominar el tema (qué decisión o conducta cambia). "relaciona": con qué otros de estos mismos conceptos se conecta (sus nombres, puede ir vacío). "error_tipico": el error concreto que comete quien no entiende bien este concepto. "ejemplo": cómo se aplica en un caso real, breve.
- Cada concepto sale SOLO de este documento: "cita" es una frase COPIADA TAL CUAL que lo respalda y "page" su página según las marcas [pág. N]. Si no puedes citarlo, no lo incluyas.
Español neutro, sin markdown.${focusLine()}`,
      user: [{type: "text", text: `<documento titulo="${s.title.replace(/"/g, "'")}">\n${doc}\n</documento>`, cache_control: {type: "ephemeral"}}, {type: "text", text: `Tema de la sesión: ${a.tema}.`}]}, "report_mapa");
    const validos = (r.conceptos || []).filter(x => estConceptoValido(x, textoPag)).slice(0, EST_MAPA_MAX)
      .map(x => ({nombre: String(x.nombre).trim(), explicacion: String(x.explicacion).trim(), importancia: String(x.importancia).trim(),
        relaciona: (Array.isArray(x.relaciona) ? x.relaciona : []).map(r => String(r).trim()).filter(Boolean).slice(0, 4),
        error_tipico: String(x.error_tipico).trim(), ejemplo: String(x.ejemplo || "").trim(),
        page: x.page > 0 && x.page <= s.pages ? x.page : 0, cita: String(x.cita).trim()}));
    if (!validos.length) throw uerr("La IA no logró conceptos que se puedan comprobar en el documento.");
    a.mapaConceptos = validos; return true;
  } catch(e) { toast((e.userMsg || e.message) + " · Empiezas sin el mapa de conceptos."); return false; }
}

function estMapa(box, a){
  const src = a.src && S.sources.find(x => x.id === a.src), pdf = !!src && (src.kind === "pdf" || !src.kind), conceptos = a.mapaConceptos || [], objetivos = a.objetivos || [];
  box.innerHTML = `<div class="card stack">${estCabecera(a, "antes de empezar")}
    ${objetivos.length ? `<div class="guiabox stack"><b class="small">🎯 Objetivos de esta sesión</b><p class="xs muted" style="margin:0">Al terminar deberías poder:</p>
      <ol class="small" style="margin:0;padding-left:18px">${objetivos.map(o => `<li>${esc(o)}</li>`).join("")}</ol></div>` : ""}
    ${conceptos.length ? `<p class="small" style="margin:0">${objetivos.length ? "Esto es lo que sostiene el tema" : "Antes de leer, esto es lo que sostiene el tema"}: ${conceptos.length} idea${conceptos.length === 1 ? "" : "s"} base que alguien que solo repasó por encima no sabría conectar. Léelas y ve a buscarlas en el texto.</p>
    <div class="stack" style="gap:10px">${conceptos.map((c, i) => `<div class="guiabox stack" style="gap:4px">
      <b class="small">${i + 1}. ${esc(c.nombre)}</b>
      <div class="small">${esc(c.explicacion)}</div>
      <div class="xs" style="margin-top:2px"><b>Por qué importa:</b> ${esc(c.importancia)}</div>
      ${c.relaciona.length ? `<div class="xs muted">Se conecta con: ${c.relaciona.map(esc).join(", ")}</div>` : ""}
      <div class="xs" style="margin-top:2px;color:var(--warn)"><b>⚠️ Error típico:</b> ${esc(c.error_tipico)}</div>
      ${c.ejemplo ? `<div class="xs muted"><b>Ejemplo:</b> ${esc(c.ejemplo)}</div>` : ""}
      ${c.page ? `<div class="xs muted">${pdf ? `<button class="linkbtn xs" data-mapag="${c.page}">Ver en la pág. ${c.page}</button>` : `pág. ${c.page}`}</div>` : ""}</div>`).join("")}</div>` : ""}
    <button class="btn primary block" id="estMapaGo">▶ Seguir con la sesión</button></div>`;
  estBindCab(box, a);
  box.querySelectorAll("[data-mapag]").forEach(b => b.onclick = e => { e.preventDefault(); openPdf(a.src, +b.dataset.mapag); });
  $("#estMapaGo").onclick = () => { a.mapaVisto = true; a.paso = estPasoInicial(a); save(); renderEstudio(); };
}
