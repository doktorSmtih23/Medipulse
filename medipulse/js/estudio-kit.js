// ===================================================================
// SESIÓN DE ESTUDIO · Kit de repaso: al cerrar la última sesión de un tema (o una sesión suelta, sin plan), arma en
// una pantalla lo necesario para consolidarlo sin tener que releer todo: una hoja de una página con las ideas clave
// (de tus fichas y de lo que recordaste), una tabla de errores típicos y cómo corregirlos (de la revisión de la IA
// de esta sesión y de lo que fallaste en el pre/post-test), hasta 10 preguntas de repaso por dificultad y el plan
// de repaso de los próximos 7 días según tu repaso espaciado (S.srs). No usa IA: todo sale de datos que ya tienes.
// ===================================================================
const EST_DIF_ORDEN = {basica: 0, residencia: 1, dificil: 2, avanzada: 3};
// La última sesión de un plan, o una sesión suelta (sin plan): ahí tiene sentido cerrar el tema con un kit.
const estEsFinalDeTema = a => !a.plan || a.plan.k >= a.plan.n - 1;

// Casos del banco sobre el tema, hasta 10, ordenados de más fácil a más difícil (reusa el mismo criterio de estCasos,
// pero sin el límite de 5: aquí sirven para repasar, no solo para el pre-test).
function estKitCasos(tema, src){
  const T = new Set([...dupTokens(tema)].filter(w => !EST_GENERICAS.has(w)));
  if (!T.size) return [];
  const score = q => { const Q = dupTokens([q.topic, String(q.vignette).replace(/<[^>]+>/g, " ")].join(" ")); let c = 0; T.forEach(w => { if (Q.has(w)) c++; }); return c / T.size + (src && q.src === src ? 0.5 : 0); };
  const umbral = T.size <= 2 ? 1 : 0.66;
  return QUESTIONS_BANCO.map(q => [score(q), q]).filter(([s]) => s >= umbral)
    .sort((x, y) => (EST_DIF_ORDEN[x[1].difficulty] || 0) - (EST_DIF_ORDEN[y[1].difficulty] || 0) || y[0] - x[0])
    .slice(0, 10).map(([, q]) => q);
}
// Fichas guardadas de este tema: las que vienen de su documento, o si no hay documento, las que coinciden en el título.
function estKitFichas(a){
  const base = norm(a.tema.split(" · ")[0]);
  return (S.userH || []).filter(h => a.src ? h.src === a.src : norm(h.title).includes(base) || base.includes(norm(h.title)));
}
// Hoja de una página: lo de tus fichas (dato → valor, banderas y trampas) más lo que recordaste en esta sesión si aún no es ficha.
function estKitHoja(a, fichas){
  const de = fichas.flatMap(h => [{t: h.title, b: (h.thresholds || []).map(r => `${r.label} → ${r.val}`)}, h.redFlag && {t: "🚩 " + h.title, b: [h.redFlag]}, h.trap && {t: "⚠️ " + h.title, b: [h.trap]}].filter(Boolean));
  const pts = !a.ficha ? estPuntos(a) : [];
  return {fichas: de, puntos: pts};
}
// Errores típicos: de la revisión de la IA de esta sesión (lo marcado como a medias o incorrecto) y de lo que fallaste
// en el pre/post-test (la trampa y la perla de cada caso del banco; las preguntas de la IA no traen esos campos).
function estKitErrores(a){
  const vistos = new Set(), out = [];
  const add = (error, correccion) => { const k = norm(error).slice(0, 60); if (!error || vistos.has(k)) return; vistos.add(k); out.push({error, correccion: correccion || "Revísalo en tu fuente."}); };
  a.bloques.forEach(b => (b.rev ? b.rev.items : []).forEach(x => { if (x.veredicto !== "correcto") add(x.comentario, x.correccion); }));
  const resp = Object.keys(a.post.resp).length ? a.post.resp : a.pre.resp;
  a.pre.ids.forEach(id => { const q = estQ(a, id); if (!q || !q.trap || !q.pearl) return; if (resp[id] !== q.correct) add(q.trap, q.pearl); });
  return out.slice(0, 12);
}
// Plan de repaso de 7 días: agrupa por día lo que ya tiene fecha en tu repaso espaciado (S.srs); lo que aún no se ha
// repasado ni una vez no tiene fecha todavía, y aparece aparte.
function estKitRepaso(fichas, casos){
  const claves = [...fichas.map(h => "h" + h.id), ...casos.map(q => "q" + q.id)];
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const dias = Array.from({length: 7}, (_, i) => { const d = new Date(hoy.getTime() + i * 864e5); return {d, items: []}; });
  let vencidos = 0, sinAgendar = 0;
  claves.forEach(k => { const r = S.srs[k]; if (!r) return void sinAgendar++;
    const dd = new Date(r.due); dd.setHours(0, 0, 0, 0); const i = Math.round((dd - hoy) / 864e5);
    if (i < 0) vencidos++; else if (i < 7) dias[i].items.push(k); });
  return {dias, vencidos, sinAgendar, total: claves.length};
}
function estKitTitulo(k){ return k[0] === "h" ? (((S.userH || []).find(h => "h" + h.id === k) || {}).title || "Ficha") : (((QUESTIONS.find(q => "q" + q.id === k)) || {}).topic || "Caso"); }

function estKitTexto(a, hoja, errores, casos, rep){
  const L = [`KIT DE REPASO · ${a.tema}`, `MediPulse · ${fmtDate(Date.now())}`, ""];
  L.push("HOJA DE UNA PÁGINA", ...hoja.fichas.flatMap(f => [f.t + ":", ...f.b.map(x => "  · " + x)]));
  if (hoja.puntos.length) L.push("De esta sesión:", ...hoja.puntos.map(p => "  · " + p));
  L.push("", "ERRORES TÍPICOS Y CÓMO CORREGIRLOS", ...errores.map(e => `  · ${e.error}\n    → ${e.correccion}`));
  L.push("", "PREGUNTAS DE REPASO", ...casos.map((q, i) => `  ${i + 1}. (${q.difficulty}) ${strip(q.vignette)}\n     Correcta: ${q.options[q.correct]}`));
  L.push("", "PLAN DE REPASO · PRÓXIMOS 7 DÍAS");
  if (rep.vencidos) L.push(`  Ya tocaba repasar: ${rep.vencidos} ítem${rep.vencidos === 1 ? "" : "s"}.`);
  rep.dias.forEach(d => L.push(`  ${fmtDate(d.d.getTime())}: ${d.items.length ? d.items.map(estKitTitulo).join(", ") : "nada agendado"}`));
  if (rep.sinAgendar) L.push(`  ${rep.sinAgendar} ítem${rep.sinAgendar === 1 ? "" : "s"} aún sin repasar por primera vez: entrará al repaso cuando lo repases.`);
  return L.join("\n");
}

function estKitHTML(a){
  if (!estEsFinalDeTema(a)) return "";
  const fichas = estKitFichas(a), casos = estKitCasos(a.tema.split(" · ")[0], a.src), hoja = estKitHoja(a, fichas), errores = estKitErrores(a), rep = estKitRepaso(fichas, casos);
  if (!hoja.fichas.length && !hoja.puntos.length && !errores.length && !casos.length) return "";
  return `<div class="card stack" id="estKit"><div class="row"><b class="small">📋 Kit de repaso</b><div class="spacer"></div><button class="linkbtn xs" id="estKitDesc">📥 Descargar</button></div>
    <p class="xs muted" style="margin:0">Para consolidar <b>${esc(a.tema.split(" · ")[0])}</b> sin releer todo.</p>
    ${hoja.fichas.length || hoja.puntos.length ? `<div><b class="small">Hoja de una página</b>
      <ul class="small" style="margin:4px 0 0;padding-left:18px">${hoja.fichas.map(f => `<li><b>${esc(f.t)}:</b> ${f.b.map(esc).join(" · ")}</li>`).join("")}${hoja.puntos.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>` : ""}
    ${errores.length ? `<div><b class="small">Errores típicos y cómo corregirlos</b>
      <div class="stack" style="gap:4px;margin-top:4px">${errores.map(e => `<div class="xs"><b>✗ ${esc(e.error)}</b><div class="muted">→ ${esc(e.correccion)}</div></div>`).join("")}</div></div>` : ""}
    ${casos.length ? plegable("estkitq", `<b class="small">Preguntas de repaso</b> <span class="xs muted">${casos.length}</span>`,
      `<div class="stack" style="gap:8px;margin-top:6px">${casos.map((q, i) => `<div class="xs"><b>${i + 1}.</b> <span class="muted">(${q.difficulty})</span> ${sanitizeVig(q.vignette)}${plegable(`estkr${i}`, `<span class="xs">Ver la respuesta</span>`, `<div class="xs" style="margin-top:2px">${esc(q.options[q.correct])}</div>`)}</div>`).join("")}</div>`) : ""}
    <div><b class="small">Plan de repaso · próximos 7 días</b>
      ${rep.vencidos ? `<p class="xs" style="margin:4px 0 0;color:var(--warn)">Ya tocaba repasar ${rep.vencidos} ítem${rep.vencidos === 1 ? "" : "s"}.</p>` : ""}
      <div class="stack" style="gap:2px;margin-top:4px">${rep.dias.map(d => `<div class="xs"><b>${fmtDate(d.d.getTime())}:</b> ${d.items.length ? esc(d.items.map(estKitTitulo).join(", ")) : "<span class=\"muted\">nada agendado</span>"}</div>`).join("")}</div>
      ${rep.sinAgendar ? `<p class="xs muted" style="margin:4px 0 0">${rep.sinAgendar} ítem${rep.sinAgendar === 1 ? "" : "s"} aún sin repasar por primera vez: entra${rep.sinAgendar === 1 ? "" : "n"} al repaso cuando lo repases.</p>` : ""}
      ${!rep.total ? `<p class="xs muted" style="margin:4px 0 0">Convierte tus puntos en ficha para que el repaso espaciado tenga qué agendar.</p>` : ""}</div></div>`;
}
function estBindKit(a){
  $("#estKitDesc") && ($("#estKitDesc").onclick = () => {
    const fichas = estKitFichas(a), casos = estKitCasos(a.tema.split(" · ")[0], a.src), hoja = estKitHoja(a, fichas), errores = estKitErrores(a), rep = estKitRepaso(fichas, casos);
    const el = document.createElement("a"); el.href = URL.createObjectURL(new Blob([estKitTexto(a, hoja, errores, casos, rep)], {type: "text/plain"}));
    el.download = "kit-repaso-" + norm(a.tema.split(" · ")[0]).replace(/[^a-z0-9]+/g, "-").slice(0, 40) + ".txt"; el.click();
  });
}
