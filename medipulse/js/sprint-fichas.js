// ===================================================================
// SPRINT DE FICHAS: único modo de estudio de fichas HY. Un dato nuevo se enseña con una tarjeta corta
// (sin autocalificación); un dato que ya tiene repaso se examina con una pregunta de opción múltiple
// cuyos distractores son valores reales de otras fichas del banco (nunca inventados).
// ===================================================================

// Umbrales de todas las fichas salvo la indicada, para buscar distractores reales.
function hyTodosUmbrales(excluirId){
  return HYS.filter(h => String(h.id) !== String(excluirId)).flatMap(h => (h.thresholds || []).map(t => ({h, t})));
}
// 3 valores reales distintos del de la ficha, o null si no hay suficientes candidatos comparables.
function hyDistractores(h, idx){
  const objetivo = h.thresholds[idx], todos = hyTodosUmbrales(h.id), vUsados = new Set([norm(objetivo.val)]);
  const distinto = c => { const v = norm(c.t.val); if (vUsados.has(v)) return false; vUsados.add(v); return true; };
  const probar = pool => { vUsados.clear(); vUsados.add(norm(objetivo.val)); const r = pool.filter(distinto); return r.length >= 3 ? r : null; };
  const pool = probar(todos.filter(c => norm(c.t.label) === norm(objetivo.label)))
    || probar(todos.filter(c => c.h.specialty === h.specialty)) || probar(todos);
  return pool ? shuffle(pool).slice(0, 3).map(c => c.t.val) : null;
}
// Elige qué umbral de la ficha preguntar (si tiene varios) y sus distractores; null si ninguno alcanza.
function hyPreguntaSprint(h){
  for (const idx of shuffle((h.thresholds || []).map((_, i) => i))) {
    const distractores = hyDistractores(h, idx); if (distractores) return {idx, distractores};
  }
  return null;
}
