// ===================================================================
// BIBLIOTECA DE FUENTES
// ===================================================================
const KEY_API = "medipulse_api_key";
let memKey = "";   // respaldo en memoria cuando el navegador no deja guardar
function getKeyClaude(){ try { return localStorage.getItem(KEY_API) || memKey; } catch(e) { return memKey; } }
// Clave del proveedor de IA en uso (Claude o Gemini, ver gemini.js): con ella la app sabe si hay IA disponible.
function getKey(){ return claveActiva(); }
function setKey(k){ memKey = k || ""; try { k ? localStorage.setItem(KEY_API, k) : localStorage.removeItem(KEY_API); } catch(e) {} }
// Este archivo es el único que agrega o quita fuentes de S.sources; los demás usan estas dos funciones.
const agregarFuente = s => { S.sources.push(s); return s; };
const quitarFuente = id => { S.sources = S.sources.filter(x => x.id !== id); };
const pubmed = t => "https://pubmed.ncbi.nlm.nih.gov/?term=" + encodeURIComponent(t);

function srcInfo(id){
  if (!id) return null;
  if (SRC_BY_ID[id]) {
    const b = Object.assign({builtin:true}, SRC_BY_ID[id]), c = S.check[id];
    if (c && c.adopted && c.latest && c.latest.t) Object.assign(b, {t: c.latest.t, r: [c.latest.org, c.latest.y||""].filter(Boolean).join(", ") || b.r, adopted: true});
    return b;
  }
  const s = S.sources.find(x=>x.id===id);
  return s ? {builtin:false, id:s.id, t:s.title, kind:s.kind||"pdf", apunte:s.apunte} : null;
}
// Cita textual de la fuente (contenido incluido verificado): dónde está y qué dice, para comparar.
function citaHtml(item){
  if (!Array.isArray(item.cita) || !item.cita.length) return "";
  const v = item.verificado ? ` · verificado el ${esc(item.verificado)}` : "";
  const s = SRC_BY_ID[item.src], deQue = !s ? "del documento" : s.k === "guideline" ? "de la guía" : s.k === "book" ? "del libro" : "del documento";
  return `<details class="cita"><summary>📍 Ver la cita textual ${deQue}${v}</summary>${item.cita.map(c => `<div class="cita-i"><b>${esc(c.donde)}</b><blockquote>“${esc(c.texto)}”</blockquote></div>`).join("")}</details>`;
}
// «Ver en el PDF» de una cita: un solo escuchador (sin onclick en línea, que la CSP bloquea).
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-openpdf]"); if (b) openPdf(b.dataset.openpdf, +b.dataset.pg || 1); });
function srcLine(item){
  // Versión editada por el usuario: se dice, y debajo va la fuente del caso original.
  if (item.editada) return `<div class="srcline">✏️ <span>Versión editada por ti${item.ia ? " con ayuda de la IA" : ""}, basada en ${item.externa ? "una pregunta importada" : item.src && srcInfo(item.src) && srcInfo(item.src).builtin ? "un caso del banco de MediPulse" : "un caso"}. MediPulse no revisa los cambios; la responsabilidad es de quien los hizo.</span></div>` + srcLine(Object.assign({}, item, {editada: false, ia: false, manual: item.src ? item.manual : false}));
  const s = srcInfo(item.src);
  if (!s && item.externa) return `<div class="srcline">📥 <span>Material aportado por el usuario${item.fuenteTxt ? ` · fuente indicada: ${esc(item.fuenteTxt)}` : ""}${item.edited ? " · corregido por ti" : ""}. MediPulse no revisa ni audita este contenido; la responsabilidad es de quien lo aportó.</span></div>`;
  if (!s) return item.manual || item.propia ? `<div class="srcline">✍️ <span>Elaboración propia${item.edited ? " · corregido por ti" : ""}: no verificada por MediPulse; la responsabilidad del contenido es de quien la creó.</span></div>` : "";
  const st = srcState(item.src);
  const warn = msg => `<div class="srcline" style="color:var(--warn)">⚠ <span>${msg}</span></div>`;
  const upd = (item.updated ? " · ✓ actualizado a la versión nueva con IA, verifícalo" : "") + (item.edited ? " · ✏️ corregido por ti" : "");
  const marca = typeof tieneMarca === "function" && tieneMarca(item) ? warn("Este ítem tiene un signo por verificar en el PDF. Compáralo con la página y corrígelo con ✏️ Corregir.") : "";
  if (s.builtin) return `<div class="srcline">📚 <span>${esc(s.t)} — ${esc(s.r)}${upd}${s.u?` · <a href="${esc(s.u)}" target="_blank" rel="noopener">abrir la guía</a>`:s.k!=="book" && !s.norma?` · <a href="${pubmed(s.t)}" target="_blank" rel="noopener">buscar en PubMed</a>`:""}</span></div>` + citaHtml(item)
    + (st==="outdated" && !item.updated ? warn("Hay una versión más nueva de esta fuente; este dato podría haber cambiado. Revísalo en Fuentes → Vigencia.") : "") + marca;
  const how = item.ai ? " · generada con IA, verifícala" : item.auto ? " · generada automáticamente" : item.pack ? " · de un pack compartido, no revisado por MediPulse: verifícalo" : "";
  const pdf = s.kind==="pdf", where = item.pages && item.pages.length > 1 && !s.apunte && s.kind!=="text" ? ` · págs. ${item.pages.join(", ")}` : item.page ? (s.apunte ? ` · punto ${item.page}` : s.kind==="text" ? ` · parte ${item.page}` : ` · pág. ${item.page}`) : "";
  return `<div class="srcline">${pdf?"📄":s.kind==="pack"?"📦":s.apunte?"📓":"📋"} <span>${esc(s.t)}${where}${how}${upd}${pdf?` · <button class="linkbtn" data-openpdf="${esc(s.id)}" data-pg="${+(item.page||1) || 1}">abrir PDF</button>`:""}</span></div>`
    + (item.stale ? warn("Viene de la versión anterior de este PDF.") : st==="outdated" ? warn("Hay una versión más nueva de este documento.") : "") + marca;
}

// ---------- IndexedDB: guarda los PDF y su texto ----------
const idb = (()=>{
  let dbp;
  const db = () => dbp || (dbp = new Promise((res,rej)=>{
    let r; try { r = indexedDB.open("medipulse", 1); } catch(e) { dbp = null; return rej(e); }
    r.onupgradeneeded = () => r.result.createObjectStore("pdfs");
    r.onsuccess = () => res(r.result); r.onerror = () => { dbp = null; rej(r.error); };
  }));
  const mem = new Map(); let useMem = false;
  const memOp = (mode, fn) => { const s = {get: k=>({result: mem.get(k)}), put: (v,k)=>{ mem.set(k, v); return {}; }, delete: k=>{ mem.delete(k); return {}; }}; const r = fn(s); return Promise.resolve(r && r.result); };
  const tx = async (mode, fn) => {
    if (useMem) return memOp(mode, fn);
    let d; try { d = await db(); } catch(e) { useMem = true; return memOp(mode, fn); }
    return new Promise((res,rej)=>{
    const t = d.transaction("pdfs", mode), req = fn(t.objectStore("pdfs"));
    t.oncomplete = () => res(req && req.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error("Sin espacio de almacenamiento"));
  }); };
  return { get:id=>tx("readonly",s=>s.get(id)), put:(id,v)=>tx("readwrite",s=>s.put(v,id)), del:id=>tx("readwrite",s=>s.delete(id)) };
})();
const recCache = {};
const pdfBlob = r => r.blob || new Blob([r.datos], {type: "application/pdf"});
const pdfBytes = async r => new Uint8Array(r.datos ? r.datos.slice(0) : await r.blob.arrayBuffer());
async function getRec(id){ return recCache[id] || (recCache[id] = await idb.get(id)); }

async function openPdf(id, page){
  const r = await getRec(id).catch(()=>null);
  if (!r) return toast("Este PDF no está guardado en este dispositivo.");
  window.open(URL.createObjectURL(pdfBlob(r)) + "#page=" + (page||1), "_blank", "noopener");
}

// ---------- pdf.js 4 (incluido en vendor/, funciona sin internet) ----------
// Versión «legacy» de pdf.js 4.10.38: trae compatibilidad para Safari y navegadores más viejos. Es un módulo ES:
// se carga con import() y queda también en window.pdfjsLib.
let pdfjsP = null;
const PDFJS_SOURCES = [
  {lib: "vendor/pdf.min.mjs", worker: "vendor/pdf.worker.min.mjs"},
  {lib: "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/pdf.min.mjs", worker: "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/pdf.worker.min.mjs"}
];
// En la versión de un solo archivo, las librerías vienen dentro del HTML (<script type="text/plain" id="vend-…">).
const vendorUrl = id => { const el = document.getElementById(id); if (!el) return "";
  const bin = atob(el.textContent.trim()), bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], {type: "text/javascript"})); };
// Rutas absolutas: import() en un script clásico resolvería «vendor/…» desde js/.
const absUrl = u => new URL(u, document.baseURI).href;
async function cargarModuloPdf(lib, worker){
  const m = await import(lib);
  if (!m || !m.getDocument) throw new Error(lib + " (no es pdf.js)");
  m.GlobalWorkerOptions.workerSrc = worker; window.pdfjsLib = m; return m;
}
function loadPdfJs(){
  return pdfjsP || (pdfjsP = (async ()=>{
    const failed = [];
    const inl = vendorUrl("vend-pdf");
    if (inl) {
      try { return await cargarModuloPdf(inl, vendorUrl("vend-pdfw")); }
      catch(e) { failed.push("copia incluida en el archivo"); }
    }
    for (const src of PDFJS_SOURCES) {
      try { return await cargarModuloPdf(absUrl(src.lib), absUrl(src.worker)); }
      catch(e) { failed.push(src.lib + ": " + (e && e.message || e)); }
    }
    pdfjsP = null;
    console.error("No cargó el lector de PDF desde:", failed);
    throw new Error("no se pudo cargar el lector de PDF. Revisa tu conexión y recarga la página; si sigue igual, abre la app desde " + APP_URL);
  })());
}
// Sin eval para dibujar las fuentes: en pdf.js anterior a 4.2.67 un PDF manipulado podía ejecutar JavaScript
// (CVE-2024-4367). La versión 4 ya lo corrige; se deja desactivado igual, como defensa extra. Todo PDF se abre por aquí.
const PDF_OPCIONES = {isEvalSupported: false};
const abrirPdf = (lib, bytes) => lib.getDocument(Object.assign({data: bytes}, PDF_OPCIONES)).promise;
async function extractPages(buf, onProg){
  const lib = await loadPdfJs();
  const doc = await abrirPdf(lib, new Uint8Array(buf.slice(0)));
  const pages = [];
  for (let i=1; i<=doc.numPages; i++){
    const tc = await (await doc.getPage(i)).getTextContent();
    let s = ""; for (const it of tc.items) s += it.str + (it.hasEOL ? "\n" : " ");
    pages.push(s.replace(/[ \t]+/g," ").replace(/(\p{L})-\s*\n\s*(\p{Ll})/gu,"$1$2").replace(/\s*\n\s*/g,"\n").trim());
    onProg && onProg(i, doc.numPages);
  }
  // Título que trae el propio PDF (metadatos), para cuando el nombre del archivo no dice nada.
  try { const m = await doc.getMetadata(); pages.titulo = String(m && m.info && m.info.Title || "").trim(); } catch(e) {}
  // Título y año impresos en la primera página (maqueta.js).
  try { const L = await lineasDelPdf(doc, 1); pages.tituloPag = tituloDePagina(L); pages.anio = anioDePagina(L.map(l => l.t)); } catch(e) {}
  return pages;
}
// Nombre de la fuente: el título impreso en la primera página; si no se encontró, el del archivo,
// legible; si ese es genérico («download (3)», «1-s2.0-S0140…», «ae»), el de los metadatos del PDF.
function tituloFuente(archivo, meta, pagina){
  if (pagina && pagina.length >= 6) return pagina.length > 160 ? pagina.slice(0, 157).replace(/\s+\S*$/, "") + "…" : pagina;
  const n = archivo.replace(/\.pdf$/i, "").replace(/[_]+/g, " ").replace(/\s+/g, " ").trim();
  const generico = n.length < 8 || /^(doc|document|download|descarga|file|archivo|articulo|article|untitled|sin t[ií]tulo|scan)/i.test(n) || (n.match(/\d/g) || []).length > n.length / 3;
  const okMeta = meta && meta.length >= 6 && meta.length <= 200 && !/^(microsoft|untitled|document|sin t[ií]tulo)|\.(docx?|pdf|indd)$/i.test(meta);
  return generico && okMeta ? meta : n || archivo;
}

$("#pdfIn").onchange = async e => {
  const files = [...e.target.files]; e.target.value = "";
  for (const f of files) await addPdf(f, files.length===1);
  renderLib();
};
async function addPdf(f, openAfter, meta){
  const prog = $("#pdfProgress");
  try {
    prog.innerHTML = `<span class="spin"></span> Leyendo “${esc(f.name)}”…`;
    const buf = await f.arrayBuffer();
    const pages = await extractPages(buf, (i,n)=> prog.innerHTML = `<span class="spin"></span> Extrayendo texto de “${esc(f.name)}”: página ${i} de ${n}…`);
    const chars = pages.reduce((a,p)=>a+p.length, 0);
    const id = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2,5);
    // Los bytes como ArrayBuffer, no como Blob: Safari en navegación privada (y WebKit en sesiones efímeras) no deja
    // guardar un Blob en IndexedDB. Los PDF guardados antes como Blob se siguen leyendo (pdfBlob, pdfBytes).
    const rec = {datos: buf.slice(0), pages};
    await idb.put(id, rec); recCache[id] = rec;
    agregarFuente(Object.assign({id, title: tituloFuente(f.name, pages.titulo, pages.tituloPag), year: pages.anio || "", pages: pages.length, chars, added: Date.now(), recien: Date.now(), spec: "Medicina Interna"}, meta || {}));
    save(); prog.innerHTML = "";
    toast(chars < pages.length*80 ? "PDF agregado, pero casi no tiene texto (¿es escaneado o escrito a mano?)." : "PDF agregado ✓");
    if (openAfter) openSrc(id);
    return id;
  } catch(err) {
    prog.innerHTML = `<span style="color:var(--bad)">No se pudo agregar “${esc(f.name)}”: ${esc(err && err.message || err)}</span>`;
  }
}

function itemsOfSource(id){
  return [...QUESTIONS.filter(q=>q.src===id && practicable(q)).map(q=>({t:"q",id:q.id})), ...HYS.filter(h=>h.src===id).map(h=>({t:"h",id:h.id})), ...FLASH.filter(c=>c.src===id).map(c=>({t:"c",id:c.id}))];
}
function newUserItems(){
  return [...S.userQ.map(q=>({t:"q",id:q.id})), ...S.userH.map(h=>({t:"h",id:h.id})), ...S.userC.map(c=>({t:"c",id:c.id}))].filter(it=>!S.srs[it.t+it.id] && !S.hidden[it.t+it.id]);
}
function studySource(id){
  const s = srcInfo(id), items = itemsOfSource(id);
  if (!items.length) return toast("Esta fuente aún no tiene preguntas. Genera algunas primero.");
  const rank = it => { const k = it.t+it.id; return isDue(k) ? 0 : !S.srs[k] ? 1 : 2; };
  const sorted = shuffle(items).sort((a,b)=>rank(a)-rank(b)).slice(0,20);
  startSession({label:"Fuente", tag:"norm", stages:[{name: s.t.length>48 ? s.t.slice(0,48)+"…" : s.t, items: sorted}]});
}

function renderLib(){
  const docs = S.sources.slice().reverse();
  $("#myDocs").innerHTML = (docs.some(pdfCuenta) ? metaHTML() : "") + (docs.length
    ? plegable("docs", `<b>Tus documentos</b> <span class="xs muted">${docs.length}</span>`, docs.map(s=>{
        const nq = S.userQ.filter(q=>q.src===s.id).length, nc = S.userC.filter(c=>c.src===s.id).length;
        const nh = S.userH.filter(h=>h.src===s.id).length, cuanto = s.apunte ? `${s.pages} puntos` : s.kind==="text" ? `${s.pages} parte${s.pages===1?"":"s"}` : s.kind==="pack" ? "pack" : `${s.pages} págs`;
        return `<div class="srcitem"><div class="ic">${s.apunte?"📓":s.kind==="text"?"📋":s.kind==="pack"?"📦":"📄"}</div><div style="flex:1;min-width:0"><b style="word-break:break-word">${esc(s.title)}</b><div class="xs muted">${cuanto} · ${nq} caso${nq===1?"":"s"} · ${nh} ficha${nh===1?"":"s"}${nc?` · ${nc} repasos rápidos`:""}</div>${pdfCuenta(s) ? `<div style="margin-top:3px">${pdfChip(s)}</div>` : ""}</div><button class="btn" data-src="${s.id}">Abrir</button></div>`;
      }).join(""))
    : `<p class="muted small" style="margin:0">Aún no tienes documentos. Empieza con el PDF de una guía de práctica clínica o con tus apuntes de una rotación.</p>`);
  document.querySelectorAll("[data-src]").forEach(b=>b.onclick=()=>openSrc(b.dataset.src));
  renderAiBox(); renderEspCard(); renderVigCard(); renderRepCard(); renderCmpBox();
  const cnt = {}; [...BUILTIN_Q, ...BUILTIN_F, ...HY_CARDS].forEach(x=>{ if (x.src) cnt[x.src] = (cnt[x.src]||0) + 1; });
  $("#bsCount").textContent = `(${SOURCES.length})`; $("#bsChecked").textContent = SOURCES_CHECKED;
  $("#builtinSrc").innerHTML = SOURCES.slice().sort((a,b)=>b.y-a.y || (cnt[b.id]||0)-(cnt[a.id]||0)).map(s=>`
    <div class="srcitem"><div class="ic">${s.k==="book"?"📕":s.k==="article"?"📰":"📋"}</div>
      <div style="flex:1;min-width:0"><div class="small"><b>${esc(s.t)}</b></div><div class="xs muted">${esc(s.r)} · ${cnt[s.id]||0} ítems${s.k!=="book" && !s.norma?` · <a class="linkbtn" href="${pubmed(s.t)}" target="_blank" rel="noopener">PubMed</a>`:""}</div>${s.v?`<div class="xs" style="color:var(--warn);margin-top:2px">${esc(s.v)}</div>`:""}</div>
      <button class="btn" data-bsrc="${s.id}">Estudiar</button></div>`).join("");
  document.querySelectorAll("[data-bsrc]").forEach(b=>b.onclick=()=>studySource(b.dataset.bsrc));
}

// ---------- consenso: una sola sesión para varios artículos del mismo tema ----------
const CMP_MAX_DOCS = 3, CMP_MAX_PAGINAS = 60, CMP_GUIA_MAX = 16;
let cmpSel = [];
const cmpPaginas = s => s.pages || 0;
const cmpEsGuiaLarga = s => estTipoAuto(s) === "guia" && cmpPaginas(s) > CMP_GUIA_MAX;
const cmpElegible = s => s.kind!=="pack" && !s.consenso;
const cmpTotal = () => cmpSel.reduce((a, id) => { const s = S.sources.find(x => x.id === id); return a + (s ? cmpPaginas(s) : 0); }, 0);
function renderCmpBox(){
  const box = $("#cmpBox"); if (!box) return;
  const docs = S.sources.filter(cmpElegible);
  if (docs.length < 2) { box.innerHTML = ""; return; }
  cmpSel = cmpSel.filter(id => docs.some(s => s.id === id));
  const total = cmpTotal(), guias = cmpSel.map(id => docs.find(s => s.id === id)).filter(cmpEsGuiaLarga);
  const puedeSesion = cmpSel.length >= 2 && cmpSel.length <= CMP_MAX_DOCS && total <= CMP_MAX_PAGINAS && !guias.length;
  box.innerHTML = plegable("cmp", `<b>🔀 Varios documentos, un mismo tema</b>`, `
    <p class="xs muted" style="margin:0">Marca hasta ${CMP_MAX_DOCS} artículos (máx. ${CMP_MAX_PAGINAS} págs.) y genera una sesión que compara lo que dicen. Las guías largas (>${CMP_GUIA_MAX} págs.) se estudian mejor solas.</p>
    <div class="stack" style="gap:4px;margin-top:8px">${docs.map(s => { const larga = cmpEsGuiaLarga(s), marcado = cmpSel.includes(s.id);
      return `<label class="row check" style="opacity:${larga?.5:1}"><input type="checkbox" data-cmp="${esc(s.id)}" ${marcado?"checked":""} ${larga?"disabled":""}>
        <span class="small">${esc(s.title)} <span class="xs muted">· ${cmpPaginas(s)} págs${larga?" · larga":""}</span></span></label>`; }).join("")}</div>
    <p class="xs muted" style="margin:6px 0 0">${cmpSel.length}/${CMP_MAX_DOCS} docs · ${total}/${CMP_MAX_PAGINAS} págs</p>
    <div class="row" style="margin-top:8px">
      <button class="btn sm" id="cmpGo" ${puedeSesion?"":"disabled"}>🔀 Sesión conjunta</button>
      <button class="btn sm ghost" id="cmpPrompt" ${cmpSel.length?"":"disabled"}>📝 Prompt para tu IA</button>
    </div>
    <div id="cmpOut"></div>`);
  box.querySelectorAll("[data-cmp]").forEach(c => c.onchange = () => {
    const id = c.dataset.cmp;
    if (c.checked) { if (cmpSel.length >= CMP_MAX_DOCS) { c.checked = false; return toast(`Máx. ${CMP_MAX_DOCS}.`); } cmpSel.push(id); }
    else cmpSel = cmpSel.filter(x => x !== id);
    renderCmpBox();
  });
  $("#cmpGo") && ($("#cmpGo").onclick = cmpCrearSesion);
  $("#cmpPrompt") && ($("#cmpPrompt").onclick = cmpMostrarPrompt);
}
async function cmpCrearSesion(){
  const docs = cmpSel.map(id => S.sources.find(x => x.id === id)).filter(Boolean);
  if (docs.length < 2) return;
  const bt = $("#cmpGo"); bt.disabled = true; bt.innerHTML = `<span class="spin"></span>`;
  try {
    const pages = [];
    for (const s of docs) {
      const rec = await getRec(s.id).catch(() => null);
      pages.push(`=== INICIO: ${s.title} ===`);
      (rec && rec.pages ? rec.pages : []).forEach(p => pages.push(p));
      pages.push(`=== FIN: ${s.title} ===`);
    }
    const id = "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    const rec = {blob: null, pages}, chars = pages.reduce((a, p) => a + p.length, 0);
    await idb.put(id, rec); recCache[id] = rec;
    const titulo = "Consenso: " + docs.map(s => s.title).join(" + ");
    agregarFuente({id, title: titulo.length > 120 ? titulo.slice(0, 117) + "…" : titulo, pages: pages.length, chars, added: Date.now(), recien: Date.now(), spec: docs[0].spec || "Medicina Interna", kind: "text", consenso: true});
    save(); cmpSel = []; toast("Sesión creada ✓"); openSrc(id);
  } catch(e) { toast("No se pudo crear: " + (e.message || e)); bt.disabled = false; bt.innerHTML = "🔀 Sesión conjunta"; }
}
function cmpMostrarPrompt(){
  const docs = cmpSel.map(id => S.sources.find(x => x.id === id)).filter(Boolean);
  if (!docs.length) return;
  const lista = docs.map((s, i) => `${i+1}. ${s.title}`).join("\n");
  const texto = `Preparo el examen de residencia. Analiza estos documentos sobre el mismo tema:\n${lista}\n\nEntrégame UN SOLO documento (PDF si puedes) con: 1) Identificación de cada uno (título, autor/sociedad, año). 2) Qué cambió frente a una versión anterior. 3) Coincidencias entre todos. 4) Diferencias, con cita y página de cada uno. 5) Recomendaciones fuertes/alta evidencia (según su propia escala: COR/LOE, GRADE, NICE…), con cita y página. 6) Recomendaciones débiles, condicionales o que hacen daño sin matices, con cita y página. 7) Cifras y umbrales duros (dosis, cortes, tiempos), con cita y página. 8) Qué debe actualizar quien ya conocía el tema.\n\nQue el resultado sea un PDF que pueda volver a subir a mi app de estudio.`;
  $("#cmpOut").innerHTML = `<div class="stack" style="margin-top:8px"><textarea id="cmpPromptTxt" rows="10" readonly style="font-size:12px">${esc(texto)}</textarea>
    <div class="row"><button class="btn sm" id="cmpCopiar">📋 Copiar</button></div>
    <p class="xs muted" style="margin:0">Pégalo en tu IA con los documentos. El PDF que te dé, súbelo con «📋 Pegar texto».</p></div>`;
  $("#cmpCopiar").onclick = () => { try { navigator.clipboard.writeText(texto).then(() => toast("Prompt copiado ✓"), () => toast("No se pudo copiar")); } catch(e) { toast("No se pudo copiar"); } };
}

function renderAiBox(){
  const kc = getKeyClaude(), kg = getKeyGemini(), prov = proveedor();
  $("#aiEstado") && ($("#aiEstado").textContent = kc || kg ? `· clave guardada (usa ${nombreProveedor()})` : "· sin clave");
  const guardada = (ids, quitar) => `<p class="small" style="margin:0">✓ Clave guardada en este dispositivo (termina en …${esc((ids === "g" ? kg : kc).slice(-4))}).</p>
       <div class="row" style="margin-top:6px"><button class="btn ghost sm" id="${quitar}" style="color:var(--bad)">Quitar clave</button></div>`;
  $("#aiBox").innerHTML = `${kc || kg ? "" : `<p class="small" style="margin:0 0 10px">Sin IA puedes leer tus PDF, crear fichas a mano y ver las recomendaciones de la guía: gratis y sin internet. Con una clave de Claude o de Gemini, la app además genera <b>fichas y casos clínicos tipo examen</b>.</p>`}
    ${kc || kg ? `<div class="xs muted">Usar</div><div class="chips" id="aiProv" style="margin-bottom:10px">${[["claude", "Claude", kc], ["gemini", "Gemini", kg]].map(([k, n, tiene]) =>
      `<button class="chip2${prov === k ? " on" : ""}" data-prov="${k}" aria-pressed="${prov === k}" ${tiene ? "" : "disabled"} title="${tiene ? "" : "Guarda primero su clave"}">${n}${tiene ? "" : " (sin clave)"}</button>`).join("")}</div>` : ""}
    <div class="stack" style="gap:10px"><b class="small">Claude (Anthropic)</b>
      ${kc ? guardada("c", "keyDel") : `<label class="fld">Clave de API de Anthropic<input type="password" id="keyIn" placeholder="sk-ant-…" autocomplete="off"></label>
        <div class="row"><button class="btn primary" id="keySave">Guardar clave</button></div>
        <p class="xs muted" style="margin:0">Se guarda solo en este navegador y solo se envía a la API de Anthropic. Se paga aparte de Claude Pro/Max, por uso. Antes de cada acción la app muestra cuánto costará, aproximadamente.</p>`}</div>
    <div class="stack" style="gap:10px;margin-top:18px"><b class="small">Gemini (Google)</b>
      ${kg ? guardada("g", "gKeyDel") : `<label class="fld">Clave de API de Gemini<input type="password" id="gKeyIn" placeholder="Pega tu clave de Gemini" autocomplete="off"></label>
        <div class="row"><button class="btn primary" id="gKeySave">Guardar clave</button></div>
        <p class="xs muted" style="margin:0">Se guarda solo en este navegador y solo se envía a Google al usar la IA. La versión gratuita tiene límites de uso: si se llenan o el servicio se cae, la app te lo avisa y puedes cambiar a Claude. No incluye la revisión de vigencia de guías, que usa la búsqueda web de Claude.</p>`}</div>
    ${kc || kg ? `<div style="margin-top:14px">${aiLevelHTML()}</div>` : ""}
    <div class="row" style="margin-top:10px"><button class="btn sm" data-go="guide">📖 ${kc || kg ? "Guía y solución de problemas" : "¿No tienes clave? Guía paso a paso"}</button></div>`;
  const guardar = msg => { renderAiBox(); toast(CAN_STORE ? msg : "Clave lista para esta sesión. En la vista previa no se guarda al cerrar."); };
  $("#keySave") && ($("#keySave").onclick = ()=>{ const v = $("#keyIn").value.trim(); if (!/^sk-ant-/.test(v)) return toast("La clave debe empezar con sk-ant-"); setKey(v); guardar("Clave guardada ✓"); });
  $("#gKeySave") && ($("#gKeySave").onclick = ()=>{ const v = $("#gKeyIn").value.trim(); if (v.length < 20 || /\s/.test(v)) return toast("Pega la clave de Gemini completa, sin espacios");
    setKeyGemini(v); if (!getKeyClaude()) elegirProveedor("gemini"); guardar("Clave de Gemini guardada ✓"); });
  $("#keyDel") && ($("#keyDel").onclick = ()=>{ if (confirm("¿Quitar la clave de Claude de este dispositivo?")) { setKey(""); renderAiBox(); } });
  $("#gKeyDel") && ($("#gKeyDel").onclick = ()=>{ if (confirm("¿Quitar la clave de Gemini de este dispositivo?")) { setKeyGemini(""); renderAiBox(); } });
  document.querySelectorAll("[data-prov]").forEach(b => b.onclick = () => { elegirProveedor(b.dataset.prov); renderAiBox(); toast("La IA usará " + nombreProveedor()); });
  bindAiLevel(renderAiBox);
}


// Lleva a Fuentes con la clave de API a la vista (la tarjeta de IA va plegada y se abre sola).
function irAClave(){
  go("lib"); if ($("#aiDet")) $("#aiDet").open = true;
  const k = $("#keyIn") || $("#aiBox"); if (!k) return;
  k.scrollIntoView({behavior: "smooth", block: "center"}); $("#keyIn") && $("#keyIn").focus({preventScroll: true});
}
function renderGuide(){
  $("#gdToKey").onclick = irAClave;
}
