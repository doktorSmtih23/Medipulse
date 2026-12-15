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
  const pool = QUESTIONS_BANCO.filter(q => specs.includes(q.specialty));
  const due = pool.filter(q => isDue("q"+q.id));
  const unseen = shuffle(pool.filter(q => !S.srs["q"+q.id]));
  const rest = pool.filter(q => S.srs["q"+q.id] && !isDue("q"+q.id)).sort((a,b)=>S.srs["q"+a.id].b - S.srs["q"+b.id].b || S.srs["q"+a.id].due - S.srs["q"+b.id].due);
  const out = []; for (const q of [...due, ...unseen, ...rest]) { if (!out.includes(q)) out.push(q); if (out.length>=n) break; }
  return shuffle(out).map(q => ({t:"q", id:q.id}));
}
function practicarNucleo(){ startSession({label:"Núcleo", tag:"norm", stages:[{name:"Núcleo", items: nucleoItems(5)}]}); }
// La tarjeta de núcleo en Hoy: tres estados posibles (elegir, aviso semanal, practicar).
function renderNucleoBox(){
  const box = $("#nucleoBox"); if (!box) return;
  if (!nucleoVigente()) return renderNucleoSelector(box);
  if (nucleoAvisoPendiente()) return renderNucleoAviso(box);
  renderNucleoCard(box);
}
function renderNucleoSelector(box, sel){
  sel = sel || (S.nucleo && S.nucleo.specs) || [];
  box.innerHTML = `<b class="plandia-h">🧩 Especialidades núcleo</b>
    <p class="xs muted" style="margin:4px 0 0">Elige 4: se practican cada semana aunque no sean tu debilidad.</p>
    <div class="chips" id="nucleoChips" style="margin-top:8px">${NUCLEO_OPCIONES().map(o=>`<button class="chip2${sel.includes(o)?" on":""}" data-nuc="${esc(o)}">${esc(o)}</button>`).join("")}</div>
    <button class="btn primary sm" id="nucleoConfirma" style="margin-top:10px" ${sel.length===4?"":"disabled"}>Confirmar</button>`;
  box.querySelectorAll("[data-nuc]").forEach(b => b.onclick = () => {
    const v = b.dataset.nuc;
    const next = sel.includes(v) ? sel.filter(x=>x!==v) : (sel.length < 4 ? [...sel, v] : sel);
    renderNucleoSelector(box, next);
  });
  $("#nucleoConfirma").onclick = () => { fijarNucleo(sel); save(); renderHoy(); };
}
function renderNucleoAviso(box){
  const specs = S.nucleo.specs;
  box.innerHTML = `<b class="plandia-h">🧩 Nueva semana de núcleo</b>
    <p class="xs muted" style="margin:4px 0 0">¿Sigues con ${specs.map(esc).join(", ")}, o cambias?</p>
    <div class="row" style="gap:10px;margin-top:10px"><button class="btn primary sm" id="nucleoSeguir">Seguir igual</button>
    <button class="linkbtn" id="nucleoEditar">Cambiar</button></div>`;
  $("#nucleoSeguir").onclick = () => { confirmarSemanaNucleo(); save(); renderHoy(); };
  $("#nucleoEditar").onclick = () => { S.nucleo = null; save(); renderHoy(); };
}
function renderNucleoCard(box){
  const specs = S.nucleo.specs;
  box.innerHTML = `<b class="plandia-h">🧩 Núcleo</b>
    <p class="xs muted" style="margin:4px 0 0">${specs.map(esc).join(", ")}</p>
    <div class="row" style="gap:10px;margin-top:10px"><button class="btn primary sm" id="nucGo">Practicar núcleo</button>
    <button class="linkbtn" id="nucleoEditar">Cambiar</button></div>`;
  $("#nucGo").onclick = practicarNucleo;
  $("#nucleoEditar").onclick = () => { S.nucleo = null; save(); renderHoy(); };
}
