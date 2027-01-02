// El registro de lo publicado en los lotes diarios (docs/TRAZABILIDAD_LOTES.md) sale de los datos: si un caso
// cambia o entra un lote, hay que volver a generarlo. Sirve para no repetir enfoque cuando un tema vuelve a salir.
const { test, expect } = require("@playwright/test");
const fs = require("fs");
const { casos } = require("../tools/auditoria/comun.js");

test("el registro de lotes está al día y trae cada caso de lote con su enfoque y su respuesta", () => {
  const { generar, ARCHIVO } = require("../tools/trazabilidad.js");
  const escrito = fs.readFileSync(ARCHIVO, "utf8");
  expect(escrito, "corre node tools/trazabilidad.js").toBe(generar());
  const lote = casos().filter(q => q.lote && q.estado !== "pendiente");
  expect(lote.length).toBeGreaterThan(0);
  const enfoque = { conducta: "Conducta", diagnostico: "Diagnóstico", datos: "Datos duros" };
  for (const q of lote) {
    const fila = escrito.split("\n").find(l => l.includes(`| ${q.id} |`));
    expect(fila, q.id).toContain(`| ${q.lote} | ${q.id} | ${enfoque[q.tipo]} |`);
    expect(fila, q.id).toContain(q.options[q.correct]);
  }
});
