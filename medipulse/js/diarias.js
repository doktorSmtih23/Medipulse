// ===================================================================
// LAS 10 DE HOY y el SIMULACRO DE LA SEMANA (tarjeta de arriba en Hoy)
// ===================================================================
// Las 10 se fijan una vez al día (S.diarias): primero los casos nuevos (campo «lote», la fecha en que se
// publicaron), después los que no se han visto y por último los que hace más que no se repasan. La mezcla de
// tipos imita la del examen y cada lista recorre el temario prioritario (temas.js). El azar se siembra con la fecha: dos dispositivos con los mismos datos eligen igual.
const DIARIAS_N = 10, SIM_N = 70;
// Casos de cada tipo: 7-2-1 en las diarias y, en el simulacro, la proporción del examen de referencia.
const DIARIAS_MEZCLA = {conducta: 7, diagnostico: 2, datos: 1};
const SIM_MEZCLA = {conducta: 49, diagnostico: 13, datos: 8};

const diaInicio = () => new Date().setHours(0, 0, 0, 0);
function azarDe(texto){
  let h = 2166136261;
  for (const c of texto) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
}
const revolver = (a, azar) => a.map(x => [azar(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);

// Toma n casos de una lista ya ordenada por preferencia, respetando la mezcla de tipos mientras alcance y,
// mientras se pueda, sin repetir tema («usados»: los temas que la lista ya trae). Los tipos escasos eligen
// tema primero, para que conducta no se los gaste todos; el resultado conserva el orden de la lista.
function conMezcla(lista, n, mezcla, usados = new Set()){
  const cupo = {}, elegidos = [], ids = new Set(), total = Object.values(mezcla).reduce((a, x) => a + x, 0);
  Object.entries(mezcla).forEach(([t, p]) => cupo[t] = Math.round(n * p / total));
  const pasada = sirve => { for (const q of lista) if (elegidos.length < n && !ids.has(q.id) && sirve(q)) {
    cupo[qKind(q)]--; elegidos.push(q); ids.add(q.id); temasDe(q).forEach(t => usados.add(t)); } };
  const cabe = q => cupo[qKind(q)] > 0;
  const temaNuevo = q => { const t = temasDe(q); return t.length && !t.some(x => usados.has(x)); };
  const holgura = t => lista.filter(q => qKind(q) === t).length / cupo[t];   // casos disponibles por cupo
  Object.keys(cupo).map(t => [holgura(t), t]).sort((a, b) => a[0] - b[0])
    .forEach(([, t]) => pasada(q => qKind(q) === t && cabe(q) && temaNuevo(q)));
  pasada(cabe);
  pasada(() => true);
  return lista.filter(q => ids.has(q.id));
}

// Reordena los casos para recorrer el temario: uno por tema, empezando por los temas menos practicados (entre
// iguales, los de hace más tiempo); luego otra vuelta. Lo que no está en la lista va al final.
function porTemario(casos, azar){
  const hist = new Map(), de = t => hist.get(t) || {n: 0, d: 0};
  (S.resp || []).forEach(r => { const q = qById(r.id); if (q) temasDe(q).forEach(t => hist.set(t, {n: de(t).n + 1, d: Math.max(de(t).d, r.d)})); });
  const antes = (a, b) => de(a).n - de(b).n || de(a).d - de(b).d;
  const grupos = new Map(), resto = [];
  casos.forEach(q => { const t = temasDe(q).sort(antes)[0];
    if (!t) resto.push(q); else grupos.has(t) ? grupos.get(t).push(q) : grupos.set(t, [q]); });
  const temas = revolver([...grupos.keys()], azar).sort(antes), orden = [];
  for (let k = 0; temas.some(t => grupos.get(t)[k]); k++) temas.forEach(t => { if (grupos.get(t)[k]) orden.push(grupos.get(t)[k]); });
  return orden.concat(resto);
}

// Sin ver primero (revueltos); después los vistos, del repaso más atrasado al más lejano. Sin lectura crítica.
function porPreferencia(pool, azar){
  const visto = q => S.srs["q" + q.id];
  const casos = pool.filter(q => qKind(q) !== "critica");
  return revolver(casos.filter(q => !visto(q)), azar).concat(casos.filter(visto).sort((a, b) => visto(a).due - visto(b).due));
}

const nuevosDelLote = () => QUESTIONS_BANCO.filter(q => q.lote && q.lote <= todayKey() && !S.srs["q" + q.id])
  .sort((a, b) => b.lote.localeCompare(a.lote));

function respuestasDeHoy(ids){
  const set = new Set(ids), hoy = {};
  (S.resp || []).forEach(r => { if (r.d >= diaInicio() && set.has(r.id)) hoy[r.id] = r.ok; });
  return hoy;
}

function armarDiarias(){
  const nuevos = nuevosDelLote().slice(0, DIARIAS_N), ya = new Set(nuevos.map(q => q.id));
  const azar = azarDe(todayKey()), resto = porTemario(porPreferencia(QUESTIONS_BANCO.filter(q => !ya.has(q.id)), azar), azar);
  return nuevos.concat(conMezcla(resto, DIARIAS_N - nuevos.length, DIARIAS_MEZCLA, new Set(nuevos.flatMap(temasDe)))).map(q => String(q.id));
}

// Las de hoy. Se rehacen al cambiar el día, o si llegó un lote nuevo y todavía no se había respondido ninguna.
function diariasDeHoy(){
  const d = S.diarias, ids = d && d.dia === todayKey() ? d.ids.filter(id => qById(id)) : [];
  const falta = ids.length && !Object.keys(respuestasDeHoy(ids)).length
    && nuevosDelLote().slice(0, DIARIAS_N).some(q => !ids.includes(String(q.id)));
  if (ids.length && !falta) return ids;
  S.diarias = {dia: todayKey(), ids: armarDiarias()};
  save();
  return S.diarias.ids;
}

function empezarSimulacroSemanal(){
  if (!diagHecho()) { toast("🔒 El simulacro se abre con tu diagnóstico."); return go("diag"); }
  const hoy = new Set(diariasDeHoy());
  const pool = porTemario(porPreferencia(QUESTIONS_BANCO.filter(q => !hoy.has(String(q.id))), Math.random), Math.random);
  const items = shuffle(conMezcla(pool, SIM_N, SIM_MEZCLA)).map(q => ({t: "q", id: q.id}));
  startSession({label: "Simulacro", tag: "fire", stages: [{name: "Simulacro de la semana", items, exam: true, limit: items.length * 72}]});
}

function renderDiarias(){
  const card = $("#diariasCard"), ids = diariasDeHoy();
  card.hidden = !ids.length;
  if (!ids.length) return;
  const resp = respuestasDeHoy(ids), hechas = Object.keys(resp).length, faltan = ids.filter(id => !(id in resp));
  const nuevas = ids.filter(id => qById(id).lote).length;
  const semana = S.sims.filter(x => x.n >= SIM_N && isoWeekKey(new Date(x.d)) === isoWeekKey()).length;
  card.innerHTML = `<div class="row"><b>🎯 Las 10 de hoy</b><div class="spacer"></div><span class="xs muted">${hechas} de ${ids.length}</span></div>
    <p class="xs muted" style="margin:4px 0 10px">${nuevas ? `${nuevas} nueva${nuevas === 1 ? "" : "s"} · ` : ""}estilo examen${faltan.length ? "" : ` · ✓ hechas: ${Object.values(resp).filter(Boolean).length} aciertos`}</p>
    ${faltan.length ? `<button class="btn primary block" id="diariasGo">${hechas ? "Seguir" : "Empezar"} · ${faltan.length} caso${faltan.length === 1 ? "" : "s"}</button>` : ""}
    <button class="btn block" id="sim70" style="margin-top:8px">${diagHecho() ? "⏱️" : "🔒"} Simulacro semanal · ${SIM_N} casos</button>
    ${semana ? `<p class="xs muted" style="margin:6px 0 0">Esta semana: ${semana} simulacro${semana === 1 ? "" : "s"}</p>` : ""}`;
  $("#diariasGo") && ($("#diariasGo").onclick = () => startSession({label: "Las 10 de hoy", tag: "norm", stages: [{name: "Las 10 de hoy", items: faltan.map(id => ({t: "q", id: qById(id).id}))}]}));
  $("#sim70").onclick = empezarSimulacroSemanal;
}
