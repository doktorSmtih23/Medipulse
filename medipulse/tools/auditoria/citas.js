// Comprueba que cada cita sea literal frente al texto completo de su fuente.
// Uso: node tools/auditoria/citas.js <carpeta-de-textos> [id ...]
// En la carpeta va un archivo <src>.txt por fuente. Una cita tomada de otra fuente distinta a la del caso
// lleva «fuente» con el id de esa fuente, y se comprueba contra ella. Los textos NO se guardan en el repositorio (derechos de autor).
// Sin ids, revisa todos los auditados. Sale con error si una cita no está o falta el texto de una fuente.
const fs = require("fs"), path = require("path");
const { casos, auditados } = require("./comun.js");

const [carpeta, ...pedidos] = process.argv.slice(2);
if (!carpeta) { console.error("Uso: node tools/auditoria/citas.js <carpeta-de-textos> [id ...]"); process.exit(2); }

const normal = t => t.normalize("NFKC").toLowerCase().replace(/\\(?=[<>])/g, "").replace(/[\s\u00ad\-‐‑‒–—]+/g, "").replace(/[’‘]/g, "'").replace(/[“”]/g, "\"");
const ids = new Set(pedidos.length ? pedidos : auditados());
const textos = {};
const texto = src => {
  if (!(src in textos)) {
    const f = path.join(carpeta, src + ".txt");
    textos[src] = fs.existsSync(f) ? normal(fs.readFileSync(f, "utf8")) : null;
  }
  return textos[src];
};

const revisados = casos().filter(q => ids.has(String(q.id)));
const fallas = [];
for (const q of revisados) {
  if (texto(q.src) === null) { fallas.push(`${q.id}: falta el texto completo de ${q.src}`); continue; }
  (q.cita || []).forEach((c, i) => {
    const src = c.fuente || q.src, t = texto(src);
    if (t === null) fallas.push(`${q.id}: falta el texto completo de ${src}`);
    else if (!c.texto.split("…").every(parte => t.includes(normal(parte)))) fallas.push(`${q.id}: la cita ${i + 1} no está en ${src}`);
  });
}
for (const id of ids) if (!revisados.some(q => String(q.id) === id)) fallas.push(`${id}: no existe`);
console.log(fallas.join("\n") || `${revisados.length} casos, todas las citas son literales`);
process.exit(fallas.length ? 1 : 0);
