// Temas prioritarios para los casos nuevos (lista del autor), con los casos auditados, escritos y de lotes de cada uno.
// Uso: node tools/temas-prioritarios.js [n]   muestra los n temas con menos casos (todos si no se da)
// La lista y la forma de reconocer el tema de un caso están en js/temas.js. El conteo es orientativo.
const { casos, auditados } = require("./auditoria/comun.js");
const { TEMAS_RE, temasDe } = require("../js/temas.js");

function temas(){
  const hechos = new Set(auditados().map(String));
  const vivos = casos().filter(q => q.estado !== "pendiente").map(q => ({ t: temasDe(q), hecho: hechos.has(String(q.id)), lote: !!q.lote }));
  return TEMAS_RE.map(({ area, tema }) => {
    const suyos = vivos.filter(x => x.t.includes(tema));
    return { area, tema, casos: suyos.filter(x => x.hecho).length, escritos: suyos.length, lote: suyos.filter(x => x.lote).length };
  });
}

module.exports = { temas };

if (require.main === module) {
  // Primero los que aún no han salido en un lote diario; entre ellos, los que no tienen nada escrito.
  const todos = temas().sort((a, b) => a.lote - b.lote || a.escritos - b.escritos || a.casos - b.casos);
  console.log("en lotes auditados escritos  tema");
  for (const t of todos.slice(0, Number(process.argv[2]) || todos.length)) console.log(`${String(t.lote).padStart(8)} ${String(t.casos).padStart(9)} ${String(t.escritos).padStart(8)}  ${t.area} · ${t.tema}`);
  console.log(`\n${todos.length} temas · ${todos.filter(t => !t.escritos).length} sin ningún caso · ${todos.filter(t => !t.casos).length} sin casos auditados · ${todos.filter(t => !t.lote).length} sin salir en un lote`);
}
