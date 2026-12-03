// ===================================================================
// TALLER · GENERAR CON IA
// ===================================================================
// Fichas automáticas, IA a tu medida (plantillas, tipos, dificultad), verificación de citas y la llamada a la IA.
// ---------- 💎 Fichas y 🩺 Casos ----------
// Niveles de dificultad: [clave, nombre, qué se le pide a la IA, para quién]. «avanzada» conserva su clave por las plantillas guardadas.
const LEVELS = [["basica", "Básica", "conceptos y definiciones", "repaso de conceptos"],
  ["residencia", "Examen de residencia", "aplicación clínica y distractores plausibles", "quien prepara el examen"],
  ["dificil", "Difícil", "distractores muy parecidos entre sí (los cuatro competitivos) y datos que hay que integrar para decidir", "quien prepara el examen y ya domina lo básico"],
  ["avanzada", "Especialista", "nivel de subespecialidad: detalles finos, matices y controversias; los cuatro distractores competitivos (p. ej. el umbral de la guía anterior o de otra población) y sin pistas en el enunciado", "residentes y especialistas"]];
// La pestaña tiene dos secciones: «💎 Fichas» (la IA elige lo más relevante) y «🩺 Casos» (taller-casos.js).
function renderAiTab(){
  const b = $("#gBody"), sub = gen.sub === "casos" ? "casos" : "fichas";
  const pest = (k, t, d) => `<button class="${sub === k ? "on" : ""}" data-gsub="${k}"><b>${t}</b><small>${d}</small></button>`;
  b.innerHTML = `
    ${getKey() ? "" : `<div class="warnbox small">Para generar con IA necesitas una clave de API. <button class="linkbtn" data-go="guide">Cómo conseguirla</button>. Mientras tanto, usa <b>📖 Leer y crear</b>.</div>`}
    ${focusOf().k !== "mixto" ? `<p class="xs" style="margin:0">🎯 <b>Tu enfoque: ${esc(focusOf().t)}.</b> La IA lo prioriza en todo lo que crea. Cámbialo en Hoy.</p>` : ""}
    <div class="subtabs">${pest("fichas", "💎 Fichas", "La IA elige lo más importante y arma las fichas")}${pest("casos", "🩺 Casos", "Casos tipo examen hechos con este documento")}</div>
    ${sub === "casos" ? casosHTML() : `<div class="autobox stack">
      <div><b>✨ Fichas automáticas</b><p class="xs muted" style="margin:4px 0 0">La IA lee el documento, decide qué es lo más relevante para tu examen y arma las fichas ordenadas por importancia, con el porqué de cada una. Tú solo revisas y guardas.</p>
      <div class="grid2"><label class="fld">Cuántas fichas<select id="aCount"><option value="auto">La IA decide (recomendado)</option><option>5</option><option>10</option><option>15</option></select></label></div>
      <label class="fld">Prioriza (opcional)<input type="text" id="aFocus" placeholder="p. ej. resultados de los ensayos y efectos adversos"></label>
      <div id="aEst" class="xs muted"></div>
      <button class="btn primary block" id="aGo" ${genBusy || !getKey() ? "disabled" : ""}>✨ Crear fichas automáticas</button>
      <div id="aStatus" class="small"></div>
    </div>`}`;
  b.querySelectorAll("[data-gsub]").forEach(x => x.onclick = () => { gen.sub = x.dataset.gsub; renderAiTab(); });
  if (sub === "casos") bindCasos(); else bindAuto();
}
const autoSel = () => temaSel();
function estAuto(){
  const el = $("#aEst"); if (!el) return;
  const sel = autoSel(); if (!sel) { el.textContent = ""; return; }
  const chars = sel.pages.reduce((x,p)=>x+p.length, 0);
  if (chars > MAX_AI_CHARS) { el.innerHTML = `<span style="color:var(--bad)">El documento es muy largo para leerlo completo de una vez. Elige un tema del índice.</span>`; return; }
  el.textContent = `${pagesLabel(sel)} · costo aprox. ${aiEstimateLine(chars, {outTokens: 12*400 + 6000})} (${aiCobro()}).`;
}
function bindAuto(){
  $("#aCount").value = gen.aCount || "auto"; $("#aFocus").value = gen.aFocus || "";
  $("#aCount").onchange = ()=>{ gen.aCount = $("#aCount").value; };
  $("#aFocus").oninput = ()=>{ gen.aFocus = $("#aFocus").value; };
  $("#aGo").onclick = runAuto;
  estAuto();
}
async function runAuto(){
  if (genBusy) return;
  const st = $("#aStatus"), s = cur();
  if (!getKey()) { toast("Primero guarda tu clave de API en Fuentes."); return irAClave(); }
  const sel = autoSel();
  if (!sel) return st.innerHTML = `<span style="color:var(--bad)">No encuentro el texto en este dispositivo. Vuelve a agregar la fuente.</span>`;
  const chars = sel.pages.reduce((x,p)=>x+p.length, 0);
  if (chars < 200) return st.innerHTML = `<span style="color:var(--bad)">El documento no tiene texto que se pueda leer.</span>`;
  if (chars > MAX_AI_CHARS) return st.innerHTML = `<span style="color:var(--bad)">Es demasiado texto: elige un tema del índice.</span>`;
  genBusy = true; $("#aGo").disabled = true;
  try {
    st.innerHTML = `<span class="spin"></span> Claude está leyendo las ${pagesLabel(sel)} y eligiendo lo más relevante para tu examen. Puede tardar 1–3 minutos; no cierres la app.`;
    cands = await aiGenerate(sel, s.title, autoAsk({count: gen.aCount || "auto", focus: gen.aFocus || ""}));
    st.innerHTML = cands.length ? "" : `<span style="color:var(--warn)">La IA no encontró información high-yield en ese texto.</span>`;
  } catch(err) {
    st.innerHTML = `<span style="color:var(--bad)">${esc(err.userMsg || ("No se pudo generar: " + (err.message || err)))}</span> · <button class="linkbtn" data-go="guide">ver soluciones</button>`;
  } finally { genBusy = false; const b = $("#aGo"); if (b) b.disabled = false; }
  renderReview();
  if (cands && cands.length) $("#reviewBox").scrollIntoView({behavior:"smooth", block:"start"});
}
// ¿La cita está en el documento? Se comparan solo letras y números (el PDF parte palabras, cambia
// espacios o intercala números de referencia). Si no está completa, basta con que aparezcan casi todos
// sus tramos de 5 palabras.
const soloLetras = t => String(t).toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}]/gu, "");
function citaEnTexto(cita, texto){
  const T = soloLetras(texto), c = soloLetras(cita);
  if (c.length < 12) return false;
  if (T.includes(c)) return true;
  const w = String(cita).split(/\s+/).filter(Boolean); if (w.length < 6) return false;
  const tramos = []; for (let i = 0; i + 5 <= w.length; i += 3) tramos.push(soloLetras(w.slice(i, i + 5).join(" ")));
  return tramos.filter(t => T.includes(t)).length / tramos.length >= 0.8;
}
// Frases copiadas tal cual del documento que respaldan el ítem, con su página. La app comprueba que estén en el PDF.
const CITAS_T = {type:"array", items:{type:"object", additionalProperties:false, required:["texto","page"], properties:{texto:{type:"string"}, page:{type:"integer"}}}};
// El esquema de la respuesta: la especialidad se elige entre las 6 incluidas y las del usuario.
const genSchema = (ESPS_IA = ESPS()) => ({
  type:"object", additionalProperties:false, required:["questions","fichas"],
  properties:{
    questions:{type:"array", items:{type:"object", additionalProperties:false,
      required:["qtype","clase","specialty","area","topic","vignette","options","correct","whyCorrect","porOpcion","pearl","trap","page","citas"],
      properties:{qtype:{type:"string", enum:["caso","critica","directa"]}, clase:{type:"string"}, specialty:{type:"string", enum:ESPS_IA}, area:{type:"string"}, topic:{type:"string"}, vignette:{type:"string"}, citas:CITAS_T,
        options:{type:"array", items:{type:"string"}}, correct:{type:"integer"}, whyCorrect:{type:"string"}, porOpcion:{type:"array", items:{type:"string"}},
        pearl:{type:"string"}, trap:{type:"string"}, page:{type:"integer"}}}},
    fichas:{type:"array", items:{type:"object", additionalProperties:false, required:["specialty","area","title","badge","thresholds","redFlag","trap","relevance","why","page","citas"],
      properties:{specialty:{type:"string", enum:ESPS_IA}, area:{type:"string"}, title:{type:"string"}, badge:{type:"string"}, citas:CITAS_T,
        thresholds:{type:"array", items:{type:"object", additionalProperties:false, required:["label","val"], properties:{label:{type:"string"}, val:{type:"string"}}}},
        redFlag:{type:"string"}, trap:{type:"string"}, relevance:{type:"integer"}, why:{type:"string"}, page:{type:"integer"}}}}
  }
});
const GEN_SYSTEM = `Eres un profesor de medicina que prepara a médicos para el examen de residencia y para su práctica. Redactas preguntas a partir de un documento que te entrega el médico: puede ser una guía, un artículo original, un ensayo clínico, una revisión o sus apuntes.

Reglas:
- Usa solo información que aparezca en el documento. No agregues datos de otras fuentes. Si el texto no alcanza para la cantidad pedida, genera menos ítems.
- Respeta exactamente el tema, los tipos, las cantidades, la dificultad, el enfoque, el idioma y las instrucciones que pida el médico. Sus instrucciones tienen prioridad sobre tus preferencias de estilo.
- En "page" indica la página de donde sale cada ítem, según las marcas [pág. N] del documento.
- Cada pregunta tiene "qtype":
  - "caso": viñeta clínica breve y realista (edad, sexo, cuadro y datos clave) que termina en una pregunta.
  - "critica": pregunta de lectura crítica sobre el estudio del documento (diseño, población, intervención, desenlaces, resultados con sus cifras, sesgos, validez y aplicabilidad). El enunciado puede citar el estudio.
  - "directa": enunciado corto de conocimiento, sin caso clínico.
  El enunciado va en "vignette". Exactamente 4 opciones plausibles y una sola correcta; "correct" es el índice (0 a 3) de la correcta. Reparte la posición de la respuesta correcta. "whyCorrect" explica en 2 a 4 frases por qué es la correcta y por qué fallan las otras. "porOpcion" tiene una frase por opción, en el mismo orden: por qué es la correcta o por qué falla esa opción, con el dato del caso o del documento que lo decide (por ejemplo, la dosis, la vía, el momento o el criterio equivocado). Si el documento no permite justificar una opción, deja esa frase vacía. "pearl" es el dato para memorizar. "trap" es el error típico. "topic" es el tema en pocas palabras.
- Fichas high-yield: "title" es el tema concreto de la ficha (que se entienda sin leer el documento); "badge" una etiqueta corta (p. ej. "Ensayo fase II", "Umbral", "Algoritmo"); "thresholds" de 2 a 4 datos clave, cada uno con "label" (qué es, corto) y "val" (el dato exacto: cifra, dosis, criterio, fármaco o resultado); "redFlag" la señal de alarma o el hallazgo que no se puede pasar por alto (vacío si no aplica); "trap" el error típico o el distractor favorito (vacío si no aplica); "relevance" de 1 a 5 según qué tan probable es que se pregunte en el examen o cambie la conducta clínica (5 = imprescindible); "why" una frase que explique por qué es high-yield.
- Qué es high-yield: umbrales y puntos de corte, criterios diagnósticos, tratamiento de primera línea y dosis, contraindicaciones, banderas rojas, resultados principales de los estudios con sus cifras, y lo que cambió frente a la práctica o la guía anterior. No es high-yield: autores, financiación, detalles metodológicos menores, antecedentes históricos ni datos que no cambian decisiones.
- La opción correcta no debe delatarse por ser la más larga ni la más detallada: escribe los distractores con el mismo nivel de detalle y deja la explicación para "whyCorrect".
- Distractores competitivos: cada opción incorrecta debe poder elegirla un médico que estudió el tema pero no lo domina (el valor o la conducta de la guía anterior, el umbral de otra población o de otra edad, una conducta correcta en otro momento, una medida que mira un solo parámetro). Nada absurdo ni que se descarte sin saber el tema. Sin coletillas que delaten ("como en adultos", "siempre", "nunca", "en todos los casos").
- El enunciado no da pistas: no nombres el año ni la versión de la guía ("según las guías de 2025", "la recomendación actual") ni digas que algo cambió; pregunta por la conducta en el paciente. Si el dato cambió frente a la guía anterior, usa el valor anterior como distractor.
- "clase": la clave de la clase de caso que pidió el médico (por ejemplo "conducta" o "diferenciales"). Si no pidió clases, pon "otro".
- No hagas preguntas sobre autores, revistas, financiación ni la estructura del documento, salvo que el médico lo pida.
- "specialty" es la más cercana de la lista permitida; "area" es la especialidad o subespecialidad real del tema (p. ej. Neurología, Psiquiatría, Infectología, Dermatología).
- "citas": de 1 a 3 frases copiadas textualmente del documento, sin cambiar ni una palabra (máximo 300 caracteres cada una), que respalden los datos del ítem; cada una con su "page". Si el ítem junta datos de varias páginas, incluye una cita de cada página. "page" es la página principal.
- "whyCorrect", "pearl", "trap", "why" y "redFlag" también deben salir del documento. Si el documento no menciona una trampa, una bandera roja o por qué algo es importante, deja ese campo vacío: no lo completes con conocimiento propio.
- Texto plano, sin markdown ni LaTeX.

${CALIDAD_Q}`;
// Petición para que la IA elija por sí misma lo más relevante
function autoAsk(o){
  o = o || {};
  const lang = gen.lang === "en" ? "Idioma: escribe todo en inglés." : "Idioma: escribe en español neutro y conserva los términos técnicos del documento tal como aparecen.";
  let what;
  if (o.fragment) what = `El médico seleccionó este fragmento de la pág. ${o.page}: «${o.fragment.slice(0, 1500)}».\nCrea 1 ficha high-yield centrada en ese fragmento; complétala con los datos relevantes de la misma página que lo expliquen o le den contexto. Si el fragmento no tiene nada relevante, usa lo más relevante de la página.`;
  else if (o.page) what = `Analiza esta página y crea entre 1 y 4 fichas high-yield con lo más relevante, según cuánta información importante tenga (no rellenes).`;
  else what = `Analiza todo el documento y decide qué información es high-yield. Crea ${o.count && o.count !== "auto" ? `${o.count} fichas high-yield (o menos si no hay suficiente información relevante)` : "entre 3 y 12 fichas high-yield, según cuánta información relevante tenga el documento (no rellenes)"}. Cada ficha agrupa datos de un mismo tema; ordénalas de mayor a menor relevancia.`;
  return [what, "No generes preguntas (deja \"questions\" vacío).", o.focus && o.focus.trim() ? `El médico pide priorizar: ${o.focus.trim()}.` : "", lang].filter(Boolean).join("\n") + focusLine();
}
// Preguntas y ficha a partir de una imagen (recorte de la página o captura subida).
function aiGenerateImage(dataUrl, ctx){
  const ask = [`El médico eligió esta imagen${ctx.page ? ` de la pág. ${ctx.page}` : ""} del documento: puede ser un algoritmo, una tabla, una gráfica o una figura.`,
    "Crea 1 ficha high-yield con lo que muestra la imagen y hasta 2 preguntas (qtype \"caso\" o \"directa\") que evalúen entenderla y aplicarla; el estudiante verá la imagen junto a la pregunta.",
    "Usa solo lo que se ve en la imagen. Si no tiene información médica útil, o si es texto escrito a mano (apuntes, cuaderno, notas de tableta), no lo transcribas: deja \"fichas\" y \"questions\" vacíos.",
    gen.lang === "en" ? "Idioma: escribe todo en inglés." : "Idioma: escribe en español neutro y conserva los términos técnicos tal como aparecen."].join("\n") + focusLine();
  return aiGenerate({nums: [ctx.page || 1], pages: [""]}, ctx.title || "", ask, dataUrl);
}
async function aiGenerate(sel, title, ask, imagen){
  const doc = sel.pages.map((p,i)=>`[pág. ${sel.nums[i]}]\n${p}`).join("\n\n");
  const pedido = imagen ? `Imagen tomada de «${title.replace(/"/g,"'")}».\n\n${ask}${cur() ? dupYaExiste(cur().id) : ""}`
    : (cur() && docInfo(cur().id) && docInfo(cur().id).danados ? NOTA_SIMBOLOS + "\n" : "") + ask + (cur() ? dupYaExiste(cur().id) : "");
  let data;
  if (proveedor() === "gemini") {
    data = await geminiGenerar({system: GEN_SYSTEM, schema: genSchema(), parts: imagen
      ? [{inlineData: {mimeType: "image/jpeg", data: imagen.split(",")[1]}}, {text: pedido}]
      : [{text: `<documento titulo="${title.replace(/"/g,"'")}">\n${doc}\n</documento>`}, {text: pedido}]});
  } else {
  const Anthropic = await loadSDK();
  const client = new Anthropic({apiKey: getKeyClaude(), dangerouslyAllowBrowser: true});
  let msg;
  const {params, level} = aiParams();
  const soltar = await pantallaEncendida();
  try {
    // El documento va en un bloque guardado en caché: si se generan más ítems del mismo texto en unos minutos, se cobra ~5–10 % de la lectura.
    const stream = client.beta.messages.stream(Object.assign({
      max_tokens: 32000,
      output_config: {effort: "medium", format: {type: "json_schema", schema: genSchema()}},
      system: GEN_SYSTEM,
      messages: [{role: "user", content: imagen ? [
        {type: "image", source: {type: "base64", media_type: "image/jpeg", data: imagen.split(",")[1]}},
        {type: "text", text: pedido}] : [
        {type: "text", text: `<documento titulo="${title.replace(/"/g,"'")}">\n${doc}\n</documento>`, cache_control: {type: "ephemeral"}},
        {type: "text", text: pedido}]}]
    }, params));
    msg = await stream.finalMessage();
  } catch(e) { throw apiErr(Anthropic, e); }
  finally { soltar(); }
  aiRecord(level, addUsage({}, msg.usage), imagen ? "Analizar imagen" : "Generar con IA");
  if (msg.stop_reason === "refusal") throw uerr("La IA no procesó este texto. Prueba con otras páginas.");
  if (msg.stop_reason === "max_tokens") throw uerr("La respuesta quedó incompleta. Pide menos preguntas o menos páginas.");
  const txt = msg.content.filter(b=>b.type==="text").map(b=>b.text).join("");
  try { data = JSON.parse(txt); } catch(e) { throw uerr("La respuesta de la IA no tuvo el formato esperado. Inténtalo de nuevo."); }
  }
  const fixPage = p => sel.nums.includes(+p) ? +p : sel.nums[0];
  const textoDoc = cur() && recCache[cur().id] ? recCache[cur().id].pages.join("\n") : sel.pages.join("\n");
  const citas = x => (Array.isArray(x.citas) ? x.citas : []).filter(c => c && okStr(c.texto)).slice(0, 3)
    .map(c => ({texto: c.texto.trim(), page: fixPage(c.page), ok: imagen ? null : citaEnTexto(c.texto, textoDoc)}));
  const paginas = (x, cs) => [...new Set([fixPage(x.page), ...cs.map(c => c.page)])].sort((a, b) => a - b);
  const okStr = v => typeof v === "string" && v.trim().length > 0;
  const lab = gen.label.trim(), withLab = t => lab ? (t ? `${lab} · ${t}` : lab) : t;
  const qs = (data.questions||[]).filter(q=>okStr(q.vignette) && Array.isArray(q.options) && q.options.length===4 && q.options.every(okStr) && Number.isInteger(q.correct) && q.correct>=0 && q.correct<4)
    .map(q=>{ const cs = citas(q); return {kind:"q", on:true, qtype: ["caso","critica","directa"].includes(q.qtype) ? q.qtype : "caso", tipo: (typeof CASO_TIPO_DE !== "undefined" && CASO_TIPO_DE[q.clase]) || undefined, specialty: ESPS().includes(q.specialty)?q.specialty:"Medicina Interna", area: (q.area||"").trim(), topic:withLab(q.topic||""), vignette:q.vignette, options:q.options, correct:q.correct, whyCorrect:q.whyCorrect||"", porOpcion: Array.isArray(q.porOpcion) && q.porOpcion.length === (q.options||[]).length ? q.porOpcion.map(t => String(t||"").trim()) : undefined, pearl:q.pearl||"", trap:q.trap||"", page:fixPage(q.page), pages: paginas(q, cs), citas: cs}; });
  if (qs.length && !imagen) { const n = await qAuditar(qs); if (n) toast(`La IA reforzó ${n} distractor${n === 1 ? "" : "es"} flojo${n === 1 ? "" : "s"}.`); }
  const hs = (data.fichas||[]).filter(h=>okStr(h.title) && Array.isArray(h.thresholds) && h.thresholds.length && h.thresholds.every(x=>x && okStr(x.label) && okStr(x.val)))
    .map(h=>{ const cs = citas(h); return {kind:"h", on:true, specialty: ESPS().includes(h.specialty)?h.specialty:"Medicina Interna", area: (h.area||"").trim(), title:withLab(h.title), badge:h.badge||"", thresholds:h.thresholds.slice(0,6).map(x=>({label:x.label, val:x.val})), redFlag:h.redFlag||"", trap:h.trap||"", relevance: Math.max(1, Math.min(5, parseInt(h.relevance)||3)), why: h.why||"", page:fixPage(h.page), pages: paginas(h, cs), citas: cs}; })
    .sort((a,b)=>b.relevance-a.relevance);
  return [...qs, ...hs];
}
