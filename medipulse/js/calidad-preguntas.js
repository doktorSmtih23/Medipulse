// ===================================================================
// CALIDAD DE LAS PREGUNTAS DE IA · distractores finos y segunda pasada de revisión
// ===================================================================
// El examen de residencia (Valle, UdeA…) se gana en los matices: las cuatro opciones parecen posibles y un solo dato
// de la viñeta deja una. Estas reglas las usan todos los sitios donde la IA escribe preguntas de opción múltiple
// (Taller, pre-test de Estudio, «Hazla más difícil») y el revisor las comprueba después de escribirlas.

const CALIDAD_Q = `Cómo se construye una pregunta de opción múltiple difícil (hazlo en este orden):
1. Decide primero el DATO DECISIVO: el único dato de la viñeta (edad, embarazo, función renal, tiempo de evolución, gravedad, comorbilidad, resultado de un examen…) que deja una sola opción correcta. Ponlo en la viñeta sin señalarlo; rodéalo de datos reales que NO deciden.
2. Escribe cada distractor como la respuesta CORRECTA de un escenario vecino: el mismo problema en otra edad, en el embarazo, con otra función renal, en otro momento de la evolución, con otra gravedad, el valor o la conducta de la guía anterior, o el umbral de otra población. Debe ser algo que elegiría quien estudió el tema pero no lo domina.
3. Cada distractor debe quedar descartado por un dato concreto de la viñeta, no por lógica general ni por sentido común. Si ningún dato de la viñeta lo descarta, reescríbelo o agrega ese dato.
4. Las cuatro opciones pertenecen a la misma categoría (todas fármacos, todas conductas, todos diagnósticos…), con la misma forma gramatical, la misma longitud y el mismo nivel de detalle. Ninguna opción puede contradecirse a sí misma ni contradecir la viñeta a simple vista: «ninguna», «todas», combinaciones absurdas, otro aparato u otra especialidad se descartan sin saber el tema y no valen.
5. Prohibido: coletillas que delatan («siempre», «nunca», «en todos los casos», «como en adultos»), nombrar el año o la versión de la guía en el enunciado, y una correcta más larga o más detallada que las demás.
6. Prueba final: imagina a un médico que solo repasó el tema por encima. Si descarta dos opciones sin esfuerzo o ve cuál es la correcta sin usar el dato decisivo, la pregunta es floja: reescribe.`;

const T_AUDITORIA = {name: "report_auditoria", description: "Entrega los distractores que hay que reforzar.", strict: true,
  input_schema: {type: "object", additionalProperties: false, required: ["items"], properties: {items: {type: "array", items: {type: "object", additionalProperties: false,
    required: ["i", "reforzar"], properties: {i: {type: "integer"}, reforzar: {type: "array", items: {type: "object", additionalProperties: false,
      required: ["opcion", "nueva", "descarta"], properties: {opcion: {type: "integer"}, nueva: {type: "string"}, descarta: {type: "string"}}}}}}}}}};

const AUDIT_LOTE = 10;
const AUDIT_SYSTEM = `Eres un examinador experto de los exámenes de residencia médica de Colombia (Universidad del Valle, Universidad de Antioquia): sus preguntas son difíciles porque las cuatro opciones parecen posibles y un pequeño dato de la viñeta deja una sola correcta. Revisas preguntas ya escritas y refuerzas SOLO los distractores flojos.

Un distractor es flojo si un médico que repasó el tema por encima lo descarta sin usar el dato decisivo: se contradice solo, es absurdo, es de otro aparato o especialidad, no encaja con la viñeta a simple vista, es una conducta que nadie haría, o es claramente distinto en forma y longitud a los demás.

${CALIDAD_Q}

Reglas de esta revisión:
- Para cada pregunta, evalúa cada distractor (nunca la opción correcta). Devuelve solo las preguntas con distractores flojos; deja fuera las que ya están bien.
- Reemplaza un distractor flojo por uno competitivo: la respuesta correcta de un escenario vecino (otra edad, embarazo, función renal, momento, gravedad, valor de la guía anterior, otra población). Máximo 3 reemplazos por pregunta.
- El reemplazo debe ser INCORRECTO para esta viñeta por un dato concreto de ella: nómbralo en "descarta" en una frase («Descartada porque…», con el dato de la viñeta). Si no puedes nombrar ese dato, no lo reemplaces. Que no sea defendible como correcta: no cambies cuál es la respuesta correcta ni la vuelvas ambigua.
- No repitas otra opción de la pregunta. Misma categoría, forma y longitud que las demás opciones. Sin coletillas que delaten.
- "opcion" es el índice (desde 0) de la opción que reemplazas; "nueva" el texto nuevo, sin letra ni viñeta.
- No inventes datos médicos: si dudas de una cifra o una dosis, no la uses.
Español neutro, sin markdown.`;

const auditTexto = (q, i) => `[${i}]\nCaso: ${q.vignette}\nOpciones:\n${q.options.map((o, j) => `${"ABCDE"[j]}) ${o}`).join("\n")}\nCorrecta: ${"ABCDE"[q.correct]}${q.whyCorrect ? `\nExplicación: ${q.whyCorrect}` : ""}${auditCitas(q) ? `\nRespaldo en el documento: ${auditCitas(q)}` : ""}`;
const auditCitas = q => [].concat(q.citas || q.cita || []).map(c => c && typeof c === "object" ? c.texto : c).filter(Boolean).join(" | ");

// Aplica los reemplazos de una pregunta. Devuelve los índices realmente cambiados.
function auditAplicar(q, reforzar){
  const hechos = [];
  (Array.isArray(reforzar) ? reforzar : []).slice(0, 3).forEach(r => {
    if (!r || !Number.isInteger(r.opcion) || r.opcion < 0 || r.opcion >= q.options.length || r.opcion === q.correct) return;
    const nueva = typeof r.nueva === "string" ? r.nueva.trim() : "", descarta = typeof r.descarta === "string" ? r.descarta.trim() : "";
    if (!nueva || !descarta || nueva.length > 400) return;                                         // sin el dato que la descarta no se reemplaza
    if (q.options.some((o, j) => j !== r.opcion && String(o).trim().toLowerCase() === nueva.toLowerCase())) return;
    if (hechos.includes(r.opcion)) return;
    q.options[r.opcion] = nueva;
    if (Array.isArray(q.porOpcion) && q.porOpcion.length === q.options.length) q.porOpcion[r.opcion] = "No: " + descarta.replace(/^descartada porque\s*/i, "");
    hechos.push(r.opcion);
  });
  return hechos;
}

// Segunda pasada: la IA lee las preguntas ya escritas y refuerza los distractores flojos. Cambia las preguntas en el
// sitio y devuelve cuántos distractores reforzó; si algo falla, deja todo como estaba (la pregunta original sirve).
async function qAuditar(preguntas, label = "Reforzar distractores"){
  let n = 0;
  const lista = (preguntas || []).filter(q => q && typeof q.vignette === "string" && Array.isArray(q.options) && q.options.length >= 4 && Number.isInteger(q.correct));
  for (let k = 0; k < lista.length; k += AUDIT_LOTE) {
    const lote = lista.slice(k, k + AUDIT_LOTE);
    try {
      const r = await callForTool({system: AUDIT_SYSTEM, tools: [T_AUDITORIA], label, user: lote.map(auditTexto).join("\n\n")}, "report_auditoria");
      (Array.isArray(r && r.items) ? r.items : []).forEach(it => {
        const q = it && Number.isInteger(it.i) ? lote[it.i] : null; if (!q) return;
        const hechos = auditAplicar(q, it.reforzar); if (hechos.length) { n += hechos.length; q._refuerzo = (q._refuerzo || []).concat(hechos); }
      });
    } catch(e) { /* la pregunta original sirve: no se bloquea la generación por esta pasada */ }
  }
  return n;
}

// Igual que qAuditar, pero NO cambia las preguntas: devuelve las propuestas para que la persona las apruebe una por una.
// Cada propuesta: {q, cambios: [{opcion, antes, nueva, nota}]}. «progreso» recibe (hechas, total) al terminar cada lote.
async function qProponer(preguntas, label = "Auditar el banco", progreso){
  const lista = (preguntas || []).filter(q => q && typeof q.vignette === "string" && Array.isArray(q.options) && q.options.length >= 4 && Number.isInteger(q.correct));
  const propuestas = []; let fallos = 0;
  for (let k = 0; k < lista.length; k += AUDIT_LOTE) {
    const lote = lista.slice(k, k + AUDIT_LOTE);
    try {
      const r = await callForTool({system: AUDIT_SYSTEM, tools: [T_AUDITORIA], label, user: lote.map(auditTexto).join("\n\n")}, "report_auditoria");
      (Array.isArray(r && r.items) ? r.items : []).forEach(it => {
        const q = it && Number.isInteger(it.i) ? lote[it.i] : null; if (!q) return;
        const copia = Object.assign({}, q, {options: q.options.slice(), porOpcion: Array.isArray(q.porOpcion) ? q.porOpcion.slice() : q.porOpcion});
        const hechos = auditAplicar(copia, it.reforzar); if (!hechos.length) return;
        propuestas.push({q, cambios: hechos.map(o => ({opcion: o, antes: q.options[o], nueva: copia.options[o],
          nota: Array.isArray(copia.porOpcion) ? copia.porOpcion[o] : "No: " + String((it.reforzar.find(x => x.opcion === o) || {}).descarta || "").replace(/^descartada porque\s*/i, "")}))});
      });
    } catch(e) { fallos++; }
    if (progreso) progreso(Math.min(k + AUDIT_LOTE, lista.length), lista.length);
  }
  return {propuestas, fallos, total: lista.length};
}
