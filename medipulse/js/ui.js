// ===================================================================
// UI BÁSICA
// ===================================================================
// Dirección pública de la app (si cambia el nombre del repositorio, se cambia solo aquí y en README/MAPA).
const APP_URL = "https://doktorsmtih23.github.io/Medipulse/medipulse/";
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
// El enunciado de un caso solo admite el resaltado <span class='hy'>; todo lo demás se escapa. Se aplica al guardar
// (packs importados) y siempre al mostrar, así una vía nueva que olvide sanear no puede inyectar HTML.
function sanitizeVig(v){
  const decoded = String(v).replace(/[\u0001\u0002]/g, "")
    .replace(/<span class=['"]hy['"]>([\s\S]*?)<\/span>/gi, "\u0001$1\u0002").replace(/<[^>]*>/g, "")
    .replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&");
  return esc(decoded).replace(/\u0001/g, "<span class='hy'>").replace(/\u0002/g, "</span>");
}
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("on"); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("on"),2600); }
// Apariencia: combinación de colores (S.palette) y modo (S.theme: "light", "dark" o null = automático, sigue al
// teléfono). Se guarda en este dispositivo. Los colores salen de css/app.css (data-pal) y SPEC_PALETAS.
// [id, nombre, fondo, pulso, botón, detalle] — los últimos cuatro solo pintan la muestra del selector.
const PALETAS = [
  ["bosque", "Bosque y terracota", "#f3efe6", "#2f5d50", "#2f5d50", "#e07a5f"],
  ["petroleo", "Petróleo y salmón", "#eef5f4", "#e36414", "#0f4c5c", "#fbc4ab"],
  ["marino", "Marino y mostaza", "#f6f1e7", "#e9a03b", "#14213d", "#f2b134"],
  ["turquesa", "Turquesa clásico", "#f6f7fb", "#0891b2", "#0891b2", "#fde68a"]
];
const paletaActual = () => PALETAS.some(p => p[0] === S.palette) ? S.palette : "bosque";
function applyTheme(){
  const r = document.documentElement;
  if (S.theme) r.dataset.theme = S.theme; else delete r.dataset.theme;
  const pal = paletaActual();
  r.dataset.pal = pal;
  Object.assign(SPEC_COLOR, SPEC_PALETAS[pal]); espColores();
  const m = document.querySelector('meta[name="theme-color"]'), bg = getComputedStyle(r).getPropertyValue("--bg").trim();
  if (m && bg) m.content = bg;
}
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => { if (!S.theme) applyTheme(); });
const ECG_MINI = "0,10 20,10 26,2 32,15 38,10 60,10 66,2 72,15 78,10 120,10";
function renderApariencia(){
  const d = $("#apariencia"), pal = paletaActual(), modo = S.theme || "auto";
  d.innerHTML = `<form method="dialog" class="hoja">
    <div class="hoja-tit"><h2>Apariencia</h2><button class="iconbtn" value="cerrar" aria-label="Cerrar">✕</button></div>
    <p class="small muted">Se guarda en este dispositivo. Puedes cambiarla cuando quieras.</p>
    <p class="hoja-lbl">COLORES</p>
    <div class="pal-grid">${PALETAS.map(([id, nom, bg, pulso, boton, det]) => `
      <button type="button" class="pal${id === pal ? " on" : ""}" data-pal="${id}" aria-pressed="${id === pal}">
        <span class="pal-mini" style="background:${bg}"><svg viewBox="0 0 120 16" preserveAspectRatio="none" aria-hidden="true"><polyline fill="none" stroke="${pulso}" stroke-width="2.5" points="${ECG_MINI}"/></svg>
        <i style="background:${boton}"></i><i style="background:${det};width:60%"></i></span>
        <span class="pal-n">${nom}${id === pal ? ' <span class="pal-ck">✓</span>' : ""}</span></button>`).join("")}</div>
    <p class="hoja-lbl">MODO</p>
    <div class="modo-seg">${[["light", "☀️ Claro"], ["dark", "🌙 Oscuro"], ["auto", "🔄 Automático"]].map(([v, t]) =>
      `<button type="button" data-modo="${v}" class="${v === modo ? "on" : ""}" aria-pressed="${v === modo}">${t}</button>`).join("")}</div>
    <p class="xs muted" style="margin-top:8px">Automático sigue el modo de tu teléfono.</p>
  </form>`;
  d.querySelectorAll("[data-pal]").forEach(b => b.onclick = () => { S.palette = b.dataset.pal; cambioApariencia(); });
  d.querySelectorAll("[data-modo]").forEach(b => b.onclick = () => { S.theme = b.dataset.modo === "auto" ? null : b.dataset.modo; cambioApariencia(); });
}
function cambioApariencia(){ save(); applyTheme(); renderApariencia(); if (["hoy", "banco", "tarjetas", "prog"].includes(currentView)) vistas()[currentView](); }
$("#themeBtn").onclick = () => { renderApariencia(); $("#apariencia").showModal(); };
$("#apariencia").addEventListener("click", e => { if (e.target.id === "apariencia") e.target.close(); });
// Listas plegadas: la pantalla queda limpia y cada lista se abre con un toque. Se recuerda si el
// usuario la abrió, para que siga abierta al redibujar la pantalla.
const PLEG = {};
function plegable(id, resumen, cuerpo, abierta = false){
  const open = id in PLEG ? PLEG[id] : abierta;
  return `<details class="pleg" data-pleg="${id}" ${open ? "open" : ""}><summary>${resumen}</summary><div class="pleg-in">${cuerpo}</div></details>`;
}
document.addEventListener("toggle", e => { const d = e.target; if (d && d.dataset && d.dataset.pleg) PLEG[d.dataset.pleg] = d.open; }, true);
let currentView = "hoy";
function go(v){
  if (sess && v!=="sess" && !confirmLeave()) return;
  currentView = v;
  // Durante una sesión (casos, examen, diagnóstico) se ocultan la barra y los contadores: menos distracción y ningún toque sin querer.
  document.body.classList.toggle("en-sesion", v === "sess");
  document.querySelectorAll(".view").forEach(el=>el.classList.toggle("on", el.id==="v-"+v));
  const grupo = GRUPO_DE[v] || v;
  document.querySelectorAll("nav.bottom button").forEach(b=>b.classList.toggle("on", b.dataset.go===grupo));
  subPestanas(v);
  vistas()[v]?.();
  scrollTo(0,0);
}
// Barra de abajo con 5 grupos (prueba de usabilidad: 7 pestañas eran demasiadas). Cada pantalla pertenece a uno;
// dentro de un grupo con varias pantallas, una fila de sub-pestañas arriba lleva de una a otra.
const GRUPO_DE = {banco: "banco", tarjetas: "banco", new: "banco", estudio: "estudio", mbe: "estudio",
  lib: "lib", src: "lib", check: "lib", guide: "lib", rep: "lib", apuntes: "lib", ahorro: "lib", prog: "prog", instalar: "prog"};
function subPestanas(v){
  const g = SUBPESTANAS[GRUPO_DE[v]], sec = $("#v-" + v);
  if (!sec) return;
  let bar = sec.querySelector(":scope > .grupotabs");
  if (!g || !g.some(([k]) => k === v)) { if (bar) bar.remove(); return; }
  if (!bar) { bar = document.createElement("div"); bar.className = "grupotabs"; bar.setAttribute("role", "tablist"); sec.prepend(bar); }
  bar.innerHTML = g.map(([k, t]) => `<button role="tab" data-go="${k}" class="${k === v ? "on" : ""}" aria-selected="${k === v}">${t}</button>`).join("");
}
// Qué dibuja cada pantalla.
const vistas = () => ({hoy:renderHoy, banco:renderBanco, tarjetas:renderHY, prog:renderProg, lib:renderLib, src:renderSrc, check:renderCheck, guide:renderGuide, mbe:renderMbe, new:renderNew, rep:renderRep, apuntes:renderApuntes, instalar:renderInstalar, ahorro:renderAhorro, estudio:renderEstudio, diag:renderDiag});
document.addEventListener("click", e=>{ const g=e.target.closest("[data-go]"); if(g) go(g.dataset.go); });
// Contadores de la cabecera con su nombre visible (en el celular no hay texto emergente).
const ICONO_RACHA = `<svg viewBox="0 0 24 24" class="icono-chip" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
const ICONO_REPASO = `<svg viewBox="0 0 24 24" class="icono-chip" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`;
// Ícono de «esto usa IA»: una chispa, en vez del 🤖 genérico (y el robot ya significa «Android» en instalar.js).
const ICONO_IA = `<svg viewBox="0 0 24 24" width="15" height="15" class="ico-in" aria-hidden="true" fill="currentColor"><path d="M12 2c.8 4.6 1.6 7.1 4.2 9.6-2.6.8-3.4 3.3-4.2 9.4-.8-6.1-1.6-8.6-4.2-9.4C10.4 9.1 11.2 6.6 12 2Z"/><path d="M19 14c.3 1.7.8 2.2 2.2 2.6-1.4.4-1.9.9-2.2 2.6-.3-1.7-.8-2.2-2.2-2.6 1.4-.4 1.9-.9 2.2-2.6Z"/></svg>`;
// Set de íconos lineales para reemplazar emoji usados como marca de control seleccionable (pills de
// «tipo de material», «cómo elegir los casos», etc.), con el mismo trazo que el resto de la UI.
// width/height van como atributo, no solo en .ico-ln: un SVG sin tamaño propio cae al tamaño por
// defecto del navegador (se vio gigante en un caso real) si la clase no llega a aplicarse a tiempo.
const SVG_LINE = p => `<svg viewBox="0 0 24 24" width="15" height="15" class="ico-ln" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICONO_DADO = SVG_LINE(`<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/>`);
const ICONO_DIANA = SVG_LINE(`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>`);
const ICONO_FILTRO = SVG_LINE(`<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="8" cy="7" r="1.6" fill="currentColor" stroke="none"/><circle cx="16" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="10" cy="17" r="1.6" fill="currentColor" stroke="none"/>`);
const ICONO_MICROBIO = SVG_LINE(`<circle cx="12" cy="12" r="5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4l1.4-1.4M17 7l1.4-1.4"/>`);
const ICONO_GUIA_CLINICA = SVG_LINE(`<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/><path d="M9 12l2 2 4-4"/>`);
const ICONO_PASTILLA = SVG_LINE(`<rect x="2" y="9" width="20" height="6" rx="3"/><line x1="12" y1="9" x2="12" y2="15"/>`);
const ICONO_LLAVE = SVG_LINE(`<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.8 2.8-2-2 2.8-2.8Z"/>`);
const ICONO_LIBRO = SVG_LINE(`<path d="M12 6c-1.5-1.3-3.5-2-6-2-1 0-2 .15-3 .4v13.6c1-.25 2-.4 3-.4 2.5 0 4.5.7 6 2 1.5-1.3 3.5-2 6-2 1 0 2 .15 3 .4V4.4c-1-.25-2-.4-3-.4-2.5 0-4.5.7-6 2Z"/><path d="M12 6v14"/>`);
const ICONO_PAQUETE = SVG_LINE(`<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>`);
const ICONO_ETIQUETA = SVG_LINE(`<path d="M20.5 12.8 12.7 20.6a2 2 0 0 1-2.8 0l-6.5-6.5a2 2 0 0 1 0-2.8L11.2 3.5 20.5 3v9.8Z"/><circle cx="16.5" cy="7.5" r="1.5" fill="currentColor" stroke="none"/>`);
const ICONO_RELOJ = SVG_LINE(`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>`);
const ICONO_BIRRETE = SVG_LINE(`<path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/><path d="M21 9v6"/>`);
const ICONO_DOCUMENTO = SVG_LINE(`<path d="M6 3.5h9l3 3V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"/><path d="M15 3.5v3h3"/><path d="M8 12h8M8 15.5h8M8 8.5h5"/>`);
const ICONO_CARPETA = SVG_LINE(`<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6Z"/>`);
const ICONO_LAPIZ = SVG_LINE(`<path d="M4 20l1-4L16 5l3 3L8 19l-4 1Z"/><path d="M14 7l3 3"/>`);
const ICONO_ESTETOSCOPIO = SVG_LINE(`<path d="M6 3v6a5 5 0 0 0 10 0V3"/><path d="M4.5 3H7.5M14.5 3h3"/><path d="M11 14v2.5a4.5 4.5 0 0 0 9 0V14"/><circle cx="20" cy="12" r="2"/>`);
const ICONO_DIAMANTE = SVG_LINE(`<path d="M12 2 21 12 12 22 3 12Z"/><path d="M8 12h8"/>`);
const ICONO_SESION_ESTUDIO = SVG_LINE(`<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5c-3.5-.5-6.5 0-8.5 1.5Z"/><path d="M12 6.5V19.5"/>`);
const ICONO_LUPA = SVG_LINE(`<circle cx="10" cy="10" r="6"/><path d="m20 20-5.5-5.5"/>`);
const ICONO_PILA_LIBROS = SVG_LINE(`<path d="M4 4.5h5v15H4z"/><path d="M9 6.5h4.5v13H9z"/><path d="m14.5 6.2 3.8-1 3.3 13.3-3.8 1z"/>`);
const ICONO_BANDERA = SVG_LINE(`<path d="M5 21V4"/><path d="M5 4h13l-3 4 3 4H5"/>`);
const SUBPESTANAS = {banco: [["banco", `${ICONO_ESTETOSCOPIO}Casos`], ["tarjetas", `${ICONO_DIAMANTE}Fichas`]],
  estudio: [["estudio", `${ICONO_SESION_ESTUDIO}Sesión de estudio`], ["mbe", `${ICONO_LUPA}Lectura crítica`]],
  lib: [["lib", `${ICONO_PILA_LIBROS}Fuentes`], ["apuntes", `${ICONO_DOCUMENTO}Mis apuntes`]]};
function refreshChips(){
  const st = streak(), due = dueKeys().length;
  $("#streakChip").innerHTML = `<b>${ICONO_RACHA} ${st}</b><small>${st === 1 ? "día" : "días"}</small>`;
  $("#dueChip").innerHTML = `<b>${ICONO_REPASO} ${due}</b><small>${due === 1 ? "repaso" : "repasos"}</small>`;
}
const fmt = s => { s=Math.max(0,Math.round(s)); return String(s/60|0).padStart(2,"0")+":"+String(s%60).padStart(2,"0"); };
