// Registro de lo publicado en los lotes diarios, agrupado por tema: qué día salió, con qué enfoque, qué preguntó y
// cuál era la respuesta. Antes de repetir un tema se lee su bloque para preguntar desde otro lado.
// Uso: node tools/trazabilidad.js   escribe docs/TRAZABILIDAD_LOTES.md (lo hace solo «bloque.js cerrar»).
const fs = require("fs"), path = require("path");
const { ROOT, casos } = require("./auditoria/comun.js");
const { TEMAS_RE, temasDe } = require("../js/temas.js");

const ARCHIVO = path.join(ROOT, "..", "docs", "TRAZABILIDAD_LOTES.md");
const ENFOQUE = { conducta: "Conducta", diagnostico: "Diagnóstico", datos: "Datos duros" };
const celda = t => String(t).replace(/<[^>]+>/g, "").replace(/\|/g, "\\|").trim();
const numero = id => Number(String(id).replace(/\D/g, ""));

function generar(){
  const lote = casos().filter(q => q.lote && q.estado !== "pendiente")
    .sort((a, b) => a.lote.localeCompare(b.lote) || String(a.id).localeCompare(String(b.id)) || numero(a.id) - numero(b.id));
  const conTema = lote.map(q => ({ q, t: temasDe(q) }));
  const grupos = TEMAS_RE.map(({ area, tema }) => ({ titulo: `${area} · ${tema}`, filas: conTema.filter(x => x.t.includes(tema)) }))
    .concat({ titulo: "Sin tema de la lista prioritaria", filas: conTema.filter(x => !x.t.length) })
    .filter(g => g.filas.length);
  const cuenta = k => lote.filter(q => q.tipo === k).length;
  const out = [
    "# Trazabilidad de los lotes diarios", "",
    "<!-- Generado por medipulse/tools/trazabilidad.js. No editar a mano. -->", "",
    "Cada pregunta nueva publicada, agrupada por tema. Al repetir un tema se lee su bloque y se pregunta con otro",
    "enfoque u otro aspecto, en la medida en que el tema lo permita. Un caso que toca dos temas sale en los dos.", "",
    `**${lote.length} preguntas** · ${cuenta("conducta")} de conducta · ${cuenta("diagnostico")} de diagnóstico · ${cuenta("datos")} de datos duros · ${grupos.filter(g => !g.titulo.startsWith("Sin tema")).length} temas de ${TEMAS_RE.length}.`
  ];
  for (const g of grupos) {
    out.push("", `## ${g.titulo}`, "", "| Lote | Caso | Enfoque | Qué preguntó | Respuesta correcta | Fuente |", "|---|---|---|---|---|---|");
    for (const { q } of g.filas)
      out.push(`| ${q.lote} | ${q.id} | ${ENFOQUE[q.tipo]} | ${celda(q.topic.split("·").slice(1).join("·") || q.topic)} | ${celda(q.options[q.correct])} | ${q.src} |`);
  }
  return out.join("\n") + "\n";
}

const escribir = () => fs.writeFileSync(ARCHIVO, generar());

module.exports = { generar, escribir, ARCHIVO };
if (require.main === module) { escribir(); console.log("Escrito " + path.relative(process.cwd(), ARCHIVO)); }
