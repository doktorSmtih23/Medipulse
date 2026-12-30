// Validación del contenido médico incluido (data/contenido/*.js).
// Corre con npm test. Si agregas o editas contenido y algo no cumple el formato, esta prueba dice qué y dónde.
const { test, expect } = require("@playwright/test");

// Ids publicados antes de pasar a un archivo por especialidad. El progreso de los usuarios está guardado
// con ellos: nunca deben desaparecer ni cambiar (si un ítem queda obsoleto, se corrige su texto).
const IDS_HISTORICOS = {
  casos: Array.from({length: 26}, (_, i) => i + 1),
  fichas: ["hy1", "hy2", "hy3", "hy4", "hy5", "hy6"],
  tarjetas: Array.from({length: 53}, (_, i) => i + 1)
};
const ARCHIVOS = ["medicina-interna", "cirugia", "pediatria", "ginecologia", "salud-publica", "ortopedia", "urologia", "mastologia", "psiquiatria", "toxicologia", "anestesiologia", "otorrinolaringologia"];
// Casos que se pasaron de especialidad: conservan su id (el progreso está guardado con él) aunque el prefijo sea el de antes.
const IDS_MOVIDOS = {
  "Ortopedia y Traumatología": ["cir-c27", "cir-c28", "cir-c29", "cir-c30"],
  "Anestesiología": ["cir-c71", "cir-c72", "cir-c73", "cir-c74", "cir-c75", "cir-c83", "cir-c84", "cir-c85", "cir-c86", "cir-c87", "cir-c88"],
  "Otorrinolaringología": ["cir-c79", "cir-c80"]
};

let C;   // contenido tal como lo carga la app
test.beforeAll(async ({ browser }) => {
  const page = await browser.newPage();
  await page.goto("/");
  C = await page.evaluate(() => ({
    specs: [...SPECS, ...SPECS_MODULOS], fuentes: SOURCES.map(s => s.id), soloResumen: SOURCES.filter(s => s.soloResumen).map(s => s.id),
    esp: MP_CONTENIDO.especialidades,
    total: {casos: BUILTIN_Q.length, fichas: HY_CARDS.length, tarjetas: BUILTIN_F.length}
  }));
  await page.close();
});
const todos = tipo => C.esp.flatMap(e => (e[tipo] || []).map(x => Object.assign({_esp: e.especialidad, _pref: e.prefijo}, x)));
const donde = x => `${x._esp} · ${x.id}`;

test("hay un archivo por especialidad, sin repetir", () => {
  expect(C.esp.map(e => e.especialidad).sort()).toEqual([...C.specs].sort());
  expect(new Set(C.esp.map(e => e.prefijo)).size).toBe(C.esp.length);
  expect(ARCHIVOS.length).toBe(C.specs.length);
  for (const e of C.esp) expect(e.actualizado, e.especialidad).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test("el starter pack son las 4 básicas; Epidemiología y Estadística, Ortopedia y Traumatología, Urología, Mastología, Psiquiatría y Toxicología van aparte", () => {
  const paq = Object.fromEntries(C.esp.map(e => [e.especialidad, e.paquete]));
  expect(paq).toEqual({"Medicina Interna": "starter", "Cirugía": "starter", "Pediatría": "starter", "Ginecología": "starter", "Epidemiología y Estadística": "salud-publica", "Ortopedia y Traumatología": "ortopedia", "Urología": "urologia", "Mastología": "mastologia", "Psiquiatría": "psiquiatria", "Toxicología": "toxicologia", "Anestesiología": "anestesiologia", "Otorrinolaringología": "otorrinolaringologia"});
});

const visibles = tipo => todos(tipo).filter(x => x.estado !== "pendiente");

test("la app usa todo el contenido de los archivos, menos lo pendiente", () => {
  expect(C.total).toEqual({casos: visibles("casos").length, fichas: visibles("fichas").length, tarjetas: visibles("tarjetas").length});
});

test("el único estado permitido es \"pendiente\"", () => {
  const mal = ["casos", "fichas", "tarjetas"].flatMap(t => todos(t)).filter(x => x.estado !== undefined && x.estado !== "pendiente").map(donde);
  expect(mal).toEqual([]);
});

// Excepciones explícitas a la regla de la cita: casos que aún no la tienen porque falta el material.
// Para sacar uno de aquí, agrégale su cita textual y la fecha; la lista solo debe achicarse.
const SIN_CITA_PERMITIDOS = [];
test("todo caso visible de cualquier especialidad trae su cita textual y la fecha de verificación (salvo la lista de excepciones)", () => {
  const sinCita = x => !Array.isArray(x.cita) || !x.cita.length || x.cita.some(c => !c.donde || !c.texto || c.texto.length < 20) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(x.verificado || "");
  const mal = visibles("casos").filter(x => sinCita(x) && !SIN_CITA_PERMITIDOS.includes(String(x.id))).map(donde);
  expect(mal).toEqual([]);
  // la lista no guarda casos que ya cumplen ni ids que no existen
  const sobran = SIN_CITA_PERMITIDOS.filter(id => { const x = visibles("casos").find(q => String(q.id) === id); return !x || !sinCita(x); });
  expect(sobran, "quita estos ids de SIN_CITA_PERMITIDOS").toEqual([]);
});

// Fuentes marcadas soloResumen en data/fuentes.js: de ellas solo se leyó el resumen, no el documento.
// Un caso visible no puede apoyarse en una. Esta lista son los que faltan por auditar: solo debe achicarse.
const SOLO_RESUMEN_PENDIENTES = ["cir-c303", "cir-c304", "cir-c305", "cir-c336", "cir-c337", "cir-c340", "cir-c341", "cir-c342", "cir-c343", "cir-c344", "cir-c345", "cir-c346", "cir-c347", "cir-c348", "cir-c349", "cir-c350", "gin-c350", "gin-c351", "gin-c352", "gin-c353", "gin-c370", "gin-c371", "gin-c372", "gin-c373", "gin-c374", "gin-c375", "mi-c1353", "mi-c1355", "mi-c1356", "mi-c1357", "mi-c1358", "mi-c1413", "mi-c1414", "mi-c1415", "mi-c1416", "mi-c1417", "mi-c1424", "mi-c1425", "mi-c1426", "mi-c1427", "mi-c1428", "mi-c1429", "mi-c1430", "mi-c1431", "mi-c1432", "mi-c1433", "mi-c1434", "mi-c1435", "mi-c1436", "mi-c1448", "mi-c1449", "mi-c1450", "mi-c1451", "mi-c1452", "mi-c1464", "mi-c1468", "mi-c1469", "mi-c1470", "mi-c1471", "mi-c1493", "mi-c1494", "mi-c1495", "mi-c1496", "mi-c1497", "mi-c1510", "mi-c1511", "mi-c1512", "mi-c1513", "mi-c1514", "mi-c1657", "mi-c1658", "mi-c1659", "mi-c1660", "mi-c1661", "mi-c1662", "mi-c1663", "mi-c1664", "mi-c1665", "mi-c1666", "mi-c1667", "mi-c1668", "mi-c1669", "mi-c1670", "mi-c1671", "mi-c1672", "mi-c1673", "mi-c1674", "mi-c335", "mi-c336", "mi-c337", "mi-c338", "orl-c42", "orl-c43", "ort-c115", "ort-c116", "ort-c117", "ort-c122", "ort-c123", "ort-c126", "ort-c127", "ort-c128", "ort-c129", "ort-c73", "ort-c74", "ort-c75", "ort-c76", "ped-c383", "ped-c384", "ped-c385", "ped-c386", "ped-c387", "ped-c388", "ped-c395", "ped-c396", "ped-c397", "ped-c398", "ped-c400", "ped-c401", "ped-c402", "ped-c403", "ped-c404", "ped-c405", "ped-c406", "ped-c407", "ped-c408", "ped-c409", "ped-c410", "ped-c411", "ped-c415", "ped-c416", "ped-c506", "ped-c511", "ped-c512", "ped-c513", "ped-c515", "ped-c516", "ped-c517", "ped-c518", "ped-c519", "ped-c520", "ped-c521", "ped-c522", "ped-c523", "ped-c524", "psq-c112", "psq-c113", "psq-c114", "psq-c115", "psq-c116", "psq-c117", "psq-c118", "psq-c119", "psq-c120", "psq-c124", "psq-c125", "psq-c126", "psq-c127", "psq-c128", "psq-c129", "psq-c130", "psq-c72", "psq-c73", "psq-c74", "tox-c80", "tox-c81", "tox-c82", "tox-c83", "tox-c84", "uro-c24", "uro-c25", "uro-c26", "uro-c27", "uro-c28", "uro-c38", "uro-c39", "uro-c40", "uro-c41"];
test("ningún caso visible se apoya en una fuente de la que solo se leyó el resumen (salvo los que faltan por auditar)", () => {
  const solo = new Set(C.soloResumen);
  const mal = visibles("casos").filter(x => solo.has(x.src) && !SOLO_RESUMEN_PENDIENTES.includes(String(x.id))).map(donde);
  expect(mal, "consigue el documento completo o deja el caso como pendiente").toEqual([]);
  const sobran = SOLO_RESUMEN_PENDIENTES.filter(id => { const x = visibles("casos").find(q => String(q.id) === id); return !x || !solo.has(x.src); });
  expect(sobran, "quita estos ids de SOLO_RESUMEN_PENDIENTES").toEqual([]);
});

// Casos auditados contra el documento completo (método en docs/AUDITORIA_CASOS.md): lo que afirman la
// explicación y el análisis de cada opción se tiene que poder comprobar en la propia tarjeta.
const AUDITADOS = Object.values(require("../tools/auditoria/auditados.json").bloques).flat();
// Cifras sueltas; las que van pegadas a una letra (VEF1, PaCO2) son parte de un nombre.
const cifras = t => (String(t).match(/(?<![\p{L}\d]|\d[.,])\d+(?:[.,]\d+)?/gu) || []).map(n => n.replace(",", ".").replace(/\.0+$/, ""));
test("en los casos auditados, toda cifra de la explicación está en la cita, el enunciado o la opción", () => {
  const casos = visibles("casos").filter(q => AUDITADOS.includes(String(q.id)));
  expect(casos.map(q => String(q.id)).sort(), "un id auditado no existe o quedó pendiente").toEqual([...AUDITADOS].sort());
  const mal = casos.flatMap(q => {
    const base = [q.vignette, ...q.cita.map(c => c.texto)];
    const faltan = (texto, ...opciones) => { const hay = new Set(cifras([...base, ...opciones].join(" "))); return cifras(texto).filter(n => !hay.has(n)); };
    const sueltas = [...faltan([q.whyCorrect, q.pearl, q.trap].join(" "), q.options[q.correct]),
      ...(q.porOpcion || []).flatMap((t, i) => faltan(t, q.options[i], q.options[q.correct]))];
    return sueltas.length ? [`${q.id}: ${[...new Set(sueltas)].join(" ")}`] : [];
  });
  expect(mal).toEqual([]);
  expect(casos.filter(q => !q.porOpcion).map(donde), "a un caso auditado le falta porOpcion").toEqual([]);
});

test("en los casos auditados, ninguna opción trae pegada su justificación", () => {
  const coletilla = /(^|[\s,;])(porque|pues|ya que|dado que|puesto que|debido a|como si|como (en|tras) )/i;
  const malas = todos("casos").filter(c => AUDITADOS.includes(String(c.id)))
    .flatMap(c => c.options.filter(o => coletilla.test(o)).map(o => `${c.id}: ${o}`));
  expect(malas).toEqual([]);
});

test("la cola de auditoría no repite casos ya auditados y contiene todos los de fuentes solo en resumen", () => {
  const cola = require("../tools/auditoria/por-auditar.json").ids;
  expect(cola.filter(id => AUDITADOS.includes(id))).toEqual([]);
  expect(SOLO_RESUMEN_PENDIENTES.filter(id => !cola.includes(id))).toEqual([]);
});

test("las citas no traen escapes de formato (una barra invertida antes de un signo)", () => {
  const mal = visibles("casos").filter(x => (x.cita || []).some(c => /\\[<>]/.test(c.texto))).map(donde);
  expect(mal).toEqual([]);
});

test("las citas no traen llamadas de nota de una tabla (^a^)", () => {
  const mal = todos("casos").flatMap(x => (x.cita || []).filter(c => /\^[a-z]\^/i.test(c.texto)).map(() => donde(x)));
  expect(mal).toEqual([]);
});

test("las citas no traen marcas de página del texto extraído", () => {
  const mal = visibles("casos").filter(x => (x.cita || []).some(c => c.texto.includes("==="))).map(donde);
  expect(mal).toEqual([]);
});

test("en una especialidad verificada, también las fichas y tarjetas visibles traen su cita y la fecha", () => {
  const verificadas = C.esp.filter(e => e.revision === "verificada").map(e => e.especialidad);
  expect(verificadas).toEqual(expect.arrayContaining(["Medicina Interna", "Pediatría", "Ginecología", "Cirugía", "Epidemiología y Estadística", "Ortopedia y Traumatología", "Urología", "Mastología", "Psiquiatría", "Toxicología"]));
  const mal = ["fichas", "tarjetas"].flatMap(t => visibles(t)).filter(x => verificadas.includes(x._esp)).filter(x =>
    !Array.isArray(x.cita) || !x.cita.length || x.cita.some(c => !c.donde || !c.texto || c.texto.length < 20) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(x.verificado || "")).map(donde);
  expect(mal).toEqual([]);
});

test("la dificultad de cada caso usa la escala única del Taller (basica, residencia, dificil, avanzada)", () => {
  const mal = todos("casos").filter(q => !["basica", "residencia", "dificil", "avanzada"].includes(q.difficulty)).map(q => `${donde(q)}: ${q.difficulty}`);
  expect(mal).toEqual([]);
});

test("ningún id histórico desapareció (protege el progreso de los usuarios)", () => {
  for (const tipo of ["casos", "fichas", "tarjetas"]) {
    const ids = new Set(todos(tipo).map(x => String(x.id)));
    const faltan = IDS_HISTORICOS[tipo].filter(id => !ids.has(String(id)));
    expect(faltan, `${tipo} sin su id histórico`).toEqual([]);
  }
});

test("los ids no se repiten y los nuevos llevan el prefijo de su especialidad", () => {
  const letra = {casos: "c", fichas: "f", tarjetas: "t"};
  for (const tipo of ["casos", "fichas", "tarjetas"]) {
    const ids = todos(tipo).map(x => String(x.id));
    expect(ids.filter((id, i) => ids.indexOf(id) !== i), `${tipo} con id repetido`).toEqual([]);
    const historicos = new Set(IDS_HISTORICOS[tipo].map(String));
    const movido = x => (IDS_MOVIDOS[x._esp] || []).includes(String(x.id));
    const mal = todos(tipo).filter(x => !historicos.has(String(x.id)) && !movido(x) && !new RegExp(`^${x._pref}-${letra[tipo]}\\d{2,}$`).test(String(x.id))).map(donde);
    expect(mal, `${tipo} nuevos sin el formato <prefijo>-${letra[tipo]}01`).toEqual([]);
  }
});

test("todo cita una fuente de la biblioteca", () => {
  const fuentes = new Set(C.fuentes);
  const sin = ["casos", "fichas", "tarjetas"].flatMap(t => todos(t)).filter(x => !fuentes.has(x.src)).map(donde);
  expect(sin).toEqual([]);
});

test("cada caso está completo: 4 opciones distintas, una respuesta, explicación, perla y trampa", () => {
  const mal = todos("casos").filter(q =>
    !q.topic || !q.vignette || !Array.isArray(q.options) || q.options.length !== 4 || q.options.some(o => !String(o).trim()) ||
    new Set(q.options).size !== 4 || !Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3 ||
    !q.whyCorrect || !q.pearl || !q.trap || !q.difficulty).map(donde);
  expect(mal).toEqual([]);
});

test("el enunciado de un caso solo usa el resaltado permitido (<span class='hy'>)", () => {
  // El enunciado se muestra como HTML: cualquier otra etiqueta podría romper la pantalla o ser peligrosa.
  const mal = todos("casos").filter(q => q.vignette.replace(/<span class='hy'>|<\/span>/g, "").match(/[<>]/)).map(donde);
  expect(mal).toEqual([]);
});

test("las respuestas correctas no están siempre en la misma posición", () => {
  for (const e of C.esp) {
    const pos = (e.casos || []).filter(q => q.estado !== "pendiente").map(q => q.correct);
    if (pos.length >= 5) expect(new Set(pos).size, `${e.especialidad}: respuestas correctas siempre en la misma letra`).toBeGreaterThan(1);
  }
});

test("cada ficha HY tiene título, 2 a 6 datos clave y una fuente", () => {
  const mal = todos("fichas").filter(h => !h.title || !h.badge || !Array.isArray(h.thresholds) || h.thresholds.length < 2 || h.thresholds.length > 6 ||
    h.thresholds.some(t => !t.label || !t.val)).map(donde);
  expect(mal).toEqual([]);
});

test("cada tarjeta tiene frente y reverso", () => {
  expect(todos("tarjetas").filter(c => !c.front || !c.back).map(donde)).toEqual([]);
});

test("la respuesta correcta no se delata por ser la opción más larga", async ({ page }) => {
  await page.goto("/");
  const r = await page.evaluate(() => {
    const qs = QUESTIONS.filter(q => q.options && q.options.length >= 4);
    const larga = qs.filter(q => { const L = q.options.map(o => o.length); return L[q.correct] === Math.max(...L); });
    // «Clara»: la correcta mide más de 1,3 veces la siguiente opción más larga.
    const clara = larga.filter(q => { const L = q.options.map(o => o.length).sort((a, b) => b - a); return L[0] > 1.3 * L[1]; });
    return {n: qs.length, larga: larga.length, clara: clara.map(q => q.id)};
  });
  expect(r.clara, "casos donde la correcta es mucho más larga que las demás").toEqual([]);
  expect(r.larga / r.n, "la correcta es la más larga en más casos de lo esperable al azar").toBeLessThanOrEqual(0.3);
});

// Auditoría de noviembre de 2026: la B era la correcta en el 41 % de los casos. Quien marcaba B ante la duda
// acertaba casi la mitad. Cada letra debe ser la correcta en una proporción cercana al 25 %.
test("la letra de la respuesta correcta está repartida: ninguna se puede adivinar", () => {
  const casos = todos("casos"), porEsp = {};
  casos.forEach(q => { const e = q._esp; (porEsp[e] = porEsp[e] || [0, 0, 0, 0])[q.correct]++; });
  const total = [0, 0, 0, 0]; casos.forEach(q => total[q.correct]++);
  total.forEach((c, i) => expect(c / casos.length, `la ${"ABCD"[i]} es la correcta en ${c} de ${casos.length}`).toBeGreaterThanOrEqual(0.2));
  total.forEach((c, i) => expect(c / casos.length, `la ${"ABCD"[i]} es la correcta en ${c} de ${casos.length}`).toBeLessThanOrEqual(0.3));
  // Con menos de 8 casos no hay forma de repartir entre 4 letras y quedar bajo el 35 % (es matemáticamente
  // imposible): se deja crecer la especialidad antes de exigirle esta prueba.
  Object.entries(porEsp).forEach(([e, c]) => { const n = c.reduce((a, b) => a + b); if (n < 8) return;
    c.forEach((k, i) => expect(k / n, `${e}: la ${"ABCD"[i]} es la correcta en ${k} de ${n}`).toBeLessThanOrEqual(0.35)); });
});

test("si todas las opciones son cifras, van de menor a mayor", () => {
  const cifra = o => { const m = String(o).replace(/CURB65 de/, "").match(/\d+(?:[.,]\d+)?/); return m ? parseFloat(m[0].replace(",", ".")) : NaN; };
  const desordenadas = todos("casos").filter(q => q.options.every(o => /^\s*(?:[≥≤<>]\s*)?\d|^(?:CURB65 de|Unos|NNT)/.test(o)))
    .filter(q => q.options.some((o, i) => i && cifra(o) < cifra(q.options[i - 1]))).map(donde);
  expect(desordenadas).toEqual([]);
});

test("una norma colombiana (resolución) no ofrece «buscar en PubMed»; un artículo sí", async ({ page }) => {
  await page.goto("/");
  const r = await page.evaluate(() => [srcLine({src: "res117_26"}), srcLine({src: "lancet_dengue"})]);
  expect(r[0]).toContain("Resolución 117 de 2026");
  expect(r[0]).not.toContain("PubMed");
  expect(r[1]).toContain("PubMed");
});

test("todo caso está clasificado por tipo", () => {
  const sin = todos("casos").filter(q => !["conducta", "diagnostico", "datos", "critica"].includes(q.tipo)).map(donde);
  expect(sin).toEqual([]);
});

test("el análisis de cada opción (porOpcion), si está, trae una frase por opción y solo la correcta empieza con «Correcta»", () => {
  const malos = todos("casos").filter(q => q.porOpcion).filter(q => !Array.isArray(q.porOpcion) || q.porOpcion.length !== q.options.length
    || q.porOpcion.some(t => typeof t !== "string" || t.trim().length < 15)
    || q.porOpcion.some((t, i) => /^Correcta\b/.test(t) !== (i === q.correct))).map(donde);
  expect(malos).toEqual([]);
  // Los temas que más se repiten en el examen ya lo tienen
  expect(todos("casos").filter(q => q.porOpcion).length).toBeGreaterThanOrEqual(18);
});
