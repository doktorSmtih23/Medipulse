// ===================================================================
// TEMAS PRIORITARIOS del examen (lista del autor)
// ===================================================================
// Cada tema se busca en el «topic» del caso, sin tildes ni mayúsculas; la coincidencia es orientativa.
// La usan «Las 10 de hoy», el simulacro semanal y tools/temas-prioritarios.js.
// Área: «tema = expresión» (sin expresión, el mismo nombre).
const MP_TEMAS = {
  "Medicina Interna": [
    "Linfomas = linfoma", "Leucemias = leucemia", "Anemia = anemia", "Trombocitopenia = trombocitopeni", "Hemograma = hemograma",
    "Paciente que sangra = coagulopat|sangra|hemofilia|von willebrand", "Reacciones transfusionales = transfusion", "Anticoagulación = anticoag|antitrombot",
    "Lisis tumoral = lisis tumoral", "Urgencias oncológicas = urgencias? oncolog|compresion medular|vena cava", "Neutropenia febril = neutropeni", "Hipercalcemia = hipercalcemia|calcio",
    "Hipertensión = hipertension arterial|· hta|hipertension ·|antihipertens", "Dislipidemia = dislipid|\\blipid|colesterol", "SCA sin elevación del ST = sin elevacion|scasest|angina inestable|\\bsca\\b",
    "IAM con elevación del ST = con elevacion|iamcest|\\bstemi\\b", "Falla cardíaca aguda = falla cardiaca aguda|insuficiencia cardiaca aguda", "IC con FEVI reducida = fevi reducida|ic-fer|icfer", "IC con FEVI preservada = preservada|ic-fep|icfep",
    "Fibrilación auricular = fibrilacion auricular|· fa\\b", "Arritmias supraventriculares = supraventricular|\\btsv\\b|flutter", "Taquiarritmias ventriculares = \\bventricular|taquiarritm", "Bradiarritmias y bloqueos = bradi|bloqueo av|marcapasos",
    "Estenosis aórtica e insuficiencia mitral = estenosis aortica|insuficiencia mitral|valvul", "Examen cardiovascular = soplo|examen cardio", "Síncope = sincope", "Miocarditis y pericarditis = miocarditis|pericarditis", "Enfermedad arterial periférica = arterial periferica|\\beap\\b|isquemia.*extremidad|claudicacion", "Enfermedad venosa crónica = enfermedad venosa|insuficiencia venosa|varices(?! esof)",
    "TEP = \\btep\\b|tromboembol|embolia pulmonar", "EPID = intersticial|epid|fibrosis pulmonar", "Asma del adulto = \\basma", "EPOC = epoc", "Espirometría = espirometr", "Inhaladores = inhalad",
    "Neumonía = neumonia|\\bnac\\b", "Tuberculosis = tuberculosis|\\btb\\b", "VIH = vih", "Sífilis = sifilis", "ITU = \\bitu\\b|infeccion urinaria|pielonefritis", "Piel y tejidos blandos = celulitis|piel y tejidos|fascitis", "Dermatosis infecciosas = \\btina\\b|dermatofit|escabios|impetigo|micosis", "Accidente rábico = rabia|rabic", "Antibiograma = antibiograma|resistencia", "Alergia a penicilina = penicilina", "Dengue = dengue", "Malaria = malaria",
    "LRA = lesion renal aguda|\\blra\\b|injuria renal", "Complicaciones de ERC = \\berc\\b|enfermedad renal cronica", "Síndrome nefrótico = nefrotic", "Glomerulonefritis = glomerulo|nefritic", "Sodio = \\bsodio|natremia", "Potasio = potasio|kalemia", "Gases arteriales = \\bgases|acido.?base|\\bacidosis",
    "Hiperglucemia hospitalaria = hiperglucemia|insulina hospital", "Diabetes ambulatoria = diabetes", "Crisis hiperglucémica = cetoacidosis|crisis hipergluc|hiperosmolar", "Hipo e hipertiroidismo = \\b(hipo|hiper|eu)?tiroid|tirotox", "Nódulo tiroideo = nodulo tiroideo", "Cushing = cushing", "Síndrome metabólico = metabolic|obesidad",
    "Enfermedad inflamatoria intestinal = crohn|colitis ulcerosa|inflamatoria intestinal", "Cirrosis y complicaciones = cirrosis|\\bascitis|encefalopatia hepatica|varices esofag", "HDA = hemorragia digestiva alta|\\bhda\\b|hemorragia.*variceal", "HDB = hemorragia digestiva baja|\\bhdb\\b|hematoquecia", "Úlcera y H. pylori = ulcera peptica|pylori|dispepsia",
    "ACV isquémico = acv|ictus", "Hemorragia subaracnoidea = subaracnoid|\\bhsa\\b", "Convulsiones y epilepsia = epilep|convuls|estado epileptico", "Meningitis = meningitis", "Cefalea en urgencias = cefalea", "Parkinson = parkinson", "Neuro-oftalmología = neuritis optica|pupil|diplopia|neuro-?oftal", "Antineuropáticos = neuropat",
    "Artritis reumatoide = artritis reumatoide", "Lupus = lupus", "Monoartritis y cristales = \\bgota\\b|monoartritis|cristal|artritis septica", "Vasculitis = vasculitis", "Autoanticuerpos = autoanticuerp|\\bana\\b",
    "Urticaria y angioedema = urticaria|angioedema", "Anafilaxia = anafilax", "Hipersensibilidad a medicamentos = hipersensibilidad|dress|stevens",
    "Fragilidad = fragilidad", "Sarcopenia = sarcopenia", "Polifarmacia = polifarmacia", "Riesgo cardiovascular = riesgo cardio"],
  "Cirugía": [
    "Colecistopatías = colecist|colelit|coledocolit|colangitis", "Pancreatitis = pancreatitis", "Apendicitis = apendicitis", "Hernias = hernia", "Obstrucción intestinal = obstruccion intestinal",
    "Trauma de cuello = trauma.*cuello", "Trauma de tórax = trauma.*torax|neumotorax|hemotorax", "Trauma abdominal = trauma.*abdom", "Quemaduras = quemad", "Trauma facial = trauma facial|maxilofacial|fractura.*mandib", "Trauma de mano = \\bmanos?\\b", "Heridas = herida|cicatriz", "Malformaciones congénitas = labio|paladar|malformacion",
    "TEC = \\btec\\b|trauma craneo|craneoencefal", "Trauma raquimedular = raquimedular|medular", "Radiculopatías = radiculop|hernia discal|lumbalgia", "Tumores del SNC = tumor.*(snc|cerebral)|glioma|meningioma",
    "Intubación y secuencia rápida = intubacion|secuencia rapida|via aerea", "Sedación = sedacion", "Anestésicos locales = anestesic", "Cánula de alto flujo y ECMO = ecmo|alto flujo",
    "Escroto agudo = escroto|torsion testicular", "Litiasis renal = \\blitiasis|nefrolit|urolit|colico renal", "Priapismo y disfunción eréctil = priapismo|erectil", "Próstata = prostat",
    "Radiografía de tórax = radiograf.*torax", "Radiografía de abdomen = radiograf.*abdom", "Radiología osteomuscular = radiograf.*(osea|hueso|fractura|articul|cadera|rodilla|tobillo)|(osea|hueso|fractura|articul|traumatolog|espondilo|tobillo|\\bpie\\b).*radiograf|imagen.*(osea|musculo)",
    "Cáncer gástrico = cancer gastrico|gastrico", "Tamizaje de cáncer = (cancer|mama|colon|prostata|cervi).*tamizaje|tamizaje.*(cancer|mama|colon|psa|cervi)|mamografia|\\bvph\\b|sobrediagnost", "Tumores de tejidos y biopsia = biopsia|sarcoma"],
  "Pediatría": [
    "Neumonía pediátrica = neumonia", "Bronquiolitis = bronquiolitis", "Diarrea aguda = diarrea|\\beda\\b|gastroenteritis|deshidrat", "Asma pediátrica = asma", "Fiebre sin foco = fiebre sin foco|lactante febril", "ITU en lactantes = \\bitu\\b|infeccion urinaria", "Ictericia neonatal = ictericia|hiperbilirrubin",
    "Reanimación neonatal = reanimacion neonatal|neonatal.*reanim", "Sepsis neonatal = sepsis neonatal", "Dificultad respiratoria del recién nacido = dificultad respiratoria|membrana hialina|taquipnea transitoria", "Tamizaje neonatal de cardiopatía = tamizaje.*cardio|oximetr", "Cardiopatías congénitas = cardiopat", "Estreptococo del grupo B = estreptococo|grupo b",
    "Desnutrición = desnutric", "Displasia de cadera = cadera", "Talla baja = talla", "Neurodesarrollo = neurodesarrollo|hitos|desarrollo", "Niño críticamente enfermo = triangulo|choque|critic", "Riesgo cardiovascular en niños = riesgo cardio|obesidad",
    "Abdomen agudo pediátrico = invaginacion|abdomen agudo|piloric", "Calendario quirúrgico = criptorquid|calendario quirurg|fimosis|hidrocele", "Politrauma pediátrico = politrauma|trauma pediatr", "Vacunación = vacun"],
  "Ginecología": [
    "Anticoncepción = anticoncep|anticonceptiv", "Hemorragia uterina anormal = sangrado uterino|sangrado posmenopausic|hemorragia uterina|\\bsua\\b|\\bhua\\b", "Infecciones vulvovaginales = \\bvagin|vulvovagin|candid|tricomon", "Enfermedad pélvica inflamatoria = pelvica inflamatoria|\\bepi\\b|salpingitis", "SOP = \\bsop\\b|ovario poliquist", "Amenorrea = amenorrea", "Úlceras genitales = ulcera.*genital|herpes genital|chancro", "Nódulo y cáncer de mama = mama",
    "Control y diabetes gestacional = diabetes gestacional", "Trastornos hipertensivos = preeclamp|hipertensiv.*(gest|embarazo)|eclamp", "RPM = rotura.*membrana|ruptura.*membrana|\\brpm\\b", "Parto pretérmino = pretermino", "RCIU = rciu|restriccion.*crecimiento", "Hemorragias del embarazo = placenta|aborto|ectopic|hemorragia.*(\\bgest|embarazo|trimestre|posparto)|desprendimiento", "Trabajo de parto = trabajo de parto|\\b(intra|peri)?parto", "Endometritis posparto = endometritis|puerperal", "Sífilis gestacional y congénita = sifilis.*(gestac|embaraz|congenit)|(gestac|embaraz|congenit|obstetr|neonat).*sifilis"],
  "Ortopedia": [
    "Fracturas abiertas = fractura.*abiert|abierta", "Luxaciones del miembro superior = luxacion.*(hombro|codo|acromio)|hombro", "Luxaciones del miembro inferior = luxacion.*(cadera|rodilla)|rodilla", "Pie y tobillo = tobillo|\\bpies?\\b", "Lesiones deportivas = deport|ligament|menisc", "Prescripción del ejercicio = ejercicio|actividad fisica", "Prueba de esfuerzo = esfuerzo"],
  "Epidemiología y Estadística": [
    "Pruebas diagnósticas = \\bsensibilidad|especificidad|pruebas? diagnost|valor predictivo", "Diseños de estudio = diseno|cohorte|casos y controles", "Sesgos y confusión = sesgo|confusor|de confusion|· confusion$", "Medidas de asociación = asociacion|riesgo relativo|odds|nnt", "Determinantes sociales = determinantes"],
  "Psiquiatría y Toxicología": [
    "Trastorno bipolar = bipolar", "Depresión = depres", "Antidepresivos = antidepresiv", "Ansiedad = ansiedad|panico|obsesiv", "Delirium y agitación = delirium|agitad|agitacion", "Primer episodio psicótico = psicot|esquizo", "Riesgo suicida = suicid",
    "Intoxicación por acetaminofén = acetaminofen|paracetamol", "Inhibidores de colinesterasa = colinesterasa|organofosfor|carbamat", "Antidepresivos tricíclicos = triciclic", "Toxidromes = toxidrom", "Serpientes y alacranes = ofid|serpiente|alacran|escorpi"],
  "Otorrino, Oftalmología y Dermatología": [
    "Vértigo = vertigo", "Otitis media = otitis media|\\boma\\b", "Hipoacusia y audiología = hipoacusia|audiolog|audiometr", "Rinitis alérgica = rinitis", "Ojo rojo = ojo rojo|conjuntivitis|uveitis|queratitis", "Trauma ocular = trauma ocular|globo ocular", "Oftalmología pediátrica = estrabismo|ambliop|leucocoria|retinoblastoma",
    "Dermatitis atópica = atopic", "Rosácea = rosacea", "Psoriasis = psoriasis"],
};

const temaPlano = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ñ/g, "n").toLowerCase();
const TEMAS_RE = Object.entries(MP_TEMAS).flatMap(([area, ts]) => ts.map(t => {
  const [tema, expr] = t.split(" = ");
  return {area, tema, re: new RegExp(temaPlano(expr || tema))};
}));
const temasVistos = new Map();

// Temas de un caso. Un caso de Pediatría cuenta en los temas pediátricos si alguno le corresponde; uno de
// Medicina Interna (adultos) nunca cuenta en ellos.
function temasDe(q){
  const clave = q.specialty + "|" + q.topic;
  if (!temasVistos.has(clave)) {
    const t = temaPlano(q.topic || ""), todos = TEMAS_RE.filter(x => x.re.test(t));
    const ped = q.specialty === "Pediatría";
    const propios = todos.filter(x => (x.area === "Pediatría") === ped);
    const suyos = propios.length || q.specialty === "Medicina Interna" ? propios : todos;
    temasVistos.set(clave, suyos.map(x => x.tema));
  }
  return [...temasVistos.get(clave)];
}
/* global module */
if (typeof module === "object") module.exports = {TEMAS_RE, temasDe};
