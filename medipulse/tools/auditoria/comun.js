// Lectura de los casos y de la lista de auditados, compartida por las herramientas de auditoría.
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..", "..");

function casos(){
  const dir = path.join(ROOT, "data", "contenido"), out = [];
  for (const f of fs.readdirSync(dir).filter(f => !/registro|armar/.test(f))) {
    const contexto = { MP_CONTENIDO: { agregar: x => out.push(...(x.casos || []).map(q => Object.assign(q, {specialty: x.especialidad}))) } };
    vm.createContext(contexto);
    vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), contexto);
  }
  return out;
}

const auditados = () => Object.values(require("./auditados.json").bloques).flat();

module.exports = { ROOT, casos, auditados };
