// ===================================================================
// SINCRONIZAR ENTRE DISPOSITIVOS: con la cuenta de la beta activa (js/cuenta.js), el progreso —lo mismo
// que lleva la copia de seguridad: S y las imágenes adjuntas (js/datos.js)— también se guarda en el
// servidor, ligado a la cuenta, y se trae solo al abrir la app en otro dispositivo con el mismo correo.
// Sin cuenta (data/servidor.js vacío) o sin sesión, nada cambia: todo sigue solo en este dispositivo.
// Es una excepción puntual al principio de «todo se queda en el dispositivo» (AGENTS.md): se activa solo
// para quien inicia sesión en la beta, y se le avisa en la pantalla de entrada (js/cuenta.js).
//
// Cómo decide qué lado gana: cada vez que algo cambia aquí (save()) o la app vuelve a primer plano, se
// compara la hora del servidor con la última que ya se trajo o se subió desde este dispositivo:
//   - el servidor no tiene nada todavía → se sube lo de aquí (si hay algo).
//   - el servidor tiene algo que no se ha traído aquí y aquí no hay nada en juego (sin datos propios, o
//     sin cambios desde la última vez que se sincronizó este dispositivo) → se trae, sin preguntar.
//   - el servidor tiene algo que no se ha traído Y aquí también hay datos propios sin subir (de verdad
//     usaste la app en los dos dispositivos sin que se alcanzaran a combinar) → se combinan los dos con
//     sincFusionar() (js/fusion.js) y se sube el resultado. No se pregunta nada: el progreso se suma, como
//     en cualquier otra app con varios dispositivos.
//   - aquí hay cambios y el servidor no tiene nada más nuevo → se sube.
// ===================================================================
const KEY_SYNC = "medipulse_sync_marca";   // {srv: hora del servidor ya aplicada, hash: de S en ese momento, base: {log, aiSpend} de S en ese momento}
let sincEnCurso = false, sincPendiente = false, sincTimer = null, sincEstado = "";

function sincActiva(){ return typeof cuentaActiva === "function" && cuentaActiva() && !!leerSesion(); }
function sincMarcaLeer(){ try { return JSON.parse(localStorage.getItem(KEY_SYNC) || "null"); } catch(e) { return null; } }
// Hash simple (no criptográfico) para detectar si S cambió desde la última marca, sin tener que guardar
// una segunda copia completa de S (ver sincMarcaGuardar).
function sincHash(txt){ let h = 0; for (let i = 0; i < txt.length; i++) h = (Math.imul(31, h) + txt.charCodeAt(i)) | 0; return h; }
// Guardar aquí una copia completa de S (como se hacía antes, local: JSON.stringify(S)) duplica todo lo que
// save() ya guarda bajo KEY: en un dispositivo con mucho contenido propio (preguntas o fichas de IA con
// textos largos) eso puede superar el cupo de localStorage. El intento entonces falla dentro de este mismo
// try/catch, en silencio, y la marca se queda vieja o nunca llega a existir — el próximo sync la trata
// como si este dispositivo nunca hubiera sincronizado y vuelve a sumar como "nuevo" lo que ya se había
// subido, duplicando los casos. Por eso aquí solo se guarda lo que sincFusionar() de verdad necesita como
// `base` (S.log y S.aiSpend) más un hash de todo S, mucho más chico que una segunda copia completa.
// `estado` es lo que se sabe que coincide con el servidor (por defecto S). Con conIds=false (una copia
// importada a mano) no se guardan huellas: nada de ahí se puede dar por borrado en el servidor.
function sincMarcaGuardar(srv, estado = S, conIds = true){
  try { localStorage.setItem(KEY_SYNC, JSON.stringify({srv, hash: sincHash(JSON.stringify(estado)), base: {log: estado.log, aiSpend: estado.aiSpend, ids: conIds ? fusHuellas(estado) : undefined}})); } catch(e) {}
}

// Los datos de este dispositivo son de una cuenta: con otra no se suben ni se mezclan.
const KEY_DUENO = "medipulse_sync_dueno";
const sincCorreo = () => ((leerSesion() || {}).email || "").toLowerCase();
function sincDueno(){ try { return localStorage.getItem(KEY_DUENO) || ""; } catch(e) { return ""; } }
function sincAdoptar(correo){ try { correo ? localStorage.setItem(KEY_DUENO, correo) : localStorage.removeItem(KEY_DUENO); } catch(e) {} }
function sincDeOtraCuenta(){
  const dueno = sincDueno(), yo = sincCorreo();
  if (!yo) return false;
  if (dueno && dueno !== yo && hasData()) return true;
  if (dueno && dueno !== yo) try { localStorage.removeItem(KEY_SYNC); } catch(e) {}
  sincAdoptar(yo); return false;
}
async function sincEmpezarLimpio(){
  if (!confirm("Se borran de este dispositivo el progreso y el contenido de la otra cuenta. Lo que no se haya sincronizado se pierde: si hace falta, descarga antes la copia de seguridad. ¿Continuar?")) return;
  try { localStorage.removeItem(KEY_SYNC); localStorage.removeItem(KEY_ANTES); } catch(e) {}
  S = BLANK(); sincAdoptar(sincCorreo()); espColores(); rebuild(); save(); applyTheme(); refreshChips(); renderDataWarn(); renderProg();
  await sincronizar();
}
function sincLocalCambio(){ const m = sincMarcaLeer(); return !m || m.hash !== sincHash(JSON.stringify(S)); }

async function sincHttp(metodo, ruta, cuerpo, extra){
  const s = leerSesion();
  const r = await fetch(MP_SERVIDOR.url.replace(/\/+$/, "") + "/rest/v1/" + ruta, {method: metodo,
    headers: Object.assign({apikey: MP_SERVIDOR.anon, authorization: "Bearer " + s.access, "content-type": "application/json"}, extra || {}),
    body: cuerpo !== undefined ? JSON.stringify(cuerpo) : undefined});
  if (!r.ok) { const e = new Error("HTTP " + r.status); e.status = r.status; throw e; }
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
async function sincEmpujar(){
  // Copia de lo que se manda: lo que cambie mientras sube queda pendiente para el próximo sync.
  const enviado = JSON.parse(JSON.stringify(await datosConImagenes()));
  const filas = await sincHttp("POST", "progreso?on_conflict=user_id", [{datos: enviado}], {Prefer: "resolution=merge-duplicates,return=representation"});
  delete enviado._imagenes;
  const fila = filas && filas[0];
  // Si el POST no lanzó error, lo de aquí ya quedó en el servidor, aunque la respuesta no traiga la fila
  // (puede pasar). Guardar la marca siempre, con srv=null cuando no se sabe su hora exacta: el próximo
  // sync no verá "cambios sin subir" en este dispositivo y, si el servidor sí tiene algo más nuevo de
  // otro lado, se trae sin preguntar — nunca se vuelve a sumar lo que ya se subió aquí.
  sincMarcaGuardar(fila ? fila.actualizado : null, enviado);
}

// El ciclo completo: trae el estado del servidor y decide. Se puede llamar todas las veces que haga
// falta (al entrar, al volver a primer plano, al reconectar, 4 s después de cada cambio): si ya hay uno
// en curso, se encola y se repite al terminar.
async function sincronizar(){
  if (!sincActiva()) return;
  if (sincDeOtraCuenta()) { sincEstado = "otra-cuenta"; sincPintar(); return; }
  if (sincEnCurso) { sincPendiente = true; return; }
  sincEnCurso = true; sincEstado = "sincronizando"; sincPintar();
  try {
    const filas = await sincHttp("GET", "progreso?select=datos,actualizado");
    const remoto = filas && filas[0], marca = sincMarcaLeer();
    const remotoNuevo = !!remoto && (!marca || marca.srv !== remoto.actualizado);
    const hayDatos = typeof hasData === "function" && hasData(), cambioLocal = sincLocalCambio();
    if (!remoto){
      if (hayDatos) await sincEmpujar();
    } else if (remotoNuevo){
      // Lo del servidor no se ha traído aquí todavía. Solo hace falta combinar si aquí también hay datos
      // propios sin subir; si aquí no hay nada en juego, se trae sin más.
      if (hayDatos && cambioLocal){
        // El último S que este dispositivo sabía igual al servidor: lo que hay de más desde ahí es lo
        // único que debe sumarse (ver fusDiaConBase en fusion.js). Sin marca (primer sync de este
        // dispositivo) no hay nada en común todavía: {} dice que todo lo de aquí es nuevo.
        const base = marca ? marca.base : {};
        // La marca queda en lo que tiene el servidor: si la subida falla, lo de aquí sigue pendiente.
        const enServidor = JSON.parse(JSON.stringify(remoto.datos)); delete enServidor._imagenes;
        await aplicarRespaldo(sincFusionar(S, remoto.datos, base), {avisar: false, sync: true});
        sincMarcaGuardar(remoto.actualizado, enServidor);
        await sincEmpujar();
        toast("Progreso combinado con tu otro dispositivo ✓");
      } else { await aplicarRespaldo(Object.assign({}, remoto.datos), {avisar: false, sync: true}); sincMarcaGuardar(remoto.actualizado); }
    } else if (cambioLocal) await sincEmpujar();
    sincEstado = "sincronizado";
    if (sincTimer) { clearTimeout(sincTimer); sincTimer = null; }
  } catch(e) { sincEstado = navigator.onLine === false ? "sin-conexion" : "error"; }
  sincEnCurso = false; sincPintar();
  if (sincPendiente) { sincPendiente = false; sincronizar(); }
}
// 4 s después de cada cambio (save()), para no mandar una petición por cada tecla.
function sincMarcar(){ if (!sincActiva()) return; clearTimeout(sincTimer); sincTimer = setTimeout(sincronizar, 4000); }
// Al pasar a segundo plano o cerrar: sincroniza ya, no espera los 4 s.
function sincFlush(){ if (sincActiva() && sincTimer) { clearTimeout(sincTimer); sincTimer = null; sincronizar(); } }
function sincPintar(){ if (typeof renderCuentaInfo === "function") renderCuentaInfo(); }

function sincEstadoHTML(){
  if (!sincActiva()) return "";
  if (sincEstado === "otra-cuenta") return `<p class="xs muted" style="margin:4px 0">⚠️ En este dispositivo hay datos de otra cuenta (${esc(sincDueno())}): la sincronización está en pausa para no mezclarlos.</p><button class="btn sm" id="otraCuentaBtn">Borrarlos de aquí y usar mi cuenta</button>`;
  const txt = {sincronizando: "🔄 Sincronizando…", sincronizado: "✓ Sincronizado con tu cuenta", error: "⚠️ No se pudo sincronizar. Se reintentará.", "sin-conexion": "📴 Sin conexión: se sincronizará cuando haya internet."}[sincEstado];
  return txt ? `<p class="xs muted" style="margin:4px 0 0">${esc(txt)}</p>` : "";
}

document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") sincronizar(); else sincFlush(); });
window.addEventListener("pagehide", sincFlush);
window.addEventListener("online", sincronizar);
sincronizar();
