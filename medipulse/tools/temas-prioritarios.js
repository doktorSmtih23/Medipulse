// Temas prioritarios para los casos nuevos (lista del autor) y cuántos casos auditados tiene cada uno.
// Uso: node tools/temas-prioritarios.js [n]   muestra los n temas con menos casos auditados (todos si no se da)
// Cada tema se busca en el «topic» del caso, sin tildes ni mayúsculas. El conteo es orientativo.
const { casos, auditados } = require("./auditoria/comun.js");

// Área: «tema = expresión» (sin expresión, el mismo nombre).
const LISTA = {
  "Medicina Interna": [
    "Linfomas = linfoma", "Leucemias = leucemia", "Anemia = anemia", "Trombocitopenia = trombocitopeni", "Hemograma = hemograma",
    "Paciente que sangra = coagulopat|sangra|hemofilia|von willebrand", "Reacciones transfusionales = transfusion", "Anticoagulación = anticoag|antitrombot",
    "Lisis tumoral = lisis tumoral", "Urgencias oncológicas = urgencias? oncolog|compresion medular|vena cava", "Neutropenia febril = neutropeni", "Hipercalcemia = hipercalcemia|calcio",
    "Hipertensión = hipertension arterial|· hta|hipertension ·|antihipertens", "Dislipidemia = dislipid|lipid|colesterol", "SCA sin elevación del ST = sin elevacion|scasest|angina inestable|\\bsca\\b",
    "IAM con elevación del ST = con elevacion|iamcest|stemi", "Falla cardíaca aguda = falla cardiaca aguda|insuficiencia cardiaca aguda", "IC con FEVI reducida = fevi reducida|ic-fer|icfer", "IC con FEVI preservada = preservada|ic-fep|icfep",
    "Fibrilación auricular = fibrilacion auricular|· fa\\b", "Arritmias supraventriculares = supraventricular|tsv|flutter", "Taquiarritmias ventriculares = ventricular|taquiarritm", "Bradiarritmias y bloqueos = bradi|bloqueo av|marcapasos",
    "Estenosis aórtica e insuficiencia mitral = estenosis aortica|insuficiencia mitral|valvul", "Examen cardiovascular = soplo|examen cardio", "Síncope = sincope", "Miocarditis y pericarditis = miocarditis|pericarditis", "Enfermedad arterial periférica = arterial periferica|eap\\b|isquemia.*extremidad|claudicacion", "Enfermedad venosa crónica = venosa|varices",
    "TEP = tep|tromboembol|embolia pulmonar", "EPID = intersticial|epid|fibrosis pulmonar", "Asma del adulto = asma", "EPOC = epoc", "Espirometría = espirometr", "Inhaladores = inhalad",
    "Neumonía = neumonia|nac\\b", "Tuberculosis = tuberculosis|· tb", "VIH = vih", "Sífilis = sifilis", "ITU = itu\\b|infeccion urinaria|pielonefritis", "Piel y tejidos blandos = celulitis|piel y tejidos|fascitis", "Dermatosis infecciosas = tiña|tina|dermatofit|escabios|impetigo|micosis", "Accidente rábico = rabia|rabic", "Antibiograma = antibiograma|resistencia", "Alergia a penicilina = penicilina", "Dengue = dengue", "Malaria = malaria",
    "LRA = lesion renal aguda|lra\\b|injuria renal", "Complicaciones de ERC = erc\\b|enfermedad renal cronica", "Síndrome nefrótico = nefrotic", "Glomerulonefritis = glomerulo|nefritic", "Sodio = sodio|natremia", "Potasio = potasio|kalemia", "Gases arteriales = gases|acido.?base|acidosis",
    "Hiperglucemia hospitalaria = hiperglucemia|insulina hospital", "Diabetes ambulatoria = diabetes", "Crisis hiperglucémica = cetoacidosis|crisis hipergluc|hiperosmolar", "Hipo e hipertiroidismo = tiroid", "Nódulo tiroideo = nodulo tiroideo", "Cushing = cushing", "Síndrome metabólico = metabolic|obesidad",
    "Enfermedad inflamatoria intestinal = crohn|colitis ulcerosa|inflamatoria intestinal", "Cirrosis y complicaciones = cirrosis|ascitis|encefalopatia hepatica|varices esofag", "HDA = hemorragia digestiva alta|hda\\b|hemorragia.*variceal", "HDB = hemorragia digestiva baja|hdb\\b", "Úlcera y H. pylori = ulcera peptica|pylori|dispepsia",
    "ACV isquémico = acv|ictus", "Hemorragia subaracnoidea = subaracnoid|hsa\\b", "Convulsiones y epilepsia = epilep|convuls|estado epileptico", "Meningitis = meningitis", "Cefalea en urgencias = cefalea", "Parkinson = parkinson", "Neuro-oftalmología = neuritis optica|pupil|diplopia|neuro-?oftal", "Antineuropáticos = neuropat",
    "Artritis reumatoide = artritis reumatoide", "Lupus = lupus", "Monoartritis y cristales = gota|monoartritis|cristal|artritis septica", "Vasculitis = vasculitis", "Autoanticuerpos = autoanticuerp|ana\\b",
    "Urticaria y angioedema = urticaria|angioedema", "Anafilaxia = anafilax", "Hipersensibilidad a medicamentos = hipersensibilidad|dress|stevens",
    "Fragilidad = fragilidad", "Sarcopenia = sarcopenia", "Polifarmacia = polifarmacia", "Riesgo cardiovascular = riesgo cardio"],
  "Cirugía": [
    "Colecistopatías = colecist|colelit|coledocolit|colangitis", "Pancreatitis = pancreatitis", "Apendicitis = apendicitis", "Hernias = hernia", "Obstrucción intestinal = obstruccion intestinal",
    "Trauma de cuello = trauma.*cuello", "Trauma de tórax = trauma.*torax|neumotorax|hemotorax", "Trauma abdominal = trauma.*abdom", "Quemaduras = quemad", "Trauma facial = trauma facial|maxilofacial|fractura.*mandib", "Trauma de mano = mano", "Heridas = herida|cicatriz", "Malformaciones congénitas = labio|paladar|malformacion",
    "TEC = tec\\b|trauma craneo|craneoencefal", "Trauma raquimedular = raquimedular|medular", "Radiculopatías = radiculop|hernia discal|lumbalgia", "Tumores del SNC = tumor.*(snc|cerebral)|glioma|meningioma",
    "Intubación y secuencia rápida = intubacion|secuencia rapida|via aerea", "Sedación = sedacion", "Anestésicos locales = anestesic", "Cánula de alto flujo y ECMO = ecmo|alto flujo",
    "Escroto agudo = escroto|torsion testicular", "Litiasis renal = litiasis|urolit|colico renal", "Priapismo y disfunción eréctil = priapismo|erectil", "Próstata = prostat",
    "Radiografía de tórax = radiograf.*torax", "Radiografía de abdomen = radiograf.*abdom", "Radiología osteomuscular = radiograf|imagen.*(osea|musculo)",
    "Cáncer gástrico = cancer gastrico|gastrico", "Tamizaje de cáncer = tamizaje", "Tumores de tejidos y biopsia = biopsia|sarcoma"],
  "Pediatría": [
    "Neumonía pediátrica = neumonia", "Bronquiolitis = bronquiolitis", "Diarrea aguda = diarrea|eda\\b|gastroenteritis|deshidrat", "Asma pediátrica = asma", "Fiebre sin foco = fiebre sin foco|lactante febril", "ITU en lactantes = itu\\b|infeccion urinaria", "Ictericia neonatal = ictericia|hiperbilirrubin",
    "Reanimación neonatal = reanimacion neonatal|neonatal.*reanim", "Sepsis neonatal = sepsis neonatal", "Dificultad respiratoria del recién nacido = dificultad respiratoria|membrana hialina|taquipnea transitoria", "Tamizaje neonatal de cardiopatía = tamizaje.*cardio|oximetr", "Cardiopatías congénitas = cardiopat", "Estreptococo del grupo B = estreptococo|grupo b",
    "Desnutrición = desnutric", "Displasia de cadera = cadera", "Talla baja = talla", "Neurodesarrollo = neurodesarrollo|hitos|desarrollo", "Niño críticamente enfermo = triangulo|choque|critic", "Riesgo cardiovascular en niños = riesgo cardio|obesidad",
    "Abdomen agudo pediátrico = invaginacion|abdomen agudo|piloric", "Calendario quirúrgico = criptorquid|calendario quirurg|fimosis|hidrocele", "Politrauma pediátrico = politrauma|trauma pediatr", "Vacunación = vacun"],
  "Ginecología": [
    "Anticoncepción = anticoncep|anticonceptiv", "Hemorragia uterina anormal = sangrado uterino|hemorragia uterina|sua\\b|hua\\b", "Infecciones vulvovaginales = vagin|candid|tricomon", "Enfermedad pélvica inflamatoria = pelvica inflamatoria|epi\\b|salpingitis", "SOP = sop\\b|ovario poliquist", "Amenorrea = amenorrea", "Úlceras genitales = ulcera.*genital|herpes genital|chancro", "Nódulo y cáncer de mama = mama",
    "Control y diabetes gestacional = diabetes gestacional", "Trastornos hipertensivos = preeclamp|hipertensiv.*(gest|embarazo)|eclamp", "RPM = rotura.*membrana|ruptura.*membrana|rpm\\b", "Parto pretérmino = pretermino", "RCIU = rciu|restriccion.*crecimiento", "Hemorragias del embarazo = placenta|aborto|ectopic|hemorragia.*(gest|embarazo|trimestre|posparto)|desprendimiento", "Trabajo de parto = trabajo de parto|parto", "Endometritis posparto = endometritis|puerperal", "Sífilis gestacional y congénita = sifilis"],
  "Ortopedia": [
    "Fracturas abiertas = fractura.*abiert|abierta", "Luxaciones del miembro superior = luxacion.*(hombro|codo|acromio)|hombro", "Luxaciones del miembro inferior = luxacion.*(cadera|rodilla)|rodilla", "Pie y tobillo = tobillo|pie", "Lesiones deportivas = deport|ligament|menisc", "Prescripción del ejercicio = ejercicio|actividad fisica", "Prueba de esfuerzo = esfuerzo"],
  "Epidemiología y Estadística": [
    "Pruebas diagnósticas = sensibilidad|especificidad|pruebas? diagnost|valor predictivo", "Diseños de estudio = diseno|cohorte|casos y controles", "Sesgos y confusión = sesgo|confusi", "Medidas de asociación = asociacion|riesgo relativo|odds|nnt", "Determinantes sociales = determinantes"],
  "Psiquiatría y Toxicología": [
    "Trastorno bipolar = bipolar", "Depresión = depres", "Antidepresivos = antidepresiv", "Ansiedad = ansiedad|panico|obsesiv", "Delirium y agitación = delirium|agitad|agitacion", "Primer episodio psicótico = psicot|esquizo", "Riesgo suicida = suicid",
    "Intoxicación por acetaminofén = acetaminofen|paracetamol", "Inhibidores de colinesterasa = colinesterasa|organofosfor|carbamat", "Antidepresivos tricíclicos = triciclic", "Toxidromes = toxidrom", "Serpientes y alacranes = ofid|serpiente|alacran|escorpi"],
  "Otorrino, Oftalmología y Dermatología": [
    "Vértigo = vertigo", "Otitis media = otitis media|oma\\b", "Hipoacusia y audiología = hipoacusia|audiolog|audiometr", "Rinitis alérgica = rinitis", "Ojo rojo = ojo rojo|conjuntivitis|uveitis|queratitis", "Trauma ocular = trauma ocular|globo ocular", "Oftalmología pediátrica = estrabismo|ambliop|leucocoria|retinoblastoma",
    "Dermatitis atópica = atopic", "Rosácea = rosacea", "Psoriasis = psoriasis"],
};

const plano = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ñ/g, "n").toLowerCase();

function temas(){
  const hechos = new Set(auditados().map(String));
  const lista = casos().filter(q => q.estado !== "pendiente" && hechos.has(String(q.id))).map(q => plano(q.topic || ""));
  return Object.entries(LISTA).flatMap(([area, ts]) => ts.map(t => {
    const [tema, expr] = t.split(" = ");
    const re = new RegExp(plano(expr || tema));
    return { area, tema, casos: lista.filter(x => re.test(x)).length };
  }));
}

module.exports = { temas };

if (require.main === module) {
  const todos = temas().sort((a, b) => a.casos - b.casos);
  for (const t of todos.slice(0, Number(process.argv[2]) || todos.length)) console.log(`${String(t.casos).padStart(3)}  ${t.area} · ${t.tema}`);
  console.log(`\n${todos.length} temas · ${todos.filter(t => !t.casos).length} sin casos auditados · ${todos.filter(t => t.casos < 3).length} con menos de 3`);
}
