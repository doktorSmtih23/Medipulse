// ===================================================================
// CALIDAD DE LAS FICHAS · auditoría en lote de las fichas high-yield incluidas
// ===================================================================
// Mismos criterios que la revisión de una ficha nueva (fichas-hy.js: "Revisar mi ficha"), pero en lote: evalúa
// varias fichas a la vez y devuelve solo las que tienen algo que revisar, para decidir cuál corregir (openCorregir).

const AUDIT_FICHAS_LOTE = 10;
const T_REVISION_FICHAS = {name: "report_revision_fichas", description: "Entrega la revisión de cada ficha.", strict: true,
  input_schema: {type: "object", additionalProperties: false, required: ["items"], properties: {items: {type: "array", items: {type: "object", additionalProperties: false,
    required: ["i", "veredicto", "observaciones"], properties: {i: {type: "integer"}, veredicto: {type: "string", enum: ["bien", "revisar"]},
      observaciones: {type: "array", items: {type: "object", additionalProperties: false, required: ["tipo", "texto"], properties: {
        tipo: {type: "string", enum: ["error", "ambigua", "pista", "estilo"]}, texto: {type: "string"}}}}}}}}}};

const AUDIT_FICHAS_SYSTEM = `Eres un revisor de fichas de estudio de alto rendimiento para el examen de residencia médica. Una ficha tiene un título, datos (rótulo → el dato exacto), una bandera roja y una trampa. Para cada ficha, señala solo problemas reales:
- "error": un dato médico incorrecto o desactualizado.
- "ambigua": un dato impreciso (sin unidad, sin población o sin contexto) o un rótulo que no deja claro qué hay que recordar.
- "pista": el rótulo ya contiene la respuesta.
- "estilo": título demasiado general o datos que deberían ir en otra ficha.
No propongas datos nuevos que la ficha no tenga; no inventes cifras. Evalúa cada ficha por separado, sin compararlas entre sí. Si una ficha no tiene problemas, su "veredicto" es "bien" y su lista de observaciones queda vacía. Máximo 6 observaciones por ficha. Español neutro, sin markdown.`;

const fichaAuditTexto = (h, i) => `[${i}]\nTítulo: ${h.title}\nDatos:\n${(h.thresholds || []).map(t => `- ${t.label} → ${t.val}`).join("\n")}\nBandera roja: ${h.redFlag || ""}\nTrampa: ${h.trap || ""}`;

// Igual que qProponer (calidad-preguntas.js) pero para fichas: no cambia nada, solo devuelve qué fichas tienen
// observaciones para que la persona decida si las corrige (openCorregir). «progreso» recibe (hechas, total).
async function hProponer(fichas, label = "Auditar fichas", progreso){
  const lista = (fichas || []).filter(h => h && typeof h.title === "string" && Array.isArray(h.thresholds) && h.thresholds.length);
  const propuestas = []; let fallos = 0;
  for (let k = 0; k < lista.length; k += AUDIT_FICHAS_LOTE) {
    const lote = lista.slice(k, k + AUDIT_FICHAS_LOTE);
    try {
      const r = await callForTool({system: AUDIT_FICHAS_SYSTEM, tools: [T_REVISION_FICHAS], label, user: lote.map(fichaAuditTexto).join("\n\n")}, "report_revision_fichas");
      (Array.isArray(r && r.items) ? r.items : []).forEach(it => {
        const h = it && Number.isInteger(it.i) ? lote[it.i] : null; if (!h) return;
        const obs = (it.observaciones || []).filter(o => o && o.texto).slice(0, 6);
        if (it.veredicto !== "bien" && obs.length) propuestas.push({h, observaciones: obs});
      });
    } catch(e) { fallos++; }
    if (progreso) progreso(Math.min(k + AUDIT_FICHAS_LOTE, lista.length), lista.length);
  }
  return {propuestas, fallos, total: lista.length};
}
