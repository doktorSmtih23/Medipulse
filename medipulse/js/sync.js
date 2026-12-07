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
//     editaste en los dos dispositivos sin que se alcanzaran a combinar) → se pregunta cuál conservar.
//   - aquí hay cambios y el servidor no tiene nada más nuevo → se sube.
// ===================================================================
const KEY_SYNC = "medipulse_sync_marca";   // {srv: hora del servidor ya aplicada, local: S en ese momento}
let sincEnCurso = false, sincPendiente = false, sincTimer = null, sincEstado = "";

function sincActiva(){ return typeof cuentaActiva === "function" && cuentaActiva() && !!leerSesion(); }
function sincMarcaLeer(){ try { return JSON.parse(localStorage.getItem(KEY_SYNC) || "null"); } catch(e) { return null; } }
function sincMarcaGuardar(srv){ try { localStorage.setItem(KEY_SYNC, JSON.stringify({srv, local: JSON.stringify(S)})); } catch(e) {} }
function sincLocalCambio(){ const m = sincMarcaLeer(); return !m || m.local !== JSON.stringify(S); }
// Para el aviso de conflicto: cuántos ítems de progreso tiene un S (local o el que trae el servidor), así
// la persona ve de qué lado hay algo real antes de decidir cuál conservar.
function sincContar(d){
  if (!d) return 0;
  return Object.keys(d.srs || {}).length + (d.userQ || []).length + (d.userC || []).length +
    (d.userH || []).length + (d.notes || []).length + (d.sources || []).length + (d.apuntes || []).length;
}

async function sincHttp(metodo, ruta, cuerpo, extra){
  const s = leerSesion();
  const r = await fetch(MP_SERVIDOR.url.replace(/\/+$/, "") + "/rest/v1/" + ruta, {method: metodo,
    headers: Object.assign({apikey: MP_SERVIDOR.anon, authorization: "Bearer " + s.access, "content-type": "application/json"}, extra || {}),
    body: cuerpo !== undefined ? JSON.stringify(cuerpo) : undefined});
  if (!r.ok) { const e = new Error("HTTP " + r.status); e.status = r.status; throw e; }
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
async function sincEmpujar(){
  const filas = await sincHttp("POST", "progreso?on_conflict=user_id", [{datos: await datosConImagenes()}], {Prefer: "resolution=merge-duplicates,return=representation"});
  const fila = filas && filas[0];
  if (fila) sincMarcaGuardar(fila.actualizado);
}

// El ciclo completo: trae el estado del servidor y decide. Se puede llamar todas las veces que haga
// falta (al entrar, al volver a primer plano, al reconectar, 4 s después de cada cambio): si ya hay uno
// en curso, se encola y se repite al terminar.
async function sincronizar(){
  if (!sincActiva()) return;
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
      // Lo del servidor no se ha traído aquí todavía. Solo hay algo que perder (y por tanto algo que
      // preguntar) si aquí también hay datos propios sin subir; si aquí no hay nada en juego, se trae sin más.
      if (hayDatos && cambioLocal){
        const nAqui = sincContar(S), nOtro = sincContar(remoto.datos);
        const usarRemoto = confirm(`Hay cambios en este dispositivo y en otro, sin combinar todavía.\n\nEste dispositivo tiene ${nAqui} ${nAqui === 1 ? "ítem" : "ítems"} de progreso guardado.\nEl otro dispositivo tiene ${nOtro} ${nOtro === 1 ? "ítem" : "ítems"}.\n\nAceptar: usar los del otro dispositivo (se pierden los ${nAqui} de aquí).\nCancelar: mantener los de aquí (se reemplazan los ${nOtro} del otro).`);
        if (usarRemoto) { await aplicarRespaldo(Object.assign({}, remoto.datos), {avisar: false}); sincMarcaGuardar(remoto.actualizado); toast("Se usaron los datos del otro dispositivo ✓"); }
        else await sincEmpujar();
      } else { await aplicarRespaldo(Object.assign({}, remoto.datos), {avisar: false}); sincMarcaGuardar(remoto.actualizado); }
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
  const txt = {sincronizando: "🔄 Sincronizando…", sincronizado: "✓ Sincronizado con tu cuenta", error: "⚠️ No se pudo sincronizar. Se reintentará.", "sin-conexion": "📴 Sin conexión: se sincronizará cuando haya internet."}[sincEstado];
  return txt ? `<p class="xs muted" style="margin:4px 0 0">${esc(txt)}</p>` : "";
}

document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") sincronizar(); else sincFlush(); });
window.addEventListener("pagehide", sincFlush);
window.addEventListener("online", sincronizar);
sincronizar();
