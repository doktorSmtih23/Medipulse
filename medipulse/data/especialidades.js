// Especialidades y sus colores (las usan las estadísticas, los filtros y la IA).
// Las 4 básicas del examen (paquete "starter"), Epidemiología y Estadística (antes «Salud Pública») y Ortopedia y Traumatología (módulos aparte). Una urgencia va en la especialidad del paciente.
const SPECS = ["Medicina Interna","Cirugía","Pediatría","Ginecología","Epidemiología y Estadística","Ortopedia y Traumatología"];
// Especialidades incluidas que aún no entran al diagnóstico, al plan ni a las sugerencias de Hoy (tienen pocos
// casos): sí aparecen en Casos, Fichas, Progreso y vulnerabilidades. Cuando tengan unos 10 casos se pueden pasar a SPECS.
const SPECS_MODULOS = ["Urología","Mastología","Psiquiatría","Toxicología","Anestesiología","Otorrinolaringología"];
// Colores de cada especialidad según la combinación de colores elegida en Apariencia (js/ui.js). Bosque y
// terracota es la de inicio; «turquesa» conserva los colores de antes. SPEC_COLOR siempre tiene los vigentes.
const SPEC_PALETAS = {
  bosque:   {"Medicina Interna":"#3f8f78","Urgencias":"#c8553d","Cirugía":"#c8643f","Pediatría":"#7d9f3e","Ginecología":"#c25a80","Epidemiología y Estadística":"#c98a2a","Ortopedia y Traumatología":"#5f84a8","Urología":"#4f7d8c","Mastología":"#9b5d9e","Psiquiatría":"#7a6aa8","Toxicología":"#8a6d1f","Anestesiología":"#6a8f6f","Otorrinolaringología":"#b5894a"},
  petroleo: {"Medicina Interna":"#1d7c8f","Urgencias":"#9a031e","Cirugía":"#e36414","Pediatría":"#3a9d8f","Ginecología":"#d1495b","Epidemiología y Estadística":"#b7791f","Ortopedia y Traumatología":"#5c6fa8","Urología":"#2f6f8f","Mastología":"#a855a0","Psiquiatría":"#6d5bb5","Toxicología":"#6b8e23","Anestesiología":"#4f8f6a","Otorrinolaringología":"#c17a2e"},
  marino:   {"Medicina Interna":"#3d5a9e","Urgencias":"#d1495b","Cirugía":"#e09a2b","Pediatría":"#2a9d8f","Ginecología":"#d1495b","Epidemiología y Estadística":"#b8862b","Ortopedia y Traumatología":"#6b5ca5","Urología":"#4a7c9b","Mastología":"#9b4f96","Psiquiatría":"#7b68a6","Toxicología":"#7a5c2e","Anestesiología":"#4f9b7c","Otorrinolaringología":"#b87f3a"},
  turquesa: {"Medicina Interna":"#0891b2","Urgencias":"#e11d48","Cirugía":"#7c3aed","Pediatría":"#059669","Ginecología":"#db2777","Epidemiología y Estadística":"#b45309","Ortopedia y Traumatología":"#2563eb","Urología":"#0369a1","Mastología":"#c026d3","Psiquiatría":"#9333ea","Toxicología":"#65a30d","Anestesiología":"#0d9488","Otorrinolaringología":"#ea580c"}
};
const SPEC_COLOR = Object.assign({}, SPEC_PALETAS.bosque);
// ¿Es este color el de la especialidad en alguna combinación? (las fichas guardadas con el color de antes siguen la combinación vigente).
const colorDePaleta = (spec, c) => Object.values(SPEC_PALETAS).some(p => p[spec] && String(c).toLowerCase() === p[spec]);

// Nombre vigente de una especialidad: acepta el anterior («Salud Pública») y variantes que traen otras IA o packs.
function specCanon(x){
  const t = String(x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (/salud publica|epidemiolog|bioestad|estadistic/.test(t)) return "Epidemiología y Estadística";
  if (/ortoped|traumatolog/.test(t)) return "Ortopedia y Traumatología";
  if (/^urgencias?$/.test(t.trim())) return "Medicina Interna";
  if (/^urolog/.test(t.trim())) return "Urología";
  if (/^mastolog|^patologia mamaria/.test(t.trim())) return "Mastología";
  if (/^psiquiatr|^salud mental/.test(t.trim())) return "Psiquiatría";
  if (/^toxicolog/.test(t.trim())) return "Toxicología";
  if (/^anestesiolog|^anestesia$/.test(t.trim())) return "Anestesiología";
  if (/^otorrinolaringolog|^otorrino$/.test(t.trim())) return "Otorrinolaringología";
  return SPECS.find(s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() === t.trim()) || x;
}

// Subespecialidades de Medicina Interna: se sacan del área del tema («Síncope · …» es Cardiología), sin
// cambiar la especialidad del caso, que sigue contando en el diagnóstico y el plan. La clave es el nombre que
// se muestra y el valor, las áreas que agrupa. Un área nueva de un caso incluido hay que sumarla aquí.
const SUBESPECIALIDADES = {
  "Cardiología": ["Cardiología", "Síncope"],
  "Neurología": ["Neurología"],
  "Neumología": ["Neumología"],
  "Endocrinología y hueso": ["Endocrinología", "Osteoporosis", "Osteoporosis en hombres"],
  "Dermatología": ["Dermatología"],
  "Reanimación y urgencias": ["Reanimación", "Urgencias"],
  "Infectología": ["Infectología", "Sepsis"],
  "Gastroenterología y hepatología": ["Gastroenterología", "Hepatología"],
  "Deporte y ejercicio": ["Medicina del Deporte", "Prescripción de ejercicio"],
  "Reumatología": ["Reumatología"],
  "Alergia y anafilaxia": ["Alergología", "Anafilaxia"],
  "Nefrología": ["Nefrología"],
  "Hematología": ["Hematología"],
  "Oncología": ["Oncología"],
  "Toxicología": ["Toxicología"],
  "Geriatría": ["Geriatría"],
  "Oftalmología": ["Oftalmología"],
  "Bioética y medicina legal": ["Bioética"]
};
const SUB_POR_AREA = Object.fromEntries(Object.entries(SUBESPECIALIDADES).flatMap(([s, areas]) => areas.map(a => [a, s])));
// La subespecialidad de un caso de Medicina Interna («Otros» si su tema no dice el área); "" en lo demás.
const subespDe = q => q.specialty !== "Medicina Interna" ? "" : SUB_POR_AREA[String(q.topic || "").split("·")[0].trim()] || "Otros";
