// ===================================================================
// ESPECIALIDADES NÚCLEO: práctica semanal manual de lo que más pesa en el examen,
// aparte de la debilidad automática y sin tocar las cajas de Leitner.
// ===================================================================
const NUCLEO_OPCIONES = () => [...SPECS, ...SPECS_MODULOS];
const nucleoVigente = () => !!(S.nucleo && Array.isArray(S.nucleo.specs) && S.nucleo.specs.length === 4);
const nucleoAvisoPendiente = () => nucleoVigente() && S.nucleo.semana !== isoWeekKey();
const fijarNucleo = specs => { S.nucleo = {specs, semana: isoWeekKey()}; };
const confirmarSemanaNucleo = () => { if (S.nucleo) S.nucleo.semana = isoWeekKey(); };
// Igual orden que pickQuestions: vencidas, luego no vistas, luego el resto por caja; sin duplicados.
function nucleoItems(n){
  const specs = (S.nucleo && S.nucleo.specs) || [];
  const pool = QUESTIONS.filter(q => specs.includes(q.specialty));
  const due = pool.filter(q => isDue("q"+q.id));
  const unseen = shuffle(pool.filter(q => !S.srs["q"+q.id]));
  const rest = pool.filter(q => S.srs["q"+q.id] && !isDue("q"+q.id)).sort((a,b)=>S.srs["q"+a.id].b - S.srs["q"+b.id].b || S.srs["q"+a.id].due - S.srs["q"+b.id].due);
  const out = []; for (const q of [...due, ...unseen, ...rest]) { if (!out.includes(q)) out.push(q); if (out.length>=n) break; }
  return shuffle(out).map(q => ({t:"q", id:q.id}));
}
function practicarNucleo(){ startSession({label:"Núcleo", tag:"norm", stages:[{name:"Núcleo", items: nucleoItems(5)}]}); }
