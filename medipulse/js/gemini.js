// ===================================================================
// IA CON GEMINI (opcional): convive con Claude. El usuario guarda una o las dos claves y elige cuál usar
// en Fuentes («Usar: Claude / Gemini»). Las dos llamadas de la app (callForTool y aiGenerate) preguntan
// aquí qué proveedor corresponde. La API gratuita de Gemini tiene límites de uso: si se llenan o el
// servicio se cae, solo se informa; la app no cambia de proveedor por su cuenta.
// ===================================================================
const KEY_GEMINI = "medipulse_gemini_key";
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/";
// Neon para lo pesado (analizar documentos, generar fichas y casos); Hydrogen para lo ligero y el nivel Económico.
const GEMINI_MODELOS = {pesado: "gemini-4-neon", ligero: "gemini-4-hydrogen"};
const GEMINI_ESPERA_MS = 240000;
let memKeyG = "";
function getKeyGemini(){ try { return localStorage.getItem(KEY_GEMINI) || memKeyG; } catch(e) { return memKeyG; } }
function setKeyGemini(k){ memKeyG = k || ""; try { k ? localStorage.setItem(KEY_GEMINI, k) : localStorage.removeItem(KEY_GEMINI); } catch(e) {} }

// Proveedor en uso: el elegido si tiene clave; si no, el otro si lo tiene.
function proveedor(){
  const kc = !!getKeyClaude(), kg = !!getKeyGemini();
  if (S.aiProv === "gemini") return kg || !kc ? "gemini" : "claude";
  return kc || !kg ? "claude" : "gemini";
}
const nombreProveedor = () => proveedor() === "gemini" ? "Gemini" : "Claude";
// Clave del proveedor en uso: con ella la app sabe si hay IA disponible.
const claveActiva = () => proveedor() === "gemini" ? getKeyGemini() : getKeyClaude();
// Clave solo si el proveedor en uso es Claude: lo que usa la búsqueda web (vigencia de guías) no existe en Gemini.
const claveWeb = () => proveedor() === "claude" ? getKeyClaude() : "";
function elegirProveedor(p){ S.aiProv = p === "gemini" ? "gemini" : "claude"; save(); }
// Frase para los avisos de costo.
function aiCobro(){ return proveedor() === "gemini" ? "con límites de uso" : "se cobra a tu cuenta de Anthropic"; }

function geminiModelo(light){ return light || aiLevel() === "eco" ? GEMINI_MODELOS.ligero : GEMINI_MODELOS.pesado; }

// Convierte el contenido de la llamada (texto o bloques de Claude) en partes de Gemini.
function geminiPartes(user){
  if (typeof user === "string") return [{text: user}];
  return (user || []).map(b => b.type === "image" && b.source ? {inlineData: {mimeType: b.source.media_type, data: b.source.data}} : {text: b.text || ""});
}

function geminiErr(status, cuerpo){
  const raw = (cuerpo && cuerpo.error && cuerpo.error.message) || "";
  if (status === 429 || /quota|rate.?limit|RESOURCE_EXHAUSTED/i.test(raw)) return uerr("Gemini llegó al límite de uso (la versión gratuita tiene límites por minuto y por día). Espera unos minutos e inténtalo de nuevo; lo que tenías hecho en la app no se pierde.", {message: raw});
  if (/API key not valid|API_KEY_INVALID|API key.*expired/i.test(raw) || status === 401) return uerr("La clave de Gemini no es válida. Revísala en Fuentes.", {message: raw});
  if (status === 403) return uerr("Tu clave de Gemini no tiene permiso para esta función o este modelo, o tu país no tiene acceso a la versión gratuita.", {message: raw});
  if (status === 404) return uerr("Gemini no encontró el modelo. Puede haber cambiado de nombre: avísalo para actualizar la app.", {message: raw});
  if (status >= 500) return uerr("Gemini no responde ahora (servicio saturado o caído). Inténtalo de nuevo en unos minutos.", {message: raw});
  return uerr("Gemini rechazó la solicitud" + (raw ? ": " + raw : "."), {message: raw});
}

// Pide a Gemini un resultado estructurado (esquema JSON) y lo devuelve ya convertido a objeto.
async function geminiGenerar({system, parts, schema, light = false}){
  const modelo = geminiModelo(light), ctl = new AbortController(), reloj = setTimeout(() => ctl.abort(), GEMINI_ESPERA_MS);
  const soltar = await pantallaEncendida();
  let r;
  try {
    r = await fetch(GEMINI_URL + modelo + ":generateContent", {method: "POST", signal: ctl.signal,
      headers: {"content-type": "application/json", "x-goog-api-key": getKeyGemini()},
      body: JSON.stringify({systemInstruction: {parts: [{text: system + "\nResponde solo con el JSON que pide el esquema."}]}, contents: [{role: "user", parts}],
        generationConfig: {responseMimeType: "application/json", responseJsonSchema: schema, maxOutputTokens: 32000}})});
  } catch(e) {
    throw uerr(e && e.name === "AbortError" ? "Gemini no respondió a tiempo. Inténtalo de nuevo en unos minutos." : "Sin conexión con Gemini. Esta función necesita internet.", e);
  } finally { clearTimeout(reloj); soltar(); }
  if (!r.ok) throw geminiErr(r.status, await r.json().catch(() => ({})));
  const d = await r.json().catch(() => null), c = d && d.candidates && d.candidates[0];
  if (!c || (d.promptFeedback && d.promptFeedback.blockReason) || /SAFETY|PROHIBITED|BLOCKLIST/.test(c.finishReason || "")) throw uerr("Gemini no procesó esta solicitud.");
  if (c.finishReason === "MAX_TOKENS") throw uerr("La respuesta quedó incompleta. Prueba con menos elementos a la vez.");
  const txt = ((c.content && c.content.parts) || []).filter(p => p.text && !p.thought).map(p => p.text).join("");
  try { return JSON.parse(txt); } catch(e) { throw uerr("La respuesta de Gemini no tuvo el formato esperado. Inténtalo de nuevo."); }
}
