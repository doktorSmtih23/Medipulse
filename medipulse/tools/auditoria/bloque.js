// Arma el siguiente bloque de auditoría, primero con las fuentes que solo se leyeron en resumen, hasta el tamaño
// pedido (100 por defecto). Las de sin-documento.json esperan a que llegue el PDF completo.
// Uso: node tools/auditoria/bloque.js [tamaño]           lista las fuentes y los ids del bloque
//      node tools/auditoria/bloque.js faltan             fuentes sin documento, en Markdown, para pedirlas
//      node tools/auditoria/bloque.js tema <texto>       lo que ya se pregunta de un tema (con pendientes): leerlo antes de escribir
//      node tools/auditoria/bloque.js ciego <id ...>     solo enunciado y opciones, para resolver sin ver la clave
//      node tools/auditoria/bloque.js ver <id ...>       imprime los casos con clave y explicaciones
//      node tools/auditoria/bloque.js avisos <id ...>    opciones con palabras que suelen delatar; se miran a mano
//      node tools/auditoria/bloque.js cerrar <n> <id ...> pasa los ids de por-auditar.json (o casos nuevos con «lote») al bloque n
//                                                     y actualiza la lista que usa la app (data/auditados.js)
//      node tools/auditoria/bloque.js app                 solo vuelve a generar data/auditados.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const { ROOT, casos } = require("./comun.js");

const todos = casos();
const [modo, ...resto] = process.argv.slice(2);

// La app no lee tools/: se le deja la lista en data/auditados.js (una prueba comprueba que coincidan).
function escribirApp(hechos){
  const ids = Object.values(hechos.bloques).flat();
  fs.writeFileSync(path.join(ROOT, "data", "auditados.js"),
    "// Generado por tools/auditoria/bloque.js a partir de tools/auditoria/auditados.json. No editar a mano.\n" +
    "// Casos contrastados uno a uno con su fuente: por defecto la app solo pone a practicar estos.\n" +
    `const MP_AUDITADOS = ${JSON.stringify(ids)};\n`);
}

if (modo === "tema") {
  const { temasDe } = require("../../js/temas.js");
  const plano = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(), busca = plano(resto.join(" "));
  const hay = todos.filter(q => busca && plano([q.topic, ...temasDe(q), q.options[q.correct]].join(" ")).includes(busca));
  for (const q of hay) console.log(`${q.id}${q.estado === "pendiente" ? " (pendiente)" : ""} · ${q.topic}\n    → ${q.options[q.correct]}`);
  console.log(`\n${hay.length} casos.`);
} else if (modo === "ciego") {
  for (const q of todos.filter(q => resto.includes(String(q.id)))) {
    console.log(`\n## ${q.id} ${q.src}\n${q.vignette.replace(/<[^>]+>/g, "")}`);
    q.options.forEach((o, i) => console.log(`  ${"ABCD"[i]} ${o}`));
  }
} else if (modo === "ver") {
  for (const q of todos.filter(q => resto.includes(String(q.id)))) {
    console.log(`\n## ${q.id} [${q.tipo}] ${q.src}\n${q.vignette}`);
    q.options.forEach((o, i) => console.log(` ${i === q.correct ? "*" : " "}${"ABCD"[i]} ${o} || ${(q.porOpcion || [])[i] || ""}`));
    console.log(`W: ${q.whyCorrect}\nP: ${q.pearl}\nT: ${q.trap}`);
    for (const c of q.cita || []) console.log(`C: ${c.texto}`);
  }
} else if (modo === "avisos") {
  const delata = /(^|\s)(solo|sola|solos|ya|sin|único|única|siempre|nunca|porque|pues|del todo|desde el inicio)(\s|$|,)/i;
  for (const q of todos.filter(q => resto.includes(String(q.id))))
    q.options.forEach((o, i) => { if (delata.test(o)) console.log(`${q.id} ${"ABCD"[i]}${i === q.correct ? "*" : " "} ${o}`); });
} else if (modo === "app") {
  escribirApp(JSON.parse(fs.readFileSync(path.join(__dirname, "auditados.json"), "utf8")));
  console.log("data/auditados.js actualizado.");
} else if (modo === "cerrar") {
  const [bloque, ...ids] = resto;
  const leer = f => JSON.parse(fs.readFileSync(path.join(__dirname, f), "utf8"));
  const escribir = (f, x) => fs.writeFileSync(path.join(__dirname, f), JSON.stringify(x) + "\n");
  const cola = leer("por-auditar.json"), hechos = leer("auditados.json");
  // Un caso nuevo (con «lote») nunca estuvo en la cola: entra directo si todavía no está en otro bloque.
  const yaHechos = new Set(Object.values(hechos.bloques).flat());
  const nuevo = id => todos.some(q => String(q.id) === id && q.lote && q.estado !== "pendiente") && !yaHechos.has(id);
  const fuera = ids.filter(id => !cola.ids.includes(id) && !nuevo(id));
  if (!bloque || !ids.length || fuera.length) {
    console.error("Uso: cerrar <n> <id ...>; no están en la cola ni son casos nuevos con lote: " + (fuera.join(" ") || "—"));
    process.exit(1);
  }
  cola.ids = cola.ids.filter(id => !ids.includes(id));
  hechos.bloques[bloque] = [...(hechos.bloques[bloque] || []), ...ids];
  escribir("por-auditar.json", cola);
  escribir("auditados.json", hechos);
  escribirApp(hechos);
  require("../trazabilidad.js").escribir();
  console.log(`Bloque ${bloque}: ${hechos.bloques[bloque].length} casos. Quedan ${cola.ids.length}.`);
} else {
  const contexto = {};
  vm.createContext(contexto);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "data", "fuentes.js"), "utf8") + "\n;this.S = SOURCES", contexto);
  const fuentes = Object.fromEntries(contexto.S.map(s => [s.id, s]));
  const cola = new Set(require("./por-auditar.json").ids);
  const sinDocumento = new Set(require("./sin-documento.json"));
  const porFuente = {};
  for (const q of todos) if (cola.has(String(q.id))) (porFuente[q.src] = porFuente[q.src] || []).push(q.id);
  // Con un mes de margen: no tiene sentido pedir ni reescribir sobre un documento que sale de los 5 años al
  // cambiar el año. Las leyes y resoluciones vigentes (res…) son la excepción de la regla.
  const minimo = new Date(Date.now() + 30 * 864e5).getFullYear() - 5;
  const vencida = src => !/^res\d/.test(src) && Number(fuentes[src].y) < minimo;
  if (modo === "faltan") {
    const pendientes = Object.entries(porFuente).filter(([src]) => sinDocumento.has(src)).sort((a, b) => b[1].length - a[1].length);
    const tabla = filas => {
      console.log("| Casos | Documento | Enlace |\n|---|---|---|");
      for (const [src, ids] of filas) {
        const f = fuentes[src], texto = `${f.r || ""} ${f.u || ""}`;
        const doi = (texto.match(/10\.\d{4,}\/[^\s·,;]+/) || [])[0], pmid = (texto.match(/PMID:? ?(\d{6,})/) || [])[1];
        const enlace = doi ? `https://doi.org/${doi.replace(/\.$/, "")}` : pmid ? `https://pubmed.ncbi.nlm.nih.gov/${pmid}/` : f.u || f.r;
        console.log(`| ${ids.length} | ${f.t} (${f.y}) | ${enlace} |`);
      }
    };
    tabla(pendientes.filter(([src]) => Number(fuentes[src].y) >= minimo));
    const viejas = pendientes.filter(([src]) => Number(fuentes[src].y) < minimo);
    if (viejas.length) {
      console.log(`\n## No pedir: anteriores a ${minimo}, hay que cambiarles la fuente\n`);
      tabla(viejas);
    }
    process.exit(0);
  }
  for (const src of sinDocumento) delete porFuente[src];
  const cambiar = Object.keys(porFuente).filter(vencida);
  const sinFuenteVigente = cambiar.reduce((n, src) => n + porFuente[src].length, 0);
  for (const src of cambiar) delete porFuente[src];
  const orden = Object.entries(porFuente).sort((a, b) =>
    (fuentes[b[0]].soloResumen ? 1 : 0) - (fuentes[a[0]].soloResumen ? 1 : 0) || b[1].length - a[1].length);
  const meta = Number(modo) || 100;
  let n = 0;
  for (const [src, todas] of orden) {
    if (n >= meta) break;
    const ids = todas.slice(0, meta - n);
    n += ids.length;
    const f = fuentes[src];
    console.log(`${src} (${f.y})${f.soloResumen ? " [solo resumen]" : ""} · ${ids.length} casos\n  ${f.t}${f.u ? "\n  " + f.u : ""}\n  ${ids.join(" ")}`);
  }
  console.log(`\nBloque: ${n} casos. Quedan por auditar en total: ${cola.size}.`);
  if (sinFuenteVigente) console.log(`Fuera del bloque: ${sinFuenteVigente} casos con fuente anterior a ${minimo} (${cambiar.join(", ")}). Primero hay que cambiarles la fuente.`);
}
