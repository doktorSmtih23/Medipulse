// ===================================================================
// TALLER · CASOS DE ESTE DOCUMENTO
// ===================================================================
// Casos tipo examen hechos con el documento abierto. Se adaptan a lo que es el documento (guía, revisión o
// estudio original) y al tema elegido en el índice: tipos de caso propios de cada clase, cantidades
// propuestas según lo que la app encuentra sin IA (recomendaciones por grado, resultados con cifras) y las
// partes del índice que el usuario quiere cubrir. Las fichas se crean aparte, en «💎 Fichas».
// Este archivo es el dueño de las plantillas (S.tpls).

// Tipos de caso por clase de documento. «tipo» es el tipo de pregunta de la app (qKind) y «qtype» el formato.
const CASO_TIPOS = {
  guia: [
    {k: "conducta", t: "🩺 Conducta", d: "Qué hacer según las recomendaciones fuertes", tipo: "conducta", qtype: "caso",
      pide: "viñeta clínica cuya respuesta correcta es la conducta que el documento recomienda con más fuerza"},
    {k: "nohacer", t: "🚫 Lo que no se hace", d: "Distractores sacados de las recomendaciones en contra", tipo: "conducta", qtype: "caso",
      pide: "viñeta clínica en la que los distractores son conductas que el documento desaconseja o contraindica"},
    {k: "diagnostico", t: "🔎 Diagnóstico y algoritmo", d: "Qué prueba, en qué orden y con qué punto de corte", tipo: "diagnostico", qtype: "caso",
      pide: "viñeta clínica sobre qué prueba pedir, en qué orden o cómo interpretarla, según el algoritmo del documento"},
    {k: "umbrales", t: "📏 Umbrales y dosis", d: "Cifras exactas del documento", tipo: "datos", qtype: "caso",
      pide: "viñeta clínica cuya respuesta depende de un umbral, una dosis, una escala o un plazo exacto del documento"}
  ],
  revision: [
    {k: "conducta", t: "🩺 Conducta", d: "Tratamiento de primera línea y qué hacer si no responde", tipo: "conducta", qtype: "caso",
      pide: "viñeta clínica sobre el tratamiento de primera línea o qué hacer si no responde, según el documento"},
    {k: "diagnostico", t: "🔎 Diagnóstico", d: "Criterios, pruebas y en qué orden pedirlas", tipo: "diagnostico", qtype: "caso",
      pide: "viñeta clínica sobre los criterios diagnósticos o qué pruebas pedir y en qué orden"},
    {k: "diferenciales", t: "🔀 Diferenciales", d: "Lo que se confunde con este cuadro y cómo separarlo", tipo: "diagnostico", qtype: "caso",
      pide: "viñeta clínica cuyos distractores son los diagnósticos diferenciales que el documento menciona, con el dato que los separa"},
    {k: "datos", t: "📏 Datos duros", d: "Cifras del texto: frecuencias, tiempos, valores", tipo: "datos", qtype: "caso",
      pide: "viñeta clínica cuya respuesta depende de una cifra del documento (frecuencia, tiempo, valor o dosis)"}
  ],
  estudio: [
    {k: "diseno", t: "🔬 Diseño y sesgos", d: "Aleatorización, cegamiento, pérdidas, análisis por intención de tratar", tipo: "critica", qtype: "critica",
      pide: "pregunta de lectura crítica sobre el diseño del estudio y sus posibles sesgos"},
    {k: "resultados", t: "📊 Resultados con cifras", d: "Interpretar HR, IC 95 %, RRA y NNT del propio estudio", tipo: "critica", qtype: "critica",
      pide: "pregunta que pide interpretar un resultado del estudio con sus cifras (HR, RR, IC 95 %, RRA o NNT)"},
    {k: "aplicabilidad", t: "🩺 ¿Cambia tu conducta?", d: "Aplicabilidad: a quién sí y a quién no se le aplica", tipo: "critica", qtype: "caso",
      pide: "viñeta clínica de un paciente en la que hay que decidir si los resultados del estudio se le aplican"},
    {k: "sustituto", t: "⚖️ Desenlace sustituto", d: "Qué mide de verdad y qué no demuestra", tipo: "critica", qtype: "critica",
      pide: "pregunta sobre qué demuestra y qué no demuestra el desenlace principal del estudio"}
  ]
};
// El tipo de pregunta de la app para cada clase de caso que devuelve la IA.
const CASO_TIPO_DE = Object.fromEntries(Object.values(CASO_TIPOS).flat().map(x => [x.k, x.tipo]));
const CASO_CLASES = [...new Set(Object.values(CASO_TIPOS).flat().map(x => x.k))];

// Clase del documento: guía, estudio original o revisión (lo demás se trata como revisión).
function casosFamilia(s){
  const d = estDiseno(s);
  return d === "GPC" ? "guia" : ESTUDIO_PAPERS.includes(d) ? "estudio" : "revision";
}
// Lo que la app encuentra en el tema sin IA. Solo se muestra lo que hay (nada de «0 …»).
function casosHallazgos(fam, sel){
  if (fam === "estudio") { const n = resultadosConCifras(sel).length; return n ? [[n, n === 1 ? "resultado con cifras" : "resultados con cifras"]] : []; }
  const r = recsPorGrado(sel), cuenta = f => r.filter(f).length;
  return [[cuenta(x => x.grupo === "hace"), "recomendaciones «hacer»"], [cuenta(x => x.grupo === "no"), "«no hacer»"],
    [cuenta(x => x.grupo !== "res" && x.cifras && x.cifras.length), "con cifras o dosis"]].filter(x => x[0] > 0);
}
// Los tipos que se ofrecen y sus cantidades propuestas. «Lo que no se hace» solo si el tema tiene recomendaciones en contra.
function casosPropuesta(fam, sel){
  const r = fam === "estudio" ? [] : recsPorGrado(sel), n = g => r.filter(x => x.grupo === g).length;
  const tipos = CASO_TIPOS[fam].filter(x => x.k !== "nohacer" || n("no") > 0);
  const base = {conducta: fam === "guia" && n("hace") ? Math.min(4, Math.max(2, n("hace"))) : 3, nohacer: Math.min(2, n("no")), diagnostico: fam === "guia" ? 2 : 3,
    umbrales: r.some(x => x.cifras && x.cifras.length) ? 2 : 1, diferenciales: 2, datos: 2,
    diseno: 2, resultados: fam === "estudio" && resultadosConCifras(sel).length ? 2 : 1, aplicabilidad: 2, sustituto: 1};
  const cant = Object.fromEntries(tipos.map(x => [x.k, base[x.k]]));
  // El enfoque de estudio del usuario suma un caso al primer tipo que le corresponde.
  const f = tipos.find(x => x.tipo === S.focus); if (f) cant[f.k]++;
  return {tipos, cant};
}
// Las partes del índice dentro del tema elegido (o las secciones principales si es todo el documento).
function casosPartes(){
  const s = cur(), items = (s && s.indice && s.indice.items) || [], t = temaActual();
  const dentro = t ? items.filter(x => x !== t && x.from >= t.from && x.from <= (t.to || t.from) && (x.lvl || 1) > (t.lvl || 1))
    : items.filter(x => (x.lvl || 1) === 1);
  return [...new Set(dentro.map(x => x.title.trim()).filter(Boolean))].slice(0, 12);
}

// Estado de la sección: se recalcula cuando cambia el documento o el tema.
function casosEstado(){
  const s = cur(), sel = temaSel(), clave = `${s.id}|${sel ? sel.a + "-" + sel.b : ""}|${gen.tema}`;
  if (gen.casos && gen.casos.clave === clave) return gen.casos;
  const fam = casosFamilia(s), p = sel ? casosPropuesta(fam, sel) : {tipos: CASO_TIPOS[fam], cant: {}};
  const partes = casosPartes();
  gen.casos = {clave, fam, sel, tipos: p.tipos, cant: p.cant, hallazgos: sel ? casosHallazgos(fam, sel) : [], partes, partesOn: new Set(partes)};
  return gen.casos;
}
// Qué significa el nivel elegido, visible debajo de los botones (en el celular no hay texto emergente).
const nivelTxt = k => { const l = LEVELS.find(x => x[0] === k) || LEVELS[1]; return `<b>${l[1]}:</b> ${esc(l[2])}. Para ${esc(l[3])}.`; };
// Topes: por tipo, y por vez (la respuesta de la IA tiene un largo máximo: unos 700 tokens por caso).
const CASOS_MAX_TIPO = 20, CASOS_MAX = 30;
// Se piden en tandas: cada caso (con explicación, análisis por opción y citas) ocupa unos 1.000 tokens, y una
// sola respuesta con 30 superaba el máximo de la IA: se cortaba, se perdía todo y se cobraba igual. Con tandas
// de 6, cada respuesta queda muy por debajo del límite, lo ya creado se conserva si una tanda falla y el
// documento se relee desde la caché (~10 % del costo de lectura).
const CASOS_TANDA = 6;
function casosTandas(c){
  const cola = c.tipos.flatMap(x => Array(c.cant[x.k] || 0).fill(x.k)), out = [];
  for (let i = 0; i < cola.length; i += CASOS_TANDA) out.push(cola.slice(i, i + CASOS_TANDA).reduce((a, k) => (a[k] = (a[k] || 0) + 1, a), {}));
  return out;
}
// Opciones del tema: todo el documento o un tema del índice (los subtemas, con sangría).
function temasOpciones(){
  const s = cur(), items = (s && s.indice && s.indice.items) || [], sel = gen.manual ? "m" : gen.tema == null ? "" : String(gen.tema);
  const op = (v, t) => `<option value="${v}" ${sel === String(v) ? "selected" : ""}>${esc(t)}</option>`;
  return op("", "Todo el documento") + items.map((x, i) => op(i, `${"   ".repeat(Math.max(0, (x.lvl || 1) - 1))}${x.title}${x.from ? ` · pág. ${x.from}` : ""}`)).join("")
    + (gen.manual ? op("m", `Págs. ${gen.manual.from}–${gen.manual.to}`) : "");
}
const casosTotal = c => c.tipos.reduce((a, x) => a + (c.cant[x.k] || 0), 0);

function casosHTML(){
  const s = cur(), c = casosEstado(), tpls = S.tpls || [], total = casosTotal(c);
  const paso = x => `<div class="ct"><span><b>${x.t}</b><small>${esc(x.d)}</small></span>
    <div class="step"><button class="btn sm" data-cmenos="${x.k}" aria-label="Menos">−</button><input type="number" min="0" max="${CASOS_MAX_TIPO}" inputmode="numeric" data-ccant="${x.k}" value="${c.cant[x.k] || 0}" aria-label="Cantidad de ${esc(x.t)}"><button class="btn sm" data-cmas="${x.k}" aria-label="Más">+</button></div></div>`;
  return `<div class="autobox stack" id="casosBox">
    <div><b>🩺 Casos de este documento</b> <span class="tag">${esc(DESIGNS[estDiseno(s)] || "📄 Documento")}</span>
      <p class="xs muted" style="margin:4px 0 0">La IA arma casos tipo examen solo con lo que dice este texto, con la página de cada dato. Tú revisas todo antes de guardar.</p></div>
    <label class="fld basado">📍 Basado en${c.sel ? ` <span class="xs muted">· ${pagesLabel(c.sel)}</span>` : ""}<select id="cTema">${temasOpciones()}</select></label>
    ${c.hallazgos.length ? `<div><div class="fld" style="margin-bottom:6px">Lo que encontré en el tema <span class="xs muted">(sin IA, gratis)</span></div>
      <div class="hall">${c.hallazgos.map(([n, txt]) => `<div><b>${n}</b><span>${esc(txt)}</span></div>`).join("")}</div></div>` : ""}
    <div><div class="fld" style="margin-bottom:6px">Casos que te propongo <span class="xs muted">· ajusta las cantidades</span></div>
      <div class="stack" style="gap:8px">${c.tipos.map(paso).join("")}</div></div>
    ${c.partes.length >= 2 ? `<div><div class="fld" style="margin-bottom:6px">Partes del documento que quieres cubrir</div>
      <div class="chips">${c.partes.map((p, i) => `<button class="chip2${c.partesOn.has(p) ? " on" : ""}" data-cparte="${i}">${esc(p)}</button>`).join("")}</div></div>` : ""}
    <div><div class="fld" style="margin-bottom:6px">Dificultad</div><div class="chips">${LEVELS.map(([k, l]) => `<button class="chip2${gen.level === k ? " on" : ""}" data-lv="${k}">${l}</button>`).join("")}</div>
      <p class="xs muted" id="cNivel" style="margin:6px 0 0">${nivelTxt(gen.level)}</p></div>
    ${rcLista().length ? `<div><div class="fld" style="margin-bottom:6px">Estilo de examen <span class="xs muted">(de tus reconstrucciones)</span></div>${rcEstiloChips(gen.estilo, "data-cest")}
      ${gen.estilo ? `<p class="xs muted" style="margin:6px 0 0">La IA imita cómo pregunta ese examen: largo, tono, casos clínicos o preguntas directas. El contenido y la respuesta salen solo de este documento. Se le envían el patrón y hasta 4 preguntas de muestra.</p>
        <button class="btn sm" id="cRepartir" style="margin-top:6px">⚖️ Repartir los ${total} casos como ese examen</button>` : ""}</div>`
      : `<p class="xs muted" style="margin:0">¿Quieres que pregunte como una universidad? Mide una reconstrucción en Casos → 🏛️ Simulacro estilo universidad.</p>`}
    <details class="custom" id="cMas" ${gen.casosMas ? "open" : ""}><summary>Más opciones: idioma, instrucciones, plantillas</summary><div class="stack" style="margin-top:10px">
      ${tpls.length ? `<div class="row" style="gap:6px"><span class="xs muted">Mis plantillas:</span>${tpls.map((x, i) => `<button class="chip2" data-tpl="${i}">${esc(x.name)}</button>`).join("")}</div>` : ""}
      <div class="grid2">
        <label class="fld">Idioma de los casos<select id="gLang"><option value="es" ${gen.lang === "es" ? "selected" : ""}>Español (conserva los términos técnicos)</option><option value="en" ${gen.lang === "en" ? "selected" : ""}>Inglés</option></select></label>
        <label class="fld">Etiqueta del tema (opcional)<input type="text" id="gLabel" value="${esc(gen.label)}" placeholder="p. ej. Neurología · Parkinson"></label>
      </div>
      <label class="fld">Instrucciones adicionales (opcional)<textarea id="gInstr" rows="3" placeholder="p. ej. «Pregúntame como en el examen de la UdeA», «incluye un caso en embarazo»">${esc(gen.instr)}</textarea></label>
      <div class="row" style="gap:6px"><button class="btn ghost sm" id="gSaveTpl">💾 Guardar como plantilla</button>${tpls.length ? `<button class="btn ghost sm" id="gDelTpl">🗑 Borrar plantillas</button>` : ""}</div>
    </div></details>
    <div id="cEst" class="xs muted"></div>
    ${total > CASOS_MAX ? `<p class="xs" style="margin:0;color:var(--bad)">Máximo ${CASOS_MAX} casos por vez. Baja las cantidades o créalos en otra ronda.</p>` : ""}
    <button class="btn primary block" id="cGo" ${genBusy || !getKey() || !total || total > CASOS_MAX ? "disabled" : ""}>🩺 Crear ${total} caso${total === 1 ? "" : "s"}</button>
    <div id="cStatus" class="small"></div>
  </div>`;
}
function casosEstimar(){
  const el = $("#cEst"), c = gen.casos; if (!el || !c) return;
  if (!c.sel) { el.innerHTML = `<span style="color:var(--bad)">No encuentro el texto en este dispositivo. Vuelve a agregar la fuente.</span>`; return; }
  const chars = c.sel.pages.reduce((x, p) => x + p.length, 0), n = casosTotal(c);
  if (chars > MAX_AI_CHARS) { el.innerHTML = `<span style="color:var(--bad)">Es demasiado texto para una sola vez. Elige un tema del índice.</span>`; return; }
  const k = Math.max(1, Math.ceil(n / CASOS_TANDA));
  el.textContent = `${n} caso${n === 1 ? "" : "s"}${k > 1 ? ` en ${k} tandas de hasta ${CASOS_TANDA}` : ""} · costo aprox. ${aiEstimateLine(chars * (1 + 0.1 * (k - 1)), {outTokens: n * 1000 + 3000 * k})} (${aiCobro()}).`;
}
function bindCasos(){
  const box = $("#casosBox"); if (!box) return;
  const c = gen.casos, refrescar = () => renderAiTab();
  box.querySelectorAll("[data-cmas]").forEach(b => b.onclick = () => { const k = b.dataset.cmas; c.cant[k] = Math.min(CASOS_MAX_TIPO, (c.cant[k] || 0) + 1); refrescar(); });
  box.querySelectorAll("[data-ccant]").forEach(i => i.onchange = () => { c.cant[i.dataset.ccant] = Math.max(0, Math.min(CASOS_MAX_TIPO, Math.round(+i.value) || 0)); refrescar(); });
  box.querySelectorAll("[data-cmenos]").forEach(b => b.onclick = () => { const k = b.dataset.cmenos; c.cant[k] = Math.max(0, (c.cant[k] || 0) - 1); refrescar(); });
  box.querySelectorAll("[data-cparte]").forEach(b => b.onclick = () => { const p = c.partes[+b.dataset.cparte]; c.partesOn.has(p) ? c.partesOn.delete(p) : c.partesOn.add(p); b.classList.toggle("on"); });
  box.querySelectorAll("[data-lv]").forEach(x => x.onclick = () => { gen.level = x.dataset.lv; box.querySelectorAll("[data-lv]").forEach(y => y.classList.toggle("on", y === x)); $("#cNivel").innerHTML = nivelTxt(gen.level); });
  $("#cTema").onchange = e => { const v = e.target.value; gen.tema = v === "" ? null : +v; gen.manual = null; const x = temaActual();
    gen.topic = x ? x.title : ""; if (x) gen.rdPage = x.from; gen.casos = null; renderGen(); };
  $("#cMas").ontoggle = () => { gen.casosMas = $("#cMas").open; };
  // Estilo de examen (reconstrucciones.js): imitar la forma y, si se quiere, el reparto por tipo de pregunta.
  box.querySelectorAll("[data-cest]").forEach(b => b.onclick = () => { gen.estilo = b.dataset.cest || null; refrescar(); });
  $("#cRepartir") && ($("#cRepartir").onclick = () => { const r = rcRepartirClases(gen.estilo, c.tipos, casosTotal(c));
    if (!r) return toast("Ese examen no tiene preguntas de los tipos de este documento");
    c.tipos.forEach(x => { c.cant[x.k] = Math.min(CASOS_MAX_TIPO, r[x.k] || 0); }); refrescar(); });
  $("#gLang").onchange = () => { gen.lang = $("#gLang").value; };
  $("#gLabel").oninput = () => { gen.label = $("#gLabel").value; };
  $("#gInstr").oninput = () => { gen.instr = $("#gInstr").value; };
  box.querySelectorAll("[data-tpl]").forEach(x => x.onclick = () => { const t = S.tpls[+x.dataset.tpl];
    Object.assign(gen, JSON.parse(JSON.stringify({level: t.level || gen.level, lang: t.lang || gen.lang, instr: t.instr || "", label: t.label || ""})));
    if (t.casos && t.fam === c.fam) Object.keys(c.cant).forEach(k => { if (t.casos[k] != null) c.cant[k] = t.casos[k]; });
    refrescar(); toast(`Plantilla «${t.name}» aplicada`); });
  $("#gSaveTpl").onclick = () => {
    const name = prompt("Nombre de la plantilla", gen.label || "Mi plantilla"); if (!name || !name.trim()) return;
    S.tpls = (S.tpls || []).filter(t => t.name !== name.trim());
    S.tpls.push(JSON.parse(JSON.stringify({name: name.trim(), fam: c.fam, casos: c.cant, level: gen.level, lang: gen.lang, instr: gen.instr, label: gen.label})));
    save(); refrescar(); toast("Plantilla guardada ✓");
  };
  $("#gDelTpl") && ($("#gDelTpl").onclick = () => { if (confirm("¿Borrar todas tus plantillas?")) { S.tpls = []; save(); refrescar(); } });
  $("#cGo").onclick = runCasos;
  casosEstimar();
}
// Lo que se le pide a la IA: cuántos casos de cada clase, qué partes cubrir, dificultad, idioma e instrucciones.
function casosAsk(c, cant, hechos){
  cant = cant || c.cant;
  const lv = LEVELS.find(l => l[0] === gen.level) || LEVELS[1], t = temaActual();
  const partes = c.partes.filter(p => c.partesOn.has(p));
  return [
    `Documento: ${DESIGNS[estDiseno(cur())] || "documento"}.`,
    t ? `Tema: ${t.title}. Pregunta solo sobre este tema.` : "Tema: el contenido de las páginas entregadas.",
    "Genera solo casos (deja \"fichas\" vacío). Cantidad por clase; en \"clase\" pon la clave indicada:",
    ...c.tipos.filter(x => cant[x.k] > 0).map(x => `- ${cant[x.k]} de clase "${x.k}" (qtype "${x.qtype}"): ${x.pide}.`),
    hechos && hechos.length ? `Ya creaste casos sobre estos temas; no los repitas y busca otros datos del documento: ${hechos.slice(-30).join("; ")}.` : "",
    partes.length && partes.length < c.partes.length ? `Reparte los casos entre estas partes del documento: ${partes.join("; ")}.` : "",
    `Dificultad: ${lv[1]} (${lv[2]}).`,
    gen.lang === "en" ? "Idioma: escribe todo en inglés." : "Idioma: escribe en español neutro y conserva los términos técnicos del documento tal como aparecen.",
    gen.estilo ? rcEstiloLinea(gen.estilo) : "",
    gen.instr.trim() ? `Instrucciones del médico: ${gen.instr.trim()}` : ""
  ].filter(Boolean).join("\n") + focusLine();
}
async function runCasos(){
  if (genBusy) return;
  const st = $("#cStatus"), s = cur(), c = gen.casos;
  if (!getKey()) { toast("Primero guarda tu clave de API en Fuentes."); return irAClave(); }
  if (!c || !c.sel) return st.innerHTML = `<span style="color:var(--bad)">No encuentro el texto en este dispositivo. Vuelve a agregar la fuente.</span>`;
  const chars = c.sel.pages.reduce((x, p) => x + p.length, 0);
  if (chars < 200) return st.innerHTML = `<span style="color:var(--bad)">Esas páginas no tienen texto que se pueda leer.</span>`;
  if (chars > MAX_AI_CHARS) return st.innerHTML = `<span style="color:var(--bad)">Demasiado texto: elige un tema del índice.</span>`;
  if (!casosTotal(c)) return st.innerHTML = `<span style="color:var(--bad)">Pide al menos un caso.</span>`;
  if (casosTotal(c) > CASOS_MAX) return st.innerHTML = `<span style="color:var(--bad)">Máximo ${CASOS_MAX} casos por vez.</span>`;
  genBusy = true; $("#cGo").disabled = true;
  const tandas = casosTandas(c), total = casosTotal(c), hechos = [];
  let creados = [], fallo = null, detener = false;
  const progreso = i => {
    st.innerHTML = `<span class="spin"></span> ${tandas.length > 1 ? `Tanda ${i + 1} de ${tandas.length} · ` : ""}Claude está leyendo las ${pagesLabel(c.sel)} y redactando ${tandas.length > 1 ? "esta tanda" : "los casos"}. ${creados.length ? `Ya van ${creados.length} de ${total}. ` : ""}No cierres la app.${tandas.length > 1 && i + 1 < tandas.length ? ` <button class="linkbtn" id="cParar">Detener después de esta tanda</button>` : ""}`;
    const b = $("#cParar"); if (b) b.onclick = () => { detener = true; b.replaceWith(document.createTextNode("Se detendrá al terminar esta tanda.")); };
  };
  for (let i = 0; i < tandas.length && !detener; i++) {
    progreso(i);
    try {
      const nuevos = await aiGenerate(c.sel, s.title, casosAsk(c, tandas[i], hechos));
      nuevos.forEach(x => { x.level = gen.level; hechos.push(x.topic); }); // el nivel elegido viaja con cada caso hasta guardarlo
      creados = creados.concat(nuevos);
      if (tandas.length > 1) { cands = creados; renderReview(); }   // lo ya creado se ve y queda a salvo aunque falle la siguiente
    } catch(err) { fallo = err; break; }
  }
  cands = creados;
  if (fallo) st.innerHTML = `<span style="color:var(--bad)">${esc(fallo.userMsg || ("No se pudo generar: " + (fallo.message || fallo)))}</span>${creados.length ? ` Se conservan los ${creados.length} casos de las tandas anteriores.` : ""} · <button class="linkbtn" data-go="guide">ver soluciones</button>`;
  else if (!creados.length) st.innerHTML = `<span style="color:var(--warn)">La IA no encontró suficiente información para esos casos en este tema.</span>`;
  else st.innerHTML = detener && creados.length < total ? `Detenido: ${creados.length} de ${total} casos.` : "";
  genBusy = false; const b = $("#cGo"); if (b) b.disabled = false;
  renderReview();
  if (cands && cands.length) $("#reviewBox").scrollIntoView({behavior: "smooth", block: "start"});
}
