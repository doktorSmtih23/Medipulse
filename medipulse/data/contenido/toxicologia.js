// Toxicología: contenido incluido en la app · paquete "toxicologia" (módulo aparte; aún no entra al diagnóstico).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los "id" nunca se cambian ni se reutilizan: el progreso de cada usuario se guarda con ellos.
MP_CONTENIDO.agregar({
  "especialidad": "Toxicología",
  "prefijo": "tox",
  "paquete": "toxicologia",
  "actualizado": "2027-01-02",
  "revision": "verificada",
  "casos": [
    {
      "id": "tox-c01",
      "tipo": "conducta",
      "topic": "Acetaminofén · Nivel sobre la línea de tratamiento",
      "difficulty": "residencia",
      "src": "dart_apap23",
      "vignette": "Mujer de 23 años que ingirió acetaminofén en un intento suicida; la hora es confiable. Llega asintomática. El nivel sérico tomado a las <span class='hy'>6 horas</span> de la ingesta es de <span class='hy'>160 µg/mL</span>. Las transaminasas son normales. ¿Qué haces?",
      "options": [
        "Iniciar acetilcisteína cuando suban las transaminasas",
        "Iniciar acetilcisteína IV desde este momento",
        "Repetir el nivel en 4 horas y luego decidir",
        "Dar carbón activado y alta si sigue asintomática"
      ],
      "correct": 1,
      "whyCorrect": "Un nivel tomado entre las 4 y las 24 horas que cae en la línea de tratamiento o por encima obliga a iniciar acetilcisteína, con un esquema que dé al menos 300 mg/kg en las primeras 20 a 24 horas. No se espera a que suban las transaminasas.",
      "pearl": "La línea de tratamiento empieza en 150 µg/mL a las 4 horas; la de alto riesgo, en 300 µg/mL.",
      "trap": "Esperar el daño hepático o repetir el nivel cuando ya está sobre la línea.",
      "cita": [
        {
          "donde": "Dart RC et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023, figura 2",
          "texto": "Acetylcysteine should be initiated if a serum or plasma acetaminophen blood concentration drawn 4 to 24 hours after ingestion falls on or above the treatment line."
        },
        {
          "donde": "Dart RC et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023, administración de acetilcisteína",
          "texto": "The panel recommended use of a regimen that delivers at least 300 mg/kg orally or intravenously during the first 20 to 24 hours of treatment."
        },
        {
          "donde": "JAMA Netw Open 2023 (consenso de acetaminofén), Figure 2",
          "texto": "The treatment line (safety line) beginning at 150 μg/mL at 4 hours"
        },
        {
          "donde": "JAMA Netw Open 2023 (consenso de acetaminofén), Figure 2",
          "texto": "A line beginning at 300 μg/mL at 4 hours was derived as 50% greater than the original nomogram line to denote patients and increased risk of developing liver injury"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: con el nivel sobre la línea se trata ya; no se esperan las transaminasas.",
        "Correcta: 160 µg/mL a las 6 horas queda sobre la línea de tratamiento.",
        "No: un nivel entre 4 y 24 horas sobre la línea ya es indicación de acetilcisteína.",
        "No: el carbón no reemplaza a la acetilcisteína cuando el nivel está sobre la línea."
      ]
    },
    {
      "id": "tox-c02",
      "tipo": "conducta",
      "topic": "Acetaminofén · Hora de ingesta desconocida",
      "difficulty": "dificil",
      "src": "dart_apap23",
      "vignette": "Hombre de 31 años hallado en su casa junto a un frasco vacío de acetaminofén. Está somnoliento por alcohol y <span class='hy'>no sabe a qué hora tomó las tabletas</span>: pudo ser anoche o esta mañana. Nivel de acetaminofén <span class='hy'>40 µg/mL</span>; AST y ALT normales. ¿Qué haces?",
      "options": [
        "Graficar el nivel en el nomograma asumiendo 4 horas",
        "Dar carbón activado y vigilar las transaminasas",
        "Diferir la acetilcisteína hasta que suban AST o ALT",
        "Iniciar acetilcisteína sin usar el nomograma"
      ],
      "correct": 3,
      "whyCorrect": "Si la hora de la ingesta no es confiable, no se usa el nomograma: se sigue la ruta de historia desconocida. En ella, un nivel mayor de 10 µg/mL o transaminasas anormales indican acetilcisteína. Ante la duda, el consenso prefiere tratar.",
      "pearl": "Historia dudosa = historia desconocida. El nomograma solo sirve con la hora de ingesta confiable.",
      "trap": "Inventar una hora de ingesta para poder usar el nomograma.",
      "cita": [
        {
          "donde": "Dart RC et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023, manejo de la ingesta aguda",
          "texto": "If in doubt, the history should be considered unreliable, and the pathway for unreliable or unknown history should be followed (Figure 1)."
        },
        {
          "donde": "Dart 2023, figura 1 (historia no confiable: esta casilla lleva a dar acetilcisteína)",
          "texto": "Acetaminophen concentration >10 μg/mL or AST/ALT abnormal"
        },
        {
          "donde": "Dart RC et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023, discusión",
          "texto": "it is recommended that if there is any doubt about the history, the patient receive acetylcysteine."
        },
        {
          "donde": "JAMA Netw Open 2023 (consenso de acetaminofén), Results",
          "texto": "The nomogram applies only for acute ingestions"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: sin una hora confiable el nomograma no se puede usar.",
        "No: con historia desconocida y un nivel mayor de 10 µg/mL se necesita acetilcisteína.",
        "No: con historia desconocida basta un nivel mayor de 10 µg/mL para tratar, aunque las transaminasas sean normales.",
        "Correcta: historia desconocida y nivel mayor de 10 µg/mL indican acetilcisteína."
      ]
    },
    {
      "id": "tox-c03",
      "tipo": "conducta",
      "topic": "Acetaminofén · Ingesta supraterapéutica repetida",
      "difficulty": "residencia",
      "src": "dart_apap23",
      "vignette": "Mujer de 46 años con absceso dental que tomó <span class='hy'>5 g de acetaminofén al día durante 4 días</span>. Consulta por vómito y dolor en el hipocondrio derecho. Nivel de acetaminofén 12 µg/mL; <span class='hy'>ALT 420 U/L</span>. ¿Qué haces?",
      "options": [
        "Acetilcisteína hasta los criterios de suspensión",
        "Graficar el nivel en el nomograma de Rumack-Matthew revisado",
        "Iniciar acetilcisteína si el nivel supera 20 µg/mL",
        "Carbón activado en dosis única y nuevo nivel"
      ],
      "correct": 0,
      "whyCorrect": "Es una ingesta supraterapéutica repetida (más de 24 horas): el nomograma no aplica. Se da acetilcisteína si el nivel es de 20 µg/mL o más o si las transaminasas están alteradas; aquí la ALT está en 420.",
      "pearl": "Más de 48 horas por encima de 4 g/día (o 100 mg/kg/día) es ingesta riesgosa; no se recomienda descontaminación intestinal.",
      "trap": "Usar el nomograma o fiarse de un nivel bajo cuando las transaminasas ya subieron.",
      "cita": [
        {
          "donde": "Dart RC et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023, ingesta supraterapéutica repetida",
          "texto": "If the acetaminophen concentration is greater than 20 μg/mL (to convert to micromoles per liter, multiply by 6.614) or the aspartate aminotransferase or alanine aminotransferase level is abnormal, acetylcysteine should be administered until stopping criteria are met."
        },
        {
          "donde": "Dart RC et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023, figura 4",
          "texto": "The revised nomogram should not be used for assessment of repeated ingestions that span more than 24 hours."
        },
        {
          "donde": "Dart 2023, figura 4 (ingesta supraterapéutica repetida)",
          "texto": "Figure 4. Management of Repeated Supratherapeutic Ingestion of Acetaminophen Reliable and accurate history Adult or pediatric patient • Patient history of repeated ingestion and findings consistent with acetaminophen toxicity (repeated vomiting, right upper quadrant abdominal tenderness, or mental health status change) • Ingestion period 24-48 h: 6 g/d or 150 mg/kg/d (whichever is less) • Ingestion period greater than 48 h: 4 g/d or 100 mg/kg/d (whichever is less) Gastrointestinal decontamination not recommended"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "Correcta: la ALT alterada basta para indicar acetilcisteína en la ingesta repetida, aunque el nivel sea bajo.",
        "No: el nomograma no se usa en ingestas repetidas de más de 24 horas.",
        "No: con la ALT alterada se trata aunque el nivel sea menor de 20 µg/mL.",
        "No: en la ingesta repetida no se recomienda descontaminación intestinal."
      ]
    },
    {
      "id": "tox-c04",
      "tipo": "conducta",
      "topic": "Acetaminofén · Criterios para suspender la acetilcisteína",
      "difficulty": "avanzada",
      "src": "dart_apap23",
      "vignette": "Hombre de 20 años con sobredosis aguda de acetaminofén que lleva <span class='hy'>20 horas de acetilcisteína IV</span>. En este momento: nivel menor de 10 µg/mL, ALT 380 U/L (ayer 520) e <span class='hy'>INR 2,4</span>. Está bien. ¿Qué haces?",
      "options": [
        "Suspenderla al completar el protocolo de 21 horas",
        "Suspenderla: el nivel es menor de 10 µg/mL",
        "Seguir a 6,25 mg/kg/h o más y repetir pruebas",
        "Bajar la infusión a la mitad hasta que la ALT sea normal"
      ],
      "correct": 2,
      "whyCorrect": "La acetilcisteína no se suspende por tiempo sino por criterios: nivel menor de 10 µg/mL, INR menor de 2,0, transaminasas normales o en descenso del 25 al 50 % desde el pico y paciente bien. Con INR de 2,4 se continúa la infusión a 6,25 mg/kg/h o más y se repiten las pruebas cada 12 a 24 horas.",
      "pearl": "Error frecuente y potencialmente fatal: suspender a las 20 o 21 horas sin reevaluar.",
      "trap": "Suspender al terminar las 21 horas del inserto.",
      "cita": [
        {
          "donde": "Dart RC et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023, administración de acetilcisteína",
          "texto": "A common clinical error is to administer acetylcysteine for a period of 20 or 21 hours and then discontinue without reassessment of the patient."
        },
        {
          "donde": "JAMA Netw Open 2023 (consenso de acetaminofén), Figure 3",
          "texto": "Continue IV NAC at rate of at least 6.25 mg/kg/h"
        },
        {
          "donde": "JAMA Netw Open 2023 (consenso de acetaminofén), Figure 3",
          "texto": "Draw acetaminophen concentration, AST/ALT, and PT/INR every 12-24 h"
        },
        {
          "donde": "JAMA Netw Open 2023 (consenso de acetaminofén), Discussion",
          "texto": "Another potentially fatal error is premature termination of the acetylcysteine infusion"
        },
        {
          "donde": "Dart 2023, figura 3 (criterios de suspensión)",
          "texto": "• Acetaminophen concentration <10 μg/mL • INR <2.0 • ALT/AST normal for patient or if elevated have decreased from peak (25%-50%) • Patient is clinically well"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: la duración la deciden los criterios de suspensión, no las horas de infusión.",
        "No: el nivel cumple, pero el INR de 2,4 no (debe ser menor de 2,0).",
        "Correcta: el INR sigue en 2,0 o más, así que se continúa a 6,25 mg/kg/h o más y se repiten las pruebas en 12 a 24 h.",
        "No: la infusión no se baja de 6,25 mg/kg/h y no se exige una ALT normal."
      ]
    },
    {
      "id": "tox-c05",
      "tipo": "conducta",
      "topic": "Acetaminofén · Hemodiálisis",
      "difficulty": "avanzada",
      "src": "dart_apap23",
      "vignette": "Mujer de 28 años que ingirió una cantidad masiva de acetaminofén. Llega estuporosa, con <span class='hy'>pH 7,12</span> y lactato alto. Nivel de acetaminofén <span class='hy'>950 µg/mL</span>. Ya recibe acetilcisteína IV. ¿Qué agregas?",
      "options": [
        "Fomepizol de rutina junto a la acetilcisteína",
        "Hemodiálisis y acetilcisteína a ≥12,5 mg/kg/h",
        "Carbón activado en dosis múltiples por sonda",
        "Acetilcisteína a 12,5 mg/kg/h sin hemodiálisis"
      ],
      "correct": 1,
      "whyCorrect": "Con un nivel de 900 µg/mL o más y acidosis o alteración de la conciencia por el acetaminofén se recomienda hemodiálisis además de la acetilcisteína. Durante la diálisis, la infusión IV debe ir a 12,5 mg/kg/h o más.",
      "pearl": "El esquema oral de acetilcisteína no requiere ajuste durante la hemodiálisis.",
      "trap": "Pensar que la acetilcisteína sola basta en la ingesta masiva con acidosis.",
      "cita": [
        {
          "donde": "Dart RC et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023, eliminación extracorpórea",
          "texto": "Hemodialysis is recommended in addition to treatment with acetylcysteine in a patient with an acetaminophen concentration of 900 μg/mL or greater with acidosis or altered consciousness due to acetaminophen toxic effects. If the intravenous route is used, the rate of acetylcysteine infusion should be at least 12.5 mg/kg per hour during hemodialysis."
        },
        {
          "donde": "Dart RC et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023, discusión",
          "texto": "The panel concluded that the data available did not support a standard recommendation."
        },
        {
          "donde": "JAMA Netw Open 2023 (consenso de acetaminofén), Discussion",
          "texto": "The addition of fomepizole to acetylcysteine in the treatment of serious acetaminophen ingestions has been proposed"
        },
        {
          "donde": "JAMA Netw Open 2023 (consenso de acetaminofén), Figure 1",
          "texto": "Single-dose activated charcoal (SDAC) should be considered in patients with acute ingestion of a potentially liver-toxic amount of acetaminophen unless the patient is unable to control airway or has contraindications to its use"
        },
        {
          "donde": "JAMA Netw Open 2023 (consenso de acetaminofén), Enhanced elimination",
          "texto": "The oral acetylcysteine regimen does not require adjustment during hemodialysis"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: el consenso no encontró datos para recomendar fomepizol de rutina.",
        "Correcta: nivel de 900 µg/mL o más con acidosis y estupor indica hemodiálisis, con la acetilcisteína IV a 12,5 mg/kg/h o más.",
        "No: exige proteger la vía aérea y no reemplaza la diálisis.",
        "No: con estupor, acidosis y nivel de 950 µg/mL hay criterio de hemodiálisis."
      ]
    },
    {
      "id": "tox-c06",
      "tipo": "conducta",
      "topic": "Opioides · Depresión respiratoria con pulso",
      "difficulty": "basica",
      "src": "aha_rcp",
      "vignette": "Hombre de 27 años hallado en un baño con una jeringa al lado. Responde solo al dolor, tiene <span class='hy'>frecuencia respiratoria de 4/min</span>, pupilas puntiformes y <span class='hy'>pulso carotídeo claro de 58 lpm</span>. Eres personal de salud entrenado. ¿Qué haces?",
      "options": [
        "Ventilar con bolsa-máscara y administrar naloxona",
        "Iniciar compresiones torácicas de inmediato",
        "Flumazenil IV por una posible coingesta",
        "Dar naloxona y esperar la respuesta para ventilar"
      ],
      "correct": 0,
      "whyCorrect": "En sobredosis de opioides con depresión o paro respiratorio y pulso definido, el reanimador entrenado da ventilaciones con bolsa-máscara y administra un antagonista opioide. No se retrasa el soporte mientras se espera la respuesta a la naloxona.",
      "pearl": "La naloxona puede tardar varios minutos y requerir varias dosis, sobre todo por vía intranasal o IM.",
      "trap": "Esperar la naloxona antes de ventilar.",
      "cita": [
        {
          "donde": "2025 AHA Guidelines for CPR and ECC, Part 10: Special Circumstances (Toxicology: Opioid Overdose), recomendación 1",
          "texto": "For trained rescuers assisting an adult or child with suspected opioid overdose who has respiratory depression or respiratory arrest and has a definite pulse, breaths or bag-mask ventilation should be provided."
        },
        {
          "donde": "2025 AHA Guidelines for CPR and ECC, Part 10: Special Circumstances (Toxicology: Opioid Overdose), recomendación 3",
          "texto": "For trained rescuers assisting an adult or child with suspected opioid overdose in respiratory arrest with a definite pulse, an opioid antagonist (eg, naloxone) should be administered."
        },
        {
          "donde": "2025 AHA Guidelines for CPR and ECC, Part 10: Special Circumstances (Toxicology: Opioid Overdose), recomendación 4",
          "texto": "Lay and trained rescuers should not delay performing standard resuscitation or activating the emergency response system while administering an opioid antagonist (eg, naloxone) or awaiting the person’s response to an opioid antagonist."
        },
        {
          "donde": "AHA 2025 (circunstancias especiales), opioides",
          "texto": "Opioid antagonists may require several minutes and repeated doses to reverse respiratory arrest, particularly when administered by the intranasal or IM route"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "Correcta: tiene pulso definido y casi no respira: ventilación con bolsa-máscara más naloxona.",
        "No: hay pulso definido; lo que falta es ventilación, no compresiones.",
        "No: el antídoto indicado es el antagonista opioide, no el flumazenil.",
        "No: no se retrasa la ventilación mientras se espera la respuesta a la naloxona."
      ]
    },
    {
      "id": "tox-c07",
      "tipo": "conducta",
      "topic": "Opioides · Paro cardiaco",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Mujer de 34 años con sobredosis de heroína presenciada por su pareja. Al llegar, <span class='hy'>no responde, no respira y no tiene pulso</span>. Tienes naloxona intranasal en el maletín. ¿Cuál es la prioridad?",
      "options": [
        "Naloxona intranasal y esperar 2 minutos su efecto",
        "Intubación orotraqueal antes de cualquier otra medida",
        "Ventilar con bolsa hasta que actúe la naloxona",
        "RCP de alta calidad; naloxona si no la interrumpe"
      ],
      "correct": 3,
      "whyCorrect": "En el paro cardiaco por sospecha de opioides, la prioridad es la RCP de alta calidad con compresiones y ventilaciones. La naloxona puede ser razonable siempre que no interfiera con la RCP; sin gasto cardiaco es poco probable que funcione y no revierte la fibrilación ventricular.",
      "pearl": "Con pulso: ventilar y naloxona. Sin pulso: RCP primero; la naloxona es secundaria.",
      "trap": "Dar prioridad a la naloxona en el paro cardiaco.",
      "cita": [
        {
          "donde": "2025 AHA Guidelines for CPR and ECC, Part 10: Special Circumstances (Toxicology: Opioid Overdose), recomendación 5 (2b)",
          "texto": "For lay and trained rescuers, opioid antagonist administration may be reasonable for adults in cardiac arrest with suspected opioid overdose, provided that opioid antagonist (eg, naloxone) administration does not interfere with the delivery of standard resuscitation including high-quality compression-ventilation CPR."
        },
        {
          "donde": "2025 AHA Guidelines for CPR and ECC, Part 10: Special Circumstances (Toxicology: Opioid Overdose), texto de apoyo 1, 2 y 4",
          "texto": "Opioid antagonists are extremely unlikely to benefit an adult or child in cardiac arrest who is not receiving CPR and do not reverse VF."
        },
        {
          "donde": "AHA 2025 (circunstancias especiales), opioides",
          "texto": "are unlikely to work in the absence of cardiac output"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: no se retrasa la RCP esperando el efecto de la naloxona.",
        "No: sin pulso la prioridad son las compresiones de alta calidad.",
        "No: sin pulso se requieren compresiones además de ventilar.",
        "Correcta: en paro, RCP de alta calidad; la naloxona solo si no interfiere con ella."
      ]
    },
    {
      "id": "tox-c08",
      "tipo": "conducta",
      "topic": "Opioides · Observación tras la naloxona",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Hombre de 41 años en programa de <span class='hy'>metadona</span> que tomó dosis extra. Llegó con bradipnea y despertó con naloxona IV. A los 40 minutos está alerta, con signos vitales normales, y <span class='hy'>pide el alta</span>. ¿Qué haces?",
      "options": [
        "Dar alta ahora en compañía de un familiar",
        "Dar alta con naloxona y cita por consulta externa",
        "Prolongar la observación en urgencias",
        "Iniciar infusión de naloxona aunque esté alerta"
      ],
      "correct": 2,
      "whyCorrect": "Tras responder a la naloxona, el adulto se observa en el servicio hasta tener bajo riesgo de recaída de la depresión respiratoria, conciencia normal y signos vitales normales. Con un opioide de acción prolongada como la metadona puede requerirse una observación más larga. Al alta se entrega naloxona con educación.",
      "pearl": "Si recae la depresión respiratoria: dosis repetidas de naloxona o infusión IV.",
      "trap": "Dar de alta porque ya despertó: la naloxona se acaba antes que la metadona.",
      "cita": [
        {
          "donde": "2025 AHA Guidelines for CPR and ECC, Part 10: Special Circumstances (Toxicology: Opioid Overdose), texto de apoyo",
          "texto": "a period of observation may be required to safely discharge an adult with a life-threatening overdose of a long-acting or sustained-release opioid."
        },
        {
          "donde": "AHA 2025 (circunstancias especiales), opioides",
          "texto": "Adults who are treated for opioid overdose should receive an opioid antagonist (eg, naloxone) and teaching at the time of discharge"
        },
        {
          "donde": "2025 AHA Guidelines for CPR and ECC, Part 10: Special Circumstances (Toxicology: Opioid Overdose), texto de apoyo",
          "texto": "Adults with opioid overdose who respond to opioid antagonists (eg, naloxone) should be observed in a health care setting until a low risk of recurrent respiratory depression, normal level of consciousness, and normal vital signs are achieved."
        },
        {
          "donde": "2025 AHA Guidelines for CPR and ECC, Part 10: Special Circumstances (Toxicology: Opioid Overdose), texto de apoyo",
          "texto": "Treatment options for recurrent respiratory depression include repeat doses of an opioid antagonist or an IV infusion of naloxone"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: con un opioide de acción prolongada no basta un tiempo corto despierto; se observa hasta tener bajo riesgo de recaída.",
        "No: entregar naloxona no reemplaza la observación.",
        "Correcta: la metadona es de acción prolongada; se observa hasta tener bajo riesgo de recaída, conciencia y signos vitales normales.",
        "No: las dosis repetidas o la infusión son para la depresión respiratoria que recae."
      ]
    },
    {
      "id": "tox-c09",
      "tipo": "datos",
      "topic": "Organofosforados · Atropina sin respuesta",
      "difficulty": "residencia",
      "src": "eddleston_op04",
      "vignette": "Agricultor de 38 años que ingirió un insecticida organofosforado. Recibió <span class='hy'>3 mg de atropina IV</span> hace 5 minutos y sigue con crépitos y sibilancias difusas, frecuencia cardiaca de 50 lpm y presión sistólica de 75 mmHg. ¿Cuál es la siguiente dosis de atropina?",
      "options": [
        "6 mg IV: duplicar la dosis",
        "3 mg IV: repetir la misma dosis",
        "1 mg IV cada 5 minutos",
        "Pralidoxima sola y reevaluar a los 15 minutos"
      ],
      "correct": 0,
      "whyCorrect": "Si a los 3 a 5 minutos no hay mejoría en los parámetros, se duplica la dosis de atropina y se sigue duplicando mientras no haya respuesta. Repetir la dosis inicial retrasa la atropinización: algunos pacientes requieren decenas o cientos de miligramos.",
      "pearl": "Se titula con 5 signos: auscultación del tórax, frecuencia cardiaca, presión arterial, axilas y pupilas.",
      "trap": "Repetir la dosis inicial en vez de duplicarla.",
      "cita": [
        {
          "donde": "Eddleston M et al. Crit Care 2004;8:R391 (protocolo de manejo temprano), continuación de la carga de atropina",
          "texto": "If after 3–5 min a consistent improvement across the five parameters has not occurred, then more atropine is required. Double the dose, and continue to double each time that there is no response [16,17] (Table 1). Do not simply repeat the initial dose of atropine."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: sin respuesta a los 5 minutos, se duplica la dosis (de 3 a 6 mg).",
        "No: repetir la dosis inicial retrasa la atropinización; se duplica.",
        "No: dosis menores retrasan aún más la atropinización; se duplica.",
        "No: con broncorrea y bradicardia la prioridad es la atropina titulada, duplicando la dosis."
      ],
      "estado": "pendiente"
    },
    {
      "id": "tox-c10",
      "tipo": "conducta",
      "topic": "Organofosforados · Metas de atropinización",
      "difficulty": "dificil",
      "src": "eddleston_op04",
      "vignette": "Mujer de 30 años con intoxicación por organofosforado. Tras varios bolos de atropina (total 14 mg): <span class='hy'>tórax limpio</span>, FC 92 lpm, PAS 105 mmHg y axilas secas. Las pupilas <span class='hy'>siguen en 1 mm</span>. ¿Qué haces?",
      "options": [
        "Más bolos hasta una FC de 120 a 140 lpm",
        "Infusión: 10–20 % de la carga por hora",
        "Más bolos hasta que se dilaten las pupilas",
        "Suspender la atropina: ya está atropinizada"
      ],
      "correct": 1,
      "whyCorrect": "Las metas son tórax limpio, FC mayor de 80, PAS mayor de 80, axilas secas y pupilas no puntiformes. La dilatación pupilar puede tardar y es razonable esperarla si lo demás mejora. Ya atropinizada, se deja una infusión con el 10–20 % de la dosis total de carga por hora.",
      "pearl": "Una FC de 120 a 140 lpm sugiere toxicidad por atropina, no mejor control.",
      "trap": "Perseguir taquicardia o midriasis con más bolos.",
      "cita": [
        {
          "donde": "Eddleston M et al. Crit Care 2004;8:R391 (protocolo de manejo temprano), tabla 2 y notas",
          "texto": "There is no need to aim for a heart rate of 120–140 beats/min. This suggests atropine toxicity rather than simple reversal of cholinergic poisoning."
        },
        {
          "donde": "Eddleston M et al. Crit Care 2004;8:R391 (protocolo de manejo temprano), evaluación de la atropinización",
          "texto": "Pupil dilatation is sometimes delayed. Because patients do not die from constricted pupils, and the other parameters may improve more rapidly, it is reasonable to wait for the pupils to dilate."
        },
        {
          "donde": "Eddleston M et al. Crit Care 2004;8:R391 (protocolo de manejo temprano), atropina después de la atropinización",
          "texto": "In the infusion, try giving 10–20% of the total amount of atropine that was required to load the patient every hour."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: buscar 120 a 140 lpm sugiere toxicidad por atropina.",
        "Correcta: los parámetros vitales están en meta; se deja infusión con el 10–20 % de la carga por hora.",
        "No: la dilatación pupilar puede tardar y es razonable esperarla.",
        "No: tras la carga se mantiene una infusión para no perder la atropinización."
      ],
      "estado": "pendiente"
    },
    {
      "id": "tox-c11",
      "tipo": "conducta",
      "topic": "Organofosforados · Toxicidad por atropina",
      "difficulty": "dificil",
      "src": "eddleston_op04",
      "vignette": "Hombre de 45 años con infusión de atropina por intoxicación con organofosforado. Ahora está <span class='hy'>agitado y confuso</span>, con temperatura de 38,9 °C, <span class='hy'>ruidos intestinales ausentes</span> y FC de 128 lpm; el tórax está limpio. ¿Qué haces?",
      "options": [
        "Haloperidol IV para controlar la agitación",
        "Doblar la infusión: la agitación es colinérgica",
        "Inmovilizarlo en la cama y seguir igual",
        "Suspender la infusión y reiniciar al 70–80 %"
      ],
      "correct": 3,
      "whyCorrect": "Confusión, fiebre y ausencia de ruidos intestinales juntas indican exceso de atropina. Se suspende la infusión, se revisa cada 30 minutos y, al ceder, se reinicia al 70–80 % de la velocidad previa. Para la agitación se prefiere diazepam y se enfría activamente.",
      "pearl": "No amarrar a un paciente agitado sin sedar: genera calor y puede llevar a paro por hipertermia.",
      "trap": "Leer la agitación como falta de atropina.",
      "cita": [
        {
          "donde": "Eddleston M et al. Crit Care 2004;8:R391 (protocolo de manejo temprano), toxicidad por atropina",
          "texto": "The presence of all three suggests that too much atropine is being given. Stop the atropine infusion. Check again after 30 min to see whether the features of toxicity have settled. If not, continue to review every 30 min or so. When they do settle, restart at 70–80% of the previous rate."
        },
        {
          "donde": "Eddleston M et al. Crit Care 2004;8:R391 (protocolo de manejo temprano), enfriamiento y sedación",
          "texto": "Diazepam is preferred over haloperidol because large doses of haloperidol may be required in patients receiving atropine."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: se prefiere diazepam; el haloperidol altera la termorregulación y prolonga el QT.",
        "No: confusión, fiebre y sin ruidos intestinales indican exceso de atropina, no falta.",
        "No: amarrar a un paciente agitado sin sedar puede llevar a paro por hipertermia.",
        "Correcta: los tres signos indican toxicidad por atropina; se suspende y se reinicia al 70–80 % al ceder."
      ],
      "estado": "pendiente"
    },
    {
      "id": "tox-c12",
      "tipo": "conducta",
      "topic": "Organofosforados · Síndrome intermedio",
      "difficulty": "avanzada",
      "src": "eddleston_op04",
      "vignette": "Mujer de 33 años en su segundo día de hospitalización por intoxicación con organofosforado; los signos muscarínicos están controlados con atropina. Hoy <span class='hy'>no logra levantar la cabeza de la almohada</span>, tiene taquipnea y usa músculos accesorios. ¿Qué haces?",
      "options": [
        "Doblar el bolo de atropina hasta secar",
        "Corticoide IV por neumonitis química",
        "Medir volúmenes y gases; intubar a tiempo",
        "Pralidoxima en bolo para revertir la debilidad"
      ],
      "correct": 2,
      "whyCorrect": "La debilidad para flexionar el cuello es un signo temprano del síndrome intermedio, que puede progresar a falla respiratoria. Se miden el volumen corriente o minuto y los gases, y un valor acordado localmente dispara la sedación y la intubación profilácticas.",
      "pearl": "El síndrome intermedio causa debilidad proximal con fuerza distal conservada y parálisis de pares craneales.",
      "trap": "Seguir dando atropina: no corrige la debilidad.",
      "cita": [
        {
          "donde": "Eddleston M et al. Crit Care 2004;8:R391 (protocolo de manejo temprano), vigilancia de falla respiratoria",
          "texto": "Weakness of neck flexion is common: the patient has difficulty lifting their head off the pillow; subsequent signs include the use of accessory muscles of respiration, nasal flaring, tachypnoea, sweating, cranial nerve palsies and proximal muscle weakness in the limbs with retained distal muscle strength."
        },
        {
          "donde": "Eddleston M et al. Crit Care 2004;8:R391 (protocolo de manejo temprano), vigilancia de falla respiratoria",
          "texto": "Measure tidal or minute volume and blood gases, if available. A locally agreed value should act as a trigger for prophylactic sedation and intubation, followed as necessary by ventilation."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: los signos muscarínicos ya están controlados; la debilidad del cuello anuncia el síndrome intermedio.",
        "No: el papel de los corticoides en la neumonitis no se conoce y no trata la falla respiratoria.",
        "Correcta: debilidad del cuello con uso de accesorios: medir volúmenes y gases e intubar de forma profiláctica.",
        "No: el síndrome intermedio exige soporte ventilatorio; las oximas no lo revierten."
      ],
      "estado": "pendiente"
    },
    {
      "id": "tox-c13",
      "tipo": "conducta",
      "topic": "Carbamatos · Uso de oximas",
      "difficulty": "residencia",
      "src": "eddleston_op04",
      "vignette": "Adolescente de 16 años que ingirió el raticida ilegal «tres pasitos» (<span class='hy'>aldicarb, un carbamato</span>). Tiene miosis, sudoración profusa y broncorrea. Ya recibe atropina titulada. ¿Qué más indicas?",
      "options": [
        "Atropina titulada, sin oximas",
        "Pralidoxima 30 mg/kg y luego en infusión",
        "Obidoxima 250 mg y luego en infusión",
        "Atropina titulada más pralidoxima si hay fasciculaciones"
      ],
      "correct": 0,
      "whyCorrect": "El manejo inicial del carbamato es el mismo de los organofosforados: estabilizar y atropinizar de forma individual. Pero las oximas no se recomiendan en la intoxicación por carbamatos.",
      "pearl": "Las oximas solo se consideran en organofosforados: pralidoxima 30 mg/kg en 10 a 20 min y luego 8 a 10 mg/kg/h.",
      "trap": "Aplicar oximas en el carbamato como si fuera organofosforado.",
      "cita": [
        {
          "donde": "Eddleston M et al. Crit Care 2004;8:R391 (protocolo de manejo temprano), oximas y otras terapias",
          "texto": "Oximes are not recommended for carbamate poisoning."
        },
        {
          "donde": "Eddleston M et al. Crit Care 2004;8:R391 (protocolo de manejo temprano), oximas y otras terapias",
          "texto": "Current World Health Organisation guidelines recommend giving a 30 mg/kg loading dose of pralidoxime over 10–20 min, followed by a continuous infusion of 8–10 mg/kg per hour"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: en el carbamato se titula la atropina y no se recomiendan oximas.",
        "No: es el esquema de pralidoxima para organofosforados; en carbamatos no se recomiendan oximas.",
        "No: la obidoxima también es una oxima; no se recomienda en carbamatos.",
        "No: en carbamatos la inhibición es reversible y las oximas no se indican."
      ],
      "estado": "pendiente"
    },
    {
      "id": "tox-c14",
      "tipo": "conducta",
      "topic": "Anticolinérgicos · Antes de la fisostigmina",
      "difficulty": "dificil",
      "src": "hoffman_tox25",
      "vignette": "Adolescente de 15 años que tomó muchas tabletas de difenhidramina. Está <span class='hy'>delirante, rubicundo, con piel seca, midriasis</span> y globo vesical. Consideras fisostigmina. ¿Qué debes tener antes de aplicarla?",
      "options": [
        "Nivel sérico de difenhidramina urgente",
        "ECG sin efecto de tricíclicos",
        "TAC de cráneo simple sin lesiones",
        "Gasometría arterial con lactato"
      ],
      "correct": 1,
      "whyCorrect": "La fisostigmina puede causar arritmias y muerte si hay toxicidad por antidepresivos tricíclicos. Solo se aplica después de un ECG de 12 derivaciones sin efectos cardiacos de tricíclicos. Debe haber atropina a la cabecera por si se pasa a un exceso colinérgico.",
      "pearl": "«Rojo como un tomate, seco como un hueso, ciego como un murciélago, loco como una cabra y lleno como un frasco».",
      "trap": "Aplicar fisostigmina sin descartar un tricíclico en el ECG.",
      "cita": [
        {
          "donde": "Hoffman RJ, Nillas A. Toxidromes and a general approach to poisoning. Arch Dis Child 2025, toxidrome anticolinérgico",
          "texto": "Atropine, a potent and rapidly acting anticholinergic medication, should be available at the bedside when physostigmine is administered"
        },
        {
          "donde": "Arch Dis Child 2025 (Hoffman y Nillas), Toxidromes",
          "texto": "Physostigmine may cause cardiac dysrhythmia and death in patients with tricyclic antidepressant (TCA) toxicity"
        },
        {
          "donde": "Arch Dis Child 2025 (Hoffman y Nillas), Toxidromes",
          "texto": "12- lead ECG is obtained and is confirmed to be absent of any TCA cardiac effects"
        },
        {
          "donde": "Arch Dis Child 2025 (Hoffman y Nillas), Toxidromes",
          "texto": "The anticholinergic toxidrome mnemonic is ‘red as a beet, dry as a bone, blind as a bat, mad as a hatter, and full as a flask"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: el nivel no decide el uso de fisostigmina; el ECG sí.",
        "Correcta: la fisostigmina solo se aplica tras un ECG sin efectos de tricíclicos.",
        "No: el requisito es el ECG, por el riesgo de arritmias con tricíclicos.",
        "No: lo que define la seguridad de la fisostigmina es el ECG sin efecto de tricíclicos."
      ]
    },
    {
      "id": "tox-c15",
      "tipo": "conducta",
      "topic": "Benzodiacepinas · Uso de flumazenil",
      "difficulty": "residencia",
      "src": "hoffman_tox25",
      "vignette": "Mujer de 52 años con epilepsia que toma alprazolam a diario desde hace años. La traen somnolienta tras tomar muchas tabletas. Responde al estímulo verbal, protege la vía aérea y tiene <span class='hy'>signos vitales normales</span>. ¿Qué haces?",
      "options": [
        "Flumazenil 0,2 mg IV en bolo",
        "Intubación profiláctica por la sobredosis",
        "Carbón activado por sonda",
        "Soporte y vigilancia estrecha"
      ],
      "correct": 3,
      "whyCorrect": "Coma o somnolencia con signos vitales normales es el toxidrome GABAérgico. El flumazenil puede precipitar abstinencia en pacientes tolerantes y convulsiones; su uso se limita a no tolerantes y se evita en epilepsia. Con depresión del sistema nervioso central, el carbón activado está contraindicado por riesgo de aspiración.",
      "pearl": "El toxidrome GABAérgico se describe como «coma con signos vitales normales».",
      "trap": "Revertir con flumazenil a un paciente tolerante o con epilepsia.",
      "cita": [
        {
          "donde": "Hoffman RJ, Nillas A. Toxidromes and a general approach to poisoning. Arch Dis Child 2025, toxidrome GABAérgico",
          "texto": "Its use should be limited to patients who are not tolerant to benzodiazepines and generally avoided in patients with seizure disorders."
        },
        {
          "donde": "Hoffman RJ, Nillas A. Toxidromes and a general approach to poisoning. Arch Dis Child 2025, descontaminación",
          "texto": "Due to risk of aspiration, AC is contraindicated in patients with compromised airways or CNS depression."
        },
        {
          "donde": "Arch Dis Child 2025 (Hoffman y Nillas), Toxidromes",
          "texto": "The GABAergic toxidrome is described as ‘coma with normal vital signs"
        },
        {
          "donde": "Arch Dis Child 2025 (Hoffman y Nillas), Toxidromes",
          "texto": "it may precipitate benzodiazepine withdrawal in tolerant patients, or seizure in any patient"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: es tolerante y tiene epilepsia; el flumazenil puede precipitar abstinencia o convulsiones.",
        "No: responde al estímulo verbal y protege la vía aérea; basta el soporte.",
        "No: con depresión del sistema nervioso central el carbón está contraindicado por aspiración.",
        "Correcta: soporte, dada la tolerancia y la epilepsia."
      ]
    },
    {
      "id": "tox-c16",
      "tipo": "conducta",
      "topic": "Tricíclicos · QRS ancho",
      "difficulty": "residencia",
      "src": "vega_afp24",
      "vignette": "Mujer de 35 años que ingirió 30 tabletas de <span class='hy'>amitriptilina</span>. Está somnolienta, con FC de 124 lpm y PA de 92/60 mmHg. El ECG muestra <span class='hy'>QRS de 140 ms</span>. ¿Qué indicas?",
      "options": [
        "Fisostigmina IV para el delirium",
        "Procainamida para el QRS ancho",
        "Bolos de bicarbonato hipertónico",
        "Fenitoína profiláctica para convulsiones"
      ],
      "correct": 2,
      "whyCorrect": "En la toxicidad por bloqueo de canales de sodio (tricíclicos), un QRS mayor de 100 ms se trata con bolos de bicarbonato de sodio hipertónico, repetidos hasta llevar el QRS por debajo de 100 ms. Se evitan la fisostigmina y los antiarrítmicos IA e IC; las convulsiones se tratan con benzodiacepinas.",
      "pearl": "Meta del bicarbonato: QRS menor de 100 ms y pH sérico de 7,5 a 7,55.",
      "trap": "Usar antiarrítmicos IA o IC para el QRS ancho del tricíclico.",
      "cita": [
        {
          "donde": "Am Fam Physician 2024 (intoxicación por medicamentos), tabla de antídotos, adultos",
          "texto": "Sodium channel blocker toxicity (e.g., antidysrhythmics, antihistamines, class IA/IC tricyclic antidepressants)22,32 Benzodiazepines for seizures (avoid barbiturates and phenytoin): lorazepam, 2 to 4 mg; hypertonic sodium bicarbonate boluses for seizure; hypertonic sodium bicarbonate boluses for prolonged QRS interval (> 100 ms in patient with normal baseline QRS), repeat as needed to decrease the QRS interval to < 100 ms; may also start an isotonic sodium bicarbonate maintenance fluid infusion after stabilization with hypertonic sodium bicarbonate with a goal serum pH of 7.5 to 7.55"
        },
        {
          "donde": "Am Fam Physician 2024 (intoxicación por medicamentos), tabla de antídotos, adultos",
          "texto": "Norepinephrine: 8 to 12 mcg per minute (adjust to maintain a low normal blood pressure), avoid physostigmine and class IA and IC antidysrhythmics"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: en la toxicidad por tricíclicos se evita la fisostigmina.",
        "No: la procainamida es clase IA, que se evita en esta intoxicación.",
        "Correcta: QRS mayor de 100 ms: bolos de bicarbonato hipertónico hasta un QRS menor de 100 ms.",
        "No: para las convulsiones se usan benzodiacepinas y se evita la fenitoína."
      ]
    },
    {
      "id": "tox-c17",
      "tipo": "conducta",
      "topic": "Anestésicos locales · Toxicidad sistémica: cociente CC:CNS",
      "difficulty": "residencia",
      "src": "ajem_last22",
      "vignette": "Durante un bloqueo nervioso periférico con bupivacaína, un paciente presenta colapso cardiovascular súbito, <span class='hy'>sin síntomas neurológicos previos de alerta</span> como parestesias periorales o tinnitus. ¿Qué explica mejor esta presentación?",
      "options": [
        "Que la bupivacaína tiene un cociente CC:SNC alto",
        "Que la bupivacaína tiene un cociente CC:SNC bajo",
        "Que el cuadro es de otra causa al faltar el pródromo",
        "Que las amidas comparten un cociente CC:SNC similar"
      ],
      "correct": 1,
      "whyCorrect": "El cociente cardiovascular:SNC (CC:SNC) compara la dosis que causa colapso cardiovascular con la que causa convulsiones. Con un cociente bajo, como el de la bupivacaína, la progresión al colapso es más rápida.",
      "pearl": "Bupivacaína: cociente CC:SNC bajo y colapso que puede llegar con poco aviso.",
      "trap": "Exigir parestesias o tinnitus antes de pensar en toxicidad sistémica.",
      "cita": [
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Pharmacokinetics",
          "texto": "ratio is the drug dose required to cause catastrophic cardiovascular collapse compared to the drug dose required to produce seizures"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Pharmacokinetics",
          "texto": "Those with higher CC:CNS ratios tend to have greater margins of safety, as there is an earlier presentation of CNS symptoms before the onset of cardiac toxicity"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Presentation",
          "texto": "approximately 10% will present with cardiovascular symptoms alone"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Pharmacokinetics",
          "texto": "Bupivacaine demonstrates a more rapid progression from CNS symptoms to cardiovascular collapse compared to levobupivacaine and ropivacaine, and thus, it has a low CC:CNS ratio, followed in order by levobupivacaine, ropivacaine, and lidocaine"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: un cociente alto daría antes los síntomas neurológicos.",
        "Correcta: el colapso puede llegar con poco aviso neurológico.",
        "No: puede presentarse solo con signos cardiovasculares.",
        "No: las amidas difieren en ese cociente."
      ]
    },
    {
      "id": "tox-c18",
      "tipo": "conducta",
      "topic": "Anestésicos locales · Toxicidad sistémica: indicación de emulsión lipídica",
      "difficulty": "residencia",
      "src": "ajem_last22",
      "vignette": "Un paciente tiene parestesias periorales y mareo leve tras la inyección de un anestésico local, <span class='hy'>sin arritmias, hipotensión ni convulsiones</span>. ¿Está indicada la emulsión lipídica al 20% en este momento?",
      "options": [
        "No por ahora: soporte y vigilancia estrecha",
        "Sí: el bolo se aplica con el primer síntoma neurológico",
        "No: se reserva para cuando exista un paro cardiaco",
        "Sí: una infusión lenta como profilaxis, omitiendo el bolo"
      ],
      "correct": 0,
      "whyCorrect": "Los síntomas leves de toxicidad del SNC (parestesias periorales, cambios visuales o auditivos, mareo, disartria, fasciculaciones) no requieren habitualmente tratamiento con emulsión lipídica al 20%, pero sí vigilancia estrecha ante la posibilidad de progresión a toxicidad grave.",
      "pearl": "Toxicidad leve del SNC: vigilancia estrecha, no emulsión lipídica de entrada; convulsiones o cardiotoxicidad grave: sí amerita emulsión lipídica.",
      "trap": "Dar la emulsión ante cualquier síntoma leve, o esperar el paro para iniciarla.",
      "cita": [
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "Patients with mild CNS toxicity (e.g., perioral paresthesias, changes in vision/hearing, dizziness, dysarthria, dysgeusia, muscle twitching) do not typically require treatment with lipid emulsion 20%, but they should receive supportive care and be closely monitored for symptom progression"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "Lipid emulsion 20% should be administered in patients with seizures or severe cardiotoxicity (e.g., hemodynamically compromising dysrhythmias, hypotension, cardiac arrest) associated with LAST"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "Correcta: la toxicidad neurológica leve no suele requerirla.",
        "No: los síntomas leves no suelen requerirla.",
        "No: también se indica ante convulsiones o cardiotoxicidad grave.",
        "No: en este cuadro leve lo indicado es vigilar."
      ]
    },
    {
      "id": "tox-c19",
      "tipo": "datos",
      "topic": "Anestésicos locales · Toxicidad sistémica: dosis de emulsión lipídica según el peso",
      "difficulty": "residencia",
      "src": "ajem_last22",
      "vignette": "Un paciente de <span class='hy'>85 kg</span> de peso ideal con toxicidad sistémica grave por anestésico local requiere emulsión lipídica al 20%. Según las recomendaciones de la ASRA, ¿cuál es la dosis inicial de bolo recomendada para este peso?",
      "options": [
        "1,5 mL/kg en 2-3 min e infusión de 0,25 mL/kg/min",
        "20 mL en 2-3 min e infusión de 50-100 mL en 15-20 min",
        "100 mL en 2-3 min e infusión de 200-250 mL en 15-20 min",
        "250 mL en 2-3 min e infusión de 100-150 mL en 15-20 min"
      ],
      "correct": 2,
      "whyCorrect": "Por encima de 70 kg se da un bolo de 100 mL en 2-3 minutos y luego 200-250 mL en 15-20 minutos; hasta 70 kg se dosifica por kilo. La evidencia para fijar la dosis es limitada.",
      "pearl": "Lípido al 20 %: más de 70 kg, 100 mL y luego 200-250 mL; con menos peso, 1,5 mL/kg y 0,25 mL/kg/min.",
      "trap": "Dosificar por kilo a un paciente de más de 70 kg.",
      "cita": [
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "For those patients >70 kg, ASRA recommends an initial bolus of 100 mL IV over 2–3 min, followed by an infusion of 200–250 mL IV over 15–20 min [4]. For those <70 kg, the bolus dose is 1.5 mL/kg IV over 2–3 min, followed by 0.25 mL/kg/min IV infusion"
        },
        {
          "donde": "AHA 2025 (circunstancias especiales, anestésicos locales)",
          "texto": "Evidence-based dosing recommendations for ILE are lacking",
          "fuente": "aha_rcp"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: esa pauta por kilo es para pacientes de menor peso.",
        "No: es muy inferior al bolo indicado.",
        "Correcta: por encima de 70 kg las cantidades son fijas.",
        "No: cambia las cantidades del bolo y de la infusión."
      ]
    },
    {
      "id": "tox-c20",
      "tipo": "conducta",
      "topic": "Anestésicos locales · Toxicidad sistémica: primer paso ante convulsiones",
      "difficulty": "residencia",
      "src": "ajem_last22",
      "vignette": "Un paciente presenta <span class='hy'>convulsiones</span> durante la inyección de un anestésico local para un bloqueo nervioso. La inyección todavía no ha terminado. ¿Cuál es el primer paso en el manejo?",
      "options": [
        "Suspender la inyección y dar una benzodiacepina",
        "Inyectar más despacio y dar una benzodiacepina",
        "Suspender la inyección y dar propofol a dosis estándar",
        "Inyectar más despacio y observar si la crisis cede"
      ],
      "correct": 0,
      "whyCorrect": "Ante la sospecha de toxicidad sistémica se suspende la inyección y, si hay convulsión, se da una benzodiacepina. La emulsión lipídica al 20 % también está indicada cuando hay convulsiones o cardiotoxicidad grave.",
      "pearl": "Toxicidad por anestésico local: suspender la inyección; la convulsión se trata con benzodiacepinas.",
      "trap": "Seguir inyectando el anestésico mientras se trata la convulsión.",
      "cita": [
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "If LAST is suspected, the injection should be discontinued"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "If the patient is actively seizing, benzodiazepines should be administered"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "If the patient continues to seize, low-dose propofol or ketamine can be utilized"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "Lipid emulsion 20% should be administered in patients with seizures or severe cardiotoxicity (e.g., hemodynamically compromising dysrhythmias, hypotension, cardiac arrest) associated with LAST"
        },
        {
          "donde": "AHA 2025 (circunstancias especiales, anestésicos locales)",
          "texto": "Benzodiazepines should be used to treat adults and children with seizures associated with local anesthetic systemic toxicity (LAST)",
          "fuente": "aha_rcp"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "Correcta: se corta la exposición y se trata la convulsión.",
        "No: ante la sospecha se suspende la inyección.",
        "No: primero la benzodiacepina; el propofol en dosis baja es alternativa.",
        "No: ante la sospecha se suspende la inyección y la convulsión activa se trata con benzodiacepinas."
      ]
    },
    {
      "id": "tox-c21",
      "tipo": "conducta",
      "topic": "Anestésicos locales · Toxicidad sistémica: paro cardiaco y epinefrina",
      "difficulty": "residencia",
      "src": "ajem_last22",
      "vignette": "Un paciente en paro cardiaco por toxicidad sistémica de anestésico local requiere soporte vital avanzado. ¿Cómo manejas los vasopresores y antiarrítmicos?",
      "options": [
        "Adrenalina en bolo de 1 mg, la dosis habitual",
        "Adrenalina en dosis reducidas, de hasta 1 µg/kg",
        "Vasopresina en lugar de adrenalina como vasopresor",
        "Lidocaína como antiarrítmico ante fibrilación ventricular"
      ],
      "correct": 1,
      "whyCorrect": "En el paro por toxicidad de anestésico local se reduce la adrenalina a 1 µg/kg o menos, porque los bolos de 1 mg pueden empeorar las arritmias. La recomendación se basa en estudios animales. Se evitan vasopresina, calcioantagonistas y betabloqueadores.",
      "pearl": "Paro por anestésico local: adrenalina en dosis baja y sin vasopresina, calcioantagonistas ni betabloqueadores.",
      "trap": "Aplicar el bolo habitual de adrenalina sin considerar la causa del paro.",
      "cita": [
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "epinephrine dosing should be reduced to <1 μg/kg, as full-bolus doses (i.e., epinephrine [1:10,000] 1 mg IV) can increase the risk of worsened arrhythmic conditions"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "this recommendation for epinephrine dosing is based on animal studies"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "vasopressin, calcium channel blockers, and beta blockers should be avoided, as they can worsen hypotension"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "Among those with ventricular tachycardia or ventricular fibrillation, the first-line treatment is amiodarone, while lidocaine and other sodium channel blocking agents should be avoided"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: los bolos completos pueden empeorar las arritmias.",
        "Correcta: es la modificación recomendada en esta intoxicación.",
        "No: se evita porque puede empeorar la hipotensión.",
        "No: la lidocaína y otros bloqueadores de sodio se evitan."
      ]
    },
    {
      "id": "tox-c22",
      "tipo": "conducta",
      "topic": "Anestésicos locales · Toxicidad sistémica: propofol no sustituye la emulsión lipídica",
      "difficulty": "residencia",
      "src": "ajem_last22",
      "vignette": "Un residente propone usar propofol en dosis estándar como sustituto de la emulsión lipídica al 20% en un paciente con toxicidad sistémica grave por anestésico local, <span class='hy'>\"ya que ambos son emulsiones lipídicas\"</span>. ¿Qué le respondes?",
      "options": [
        "No lo sustituye: puede causar depresión cardiovascular",
        "Lo sustituye si se ajusta para aportar el mismo volumen de lípido",
        "Sirve de puente a dosis de inducción mientras llega la emulsión",
        "No lo sustituye: está contraindicado aunque persistan las convulsiones"
      ],
      "correct": 0,
      "whyCorrect": "El propofol viene en una emulsión lipídica al 10 % y puede producir depresión cardiovascular. Alcanzar con él la dosis de lípido exigiría de 10 a 20 veces la dosis de inducción.",
      "pearl": "Propofol no es emulsión lipídica al 20 %: no la sustituye en la toxicidad por anestésico local.",
      "trap": "Tomar el vehículo lipídico del propofol como si fuera el antídoto.",
      "cita": [
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "propofol is not a suitable replacement for lipid emulsion 20%, as propofol is prepared in lipid emulsion 10% and can result in cardiovascular depression"
        },
        {
          "donde": "AHA 2025 (circunstancias especiales, anestésicos locales)",
          "texto": "Attempts to reproduce this dose using propofol (which contains 10 mg/mL propofol in 10% ILE) would be at 10 to 20 times the induction dose for general anesthesia and lead to serious CNS and cardiovascular adverse effects",
          "fuente": "aha_rcp"
        },
        {
          "donde": "Am J Emerg Med 2022 (Long B et al., toxicidad por anestésicos locales), Management",
          "texto": "If the patient continues to seize, low-dose propofol or ketamine can be utilized"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "Correcta: viene en lípido al 10 % y puede deprimir el sistema cardiovascular.",
        "No: exigiría muchas veces la dosis anestésica.",
        "No: puede producir depresión cardiovascular.",
        "No: en dosis baja es una alternativa si la convulsión persiste."
      ]
    },
    {
      "id": "tox-c23",
      "tipo": "conducta",
      "topic": "Toxidrome simpaticomimético · Manejo de la agitación",
      "difficulty": "residencia",
      "src": "hoffman_tox25",
      "vignette": "Hombre de 24 años consume cocaína en una fiesta. Llega a urgencias con <span class='hy'>agitación psicomotora, taquicardia, hipertensión arterial y diaforesis profusa</span>, sin alteración del nivel de consciencia. ¿Qué indicas para la agitación?",
      "options": [
        "Haloperidol",
        "Benzodiacepina",
        "Betabloqueador",
        "Flumazenil"
      ],
      "correct": 1,
      "whyCorrect": "El toxidrome simpaticomimético se caracteriza por taquicardia, hipertensión, diaforesis y midriasis, con agitación psicomotora de origen central; su tratamiento incluye benzodiacepinas para la agitación y, si es necesario, un antihipertensivo adicional para controlar la frecuencia cardíaca y la presión arterial.",
      "pearl": "Toxidrome simpaticomimético (cocaína, anfetaminas): taquicardia, hipertensión, midriasis, diaforesis, agitación. Tratamiento de la agitación: benzodiacepinas; antihipertensivo adicional si es necesario.",
      "trap": "Usar haloperidol en vez de benzodiacepinas.",
      "cita": [
        {
          "donde": "Arch Dis Child 2025 (Hoffman y Nillas), Toxidromes",
          "texto": "Their clinical effects include autonomic hyperactivity including tachycardia, hypertension, diaphoresis and pupillary dilation"
        },
        {
          "donde": "Arch Dis Child 2025 (Hoffman y Nillas), Toxidromes",
          "texto": "Treatment of the sympathomimetic toxidrome may include benzodiazepines for psychomotor agitation, and if needed antihypertensive medication to lower the heart rate and blood pressure"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: para la agitación de este toxidrome se indican benzodiacepinas.",
        "Correcta: controlan la agitación; el antihipertensivo se añade si se necesita.",
        "No: el antihipertensivo se agrega si hace falta, además de la benzodiacepina.",
        "No: antagoniza benzodiacepinas; no trata este toxidrome."
      ]
    },
    {
      "id": "tox-c24",
      "tipo": "diagnostico",
      "topic": "Síndrome serotoninérgico · Hallazgo neuromuscular característico",
      "difficulty": "residencia",
      "src": "volpi_ss13",
      "vignette": "Mujer en tratamiento con un inhibidor selectivo de la recaptación de serotonina, a quien se le agrega tramadol para dolor. A las pocas horas presenta agitación, diaforesis y <span class='hy'>clonus e hiperreflexia marcados en las piernas</span>. ¿Qué hallazgo es característico del síndrome serotoninérgico y ayuda a orientar el diagnóstico?",
      "options": [
        "La hiperreflexia y el clonus predominan en las extremidades superiores, no en las inferiores",
        "El cuadro clínico es idéntico en todos los pacientes, sin ningún espectro de gravedad entre leve y grave",
        "La hiperreflexia, la rigidez y el clonus tienden a ser más prominentes en las extremidades inferiores",
        "La fiebre está presente desde el inicio del cuadro, incluso en los casos de intensidad leve"
      ],
      "correct": 2,
      "whyCorrect": "En el síndrome serotoninérgico, los síntomas de hiperreflexia, rigidez y clonus tienden a ser más prominentes en las extremidades inferiores; los casos leves, además, suelen ser afebriles, por lo que la fiebre no es un hallazgo constante desde el inicio.",
      "pearl": "Síndrome serotoninérgico: hiperreflexia, rigidez y clonus más prominentes en miembros inferiores. El espectro va de leve (generalmente afebril) a grave (hipertermia marcada, rigidez muscular).",
      "trap": "Buscar hiperreflexia o clonus predominantemente en los miembros superiores, o esperar fiebre desde el inicio incluso en los casos leves.",
      "cita": [
        {
          "donde": "Serotonin Syndrome (Volpi-Abadie J, Kaye AM, Kaye AD)",
          "texto": "The symptoms of hyperreflexia, rigidity, and clonus tend to be more prominent in the lower extremities."
        },
        {
          "donde": "Serotonin Syndrome (Volpi-Abadie J, Kaye AM, Kaye AD)",
          "texto": "Patients with a mild syndrome are usually afebrile."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la hiperreflexia y el clonus predominan en las extremidades inferiores, no en las superiores.",
        "No: el síndrome serotoninérgico tiene un espectro de gravedad, de leve a grave, no una presentación idéntica.",
        "Correcta: la hiperreflexia, la rigidez y el clonus tienden a ser más prominentes en las extremidades inferiores.",
        "No: los casos leves suelen ser afebriles; la fiebre no está presente desde el inicio en todos los casos."
      ],
      "estado": "pendiente"
    },
    {
      "id": "tox-c25",
      "tipo": "diagnostico",
      "topic": "Toxidromes · Piel seca vs. piel húmeda como dato diferencial",
      "difficulty": "residencia",
      "src": "hoffman_tox25",
      "vignette": "Un paciente ingresa con delirium, taquicardia y midriasis tras una posible intoxicación de causa no precisada. Al examen físico la <span class='hy'>piel está seca y caliente</span>. ¿Qué toxidrome es el más probable?",
      "options": [
        "Toxidrome simpaticomimético",
        "Toxidrome anticolinérgico",
        "Toxidrome colinérgico",
        "Toxidrome GABAérgico"
      ],
      "correct": 1,
      "whyCorrect": "La taquicardia y la midriasis las comparten el toxidrome anticolinérgico y el simpaticomimético; la piel seca, frente a la diaforética, permite diferenciarlos.",
      "pearl": "Piel seca y caliente: anticolinérgico. Piel diaforética: simpaticomimético o colinérgico, este último con miosis.",
      "trap": "Llamar simpaticomimético a un delirium con midriasis sin mirar la piel.",
      "cita": [
        {
          "donde": "Toxidromes and a general approach to poisoning (Hoffman RJ, Nillas A), Tabla 1",
          "texto": "Skin: dry, flushed Misc: urinary retention, ↓ bowel sounds"
        },
        {
          "donde": "Toxidromes and a general approach to poisoning (Hoffman RJ, Nillas A), Tabla 1",
          "texto": "Skin: diaphoretic, flushed"
        },
        {
          "donde": "Arch Dis Child 2025 (Hoffman y Nillas), Toxidromes",
          "texto": "The typical scope of clinical effects includes flushing, dry skin and mucous membranes"
        },
        {
          "donde": "Arch Dis Child 2025 (Hoffman y Nillas), Toxidromes",
          "texto": "Their clinical effects include autonomic hyperactivity including tachycardia, hypertension, diaphoresis and pupillary dilation"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: cursa con piel diaforética.",
        "Correcta: delirium, midriasis y piel seca.",
        "No: cursa con miosis y piel diaforética.",
        "No: cursa como coma con signos vitales normales."
      ]
    },
    {
      "id": "tox-c26",
      "tipo": "conducta",
      "topic": "Serpientes y alacranes · Accidente ofídico Bothrópico: dosis del antiveneno según gravedad",
      "difficulty": "residencia",
      "src": "udea_antiven25",
      "vignette": "Hombre de 32 años, de 110 kg, mordido en el pie por una serpiente mapaná (Bothrops). Tiene <span class='hy'>edema de dos segmentos de la extremidad, flictenas hemorrágicas y coagulación prolongada</span>. ¿Cómo defines el número de viales de suero antiofídico?",
      "options": [
        "Por la gravedad y el peso",
        "Por la gravedad y la edad",
        "Por la gravedad y la región",
        "Por la gravedad y el fabricante"
      ],
      "correct": 3,
      "whyCorrect": "La dosificación depende del tipo de accidente y de su gravedad, igual en niños que en adultos, y del fabricante del antiveneno: los sueros no neutralizan la misma cantidad de veneno.",
      "pearl": "En el accidente bothrópico los viales van por gravedad y fabricante; en el elapídico, con suero del INS, por región.",
      "trap": "Calcular el antiveneno por el peso.",
      "cita": [
        {
          "donde": "Uso de antivenenos en pediatría (curso UdeA 2025), dosificación",
          "texto": "Las indicaciones de dosificación dependen tanto del tipo de accidente como de la clasificación de la gravedad, independientemente de que se trate de un paciente pediátrico o adulto"
        },
        {
          "donde": "Uso de antivenenos en pediatría (curso UdeA 2025), mensajes indispensables",
          "texto": "El accidente ofídico bothrópico, lachésico y crotálico se trata con el suero antiviperino polivalente que puede proceder del INS, del Instituto Clodomiro Picado o de los laboratorios Bioclón y Probiol. Su dosificación dependerá de la gravedad del accidente y del fabricante del antiveneno."
        },
        {
          "donde": "Uso de antivenenos en pediatría (curso UdeA 2025), antivenenos disponibles",
          "texto": "El suero antiofídico antiviperino polivalente del Instituto Clodomiro Picado y del laboratorio Probiol también son de segunda generación, sólo que neutralizan una menor cantidad de veneno por cada 10 mL."
        },
        {
          "donde": "Uso de antivenenos en pediatría (curso UdeA 2025), mensajes indispensables",
          "texto": "El accidente ofídico elapídico básicamente se trata con el suero anticoral polivalente del INS. Su dosificación dependerá del área geográfica en la que ocurra el accidente, independientemente de la gravedad."
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: el segundo criterio es el fabricante, no el peso.",
        "No: es la misma regla en niños y en adultos.",
        "No: la región define la dosis en el accidente elapídico, no en este.",
        "Correcta: gravedad del accidente y fabricante del antiveneno."
      ]
    },
{
 "id": "tox-c27",
 "tipo": "conducta",
 "topic": "Serpientes y alacranes · Accidente ofídico: gestante",
 "difficulty": "residencia",
 "src": "ins_ofid25",
 "vignette": "Gestante de 30 semanas, mordida en la mano por una serpiente <span class='hy'>Bothrops</span> hace una hora. Tiene edema hasta el antebrazo y <span class='hy'>tiempos de coagulación prolongados</span>. Está estable y la frecuencia cardiaca fetal es normal. ¿Cuál es la conducta inicial?",
 "options": [
  "Cesárea urgente y antiveneno después del parto",
  "Plasma fresco, y antiveneno si aparece sangrado",
  "Observar y repetir las pruebas en seis horas",
  "Antiveneno cuanto antes y vigilancia materno-fetal"
 ],
 "correct": 3,
 "whyCorrect": "En la gestante con envenenamiento, la primera recomendación es administrar el antiveneno lo antes posible. Es además un evento grave que exige remisión al mayor nivel de atención disponible y seguimiento estricto.",
 "pearl": "Embarazo y envenenamiento ofídico: el antiveneno no se retrasa.",
 "trap": "Aplazar el antiveneno por temor al efecto en el feto.",
 "cita": [
  {
   "donde": "Pava DM et al., Biomédica 2025;45(3):350-358, Conclusiones",
   "texto": "In cases of envenomation in pregnant women, the first recommendation is to administer antivenom as soon as possible."
  },
  {
   "donde": "Pava DM et al., Biomédica 2025;45(3):350-358, Recomendaciones",
   "texto": "Ophidian accidents in pregnant women are considered serious events that requires the articulation of emergency medical systems and referral of the mother-fetus binomial to the highest level of care available."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la urgencia es el antiveneno; el feto está estable.",
  "No: el envenenamiento ya está establecido; el antiveneno no se condiciona al sangrado.",
  "No: ya hay signos locales y coagulopatía; esperar retrasa el tratamiento.",
  "Correcta: antiveneno lo antes posible, con seguimiento de madre y feto."
 ]
},
{
 "id": "tox-c28",
 "tipo": "diagnostico",
 "topic": "Serpientes y alacranes · Accidente ofídico: límites de la prueba del todo o nada",
 "difficulty": "residencia",
 "src": "ins_ofid25",
 "vignette": "Agricultor de 41 años, mordido en el pie por una <span class='hy'>Bothrops</span> hace 40 minutos. Tiene dolor y edema en el pie. En el centro de salud, la sangre en tubo seco <span class='hy'>formó coágulo</span>. ¿Qué indicas para evaluar la hemotoxicidad?",
 "options": [
  "Seguimiento clínico del edema cada seis horas",
  "Recuento de plaquetas y hemoglobina",
  "Prueba del tubo seco a las 24 horas",
  "Tiempos de coagulación con seguimiento"
 ],
 "correct": 3,
 "whyCorrect": "La sensibilidad y la especificidad de la prueba del todo o nada están en discusión, porque el envenenamiento es dinámico y la coagulación puede cambiar con las horas. Se piden tiempos de coagulación, que sirven para clasificar la gravedad y para el seguimiento.",
 "pearl": "Una prueba del todo o nada normal al inicio no cierra el caso.",
 "trap": "Descartar la hemotoxicidad con una sola prueba de tubo seco temprana.",
 "cita": [
  {
   "donde": "Pava DM et al., Biomédica 2025;45(3):350-358, Recomendaciones",
   "texto": "Coagulation time is required in primary health care as part of the paraclinical tests to evaluate hemotoxicity, categorize the severity of snakebite envenomation, and serve as an indicator for clinical followup."
  },
  {
   "donde": "Pava DM et al., Biomédica 2025;45(3):350-358, Recomendaciones",
   "texto": "However, its sensitivity and specificity are debated as envenomation is a dynamic event, which implies that clinical manifestations and coagulation disturbances may vary over time."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: un coágulo inicial no excluye la hemotoxicidad, que puede cambiar en horas.",
  "No: no reemplazan los tiempos de coagulación para clasificar la gravedad.",
  "No: es la misma prueba con sus límites, y además tarde.",
  "Correcta: clasifican la gravedad y guían el seguimiento."
 ]
},
{
 "id": "tox-c29",
 "tipo": "datos",
 "topic": "Serpientes y alacranes · Accidente ofídico: ejemplar juvenil",
 "difficulty": "dificil",
 "src": "ins_ofid25",
 "vignette": "Mujer de 27 años, mordida por una <span class='hy'>Bothrops juvenil</span> de 30 cm. El acompañante cree que, por ser pequeña, el riesgo es bajo. ¿Qué le respondes?",
 "options": [
  "Que altera la coagulación menos que una adulta",
  "Que altera la coagulación igual que una adulta",
  "Que altera la coagulación más que una adulta",
  "Que altera la coagulación más tarde que una adulta"
 ],
 "correct": 2,
 "whyCorrect": "En la mordedura por Bothrops se pide tiempo de coagulación para evaluar la hemotoxicidad, categorizar la gravedad y hacer seguimiento. En el estudio de venenos in vivo e in vitro que cita el artículo, las serpientes jóvenes alteraron más los tiempos de coagulación que las adultas: el tamaño pequeño no descarta alteraciones de la coagulación.",
 "pearl": "Bothrops pequeña: medir coagulación igual que con un ejemplar grande.",
 "trap": "Suponer que una serpiente pequeña causa un envenenamiento sin importancia.",
 "cita": [
  {
   "donde": "Pava DM et al., Biomédica 2025;45(3):350-358, Discusión",
   "texto": "Coagulation time is required in primary health care as part of the paraclinical tests to evaluate hemotoxicity, categorize the severity of snakebite envenomation, and serve as an indicator for clinical followup"
  },
  {
   "donde": "Pava DM et al., Biomédica 2025;45(3):350-358, Discusión",
   "texto": "In Bothrops species, “the main effects reported are related to coagulation disorders, hemorrhage and tissue damage”"
  },
  {
   "donde": "Pava DM et al., Biomédica 2025;45(3):350-358, Discusión",
   "texto": "Hatakeyama et al. analyzed venoms of Bothrops species in vivo and in vitro in each life stage and identified differences in their clinical manifestations, severity, and lethality. They found that young snakes produce greater alterations in coagulation times than adult snakes"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: en las serpientes jóvenes se describen mayores alteraciones de la coagulación que en las adultas.",
  "No: en las serpientes jóvenes se describen mayores alteraciones de la coagulación que en las adultas.",
  "Correcta: es la diferencia descrita entre jóvenes y adultas.",
  "No: lo descrito en las jóvenes es una mayor alteración de los tiempos de coagulación."
 ]
},
{
 "id": "tox-c30",
 "tipo": "diagnostico",
 "topic": "Serpientes y alacranes · Escorpiones: clasificar la gravedad",
 "difficulty": "dificil",
 "src": "toxins_esc21",
 "vignette": "Niño de 8 años picado por un escorpión en Tolima hace una hora. Está <span class='hy'>agitado, con distonía, priapismo</span> y diarrea. Presión y ritmo cardiaco normales; responde al llamado. ¿Cómo clasificas el cuadro en la escala colombiana?",
 "options": [
  "Manifestación local",
  "Leve",
  "Moderado",
  "Grave"
 ],
 "correct": 2,
 "whyCorrect": "La agitación, la distonía, el priapismo y la diarrea son manifestaciones sistémicas moderadas. No hay arritmia, choque, edema pulmonar, coma ni convulsiones.",
 "pearl": "La pancreatitis también entra en el grupo moderado.",
 "trap": "Llamarlo leve porque los signos vitales son normales.",
 "cita": [
  {
   "donde": "Mendoza-Tobar 2021 (Colombia), introducción",
   "texto": "Moderate systemic manifestations: confusion, psychomotor agitation; ataxia, diarrhea; dystonia, priapism, and pancreatitis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: hay compromiso sistémico.",
  "No: hay signos neurológicos y autonómicos.",
  "Correcta: esos signos definen el grupo moderado.",
  "No: no hay compromiso cardiovascular ni coma."
 ],
 "estado": "pendiente"
},
{
 "id": "tox-c31",
 "tipo": "diagnostico",
 "topic": "Serpientes y alacranes · Escorpiones: criterio de gravedad",
 "difficulty": "residencia",
 "src": "toxins_esc21",
 "vignette": "Niña de 5 años picada por <span class='hy'>Tityus pachyurus</span>. ¿Cuál de estos hallazgos la clasifica como un caso grave?",
 "options": [
  "Sialorrea",
  "Edema pulmonar",
  "Vómito aislado",
  "Hiperestesia"
 ],
 "correct": 1,
 "whyCorrect": "El edema pulmonar, las arritmias, la hipotensión, el coma y el estado convulsivo definen el cuadro grave.",
 "pearl": "El edema pulmonar se explica por la descarga de catecolaminas y el daño vascular.",
 "trap": "Medir la gravedad por el dolor en el sitio de la picadura.",
 "cita": [
  {
   "donde": "Mendoza-Tobar 2021 (Colombia), introducción",
   "texto": "Severe systemic manifestations: ventricular arrhythmias, hypotension; bradycardia, cardiovascular collapse, pulmonary edema"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es una manifestación leve.",
  "Correcta: es compromiso cardiopulmonar.",
  "No: por sí solo no la hace grave.",
  "No: es una manifestación local."
 ],
 "estado": "pendiente"
},
{
 "id": "tox-c32",
 "tipo": "datos",
 "topic": "Serpientes y alacranes · Escorpiones: especie según la región",
 "difficulty": "dificil",
 "src": "toxins_esc21",
 "vignette": "Llega un paciente picado por un escorpión en un bosque seco del <span class='hy'>valle medio del río Magdalena</span>. ¿Qué especie de importancia médica es la más probable?",
 "options": [
  "Centruroides margaritatus",
  "Tityus serrulatus",
  "Leiurus quinquestriatus",
  "Tityus pachyurus"
 ],
 "correct": 3,
 "whyCorrect": "Tityus pachyurus vive en Tolima, Cundinamarca, Boyacá, Antioquia y Huila. Su veneno es de los más tóxicos del país.",
 "pearl": "Centruroides margaritatus predomina en Valle del Cauca, Cauca y Nariño.",
 "trap": "Atribuir todos los casos a Centruroides.",
 "cita": [
  {
   "donde": "Mendoza-Tobar 2021 (Colombia), introducción",
   "texto": "inhabits dry forests in the middle sector of the Magdalena River Valley (central Colombia)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: predomina en el suroccidente.",
  "No: es una especie de Brasil.",
  "No: es una especie del Viejo Mundo.",
  "Correcta: habita esa región."
 ],
 "estado": "pendiente"
},
{
 "id": "tox-c33",
 "tipo": "datos",
 "topic": "Serpientes y alacranes · Escorpiones: quién tiene más riesgo",
 "difficulty": "basica",
 "src": "toxins_esc21",
 "vignette": "En un puesto rural atienden a cuatro personas picadas por la misma especie de escorpión. Todas tienen solo dolor. ¿<span class='hy'>Quién tiene mayor riesgo</span> de un cuadro grave?",
 "options": [
  "Niño de 4 años",
  "Adolescente de 16 años",
  "Mujer de 30 años",
  "Hombre de 45 años"
 ],
 "correct": 0,
 "whyCorrect": "Los menores de 7 años y los ancianos tienen más riesgo de cuadros graves y muerte. En ellos la vigilancia debe ser más estricta.",
 "pearl": "También pesan la especie, el tamaño del ejemplar y la demora en consultar.",
 "trap": "Dar salida temprana al niño porque solo tiene dolor.",
 "cita": [
  {
   "donde": "Mendoza-Tobar 2021 (Colombia), introducción",
   "texto": "from severe to lethal on children under seven years of age; or elderly"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es menor de 7 años.",
  "No: está fuera de los grupos de mayor riesgo.",
  "No: está fuera de los grupos de mayor riesgo.",
  "No: está fuera de los grupos de mayor riesgo."
 ],
 "estado": "pendiente"
},
{
 "id": "tox-c34",
 "tipo": "conducta",
 "topic": "Serpientes y alacranes · Escorpiones: dolor local",
 "difficulty": "residencia",
 "src": "toxins_esc22",
 "vignette": "Mujer de 35 años picada por un escorpión en la mano. Tiene <span class='hy'>dolor urente moderado sin signos sistémicos</span>. Ya lavaste la herida. ¿Qué analgesia prefieres al inicio?",
 "options": [
  "Morfina intravenosa",
  "Acetaminofén oral",
  "Lidocaína con prilocaína tópica",
  "Dexametasona intramuscular"
 ],
 "correct": 2,
 "whyCorrect": "El anestésico tópico controla el dolor local mejor que el acetaminofén y que el frío. Si el dolor es muy intenso, se puede necesitar un opioide.",
 "pearl": "No hacen falta antibióticos profilácticos.",
 "trap": "Añadir un corticoide para el dolor local: la revisión no lo recomienda.",
 "cita": [
  {
   "donde": "Toxins 2022 (scorpion envenoming), 5.1 General measures",
   "texto": "Corticosteroids had a limited effect in critically ill envenomated children [118] and also impaired the pulmonary expression of sodium transporters, increasing the risk of pulmonary edema [119]; therefore, we suggest that it should not be recommended"
  },
  {
   "donde": "Toxins 2022 (scorpion envenoming), 5.1 General measures",
   "texto": "such as eutectic mixtures of lidocaine and prilocaine in cream or patch form. The effectiveness of this approach is superior to that of paracetamol or external cooling, such as the application of an ice bladder, according to a Tunisian study"
  },
  {
   "donde": "Toxins 2022 (scorpion envenoming), 5.1 General measures",
   "texto": "In some cases, the pain, described as burning or electric shocks, can be very intense and require the prescription of morphine analgesics"
  },
  {
   "donde": "Toxins 2022 (scorpion envenoming), 5.1 General measures",
   "texto": "local superinfection [9]. This event is rare and does not require prophylactic antibiotics"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el opioide se reserva para el dolor muy intenso.",
  "No: es menos eficaz.",
  "Correcta: es la opción local más eficaz.",
  "No: la revisión sugiere no usar corticoides en este envenenamiento."
 ]
},
{
 "id": "tox-c35",
 "tipo": "conducta",
 "topic": "Serpientes y alacranes · Escorpiones: hipertensión por catecolaminas",
 "difficulty": "avanzada",
 "src": "toxins_esc22",
 "vignette": "Hombre de 28 años con envenenamiento grave por escorpión. Está sudoroso, con <span class='hy'>presión de 190/115 mmHg y taquicardia</span>. Ya recibe soporte y se gestiona el antiveneno. ¿Qué medicamento se dirige al mecanismo de la hipertensión?",
 "options": [
  "Enalapril",
  "Prazosina",
  "Losartán",
  "Hidralazina"
 ],
 "correct": 1,
 "whyCorrect": "El veneno provoca una descarga de catecolaminas. La prazosina bloquea los receptores alfa y se ha asociado con menor mortalidad y estancia.",
 "pearl": "En el choque cardiogénico se usa dobutamina.",
 "trap": "Dar un inhibidor de la enzima convertidora: empeora el pronóstico en la fase inicial.",
 "cita": [
  {
   "donde": "Toxins 2022 (scorpion envenoming), 5.1 General measures",
   "texto": "including ACE inhibitors and sartans, which worsen the prognosis of patients"
  },
  {
   "donde": "Toxins 2022 (scorpion envenoming), 5.2 Specific measures",
   "texto": "Except for nitroglycerin, other vasodilators are not recommended, as they may result in undesirable effects, including the activation of the orthosympathetic system"
  },
  {
   "donde": "Toxins 2022 (scorpion envenoming), 5.2 Specific measures",
   "texto": "Dobutamine is indicated for cardiogenic shock"
  },
  {
   "donde": "Toxins 2022 (scorpion envenoming), 5.1 General measures",
   "texto": "Prazosin is an alpha blocker. It is prescribed for hypertension caused by catecholaminergic discharge induced by scorpion venom. Its use has been shown to reduce mortality and hospital stays"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: puede empeorar el pronóstico.",
  "Correcta: bloquea el efecto de las catecolaminas.",
  "No: puede empeorar el pronóstico.",
  "No: puede activar más el sistema simpático."
 ]
},
{
 "id": "tox-c36",
 "tipo": "conducta",
 "topic": "Serpientes y alacranes · Escorpiones: cuánto observar al asintomático",
 "difficulty": "dificil",
 "src": "toxins_esc22",
 "vignette": "Niño de 10 años picado por un escorpión de especie peligrosa. Han pasado <span class='hy'>5 horas y sigue sin síntomas</span>. Signos vitales y glucometría normales. ¿Qué decides?",
 "options": [
  "Hospitalizar 24 horas",
  "Trasladar a cuidado intensivo",
  "Dar salida con antibiótico profiláctico",
  "Dar salida con signos de alarma"
 ],
 "correct": 3,
 "whyCorrect": "Quien sigue asintomático cuatro horas o más después de la picadura tiene buen pronóstico y no requiere más vigilancia médica.",
 "pearl": "Si aparece cualquier signo, la observación se prolonga según la gravedad.",
 "trap": "Retener o medicar a quien sigue sin síntomas solo por el nombre de la especie.",
 "cita": [
  {
   "donde": "Vaucel 2022, sección 5.3",
   "texto": "The absence of symptoms four hours or more after envenomation is associated with a good prognosis and patients no longer require medical monitoring"
  },
  {
   "donde": "Toxins 2022 (scorpion envenoming), 5.3 Severe envenoming",
   "texto": "Hospital monitoring is necessary for at least four hours if any sign is observed"
  },
  {
   "donde": "Vaucel 2022, sección 5.3",
   "texto": "local superinfection [9]. This event is rare and does not require prophylactic antibiotics"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: superó el periodo de observación.",
  "No: no tiene signos de gravedad.",
  "No: no se requiere antibiótico profiláctico y no hay envenenamiento.",
  "Correcta: superó las cuatro horas sin síntomas."
 ]
},
{
 "id": "tox-c37",
 "tipo": "conducta",
 "topic": "Carbón activado · acetaminofén de liberación inmediata",
 "difficulty": "residencia",
 "src": "ctrc_carbon26",
 "vignette": "Mujer de 60 kg ingirió <span class='hy'>15 g</span> de acetaminofén de liberación inmediata hace <span class='hy'>2 horas</span>. Está alerta y protege la vía aérea. Además de los niveles, ¿qué haces con el carbón activado?",
 "options": [
  "Dar 50 g en una toma",
  "Omitirlo al haber pasado más de una hora",
  "Dar 50 g cada 4 horas por un día",
  "Esperar el nivel de 4 horas para decidirlo"
 ],
 "correct": 0,
 "whyCorrect": "Con 200 mg/kg o más de liberación inmediata se recomienda una dosis única hasta 2 horas y se sugiere hasta 3; la dosis en adultos es de 50 g.",
 "pearl": "La ventana clásica de una hora ya no es un límite fijo.",
 "trap": "Negar el carbón solo porque pasó más de una hora.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Acetaminofén",
   "texto": "For immediate-release paracetamol ingestions ≥200 mg/kg, we recommend single-dose AC for up to 2 h post-ingestion"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Dosis",
   "texto": "The dose of AC for single-dose AC and additional-dose AC is 50 g in adults or 1 g/kg (up to the adult dose) in children."
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Acetaminofén",
   "texto": "For immediate-release paracetamol ingestions ≥200 mg/kg, we recommend single-dose AC for up to 2 h post-ingestion (1, B) and suggest single-dose AC for up to 3 h post-ingestion"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Acetaminofén",
   "texto": "For both immediate- and modified-release paracetamol ingestions, we recommend against multiple-dose AC"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Conclusiones",
   "texto": "The Workgroup recommends the administration of a single-dose of activated charcoal beyond the traditional 1 h post-ingestion time point in selected poisons"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: dosis y ventana adecuadas.",
  "No: la recomendación llega hasta 2 horas.",
  "No: las dosis múltiples no se recomiendan aquí.",
  "No: el nivel se toma a las 4 horas y para entonces se cierra la ventana."
 ]
},
{
 "id": "tox-c38",
 "tipo": "datos",
 "topic": "Carbón activado · acetaminofén de liberación modificada",
 "difficulty": "dificil",
 "src": "ctrc_carbon26",
 "vignette": "Adulto ingirió más de 200 mg/kg de acetaminofén de <span class='hy'>liberación modificada</span>. ¿Hasta cuánto tiempo después se <span class='hy'>recomienda</span> la dosis única de carbón activado?",
 "options": [
  "Hasta 1 hora",
  "Hasta 2 horas",
  "Hasta 5 horas",
  "Hasta 12 horas"
 ],
 "correct": 2,
 "whyCorrect": "Para la liberación modificada se recomienda hasta 5 horas y se sugiere hasta 6.",
 "pearl": "Liberación inmediata: hasta 2 horas recomendado y 3 sugerido.",
 "trap": "Aplicar la misma ventana a todas las formulaciones.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Acetaminofén",
   "texto": "For modified-release paracetamol ingestions ≥200 mg/kg, we recommend single-dose AC for up to 5 h post-ingestion"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Acetaminofén",
   "texto": "For modified-release paracetamol ingestions ≥200 mg/kg, we recommend single-dose AC for up to 5 h post-ingestion (1, B) and suggest single-dose AC for up to 6 h post-ingestion"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Acetaminofén",
   "texto": "For immediate-release paracetamol ingestions ≥200 mg/kg, we recommend single-dose AC for up to 2 h post-ingestion (1, B) and suggest single-dose AC for up to 3 h post-ingestion"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: es la ventana antigua y corta.",
  "No: corresponde a la liberación inmediata.",
  "Correcta: la absorción es más lenta.",
  "No: excede lo recomendado."
 ]
},
{
 "id": "tox-c39",
 "tipo": "datos",
 "topic": "Carbón activado · dosis pediátrica",
 "difficulty": "basica",
 "src": "ctrc_carbon26",
 "vignette": "Niño de <span class='hy'>20 kg</span> con una ingestión en la que está indicado el carbón activado. ¿Qué dosis única corresponde?",
 "options": [
  "5 g",
  "10 g",
  "20 g",
  "50 g"
 ],
 "correct": 2,
 "whyCorrect": "La dosis es de 1 g/kg en niños, sin superar la dosis del adulto (50 g).",
 "pearl": "La misma dosis sirve para la dosis adicional.",
 "trap": "Dar a un niño la dosis fija del adulto.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Dosis",
   "texto": "The dose of AC for single-dose AC and additional-dose AC is 50 g in adults or 1 g/kg (up to the adult dose) in children."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: es un cuarto de la dosis.",
  "No: es la mitad de la dosis.",
  "Correcta: 1 g por kilo.",
  "No: es la dosis del adulto."
 ]
},
{
 "id": "tox-c40",
 "tipo": "conducta",
 "topic": "Carbón activado · vía aérea no protegida",
 "difficulty": "basica",
 "src": "ctrc_carbon26",
 "vignette": "Hombre con ingestión reciente de varios fármacos, <span class='hy'>somnoliento</span>, con reflejo nauseoso ausente y sin intubar. ¿Qué haces con el carbón activado?",
 "options": [
  "Darlo por sonda nasogástrica sin intubar",
  "No darlo sin proteger la vía aérea",
  "Darlo por boca con ayuda de enfermería",
  "No darlo: la somnolencia anula su efecto"
 ],
 "correct": 1,
 "whyCorrect": "Hay recomendación fuerte contra el carbón en pacientes sin reflejos protectores de la vía aérea que no estén intubados.",
 "pearl": "También se evita si se prevé que los reflejos se pierdan.",
 "trap": "Pensar que la sonda evita la broncoaspiración.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Contraindicaciones",
   "texto": "We make a strong recommendation against the administration of AC in patients with absent airway protective reflexes who are not endotracheally intubated"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Contraindicaciones",
   "texto": "We make a strong recommendation against the administration of AC in patients when their airway protective reflexes are at risk or expected to become absent"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Contraindicaciones",
   "texto": "pulmonary aspiration of gastric contents containing AC as an infrequent but serious complication often associated with either inadequate airway protection or the placement of a nasogastric tube"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la sonda sin intubar no protege.",
  "Correcta: el riesgo de aspiración manda.",
  "No: el riesgo es el mismo.",
  "No: el problema es el riesgo de aspiración, no una pérdida de efecto."
 ]
},
{
 "id": "tox-c41",
 "tipo": "conducta",
 "topic": "Carbón activado · intubar solo para darlo",
 "difficulty": "dificil",
 "src": "ctrc_carbon26",
 "vignette": "Paciente consciente que <span class='hy'>se niega a tomar</span> carbón activado tras una ingestión de la que no se esperan complicaciones importantes. ¿Qué conducta es correcta?",
 "options": [
  "Intubarlo para poder administrarlo",
  "Pasar sonda nasogástrica sin intubar",
  "Prescindir del carbón si no lo acepta",
  "Retenerlo en urgencias hasta que acepte tomarlo"
 ],
 "correct": 2,
 "whyCorrect": "No se debe intubar solo para dar carbón si no se prevén complicaciones importantes, ni pasar sonda sin intubación con ese único fin.",
 "pearl": "La intubación tiene hipotensión, desaturación y paro como riesgos.",
 "trap": "Forzar la descontaminación a cualquier costo.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Intubación",
   "texto": "Endotracheal intubation should not be performed solely for the purpose of administration of AC in patients not anticipated to develop clinically significant complications of poisoning."
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Sonda",
   "texto": "Nasogastric or orogastric tube insertion without endotracheal intubation should not be performed solely for the purpose of administration of AC."
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Intubación",
   "texto": "In three studies that evaluated the risks of endotracheal intubation in over 2,200 poisoned patients, the rates of hypotension were between 1.5% and 11.8%, desaturation between 3.4% and 7.1%, and cardiac arrest in 0.4%"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el riesgo de intubar supera el beneficio esperado.",
  "No: tampoco se recomienda con ese único fin.",
  "Correcta: no se justifica intubar ni sondar solo para darlo.",
  "No: la negativa no justifica forzarlo; se puede prescindir del carbón."
 ]
},
{
 "id": "tox-c42",
 "tipo": "conducta",
 "topic": "Carbón activado · paciente ya intubado",
 "difficulty": "residencia",
 "src": "ctrc_carbon26",
 "vignette": "Hombre intubado por convulsiones refractarias tras una ingestión masiva de un fármaco <span class='hy'>adsorbible</span>, sin riesgo de perforación ni íleo. ¿Qué es razonable?",
 "options": [
  "Descartar el carbón por estar intubado",
  "Pasar sonda y dar carbón activado",
  "Extubar al ceder la crisis y darlo por boca",
  "Pasar sonda para lavado gástrico, sin dar carbón"
 ],
 "correct": 1,
 "whyCorrect": "Si la intubación está indicada clínicamente, es razonable colocar una sonda nasogástrica u orogástrica para descontaminar con carbón.",
 "pearl": "La intubación por otra causa cambia el balance riesgo-beneficio a favor.",
 "trap": "Creer que la intubación contraindica el carbón.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Intubación",
   "texto": "insertion of a nasogastric or orogastric tube is reasonable to facilitate gastrointestinal decontamination with AC."
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Buenas prácticas",
   "texto": "In patients in whom endotracheal intubation is clinically indicated (e.g., compromised or unprotected airway, respiratory failure, significantly diminished level of consciousness, refractory seizures, hemodynamic instability), insertion of a nasogastric or orogastric tube is reasonable to facilitate gastrointestinal decontamination with activated charcoal"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Buenas prácticas",
   "texto": "In these situations, for which endotracheal intubation has been performed for another indication, the risk-benefit will change in favour of activated charcoal administration"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: con la vía aérea protegida, el balance favorece darlo.",
  "Correcta: se aprovecha la vía aérea ya protegida.",
  "No: la sonda permite darlo ya, sin perder la protección.",
  "No: la sonda se aprovecha para descontaminar con carbón."
 ]
},
{
 "id": "tox-c43",
 "tipo": "conducta",
 "topic": "Carbón activado · litio",
 "difficulty": "residencia",
 "src": "ctrc_carbon26",
 "vignette": "Mujer alerta que ingirió una sobredosis de <span class='hy'>litio</span> hace 1 hora. ¿Qué indicas sobre el carbón activado?",
 "options": [
  "Dar 50 g en una toma",
  "Dar dosis múltiples cada 4 horas",
  "Omitirlo: pasó la ventana útil",
  "Omitirlo: el carbón no adsorbe el litio"
 ],
 "correct": 3,
 "whyCorrect": "El litio prácticamente no se adsorbe al carbón; se recomienda no usarlo en ninguna de sus modalidades.",
 "pearl": "Tampoco se recomienda para hierro, etanol ni alcoholes tóxicos.",
 "trap": "Dar carbón a toda ingestión temprana.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Litio",
   "texto": "For ingestions of either immediate- or modified-release lithium, we recommend against single-dose AC"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Litio",
   "texto": "Two in vitro studies demonstrate trivial adsorption of lithium to AC even at excessive AC:lithium ratios"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Litio",
   "texto": "For ingestions of either immediate- or modified-release lithium, we recommend against multiple-dose AC"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Hierro",
   "texto": "For ingestions of iron, we recommend against single-dose AC"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Etanol",
   "texto": "For ingestions of ethanol, we recommend against single-dose AC"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Alcoholes tóxicos",
   "texto": "For ingestions of toxic alcohols, we recommend against single-dose AC"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: casi no adsorbe el litio y solo suma riesgo.",
  "No: tampoco aumenta su eliminación.",
  "No: la razón no es el tiempo, sino la falta de adsorción.",
  "Correcta: la guía lo desaconseja en todas sus modalidades."
 ]
},
{
 "id": "tox-c44",
 "tipo": "datos",
 "topic": "Carbón activado · cuál sí se adsorbe",
 "difficulty": "residencia",
 "src": "ctrc_carbon26",
 "vignette": "¿En cuál de estas ingestiones <span class='hy'>sí</span> puede estar indicado el carbón activado?",
 "options": [
  "Sales de hierro",
  "Etanol",
  "Salicilatos",
  "Metanol"
 ],
 "correct": 2,
 "whyCorrect": "Los salicilatos se adsorben bien; para hierro, etanol, metanol y otros alcoholes tóxicos se desaconseja.",
 "pearl": "Con salicilatos la ventana puede extenderse varias horas según dosis y formulación.",
 "trap": "Agrupar salicilatos con los tóxicos no adsorbibles.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Salicilatos",
   "texto": "For ingestions of immediate-release salicylates with a dose threshold of 200 mg/kg, we recommend single-dose AC administration for up to 2 h post-ingestion"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Hierro",
   "texto": "For ingestions of iron, we recommend against single-dose AC"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Salicilatos",
   "texto": "Salicylates are well absorbed to AC"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Etanol",
   "texto": "For ingestions of ethanol, we recommend against single-dose AC"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Alcoholes tóxicos",
   "texto": "For ingestions of toxic alcohols, we recommend against single-dose AC"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: se desaconseja.",
  "No: se absorbe muy rápido y no conviene.",
  "Correcta: se une bien al carbón.",
  "No: los alcoholes tóxicos se excluyen."
 ]
},
{
 "id": "tox-c45",
 "tipo": "conducta",
 "topic": "Carbón activado · carbamazepina en dosis alta",
 "difficulty": "dificil",
 "src": "ctrc_carbon26",
 "vignette": "Paciente intubado, con peristalsis presente, tras ingerir <span class='hy'>más de 40 mg/kg</span> de carbamazepina. Ya recibió la primera dosis de carbón. ¿Cómo continúas para aumentar su eliminación?",
 "options": [
  "Repetir la mitad de la dosis cada 2 horas",
  "Repetir la dosis completa cada 8 horas",
  "Repetir la mitad de la dosis cada 6 horas",
  "No volver a dar carbón tras la primera dosis"
 ],
 "correct": 0,
 "whyCorrect": "Con más de 40 mg/kg se sugieren dosis múltiples: la misma dosis cada 4 horas o la mitad cada 2.",
 "pearl": "Otros candidatos a dosis múltiples: colchicina, dapsona, fenobarbital, fenitoína y teofilina.",
 "trap": "Quedarse con una sola dosis en un fármaco de absorción prolongada.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Carbamazepina",
   "texto": "For either immediate-release or modified-release carbamazepine ingestions at a dose threshold of >40 mg/kg, we suggest multiple-dose AC"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Esquema",
   "texto": "The multiple-dose AC regimen begins with the same AC dose as for single-dose AC and repeats with that dose every 4 h or a half-dose every 2 h."
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Resumen",
   "texto": "Multiple-dose activated charcoal for enhanced elimination is appropriate in poisoning with carbamazepine, cardiac glycosides, colchicine, dapsone, phenobarbital, phenytoin, thallium and theophylline"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: es uno de los dos esquemas de dosis múltiples.",
  "No: el intervalo con dosis completa es de 4 horas.",
  "No: con media dosis el intervalo es de 2 horas.",
  "No: con esta dosis ingerida se sugieren dosis múltiples."
 ]
},
{
 "id": "tox-c46",
 "tipo": "conducta",
 "topic": "Carbón activado · absorción que continúa",
 "difficulty": "dificil",
 "src": "ctrc_carbon26",
 "vignette": "Recibió una dosis de carbón tras ingerir un fármaco adsorbible; horas después los <span class='hy'>niveles siguen subiendo</span>. Alerta, con peristalsis. ¿Qué haces?",
 "options": [
  "Esperar un nivel aún más alto para repetirlo",
  "No repetir: la primera dosis basta",
  "Dar un catártico para acelerar el tránsito",
  "Administrar una dosis adicional de carbón"
 ],
 "correct": 3,
 "whyCorrect": "La dosis adicional puede darse en cualquier momento tras la primera si hay evidencia o sospecha de absorción continua.",
 "pearl": "Los niveles que suben sugieren farmacobezoar o liberación prolongada.",
 "trap": "Pensar que la ventana de tiempo impide repetir.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Resumen",
   "texto": "If ongoing absorption is suspected, which may occur, for example, with pharmacobezoar formation, certain modified-release preparations, or when drug burden exceeds the limits of solubility, then activated charcoal can be administered beyond 6 h post-ingestion for gastrointestinal decontamination"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Resumen",
   "texto": "additional-dose AC can be administered to complete decontamination at any point in time following single-dose AC when there is evidence or suspicion of ongoing absorption."
  },
  {
   "donde": "Am Fam Physician 2024 (intoxicación por medicamentos), descontaminación",
   "texto": "No clinical data support using cathartics, including ipecac syrup, in poisoning because they have not been proven to reduce the bioavailability or toxicity of drugs and do not affect outcomes in the poisoned patient",
   "fuente": "afp_intox24"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el ascenso ya indica que hay absorción en curso.",
  "No: hay fármaco que todavía se absorbe.",
  "No: no hay datos clínicos que apoyen los catárticos en una intoxicación.",
  "Correcta: completa la descontaminación."
 ]
},
{
 "id": "tox-c47",
 "tipo": "conducta",
 "topic": "Carbón activado · verapamilo de liberación modificada",
 "difficulty": "residencia",
 "src": "ctrc_carbon26",
 "vignette": "Intento de autolesión con <span class='hy'>verapamilo de liberación prolongada</span>, el triple de la dosis habitual. Tensión y frecuencia cardiaca normales tres horas después; alerta y protege la vía aérea. ¿Cuál es tu indicación?",
 "options": [
  "Dar una toma de carbón activado",
  "Observar y descartar el carbón por el tiempo",
  "Carbón en dosis múltiples durante un día",
  "Esperar signos de toxicidad para indicarlo"
 ],
 "correct": 0,
 "whyCorrect": "Para diltiazem o verapamilo de liberación modificada con tres dosis terapéuticas se recomienda la dosis única hasta 3 horas y se sugiere hasta 5.",
 "pearl": "Actuar antes de que aparezcan íleo o pérdida de los reflejos de la vía aérea.",
 "trap": "Esperar síntomas, cuando ya puede ser inseguro darlo.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Antagonistas del calcio",
   "texto": "For modified-release calcium-channel blocker ingestions at the following dose thresholds (diltiazem, three therapeutic doses; verapamil, three therapeutic doses), we suggest single-dose AC for up to 5 h post-ingestion"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Antagonistas del calcio",
   "texto": "For all three calcium-channel blockers, an individualized risk assessment is required for multiple-dose AC administration"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Contraindicaciones",
   "texto": "We make a weak recommendation against the administration of AC in patients with absent peristalsis"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Antagonistas del calcio",
   "texto": "For modified-release calcium-channel blocker ingestions at the following dose thresholds (diltiazem, three therapeutic doses; verapamil, three therapeutic doses), we recommend single-dose AC for up to 3 h post-ingestion"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: está dentro de la ventana recomendada.",
  "No: aún está en el plazo recomendado.",
  "No: las dosis múltiples requieren valorar cada caso.",
  "No: para entonces puede estar contraindicado o fuera de plazo."
 ]
},
{
 "id": "tox-c48",
 "tipo": "conducta",
 "topic": "Carbón activado · apixabán",
 "difficulty": "dificil",
 "src": "ctrc_carbon26",
 "vignette": "Octogenario con fibrilación auricular se confunde de caja y toma <span class='hy'>60 mg de apixabán</span>. Llega a urgencias a las tres horas, sin hemorragias, alerta y protege la vía aérea. ¿Cuál es la mejor medida inicial?",
 "options": [
  "Dar carbón en dosis múltiples por un día",
  "Omitir el carbón al haber pasado una hora",
  "Omitir el carbón por tratarse de un octogenario",
  "Dar una toma de carbón activado"
 ],
 "correct": 3,
 "whyCorrect": "Con apixabán desde 40 mg (o rivaroxabán desde 50 mg) se recomienda carbón hasta 1 hora y se sugiere hasta 4.",
 "pearl": "En ancianos aplican las mismas indicaciones y contraindicaciones que en adultos.",
 "trap": "Descartar el carbón por la edad o porque pasó más de una hora.",
 "cita": [
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Inhibidores del factor Xa",
   "texto": "For factor Xa inhibitor ingestions at the following dose thresholds (apixaban 40 mg, rivaroxaban 50 mg), we suggest single-dose AC for up to 4 h post-ingestion"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Inhibidores del factor Xa",
   "texto": "For factor Xa inhibitor ingestions at the following dose thresholds (apixaban 40 mg, rivaroxaban 50 mg), we recommend single-dose AC for up to 1 h post-ingestion"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Inhibidores del factor Xa",
   "texto": "For apixaban and rivaroxaban ingestions, we recommend against multiple-dose AC administration"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Inhibidores del factor Xa",
   "texto": "The elderly: The indications for, and the contraindications against, the administration of single-dose AC, additional-dose AC, and multiple-dose AC in adults are applicable to the elderly"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: las dosis múltiples se desaconsejan con apixabán.",
  "No: se sugiere hasta 4 horas después de la ingestión.",
  "No: en ancianos se usan los mismos criterios que en otros adultos.",
  "Correcta: reduce la absorción restante."
 ]
},
{
 "id": "tox-c49",
 "tipo": "datos",
 "topic": "Betabloqueadores y calcioantagonistas · control de la insulina en dosis altas",
 "difficulty": "residencia",
 "src": "afp_intox24",
 "vignette": "Mujer con intoxicación por verapamilo y choque, en la que inicias <span class='hy'>insulina regular en dosis altas</span> con dextrosa. ¿Qué debes medir cada 30 minutos?",
 "options": [
  "Sodio y calcio séricos",
  "Fósforo y magnesio séricos",
  "Lactato y gases arteriales",
  "Glucosa y potasio séricos"
 ],
 "correct": 3,
 "whyCorrect": "La insulina en dosis altas puede causar hipoglucemia e hipopotasemia; se vigilan glucosa y potasio cada 30 minutos.",
 "pearl": "Insulina en dosis altas: glucosa y potasio cada media hora.",
 "trap": "Vigilar solo la glucemia y pasar por alto el potasio.",
 "cita": [
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: vigilancia",
   "texto": "administer with 10% dextrose; monitor serum glucose and potassium levels every 30 minutes"
  },
  {
   "donde": "Am Fam Physician 2024 (acute medication poisoning), Table 5",
   "texto": "therapy may cause hypoglycemia and hypokalemia"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: los efectos adversos esperables son otros dos.",
  "No: no detectan la hipoglucemia que puede causar.",
  "No: no muestran la caída del potasio.",
  "Correcta: la terapia puede bajar ambos."
 ]
},
{
 "id": "tox-c50",
 "tipo": "datos",
 "topic": "Betabloqueadores y calcioantagonistas · dosis de insulina",
 "difficulty": "avanzada",
 "src": "afp_intox24",
 "vignette": "Hombre con intoxicación por un calcioantagonista, hipotenso a pesar de líquidos, atropina, calcio y vasopresor. Decides usar insulina regular. <span class='hy'>¿Con qué esquema?</span>",
 "options": [
  "0,1 U/kg en bolo y luego 0,1 U/kg/h",
  "1 U/kg en bolo y luego 0,5 U/kg/h",
  "5 U/kg en bolo y luego 0,1 U/kg/h",
  "10 U/kg en bolo y luego 0,5 U/kg/h"
 ],
 "correct": 1,
 "whyCorrect": "El esquema es 1 unidad por kilogramo en bolo seguida de 0,5 a 1 unidad por kilogramo por hora, con dextrosa.",
 "pearl": "Insulina en dosis altas: bolo de 1 U/kg e infusión de 0,5 a 1 U/kg/h, con dextrosa.",
 "trap": "Quedarse en las dosis habituales de insulina.",
 "cita": [
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: dosis",
   "texto": "regular insulin, 1 unit per kg IV bolus followed by 0.5 to 1 unit per kg per hour"
  },
  {
   "donde": "Am Fam Physician 2024 (acute medication poisoning), Table 5",
   "texto": "administer with 10% dextrose"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: queda muy por debajo del esquema de dosis alta.",
  "Correcta: es el esquema recomendado.",
  "No: ni el bolo ni la infusión corresponden.",
  "No: el bolo es diez veces el recomendado."
 ]
},
{
 "id": "tox-c51",
 "tipo": "conducta",
 "topic": "Betabloqueadores y calcioantagonistas · latencia de la insulina",
 "difficulty": "dificil",
 "src": "afp_intox24",
 "vignette": "Diez minutos después de iniciar insulina en dosis altas por sobredosis de un betabloqueador, el paciente, que ya recibe un vasopresor, <span class='hy'>sigue hipotenso</span>. ¿Cuál es la conducta?",
 "options": [
  "Mantener el vasopresor mientras la insulina actúa",
  "Suspender la insulina por falta de respuesta",
  "Retirar el vasopresor y repetir el bolo de insulina",
  "Cambiar la insulina por un bolo de glucagón"
 ],
 "correct": 0,
 "whyCorrect": "El efecto inotrópico de la insulina tarda entre 30 y 60 minutos, por lo que se requiere puente con vasopresores.",
 "pearl": "La insulina tarda en actuar: puente con vasopresor.",
 "trap": "Declarar fracaso antes de la media hora.",
 "cita": [
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: latencia",
   "texto": "onset of action is 30 to 60 minutes, therefore bridging with vasopressors is needed"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: hace de puente hasta el efecto.",
  "No: aún no hay tiempo de efecto.",
  "No: deja sin soporte hemodinámico.",
  "No: la insulina aún no ha tenido tiempo de actuar."
 ]
},
{
 "id": "tox-c52",
 "tipo": "conducta",
 "topic": "Digoxina · antídoto sin esperar el nivel",
 "difficulty": "residencia",
 "src": "afp_intox24",
 "vignette": "Anciana que ingirió una cantidad desconocida de digoxina, con <span class='hy'>arritmia ventricular e hipotensión</span>. El nivel sérico aún no está disponible. ¿Qué haces?",
 "options": [
  "Colocar marcapasos y diferir el uso del antídoto",
  "Esperar el nivel a las 6 horas para calcular viales",
  "Dar carbón activado y dejar en observación general",
  "Dar anticuerpos antidigoxina de forma empírica"
 ],
 "correct": 3,
 "whyCorrect": "En los casos que amenazan la vida el tratamiento empírico con anticuerpos no debe esperar el nivel sérico.",
 "pearl": "Digoxina con inestabilidad: antídoto ya.",
 "trap": "Retrasar el antídoto para calcular la dosis exacta.",
 "cita": [
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: empírico",
   "texto": "Empiric therapy should be used in life-threatening cases instead of waiting for a serum level"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no neutraliza el tóxico.",
  "No: retrasa el tratamiento que salva.",
  "No: no revierte la toxicidad ya establecida.",
  "Correcta: es una urgencia vital."
 ]
},
{
 "id": "tox-c53",
 "tipo": "datos",
 "topic": "Digoxina · cálculo de viales",
 "difficulty": "avanzada",
 "src": "afp_intox24",
 "vignette": "Hombre de 70 kg con intoxicación crónica por digoxina y síntomas graves. El nivel, tomado más de 6 horas después de la última dosis, es de <span class='hy'>4 ng/mL</span>. ¿Cuántos viales de anticuerpo corresponden aproximadamente?",
 "options": [
  "3 viales",
  "6 viales",
  "12 viales",
  "28 viales"
 ],
 "correct": 0,
 "whyCorrect": "Los viales se estiman como nivel en ng/mL por peso en kg dividido entre 100: 4 × 70 / 100 = 2,8, es decir, 3 viales.",
 "pearl": "Viales = nivel × peso / 100.",
 "trap": "Usar la dosis de ingesta aguda desconocida en una intoxicación crónica.",
 "cita": [
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: fórmula",
   "texto": "Digoxin immune fab number of vials is estimated as (digoxin level in ng per mL) × (body weight in kg) ÷ 100"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: resulta de aplicar la fórmula.",
  "No: es el doble de lo calculado.",
  "No: excede con mucho lo calculado.",
  "No: el divisor de la fórmula es 100."
 ],
 "calculo": [
  "4 * 70 = 280",
  "280 / 100 = 2,8"
 ]
},
{
 "id": "tox-c54",
 "tipo": "conducta",
 "topic": "Digoxina · relajante para la intubación",
 "difficulty": "dificil",
 "src": "afp_intox24",
 "vignette": "Paciente con <span class='hy'>intoxicación por digoxina</span> que pierde los reflejos de la vía aérea y requiere secuencia de intubación rápida. ¿Qué eliges para la relajación?",
 "options": [
  "Succinilcolina",
  "Rocuronio",
  "Succinilcolina tras atropina",
  "Ningún relajante muscular"
 ],
 "correct": 1,
 "whyCorrect": "En toxicidad por digoxina, hiperpotasemia o rabdomiólisis se usa un relajante no despolarizante como el rocuronio.",
 "pearl": "Digoxina: evitar la succinilcolina.",
 "trap": "Elegir succinilcolina por ser de acción corta.",
 "cita": [
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: relajante",
   "texto": "A nondepolarizing paralytic such as rocuronium (Zemuron) should be used for patients with hyperkalemia, digoxin toxicity, or rhabdomyolysis"
  },
  {
   "donde": "Am Fam Physician 2024 (acute medication poisoning), Stabilization",
   "texto": "short-acting paralytics such as succinylcholine are preferred because long-acting agents could mask toxin-induced seizures"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: es el que se evita en este caso.",
  "Correcta: es no despolarizante.",
  "No: sigue siendo el fármaco que se evita aquí.",
  "No: la secuencia rápida incluye un relajante."
 ]
},
{
 "id": "tox-c55",
 "tipo": "conducta",
 "topic": "Salicilatos · conciencia alterada con glucemia normal",
 "difficulty": "avanzada",
 "src": "afp_intox24",
 "vignette": "Joven con intoxicación por aspirina, <span class='hy'>confuso y con glucometría de 95 mg/dL</span>. ¿Qué haces respecto a la glucosa?",
 "options": [
  "Administrar glucagón por vía intramuscular",
  "No dar dextrosa: la glucemia es normal",
  "Administrar dextrosa a pesar de la glucemia",
  "Repetir la glucometría dentro de seis horas"
 ],
 "correct": 2,
 "whyCorrect": "El salicilato puede causar neuroglucopenia con glucemia periférica normal; en la intoxicación por salicilatos con alteración mental se da dextrosa aunque la glucemia sea normal.",
 "pearl": "Salicilismo con confusión: dextrosa aunque la glucometría sea normal.",
 "trap": "Confiar en la glucemia capilar.",
 "cita": [
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: dextrosa",
   "texto": "salicylate toxicity can cause neuroglycopenia despite the patient having a normal peripheral glucose concentration"
  },
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: dextrosa",
   "texto": "Give dextrose (e.g., 5% dextrose in water) to all salicylate poisoning patients with altered mental status, regardless of serum glucose level"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no garantiza glucosa al cerebro.",
  "No: el cerebro puede estar sin glucosa.",
  "Correcta: trata la neuroglucopenia.",
  "No: retrasa un tratamiento necesario."
 ]
},
{
 "id": "tox-c56",
 "tipo": "conducta",
 "topic": "Salicilatos · orina que no se alcaliniza",
 "difficulty": "avanzada",
 "src": "afp_intox24",
 "vignette": "Paciente con salicilismo en infusión de bicarbonato; el pH sérico es adecuado pero el <span class='hy'>pH urinario sigue en 6</span>. ¿Qué trastorno debes corregir?",
 "options": [
  "Hiperfosfatemia",
  "Hipernatremia",
  "Hipoglucemia",
  "Hipopotasemia"
 ],
 "correct": 3,
 "whyCorrect": "La hipopotasemia impide alcalinizar la orina; hay que reponer potasio.",
 "pearl": "Sin potasio no hay orina alcalina.",
 "trap": "Aumentar el bicarbonato sin revisar el potasio.",
 "cita": [
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: potasio",
   "texto": "because hypokalemia prevents urine alkalization"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no interviene en este mecanismo.",
  "No: no impide la alcalinización.",
  "No: debe tratarse pero no explica el pH urinario.",
  "Correcta: es la causa del fracaso."
 ]
},
{
 "id": "tox-c57",
 "tipo": "conducta",
 "topic": "Sulfonilureas · hipoglucemia recurrente",
 "difficulty": "residencia",
 "src": "afp_intox24",
 "vignette": "Hombre que ingirió glibenclamida y presenta <span class='hy'>hipoglucemias repetidas</span> a pesar de bolos de dextrosa. ¿Qué agregas?",
 "options": [
  "Octreótide subcutáneo",
  "Insulina regular en infusión",
  "Hidrocortisona intravenosa",
  "Glucagón intramuscular repetido"
 ],
 "correct": 0,
 "whyCorrect": "La dextrosa sola estimula la liberación de insulina; se añade octreótide, 50 microgramos subcutáneos cada 6 horas, y se vigila 12 a 24 horas tras la última dosis.",
 "pearl": "Sulfonilurea y recaída: octreótide.",
 "trap": "Repetir solo dextrosa, que estimula más insulina.",
 "cita": [
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: antídoto",
   "texto": "Octreotide: 50 mcg per dose subcutaneously every 6 hours; monitor patient for 12 to 24 hours after most recent dose of octreotide"
  },
  {
   "donde": "Am Fam Physician 2024 (acute medication poisoning), Table 5",
   "texto": "Dextrose monotherapy promotes insulin release and can result in prolonged hypoglycemia"
  },
  {
   "donde": "Am Fam Physician 2024 (acute medication poisoning), Table 5",
   "texto": "Glucagon: 1 mg per dose intramuscularly or subcutaneously, may repeat every 20 minutes as needed (glucagon should be considered only as a temporary emergent treatment, such as when IV access is not obtained)"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: evita la recaída que favorece la dextrosa sola.",
  "No: agravaría la hipoglucemia.",
  "No: no es el antídoto de esta intoxicación.",
  "No: es solo un puente temporal si no hay acceso venoso."
 ]
},
{
 "id": "tox-c58",
 "tipo": "datos",
 "topic": "Hierro · criterio de quelación",
 "difficulty": "residencia",
 "src": "afp_intox24",
 "vignette": "Niño con ingesta de sulfato ferroso, con náuseas leves. ¿A partir de qué <span class='hy'>nivel sérico de hierro</span> suele indicarse deferoxamina?",
 "options": [
  "150 µg/dL",
  "300 µg/dL",
  "500 µg/dL",
  "900 µg/dL"
 ],
 "correct": 2,
 "whyCorrect": "La deferoxamina se indica ante toxicidad sistémica, típicamente con hierro sérico por encima de 500 µg/dL.",
 "pearl": "Hierro: quelar con toxicidad sistémica o más de 500.",
 "trap": "Quelar ante cualquier cifra por encima de lo normal.",
 "cita": [
  {
   "donde": "Am Fam Physician 2024 (acute medication poisoning), Table 5",
   "texto": "deferoxamine (Desferal) is indicated in systemic toxicity (typically > 500 mcg per dL"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: queda muy por debajo del umbral.",
  "No: aún no alcanza el umbral habitual.",
  "Correcta: es el umbral habitual.",
  "No: esperar esa cifra retrasa el antídoto."
 ]
},
{
 "id": "tox-c59",
 "tipo": "conducta",
 "topic": "Bloqueadores de canales de sodio · convulsiones",
 "difficulty": "residencia",
 "src": "afp_intox24",
 "vignette": "Adolescente con sobredosis de difenhidramina que presenta una <span class='hy'>convulsión tónico-clónica</span> en urgencias. ¿Qué fármaco administras?",
 "options": [
  "Fenitoína intravenosa",
  "Lorazepam intravenoso",
  "Fenobarbital intravenoso",
  "Fisostigmina intravenosa"
 ],
 "correct": 1,
 "whyCorrect": "En la toxicidad por bloqueadores de canales de sodio las convulsiones se tratan con benzodiacepinas, y también se usan bolos de bicarbonato hipertónico; se evitan barbitúricos y fenitoína.",
 "pearl": "Convulsión tóxica: benzodiacepina, no fenitoína.",
 "trap": "Usar fenitoína como en cualquier otra crisis epiléptica.",
 "cita": [
  {
   "donde": "Am Fam Physician 2024 (intoxicación por medicamentos), tabla de antídotos, adultos",
   "texto": "Sodium channel blocker toxicity (e.g., antidysrhythmics, antihistamines, class IA/IC tricyclic antidepressants)22,32 Benzodiazepines for seizures (avoid barbiturates and phenytoin): lorazepam, 2 to 4 mg; hypertonic sodium bicarbonate boluses for seizure"
  },
  {
   "donde": "Am Fam Physician 2024 (intoxicación por medicamentos), tabla de antídotos, adultos",
   "texto": "Norepinephrine: 8 to 12 mcg per minute (adjust to maintain a low normal blood pressure), avoid physostigmine and class IA and IC antidysrhythmics"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: se evita en esta toxicidad.",
  "Correcta: es la primera línea.",
  "No: los barbitúricos se evitan aquí.",
  "No: está desaconsejada en este grupo."
 ]
},
{
 "id": "tox-c60",
 "tipo": "diagnostico",
 "topic": "Abordaje del intoxicado · tamizaje en orina",
 "difficulty": "basica",
 "src": "afp_intox24",
 "vignette": "Paciente con alteración de conciencia y sospecha de ingesta. El <span class='hy'>tamizaje de tóxicos en orina sale negativo</span>. ¿Cómo lo interpretas?",
 "options": [
  "Hace poco probable una ingesta intencional",
  "Hace poco probable una intoxicación por fármacos",
  "Obliga a repetir el tamizaje antes de decidir",
  "No permite excluir una intoxicación"
 ],
 "correct": 3,
 "whyCorrect": "El tamizaje urinario tiene utilidad limitada: un resultado negativo depende del punto de corte y no excluye la presencia del fármaco.",
 "pearl": "Orina negativa no excluye intoxicación.",
 "trap": "Cerrar el estudio tóxico por un resultado negativo.",
 "cita": [
  {
   "donde": "Vega IL, et al. Am Fam Physician 2024: tamizaje",
   "texto": "a negative screen is based on a predetermined cutoff value, does not exclude the presence of a drug"
  },
  {
   "donde": "Am Fam Physician 2024 (acute medication poisoning), Evaluation",
   "texto": "Urine toxicology screening is of limited value in the acute treatment of poisoned patients due to its limited sensitivity, specificity, and unreliable clinical correlation with the presenting clinical scenario"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la prueba no informa sobre la intención.",
  "No: muchas sustancias no se detectan.",
  "No: la prueba tiene utilidad limitada para decidir el manejo agudo.",
  "Correcta: un negativo no excluye el fármaco."
 ]
},
{
 "id": "tox-c62",
 "tipo": "diagnostico",
 "topic": "Alcoholes tóxicos · Etilenglicol: reconocer la intoxicación",
 "difficulty": "residencia",
 "src": "extrip_eg23",
 "vignette": "Hombre que llega con marcha atáxica, como embriagado, tras ingerir un <span class='hy'>líquido de su taller</span>. Horas después tiene acidosis metabólica con brecha aniónica alta, lesión renal y cristales de oxalato de calcio en la orina. ¿Qué tóxico sospechas?",
 "options": [
  "Etilenglicol",
  "Metanol",
  "Alcohol isopropílico",
  "Salicilatos"
 ],
 "correct": 0,
 "whyCorrect": "Empieza como una embriaguez; al metabolizarse aparece acidosis y el oxalato de calcio se deposita en los tejidos y lesiona el riñón.",
 "pearl": "Embriaguez + acidosis con brecha alta + oxalato de calcio: etilenglicol.",
 "trap": "Quedarse en «embriaguez» y no pedir gases ni uroanálisis.",
 "cita": [
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: clínica",
   "texto": "The initial clinical manifestations of EG poisoning mimic those of ethanol ingestion, namely inebriation and ataxia."
  },
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: oxalato",
   "texto": "deposition of calcium oxalate crystals in tissues causes AKI and neurological complications"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: explica la acidemia, los cristales y la lesión renal.",
  "No: no explica los cristales de oxalato de calcio.",
  "No: el oxalato de calcio orienta a otro alcohol.",
  "No: no produce cristales de oxalato de calcio."
 ]
},
{
 "id": "tox-c63",
 "tipo": "conducta",
 "topic": "Alcoholes tóxicos · Etilenglicol: antídoto de elección",
 "difficulty": "basica",
 "src": "extrip_eg23",
 "vignette": "Mujer que ingirió anticongelante hace 1 hora. Está alerta, con función renal normal, y hay disponibilidad de antídotos y diálisis. ¿Qué <span class='hy'>antídoto de elección</span> inicias?",
 "options": [
  "Etanol intravenoso",
  "Fomepizol intravenoso",
  "Bicarbonato de sodio intravenoso",
  "Piridoxina y tiamina intravenosas"
 ],
 "correct": 1,
 "whyCorrect": "El fomepizol ha reemplazado en gran medida al etanol; ambos compiten por la alcohol deshidrogenasa y frenan la formación de metabolitos tóxicos.",
 "pearl": "Etilenglicol: bloquear la alcohol deshidrogenasa, de preferencia con fomepizol.",
 "trap": "Esperar a que aparezca la acidosis para dar el antídoto.",
 "cita": [
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: mecanismo",
   "texto": "Ethanol and fomepizole both compete with EG for ADH, so their administration prevents the metabolism of EG"
  },
  {
   "donde": "EXTRIP 2023 (ethylene glycol), Standard care",
   "texto": "Thiamine and pyridoxine are used to facilitate the conversion of glyoxylate to non-toxic metabolites rather than oxalate, but their clinical utility has never been determined"
  },
  {
   "donde": "EXTRIP 2023 (ethylene glycol), Standard care",
   "texto": "Standard care for patients with an EG exposure includes assessment for and treatment of abnormalities of the airway, breathing and circulation, correction of acid–base disorders, and ADH-inhibitor therapy"
  },
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: mecanismo",
   "texto": "Fomepizole was approved in the USA in the late 1990s [28] and has largely replaced ethanol as the antidote of choice for EG poisoning in many countries"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: compite por la misma enzima, pero es la alternativa.",
  "Correcta: es el antídoto preferido.",
  "No: corrige la acidemia, pero no frena el metabolismo del tóxico.",
  "No: son coadyuvantes de utilidad no demostrada."
 ]
},
{
 "id": "tox-c64",
 "tipo": "datos",
 "topic": "Alcoholes tóxicos · Etilenglicol: metabolito de la acidosis",
 "difficulty": "residencia",
 "src": "extrip_eg23",
 "vignette": "En una intoxicación por etilenglicol, el compuesto original es poco tóxico. ¿A qué metabolito se atribuye la <span class='hy'>acidemia</span>?",
 "options": [
  "Oxalato",
  "Glicolaldehído",
  "Glicolato",
  "Glioxilato"
 ],
 "correct": 2,
 "whyCorrect": "El glicolato contribuye a la acidemia; el oxalato de calcio se deposita y causa lesión renal y neurológica.",
 "pearl": "Glicolato: acidosis. Oxalato: cristales y daño renal.",
 "trap": "Atribuir la acidemia al etilenglicol sin metabolizar.",
 "cita": [
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: metabolitos",
   "texto": "glycolate contributes to the acidemia, while deposition of calcium oxalate crystals in tissues causes AKI and neurological complications"
  },
  {
   "donde": "EXTRIP 2023 (ethylene glycol), Toxicokinetics",
   "texto": "Glyoxylate is later metabolized by various pathways to oxalate"
  },
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: metabolitos",
   "texto": "oxidized in the liver by the enzyme alcohol dehydrogenase (ADH) to glycolaldehyde, which is then rapidly converted to glycolate by aldehyde dehydrogenase"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: su efecto descrito es depositarse en los tejidos.",
  "No: es intermediario; pasa rápidamente a glicolato.",
  "Correcta: es el metabolito que aporta la acidemia.",
  "No: es un paso posterior en la ruta hacia el oxalato."
 ]
},
{
 "id": "tox-c65",
 "tipo": "conducta",
 "topic": "Alcoholes tóxicos · Etilenglicol: indicación clínica de diálisis",
 "difficulty": "residencia",
 "src": "extrip_eg23",
 "vignette": "Hombre con intoxicación confirmada por etilenglicol, que ya recibe el antídoto. Presenta una <span class='hy'>convulsión</span> y queda en coma. ¿Qué haces?",
 "options": [
  "Dar carbón activado en dosis repetidas",
  "Mantener el antídoto y vigilar la evolución",
  "Cambiar el antídoto a etanol intravenoso",
  "Indicar tratamiento extracorpóreo (diálisis)"
 ],
 "correct": 3,
 "whyCorrect": "Los síntomas graves (coma, convulsiones o lesión renal aguda KDIGO 2 o 3) son indicación recomendada de tratamiento extracorpóreo además del soporte.",
 "pearl": "Coma, convulsiones o lesión renal aguda KDIGO 2 o 3: diálisis.",
 "trap": "Creer que con el antídoto ya no hace falta dializar.",
 "cita": [
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: indicación",
   "texto": "Recommend ECTR if there are severe clinical features (coma, seizures, or AKI)"
  },
  {
   "donde": "Carbón activado en sobredosis oral (CTRC, 2025/2026), Alcoholes tóxicos",
   "texto": "For ingestions of toxic alcohols, we recommend against single-dose AC",
   "fuente": "ctrc_carbon26"
  },
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: indicación",
   "texto": "In patients presenting with EG poisoning and AKI (KDIGO stage 2 or 3), we recommend ECTR"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el carbón no se recomienda para los alcoholes tóxicos.",
  "No: el antídoto frena el metabolismo, pero no basta con síntomas graves.",
  "No: cambiar de antídoto no retira el tóxico.",
  "Correcta: la gravedad clínica obliga a dializar."
 ]
},
{
 "id": "tox-c66",
 "tipo": "datos",
 "topic": "Alcoholes tóxicos · Etilenglicol: brecha aniónica para dializar",
 "difficulty": "dificil",
 "src": "extrip_eg23",
 "vignette": "Paciente con ingesta de etilenglicol, en un hospital que no dosifica metabolitos. ¿Por encima de qué <span class='hy'>brecha aniónica calculada con potasio</span> se recomienda diálisis?",
 "options": [
  "12 mmol/L",
  "18 mmol/L",
  "23 mmol/L",
  "27 mmol/L"
 ],
 "correct": 3,
 "whyCorrect": "Se recomienda con glicolato mayor de 12 mmol/L o brecha aniónica (calculada con potasio) mayor de 27 mmol/L; entre 23 y 27 la recomendación es condicional.",
 "pearl": "Brecha con potasio > 27: diálisis recomendada; 23–27: sugerida.",
 "trap": "Tomar 12 como brecha, cuando es la cifra de glicolato.",
 "cita": [
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: umbral",
   "texto": "Recommend ECTR if glycolate concentration is > 12 mmol/L or anion gap > 27 mmol/L"
  },
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: condicional",
   "texto": "Suggest ECTR if glycolate concentration 8–12 mmol/L or anion gap 23–27 mmol/L"
  },
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: umbral",
   "texto": "We recommend stopping ECTR when the anion gap (calculated as Na+ + K+ − Cl− − HCO3−) is < 18 mmol/L"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: 12 mmol/L es el umbral de glicolato.",
  "No: 18 mmol/L se usa para suspender la diálisis.",
  "No: desde 23 solo se sugiere.",
  "Correcta: por encima se recomienda dializar."
 ]
},
{
 "id": "tox-c67",
 "tipo": "conducta",
 "topic": "Alcoholes tóxicos · Etilenglicol: modalidad de diálisis",
 "difficulty": "residencia",
 "src": "extrip_eg23",
 "vignette": "Hombre con intoxicación por etilenglicol, hemodinámicamente estable y sin edema cerebral, que requiere depuración. Hay <span class='hy'>todas las modalidades disponibles</span>. ¿Cuál eliges?",
 "options": [
  "Hemodiálisis intermitente",
  "Terapia renal continua",
  "Diálisis peritoneal",
  "Hemoperfusión con carbón"
 ],
 "correct": 0,
 "whyCorrect": "Con todas las modalidades disponibles se recomienda la hemodiálisis intermitente; la terapia continua es la alternativa si no la hay.",
 "pearl": "Etilenglicol: hemodiálisis intermitente primero.",
 "trap": "Elegir la terapia continua por costumbre de cuidado intensivo.",
 "cita": [
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: modalidad",
   "texto": "we recommend using intermittent hemodialysis rather than any other type of ECTR"
  },
  {
   "donde": "EXTRIP 2023 (ethylene glycol), Modality",
   "texto": "CKRT is preferable if a patient has marked brain edema"
  },
  {
   "donde": "EXTRIP 2023 (ethylene glycol), Dialyzability",
   "texto": "Low-efficiency techniques like peritoneal dialysis have modest effect on removal of both EG or metabolites"
  },
  {
   "donde": "EXTRIP 2023 (ethylene glycol), Dialyzability",
   "texto": "As EG has negligible protein binding, no advantage would be expected from therapeutic plasma exchange, liver support devices, and hemoperfusion"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: es la modalidad recomendada.",
  "No: queda para cuando no hay intermitente.",
  "No: depura mucho más lento.",
  "No: el etilenglicol no se retira bien así."
 ]
},
{
 "id": "tox-c68",
 "tipo": "conducta",
 "topic": "Alcoholes tóxicos · Etilenglicol: cuándo suspender la diálisis",
 "difficulty": "dificil",
 "src": "extrip_eg23",
 "vignette": "En un intoxicado con etilenglicol que lleva varias horas en terapia extracorpórea, el control muestra <span class='hy'>Na⁺ + K⁺ − Cl⁻ − HCO₃⁻ de 16 mmol/L</span> (al ingreso, 30). El laboratorio no dosifica metabolitos. ¿Cuál es el siguiente paso?",
 "options": [
  "Mantenerla hasta una brecha menor de 8",
  "Suspenderla en este momento",
  "Mantenerla hasta completar 24 horas",
  "Suspenderla cuando se aclaren los cristales"
 ],
 "correct": 1,
 "whyCorrect": "Se recomienda detener el tratamiento extracorpóreo cuando la brecha aniónica calculada con potasio es menor de 18 mmol/L.",
 "pearl": "Brecha con potasio < 18 mmol/L: suspender la diálisis.",
 "trap": "Prolongar la diálisis por tiempo fijo.",
 "cita": [
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: cifra",
   "texto": "Cessation of ECTR is recommended once the anion gap is < 18 mmol/L"
  },
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: cifra",
   "texto": "We recommend stopping ECTR when the anion gap (calculated as Na+ + K+ − Cl− − HCO3−) is < 18 mmol/L"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: ese umbral no hace parte del criterio.",
  "Correcta: cumple el criterio para detenerla.",
  "No: no se define por un tiempo fijo.",
  "No: la cristaluria no guía la suspensión."
 ]
},
{
 "id": "tox-c69",
 "tipo": "diagnostico",
 "topic": "Alcoholes tóxicos · Etilenglicol: lactato falsamente alto",
 "difficulty": "dificil",
 "src": "extrip_eg23",
 "vignette": "Paciente con acidosis tras ingerir anticongelante. El analizador de gases reporta lactato muy alto, pero la <span class='hy'>medición del laboratorio central es casi normal</span>. ¿Cuál es la explicación más probable?",
 "options": [
  "El antídoto genera lactato al metabolizarse",
  "Hay isquemia intestinal que progresa rápidamente",
  "El analizador confunde un metabolito con lactato",
  "El oxalato de calcio bloquea el ciclo de Cori"
 ],
 "correct": 2,
 "whyCorrect": "El glicolato elevado puede elevar falsamente el lactato en algunos analizadores; esa discrepancia se conoce como brecha de lactato.",
 "pearl": "Lactato alto en un equipo y normal en otro: pensar en glicolato.",
 "trap": "Tratar como choque o isquemia un artefacto de laboratorio.",
 "cita": [
  {
   "donde": "Ghannoum M, et al. (EXTRIP), Crit Care 2023: interferencia",
   "texto": "An elevated glycolate concentration can falsely elevate the plasma lactate concentration on some analyzers [239, 380–384], which has prompted some to suggest using the “lactate gap” as a surrogate of glycolate"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la interferencia descrita es la del glicolato.",
  "No: el laboratorio central no la confirmaría normal.",
  "Correcta: el glicolato interfiere con algunos analizadores.",
  "No: no explica la diferencia entre equipos."
 ]
},
{
 "id": "tox-c70",
 "tipo": "conducta",
 "topic": "Monóxido de carbono · oximetría de pulso engañosa",
 "difficulty": "residencia",
 "src": "jcm_co24",
 "vignette": "Familia con cefalea, náuseas y mareo tras dormir con un calentador a gas en un cuarto cerrado. La <span class='hy'>oximetría de pulso convencional marca 97 %</span>. ¿Cuál es el siguiente paso diagnóstico?",
 "options": [
  "Medir carboxihemoglobina con cooximetría",
  "Repetir la oximetría de pulso con otro equipo",
  "Pedir radiografía de tórax y observar",
  "Pedir hemograma y electrolitos en sangre"
 ],
 "correct": 0,
 "whyCorrect": "El oxímetro convencional lee la carboxihemoglobina como si fuera oxihemoglobina; hay que medir COHb con gasometría o con un cooxímetro.",
 "pearl": "Saturación normal no descarta monóxido.",
 "trap": "Tranquilizarse con la oximetría de pulso.",
 "cita": [
  {
   "donde": "Savioli G, et al. J Clin Med 2024: oxímetro",
   "texto": "with carboxyhemoglobin levels of 70%, a pulse oximeter shows oxygen saturation values of 92%"
  },
  {
   "donde": "Savioli G, et al. J Clin Med 2024: cooximetría",
   "texto": "These devices are therefore able to distinguish between oxyhemoglobin, carboxyhemoglobin, and methemoglobin."
  },
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Diagnosis",
   "texto": "Regular pulse oximeters do not detect the difference between oxyhemoglobin and carboxyhemoglobin and therefore identify carboxyhemoglobin as oxyhemoglobin"
  },
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Clinical pictures",
   "texto": "The presence of these factors and the presence of collective symptoms must raise suspicion of CO poisoning"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: es la prueba que identifica la intoxicación.",
  "No: el oxímetro convencional lee la carboxihemoglobina como si fuera oxihemoglobina.",
  "No: no detecta la carboxihemoglobina.",
  "No: no miden la carboxihemoglobina."
 ]
},
{
 "id": "tox-c71",
 "tipo": "conducta",
 "topic": "Monóxido de carbono · tratamiento inicial",
 "difficulty": "basica",
 "src": "jcm_co24",
 "vignette": "Hombre rescatado de un garaje cerrado con un motor encendido. Está despierto, con cefalea intensa y mareo. ¿Cuál es el <span class='hy'>tratamiento inicial</span>?",
 "options": [
  "Azul de metileno intravenoso",
  "Oxígeno normobárico al 100 %",
  "Oxígeno por cánula a 2 litros por minuto",
  "Bicarbonato de sodio en infusión"
 ],
 "correct": 1,
 "whyCorrect": "El antídoto es el oxígeno puro al 100 %, que acelera la eliminación del monóxido.",
 "pearl": "Monóxido: oxígeno al 100 % de inmediato.",
 "trap": "Dar oxígeno a bajo flujo porque satura bien.",
 "cita": [
  {
   "donde": "Savioli G, et al. J Clin Med 2024: antídoto",
   "texto": "The antidote to CO is oxygen, which must be administered in pure form (100%)"
  },
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Therapy",
   "texto": "There is broad agreement that the first treatment is the administration of normobaric oxygen to intoxicated patients"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no actúa sobre el monóxido.",
  "Correcta: es el antídoto y se inicia de inmediato.",
  "No: no aporta oxígeno puro al 100 %.",
  "No: no es el antídoto del monóxido."
 ]
},
{
 "id": "tox-c72",
 "tipo": "conducta",
 "topic": "Monóxido de carbono · COHb baja con síntomas neurológicos",
 "difficulty": "dificil",
 "src": "jcm_co24",
 "vignette": "Mujer expuesta a monóxido, con oxígeno desde hace horas. La <span class='hy'>carboxihemoglobina ya es de 6 %</span>, pero sigue confusa y con ataxia. ¿Qué haces?",
 "options": [
  "Suspender el oxígeno y pedir toxicológico",
  "Dar de alta al haber bajado la carboxihemoglobina",
  "Remitir a un centro con cámara hiperbárica",
  "Observar 6 horas y repetir carboxihemoglobina"
 ],
 "correct": 2,
 "whyCorrect": "La cifra de COHb no refleja la gravedad; con toxicidad neurológica o cardíaca se remite a cámara hiperbárica sin importar el valor.",
 "pearl": "La clínica manda sobre la carboxihemoglobina.",
 "trap": "Usar la COHb tardía para descartar gravedad.",
 "cita": [
  {
   "donde": "Savioli G, et al. J Clin Med 2024: indicación",
   "texto": "adult patients—regardless of their carboxyhemoglobin values—who have cardiac or neurological toxicity must be transported to specialized centers equipped with a hyperbaric chamber"
  },
  {
   "donde": "Savioli G, et al. J Clin Med 2024: COHb",
   "texto": "Note that COHb levels are absolutely not an expression of the severity of intoxication"
  },
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Therapy",
   "texto": "Treatment with high-flow normobaric oxygen therapy, using a one-way valve device, must be started from the time of first aid and continued until the patient enters a hyperbaric chamber if this treatment is deemed appropriate"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el oxígeno no debe suspenderse.",
  "No: la cifra baja no descarta daño.",
  "Correcta: hay toxicidad neurológica.",
  "No: repetirla no cambia la indicación."
 ]
},
{
 "id": "tox-c73",
 "tipo": "datos",
 "topic": "Monóxido de carbono · umbral para cámara hiperbárica",
 "difficulty": "residencia",
 "src": "jcm_co24",
 "vignette": "Adulto joven con intoxicación por monóxido, sin síntomas neurológicos ni cardíacos. ¿Desde qué nivel de <span class='hy'>carboxihemoglobina</span> se recomienda oxígeno hiperbárico?",
 "options": [
  "5 %",
  "10 %",
  "15 %",
  "25 %"
 ],
 "correct": 3,
 "whyCorrect": "La Undersea and Hyperbaric Medical Society lo recomienda con COHb de 25 % o más, además de los cuadros graves, los mayores de 36 años y las exposiciones de 24 horas o más.",
 "pearl": "COHb ≥25 %: indicación de cámara hiperbárica.",
 "trap": "Usar un corte muy bajo, propio de fumadores.",
 "cita": [
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Therapy",
   "texto": "The Undersea and Hyperbaric Medical Society recommends hyperbaric oxygen therapy for patients with severe CO poisoning, exhibiting symptoms such as transient or prolonged unconsciousness, neurological abnormalities, cardiovascular dysfunction, or severe acidosis"
  },
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Exposure",
   "texto": "In smokers, in fact, there is an increase in COHb levels (which can reach 10–12% in heavy smokers)"
  },
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Therapy",
   "texto": "Patients older than 36 or who have been exposed for 24 h or more (including intermittent exposures) or with carboxyhemoglobin levels of 25% or higher should also receive hyperbaric oxygen therapy"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: está en rangos de fumadores o exposición leve.",
  "No: los fumadores pesados pueden llegar a esa cifra.",
  "No: no alcanza el umbral recomendado.",
  "Correcta: es el umbral recomendado."
 ]
},
{
 "id": "tox-c74",
 "tipo": "conducta",
 "topic": "Monóxido de carbono · embarazo",
 "difficulty": "residencia",
 "src": "jcm_co24",
 "vignette": "Gestante de <span class='hy'>30 semanas</span> intoxicada con monóxido, con cefalea y desaceleraciones en el monitoreo fetal. Su COHb es de 14 %. ¿Qué indicas?",
 "options": [
  "Oxígeno al 100 % y remisión para hiperbárica",
  "Oxígeno al 100 % hasta que la madre mejore",
  "Cesárea inmediata antes de iniciar el oxígeno",
  "Alta con control al ser baja la COHb"
 ],
 "correct": 0,
 "whyCorrect": "El sufrimiento fetal es indicación de oxígeno hiperbárico; el feto alcanza concentraciones más altas y las elimina más lento.",
 "pearl": "En el embarazo, el feto sufre más de lo que muestra la COHb materna.",
 "trap": "Guiarse solo por la clínica y la cifra de la madre.",
 "cita": [
  {
   "donde": "Savioli G, et al. J Clin Med 2024: feto",
   "texto": "Maternal exposure to CO would result in higher peak fetal COHb levels, with slower elimination of CO than that of maternal COHb."
  },
  {
   "donde": "Savioli G, et al. J Clin Med 2024: indicación",
   "texto": "Children, pregnant women, and adult patients—regardless of their carboxyhemoglobin values—who have cardiac or neurological toxicity must be transported to specialized centers equipped with a hyperbaric chamber"
  },
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Table 5",
   "texto": "INDICATIONS FOR HYPERBARIC THERAPY Syncope Coma Convulsions Altered mental state Cerebellar signs Carboxyhemoglobin > 25% Fetal distress (in pregnancy)"
  },
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Clinical pictures",
   "texto": "Maternal symptoms do not correlate directly with the severity of fetal symptoms: even in slightly symptomatic mothers, the effects on the fetus can be serious, up to fetal death"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: el sufrimiento fetal es indicación de cámara.",
  "No: el feto elimina el tóxico más lentamente.",
  "No: el antídoto es el oxígeno y no debe aplazarse.",
  "No: la cifra materna no refleja al feto."
 ]
},
{
 "id": "tox-c75",
 "tipo": "diagnostico",
 "topic": "Monóxido de carbono · síndrome neurológico tardío",
 "difficulty": "residencia",
 "src": "jcm_co24",
 "vignette": "Hombre que se recuperó por completo de una intoxicación por monóxido. <span class='hy'>Tres semanas después</span> presenta olvidos, apatía y marcha torpe. ¿Qué es lo más probable?",
 "options": [
  "Demencia de tipo Alzheimer",
  "Síndrome neurológico tardío",
  "Reexposición a monóxido esa mañana",
  "Encefalopatía de Wernicke"
 ],
 "correct": 1,
 "whyCorrect": "Tras un periodo de aparente recuperación puede aparecer encefalopatía tardía, en general dentro de los 40 días.",
 "pearl": "Mejoría y luego deterioro a las semanas: síndrome tardío.",
 "trap": "Dar por cerrado el caso al alta sin control.",
 "cita": [
  {
   "donde": "Savioli G, et al. J Clin Med 2024: tardío",
   "texto": "It generally occurs within 40 days of exposure, although longer latencies, up to 8 months, have also been reported."
  },
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Delayed neurological syndrome",
   "texto": "is characterized by a neurological clinical picture that arises after acute CO intoxication and after a period of apparent recovery"
  },
  {
   "donde": "J Clin Med 2024 (carbon monoxide poisoning), Therapy",
   "texto": "Patients with carbon monoxide poisoning should be followed up clinically after discharge"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no explica el inicio tras la intoxicación.",
  "Correcta: coincide el intervalo libre y la latencia.",
  "No: no hay datos de nueva exposición.",
  "No: el antecedente orienta a una secuela del monóxido."
 ]
},
{
 "id": "tox-c76",
 "tipo": "conducta",
 "topic": "Cianuro en inhalación de humo · antídoto de elección",
 "difficulty": "residencia",
 "src": "jacepo_hcn26",
 "vignette": "Mujer rescatada de un <span class='hy'>incendio en un espacio cerrado</span>, con hollín en la boca, confusión, hipotensión y lactato muy alto. Ya recibe oxígeno suplementario. ¿Qué agregas?",
 "options": [
  "Azul de metileno intravenoso",
  "Dimercaprol intramuscular",
  "Hidroxocobalamina intravenosa",
  "Tiosulfato de sodio intravenoso"
 ],
 "correct": 2,
 "whyCorrect": "La sospecha de cianuro por humo se trata con oxígeno al 100 % y antídoto oportuno; la hidroxocobalamina es el preferido.",
 "pearl": "Incendio cerrado + alteración mental + hipotensión: pensar en cianuro.",
 "trap": "Atribuir todo el cuadro al monóxido y no dar antídoto.",
 "cita": [
  {
   "donde": "Dunne R, et al. JACEP Open 2026: antídoto",
   "texto": "Hydroxocobalamin remains the preferred antidote for suspected cyanide poisoning"
  },
  {
   "donde": "JACEP Open 2026 (hydroxocobalamin, scoping review), Introduction",
   "texto": "Initial prehospital management of suspected HCN toxicity from smoke inhalation focuses on removal from the exposure source, cardiopulmonary support, provision of 100% supplemental oxygen, and administration of timely antidotal therapy to improve the chance of survival"
  },
  {
   "donde": "Dunne R, et al. JACEP Open 2026: antídoto",
   "texto": "Clinical presentations commonly included altered mental status, loss of consciousness, or the presence of soot around the nose, mouth, or oropharynx. Many patients were hemodynamically unstable"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no es un antídoto del cianuro.",
  "No: ante la sospecha de cianuro el antídoto preferido es la hidroxocobalamina.",
  "Correcta: es el antídoto preferido ante la sospecha.",
  "No: es un antídoto antiguo; el preferido es otro."
 ]
},
{
 "id": "tox-c77",
 "tipo": "conducta",
 "topic": "Cianuro en inhalación de humo · coexistencia con monóxido",
 "difficulty": "dificil",
 "src": "jacepo_hcn26",
 "vignette": "Bombero con inhalación de humo, <span class='hy'>carboxihemoglobina elevada</span> y sospecha de cianuro. Descartas los nitritos como antídoto. ¿Cuál es la razón principal?",
 "options": [
  "Tardan en convertir el cianuro en tiocianato",
  "Desplazan poco al monóxido de la hemoglobina",
  "Obligan a suspender el oxígeno mientras pasan",
  "Forman metahemoglobina y bajan más el oxígeno"
 ],
 "correct": 3,
 "whyCorrect": "Los antídotos antiguos, como los nitritos, inducen metahemoglobinemia y reducen aún más el transporte de oxígeno. La hidroxocobalamina no lo hace, por lo que se prefiere incluso con monóxido asociado.",
 "pearl": "Con monóxido asociado, evitar antídotos que formen metahemoglobina.",
 "trap": "Sumar metahemoglobinemia a una hipoxia ya establecida.",
 "cita": [
  {
   "donde": "Dunne R, et al. JACEP Open 2026: transporte",
   "texto": "Unlike older antidotes, hydroxocobalamin does not induce methemoglobinemia and thus preserves oxygen-carrying capacity, even in patients with concomitant carbon monoxide (CO) poisoning."
  },
  {
   "donde": "Dunne R, et al. JACEP Open 2026: mecanismo",
   "texto": "This cobalt-containing compound binds HCN to form cyanocobalamin, which is excreted in urine."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la razón descrita es la metahemoglobinemia.",
  "No: a un antídoto del cianuro no se le pide desplazar el monóxido.",
  "No: el oxígeno se mantiene.",
  "Correcta: reducen aún más el transporte de oxígeno ya afectado por el monóxido."
 ]
},
{
 "id": "tox-c78",
 "tipo": "datos",
 "topic": "Cianuro en inhalación de humo · dosis en el adulto",
 "difficulty": "residencia",
 "src": "jacepo_hcn26",
 "vignette": "Adulto con sospecha de intoxicación por cianuro tras un incendio. Se decide administrar el antídoto preferido. ¿Cuál es su <span class='hy'>dosis inicial</span>?",
 "options": [
  "1 g intravenoso en bolo",
  "2,5 g intravenosos en 5 minutos",
  "5 g intravenosos en 15 minutos",
  "15 g intravenosos en 24 horas"
 ],
 "correct": 2,
 "whyCorrect": "La dosis del adulto es 5 g intravenosos en 15 minutos; puede repetirse 5 g según la gravedad y la respuesta.",
 "pearl": "Hidroxocobalamina: 5 g en 15 minutos, repetible.",
 "trap": "Confundirla con la dosis de vitamina B12 para anemia.",
 "cita": [
  {
   "donde": "Dunne R, et al. JACEP Open 2026: dosis",
   "texto": "For adults: 5 gm IV over 15 minutes"
  },
  {
   "donde": "JACEP Open 2026 (hydroxocobalamin, scoping review), Table 4",
   "texto": "A second dose (5 gm) may be administered if needed based on the severity of the poisoning and clinical response"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: es una cifra menor que la indicada.",
  "No: es la mitad de la dosis inicial.",
  "Correcta: es la dosis inicial del adulto.",
  "No: no es la forma de administrarla."
 ]
},
{
 "id": "tox-c79",
 "tipo": "diagnostico",
 "topic": "Cianuro en inhalación de humo · efectos esperados",
 "difficulty": "basica",
 "src": "jacepo_hcn26",
 "vignette": "Tras el antídoto para cianuro, el paciente tiene <span class='hy'>orina y piel rojizas</span>, sin hipotensión ni broncoespasmo. ¿Qué explica el hallazgo?",
 "options": [
  "Color propio del antídoto administrado",
  "Hemólisis intravascular causada por el antídoto",
  "Rabdomiólisis secundaria a la quemadura",
  "Reacción anafiláctica en fase inicial"
 ],
 "correct": 0,
 "whyCorrect": "La cromaturia y la coloración de la piel son efectos esperados y transitorios; el color puede además interferir con pruebas colorimétricas.",
 "pearl": "El color rojo intenso puede interferir con pruebas de laboratorio colorimétricas.",
 "trap": "Interpretar la coloración como una reacción grave.",
 "cita": [
  {
   "donde": "Dunne R, et al. JACEP Open 2026: esperado",
   "texto": "Expected AEs included chromaturia and skin discoloration"
  },
  {
   "donde": "Dunne R, et al. JACEP Open 2026: laboratorio",
   "texto": "Interference with colorimetric interpretation of certain laboratory tests due to the deep red color"
  },
  {
   "donde": "JACEP Open 2026 (hydroxocobalamin, scoping review), Safety",
   "texto": "Common and expected effects, such as skin discoloration, chromaturia, and mild elevations in blood pressure, are generally transient and clinically benign"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: la hidroxocobalamina tiñe de rojo la piel y la orina de forma transitoria.",
  "No: no es un efecto descrito del antídoto.",
  "No: no explica la piel rojiza tras el antídoto.",
  "No: no hay hipotensión ni broncoespasmo."
 ]
},
{
 "id": "tox-c80",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Toxicología · Cáusticos: manejo inicial",
 "difficulty": "residencia",
 "src": "accpm_caus26",
 "vignette": "Hombre de 30 años llega 40 minutos después de <span class='hy'>ingerir soda cáustica</span> con intención suicida. Tiene sialorrea y dolor retroesternal. ¿Cuál es la conducta inicial?",
 "options": [
  "Pasar sonda nasogástrica y lavar el estómago",
  "Proteger la vía aérea y evitar maniobras digestivas",
  "Inducir el vómito para retirar el cáustico",
  "Administrar carbón activado por vía oral"
 ],
 "correct": 1,
 "whyCorrect": "Las prioridades son asegurar una vía aérea que puede ser difícil, identificar el agente que amerita cuidado intensivo y evitar lo que agrava la lesión: sonda nasogástrica, emesis inducida y carbón activado.",
 "pearl": "Cáustico: vía aérea primero; sin vómito, carbón ni sonda.",
 "trap": "Aplicar la descontaminación de otras intoxicaciones.",
 "cita": [
  {
   "donde": "Ingestión de cáusticos en adultos (Walter, 2026), resumen",
   "texto": "Initial priorities are securing difficult airways"
  },
  {
   "donde": "Ingestión de cáusticos en adultos (Walter, 2026), resumen",
   "texto": "avoiding manoeuvres that aggravate injury (nasogastric tube insertion, induced emesis, activated charcoal)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la sonda nasogástrica puede agravar la lesión.",
  "Correcta: asegura la vía aérea sin agravar la quemadura.",
  "No: el vómito expone de nuevo el esófago al cáustico.",
  "No: el carbón activado está entre las maniobras a evitar."
 ]
},
{
 "id": "tox-c81",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Toxicología · Cáusticos: evaluación de la gravedad",
 "difficulty": "dificil",
 "src": "accpm_caus26",
 "vignette": "Mujer de 42 años ingirió un volumen grande de <span class='hy'>ácido clorhídrico</span>. Ya tiene la vía aérea asegurada y está en cuidado intensivo. ¿Cómo se estadifica la gravedad de la lesión?",
 "options": [
  "Esofagograma con bario y placas de control",
  "Endoscopia digestiva alta en las primeras horas",
  "Radiografía simple de tórax y de abdomen seriada",
  "Tomografía con contraste de cuello, tórax y abdomen"
 ],
 "correct": 3,
 "whyCorrect": "El cambio principal en la práctica es dejar la endoscopia temprana a favor de la tomografía contrastada cervico-tóraco-abdomino-pélvica para estadificar la mayoría de los pacientes y todos los que tienen una ingestión significativa.",
 "pearl": "Ingestión cáustica significativa en adulto: tomografía contrastada.",
 "trap": "Elegir endoscopia temprana por costumbre.",
 "cita": [
  {
   "donde": "Ingestión de cáusticos en adultos (Walter, 2026), resumen",
   "texto": "The principal recent shift in practice is the abandonment of early upper gastrointestinal endoscopy in favour of contrast-enhanced cervico-thoraco-abdomino-pelvic computed tomography for severity assessment"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el bario no estadifica la necrosis aguda.",
  "No: fue la norma, pero hoy se prefiere la tomografía.",
  "No: no valora la profundidad de la lesión en la pared.",
  "Correcta: es el estudio que hoy guía la gravedad."
 ]
},
{
 "id": "tox-c82",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Toxicología · Cáusticos: lesión transmural",
 "difficulty": "dificil",
 "src": "accpm_caus26",
 "vignette": "Hombre de 50 años, ingestión de álcali. La tomografía muestra <span class='hy'>lesión transmural del esófago (grado 3)</span>. ¿Qué manejo corresponde?",
 "options": [
  "Resección quirúrgica del órgano comprometido",
  "Vigilancia estrecha con ayuno y nutrición",
  "Corticoide intravenoso para frenar la necrosis",
  "Dilatación endoscópica precoz del esófago"
 ],
 "correct": 0,
 "whyCorrect": "La lesión transmural (grado 3) obliga a resecar; los grados menores, que son la mayoría, se manejan de forma conservadora. La selección quirúrgica guiada por tomografía reduce esofagectomías innecesarias.",
 "pearl": "Grado 3 transmural en la tomografía: resección.",
 "trap": "Extender el manejo conservador de los grados bajos a la necrosis transmural.",
 "cita": [
  {
   "donde": "Ingestión de cáusticos en adultos (Walter, 2026), resumen",
   "texto": "Transmural (grade 3) injury mandates resection, whereas lower grades, like most admissions, are managed conservatively"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: la necrosis transmural exige resección.",
  "No: el manejo conservador es para grados menores.",
  "No: el corticoide no trata una necrosis transmural.",
  "No: dilatar una pared necrótica no tiene lugar."
 ]
},
{
 "id": "tox-c83",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Toxicología · Cáusticos: corticoides y estenosis",
 "difficulty": "residencia",
 "src": "accpm_caus26",
 "vignette": "Paciente con lesión cáustica esofágica sin necrosis transmural. La familia pide <span class='hy'>un medicamento que evite la estrechez</span>. ¿Qué se le responde sobre los corticoides?",
 "options": [
  "Previenen la estenosis si se dan el primer día",
  "Su beneficio no está demostrado de forma sólida",
  "Son obligatorios en toda lesión por un álcali",
  "Reemplazan el seguimiento del esófago a largo plazo"
 ],
 "correct": 1,
 "whyCorrect": "La prevención farmacológica de la estenosis tiene poco sustento: solo hay ensayos pequeños y contradictorios con corticoides y los demás adyuvantes carecen de evidencia sólida.",
 "pearl": "Corticoides para prevenir estenosis cáustica: evidencia débil.",
 "trap": "Asumir que un antiinflamatorio evita la cicatriz.",
 "cita": [
  {
   "donde": "Ingestión de cáusticos en adultos (Walter, 2026), resumen",
   "texto": "Pharmacological prevention of stricture remains poorly supported: only small, conflicting randomized trials of corticosteroids exist"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay prueba de que el inicio precoz la prevenga.",
  "Correcta: los ensayos son pequeños y contradictorios.",
  "No: la evidencia no permite exigirlos.",
  "No: el seguimiento sigue siendo necesario."
 ]
},
{
 "id": "tox-c84",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Toxicología · Cáusticos: complicación tardía",
 "difficulty": "residencia",
 "src": "accpm_caus26",
 "vignette": "Hombre que ingirió un cáustico hace dos meses y fue manejado sin cirugía. Ahora tiene <span class='hy'>disfagia progresiva a sólidos</span>. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Acalasia secundaria a la lesión",
  "Carcinoma escamoso del esófago",
  "Estenosis cicatricial del esófago",
  "Candidiasis esofágica por el ayuno"
 ],
 "correct": 2,
 "whyCorrect": "La estenosis es la complicación tardía más frecuente y aparece en cerca de una cuarta parte; además conlleva riesgo de transformación maligna a largo plazo, por lo que la vigilancia es de por vida.",
 "pearl": "Disfagia tras un cáustico: estenosis; vigilancia de por vida por riesgo de cáncer.",
 "trap": "Saltar al cáncer, que es un riesgo mucho más tardío.",
 "cita": [
  {
   "donde": "Ingestión de cáusticos en adultos (Walter, 2026), resumen",
   "texto": "Oesophageal stricture, the commonest late complication, develops in about one quarter of patients and carries a long-term risk of malignant transformation justifying lifelong surveillance"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es la secuela habitual del daño cáustico.",
  "No: el riesgo maligno es de largo plazo, no de dos meses.",
  "Correcta: es la complicación tardía más común.",
  "No: no explica una disfagia progresiva tras la quemadura."
 ]
},
{
 "id": "tox-c85",
 "tipo": "diagnostico",
 "topic": "Toxicología · Metanol: reconocimiento",
 "difficulty": "basica",
 "src": "cureus_met26",
 "vignette": "Hombre de 45 años que bebió <span class='hy'>licor adulterado</span> consulta al día siguiente con visión borrosa y respiración profunda. Los gases muestran acidosis metabólica grave con brecha aniónica alta. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Encefalopatía de Wernicke",
  "Cetoacidosis alcohólica",
  "Intoxicación por etanol",
  "Intoxicación por metanol"
 ],
 "correct": 3,
 "whyCorrect": "El metanol entra a la cadena alimentaria cuando se adulteran destilados; produce acidosis metabólica grave y daño de retina y nervio óptico.",
 "pearl": "Licor adulterado, acidosis y síntomas visuales: metanol.",
 "trap": "Atribuir la acidosis a cetoacidosis sin explicar la visión borrosa.",
 "cita": [
  {
   "donde": "Revisión integrativa de metanol (De Sá, 2026), introducción",
   "texto": "The tissues most affected are the retina, the optic nerve, and the putamen"
  },
  {
   "donde": "Cureus 2026 (acute methanol poisoning, integrative review), Abstract",
   "texto": "Methanol poisoning, usually caused by adulterated spirits, leads to severe metabolic acidosis, blindness, and basal ganglia injury"
  },
  {
   "donde": "Revisión integrativa de metanol (De Sá, 2026), introducción",
   "texto": "Methanol is a toxic alcohol found in solvents, antifreeze, and fuel, and it enters the food chain when distilled beverages are adulterated"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no explica el cuadro tras licor adulterado.",
  "No: la exposición y el daño visual orientan a metanol.",
  "No: el daño de retina y nervio óptico es propio del metanol.",
  "Correcta: reúne exposición, acidosis y daño visual."
 ]
},
{
 "id": "tox-c86",
 "tipo": "datos",
 "topic": "Toxicología · Metanol: mecanismo de toxicidad",
 "difficulty": "residencia",
 "src": "cureus_met26",
 "vignette": "En un paciente intoxicado con metanol, el residente pregunta <span class='hy'>qué produce el daño</span>. ¿Cuál es la respuesta correcta?",
 "options": [
  "El ácido fórmico formado al metabolizarlo en el hígado",
  "La molécula de metanol que circula en su forma original",
  "El ácido oxálico que precipita como cristales en tejidos",
  "La cetona que deriva de la oxidación por el citocromo"
 ],
 "correct": 0,
 "whyCorrect": "El metanol causa poco daño por sí mismo; la deshidrogenasa alcohólica lo convierte en formaldehído y luego en ácido fórmico, que inhibe la respiración mitocondrial y produce acidosis grave.",
 "pearl": "El tóxico es el formato, no el metanol.",
 "trap": "Culpar a la molécula de metanol sin metabolizar.",
 "cita": [
  {
   "donde": "Revisión integrativa de metanol (De Sá, 2026), introducción",
   "texto": "Methanol itself causes little harm. The damage begins when the liver enzyme alcohol dehydrogenase converts it to formaldehyde and then to formic acid"
  },
  {
   "donde": "Cureus 2026 (acute methanol poisoning, integrative review), Introduction",
   "texto": "Formic acid inhibits mitochondrial respiration [1] and, as it accumulates, causes a severe metabolic acidosis"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: es el metabolito que causa la lesión.",
  "No: el metanol en sí produce poco daño.",
  "No: el daño del metanol se debe al ácido fórmico.",
  "No: la vía descrita es la deshidrogenasa alcohólica."
 ]
},
{
 "id": "tox-c87",
 "tipo": "conducta",
 "topic": "Toxicología · Metanol: inicio del antídoto",
 "difficulty": "dificil",
 "src": "cureus_met26",
 "vignette": "Varios pacientes llegan tras beber el mismo licor, con acidosis y síntomas visuales. El hospital <span class='hy'>no puede medir metanol en sangre</span>. ¿Cuál es la conducta?",
 "options": [
  "Remitir la muestra y esperar el nivel de metanol",
  "Iniciar el antídoto por la sospecha clínica",
  "Iniciar el antídoto y suspenderlo si el pH es mayor de 7",
  "Reservar el antídoto para quien tenga alteración de la conciencia"
 ],
 "correct": 1,
 "whyCorrect": "En un brote con confirmación no disponible se recomienda tratar por sospecha clínica sin esperar el laboratorio; los predictores de gravedad sirven para priorizar cuidado intensivo y diálisis, no para decidir si se inicia el antídoto.",
 "pearl": "Metanol: el antídoto se inicia con la sospecha.",
 "trap": "Usar un punto de corte pronóstico como condición para tratar.",
 "cita": [
  {
   "donde": "Cureus 2026 (acute methanol poisoning, integrative review), Abstract",
   "texto": "Acidosis and delay in admission or treatment were associated with visual sequelae in several cohorts"
  },
  {
   "donde": "Cureus 2026 (acute methanol poisoning, integrative review), Abstract",
   "texto": "In Brazil, where most services could not measure serum methanol during the 2025 outbreak, the Ministry of Health advised treatment on clinical suspicion without waiting for laboratory confirmation"
  },
  {
   "donde": "Cureus 2026 (acute methanol poisoning, integrative review), Abstract",
   "texto": "In that setting, pH, bicarbonate, lactate, the anion gap, and the Glasgow Coma Scale are the tools at hand, and in Istanbul lactate and level of consciousness kept their prognostic value in a model without blood gas parameters [9]. They are best used to identify patients who need intensive care, early dialysis, and ophthalmological and neurological follow-up, not to decide whether antidotal treatment starts"
  },
  {
   "donde": "Cureus 2026 (acute methanol poisoning, integrative review), Abstract",
   "texto": "Because the cut-offs are not validated, we do not recommend any single threshold as a decision rule"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el antídoto no debe esperar al laboratorio.",
  "Correcta: es lo aconsejado cuando no hay confirmación.",
  "No: ningún umbral de pH está validado como regla de decisión.",
  "No: la gravedad sirve para priorizar cuidado intensivo y diálisis, no para decidir si se inicia el antídoto."
 ]
},
{
 "id": "tox-c88",
 "tipo": "conducta",
 "topic": "Toxicología · Metanol: pilares del tratamiento",
 "difficulty": "residencia",
 "src": "cureus_met26",
 "vignette": "Paciente con intoxicación por metanol y acidosis grave. Además del soporte y la corrección de la acidosis, ¿qué <span class='hy'>tratamiento específico</span> corresponde?",
 "options": [
  "Reponer volumen y repetir gases cada hora",
  "Iniciar hemodiálisis y diferir el antídoto",
  "Bloquear la deshidrogenasa alcohólica y valorar diálisis",
  "Inducir la enzima hepática y esperar la eliminación"
 ],
 "correct": 2,
 "whyCorrect": "El tratamiento combina soporte, corrección de la acidosis, un antídoto que bloquea la deshidrogenasa alcohólica y hemodiálisis en pacientes seleccionados.",
 "pearl": "Antídoto que frena la deshidrogenasa más diálisis cuando esté indicada.",
 "trap": "Quedarse en el soporte sin bloquear la enzima.",
 "cita": [
  {
   "donde": "Revisión integrativa de metanol (De Sá, 2026), introducción",
   "texto": "Treatment combines supportive care, correction of acidosis, an antidote that blocks alcohol dehydrogenase, and hemodialysis in selected patients"
  },
  {
   "donde": "Cureus 2026 (acute methanol poisoning, integrative review), Introduction",
   "texto": "The damage begins when the liver enzyme alcohol dehydrogenase converts it to formaldehyde and then to formic acid"
  },
  {
   "donde": "Cureus 2026 (acute methanol poisoning, integrative review), Discussion",
   "texto": "the Ministry of Health advised treatment on clinical suspicion without waiting for laboratory confirmation"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el soporte no frena la formación de ácido fórmico.",
  "No: el antídoto se inicia con la sospecha.",
  "Correcta: impide formar más formato y lo retira.",
  "No: acelerar el metabolismo produciría más tóxico."
 ]
},
{
 "id": "tox-c89",
 "tipo": "datos",
 "topic": "Toxicología · Metanol: predictores de muerte",
 "difficulty": "dificil",
 "src": "cureus_met26",
 "vignette": "Ante un brote de metanol con pocas camas de cuidado intensivo, ¿qué datos se asocian <span class='hy'>de forma más consistente con la muerte</span>?",
 "options": [
  "Patrón electrocardiográfico tipo Brugada al ingreso",
  "Nivel de metanol en suero medido al ingreso",
  "Índice neutrófilo linfocito y recuento de plaquetas",
  "Acidosis grave, conciencia deprimida y falla orgánica"
 ],
 "correct": 3,
 "whyCorrect": "Los factores más consistentes son la gravedad de la acidosis (pH, bicarbonato, lactato y brecha aniónica), la conciencia deprimida y la falla orgánica; el metanol sérico dio resultados inconsistentes y los índices inflamatorios son exploratorios.",
 "pearl": "Priorizar por acidosis, conciencia y órganos, no por el nivel de metanol.",
 "trap": "Creer que el nivel sérico de metanol define el riesgo.",
 "cita": [
  {
   "donde": "Revisión integrativa de metanol (De Sá, 2026), discusión",
   "texto": "the factors most consistently associated with in-hospital death were the severity of metabolic acidosis (pH, bicarbonate, lactate, and anion gap), depressed consciousness, and organ failure"
  },
  {
   "donde": "Revisión integrativa de metanol (De Sá, 2026), discusión",
   "texto": "Serum methanol gave inconsistent results across cohorts"
  },
  {
   "donde": "Cureus 2026 (acute methanol poisoning, integrative review), Discussion",
   "texto": "We classify as exploratory the inflammatory indices (each tested in a single cohort), the Brugada-like electrocardiographic pattern"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: procede de una sola cohorte y es exploratorio.",
  "No: el metanol sérico dio resultados inconsistentes entre cohortes.",
  "No: los índices inflamatorios son exploratorios.",
  "Correcta: se repiten en varias cohortes independientes."
 ]
},
{
 "id": "tox-c90",
 "tipo": "conducta",
 "lote": "2027-01-02",
 "topic": "Toxicología · Inhibidores de colinesterasa: meta al titular el antídoto",
 "difficulty": "residencia",
 "src": "hoffman_tox25",
 "vignette": "Niño de 3 años llevado a urgencias 30 minutos después de ingerir un insecticida organofosforado guardado en una botella de bebida. Está somnoliento, con pupilas puntiformes, sialorrea, diaforesis, vómito, fasciculaciones y estertores difusos. FC 62 lpm, PA 92/58 mmHg, FR 40/min y SpO2 86 %. Se inicia oxígeno, se aspiran secreciones, se descontamina la piel y se administra atropina intravenosa. El residente pregunta con qué parámetro se ajustan las dosis siguientes. ¿Cuál es la meta principal al titular la atropina?",
 "options": [
  "Dilatación completa de las pupilas",
  "Frecuencia cardíaca mayor de 140",
  "Resolución de la broncorrea",
  "Desaparición de las fasciculaciones"
 ],
 "correct": 2,
 "whyCorrect": "La atropina es el antídoto antimuscarínico y se titula hasta lograr el efecto que importa: que desaparezca la broncorrea. Las fasciculaciones son un signo nicotínico, que no corrige un antimuscarínico.",
 "pearl": "Intoxicación colinérgica: la atropina se titula hasta resolver la broncorrea.",
 "trap": "Guiar las dosis por las pupilas o la frecuencia cardíaca.",
 "cita": [
  {
   "donde": "Arch Dis Child, antídotos",
   "texto": "Atropine is administered in a titrated manner to achieve the appropriate antimuscarinic effect, most importantly resolution of bronchorrhoea."
  },
  {
   "donde": "Arch Dis Child, efectos muscarínicos y nicotínicos",
   "texto": "muscarinic effects result in a ‘wet’ patient and nicotinic effects result in a ‘weak’ patient"
  },
  {
   "donde": "Arch Dis Child, signos nicotínicos",
   "texto": "Toxicity may also include excess tone at nicotinic receptors, which is described by a less commonly used mnemonic MTWhF (Monday, Tuesday, Wednesday, Thursday, Friday), referring to mydriasis, tachycardia, weakness, hypertension and fasciculations/paralysis."
  },
  {
   "donde": "Arch Dis Child, composición del antídoto",
   "texto": "Antidotes for cholinergic poisoning include an antimuscarinic component, typically atropine"
  }
 ],
 "porOpcion": [
  "No: las pupilas no son la meta principal.",
  "No: la frecuencia cardíaca no es la meta principal.",
  "Correcta: es el efecto que guía las dosis.",
  "No: es un signo nicotínico y la atropina es antimuscarínica."
 ],
 "verificado": "2027-01-02"
}
],
  "fichas": [],
  "tarjetas": []
});
