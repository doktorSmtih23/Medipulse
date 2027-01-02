// ===================================================================
// FUSIONAR EL PROGRESO ENTRE DOS DISPOSITIVOS
// Cuando los dos dispositivos cambiaron algo desde la última vez que se sincronizaron (js/sync.js), en vez
// de preguntar cuál conservar y descartar el otro, se combinan:
//   - el progreso (repasos, racha, estadísticas, gasto de IA del mes...) se suma o se queda con lo más
//     avanzado de cada lado.
//   - lo que el usuario creó o subió (preguntas y fichas propias, fuentes, notas, apuntes, reportes...) se
//     une por id; si el mismo id aparece en los dos lados con contenido distinto, se trata como una edición
//     (gana la más reciente) o, si no hay forma de saberlo, como un choque de numeración (el ítem de aquí
//     conserva su id; el del otro dispositivo recibe uno nuevo, para no perder ninguno de los dos).
//   - las preferencias de este dispositivo (tema, nivel de la IA, avisos ya vistos...) se quedan como están
//     aquí: no tiene sentido traerlas del otro.
// No escribe en S ni lo necesita: recibe dos copias (la de aquí, S, y la que trajo el servidor) y devuelve
// una nueva, que sync.js aplica con aplicarRespaldo() y vuelve a subir.
// ===================================================================

// El servidor (jsonb) devuelve los campos en otro orden: para comparar se ordenan siempre igual.
const fusClave = v => JSON.stringify(v, (k, x) => x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort()) : x);
function fusJSONigual(a, b){ return fusClave(a) === fusClave(b); }

// ---------- borrados ----------
// Sin saber qué había antes, «no está aquí» no distingue un borrado de algo nuevo del otro lado. Por eso
// sync.js guarda en `base.ids` la huella de cada cosa que ya estaba en el servidor (fusHuellas): lo que
// estaba, falta en un lado y no cambió en el otro, se borró.
const FUS_LISTAS = {userQ: "id", userC: "id", userH: "id", notes: "id", reports: "id", sources: "id", apuntes: "id", tpls: "name", especialidades: "nombre"};
const FUS_MAPAS = ["srs", "hidden", "over"];
const fusHuella = v => sincHash(fusClave(v));
function fusHuellas(estado){
  const out = {};
  for (const [k, campo] of Object.entries(FUS_LISTAS)) out[k] = Object.fromEntries((estado[k] || []).map(x => [String(x[campo]), fusHuella(x)]));
  for (const k of FUS_MAPAS) out[k] = Object.fromEntries(Object.entries(estado[k] || {}).map(([c, v]) => [c, fusHuella(v)]));
  return out;
}
function fusQuitarBorrados(loc, rem, ids){
  const a = Object.assign({}, loc), b = Object.assign({}, rem);
  const tiene = (o, c) => Object.prototype.hasOwnProperty.call(o, c);
  for (const [k, campo] of [...Object.entries(FUS_LISTAS), ...FUS_MAPAS.map(k => [k, null])]){
    const antes = (ids || {})[k];
    if (!antes || !loc[k] || !rem[k]) continue;
    const dic = lista => campo ? Object.fromEntries(lista.map(x => [String(x[campo]), x])) : lista;
    const l = dic(loc[k]), r = dic(rem[k]);
    const borrado = c => tiene(antes, c) && ((!tiene(l, c) && fusHuella(r[c]) === antes[c]) || (!tiene(r, c) && fusHuella(l[c]) === antes[c]));
    for (const o of [a, b]) o[k] = campo ? o[k].filter(x => !borrado(String(x[campo])))
      : Object.fromEntries(Object.entries(o[k]).filter(([c]) => !borrado(c)));
  }
  return [a, b];
}
function fusConcatSinDup(a, b){
  a = a || []; b = b || [];
  const vistos = new Set(a.map(fusClave)), out = a.slice();
  for (const x of b) { const s = fusClave(x); if (!vistos.has(s)) { vistos.add(s); out.push(x); } }
  return out;
}
// Objeto plano clave→número (p. ej. perlas.vista, S.refuerzo): por clave, el mayor de los dos lados.
function fusMaxPorClave(a, b){
  a = a || {}; b = b || {};
  const out = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) out[k] = Math.max(a[k] || 0, b[k] || 0);
  return out;
}
// Objeto plano clave→registro con un campo de fecha (S.check, S.over): por clave, se queda con el registro
// que tenga la fecha más reciente; si uno de los dos lados no tiene la clave, se usa el que sí la tenga.
function fusGanaMasReciente(a, b, campoFecha){
  a = a || {}; b = b || {};
  const out = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])){
    const x = a[k], y = b[k];
    out[k] = !x ? y : !y ? x : (y[campoFecha] || 0) >= (x[campoFecha] || 0) ? y : x;
  }
  return out;
}
// Renombra las claves de un objeto clave→valor según un mapa {claveVieja: claveNueva} (para S.srs, S.hidden,
// S.over, cuando un ítem propio del otro dispositivo recibió un id nuevo por chocar con uno de aquí).
function fusRenombrarClaves(dic, mapa){
  if (!dic || !Object.keys(mapa).length) return dic || {};
  const out = Object.assign({}, dic);
  for (const [vieja, nueva] of Object.entries(mapa)) if (vieja in out) { out[nueva] = out[vieja]; delete out[vieja]; }
  return out;
}
// Arreglos con id (S.notes, S.reports, S.sources, S.apuntes): unión por id; si el mismo id trae contenido
// distinto en los dos lados, gana el que tenga el campo de fecha más reciente.
function fusUnirPorId(a, b, campoFecha){
  const porId = new Map((a || []).map(it => [String(it.id), it]));
  for (const it of (b || [])){
    const clave = String(it.id), actual = porId.get(clave);
    if (!actual || fusJSONigual(actual, it)) { porId.set(clave, it); continue; }
    if ((it[campoFecha] || 0) >= (actual[campoFecha] || 0)) porId.set(clave, it);
  }
  return [...porId.values()];
}
// Arreglos sin id, identificados por un campo tipo nombre (S.tpls por «name», S.especialidades por
// «nombre»): unión por ese campo; ante un choque de contenido se conserva el de aquí.
function fusUnirPorNombre(a, b, campo){
  const porNombre = new Map((a || []).map(it => [it[campo], it]));
  for (const it of (b || [])) if (!porNombre.has(it[campo])) porNombre.set(it[campo], it);
  return [...porNombre.values()];
}

// Los ítems propios (S.userQ/userC/userH) usan un id numérico correlativo (S.seq). Si los dos dispositivos
// crearon ítems nuevos por separado después de la última sincronización, pueden haber usado el mismo
// número para cosas distintas: se detecta (mismo id, contenido distinto, sin que sea una edición) y el del
// otro dispositivo recibe un id nuevo. Devuelve el arreglo combinado y, en `fuera`, los cambios de id
// (clave «tipo+idViejo» → «tipo+idNuevo») para trasladar S.srs/S.hidden/S.over de esos ítems.
function fusUnirPropios(prefijo, a, b, contador, remapa, antes){
  const porId = new Map((a || []).map(it => [String(it.id), it]));
  for (const it of (b || [])){
    const clave = String(it.id), actual = porId.get(clave);
    if (!actual) { porId.set(clave, it); continue; }
    if (fusJSONigual(actual, it)) continue;
    // ¿Es el mismo ítem editado, o dos distintos que tomaron el mismo número? Si ya estaba en el servidor, es
    // el mismo; si se sabe que no estaba, son dos. Sin saberlo, solo cuenta como edición si alguno tiene
    // `updated` (vigencia.js) y comparten enunciado: ante la duda se conservan los dos.
    const titulo = x => x.vignette || x.q || x.front || x.title;
    const mismo = antes ? clave in antes : !!(actual.updated || it.updated) && titulo(actual) === titulo(it);
    if (mismo){
      const x = actual.updated || 0, y = it.updated || 0;
      if (y > x || (y === x && antes && fusHuella(actual) === antes[clave])) { porId.set(clave, it); continue; }
      if (x > y || (antes && fusHuella(it) === antes[clave])) continue;
    }
    contador.n++;
    const nuevoId = contador.n;
    porId.set(String(nuevoId), Object.assign({}, it, {id: nuevoId}));
    remapa[prefijo + clave] = prefijo + nuevoId;
  }
  return [...porId.values()];
}

// Fusión de un día de S.log cuando se conoce `base`: el último S que este dispositivo sabía igual al
// servidor (lo que guardó sincMarcaGuardar en el último sync). Se parte del total del servidor (rem, la
// verdad compartida con lo que hayan subido otros dispositivos) y se le suma solo lo que loc tiene de más
// desde ese punto en común — así cada caso cuenta una sola vez, sin importar en qué dispositivo se hizo.
function fusDiaConBase(x, y, z){
  const delta = campo => Math.max(0, (x[campo] || 0) - (z[campo] || 0));
  const esp = {};
  for (const e of new Set([...Object.keys(x.esp || {}), ...Object.keys(y.esp || {}), ...Object.keys(z.esp || {})])){
    const ex = (x.esp || {})[e] || [0, 0], ey = (y.esp || {})[e] || [0, 0], ez = (z.esp || {})[e] || [0, 0];
    esp[e] = [(ey[0] || 0) + Math.max(0, ex[0] - ez[0]), (ey[1] || 0) + Math.max(0, ex[1] - ez[1])];
  }
  return {sec: (y.sec || 0) + delta("sec"), q: (y.q || 0) + delta("q"), ok: (y.ok || 0) + delta("ok"), c: (y.c || 0) + delta("c"), esp};
}
// Sin `base` conocido: el mayor de los dos lados. Nunca duplica, aunque puede quedarse corto si hubo
// actividad real el mismo día en dos dispositivos distintos — más seguro que sumar a ciegas.
function fusDiaSinBase(x, y){
  const esp = {};
  for (const e of new Set([...Object.keys(x.esp || {}), ...Object.keys(y.esp || {})])){
    const ex = (x.esp || {})[e] || [0, 0], ey = (y.esp || {})[e] || [0, 0];
    esp[e] = [Math.max(ex[0], ey[0]), Math.max(ex[1], ey[1])];
  }
  return {sec: Math.max(x.sec || 0, y.sec || 0), q: Math.max(x.q || 0, y.q || 0), ok: Math.max(x.ok || 0, y.ok || 0), c: Math.max(x.c || 0, y.c || 0), esp};
}
// Fusión de un mapa clave→número (como S.aiSpend, gasto de IA por mes) cuando se conoce `base`: se parte
// del valor del servidor (rem) y se le suma solo lo nuevo de este dispositivo desde el último punto en
// común, igual que fusDiaConBase pero para un número simple en vez de un objeto por día.
function fusMapaConBase(a, b, base){
  a = a || {}; b = b || {}; base = base || {};
  const out = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b), ...Object.keys(base)])) out[k] = (b[k] || 0) + Math.max(0, (a[k] || 0) - (base[k] || 0));
  return out;
}
// Sin `base` conocido: el mayor de los dos lados por clave, igual que fusDiaSinBase.
function fusMapaSinBase(a, b){
  a = a || {}; b = b || {};
  const out = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) out[k] = Math.max(a[k] || 0, b[k] || 0);
  return out;
}
// `base`: el S que sync.js sabe que coincidía con el servidor antes de este choque (o {} si este
// dispositivo nunca sincronizó, es decir, todo lo de aquí es nuevo). Sin `base` (p. ej. una llamada que no
// lo pasa) se usa el respaldo seguro de fusDiaSinBase.
function sincFusionar(loc, rem, base){
  const ids = base && base.ids;
  [loc, rem] = fusQuitarBorrados(loc || {}, rem || {}, ids);
  const contador = {n: Math.max(loc.seq || 0, rem.seq || 0)};
  const remapa = {}; // «q12» → «q48», etc., cuando un ítem del otro dispositivo se renumeró
  const userQ = fusUnirPropios("q", loc.userQ, rem.userQ, contador, remapa, ids && ids.userQ);
  const userC = fusUnirPropios("c", loc.userC, rem.userC, contador, remapa, ids && ids.userC);
  const userH = fusUnirPropios("h", loc.userH, rem.userH, contador, remapa, ids && ids.userH);

  const remHidden = fusRenombrarClaves(rem.hidden, remapa);
  const remOver = fusRenombrarClaves(rem.over, remapa);
  const remSrs = fusRenombrarClaves(rem.srs, remapa);

  // S.srs: por clave, se queda con el lado que tiene más repasos hechos (n crece en cada repaso, nunca baja).
  const srs = {};
  for (const k of new Set([...Object.keys(loc.srs || {}), ...Object.keys(remSrs)])){
    const x = (loc.srs || {})[k], y = remSrs[k];
    srs[k] = !x ? y : !y ? x : (y.n || 0) > (x.n || 0) ? y : x;
  }

  // S.log: ver fusDiaConBase / fusDiaSinBase arriba.
  const baseLog = base ? (base.log || {}) : null;   // base={} (primer sync) también cuenta como «se sabe que no hay nada en común todavía», no como «se desconoce»
  const log = {};
  for (const k of new Set([...Object.keys(loc.log || {}), ...Object.keys(rem.log || {})])){
    const x = (loc.log || {})[k], y = (rem.log || {})[k];
    if (!x) { log[k] = y; continue; } if (!y) { log[k] = x; continue; }
    log[k] = baseLog ? fusDiaConBase(x, y, baseLog[k] || {}) : fusDiaSinBase(x, y);
  }

  // S.diag (diagnóstico inicial, en 3 pasos): se queda con el lado que llegó más lejos.
  const avanceDiag = d => (d && d.p1 && d.p1.fin ? 1 : 0) + (d && d.p2 && d.p2.fin ? 1 : 0) + (d && d.p3 && d.p3.fin ? 1 : 0);
  const diag = avanceDiag(rem.diag) > avanceDiag(loc.diag) ? rem.diag : loc.diag;

  const estudioSes = fusConcatSinDup((loc.estudio || {}).ses, (rem.estudio || {}).ses).sort((a, b) => (a.ini || 0) - (b.ini || 0)).slice(-300);
  const estudioInformes = fusConcatSinDup((loc.estudio || {}).informes, (rem.estudio || {}).informes).sort((a, b) => (a.at || 0) - (b.at || 0)).slice(-20);

  return {
    // Progreso: se combina.
    srs, log, diag,
    sims: fusConcatSinDup(loc.sims, rem.sims),
    resp: fusConcatSinDup(loc.resp, rem.resp),
    recons: fusConcatSinDup(loc.recons, rem.recons),
    aiSpend: baseLog ? fusMapaConBase(loc.aiSpend, rem.aiSpend, base.aiSpend) : fusMapaSinBase(loc.aiSpend, rem.aiSpend),
    refuerzo: fusMaxPorClave(loc.refuerzo, rem.refuerzo),
    // Meta de preparación (Progreso): claves de casos nuevos por unión, nunca se pierden ni se duplican
    // aunque dos dispositivos marquen el mismo caso como nuevo antes de sincronizar entre sí.
    casosMeta: fusMaxPorClave(loc.casosMeta, rem.casosMeta),
    diarias: rem.diarias && (!loc.diarias || rem.diarias.dia > loc.diarias.dia) ? rem.diarias : loc.diarias,   // las 10 de hoy
    perlas: {vista: fusMaxPorClave((loc.perlas || {}).vista, (rem.perlas || {}).vista), sabe: fusMaxPorClave((loc.perlas || {}).sabe, (rem.perlas || {}).sabe), hoy: (loc.perlas || {}).hoy},
    estudio: {cfg: (loc.estudio || {}).cfg, ses: estudioSes, informes: estudioInformes, actual: (loc.estudio || {}).actual},

    // Creado o subido por el usuario: se une por id (y, para los ítems propios, se reconcilia el contador).
    userQ, userC, userH, seq: contador.n,
    hidden: fusMaxPorClave(loc.hidden, remHidden),
    over: fusGanaMasReciente(loc.over, remOver, "upd"),
    check: fusGanaMasReciente(loc.check, rem.check, "at"),
    notes: fusUnirPorId(loc.notes, rem.notes, "at"),
    reports: fusUnirPorId(loc.reports, rem.reports, "at"),
    sources: fusUnirPorId(loc.sources, rem.sources, "added"),
    apuntes: fusUnirPorId(loc.apuntes, rem.apuntes, "upd"),
    tpls: fusUnirPorNombre(loc.tpls, rem.tpls, "name"),
    especialidades: fusUnirPorNombre(loc.especialidades, rem.especialidades, "nombre"),

    // Preferencias y estado propio de este dispositivo: se quedan como están aquí.
    theme: loc.theme, palette: loc.palette, exam: loc.exam, focus: loc.focus, hints: loc.hints, metaPdf: loc.metaPdf,
    prac: loc.prac, metaMin: loc.metaMin, aiLevel: loc.aiLevel, aiProv: loc.aiProv, nucleo: loc.nucleo,
    lastBackup: loc.lastBackup, backupSnooze: loc.backupSnooze, iosWarnOk: loc.iosWarnOk
  };
}
