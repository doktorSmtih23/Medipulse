// Medicina Interna: contenido incluido en la app · paquete "starter" (versión gratuita, una de las 4 básicas).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los "id" nunca se cambian ni se reutilizan: el progreso de cada usuario se guarda con ellos.
// Los nuevos usan el prefijo de la especialidad: mi-c01 (casos), mi-f01 (fichas), mi-t01 (tarjetas).
MP_CONTENIDO.agregar({
  "especialidad": "Medicina Interna",
  "prefijo": "mi",
  "paquete": "starter",
  "actualizado": "2026-12-26",
  "casos": [
    {
      "id": 1,
      "tipo": "conducta",
      "topic": "Cardiología · SCA",
      "difficulty": "dificil",
      "src": "acc_acs",
      "vignette": "Hombre de 62 años con HTA y tabaquismo consulta por <span class='hy'>dolor retroesternal opresivo de 90 minutos</span> irradiado a mandíbula y diaforesis. PA 135/85 mmHg, FC 92 lpm, SatO2 96%. ECG muestra <span class='hy'>supradesnivel del ST de 3 mm en V1-V4</span>. El centro cuenta con sala de hemodinamia disponible en 45 minutos. ¿Cuál es la conducta de reperfusión prioritaria?",
      "options": [
        "Intervención coronaria percutánea (ICP) primaria dentro de los próximos 90 minutos",
        "Iniciar heparina de bajo peso molecular y esperar troponinas seriadas a las 3 horas",
        "Realizar ecocardiograma transtorácico antes de definir terapia antitrombótica",
        "Administrar alteplasa intravenosa inmediata antes del traslado a sala"
      ],
      "correct": 0,
      "whyCorrect": "En el IAMCEST, la ICP primaria es la reperfusión de elección cuando el dispositivo se activa dentro de los 90 minutos desde el primer contacto médico (120 minutos si el paciente viene trasladado de un centro sin hemodinamia). Aquí la sala está disponible en 45 minutos. No se retrasa por troponinas ni por ecocardiograma.",
      "pearl": "ICP primaria: ≤ 90 min del primer contacto médico al dispositivo; ≤ 120 min si hay traslado. Si el traslado a un centro con hemodinamia tardaría más de 120 minutos, fibrinólisis.",
      "trap": "Esperar troponinas cuando el ECG ya muestra supradesnivel del ST: el diagnóstico de IAMCEST no las necesita y la espera retrasa la reperfusión.",
      "cita": [
        {
          "donde": "IAMCEST, reperfusión: recomendación de ICP primaria (COR 1, LOE A)",
          "texto": "PPCI as soon as possible after the diagnosis of STEMI is made with first device activation within 90 minutes from FMC among walk-in and EMS-transported patients and 120 minutes for transfer patients from non–PCI-capable facilities."
        },
        {
          "donde": "IAMCEST, reperfusión: texto de apoyo",
          "texto": "PPCI is superior to fibrinolytic therapy, which is used when the patient is in a non–PCI-capable hospital and transfer time to a PCI-capable hospital is anticipated to be >120 minutes."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: con supradesnivel del ST y sala disponible en 45 minutos, ICP primaria dentro de 90 minutos.",
        "No: el IAMCEST no necesita troponinas; esperarlas retrasa la reperfusión.",
        "No: la reperfusión no se retrasa por un ecocardiograma.",
        "No: la fibrinólisis es para cuando el traslado a hemodinamia tardaría más de 120 minutos; aquí hay sala en 45."
      ]
    },
    {
      "id": 2,
      "tipo": "conducta",
      "topic": "Sepsis · Reanimación",
      "difficulty": "dificil",
      "src": "ssc26",
      "vignette": "Mujer de 71 años ingresa por fiebre, disuria y confusión. PA 78/46 mmHg, FC 124 lpm, FR 28 rpm, T° 39.1°C, <span class='hy'>lactato sérico 4.4 mmol/L</span>. Ya recibió 30 mL/kg de cristaloides balanceados en la primera hora, pero persiste con <span class='hy'>PAM en 54 mmHg</span>. ¿Cuál es el siguiente paso inmediato?",
      "options": [
        "Iniciar norepinefrina en infusión titulada a la PAM objetivo",
        "Administrar un segundo bolo de 30 mL/kg de solución salina al 0.9%",
        "Iniciar dopamina como vasopresor de primera línea por vía periférica",
        "Indicar hidrocortisona 200 mg IV en bolo único antes de vasopresores"
      ],
      "correct": 0,
      "whyCorrect": "Persiste la hipotensión tras la reanimación inicial con cristaloides: se inicia noradrenalina, el vasopresor de primera línea, y se titula a la PAM objetivo. En adultos de 65 años o más, como esta paciente, la SSC 2026 sugiere una PAM inicial de 60–65 mmHg.",
      "pearl": "SSC 2026: noradrenalina de primera línea; se puede iniciar por vía periférica sin esperar el catéter central. PAM inicial 65 mmHg (60–65 en ≥ 65 años).",
      "trap": "Retrasar la noradrenalina hasta tener un acceso venoso central: la SSC 2026 sugiere iniciarla por vía periférica.",
      "cita": [
        {
          "donde": "Recomendación 55 (condicional)",
          "texto": "For adults with septic shock, we “suggest” using norepinephrine as the first-line agent over vasopressin or angiotensin II."
        },
        {
          "donde": "Recomendación 14 (condicional)",
          "texto": "For adults with septic shock 65 years old or older, we “suggest” an initial MAP range of 60–65 mm Hg over higher ranges."
        },
        {
          "donde": "Recomendación 12 (condicional, certeza muy baja)",
          "texto": "In adults with septic shock, we “suggest” starting vasopressors peripherally to restore mean arterial pressure rather than delaying initiation until central venous access is secured."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: hipotensión que persiste tras los cristaloides: noradrenalina, el vasopresor de primera línea, titulada a la PAM objetivo.",
        "No: ya recibió 30 mL/kg y sigue con PAM de 54 mmHg; el siguiente paso es el vasopresor.",
        "No: el de primera línea es la noradrenalina, no la dopamina. Lo que sí se puede iniciar por vía periférica es la noradrenalina.",
        "No: lo que falta tras los líquidos es el vasopresor de primera línea (noradrenalina); la hidrocortisona no lo reemplaza."
      ]
    },
    {
      "id": 3,
      "tipo": "conducta",
      "topic": "Endocrinología · Crisis Hiperglucémica",
      "difficulty": "dificil",
      "src": "ada_cri",
      "vignette": "Joven de 22 años con DM1 ingresa por vómitos y respiración de Kussmaul. Glucemia 480 mg/dL, pH arterial 7.14, HCO3 10 mEq/L, cetonuria +++, Na+ 132 mEq/L, <span class='hy'>K+ sérico 3.1 mEq/L</span>. ¿Qué acción es obligatoria ANTES de iniciar la infusión de insulina?",
      "options": [
        "Reponer potasio IV con la hidratación; insulina cuando el K+ pase de 3.5 mmol/L",
        "Bicarbonato de sodio IV para corregir el pH menor de 7.20 antes de la insulina",
        "Bolo de insulina regular 0.15 U/kg IV de inmediato y luego infusión continua",
        "Corregir el sodio sérico con solución salina hipertónica al 3 % en la primera hora"
      ],
      "correct": 0,
      "whyCorrect": "La insulina mete potasio a la célula. Con K+ < 3.5 mmol/L se repone potasio primero y se difiere la insulina hasta que el K+ supere 3.5, para evitar arritmias letales y debilidad de los músculos respiratorios.",
      "pearl": "CAD: K+ < 3.5 → reponer potasio y diferir la insulina. Bicarbonato solo si la acidosis es grave (pH < 7.0).",
      "trap": "Dar insulina de inmediato por la glucemia de 480, o bicarbonato por el pH de 7.14. Siempre mira el potasio primero.",
      "cita": [
        {
          "donde": "Tratamiento: potasio",
          "texto": "Low-normal or low potassium levels (<3.5 mmol/L) are present on admission in 5–10% of patients with DKA; in such cases, potassium replacement should begin at a rate of 10 mmol/h, and insulin therapy should be delayed until the potassium level increases to >3.5 mmol/L to avoid life-threatening arrhythmias and respiratory muscle weakness."
        },
        {
          "donde": "Tratamiento: bicarbonato",
          "texto": "bicarbonate administration should be considered if the acidosis is severe (i.e., pH <7.0)"
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: con K+ menor de 3.5 mmol/L se repone potasio primero y la insulina se difiere hasta que supere 3.5.",
        "No: el bicarbonato solo se considera si el pH es menor de 7.0; aquí es 7.14.",
        "No: la insulina mete potasio a la célula; con K+ de 3.1 puede causar arritmias letales.",
        "No: el problema urgente es el potasio, no el sodio."
      ]
    },
    {
      "id": 7,
      "tipo": "conducta",
      "topic": "Neurología · ACV Isquémico",
      "difficulty": "dificil",
      "src": "aha_acv",
      "vignette": "Hombre de 68 años llega a urgencias con <span class='hy'>hemiparesia derecha y afasia de inicio súbito hace 2 horas</span>. NIHSS 12. <span class='hy'>TAC cerebral simple sin hemorragia</span> ni signos de infarto extenso. PA 172/94 mmHg, glucemia 118 mg/dL, sin cirugías recientes ni anticoagulación. ¿Conducta inmediata?",
      "options": [
        "Administrar ácido acetilsalicílico 300 mg VO y observar evolución 24 horas",
        "Bajar la presión arterial a < 120/80 mmHg con nitroprusiato antes de trombolizar",
        "Iniciar heparina no fraccionada en infusión continua",
        "Trombólisis IV de inmediato y angio-TC para trombectomía"
      ],
      "correct": 3,
      "whyCorrect": "Está dentro de la ventana terapéutica (< 4,5 horas), con TAC sin sangrado y PA < 185/110 mmHg, y sin contraindicaciones: trombólisis IV de inmediato. Con NIHSS de 12 y afasia hay que sospechar una oclusión de gran vaso: se hace angio-TC sin retrasar la trombólisis, para decidir la trombectomía mecánica.",
      "pearl": "Meta de PA ANTES de la trombólisis: < 185/110 mmHg (luego < 180/105). Déficit importante (NIHSS alto, afasia, desviación de la mirada) → buscar oclusión de gran vaso para trombectomía.",
      "trap": "Dar aspirina o bajar demasiado la PA antes de decidir trombólisis compromete la penumbra isquémica.",
      "cita": [
        {
          "donde": "AHA/ASA 2026, manejo temprano del ACV isquémico",
          "texto": "In adult patients with AIS who are eligible for IVT within 4.5 hours of symptom onset, treatment should be initiated as quickly as possible, assuring safe administration and avoiding potential delays associated with additional multimodal neuroimaging, such as CTA/MRA, and CT/MR perfusion imaging."
        },
        {
          "donde": "AHA/ASA 2026, manejo temprano del ACV isquémico",
          "texto": "Patients with AIS who have elevated BP and are otherwise eligible for treatment with IVT should have their SBP lowered to <185 mm Hg and diastolic blood pressure (DBP) <110 mm Hg before IVT therapy is initiated to reduce hemorrhagic complications."
        }
      ],
      "verificado": "2026-11-23"
    },
    {
      "id": 8,
      "topic": "Toxicología · Antídotos",
      "difficulty": "residencia",
      "src": "apap",
      "vignette": "Paciente de 19 años traído por ingesta intencional de <span class='hy'>25 tabletas de acetaminofén (12.5 g) hace 3 horas</span>. Asintomático, signos vitales normales. ¿Cuál es la conducta más apropiada en urgencias?",
      "options": [
        "Carbón activado (si < 4 h) + medir acetaminofén sérico a las 4 horas para nomograma de Rumack-Matthew",
        "Dar de alta con signos de alarma porque está asintomático y con signos normales",
        "Iniciar N-acetilcisteína solo si aparecen náuseas o ictericia a las 24 horas",
        "Medir el acetaminofén ya, a las 3 horas, y decidir con el nomograma"
      ],
      "correct": 0,
      "whyCorrect": "La intoxicación por acetaminofén es inicialmente asintomática (Fase I, 0-24 h). En ingesta < 4 horas se considera carbón activado y se toma nivel sérico a las 4 horas post-ingesta para ubicarlo en el nomograma de Rumack-Matthew e iniciar N-acetilcisteína.",
      "pearl": "El nomograma de Rumack-Matthew solo vale desde las 4 horas de una ingesta aguda única. Si el nivel no estará disponible antes de las 8 horas, se inicia la N-acetilcisteína sin esperarlo: su eficacia es máxima en las primeras 8 horas.",
      "trap": "Medir el nivel antes de las 4 horas y tranquilizarse con un valor bajo, o confiarse porque el paciente está asintomático: la necrosis hepática aparece entre las 24 y 72 horas.",
      "estado": "pendiente",
      "tipo": "conducta"
    },
    {
      "id": 9,
      "topic": "Infectología · Meningitis",
      "difficulty": "dificil",
      "src": "who_men",
      "vignette": "Adulto de 35 años con fiebre, cefalea intensa, rigidez de nuca y petequias en tronco. Glasgow 13/15, sin déficit focal ni papiledema. ¿Cuál es la secuencia correcta?",
      "options": [
        "TAC cerebral primero; luego punción lumbar y al tener el resultado iniciar antibióticos",
        "Solo aciclovir IV hasta confirmar etiología bacteriana en LCR",
        "Hemocultivos + dexametasona IV + ceftriaxona + vancomicina de inmediato, y realizar PL",
        "Punción lumbar inmediata sin hemocultivos y observar respuesta a antipiréticos"
      ],
      "correct": 2,
      "whyCorrect": "Ante sospecha de meningitis bacteriana aguda sin indicación de TAC previa (no inmunosuprimido, sin focalización, sin convulsiones recientes ni papiledema), nunca se deben retrasar los antibióticos ni la dexametasona; se toman hemocultivos y se inicia terapia empírica + dexametasona de inmediato.",
      "pearl": "Dexametasona se administra ANTES o CON la primera dosis de antibiótico para reducir inflamación meníngea y secuelas neurológicas (sobre todo S. pneumoniae).",
      "trap": "Esperar a tener una TAC o el citoquímico del LCR antes de dar antibióticos aumenta exponencialmente la mortalidad.",
      "estado": "pendiente",
      "tipo": "conducta"
    },
    {
      "id": 13,
      "tipo": "conducta",
      "topic": "Nefrología · Hiperkalemia",
      "difficulty": "dificil",
      "src": "ukka_k",
      "vignette": "Paciente con ERC estadio 5 llega por debilidad muscular. <span class='hy'>K+ sérico 7.1 mEq/L</span> y ECG muestra <span class='hy'>ondas T picudas y ensanchamiento del QRS</span>. ¿Cuál es el primer fármaco a administrar?",
      "options": [
        "Salbutamol nebulizado a dosis alta (10 a 20 mg)",
        "Insulina rápida 10 U con 25 g de glucosa IV",
        "Gluconato de calcio al 10 %, 30 mL IV en 10 minutos",
        "Bicarbonato de sodio 50 mEq IV en bolo para corregir la acidosis"
      ],
      "correct": 2,
      "whyCorrect": "Con hiperkalemia y cambios en el ECG, lo primero es proteger el corazón con calcio IV: gluconato de calcio al 10 %, 30 mL en 10 minutos (o cloruro de calcio al 10 %, 10 mL en 5 minutos, en el contexto de reanimación). El calcio no baja el K+; después se redistribuye y se elimina.",
      "pearl": "UKKA: 1) proteger el corazón (calcio IV); 2) meter K+ a la célula (insulina 10 U con 25 g de glucosa si K+ ≥ 6.5; salbutamol nebulizado 10–20 mg como adyuvante); 3) sacar K+ del cuerpo. El resonio ya no se usa de rutina.",
      "trap": "Empezar por la insulina sin proteger el corazón cuando el ECG ya muestra QRS ancho.",
      "cita": [
        {
          "donde": "Guideline 16.2a (2C)",
          "texto": "We suggest that an equivalent dose (6.8 mmol) of IV calcium is given to patients with hyperkalaemia in the presence of ECG changes at a dose and rate of 30ml 10% Calcium Gluconate over 10 minutes OR 10ml 10% Calcium Chloride over 5 minutes guided by the clinical setting."
        },
        {
          "donde": "Guideline 16.3.1 (1B)",
          "texto": "We recommend that insulin-glucose (10 units soluble insulin in 25g glucose) by intravenous infusion is used to treat severe hyperkalaemia (K+ ≥ 6.5 mmol/l)."
        },
        {
          "donde": "Cation-exchange resin (2B)",
          "texto": "We recommend that calcium resonium should no longer be routinely used in the management of acute hyperkalaemia."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: baja el potasio, pero con QRS ensanchado primero se estabiliza la membrana con calcio.",
        "No: pasa el potasio a la célula, pero no protege el miocardio; va después del calcio.",
        "Correcta: con cambios en el ECG, primero calcio IV: gluconato de calcio al 10 %, 30 mL en 10 minutos.",
        "No: su efecto sobre el potasio es inconsistente y no estabiliza la membrana; no es el primer fármaco."
      ]
    },
    {
      "id": 14,
      "tipo": "conducta",
      "topic": "Anafilaxia · Vía Aérea",
      "difficulty": "residencia",
      "src": "rcuk_ana",
      "vignette": "Mujer de 28 años desarrolla <span class='hy'>urticaria generalizada, estridor laríngeo, sibilancias y PA 80/50 mmHg</span> 10 minutos después de recibir penicilina IM. ¿Tratamiento de primera línea?",
      "options": [
        "Adrenalina 0.3–0.5 mg IM en cara anterolateral del muslo",
        "Adrenalina 1 mg IV en bolo rápido",
        "Salbutamol nebulizado seguido de observación",
        "Difenhidramina 50 mg IV + hidrocortisona 200 mg IV"
      ],
      "correct": 0,
      "whyCorrect": "La adrenalina intramuscular es el tratamiento de primera línea: en adultos, 500 microgramos IM (0.5 mL de adrenalina 1 mg/mL) en la cara anterolateral del muslo. Se repite a los 5 minutos si persisten los problemas de vía aérea, respiración o circulación.",
      "pearl": "Antihistamínicos y corticoides no son el tratamiento de primera línea. Si no mejora, repetir la adrenalina IM a los 5 minutos.",
      "trap": "Dar adrenalina 1 mg IV en bolo (dosis de paro) en un paciente con pulso causa crisis hipertensiva y arritmias letales.",
      "cita": [
        {
          "donde": "Dosis de adrenalina IM",
          "texto": "Adult and child > 12 years: 500 micrograms IM (0.5 mL of 1 mg/ml adrenaline)"
        },
        {
          "donde": "Resumen de recomendaciones",
          "texto": "Repeat IM adrenaline after 5 minutes if Airway/Breathing/Circulation problems persist."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 16,
      "tipo": "diagnostico",
      "topic": "Neumología · TEP",
      "difficulty": "dificil",
      "src": "aha_tep",
      "vignette": "Mujer de 54 años en posoperatorio de reemplazo de cadera presenta <span class='hy'>disnea súbita, dolor pleurítico, FC 116 lpm, FR 26 rpm y SatO2 88%</span>. PA 115/75 mmHg. Probabilidad clínica por Wells: 7.5 puntos (alta). ¿Estudio diagnóstico de elección?",
      "options": [
        "Dímero D y, si es negativo, descartar el TEP sin hacer más estudios de imagen",
        "Espirometría con broncodilatador para descartar broncoespasmo",
        "Radiografía de tórax: si es normal, se descarta el diagnóstico",
        "AngioTAC de tórax y anticoagulación empírica si no hay contraindicación"
      ],
      "correct": 3,
      "whyCorrect": "Con probabilidad clínica alta (Wells > 6 o > 4 en modelo dicotomizado), el Dímero D NO se solicita porque un resultado negativo no descarta con seguridad suficiente; se va directo a AngioTAC pulmonar y anticoagulación.",
      "pearl": "El D-dímero solo sirve para descartar TEP con probabilidad clínica baja o intermedia. Si se requiere anticoagulación parenteral inicial, HBPM antes que heparina no fraccionada.",
      "trap": "Pedir Dímero D en un paciente con Wells alto es un error clásico de examen que retrasa el diagnóstico.",
      "cita": [
        {
          "donde": "Diagnóstico: D-dímero (COR 2a, LOE B-R)",
          "texto": "Acute PE is unlikely in patients who meet all 3 of the following criteria: 1) D-dimer levels that do not exceed the threshold of normal; 2) a low or intermediate clinical pretest probability (<50%) of PE; and 3) are not anticoagulated at baseline."
        },
        {
          "donde": "Anticoagulación, recomendación 2 (COR 1, LOE B-R)",
          "texto": "In patients with acute PE in AHA/ACC Categories C1-E1 who require parenteral anticoagulant therapy initially, LMWH is recommended over UFH to reduce recurrent VTE and major bleeding."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 21,
      "tipo": "conducta",
      "topic": "Cardiología · Arritmias",
      "difficulty": "residencia",
      "src": "acc_fa",
      "vignette": "Mujer de 70 años con palpitaciones de 6 horas. FC 168 lpm irregular, <span class='hy'>PA 76/48 mmHg</span>, diaforética y somnolienta. ECG: fibrilación auricular con respuesta ventricular rápida. ¿Conducta inmediata?",
      "options": [
        "Amiodarona IV en infusión y reevaluar en 24 horas",
        "Metoprolol IV en bolos para control de frecuencia",
        "Anticoagular 3 semanas y luego cardiovertir",
        "Cardioversión eléctrica sincronizada"
      ],
      "correct": 3,
      "whyCorrect": "Toda taquiarritmia con inestabilidad hemodinámica (hipotensión, alteración de conciencia, dolor torácico isquémico o insuficiencia cardíaca aguda) se trata con cardioversión eléctrica sincronizada inmediata, sin importar el tiempo de evolución.",
      "pearl": "Inestable = electricidad. Estable = fármacos (control de frecuencia o de ritmo).",
      "trap": "Dar betabloqueador IV a una paciente hipotensa: empeora el choque.",
      "cita": [
        {
          "donde": "Sección 8.2, Cardioversión eléctrica",
          "texto": "Electrical cardioversion, given rapidity and efficacy, is the treatment of choice for patients with hemodynamic instability attributable to AF."
        }
      ],
      "verificado": "2026-12-10"
    },
    {
      "id": 23,
      "topic": "Toxicología · Organofosforados",
      "difficulty": "residencia",
      "src": "goldf",
      "vignette": "Agricultor de 40 años traído tras fumigar sin protección. Presenta <span class='hy'>miosis puntiforme, sialorrea, broncorrea, bradicardia</span>, diarrea y fasciculaciones. ¿Antídoto de primera línea?",
      "options": [
        "Atropina IV en dosis crecientes hasta secar las secreciones",
        "Naloxona IV en bolos hasta revertir la depresión respiratoria",
        "Flumazenil IV para revertir la sedación",
        "N-acetilcisteína IV en el esquema de 21 horas"
      ],
      "correct": 0,
      "whyCorrect": "El cuadro colinérgico (muscarínico + nicotínico) es típico de los organofosforados. La atropina revierte los efectos muscarínicos; su meta es secar las secreciones bronquiales, no la midriasis. La pralidoxima es un complemento para los efectos nicotínicos.",
      "pearl": "DUMBELS: Diarrea, Urination, Miosis, Bradicardia/Broncorrea, Emesis, Lagrimeo, Salivación.",
      "trap": "Usar la midriasis o la FC como meta de atropinización: el objetivo es secar los pulmones.",
      "estado": "pendiente",
      "tipo": "conducta"
    },
    {
      "id": 26,
      "topic": "Nefrología · Hiponatremia",
      "difficulty": "dificil",
      "src": "eu_hna",
      "vignette": "Mujer de 74 años con náuseas y somnolencia leve de 1 semana de evolución tras iniciar tiazida. <span class='hy'>Na⁺ 112 mEq/L</span>, sin convulsiones. Se inicia corrección. ¿Cuál es el límite de corrección en las primeras 24 h?",
      "options": [
        "Hasta normalizar el sodio (135 mEq/L) en 24 horas",
        "Al menos 20 mEq/L en 24 horas para evitar edema cerebral",
        "No importa la velocidad si la paciente está asintomática",
        "No más de 8–10 mEq/L en 24 horas"
      ],
      "correct": 3,
      "whyCorrect": "En la hiponatremia crónica (> 48 h), la corrección rápida causa el síndrome de desmielinización osmótica (mielinólisis pontina). El límite es de 8–10 mEq/L en 24 h; en pacientes de alto riesgo, 8 mEq/L.",
      "pearl": "Síntomas graves (convulsiones, coma): bolo de NaCl 3% para subir 4–6 mEq/L rápido, sin pasar el límite diario.",
      "trap": "Normalizar el sodio en un día porque la paciente se ve bien.",
      "estado": "pendiente",
      "tipo": "conducta"
    },
    {
      "id": "mi-c01",
      "tipo": "diagnostico",
      "topic": "Cardiología · Insuficiencia cardíaca",
      "difficulty": "residencia",
      "src": "esc_ic26",
      "vignette": "Hombre de 68 años con disnea de esfuerzo progresiva y edema maleolar. NT-proBNP 1.200 pg/mL. El ecocardiograma muestra <span class='hy'>FEVI 45 %</span>. ¿Cómo se clasifica su insuficiencia cardíaca?",
      "options": [
        "Insuficiencia cardíaca con fracción de eyección reducida",
        "Insuficiencia cardíaca con fracción de eyección levemente reducida",
        "Insuficiencia cardíaca con fracción de eyección preservada",
        "No es insuficiencia cardíaca porque la FEVI es mayor de 40 %"
      ],
      "correct": 0,
      "whyCorrect": "La guía ESC 2026 eliminó la categoría de fracción de eyección levemente reducida (antes FEVI 41–49 %) y amplió la IC con fracción de eyección reducida hasta una FEVI menor de 50 %. Con síntomas y FEVI de 45 %, es IC con FE reducida.",
      "pearl": "ESC 2026: IC con FE reducida = FEVI < 50 %; IC con FE preservada = FEVI ≥ 50 % con evidencia objetiva de alteración estructural o funcional. «IC descompensada» reemplaza a «IC aguda».",
      "trap": "Responder «levemente reducida» con la clasificación de 2021: en la guía vigente esa categoría ya no existe.",
      "cita": [
        {
          "donde": "Tabla 4: nuevos conceptos",
          "texto": "HFrEF has been expanded to include LVEF up to 50% · HFmrEF has been removed · HFpEF includes LVEF from 50% and above · Decompensated HF replaces acute HF"
        },
        {
          "donde": "Definición y clasificación de la IC",
          "texto": "(i) HFrEF: characterized by LVEF <50% and symptoms and/or signs of HF. (ii) HFpEF: characterized by LVEF ≥50% and symptoms and/or signs of HF and objective evidence of cardiac structural and/or functional abnormalities consistent with the presence of left ventricular (LV) diastolic dysfunction/raised LV filling pressures"
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: en la ESC 2026, la IC con FE reducida va hasta una FEVI menor de 50 %.",
        "No: la ESC 2026 eliminó la categoría levemente reducida.",
        "No: la FE preservada exige FEVI de 50 % o más.",
        "No: con síntomas y FEVI menor de 50 % es IC con FE reducida."
      ]
    },
    {
      "id": "mi-c02",
      "tipo": "datos",
      "topic": "Neumología · Neumonía adquirida en la comunidad",
      "difficulty": "residencia",
      "src": "nice_nm",
      "vignette": "Mujer de 72 años con fiebre, tos productiva y crepitantes en la base derecha; la radiografía muestra consolidación. Está <span class='hy'>orientada</span>, FR 24 rpm, PA 128/76 mmHg, <span class='hy'>urea en sangre 9 mmol/L</span>. Según NICE, ¿cuál es su CURB65 y qué se considera para el lugar de atención?",
      "options": [
        "CURB65 de 0: no requiere antibiótico, solo manejo sintomático en casa",
        "CURB65 de 1: alta con seguimiento en atención primaria en 48 horas",
        "CURB65 de 2: atención en el hospital o en casa con supervisión hospitalaria",
        "CURB65 de 3: hospitalización inmediata y valoración temprana por cuidados críticos"
      ],
      "correct": 2,
      "whyCorrect": "Suma 1 punto por urea mayor de 7 mmol/L y 1 por edad de 65 años o más: CURB65 de 2, riesgo intermedio (mortalidad del 3 al 15 %). NICE propone considerar hospitalización u opciones supervisadas como hospital en casa, siempre con juicio clínico.",
      "pearl": "NICE: antibiótico por 5 días en todos los niveles de gravedad. Gravedad moderada: amoxicilina, más claritromicina si se sospechan atípicos. Gravedad alta en el hospital: considerar un corticoide de 4 a 7 días.",
      "trap": "Calcular el CURB65 sin la edad: tener 65 años o más ya suma 1 punto.",
      "cita": [
        {
          "donde": "Recuadro 2: CURB65",
          "texto": "1 point for each of the following prognostic features: confusion (abbreviated Mental Test score 8 or less, or new disorientation in person, place or time) · raised blood urea nitrogen (over 7 mmol/litre) · raised respiratory rate (30 breaths per minute or more) · low blood pressure (diastolic 60 mmHg or less, or systolic less than 90 mmHg) · age 65 years or more. 0 or 1: low risk (less than 3% mortality risk) · 2: intermediate risk (3% to 15% mortality risk) · 3 to 5: high risk (more than 15% mortality risk)."
        },
        {
          "donde": "Recomendación 1.2.9 [2025]",
          "texto": "Consider: inpatient care for adults with a CURB65 score of 3 or more, with referral to critical care services if appropriate · one of the following options for adults with a CURB65 score of 2: virtual ward or SDEC unit or hospital at home service or inpatient care · discharge home, with referral to primary care-led services and safety netting advice for adults with a CURB65 score of 0 or 1."
        },
        {
          "donde": "Tabla 1: antibióticos en neumonía adquirida en la comunidad",
          "texto": "Moderate-severity disease: first-line oral antibiotics Amoxicillin: 500 mg three times a day (higher doses can be used; see the BNF) for 5 days With (if atypical pathogens suspected) Clarithromycin: 500 mg twice a day for 5 days"
        },
        {
          "donde": "Recomendación 1.8.1 [2025]",
          "texto": "For adults with high-severity community-acquired pneumonia in hospital, consider a corticosteroid, in addition to antibiotics, for 4 to 7 days or until discharge, if sooner."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: tiene urea mayor de 7 mmol/L y 65 años o más: CURB65 de 2.",
        "No: la edad de 65 años o más también suma: CURB65 de 2.",
        "Correcta: urea mayor de 7 y 65 años o más: CURB65 de 2, hospital o casa con supervisión hospitalaria.",
        "No: está orientada y su FR es de 24 (no de 30 o más): no llega a 3."
      ]
    },
    {
      "id": "mi-c03",
      "tipo": "conducta",
      "topic": "Neumología · NAC ambulatoria",
      "difficulty": "basica",
      "src": "acin_nac26",
      "vignette": "Hombre de 42 años, sin comorbilidades ni antibióticos en los últimos 90 días, con 3 días de tos productiva y fiebre. FC 104 lpm, <span class='hy'>FR 22 rpm</span>, PA 124/78 mmHg, <span class='hy'>SatO₂ 95 %</span> al aire ambiente, orientado. Crepitantes basales derechos y consolidación en la radiografía. <span class='hy'>CRB-65: 0</span>. ¿Conducta?",
      "options": [
        "Hospitalizar y dar ceftriaxona intravenosa por 7 días",
        "Levofloxacino 750 mg al día por vía oral durante 10 días",
        "Amoxicilina 1 g cada 8 horas oral, ambulatorio, por 5 días",
        "Ceftriaxona más claritromicina en sala general de hospitalización"
      ],
      "correct": 2,
      "whyCorrect": "Con CRB-65 de 0 a 1 el riesgo de muerte es bajo y se trata en casa, salvo hipoxemia o intolerancia a la vía oral. Sin factores de riesgo para SAMR ni Pseudomonas, la primera línea es oral: amoxicilina 1 g cada 8 horas (alternativas: claritromicina o doxiciclina). En la NAC no grave la duración es de 5 días en total, según la estabilidad clínica.",
      "pearl": "La saturación < 90 % es criterio de hospitalización aunque el CURB-65 sea bajo.",
      "trap": "Elegir una quinolona «por cobertura»: la guía colombiana pide evitarlas en NAC por resistencia y efectos adversos graves.",
      "cita": [
        {
          "donde": "Anexo, Tarjeta 1: CURB-65 y lugar de atención",
          "texto": "0-1 Bajo (< 1.5%) Ambulatorio (Considerar ingreso si hay hipoxemia o intolerancia oral) 2 Intermedio (9.2%) Hospitalización (Sala General o Estancia Corta) 3-5 Alto (22%) Hospitalización Urgente (Evaluar criterios de UCI)"
        },
        {
          "donde": "Anexo, Tarjeta 1: nota",
          "texto": "La saturación de oxígeno < 90% es criterio de hospitalización independiente del CURB-65."
        },
        {
          "donde": "Recomendación 11 (fuerte, moderada calidad)",
          "texto": "Recomendamos el uso de antibióticos orales como amoxicilina 1 g cada 8 horas, claritromicina 500 mg cada 12 horas (existen presentaciones que ofrecen la posibilidad de administrar 1g en una dosis única diaria), doxiciclina 100 mg cada 12 horas en pacientes adultos con diagnóstico de NAC que requieren manejo ambulatorio sin factores de riesgo para SAMR o P. aeruginosa."
        },
        {
          "donde": "Recomendación 17.1 (fuerte, moderada calidad)",
          "texto": "En pacientes adultos con diagnóstico de NAC no grave, recomendamos una duración de 5 días en total, teniendo en cuenta como criterio para la suspensión del tratamiento la estabilidad clínica."
        },
        {
          "donde": "Punto de buena práctica (pregunta 12)",
          "texto": "Evitar el uso de quinolonas en pacientes adultos con diagnóstico de NAC, debido a su impacto en la resistencia antimicrobiana y efectos adversos graves."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: con CRB-65 de 0 y sin hipoxemia se trata en casa por vía oral.",
        "No: la guía colombiana pide evitar las quinolonas en la NAC.",
        "Correcta: CRB-65 de 0: amoxicilina 1 g cada 8 horas, en casa, por 5 días.",
        "No: con CRB-65 de 0, sin hipoxemia ni intolerancia oral, se trata en casa."
      ]
    },
    {
      "id": "mi-c04",
      "tipo": "conducta",
      "topic": "Neumología · NAC hospitalizada",
      "difficulty": "residencia",
      "src": "acin_nac26",
      "vignette": "Mujer de 74 años con hipertensión, 4 días de fiebre y tos, ahora <span class='hy'>confusa</span>. FR 24 rpm, PA 112/70 mmHg, SatO₂ 93 %. Infiltrado en el lóbulo inferior izquierdo. <span class='hy'>CURB-65: 2</span>. Sin hospitalizaciones, antibióticos recientes ni cultivos previos con SAMR o Pseudomonas, y sin criterios de UCI. ¿Tratamiento empírico?",
      "options": [
        "Piperacilina-tazobactam más vancomicina por posible germen resistente",
        "Moxifloxacino intravenoso como monoterapia de amplio espectro",
        "Ceftriaxona sola, ajustada luego según cultivos",
        "Amoxicilina oral y control en 48 horas en casa"
      ],
      "correct": 2,
      "whyCorrect": "CURB-65 de 2 indica hospitalización en sala general. Sin gravedad y sin factores de riesgo para SAMR o P. aeruginosa, la guía recomienda un betalactámico en monoterapia (ampicilina/sulbactam o ceftriaxona) y ajustar con los resultados microbiológicos. El macrólido se agrega si una prueba molecular identifica un germen atípico o si la evolución es tórpida a las 48–72 horas.",
      "pearl": "En sala general sin gravedad, el macrólido no va de rutina: se agrega ante evolución tórpida a las 48–72 horas o un atípico identificado. Ojo con el CURB-65 de 2: la guía colombiana indica sala general; NICE contempla también la atención en casa con supervisión hospitalaria. En el examen, responde según la guía que te pregunten.",
      "trap": "Cubrir SAMR y Pseudomonas «por si acaso»: sin factores de riesgo no se da cobertura empírica para SAMR.",
      "cita": [
        {
          "donde": "Anexo, Tarjeta 1: CURB-65 y lugar de atención",
          "texto": "0-1 Bajo (< 1.5%) Ambulatorio (Considerar ingreso si hay hipoxemia o intolerancia oral) 2 Intermedio (9.2%) Hospitalización (Sala General o Estancia Corta) 3-5 Alto (22%) Hospitalización Urgente (Evaluar criterios de UCI)"
        },
        {
          "donde": "Recomendación 12.1 (fuerte, moderada calidad)",
          "texto": "Recomendamos la terapia empírica con un betalactámico como ampicilina/sulbactam o ceftriaxona en monoterapia en pacientes adultos con diagnóstico de NAC que requieren manejo intrahospitalario sin criterios de gravedad y sin factores de riesgo para SAMR o P. aeruginosa"
        },
        {
          "donde": "Punto de buena práctica (pregunta 12)",
          "texto": "En los pacientes con evolución clínica tórpida a las 48 a 72 horas de iniciado el tratamiento antibiótico se recomienda adicionar terapia empírica con macrólido"
        },
        {
          "donde": "Punto de buena práctica (pregunta 14)",
          "texto": "No dar cubrimiento de manera empírica para SAMR en pacientes sin factores de riesgo."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: sin factores de riesgo no se cubren empíricamente SAMR ni Pseudomonas.",
        "No: sin gravedad ni factores de riesgo, la guía indica un betalactámico en monoterapia.",
        "Correcta: sala general sin gravedad ni riesgo de SAMR o Pseudomonas: betalactámico en monoterapia.",
        "No: según la guía colombiana, un CURB-65 de 2 indica hospitalización en sala general."
      ]
    },
    {
      "id": "mi-c05",
      "tipo": "conducta",
      "topic": "Neumología · NAC grave",
      "difficulty": "dificil",
      "src": "acin_nac26",
      "vignette": "Hombre de 63 años con NAC: <span class='hy'>FR 34 rpm</span>, <span class='hy'>PaO₂/FiO₂ 220</span>, <span class='hy'>infiltrados multilobares</span>, confusión y BUN 28 mg/dL. PA 100/62 mmHg sin vasopresores. Sin factores de riesgo para SAMR ni Pseudomonas. Ingresa a la UCI. ¿Esquema antibiótico empírico?",
      "options": [
        "Ceftriaxona en monoterapia ajustada a la gravedad",
        "Levofloxacino en monoterapia a dosis de 750 mg al día",
        "Meropenem más vancomicina para cubrir gérmenes resistentes en UCI",
        "Ceftriaxona (o ampicilina/sulbactam) más claritromicina"
      ],
      "correct": 3,
      "whyCorrect": "Tiene 5 criterios menores de gravedad (FR ≥ 30, PaO₂/FiO₂ ≤ 250, infiltrados multilobares, confusión y BUN ≥ 20): con ≥ 3 menores se indica UCI. En NAC grave sin riesgo de SAMR o Pseudomonas, la guía recomienda un betalactámico más claritromicina, con hemocultivos tomados antes del antibiótico. En NAC grave se sugieren corticosteroides (hidrocortisona 200 mg IV al día por 7 días).",
      "pearl": "Hidrocortisona en NAC grave: 200 mg IV al día por 7 días; se puede suspender el día 7 sin retiro progresivo.",
      "trap": "Usar corticoides si la NAC es por influenza: ahí la guía sugiere no usarlos.",
      "cita": [
        {
          "donde": "Anexo, Tarjeta 2: ingreso a UCI (IDSA/ATS modificados)",
          "texto": "Se recomienda ingreso a UCI si cumple 1 Criterio Mayor o ≥ 3 Criterios Menores."
        },
        {
          "donde": "Anexo, Tarjeta 2: criterios menores",
          "texto": "Frecuencia respiratoria ≥ 30 rpm PaO2/FiO2 ≤ 250 Infiltrados multilobares Confusión / Desorientación Uremia (BUN ≥ 20 mg/dL)"
        },
        {
          "donde": "Recomendación 13 (fuerte, moderada calidad)",
          "texto": "Recomendamos la terapia con un betalactámico como ampicilina/sulbactam o ceftriaxona en combinación con claritromicina en adultos con diagnóstico de NAC grave."
        },
        {
          "donde": "Recomendación 5.3 (fuerte, baja calidad)",
          "texto": "Recomendamos en pacientes con diagnóstico de NAC grave tomar hemocultivos previos al inicio de antibióticos."
        },
        {
          "donde": "Recomendación 18.2 (débil, moderada calidad)",
          "texto": "En pacientes adultos con diagnóstico de NAC grave sugerimos la utilización de corticosteroides."
        },
        {
          "donde": "Punto de buena práctica (pregunta 18)",
          "texto": "En pacientes adultos con diagnóstico de NAC grave puede utilizarse hidrocortisona 200 mg intravenosos al día por un lapso de siete días."
        },
        {
          "donde": "Recomendación 18.4 (débil, baja calidad)",
          "texto": "Sugerimos la no utilización de corticosteroides en pacientes adultos con diagnóstico de NAC por influenza."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: en la NAC grave el betalactámico va con claritromicina.",
        "No: en la NAC grave se recomienda un betalactámico más claritromicina.",
        "No: sin riesgo de SAMR o Pseudomonas no se cubren gérmenes resistentes.",
        "Correcta: NAC grave sin riesgo de SAMR o Pseudomonas: betalactámico más claritromicina."
      ]
    },
    {
      "id": "mi-c06",
      "tipo": "conducta",
      "topic": "Neumología · NAC e influenza",
      "difficulty": "residencia",
      "src": "acin_nac26",
      "vignette": "Mujer de 58 años hospitalizada por NAC no grave, con ceftriaxona. Lleva <span class='hy'>5 días de síntomas</span> y la PCR para <span class='hy'>influenza A es positiva</span>. Está estable. ¿Qué conducta agregas?",
      "options": [
        "Iniciar oseltamivir aunque hayan pasado más de 48 horas de síntomas",
        "No dar antiviral: ya pasó la ventana de 48 horas",
        "Suspender la ceftriaxona porque la causa es viral",
        "Agregar metilprednisolona para reducir la inflamación"
      ],
      "correct": 0,
      "whyCorrect": "En NAC con influenza confirmada, la guía recomienda antiviral (oseltamivir) independientemente del tiempo de evolución. En el paciente hospitalizado con virus positivo se mantienen los antibióticos empíricos por la alta probabilidad de coinfección bacteriana.",
      "pearl": "En NAC por influenza no se sugieren corticosteroides.",
      "trap": "Aplicar la «regla de las 48 horas» y no dar oseltamivir en la neumonía con influenza.",
      "cita": [
        {
          "donde": "Recomendación 20 (fuerte, moderada calidad)",
          "texto": "Recomendamos iniciar tratamiento antiviral, como oseltamivir, en pacientes adultos con diagnóstico de NAC con prueba positiva para influenza, independientemente del tiempo de evolución."
        },
        {
          "donde": "Recomendación 21.3 (débil, muy baja calidad)",
          "texto": "Sugerimos prescribir antibióticos empíricos en adultos hospitalizados con diagnóstico de NAC grave y no grave, y prueba positiva para virus respiratorio (excepto COVID-19), ante la alta probabilidad de coinfección bacteriana-viral."
        },
        {
          "donde": "Recomendación 18.4 (débil, baja calidad)",
          "texto": "Sugerimos la no utilización de corticosteroides en pacientes adultos con diagnóstico de NAC por influenza."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: en la NAC con influenza se da oseltamivir, sin importar el tiempo de evolución.",
        "No: en la NAC con influenza el antiviral se da independientemente del tiempo de evolución.",
        "No: en el hospitalizado con virus positivo se mantiene el antibiótico por la probable coinfección bacteriana.",
        "No: en la NAC por influenza no se sugieren corticosteroides."
      ]
    },
    {
      "id": "mi-c07",
      "tipo": "datos",
      "qtype": "directa",
      "topic": "Neumología · NAC: duración del antibiótico",
      "difficulty": "basica",
      "src": "acin_nac26",
      "vignette": "¿Cuánto debe durar el antibiótico en un adulto con NAC no grave que mejora y está clínicamente estable?",
      "options": [
        "3 días en total",
        "5 días en total",
        "7 días en total",
        "10 días en total"
      ],
      "correct": 1,
      "whyCorrect": "En NAC no grave se recomiendan 5 días en total, con la estabilidad clínica como criterio para suspender. En la NAC grave, la duración depende de la evolución, la microbiología y los biomarcadores.",
      "pearl": "La procalcitonina sola no decide el inicio del antibiótico, pero con la evolución clínica ayuda a acortarlo.",
      "trap": "Completar 7 a 10 días «por costumbre» en un paciente estable.",
      "cita": [
        {
          "donde": "Recomendación 17.1 (fuerte, moderada calidad)",
          "texto": "En pacientes adultos con diagnóstico de NAC no grave, recomendamos una duración de 5 días en total, teniendo en cuenta como criterio para la suspensión del tratamiento la estabilidad clínica."
        },
        {
          "donde": "Recomendaciones 9.1 y 9.2",
          "texto": "Recomendamos no usar procalcitonina sérica como criterio aislado para decidir el inicio de antibióticos en pacientes adultos con diagnóstico de NAC. · Sugerimos usar procalcitonina y la evolución clínica para reducir la duración del tratamiento antibiótico en pacientes adultos con diagnóstico de NAC."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: en la NAC no grave se recomiendan 5 días en total.",
        "Correcta: 5 días en total, con la estabilidad clínica como criterio para suspender.",
        "No: en un paciente estable con NAC no grave son 5 días en total.",
        "No: completar 10 días «por costumbre» no es lo recomendado; son 5 días."
      ]
    },
    {
      "id": "mi-c08",
      "tipo": "datos",
      "qtype": "directa",
      "topic": "Neumología · NAC con derrame",
      "difficulty": "residencia",
      "src": "acin_nac26",
      "vignette": "En un adulto con NAC y derrame pleural, ¿a partir de qué tamaño en imágenes se sugiere toracocentesis diagnóstica temprana?",
      "options": [
        "≥ 5 mm",
        "≥ 20 mm",
        "≥ 10 mm",
        "Solo si ocupa más de un tercio del hemitórax"
      ],
      "correct": 2,
      "whyCorrect": "Con derrame moderado o grande (≥ 10 mm en imágenes) se sugiere toracocentesis diagnóstica temprana para clasificarlo en no complicado o complicado/empiema y decidir el drenaje a tiempo.",
      "pearl": "La TC de tórax no se usa de rutina para confirmar la NAC; se reserva para casos con radiografía negativa o dudosa y alta sospecha.",
      "trap": "Esperar a que el derrame crezca o a que falle el antibiótico para puncionar.",
      "cita": [
        {
          "donde": "Recomendación 8 (débil, baja calidad)",
          "texto": "Sugerimos realizar toracocentesis diagnostica temprana en pacientes adultos con diagnóstico de NAC con derrame moderado/grande ≥10 mm en imágenes con el fin de clasificar el derrame en no complicado vs. complicado/empiema y decidir drenaje oportuno."
        },
        {
          "donde": "Recomendación 3.1 (fuerte, moderada calidad)",
          "texto": "Recomendamos no usar la tomografía computarizada de tórax de rutina para confirmar el diagnóstico de NAC."
        },
        {
          "donde": "Recomendación 3.2 (débil, baja calidad)",
          "texto": "Sugerimos reservar el uso de la TC para situaciones específicas, cuando la radiografía es negativa o equívoca, pero persiste una alta sospecha clínica de NAC"
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: el umbral es de 10 mm o más en imágenes.",
        "No: no se espera a 20 mm; desde 10 mm se sugiere la toracocentesis temprana.",
        "Correcta: derrame de 10 mm o más en imágenes: toracocentesis diagnóstica temprana.",
        "No: no se espera a que crezca; desde 10 mm se sugiere puncionar."
      ]
    },
    {
      "id": "mi-c09",
      "tipo": "critica",
      "qtype": "critica",
      "topic": "Nefrología · Lectura crítica: CONFIDENCE",
      "difficulty": "dificil",
      "src": "confidence",
      "vignette": "El ensayo CONFIDENCE aleatorizó (1:1:1) a adultos con ERC, albuminuria y diabetes tipo 2, ya con IECA o ARA II, a finerenona, empagliflozina o ambas. El desenlace primario fue el <span class='hy'>cambio de la relación albúmina/creatinina urinaria a 180 días</span>. La combinación la redujo 29 % más que la finerenona y 32 % más que la empagliflozina (p menor de 0,001). ¿Cuál es la principal limitación para la práctica?",
      "options": [
        "No fue aleatorizado, así que hay riesgo de confusión",
        "El resultado no fue estadísticamente significativo",
        "No tuvo un grupo de comparación activo frente a la combinación de los dos fármacos",
        "Mide la albuminuria a 180 días, no la falla renal ni los eventos"
      ],
      "correct": 3,
      "whyCorrect": "Fue aleatorizado, doble ciego y con comparadores activos, y el resultado fue significativo. Pero la albuminuria es un desenlace sustituto, y los autores reconocen que el seguimiento no alcanzó para medir eventos cardiovasculares ni progresión clínica de la enfermedad renal.",
      "pearl": "Un desenlace sustituto (albuminuria) sugiere beneficio; un desenlace clínico (diálisis, muerte, eventos CV) lo demuestra.",
      "trap": "Leer «29 % menos albuminuria» como «29 % menos pacientes en diálisis».",
      "cita": [
        {
          "donde": "Resumen, métodos",
          "texto": "We randomly assigned participants with chronic kidney disease (estimated glomerular filtration rate [eGFR], 30 to 90 ml per minute per 1.73 m2 of body-surface area), albuminuria (a urinary albumin-to-creatinine ratio of 100 to ≤5000 [with albumin measured in milligrams and creatinine measured in grams]), and type 2 diabetes, who were already taking a renin–angiotensin system inhibitor, in a 1:1:1 ratio"
        },
        {
          "donde": "Métodos, diseño",
          "texto": "was a double-blind, randomized, active-controlled trial of finerenone alone, empagliflozin alone, or the combination of the two therapies"
        },
        {
          "donde": "Resumen, métodos",
          "texto": "The primary outcome was the relative change in the log-transformed mean urinary albumin-to-creatinine ratio from baseline to 180 days."
        },
        {
          "donde": "Resumen, resultados",
          "texto": "At day 180, the reduction in the urinary albumin-to-creatinine ratio with combination therapy was 29% greater than that with finerenone alone (least-squares mean ratio of the difference in the change from baseline, 0.71; 95% confidence interval [CI], 0.61 to 0.82; P<0.001) and 32% greater than that with empagliflozin alone (least-squares mean ratio of the difference in the change from baseline, 0.68; 95% CI, 0.59 to 0.79; P<0.001)."
        },
        {
          "donde": "Discusión, limitaciones",
          "texto": "The trial used a surrogate end point, and we did not follow the participants long enough to adequately measure differences among groups in cardiovascular outcomes or clinical kidney disease progression."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: fue aleatorizado (1:1:1) y doble ciego.",
        "No: el resultado fue significativo (p menor de 0,001).",
        "No: tuvo comparadores activos: cada fármaco solo frente a la combinación.",
        "Correcta: la albuminuria es un desenlace sustituto; no se midieron eventos cardiovasculares ni progresión clínica de la enfermedad renal."
      ]
    },
    {
      "id": "mi-c10",
      "tipo": "critica",
      "qtype": "critica",
      "topic": "Nefrología · Lectura crítica: interpretar el resultado",
      "difficulty": "dificil",
      "src": "confidence",
      "vignette": "En CONFIDENCE, la combinación de finerenona y empagliflozina frente a finerenona sola tuvo una <span class='hy'>razón de 0,71 (IC 95 % 0,61 a 0,82)</span> en el cambio de la relación albúmina/creatinina urinaria a 180 días. ¿Cómo se interpreta?",
      "options": [
        "Redujo la albuminuria 29 % más que la finerenona y es significativo",
        "La combinación redujo un 29 % la progresión a diálisis en el seguimiento",
        "El intervalo incluye 0, así que la diferencia no es estadísticamente significativa",
        "La combinación redujo la albuminuria en 0,71 mg/g en términos absolutos"
      ],
      "correct": 0,
      "whyCorrect": "Una razón de 0,71 significa que el cambio con la combinación fue 29 % mayor (1 − 0,71). En una razón, el valor nulo es 1: como el IC 95 % (0,61 a 0,82) no incluye 1, la diferencia es estadísticamente significativa. Es un desenlace sustituto, no de diálisis.",
      "pearl": "En razones (RR, OR, HR, razón de medias) el valor nulo es 1; en diferencias, es 0.",
      "trap": "Buscar el 0 en el intervalo de una razón, o leer la razón como una diferencia absoluta.",
      "cita": [
        {
          "donde": "Resumen, métodos",
          "texto": "The primary outcome was the relative change in the log-transformed mean urinary albumin-to-creatinine ratio from baseline to 180 days."
        },
        {
          "donde": "Resumen, resultados",
          "texto": "At day 180, the reduction in the urinary albumin-to-creatinine ratio with combination therapy was 29% greater than that with finerenone alone (least-squares mean ratio of the difference in the change from baseline, 0.71; 95% confidence interval [CI], 0.61 to 0.82; P<0.001) and 32% greater than that with empagliflozin alone (least-squares mean ratio of the difference in the change from baseline, 0.68; 95% CI, 0.59 to 0.79; P<0.001)."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: 1 − 0,71 = reducción 29 % mayor, y el IC 95 % no incluye 1: es significativo.",
        "No: el desenlace fue la albuminuria, un sustituto; no midió diálisis.",
        "No: en una razón el valor nulo es 1, no 0, y el intervalo no incluye 1.",
        "No: 0,71 es una razón, no una diferencia absoluta."
      ]
    },
    {
      "id": "mi-c11",
      "tipo": "diagnostico",
      "topic": "Neumología · TEP: dímero D ajustado por edad",
      "difficulty": "residencia",
      "src": "tep26",
      "vignette": "Mujer de <span class='hy'>82 años</span> con disnea de 2 días. FC 96 lpm, SatO₂ 94 %, sin signos de trombosis venosa. La probabilidad clínica de TEP es <span class='hy'>baja a intermedia (menor de 50 %)</span>. <span class='hy'>Dímero D 650 μg/L</span> (FEU). ¿Cuál es el siguiente paso diagnóstico?",
      "options": [
        "AngioTC de tórax, porque el dímero D supera el umbral habitual de 500 μg/L",
        "Ecocardiograma para confirmar o descartar el TEP con certeza",
        "Gammagrafía de ventilación/perfusión para no exponerla al contraste",
        "Ninguno: está bajo su umbral por edad (820 μg/L); se descarta el TEP"
      ],
      "correct": 3,
      "whyCorrect": "Con probabilidad clínica baja o intermedia (< 50 %), un dímero D por debajo del umbral ajustado por edad (edad × 10 μg/L desde los 50 años; aquí 820) excluye el TEP y la necesidad de imágenes. En ADJUST-PE, en mayores de 75 años, el umbral ajustado aumentó los pacientes en quienes se descartó el TEP de 6,4 % a 29,7 %, sin falsos negativos adicionales.",
      "pearl": "Umbral ajustado = edad × 10 μg/L (desde los 50 años). A los 82 años: 820 μg/L.",
      "trap": "Usar el corte fijo de 500 μg/L en un anciano: casi todos dan «positivo» y se piden angioTC innecesarias.",
      "cita": [
        {
          "donde": "Evaluación clínica, recomendación 2 (2a, B-R)",
          "texto": "In adult patients undergoing evaluation for PE and who have a low or intermediate clinical probability of PE (<50%) by risk assessment, an age-adjusted D-dimer value below the threshold (age × 10 μg/L for fibrinogen equivalent units assays) effectively excludes PE and the need for imaging."
        },
        {
          "donde": "ADJUST-PE · Resumen, objetivo",
          "texto": "To prospectively validate whether an age-adjusted D-dimer cutoff, defined as age × 10 in patients 50 years or older, is associated with an increased diagnostic yield of D-dimer in elderly patients with suspected PE."
        },
        {
          "donde": "ADJUST-PE · Resumen, resultados",
          "texto": "Among the 766 patients 75 years or older, of whom 673 had a nonhigh clinical probability, using the age-adjusted cutoff instead of the 500 μg/L cutoff increased the proportion of patients in whom PE could be excluded on the basis of D-dimer from 43 of 673 patients (6.4% [95% CI, 4.8%-8.5%) to 200 of 673 patients (29.7% [95% CI, 26.4%-33.3%), without any additional false-negative findings."
        },
        {
          "donde": "ADJUST-PE · Resumen, resultados",
          "texto": "The 3-month failure rate in patients with a D-dimer level higher than 500 μg/L but below the age-adjusted cutoff was 1 of 331 patients (0.3% [95% CI, 0.1%-1.7%])."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: a los 82 años el umbral ajustado es 820 μg/L; 650 está por debajo.",
        "No: un dímero D bajo el umbral ajustado ya excluye el TEP sin más estudios.",
        "No: con el dímero D bajo el umbral ajustado no se necesitan imágenes.",
        "Correcta: edad × 10 = 820 μg/L; con 650 y probabilidad menor de 50 %, se descarta el TEP."
      ]
    },
    {
      "id": "mi-c12",
      "tipo": "diagnostico",
      "topic": "Neumología · TEP: algoritmo YEARS",
      "difficulty": "residencia",
      "src": "tep26",
      "vignette": "Hombre de 45 años con dolor torácico pleurítico. <span class='hy'>Sin signos de trombosis venosa profunda, sin hemoptisis</span>, y el TEP <span class='hy'>no es el diagnóstico más probable</span>. <span class='hy'>Dímero D 800 μg/L</span>. Según el algoritmo YEARS, ¿cuál es la conducta diagnóstica?",
      "options": [
        "AngioTC de tórax, porque el dímero D supera el umbral de 500 μg/L",
        "Gammagrafía de ventilación/perfusión como primera imagen",
        "Sin imágenes: sin criterios YEARS el umbral es 1000 μg/L",
        "Ultrasonido venoso de miembros inferiores antes de cualquier otra imagen"
      ],
      "correct": 2,
      "whyCorrect": "El algoritmo YEARS usa 3 criterios: signos de TVP, hemoptisis y TEP como diagnóstico más probable. Sin ninguno, el umbral del dímero D es 1000 μg/L; con 1 o más, es 500 μg/L. Con 800 μg/L y ningún criterio, no necesita imágenes para descartar el TEP.",
      "pearl": "YEARS: 0 criterios → umbral 1000 μg/L; ≥ 1 criterio → 500 μg/L.",
      "trap": "Aplicar siempre el corte de 500 μg/L sin mirar cuántos criterios YEARS tiene el paciente.",
      "cita": [
        {
          "donde": "Evaluación clínica, recomendación 3 (2a, B-R)",
          "texto": "In adult patients with suspected PE, the YEARS algorithm* can be useful to identify which patients do not need imaging to rule out a PE."
        },
        {
          "donde": "Evaluación clínica, nota del algoritmo YEARS",
          "texto": "YEARS algorithm: A D-dimer threshold of 500 μg/L in patients who have ≥1 of the following: 1) clinical signs of DVT; 2) hemoptysis; and/or 3) PE as the most likely diagnosis. A D-dimer threshold of 1000 μg/L is used for patients who have no YEARS criteria."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: sin criterios YEARS el umbral es de 1000 μg/L, no de 500.",
        "No: con 800 μg/L y ningún criterio YEARS no necesita imágenes.",
        "Correcta: sin criterios YEARS el umbral es de 1000 μg/L; con 800 no necesita imágenes.",
        "No: con 800 μg/L y ningún criterio YEARS no necesita imágenes."
      ]
    },
    {
      "id": "mi-c13",
      "tipo": "diagnostico",
      "topic": "Neumología · TEP: alta probabilidad",
      "difficulty": "basica",
      "src": "tep26",
      "vignette": "Hombre de 60 años en el día 5 de una cirugía de cadera, con disnea súbita, <span class='hy'>pierna derecha edematosa y dolorosa</span>, FC 118 lpm y SatO₂ 89 %. PA 118/74 mmHg. La probabilidad clínica de TEP es <span class='hy'>alta (mayor de 50 %)</span>. ¿Cuál es el estudio diagnóstico indicado?",
      "options": [
        "Dímero D primero y decidir según el resultado",
        "Ecocardiograma transtorácico",
        "Ultrasonido venoso de miembros inferiores como única prueba",
        "AngioTC de tórax"
      ],
      "correct": 3,
      "whyCorrect": "Con probabilidad clínica alta (> 50 %) se indica imagen para confirmar o descartar el TEP; el dímero D se usa para excluir en probabilidad baja o intermedia. La angioTC es la imagen recomendada sobre la gammagrafía V/Q.",
      "pearl": "El ecocardiograma no confirma ni descarta el TEP: sirve para valorar el ventrículo derecho cuando el TEP ya está confirmado.",
      "trap": "Pedir dímero D en alta probabilidad: un resultado negativo no basta para descartar y retrasa el diagnóstico.",
      "cita": [
        {
          "donde": "Pruebas diagnósticas, recomendación 1 (1, A)",
          "texto": "In patients presenting with symptoms and signs suggestive of acute PE, imaging is recommended for those who are deemed high probability (>50% probability of PE) by a validated clinic risk prediction score or an elevated D-dimer level in order to confirm or exclude PE."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 3 (1, B-R)",
          "texto": "In patients undergoing imaging evaluation, a CTPA is recommended in preference to a V/Q scan to confirm the diagnosis of acute PE."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 9 (3: sin beneficio, B-NR)",
          "texto": "In patients with suspected acute PE, an echocardiogram is not recommended to confirm or refute the diagnosis of PE."
        },
        {
          "donde": "Pruebas diagnósticas, sinopsis",
          "texto": "Echocardiography is an inadequate test for the diagnosis of PE but is important in the assessment of RV function for symptomatic patients with confirmed acute PE."
        },
        {
          "donde": "Evaluación clínica, recomendación 2 (2a, B-R)",
          "texto": "In adult patients undergoing evaluation for PE and who have a low or intermediate clinical probability of PE (<50%) by risk assessment, an age-adjusted D-dimer value below the threshold (age × 10 μg/L for fibrinogen equivalent units assays) effectively excludes PE and the need for imaging."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: en alta probabilidad un dímero D negativo no basta para descartar y retrasa el diagnóstico.",
        "No: el ecocardiograma no confirma ni descarta el TEP.",
        "No: con probabilidad alta la imagen recomendada es la angioTC.",
        "Correcta: probabilidad alta: imagen, y la angioTC se prefiere sobre la gammagrafía V/Q."
      ]
    },
    {
      "id": "mi-c14",
      "tipo": "diagnostico",
      "topic": "Neumología · TEP sin angioTC posible",
      "difficulty": "residencia",
      "src": "tep26",
      "vignette": "Mujer de 54 años con <span class='hy'>anafilaxia previa al contraste yodado</span>, sospecha de TEP, estable, y dímero D elevado. No se le puede hacer angioTC. ¿Cuál es el estudio diagnóstico de elección?",
      "options": [
        "Gammagrafía de ventilación/perfusión, idealmente con SPECT",
        "AngioRM con contraste",
        "Ecocardiograma transtorácico",
        "Ultrasonido venoso: si es normal, se descarta el TEP"
      ],
      "correct": 0,
      "whyCorrect": "Si no se puede hacer angioTC, es razonable la gammagrafía V/Q antes que la angioRM, por su mejor rendimiento diagnóstico; y la V/Q SPECT es preferible a la planar. El ecocardiograma no sirve para confirmar ni descartar el TEP.",
      "pearl": "Una gammagrafía V/Q de alta probabilidad basta para diagnosticar TEP, igual que una angioTC positiva.",
      "trap": "Elegir la angioRM porque «no usa yodo»: rinde menos que la V/Q para el diagnóstico.",
      "cita": [
        {
          "donde": "Pruebas diagnósticas, recomendación 6 (2a, B-R)",
          "texto": "In patients with suspected acute PE who cannot undergo a CTPA, it is reasonable to perform a V/Q scan in preference to contrast-enhanced magnetic resonance angiography (MRA) to improve the diagnostic yield."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 5 (2a, B-R)",
          "texto": "In patients undergoing evaluation for PE, V/Q single-photon emission computed tomography (SPECT) is reasonable in preference to a planar V/Q scan as a diagnostic study."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 9 (3: sin beneficio, B-NR)",
          "texto": "In patients with suspected acute PE, an echocardiogram is not recommended to confirm or refute the diagnosis of PE."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 2 (1, A)",
          "texto": "In patients undergoing imaging evaluation for suspected PE, a positive CTPA or high probability ventilation/perfusion (V/Q) scan is sufficient to diagnose PE."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: sin angioTC, gammagrafía V/Q antes que angioRM, y mejor con SPECT que planar.",
        "No: la gammagrafía V/Q rinde más que la angioRM para el diagnóstico.",
        "No: el ecocardiograma no confirma ni descarta el TEP.",
        "No: si no se puede hacer angioTC, el estudio indicado es la gammagrafía V/Q."
      ]
    },
    {
      "id": "mi-c15",
      "tipo": "diagnostico",
      "topic": "Neumología · TEP en el embarazo",
      "difficulty": "dificil",
      "src": "tep26",
      "vignette": "Gestante de 28 semanas con disnea y taquicardia. Tiene <span class='hy'>criterios YEARS que sugieren TEP</span> y la <span class='hy'>radiografía de tórax es normal</span>. Requiere imagen. ¿Cuál es el estudio diagnóstico razonable?",
      "options": [
        "No hacer imágenes por el riesgo fetal y anticoagular empíricamente",
        "Gammagrafía de perfusión de dosis baja como primera imagen",
        "AngioTC de tórax de baja dosis de radiación",
        "Ecocardiograma para confirmar el diagnóstico"
      ],
      "correct": 2,
      "whyCorrect": "En la gestante sintomática con criterios YEARS sugestivos de TEP y radiografía normal, es razonable la angioTC de baja dosis de radiación sobre la gammagrafía de perfusión de dosis baja. Para decidir si necesita imágenes se pueden usar los criterios YEARS adaptados al embarazo.",
      "pearl": "El TEP causa hasta el 11 % de las muertes relacionadas con el embarazo en Estados Unidos.",
      "trap": "Evitar toda imagen por miedo a la radiación y dejar sin diagnóstico una causa principal de muerte materna.",
      "cita": [
        {
          "donde": "Pruebas diagnósticas, recomendación 4 (2a, B-NR)",
          "texto": "In pregnant patients presenting with symptoms, YEARS criteria suggestive of acute PE, and a normal chest x-ray, imaging evaluation with lowradiation dose CTPA is reasonable over low-dose perfusion scintigraphy."
        },
        {
          "donde": "Evaluación clínica, recomendación 4 (2b, B-NR)",
          "texto": "In pregnant adults, it may be reasonable to use pregnancy-adapted YEARS criteria to identify patients who do not need imaging for PE."
        },
        {
          "donde": "Pruebas diagnósticas, texto de apoyo",
          "texto": "Pregnancy is an acquired and independent risk factor for VTE, and PE accounts for up to 11% of pregnancy-related deaths in the United States."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: el TEP es una causa importante de muerte materna; no se deja sin diagnóstico.",
        "No: es razonable la angioTC de baja dosis antes que la gammagrafía de perfusión.",
        "Correcta: con criterios YEARS sugestivos y radiografía normal, angioTC de baja dosis.",
        "No: necesita imagen pulmonar: angioTC de baja dosis."
      ]
    },
    {
      "id": "mi-c16",
      "tipo": "datos",
      "qtype": "directa",
      "topic": "Cardiología · PRECISE-DAPT",
      "difficulty": "residencia",
      "src": "precise_dapt",
      "vignette": "Con el puntaje PRECISE-DAPT (edad, depuración de creatinina, hemoglobina, leucocitos y sangrado espontáneo previo), ¿desde qué valor se considera alto riesgo de sangrado, en el que la doble antiagregación larga aumenta el sangrado?",
      "options": [
        "≥ 10",
        "≥ 25",
        "≥ 40",
        "≥ 50"
      ],
      "correct": 1,
      "whyCorrect": "Con PRECISE-DAPT ≥ 25 (alto riesgo de sangrado), la doble antiagregación larga aumentó el sangrado sin beneficio isquémico significativo; en riesgo menor no aumentó el sangrado y sí dio beneficio isquémico. Por eso, con ≥ 25 se puede considerar una doble antiagregación más corta (< 12 meses).",
      "pearl": "Los 5 ítems de PRECISE-DAPT: edad, depuración de creatinina, hemoglobina, leucocitos y sangrado espontáneo previo.",
      "trap": "Dar 12 o más meses de doble antiagregación a todos por igual, sin estimar el riesgo de sangrado.",
      "cita": [
        {
          "donde": "Resumen, hallazgos",
          "texto": "The PRECISE-DAPT score (age, creatinine clearance, haemoglobin, white-blood-cell count, and previous spontaneous bleeding) showed a c-index for out-of-hospital TIMI major or minor bleeding of 0·73 (95% CI 0·61–0·85) in the derivation cohort"
        },
        {
          "donde": "Resumen, hallazgos",
          "texto": "A longer DAPT duration significantly increased bleeding in patients at high risk (score ≥25), but not in those with lower risk profiles (pinteraction=0·007), and exerted a significant ischaemic benefit only in this latter group."
        },
        {
          "donde": "Discusión",
          "texto": "PRECISE-DAPT score showed potential to identify patients at high bleeding risk (score ≥25) who might benefit from a shortened (ie, <12 months) DAPT duration."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: el alto riesgo de sangrado empieza en 25.",
        "Correcta: con 25 o más, la doble antiagregación larga aumenta el sangrado sin beneficio isquémico.",
        "No: el corte de alto riesgo es 25, no 40.",
        "No: el corte de alto riesgo es 25, no 50."
      ]
    },
    {
      "id": "mi-c17",
      "tipo": "conducta",
      "topic": "Cardiología · Prasugrel: a quién no",
      "difficulty": "residencia",
      "src": "triton",
      "vignette": "Hombre de 66 años, 78 kg, con IAM sin elevación del ST y angioplastia programada. Tuvo un <span class='hy'>ataque isquémico transitorio hace 2 años</span>. ¿Qué inhibidor P2Y12 no debe usarse por este antecedente?",
      "options": [
        "Clopidogrel",
        "Ticagrelor",
        "Cangrelor",
        "Prasugrel"
      ],
      "correct": 3,
      "whyCorrect": "En TRITON-TIMI 38, los pacientes con ACV o AIT previo tuvieron daño clínico neto con prasugrel (HR 1,54). Los de 75 años o más y los de menos de 60 kg no tuvieron beneficio neto.",
      "pearl": "Prasugrel: no en ACV/AIT previo; sin beneficio neto en ≥ 75 años o < 60 kg.",
      "trap": "Elegir prasugrel por ser «más potente» sin revisar el antecedente cerebrovascular.",
      "cita": [
        {
          "donde": "Resultados, beneficio clínico neto",
          "texto": "patients who had a previous stroke or transient ischemic attack had net harm from prasugrel (hazard ratio, 1.54; 95% CI, 1.02 to 2.32; P = 0.04), patients 75 years of age or older had no net benefit from prasugrel (hazard ratio, 0.99; 95% CI, 0.81 to 1.21; P = 0.92), and patients weighing less than 60 kg had no net benefit from prasugrel (hazard ratio, 1.03; 95% CI, 0.69 to 1.53; P = 0.89)."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: el daño neto con ACV o AIT previo se vio con prasugrel.",
        "No: el antecedente de AIT contraindica el prasugrel, no este fármaco.",
        "No: el daño clínico neto con AIT previo se describió con prasugrel.",
        "Correcta: con ACV o AIT previo, el prasugrel tuvo daño clínico neto (HR 1,54)."
      ]
    },
    {
      "id": "mi-c18",
      "tipo": "critica",
      "qtype": "critica",
      "topic": "Cardiología · Lectura crítica: TRITON-TIMI 38",
      "difficulty": "dificil",
      "src": "triton",
      "vignette": "En TRITON-TIMI 38 (13.608 pacientes con SCA y angioplastia programada), el desenlace primario ocurrió en <span class='hy'>12,1 % con clopidogrel y 9,9 % con prasugrel</span>; el sangrado mayor, en <span class='hy'>1,8 % y 2,4 %</span>. ¿Cuántos pacientes hay que tratar con prasugrel en vez de clopidogrel para evitar un evento, y cuántos para causar un sangrado mayor?",
      "options": [
        "NNT ≈ 10 y NNH ≈ 17",
        "NNT ≈ 22 y NNH ≈ 60",
        "NNT ≈ 46 y NNH ≈ 167",
        "NNT ≈ 81 y NNH ≈ 132"
      ],
      "correct": 2,
      "whyCorrect": "Reducción absoluta del riesgo: 12,1 − 9,9 = 2,2 % → NNT = 100/2,2 ≈ 46. Aumento absoluto del sangrado mayor: 2,4 − 1,8 = 0,6 % → NNH = 100/0,6 ≈ 167. La mortalidad total no difirió entre los grupos.",
      "pearl": "NNT = 100 / reducción absoluta en %. No uses el HR (0,81) para calcularlo.",
      "trap": "Calcular el NNT con la reducción relativa (19 %) en lugar de la absoluta (2,2 %).",
      "cita": [
        {
          "donde": "Resumen, métodos",
          "texto": "we randomly assigned 13,608 patients with moderate-to-high-risk acute coronary syndromes with scheduled percutaneous coronary intervention to receive prasugrel (a 60-mg loading dose and a 10-mg daily maintenance dose) or clopidogrel (a 300-mg loading dose and a 75-mg daily maintenance dose), for 6 to 15 months."
        },
        {
          "donde": "Resumen, resultados",
          "texto": "The primary efficacy end point occurred in 12.1% of patients receiving clopidogrel and 9.9% of patients receiving prasugrel (hazard ratio for prasugrel vs. clopidogrel, 0.81; 95% confidence interval [CI], 0.73 to 0.90; P<0.001)."
        },
        {
          "donde": "Resumen, resultados",
          "texto": "Major bleeding was observed in 2.4% of patients receiving prasugrel and in 1.8% of patients receiving clopidogrel (hazard ratio, 1.32; 95% CI, 1.03 to 1.68; P = 0.03)."
        },
        {
          "donde": "Resumen, conclusiones",
          "texto": "Overall mortality did not differ significantly between treatment groups."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: se calcula con las diferencias absolutas, 2,2 % y 0,6 %: NNT ≈ 46 y NNH ≈ 167.",
        "No: NNT = 100/2,2 ≈ 46 y NNH = 100/0,6 ≈ 167.",
        "Correcta: 100/2,2 ≈ 46 para evitar un evento y 100/0,6 ≈ 167 para causar un sangrado mayor.",
        "No: con 2,2 % y 0,6 % absolutos salen ≈ 46 y ≈ 167, no 81 y 132."
      ]
    },
    {
      "id": "mi-c19",
      "tipo": "conducta",
      "topic": "Cardiología · SCA con anticoagulación oral",
      "difficulty": "dificil",
      "src": "acc_antiag26",
      "vignette": "Mujer de 72 años con <span class='hy'>fibrilación auricular anticoagulada</span> que presenta un SCA tratado con angioplastia y stent. Recibe triple terapia (aspirina, clopidogrel y anticoagulante oral). ¿Qué conducta antitrombótica sigue?",
      "options": [
        "Mantener la triple terapia completa durante 12 meses",
        "Suspender el anticoagulante oral y dejar doble antiagregación por un año",
        "Suspender la aspirina a las 1 a 4 semanas; clopidogrel más anticoagulante",
        "Cambiar clopidogrel por prasugrel para mayor protección del stent y seguir triple"
      ],
      "correct": 2,
      "whyCorrect": "En SCA que requiere anticoagulación oral, la aspirina se suspende tras 1 a 4 semanas de triple terapia, y se continúa un inhibidor P2Y12 (preferiblemente clopidogrel) más el anticoagulante oral, para reducir el sangrado.",
      "pearl": "Con anticoagulante oral, el P2Y12 preferido es clopidogrel.",
      "trap": "Prolongar la triple terapia «por seguridad»: multiplica el sangrado.",
      "cita": [
        {
          "donde": "Tabla de recomendaciones: necesidad de anticoagulante oral (2025 ACC/AHA SCA, clase 1)",
          "texto": "In patients with ACS who require oral anticoagulant therapy, aspirin should be discontinued after 1–4 wks of triple antithrombotic therapy, with continued use of a P2Y12 inhibitor (preferably clopidogrel) and an oral anticoagulant to reduce bleeding risk."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: prolongar la triple terapia multiplica el sangrado; la aspirina se suspende a las 1 a 4 semanas.",
        "No: con fibrilación auricular necesita el anticoagulante; lo que se suspende es la aspirina.",
        "Correcta: la aspirina se suspende tras 1 a 4 semanas; sigue clopidogrel más el anticoagulante oral.",
        "No: con anticoagulante oral, el inhibidor P2Y12 preferido es clopidogrel, y la triple terapia no se prolonga."
      ]
    },
    {
      "id": "mi-c20",
      "tipo": "diagnostico",
      "topic": "Neurología · Hidrocefalia de presión normal",
      "difficulty": "residencia",
      "src": "jama_inph",
      "vignette": "Hombre de 76 años con 1 año de <span class='hy'>marcha lenta, de base amplia, «magnética»</span>, con dificultad para girar, y <span class='hy'>urgencia urinaria</span>. Fuerza y sensibilidad normales. La RM muestra <span class='hy'>ventriculomegalia (índice de Evans 0,34)</span>. ¿Qué prueba confirma el diagnóstico y predice la respuesta a la derivación?",
      "options": [
        "Punción lumbar de gran volumen con medición de la marcha antes y después",
        "Derivación ventriculoperitoneal de inmediato, porque la RM ya confirma el diagnóstico",
        "PET con amiloide para descartar enfermedad de Alzheimer",
        "Electromiografía de miembros inferiores para buscar neuropatía"
      ],
      "correct": 0,
      "whyCorrect": "La HPN idiopática se diagnostica con la clínica característica y la neuroimagen con ventrículos y espacio subaracnoideo agrandados, pero la imagen no predice la respuesta al tratamiento. Por eso se hace una punción lumbar de gran volumen (30 a 50 mL de LCR): la mejoría objetiva de la marcha en horas confirma el diagnóstico y predice la respuesta a la derivación. El drenaje lumbar prolongado (200 a 300 mL en varios días) tiene mayor precisión pronóstica.",
      "pearl": "La marcha falla primero (85 a 95 %), luego la orina (75 a 90 %) y la cognición (60 a 80 %).",
      "trap": "Atribuir la marcha y el olvido a la edad o a Parkinson: el diagnóstico temprano mejora el resultado de la derivación.",
      "cita": [
        {
          "donde": "Resumen, observaciones",
          "texto": "Gait disturbance, including a broad-based, slow, shuffling gait and impaired turning, occurs in 85% to 95% of patients with iNPH and is often the earliest symptom."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Urinary dysfunction occurs in approximately 75% to 90% of patients with iNPH and commonly includes urgency, nocturia, urge incontinence, or leakage."
        },
        {
          "donde": "Tabla: diagnóstico diferencial",
          "texto": "Strength and sensation are usually normal"
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "iNPH is diagnosed primarily based on characteristic clinical findings and neuroimaging (typically brain magnetic resonance imaging) demonstrating cerebral ventricular and subarachnoid space enlargement. Although necessary for diagnosis, these neuroimaging findings are not reliably associated with response to treatment."
        },
        {
          "donde": "Tabla: diagnóstico diferencial",
          "texto": "Evans index often >0.30 (CT/MRI)"
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Patients being evaluated for iNPH should undergo large-volume lumbar puncture with removal of 30 to 50 mL of CSF to confirm the diagnosis and predict shunt responsiveness, measured as improvement in objective gait measures starting within hours after drainage."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Extended lumbar drainage with removal of 200 to 300 mL of CSF over several days in an inpatient setting provides higher prognostic accuracy"
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Early diagnosis of NPH is important because shorter symptom duration and less advanced disease are associated with more favorable outcomes."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: punción lumbar de 30 a 50 mL: la mejoría de la marcha confirma y predice la respuesta a la derivación.",
        "No: la ventriculomegalia no basta; hay que demostrar la respuesta a la punción de gran volumen antes de operar.",
        "No: la prueba que confirma y predice la respuesta es la punción lumbar de gran volumen.",
        "No: fuerza y sensibilidad son normales; la prueba indicada es la punción lumbar de gran volumen."
      ]
    },
    {
      "id": "mi-c21",
      "tipo": "diagnostico",
      "topic": "Neurología · HPN vs Parkinson vs Alzheimer",
      "difficulty": "residencia",
      "src": "jama_inph",
      "vignette": "Mujer de 79 años con marcha lenta de <span class='hy'>base amplia</span> que «se pega al piso», le cuesta levantarse de la silla y girar. Desde hace meses tiene <span class='hy'>urgencia e incontinencia urinaria</span> y lentitud mental. La memoria episódica está relativamente conservada. La TC muestra ventrículos grandes. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Enfermedad de Parkinson con disautonomía urinaria",
        "Enfermedad de Alzheimer en fase moderada",
        "Hidrocefalia de presión normal idiopática",
        "Envejecimiento normal con incontinencia de esfuerzo"
      ],
      "correct": 2,
      "whyCorrect": "La marcha de base amplia «magnética» con problemas para girar, temprana y dominante, más urgencia urinaria y lentitud cognitiva con ventriculomegalia orientan a HPN idiopática. En el Parkinson la marcha es de base estrecha, y en el Alzheimer el déficit de memoria episódica domina desde el inicio. Ojo: Parkinson o Alzheimer coexisten en el 20 a 30 % de los pacientes con HPN.",
      "pearl": "Marcha: base amplia en HPN; base estrecha en Parkinson.",
      "trap": "Diagnosticar Parkinson por la marcha arrastrada sin mirar la base de sustentación ni la imagen.",
      "cita": [
        {
          "donde": "Resumen, observaciones",
          "texto": "Gait disturbance, including a broad-based, slow, shuffling gait and impaired turning, occurs in 85% to 95% of patients with iNPH and is often the earliest symptom."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Urinary dysfunction occurs in approximately 75% to 90% of patients with iNPH and commonly includes urgency, nocturia, urge incontinence, or leakage."
        },
        {
          "donde": "Tabla: diagnóstico diferencial",
          "texto": "Broad-based “magnetic” gait"
        },
        {
          "donde": "Tabla: diagnóstico diferencial",
          "texto": "Difficulty rising from a chair"
        },
        {
          "donde": "Tabla: diagnóstico diferencial (Parkinson)",
          "texto": "Narrow-based shuffling gait"
        },
        {
          "donde": "Tabla: diagnóstico diferencial (Alzheimer)",
          "texto": "Episodic memory impairment"
        },
        {
          "donde": "Diagnóstico diferencial",
          "texto": "Symptoms of iNPH may be attributed to normal aging or misdiagnosed as Parkinson disease or Alzheimer disease, which are present in 20% to 30% of patients with iNPH and may have overlapping clinical features such as gait disturbance and cognitive dysfunction."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: en el Parkinson la marcha es de base estrecha; aquí es de base amplia.",
        "No: en el Alzheimer domina la memoria episódica, y aquí está relativamente conservada.",
        "Correcta: marcha de base amplia «magnética», urgencia urinaria, lentitud mental y ventrículos grandes.",
        "No: estos síntomas se atribuyen a la edad por error; con ventriculomegalia orientan a HPN."
      ]
    },
    {
      "id": "mi-c22",
      "tipo": "diagnostico",
      "topic": "Neurología · Demencia atípica",
      "difficulty": "dificil",
      "src": "jama_dem",
      "vignette": "Hombre de <span class='hy'>58 años</span> con deterioro cognitivo de <span class='hy'>inicio rápido</span> en pocos meses, que ya le impide trabajar. Su esposa lo confirma. La RM no muestra infartos ni tumor. ¿Qué evaluación diagnóstica adicional debe considerarse?",
      "options": [
        "Estudios de LCR o pruebas genéticas, por ser una demencia atípica",
        "Enfermedad de Alzheimer típica: iniciar donepezilo y reevaluar en 6 meses",
        "Repetir el MoCA en 3 meses y observar la evolución",
        "Pruebas de tiroides, B12 y VDRL; si son normales, diagnosticar Alzheimer"
      ],
      "correct": 0,
      "whyCorrect": "Inicio antes de los 65 años, comienzo rápido o compromiso de varios dominios sin afectar la memoria episódica son rasgos de demencia atípica. En esos casos puede considerarse evaluar con biomarcadores en LCR o pruebas genéticas, además de la historia corroborada por un familiar y el examen mental.",
      "pearl": "El diagnóstico de demencia exige pérdida en varios dominios que afecte la vida diaria, corroborada por alguien cercano.",
      "trap": "Etiquetar como Alzheimer típico a un paciente joven con curso rápido.",
      "cita": [
        {
          "donde": "Resumen, observaciones",
          "texto": "Dementia is an acquired loss of cognition in multiple cognitive domains sufficiently severe to affect social or occupational function."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Diagnosing dementia requires a history evaluating for cognitive decline and impairment in daily activities, with corroboration from a close friend or family member, in addition to a thorough mental status examination by a clinician"
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Additional evaluation with cerebrospinal fluid assays or genetic testing may be considered in atypical dementia cases, such as age of onset younger than 65 years, rapid symptom onset, and/or impairment in multiple cognitive domains but not episodic memory."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Brain neuroimaging may demonstrate structural changes including, but not limited to, focal atrophy, infarcts, and tumor, that may not be identified on physical examination."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: inicio antes de los 65 años y curso rápido: considerar LCR o pruebas genéticas.",
        "No: un deterioro de inicio rápido en meses no es el curso del Alzheimer típico y obliga a buscar otras causas.",
        "No: esperar retrasa el estudio de una demencia rápidamente progresiva, que requiere evaluación adicional ya.",
        "No: descartar causas reversibles es necesario, pero un curso rápido exige además estudios de LCR o genéticos."
      ]
    },
    {
      "id": "mi-c23",
      "tipo": "datos",
      "qtype": "directa",
      "topic": "Neurología · Tamizaje cognitivo (MoCA)",
      "difficulty": "basica",
      "src": "jama_dem",
      "vignette": "En el Montreal Cognitive Assessment (MoCA, de 0 a 30 puntos), ¿por debajo de qué puntaje se recomienda una evaluación de seguimiento?",
      "options": [
        "18",
        "20",
        "22",
        "24"
      ],
      "correct": 3,
      "whyCorrect": "Con un MoCA menor de 24 se recomienda una evaluación de seguimiento. El tamizaje solo organiza la evaluación: el diagnóstico de demencia requiere la historia, la corroboración de un familiar y un examen mental completo; si queda dudoso, pruebas neuropsicológicas.",
      "pearl": "Síntomas con examen normal: las pruebas neuropsicológicas ayudan a definir si hay demencia.",
      "trap": "Diagnosticar demencia solo por un puntaje de tamizaje, sin compromiso funcional.",
      "cita": [
        {
          "donde": "Evaluación cognitiva",
          "texto": "One commonly used screening tool is the Montreal Cognitive Assessment (MoCA; range, 0-30; follow-up evaluation to screening recommended if score is <24)."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Diagnosing dementia requires a history evaluating for cognitive decline and impairment in daily activities, with corroboration from a close friend or family member, in addition to a thorough mental status examination by a clinician"
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "if the assessment is inconclusive (eg, symptoms present, but normal examination findings), neuropsychological testing can help determine whether dementia is present."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: la evaluación de seguimiento se recomienda con un MoCA menor de 24.",
        "No: el corte para el seguimiento es menor de 24, no de 20.",
        "No: el corte para el seguimiento es menor de 24, no de 22.",
        "Correcta: con un MoCA menor de 24 se recomienda una evaluación de seguimiento."
      ]
    },
    {
      "id": "mi-c177",
      "tipo": "diagnostico",
      "topic": "Neurología · Demencia: evaluación inicial de causas reversibles",
      "difficulty": "residencia",
      "src": "jama_dem",
      "vignette": "Mujer de 74 años con deterioro cognitivo lentamente progresivo de varios meses, confirmado por su hija, que afecta sus actividades diarias. El examen neurológico es normal, sin signos focales. Dentro de la evaluación de laboratorio inicial, ¿qué dos pruebas se recomiendan específicamente para buscar causas reversibles del deterioro cognitivo?",
      "options": [
        "Función tiroidea y nivel de vitamina B12",
        "Genotipo de APOE y biomarcadores de amiloide en LCR",
        "PET con amiloide y PET con tau",
        "Pruebas genéticas para mutaciones de presenilina"
      ],
      "correct": 0,
      "whyCorrect": "Dentro de la evaluación inicial de la demencia, se recomienda la medición de la función tiroidea y el nivel de vitamina B12 como pruebas de laboratorio para identificar causas reversibles del deterioro cognitivo; las pruebas genéticas y los biomarcadores avanzados se reservan para presentaciones atípicas o cuando la certeza diagnóstica es baja.",
      "pearl": "Evaluación inicial de la demencia: historia con corroboración de un familiar, examen mental, y en laboratorio, función tiroidea y B12.",
      "trap": "Solicitar biomarcadores avanzados (LCR, PET, genética) como primer paso en una presentación típica, sin antes descartar causas reversibles con pruebas básicas.",
      "cita": [
        {
          "donde": "Evaluación diagnóstica, pruebas de laboratorio",
          "texto": "Laboratory testing • Thyroid function and vitamin B12 level • Other tests as indicated, such as for metabolic, infectious, autoimmune, and other etiologies"
        },
        {
          "donde": "Evaluación diagnóstica",
          "texto": "medical workup, such as for cardiac, metabolic, and other etiologies, may be considered to evaluate for reversible causes of cognitive impairment such as psychiatric disorders (depression) and thyroid dysfunction"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: función tiroidea y vitamina B12 son las pruebas de laboratorio de la evaluación inicial para causas reversibles.",
        "No: el genotipo de APOE y los biomarcadores de amiloide en LCR no son parte de la evaluación inicial de rutina.",
        "No: la PET con amiloide o con tau se reserva para presentaciones atípicas, no para la evaluación inicial.",
        "No: las pruebas genéticas se reservan para sospecha de demencia de inicio joven o antecedente familiar, no para la evaluación inicial de rutina."
      ]
    },
    {
      "id": "mi-c178",
      "tipo": "diagnostico",
      "topic": "Neurología · Demencia: neuroimagen estructural en la evaluación inicial",
      "difficulty": "residencia",
      "src": "aan_dem01",
      "vignette": "Hombre de 70 años con deterioro cognitivo progresivo de varios meses, confirmado por su esposa. El examen neurológico no muestra signos focales. Según la guía de la Academia Americana de Neurología para el diagnóstico de la demencia, ¿cuál estudio de imagen corresponde en la evaluación inicial de rutina?",
      "options": [
        "Tomografía por emisión de positrones (PET), por su mayor sensibilidad",
        "SPECT, dado que tiene mejor rendimiento que los criterios clínicos",
        "Tomografía computarizada sin contraste o resonancia magnética",
        "Ningún estudio de imagen, salvo que aparezcan signos neurológicos focales"
      ],
      "correct": 2,
      "whyCorrect": "La neuroimagen estructural, con tomografía computarizada sin contraste o con resonancia magnética, es apropiada en la evaluación inicial de rutina de todo paciente con demencia, y no se limita a quienes presentan signos neurológicos focales. El PET y el SPECT no se recomiendan para uso de rutina en la evaluación diagnóstica de la demencia.",
      "pearl": "TC sin contraste o RM: parte de la evaluación inicial de rutina de la demencia, no solo ante signos focales.",
      "trap": "Reservar la neuroimagen solo para pacientes con signos neurológicos focales, en vez de incluirla en la evaluación inicial de rutina de toda demencia.",
      "cita": [
        {
          "donde": "Practice recommendations",
          "texto": "Structural neuroimaging with either a noncontrast CT or MR scan in the routine initial evaluation of patients with dementia is appropriate (Guideline)."
        },
        {
          "donde": "Practice recommendations",
          "texto": "For patients with suspected dementia, SPECT cannot be recommended for routine use in either initial or differential diagnosis as it has not demonstrated superiority to clinical criteria (Guideline). PET imaging is not recommended for routine use in the diagnostic evaluation of dementia at this time (Guideline)."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el PET no se recomienda para uso de rutina en la evaluación diagnóstica de la demencia.",
        "No: el SPECT no ha demostrado superioridad sobre los criterios clínicos y no se recomienda de rutina.",
        "Correcta: la TC sin contraste o la RM son apropiadas en la evaluación inicial de rutina de todo paciente con demencia.",
        "No: la neuroimagen estructural es apropiada en la evaluación inicial de rutina, sin limitarse a quienes tienen signos focales."
      ]
    },
    {
      "id": "mi-c179",
      "tipo": "diagnostico",
      "topic": "Neurología · Demencia por cuerpos de Lewy",
      "difficulty": "residencia",
      "src": "cto_demencias",
      "vignette": "Hombre de 76 años con deterioro cognitivo fluctuante y <span class='hy'>alucinaciones visuales recurrentes</span>. Tras iniciarle un neuroléptico clásico para la agitación, presenta un notable empeoramiento motor y cognitivo. ¿Qué diagnóstico queda prácticamente confirmado con esta evolución?",
      "options": [
        "Enfermedad de Alzheimer típica",
        "Demencia vascular multiinfarto",
        "Demencia por cuerpos de Lewy",
        "Demencia frontotemporal conductual"
      ],
      "correct": 2,
      "whyCorrect": "La presencia de alucinaciones visuales en el contexto de un deterioro cognitivo es muy sugestiva de demencia por cuerpos de Lewy, y su empeoramiento marcado con neurolépticos clásicos prácticamente confirma el diagnóstico; para el control de la agitación en estos pacientes se prefieren antipsicóticos atípicos como la quetiapina.",
      "pearl": "Alucinaciones visuales + deterioro cognitivo fluctuante + empeoramiento con neurolépticos clásicos: demencia por cuerpos de Lewy.",
      "trap": "Usar un neuroléptico clásico para la agitación en un paciente con sospecha de demencia por cuerpos de Lewy, en vez de un antipsicótico atípico como la quetiapina.",
      "cita": [
        {
          "donde": "3.5. Demencia por cuerpos de Lewy",
          "texto": "La presencia de alucinaciones visuales en el contexto de un deterioro cognitivo es muy sugestivo de demencia de cuerpos de Lewy. Su empeoramiento con el tratamiento con neurolépticos clásicos prácticamente lo confirma."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: en el Alzheimer típico predomina el deterioro de memoria episódica, sin alucinaciones visuales ni esta sensibilidad a neurolépticos.",
        "No: la demencia vascular se caracteriza por inicio brusco y focalidad neurológica, no por este patrón de alucinaciones y sensibilidad a neurolépticos.",
        "Correcta: alucinaciones visuales con deterioro cognitivo, confirmadas por el empeoramiento con neurolépticos clásicos, son típicas de la demencia por cuerpos de Lewy.",
        "No: la demencia frontotemporal variante conductual se presenta con cambios de conducta y personalidad, no con este patrón de alucinaciones visuales."
      ]
    },
    {
      "id": "mi-c24",
      "tipo": "diagnostico",
      "topic": "Neurología · Dolor neuropático: graduación",
      "difficulty": "residencia",
      "src": "nrdp_np",
      "vignette": "Mujer de 61 años con diabetes y dolor quemante en ambos pies, en distribución de «calcetín». En el examen, el roce suave con un algodón le produce dolor (<span class='hy'>alodinia</span>) y hay hipoestesia en la misma zona. Aún no tiene estudios de conducción nerviosa. Según el sistema de graduación, ¿cómo se clasifica el diagnóstico de dolor neuropático?",
      "options": [
        "Posible: no justifica tratamiento hasta confirmarlo",
        "Definitivo, porque hay alodinia",
        "Probable: ya justifica iniciar tratamiento",
        "No es neuropático hasta tener la electromiografía"
      ],
      "correct": 2,
      "whyCorrect": "Historia de lesión o enfermedad neurológica con distribución plausible es dolor neuropático «posible». Si el examen confirma signos sensitivos (como alodinia e hipoestesia), es «probable». Es «definitivo» solo cuando una prueba objetiva (neurofisiología, biopsia de piel) confirma la lesión. Con dolor neuropático probable ya se debe tratar.",
      "pearl": "Alodinia: dolor por un estímulo que normalmente no duele.",
      "trap": "Esperar la electromiografía para tratar a un paciente con dolor neuropático probable.",
      "cita": [
        {
          "donde": "Resumen",
          "texto": "Neuropathic pain is caused by a lesion or disease of the somatosensory system, including peripheral fibres (Aβ, Aδ and C fibres) and central neurons, and affects 7–10% of the general population."
        },
        {
          "donde": "Diagnóstico: sistema de graduación",
          "texto": "If the patient’s history suggests the presence of a neurological lesion or disease and the pain could be related to such (for example, using validated screening tools) and the pain distribution is neuroanatomically plausible, the pain is termed ‘possible’ neuropathic pain."
        },
        {
          "donde": "Diagnóstico: sistema de graduación",
          "texto": "‘Probable’ neuropathic pain requires supporting evidence obtained by a clinical examination of sensory signs (for example, bedside testing and quantitative sensory testing). ‘Definite’ neuropathic pain requires that an objective diagnostic test confirms the lesion or disease of the somatosensory nervous system (for example, neurophysiological tests and skin biopsy). A minimum finding of probable neuropathic pain should lead to treatment."
        },
        {
          "donde": "Glosario",
          "texto": "Allodynia Pain caused by a normally non-painful stimulus."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: con signos sensitivos en el examen ya es probable, y se trata.",
        "No: el definitivo exige una prueba objetiva que confirme la lesión.",
        "Correcta: historia plausible más alodinia e hipoestesia: probable, y ya justifica tratar.",
        "No: con dolor neuropático probable se trata sin esperar la electromiografía."
      ]
    },
    {
      "id": "mi-c25",
      "tipo": "conducta",
      "topic": "Neurología · Dolor neuropático: tratamiento",
      "difficulty": "basica",
      "src": "nrdp_np",
      "vignette": "Hombre de 66 años con neuropatía diabética dolorosa que le impide dormir. Función renal normal. ¿Cuál es una opción de primera línea?",
      "options": [
        "Pregabalina, gabapentina, duloxetina o un tricíclico",
        "Tramadol como primer fármaco, por ser un dolor intenso",
        "Ibuprofeno a dosis altas de forma continua",
        "Topiramato como estabilizador de membrana"
      ],
      "correct": 0,
      "whyCorrect": "Pregabalina, gabapentina, duloxetina y los antidepresivos tricíclicos tienen recomendación fuerte y son de primera línea para el dolor neuropático periférico y central. Otros antiepilépticos (como topiramato) no tienen esa evidencia, aunque algunos sirven en subgrupos.",
      "pearl": "Para tamizar el componente neuropático existen cuestionarios simples como el DN4 o la escala LANSS.",
      "trap": "Usar AINE o un opioide como primera opción en un dolor neuropático.",
      "cita": [
        {
          "donde": "Tratamiento de primera línea",
          "texto": "pregabalin (a GABA analogue), gabapentin (a GABA inhibitor), duloxetine (a serotonin–noradrenaline reuptake inhibitor) and various tricyclic antidepressants have strong recommendations for use and are recommended as first-line treatments for peripheral and central neuropathic pain."
        },
        {
          "donde": "Tratamiento",
          "texto": "Antiepileptics other than α2δ ligands (for example, topiramate, oxcarbazepine, carbamazepine, valproate, zonisamide, lacosamide and levetiracetam) fall into these categories, although some agents are probably effective in subgroups of patients."
        },
        {
          "donde": "Epidemiología: herramientas de tamizaje",
          "texto": "In using screening tools, such as the Douleur Neuropathique 4 questions (DN4) or the Leeds Assessment of Neuropathic Symptoms and Signs (LANSS) pain scale"
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: pregabalina, gabapentina, duloxetina y tricíclicos tienen recomendación fuerte de primera línea.",
        "No: el opioide no es la primera opción en el dolor neuropático.",
        "No: los AINE no son la primera opción en el dolor neuropático.",
        "No: el topiramato no tiene la evidencia de los fármacos de primera línea."
      ]
    },
    {
      "id": "mi-c26",
      "tipo": "diagnostico",
      "topic": "Dermatología · Onicomicosis",
      "difficulty": "basica",
      "src": "afp_tinea",
      "vignette": "Hombre de 52 años con la uña del primer dedo del pie <span class='hy'>engrosada, amarillenta y friable</span> desde hace 2 años. Pide tratamiento oral. ¿Cuál es el siguiente paso diagnóstico?",
      "options": [
        "Iniciar terbinafina oral por 12 semanas sin más pruebas",
        "Itraconazol empírico en pulsos",
        "Esmalte de ciclopirox y control en 1 año",
        "Confirmar con KOH, cultivo, PAS o PCR antes de tratar"
      ],
      "correct": 3,
      "whyCorrect": "Antes de tratar, la sospecha de onicomicosis debe confirmarse con una prueba diagnóstica (KOH, cultivo, PAS o PCR), porque otras distrofias ungueales se le parecen. Confirmada, la terbinafina oral es la preferida: bien tolerada, barata y más eficaz que otros agentes.",
      "pearl": "La uña distrófica por microtrauma repetido imita a la onicomicosis.",
      "trap": "Tratar meses con terbinafina una uña que no tiene hongos.",
      "cita": [
        {
          "donde": "Recomendaciones clave (C)",
          "texto": "Before initiating treatment, suspected onychomycosis should be confirmed with diagnostic testing, such as potassium hydroxide preparation, culture, periodic acid– Schiff stain, or polymerase chain reaction."
        },
        {
          "donde": "Recomendaciones clave (A)",
          "texto": "Oral terbinafine is preferred for onychomycosis because it is well-tolerated, inexpensive, and more effective than other agents."
        },
        {
          "donde": "Recomendaciones clave (C)",
          "texto": "When feasible, in-office diagnostic testing (eg, potassium hydroxide preparation with direct microscopy) should be used for the diagnosis of tinea infection."
        },
        {
          "donde": "Resumen",
          "texto": "Clinical diagnosis without testing may be unreliable because other conditions can resemble tinea infections (eg, tinea corporis can be confused with eczema, and onychomycosis with dystrophic toenails from repeated low-level trauma or psoriasis)."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: antes de tratar se confirma con una prueba diagnóstica.",
        "No: no se trata empíricamente; primero se confirma la onicomicosis.",
        "No: antes de cualquier tratamiento se confirma la onicomicosis con una prueba.",
        "Correcta: confirmar con KOH, cultivo, PAS o PCR, porque otras distrofias ungueales se le parecen."
      ]
    },
    {
      "id": "mi-c27",
      "tipo": "diagnostico",
      "topic": "Dermatología · Tiña crural vs candidiasis",
      "difficulty": "residencia",
      "src": "afp_tinea",
      "vignette": "Hombre de 19 años con placa eritematosa pruriginosa de borde activo en la <span class='hy'>cara interna de ambos muslos</span>, frente al escroto. El <span class='hy'>escroto está respetado</span>. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Candidiasis intertriginosa",
        "Psoriasis inversa",
        "Tiña crural",
        "Dermatitis de contacto"
      ],
      "correct": 2,
      "whyCorrect": "La tiña crural afecta la piel del muslo frente al escroto y suele respetar el escroto; el compromiso escrotal orienta a candidiasis. Cuando es posible, se confirma con KOH y microscopía directa.",
      "pearl": "Evita las cremas que combinan antimicótico y corticoide (como clotrimazol-betametasona).",
      "trap": "Tratar con una crema combinada con corticoide potente «para que mejore rápido».",
      "cita": [
        {
          "donde": "Tiña crural",
          "texto": "It usually involves the skin on the upper thigh opposite the scrotum"
        },
        {
          "donde": "Tiña crural",
          "texto": "The scrotum typically is spared, and scrotal involvement may help differentiate tinea cruris from candidiasis."
        },
        {
          "donde": "Recomendaciones clave (C)",
          "texto": "When feasible, in-office diagnostic testing (eg, potassium hydroxide preparation with direct microscopy) should be used for the diagnosis of tinea infection."
        },
        {
          "donde": "Recomendaciones clave (C)",
          "texto": "Combination antifungal-corticosteroid products, such as clotrimazole-betamethasone, generally should be avoided."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: la candidiasis compromete el escroto, y aquí está respetado.",
        "No: placa de borde activo en el muslo frente al escroto, respetándolo, es tiña crural.",
        "Correcta: muslo frente al escroto con escroto respetado: tiña crural.",
        "No: esa distribución, respetando el escroto, es la de la tiña crural."
      ]
    },
    {
      "id": "mi-c28",
      "tipo": "diagnostico",
      "topic": "Cardiología · Troponina de alta sensibilidad",
      "difficulty": "dificil",
      "src": "udea_mi26",
      "vignette": "Hombre de 62 años con dolor torácico opresivo que empezó <span class='hy'>hace 90 minutos</span>. ECG sin elevación del ST. La troponina T de alta sensibilidad a la hora 0 es <span class='hy'>menor de 5 ng/L</span>. ¿Qué haces?",
      "options": [
        "Darle de alta: una troponina tan baja descarta el infarto",
        "Repetir la troponina a las 12 horas, como con los ensayos antiguos",
        "Llevarlo a coronariografía inmediata por la clínica típica",
        "Repetir la troponina a la hora 1 antes de descartar el infarto"
      ],
      "correct": 3,
      "whyCorrect": "El descarte con una sola muestra solo es seguro si la troponina es indetectable o muy baja y el dolor empezó hace más de 3 horas. Con 90 minutos de evolución hay que seguir el algoritmo 0/1 h: medir a la hora 1 y decidir con el valor y el cambio.",
      "pearl": "Algoritmo 0/1 h (hs-cTnT Roche): descarte si < 5 ng/L a la hora 0 (con más de 3 h de dolor), o < 12 a la 0 h y cambio < 3 a la hora 1. Confirmación si ≥ 52 a la 0 h o cambio ≥ 5.",
      "trap": "Aplicar el descarte con muestra única a un dolor de menos de 3 horas: la troponina puede no haber subido aún.",
      "cita": [
        {
          "donde": "Troponinas de alta sensibilidad: indicación, interpretación y aplicación clínica",
          "texto": "El descarte inmediato con una sola toma solo es seguro si los niveles son indetectables (o extremadamente bajos) y el paciente consulta tras más de 3 horas del inicio del dolor."
        },
        {
          "donde": "Troponinas de alta sensibilidad: indicación, interpretación y aplicación clínica (Tabla 1)",
          "texto": "hs-cTnT (Elecsys; Roche) <5 <12 <3 ≥52 ≥5"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: el descarte con una sola muestra exige más de 3 horas de dolor; lleva 90 minutos.",
        "No: con troponina de alta sensibilidad se sigue el algoritmo 0/1 h.",
        "No: sin elevación del ST se sigue el algoritmo 0/1 h para decidir.",
        "Correcta: con 90 minutos de dolor, repetir a la hora 1 y decidir con el valor y el cambio."
      ]
    },
    {
      "id": "mi-c29",
      "tipo": "diagnostico",
      "topic": "Endocrinología · Hiperaldosteronismo primario",
      "difficulty": "residencia",
      "src": "udea_mi26",
      "vignette": "Mujer de 45 años con hipertensión de 2 años, controlada con enalapril y amlodipino. <span class='hy'>Potasio normal</span>, sin incidentalomas. Nunca la han tamizado para causas secundarias. ¿Qué es lo indicado?",
      "options": [
        "Nada: con potasio normal no hay que buscar aldosteronismo",
        "Suspender los antihipertensivos 4 semanas y luego medir aldosterona",
        "Tomografía de suprarrenales como primer estudio",
        "Relación aldosterona/renina sin suspender sus medicamentos"
      ],
      "correct": 3,
      "whyCorrect": "Las guías actuales recomiendan tamizar el aldosteronismo primario al menos una vez en todo paciente hipertenso, aunque el potasio sea normal. El tamizaje es la relación aldosterona/renina, típicamente sin suspender medicamentos: si la renina está suprimida, el resultado se puede interpretar. La imagen de suprarrenales va después de confirmar.",
      "pearl": "Aldosteronismo primario: tamizar a todo hipertenso una vez. Renina suprimida con aldosterona inapropiadamente alta → pruebas confirmatorias.",
      "trap": "Esperar hipopotasemia para sospecharlo: la mayoría tiene potasio normal.",
      "cita": [
        {
          "donde": "Hiperaldosteronismo primario: enfoque diagnóstico y terapéutico",
          "texto": "las guías actuales recomiendan tamizar para aldosteronismo primario al menos una vez en todo paciente hipertenso."
        },
        {
          "donde": "Hiperaldosteronismo primario: enfoque diagnóstico y terapéutico",
          "texto": "Medir relación aldosterona/renina (típicamente sin suspender medicamentos, incluso espironolactona. Si la renina es suprimida se puede interpretar)."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: se tamiza a todo hipertenso al menos una vez, aunque el potasio sea normal.",
        "No: la relación aldosterona/renina se mide típicamente sin suspender medicamentos.",
        "No: la imagen de suprarrenales va después de confirmar.",
        "Correcta: relación aldosterona/renina, típicamente sin suspender los medicamentos."
      ]
    },
    {
      "id": "mi-c30",
      "tipo": "conducta",
      "topic": "Infectología · Profilaxis de endocarditis",
      "difficulty": "basica",
      "src": "udea_mi26",
      "vignette": "Hombre de 50 años con <span class='hy'>antecedente de endocarditis infecciosa</span> hace 3 años, sin alergias. Le van a hacer una extracción dental mañana. ¿Qué le indicas?",
      "options": [
        "Amoxicilina 2 g oral, 30 a 60 minutos antes del procedimiento",
        "Ninguna profilaxis: solo se da a portadores de prótesis valvular",
        "Amoxicilina 500 mg cada 8 horas por 7 días después de la extracción",
        "Ciprofloxacino 500 mg oral una hora antes del procedimiento"
      ],
      "correct": 0,
      "whyCorrect": "El antecedente de endocarditis es de alto riesgo, y la ESC elevó a clase I la profilaxis antes de procedimientos dentales invasivos en estos pacientes. Va dirigida contra estreptococos del grupo viridans: amoxicilina 2 g oral, 30 a 60 minutos antes. Con alergia a penicilinas: cefalexina, claritromicina, azitromicina o doxiciclina; se evita la clindamicina.",
      "pearl": "Alto riesgo de endocarditis: antecedente de endocarditis, prótesis valvulares, cardiopatías congénitas complejas, dispositivos de asistencia ventricular y reparaciones valvulares transcatéter.",
      "trap": "Dar un esquema de varios días después del procedimiento: la profilaxis es una dosis única antes.",
      "cita": [
        {
          "donde": "Endocarditis infecciosa: diagnóstico temprano y prevención",
          "texto": "pacientes con alto riesgo de endocarditis infecciosa, como aquellos con antecedentes de endocarditis, prótesis valvulares, cardiopatías congénitas complejas, dispositivos de asistencia ventricular, y reparaciones valvulares transcatéter."
        },
        {
          "donde": "Endocarditis infecciosa: diagnóstico temprano y prevención",
          "texto": "es la amoxicilina la opción preferida por su perfil de seguridad y bajo riesgo de efectos adversos (amoxicilina VO 2 g 30–60 min antes)"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: antecedente de endocarditis: amoxicilina 2 g oral, 30 a 60 minutos antes.",
        "No: el antecedente de endocarditis también es de alto riesgo.",
        "No: la profilaxis es una dosis única antes, no un esquema de días después.",
        "No: va contra estreptococos del grupo viridans, y la preferida es la amoxicilina."
      ]
    },
    {
      "id": "mi-c31",
      "tipo": "conducta",
      "topic": "Neurología · Encefalitis herpética",
      "difficulty": "residencia",
      "src": "udea_neuro26",
      "vignette": "Mujer de 35 años con 3 días de fiebre, cefalea, conducta extraña y una crisis focal. Glasgow 13. Se tomó la punción lumbar y la PCR para herpes estará <span class='hy'>en 48 horas</span>; la resonancia se hará mañana. ¿Qué haces ahora?",
      "options": [
        "Esperar la PCR para no exponerla a nefrotoxicidad",
        "Aciclovir oral, por su buena biodisponibilidad",
        "Aciclovir IV 10 mg/kg cada 8 horas desde ya",
        "Esperar la resonancia para confirmar el lóbulo temporal"
      ],
      "correct": 2,
      "whyCorrect": "Ante la sospecha de encefalitis herpética, el aciclovir IV se inicia de inmediato, sin esperar la PCR ni la resonancia: 10 mg/kg cada 8 horas (peso ajustado en obesos), ajustado a la función renal, por 14 a 21 días. La vía oral no sirve por su baja absorción.",
      "pearl": "Solo se suspende el aciclovir en urgencias si la PCR es negativa después de 72 horas, la conciencia es normal y la resonancia y la punción son normales.",
      "trap": "Esperar la confirmación: cada hora sin aciclovir empeora el pronóstico neurológico.",
      "cita": [
        {
          "donde": "Encefalitis herpética: antes de que sea tarde...",
          "texto": "El tratamiento debe iniciarse de inmediato, sin esperar los resultados de la PCR ni de la resonancia magnética"
        },
        {
          "donde": "Encefalitis herpética: antes de que sea tarde...",
          "texto": "El fármaco de elección es el aciclovir, a una dosis de 10 mg/kg cada 8 horas en pacientes no obesos"
        },
        {
          "donde": "Encefalitis herpética: antes de que sea tarde...",
          "texto": "La vía de administración debe ser siempre intravenosa, ya que la forma oral no es útil debido a su baja absorción"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: el tratamiento se inicia de inmediato, sin esperar la PCR. El riesgo renal se maneja ajustando la dosis a la función renal, no retrasando el aciclovir.",
        "No: la vía oral no sirve por su baja absorción; el aciclovir en la encefalitis siempre es intravenoso.",
        "Correcta: aciclovir IV 10 mg/kg cada 8 horas apenas se sospecha, sin esperar PCR ni resonancia.",
        "No: tampoco se espera la resonancia. Cada hora sin aciclovir empeora el pronóstico neurológico."
      ]
    },
    {
      "id": "mi-c32",
      "tipo": "conducta",
      "topic": "Neurología · Síndrome de Guillain-Barré",
      "difficulty": "residencia",
      "src": "udea_neuro26",
      "vignette": "Hombre de 28 años que 2 semanas después de una diarrea presenta debilidad ascendente y arreflexia. Hoy <span class='hy'>no logra caminar 10 metros sin ayuda</span>. Capacidad vital normal. ¿Cuál es el tratamiento?",
      "options": [
        "Inmunoglobulina IV 2 g/kg en 5 días, o plasmaféresis",
        "Metilprednisolona IV 1 g al día por 5 días",
        "Inmunoglobulina IV seguida de plasmaféresis de rutina",
        "Observar: solo se trata si necesita ventilación"
      ],
      "correct": 0,
      "whyCorrect": "La inmunoterapia se inicia en quien no puede caminar 10 metros de forma independiente. La inmunoglobulina IV (2 g/kg en 5 días) y la plasmaféresis (5 sesiones) son igualmente eficaces y acortan el tiempo hasta la recuperación entre 40 y 50 %.",
      "pearl": "Guillain-Barré: tratar si no camina 10 m solo. IgIV o plasmaféresis, una de las dos. Vigilar capacidad vital y disautonomía.",
      "trap": "Esperar la falla respiratoria para tratar: se pierde el beneficio de iniciar temprano.",
      "cita": [
        {
          "donde": "Síndrome de Guillain-Barré",
          "texto": "La terapia inmunomoduladora debe iniciarse en pacientes que no pueden caminar de forma independiente 10 metros"
        },
        {
          "donde": "Síndrome de Guillain-Barré",
          "texto": "Se ha demostrado que el intercambio plasmático o plasmaféresis (PLEX) y la inmunoglobulina intravenosa (IVIg) reducen el tiempo hasta el inicio de la recuperación en aproximadamente un 40 % a 50 %"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: no camina 10 metros solo: IgIV 2 g/kg en 5 días o plasmaféresis.",
        "No: la inmunoterapia que acorta la recuperación es la IgIV o la plasmaféresis.",
        "No: se usa una de las dos, IgIV o plasmaféresis, no ambas en secuencia.",
        "No: se trata a quien no camina 10 metros solo, sin esperar la falla respiratoria."
      ]
    },
    {
      "id": "mi-c33",
      "tipo": "diagnostico",
      "topic": "Neurología · Síndrome vestibular agudo",
      "difficulty": "dificil",
      "src": "udea_neuro26",
      "vignette": "Hombre de 66 años, diabético, con vértigo continuo desde hace 10 horas, náuseas y <span class='hy'>nistagmo espontáneo</span>. Al hacer el test de impulso cefálico <span class='hy'>no aparece sacada correctiva</span> hacia ningún lado. ¿Cómo lo interpretas?",
      "options": [
        "Neuritis vestibular: el impulso cefálico es normal",
        "Vértigo posicional paroxístico benigno: hacer la maniobra de Epley",
        "Test sin valor: debió hacerse sin nistagmo espontáneo",
        "Alto riesgo: sospechar un ACV hasta demostrar lo contrario"
      ],
      "correct": 3,
      "whyCorrect": "En el síndrome vestibular agudo con nistagmo espontáneo, un impulso cefálico sin sacada correctiva (normal) orienta a una causa central, típicamente un ACV, y prácticamente descarta la neuritis vestibular. Lo «normal» es lo potencialmente más grave. HINTS+ solo es válido si hay nistagmo espontáneo.",
      "pearl": "HINTS+: impulso cefálico, nistagmo, skew y audición. Impulso normal en un paciente con vértigo continuo = ACV hasta demostrar lo contrario.",
      "trap": "Tranquilizarse porque el impulso cefálico es «normal».",
      "cita": [
        {
          "donde": "Síndrome vestibular agudo",
          "texto": "Central (también denominado normal o negativo): ausencia de sacada correctiva → signo de alto riesgo que orienta a una causa central, típicamente ACV"
        },
        {
          "donde": "Síndrome vestibular agudo",
          "texto": "Es fundamental recalcar que un HIT normal prácticamente descarta neuritis vestibular y obliga a pensar en un ACV hasta demostrar lo contrario."
        },
        {
          "donde": "Síndrome vestibular agudo",
          "texto": "Debe aplicarse exclusivamente en pacientes con SVA que presenten nistagmo espontáneo activo."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: un impulso cefálico normal prácticamente descarta la neuritis vestibular.",
        "No: tiene vértigo continuo con nistagmo espontáneo, y el impulso normal orienta a una causa central.",
        "No: HINTS+ es válido justamente cuando hay nistagmo espontáneo.",
        "Correcta: sin sacada correctiva es un signo de alto riesgo: ACV hasta demostrar lo contrario."
      ]
    },
    {
      "id": "mi-c34",
      "tipo": "conducta",
      "topic": "Toxicología · Encefalopatía de Wernicke",
      "difficulty": "basica",
      "src": "udea_psiq26",
      "vignette": "Hombre de 47 años con consumo crónico de alcohol y desnutrición, traído confuso, con marcha inestable y nistagmo. Glucemia capilar de 58 mg/dL. Vas a pasar dextrosa. ¿Qué debe ir <span class='hy'>antes</span>?",
      "options": [
        "Flumazenil IV para descartar benzodiacepinas",
        "Lactulosa por posible encefalopatía hepática",
        "Haloperidol IM para poder canalizarlo",
        "Tiamina IV 200 mg cada 8 horas"
      ],
      "correct": 3,
      "whyCorrect": "Con sospecha de encefalopatía de Wernicke, la tiamina parenteral se da de inmediato y antes de la glucosa: 200 mg IV cada 8 horas por 3 a 5 días, corrigiendo también el magnesio y el folato. La hipoglucemia no se deja sin tratar: la dextrosa va justo después, sin esperar. La tríada clásica (ataxia, alteración oculomotora y encefalopatía) no siempre está completa, por eso la sospecha debe ser amplia.",
      "pearl": "Wernicke: tiamina 200 mg IV cada 8 horas por 3 a 5 días, antes de la glucosa. Los 100 mg IV son la dosis preventiva en la intoxicación alcohólica. No esperar la tríada completa.",
      "trap": "Dar la dosis preventiva (100 mg) a un paciente con Wernicke establecido, o retrasar la glucosa en una hipoglucemia esperando la tiamina.",
      "cita": [
        {
          "donde": "Complicaciones neuropsiquiátricas agudas del consumo de alcohol",
          "texto": "tiamina IV (100 mg, antes de glucosa para prevenir encefalopatía de Wernicke)"
        },
        {
          "donde": "Complicaciones neuropsiquiátricas agudas del consumo de alcohol",
          "texto": "La tríada clásica (ataxia, disfunción oculomotora y encefalopatía) no siempre es simultánea"
        },
        {
          "donde": "Encefalopatía de Wernicke: tratamiento",
          "texto": "El tratamiento requiere administración urgente de tiamina parenteral en todos los casos sospechosos o con riesgo, siempre antes de glucosa. Se recomienda 200 mg IV cada 8 horas durante 3–5 días, junto con corrección de déficits asociados (magnesio y folato), siendo el magnesio clave para su función(10)."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: con sospecha de Wernicke, lo que va antes de la glucosa es la tiamina.",
        "No: ante la sospecha de Wernicke, antes de la glucosa va la tiamina parenteral.",
        "No: lo que no puede faltar antes de la dextrosa es la tiamina IV.",
        "Correcta: tiamina 200 mg IV cada 8 horas antes de la glucosa, y la dextrosa justo después."
      ]
    },
    {
      "id": "mi-c35",
      "tipo": "conducta",
      "topic": "Infectología · Dengue con signos de alarma",
      "difficulty": "residencia",
      "src": "lancet_dengue",
      "vignette": "Mujer de 24 años, 70 kg, con dengue en el día 5. La fiebre cedió, pero tiene <span class='hy'>dolor abdominal intenso, vómito persistente y hematocrito en ascenso con plaquetas en descenso</span>. PA 110/70 mmHg. ¿Qué haces?",
      "options": [
        "Alta con acetaminofén y control en 48 horas",
        "Hospitalizar y cristaloide a 5–7 mL/kg/h",
        "Bolo de 20 mL/kg y repetir hasta normalizar el hematocrito",
        "Coloide de entrada por la hemoconcentración"
      ],
      "correct": 1,
      "whyCorrect": "Tiene signos de alarma (dolor abdominal, vómito persistente, hemoconcentración con caída de plaquetas) en la fase crítica. Se hospitaliza y se inicia cristaloide (salina 0,9 % o lactato de Ringer) a 5–7 mL/kg/h por 1–2 horas, luego 3–5 mL/kg/h por 2–4 horas y después 2–3 mL/kg/h o menos según la respuesta.",
      "pearl": "Signos de alarma: dolor abdominal, vómito persistente, acumulación de líquidos, sangrado de mucosas, letargia o inquietud, hepatomegalia mayor de 2 cm y hematocrito en ascenso.",
      "trap": "Dar de alta porque ya no tiene fiebre: la defervescencia marca el inicio de la fase crítica.",
      "cita": [
        {
          "donde": "Lancet 2024, Seminar: Dengue",
          "texto": "Patients with any warning signs or inadequate fluid intake should receive intravenous crystalloid solutions (normal 0·9% saline or Ringer’s lactate) at 5–7 mL per kg per h for 1–2 h, then reduced to 3–5 mL per kg per h for 2–4 h, and then reduced to 2–3 mL per kg per h or less according to clinical response."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: tiene signos de alarma, y la caída de la fiebre marca el inicio de la fase crítica.",
        "Correcta: signos de alarma: hospitalizar y cristaloide a 5–7 mL/kg/h por 1–2 horas.",
        "No: con signos de alarma sin choque, el cristaloide se inicia a 5–7 mL/kg/h.",
        "No: se inicia con cristaloide (salina 0,9 % o lactato de Ringer)."
      ]
    },
    {
      "id": "mi-c36",
      "tipo": "conducta",
      "topic": "Infectología · Dengue: fase crítica",
      "difficulty": "residencia",
      "src": "lancet_dengue",
      "vignette": "Hombre de 30 años con dengue. En el día 5 la fiebre desaparece y dice sentirse mejor; pide el alta. ¿Qué le dices?",
      "options": [
        "Que ya pasó lo peor y puede irse a casa sin controles",
        "Que la fase crítica suele ser ahora: vigilarlo",
        "Que puede irse si toma abundante líquido oral y acetaminofén",
        "Que vuelva a control en una semana con hemograma"
      ],
      "correct": 1,
      "whyCorrect": "La fase crítica ocurre en general entre los días 4 y 6 de la enfermedad y suele coincidir con la defervescencia. Ahí aparece la fuga de plasma, que puede llevar al choque; dura unas 48 a 72 horas.",
      "pearl": "Dengue: fase febril (2 a 7 días) → fase crítica (días 4 a 6, con la defervescencia) → recuperación.",
      "trap": "Leer la caída de la fiebre como curación.",
      "cita": [
        {
          "donde": "Lancet 2024, Seminar: Dengue",
          "texto": "Some patients with dengue experience the critical phase, which generally occurs around days 4–6 of illness and often coincides with defervescence."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la caída de la fiebre suele coincidir con la fase crítica.",
        "Correcta: la fase crítica suele ser entre los días 4 y 6, con la caída de la fiebre.",
        "No: el líquido oral ayuda, pero la caída de la fiebre marca el inicio de la fase crítica y exige vigilancia.",
        "No: la fase crítica ocurre en las primeras horas tras la caída de la fiebre; una semana es demasiado tarde."
      ]
    },
    {
      "id": "mi-c37",
      "tipo": "conducta",
      "topic": "Infectología · Dengue: plaquetas bajas",
      "difficulty": "residencia",
      "src": "lancet_dengue",
      "vignette": "Mujer de 40 años con dengue sin signos de alarma, estable, sin sangrado. Plaquetas de <span class='hy'>18.000/mm³</span>. La familia pide transfusión. ¿Qué haces?",
      "options": [
        "Transfundir plaquetas para prevenir sangrado",
        "No transfundir: no previene el sangrado",
        "Transfundir plasma fresco congelado",
        "Transfundir plaquetas solo si bajan de 10.000/mm³, aunque no haya sangrado"
      ],
      "correct": 1,
      "whyCorrect": "En pacientes con trombocitopenia, la transfusión profiláctica de plaquetas no previene el sangrado y puede contribuir a la sobrecarga de líquidos. La transfusión de sangre se reserva para el sangrado grave.",
      "pearl": "Los corticoides no mejoraron el curso clínico del dengue en los ensayos.",
      "trap": "Transfundir por la cifra de plaquetas en un paciente que no sangra.",
      "cita": [
        {
          "donde": "Lancet 2024, Seminar: Dengue",
          "texto": "Among patients with thrombocytopenia, prophylactic platelet transfusion does not prevent bleeding and could contribute to fluid overload."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la transfusión profiláctica de plaquetas no previene el sangrado y puede sobrecargar de líquidos.",
        "Correcta: no previene el sangrado y puede contribuir a la sobrecarga de líquidos.",
        "No: la transfusión de sangre se reserva para el sangrado grave, y ella no sangra.",
        "No: sin sangrado no se transfunde de forma profiláctica, y aquí además las plaquetas están por encima de ese valor."
      ]
    },
    {
      "id": "mi-c38",
      "tipo": "diagnostico",
      "topic": "Infectología · Dengue: diagnóstico",
      "difficulty": "residencia",
      "src": "lancet_dengue",
      "vignette": "Hombre de 22 años con fiebre, cefalea retroocular y mialgias desde hace <span class='hy'>2 días</span>, en zona endémica. ¿Qué prueba confirma mejor el dengue hoy?",
      "options": [
        "IgM para dengue",
        "IgG para dengue",
        "PCR para dengue o antígeno NS1",
        "Hemograma seriado como diagnóstico"
      ],
      "correct": 2,
      "whyCorrect": "En los primeros días, el virus se detecta con pruebas moleculares (PCR, de preferencia) o con el antígeno NS1, que puede ser tan sensible como la PCR en los primeros 7 días de una infección primaria. La IgM se detecta desde el día 4.",
      "pearl": "NS1 menos sensible en la infección secundaria. IgM desde el día 4 hasta unas 12 semanas.",
      "trap": "Pedir IgM en el día 2 y descartar el dengue con un resultado negativo.",
      "cita": [
        {
          "donde": "Lancet 2024, Seminar: Dengue",
          "texto": "detection of IgM antibodies from day 4 to approximately 12 weeks post-onset through serological testing (figure 3).110 NAAT assays are the preferred method of dengue diagnosis"
        },
        {
          "donde": "Lancet 2024, Seminar: Dengue",
          "texto": "NS1 tests can be as sensitive as molecular tests during the first 7 days of symptoms in primary infections, although sensitivity is lower in secondary infections"
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la IgM se detecta desde el día 4, y está en el día 2.",
        "No: en los primeros días el virus se detecta con PCR o NS1.",
        "Correcta: en los primeros días, PCR (de preferencia) o antígeno NS1.",
        "No: la confirmación en los primeros días es con PCR o NS1."
      ]
    },
    {
      "id": "mi-c39",
      "tipo": "conducta",
      "topic": "Infectología · Dengue: vacuna",
      "difficulty": "dificil",
      "src": "lancet_dengue",
      "vignette": "Niña de 10 años en zona endémica, <span class='hy'>sin antecedente de dengue y con serología negativa</span>. La madre pide Dengvaxia (CYD-TDV). ¿Qué le dices?",
      "options": [
        "Que se la aplique: protege igual a seropositivos y seronegativos",
        "Que no: en seronegativos aumenta el riesgo de dengue grave",
        "Que se la aplique con un refuerzo a los 6 meses para compensar",
        "Que espere a los 18 años, cuando la vacuna ya es segura"
      ],
      "correct": 1,
      "whyCorrect": "En los ensayos, los niños sin infección previa vacunados con Dengvaxia que luego se infectaron tuvieron más hospitalizaciones y más dengue grave. Por eso exige demostrar una infección previa antes de vacunar (PCR o NS1 positivos en un episodio, o serología prevacunación).",
      "pearl": "En los seropositivos, Dengvaxia protegió contra el dengue grave.",
      "trap": "Vacunar sin confirmar la infección previa.",
      "cita": [
        {
          "donde": "Lancet 2024, Seminar: Dengue",
          "texto": "However, risk of hospitalisation for dengue and severe dengue was increased among children aged 2–16 years without previous DENV infection who were vaccinated with Dengvaxia and had a subsequent infection over a 5-year follow-up period in the trial"
        },
        {
          "donde": "Lancet 2024, Seminar: Dengue",
          "texto": "The requirement for a laboratory test before vaccine administration creates a unique challenge for Dengvaxia implementation."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: en los seronegativos aumentaron la hospitalización y el dengue grave.",
        "Correcta: sin infección previa, si luego se infecta aumenta el riesgo de dengue grave.",
        "No: sin infección previa demostrada no se vacuna con Dengvaxia.",
        "No: la condición para vacunar es demostrar una infección previa."
      ]
    },
    {
      "id": "mi-c40",
      "tipo": "conducta",
      "topic": "Neumología · Asma leve: AIR",
      "difficulty": "residencia",
      "src": "gina26",
      "vignette": "Mujer de 25 años con asma leve: síntomas una vez por semana, sin despertares. Solo usa salbutamol a demanda. ¿Cuál es el tratamiento preferido según GINA 2026?",
      "options": [
        "Seguir con salbutamol a demanda, sin cambios por ahora",
        "Budesonida-formoterol a dosis baja solo a demanda",
        "Salmeterol a demanda sin corticoide inhalado",
        "Montelukast diario como primera línea de mantenimiento"
      ],
      "correct": 1,
      "whyCorrect": "En adultos y adolescentes, el alivio antiinflamatorio solo a demanda con ICS-formoterol a dosis baja (AIR) es el tratamiento preferido de los pasos 1 y 2. Frente al SABA solo, reduce mucho las crisis, el uso de corticoides orales y las consultas urgentes.",
      "pearl": "Si necesita mantenimiento (pasos 3 y 4), se usa la misma combinación como mantenimiento y rescate (MART).",
      "trap": "Dejar al paciente con SABA solo porque los síntomas son pocos.",
      "cita": [
        {
          "donde": "GINA 2026 · Tratamiento por pasos",
          "texto": "Anti-inflammatory reliever treatment with as-needed-only ICS-formoterol (‘AIR-only’) is the preferred treatment for Steps 1 and 2 in adults/adolescents"
        },
        {
          "donde": "GINA 2026 · Tratamiento",
          "texto": "SABA-only treatment is not recommended by GINA for adults, adolescents or children 6–11 years with asthma."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: GINA no recomienda el SABA solo en adultos con asma.",
        "Correcta: el AIR con ICS-formoterol a dosis baja es el preferido en los pasos 1 y 2.",
        "No: el preferido es ICS-formoterol a demanda, con corticoide inhalado.",
        "No: en los pasos 1 y 2 el preferido es ICS-formoterol solo a demanda."
      ]
    },
    {
      "id": "mi-c41",
      "tipo": "conducta",
      "topic": "Neumología · Asma: rescate con ICS-formoterol",
      "difficulty": "dificil",
      "src": "gina26",
      "vignette": "Hombre de 40 años con asma en mantenimiento con <span class='hy'>fluticasona-salmeterol</span>. Un colega le sugiere usar budesonida-formoterol como inhalador de rescate. ¿Qué opinas?",
      "options": [
        "Es lo ideal: así recibe más corticoide en cada crisis de síntomas",
        "No: ICS-formoterol no se usa de rescate con otra combinación",
        "Sí, pero solo para los síntomas nocturnos",
        "Sí, y suspender la fluticasona-salmeterol de mantenimiento ya"
      ],
      "correct": 1,
      "whyCorrect": "El ICS-formoterol no debe usarse como rescate en pacientes que toman otra combinación ICS-LABA de mantenimiento: no hay evidencia de su seguridad ni eficacia. Si se quiere ese esquema, se pasa a MART: la misma combinación ICS-formoterol como mantenimiento y rescate.",
      "pearl": "MART: budesonida-formoterol (o beclometasona-formoterol) en un solo inhalador para mantenimiento y alivio.",
      "trap": "Mezclar dos combinaciones distintas de ICS-LABA.",
      "cita": [
        {
          "donde": "GINA 2026 · Paso 3",
          "texto": "ICS-formoterol should not be used as the reliever for patients taking a different ICS-LABA maintenance treatment, because clinical evidence for safety and efficacy is lacking."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: no hay evidencia de seguridad ni eficacia con otra combinación de mantenimiento.",
        "Correcta: no se usa de rescate con otra ICS-LABA de mantenimiento; para eso se pasa a MART.",
        "No: con otra ICS-LABA de mantenimiento no se usa de rescate, a ninguna hora.",
        "No: para usarlo de rescate se pasa a MART, con la misma combinación de mantenimiento y rescate."
      ]
    },
    {
      "id": "mi-c42",
      "tipo": "diagnostico",
      "topic": "Gastroenterología · Peritonitis bacteriana espontánea",
      "difficulty": "residencia",
      "src": "jama_cirrosis",
      "vignette": "Hombre de 58 años con cirrosis y ascitis, con dolor abdominal difuso y febrícula. Paracentesis: <span class='hy'>420 neutrófilos/μL</span>, Gram sin gérmenes. ¿Qué tiene?",
      "options": [
        "Ascitis no complicada: repetir en 48 horas",
        "Peritonitis bacteriana espontánea",
        "Peritonitis secundaria: cirugía urgente",
        "Bacteriascitis: no tratar hasta que crezca el cultivo"
      ],
      "correct": 1,
      "whyCorrect": "La peritonitis bacteriana espontánea se diagnostica con más de 250 neutrófilos/μL en el líquido ascítico, aunque el Gram y el cultivo sean negativos. Se trata con antibiótico y albúmina.",
      "pearl": "Toda descompensación o ingreso de un cirrótico con ascitis merece paracentesis diagnóstica.",
      "trap": "Esperar el cultivo o un Gram positivo para tratar.",
      "cita": [
        {
          "donde": "JAMA 2023, cirrosis",
          "texto": "Spontaneous bacterial peritonitis is diagnosed after paracentesis with ascites concentrations of neutrophil count greater than 250/μL."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: más de 250 neutrófilos/μL ya es peritonitis bacteriana espontánea.",
        "Correcta: más de 250 neutrófilos/μL en el líquido ascítico, aunque el Gram sea negativo.",
        "No: en el cirrótico con ascitis, más de 250 neutrófilos/μL define la peritonitis bacteriana espontánea.",
        "No: con 250 o más neutrófilos/μL es peritonitis bacteriana espontánea aunque el Gram sea negativo; se trata sin esperar el cultivo."
      ]
    },
    {
      "id": "mi-c43",
      "tipo": "conducta",
      "topic": "Gastroenterología · Encefalopatía hepática",
      "difficulty": "residencia",
      "src": "jama_cirrosis",
      "vignette": "Mujer de 62 años con cirrosis, <span class='hy'>desorientada y con asterixis</span>. Sin sangrado ni infección evidente. ¿Cuál es el tratamiento de primera línea y su meta?",
      "options": [
        "Neomicina oral hasta normalizar el amonio sérico del todo",
        "Lactulosa para lograr 2 a 3 deposiciones blandas al día",
        "Dieta hipoproteica estricta (0,5 g/kg) hasta que mejore",
        "Rifaximina sola como primera línea, sin lactulosa"
      ],
      "correct": 1,
      "whyCorrect": "La lactulosa es la primera línea en la encefalopatía hepática: 10 a 20 g 2 a 3 veces al día, con meta de 2 a 3 deposiciones blandas. La rifaximina 550 mg cada 12 horas se agrega para prevenir recurrencias. La dieta debe ser alta en proteína.",
      "pearl": "Prevención del sangrado variceal: carvedilol o propranolol. Ascitis: antialdosterónico más diurético de asa.",
      "trap": "Restringir la proteína: empeora la desnutrición y la sarcopenia.",
      "cita": [
        {
          "donde": "JAMA 2023, cirrosis",
          "texto": "First-line therapies include carvedilol or propranolol to prevent variceal bleeding, lactulose for hepatic encephalopathy, combination aldosterone antagonists and loop diuretics for ascites, and terlipressin for hepatorenal syndrome."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la primera línea es la lactulosa, con meta de 2 a 3 deposiciones blandas.",
        "Correcta: lactulosa, con meta de 2 a 3 deposiciones blandas al día.",
        "No: la restricción proteica prolongada empeora la desnutrición del cirrótico y no se recomienda en la encefalopatía.",
        "No: la rifaximina se agrega para prevenir recurrencias; la primera línea es la lactulosa."
      ]
    },
    {
      "id": "mi-c44",
      "tipo": "conducta",
      "topic": "Gastroenterología · Hemorragia digestiva alta no variceal",
      "difficulty": "residencia",
      "src": "bmj_hda25",
      "vignette": "Hombre de 55 años con melenas. PA 118/72, FC 92, sin enfermedad cardiovascular. <span class='hy'>Hb 8,1 g/dL</span>. Un colega propone transfundir 2 unidades y dar ácido tranexámico. ¿Qué haces?",
      "options": [
        "Transfundir 2 unidades de glóbulos rojos y ácido tranexámico IV",
        "No transfundir aún (umbral 7 g/dL) y no dar tranexámico",
        "Transfundir hasta una hemoglobina de 10 g/dL por seguridad",
        "Endoscopia en las primeras 72 horas, sin transfusión ni ácido tranexámico"
      ],
      "correct": 1,
      "whyCorrect": "En la hemorragia digestiva alta, la estrategia de transfusión es restrictiva: umbral de Hb menor de 7 g/dL en el paciente sin enfermedad cardiovascular. El ácido tranexámico no se recomienda. Se da inhibidor de bomba y endoscopia temprana.",
      "pearl": "Eritromicina IV antes de la endoscopia mejora la visualización y reduce las endoscopias repetidas.",
      "trap": "Trasladar el ácido tranexámico del trauma o la hemorragia posparto a la hemorragia digestiva.",
      "cita": [
        {
          "donde": "BMJ 2025, hemorragia digestiva alta",
          "texto": "Updates in pre-­endoscopic treatment include restrictive transfusion thresholds, thromboelastography-­ guided correction of coagulopathy, avoidance of tranexamic acid and quality of care initiatives focused on resuscitative management."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: el umbral de transfusión es de 7 g/dL y el tranexámico no se recomienda.",
        "Correcta: transfusión restrictiva (umbral de 7 g/dL) y sin ácido tranexámico.",
        "No: la estrategia es restrictiva, con umbral de hemoglobina menor de 7 g/dL.",
        "No: la endoscopia debe hacerse temprano, en las primeras 24 horas, una vez estabilizado el paciente."
      ]
    },
    {
      "id": "mi-c45",
      "tipo": "conducta",
      "topic": "Gastroenterología · Sangrado variceal",
      "difficulty": "dificil",
      "src": "bmj_hda25",
      "vignette": "Hombre de 50 años con cirrosis y <span class='hy'>hematemesis abundante</span>; ya se reanimó. ¿Qué tratamiento farmacológico va junto con la endoscopia temprana?",
      "options": [
        "Solo inhibidor de bomba de protones",
        "Terlipresina más ceftriaxona",
        "Inhibidor de bomba de protones más eritromicina IV antes de la endoscopia",
        "Carvedilol oral a dosis plena desde el ingreso"
      ],
      "correct": 1,
      "whyCorrect": "En el sangrado variceal se da un vasoactivo (terlipresina) y profilaxis antibiótica (ceftriaxona), con endoscopia temprana: ESGE y AASLD la piden antes de 12 horas. Un curso de 48 horas de terlipresina y ceftriaxona no fue inferior a 5 días tras la hemostasia.",
      "pearl": "El antibiótico profiláctico en el cirrótico que sangra reduce infecciones, resangrado y mortalidad.",
      "trap": "Usar el betabloqueador en el sangrado agudo: es para la prevención, no para el episodio.",
      "cita": [
        {
          "donde": "BMJ 2025, hemorragia digestiva alta",
          "texto": "variceal bleeding, the ESGE and AASLD recommend endoscopy within 12 hours after presentation with variceal bleeding,9 12 whereas the BSG recommends endoscopy within 24 hours."
        },
        {
          "donde": "BMJ 2025, hemorragia digestiva alta",
          "texto": "A recent RCT demonstrated that a 48-­hour course of terlipressin and ceftriaxone was non-­inferior to 5 days of therapy following haemostasis, suggesting shorter treatment durations may be appropriate in selected patients."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: el sangrado variceal lleva vasoactivo (terlipresina) y antibiótico profiláctico.",
        "Correcta: terlipresina más ceftriaxona, con endoscopia temprana.",
        "No: la eritromicina mejora la visualización, pero no controla el sangrado variceal ni previene infecciones.",
        "No: el betabloqueador es profilaxis posterior; no controla el sangrado agudo."
      ]
    },
    {
      "id": "mi-c46",
      "tipo": "conducta",
      "topic": "Infectología · Sífilis latente tardía",
      "difficulty": "residencia",
      "src": "jama_sifilis25",
      "vignette": "Mujer de 35 años, asintomática, con VDRL reactiva y prueba treponémica positiva; tenía serología negativa hace 3 años y no sabe cuándo se infectó. Examen neurológico normal. ¿Qué tratamiento?",
      "options": [
        "Penicilina benzatínica 2,4 millones UI en dosis única hoy",
        "Penicilina benzatínica 2,4 millones UI semanal por 3 semanas",
        "Penicilina cristalina IV por 14 días hospitalizada",
        "Doxiciclina 100 mg cada 12 horas por 7 días como primera línea"
      ],
      "correct": 1,
      "whyCorrect": "Con más de un año (o tiempo desconocido) desde la infección es sífilis latente tardía: penicilina benzatínica 2,4 millones UI IM, tres dosis semanales. La sífilis temprana (primaria, secundaria o latente temprana) recibe una sola dosis.",
      "pearl": "Neurosífilis, sífilis ocular u ótica: penicilina cristalina IV.",
      "trap": "Dar una sola dosis a una sífilis latente de duración desconocida.",
      "cita": [
        {
          "donde": "JAMA 2025, sífilis",
          "texto": "The recommended treatment for syphilis is benzathine penicillin G administered as intramuscular doses of 2.4 million units: a single injection for early stage and 3 weekly injections for late latent stage syphilis."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la dosis única es para la sífilis temprana; la latente tardía lleva tres dosis.",
        "Correcta: latente tardía o de duración desconocida: 2,4 millones UI semanales por 3 semanas.",
        "No: la penicilina cristalina IV es para la neurosífilis o la sífilis ocular u ótica.",
        "No: el tratamiento recomendado es la penicilina benzatínica."
      ]
    },
    {
      "id": "mi-c47",
      "tipo": "conducta",
      "topic": "Infectología · Reacción de Jarisch-Herxheimer",
      "difficulty": "residencia",
      "src": "jama_sifilis25",
      "vignette": "Hombre de 28 años con sífilis secundaria. Seis horas después de la penicilina benzatínica tiene <span class='hy'>fiebre, escalofríos, cefalea y más exantema</span>. ¿Qué le dices?",
      "options": [
        "Es alergia a la penicilina: no volver a usarla en su vida",
        "Es una reacción de Jarisch-Herxheimer, no alergia",
        "Es una falla del tratamiento: repetir la dosis completa ya",
        "Es neurosífilis: punción lumbar urgente"
      ],
      "correct": 1,
      "whyCorrect": "La reacción de Jarisch-Herxheimer es un empeoramiento transitorio tras el tratamiento (fiebre, escalofríos, cefalea, mialgias, exantema). No es alergia a la penicilina: se maneja con antipiréticos.",
      "pearl": "Tamizaje de sífilis en la gestante: en el primer control, en el tercer trimestre y en el parto.",
      "trap": "Etiquetar al paciente como alérgico a la penicilina y quitarle el único tratamiento eficaz.",
      "cita": [
        {
          "donde": "JAMA 2025, sífilis",
          "texto": "The Jarisch-Herxheimer reaction does not constitute a penicillin allergy."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la reacción de Jarisch-Herxheimer no es alergia a la penicilina.",
        "Correcta: empeoramiento transitorio tras el tratamiento; no es alergia y se maneja con antipiréticos.",
        "No: es un empeoramiento transitorio esperable, no una falla del tratamiento.",
        "No: fiebre, escalofríos, cefalea y más exantema tras la penicilina son la reacción de Jarisch-Herxheimer."
      ]
    },
    {
      "id": "mi-c48",
      "tipo": "conducta",
      "topic": "Infectología · Malaria grave",
      "difficulty": "residencia",
      "src": "malj_malaria22",
      "vignette": "Hombre de 30 años que volvió hace 10 días de una zona minera del Chocó. Fiebre, ictericia y <span class='hy'>confusión</span>; la gota gruesa muestra Plasmodium falciparum. ¿Cuál es el antimalárico de elección?",
      "options": [
        "Quinina oral más doxiciclina por 7 días",
        "Artesunato intravenoso",
        "Quinina intravenosa como primera línea",
        "Artemeter-lumefantrina oral ambulatoria"
      ],
      "correct": 1,
      "whyCorrect": "Es una malaria grave por P. falciparum (alteración de la conciencia). El tratamiento de elección es el artesunato parenteral, que reemplazó a la quinina porque reduce la mortalidad entre una quinta y una tercera parte en grandes ensayos.",
      "pearl": "Signos de gravedad: alteración de la conciencia, acidosis, hipoglucemia, anemia grave, falla renal, edema pulmonar, ictericia.",
      "trap": "Tratar por vía oral a un paciente con malaria grave.",
      "cita": [
        {
          "donde": "Malaria Journal 2022, Severe malaria",
          "texto": "The key therapeutic advance was the replacement of quinine by artesunate, which had been shown to reduce mortality by between one fifth and one third in very large randomized controlled trials [18, 19]."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: es un esquema para malaria no complicada; con confusión e ictericia (malaria grave) se usa artesunato IV.",
        "Correcta: malaria grave: artesunato parenteral, que reduce la mortalidad frente a la quinina.",
        "No: el artesunato reemplazó a la quinina porque reduce la mortalidad.",
        "No: la malaria grave no se trata por vía oral ni de forma ambulatoria."
      ]
    },
    {
      "id": "mi-c49",
      "tipo": "conducta",
      "topic": "Infectología · Posexposición al VIH: profilaxis",
      "difficulty": "residencia",
      "src": "gpc_vih_ad",
      "vignette": "Enfermera de 31 años que se pinchó con la aguja usada en un paciente con VIH. Consulta <span class='hy'>30 horas después</span> del accidente. ¿Qué haces?",
      "options": [
        "Iniciar ya dolutegravir + emtricitabina/tenofovir",
        "Nada: la profilaxis solo sirve en las primeras 24 horas",
        "Dar solo tenofovir/emtricitabina, sin un tercer fármaco",
        "Iniciar zidovudina/lamivudina con lopinavir/ritonavir"
      ],
      "correct": 0,
      "whyCorrect": "Está dentro de las 72 horas: se inicia cuanto antes un esquema de 3 medicamentos como DTG + FTC/TDF. La guía desaconseja la columna de zidovudina/lamivudina y el lopinavir/ritonavir por peor tolerancia y adherencia.",
      "pearl": "Profilaxis posexposición: lo antes posible y nunca después de 72 horas, con 3 medicamentos.",
      "trap": "Creer que pasadas 24 horas ya no sirve, o usar el viejo esquema AZT/3TC + LPV/r.",
      "cita": [
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 5",
          "texto": "La profilaxis debe iniciarse tan pronto como sea posible y nunca más allá de las 72 horas contadas a partir del momento de la exposición."
        },
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 6",
          "texto": "No se recomienda usar esquemas basados en lamivudina/zidovudina (3TC/AZT) como columna vertebral o con lopinavir /ritonavir (LPV/r) o atazanavir (ATV) con o sin ritonavir como tercer medicamento para profilaxis post-exposición del VIH en adultos con exposición no ocupacional y ocupacional."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "Correcta: dentro de las 72 horas, cuanto antes, con 3 medicamentos como DTG + FTC/TDF.",
        "No: la profilaxis se puede iniciar hasta las 72 horas; a las 30 todavía sirve.",
        "No: la profilaxis posexposición usa tres fármacos activos, con dolutegravir como tercero.",
        "No: la guía no recomienda la columna de zidovudina/lamivudina ni el lopinavir/ritonavir."
      ]
    },
    {
      "id": "mi-c50",
      "tipo": "conducta",
      "topic": "Infectología · Inicio de la terapia antirretroviral",
      "difficulty": "basica",
      "src": "gpc_vih_ad",
      "vignette": "Hombre de 29 años, asintomático, con diagnóstico confirmado de VIH. Tiene <span class='hy'>CD4 de 480 células/mm³</span>. ¿Cuándo inicias la terapia antirretroviral?",
      "options": [
        "Cuando los CD4 bajen de 350 células/mm³",
        "Cuando aparezca una enfermedad definitoria de sida",
        "Cuando los CD4 bajen de 200 células/mm³",
        "Lo antes posible, en las 4 semanas siguientes"
      ],
      "correct": 3,
      "whyCorrect": "La guía recomienda iniciar la terapia lo más pronto posible tras el diagnóstico, dentro de las 4 semanas, sin esperar a un umbral de CD4 ni a síntomas.",
      "pearl": "El inicio del tratamiento no depende del recuento de CD4.",
      "trap": "Esperar a que bajen los CD4, como en guías antiguas.",
      "cita": [
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 10",
          "texto": "Se recomienda iniciar el tratamiento antirretroviral en pacientes adolescentes y adultos (mayores de 18 años) que reciben diagnóstico de infección por VIH lo más pronto posible, dentro de las siguientes 4 semanas al diagnóstico."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: el inicio no depende del recuento de CD4.",
        "No: no se espera a los síntomas; se inicia dentro de las 4 semanas del diagnóstico.",
        "No: no se espera a un umbral de CD4.",
        "Correcta: lo más pronto posible, dentro de las 4 semanas siguientes al diagnóstico."
      ]
    },
    {
      "id": "mi-c51",
      "tipo": "conducta",
      "topic": "Infectología · Esquema antirretroviral inicial",
      "difficulty": "dificil",
      "src": "gpc_vih_ad",
      "vignette": "Mujer de 34 años, sin tratamiento previo para VIH. Carga viral de <span class='hy'>720.000 copias/mL</span> y <span class='hy'>HLA-B*5701 positivo</span>. Función renal normal. ¿Qué esquema inicial eliges?",
      "options": [
        "Dolutegravir/abacavir/lamivudina en una sola tableta",
        "Dolutegravir más lamivudina, en terapia dual",
        "Raltegravir con abacavir/lamivudina",
        "Dolutegravir + tenofovir/emtricitabina"
      ],
      "correct": 3,
      "whyCorrect": "DTG + TDF/FTC es un régimen preferido. El HLA-B*5701 positivo descarta los esquemas con abacavir, y la terapia dual DTG + 3TC se evita con carga viral mayor de 500.000.",
      "pearl": "Antes de usar abacavir se pide HLA-B*5701; la terapia dual no es para cargas virales muy altas.",
      "trap": "Elegir la tableta única con abacavir sin mirar el HLA-B*5701.",
      "cita": [
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 12 (regímenes preferidos)",
          "texto": "Dolutegravir (DTG) + tenofovir disoproxil fumarato (TDF) / emtricitabina (FTC)"
        },
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 12, nota",
          "texto": "Evitar su uso como terapia inicial en pacientes que tengan carga viral mayor a 500.000"
        },
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 41",
          "texto": "Se recomienda realizar la determinación del HLA-B*5701 en toda persona viviendo con VIH antes del inicio de terapia antirretroviral que incluya abacavir."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: el HLA-B*5701 positivo descarta los esquemas con abacavir.",
        "No: la terapia dual se evita con carga viral mayor de 500.000.",
        "No: el HLA-B*5701 positivo descarta el abacavir.",
        "Correcta: DTG + TDF/FTC: régimen preferido, sin abacavir y sin terapia dual."
      ]
    },
    {
      "id": "mi-c52",
      "tipo": "conducta",
      "topic": "Infectología · Pneumocystis: profilaxis en VIH",
      "difficulty": "dificil",
      "src": "gpc_vih_ad",
      "vignette": "Hombre de 40 años con VIH, recién ingresado al programa, con <span class='hy'>CD4 de 260 células/mm³ (16 %)</span> y <span class='hy'>candidiasis orofaríngea</span>. ¿Qué profilaxis indicas?",
      "options": [
        "Trimetoprim sulfametoxazol para Pneumocystis",
        "Ninguna: los CD4 están por encima de 200",
        "Fluconazol continuo para prevenir más candidiasis",
        "Azitromicina semanal para Mycobacterium avium"
      ],
      "correct": 0,
      "whyCorrect": "La candidiasis orofaríngea es por sí sola criterio de profilaxis para Pneumocystis, aunque los CD4 pasen de 200. La profilaxis primaria de candidiasis no se recomienda, y la de MAC solo aplica con CD4 menores de 50 sin poder iniciar la terapia en 4 semanas.",
      "pearl": "Profilaxis de Pneumocystis: CD4 < 200, CD4 < 14 %, candidiasis orofaríngea o cualquier enfermedad definitoria de sida.",
      "trap": "Mirar solo el número de CD4 y olvidar la candidiasis orofaríngea.",
      "cita": [
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 46",
          "texto": "Se recomienda iniciar la profilaxis primaria para neumonía por Pneumocystis jirovecii con trimetoprim sulfametoxazol* y de manera opcional con dapsona* a toda persona que vive con VIH, incluyendo embarazadas, con o sin tratamiento antirretroviral y que tenga cualquiera de los siguientes criterios: - Recuento de CD4 menor de 200 células/ mm3. - Candidiasis orofaríngea."
        },
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 48",
          "texto": "No se recomienda usar profilaxis primaria para candidiasis en personas que viven con VIH."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "Correcta: la candidiasis orofaríngea sola ya indica profilaxis para Pneumocystis.",
        "No: la candidiasis orofaríngea indica la profilaxis aunque los CD4 pasen de 200.",
        "No: la profilaxis primaria de candidiasis no se recomienda.",
        "No: la profilaxis de MAC aplica con CD4 menores de 50 sin poder iniciar la terapia en 4 semanas."
      ]
    },
    {
      "id": "mi-c53",
      "tipo": "conducta",
      "topic": "Infectología · Criptococo: profilaxis en VIH",
      "difficulty": "residencia",
      "src": "gpc_vih_ad",
      "vignette": "Hombre de 36 años con VIH recién diagnosticado, sin síntomas neurológicos, con <span class='hy'>CD4 de 80 células/mm³</span>. Ya pediste el antígeno de criptococo en suero. Mientras llega el resultado, ¿qué haces?",
      "options": [
        "Punción lumbar de rutina antes de decidir",
        "Anfotericina B más flucitosina por 2 semanas, desde ya",
        "Fluconazol hasta tener el resultado",
        "Nada hasta que aparezcan síntomas"
      ],
      "correct": 2,
      "whyCorrect": "Con CD4 menores de 100 se inicia profilaxis con fluconazol hasta tener el antígeno sérico; si es negativo, se suspende.",
      "pearl": "Si el antígeno de criptococo es negativo, la profilaxis se suspende.",
      "trap": "Esperar síntomas en un paciente con menos de 100 CD4.",
      "cita": [
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 42",
          "texto": "Se sugiere que en personas que viven con VIH se inicie profilaxis para criptococo basado en fluconazol, o con itraconazol (en el caso de contraindicación al fluconazol) cuando se tenga un recuento de CD4 inferior a 100 células/mm 3, hasta tener el reporte de antígeno para criptococo en suero, si el resultado es negativo se deberá suspender la profilaxis."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: con CD4 menores de 100 se inicia fluconazol mientras llega el antígeno.",
        "No: es el tratamiento de la meningitis criptocócica confirmada; aquí no hay síntomas ni antígeno positivo.",
        "Correcta: con CD4 menores de 100, fluconazol hasta tener el antígeno sérico.",
        "No: con menos de 100 CD4 no se esperan síntomas: profilaxis con fluconazol."
      ]
    },
    {
      "id": "mi-c54",
      "tipo": "conducta",
      "topic": "Infectología · Prevención del VIH: PrEP",
      "difficulty": "residencia",
      "src": "gpc_vih_ad",
      "vignette": "Hombre de 24 años, VIH negativo, con <span class='hy'>gonorrea hace 3 meses</span> y relaciones sin condón con parejas de estado desconocido. Pide algo para no infectarse. ¿Qué le ofreces?",
      "options": [
        "Solo condón: la PrEP es para parejas serodiscordantes",
        "Maraviroc diario como primera opción",
        "Profilaxis posexposición cada vez que se exponga",
        "Emtricitabina/tenofovir, diaria o a demanda"
      ],
      "correct": 3,
      "whyCorrect": "Tiene riesgo sustancial (ITS reciente y sexo sin condón con parejas de estado desconocido): se recomienda PrEP con FTC/TDF o FTC/TAF, diaria o a demanda según su preferencia. El maraviroc queda solo si las opciones recomendadas están contraindicadas.",
      "pearl": "Una ITS reciente es criterio de riesgo sustancial para ofrecer PrEP.",
      "trap": "Limitar la PrEP a parejas serodiscordantes o usar maraviroc como primera línea.",
      "cita": [
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 1",
          "texto": "Se recomienda el uso de emtricitabina/tenofovir disoproxil fumarato (FTC/ TDF) diario o emtricitabina/tenofovir alafenamida (FTC/TAF) diario como medicamento para profilaxis preexposición de la infección por VIH en personas mayores de 12 años que se evalúen como de riesgo substancial de adquirir la infección por VIH."
        },
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 1, observaciones",
          "texto": "antecedentes de una infección de transmisión sexual aguda, historial de sexo transaccional, tener relaciones sexuales sin condón con alguien cuyo estado de infección por el VIH sea desconocido o positivo"
        },
        {
          "donde": "GPC VIH adultos, gestantes y adolescentes 2021, Recomendación 4",
          "texto": "Se recomienda el uso diario o a demanda de los medicamentos recomendados para profilaxis preexposición en personas que se evalúen como de riesgo substancial de infección por VIH de acuerdo con las preferencias del usuario."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la PrEP es para quien tiene riesgo sustancial, no solo para parejas serodiscordantes.",
        "No: el maraviroc queda solo si las opciones recomendadas están contraindicadas.",
        "No: con riesgo sustancial y continuo se recomienda la PrEP.",
        "Correcta: riesgo sustancial: FTC/TDF o FTC/TAF, diaria o a demanda según su preferencia."
      ]
    },
    {
      "id": "mi-c55",
      "tipo": "conducta",
      "topic": "Hematología · PTT inmune",
      "difficulty": "residencia",
      "src": "jama_ttp25",
      "vignette": "Mujer de 34 años con <span class='hy'>confusión y cefalea</span>. Tiene hemoglobina de 8 g/dL con <span class='hy'>esquistocitos</span>, plaquetas de 12.000/µL, LDH alta y creatinina de 1,1 mg/dL. Se pidió la actividad de ADAMTS13. ¿Qué haces mientras llega?",
      "options": [
        "Recambio plasmático, corticoides y rituximab",
        "Transfundir plaquetas y esperar ADAMTS13",
        "Transfundir glóbulos rojos y vigilar: la anemia es la prioridad",
        "Plasma fresco congelado en infusión, sin recambio, mientras llega ADAMTS13"
      ],
      "correct": 0,
      "whyCorrect": "La PTT inmune se trata de inmediato con recambio plasmático, corticoides y rituximab: así la supervivencia pasa de casi cero a cerca del 93 %. Su hallazgo patognomónico es la microangiopatía trombótica con ADAMTS13 menor del 10 %.",
      "pearl": "Los síntomas neurológicos (cefalea, confusión, convulsiones) son frecuentes al inicio; los puntajes PLASMIC o FRENCH estiman la probabilidad.",
      "trap": "Esperar el resultado de ADAMTS13 para empezar el tratamiento.",
      "cita": [
        {
          "donde": "JAMA 2025, revisión de PTT inmune, resumen",
          "texto": "Prompt initiation of therapy with therapeutic plasma exchange, corticosteroids, and rituximab improves survival with iTTP from almost zero to approximately 93%."
        },
        {
          "donde": "JAMA 2025, revisión de PTT inmune, diagnóstico",
          "texto": "The pathognomonic finding of iTTP is thrombotic microangiopathy with ADAMTS13 activity less than 10%, although patients with ADAMTS13 activity of 10% to 20% may have iTTP."
        },
        {
          "donde": "JAMA 2025, revisión de PTT inmune, presentación",
          "texto": "Common presenting symptoms are neurologic (eg, headache, confusion, or seizures [39%-80%]) and abdominal pain (35%-39%)."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: recambio plasmático, corticoides y rituximab de inmediato, sin esperar ADAMTS13.",
        "No: el tratamiento no espera el resultado de ADAMTS13.",
        "No: no trata la causa; sin recambio plasmático la PTT tiene una mortalidad muy alta.",
        "No: la infusión sola es insuficiente; el recambio retira los anticuerpos y repone ADAMTS13."
      ]
    },
    {
      "id": "mi-c56",
      "tipo": "diagnostico",
      "topic": "Gastroenterología · Intestino irritable",
      "difficulty": "basica",
      "src": "nrdp_ibs26",
      "vignette": "Mujer de 29 años con <span class='hy'>dolor abdominal recurrente</span> que mejora al defecar y alterna diarrea y estreñimiento desde hace 1 año. <span class='hy'>Sin sangrado, sin pérdida de peso, sin anemia</span> ni antecedente familiar de cáncer colorrectal. ¿Qué haces?",
      "options": [
        "Colonoscopia para descartar enfermedad orgánica",
        "Calprotectina, endoscopia alta y colonoscopia",
        "Tomografía de abdomen con contraste",
        "Diagnóstico positivo, sin colonoscopia"
      ],
      "correct": 3,
      "whyCorrect": "El colon irritable se diagnostica de forma positiva con los síntomas, el contexto y pocas pruebas dirigidas si no hay signos de alarma; la colonoscopia no está indicada de rutina sin ellos.",
      "pearl": "Alarma: anemia, sangrado rectal, pérdida de peso, diarrea nocturna, inicio después de los 50 años o antecedente familiar de cáncer colorrectal, EII o celiaquía.",
      "trap": "Pedir colonoscopia a todo paciente con colon irritable.",
      "cita": [
        {
          "donde": "Nat Rev Dis Primers 2026, síndrome de intestino irritable, diagnóstico",
          "texto": "A positive diagnosis of IBS should be established based on characteristic symptoms, clinical context and limited, targeted testing in the absence of alarm features."
        },
        {
          "donde": "Nat Rev Dis Primers 2026, síndrome de intestino irritable, diagnóstico",
          "texto": "Alarm features include anaemia, rectal bleeding, unintentional weight loss, nocturnal diarrhoea, new symptom onset after 50 years of age, and a family history of colorectal cancer, IBD or coeliac disease."
        },
        {
          "donde": "Nat Rev Dis Primers 2026, síndrome de intestino irritable, diagnóstico",
          "texto": "Colonoscopy is not indicated routinely in patients with suspected IBS without alarm features."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: sin signos de alarma, la colonoscopia no está indicada de rutina.",
        "No: el diagnóstico es positivo, con pocas pruebas dirigidas.",
        "No: sin signos de alarma basta un diagnóstico positivo con pocas pruebas.",
        "Correcta: sin signos de alarma, diagnóstico positivo por los síntomas y sin colonoscopia."
      ]
    },
    {
      "id": "mi-c57",
      "tipo": "datos",
      "topic": "Infectología · Dengue con signos de alarma en el adulto mayor",
      "difficulty": "residencia",
      "src": "ops_dengue24",
      "vignette": "Paciente de <span class='hy'>72 años</span> con hipertensión y diabetes, que pesa 70 kg. Cursa el quinto día de dengue y desde la mañana <span class='hy'>vomita todo lo que recibe y se queja de epigastralgia intensa</span>. Presión 118/76. ¿Qué volumen de carga eliges?",
      "options": [
        "10 mL/kg durante la primera hora",
        "5 mL/kg durante la primera hora",
        "20 mL/kg en 15 minutos, repetible",
        "Ninguno: tolerancia oral forzada"
      ],
      "correct": 1,
      "whyCorrect": "Con signos de alarma y más de 65 años, la OPS usa cargas más pequeñas: cristaloide 5 mL/kg en 1 hora y reevaluar. Si mejora, baja a 4 mL/kg/h; si no, repite la carga de 5 mL/kg hasta 3 veces antes de manejarlo como dengue grave.",
      "pearl": "En el menor de 65 años sin comorbilidad ni riesgo social, la carga inicial es de 10 mL/kg en 1 hora.",
      "trap": "Usar en el adulto mayor la misma carga que en el joven sano.",
      "cita": [
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Líquidos en dengue con signos de alarma y condición especial (grupo B2)",
          "texto": "Administrar una carga de solución cristaloide (Hartman o SSN 0.9%) 5 ml/kg en 1 h."
        },
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Líquidos en dengue con signos de alarma y condición especial (grupo B2)",
          "texto": "Condición especial: • Insuficiencia renal • Insuficiencia cardíaca • Mayores de 65 años"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: 10 mL/kg es la carga para quien no tiene comorbilidad ni condición especial, como ser mayor de 65 años.",
        "Correcta: mayor de 65 años: cristaloide 5 mL/kg en 1 hora y reevaluar.",
        "No: tiene signos de alarma sin choque; la carga es de 5 mL/kg en 1 hora.",
        "No: vomita todo; con signos de alarma necesita cristaloide intravenoso."
      ]
    },
    {
      "id": "mi-c58",
      "tipo": "diagnostico",
      "topic": "Infectología · Dengue grave: choque que no mejora",
      "difficulty": "dificil",
      "src": "jim_dengue24",
      "vignette": "Mujer de 30 años con choque por dengue. Recibió tres bolos de cristaloide y sigue hipotensa y taquicárdica. El <span class='hy'>hematocrito bajó de 48 % a 36 %</span> sin mejoría clínica. ¿Qué sospechas?",
      "options": [
        "Reabsorción de líquidos de la fase de recuperación: restringir líquidos",
        "Sobrecarga de volumen: dar furosemida",
        "Miocarditis por dengue: iniciar dobutamina como primera medida",
        "Sangrado oculto: buscarlo y tratarlo"
      ],
      "correct": 3,
      "whyCorrect": "Un hematocrito que baja sin mejoría clínica, o con choque que persiste, obliga a buscar sangrado oculto. Ese descenso no es hemodilución ni recuperación. En el choque persistente, la OPS pide además evaluar la función de bomba, la acidosis y la necesidad de aminas.",
      "pearl": "Un hematocrito que baja solo indica mejoría si el paciente está estable.",
      "trap": "Leer la caída del hematocrito como buena respuesta a los líquidos.",
      "cita": [
        {
          "donde": "Severe dengue in the intensive care unit, J Intensive Med 2024;4:16-33, Management",
          "texto": "When hematocrit declines without clinical improvement or maintenance of hypovolemic shock, occult bleeding must be investigated."
        },
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2020, Choque por dengue grave (grupo C)",
          "texto": "Evaluar la acidosis persistente y el riesgo de hemorragia (oculta) y tratarlas;"
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: sigue en choque; la reabsorción cursa con mejoría clínica, no con hipotensión y taquicardia persistentes.",
        "No: hematocrito que baja con choque persistente obliga a buscar sangrado oculto.",
        "No: es posible, pero un hematocrito que cae con choque persistente obliga a buscar primero un sangrado.",
        "Correcta: hematocrito que baja sin mejoría clínica: buscar y tratar un sangrado oculto."
      ]
    },
    {
      "id": "mi-c59",
      "tipo": "diagnostico",
      "topic": "Neumología · EPOC: diagnóstico con espirometría",
      "difficulty": "basica",
      "src": "gold27",
      "vignette": "Hombre de 61 años, fumador de 35 paquetes-año, con disnea de esfuerzo y tos con expectoración desde hace 2 años. Espirometría: <span class='hy'>FEV1/FVC 0,64 antes y 0,66 después del broncodilatador</span>. ¿Qué concluyes?",
      "options": [
        "Es asma: mejoró algo con el broncodilatador",
        "Confirma EPOC: la relación posbroncodilatador es menor de 0,7",
        "Falta una tomografía de tórax para confirmar el enfisema",
        "No se puede afirmar hasta repetirla en 3 meses sin fumar"
      ],
      "correct": 1,
      "whyCorrect": "Con clínica y exposición compatibles, una relación FEV1/FVC menor de 0,7 después del broncodilatador confirma la EPOC: es la obstrucción no totalmente reversible. La espirometría posbroncodilatador es obligatoria para el diagnóstico.",
      "pearl": "El diagnóstico de EPOC exige espirometría: FEV1/FVC posbroncodilatador < 0,7.",
      "trap": "Pedir una tomografía para «confirmar» o llamar asma a cualquier mejoría con el broncodilatador.",
      "cita": [
        {
          "donde": "GOLD 2027 Pocket Guide, Diagnosis, assessment and monitoring · Key points",
          "texto": "spirometry with post-bronchodilator FEV1/FVC < 0.7 is mandatory to establish the diagnosis of COPD."
        },
        {
          "donde": "GOLD 2027 Pocket Guide, Definition and overview · Diagnostic criteria",
          "texto": "the presence of non- fully reversible airflow obstruction (i.e., FEV1/FVC < 0.7 post-bronchodilation) measured by spirometry confirms the diagnosis of COPD."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: la relación sigue por debajo de 0,7 después del broncodilatador: la obstrucción no es totalmente reversible.",
        "Correcta: con clínica y exposición, FEV1/FVC posbroncodilatador menor de 0,7 confirma la EPOC.",
        "No: el diagnóstico lo da la espirometría posbroncodilatador, no la tomografía.",
        "No: con FEV1/FVC posbroncodilatador menor de 0,7 y un cuadro compatible el diagnóstico ya está confirmado."
      ]
    },
    {
      "id": "mi-c60",
      "tipo": "diagnostico",
      "topic": "Neumología · EPOC: espirometría prebroncodilatador normal",
      "difficulty": "residencia",
      "src": "gold27",
      "vignette": "Mujer de 55 años, exfumadora, con tos crónica. En la espirometría <span class='hy'>prebroncodilatador la relación FEV1/FVC es 0,79</span>. El técnico pregunta si debe repetirla después del broncodilatador para descartar EPOC. ¿Qué respondes?",
      "options": [
        "No hace falta: una prebroncodilatador normal descarta la EPOC",
        "Sí: solo la posbroncodilatador puede descartar la enfermedad",
        "Sí: y además una tomografía, porque la espirometría no descarta",
        "No: la EPOC se descarta con la clínica, sin espirometría"
      ],
      "correct": 0,
      "whyCorrect": "La espirometría posbroncodilatador es obligatoria para confirmar la EPOC, pero una espirometría prebroncodilatador sin obstrucción ya sirve para descartarla.",
      "pearl": "Prebroncodilatador: sirve para descartar. Posbroncodilatador: obligatoria para confirmar.",
      "trap": "Creer que siempre hace falta la posbroncodilatador, también para descartar.",
      "cita": [
        {
          "donde": "GOLD 2027 Pocket Guide, Diagnosis, assessment and monitoring · Key points",
          "texto": "Pre-bronchodilator spirometry can be used to exclude a diagnosis of COPD."
        },
        {
          "donde": "GOLD 2027 Pocket Guide, Diagnosis, assessment and monitoring · Key points",
          "texto": "spirometry with post-bronchodilator FEV1/FVC < 0.7 is mandatory to establish the diagnosis of COPD."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: una espirometría prebroncodilatador sin obstrucción sirve para descartar la EPOC.",
        "No: la posbroncodilatador es obligatoria para confirmar; para descartar basta la prebroncodilatador.",
        "No: la espirometría prebroncodilatador sí puede descartar la EPOC; la tomografía no es necesaria para eso.",
        "No: la EPOC se confirma o se descarta con espirometría, no solo con la clínica."
      ]
    },
    {
      "id": "mi-c61",
      "tipo": "conducta",
      "topic": "Neumología · EPOC: escalar con una exacerbación moderada (GOLD 2026)",
      "difficulty": "dificil",
      "src": "gold26_cambios",
      "vignette": "Hombre de 68 años con EPOC en tratamiento de mantenimiento con un broncodilatador de acción larga. En el último año tuvo <span class='hy'>una sola exacerbación moderada</span>, tratada en casa con prednisolona y antibiótico, sin hospitalización. ¿Qué indica GOLD 2026?",
      "options": [
        "Esperar una segunda exacerbación antes de modificar el tratamiento",
        "Escalar solo si alguna exacerbación requirió hospitalización",
        "Considerar escalar el tratamiento: una exacerbación moderada ya basta",
        "Suspender el broncodilatador porque no previno la exacerbación"
      ],
      "correct": 2,
      "whyCorrect": "GOLD 2026 ajustó los criterios: incluso una exacerbación moderada o grave aumenta el riesgo de nuevos eventos, y ese umbral de una exacerbación moderada se usa ahora para considerar escalar el tratamiento. La meta es un estado de baja actividad, sin exacerbaciones.",
      "pearl": "GOLD 2026: la meta es «baja actividad de la enfermedad», sin exacerbaciones; una moderada ya justifica considerar escalar.",
      "trap": "Esperar más exacerbaciones o una hospitalización para actuar.",
      "cita": [
        {
          "donde": "GOLD Report 2026: Key Changes Summary, cambio iv",
          "texto": "The threshold of one moderate exacerbation should now be used to consider treatment escalation, with the aim of achieving a low disease activity state characterized by no exacerbations."
        },
        {
          "donde": "GOLD Report 2026: Key Changes Summary, cambio iv",
          "texto": "even one moderate or severe exacerbation prior to initiating maintenance pharmacological therapy increases the risk of subsequent events"
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: GOLD 2026 usa el umbral de una sola exacerbación moderada para considerar escalar.",
        "No: no hace falta una hospitalización; una exacerbación moderada ya es el umbral.",
        "Correcta: una exacerbación moderada ya basta para considerar escalar, buscando cero exacerbaciones.",
        "No: la meta es reducir la actividad de la enfermedad escalando, no retirar el tratamiento."
      ]
    },
    {
      "id": "mi-c62",
      "tipo": "conducta",
      "topic": "Neumología · EPOC: tamizaje de cáncer de pulmón",
      "difficulty": "residencia",
      "src": "gold27",
      "vignette": "Mujer de 63 años de zona rural, <span class='hy'>nunca fumadora</span>, con EPOC por <span class='hy'>humo de leña</span>. Leyó que las personas con EPOC deben hacerse una tomografía cada año. ¿Qué le recomiendas sobre el tamizaje de cáncer de pulmón?",
      "options": [
        "Tomografía de baja dosis cada año, como a los fumadores",
        "Radiografía de tórax cada año en lugar de tomografía",
        "No se recomienda: falta evidencia en EPOC no ligada al tabaco",
        "Tomografía de baja dosis solo si el FEV1 es menor de 50 %"
      ],
      "correct": 2,
      "whyCorrect": "GOLD recomienda una tomografía de baja dosis anual para tamizar cáncer de pulmón en los pacientes con antecedente de tabaquismo, como en la población general. En la EPOC no asociada al tabaco no se recomienda el tamizaje, por falta de evidencia.",
      "pearl": "Tamizaje de cáncer de pulmón en EPOC: tomografía de baja dosis anual si hay tabaquismo; no si la EPOC no es por tabaco.",
      "trap": "Extender el tamizaje a toda EPOC, sin mirar si hubo tabaquismo.",
      "cita": [
        {
          "donde": "GOLD 2027 Pocket Guide, COPD and multimorbidity · Key points",
          "texto": "An annual LDCT scan is recommended for lung cancer screening in patients with a smoking history, similar to recommendations for the general population. Screening for lung cancer in patients with COPD not associated with tobacco smoking is not recommended due to lack of evidence."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: la tomografía anual se recomienda a quienes tienen antecedente de tabaquismo; ella nunca fumó.",
        "No: el método de tamizaje que menciona GOLD es la tomografía de baja dosis, y en su caso no se recomienda tamizar.",
        "Correcta: en la EPOC no asociada al tabaco no se recomienda el tamizaje por falta de evidencia.",
        "No: GOLD no condiciona el tamizaje al FEV1 sino al antecedente de tabaquismo."
      ]
    },
    {
      "id": "mi-c63",
      "tipo": "conducta",
      "topic": "Neumología · EPOC: cigarrillo electrónico para dejar de fumar",
      "difficulty": "basica",
      "src": "gold27",
      "vignette": "Hombre de 57 años con EPOC que fuma 15 cigarrillos al día y quiere dejar de fumar. Pregunta si <span class='hy'>pasarse al cigarrillo electrónico</span> es la mejor forma. ¿Qué le ofreces?",
      "options": [
        "Cigarrillo electrónico: es la ayuda más segura y efectiva",
        "Consejería con reemplazo de nicotina o fármacos para dejar de fumar",
        "Reducir a 5 cigarrillos al día, sin otra ayuda",
        "Vareniclina sin consejería, porque la consejería no aporta"
      ],
      "correct": 1,
      "whyCorrect": "La consejería, el reemplazo de nicotina y la farmacoterapia aumentan de forma confiable la abstinencia a largo plazo. Por ahora no hay evidencia de la efectividad ni de la seguridad del cigarrillo electrónico como ayuda para dejar de fumar.",
      "pearl": "GOLD: no hay evidencia que apoye el cigarrillo electrónico para dejar de fumar.",
      "trap": "Recomendar el vapeo como si fuera un tratamiento probado.",
      "cita": [
        {
          "donde": "GOLD 2027 Pocket Guide, Prevention and management of COPD · Key points",
          "texto": "Nicotine replacement and pharmacotherapy reliably increase long-term smoking abstinence rates. Legislative smoking bans and counseling, delivered by healthcare professionals, improve quit rates. There is no evidence to support the effectiveness and safety of e-cigarettes as a smoking cessation aid at present."
        },
        {
          "donde": "GOLD 2027 Pocket Guide, Prevention and management of COPD · Key points",
          "texto": "All individuals who smoke should be strongly encouraged and supported to quit."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: GOLD dice que no hay evidencia de su efectividad ni de su seguridad para dejar de fumar.",
        "Correcta: consejería con reemplazo de nicotina o farmacoterapia aumentan la abstinencia a largo plazo.",
        "No: GOLD recomienda apoyar a todo fumador para dejar de fumar, no solo reducir.",
        "No: la consejería combinada con fármacos es más efectiva que cualquiera de las dos solas."
      ]
    },
    {
      "id": "mi-c64",
      "tipo": "diagnostico",
      "topic": "Neumología · EPOC: definición de exacerbación",
      "difficulty": "residencia",
      "src": "gold27",
      "vignette": "Mujer de 70 años con EPOC que consulta por <span class='hy'>más disnea, más tos y esputo purulento desde hace 4 días</span>, con taquipnea. ¿Qué es lo correcto sobre este cuadro?",
      "options": [
        "No es exacerbación: debe durar más de 14 días",
        "Es exacerbación, pero hay que buscar neumonía y otras causas",
        "Es exacerbación y requiere antibiótico por ser bacteriana",
        "No es exacerbación si no hay fiebre"
      ],
      "correct": 1,
      "whyCorrect": "La exacerbación es un evento agudo con empeoramiento de los síntomas en pocos días (hasta 14): más disnea, tos y esputo, a veces con taquipnea o taquicardia. Las infecciones y la contaminación son las causas más frecuentes, pero otras condiciones, como la neumonía, pueden simularla o empeorarla.",
      "pearl": "Exacerbación de EPOC: empeoramiento en pocos días, hasta 14. Siempre busca lo que la simula, empezando por la neumonía.",
      "trap": "Atribuir todo a una exacerbación bacteriana sin buscar neumonía u otras causas.",
      "cita": [
        {
          "donde": "GOLD 2027 Pocket Guide, Management of exacerbations · Key points",
          "texto": "An exacerbation of COPD is an acute event with symptoms worsening over a few days (up to 14 days) and characterized by increased dyspnea and/or cough and sputum that may be accompanied by tachypnea and/or tachycardia."
        },
        {
          "donde": "GOLD 2027 Pocket Guide, Management of exacerbations · Key points",
          "texto": "Although COPD exacerbations are most frequently caused by infections (viral, bacteria) or environmental pollutants, other conditions can mimic or worsen exacerbation-like symptoms. These include pneumonia,"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: el empeoramiento de la exacerbación ocurre en pocos días, hasta 14; no debe durar más.",
        "Correcta: cumple la definición, y otras condiciones como la neumonía pueden simularla o empeorarla.",
        "No: las causas más frecuentes son infecciones virales o bacterianas y la contaminación; no se asume una bacteria.",
        "No: la definición se basa en el empeoramiento de disnea, tos y esputo; no exige fiebre."
      ]
    },
    {
      "id": "mi-c65",
      "tipo": "conducta",
      "topic": "Urgencias · Atragantamiento en el adulto (AHA 2025)",
      "difficulty": "basica",
      "src": "aha_rcp",
      "vignette": "En un restaurante, un hombre de 55 años se lleva las manos al cuello: <span class='hy'>no puede hablar, no tose y está cianótico</span>. Está consciente. ¿Qué haces según la AHA 2025?",
      "options": [
        "5 golpes en la espalda y luego 5 compresiones abdominales, en ciclos",
        "Compresiones abdominales (Heimlich) solas hasta que expulse el objeto",
        "Barrido a ciegas con el dedo en la boca para sacar el objeto",
        "Animarlo a toser y esperar a que llegue la ambulancia"
      ],
      "correct": 0,
      "whyCorrect": "Es una obstrucción grave de la vía aérea por cuerpo extraño. La AHA 2025 indica ciclos repetidos de 5 golpes en la espalda seguidos de 5 compresiones abdominales hasta que salga el objeto o la persona pierda la conciencia. El nuevo algoritmo empieza con los golpes en la espalda.",
      "pearl": "AHA 2025: en la obstrucción grave del adulto ya no se empieza con Heimlich, sino con 5 golpes en la espalda.",
      "trap": "Empezar con las compresiones abdominales, como en las guías anteriores.",
      "cita": [
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult BLS · Foreign-Body Airway Obstruction",
          "texto": "2025 (Updated): For adults with severe FBAO, repeated cycles of 5 back blows (slaps) followed by 5 abdominal thrusts should be performed until the object is expelled or the person becomes unresponsive."
        },
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult BLS · Foreign-Body Airway Obstruction",
          "texto": "A new algorithm for the management of adult FBAO (Figure 6) was added to show the approach of using back blows as the initial maneuver, followed by abdominal thrusts."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "Correcta: ciclos de 5 golpes en la espalda seguidos de 5 compresiones abdominales.",
        "No: la AHA 2025 empieza con los golpes en la espalda y alterna con las compresiones abdominales.",
        "No: la maniobra indicada son ciclos de golpes en la espalda y compresiones abdominales.",
        "No: no puede toser ni hablar; es una obstrucción grave y hay que actuar de inmediato."
      ]
    },
    {
      "id": "mi-c66",
      "tipo": "conducta",
      "topic": "Urgencias · Atragantamiento: pierde la conciencia",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Estabas dando golpes en la espalda y compresiones abdominales a una mujer atragantada cuando <span class='hy'>pierde la conciencia</span> y cae al suelo. No respira con normalidad. ¿Qué haces?",
      "options": [
        "Seguir con las compresiones abdominales, ahora con ella en el suelo",
        "Dar 2 ventilaciones de rescate antes de cualquier otra maniobra",
        "RCP desde las compresiones; mirar la boca antes de ventilar",
        "Barrido a ciegas con el dedo y luego pulso carotídeo por 30 segundos"
      ],
      "correct": 2,
      "whyCorrect": "Si la persona pierde la conciencia, se inicia la RCP siguiendo el algoritmo de soporte vital básico del adulto: se empieza con las compresiones y se revisa si hay un objeto visible en la boca antes de dar las ventilaciones.",
      "pearl": "En el algoritmo de obstrucción de la AHA 2025: se mira la boca en busca de un objeto visible antes de dar las ventilaciones.",
      "trap": "Seguir con Heimlich en el suelo o hacer barridos a ciegas.",
      "cita": [
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult FBAO Algorithm (Figura 6)",
          "texto": "Start CPR until advanced care arrives; refer to adult BLS algorithm. • Start with compressions. • Check for visible object in mouth before giving breaths."
        },
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult BLS · Foreign-Body Airway Obstruction",
          "texto": "2025 (Updated): For adults with severe FBAO, repeated cycles of 5 back blows (slaps) followed by 5 abdominal thrusts should be performed until the object is expelled or the person becomes unresponsive."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: los ciclos de golpes y compresiones abdominales son hasta que pierde la conciencia; luego se inicia la RCP.",
        "No: la RCP empieza con las compresiones.",
        "Correcta: RCP empezando por las compresiones y revisando la boca en busca de un objeto visible antes de ventilar.",
        "No: el algoritmo indica revisar si hay un objeto visible en la boca antes de ventilar, y la RCP empieza con las compresiones."
      ]
    },
    {
      "id": "mi-c67",
      "tipo": "conducta",
      "topic": "Reanimación · Adrenalina en ritmo no desfibrilable",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Hombre de 70 años en paro cardiaco intrahospitalario. El monitor muestra <span class='hy'>asistolia</span>. Ya se inició RCP de alta calidad y hay acceso venoso. ¿Cuándo das la adrenalina?",
      "options": [
        "Después de 3 ciclos de RCP sin cambios en el ritmo",
        "Solo si no responde a una primera descarga del desfibrilador",
        "Después de intubar al paciente para asegurar la vía aérea",
        "Tan pronto como sea posible"
      ],
      "correct": 3,
      "whyCorrect": "En los adultos en paro con ritmo no desfibrilable (asistolia o actividad eléctrica sin pulso) es razonable administrar la adrenalina tan pronto como sea posible. La adrenalina se asocia con más retorno de la circulación espontánea en todos los ritmos, con mayor beneficio en los no desfibrilables.",
      "pearl": "Ritmo no desfibrilable: adrenalina cuanto antes. Ritmo desfibrilable: después de que fallen las primeras descargas.",
      "trap": "Esperar ciclos de RCP o la intubación para dar la adrenalina en asistolia.",
      "cita": [
        {
          "donde": "Part 9: Adult Advanced Life Support, 2025 AHA Guidelines for CPR and ECC, Vasopressor Medications",
          "texto": "With respect to timing, for adult patients in cardiac arrest with a nonshockable rhythm, it is reasonable to administer epinephrine as soon as feasible."
        },
        {
          "donde": "Part 9: Adult Advanced Life Support, 2025 AHA Guidelines for CPR and ECC, Vasopressor Medications",
          "texto": "Systematic reviews and meta-analyses of RCTs and cohort studies have found that epinephrine is associated with improved ROSC in all rhythms, but the benefit in shockable rhythms is less than in nonshockable rhythms."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: en ritmo no desfibrilable la adrenalina va tan pronto como sea posible, sin esperar ciclos.",
        "No: en ritmo no desfibrilable la adrenalina va tan pronto como sea posible, sin esperar otra intervención.",
        "No: no se espera a la vía aérea avanzada para dar la adrenalina.",
        "Correcta: en ritmo no desfibrilable, adrenalina tan pronto como sea posible."
      ]
    },
    {
      "id": "mi-c68",
      "tipo": "conducta",
      "topic": "Reanimación · Adrenalina en fibrilación ventricular",
      "difficulty": "dificil",
      "src": "aha_rcp",
      "vignette": "Mujer de 58 años en paro presenciado; el desfibrilador muestra <span class='hy'>fibrilación ventricular</span>. ¿Cuándo corresponde la primera dosis de adrenalina?",
      "options": [
        "Después de que fallen los primeros intentos de desfibrilación",
        "Antes de la primera descarga, para que el corazón responda mejor",
        "Al mismo tiempo que la primera descarga, sin pausar la RCP",
        "No se usa: en la FV bastan antiarrítmicos y descargas"
      ],
      "correct": 0,
      "whyCorrect": "En los adultos en paro con ritmo desfibrilable es razonable administrar la adrenalina después de que hayan fallado los primeros intentos de desfibrilación. Si la FV no responde a la desfibrilación, se puede considerar amiodarona o lidocaína.",
      "pearl": "FV o TV sin pulso refractaria a las descargas: amiodarona o lidocaína.",
      "trap": "Dar adrenalina antes de la primera descarga en un ritmo desfibrilable.",
      "cita": [
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult ALS · Vasopressor Medications",
          "texto": "2025 (Updated): In consideration of timing, for adult patients in cardiac arrest with a shockable rhythm, it is rea- sonable to administer epinephrine after initial defibrillation attempts have failed."
        },
        {
          "donde": "Part 9: Adult Advanced Life Support, 2025 AHA Guidelines for CPR and ECC, Antiarrhythmic Drugs",
          "texto": "For adults in cardiac arrest amiodarone or lido- caine may be considered for ventricular fibrillation (VF) or pulseless ventricular tachycardia (pVT) that is unresponsive to defibrillation."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "Correcta: en ritmo desfibrilable, adrenalina después de que fallen los primeros intentos de desfibrilación.",
        "No: en la FV lo primero es desfibrilar; la adrenalina va después de que fallen las primeras descargas.",
        "No: la adrenalina se da después de que fallen las primeras descargas, no con la primera.",
        "No: la adrenalina sí se usa en los ritmos desfibrilables, después de las primeras descargas."
      ]
    },
    {
      "id": "mi-c69",
      "tipo": "conducta",
      "topic": "Reanimación · Acceso vascular en el paro",
      "difficulty": "basica",
      "src": "aha_rcp",
      "vignette": "Adulto en paro cardiaco en urgencias; necesitas administrar medicamentos. ¿Qué acceso intentas primero?",
      "options": [
        "Intraóseo de entrada, porque es más rápido",
        "Endotraqueal, por el tubo, si ya está intubado",
        "Venoso periférico; intraóseo si no se logra",
        "Venoso central antes de cualquier medicamento"
      ],
      "correct": 2,
      "whyCorrect": "La AHA 2025 recomienda que los profesionales intenten primero un acceso venoso para administrar medicamentos en el adulto en paro. El acceso intraóseo es razonable si los intentos de acceso venoso no tienen éxito o no son factibles.",
      "pearl": "Paro del adulto: primero vena; si no se logra, intraóseo.",
      "trap": "Empezar por el intraóseo o esperar un catéter central para dar los medicamentos.",
      "cita": [
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult ALS · Initial Vascular Access",
          "texto": "2025 (Updated): It is recommended that health care professionals first attempt establishing IV access for drug admin- istration in adult patients in cardiac arrest."
        },
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult ALS · Initial Vascular Access",
          "texto": "2025 (Updated): Intraosseous (IO) access is reasonable if initial attempts at IV access are unsuccessful or not feasible for adult patients in cardiac arrest."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: en el adulto se intenta primero el acceso venoso; el intraóseo es para cuando este falla.",
        "No: la recomendación es intentar primero el acceso venoso.",
        "Correcta: primero acceso venoso; intraóseo si no se logra o no es factible.",
        "No: la recomendación es intentar primero un acceso venoso, no esperar un catéter central."
      ]
    },
    {
      "id": "mi-c70",
      "tipo": "conducta",
      "topic": "Reanimación · RCP en el adulto con obesidad",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Mujer de 45 años con <span class='hy'>obesidad grave</span> en paro cardiaco; aún no tiene vía aérea avanzada. Un compañero propone cambiar la técnica por su peso. ¿Qué indicas?",
      "options": [
        "Compresiones más lentas y menos profundas para no fracturar costillas",
        "Solo compresiones, sin ventilaciones, por la obesidad",
        "Ventilar 15:2 para compensar la menor distensibilidad",
        "La misma técnica: ciclos de 30 compresiones y 2 ventilaciones"
      ],
      "correct": 3,
      "whyCorrect": "La RCP del adulto con obesidad se hace con las mismas técnicas que en el paciente sin obesidad. Antes de colocar una vía aérea avanzada es razonable hacer ciclos de 30 compresiones seguidas de 2 ventilaciones, con el volumen suficiente para que el tórax se eleve.",
      "pearl": "Ventilación en el paro: el volumen que eleve visiblemente el tórax; evita tanto la hipo como la hiperventilación.",
      "trap": "Cambiar la técnica de RCP por la obesidad.",
      "cita": [
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult BLS · CPR for Adults With Obesity",
          "texto": "2025 (New): CPR for adults with obesity who are in cardiac arrest should be provided using the same techniques as for patients without obesity."
        },
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult BLS · Compression-to-Ventilation Ratio",
          "texto": "2025 (Updated): It is reasonable for lay rescuers and health care professionals to perform CPR with cycles of 30 com- pressions followed by 2 breaths before placement of an advanced airway (eg, supraglottic airway or endotracheal tube)."
        },
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult BLS · Ventilation",
          "texto": "2025 (Updated): When ventilating an adult patient in cardiac arrest, it is reasonable to give enough tidal volume to produce visible chest rise."
        },
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult BLS · Ventilation",
          "texto": "2025 (Updated): When providing breaths to adult patients in cardiac arrest, rescuers should avoid hypoventilation (too few breaths or too little volume) or hyperventilation (too many breaths or too large a volume)."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: la técnica es la misma que en el paciente sin obesidad.",
        "No: los profesionales hacen ciclos de 30 compresiones y 2 ventilaciones antes de la vía aérea avanzada.",
        "No: la relación es 30:2, igual que en cualquier adulto.",
        "Correcta: misma técnica que sin obesidad, con ciclos de 30:2 antes de la vía aérea avanzada."
      ]
    },
    {
      "id": "mi-c71",
      "tipo": "conducta",
      "topic": "Prescripción de ejercicio · Adulto sedentario asintomático",
      "difficulty": "basica",
      "src": "acc_ejercicio26",
      "vignette": "Hombre de 45 años, sedentario, sin síntomas ni enfermedad cardiovascular, con examen físico normal. Quiere empezar a hacer ejercicio y pregunta si antes necesita una prueba de esfuerzo. ¿Qué le dices?",
      "options": [
        "No la necesita: 150 min/semana moderados o 75 vigorosos",
        "Sí: prueba de esfuerzo antes de cualquier ejercicio moderado",
        "Sí: prueba de esfuerzo solo porque tiene más de 40 años",
        "No la necesita, pero solo puede caminar 20 minutos al día"
      ],
      "correct": 0,
      "whyCorrect": "La prueba de esfuerzo de rutina no es necesaria antes de prescribir ejercicio en la mayoría de las personas asintomáticas o clínicamente estables, y las pruebas innecesarias pueden ser una barrera para empezar. Los adultos deben acumular al menos 150 minutos por semana de actividad aeróbica moderada o 75 de vigorosa.",
      "pearl": "Componentes de la prescripción de ejercicio (principio FITT): frecuencia, intensidad, tiempo, tipo y progresión.",
      "trap": "Exigir una prueba de esfuerzo a toda persona sana antes de empezar.",
      "cita": [
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Exercise testing before physical activity recommendations",
          "texto": "Routine exercise testing is not required before exercise prescription for most asymptomatic or clinically stable individuals, and unnecessary testing may create barriers to exercise initiation."
        },
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Key points",
          "texto": "Adults should accumulate at least 150 min/wk of moderate-intensity aerobic physical activity or 75 min/wk of vigorous-intensity aerobic physical activity, recognizing that additional benefits generally occur with greater exercise volumes."
        },
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Key points",
          "texto": "The major components of exercise prescription include frequency, intensity, time (duration), type (mode), and progression (FITT principle)."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "Correcta: sin prueba de rutina; al menos 150 min/semana moderados o 75 vigorosos.",
        "No: la prueba de rutina no es necesaria en la mayoría de los asintomáticos y puede ser una barrera.",
        "No: en adultos asintomáticos sin enfermedad cardiovascular la edad sola no obliga a la prueba de esfuerzo.",
        "No: la meta es al menos 150 minutos por semana de actividad moderada, y hay más beneficio con más volumen."
      ]
    },
    {
      "id": "mi-c72",
      "tipo": "conducta",
      "topic": "Prescripción de ejercicio · Claudicación intermitente",
      "difficulty": "residencia",
      "src": "acc_ejercicio26",
      "vignette": "Hombre de 66 años con <span class='hy'>enfermedad arterial periférica y claudicación intermitente</span> a los 200 metros. ¿Qué ejercicio le prescribes?",
      "options": [
        "Reposo relativo, porque caminar empeora la isquemia del músculo",
        "Caminar solo hasta antes de sentir cualquier molestia",
        "Supervisado: caminar hasta claudicación moderada y descansar",
        "Natación exclusivamente, para no cargar las piernas"
      ],
      "correct": 2,
      "whyCorrect": "En la enfermedad arterial periférica sintomática con claudicación, el ejercicio supervisado o estructurado es el tratamiento de primera línea para mejorar la marcha, los síntomas, la función y la calidad de vida. Se camina en series hasta una molestia moderada o casi máxima, se descansa y se repite, progresando según la tolerancia.",
      "pearl": "Si no hay ejercicio supervisado o no puede caminar: programas comunitarios o alternativas como bicicleta, ergómetro de brazos o step.",
      "trap": "Indicar reposo o detener la caminata antes de que aparezca la claudicación.",
      "cita": [
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Peripheral artery disease",
          "texto": "Patients with symptomatic PAD and intermittent claudication should be referred to supervised or structured exercise therapy as first-line treatment to improve walking performance, symptoms, functional status, and quality of life."
        },
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Peripheral artery disease",
          "texto": "Walking exercise should be performed in repeated bouts to moderate or near-maximal claudication discomfort followed by rest, with gradual progression as tolerated."
        },
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Peripheral artery disease",
          "texto": "When supervised exercise is unavailable or walking is not feasible, community-based or individualized exercise programs and alternative modalities such as cycling, arm ergometry, or step exercise should be considered."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: el ejercicio supervisado es el tratamiento de primera línea de la claudicación.",
        "No: se camina hasta una molestia moderada o casi máxima, no hasta antes de que aparezca.",
        "Correcta: ejercicio supervisado, caminando en series hasta claudicación moderada o casi máxima, con descanso.",
        "No: la primera línea es la caminata; las alternativas se usan si caminar no es factible."
      ]
    },
    {
      "id": "mi-c73",
      "tipo": "conducta",
      "topic": "Prescripción de ejercicio · Presión arterial antes de entrenar",
      "difficulty": "residencia",
      "src": "acc_ejercicio26",
      "vignette": "Hombre de 60 años con hipertensión que va a su sesión de ejercicio. En reposo, antes de empezar, tiene <span class='hy'>PA 206/104 mmHg</span>, sin síntomas. ¿Qué haces?",
      "options": [
        "Entrenar con pesas pesadas y maniobra de Valsalva",
        "Entrenar a menor intensidad y vigilar los síntomas",
        "Entrenar normal: el ejercicio baja la presión arterial",
        "No entrenar hoy: la sistólica pasa de 200"
      ],
      "correct": 3,
      "whyCorrect": "El ejercicio no debe hacerse si la presión sistólica en reposo supera 200 mmHg o la diastólica supera 110 mmHg. En la hipertensión, el ejercicio aeróbico y de fuerza acompaña al tratamiento farmacológico, y se evita contener la respiración o la maniobra de Valsalva.",
      "pearl": "Ejercicio con hipertensión: no entrenar con PA en reposo > 200/110 mmHg; evitar la maniobra de Valsalva al levantar peso.",
      "trap": "Entrenar suave porque está asintomático.",
      "cita": [
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Hypertension",
          "texto": "Exercise should not be performed if resting systolic BP exceeds 200 mm Hg or diastolic BP exceeds 110 mm Hg."
        },
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Hypertension",
          "texto": "Individuals with hypertension benefit from regular exercise, and standard physical activity recommendations including aerobic and resistance exercise should accompany drug therapy for hypertension."
        },
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Hypertension",
          "texto": "Breath holding or a Valsalva maneuver can cause marked changes in BP and should be avoided"
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: con sistólica en reposo mayor de 200 no se entrena, y la maniobra de Valsalva se evita.",
        "No: con sistólica en reposo mayor de 200 mmHg no se hace ejercicio, ni a menor intensidad.",
        "No: el ejercicio regular ayuda, pero con sistólica en reposo mayor de 200 no se entrena.",
        "Correcta: con PA en reposo mayor de 200 de sistólica no se hace ejercicio."
      ]
    },
    {
      "id": "mi-c74",
      "tipo": "conducta",
      "topic": "Prescripción de ejercicio · Adulto mayor frágil",
      "difficulty": "residencia",
      "src": "acc_ejercicio26",
      "vignette": "Mujer de 82 años, <span class='hy'>frágil</span>: camina lento, se cansa rápido y tuvo una caída este año. Su hija pregunta qué ejercicio debe hacer. ¿Por dónde empiezas?",
      "options": [
        "Fuerza, equilibrio, movilidad y flexibilidad primero",
        "Caminata rápida de 30 minutos diarios desde la primera semana",
        "Ningún ejercicio, porque la fragilidad aumenta el riesgo de caídas",
        "Prueba de esfuerzo máxima antes de indicar cualquier actividad"
      ],
      "correct": 0,
      "whyCorrect": "En la persona frágil, el ejercicio se enfoca primero en la fuerza, el equilibrio, la movilidad y la flexibilidad, antes de progresar al ejercicio de resistencia aeróbica habitual. Al adulto mayor sin fragilidad se le indica ejercicio aeróbico moderado de 30 minutos o más la mayoría de los días.",
      "pearl": "Pruebas útiles en el adulto mayor: caminata de 6 minutos, Timed Up and Go, marcha de 4 metros y levantarse de la silla.",
      "trap": "Indicarle a una adulta frágil la misma caminata que a un adulto mayor sin fragilidad.",
      "cita": [
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Older adults (≥65 years)",
          "texto": "In individuals with frailty, exercise training should focus on increasing strength, balance, mobility, and flexibility before progressing to standard endurance exercise"
        },
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Older adults (≥65 years)",
          "texto": "For older adults without frailty, aim for moderate aerobic exercise for ≥30 min on most days of the week."
        },
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Older adults (≥65 years)",
          "texto": "6-minute walk test, Timed Up and Go, and 4-Meter Walk and Sit to Stand tests may be used in older adults to assess endurance"
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "Correcta: en la fragilidad, primero fuerza, equilibrio, movilidad y flexibilidad.",
        "No: los 30 minutos de aeróbico moderado son para el adulto mayor sin fragilidad.",
        "No: la fragilidad no contraindica el ejercicio; cambia el enfoque hacia fuerza y equilibrio.",
        "No: la prueba de esfuerzo máxima no es necesaria para empezar en la mayoría de las personas."
      ]
    },
    {
      "id": "mi-c75",
      "tipo": "conducta",
      "topic": "Prescripción de ejercicio · Angina estable",
      "difficulty": "residencia",
      "src": "acc_ejercicio26",
      "vignette": "Hombre de 62 años con <span class='hy'>angina estable</span> que aparece al subir dos pisos; en tratamiento médico óptimo. ¿Qué ejercicio le recomiendas?",
      "options": [
        "Evitar el ejercicio regular para no provocar la angina",
        "Entrenar a la intensidad que provoca el dolor, para adaptarse",
        "Ejercicio bajo el umbral de angina y rehabilitación cardiaca",
        "Solo ejercicio de fuerza máxima, porque el aeróbico produce angina"
      ],
      "correct": 2,
      "whyCorrect": "Los pacientes con angina estable deben hacer ejercicio con regularidad a una intensidad por debajo del umbral que les produce dolor torácico. A los pacientes con enfermedad cardiovascular que cumplen los criterios se les debe animar con fuerza a entrar a un programa de rehabilitación cardiaca.",
      "pearl": "Si no puede ir a rehabilitación cardiaca formal: progresar hacia 150 minutos por semana de actividad moderada.",
      "trap": "Prohibir el ejercicio o entrenar hasta provocar la angina.",
      "cita": [
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Key points · Chronic CVD",
          "texto": "Patients with stable angina should exercise regularly at an intensity below the threshold that provokes chest discomfort."
        },
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Key points · Chronic CVD",
          "texto": "Patients with CVD who are eligible should be strongly encouraged to participate in a CR program."
        },
        {
          "donde": "Exercise Prescriptions for Cardiovascular Health in Adults: 2026 ACC Scientific Statement, JACC 2026, Key points · Chronic CVD",
          "texto": "Patients unable to participate in formal CR should be counseled to progress toward at least 150 min/wk of moderate-intensity physical activity."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: deben hacer ejercicio regular, por debajo del umbral de angina.",
        "No: la intensidad debe estar por debajo del umbral que provoca el dolor torácico.",
        "Correcta: ejercicio regular por debajo del umbral de angina y rehabilitación cardiaca si cumple los criterios.",
        "No: la recomendación es ejercicio regular por debajo del umbral de angina."
      ]
    },
    {
      "id": "mi-c76",
      "tipo": "conducta",
      "topic": "Cardiología · Hipertensión grave sin daño agudo a órgano",
      "difficulty": "residencia",
      "src": "aha_hta25",
      "vignette": "Mujer de 68 años, hipertensa, en control de consulta externa con <span class='hy'>PA 196/112 mmHg</span>, asintomática. Examen neurológico, fondo de ojo, ECG y creatinina sin datos de daño agudo. ¿Qué haces?",
      "options": [
        "Nifedipino sublingual y repetir la toma en 30 minutos",
        "Ajustar el tratamiento oral y revisarla en pocos días",
        "Remitirla a urgencias para bajar la presión por vía IV",
        "Labetalol IV en la consulta hasta llegar a 140/90"
      ],
      "correct": 1,
      "whyCorrect": "Es hipertensión grave (más de 180/120) sin daño agudo a órgano, lo que antes se llamaba urgencia hipertensiva. La guía indica no bajarla de forma agresiva en el corto plazo ni con fármacos parenterales: se evalúa y se trata en la consulta externa, iniciando, reiniciando o intensificando a tiempo el tratamiento oral.",
      "pearl": "La pregunta ante la presión muy alta es una sola: ¿hay daño agudo a órgano? Sin daño, la guía americana ya no habla de «urgencia hipertensiva» sino de hipertensión grave.",
      "trap": "Bajarla rápido o mandarla a urgencias por la cifra, sin daño agudo a órgano.",
      "cita": [
        {
          "donde": "AHA/ACC 2025, 10 mensajes principales (mensaje 10)",
          "texto": "Severe hypertension in nonpregnant individuals, defined as blood pressure >180/120 mm Hg, without evidence of acute target organ damage, should be evaluated and treated in the outpatient setting with initiation, reinstitution, or intensification of oral antihypertensive medications in a timely manner."
        },
        {
          "donde": "AHA/ACC 2025, 6.2. Emergencias hipertensivas e hipertensión grave, sinopsis",
          "texto": "patients with severe hypertension without evidence of acute target organ damage (previously called hypertensive urgency) should not have aggressive BP lowering in the short-term or be given parenteral antihypertensive drug therapy."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: sin daño agudo a órgano la presión no se baja de forma agresiva en el corto plazo.",
        "Correcta: hipertensión grave sin daño agudo: tratamiento oral a tiempo, en la consulta externa.",
        "No: sin daño agudo a órgano se evalúa y se trata en la consulta externa, no por vía IV.",
        "No: sin daño agudo a órgano no se usan fármacos parenterales."
      ]
    },
    {
      "id": "mi-c77",
      "tipo": "conducta",
      "topic": "Cardiología · Hipertensión: cómo iniciar el tratamiento",
      "difficulty": "basica",
      "src": "aha_hta25",
      "vignette": "Hombre de 60 años, sin fragilidad, con <span class='hy'>152/96 mmHg confirmado</span> fuera del consultorio. No tiene enfermedad cardiovascular ni renal. ¿Cómo inicias el tratamiento farmacológico?",
      "options": [
        "Un betabloqueador solo y control en 3 meses",
        "Amlodipino solo y agregar otro si no llega a la meta",
        "IECA más ARA II juntos para un bloqueo completo",
        "Dos fármacos de distinta clase en una sola tableta"
      ],
      "correct": 3,
      "whyCorrect": "Tiene hipertensión estadio 2 (140/90 o más). La guía recomienda iniciar con dos fármacos de primera línea de distinta clase, idealmente en una sola tableta, para mejorar el control y la adherencia. Los de primera línea son tiazídicos, calcioantagonistas dihidropiridínicos de acción larga, IECA y ARA II. Un solo fármaco es razonable en el estadio 1 (130–139/80–89).",
      "pearl": "IECA, ARA II o inhibidor de renina, nunca juntos: no se recomiendan por el potencial de daño.",
      "trap": "Empezar con monoterapia por costumbre en el estadio 2.",
      "cita": [
        {
          "donde": "AHA/ACC 2025, 5.2.4. Monoterapia o combinación inicial, recomendación 1",
          "texto": "In adults with stage 2 hypertension (SBP ≥ 140 mm Hg and DBP ≥90 mm Hg), initiation of antihypertensive drug therapy with 2 first-line agents of different classes, ideally in a single-pill combination (SPC), is recommended to improve BP control and adherence."
        },
        {
          "donde": "AHA/ACC 2025, 5.2.4. Monoterapia o combinación inicial, recomendación 3",
          "texto": "In adults with hypertension, simultaneous use of an ACEi, ARB, and/or renin inhibitor in combination is not recommended due to the potential for harm."
        },
        {
          "donde": "AHA/ACC 2025, elección del fármaco inicial, texto de apoyo",
          "texto": "Strong RCT evidence supports 4 classes of first-line agents compared with placebo (thiazide-type diuretics, long-acting dihydropyridine CCB, and ACEi and ARB)"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: los de primera línea son tiazídicos, calcioantagonistas, IECA y ARA II, y en el estadio 2 se inicia con dos.",
        "No: en el estadio 2 se inicia con dos fármacos, no con uno solo.",
        "No: IECA y ARA II juntos no se recomiendan por el potencial de daño.",
        "Correcta: estadio 2: dos fármacos de primera línea de distinta clase, idealmente en una tableta."
      ]
    },
    {
      "id": "mi-c78",
      "tipo": "conducta",
      "topic": "Cardiología · Hipertensión resistente: antes del cuarto fármaco",
      "difficulty": "dificil",
      "src": "aha_hta25",
      "vignette": "Hombre de 54 años con hipertensión en tratamiento con un IECA, amlodipino y clortalidona a dosis máximas, con buen apego y técnica de medición correcta. En casa tiene 148/90. <span class='hy'>Potasio 4,2 mmol/L</span>. ¿Qué sigue?",
      "options": [
        "Agregar espironolactona sin más estudios",
        "Medir aldosterona y renina sin suspender casi ningún fármaco",
        "Suspender todos los antihipertensivos 4 semanas y medir aldosterona",
        "No buscar aldosteronismo: el potasio es normal"
      ],
      "correct": 1,
      "whyCorrect": "En la hipertensión resistente se recomienda tamizar aldosteronismo primario haya o no hipokalemia. Para medir aldosterona y renina se continúa la mayoría de los antihipertensivos (salvo el antagonista mineralocorticoide), con el potasio en rango normal. Si sigue sin control con IECA o ARA II, calcioantagonista y tiazídico tipo clortalidona, se agrega un antagonista mineralocorticoide.",
      "pearl": "Al medir aldosterona y renina, el potasio debe estar en rango normal para evitar un falso negativo.",
      "trap": "Descartar aldosteronismo porque el potasio es normal, o suspender todos los antihipertensivos antes de tamizar.",
      "cita": [
        {
          "donde": "AHA/ACC 2025, 3.2.3. Formas secundarias de hipertensión, recomendación 2",
          "texto": "In adults with resistant hypertension, screening for primary aldosteronism is recommended regardless of whether hypokalemia is present to increase rates of detection, diagnosis, and specific targeted therapy."
        },
        {
          "donde": "AHA/ACC 2025, Tabla 1 (3.2.3.1. Aldosteronismo primario)",
          "texto": "it is recommended to continue most antihypertensive medications (other than MRA) prior to initial screening to minimize barriers to or delays in screening."
        },
        {
          "donde": "AHA/ACC 2025, 3.2.3.1. Aldosteronismo primario, texto de apoyo",
          "texto": "Patients should have unrestricted salt intake, serum potassium in the normal range (to avoid false-negative testing), and ideally, MRA (eg, spironolactone or eplerenone) withdrawn for at least 4 weeks before testing."
        },
        {
          "donde": "AHA/ACC 2025, 5.6. Hipertensión resistente, recomendación 2",
          "texto": "addition of a MRA is recommended to control BP."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: primero se tamiza el aldosteronismo; la espironolactona idealmente se retira 4 semanas antes de medir.",
        "Correcta: aldosterona y renina continuando la mayoría de los antihipertensivos, aunque el potasio sea normal.",
        "No: se continúa la mayoría de los antihipertensivos; solo se retira el antagonista mineralocorticoide.",
        "No: en la hipertensión resistente se tamiza haya o no hipokalemia."
      ]
    },
    {
      "id": "mi-c79",
      "tipo": "conducta",
      "topic": "Neurología · Presión arterial en el ACV isquémico",
      "difficulty": "residencia",
      "src": "aha_hta25",
      "vignette": "Mujer de 74 años con ACV isquémico de 9 horas de evolución; <span class='hy'>no es candidata a trombólisis</span>. PA 196/104 mmHg. El residente quiere bajarla con labetalol IV. ¿Qué indicas?",
      "options": [
        "Bajarla con labetalol IV hasta 140/90 en la primera hora",
        "Nifedipino sublingual para una caída rápida y segura",
        "Bajarla a 185/110 antes de cualquier otra medida",
        "No tratarla: no supera 220/120 y no va a trombólisis"
      ],
      "correct": 3,
      "whyCorrect": "Con PA menor de 220/120, sin trombólisis ni trombectomía y sin otra condición que exija bajarla, iniciar o reiniciar el tratamiento en las primeras 48 a 72 horas del ACV isquémico no sirve para prevenir muerte ni discapacidad. Si fuera candidata a trombólisis, se bajaría antes a menos de 185/110.",
      "pearl": "Hemorragia intracerebral con sistólica de 150 a 220: bajarla a 130 a menos de 140 mmHg, y suspender los antihipertensivos si baja de 130.",
      "trap": "Bajar la presión rápido en el ACV isquémico, como si fuera una emergencia hipertensiva cualquiera.",
      "cita": [
        {
          "donde": "AHA/ACC 2025, 5.3.9.2. ACV isquémico agudo, recomendación 5",
          "texto": "In patients with BP <220/120 mm Hg who do not receive IV thrombolysis or endovascular treatment and do not have a comorbid condition requiring urgent antihypertensive treatment, initiating or reinitiating treatment of hypertension within the first 48 to 72 hours after an acute ischemic stroke is not effective to prevent death or disability."
        },
        {
          "donde": "AHA/ACC 2025, 5.3.9.2. ACV isquémico agudo, recomendación 2",
          "texto": "Patients who have elevated BP and are otherwise eligible for treatment with IV thrombolytics should have their BP lowered to SBP <185 mm Hg and DBP <110 mm Hg before IV thrombolytic therapy is initiated"
        },
        {
          "donde": "AHA/ACC 2025, 5.3.9.1. Hemorragia intracerebral aguda, recomendación 1",
          "texto": "it can be beneficial to immediately lower SBP to 130 to <140 mm Hg for at least 7 days after ICH to improve functional outcomes but stop antihypertensive medications if SBP <130 mm Hg."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con menos de 220/120 y sin trombólisis, iniciar tratamiento en las primeras 48 a 72 horas no sirve.",
        "No: con menos de 220/120 y sin trombólisis no se inicia antihipertensivo en las primeras 48 a 72 horas.",
        "No: bajarla a menos de 185/110 es para quien va a trombólisis, y ella no lo es.",
        "Correcta: menos de 220/120 y sin trombólisis: tratarla en las primeras 48 a 72 horas no sirve."
      ]
    },
    {
      "id": "mi-c80",
      "tipo": "conducta",
      "topic": "Cardiología · Medición correcta de la presión arterial",
      "difficulty": "basica",
      "src": "aha_hta25",
      "vignette": "En una brigada de salud, a un hombre de 50 años le toman la presión apenas llega caminando, sentado <span class='hy'>con las piernas cruzadas y hablando</span>, recién tomado un café: 146/92. ¿Qué haces?",
      "options": [
        "Diagnosticar hipertensión e iniciar tratamiento ya",
        "Repetirla tras 5 minutos de reposo, bien tomada",
        "Tomarla en el brazo opuesto y promediarla con esta cifra",
        "Usar un brazalete más pequeño para que ajuste"
      ],
      "correct": 1,
      "whyCorrect": "La toma no cumple la técnica: sin reposo, con las piernas cruzadas, hablando y con cafeína reciente. Se repite sentado, con la espalda apoyada y los pies en el piso, tras más de 5 minutos de reposo, sin hablar, con el brazo apoyado a la altura del corazón y el brazalete del tamaño correcto sobre el brazo descubierto. Una sola lectura no basta para decidir: se promedian 2 o más.",
      "pearl": "Cafeína, ejercicio y cigarrillo: nada en los 30 minutos previos. Brazalete del tamaño correcto, sobre el brazo descubierto.",
      "trap": "Diagnosticar hipertensión con una sola toma mal hecha.",
      "cita": [
        {
          "donde": "AHA/ACC 2025, figura 3: lista para la medición correcta en el consultorio (punto 5)",
          "texto": "Have the patient relax, sitting in a chair (feet on floor, legs uncrossed, and back supported) for more than 5 minutes of rest."
        },
        {
          "donde": "AHA/ACC 2025, figura 3 (puntos 1 y 6)",
          "texto": "The patient should avoid caffeine, exercise, and smoking for at least 30 minutes before measurement. … Neither the patient nor the clinician should talk during the rest period or during the measurement."
        },
        {
          "donde": "AHA/ACC 2025, figura 3 (puntos 3 y 4)",
          "texto": "Use the correct cuff size on a bare arm. The patient’s arm should be supported at heart level."
        },
        {
          "donde": "AHA/ACC 2025, 3.1.1. Medición correcta de la PA en el consultorio, texto de apoyo",
          "texto": "a single reading is inadequate for clinical decision-making."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: una sola lectura no basta para decidir, y menos una tomada sin la técnica correcta.",
        "Correcta: repetirla sentado, tras más de 5 minutos de reposo, sin hablar y con la técnica correcta.",
        "No: promediar con una medición mal tomada no corrige el error; hay que repetirla con técnica correcta tras el reposo.",
        "No: se usa el brazalete del tamaño correcto, no uno más pequeño."
      ]
    },
    {
      "id": "mi-c81",
      "tipo": "conducta",
      "topic": "Cardiología · Presión alta en el paciente hospitalizado",
      "difficulty": "residencia",
      "src": "aha_hta25",
      "vignette": "Hombre de 72 años hospitalizado por neumonía, sin antecedentes de daño a órgano. En la noche, la enfermera reporta <span class='hy'>PA 182/96 mmHg</span>; está asintomático y sin datos de daño agudo. ¿Qué haces?",
      "options": [
        "Labetalol IV ahora y repetir hasta 140/90",
        "Nifedipino sublingual como dosis de rescate",
        "No tratarla aguda; revisar su tratamiento oral",
        "Trasladarlo a cuidados intensivos para infusión IV"
      ],
      "correct": 2,
      "whyCorrect": "Es hipertensión grave sin daño agudo a órgano en un paciente hospitalizado por una causa no cardiaca. La guía marca como clase 3 (daño) dar dosis adicionales intermitentes de antihipertensivos IV u orales para bajarla de forma aguda: en estudios observacionales se asoció a más mortalidad intrahospitalaria, lesión renal aguda y estancia prolongada. Además, la presión baja sola, sin fármacos, en el 40 a 50 % de estos pacientes.",
      "pearl": "Sin daño agudo, la guía americana ya no habla de «urgencia hipertensiva» sino de hipertensión grave.",
      "trap": "Usar labetalol IV o una dosis oral de rescate por la cifra de la noche.",
      "cita": [
        {
          "donde": "AHA/ACC 2025, Tabla 1 (6.2, recomendación nueva, clase 3: daño)",
          "texto": "For adults with severe hypertension (>180/120 mm Hg) who are hospitalized for noncardiac conditions without evidence of acute target organ damage, intermittent use of additional intravenous or oral antihypertensive medications are not recommended to acutely reduce BP."
        },
        {
          "donde": "AHA/ACC 2025, 6.2. Emergencias hipertensivas e hipertensión grave, texto de apoyo 4",
          "texto": "spontaneous falls in BP without any antihypertensive agents occur commonly, at a rate of 40% to 50%."
        },
        {
          "donde": "AHA/ACC 2025, 6.2. Emergencias hipertensivas e hipertensión grave, texto de apoyo 4",
          "texto": "associated with increased risk of in-hospital mortality, AKI, and prolonged hospital stay."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: los antihipertensivos IV intermitentes para bajarla de forma aguda son clase 3: daño.",
        "No: tampoco se recomiendan dosis orales adicionales para bajarla de forma aguda.",
        "Correcta: sin daño agudo, no se baja de forma aguda; en el 40 a 50 % la presión cae sola.",
        "No: sin daño agudo a órgano no hay emergencia que justifique una infusión IV."
      ]
    },
    {
      "id": "mi-c82",
      "tipo": "conducta",
      "topic": "Neumología · EPOC: grupo ABE y tratamiento inicial",
      "difficulty": "residencia",
      "src": "gold27",
      "vignette": "Hombre de 66 años, exfumador, con EPOC confirmada por espirometría (FEV1 58 % del predicho) y sin tratamiento de mantenimiento. Tiene disnea mMRC 2 y <span class='hy'>ninguna exacerbación en el último año</span>. Según GOLD 2027, ¿cuál es su grupo y cómo inicias el tratamiento?",
      "options": [
        "Grupo B: LABA más LAMA, idealmente en un solo inhalador",
        "Grupo A: un LAMA solo, porque no ha tenido exacerbaciones",
        "Grupo E: LABA más LAMA más corticoide inhalado desde el inicio",
        "GOLD 2: solo un broncodilatador de acción corta a demanda"
      ],
      "correct": 0,
      "whyCorrect": "Sin exacerbaciones moderadas ni graves en el último año y con mMRC de 2 o más, es grupo B. En GOLD 2027, el grupo B inicia con LABA más LAMA; un solo inhalador puede ser más cómodo y eficaz, y mejora la adherencia. El tratamiento inicial se decide por las exacerbaciones y los síntomas; el FEV1 da el grado (GOLD 2: 50 a 79 %).",
      "pearl": "ABE: E = una o más exacerbaciones moderadas o graves en el último año. Sin ellas: A (mMRC 0–1, CAAT < 10) o B (mMRC ≥ 2, CAAT ≥ 10). GOLD 2027 usa el CAAT.",
      "trap": "Darle un LAMA solo porque no ha tenido exacerbaciones: con mMRC 2 es grupo B, no A.",
      "cita": [
        {
          "donde": "GOLD 2027 Pocket Guide, figura 2.14: herramienta de evaluación ABE",
          "texto": "One or more (≥ 1) moderate or severe exacerbations in the previous year → E · Zero (0) moderate or severe exacerbations in the previous year → A: mMRC 0-1, CAAT < 10 · B: mMRC ≥ 2, CAAT ≥ 10"
        },
        {
          "donde": "GOLD 2027 Pocket Guide, figura 3.8: tratamiento farmacológico inicial",
          "texto": "GROUP B LABA + LAMA* … *Single inhaler therapy may be more convenient and effective than multiple inhalers; single inhalers improve adherence to treatment."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: sin exacerbaciones y con mMRC 2: grupo B, que inicia con LABA más LAMA.",
        "No: con mMRC de 2 o más es grupo B, no A; el LAMA solo es para el grupo A.",
        "No: sin exacerbaciones en el último año no es grupo E.",
        "No: el grupo B inicia con LABA más LAMA de mantenimiento."
      ]
    },
    {
      "id": "mi-c83",
      "tipo": "conducta",
      "topic": "Neumología · EPOC: primer inhalador del grupo E",
      "difficulty": "residencia",
      "src": "gold27",
      "vignette": "Mujer de 71 años, recién diagnosticada de EPOC y sin inhaladores de mantenimiento, que en los 12 meses previos requirió prednisolona dos veces por <span class='hy'>crisis moderadas tratadas en casa</span>. Su hemograma muestra <span class='hy'>350 eosinófilos por microlitro</span>. ¿Con qué inicias según GOLD 2027?",
      "options": [
        "Un LAMA solo y reevaluarla en la consulta de 3 meses",
        "LABA más corticoide inhalado, sin agregar un LAMA",
        "Ningún inhalador fijo hasta una tercera exacerbación",
        "LABA más LAMA, y considerar agregar el corticoide"
      ],
      "correct": 3,
      "whyCorrect": "Con una o más exacerbaciones moderadas o graves en el último año es grupo E. GOLD 2027 inicia con LABA más LAMA y, con eosinófilos de 300 o más, considera la triple terapia (LABA más LAMA más corticoide inhalado). Entre los factores para agregar el corticoide, los eosinófilos de 300 o más lo favorecen fuertemente.",
      "pearl": "Grupo E: LABA + LAMA; considerar LABA + LAMA + ICS si los eosinófilos son ≥ 300.",
      "trap": "Iniciar con LABA más corticoide inhalado sin LAMA, o esperar más exacerbaciones.",
      "cita": [
        {
          "donde": "GOLD 2027 Pocket Guide, figura 2.14: herramienta de evaluación ABE",
          "texto": "One or more (≥ 1) moderate or severe exacerbations in the previous year → E · Zero (0) moderate or severe exacerbations in the previous year → A: mMRC 0-1, CAAT < 10 · B: mMRC ≥ 2, CAAT ≥ 10"
        },
        {
          "donde": "GOLD 2027 Pocket Guide, figura 3.8: tratamiento farmacológico inicial",
          "texto": "GROUP E LABA + LAMA* consider LABA+LAMA+ICS* if blood eos ≥ 300"
        },
        {
          "donde": "GOLD 2027 Pocket Guide, figura 3.10: factores para iniciar corticoide inhalado",
          "texto": "STRONGLY FAVORS USE … Blood eosinophils ≥ 300 cells/µL"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con una o más exacerbaciones moderadas es grupo E, que inicia con LABA más LAMA.",
        "No: el grupo E inicia con LABA más LAMA, no con LABA más corticoide.",
        "No: una o más exacerbaciones moderadas o graves ya la ubican en el grupo E.",
        "Correcta: grupo E: LABA más LAMA y, con eosinófilos de 300 o más, considerar la triple."
      ]
    },
    {
      "id": "mi-c84",
      "tipo": "conducta",
      "topic": "Neumología · EPOC: escalar sin corticoide inhalado",
      "difficulty": "dificil",
      "src": "gold27",
      "vignette": "Exfumador de 69 años que, pese a usar bien su LABA con LAMA, ha tenido <span class='hy'>dos crisis moderadas</span> que obligaron a antibiótico y esteroide oral desde enero. Recuento eosinofílico: <span class='hy'>80/µL</span>. FEV1 42 %, sin expectoración crónica. ¿Siguiente paso según GOLD 2027?",
      "options": [
        "Agregar corticoide inhalado: tuvo dos exacerbaciones",
        "Agregar roflumilast, aunque no tenga bronquitis crónica",
        "Considerar azitromicina; el corticoide no le conviene",
        "Iniciar dupilumab por las exacerbaciones repetidas"
      ],
      "correct": 2,
      "whyCorrect": "Con eosinófilos menores de 100, el seguimiento de GOLD 2027 no lleva al corticoide inhalado sino a roflumilast o azitromicina. El roflumilast es para FEV1 menor de 50 % con bronquitis crónica, que él no tiene; la azitromicina se prefiere en exfumadores. Los eosinófilos menores de 100 están en contra del corticoide inhalado.",
      "pearl": "Exacerbaciones con LABA + LAMA: eosinófilos ≥ 100 → triple; < 100 → roflumilast (FEV1 < 50 % y bronquitis crónica) o azitromicina (de preferencia en exfumadores).",
      "trap": "Agregar corticoide inhalado por las exacerbaciones sin mirar los eosinófilos.",
      "cita": [
        {
          "donde": "GOLD 2027 Pocket Guide, figura 3.9: tratamiento farmacológico de seguimiento",
          "texto": "LABA + LAMA → if blood eos < 100 → Roflumilast if FEV1 < 50% & chronic bronchitis · Azithromycin preferentially in former smokers; if blood eos ≥ 100 → LABA + LAMA + ICS"
        },
        {
          "donde": "GOLD 2027 Pocket Guide, figura 3.10: factores para iniciar corticoide inhalado",
          "texto": "AGAINST USE: Repeated pneumonia events · Blood eosinophils < 100 cells/µL · History of mycobacterial infection"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con eosinófilos menores de 100, el corticoide inhalado está en contra.",
        "No: el roflumilast es para FEV1 menor de 50 % con bronquitis crónica, y no la tiene.",
        "Correcta: eosinófilos menores de 100: azitromicina, de preferencia en exfumadores, y no corticoide.",
        "No: el biológico es para quien ya está en triple terapia y tiene eosinófilos de 300 o más."
      ]
    },
    {
      "id": "mi-c85",
      "tipo": "conducta",
      "topic": "Neumología · EPOC: terapia biológica",
      "difficulty": "dificil",
      "src": "gold27",
      "vignette": "Paciente de 64 años con triple terapia inhalada y buena adherencia, que sigue con tos productiva diaria. Este año presentó <span class='hy'>dos agudizaciones moderadas</span>; eosinofilia sanguínea de <span class='hy'>420/µL</span>. ¿Qué agregarías según GOLD 2027?",
      "options": [
        "Retirar el corticoide inhalado por la falta de respuesta",
        "Un biológico como dupilumab, por la bronquitis crónica",
        "Cambiar a LABA más LAMA y repetir los eosinófilos",
        "Agregar teofilina como siguiente escalón de terapia"
      ],
      "correct": 1,
      "whyCorrect": "Ya está en triple terapia, tuvo dos exacerbaciones moderadas y tiene eosinófilos de 300 o más: GOLD 2027 lleva a terapia biológica, con dupilumab si hay bronquitis crónica (tos productiva crónica por 3 meses en el último año) o mepolizumab. Con eosinófilos de 300 o más, retirar el corticoide se asocia más a nuevas exacerbaciones.",
      "pearl": "Biológicos en EPOC: en triple terapia, con 2 exacerbaciones moderadas o 1 grave y eosinófilos ≥ 300: dupilumab (si hay bronquitis crónica) o mepolizumab.",
      "trap": "Retirar el corticoide inhalado con eosinófilos altos.",
      "cita": [
        {
          "donde": "GOLD 2027 Pocket Guide, figura 3.9: tratamiento farmacológico de seguimiento",
          "texto": "LABA + LAMA + ICS → if two moderate or one severe exacerbation AND if blood eos ≥ 300 → Biologic Therapy: Dupilumab (if chronic bronchitis) · Mepolizumab"
        },
        {
          "donde": "GOLD 2027 Pocket Guide, figura 3.9, nota c",
          "texto": "Patient-reported history of chronic bronchitis (chronic productive cough) for 3 months in the year up to screening, absent other known causes."
        },
        {
          "donde": "GOLD 2027 Pocket Guide, figura 3.9, nota final",
          "texto": "In case of blood eosinophils ≥ 300 cells/µl de-escalation is more likely to be associated with the development of exacerbations."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con eosinófilos de 300 o más, retirar el corticoide se asocia más a nuevas exacerbaciones.",
        "Correcta: triple terapia, dos exacerbaciones moderadas y eosinófilos de 300 o más: biológico.",
        "No: bajar a LABA más LAMA con eosinófilos de 300 o más se asocia más a exacerbaciones.",
        "No: con dos exacerbaciones y eosinófilos de 300 o más, el siguiente paso es un biológico."
      ]
    },
    {
      "id": "mi-c86",
      "tipo": "conducta",
      "topic": "Neumología · EPOC: disnea persistente",
      "difficulty": "residencia",
      "src": "gold27",
      "vignette": "Hombre de 72 años con EPOC en tratamiento con LABA más LAMA y buena técnica. <span class='hy'>No ha tenido exacerbaciones</span>, pero tiene disnea persistente que lo limita. ¿Qué plantea GOLD 2027?",
      "options": [
        "Revisar el inhalador, rehabilitar y buscar otras causas",
        "Agregar un corticoide inhalado para mejorar la disnea diaria",
        "Iniciar azitromicina diaria y mantenerla por tiempo indefinido",
        "Pasar a un solo broncodilatador para comparar"
      ],
      "correct": 0,
      "whyCorrect": "La disnea persistente con LABA más LAMA no se maneja agregando corticoide inhalado. GOLD 2027 propone considerar cambiar de dispositivo o de moléculas, implementar o intensificar el tratamiento no farmacológico, considerar agregar ensifentrina e investigar y tratar otras causas de disnea. El corticoide, el roflumilast y la azitromicina están en la rama de las exacerbaciones.",
      "pearl": "Disnea persistente en LABA + LAMA: dispositivo, tratamiento no farmacológico, ensifentrina y otras causas. Exacerbaciones: corticoide inhalado, roflumilast o azitromicina según los eosinófilos.",
      "trap": "Agregar corticoide inhalado por la disnea en un paciente sin exacerbaciones.",
      "cita": [
        {
          "donde": "GOLD 2027 Pocket Guide, figura 3.9: tratamiento farmacológico de seguimiento",
          "texto": "IF PERSISTENT DYSPNEA … Consider switching inhaler device or molecules · Implement or escalate non-pharmacological treatment(s) · Consider adding ensifentrine · Investigate (and treat) other causes of dyspnea"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: revisar el dispositivo, intensificar lo no farmacológico, considerar ensifentrina y buscar otras causas.",
        "No: en la rama de disnea persistente no se agrega corticoide inhalado.",
        "No: la azitromicina está en la rama de exacerbaciones, y él no las tiene.",
        "No: la rama de disnea parte de LABA más LAMA y no propone volver a uno solo."
      ]
    },
    {
      "id": "mi-c87",
      "tipo": "datos",
      "topic": "Reanimación · Profundidad de las compresiones (ILCOR 2026)",
      "difficulty": "basica",
      "src": "ilcor26",
      "vignette": "Durante una RCP en un adulto de contextura promedio, el dispositivo de retroalimentación marca compresiones de <span class='hy'>7 cm</span> de profundidad, a 110 por minuto, y el reanimador se apoya en el tórax entre una y otra. ¿Qué le corriges?",
      "options": [
        "Unos 5 cm, sin pasar de 6, dejando reexpandir el tórax",
        "Nada: más profundidad da más flujo cerebral al paciente",
        "Subir la frecuencia a 130 por minuto para compensar",
        "Comprimir 4 cm para equilibrar flujo y fracturas costales"
      ],
      "correct": 0,
      "whyCorrect": "ILCOR recomienda comprimir aproximadamente 5 cm, evitar profundidades excesivas (más de 6 cm en un adulto promedio) y no apoyarse en el tórax entre compresiones para permitir su reexpansión completa. La frecuencia recomendada es de 100 a 120 por minuto, así que 110 está bien.",
      "pearl": "Compresiones de calidad en el adulto: 100 a 120 por minuto, unos 5 cm (no más de 6) y reexpansión completa del tórax.",
      "trap": "Creer que «más profundo es mejor» o compensar un error de profundidad cambiando la frecuencia.",
      "cita": [
        {
          "donde": "ILCOR 2026 CoSTR, BLS: componentes de las compresiones",
          "texto": "We recommend a chest compression depth of approximately 5 cm (2 inches) (strong recommendation, low-certainty evidence) while avoiding excessive chest compression depths (>6 cm [>2.4 inches] in an average adult) during manual CPR"
        },
        {
          "donde": "ILCOR 2026 CoSTR, BLS: componentes de las compresiones",
          "texto": "We suggest that rescuers performing manual CPR avoid leaning on the chest between compressions to allow full chest wall recoil"
        },
        {
          "donde": "ILCOR 2026 CoSTR, BLS: componentes de las compresiones",
          "texto": "We recommend a manual chest compression rate of 100 to 120/ min"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: unos 5 cm, sin pasar de 6 cm, y sin apoyarse para que el tórax se reexpanda.",
        "No: ILCOR recomienda evitar las profundidades mayores de 6 cm en un adulto promedio.",
        "No: la frecuencia recomendada es de 100 a 120 por minuto; subirla reduce la profundidad y el llenado del tórax.",
        "No: la profundidad recomendada es de unos 5 cm sin pasar de 6; 4 cm es insuficiente."
      ]
    },
    {
      "id": "mi-c88",
      "tipo": "datos",
      "topic": "Reanimación · Ventilación con vía aérea avanzada (ILCOR 2026)",
      "difficulty": "residencia",
      "src": "ilcor26",
      "vignette": "Hombre de 58 años en paro cardiaco intrahospitalario; ya está <span class='hy'>intubado</span> y el equipo hace compresiones continuas. El residente ventila con la bolsa unas 25 veces por minuto «para oxigenar mejor». ¿Qué indicas?",
      "options": [
        "Seguir a 25 por minuto mientras dure la RCP",
        "Pausar las compresiones antes de cada ventilación dada",
        "Ventilar solo si la saturación baja de 90 %",
        "10 ventilaciones por minuto, una cada 6 segundos"
      ],
      "correct": 3,
      "whyCorrect": "Con compresiones continuas en el adulto, ILCOR sugiere 10 ventilaciones por minuto (una cada 6 segundos), con o sin vía aérea avanzada; sin compresiones continuas, 2 ventilaciones por cada 30 compresiones. El volumen debe producir una elevación visible del tórax (400 a 600 mL si se puede medir) y se usa la mayor concentración de oxígeno posible.",
      "pearl": "Paro en el adulto: 30:2, o 10 ventilaciones por minuto con compresiones continuas. Volumen: 400–600 mL (6–10 mL/kg de peso ideal).",
      "trap": "Hiperventilar durante la RCP con la idea de oxigenar mejor.",
      "cita": [
        {
          "donde": "ILCOR 2026 CoSTR, BLS: ventilación durante la RCP",
          "texto": "We suggest delivering 2 ventilations for every 30 compressions or 10 ventilations per minute (1 ventilation every 6 seconds) for continuous compressions in adults with cardiac arrest with or without an advanced airway"
        },
        {
          "donde": "ILCOR 2026 CoSTR, BLS: ventilación durante la RCP",
          "texto": "When tidal volume can be measured, we suggest delivering a tidal volume of 400 to 600 mL (or 6–10 mL/kg of ideal or predicted body weight)"
        },
        {
          "donde": "ILCOR 2026 CoSTR, ALS: oxígeno durante la RCP",
          "texto": "We suggest using the highest possible inspired oxygen concentration during CPR"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con compresiones continuas se sugieren 10 ventilaciones por minuto, no 25.",
        "No: con compresiones continuas se ventila sin pausarlas, una vez cada 6 segundos.",
        "No: se ventila a 10 por minuto durante toda la RCP, con la mayor concentración de oxígeno posible.",
        "Correcta: con compresiones continuas, 10 ventilaciones por minuto (una cada 6 segundos)."
      ]
    },
    {
      "id": "mi-c89",
      "tipo": "conducta",
      "topic": "Reanimación · Trombolíticos durante la RCP (ILCOR 2026)",
      "difficulty": "residencia",
      "src": "ilcor26",
      "vignette": "Mujer de 67 años con paro cardiaco extrahospitalario en asistolia, <span class='hy'>sin sospecha de tromboembolismo pulmonar</span>. Tras 15 minutos de RCP con adrenalina, un colega propone alteplasa «por si es un infarto». ¿Qué dices?",
      "options": [
        "No: el trombolítico de rutina en el paro no mejora los desenlaces",
        "Sí: la alteplasa en todo paro prolongado mejora la supervivencia",
        "Sí, pero solo si el paro ocurre fuera del hospital, como en este caso",
        "Sí, si lleva más de 10 minutos de RCP sin respuesta en asistolia"
      ],
      "correct": 0,
      "whyCorrect": "ILCOR recomienda no administrar trombolíticos de rutina durante la RCP: en los ensayos aleatorizados no mejoraron ningún desenlace crítico ni importante. Esto no reemplaza la recomendación específica para el paro asociado a tromboembolismo pulmonar, que no cambia. Tampoco se usa hidroxietilalmidón durante la RCP ni tras el retorno de la circulación.",
      "pearl": "Paro sin causa definida: sin trombolítico de rutina y sin líquidos de rutina. El paro por TEP tiene su propia recomendación.",
      "trap": "Trombolizar a ciegas un paro prolongado «por si acaso».",
      "cita": [
        {
          "donde": "ILCOR 2026 CoSTR, ALS: trombolíticos durante la RCP",
          "texto": "We recommend against the routine administration of thrombolytics during CPR for the treatment of cardiac arrest (strong recommendation, moderate-certainty evidence)."
        },
        {
          "donde": "ILCOR 2026 CoSTR, ALS: trombolíticos durante la RCP",
          "texto": "This recommendation does not replace the existing treatment recommendation specifically for cardiac arrest associated with pulmonary embolism, which remains unchanged."
        },
        {
          "donde": "ILCOR 2026 CoSTR, ALS: líquidos durante la RCP",
          "texto": "We recommend against the use of hydroxyethyl starch solutions during CPR or after ROSC"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: el trombolítico de rutina durante la RCP no mejoró ningún desenlace crítico ni importante.",
        "No: ILCOR recomienda no dar trombolíticos de rutina durante la RCP.",
        "No: la recomendación contra el trombolítico de rutina no depende del lugar del paro.",
        "No: la asistolia prolongada por sí sola no es indicación de trombolisis sin sospecha de tromboembolismo pulmonar."
      ]
    },
    {
      "id": "mi-c90",
      "tipo": "conducta",
      "topic": "Reanimación · Ahogamiento: qué hace el rescatista lego (ILCOR 2026)",
      "difficulty": "residencia",
      "src": "ilcor26",
      "vignette": "En un río, unos bañistas sacan del agua a un hombre de 30 años que no respira. Un transeúnte sin entrenamiento en salud va a ayudar mientras llega la ambulancia. ¿Qué secuencia le indicas por teléfono?",
      "options": [
        "Cinco ventilaciones de rescate antes de empezar",
        "Ponerlo de lado para que salga el agua primero",
        "Maniobra de Heimlich para sacar el agua del pulmón",
        "Empezar por las compresiones (CAB)"
      ],
      "correct": 3,
      "whyCorrect": "Para el rescatista lego, ILCOR recomienda empezar por las compresiones (CAB) en el adulto con paro por ahogamiento, igual que en cualquier paro. Son los profesionales de la salud y quienes tienen el deber de rescatar (como los salvavidas) quienes deben considerar ventilar primero (ABC). La RCP se inicia y se mantiene hasta tener el DEA listo.",
      "pearl": "Ahogamiento: lego, compresiones primero; profesional o salvavidas, considerar ventilar primero.",
      "trap": "Pedirle al lego que ventile primero, una conducta que ILCOR reserva para profesionales y salvavidas.",
      "cita": [
        {
          "donde": "ILCOR 2026 CoSTR, BLS: paro por ahogamiento",
          "texto": "We recommend a compression-first strategy (CAB) for laypeople providing resuscitation for adults in cardiac arrest caused by drowning (good practice statement)."
        },
        {
          "donde": "ILCOR 2026 CoSTR, BLS: paro por ahogamiento",
          "texto": "Health care professionals and those trained and with a duty to respond to drowning (eg, lifeguards) should consider providing rescue breaths or ventilation first (ABC), before chest compressions (good practice statement)."
        },
        {
          "donde": "ILCOR 2026 CoSTR, BLS: paro por ahogamiento",
          "texto": "We recommend that CPR should be started first and continued until an AED has been obtained and is ready for use for adults and children in cardiac arrest caused by drowning (good practice statement)."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: ventilar primero es para profesionales y salvavidas; el lego empieza por las compresiones.",
        "No: la RCP se inicia de inmediato y se mantiene hasta tener el DEA listo.",
        "No: no está entre lo indicado; el lego empieza por las compresiones.",
        "Correcta: el rescatista lego empieza por las compresiones (CAB), como en cualquier paro."
      ]
    },
    {
      "id": "mi-c91",
      "tipo": "conducta",
      "topic": "Reumatología · Arteritis de células gigantes: qué hacer primero",
      "difficulty": "residencia",
      "src": "nejm_gca26",
      "vignette": "Mujer de 74 años con 3 semanas de cefalea temporal nueva, <span class='hy'>claudicación mandibular</span> y VSG de 82 mm/h. Sin síntomas visuales. Mañana puede verla reumatología. ¿Qué haces hoy?",
      "options": [
        "Esperar la biopsia para no alterar el resultado",
        "Prednisona 40–60 mg y ecografía urgente",
        "Prednisona 10 mg y biopsia en 2 semanas",
        "Resonancia cerebral urgente antes de decidir el tratamiento"
      ],
      "correct": 1,
      "whyCorrect": "Con alta sospecha clínica, el reto es confirmar pronto el diagnóstico sin retrasar el tratamiento por el riesgo de complicaciones isquémicas, sobre todo la pérdida visual permanente. EULAR recomienda iniciar prednisona oral a 40–60 mg al día. La prueba de primera línea es la ecografía de las arterias temporales y axilares, con remisión a una clínica de vía rápida en 24 a 48 horas.",
      "pearl": "Arteritis de células gigantes: con alta sospecha, se trata ya; la ecografía temporal y axilar se hace lo antes posible.",
      "trap": "Retrasar los glucocorticoides esperando la biopsia o la imagen.",
      "cita": [
        {
          "donde": "NEJM 2026, arteritis de células gigantes (revisión), diagnóstico",
          "texto": "Given the risk of rapidly evolving ischemic complications, a central clinical challenge is to obtain diagnostic confirmation promptly while ensuring that treatment is not delayed, particularly when clinical suspicion is high."
        },
        {
          "donde": "NEJM 2026, arteritis de células gigantes (revisión), imagen",
          "texto": "Current European Alliance of Associations for Rheumatology (EULAR) imaging recommendations support ultrasonography of the temporal and axillary arteries as the first-line test for suspected cranial and large-vessel giant-cell arteritis"
        },
        {
          "donde": "NEJM 2026, arteritis de células gigantes (revisión), tratamiento",
          "texto": "advise initiating oral prednisone (or prednisolone) at 40 to 60 mg daily, tapering to 15 to 20 mg daily within 2 to 3 months, and discontinuing glucocorticoid therapy within 12 to 18 months."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con alta sospecha, el tratamiento no se retrasa por el riesgo isquémico.",
        "Correcta: prednisona 40–60 mg sin retrasar el tratamiento, y ecografía temporal y axilar pronto.",
        "No: esa dosis no previene la ceguera; con sospecha alta se da 40 a 60 mg desde hoy.",
        "No: no define la conducta y retrasa el corticoide que previene la pérdida de la visión."
      ]
    },
    {
      "id": "mi-c92",
      "tipo": "conducta",
      "topic": "Reumatología · Arteritis de células gigantes con amaurosis",
      "difficulty": "dificil",
      "src": "nejm_gca26",
      "vignette": "Hombre de 79 años con sospecha de arteritis de células gigantes que hoy presenta <span class='hy'>amaurosis fugaz</span> del ojo derecho. ¿Qué tratamiento puede considerarse de inmediato?",
      "options": [
        "Aspirina sola y valoración por oftalmología",
        "Prednisona 10 mg al día con reducción rápida",
        "Metilprednisolona IV 0,25–1 g al día hasta 3 días",
        "Esperar la ecografía antes de cualquier tratamiento"
      ],
      "correct": 2,
      "whyCorrect": "Ante amaurosis fugaz o pérdida visual aguda atribuible a arteritis activa, puede considerarse metilprednisolona IV inmediata (0,25 a 1 g al día por hasta 3 días), seguida de glucocorticoides orales o IV a dosis altas con reducción posterior.",
      "pearl": "Arteritis con síntomas visuales: metilprednisolona IV 0,25–1 g al día hasta 3 días, luego dosis altas y reducción.",
      "trap": "Tratar los síntomas visuales con dosis bajas o esperar la confirmación.",
      "cita": [
        {
          "donde": "NEJM 2026, arteritis de células gigantes (revisión), tratamiento",
          "texto": "In patients presenting with amaurosis fugax or acute vision loss attributable to active giant-cell arteritis, immediate treatment with intravenous methylprednisolone (0.25 to 1.00 g daily for up to 3 days) may be considered, followed by high-dose oral or intravenous glucocorticoid therapy with subsequent tapering."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con amaurosis fugaz puede considerarse metilprednisolona IV inmediata.",
        "No: con síntomas visuales se usan dosis altas, no 10 mg.",
        "Correcta: metilprednisolona IV 0,25 a 1 g al día hasta 3 días, luego dosis altas y reducción.",
        "No: con síntomas visuales el tratamiento es inmediato."
      ]
    },
    {
      "id": "mi-c93",
      "tipo": "diagnostico",
      "topic": "Reumatología · Ecografía después de iniciar glucocorticoides",
      "difficulty": "dificil",
      "src": "nejm_gca26",
      "vignette": "Mujer de 71 años con sospecha de arteritis de células gigantes que recibe prednisona desde hace <span class='hy'>2 semanas</span>. La ecografía de las arterias temporales sale negativa. ¿Cómo la interpretas?",
      "options": [
        "Descarta la arteritis: suspender la prednisona",
        "Hace innecesaria la biopsia: una ecografía negativa equivale a una biopsia negativa",
        "Es esperable y la descarta si además la VSG ya se normalizó",
        "No la descarta: baja la sensibilidad"
      ],
      "correct": 3,
      "whyCorrect": "El tratamiento reduce rápido el edema de la pared y la sensibilidad diagnóstica, sobre todo en las arterias craneales; en las extracraneales las alteraciones pueden durar bastante más. En una cohorte, la sensibilidad de la ecografía temporal bajó de 73 % antes de los glucocorticoides a 53 % a los 10 días. Por eso la ecografía se hace lo antes posible y conviene mirar también las axilares.",
      "pearl": "La ecografía temporal pierde sensibilidad en días con los glucocorticoides; las axilares conservan los hallazgos más tiempo.",
      "trap": "Suspender el tratamiento por una ecografía temporal negativa hecha tarde.",
      "cita": [
        {
          "donde": "NEJM 2026, arteritis de células gigantes (revisión), imagen",
          "texto": "Ultrasonography should be performed as early as possible because treatment can rapidly attenuate mural edema and reduce diagnostic sensitivity, particularly in the cranial arteries, whereas abnormalities in the extracranial arteries may persist considerably longer."
        },
        {
          "donde": "NEJM 2026, arteritis de células gigantes (revisión), imagen",
          "texto": "In a prospective cohort, the sensitivity of temporal-artery ultrasonography declined from 73% before treatment with glucocorticoids to 53% 10 days after initiation of treatment."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: tras días de tratamiento la ecografía pierde sensibilidad; un negativo no descarta.",
        "No: tras los glucocorticoides la sensibilidad baja en ambas pruebas; una negativa no descarta el diagnóstico.",
        "No: la VSG también se normaliza con el tratamiento y no descarta la arteritis.",
        "Correcta: el tratamiento atenúa el edema de la pared; un negativo tardío no la descarta."
      ]
    },
    {
      "id": "mi-c94",
      "tipo": "conducta",
      "topic": "Reumatología · Arteritis de células gigantes: ahorrar glucocorticoides",
      "difficulty": "residencia",
      "src": "nejm_gca26",
      "vignette": "Mujer de 68 años con arteritis de células gigantes confirmada, diabetes mal controlada y osteoporosis con fractura vertebral. Inicia prednisona. ¿Qué agregas para reducir la exposición a glucocorticoides?",
      "options": [
        "Tocilizumab desde el inicio",
        "Metotrexato en dosis altas como monoterapia",
        "Nada: la prednisona sola por 3 años es lo indicado",
        "Azatioprina como ahorrador de glucocorticoides de primera línea"
      ],
      "correct": 0,
      "whyCorrect": "El tocilizumab, inhibidor del receptor de la interleucina 6, es eficaz como terapia ahorradora de glucocorticoides y está aprobado para la arteritis. Las guías avalan usarlo con glucocorticoides, incluso al inicio, en pacientes con alto riesgo de recaída o de toxicidad por glucocorticoides, como ella.",
      "pearl": "Tocilizumab desde el inicio si hay alto riesgo de recaída o de toxicidad por glucocorticoides (diabetes, osteoporosis).",
      "trap": "Dejar solo prednisona por años en una paciente con alta toxicidad esperable.",
      "cita": [
        {
          "donde": "NEJM 2026, arteritis de células gigantes (revisión), tratamiento",
          "texto": "These findings established tocilizumab as an effective glucocorticoid-sparing therapy and led to its approval for the treatment of giant-cell arteritis."
        },
        {
          "donde": "NEJM 2026, arteritis de células gigantes (revisión), tratamiento",
          "texto": "Current guidelines endorse its use in combination with glucocorticoids, including at disease onset in patients at high risk for relapse or glucocorticoid-related toxic effects."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: con alto riesgo de toxicidad por glucocorticoides, tocilizumab desde el inicio.",
        "No: el ahorrador de glucocorticoides con eficacia clara y aprobado es el tocilizumab.",
        "No: con diabetes y osteoporosis, las guías avalan agregar tocilizumab desde el inicio.",
        "No: el tocilizumab es el ahorrador con mejor evidencia en la arteritis de células gigantes."
      ]
    },
    {
      "id": "mi-c95",
      "tipo": "diagnostico",
      "topic": "Endocrinología · Tamizaje del pie diabético",
      "difficulty": "basica",
      "src": "nrdp_pie26",
      "vignette": "Hombre de 55 años con diabetes tipo 2 desde hace 8 años, sin úlceras previas. En su control anual, ¿cómo evalúas la pérdida de la sensibilidad protectora del pie?",
      "options": [
        "Electromiografía de los miembros inferiores",
        "Monofilamento de 10 g o diapasón de 128 Hz",
        "Radiografía de ambos pies cada año",
        "Solo preguntar si tiene dolor"
      ],
      "correct": 1,
      "whyCorrect": "El IWGDF recomienda tamizar los pies una vez al año a todas las personas con diabetes, con una frecuencia posterior según el riesgo. La neuropatía y la pérdida de la sensibilidad protectora se evalúan con el monofilamento de Semmes-Weinstein 5.07 (10 g) o el diapasón de 128 Hz; si no se tienen, sirve el Ipswich Touch Test.",
      "pearl": "Pie diabético: tamizaje anual con monofilamento de 10 g o diapasón de 128 Hz, y pulsos (con ITB si hace falta).",
      "trap": "Esperar síntomas: la neuropatía quita el dolor que avisaría.",
      "cita": [
        {
          "donde": "Nat Rev Dis Primers 2026, pie diabético, tamizaje",
          "texto": "The International Working Group on the Diabetic Foot (IWGDF) recommend annual foot screening for all people with diabetes mellitus, with subsequent screening frequency determined by individual risk"
        },
        {
          "donde": "Nat Rev Dis Primers 2026, pie diabético, tamizaje",
          "texto": "The IWGDF recommend that DPN and loss of protective sensation be assessed using the Semmes–Weinstein 5.07 (10 g) monofilament and/or the 128-Hz tuning fork"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: el tamizaje usa pruebas simples junto a la cama, como el monofilamento.",
        "Correcta: monofilamento de 10 g o diapasón de 128 Hz, una vez al año.",
        "No: el tamizaje de la neuropatía se hace con monofilamento o diapasón.",
        "No: la sensibilidad protectora se evalúa con monofilamento o diapasón."
      ]
    },
    {
      "id": "mi-c96",
      "tipo": "conducta",
      "topic": "Cardiología · Calcio coronario en cero",
      "difficulty": "residencia",
      "src": "acc_lip26",
      "vignette": "Hombre de 52 años con riesgo cardiovascular intermedio, LDL de 140 mg/dL, sin diabetes, no fuma, sin antecedentes familiares de enfermedad prematura. Puntaje de calcio coronario (CAC) <span class='hy'>de 0</span>. ¿Qué es razonable?",
      "options": [
        "Estatina de alta intensidad de todas formas",
        "Ezetimibe más estatina desde el inicio",
        "Diferir y repetir el CAC en 3–7 años",
        "Angiotomografía coronaria para buscar placa"
      ],
      "correct": 2,
      "whyCorrect": "Con un CAC de 0 y sin condiciones de mayor riesgo (hipercolesterolemia familiar, LDL mayor de 190, diabetes con más de 40 años, tabaquismo actual o antecedente familiar fuerte de enfermedad prematura), es razonable diferir la estatina y repetir el CAC en 3 a 7 años. Un CAC de 0 se asocia con bajo riesgo de eventos en los siguientes 2 a 3 años.",
      "pearl": "CAC 0 sin condiciones de alto riesgo: diferir y repetir en 3–7 años. CAC > 0: iniciar; 100–299: meta LDL < 70.",
      "trap": "Diferir la estatina por un CAC de 0 en un fumador o con LDL mayor de 190.",
      "cita": [
        {
          "donde": "ACC 2026, estrategias hipolipemiantes, tabla 3",
          "texto": "It is reasonable to defer statin therapy and reassess with repeat CAC in 3-7 years in patients without higher-risk conditions such as FH, LDL-C >190 mg/dL, diabetes and age >40 years, current smoking, or strong family history of premature ASCVD."
        },
        {
          "donde": "ACC 2026, estrategias hipolipemiantes, texto",
          "texto": "A CAC score of zero is associated with a low risk of events over the next 2 to 3 years and may lead to deferral of pharmacologic LLT in otherwise lower-risk individuals."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con CAC de 0 y sin condiciones de alto riesgo es razonable diferir la estatina.",
        "No: con CAC de 0 y sin condiciones de alto riesgo es razonable diferir el tratamiento.",
        "Correcta: diferir la estatina y repetir el CAC en 3 a 7 años.",
        "No: con CAC de 0 y sin condiciones de alto riesgo, lo razonable es diferir y repetir el CAC."
      ]
    },
    {
      "id": "mi-c97",
      "tipo": "datos",
      "topic": "Cardiología · Calcio coronario de 100 a 299",
      "difficulty": "residencia",
      "src": "acc_lip26",
      "vignette": "Mujer de 58 años sin enfermedad cardiovascular, con riesgo intermedio y LDL de 132 mg/dL. Su puntaje de calcio coronario es de <span class='hy'>180 unidades Agatston</span>. ¿Qué meta propones?",
      "options": [
        "Bajar el LDL ≥ 50 % y a menos de 70",
        "No tratar: el CAC solo sirve si es mayor de 1000",
        "Reducir el LDL ≥ 30 % con una estatina de moderada intensidad",
        "Meta de LDL menor de 130 mg/dL"
      ],
      "correct": 0,
      "whyCorrect": "Con un CAC mayor de 0 se recomienda iniciar tratamiento hipolipemiante, sobre todo si es de 100 o más. Con un CAC de 100 a 299, la meta es reducir el LDL al menos 50 % y llevarlo a menos de 70 mg/dL (clase 1).",
      "pearl": "CAC 1–99: reducir LDL 30–49 %, meta < 100. CAC 100–299: ≥ 50 %, meta < 70. CAC ≥ 300: ≥ 50 %, meta < 55.",
      "trap": "Pensar que un CAC «moderado» no cambia la conducta.",
      "cita": [
        {
          "donde": "ACC 2026, estrategias hipolipemiantes, tabla 3",
          "texto": "LLT initiation is recommended, particularly if CAC is ≥100 AU or ≥75th percentile."
        },
        {
          "donde": "ACC 2026, estrategias hipolipemiantes, tabla 3",
          "texto": "CAC 100-299 AU or ≥75th percentile Target ≥50% LDL-C reduction, with goal LDL-C <70 mg/dL."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: CAC de 100 a 299: reducir el LDL al menos 50 % y llevarlo a menos de 70.",
        "No: con CAC mayor de 0 se recomienda iniciar tratamiento, sobre todo desde 100.",
        "No: con calcio coronario de 100 a 299 se recomienda bajar el LDL ≥ 50 % y a menos de 70 mg/dL.",
        "No: con CAC de 100 a 299 la meta es LDL menor de 70 mg/dL."
      ]
    },
    {
      "id": "mi-c98",
      "tipo": "diagnostico",
      "topic": "Neurología · Esclerosis múltiple: criterios de McDonald 2024",
      "difficulty": "dificil",
      "src": "cont_emdx26",
      "vignette": "Mujer de 27 años con neuritis óptica izquierda. La resonancia muestra lesiones típicas periventriculares, yuxtacorticales, infratentoriales y medulares, todas sin realce. No hay otra explicación. ¿Puede diagnosticarse esclerosis múltiple?",
      "options": [
        "No: todavía falta demostrar la diseminación en el tiempo",
        "Sí: lesiones típicas en 4 de 5 localizaciones bastan",
        "No: los criterios exigen un segundo brote clínico",
        "Solo si las bandas oligoclonales salen positivas"
      ],
      "correct": 1,
      "whyCorrect": "Con los criterios de McDonald 2024, la diseminación en el tiempo sigue siendo un componente, pero ya no es obligatoria. En un cuadro clínico típico, demostrar lesiones típicas en al menos 4 de las 5 localizaciones (periventricular, cortical o yuxtacortical, infratentorial, médula espinal y nervio óptico) basta para el diagnóstico. La esclerosis múltiple sigue siendo un diagnóstico de exclusión.",
      "pearl": "McDonald 2024: 5 localizaciones (incluye el nervio óptico); 2 o más = diseminación en el espacio; 4 o más con clínica típica = diagnóstico, sin exigir diseminación en el tiempo.",
      "trap": "Exigir diseminación en el tiempo como en los criterios de 2017.",
      "cita": [
        {
          "donde": "Continuum 2026, diagnóstico de la esclerosis múltiple, puntos clave",
          "texto": "Whereas dissemination in time remains a component of the McDonald criteria, its presence is no longer required for diagnosing MS."
        },
        {
          "donde": "Continuum 2026, diagnóstico de la esclerosis múltiple, puntos clave",
          "texto": "Demonstrating typical lesions in at least four of the five anatomic locations is now considered sufficient to diagnose MS in patients with typical clinical presentations."
        },
        {
          "donde": "Continuum 2026, diagnóstico de la esclerosis múltiple, puntos clave",
          "texto": "The five typical anatomic locations of MS lesions for fulfillment of dissemination in space are periventricular, cortical or juxtacortical, infratentorial, spinal cord, and optic nerve regions."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: en McDonald 2024 la diseminación en el tiempo ya no es obligatoria.",
        "Correcta: con clínica típica, lesiones típicas en 4 de 5 localizaciones bastan.",
        "No: con 4 de 5 localizaciones y clínica típica no hace falta otro brote.",
        "No: con 4 de 5 localizaciones y clínica típica el diagnóstico no depende del LCR."
      ]
    },
    {
      "id": "mi-c99",
      "tipo": "diagnostico",
      "topic": "Neurología · Esclerosis múltiple en mayores de 50 años",
      "difficulty": "dificil",
      "src": "cont_emdx26",
      "vignette": "Hombre de 56 años, hipertenso y fumador, con un cuadro clínico sugestivo de desmielinización. La resonancia muestra lesiones periventriculares y yuxtacorticales. ¿Qué hallazgos se recomiendan con fuerza para confirmar la esclerosis múltiple?",
      "options": [
        "Ninguno: con esas lesiones típicas ya se hace el diagnóstico",
        "Más de 9 lesiones en T2, que bastan por su número",
        "Lesiones medulares, LCR positivo o signo de la vena central",
        "Esperar 2 años y repetir la resonancia"
      ],
      "correct": 2,
      "whyCorrect": "En mayores de 50 años, o a cualquier edad con migraña o factores de riesgo vascular importantes, las lesiones de la sustancia blanca pueden ser de otro origen. Por eso, para confirmar la esclerosis múltiple se recomiendan con fuerza las lesiones medulares, el LCR positivo (bandas oligoclonales o índice de cadenas ligeras kappa) y el signo de la vena central (criterio Select-6).",
      "pearl": "Más de 50 años, migraña o riesgo vascular: confirmar con médula, LCR o signo de la vena central.",
      "trap": "Diagnosticar esclerosis múltiple con lesiones inespecíficas en un paciente con riesgo vascular.",
      "cita": [
        {
          "donde": "Continuum 2026, diagnóstico de la esclerosis múltiple, puntos clave",
          "texto": "In patients older than 50 years or at any age with migraine or significant vascular risk factors, findings strongly recommended to confirm MS include spinal cord lesions, positive CSF, and central vein sign Select-6 criteria."
        },
        {
          "donde": "Continuum 2026, diagnóstico de la esclerosis múltiple, puntos clave",
          "texto": "Either CSF-restricted oligoclonal bands or a positive kappa free light chain index can indicate positive CSF in the 2024 McDonald criteria."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con más de 50 años y riesgo vascular se recomienda confirmar con hallazgos más específicos.",
        "No: el número de lesiones no distingue la esclerosis múltiple de la enfermedad vascular a esta edad.",
        "Correcta: lesiones medulares, LCR positivo o signo de la vena central (Select-6).",
        "No: se recomienda confirmar con hallazgos específicos, no solo esperar."
      ]
    },
    {
      "id": "mi-c100",
      "tipo": "diagnostico",
      "topic": "Neurología · Esclerosis múltiple: seudobrote",
      "difficulty": "residencia",
      "src": "cont_emtx26",
      "vignette": "Mujer de 34 años con esclerosis múltiple que hace 2 años tuvo una mielitis que se recuperó. Hoy consulta porque reaparecieron las parestesias de ese episodio; tiene fiebre de 38,5 °C y disuria. ¿Qué es lo más probable?",
      "options": [
        "Un seudobrote desencadenado por la infección",
        "Un brote nuevo que requiere metilprednisolona ya",
        "Progresión primaria de la enfermedad",
        "Un efecto adverso del tratamiento modificador"
      ],
      "correct": 0,
      "whyCorrect": "Los seudobrotes suelen manifestarse como reaparición de síntomas que ya habían mejorado o desaparecido, y la fiebre o una infección oculta son desencadenantes frecuentes. Un brote verdadero es un evento inflamatorio desmielinizante nuevo, que suele acompañarse de una lesión nueva en la resonancia.",
      "pearl": "Síntomas viejos que reaparecen con fiebre o infección: seudobrote; trata la causa.",
      "trap": "Dar pulsos de corticoide a todo empeoramiento con fiebre.",
      "cita": [
        {
          "donde": "Continuum 2026, tratamiento de la esclerosis múltiple, puntos clave",
          "texto": "MS pseudorelapses typically manifest with recrudescence of one or more symptoms that had previously improved or resolved completely."
        },
        {
          "donde": "Continuum 2026, tratamiento de la esclerosis múltiple",
          "texto": "Fever or occult infection are common triggers of pseudorelapse, although stress and fatigue can be triggers as well."
        },
        {
          "donde": "Continuum 2026, tratamiento de la esclerosis múltiple, puntos clave",
          "texto": "Multiple sclerosis (MS) relapses are caused by new focal inflammatory demyelinating events in the central nervous system, such that they are typically accompanied by a new lesion on MRI."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: reaparecen síntomas previos con fiebre e infección: seudobrote.",
        "No: un brote es un evento desmielinizante nuevo; aquí reaparecen síntomas viejos con fiebre.",
        "No: la reaparición de un síntoma previo con fiebre orienta a seudobrote.",
        "No: la fiebre y la infección son desencadenantes frecuentes de seudobrote."
      ]
    },
    {
      "id": "mi-c101",
      "tipo": "conducta",
      "topic": "Neurología · Esclerosis múltiple: corticoides en el brote",
      "difficulty": "residencia",
      "src": "cont_emtx26",
      "vignette": "Hombre de 30 años con un brote confirmado de esclerosis múltiple (hipoestesia en una pierna, con lesión nueva en la resonancia). Pregunta si los corticoides evitarán que le quede una secuela. ¿Qué le respondes?",
      "options": [
        "Sí: evitan cualquier secuela",
        "Aceleran la recuperación, no la secuela final",
        "No sirven y están contraindicados en los brotes agudos",
        "Mejoran la recuperación y evitan la secuela si se dan en las primeras 48 horas"
      ],
      "correct": 1,
      "whyCorrect": "Las dosis altas de corticoides pueden acelerar la recuperación de un brote agudo, pero no parecen mejorar la discapacidad residual. Por eso, los pros y contras de usarlos en un brote confirmado se discuten con cada paciente.",
      "pearl": "Corticoide en el brote de esclerosis múltiple: recuperación más rápida, igual secuela final. Decisión compartida.",
      "trap": "Prometer que el corticoide previene la secuela.",
      "cita": [
        {
          "donde": "Continuum 2026, tratamiento de la esclerosis múltiple, puntos clave",
          "texto": "High-dose corticosteroids can hasten recovery from acute MS relapses, but do not appear to improve residual disability."
        },
        {
          "donde": "Continuum 2026, tratamiento de la esclerosis múltiple",
          "texto": "Therefore, the pros and cons of using corticosteroids for a confirmed relapse should be discussed with each patient."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: aceleran la recuperación, pero no parecen mejorar la discapacidad residual.",
        "Correcta: aceleran la recuperación, pero no parecen mejorar la discapacidad residual.",
        "No: pueden acelerar la recuperación; los pros y contras se discuten con el paciente.",
        "No: aceleran la recuperación del brote, pero no cambian la secuela final aunque se den temprano."
      ]
    },
    {
      "id": "mi-c102",
      "tipo": "conducta",
      "topic": "Neurología · Tamizaje de aneurismas intracraneales",
      "difficulty": "residencia",
      "src": "cont_aneu26",
      "vignette": "Mujer de 38 años con enfermedad renal poliquística autosómica dominante, asintomática. Pregunta si debe hacerse algún estudio cerebral. ¿Qué le indicas?",
      "options": [
        "Nada: solo se estudia si llega a tener cefalea intensa",
        "Tamizaje de aneurismas intracraneales no rotos",
        "Electroencefalograma anual",
        "Punción lumbar diagnóstica"
      ],
      "correct": 1,
      "whyCorrect": "En la enfermedad renal poliquística autosómica dominante se debe tamizar la presencia de aneurismas intracraneales no rotos; también en algunas enfermedades del colágeno como Ehlers-Danlos, Loeys-Dietz y Marfan. La angiotomografía y la angiorresonancia son eficaces para el tamizaje, aunque pierden precisión en aneurismas de 2 mm o menos.",
      "pearl": "Tamizaje de aneurismas: poliquistosis renal autosómica dominante, Ehlers-Danlos, Loeys-Dietz, Marfan.",
      "trap": "Esperar síntomas en una paciente con poliquistosis renal.",
      "cita": [
        {
          "donde": "Continuum 2026, aneurismas y malformaciones, puntos clave",
          "texto": "Patients with autosomal dominant polycystic kidney disease should be screened for unruptured intracranial aneurysms."
        },
        {
          "donde": "Continuum 2026, aneurismas y malformaciones, puntos clave",
          "texto": "CT angiography (CTA) and magnetic resonance angiography (MRA) are effective screening tools for the presence of cerebral aneurysms; however, their accuracy decreases for aneurysms that are 2 mm or smaller."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: en la poliquistosis renal autosómica dominante se tamizan los aneurismas, aunque no haya síntomas.",
        "Correcta: en la poliquistosis renal se tamizan los aneurismas intracraneales no rotos.",
        "No: el tamizaje es de aneurismas, con angiotomografía o angiorresonancia.",
        "No: el tamizaje se hace con angiotomografía o angiorresonancia, no con punción."
      ]
    },
    {
      "id": "mi-c103",
      "tipo": "conducta",
      "topic": "Neurología · Malformación arteriovenosa no rota",
      "difficulty": "dificil",
      "src": "cont_aneu26",
      "vignette": "Hombre de 42 años al que, estudiando una cefalea, le encuentran una malformación arteriovenosa cerebral que nunca ha sangrado y no le da síntomas. ¿Qué es lo habitual?",
      "options": [
        "Resecarla pronto para evitar que llegue a sangrar",
        "Embolizarla de rutina para prevenir la ruptura",
        "No tratarla de rutina; decidir en equipo",
        "Radiocirugía inmediata sin más estudios"
      ],
      "correct": 2,
      "whyCorrect": "En general, las malformaciones arteriovenosas no rotas y asintomáticas no se tratan de rutina. Al diagnosticarla se evalúa su angioarquitectura con angiotomografía y resonancia o angiorresonancia, y el manejo lo orienta un equipo multidisciplinario (neurología, radiología y neurocirugía con experiencia en radiocirugía).",
      "pearl": "MAV no rota y asintomática: no se trata de rutina; estudio de angioarquitectura y equipo multidisciplinario.",
      "trap": "Operar toda MAV hallada por casualidad.",
      "cita": [
        {
          "donde": "Continuum 2026, aneurismas y malformaciones, puntos clave",
          "texto": "Generally, unruptured, asymptomatic arteriovenous malformations are not routinely treated."
        },
        {
          "donde": "Continuum 2026, aneurismas y malformaciones, puntos clave",
          "texto": "Once an arteriovenous malformation is diagnosed, management recommendations should be guided by a multidisciplinary team of neurologists, radiologists, and neurosurgeons with expertise in stereotactic radiosurgery."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: las MAV no rotas y asintomáticas no se tratan de rutina.",
        "No: las MAV no rotas y asintomáticas no se tratan de rutina.",
        "Correcta: no se trata de rutina, y el manejo lo orienta un equipo multidisciplinario.",
        "No: primero se estudia la angioarquitectura y decide un equipo; no se trata de rutina."
      ]
    },
    {
      "id": "mi-c104",
      "tipo": "conducta",
      "topic": "Neurología · Estenosis carotídea sintomática",
      "difficulty": "dificil",
      "src": "cont_laa26",
      "vignette": "Hombre de 74 años con un AIT hace 3 días: debilidad de la mano derecha. Tiene una estenosis de la carótida interna izquierda de 80 %. Ya está estable. ¿Qué revascularización y cuándo?",
      "options": [
        "Stent carotídeo dentro de 6 meses",
        "Endarterectomía entre 2 días y 2 semanas",
        "Endarterectomía, pero después de 3 meses del evento",
        "No revascularizar, solo aspirina"
      ],
      "correct": 1,
      "whyCorrect": "El evento está en el territorio de la carótida estenótica. Se revasculariza cuando el paciente está neurológicamente estable, entre 2 días y 2 semanas después del evento. En mayores de 70 años se prefiere la endarterectomía al stent; el stent se prefiere ante oclusión contralateral, cuello de acceso difícil o comorbilidades graves.",
      "pearl": "Carótida sintomática: revascularizar entre 2 días y 2 semanas; más de 70 años: endarterectomía.",
      "trap": "Diferir la revascularización meses o elegir stent por la edad.",
      "cita": [
        {
          "donde": "Continuum 2026, aterosclerosis de grandes arterias, puntos clave",
          "texto": "The timing of carotid revascularization should be once the patient is neurologically stable and 2 days to 2 weeks from the index event."
        },
        {
          "donde": "Continuum 2026, aterosclerosis de grandes arterias, puntos clave",
          "texto": "Carotid endarterectomy is preferred over carotid stenting for patients older than 70 years."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: en mayores de 70 años se prefiere la endarterectomía, y entre 2 días y 2 semanas.",
        "Correcta: endarterectomía (más de 70 años), entre 2 días y 2 semanas, ya estable.",
        "No: la revascularización se hace entre 2 días y 2 semanas del evento.",
        "No: está indicada la revascularización carotídea."
      ]
    },
    {
      "id": "mi-c105",
      "tipo": "conducta",
      "topic": "Neurología · Estenosis intracraneal",
      "difficulty": "dificil",
      "src": "cont_laa26",
      "vignette": "Mujer de 63 años con AIT por una estenosis de 80 % de la arteria cerebral media. El residente propone un stent intracraneal de entrada. ¿Qué indicas?",
      "options": [
        "Stent de inmediato: es lo más eficaz",
        "Tratamiento médico intensivo, sin stent de entrada",
        "Anticoagulación oral con warfarina de forma indefinida",
        "Endarterectomía de la arteria cerebral media"
      ],
      "correct": 1,
      "whyCorrect": "El stent no se recomienda como primera línea en la estenosis aterosclerótica intracraneal. El manejo es médico: control de la presión (meta menor de 130/80), estatina de alta intensidad para el LDL (con ezetimibe o inhibidor de PCSK9 si no llega a la meta) y doble antiagregación por un tiempo tras un AIT de alto riesgo o un ACV no incapacitante.",
      "pearl": "Estenosis intracraneal: tratamiento médico intensivo; el stent no es de primera línea.",
      "trap": "Poner un stent intracraneal como primera opción.",
      "cita": [
        {
          "donde": "Continuum 2026, aterosclerosis de grandes arterias, puntos clave",
          "texto": "Stenting is not recommended as first-line treatment for patients with intracranial atherosclerotic stenosis."
        },
        {
          "donde": "Continuum 2026, aterosclerosis de grandes arterias, puntos clave",
          "texto": "Low-density lipoprotein targets can be achieved with high-intensity statins (eg, atorvastatin, rosuvastatin) and in combination with ezetimibe and proprotein convertase subtilisin/ kexin type 9 inhibitors in patients who do not reach their low-density lipoprotein goal."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: el stent no se recomienda como primera línea en la estenosis intracraneal.",
        "Correcta: tratamiento médico intensivo; el stent no es de primera línea.",
        "No: el manejo es médico con antiagregación, estatina y control de la presión.",
        "No: no es una arteria que se trate con endarterectomía; el manejo es médico."
      ]
    },
    {
      "id": "mi-c106",
      "tipo": "conducta",
      "topic": "Neurología · Hemorragia lobar y fibrilación auricular",
      "difficulty": "dificil",
      "src": "cont_hic26",
      "vignette": "Hombre de 78 años que tuvo una hemorragia intracerebral lobar; la resonancia muestra microsangrados lobares y siderosis cortical superficial. Tiene fibrilación auricular. ¿Qué haces con la anticoagulación?",
      "options": [
        "Reiniciar warfarina a las 4 semanas",
        "Evitarla; considerar cierre de la orejuela",
        "Usar warfarina más aspirina",
        "Anticoagular solo si la presión está controlada"
      ],
      "correct": 1,
      "whyCorrect": "Con hemorragia intracerebral y angiopatía amiloide cerebral, o con sus marcadores en la imagen (siderosis cortical superficial y microsangrados lobares), se debe evitar la anticoagulación. El cierre de la orejuela izquierda no es inferior a la anticoagulación para reducir el riesgo de ACV y puede ser una opción.",
      "pearl": "Hemorragia lobar con marcadores de angiopatía amiloide: no anticoagular; considerar cierre de la orejuela.",
      "trap": "Reanudar la warfarina en un paciente con angiopatía amiloide.",
      "cita": [
        {
          "donde": "Continuum 2026, hemorragia intracerebral, puntos clave",
          "texto": "Anticoagulation should be avoided in all patients with ICH and CAA or with imaging markers of CAA, such as cortical superficial siderosis and lobar microbleeds."
        },
        {
          "donde": "Continuum 2026, hemorragia intracerebral, puntos clave",
          "texto": "Left atrial appendage occlusion is noninferior to anticoagulation in reducing stroke risk and may be a potential option for patients with ICH."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con marcadores de angiopatía amiloide se debe evitar la anticoagulación.",
        "Correcta: evitar la anticoagulación; el cierre de la orejuela puede ser una opción.",
        "No: se evita la anticoagulación, y más aún combinada.",
        "No: con angiopatía amiloide se evita la anticoagulación en todos los casos."
      ]
    },
    {
      "id": "mi-c107",
      "tipo": "conducta",
      "topic": "Neurología · Antiagregante tras una hemorragia intracerebral",
      "difficulty": "dificil",
      "src": "cont_hic26",
      "vignette": "Mujer de 66 años con infarto agudo de miocardio hace 2 años, que tuvo una hemorragia intracerebral profunda hace 2 meses. Suspendieron la aspirina. ¿Qué haces?",
      "options": [
        "No volver a dar ningún antitrombótico",
        "Reanudar un solo antiagregante",
        "Doble antiagregación por el infarto",
        "Warfarina en lugar de aspirina"
      ],
      "correct": 1,
      "whyCorrect": "Los ensayos RESTART y E-START mostraron que reanudar un solo antiagregante en sobrevivientes de hemorragia intracerebral no aumenta el riesgo de nueva hemorragia y puede reducir los eventos isquémicos mayores. Tras una hemorragia profunda, el riesgo de eventos isquémicos es mayor que el de recurrencia hemorrágica.",
      "pearl": "Sobreviviente de hemorragia intracerebral con indicación: reanudar un solo antiagregante (RESTART).",
      "trap": "Dejar sin antiagregante a un paciente de alto riesgo isquémico por miedo a sangrar.",
      "cita": [
        {
          "donde": "Continuum 2026, hemorragia intracerebral, puntos clave",
          "texto": "The RESTART and E-START trials have demonstrated that resuming a single antiplatelet agent in survivors of ICH, including those undergoing evacuation surgeries, does not increase ICH risk and may reduce the burden of major ischemic and thrombotic cardiovascular events."
        },
        {
          "donde": "Continuum 2026, hemorragia intracerebral, puntos clave",
          "texto": "recurrent ischemic risk is higher than ICH risk in patients with deep ICHs."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: reanudar un solo antiagregante no aumentó la hemorragia y puede reducir eventos isquémicos.",
        "Correcta: un solo antiagregante no aumentó la recurrencia hemorrágica en RESTART.",
        "No: lo estudiado y seguro fue un solo antiagregante.",
        "No: lo que se reanuda es un solo antiagregante."
      ]
    },
    {
      "id": "mi-c108",
      "tipo": "diagnostico",
      "topic": "Neurología · Guillain-Barré temprano con estudios normales",
      "difficulty": "residencia",
      "src": "cont_gbs26",
      "vignette": "Mujer de 35 años con debilidad ascendente desde hace 3 días tras una gastroenteritis. Los reflejos aquilianos aún están presentes; la proteína del LCR es normal y la neuroconducción también. ¿Qué concluyes?",
      "options": [
        "Se descarta Guillain-Barré por el LCR normal",
        "Los estudios pueden ser normales al inicio",
        "Es una miopatía porque hay reflejos",
        "Repetir el LCR a las 6 semanas, porque la disociación albuminocitológica no aparece antes"
      ],
      "correct": 1,
      "whyCorrect": "En la fase temprana del Guillain-Barré los reflejos todavía pueden estar presentes y la disociación albuminocitológica y la neuroconducción pueden ser normales. Los estudios apoyan el diagnóstico, pero normales al inicio no lo descartan.",
      "pearl": "Guillain-Barré temprano: reflejos presentes, LCR y neuroconducción normales no lo descartan.",
      "trap": "Descartar Guillain-Barré por un LCR normal en los primeros días.",
      "cita": [
        {
          "donde": "Continuum 2026, enfoque de la neuropatía, puntos clave",
          "texto": "In the early phase of Guillain-Barré syndrome, muscle stretch reflexes may still be present, and albumin-cytologic dissociation and nerve conduction studies may be normal."
        },
        {
          "donde": "Continuum 2026, Guillain-Barré, puntos clave",
          "texto": "Electrodiagnostic studies may be normal early in the course of GBS."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: al inicio el LCR puede ser normal; no lo descarta.",
        "Correcta: al inicio, reflejos, LCR y neuroconducción pueden ser normales.",
        "No: al inicio del Guillain-Barré los reflejos todavía pueden estar presentes.",
        "No: una proteína normal en los primeros días no descarta el diagnóstico, y no se espera para tratar."
      ]
    },
    {
      "id": "mi-c109",
      "tipo": "diagnostico",
      "topic": "Neurología · Síndrome de Miller Fisher",
      "difficulty": "residencia",
      "src": "cont_gbs26",
      "vignette": "Hombre de 45 años con oftalmoplejía, ataxia y arreflexia de inicio subagudo, 10 días después de una infección respiratoria. ¿Qué anticuerpo se espera y cuál es el pronóstico?",
      "options": [
        "Anti-GM1; recuperación lenta y con secuelas axonales",
        "Anti-GQ1b; recuperación usualmente buena",
        "Anti-NMDA; obliga a buscar y resecar un teratoma",
        "Anti-MOG; recaídas frecuentes"
      ],
      "correct": 1,
      "whyCorrect": "Es la tríada del síndrome de Miller Fisher. Los anticuerpos anti-GQ1b están presentes en 85 a 90 % de estos pacientes, y la recuperación suele ser buena incluso sin tratamiento.",
      "pearl": "Miller Fisher: oftalmoplejía, ataxia y arreflexia; anti-GQ1b en 85–90 %; buen pronóstico.",
      "trap": "Confundirlo con miastenia o encefalitis autoinmune.",
      "cita": [
        {
          "donde": "Continuum 2026, Guillain-Barré, puntos clave",
          "texto": "GQ1b antibodies are present in approximately 85% to 90% of patients with Miller Fisher syndrome, and recovery is usually good even without treatment."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: el anticuerpo característico del Miller Fisher es anti-GQ1b y su pronóstico suele ser bueno.",
        "Correcta: anti-GQ1b en 85 a 90 %, y la recuperación suele ser buena.",
        "No: el anticuerpo del Miller Fisher es el anti-GQ1b.",
        "No: el anticuerpo del Miller Fisher es el anti-GQ1b."
      ]
    },
    {
      "id": "mi-c110",
      "tipo": "diagnostico",
      "topic": "Neurología · Estudio de la neuropatía diabética típica",
      "difficulty": "residencia",
      "src": "cont_ndiab26",
      "vignette": "Hombre de 60 años con diabetes de 12 años y una polineuropatía sensitiva simétrica, distal y de progresión lenta. ¿Qué estudios bastan en esta presentación típica?",
      "options": [
        "Hemograma, metabólico, B12 y electroforesis con inmunofijación",
        "Biopsia de nervio sural de entrada, para tipificar la neuropatía",
        "Estudios de conducción nerviosa y electromiografía de rutina en todos",
        "Solo glucemia y HbA1c, porque la causa es diabética"
      ],
      "correct": 0,
      "whyCorrect": "En la presentación típica de la neuropatía diabética periférica, el estudio puede limitarse a hemograma, panel metabólico completo, vitamina B12 y electroforesis de proteínas séricas con inmunofijación. Los rasgos atípicos (inicio agudo, debilidad temprana, asimetría, arreflexia difusa o disautonomía grave temprana) obligan a buscar otra causa.",
      "pearl": "Neuropatía diabética típica: hemograma, metabólico, B12 y electroforesis con inmunofijación. Si es atípica, ampliar.",
      "trap": "Atribuir toda neuropatía a la diabetes sin pedir la B12 ni la inmunofijación.",
      "cita": [
        {
          "donde": "Continuum 2026, neuropatías diabéticas, puntos clave",
          "texto": "For typical presentations of diabetic peripheral neuropathy, the evaluation can be limited to complete blood count, comprehensive metabolic panel, vitamin B12 levels, and serum protein electrophoresis with immunofixation."
        },
        {
          "donde": "Continuum 2026, neuropatías diabéticas, puntos clave",
          "texto": "Atypical clinical features of diabetic peripheral neuropathy include acute or subacute onset, early or severe extremity weakness, marked asymmetry, diffuse areflexia, nonlength dependency, and severe early autonomic dysfunction."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: en la presentación típica basta con hemograma, metabólico, B12 y electroforesis con inmunofijación.",
        "No: en la presentación típica el estudio puede limitarse a laboratorio básico.",
        "No: en la presentación típica de la neuropatía diabética no se piden de rutina para diagnosticarla.",
        "No: en la presentación típica se descartan además causas tratables como el déficit de B12 y la gammapatía monoclonal."
      ]
    },
    {
      "id": "mi-c111",
      "tipo": "diagnostico",
      "topic": "Endocrinología · Neuropatía autonómica cardiaca",
      "difficulty": "residencia",
      "src": "cont_ndiab26",
      "vignette": "Mujer de 52 años con diabetes tipo 1 de 20 años. Quieres buscar neuropatía autonómica cardiaca. ¿Cuál es una de sus manifestaciones más tempranas?",
      "options": [
        "Bradicardia sinusal de reposo persistente y sintomática",
        "Menor variabilidad de la frecuencia cardiaca",
        "Bloqueo auriculoventricular completo",
        "Fibrilación auricular paroxística"
      ],
      "correct": 1,
      "whyCorrect": "La neuropatía autonómica cardiaca es una complicación frecuente y peligrosa de la diabetes que se reconoce poco. Una de sus manifestaciones más tempranas es la reducción de la variabilidad de la frecuencia cardiaca, que puede evaluarse en un electrocardiograma estándar.",
      "pearl": "Neuropatía autonómica cardiaca: temprano, baja la variabilidad de la frecuencia cardiaca (se ve en el ECG).",
      "trap": "Esperar la hipotensión ortostática para pensar en ella.",
      "cita": [
        {
          "donde": "Continuum 2026, neuropatías diabéticas, puntos clave",
          "texto": "Cardiac autonomic neuropathy is a prevalent and dangerous complication of diabetes that remains underrecognized."
        },
        {
          "donde": "Continuum 2026, neuropatías diabéticas, puntos clave",
          "texto": "One of the earliest manifestations of cardiac autonomic neuropathy is reduced heart rate variability, which can be assessed on standard electrocardiography."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: una de las manifestaciones más tempranas es la menor variabilidad de la frecuencia cardiaca.",
        "Correcta: la menor variabilidad de la frecuencia cardiaca, visible en el ECG estándar.",
        "No: lo temprano es la menor variabilidad de la frecuencia cardiaca.",
        "No: lo temprano es la menor variabilidad de la frecuencia cardiaca."
      ]
    },
    {
      "id": "mi-c112",
      "tipo": "diagnostico",
      "topic": "Neurología · Hallazgos de la edad en el examen",
      "difficulty": "residencia",
      "src": "cont_nap26",
      "vignette": "Hombre de 84 años, sin diabetes ni síntomas, al que en un control encuentran disminución de la vibración en los dedos de los pies y aquilianos disminuidos. ¿Qué concluyes?",
      "options": [
        "Tiene una polineuropatía y requiere una electromiografía pronto",
        "Pueden ser hallazgos de la edad, no necesariamente anormales",
        "Debe iniciar pregabalina de inmediato",
        "Es una mielopatía hasta demostrar lo contrario"
      ],
      "correct": 1,
      "whyCorrect": "La pérdida de la vibración, el extensor corto de los dedos pequeño y los reflejos aquilianos disminuidos no son necesariamente anormales en personas mayores. En un paciente asintomático no indican por sí solos una neuropatía.",
      "pearl": "En el anciano, vibración y aquilianos disminuidos pueden ser normales para la edad.",
      "trap": "Diagnosticar polineuropatía en un anciano asintomático por esos dos hallazgos.",
      "cita": [
        {
          "donde": "Continuum 2026, enfoque de la neuropatía, puntos clave",
          "texto": "Loss of vibration sense, reduced extensor digitorum brevis size, and decreased ankle reflexes are not necessarily abnormal findings in older patients."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: en mayores, esos hallazgos no son necesariamente anormales.",
        "Correcta: en personas mayores no son necesariamente anormales.",
        "No: no hay síntomas que tratar, y los hallazgos pueden ser de la edad.",
        "No: en mayores, esos hallazgos pueden ser normales; no orientan por sí solos a mielopatía."
      ]
    },
    {
      "id": "mi-c113",
      "tipo": "diagnostico",
      "topic": "Infectología · Diagnóstico de tuberculosis pulmonar",
      "difficulty": "residencia",
      "src": "who_tbdx",
      "vignette": "Hombre de 45 años con tos de 4 semanas, fiebre vespertina y pérdida de peso. VIH negativo. ¿Qué prueba inicial recomienda la OMS en el esputo?",
      "options": [
        "Baciloscopia seriada de 3 muestras",
        "Cultivo en medio sólido y esperar el resultado",
        "Prueba molecular automatizada (NAAT)",
        "Prueba de tuberculina"
      ],
      "correct": 2,
      "whyCorrect": "En adultos y adolescentes con signos o síntomas de tuberculosis pulmonar, la OMS recomienda como prueba inicial una prueba molecular automatizada de baja complejidad en muestras respiratorias, en lugar de la baciloscopia o el cultivo. En los casos confirmados, esa misma prueba sirve como inicial para detectar resistencia a la rifampicina.",
      "pearl": "Tuberculosis: la prueba molecular (como Xpert) reemplaza a la baciloscopia como prueba inicial y detecta resistencia a rifampicina.",
      "trap": "Pedir baciloscopia como prueba inicial donde hay prueba molecular.",
      "cita": [
        {
          "donde": "OMS, guías consolidadas de tuberculosis, módulo 3: diagnóstico, recomendación 1",
          "texto": "For adults and adolescents with signs or symptoms of TB or who screened positive1 for pulmonary TB, low-complexity automated NAATs should be used on respiratory samples as initial diagnostic tests for TB, rather than smear microscopy or culture."
        },
        {
          "donde": "OMS, guías consolidadas de tuberculosis, módulo 3: diagnóstico, recomendación 2",
          "texto": "For people with bacteriologically confirmed TB , low-complexity automated NAATs should be used on respiratory samples as initial tests for detection of resistance to rifampicin, rather than culture-based DST."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: la OMS recomienda la prueba molecular en lugar de la baciloscopia como prueba inicial.",
        "No: la prueba molecular se prefiere al cultivo como prueba inicial.",
        "Correcta: prueba molecular automatizada en muestras respiratorias como prueba inicial.",
        "No: la tuberculina detecta infección, no diagnostica la enfermedad activa."
      ]
    },
    {
      "id": "mi-c114",
      "tipo": "diagnostico",
      "topic": "Infectología · Tuberculosis en VIH avanzado",
      "difficulty": "dificil",
      "src": "who_tbdx",
      "vignette": "Hombre de 33 años con VIH avanzado (CD4 de 60), tos, fiebre y aspecto de enfermo grave. ¿Qué estrategia diagnóstica inicial recomienda la OMS?",
      "options": [
        "Solo prueba molecular en esputo",
        "Solo baciloscopia en esputo",
        "Prueba molecular en esputo más LF-LAM en orina",
        "Esperar a que suba el CD4 con la terapia para estudiar"
      ],
      "correct": 2,
      "whyCorrect": "En adultos y adolescentes con VIH que tienen signos o síntomas de tuberculosis, están gravemente enfermos o tienen enfermedad avanzada, la OMS recomienda hacer al mismo tiempo la prueba molecular en muestras respiratorias y el LF-LAM en orina, en lugar de la prueba molecular sola.",
      "pearl": "VIH avanzado o grave con sospecha de tuberculosis: prueba molecular en esputo y LF-LAM en orina, a la vez.",
      "trap": "Confiar solo en el esputo en un paciente con VIH avanzado.",
      "cita": [
        {
          "donde": "OMS, guías consolidadas de tuberculosis, módulo 3: diagnóstico, recomendación 7",
          "texto": "For adults and adolescents with HIV who have signs or symptoms of TB, screen positive for TB, are seriously ill or have advanced HIV disease, concurrent testing using low-complexity automated NAATs on respiratory samples and LF-LAM on urine should be used as the initial diagnostic strategy for diagnosing TB, rather than low-complexity automated NAATs on respiratory samples alone."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: en VIH avanzado se recomienda agregar el LF-LAM en orina a la prueba molecular.",
        "No: la estrategia es prueba molecular en esputo más LF-LAM en orina.",
        "Correcta: prueba molecular en esputo y LF-LAM en orina, al mismo tiempo.",
        "No: se estudia de inmediato con prueba molecular y LF-LAM."
      ]
    },
    {
      "id": "mi-c115",
      "tipo": "conducta",
      "topic": "Neurología · Estatus epiléptico refractario",
      "difficulty": "residencia",
      "src": "ics_se25",
      "vignette": "Hombre de 44 años con crisis tónico-clónica generalizada continua. Recibió <span class='hy'>dos dosis de lorazepam IV</span> y luego <span class='hy'>carga de levetiracetam</span>; a los 40 minutos sigue convulsionando. ¿Qué sigue?",
      "options": [
        "Tercera dosis de lorazepam IV",
        "Carga de fenitoína y esperar 20 minutos",
        "Carga de valproato y observar en sala",
        "Intubar y anestesia IV en la UCI"
      ],
      "correct": 3,
      "whyCorrect": "No respondió a una benzodiacepina y a un anticonvulsivante no benzodiacepínico: es un estatus refractario. Requiere ingreso a cuidados intensivos y anestesia intravenosa para suprimir las crisis (propofol, midazolam o tiopental en infusión).",
      "pearl": "Estatus = 5 minutos o más de crisis continua, o crisis repetidas sin recuperar la conciencia entre ellas.",
      "trap": "Seguir sumando anticonvulsivantes en sala cuando ya es refractario.",
      "cita": [
        {
          "donde": "Mullhi R et al. Guidance for the acute management of status epilepticus in adult patients. J Intensive Care Soc 2025;26(2):249–263, definiciones",
          "texto": "SE that does not respond to initial pharmacological therapy (one benzodiazepine and one non-benzodiazepine anticonvulsant medication). Treatment requires admission to critical care and intravenous anaesthesia to suppress seizures."
        },
        {
          "donde": "Mullhi R et al. Guidance for the acute management of status epilepticus in adult patients. J Intensive Care Soc 2025;26(2):249–263, definiciones",
          "texto": "This is defined as five or more minutes of either continuous seizure activity or repetitive seizures with no intervening recovery of consciousness."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: ya recibió la dosis de benzodiacepina; el siguiente paso del refractario es la anestesia IV.",
        "No: falló una benzodiacepina y un anticonvulsivante; ya es refractario y requiere anestesia IV en UCI.",
        "No: es un estatus refractario; no se maneja en sala sino en UCI con anestesia IV.",
        "Correcta: estatus refractario (falló benzodiacepina más anticonvulsivante): UCI y anestesia IV."
      ]
    },
    {
      "id": "mi-c116",
      "tipo": "diagnostico",
      "topic": "Neurología · Coma tras el estatus convulsivo",
      "difficulty": "dificil",
      "src": "ics_se25",
      "vignette": "Mujer de 37 años con estatus convulsivo que cedió hace 1 hora con lorazepam y levetiracetam. Ya no tiene movimientos, pero <span class='hy'>sigue sin despertar</span> (Glasgow 7) y la TAC de cráneo es normal. ¿Qué haces?",
      "options": [
        "EEG para buscar estatus no convulsivo",
        "Esperar: es el estado posictal esperado",
        "Una tercera benzodiacepina profiláctica y observarla en sala",
        "RM cerebral antes de cualquier otro estudio"
      ],
      "correct": 0,
      "whyCorrect": "El estatus no convulsivo puede seguir al convulsivo y es una causa tratable de coma. En el paciente que sigue inconsciente sin crisis visibles se hace EEG; si persiste la depresión de la conciencia se aconseja EEG continuo.",
      "pearl": "El EEG continuo es la única forma de saber si el tratamiento funcionó cuando ceden los movimientos.",
      "trap": "Atribuir todo el coma al estado posictal.",
      "cita": [
        {
          "donde": "Mullhi R et al. Guidance for the acute management of status epilepticus in adult patients. J Intensive Care Soc 2025;26(2):249–263, definiciones",
          "texto": "NCSE can follow CSE and is an important treatable cause of coma."
        },
        {
          "donde": "Mullhi R et al. Guidance for the acute management of status epilepticus in adult patients. J Intensive Care Soc 2025;26(2):249–263, otras consideraciones",
          "texto": "Admission EEG if the patient remains unconscious without visible seizures"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: sigue inconsciente sin crisis visibles; el EEG busca un estatus no convulsivo tratable.",
        "No: el estatus no convulsivo puede seguir al convulsivo y es una causa tratable de coma.",
        "No: sin crisis visibles hay que descartar un estatus no convulsivo con EEG, no repetir benzodiacepinas a ciegas.",
        "No: la guía pide EEG si sigue inconsciente sin crisis visibles; la RM queda a criterio del especialista."
      ]
    },
    {
      "id": "mi-c117",
      "tipo": "conducta",
      "topic": "Neurología · Segunda línea en el estatus",
      "difficulty": "residencia",
      "src": "ics_se25",
      "vignette": "Hombre de 58 años en estatus convulsivo que no cedió con la dosis máxima de benzodiacepina. Tienes disponibles levetiracetam, fosfenitoína y valproato. ¿Qué dice la evidencia sobre su eficacia?",
      "options": [
        "El levetiracetam es claramente superior",
        "La fosfenitoína es la más eficaz",
        "El valproato es superior a los otros dos",
        "Los tres tienen eficacia equivalente"
      ],
      "correct": 3,
      "whyCorrect": "En el estudio ESETT, levetiracetam, fosfenitoína y valproato fueron equivalentes como segunda línea. La elección depende del paciente (interacciones, función hepática y renal, posibilidad de embarazo).",
      "pearl": "Si sigue convulsionando tras la dosis máxima de benzodiacepina, se inicia un anticonvulsivante de segunda línea.",
      "trap": "Creer que uno de los tres es claramente superior.",
      "cita": [
        {
          "donde": "Mullhi R et al. Guidance for the acute management of status epilepticus in adult patients. J Intensive Care Soc 2025;26(2):249–263, dosificación de anticonvulsivantes",
          "texto": "Levetiracetam, fosphenytoin and valproate have been shown to be equivalent."
        },
        {
          "donde": "Mullhi R et al. Guidance for the acute management of status epilepticus in adult patients. J Intensive Care Soc 2025;26(2):249–263, dosificación de anticonvulsivantes",
          "texto": "If the patient is actively, visibly seizing despite maximum dose benzodiazepine commence anticonvulsants as per doses detailed in Appendix 1."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: en ESETT los tres fueron equivalentes.",
        "No: la fosfenitoína no fue superior; los tres fueron equivalentes.",
        "No: el valproato no fue superior; los tres fueron equivalentes.",
        "Correcta: levetiracetam, fosfenitoína y valproato mostraron eficacia equivalente."
      ]
    },
    {
      "id": "mi-c118",
      "tipo": "conducta",
      "topic": "Neurología · Estatus en epiléptico conocido",
      "difficulty": "residencia",
      "src": "ics_se25",
      "vignette": "Mujer de 26 años con epilepsia que <span class='hy'>dejó de tomar su lamotrigina hace una semana</span>. Llega en estatus convulsivo, que cede con benzodiacepina y levetiracetam. Pediste niveles. ¿Qué haces con su tratamiento de base?",
      "options": [
        "Darla a dosis completa ya",
        "Suspenderla: ya recibe levetiracetam",
        "Esperar los niveles para decidir la dosis",
        "Darla solo a la mitad de la dosis previa"
      ],
      "correct": 0,
      "whyCorrect": "El tratamiento de base se continúa a dosis completa en paralelo con el de urgencia y se revierten las reducciones recientes. No se omiten dosis esperando niveles. La falta de adherencia es una causa común de estatus.",
      "pearl": "Si se sospecha mala adherencia, se considera recargar con uno de los fármacos de urgencia.",
      "trap": "Suspender u omitir el anticonvulsivante de base mientras llegan los niveles.",
      "cita": [
        {
          "donde": "Mullhi R et al. Guidance for the acute management of status epilepticus in adult patients. J Intensive Care Soc 2025;26(2):249–263, recomendaciones generales",
          "texto": "Long term anticonvulsant medication should be given in parallel with emergency treatment. Any pre-existing therapy should be continued at full dose and any recent reductions reversed."
        },
        {
          "donde": "Mullhi R et al. Guidance for the acute management of status epilepticus in adult patients. J Intensive Care Soc 2025;26(2):249–263, recomendaciones generales",
          "texto": "Do not omit doses whilst awaiting level to be reported. Failure to take medication as prescribed is a common cause of a patient with epilepsy developing SE."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: el tratamiento de base va a dosis completa en paralelo; no se omiten dosis esperando niveles.",
        "No: el tratamiento de base se mantiene en paralelo con el de urgencia.",
        "No: no se omiten dosis mientras se esperan los niveles.",
        "No: se continúa a dosis completa y se revierten las reducciones recientes."
      ]
    },
    {
      "id": "mi-c119",
      "tipo": "conducta",
      "topic": "Neurología · Estatus refractario de inicio nuevo (NORSE)",
      "difficulty": "avanzada",
      "src": "ics_se25",
      "vignette": "Mujer de 24 años, sin epilepsia previa, con estatus que persiste tras <span class='hy'>más de 24 horas de anestesia IV</span>. TAC, LCR, tóxicos y estudio metabólico sin causa; los anticuerpos de encefalitis autoinmune salen <span class='hy'>negativos</span>. ¿Qué consideras?",
      "options": [
        "Esperar anticuerpos de otro laboratorio de referencia",
        "Suspender la anestesia y observar",
        "Inmunoterapia (esteroide, IgIV o recambio)",
        "Dieta cetogénica como primer tratamiento"
      ],
      "correct": 2,
      "whyCorrect": "Es un estatus súper refractario de inicio nuevo sin causa (NORSE). Se considera encefalitis autoinmune o estatus inmunomediado: la inmunoterapia puede indicarse aun con serología negativa. De primera línea: metilprednisolona 1 g/día por 3 días, IgIV o plasmaféresis.",
      "pearl": "Súper refractario = persiste o recurre pese a más de 24 horas de anestésico IV en infusión.",
      "trap": "Esperar una serología positiva para iniciar inmunoterapia.",
      "cita": [
        {
          "donde": "Mullhi R et al. Guidance for the acute management of status epilepticus in adult patients. J Intensive Care Soc 2025;26(2):249–263, estatus súper refractario",
          "texto": "Further management should be directed by a neurologist and may include immunomodulatory therapy, even in patients with negative serology. First line inter- ventions which have been used include pulsed methylprednisolone 1 g/day for 3 days, intravenous immunoglobulin (IVIG) or plasma exchange."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: la inmunoterapia puede indicarse aun con serología negativa.",
        "No: si las crisis recurren al retirar la anestesia, esta se reinicia; no basta observar.",
        "Correcta: NORSE sin causa: inmunoterapia (metilprednisolona, IgIV o plasmaféresis) aun con serología negativa.",
        "No: es una terapia coadyuvante tardía; aquí se busca una causa inmunológica y se inicia inmunoterapia."
      ]
    },
    {
      "id": "mi-c120",
      "tipo": "conducta",
      "topic": "Neurología · Herniación uncal",
      "difficulty": "residencia",
      "src": "udea_hte",
      "vignette": "Hombre de 63 años con cefalea súbita que se deteriora en urgencias: Glasgow de 13 a 8, <span class='hy'>pupila izquierda dilatada</span> y <span class='hy'>hemiparesia derecha</span>. Aún no tiene TAC. Ya aseguraste la vía aérea. ¿Qué haces?",
      "options": [
        "Esperar la TAC para definir el manejo",
        "Punción lumbar para medir la presión",
        "Corticoide IV en dosis alta",
        "Hiperosmolar ya, junto con la TAC"
      ],
      "correct": 3,
      "whyCorrect": "Cambio agudo de conciencia, midriasis ipsilateral y hemiparesia contralateral son los signos de la herniación transtentorial (uncal). La reanimación y la terapia hiperosmolar inicial van antes de las imágenes y continúan mientras se hacen; no se retrasan esperando el diagnóstico.",
      "pearl": "La herniación es potencialmente reversible si se trata a tiempo.",
      "trap": "Esperar la TAC antes de iniciar la terapia hiperosmolar.",
      "cita": [
        {
          "donde": "Ramírez Ríos R, Gómez Serna CM. Hipertensión endocraneana: «diagnóstico y manejo del código cerebral» (cap. 6), Neurocirugía UdeA, diagnóstico",
          "texto": "Los signos cardinales de la herniación transtentorial (uncal) son un cambio agudo en la conciencia, asociado con la dilatación pupilar ipsolateral y la hemiparesia contralateral"
        },
        {
          "donde": "Ramírez Ríos R, Gómez Serna CM. Hipertensión endocraneana: «diagnóstico y manejo del código cerebral» (cap. 6), Neurocirugía UdeA, neuroimagen",
          "texto": "Las medidas de reanimación iniciales y la estabilización, incluidas las intervenciones en la vía aérea, el soporte circulatorio, ventilatorio y la terapia hiperosmolar inicial, deben ocurrir antes y continuar simultáneamente con las imágenes de diagnósticas."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: la terapia hiperosmolar va antes de las imágenes y en simultáneo.",
        "No: con signos de herniación la punción lumbar no está indicada; se trata la hipertensión endocraneana.",
        "No: el capítulo reserva los corticoides para el edema vasogénico, no para cualquier hipertensión endocraneana.",
        "Correcta: signos de herniación uncal: terapia hiperosmolar sin esperar la TAC."
      ]
    },
    {
      "id": "mi-c121",
      "tipo": "conducta",
      "topic": "Neurología · Hiperventilación en hipertensión endocraneana",
      "difficulty": "dificil",
      "src": "udea_hte",
      "vignette": "Paciente intubado con hematoma subdural agudo y signos de herniación mientras se prepara el quirófano. Ya recibió solución salina hipertónica. ¿Cómo usas la ventilación?",
      "options": [
        "Hiperventilación breve a PaCO2 30–35 mmHg",
        "PaCO2 menor de 25 mmHg hasta la cirugía",
        "Hiperventilación por 24 horas a 30 mmHg",
        "Mantener la PaCO2 en 40 mmHg hasta la cirugía"
      ],
      "correct": 0,
      "whyCorrect": "La hiperventilación puede usarse como puente: un curso breve (menos de 2 horas) a PaCO2 de 30 a 35 mmHg mientras se da el tratamiento definitivo. Prolongarla produce vasoconstricción e isquemia cerebral.",
      "pearl": "Más de 4 horas de hiperventilación no es eficaz y aumenta el riesgo de isquemia.",
      "trap": "Hiperventilar de forma intensa o prolongada.",
      "cita": [
        {
          "donde": "Ramírez Ríos R, Gómez Serna CM. Hipertensión endocraneana: «diagnóstico y manejo del código cerebral» (cap. 6), Neurocirugía UdeA, nivel 1",
          "texto": "Hiperventilación temporal se puede considerar un curso breve (< 2 h) de hiperventilación a una PaCO2 de 30 - 35 mm Hg"
        },
        {
          "donde": "Ramírez Ríos R, Gómez Serna CM. Hipertensión endocraneana: «diagnóstico y manejo del código cerebral» (cap. 6), Neurocirugía UdeA, nivel 1",
          "texto": "existe riesgo de generar isquemia cerebral segundaria a fenómenos de vasoconstricción cuando esta medida se perpetua"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: curso breve (menos de 2 horas) a PaCO2 de 30 a 35 mmHg como puente.",
        "No: la meta es 30 a 35 mmHg; más baja aumenta el riesgo de isquemia.",
        "No: prolongarla produce vasoconstricción e isquemia cerebral.",
        "No: un curso breve de hiperventilación es una medida puente aceptada mientras llega el tratamiento definitivo."
      ]
    },
    {
      "id": "mi-c122",
      "tipo": "conducta",
      "topic": "Neurología · Corticoides en el edema cerebral",
      "difficulty": "residencia",
      "src": "udea_hte",
      "vignette": "Hombre de 35 años con trauma craneoencefálico grave y contusiones con edema en la TAC. Un colega propone <span class='hy'>dexametasona IV</span> para el edema. ¿Qué respondes?",
      "options": [
        "Sí: reduce el edema y la mortalidad",
        "No: en el TEC aumenta la mortalidad",
        "Sí, pero solo durante 48 horas",
        "Sí, si la presión intracraneal supera 22"
      ],
      "correct": 1,
      "whyCorrect": "Los corticoides en dosis alta sirven para el edema vasogénico de tumores, abscesos o algunas infecciones del sistema nervioso central. En el trauma craneoencefálico, la hemorragia intracerebral y la hemorragia subaracnoidea aumentan la mortalidad y las secuelas.",
      "pearl": "Edema de tumor: sí corticoide. Trauma, hemorragia intracerebral o subaracnoidea: no.",
      "trap": "Dar corticoide a cualquier edema cerebral.",
      "cita": [
        {
          "donde": "Ramírez Ríos R, Gómez Serna CM. Hipertensión endocraneana: «diagnóstico y manejo del código cerebral» (cap. 6), Neurocirugía UdeA, nivel 0",
          "texto": "La terapia con corticosteroides en altas dosis (0,15 mg/kg/dosis cada 6 horas; 10 mg cada 6 horas por 4 días), se inicia para el edema vasogénico resultante de tumores cerebrales"
        },
        {
          "donde": "Ramírez Ríos R, Gómez Serna CM. Hipertensión endocraneana: «diagnóstico y manejo del código cerebral» (cap. 6), Neurocirugía UdeA, nivel 0",
          "texto": "Caso contrario en las condiciones como TEC, hemorragia intracerebral (HIC), hemorragia subaracnoidea (HSA), donde la mortalidad aumenta junto a las secuelas neurológicas (11)."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: en el trauma craneoencefálico los corticoides aumentan la mortalidad.",
        "Correcta: en el TEC los corticoides aumentan la mortalidad y las secuelas.",
        "No: el problema no es la duración; en el TEC no están indicados.",
        "No: la presión intracraneal alta no cambia que en el TEC aumenten la mortalidad."
      ]
    },
    {
      "id": "mi-c123",
      "tipo": "conducta",
      "topic": "Neurología · Monitor de presión intracraneal en el TEC",
      "difficulty": "avanzada",
      "src": "udea_hte",
      "vignette": "Hombre de <span class='hy'>52 años</span> con trauma craneoencefálico, <span class='hy'>Glasgow de 6</span> tras la reanimación y <span class='hy'>postura de descerebración</span>. La TAC de cráneo es normal y la presión arterial es de 128/76. ¿Qué indicas?",
      "options": [
        "Nada: la TAC normal descarta hipertensión",
        "Repetir la TAC en 48 horas y decidir",
        "Craniectomía descompresiva primaria",
        "Monitoreo de la presión intracraneal"
      ],
      "correct": 3,
      "whyCorrect": "Se recomienda monitorear la PIC en el TEC con Glasgow de 3 a 8 tras la reanimación y TAC anormal, o con TAC normal si cumple al menos dos de tres criterios: edad mayor de 40 años, PAS menor de 90 mmHg o postura anormal. Él cumple edad y postura.",
      "pearl": "Umbral de tratamiento: PIC mayor de 22 mmHg por más de 5 minutos.",
      "trap": "Creer que una TAC normal excluye la hipertensión endocraneana en el coma traumático.",
      "cita": [
        {
          "donde": "Ramírez Ríos R, Gómez Serna CM. Hipertensión endocraneana: «diagnóstico y manejo del código cerebral» (cap. 6), Neurocirugía UdeA, monitorización de la PIC",
          "texto": "En pacientes que han sufrido una lesión cerebral traumática, se recomienda la monitorización de la PIC en aquellos que permanecen comatosos después de la reanimación (escala de coma de Glasgow [GCS] de 3 a 8) y tienen:"
        },
        {
          "donde": "Ramírez Ríos R, Gómez Serna CM. Hipertensión endocraneana: «diagnóstico y manejo del código cerebral» (cap. 6), Neurocirugía UdeA, monitorización de la PIC",
          "texto": "Cumplen al menos dos de los siguientes tres criterios: • Edad> 40 años. • Presión arterial sistólica (PAS) < 90 mm Hg. • Postura anormal."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con TAC normal se monitorea si cumple dos de tres criterios, y él cumple edad y postura.",
        "No: cumple criterios de monitoreo ahora; no se espera.",
        "No: la craniectomía se evalúa si fallan las medidas previas; hoy no hay masa en la TAC.",
        "Correcta: Glasgow de 6, mayor de 40 años y postura anormal: monitoreo de la PIC."
      ]
    },
    {
      "id": "mi-c124",
      "tipo": "conducta",
      "topic": "Neurología · Terapia hiperosmolar en choque",
      "difficulty": "dificil",
      "src": "udea_hte",
      "vignette": "Motociclista de 29 años con trauma craneoencefálico y fractura de pelvis. Tiene <span class='hy'>PA 82/50 mmHg</span> y signos de herniación. Vas a iniciar terapia hiperosmolar. ¿Cuál eliges?",
      "options": [
        "Salina hipertónica en bolo",
        "Manitol 1 g/kg en 15 minutos",
        "Manitol en infusión continua",
        "Furosemida IV 40 mg para reducir el edema cerebral"
      ],
      "correct": 0,
      "whyCorrect": "La solución salina hipertónica es de elección cuando está indicada la terapia hiperosmolar. El manitol no se prefiere en el paciente en choque porque puede agravarlo. Se prefieren bolos de 2 mL/kg a la infusión.",
      "pearl": "Concentraciones mayores de 7,5 % van por catéter venoso central.",
      "trap": "Usar manitol en un paciente hipotenso.",
      "cita": [
        {
          "donde": "Ramírez Ríos R, Gómez Serna CM. Hipertensión endocraneana: «diagnóstico y manejo del código cerebral» (cap. 6), Neurocirugía UdeA, nivel 1",
          "texto": "no se prefiere su uso en pacientes con estado de choque, ya que puede agravar la condición."
        },
        {
          "donde": "Ramírez Ríos R, Gómez Serna CM. Hipertensión endocraneana: «diagnóstico y manejo del código cerebral» (cap. 6), Neurocirugía UdeA, nivel 1",
          "texto": "La solución salina hipertónica según la guía para el manejo del edema cerebral de Cuidado Critico Neurológico reciente, es de elección para todas las condiciones patológicas en las cuales este indicado el uso de terapia hiperosmolar (HSA, TEC, HIC, ECV isquémica)"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: en choque, solución salina hipertónica en bolo; el manitol puede agravarlo.",
        "No: el manitol no se prefiere en choque porque puede agravarlo.",
        "No: el manitol no se prefiere en choque, y se usa en bolos, no en infusión.",
        "No: los diuréticos de asa no son terapia hiperosmolar y empeoran la hipovolemia del choque."
      ]
    },
    {
      "id": "mi-c125",
      "tipo": "diagnostico",
      "topic": "Neurología · Hemorragia subaracnoidea con TAC negativa",
      "difficulty": "residencia",
      "src": "aha_hsa23",
      "vignette": "Mujer de 41 años con la <span class='hy'>peor cefalea de su vida</span>, de inicio súbito; consulta <span class='hy'>9 horas después</span>. Examen neurológico normal. La TAC simple no muestra sangrado. ¿Qué haces?",
      "options": [
        "Alta con analgésico y control en 24 horas",
        "Resonancia magnética ambulatoria",
        "Punción lumbar para descartar hemorragia",
        "Repetir la TAC simple en 24 horas"
      ],
      "correct": 2,
      "whyCorrect": "En la cefalea súbita grave que consulta después de 6 horas del inicio, o con déficit nuevo, se hace TAC simple y, si es negativa, punción lumbar. Solo dentro de las primeras 6 horas, sin déficit, una TAC negativa de alta calidad basta para descartar.",
      "pearl": "Dentro de 6 horas, TAC de alta calidad negativa: sensibilidad de 98,7 %.",
      "trap": "Dar de alta con la TAC negativa pasadas 6 horas.",
      "cita": [
        {
          "donde": "Hoh BL et al. 2023 AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke 2023;54:e314–e370, recomendación 2 de diagnóstico (1, B-NR)",
          "texto": "In patients with acute onset of severe head- ache who present >6 hours from symptom onset or who have a new neurological defi- cit, a noncontrast head CT and, if negative for aSAH, lumbar puncture (LP) should be performed to diagnose/exclude aSAH."
        },
        {
          "donde": "Hoh BL et al. 2023 AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke 2023;54:e314–e370, texto de apoyo",
          "texto": "For patients presenting within 6 hours of headache onset who have no new neurological deficits, the lack of SAH on a noncontrast head CT is likely sufficient to exclude aSAH."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: consulta después de 6 horas; la TAC negativa no basta y sigue la punción lumbar.",
        "No: lo recomendado tras la TAC negativa pasadas 6 horas es la punción lumbar.",
        "Correcta: más de 6 horas y TAC negativa: punción lumbar.",
        "No: repetir la TAC retrasa el diagnóstico; el paso es la punción lumbar."
      ]
    },
    {
      "id": "mi-c126",
      "tipo": "conducta",
      "topic": "Neurología · Nimodipino en la hemorragia subaracnoidea",
      "difficulty": "basica",
      "src": "aha_hsa23",
      "vignette": "Hombre de 50 años con hemorragia subaracnoidea aneurismática confirmada, despierto y estable. Se planea el tratamiento del aneurisma. ¿Qué inicias para prevenir la isquemia cerebral tardía?",
      "options": [
        "Atorvastatina en dosis alta",
        "Sulfato de magnesio IV en infusión",
        "Hipervolemia e hipertensión profilácticas",
        "Nimodipino enteral desde el inicio"
      ],
      "correct": 3,
      "whyCorrect": "El nimodipino enteral iniciado temprano previene la isquemia cerebral tardía y mejora el desenlace funcional (clase 1, nivel A). No se recomiendan de rutina las estatinas ni el magnesio IV, y la hipervolemia o la hipertensión profilácticas causan daño.",
      "pearl": "Ante isquemia tardía sintomática sí puede ser razonable subir la presión y mantener la euvolemia.",
      "trap": "Usar estatinas o magnesio de rutina.",
      "cita": [
        {
          "donde": "Hoh BL et al. 2023 AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke 2023;54:e314–e370, vasoespasmo e isquemia tardía, recomendación 1 (1, A)",
          "texto": "In patients with aSAH, early initiation of enteral nimodipine is beneficial in preventing DCI and improving functional outcomes."
        },
        {
          "donde": "Hoh BL et al. 2023 AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke 2023;54:e314–e370, recomendaciones 6 y 7 (3: sin beneficio, A)",
          "texto": "In patients with aSAH, routine use of statin therapy to improve outcomes is not recommended."
        },
        {
          "donde": "Hoh BL et al. 2023 AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke 2023;54:e314–e370, recomendación 8 (3: daño, B-R)",
          "texto": "For patients with aSAH at risk of DCI, prophylactic hemodynamic augmenta- tion should not be performed to reduce iatrogenic patient harm."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: las estatinas de rutina no mejoran el desenlace.",
        "No: el magnesio IV de rutina no se recomienda.",
        "No: la hemodinámica aumentada profiláctica causa daño.",
        "Correcta: nimodipino enteral temprano previene la isquemia tardía."
      ]
    },
    {
      "id": "mi-c127",
      "tipo": "conducta",
      "topic": "Neurología · Momento de tratar el aneurisma roto",
      "difficulty": "residencia",
      "src": "aha_hsa23",
      "vignette": "Mujer de 47 años con hemorragia subaracnoidea por un aneurisma de la comunicante anterior, Hunt y Hess 2. El equipo propone tratar el aneurisma <span class='hy'>la próxima semana</span>, cuando haya turno programado. ¿Qué opinas?",
      "options": [
        "Tratarlo antes de 24 horas",
        "Diferirlo 2 semanas, pasado el vasoespasmo",
        "Ácido tranexámico y diferirlo una semana",
        "Tratar solo si vuelve a sangrar"
      ],
      "correct": 0,
      "whyCorrect": "El resangrado aumenta la mortalidad. El aneurisma roto se trata, por vía quirúrgica o endovascular, lo antes posible, idealmente en las primeras 24 horas. El ácido tranexámico ultra temprano (ULTRA) no mejoró el desenlace funcional.",
      "pearl": "La meta es la oclusión completa del aneurisma siempre que sea factible.",
      "trap": "Diferir el tratamiento del aneurisma roto.",
      "cita": [
        {
          "donde": "Hoh BL et al. 2023 AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke 2023;54:e314–e370, tratamiento del aneurisma, recomendación 1 (1, B-NR)",
          "texto": "For patients with aSAH, surgical or endovascular treatment of the ruptured aneurysm should be performed as early as feasible after presentation, preferably within 24 hours of onset, to improve outcome."
        },
        {
          "donde": "Hoh BL et al. 2023 AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke 2023;54:e314–e370, texto de apoyo",
          "texto": "did not show a significant reduction in the rate of rebleeding and demonstrated no improvement in functional outcomes among patients treated with tranexamic acid"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: el aneurisma roto se trata lo antes posible, idealmente antes de 24 horas.",
        "No: diferirlo expone al resangrado, que aumenta la mortalidad.",
        "No: el tranexámico no mejoró el desenlace funcional y no justifica diferir el tratamiento.",
        "No: esperar el resangrado es inaceptable; aumenta la mortalidad."
      ]
    },
    {
      "id": "mi-c128",
      "tipo": "conducta",
      "topic": "Neurología · Anticonvulsivantes en la hemorragia subaracnoidea",
      "difficulty": "dificil",
      "src": "aha_hsa23",
      "vignette": "Hombre de 55 años con hemorragia subaracnoidea por aneurisma de la comunicante posterior, Hunt y Hess 1, <span class='hy'>sin hematoma intraparenquimatoso ni hidrocefalia</span> y sin crisis. Te piden dejar <span class='hy'>fenitoína profiláctica</span>. ¿Qué indicas?",
      "options": [
        "Fenitoína profiláctica por 7 días",
        "Levetiracetam profiláctico por 3 meses",
        "Ninguno: sin crisis ni riesgo alto",
        "Fenitoína y EEG continuo de rutina"
      ],
      "correct": 2,
      "whyCorrect": "En la hemorragia subaracnoidea sin rasgos de alto riesgo de crisis (aneurisma de la cerebral media roto, grado alto, hematoma, hidrocefalia o infarto cortical), los anticonvulsivantes profilácticos no son beneficiosos. La fenitoína se asocia a más morbilidad y debe evitarse. Si aparece una crisis, se trata por 7 días.",
      "pearl": "Crisis nueva tras la hemorragia subaracnoidea: anticonvulsivante por 7 días.",
      "trap": "Dejar fenitoína profiláctica a todos.",
      "cita": [
        {
          "donde": "Hoh BL et al. 2023 AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke 2023;54:e314–e370, crisis, recomendación 3 (3: sin beneficio, B-R)",
          "texto": "In patients with aSAH without high- seizure-risk features (ie, ruptured MCA aneurysm, high-grade SAH, ICH, hydrocephalus, and cortical infarction), prophylactic treatment with antiseizure medication is not beneficial."
        },
        {
          "donde": "Hoh BL et al. 2023 AHA/ASA Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. Stroke 2023;54:e314–e370, mensajes clave",
          "texto": "For new-onset seizures after aSAH, treatment with antiseizure medication for 7 days is recommended. Prophylactic antiseizure medication should not be routinely used but can be considered in high- risk patients (with ruptured middle cerebral artery aneurysm, intraparenchymal hemorrhage, high- grade aSAH, hydrocephalus, or cortical infarction). Phenytoin use is associated with excess morbidity and should be avoided."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: sin rasgos de alto riesgo la profilaxis no es beneficiosa, y la fenitoína se evita.",
        "No: sin rasgos de alto riesgo la profilaxis no es beneficiosa.",
        "Correcta: sin crisis y sin rasgos de alto riesgo no se indica profilaxis.",
        "No: la fenitoína se asocia a más morbilidad y se evita."
      ]
    },
    {
      "id": "mi-c129",
      "tipo": "conducta",
      "topic": "Neurología · Migraña en el embarazo",
      "difficulty": "basica",
      "src": "afp_mig26",
      "vignette": "Mujer de 28 años con <span class='hy'>12 semanas de embarazo</span> y migraña sin aura conocida. Consulta por una crisis típica, sin signos de alarma y examen neurológico normal. ¿Qué analgésico le ofreces primero?",
      "options": [
        "Naproxeno 500 mg",
        "Ibuprofeno 400 mg",
        "Ergotamina con cafeína",
        "Acetaminofén"
      ],
      "correct": 3,
      "whyCorrect": "En el embarazo se prefiere el acetaminofén para la migraña. Se evitan los AINE: en el primer trimestre se asocian a aborto y malformaciones. Si se requiere un triptán, el sumatriptán es el que tiene más evidencia, y la metoclopramida es segura para las náuseas.",
      "pearl": "Se evitan los compuestos con butalbital u opioides.",
      "trap": "Dar AINE en el primer trimestre.",
      "cita": [
        {
          "donde": "Arnold MJ. Acute Migraine Treatment: Guidelines From the International Headache Society. Am Fam Physician 2026;113(2):196–198, embarazo",
          "texto": "Acetamin- ophen is preferred for migraines in pregnancy despite recent evidence suggesting an association with urogenital and repro- ductive disorders."
        },
        {
          "donde": "Arnold MJ. Acute Migraine Treatment: Guidelines From the International Headache Society. Am Fam Physician 2026;113(2):196–198, embarazo",
          "texto": "NSAIDs should be avoided because first-trimester use is associated with miscarriage and congenital malformations"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: los AINE se evitan; en el primer trimestre se asocian a aborto y malformaciones.",
        "No: el ibuprofeno es un AINE y se evita en el embarazo.",
        "No: no es lo preferido; el acetaminofén es el de elección en el embarazo.",
        "Correcta: en el embarazo se prefiere el acetaminofén para la migraña."
      ]
    },
    {
      "id": "mi-c130",
      "tipo": "conducta",
      "topic": "Neurología · Cuándo cambiar de triptán",
      "difficulty": "residencia",
      "src": "afp_mig26",
      "vignette": "Hombre de 34 años con migraña que toma <span class='hy'>sumatriptán al inicio del dolor</span>. Le falló en <span class='hy'>2 de sus últimas 3 crisis</span>. Nunca ha probado otro triptán. ¿Qué haces?",
      "options": [
        "Duplicar la dosis de sumatriptán",
        "Cambiar a otro triptán",
        "Pasar a un ergotamínico",
        "Pasar a un opioide oral"
      ],
      "correct": 1,
      "whyCorrect": "Un triptán se considera eficaz si trata 3 de 4 crisis consecutivas; se cambia si falla en 2 de 3. La guía aconseja probar otros dos triptanes antes de cambiar de clase. Subir la dosis mejora la eficacia en 11 % o menos.",
      "pearl": "Los ergotamínicos solo se consideran si fallan las otras opciones recomendadas.",
      "trap": "Subir la dosis del mismo triptán o saltar a otra clase.",
      "cita": [
        {
          "donde": "Arnold MJ. Acute Migraine Treatment: Guidelines From the International Headache Society. Am Fam Physician 2026;113(2):196–198, triptanes",
          "texto": "A triptan is considered effective when it successfully treats 3 of 4 consecutive migraines; switching medications is recom- mended after failure in 2 of 3 consecutive migraines. The guide- line recommends a trial of two other triptans before changing to a different medication class."
        },
        {
          "donde": "Arnold MJ. Acute Migraine Treatment: Guidelines From the International Headache Society. Am Fam Physician 2026;113(2):196–198, derivados del ergot",
          "texto": "Ergot derivatives should only be considered when other recom- mended treatments for acute migraine have failed."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: subir la dosis mejora la eficacia en 11 % o menos; se cambia de triptán.",
        "Correcta: falló en 2 de 3 crisis: cambiar a otro triptán antes de cambiar de clase.",
        "No: los ergotamínicos solo se consideran tras fallar las otras opciones, y antes se prueban otros dos triptanes.",
        "No: antes de cambiar de clase se prueban otros dos triptanes."
      ]
    },
    {
      "id": "mi-c131",
      "tipo": "conducta",
      "topic": "Urgencias · Atragantamiento en el embarazo avanzado (AHA 2025)",
      "difficulty": "basica",
      "src": "aha_rcp",
      "vignette": "Gestante de 35 semanas se atraganta con una pastilla: <span class='hy'>no puede hablar, cianosis facial</span>, aún responde. Ya se confirmó seguridad y se activó el sistema de emergencias. ¿Qué secuencia de maniobras aplicas?",
      "options": [
        "Ciclos de 5 compresiones abdominales altas seguidas de 5 golpes en la espalda",
        "Ciclos de 5 golpes en la espalda (palmadas) seguidos de 5 presiones en el pecho",
        "Únicamente presiones en el pecho continuas, sin golpes en la espalda, por el embarazo",
        "Recostarla en decúbito lateral izquierdo y esperar a que pierda la conciencia para iniciar RCP"
      ],
      "correct": 1,
      "whyCorrect": "Para pacientes en las últimas fases del embarazo (o cuando el reanimador no puede rodear el abdomen), el algoritmo de OVACE en adultos reemplaza las 5 compresiones abdominales por 5 presiones en el pecho, manteniendo el ciclo inicial de 5 golpes en la espalda.",
      "pearl": "Embarazo avanzado con OVACE grave: golpes en la espalda + presiones en el pecho, no compresiones abdominales.",
      "trap": "Dar compresiones abdominales como en cualquier adulto, o retrasar la maniobra esperando a que pierda la conciencia.",
      "cita": [
        {
          "donde": "Aspectos destacados de las Guías AHA 2025 para RCP y ACE, Figura 6: Algoritmo de obstrucción de la vía aérea por cuerpo extraño en adultos",
          "texto": "Para las pacientes en las últimas fases del embarazo, o cuando el reanimador no pueda rodear el abdomen de la paciente, se deben realizar 5 presiones en el pecho en su lugar."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: las compresiones abdominales están contraindicadas en el embarazo avanzado y el orden está invertido.",
        "Correcta: en embarazo avanzado se cambian las compresiones abdominales por presiones en el pecho, manteniendo los golpes en la espalda.",
        "No: los golpes en la espalda no están contraindicados y siguen siendo la primera maniobra del ciclo.",
        "No: retrasar la desobstrucción hasta el paro cardíaco compromete gravemente a la madre y al feto."
      ]
    },
    {
      "id": "mi-c132",
      "tipo": "conducta",
      "topic": "Reanimación · Estabilización inicial tras el RCE (AHA 2025)",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Hombre de 59 años en urgencias logra <span class='hy'>retorno de la circulación espontánea (RCE)</span> tras 8 minutos de RCP. ¿Cuál es la secuencia ordenada de la estabilización inicial según el Algoritmo de Atención Posparo Cardíaco en Adultos?",
      "options": [
        "ECG de 12 derivaciones, control de temperatura a 33°C, vía aérea avanzada, control hemodinámico",
        "Manejar vía aérea, oxigenación/ventilación, control hemodinámico (PAM ≥65 mmHg) y pruebas diagnósticas tempranas",
        "Control hemodinámico (PAM ≥80 mmHg), FiO2 21% inmediata, ECG de 12 derivaciones, evaluación neurológica",
        "Pruebas diagnósticas tempranas (TAC cráneo-pelvis), angiografía coronaria, ajuste de PCO2 a 25-30 mmHg"
      ],
      "correct": 1,
      "whyCorrect": "La estabilización inicial tras el RCE sigue 4 bloques en orden: manejar la vía aérea, oxigenación/ventilación (SpO2 90-98% / PaO2 60-105 mmHg y PCO2 35-45 mmHg), control hemodinámico (PAM ≥65 mmHg) y pruebas diagnósticas tempranas (ECG de 12 derivaciones, evaluar TAC o ecografía).",
      "pearl": "Tras el RCE: vía aérea → oxigenación/ventilación → PAM ≥65 → pruebas diagnósticas. El pronóstico neurológico viene después.",
      "trap": "Adelantar el control de temperatura o el pronóstico neurológico antes de asegurar vía aérea y hemodinamia.",
      "cita": [
        {
          "donde": "Aspectos destacados de las Guías AHA 2025 para RCP y ACE, Figura 7: Algoritmo de atención posparo cardíaco en adultos",
          "texto": "Proporcione oxigenación y ventilación Objetivo de SpO2 de 90%-98% (Pao2 de 60-105 mmHg) Objetivo de PCO2 de 35-45 mmHg Controle la hemodinamia PAM objetivo de ≥65 mmHg"
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: el control deliberado de temperatura pertenece al manejo continuado, no a la estabilización inicial.",
        "Correcta: vía aérea, oxigenación/ventilación con esas metas, PAM ≥65 mmHg y luego pruebas diagnósticas tempranas.",
        "No: la PAM objetivo es ≥65 mmHg (no ≥80) y no se baja la FiO2 a ciegas antes de confirmar SpO2 fiable.",
        "No: no se traslada a TAC antes de estabilizar vía aérea/hemodinamia, y la hipocapnia (25-30 mmHg) es perjudicial."
      ]
    },
    {
      "id": "mi-c133",
      "tipo": "conducta",
      "topic": "Reanimación · Posparo: coma persistente pese a suspender sedación (AHA 2025)",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Mujer de 68 años en UCI, recuperó circulación propia tras un paro fuera del hospital. Le retiran los sedantes y el bloqueante neuromuscular para valorarla, pero <span class='hy'>no abre los ojos ni obedece órdenes</span>. ¿Qué conjunto de medidas le corresponde?",
      "options": [
        "Cuidados críticos continuos + temperatura 32-37,5°C ≥36 h + EEG + angiografía si procede + pronóstico diferido ≥72 h",
        "Cuidados críticos continuos + angiografía coronaria únicamente, difiriendo el EEG salvo que aparezcan convulsiones",
        "Control de temperatura por 24 horas + pronóstico neurológico definitivo a las 24 horas con reflejo pupilar aislado",
        "Extubación precoz + TAC cerebral a las 6 horas para definir retiro de soporte vital"
      ],
      "correct": 0,
      "whyCorrect": "Ante 'no sigue instrucciones', se activan 5 pilares: cuidados críticos continuos, temperatura (32-37,5°C ≥36 h), EEG, angiografía si procede y pronóstico multimodal diferido (≥72 h desde el RCE o la normotermia).",
      "pearl": "Paciente posparo que no obedece órdenes: temperatura ≥36 h + EEG + pronóstico diferido ≥72 h, nunca antes.",
      "trap": "Omitir el control deliberado de temperatura o el EEG, o pronosticar con un solo hallazgo (reflejo pupilar) a las 24 h.",
      "cita": [
        {
          "donde": "Aspectos destacados de las Guías AHA 2025 para RCP y ACE, Figura 7: Algoritmo de atención posparo cardíaco en adultos",
          "texto": "No o no está seguro Cuidados críticos continuos Estrategia deliberada para controlar la temperatura EEG Angiografía coronaria cuando sea apropiado Pronóstico multimodal en el momento adecuado"
        },
        {
          "donde": "Aspectos destacados de las Guías AHA 2025 para RCP y ACE, Control de la temperatura en adultos tras un paro cardíaco",
          "texto": "2025 (actualización): Es razonable que el control de la temperatura se mantenga durante al menos 36 horas en pacientes adultos que siguen sin responder a instrucciones verbales tras el RCE."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "Correcta: los 5 pilares (críticos continuos, temperatura ≥36 h, EEG, angiografía si procede, pronóstico diferido ≥72 h) aplican aquí.",
        "No: omite el control deliberado de temperatura y el EEG, obligatorios en quien no sigue instrucciones.",
        "No: el control de temperatura es ≥36 horas (no 24) y el pronóstico es multimodal y diferido ≥72 horas, no un solo reflejo a las 24 h.",
        "No: un paciente que no sigue instrucciones no se extuba ni se pronostica a las 6 horas."
      ]
    },
    {
      "id": "mi-c134",
      "tipo": "conducta",
      "topic": "Reanimación · Posparo: buen despertar neurológico temprano (AHA 2025)",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Hombre de 52 años, FV presenciada dentro del hospital, con restablecimiento del ritmo en 3 minutos. Ya sin sedantes, <span class='hy'>abre los ojos espontáneamente y hace lo que se le pide</span>. ¿Qué le corresponde a partir de aquí?",
      "options": [
        "Solo cuidados críticos continuos y angiografía coronaria si procede, sin temperatura dirigida ni electroencefalograma",
        "Hipotermia a 33°C por 36 horas, EEG continuo y pronóstico multimodal a las 72 horas",
        "Alta hospitalaria directa tras 6 horas de observación si el ECG inicial no tiene elevación del ST",
        "EEG continuo obligatorio por 48 horas y profilaxis anticonvulsiva con levetiracetam"
      ],
      "correct": 0,
      "whyCorrect": "La rama 'Sí' a '¿Sigue instrucciones?' contempla solo dos bloques: cuidados críticos continuos y angiografía coronaria cuando sea apropiado. El control deliberado de temperatura, el EEG de coma y el pronóstico multimodal se reservan para quienes no siguen instrucciones.",
      "pearl": "Si el paciente posparo obedece órdenes con claridad, no se le aplica el protocolo de temperatura/EEG/pronóstico del paciente comatoso.",
      "trap": "Aplicar el protocolo de hipotermia/EEG/pronóstico diferido a un paciente que ya está despierto y obedece órdenes.",
      "cita": [
        {
          "donde": "Aspectos destacados de las Guías AHA 2025 para RCP y ACE, Figura 7: Algoritmo de atención posparo cardíaco en adultos",
          "texto": "Sí Cuidados críticos continuos Angiografía coronaria cuando sea apropiado"
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "Correcta: en la rama 'Sí' solo corresponden cuidados críticos continuos y angiografía coronaria cuando sea apropiado.",
        "No: aplica erróneamente la rama de paciente comatoso (temperatura, EEG, pronóstico diferido) a quien obedece órdenes.",
        "No: todo superviviente de paro requiere cuidados críticos continuos y estudio de la etiología antes de pensar en el alta.",
        "No: no se indica EEG de rutina ni anticonvulsivos profilácticos en pacientes despiertos que siguen instrucciones."
      ]
    },
    {
      "id": "mi-c135",
      "tipo": "datos",
      "topic": "Reanimación · Posparo: criterios para intervención cardíaca de emergencia (AHA 2025)",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Paciente adulto logra RCE tras paro extrahospitalario. Al revisar 'Trate las etiologías y complicaciones del paro', ¿cuál conjunto reúne exactamente los criterios para evaluar una intervención cardíaca de emergencia?",
      "options": [
        "Elevación persistente del segmento ST, shock cardiogénico, arritmias ventriculares recurrentes o refractarias, o isquemia miocárdica grave",
        "Cualquier troponina positiva aislada, bradicardia sinusal leve, edad >65 años o antecedente de hipertensión",
        "Bloqueo de rama derecha crónico, ritmo inicial en asistolia, acidosis láctica leve o fiebre posparo",
        "Únicamente elevación del segmento ST en derivaciones anteriores, excluyendo el shock cardiogénico"
      ],
      "correct": 0,
      "whyCorrect": "El recuadro de manejo continuado enumera exactamente cuatro escenarios para evaluar intervención cardíaca de emergencia: elevación persistente del ST, shock cardiogénico, arritmias ventriculares recurrentes o refractarias, e isquemia miocárdica grave.",
      "pearl": "Posparo: intervención urgente solo con ST persistente, shock, arritmias ventriculares recurrentes/refractarias o isquemia grave; no por troponina aislada.",
      "trap": "Indicar angiografía de urgencia solo por una troponina elevada o por hallazgos inespecíficos (asistolia inicial, acidosis leve).",
      "cita": [
        {
          "donde": "Aspectos destacados de las Guías AHA 2025 para RCP y ACE, Figura 7: Algoritmo de atención posparo cardíaco en adultos",
          "texto": "Evalúe realizar una intervención cardíaca de emergencia: Presencia de elevación persistente del segmento ST Shock cardiogénico Arritmias ventriculares recurrentes o refractarias Isquemia miocárdica grave"
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "Correcta: son exactamente los cuatro criterios del algoritmo para evaluar intervención cardíaca de emergencia.",
        "No: una troponina positiva aislada tras RCP es muy frecuente y por sí sola no indica angiografía de emergencia.",
        "No: la asistolia inicial y el bloqueo de rama crónico no son criterios de intervención cardíaca emergente.",
        "No: es incompleta, excluye el shock cardiogénico, las arritmias ventriculares refractarias y la isquemia miocárdica grave."
      ]
    },
    {
      "id": "mi-c136",
      "tipo": "conducta",
      "topic": "Reanimación · Paro en el paciente con DAVI: primer paso (AHA 2025)",
      "difficulty": "dificil",
      "src": "aha_rcp",
      "vignette": "Ingresa un hombre de 62 años portador de un <span class='hy'>dispositivo de asistencia ventricular izquierda (DAVI) permanente</span>, hallado inconsciente en su domicilio. ¿Cuál es el primer paso exacto al abordarlo?",
      "options": [
        "Palpar el pulso carotídeo 10 segundos y, si está ausente, iniciar compresiones torácicas de inmediato",
        "Ventilar si es necesario y evaluar la perfusión (color y temperatura de la piel, llenado capilar, PAM >50 mmHg, PETCO2 >20 mmHg)",
        "Desconectar las baterías del DAVI para reiniciar el controlador antes de valorar al paciente",
        "Administrar adrenalina 1 mg IV y desfibrilar de forma empírica"
      ],
      "correct": 1,
      "whyCorrect": "El algoritmo de DAVI indica primero ventilar si es necesario y evaluar la perfusión. Estos pacientes de flujo continuo pueden no tener pulso palpable, así que la RCP depende de la perfusión (piel, llenado capilar, PAM >50 o PETCO2 >20 mmHg), no del pulso.",
      "pearl": "En el paciente con DAVI, la ausencia de pulso palpable es habitual y NO confirma por sí sola un paro cardíaco: se evalúa la perfusión.",
      "trap": "Asumir paro solo por no palpar pulso, o desconectar el DAVI a ciegas antes de valorar al paciente.",
      "cita": [
        {
          "donde": "Cao et al, Part 10: Adult and Pediatric Special Circumstances of Resuscitation, 2025 AHA Guidelines for CPR and ECC, Left Ventricular Assist Devices",
          "texto": "Perfusion is considered adequate if any of the following is present: (1) normal skin color and temperature; (2) normal capillary refill; (3) mean arterial pressure greater than 50 mm Hg; (4) partial pressure of end-tidal carbon dioxide greater than 20 mm Hg."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: la ausencia de pulso palpable es habitual en pacientes con DAVI y no confirma por sí sola un paro cardíaco.",
        "Correcta: ventilar si hace falta y evaluar la perfusión (piel, llenado capilar, PAM >50 mmHg o PETCO2 >20 mmHg).",
        "No: nunca se desconectan las fuentes de energía a ciegas antes de evaluar la perfusión y las alarmas.",
        "No: no se dan fármacos de paro ni descargas sin antes confirmar hipoperfusión/paro ni ritmo desfibrilable."
      ]
    },
    {
      "id": "mi-c137",
      "tipo": "conducta",
      "topic": "Reanimación · DAVI sin pulso palpable pero bien perfundido (AHA 2025)",
      "difficulty": "dificil",
      "src": "aha_rcp",
      "vignette": "Mujer de 55 años, portadora de un dispositivo de asistencia ventricular, se encuentra inconsciente y sin pulso radial. Al explorarla: <span class='hy'>piel tibia y rosada, llenado capilar de 2 s, PAM por Doppler de 64 mmHg y PETCO2 de 34 mmHg</span>. ¿Qué indica el algoritmo?",
      "options": [
        "Iniciar compresiones torácicas externas de inmediato, porque la ausencia de pulso palpable indica paro cardíaco",
        "No realizar compresiones externas; tratar causas de falta de respuesta no relacionadas con el DAVI y vigilar la perfusión",
        "Apagar el controlador del DAVI para verificar si el paciente recupera un pulso propio palpable",
        "Administrar 1 mg de adrenalina IV de inmediato y trasladar urgentemente a la sala de hemodinamia"
      ],
      "correct": 1,
      "whyCorrect": "Con perfusión adecuada (piel normal, llenado capilar normal, PAM >50 mmHg y PETCO2 >20 mmHg), NO se realizan compresiones torácicas externas; se evalúan y tratan causas no relacionadas con el DAVI (p. ej., dysrhythmia, hemorragia, hipoglucemia, hipoxia, ACV) y se monitorea la perfusión.",
      "pearl": "DAVI + perfusión adecuada (PAM >50, PETCO2 >20) = NO comprimir; buscar causas no-DAVI de la falta de respuesta.",
      "trap": "Comprimir solo porque no hay pulso palpable, ignorando que la perfusión (PAM/PETCO2) es adecuada.",
      "cita": [
        {
          "donde": "Cao et al, Part 10: Adult and Pediatric Special Circumstances of Resuscitation, 2025 AHA Guidelines for CPR and ECC, Left Ventricular Assist Devices",
          "texto": "Do not perform external chest compressions • Assess and treat non-LVAD causes of unresponsiveness"
        },
        {
          "donde": "Cao et al, Part 10: Adult and Pediatric Special Circumstances of Resuscitation, 2025 AHA Guidelines for CPR and ECC, Left Ventricular Assist Devices",
          "texto": "Non-LVAD Causes of Unresponsiveness • Dysrhythmia • Hemorrhage/Hypovolemia • Hypoglycemia • Hypoxia • Overdose • Right ventricular failure • Sepsis • Stroke"
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: comprimir innecesariamente a un paciente con DAVI bien perfundido expone a riesgo sin beneficio.",
        "Correcta: con perfusión adecuada no se comprime; se buscan causas no-DAVI (arritmia, hemorragia, hipoglucemia, ACV, etc.).",
        "No: apagar el DAVI en un paciente dependiente del dispositivo precipitaría un paro cardíaco real.",
        "No: la adrenalina de paro no está indicada si la perfusión es adecuada."
      ]
    },
    {
      "id": "mi-c138",
      "tipo": "conducta",
      "topic": "Reanimación · DAVI con hipoperfusión franca: cuándo comprimir (AHA 2025)",
      "difficulty": "dificil",
      "src": "aha_rcp",
      "vignette": "Hombre con dispositivo de asistencia ventricular izquierda no responde a estímulos. Al examinarlo encuentra <span class='hy'>piel fría, llenado capilar de 5 s, PAM por Doppler de 35 mmHg y PETCO2 de 12 mmHg</span>. ¿Cuál es la secuencia completa indicada?",
      "options": [
        "Compresiones torácicas externas con evaluación del DAVI por un segundo reanimador, tratar causas no relacionadas, continuar SVB/SVA y contactar al centro de DAV",
        "Evaluar primero cables, baterías y controlador durante 3 minutos; solo si no enciende, iniciar compresiones",
        "Realizar únicamente ventilaciones con bolsa-mascarilla y trasladar sin compresiones al centro de DAV",
        "Suspender la evaluación del DAVI por completo y tratar exclusivamente como un paro convencional, sin contactar al centro de DAV"
      ],
      "correct": 0,
      "whyCorrect": "Con perfusión inadecuada, el algoritmo exige compresiones torácicas de inmediato mientras un segundo reanimador evalúa el DAVI y se tratan causas no relacionadas, continuando con SVB/SVA, transporte y contacto con el centro del DAV.",
      "pearl": "Perfusión inadecuada en DAVI: comprimir ya, en paralelo con la evaluación del dispositivo por un segundo reanimador.",
      "trap": "Retrasar las compresiones para revisar primero el dispositivo, u omitir el contacto con el centro de DAV.",
      "cita": [
        {
          "donde": "Cao et al, Part 10: Adult and Pediatric Special Circumstances of Resuscitation, 2025 AHA Guidelines for CPR and ECC, Left Ventricular Assist Devices",
          "texto": "Perform external chest compressions • Assess LVAD function, if second rescuer available • Assess and treat non-LVAD causes for unresponsiveness"
        },
        {
          "donde": "Cao et al, Part 10: Adult and Pediatric Special Circumstances of Resuscitation, 2025 AHA Guidelines for CPR and ECC, Left Ventricular Assist Devices",
          "texto": "Transport Contact VAD center • Continue to monitor perfusion"
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "Correcta: compresiones de inmediato, un segundo reanimador evalúa el DAVI, y se continúa a transporte contactando al centro de DAV.",
        "No: nunca se retrasan las compresiones torácicas para revisar primero el dispositivo; ambas acciones van en paralelo.",
        "No: sin compresiones ante hipoperfusión severa, el paciente fallecerá durante el traslado.",
        "No: evaluar/reiniciar el DAVI y contactar al centro de DAV son pasos explícitos e indispensables del algoritmo."
      ]
    },
    {
      "id": "mi-c139",
      "tipo": "conducta",
      "topic": "Reanimación · Taquicardia de complejo ancho estable refractaria (AHA 2025)",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Hombre de 56 años, consciente, sin dolor torácico, PA 124/78, saturación 97%. Monitor: taquicardia regular de complejo ancho a 175/min. <span class='hy'>Se intentan maniobras vagales y tratamiento farmacológico, pero persiste en la misma taquicardia</span>. ¿Cuál es el paso siguiente?",
      "options": [
        "Administrar una segunda carga de verapamilo IV antes de considerar terapia eléctrica",
        "Realizar cardioversión eléctrica sincronizada para restablecer el ritmo sinusal",
        "Aplicar desfibrilación no sincronizada a 360 J",
        "Observar durante 6 horas en urgencias ya que permanece hemodinámicamente estable"
      ],
      "correct": 1,
      "whyCorrect": "En taquicardia de complejo ancho hemodinámicamente estable, pueden intentarse maniobras vagales o adenosina; si el paciente permanece en la misma taquicardia tras estas terapias, se recomienda la cardioversión sincronizada para restablecer el ritmo sinusal.",
      "pearl": "Taquicardia de complejo ancho estable que no responde a vagales/fármacos: cardioversión sincronizada, no más fármacos ni desfibrilación asíncrona.",
      "trap": "Escalar antiarrítmicos (verapamilo puede precipitar colapso si el origen es ventricular) o desfibrilar sin sincronizar con pulso presente.",
      "cita": [
        {
          "donde": "Aspectos destacados de las Guías AHA 2025 para RCP y ACE, Taquicardia de complejo ancho",
          "texto": "2025 (actualización): La cardioversión sincronizada se recomienda para el tratamiento agudo de pacientes adultos con taquicardia de complejo ancho hemodinámicamente estable cuando las maniobras vagales y el tratamiento farmacológico son ineficaces o están contraindicados."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: el verapamilo puede precipitar colapso hemodinámico o FV si la taquicardia de complejo ancho es de origen ventricular.",
        "Correcta: si vagales y fármacos fallan, se recomienda cardioversión sincronizada para restablecer el ritmo sinusal.",
        "No: en un paciente con pulso y taquicardia monomórfica se usa cardioversión sincronizada, no desfibrilación asíncrona.",
        "No: observar sin cardiovertir expone a deterioro hemodinámico súbito."
      ]
    },
    {
      "id": "mi-c140",
      "tipo": "conducta",
      "topic": "Reanimación · Bradicardia inestable refractaria al tratamiento médico (AHA 2025)",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Mujer de 74 años con bloqueo AV completo a 32/min, PA 70/42, alteración del estado mental. <span class='hy'>No respondió a atropina ni a infusión cronotrópica</span> y persiste en shock. ¿Cuál es el paso razonable siguiente?",
      "options": [
        "Utilizar estimulación cardíaca transvenosa temporal para aumentar la FC y mejorar los síntomas hasta el tratamiento definitivo",
        "Repetir dosis adicionales de atropina indefinidamente hasta completar 6 mg en total",
        "Iniciar una infusión continua de amiodarona IV para intentar estabilizar el nodo auriculoventricular",
        "Realizar cardioversión eléctrica sincronizada inmediata con 200 julios de energía"
      ],
      "correct": 0,
      "whyCorrect": "En bradicardia hemodinámicamente inestable persistente y refractaria al tratamiento médico, es razonable usar estimulación cardíaca transvenosa temporal hasta corregir la causa subyacente o colocar un marcapasos permanente.",
      "pearl": "Bradicardia inestable que no responde a atropina/cronotrópicos: marcapasos transvenoso temporal como puente, no más fármacos.",
      "trap": "Repetir atropina más allá de su dosis máxima, dar amiodarona (empeora la conducción AV) o cardiovertir una bradicardia.",
      "cita": [
        {
          "donde": "Aspectos destacados de las Guías AHA 2025 para RCP y ACE, Manejo inicial de la bradicardia",
          "texto": "2025 (nuevo): En pacientes adultos con bradicardia hemodinámicamente inestable persistente y refractaria al tratamiento médico, es razonable utilizar estimulación cardíaca transvenosa temporal para aumentar la frecuencia cardiaca y mejorar los síntomas."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "Correcta: estimulación transvenosa temporal como puente hasta corregir la causa o colocar marcapasos permanente.",
        "No: la atropina tiene dosis máxima (3 mg) y es ineficaz en bloqueos infranodales refractarios.",
        "No: la amiodarona empeora la bradicardia y la conducción AV.",
        "No: la cardioversión eléctrica es para taquiarritmias, nunca para bradicardias."
      ]
    },
    {
      "id": "mi-c141",
      "tipo": "conducta",
      "topic": "Reanimación · Vía aérea en trauma craneal y cervical (AHA 2025)",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Trabajador de 38 años con caída de 4 m, trauma craneoencefálico y sospecha de trauma cervical, con <span class='hy'>obstrucción de la vía aérea superior</span>. Tras tracción mandibular y cánula orofaríngea, <span class='hy'>la vía aérea sigue obstruida</span> y no logra ventilarlo. ¿Cuál es la secuencia correcta?",
      "options": [
        "Mantener únicamente la tracción mandibular y aceptar la hipoxemia para proteger la médula espinal",
        "Abrir la vía aérea mediante la extensión de la cabeza y elevación del mentón",
        "Retirar la cánula orofaríngea e iniciar compresiones torácicas aunque tenga pulso",
        "Esperar la radiografía lateral de columna cervical antes de modificar la posición de la cabeza"
      ],
      "correct": 1,
      "whyCorrect": "Si la tracción mandibular y el dispositivo de vía aérea no logran abrirla, los reanimadores entrenados deben hacer extensión de cabeza y elevación del mentón: la vía aérea permeable es prioritaria.",
      "pearl": "Si falla la tracción mandibular: extensión de cabeza y elevación del mentón; la vía aérea permeable manda sobre el riesgo cervical teórico.",
      "trap": "Aceptar la hipoxemia por 'proteger' la columna, o esperar estudios de imagen antes de abrir la vía aérea.",
      "cita": [
        {
          "donde": "Aspectos destacados de las Guías AHA 2025 para RCP y ACE, Soporte vital básico para adultos",
          "texto": "En el caso de un adulto con traumatismo craneal y cervical, si no se puede abrir la vía aérea con la tracción mandibular y la inserción de un dispositivo de manejo de la vía aérea, los reanimadores entrenados deben abrir la vía aérea mediante la extensión de la cabeza y elevación del mentón."
        },
        {
          "donde": "Aspectos destacados de las Guías AHA 2025 para RCP y ACE, Soporte vital básico para adultos",
          "texto": "Motivo: Es prioritario abrir la vía aérea de un paciente con traumatismo. Si bien en los traumatismos craneales y cervicales se prefiere la tracción mandibular, en los pacientes con traumatismo se hace hincapié en la importancia de una vía aérea permeable para la oxigenación y la ventilación."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: la hipoxia por vía aérea obstruida mata más rápido y con más certeza que el riesgo teórico de la maniobra.",
        "Correcta: si la tracción mandibular y el dispositivo de vía aérea no bastan, se abre con extensión de cabeza y elevación del mentón.",
        "No: si el paciente tiene pulso, no se inician compresiones torácicas; el problema es la obstrucción de la vía aérea.",
        "No: nunca se difiere la apertura de una vía aérea obstruida esperando estudios radiológicos."
      ]
    },
    {
      "id": "mi-c142",
      "tipo": "datos",
      "topic": "Reanimación · Regla universal de terminación de la reanimación (AHA 2025)",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Un equipo escalonado del SEM (personal de SVB y SVA) atiende en la escena a un adulto de 71 años en <span class='hy'>paro cardíaco extrahospitalario</span>. ¿Qué combinación de criterios permite considerar la terminación de la reanimación en la escena según la Regla Universal?",
      "options": [
        "Paro no presenciado por profesionales del SEM + sin descarga eléctrica aplicada + sin retorno de la circulación espontánea (RCE)",
        "Paro presenciado por familiares + edad >70 años + ausencia de acceso IV en los primeros 5 minutos",
        "Cualquier paro extrahospitalario de más de 10 minutos, priorizando el traslado inmediato con RCP en curso en ambulancia",
        "Valor único de ETCO2 <15 mmHg a los 5 minutos, independientemente de si hubo descarga eléctrica"
      ],
      "correct": 0,
      "whyCorrect": "La Regla Universal de Terminación de la Reanimación, válida en SEM escalonados (SVB + SVA), usa tres criterios exactos: paro no presenciado por profesionales del SEM, sin descarga eléctrica (de un DEA) y sin RCE, todos antes del transporte.",
      "pearl": "UTOR = mismos 3 criterios de la regla BLS: no presenciado por el SEM + sin descarga + sin RCE, antes de trasladar.",
      "trap": "Usar la edad, el acceso IV o un solo valor de ETCO2 como criterio de terminación, ninguno de los cuales forma parte de la regla.",
      "cita": [
        {
          "donde": "Wigginton et al, Advanced Life Support: 2025 AHA Guidelines for CPR and ECC, Termination of Resuscitative Measures (Figura 3)",
          "texto": "Arrest not witnessed by emergency medical services personnel No return of spontaneous circulation (before transport) No AED shock was delivered (before transport)"
        },
        {
          "donde": "Wigginton et al, Advanced Life Support: 2025 AHA Guidelines for CPR and ECC, Termination of Resuscitative Measures",
          "texto": "The UTOR rule, which uses the same criteria as the BLS rule (ie, arrest not witnessed by EMS professionals; no shock delivered; no ROSC), has been prospectively validated in combined BLS/ALS, or tiered response, EMS agencies."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "Correcta: los tres criterios exactos son paro no presenciado por el SEM, sin descarga eléctrica y sin RCE.",
        "No: la edad y la dificultad de acceso IV no forman parte de los criterios de la Regla Universal.",
        "No: trasladar con RCP en curso compromete la calidad de las compresiones; se prioriza reanimar en la escena.",
        "No: un valor aislado de ETCO2 a los 5 minutos no sustituye los criterios validados de la Regla Universal."
      ]
    },
    {
      "id": "mi-c143",
      "tipo": "datos",
      "topic": "Endocrinología · Diabetes mellitus: criterios diagnósticos",
      "difficulty": "residencia",
      "src": "ada_soc27",
      "vignette": "Un hombre de 52 años, asintomático, tiene una glucemia en ayunas de <span class='hy'>128 mg/dL</span>, repetida en una segunda muestra con el mismo resultado. ¿Cuál de los siguientes es, por sí solo, un criterio diagnóstico de diabetes mellitus?",
      "options": [
        "Glucemia en ayunas ≥126 mg/dL en dos ocasiones",
        "HbA1c ≥6.0%, confirmada en una sola determinación",
        "Glucemia a las 2 horas de una PTOG ≥140 mg/dL",
        "Glucemia casual ≥140 mg/dL, sin síntomas de hiperglucemia"
      ],
      "correct": 0,
      "whyCorrect": "Una glucemia en ayunas (sin ingesta calórica ≥8 h) ≥126 mg/dL, confirmada en una segunda muestra, es uno de los 4 criterios diagnósticos equivalentes de diabetes.",
      "pearl": "Los 4 criterios diagnósticos son equivalentes: A1C ≥6.5%, glucemia en ayunas ≥126 mg/dL, PTOG a las 2 h ≥200 mg/dL, o glucemia casual ≥200 mg/dL con síntomas clásicos o crisis hiperglucémica.",
      "trap": "Confundir los umbrales diagnósticos con los de prediabetes (A1C 5.7-6.4%, ayunas 100-125 mg/dL, PTOG 140-199 mg/dL) o con una glucemia casual sin síntomas.",
      "cita": [
        {
          "donde": "ADA Standards of Care in Diabetes—2027, sección 2, tabla 2.1",
          "texto": "FPG ≥126 mg/dL (≥7.0 mmol/L). Fasting is defined as no caloric intake for at least 8 h."
        },
        {
          "donde": "ADA Standards of Care in Diabetes—2027, sección 2, recomendación 2.1b",
          "texto": "In the absence of unequivocal hyperglycemia (e.g., hyperglycemic crises), an initial abnormal test requires confirmatory testing to establish diagnosis"
        },
        {
          "donde": "ADA Standards of Care in Diabetes—2027, sección 2, tabla 2.1",
          "texto": "In an individual with classic symptoms of hyperglycemia or hyperglycemic crisis, a random plasma glucose ≥200 mg/dL (≥11.1 mmol/L)."
        }
      ],
      "verificado": "2026-12-26",
      "porOpcion": [
        "Correcta: la glucemia en ayunas ≥126 mg/dL, confirmada en una segunda muestra, es diagnóstica por sí sola.",
        "No: el umbral diagnóstico de A1C es ≥6.5%, no ≥6.0%; 6.0% cae en el rango de prediabetes.",
        "No: el umbral diagnóstico en la PTOG a las 2 h es ≥200 mg/dL, no ≥140 mg/dL.",
        "No: una glucemia casual diagnostica diabetes solo si es ≥200 mg/dL y hay síntomas clásicos de hiperglucemia."
      ]
    },
    {
      "id": "mi-c144",
      "tipo": "diagnostico",
      "topic": "Endocrinología · Diabetes mellitus: clasificación de la hipoglucemia",
      "difficulty": "residencia",
      "src": "ada_soc27",
      "vignette": "Un paciente con diabetes tipo 1, en tratamiento intensivo con insulina, presenta un episodio de alteración del estado mental <span class='hy'>que requiere la asistencia de un familiar</span> para resolverlo; en ese momento no se logra documentar la glucemia. ¿Cómo se clasifica este episodio?",
      "options": [
        "Hipoglucemia de nivel 1: glucemia entre 54 y 70 mg/dL, con síntomas adrenérgicos",
        "Hipoglucemia de nivel 2: glucemia menor de 54 mg/dL, sin alteración de conciencia",
        "Hipoglucemia de nivel 3: evento grave que requiere asistencia de un tercero, sin importar la glucemia",
        "No puede clasificarse como hipoglucemia sin una cifra de glucemia registrada en ese momento del episodio"
      ],
      "correct": 2,
      "whyCorrect": "El nivel 3 de hipoglucemia se define como un evento grave con alteración del estado mental o físico que requiere la asistencia de un tercero para su tratamiento, independientemente del valor de glucemia.",
      "pearl": "El nivel 3 es la única categoría de hipoglucemia que se define clínicamente, no por una cifra de glucemia: basta la necesidad de asistencia de un tercero por alteración del estado mental o físico.",
      "trap": "Pensar que, sin una glucemia documentada, el episodio no puede clasificarse, cuando el nivel 3 es precisamente una definición clínica independiente del valor glucémico.",
      "cita": [
        {
          "donde": "ADA Standards of Care in Diabetes—2027, sección 6, tabla 6.4",
          "texto": "A severe event characterized by altered mental or physical status requiring assistance for treatment of hypoglycemia, irrespective of glucose level"
        }
      ],
      "verificado": "2026-12-26",
      "porOpcion": [
        "No: el nivel 1 se define por una glucemia entre 54 y 70 mg/dL, no por la necesidad de asistencia de un tercero.",
        "No: el nivel 2 se define por una glucemia <54 mg/dL, pero este episodio tiene alteración del estado mental, lo que lo hace nivel 3.",
        "Correcta: el nivel 3 se define por la necesidad de asistencia de un tercero por alteración del estado mental o físico, sin importar la glucemia.",
        "No: el nivel 3 se define clínicamente de forma independiente de la cifra de glucemia; por eso sí puede clasificarse aunque no se documente."
      ]
    },
    {
      "id": "mi-c145",
      "tipo": "conducta",
      "topic": "Endocrinología · Diabetes mellitus: manejo de la hipoglucemia",
      "difficulty": "residencia",
      "src": "ada_soc27",
      "vignette": "Un paciente con diabetes tipo 1 refiere temblor y sudoración; su glucómetro marca <span class='hy'>62 mg/dL</span>. Está alerta y es capaz de tragar sin dificultad. ¿Cuál es el manejo inicial recomendado?",
      "options": [
        "Administrar 15 g de carbohidratos de acción rápida por vía oral y repetir la glucemia a los 15 minutos",
        "Administrar glucagón por vía intramuscular de inmediato, antes de intentar la vía oral",
        "No intervenir y repetir la medición de la glucemia en una hora",
        "Administrar 50 g de carbohidratos de absorción lenta, como pan integral, en lugar de glucosa de acción rápida"
      ],
      "correct": 0,
      "whyCorrect": "En una persona alerta que puede tragar, el tratamiento inicial de la hipoglucemia es administrar 15 g de carbohidratos de acción rápida por vía oral y recomprobar la glucemia a los 15 minutos.",
      "pearl": "«Regla de los 15»: 15 g de glucosa de acción rápida por vía oral y reevaluar la glucemia a los 15 minutos; repetir si persiste la hipoglucemia.",
      "trap": "Usar glucagón de primera línea en un paciente alerta que puede tragar: el glucagón se reserva para quienes no pueden o no quieren ingerir carbohidratos por vía oral.",
      "cita": [
        {
          "donde": "ADA Standards of Care in Diabetes—2027, sección 6, tratamiento de la hipoglucemia",
          "texto": "Individuals should be counseled to recheck their glucose 15 min after ingesting carbohydrates and to repeat carbohydrate ingestion and seek care for ongoing hypoglycemia."
        },
        {
          "donde": "ADA Standards of Care in Diabetes—2027, sección 6, tratamiento de la hipoglucemia",
          "texto": "For most individuals, 15 g carbohydrates should be ingested."
        },
        {
          "donde": "ADA Standards of Care in Diabetes—2027, sección 6, glucagón",
          "texto": "Glucagon is indicated for the treatment of hypoglycemia in people who are unable or unwilling to consume carbohydrates orally"
        }
      ],
      "verificado": "2026-12-26",
      "porOpcion": [
        "Correcta: 15 g de carbohidratos de acción rápida por vía oral, con reevaluación de la glucemia a los 15 minutos, es el manejo inicial en un paciente alerta.",
        "No: el glucagón está indicado cuando la persona no puede o no quiere ingerir carbohidratos por vía oral, no en un paciente alerta que puede tragar.",
        "No: la hipoglucemia sintomática requiere tratamiento inmediato, no observación durante una hora.",
        "No: se prefiere la glucosa de acción rápida sobre carbohidratos de absorción lenta como tratamiento inicial."
      ]
    },
    {
      "id": "mi-c146",
      "tipo": "conducta",
      "topic": "Endocrinología · Diabetes mellitus: cetoacidosis diabética en el embarazo",
      "difficulty": "residencia",
      "src": "ada_soc27",
      "vignette": "Una mujer de 29 años con diabetes mellitus tipo 1 pregestacional, en la semana 10 de embarazo, consulta por vómito persistente; la glucemia es de <span class='hy'>180 mg/dL</span>. ¿Cuál de las siguientes afirmaciones sobre el riesgo de cetoacidosis diabética (CAD) en este caso es correcta?",
      "options": [
        "Una glucemia menor de 200 mg/dL descarta la cetoacidosis diabética durante el embarazo",
        "Las personas embarazadas pueden presentar cetoacidosis diabética euglucémica, con glucemia menor de 200 mg/dL",
        "La cetoacidosis diabética en el embarazo solo ocurre con glucemias mayores de 250 mg/dL",
        "El vómito persistente durante el embarazo descarta la posibilidad de cetoacidosis diabética, al tratarse de un síntoma inespecífico"
      ],
      "correct": 1,
      "whyCorrect": "En el embarazo, la CAD puede presentarse de forma euglucémica (glucemia <200 mg/dL), por lo que una cifra de glucemia no muy elevada no excluye el diagnóstico, sobre todo con vómito e hiperemesis.",
      "pearl": "CAD euglucémica en el embarazo: glucemia <200 mg/dL que no descarta la cetoacidosis; el diagnóstico puede retrasarse por trastornos acidobásicos mixtos asociados a la hiperemesis.",
      "trap": "Asumir que una glucemia moderada excluye la CAD, ignorando la presentación euglucémica propia del embarazo.",
      "cita": [
        {
          "donde": "ADA Standards of Care in Diabetes—2027, sección 6, crisis hiperglucémicas",
          "texto": "Pregnant individuals may present with euglycemic DKA (glucose <200 mg/dL [<11.1 mmol/L]), and diagnosis may be complicated by mixed acid-base disorders, particularly in the setting of hyperemesis."
        }
      ],
      "verificado": "2026-12-26",
      "porOpcion": [
        "No: en el embarazo, la CAD puede ser euglucémica, con glucemia <200 mg/dL, por lo que esta cifra no la descarta.",
        "Correcta: las personas embarazadas pueden presentar CAD euglucémica, con glucemia <200 mg/dL, especialmente con hiperemesis.",
        "No: no existe ese umbral; precisamente la CAD en el embarazo puede ocurrir con glucemias bajas o moderadas.",
        "No: el vómito persistente es un signo de alarma que debe hacer sospechar CAD en el embarazo, no un hallazgo que la descarte."
      ]
    },
    {
 "id": "mi-c147",
 "tipo": "conducta",
 "topic": "Endocrinología · Diabetes mellitus tipo 2: elección del tratamiento farmacológico inicial",
 "difficulty": "residencia",
 "src": "ada_soc27",
 "vignette": "Un hombre de 48 años con diabetes mellitus tipo 2 de diagnóstico reciente, IMC 31 kg/m², inicia tratamiento farmacológico. HbA1c 7,8%, sin síntomas de hiperglucemia marcada. <span class='hy'>No tiene enfermedad aterosclerótica, falla cardíaca ni enfermedad renal</span> conocidas. ¿Cuál es el abordaje más adecuado?",
 "options": [
  "Metformina junto con un iSGLT2 o un agonista GLP-1",
  "Metformina sola y añadir otro solo si falla la meta",
  "Insulina basal desde el diagnóstico como primer paso",
  "Sulfonilurea sola para alcanzar pronto la meta"
 ],
 "correct": 0,
 "whyCorrect": "La recomendación vigente es incorporar temprano un iSGLT2, una terapia basada en agonistas GLP-1 o ambos; sin hiperglucemia grave, la metformina combinada con ellos suele lograr las metas con poco riesgo de hipoglucemia.",
 "pearl": "El inicio ya no es escalonar desde metformina sola: se piensa temprano en el beneficio cardiorrenal y en el peso.",
 "trap": "Aplicar el esquema anterior de metformina sola y esperar la falla para sumar otro fármaco.",
 "cita": [
  {
   "donde": "ADA Standards of Care in Diabetes—2027, sección 9, recomendación 9.6",
   "texto": "Incorporate early use of a sodium-glucose cotransporter 2 (SGLT2) inhibitor, glucagon-like peptide 1 receptor agonist (GLP-1 RA)-based therapy, or their combination, in adults with type 2 diabetes, when appropriate, to achieve glycemic and weight management goals and provide cardiovascular and kidney benefit."
  },
  {
   "donde": "ADA Standards of Care in Diabetes—2027, sección 9, recomendación 9.6",
   "texto": "In adults with type 2 diabetes without severe hyperglycemia, metformin combined with an SGLT2 inhibitor and/or GLP-1 RA-based therapy can often achieve glycemic goals with minimal hypoglycemia risk and may avoid the need for insulin initiation."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: combinación temprana.",
  "No: es el enfoque escalonado que la recomendación actual supera.",
  "No: la combinación suele evitar la insulina si no hay hiperglucemia grave.",
  "No: aporta riesgo de hipoglucemia y no el beneficio cardiorrenal."
 ]
},
    {
      "id": "mi-c148",
      "tipo": "conducta",
      "topic": "Endocrinología · Diabetes mellitus tipo 2: tratamiento en enfermedad renal crónica",
      "difficulty": "residencia",
      "src": "ada_soc27",
      "vignette": "Una mujer de 63 años con diabetes mellitus tipo 2 tiene una tasa de filtración glomerular estimada de 45 mL/min/1.73 m² y albuminuria. <span class='hy'>Su HbA1c actual está dentro de la meta individualizada</span>. ¿Cuál es la conducta recomendada sobre el tratamiento farmacológico para la glucosa?",
      "options": [
        "Debe incluirse un iSGLT2 o un GLP-1RA con beneficio demostrado, sin importar la cifra de HbA1c",
        "No requiere ajuste del tratamiento mientras la HbA1c esté en la meta individualizada",
        "Debe suspenderse cualquier antidiabético y tratarse únicamente con medidas no farmacológicas",
        "Debe iniciarse una sulfonilurea para reforzar el control glucémico antes de valorar otras opciones farmacológicas"
      ],
      "correct": 0,
      "whyCorrect": "En personas con ERC (TFGe 20-60 mL/min/1.73 m² y/o albuminuria), debe usarse un iSGLT2 o un GLP-1RA con beneficio demostrado en esta población, tanto para el control glucémico como para enlentecer la progresión de la ERC y reducir eventos cardiovasculares, independientemente de la cifra de HbA1c.",
      "pearl": "En la ERC, el iSGLT2 o el GLP-1RA se indican por su beneficio cardiorrenal, no solo por el control glucémico: se mantienen aunque la HbA1c ya esté en la meta.",
      "trap": "Pensar que una HbA1c en meta significa que no hace falta ajustar el tratamiento: el beneficio cardiorrenal de estos fármacos en la ERC es independiente del control glucémico.",
      "cita": [
        {
          "donde": "ADA Standards of Care in Diabetes—2027, sección 9, recomendación 9.10",
          "texto": "an SGLT2 inhibitor or GLP-1 RA with demonstrated benefit in this population should be used for both glycemic management and for slowing progression of CKD and reduction in cardiovascular events (irrespective of A1C)"
        }
      ],
      "verificado": "2026-12-26",
      "porOpcion": [
        "Correcta: en la ERC, el iSGLT2 o el GLP-1RA con beneficio demostrado se usan independientemente de la cifra de HbA1c, por su beneficio cardiorrenal.",
        "No: el beneficio cardiorrenal de estos fármacos en la ERC es independiente de que la HbA1c ya esté en la meta.",
        "No: suspender el tratamiento farmacológico no es la conducta recomendada en la ERC con diabetes.",
        "No: las sulfonilureas no son la opción preferida en la ERC; los preferidos son el iSGLT2 y el GLP-1RA."
      ]
    },
    {
      "id": "mi-c149",
      "tipo": "diagnostico",
      "topic": "Cardiología · Electrocardiograma: criterios de elevación del ST",
      "difficulty": "residencia",
      "src": "ecg_isq21",
      "vignette": "Un hombre de 55 años con dolor torácico tiene una elevación del segmento ST de 1.5 mm en DII, sin cambios en DIII ni en aVF. <span class='hy'>La elevación solo está presente en esa derivación</span>. ¿Cumple este trazado el criterio electrocardiográfico de elevación del ST?",
      "options": [
        "No: el criterio exige elevación del ST en al menos 2 derivaciones contiguas, no en una sola",
        "Sí: supera el umbral de 1 mm exigido en la mayoría de las derivaciones",
        "Sí: DII, DIII y aVF se cuentan como un único territorio inferior, así se afecte solo una de ellas",
        "No: el umbral mínimo en cualquier derivación es de 2 mm"
      ],
      "correct": 0,
      "whyCorrect": "El criterio de nueva elevación del ST en el punto J exige que esté presente en al menos 2 derivaciones contiguas; una elevación aislada en una sola derivación, aunque supere 1 mm, no cumple el criterio.",
      "pearl": "Elevación del ST = ≥1 mm en el punto J en 2 derivaciones contiguas (salvo V2-V3); el requisito de «2 derivaciones» es tan importante como el umbral en milímetros.",
      "trap": "Pensar que basta con que una sola derivación supere el umbral de 1 mm, sin exigir el compromiso de una segunda derivación contigua.",
      "cita": [
        {
          "donde": "Zègre-Hemsey et al., J Electrocardiol 2021;69(Suppl):23-28, Tabla 1 (adaptada de Thygesen et al., Fourth Universal Definition of Myocardial Infarction)",
          "texto": "New ST-elevation at the J-point in 2 contiguous leads with the cut-point: ≥1 mm in all leads other than leads V2-V3"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: se exige el compromiso de al menos 2 derivaciones contiguas, no de una sola.",
        "No: superar 1 mm en una sola derivación no sustituye el requisito de 2 derivaciones contiguas.",
        "No: DII, DIII y aVF forman el territorio inferior, pero el criterio exige que al menos 2 de ellas muestren el cambio, no que se cuenten como una sola unidad.",
        "No: el umbral de 2 mm no aplica a esta derivación; en DII el umbral general es de 1 mm."
      ]
    },
    {
      "id": "mi-c150",
      "tipo": "datos",
      "topic": "Cardiología · Electrocardiograma: umbral de elevación del ST en V2-V3 según sexo y edad",
      "difficulty": "residencia",
      "src": "ecg_isq21",
      "vignette": "Dos pacientes con dolor torácico tienen elevación del ST en V2 y V3: un hombre de 35 años con 2 mm, y una mujer de 60 años con 1.5 mm. <span class='hy'>El umbral diagnóstico en V2-V3 no es el mismo para los dos</span>. ¿Cuál de las siguientes combinaciones de umbrales en V2-V3 es la correcta?",
      "options": [
        "≥1.5 mm en hombres de 40 años o más; ≥2 mm en hombres menores de 40 años; ≥2.5 mm en mujeres; sin excepciones",
        "≥2 mm en hombres de 40 años o más; ≥2.5 mm en hombres menores de 40 años; ≥1.5 mm en mujeres",
        "≥2 mm para cualquier paciente con dolor torácico, sin distinción de edad ni de sexo biológico",
        "≥2.5 mm en hombres de cualquier edad; ≥2 mm en mujeres de cualquier edad, sin otras excepciones"
      ],
      "correct": 1,
      "whyCorrect": "En V2-V3 el umbral depende del sexo y, en hombres, de la edad: ≥2 mm en hombres ≥40 años, ≥2.5 mm en hombres <40 años, y ≥1.5 mm en mujeres de cualquier edad. Por eso, el hombre de 35 años (2 mm) todavía no cumple el criterio, mientras que la mujer de 60 años (1.5 mm) sí lo cumple.",
      "pearl": "V2-V3: ≥2 mm en hombres ≥40 años, ≥2.5 mm en hombres <40 años, ≥1.5 mm en mujeres de cualquier edad; el umbral femenino es el más bajo de los tres.",
      "trap": "Aplicar un único umbral (por ejemplo, 2 mm) a todos los pacientes en V2-V3, sin ajustar por sexo y, en los hombres, por edad.",
      "cita": [
        {
          "donde": "Zègre-Hemsey et al., J Electrocardiol 2021;69(Suppl):23-28, Tabla 1 (adaptada de Thygesen et al., Fourth Universal Definition of Myocardial Infarction)",
          "texto": "where the following cut-points apply: ≥2 mm in men ≥40 years; ≥2.5 mm in men <40 years"
        },
        {
          "donde": "Zègre-Hemsey et al., J Electrocardiol 2021;69(Suppl):23-28, Tabla 1 (adaptada de Thygesen et al., Fourth Universal Definition of Myocardial Infarction)",
          "texto": "or ≥1.5 mm in women regardless of age"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: invierte los valores; el umbral más bajo corresponde a las mujeres, no a los hombres de 40 años o más.",
        "Correcta: ≥2 mm en hombres ≥40 años, ≥2.5 mm en hombres <40 años, y ≥1.5 mm en mujeres de cualquier edad.",
        "No: el umbral en V2-V3 sí depende del sexo y, en los hombres, también de la edad.",
        "No: el umbral en hombres <40 años es 2.5 mm, y en mujeres es 1.5 mm, no 2 mm; además, en hombres sí hay distinción por edad."
      ]
    },
    {
      "id": "mi-c152",
      "tipo": "diagnostico",
      "topic": "Cardiología · Electrocardiograma: isquemia sin elevación del ST",
      "difficulty": "residencia",
      "src": "ecg_isq21",
      "vignette": "Un paciente con dolor torácico tiene en el electrocardiograma un <span class='hy'>descenso horizontal del ST de 0.8 mm en V4 y V5</span>, sin elevación del ST en ninguna derivación. ¿Qué patrón electrocardiográfico de isquemia aguda describe mejor este hallazgo?",
      "options": [
        "Descenso del ST ≥0.5 mm en 2 derivaciones contiguas, horizontal o descendente, isquemia sin elevación",
        "No es un hallazgo isquémico; solo la elevación del ST se considera manifestación de isquemia aguda en este trazado",
        "Es diagnóstico de infarto con elevación del ST, aunque no haya elevación documentada en el trazado",
        "Solo es significativo si el descenso del ST supera los 2 mm en al menos una derivación del trazado"
      ],
      "correct": 0,
      "whyCorrect": "Un descenso horizontal o descendente del ST ≥0.5 mm en 2 derivaciones contiguas es, por sí mismo, un criterio electrocardiográfico de isquemia aguda, distinto del patrón de elevación del ST.",
      "pearl": "La isquemia aguda también tiene criterios propios sin elevación del ST: descenso horizontal o descendente ≥0.5 mm en 2 derivaciones contiguas, y/o inversión de la onda T >1 mm en derivaciones con onda R prominente.",
      "trap": "Creer que solo la elevación del ST representa isquemia aguda en el electrocardiograma, ignorando los criterios propios del descenso del ST y la inversión de la onda T.",
      "cita": [
        {
          "donde": "Zègre-Hemsey et al., J Electrocardiol 2021;69(Suppl):23-28, Tabla 1 (adaptada de Thygesen et al., Fourth Universal Definition of Myocardial Infarction)",
          "texto": "New horizontal or downsloping ST-depression ≥0.5 mm in 2 contiguous leads"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: el descenso horizontal o descendente del ST ≥0.5 mm en 2 derivaciones contiguas es un criterio de isquemia aguda por sí mismo.",
        "No: existen criterios electrocardiográficos de isquemia aguda sin elevación del ST, como el descenso del ST y la inversión de la onda T.",
        "No: no hay elevación del ST documentada en este trazado; el patrón descrito corresponde a isquemia sin elevación.",
        "No: el umbral de significancia para el descenso horizontal o descendente del ST es de 0.5 mm, no de 2 mm."
      ]
    },
    {
      "id": "mi-c153",
      "tipo": "datos",
      "topic": "Cardiología · RCV y dislipidemia: intensidad de las estatinas",
      "difficulty": "residencia",
      "src": "aha_lip26",
      "vignette": "Un paciente inicia tratamiento con una estatina cuya reducción esperada del LDL-C es <span class='hy'>del 35%</span>. ¿Cómo se clasifica la intensidad de esta estatina?",
      "options": [
        "Intensidad moderada, pues reduce el LDL-C entre 30% y 49%",
        "Intensidad alta, pues reduce el LDL-C en 50% o más",
        "Intensidad baja, pues reduce el LDL-C en menos de 30%",
        "No puede clasificarse sin conocer el riesgo cardiovascular del paciente"
      ],
      "correct": 0,
      "whyCorrect": "La intensidad de una estatina se clasifica por la reducción esperada del LDL-C: alta ≥50%, moderada 30-49%, y baja <30%. Una reducción del 35% corresponde a intensidad moderada.",
      "pearl": "Intensidad de estatina = % de reducción del LDL-C esperado: alta ≥50%, moderada 30-49%, baja <30%.",
      "trap": "Pensar que la intensidad de la estatina depende del riesgo cardiovascular del paciente, cuando en realidad es una propiedad del fármaco y la dosis, definida por el % de reducción del LDL-C.",
      "cita": [
        {
          "donde": "2026 ACC/AHA Guideline on the Management of Dyslipidemia, estatinas: intensidad",
          "texto": "High-intensity statin therapy is expected to lower LDL-C levels by ≥50%, moderate-intensity statin therapy by ≥30% to 49%, and low-intensity statin therapy by <30%"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: una reducción del LDL-C del 35% cae en el rango de intensidad moderada (30-49%).",
        "No: la intensidad alta exige una reducción esperada de 50% o más, mayor que el 35% de este caso.",
        "No: la intensidad baja exige una reducción esperada menor de 30%; 35% supera ese umbral.",
        "No: la intensidad de la estatina es una propiedad del fármaco y la dosis, no del riesgo cardiovascular del paciente."
      ]
    },
    {
      "id": "mi-c154",
      "tipo": "conducta",
      "topic": "Cardiología · RCV y dislipidemia: factores que potencian el riesgo",
      "difficulty": "residencia",
      "src": "aha_lip26",
      "vignette": "Una mujer de 45 años, sin diabetes ni enfermedad cardiovascular, tiene un riesgo de ASCVD a 10 años del 4% según las ecuaciones PREVENT (riesgo limítrofe). <span class='hy'>Tiene antecedente de preeclampsia</span>. ¿Qué papel tiene este antecedente en la decisión de iniciar una estatina?",
      "options": [
        "Permite personalizar el riesgo y puede favorecer el inicio de una estatina",
        "No tiene ningún papel, porque solo cuenta el riesgo calculado a 10 años",
        "Por sí solo obliga a iniciar una estatina de alta intensidad de por vida",
        "Solo es relevante si la paciente desarrolla además diabetes mellitus"
      ],
      "correct": 0,
      "whyCorrect": "La preeclampsia es un marcador reproductivo de riesgo. En adultos sin ASCVD es razonable considerarlo para personalizar la estimación del riesgo al decidir si se inicia tratamiento hipolipemiante, además de los cambios en el estilo de vida. El riesgo limítrofe con PREVENT es de 3% a menos de 5%.",
      "pearl": "Con las ecuaciones PREVENT: bajo <3%, limítrofe 3-<5%, intermedio 5-<10%, alto ≥10%. En riesgo limítrofe, los factores potenciadores y los marcadores reproductivos inclinan la decisión.",
      "trap": "Usar los cortes de las ecuaciones antiguas (limítrofe 5-7,5%) o ignorar los antecedentes obstétricos.",
      "cita": [
        {
          "donde": "2026 ACC/AHA Guideline on the Management of Dyslipidemia, sección 4.2.3.4 (marcadores reproductivos de riesgo)",
          "texto": "In adults without ASCVD, consideration of reproductive risk markers, such as early menopause (<45 y old) and history of adverse pregnancy outcomes (gestational hypertension, preeclampsia, gestational diabetes, preterm delivery) is reasonable to personalize ASCVD risk assessment"
        },
        {
          "donde": "2026 ACC/AHA Guideline on the Management of Dyslipidemia, sección 4.2.3.2 (ecuaciones PREVENT)",
          "texto": "with categorization as having low (<3%), borderline (3% to <5%), intermediate (5% to <10%), or high (≥10%) risk."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: la preeclampsia personaliza la estimación del riesgo y puede favorecer la estatina.",
        "No: los marcadores reproductivos influyen en la decisión además del porcentaje calculado.",
        "No: un antecedente aislado no obliga a una estatina de alta intensidad.",
        "No: la preeclampsia cuenta aunque la paciente no tenga diabetes."
      ]
    },
    {
      "id": "mi-c155",
      "tipo": "conducta",
      "topic": "Cardiología · RCV y dislipidemia: umbrales que activan la estatina sin calcular el riesgo",
      "difficulty": "residencia",
      "src": "aha_lip26",
      "vignette": "Dos personas necesitan decidir sobre iniciar una estatina sin pasar primero por el cálculo del riesgo de ASCVD a 10 años: un hombre de 50 años sin diabetes con LDL-C de 210 mg/dL, y una mujer de 45 años con diabetes mellitus y LDL-C de 95 mg/dL. <span class='hy'>Cada uno activa el tratamiento por un umbral distinto</span>. ¿Cuál de las siguientes combinaciones de conducta es correcta?",
      "options": [
        "Hombre: estatina a la máxima intensidad tolerada; mujer: estatina de intensidad moderada",
        "Hombre: estatina de intensidad moderada; mujer: estatina de alta intensidad con meta estricta",
        "Ambos: estatina de baja intensidad y ajuste posterior según la tolerancia clínica",
        "Ninguno: primero debe calcularse en ambos el riesgo de ASCVD a 10 años en consulta"
      ],
      "correct": 0,
      "whyCorrect": "Con LDL-C ≥190 mg/dL (hipercolesterolemia severa) se indica la estatina a la máxima intensidad tolerada. Entre los 40 y 75 años con diabetes y sin ASCVD se indica una estatina de intensidad moderada sin importar el riesgo estimado. En ninguno de los dos casos la decisión depende del cálculo de riesgo.",
      "pearl": "Sin calculadora: LDL-C ≥190 mg/dL → máxima intensidad tolerada; diabetes entre 40 y 75 años → al menos intensidad moderada (alta si hay múltiples factores de riesgo).",
      "trap": "Creer que toda decisión sobre estatinas exige calcular primero el riesgo a 10 años.",
      "cita": [
        {
          "donde": "2026 ACC/AHA Guideline on the Management of Dyslipidemia, sección 4.2.4 (hipercolesterolemia severa)",
          "texto": "As high-intensity statins provide greater ASCVD risk reduction compared to moderate intensity statins,18 maximally tolerated statin therapy is recommended for such patients."
        },
        {
          "donde": "2026 ACC/AHA Guideline on the Management of Dyslipidemia, sección 4.2.5 (diabetes sin ASCVD)",
          "texto": "In adults 40 to 75 y of age with diabetes and without clinical ASCVD, moderate-intensity statin therapy is indicated to achieve ≥30% to 49% reduction in LDL-C"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: LDL-C ≥190 mg/dL pide la máxima intensidad tolerada; diabetes entre 40 y 75 años, al menos intensidad moderada.",
        "No: invierte las intensidades de los dos escenarios.",
        "No: la baja intensidad no es el punto de partida en ninguno de los dos.",
        "No: ambos escenarios indican tratamiento sin depender del cálculo de riesgo."
      ]
    },
    {
      "id": "mi-c157",
      "tipo": "conducta",
      "topic": "Cardiología · RCV y dislipidemia: escalamiento a estatina de alta intensidad en diabetes",
      "difficulty": "residencia",
      "src": "aha_lip26",
      "vignette": "Una mujer de 52 años con diabetes mellitus tiene <span class='hy'>múltiples factores de riesgo cardiovascular adicionales</span>. ¿Qué intensidad de estatina es razonable en este caso?",
      "options": [
        "Una estatina de alta intensidad, con el objetivo de reducir el LDL-C en 50% o más",
        "Una estatina de intensidad moderada, igual que en cualquier paciente con diabetes sin otros factores",
        "No se debe iniciar estatina hasta que el LDL-C supere 190 mg/dL",
        "Una estatina de baja intensidad, para minimizar el riesgo de efectos adversos"
      ],
      "correct": 0,
      "whyCorrect": "En adultos de 40 a 75 años con diabetes y múltiples factores de riesgo de ASCVD es razonable una estatina de alta intensidad para reducir el LDL-C en 50% o más, con meta de LDL-C <70 mg/dL y no-HDL <100 mg/dL.",
      "pearl": "Diabetes + múltiples factores de riesgo → estatina de alta intensidad, reducción del LDL-C ≥50% y meta <70 mg/dL.",
      "trap": "Mantener la intensidad moderada «por defecto» en diabetes mellitus, sin escalar a alta intensidad cuando hay múltiples factores de riesgo adicionales.",
      "cita": [
        {
          "donde": "2026 ACC/AHA Guideline on the Management of Dyslipidemia, sección 4.2.5 (diabetes sin ASCVD)",
          "texto": "In adults 40 to 75 y of age with diabetes who have multiple ASCVD risk factors, it is reasonable to prescribe high-intensity statin therapy to achieve ≥50% reduction in LDL-C and a goal of LDL-C <70 mg/dL"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: con diabetes y múltiples factores de riesgo adicionales, es razonable escalar a estatina de alta intensidad con meta de reducción ≥50%.",
        "No: la intensidad moderada es la conducta de entrada sin otros factores; con múltiples factores adicionales se escala a alta intensidad.",
        "No: el umbral de LDL-C ≥190 mg/dL no es el criterio para escalar la intensidad en diabetes mellitus con factores adicionales.",
        "No: la baja intensidad no es la opción recomendada en diabetes mellitus con mayor riesgo cardiovascular."
      ]
    },
    {
      "id": "mi-c158",
      "tipo": "conducta",
      "topic": "Cardiología · RCV y dislipidemia: puntaje de calcio coronario en la decisión de estatina",
      "difficulty": "residencia",
      "src": "aha_lip26",
      "vignette": "Un paciente de riesgo intermedio para ASCVD, en quien la decisión de iniciar una estatina es incierta, se somete a un puntaje de calcio coronario (CAC) que resulta en <span class='hy'>0 (cero)</span>. ¿Qué implica este resultado?",
      "options": [
        "Puede diferirse la estatina y repetir el puntaje en unos años si no hay condiciones de mayor riesgo",
        "Descarta de forma definitiva la estatina en cualquier paciente, sin necesidad de reevaluación",
        "Obliga a iniciar de inmediato una estatina de alta intensidad y a suspender el seguimiento",
        "No modifica en nada la decisión, que depende solo del riesgo calculado por las ecuaciones"
      ],
      "correct": 0,
      "whyCorrect": "En riesgo intermedio (o limítrofe seleccionado), con CAC de 0, preferencia por evitar el fármaco y sin condiciones de mayor riesgo (hipercolesterolemia familiar o LDL-C ≥190 mg/dL, diabetes en mayores de 40 años, tabaquismo activo o fuerte antecedente familiar de ASCVD prematura), es razonable diferir la estatina y repetir el CAC en 3 a 7 años.",
      "pearl": "CAC = 0 → se puede diferir la estatina y repetir el CAC en 3-7 años, salvo LDL-C ≥190, diabetes, tabaquismo o fuerte historia familiar.",
      "trap": "Tomar un CAC de 0 como descarte permanente, sin mirar las excepciones ni reevaluar.",
      "cita": [
        {
          "donde": "2026 ACC/AHA Guideline on the Management of Dyslipidemia, sección 4.2.3.6 (imagen de aterosclerosis subclínica)",
          "texto": "if the CAC score is 0 AU and there is preference to avoid LLT and focus on lifestyle management and no higher risk conditions (FH or severe hypercholesterolemia ≥190 mg/dL, diabetes and age >40 y, current cigarette smoking, strong family history of premature ASCVD) are present, it is reasonable to defer therapy and reassess with repeat CAC testing in 3 to 7 y"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: con CAC de 0 y sin condiciones de mayor riesgo se puede diferir y reevaluar.",
        "No: el descarte no es definitivo ni aplica a todos; hay excepciones y se repite el CAC.",
        "No: un CAC de 0 no obliga a tratar ni justifica suspender el seguimiento.",
        "No: el CAC sí modifica la decisión cuando es incierta."
      ]
    },
    {
      "id": "mi-c159",
      "tipo": "diagnostico",
      "topic": "Hepatología · Hepatitis B crónica: fases de la infección",
      "difficulty": "residencia",
      "src": "aasld_hbv25",
      "vignette": "Un hombre de 28 años con hepatitis B crónica, HBeAg positivo, tiene ALT persistentemente normal y HBV DNA de <span class='hy'>5 millones de UI/mL</span>. ¿En qué fase de la infección se encuentra?",
      "options": [
        "Fase indeterminada o «zona gris»",
        "Fase inmunotolerante",
        "Portador inactivo",
        "Fase inmunoactiva HBeAg positivo"
      ],
      "correct": 0,
      "whyCorrect": "La fase inmunotolerante exige HBeAg positivo, ALT normal y HBV DNA de 10 millones de UI/mL o más. Con 5 millones no alcanza ese umbral y tampoco es inmunoactiva (ALT normal), así que es indeterminada.",
      "pearl": "Inmunotolerante: HBV DNA ≥10⁷ UI/mL con ALT normal. Por debajo, con HBeAg positivo y ALT normal, es fase indeterminada.",
      "trap": "Usar el umbral antiguo de más de 1 millón de UI/mL para llamar inmunotolerante a este paciente.",
      "cita": [
        {
          "donde": "AASLD/IDSA Practice Guideline on treatment of chronic hepatitis B, Table 1 (definiciones)",
          "texto": "Immune-tolerant CHB: HBeAg-positive, HBV DNA ≥10,000,000 IU/mL and normal ALT (<25 IU/mL in women, <35 IU/mL in men)"
        },
        {
          "donde": "AASLD/IDSA Practice Guideline on treatment of chronic hepatitis B, Table 1 (definiciones)",
          "texto": "Indeterminate CHB: HBeAg-positive or negative with HBV DNA level and/or ALT level outside those with immune-tolerant, immune active or inactive CHB"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: ALT normal con HBV DNA menor de 10 millones en HBeAg positivo no encaja en ninguna fase definida.",
        "No: la inmunotolerancia exige HBV DNA de 10 millones de UI/mL o más.",
        "No: el portador inactivo es HBeAg negativo y con HBV DNA menor de 2.000 UI/mL.",
        "No: la fase inmunoactiva exige ALT de al menos 2 veces el límite superior."
      ]
    },
    {
      "id": "mi-c160",
      "tipo": "diagnostico",
      "topic": "Hepatología · Hepatitis B crónica: umbral de enfermedad inmunoactiva HBeAg negativo",
      "difficulty": "residencia",
      "src": "aasld_hbv25",
      "vignette": "Un paciente con hepatitis B crónica, HBeAg negativo, tiene ALT 2.5 veces el límite superior normal y HBV DNA de <span class='hy'>3,500 UI/mL</span>. ¿Cumple los criterios de enfermedad inmunoactiva que justifican tratamiento antiviral?",
      "options": [
        "Sí: ALT ≥2 veces el LSN y HBV DNA ≥2.000 UI/mL en HBeAg negativo cumplen el criterio",
        "No: en HBeAg negativo se requiere un HBV DNA de al menos 20.000 UI/mL, igual que en HBeAg positivo",
        "No: el umbral de ALT para iniciar tratamiento es de 5 veces el LSN, sin importar el HBeAg",
        "Sí, pero solo si además tiene cirrosis demostrada por biopsia o por elastografía hepática"
      ],
      "correct": 0,
      "whyCorrect": "La fase inmunoactiva HBeAg negativo se define por ALT ≥2 veces el LSN y HBV DNA ≥2.000 UI/mL; en HBeAg positivo el umbral de HBV DNA es 20.000 UI/mL. Este paciente cumple el criterio de tratamiento.",
      "pearl": "El umbral de HBV DNA para enfermedad inmunoactiva es 10 veces menor en HBeAg negativo que en HBeAg positivo (2,000 vs 20,000 UI/mL).",
      "trap": "Aplicar el umbral de HBV DNA de HBeAg positivo (20,000 UI/mL) a un paciente HBeAg negativo, subestimando así la actividad de la enfermedad.",
      "cita": [
        {
          "donde": "AASLD/IDSA Practice Guideline on treatment of chronic hepatitis B, Table 1 (definiciones)",
          "texto": "HBeAg-negative and ALT ≥2xULN and HBV DNA ≥2000 IU/mL"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: ALT de 2,5 veces el LSN y 3.500 UI/mL superan ambos umbrales.",
        "No: 20.000 UI/mL es el umbral de HBeAg positivo.",
        "No: el umbral de ALT es de 2 veces el LSN.",
        "No: la cirrosis no es requisito; si existe, se trata sin importar ALT ni HBV DNA."
      ]
    },
    {
      "id": "mi-c161",
      "tipo": "conducta",
      "topic": "Hepatología · Hepatitis B crónica: antivirales preferidos de primera línea",
      "difficulty": "residencia",
      "src": "aasld_hbv25",
      "vignette": "Un paciente con hepatitis B crónica inmunoactiva, sin tratamiento antiviral previo ni comorbilidades, va a iniciar terapia. <span class='hy'>Se busca un análogo de nucleós(t)ido de primera línea</span>. ¿Cuáles son las opciones preferidas?",
      "options": [
        "Entecavir, tenofovir disoproxil o tenofovir alafenamida",
        "Lamivudina, adefovir o telbivudina, por su amplio uso",
        "Solo tenofovir alafenamida; los demás son de segunda línea",
        "Cualquier análogo oral, pues su resistencia es similar"
      ],
      "correct": 0,
      "whyCorrect": "Los tres análogos preferidos son entecavir, tenofovir disoproxil fumarato y tenofovir alafenamida: suprimen bien el HBV DNA y tienen baja tasa de resistencia. El peginterferón se usa poco por aplicabilidad, seguridad y tolerancia.",
      "pearl": "Análogos preferidos: entecavir, TDF y TAF. Se elige según riñón y hueso (evitar TDF), embarazo (evitar ETV) y exposición previa a lamivudina (evitar ETV).",
      "trap": "Elegir un análogo antiguo con baja barrera de resistencia, como lamivudina.",
      "cita": [
        {
          "donde": "AASLD/IDSA Practice Guideline on treatment of chronic hepatitis B, tratamiento",
          "texto": "There are three NAs that are preferred for treatment of CHB: entecavir (ETV), tenofovir disoproxil fumarate (TDF), and tenofovir alafenamide (TAF)."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: son los tres análogos preferidos.",
        "No: tienen baja barrera de resistencia y no son preferidos.",
        "No: entecavir y TDF también son de primera línea.",
        "No: las barreras de resistencia difieren mucho entre análogos."
      ]
    },
    {
      "id": "mi-c162",
      "tipo": "conducta",
      "topic": "Hepatología · Hepatitis B crónica: escalamiento tras resistencia a lamivudina",
      "difficulty": "residencia",
      "src": "aasld_hbv25",
      "vignette": "Un paciente con hepatitis B crónica <span class='hy'>recibió lamivudina en el pasado</span> y requiere iniciar un nuevo antiviral. ¿Cuál es la conducta recomendada respecto al entecavir?",
      "options": [
        "Evitar el entecavir y preferir un tenofovir",
        "Usarlo como primera elección, sin reparos",
        "Usarlo duplicando la dosis habitual",
        "Evitarlo solo si ahora es HBeAg positivo"
      ],
      "correct": 0,
      "whyCorrect": "La exposición previa a lamivudina favorece la resistencia cruzada, por lo que se evita el entecavir y se prefiere tenofovir (disoproxil o alafenamida).",
      "pearl": "Exposición previa a lamivudina → evitar entecavir y preferir tenofovir.",
      "trap": "Pensar que todos los análogos de nucleós(t)idos son intercambiables tras una falla con lamivudina, sin considerar la resistencia cruzada con entecavir.",
      "cita": [
        {
          "donde": "AASLD/IDSA Practice Guideline on treatment of chronic hepatitis B, selección del antiviral",
          "texto": "prior treatment history (avoid ETV if prior lamivudine exposure)"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: tras exposición a lamivudina se evita entecavir y se usa tenofovir.",
        "No: la exposición previa a lamivudina compromete al entecavir.",
        "No: duplicar la dosis no es la estrategia recomendada.",
        "No: la precaución no depende del estado HBeAg."
      ]
    },
    {
      "id": "mi-c163",
      "tipo": "conducta",
      "topic": "Hepatología · Hepatitis B crónica: riesgo de reactivación en infección 'resuelta'",
      "difficulty": "residencia",
      "src": "aasld_hbv25",
      "vignette": "Un paciente con serología de hepatitis B resuelta (HBsAg negativo, anti-HBc positivo, anti-HBs positivo) va a iniciar quimioterapia. <span class='hy'>No tiene hepatitis B activa según su serología actual</span>. ¿Qué conducta es la recomendada antes de iniciar la inmunosupresión?",
      "options": [
        "Debe considerarse en riesgo de reactivación del HBV y vigilarse durante la inmunosupresión",
        "No requiere ninguna conducta adicional, porque la ausencia de HBsAg descarta cualquier riesgo de reactivación",
        "Debe recibir la vacuna contra la hepatitis B antes de iniciar la quimioterapia programada",
        "Solo está en riesgo si además es HBeAg positivo, lo cual no aplica en la hepatitis B resuelta"
      ],
      "correct": 0,
      "whyCorrect": "Un paciente anti-HBc positivo, aun con HBsAg negativo, está en riesgo de reactivación con quimioterapia o inmunosupresión: debe vigilarse y puede requerir profilaxis antiviral, según el esquema que vaya a recibir.",
      "pearl": "Anti-HBc positivo + HBsAg negativo no elimina el riesgo de reactivación: vigilar y valorar profilaxis según la inmunosupresión.",
      "trap": "Confiar en que HBsAg negativo por sí solo descarta todo riesgo de reactivación, ignorando el estado de anti-HBc positivo.",
      "cita": [
        {
          "donde": "AASLD/IDSA Practice Guideline on treatment of chronic hepatitis B, integración con la guía previa (tamizaje)",
          "texto": "Persons positive for anti-HBc ± HBsAg may require antiviral prophylaxis in the setting of immunosuppression."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: anti-HBc positivo implica riesgo potencial de reactivación bajo inmunosupresión, aun con HBsAg negativo.",
        "No: la ausencia de HBsAg no descarta el riesgo cuando el anti-HBc es positivo.",
        "No: no está indicada la vacunación en quien ya tiene anti-HBs positivo por infección resuelta.",
        "No: el riesgo de reactivación en infección resuelta no depende del estado HBeAg, que ya no aplica aquí."
      ]
    },
    {
      "id": "mi-c164",
      "tipo": "conducta",
      "topic": "Hepatología · Hepatitis B crónica: suspensión del análogo",
      "difficulty": "residencia",
      "src": "aasld_hbv25",
      "vignette": "Un paciente con hepatitis B crónica HBeAg negativo, sin cirrosis, lleva 4 años con tenofovir, con HBV DNA indetectable de forma sostenida y <span class='hy'>HBsAg todavía positivo</span>. Pregunta si puede suspender el tratamiento. ¿Qué conducta se sugiere?",
      "options": [
        "Continuar el análogo hasta que se pierda el HBsAg",
        "Suspenderlo ya, por llevar más de 3 años suprimido",
        "Suspenderlo y reiniciarlo solo si aparece cirrosis",
        "Cambiar a lamivudina como mantenimiento a largo plazo"
      ],
      "correct": 0,
      "whyCorrect": "En HBeAg negativo sin cirrosis y con HBV DNA indetectable sostenido se sugiere no retirar el análogo hasta la pérdida del HBsAg.",
      "pearl": "HBeAg negativo en análogos: no suspender mientras el HBsAg siga positivo.",
      "trap": "Creer que varios años de carga viral indetectable bastan para suspender.",
      "cita": [
        {
          "donde": "AASLD/IDSA Practice Guideline on treatment of chronic hepatitis B, pregunta PICO 5",
          "texto": "AASLD suggests not withdrawing nucleos(t)ide analogue therapy until HBsAg loss."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: se sugiere mantener el análogo hasta la pérdida del HBsAg.",
        "No: la supresión prolongada no basta si persiste el HBsAg.",
        "No: esperar a la cirrosis expone al paciente a daño evitable.",
        "No: la lamivudina tiene baja barrera de resistencia y no es preferida."
      ]
    },
    {
      "id": "mi-c165",
      "tipo": "conducta",
      "topic": "Neurología · Trauma craneoencefálico: clasificación por severidad y transferencia",
      "difficulty": "residencia",
      "src": "rubiano_tec26",
      "vignette": "Paciente con trauma craneoencefálico que llega a un centro sin neurocirugía ni neuroimagen avanzada, con Glasgow de <span class='hy'>10/15</span> tras la reanimación inicial. ¿Cuál es la conducta indicada según la clasificación de severidad?",
      "options": [
        "Observación en el centro actual, ya que el Glasgow es mayor de 8",
        "Manejo ambulatorio con control por consulta externa en 48 horas",
        "Transferencia inmediata a un hospital de alto nivel con acceso a neuroimagen y neurocirugía",
        "Solo requiere transferencia si aparece deterioro neurológico adicional durante la observación en urgencias"
      ],
      "correct": 2,
      "whyCorrect": "Un Glasgow de 10 corresponde a un trauma craneoencefálico moderado (GCS 3-12 incluye moderado y severo); se recomienda que estos pacientes sean trasladados de inmediato a hospitales de alto nivel con acceso a neuroimagen y neurocirugía, sin esperar deterioro adicional.",
      "pearl": "TEC moderado a severo (GCS 3-12): transferencia inmediata a centro con neuroimagen y neurocirugía disponibles.",
      "trap": "Esperar a que el paciente se deteriore más, o asumir que un Glasgow mayor de 8 permite manejo local sin neuroimagen ni neurocirugía.",
      "cita": [
        {
          "donde": "Consenso Colombiano de Trauma Craneoencefálico (BOOTStraP, 2ª edición), Tabla 2",
          "texto": "It is recommended that patients with moderate to severe TBI (GCS 3-12) should be transferred immediately to high-level care hospitals with access to neuroimaging and neurosurgery."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: un Glasgow de 10 corresponde a TEC moderado (GCS 3-12), que requiere transferencia inmediata, no observación local.",
        "No: el manejo ambulatorio no es apropiado para un trauma craneoencefálico moderado.",
        "Correcta: el TEC moderado a severo (GCS 3-12) se transfiere de inmediato a un centro con neuroimagen y neurocirugía.",
        "No: la transferencia se recomienda de inmediato por la severidad actual, no solo si aparece deterioro adicional."
      ]
    },
    {
      "id": "mi-c166",
      "tipo": "conducta",
      "topic": "Neurología · Trauma craneoencefálico leve: criterios de transferencia",
      "difficulty": "residencia",
      "src": "rubiano_tec26",
      "vignette": "Paciente de 65 años, anticoagulado con warfarina, que sufre una caída y consulta con Glasgow 15/15, sin déficit neurológico focal ni vómito. <span class='hy'>¿Amerita evaluación en un centro con acceso a neuroimagen y neurocirugía</span>, a pesar del Glasgow normal?",
      "options": [
        "No, porque un Glasgow de 15 sin déficit neurológico focal descarta por completo la necesidad de evaluación con neuroimagen",
        "No, salvo que aparezcan cefalea intensa o vómito en las próximas horas",
        "Sí, pero solo si además presenta amnesia retrógrada mayor de 30 minutos",
        "Sí, porque la edad mayor de 60 años y el uso de anticoagulantes son criterios de referencia en el TEC leve"
      ],
      "correct": 3,
      "whyCorrect": "En el trauma craneoencefálico leve (GCS 13-15), la edad mayor de 60 años y el uso de anticoagulantes, antiagregantes o coagulopatías conocidas son, cada uno por separado, criterios suficientes para referir al paciente a una institución con acceso a neuroimagen y neurocirugía, aunque el Glasgow sea normal y no haya déficit focal.",
      "pearl": "TEC leve (GCS 13-15) con edad >60 años O uso de anticoagulantes: cada criterio, por sí solo, obliga a referir para neuroimagen, aunque el Glasgow sea 15.",
      "trap": "Asumir que un Glasgow de 15 sin déficit focal descarta la necesidad de evaluación con neuroimagen, ignorando otros criterios de riesgo independientes como la edad o la anticoagulación.",
      "cita": [
        {
          "donde": "Consenso Colombiano de Trauma Craneoencefálico (BOOTStraP, 2ª edición), Tabla 2",
          "texto": "It is recommended that patients with mild TBI (GCS 13-15) who present one or more of the following criteria be referred for evaluation at an institution that has access to neuroimaging and neurosurgery: ... Age >60 years ... Use of anticoagulants, antiplatelet drugs or known coagulopathies"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: un Glasgow de 15 sin déficit focal no descarta la necesidad de referencia; la edad y la anticoagulación son criterios independientes y suficientes.",
        "No: la referencia no depende de esperar la aparición de síntomas adicionales; los criterios de edad y anticoagulación ya están presentes.",
        "No: la amnesia retrógrada mayor de 30 minutos es otro criterio independiente, no un requisito adicional para que la edad o la anticoagulación ameriten referencia.",
        "Correcta: la edad mayor de 60 años y el uso de anticoagulantes son, cada uno, criterios suficientes para referir a este paciente con TEC leve."
      ]
    },
    {
      "id": "mi-c167",
      "tipo": "datos",
      "topic": "Neurología · Trauma craneoencefálico severo: metas de PIC y presión de perfusión cerebral",
      "difficulty": "residencia",
      "src": "rubiano_tec26",
      "vignette": "Paciente con trauma craneoencefálico severo, con monitoreo invasivo de presión intracraneana (PIC) en la unidad de cuidados intensivos. <span class='hy'>¿Cuáles son las metas neuroprotectoras de PIC y de presión de perfusión cerebral (PPC)</span> recomendadas?",
      "options": [
        "PIC menor de 15 mmHg; PPC mayor de 90 mmHg en todos los pacientes",
        "PIC menor de 30 mmHg; PPC entre 40 y 50 mmHg",
        "PIC menor de 22 mmHg; PPC entre 60 y 70 mmHg, ajustada según el estado de autorregulación",
        "PIC sin un umbral definido; solo se sigue la PPC, que debe mantenerse sobre 100 mmHg en todo momento"
      ],
      "correct": 2,
      "whyCorrect": "Las metas neuroprotectoras recomendadas son mantener la PIC por debajo de 22 mmHg (o reducirla aún más si hay un patrón de onda de PIC anormal) y una PPC entre 60 y 70 mmHg, que varía según el estado de autorregulación del paciente.",
      "pearl": "Metas neuroprotectoras en TEC severo: PIC <22 mmHg; PPC 60-70 mmHg según el estado de autorregulación.",
      "trap": "Fijar un umbral de PIC o PPC distinto de 22 mmHg y 60-70 mmHg, o pensar que la PPC no depende del estado de autorregulación del paciente.",
      "cita": [
        {
          "donde": "Consenso Colombiano de Trauma Craneoencefálico (BOOTStraP, 2ª edición), Tabla 12 (metas neuroprotectoras)",
          "texto": "ICP should be maintained at <22 mmHg, or further reduced if abnormal ICP waveform patterns are observed ... CPP between 60 and 70 mmHg and varies according to autoregulatory status"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: ni el umbral de PIC ni el de PPC mencionados corresponden a las metas recomendadas.",
        "No: estos umbrales de PIC y PPC no corresponden a las metas neuroprotectoras recomendadas.",
        "Correcta: la meta es PIC menor de 22 mmHg y PPC entre 60 y 70 mmHg, ajustada según el estado de autorregulación.",
        "No: sí existe un umbral definido de PIC (menor de 22 mmHg), y la meta de PPC es 60-70 mmHg, no mayor de 100 mmHg."
      ]
    },
    {
      "id": "mi-c168",
      "tipo": "datos",
      "topic": "Neurología · Trauma craneoencefálico: osmoterapia con solución salina hipertónica",
      "difficulty": "residencia",
      "src": "rubiano_tec26",
      "vignette": "Paciente con trauma craneoencefálico e hipertensión endocraneana en quien se decide iniciar osmoterapia con solución salina hipertónica al 3%. <span class='hy'>¿Qué dosis corresponde</span>?",
      "options": [
        "0.5-1 mL/kg",
        "2 mL/kg",
        "4-5 mL/kg",
        "10-15 mL/kg"
      ],
      "correct": 2,
      "whyCorrect": "Para la solución salina hipertónica al 3%, la dosis recomendada es de 4-5 mL/kg; a mayor concentración, la dosis por kilogramo es menor (3-4 mL/kg para el 5% y 2 mL/kg para el 7.5%).",
      "pearl": "Solución salina hipertónica: 3% → 4-5 mL/kg; 5% → 3-4 mL/kg; 7.5% → 2 mL/kg (a mayor concentración, menor volumen por kilogramo).",
      "trap": "Aplicar la dosis de una concentración distinta de solución salina hipertónica (por ejemplo, la del 7.5%) al preparar la del 3%.",
      "cita": [
        {
          "donde": "Consenso Colombiano de Trauma Craneoencefálico (BOOTStraP, 2ª edición), Tabla 8",
          "texto": "Recommended HTS Preparations ... Concentration 3% ... Dose 4-5 mL/kg"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: esa dosis es insuficiente para lograr el efecto osmótico esperado con la solución al 3%.",
        "No: 2 mL/kg corresponde a la concentración del 7.5%, no a la del 3%.",
        "Correcta: la dosis de solución salina hipertónica al 3% es de 4-5 mL/kg.",
        "No: esa dosis excede ampliamente la recomendada para cualquier concentración de solución salina hipertónica."
      ]
    },
    {
      "id": "mi-c169",
      "tipo": "conducta",
      "topic": "Neurología · Trauma craneoencefálico: profilaxis anticonvulsiva temprana",
      "difficulty": "residencia",
      "src": "rubiano_tec26",
      "vignette": "Paciente con trauma craneoencefálico severo que ingresa a la unidad de cuidados intensivos sin crisis convulsivas hasta el momento. <span class='hy'>¿Está indicada la profilaxis anticonvulsiva temprana</span> y, de ser así, por cuánto tiempo?",
      "options": [
        "No está indicada, ya que no ha presentado ninguna crisis convulsiva",
        "Sí, pero solo con fenitoína, mantenida de forma indefinida",
        "Sí, con levetiracetam en monoterapia, mantenida durante 6 meses",
        "Sí, con levetiracetam o fenitoína, mantenida durante 7 días"
      ],
      "correct": 3,
      "whyCorrect": "El trauma craneoencefálico severo es, por sí solo, un criterio para iniciar profilaxis anticonvulsiva temprana (sin necesidad de que haya ocurrido una crisis previa), con levetiracetam o fenitoína, y esta profilaxis se mantiene durante 7 días.",
      "pearl": "TEC severo: profilaxis anticonvulsiva temprana con levetiracetam o fenitoína, mantenida 7 días.",
      "trap": "Esperar a que ocurra una primera crisis convulsiva antes de iniciar la profilaxis en el trauma craneoencefálico severo, o prolongarla más allá de los 7 días indicados.",
      "cita": [
        {
          "donde": "Consenso Colombiano de Trauma Craneoencefálico (BOOTStraP, 2ª edición), Tabla 9",
          "texto": "Criteria for Initiating Early Anticonvulsant Prophylaxis. Prophylaxis should be maintained for 7 days. Severe TBI ... Levetiracetam: 1 g every 12 h."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el trauma craneoencefálico severo es, por sí solo, criterio para iniciar la profilaxis, sin necesidad de una crisis previa.",
        "No: tanto levetiracetam como fenitoína son opciones válidas, y la profilaxis no se mantiene de forma indefinida.",
        "No: la duración recomendada de la profilaxis es de 7 días, no de 6 meses.",
        "Correcta: en el TEC severo se inicia profilaxis con levetiracetam o fenitoína, mantenida durante 7 días."
      ]
    },
    {
      "id": "mi-c170",
      "tipo": "conducta",
      "topic": "Neurología · Trauma craneoencefálico: ventana para el ácido tranexámico",
      "difficulty": "residencia",
      "src": "rubiano_tec26",
      "vignette": "Paciente con trauma craneoencefálico que ingresa a urgencias <span class='hy'>5 horas después del trauma</span>, sin haber recibido ácido tranexámico hasta el momento. ¿Es apropiado iniciarlo ahora?",
      "options": [
        "Sí, con el mismo esquema de bolo y mantenimiento, sin importar el tiempo transcurrido",
        "Sí, pero solo con la dosis de mantenimiento, omitiendo el bolo inicial",
        "No, porque el ácido tranexámico no tiene ninguna indicación aprobada en el trauma craneoencefálico, ni dentro ni fuera de cualquier ventana",
        "No, porque el ácido tranexámico solo se recomienda dentro de las primeras 3 horas tras el trauma, y ya pasaron 5"
      ],
      "correct": 3,
      "whyCorrect": "La administración de ácido tranexámico en el trauma craneoencefálico solo se recomienda dentro de las primeras 3 horas tras el trauma; a las 5 horas, fuera de esa ventana, ya no está indicado iniciarlo.",
      "pearl": "Ácido tranexámico en TEC: solo dentro de las primeras 3 horas tras el trauma; bolo de 1 g IV seguido de infusión de mantenimiento de 1 g IV en 8 horas.",
      "trap": "Administrar ácido tranexámico fuera de la ventana de 3 horas, o asumir que nunca está indicado en el trauma craneoencefálico cuando en realidad sí lo está dentro de esa ventana.",
      "cita": [
        {
          "donde": "Consenso Colombiano de Trauma Craneoencefálico (BOOTStraP, 2ª edición), Tabla 6",
          "texto": "Tranexamic Acid Protocol. Administration is only recommended within 3 h following trauma."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la ventana de administración está limitada a las primeras 3 horas; no se recomienda sin importar el tiempo transcurrido.",
        "No: fuera de la ventana de 3 horas no se recomienda iniciar el protocolo, con o sin el bolo inicial.",
        "No: el ácido tranexámico sí está indicado en el trauma craneoencefálico, siempre que se administre dentro de las primeras 3 horas.",
        "Correcta: la administración de ácido tranexámico solo se recomienda dentro de las primeras 3 horas tras el trauma; a las 5 horas ya no está indicado iniciarlo."
      ]
    },
    {
      "id": "mi-c171",
      "tipo": "diagnostico",
      "topic": "Neurología · Epilepsia: clasificación de crisis focal vs. generalizada",
      "difficulty": "residencia",
      "src": "ilae_clas25",
      "vignette": "Paciente con episodios recurrentes de mirada fija y automatismos orales que, según los testigos, inician con desviación cefálica hacia la izquierda y progresan a rigidez y luego a clonías en las cuatro extremidades, con pérdida completa de la consciencia. El <span class='hy'>EEG intercrítico muestra descargas restringidas al lóbulo temporal derecho</span>. ¿Cómo se clasifica este tipo de crisis?",
      "options": [
        "Crisis generalizada tónico-clónica de inicio primario, sin ningún componente de inicio focal identificable",
        "Crisis de ausencia atípica con automatismos orales prolongados",
        "Crisis focal con alteración de la consciencia que evoluciona a tónico-clónica bilateral",
        "Crisis de origen desconocido, no clasificable con la información disponible"
      ],
      "correct": 2,
      "whyCorrect": "El inicio focal (automatismos orales, desviación cefálica lateralizada, foco temporal derecho en el EEG) que luego se propaga y evoluciona a actividad tónica y clónica bilateral corresponde, por definición, a una crisis focal a tónico-clónica bilateral, no a una crisis generalizada primaria.",
      "pearl": "Las crisis focales a tónico-clónicas bilaterales son crisis focales en las que la actividad ictal se propaga a ambos hemisferios: la semiología evoluciona desde alteración de la consciencia hasta la activación tónica y luego clónica bilateral.",
      "trap": "Confundir una crisis focal que se generaliza secundariamente con una crisis generalizada tónico-clónica primaria, lo que cambia el enfoque diagnóstico (EEG, neuroimagen) y terapéutico.",
      "cita": [
        {
          "donde": "ILAE, Clasificación actualizada de las crisis epilépticas (documento de posición, traducción oficial al español)",
          "texto": "Las crisis focales a tónico–clónicas bilaterales son crisis focales en las que la actividad ictal se propaga a ambos hemisferios; la semiología evoluciona mientras tanto hacia una alteración y finalmente a una pérdida completa de la consciencia; se acompañada de la activación muscular tónica bilateral, seguida de una fase clónica con disminución progresiva de la frecuencia"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el inicio con automatismos y desviación cefálica lateralizada, más el foco temporal en el EEG, indica un origen focal, no generalizado desde el inicio.",
        "No: la ausencia atípica no se acompaña de automatismos prolongados ni de evolución a rigidez y clonías bilaterales con pérdida completa de consciencia.",
        "Correcta: el inicio focal (automatismos, desviación cefálica, foco temporal en el EEG) que evoluciona a actividad tónica y clónica bilateral corresponde a una crisis focal a tónico-clónica bilateral.",
        "No: hay información suficiente (semiología de inicio y EEG) para clasificar la crisis como focal, por lo que no corresponde a una crisis de origen desconocido."
      ]
    },
    {
      "id": "mi-c172",
      "tipo": "conducta",
      "topic": "Neurología · Epilepsia: antiepiléptico de primera línea según el tipo de crisis",
      "difficulty": "residencia",
      "src": "annals_epilepsy25",
      "vignette": "Paciente de 35 años con episodios recurrentes de sensación olfatoria desagradable seguida de automatismos orales y desconexión del medio, sin pérdida completa de consciencia en la mayoría de los episodios. La <span class='hy'>resonancia magnética cerebral es normal y el EEG muestra un foco epileptiforme temporal</span>, por lo que se diagnostica epilepsia focal de inicio reciente. ¿Cuál es el fármaco antiepiléptico más apropiado para iniciar como primera línea?",
      "options": [
        "Ácido valproico, por ser el fármaco con mejor desempeño global descrito para el control de crisis epilépticas",
        "Carbamazepina, considerada de elección histórica en crisis de origen focal",
        "Fenitoína, por su utilidad para el control agudo de crisis y del estatus epiléptico",
        "Levetiracetam, considerado de primera línea en pacientes con epilepsia focal de inicio nuevo"
      ],
      "correct": 3,
      "whyCorrect": "La revisión sistemática que sustenta la guía de actualización de la AAN/American Epilepsy Society no encontró evidencia de alta calidad que respalde a la carbamazepina, la fenitoína ni a otros FAE en epilepsia focal de inicio nuevo, y concluyó que lamotrigina, levetiracetam y zonisamida pueden considerarse de primera línea para esta indicación.",
      "pearl": "En crisis focales de inicio nuevo: lamotrigina, levetiracetam y zonisamida son de primera línea. El ácido valproico se reserva como primera línea para crisis generalizadas, no focales.",
      "trap": "Elegir ácido valproico por su reputación de ser el FAE 'más eficaz en general', sin reconocer que esa superioridad se describe específicamente para epilepsias generalizadas y no para crisis de origen focal.",
      "cita": [
        {
          "donde": "Epilepsy (In the Clinic), Annals of Internal Medicine",
          "texto": "lamotrigine, levetiracetam, and zonisamide may be considered first-line ASMs for \"patients with new-onset focal epilepsy or unclassified generalized tonic-clonic seizures\""
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el ácido valproico es de primera línea para epilepsias generalizadas, pero no es el FAE recomendado como primera línea en crisis focales de inicio nuevo.",
        "No: la revisión que sustenta la guía no encontró evidencia de alta calidad que respalde la carbamazepina como FAE de primera línea en epilepsia focal de inicio nuevo.",
        "No: la fenitoína se reserva para el manejo agudo de crisis o del estatus epiléptico, no como FAE de mantenimiento de primera línea en epilepsia focal de inicio nuevo.",
        "Correcta: lamotrigina, levetiracetam y zonisamida se consideran FAE de primera línea en pacientes con epilepsia focal de inicio nuevo."
      ]
    },
    {
      "id": "mi-c173",
      "tipo": "conducta",
      "topic": "Neurología · Epilepsia: ácido valproico y teratogenicidad",
      "difficulty": "residencia",
      "src": "sanad2_val21",
      "vignette": "Mujer de 24 años sin método anticonceptivo activo es diagnosticada con epilepsia generalizada de inicio reciente. El ácido valproico es, en términos de eficacia clínica, el fármaco con mejor desempeño descrito para este tipo de epilepsia, pero la paciente es <span class='hy'>una mujer en edad fértil sin anticoncepción</span>. ¿Cuál es la conducta más apropiada respecto al uso de ácido valproico en este caso?",
      "options": [
        "Iniciarlo de inmediato sin restricciones adicionales, dado que es más eficaz que otros fármacos para el control de crisis generalizadas en la población general",
        "Iniciarlo, condicionado únicamente a que la paciente acepte usar un método anticonceptivo de barrera",
        "Reservarlo para después de un primer embarazo, si este llegara a presentarse durante el seguimiento",
        "Evitarlo como primera opción y discutir alternativas terapéuticas, dado el riesgo de teratogenicidad y de reducción del coeficiente intelectual"
      ],
      "correct": 3,
      "whyCorrect": "Aunque el ácido valproico es clínicamente más efectivo que otros FAE para epilepsias generalizadas, en mujeres en edad fértil se asocia a cerca de un 10% de malformaciones mayores y a una reducción significativa del coeficiente intelectual en aproximadamente un tercio de los niños expuestos in utero, por lo que debe evitarse como primera opción y discutirse alternativas.",
      "pearl": "Ácido valproico y teratogenicidad: ~10% de malformaciones mayores y reducción significativa del CI en aproximadamente un tercio de los niños expuestos in utero; en mujeres en edad fértil se prefieren alternativas, a pesar de su mayor eficacia global en epilepsias generalizadas.",
      "trap": "Priorizar la eficacia global del ácido valproico sobre el riesgo teratogénico en una mujer en edad fértil sin anticoncepción activa.",
      "cita": [
        {
          "donde": "SANAD II, The Lancet (2021), resumen",
          "texto": "Valproate is a first-line treatment for patients with newly diagnosed idiopathic generalised or difficult to classify epilepsy, but not for women of child-bearing potential because of teratogenicity."
        },
        {
          "donde": "SANAD II, The Lancet (2021), implicaciones de la evidencia disponible",
          "texto": "Valproate had also been identified as teratogenic and is associated with around a 10% major malformations rate and with around a third of children exposed to valproate in utero having a significant reduction in IQ."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: aunque el ácido valproico es más eficaz para el control de crisis en epilepsias generalizadas, esa eficacia no debe primar sobre el riesgo teratogénico en una mujer en edad fértil sin anticoncepción.",
        "No: la anticoncepción de barrera por sí sola no sustituye la recomendación de evitar el ácido valproico como primera opción en mujeres en edad fértil; la decisión debe incluir discutir alternativas terapéuticas.",
        "No: no existe un umbral de 'después de un primer embarazo' que haga segura la indicación del ácido valproico como primera opción en una mujer en edad fértil.",
        "Correcta: dado el riesgo de teratogenicidad y de reducción del coeficiente intelectual asociado al ácido valproico, debe evitarse como primera opción en mujeres en edad fértil y discutirse alternativas terapéuticas."
      ]
    },
    {
      "id": "mi-c174",
      "tipo": "conducta",
      "topic": "Medicina del Deporte · Conmoción cerebral: retorno gradual al deporte",
      "difficulty": "residencia",
      "src": "freund_rts25",
      "vignette": "Deportista con conmoción cerebral relacionada con el deporte, ya asintomático en reposo, inicia el protocolo de retorno gradual al deporte (RTS). <span class='hy'>Durante el paso 3 (ejercicios específicos del deporte) presenta nuevamente síntomas relacionados con la conmoción</span>. ¿Cuál es la conducta correcta según este protocolo?",
      "options": [
        "Continuar en el paso 3 al día siguiente, sin retroceder a un paso previo",
        "Avanzar directamente al paso 4, ya que los síntomas en el paso 3 no limitan la progresión",
        "Retornar al paso 3 y repetirlo una vez haya resolución completa de los síntomas",
        "Suspender el protocolo de forma indefinida ante cualquier recurrencia de síntomas en cualquier paso"
      ],
      "correct": 2,
      "whyCorrect": "El protocolo de retorno gradual al deporte exige la resolución completa de los síntomas, de los hallazgos clínicos relacionados con la conmoción y de las alteraciones de la función cognitiva antes de avanzar al paso 4; si aparecen síntomas durante los pasos 4 a 6 se debe retornar al paso 3, y un mínimo de 24 horas debe transcurrir entre cada paso.",
      "pearl": "RTS tras conmoción: 6 pasos, mínimo 24 horas entre cada uno. Para progresar más allá del paso 3 el deportista debe estar asintomático, con función cognitiva restaurada y sin otros hallazgos clínicos relacionados con la conmoción actual.",
      "trap": "Avanzar al siguiente paso del protocolo pese a la recurrencia de síntomas, o suspender el protocolo de forma indefinida en vez de retornar al paso previo tras la resolución completa.",
      "cita": [
        {
          "donde": "Elite Figure Skaters Return to Sport Strategy Following Sports-Related Concussion (Freund B, Mohney G)",
          "texto": "The RTS framework outlined by the CISG is a graduated stepwise strategy that involves six steps, and a minimum of 24 hours must occur between each step. [...] There should be a full resolution of symptoms, concussion-related clinical findings, and abnormalities in cognitive function, both at rest and with activity, before progressing to Step 4. If concussion-related symptoms arise during Steps 4-6, they should return to Step 3."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: ante síntomas en el paso 3, el protocolo exige resolución completa antes de repetirlo, no continuar sin cambios al día siguiente.",
        "No: los síntomas en el paso 3 sí limitan la progresión; no se puede avanzar al paso 4 sin resolución completa.",
        "Correcta: se retorna al paso 3 y se repite una vez haya resolución completa de los síntomas, los hallazgos clínicos y la función cognitiva.",
        "No: el protocolo no exige una suspensión indefinida; exige resolución completa de los síntomas antes de repetir el paso correspondiente."
      ]
    },
    {
      "id": "mi-c175",
      "tipo": "conducta",
      "topic": "Medicina del Deporte · Golpe de calor por ejercicio: tratamiento de primera línea",
      "difficulty": "residencia",
      "src": "hosokawa_ehs21",
      "vignette": "Corredor que colapsa durante una competencia en un día de alta temperatura ambiental. En la carpa médica se documenta <span class='hy'>temperatura rectal de 41 °C con confusión y comportamiento irracional</span>. ¿Cuál es el tratamiento de primera línea mientras se organiza el traslado hospitalario?",
      "options": [
        "Administrar antipiréticos por vía oral y trasladar de inmediato al hospital, sin realizar ninguna otra intervención adicional en el sitio",
        "Colocar compresas frías solo en el cuello, las axilas y la ingle, sin inmersión corporal completa en el sitio",
        "Observación en la carpa médica sin ningún enfriamiento activo hasta que llegue el traslado hospitalario correspondiente",
        "Enfriamiento corporal total mediante inmersión en agua fría en el sitio, hasta que la temperatura rectal descienda por debajo de 39 °C"
      ],
      "correct": 3,
      "whyCorrect": "El golpe de calor por ejercicio se define por hipertermia inducida por el ejercicio (generalmente ≥40,5 °C de temperatura central) con disfunción del sistema nervioso central; el tratamiento de primera línea es el enfriamiento corporal total mediante inmersión en agua fría en el sitio, continuado hasta que la temperatura rectal esté por debajo de 39 °C, antes del traslado hospitalario.",
      "pearl": "Golpe de calor por ejercicio: temperatura central ≥40,5 °C + disfunción del SNC. Tratamiento de primera línea: inmersión corporal total en agua fría in situ, hasta temperatura rectal <39 °C.",
      "trap": "Retrasar el enfriamiento activo in situ a la espera del traslado hospitalario, o usar solo compresas frías localizadas en vez de la inmersión corporal completa.",
      "cita": [
        {
          "donde": "Prehospital management of exertional heat stroke at sports competitions (Hosokawa Y, Racinais S, Akama T, et al.)",
          "texto": "Exertional heat stroke (EHS) is an emergency condition that is defined by exercise-induced hyperthermia (generally ≥40.5°C core body temperature) associated with central nervous system (CNS) dysfunction (eg, disorientation, confusion, aggressiveness, hysteria, delirium, altered consciousness and irrational behaviour)."
        },
        {
          "donde": "Prehospital management of exertional heat stroke at sports competitions (Hosokawa Y, Racinais S, Akama T, et al.)",
          "texto": "After EHS is diagnosed, the athlete must be cooled on-site until the rectal temperature is below 39°C."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: los antipiréticos orales no son el tratamiento de primera línea del golpe de calor; se requiere enfriamiento corporal activo e inmediato.",
        "No: el enfriamiento localizado no sustituye la inmersión corporal total, que es el método recomendado en el sitio.",
        "No: la observación sin enfriamiento activo retrasa un tratamiento que debe iniciarse de inmediato en el sitio.",
        "Correcta: la inmersión corporal total en agua fría en el sitio, hasta temperatura rectal menor de 39 °C, es el tratamiento de primera línea."
      ]
    },
    {
      "id": "mi-c176",
      "tipo": "conducta",
      "topic": "Medicina del Deporte · Hiponatremia asociada al ejercicio",
      "difficulty": "residencia",
      "src": "khodaee_eah13",
      "vignette": "Ciclista de montaña de ultradistancia consulta por sed intensa al terminar una carrera de 100 millas. Los laboratorios muestran <span class='hy'>sodio sérico de 116 mEq/L</span>, con confusión leve y ansiedad, sin convulsiones. ¿Cuál es el tratamiento de elección para esta hiponatremia aguda?",
      "options": [
        "Restricción hídrica estricta, sin ninguna reposición de sodio por vía intravenosa en este momento",
        "Solución salina isotónica (0,9%) exclusivamente, evitando por completo cualquier solución hipertónica en este caso",
        "Furosemida intravenosa para favorecer la excreción renal de agua libre de forma aislada",
        "Solución salina hipertónica (3%), sin el riesgo de desmielinización osmótica propio de la hiponatremia crónica"
      ],
      "correct": 3,
      "whyCorrect": "El factor etiológico principal de la hiponatremia asociada al ejercicio es el consumo de líquidos en exceso respecto a las pérdidas durante el esfuerzo prolongado; el tratamiento de elección de esta forma dilucional es la administración pronta de solución salina hipertónica (no isotónica), sin el riesgo de desmielinización osmótica, porque se trata de una hiponatremia aguda.",
      "pearl": "Hiponatremia asociada al ejercicio: por sobrehidratación en esfuerzo prolongado. Al ser aguda, se trata con solución salina hipertónica al 3%, sin el riesgo de desmielinización osmótica que sí aplica a la hiponatremia crónica.",
      "trap": "Tratarla como una hiponatremia crónica (corrección lenta por riesgo de desmielinización osmótica) o con restricción hídrica aislada, en vez de la solución salina hipertónica pronta que corresponde a esta hiponatremia aguda.",
      "cita": [
        {
          "donde": "Exercise-Associated Hyponatremia in an Ultra-Endurance Mountain Biker (Khodaee M, Luyten D, Hew-Butler T)",
          "texto": "The primary etiologic factor in EAH is fluid consumption in excess of fluid losses in prolonged exertion."
        },
        {
          "donde": "Exercise-Associated Hyponatremia in an Ultra-Endurance Mountain Biker (Khodaee M, Luyten D, Hew-Butler T)",
          "texto": "The treatment of choice for dilutional EAH is prompt administration of hypertonic—not isotonic—saline without risk of osmotic demyelination because EAH is an acute hyponatremia."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la restricción hídrica aislada no es el tratamiento de elección de esta hiponatremia aguda sintomática.",
        "No: la solución hipertónica, no la isotónica, es el tratamiento de elección de la hiponatremia dilucional aguda por ejercicio.",
        "No: la furosemida no es el tratamiento descrito para esta hiponatremia dilucional aguda asociada al ejercicio.",
        "Correcta: la solución salina hipertónica al 3% es el tratamiento de elección, sin el riesgo de desmielinización osmótica propio de la corrección de una hiponatremia crónica."
      ]
    },
    {
      "id": "mi-c180",
      "tipo": "diagnostico",
      "topic": "Endocrinología · Orbitopatía tiroidea: clasificación de severidad",
      "difficulty": "residencia",
      "src": "eugogo21",
      "vignette": "Mujer de 38 años con enfermedad de Graves consulta por molestias oculares progresivas. Al examen se documenta retracción palpebral de 3 mm, edema periorbitario moderado y <span class='hy'>exoftalmos 4 mm por encima del límite normal</span> para su raza y sexo, con diplopía intermitente. No hay edema de disco óptico ni disminución de la agudeza visual. Según los criterios de clasificación de severidad de la orbitopatía de Graves, ¿cómo se clasifica este cuadro?",
      "options": [
        "Orbitopatía leve, porque la diplopía es solo intermitente y no hay afectación visual",
        "Orbitopatía moderada a grave, por reunir dos o más criterios de este grupo de severidad",
        "Orbitopatía con riesgo vital para la visión, por el grado de exoftalmos presentado",
        "No se puede clasificar la severidad sin conocer primero la puntuación de actividad clínica (CAS)"
      ],
      "correct": 1,
      "whyCorrect": "La clasificación de severidad exige dos o más de: retracción palpebral ≥2 mm, afectación moderada o grave de tejidos blandos, exoftalmos ≥3 mm sobre lo normal para raza y sexo, o diplopía inconstante o constante. Esta paciente reúne tres (retracción de 3 mm, exoftalmos de 4 mm, diplopía intermitente), lo que la ubica en orbitopatía moderada a grave; no es leve (eso exige retracción <2 mm y exoftalmos <3 mm) ni con riesgo vital (exige neuropatía óptica distiroidea o ulceración corneal, ausentes aquí).",
      "pearl": "Orbitopatía de Graves moderada a grave: ≥2 de estos 4: retracción palpebral ≥2 mm, tejidos blandos moderados/graves, exoftalmos ≥3 mm sobre lo normal, diplopía inconstante o constante.",
      "trap": "Confundir la puntuación de actividad clínica (CAS), que mide si la orbitopatía está activa, con la clasificación de severidad, que es un eje distinto; o descartar «leve» solo por la diplopía intermitente sin revisar los demás criterios.",
      "cita": [
        {
          "donde": "Table 3, Classification of severity of Graves' orbitopathy (GO)",
          "texto": "Moderate-to-severe GO | Patients without sight-threatening GO whose eye disease has sufficient impact on daily life to justify the risks of immunosuppression (if active) or surgical intervention (if inactive). They usually have two or more of the following: lid retraction ≥ 2 mm; moderate or severe soft-tissue involvement; exophthalmos ≥ 3 mm above normal for race and gender; inconstant or constant diplopia."
        }
      ],
      "verificado": "2026-12-12",
      "porOpcion": [
        "No: la diplopía intermitente por sí sola no basta; además hay exoftalmos ≥3 mm y retracción palpebral ≥2 mm, criterios de un grupo más grave.",
        "Correcta: reúne retracción palpebral ≥2 mm, exoftalmos ≥3 mm sobre lo normal y diplopía inconstante — dos o más criterios del grupo moderado a grave.",
        "No: sin neuropatía óptica distiroidea ni ulceración corneal no hay riesgo vital para la visión.",
        "No: la puntuación de actividad clínica mide si la orbitopatía está activa, no su severidad; son dos ejes distintos de clasificación."
      ]
    },
    {
      "id": "mi-c181",
      "tipo": "conducta",
      "topic": "Endocrinología · Orbitopatía tiroidea: tratamiento de primera línea",
      "difficulty": "residencia",
      "src": "eugogo21",
      "vignette": "Hombre de 45 años con enfermedad de Graves y orbitopatía moderada a grave, con puntuación de actividad clínica de <span class='hy'>4/7</span> (dolor retrobulbar espontáneo, eritema palpebral, edema de carúncula y quemosis), sin diplopía constante ni exoftalmos mayor a 25 mm. Función hepática, presión arterial y glucemia normales, sin hepatitis viral. ¿Cuál es el tratamiento de primera línea indicado para su orbitopatía?",
      "options": [
        "Rituximab en monoterapia, por su buen perfil de eficacia y seguridad para iniciar el tratamiento",
        "Metilprednisolona oral en dosis altas, evitando la vía intravenosa al no haber diplopía constante",
        "Metilprednisolona intravenosa combinada con micofenolato sódico oral",
        "Metilprednisolona intravenosa en monoterapia, a la dosis acumulada más alta de este régimen"
      ],
      "correct": 2,
      "whyCorrect": "Para la orbitopatía de Graves moderada a grave y activa, la combinación de metilprednisolona intravenosa y micofenolato sódico oral es el tratamiento de primera línea recomendado, con una dosis acumulada óptima de 4,5 g en 12 infusiones semanales. La monoterapia a la dosis acumulada más alta (7,5 g) se reserva para las formas más graves del espectro (diplopía constante o inconstante, exoftalmos >25 mm), que este paciente no tiene; los glucocorticoides orales son menos eficaces y peor tolerados que los intravenosos; el rituximab es de segunda línea.",
      "pearl": "Primera línea en orbitopatía de Graves moderada a grave activa: metilprednisolona intravenosa + micofenolato sódico oral (dosis acumulada óptima: 4,5 g en 12 semanas).",
      "trap": "Elegir la monoterapia a la dosis acumulada más alta, reservada para las formas más graves del espectro (diplopía constante o exoftalmos >25 mm), en vez de la combinación estándar que corresponde a este caso sin esos hallazgos.",
      "cita": [
        {
          "donde": "Recommendation #22",
          "texto": "Intravenous methylprednisolone in combination with oral mycophenolate sodium (or mofetil) represents the first-line treatment for moderate-to-severe and active GO."
        },
        {
          "donde": "Abstract",
          "texto": "A cumulative dose of 4.5 g of i.v. methylprednisolone in 12 weekly infusions is the optimal regimen."
        }
      ],
      "verificado": "2026-12-12",
      "porOpcion": [
        "No: el rituximab es una opción de segunda línea, no de primera línea, para la orbitopatía moderada a grave activa.",
        "No: los glucocorticoides intravenosos son más eficaces y mejor tolerados que los orales en este nivel de severidad.",
        "Correcta: la combinación de metilprednisolona intravenosa y micofenolato sódico oral es el tratamiento de primera línea recomendado.",
        "No: la monoterapia a la dosis acumulada más alta se reserva para las formas más graves del espectro (diplopía constante, exoftalmos >25 mm), que este caso no tiene."
      ]
    },
    {
      "id": "mi-c182",
      "tipo": "conducta",
      "topic": "Endocrinología · Orbitopatía tiroidea: manejo de la neuropatía óptica distiroidea",
      "difficulty": "residencia",
      "src": "eugogo21",
      "vignette": "Mujer de 52 años con enfermedad de Graves consulta por disminución progresiva de la agudeza visual en los últimos 10 días. Al fondo de ojo se documenta <span class='hy'>defecto pupilar aferente relativo y edema del disco óptico</span>, además de exoftalmos marcado. Se diagnostica neuropatía óptica distiroidea. ¿Cuál es la conducta inicial más apropiada?",
      "options": [
        "Suplementación con selenio durante 6 meses, mientras se reevalúa la agudeza visual",
        "Dosis diaria alta de metilprednisolona intravenosa, con descompresión orbitaria urgente si la respuesta es escasa en 1 a 2 semanas",
        "El mismo ciclo semanal de metilprednisolona intravenosa usado en la orbitopatía moderada a grave activa, sin descompresión programada",
        "Descompresión orbitaria quirúrgica inmediata, sin ensayo previo de glucocorticoides intravenosos"
      ],
      "correct": 1,
      "whyCorrect": "La neuropatía óptica distiroidea es orbitopatía con riesgo vital para la visión y se trata de inmediato con dosis únicas diarias altas de metilprednisolona intravenosa (0,5 a 1 g al día, 3 días consecutivos o preferiblemente día por medio); si la respuesta es ausente o escasa en 1 a 2 semanas, se realiza descompresión orbitaria urgente. El selenio es para la orbitopatía leve activa; el ciclo semanal estándar es el de la orbitopatía moderada a grave activa, no el de esta emergencia; la cirugía inmediata sin ensayo de glucocorticoides es excesiva como primer paso.",
      "pearl": "Neuropatía óptica distiroidea: metilprednisolona intravenosa en dosis altas diarias de inmediato; descompresión orbitaria urgente si la respuesta es ausente o escasa en 1-2 semanas.",
      "trap": "Usar el esquema semanal estándar de la orbitopatía moderada a grave activa, o saltar directo a la cirugía sin dar antes la oportunidad a los glucocorticoides intravenosos en dosis altas.",
      "cita": [
        {
          "donde": "Recommendation #26",
          "texto": "Optic neuropathy should be treated immediately with high single doses of i.v. methylprednisolone (0.5–1 g of methylprednisolone daily for either three consecutive days or more preferably on every second day), and urgent orbital decompression should be performed if response is absent or poor within 1–2 weeks."
        }
      ],
      "verificado": "2026-12-12",
      "porOpcion": [
        "No: la suplementación con selenio es para la orbitopatía leve y activa, no para esta emergencia con neuropatía óptica.",
        "Correcta: la neuropatía óptica distiroidea se trata de inmediato con dosis diarias altas de metilprednisolona intravenosa, con descompresión urgente si la respuesta es escasa en 1 a 2 semanas.",
        "No: ese esquema semanal es para la orbitopatía moderada a grave activa, no para la emergencia de la neuropatía óptica distiroidea.",
        "No: la descompresión urgente se reserva para cuando la respuesta a los glucocorticoides intravenosos es ausente o escasa, no como primera medida."
      ]
    },
    {
      "id": "mi-c183",
      "tipo": "conducta",
      "topic": "Alergología · Rinitis alérgica persistente: elección de monoterapia inicial",
      "difficulty": "residencia",
      "src": "aaaai_rhin20",
      "vignette": "Mujer de 28 años consulta por congestión nasal, rinorrea hialina y estornudos en salvas desde hace más de 3 meses, con empeoramiento diario. Niega fiebre o dolor facial. La rinoscopia muestra <span class='hy'>cornetes pálidos y edematosos</span>, sin pólipos ni secreción purulenta. Se confirma rinitis alérgica persistente moderada a grave. Si se decide iniciar monoterapia, ¿cuál es la opción preferida?",
      "options": [
        "Antihistamínico oral de segunda generación como monoterapia",
        "Corticoide intranasal como monoterapia",
        "Antagonista de receptores de leucotrienos por vía oral como monoterapia",
        "Descongestionante oral como monoterapia, reservando el corticoide intranasal para los casos que no respondan"
      ],
      "correct": 1,
      "whyCorrect": "En la rinitis alérgica persistente, cuando se opta por monoterapia, el corticoide intranasal es la opción preferida frente al antihistamínico oral, porque controla mejor la congestión, la rinorrea y los estornudos de forma sostenida. El antihistamínico oral de segunda generación es una alternativa razonable pero no la preferida; el antagonista de leucotrienos y el descongestionante oral no son monoterapias de primera elección para este cuadro.",
      "pearl": "Rinitis alérgica persistente: si se elige monoterapia, el corticoide intranasal es la opción preferida sobre el antihistamínico oral.",
      "trap": "Elegir el antihistamínico oral solo porque es más cómodo o de inicio de acción más rápido, sin considerar que el corticoide intranasal controla mejor los síntomas persistentes.",
      "cita": [
        {
          "donde": "Recommendation 14",
          "texto": "We recommend that when choosing monotherapy for persistent AR, INCS be the preferred medication."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: el antihistamínico oral es una alternativa razonable, pero no la monoterapia preferida en la rinitis alérgica persistente.",
        "Correcta: cuando se elige monoterapia para la rinitis alérgica persistente, el corticoide intranasal es la opción preferida.",
        "No: el antagonista de leucotrienos no es la monoterapia de elección para la rinitis alérgica persistente.",
        "No: el descongestionante oral no sustituye al corticoide intranasal como monoterapia preferida; además, su uso prolongado no es la conducta recomendada."
      ]
    },
    {
      "id": "mi-c184",
      "tipo": "diagnostico",
      "topic": "Hematología · Leucemia linfocítica crónica: criterio diagnóstico de linfocitosis clonal",
      "difficulty": "residencia",
      "src": "nejm_cll08",
      "vignette": "Hombre de 68 años, asintomático, es remitido por un hemograma de control que muestra linfocitosis absoluta sostenida en los últimos meses. El frotis de sangre periférica muestra linfocitos maduros de aspecto homogéneo y <span class='hy'>manchas de Gumprecht (smudge cells)</span>. La citometría de flujo confirma una población clonal de linfocitos B con el inmunofenotipo característico, con un recuento absoluto de 7.200 células por mm³. ¿Cuál es el diagnóstico más apropiado?",
      "options": [
        "Linfocitosis B monoclonal, porque el recuento aún no alcanza el umbral diagnóstico de leucemia",
        "Leucemia linfocítica crónica, porque el recuento de linfocitos B clonales supera las 5.000 células por mm³ de forma sostenida",
        "Linfoma no Hodgkin de células B, y se debe solicitar biopsia de ganglio linfático para confirmar antes de clasificar",
        "Reacción leucemoide, dado que el frotis con manchas de Gumprecht sugiere un proceso reactivo más que neoplásico"
      ],
      "correct": 1,
      "whyCorrect": "El diagnóstico de leucemia linfocítica crónica se establece cuando el recuento absoluto de linfocitos B clonales con el fenotipo característico (confirmado por citometría de flujo) supera las 5.000 células por mm³ de forma sostenida, como ocurre en este paciente con 7.200/mm³. Por debajo de ese umbral, con el mismo fenotipo clonal, se clasifica como linfocitosis B monoclonal, no como leucemia. El linfoma no Hodgkin requeriría otro contexto clínico (adenopatías, compromiso extramedular) y la reacción leucemoide no explica una población monoclonal confirmada por citometría.",
      "pearl": "LLC: recuento de linfocitos B clonales (por citometría de flujo) mayor a 5.000/mm³ sostenido; por debajo de ese umbral, con el mismo fenotipo, es linfocitosis B monoclonal.",
      "trap": "Pedir una biopsia de ganglio o pensar en reacción leucemoide cuando la citometría de flujo ya confirmó una población B clonal con fenotipo característico y un recuento por encima del umbral diagnóstico.",
      "cita": [
        {
          "donde": "Rawstron AC, Bennett FL, O'Connor SJ, et al.",
          "texto": "the diagnosis of CLL requires a count of over 5000 circulating CLL-phenotype cells per cubic millimeter"
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: el recuento de 7.200/mm³ ya supera el umbral de 5.000/mm³, por lo que no corresponde a linfocitosis B monoclonal sino a leucemia.",
        "Correcta: con fenotipo clonal confirmado por citometría y recuento sostenido mayor a 5.000/mm³, el diagnóstico es leucemia linfocítica crónica.",
        "No: no hay datos clínicos (adenopatías, compromiso extraganglionar) que sugieran linfoma no Hodgkin, y la citometría de flujo en sangre periférica ya es suficiente para clasificar este cuadro.",
        "No: la población es monoclonal por citometría de flujo, lo que descarta una reacción leucemoide reactiva."
      ]
    },
    {
      "id": "mi-c185",
      "tipo": "diagnostico",
      "topic": "Neurología · Radiculopatía lumbar: hallazgo más específico en el examen físico",
      "difficulty": "residencia",
      "src": "nass_lde12",
      "vignette": "Hombre de 35 años consulta por dolor lumbar irradiado a la pierna izquierda con trayecto posterior hasta el tobillo, de 2 semanas de evolución. Al examen, la elevación de la pierna izquierda extendida reproduce el dolor irradiado. Al elevar la pierna derecha (la pierna sana, sin dolor), <span class='hy'>también se reproduce el dolor irradiado hacia la pierna izquierda</span>. ¿Qué hallazgo semiológico representa este último signo y qué característica tiene frente a la elevación de la pierna sintomática?",
      "options": [
        "Signo de Lasègue ipsilateral; es más sensible pero menos específico para hernia discal lumbar con radiculopatía",
        "Signo de Lasègue cruzado; es menos sensible pero más específico para hernia discal lumbar con radiculopatía",
        "Signo de Kernig; indica irritación meníngea y no orienta hacia patología discal lumbar",
        "Maniobra de Valsalva positiva; solo confirma aumento de la presión intraabdominal, sin valor localizador"
      ],
      "correct": 1,
      "whyCorrect": "Que la elevación de la pierna sana reproduzca el dolor irradiado hacia la pierna sintomática es el signo de Lasègue cruzado (straight leg raise cruzado), recomendado por la guía para el diagnóstico de hernia discal lumbar con radiculopatía. A diferencia del Lasègue ipsilateral (sensible pero poco específico), el cruzado es mucho más específico, aunque menos sensible. El signo de Kernig es de irritación meníngea y la maniobra de Valsalva no es la que se describe en el caso.",
      "pearl": "Lasègue cruzado (dolor irradiado a la pierna afectada al elevar la pierna sana): menos sensible pero más específico que el Lasègue ipsilateral para hernia discal lumbar con radiculopatía.",
      "trap": "Confundir el Lasègue cruzado con el ipsilateral, o pensar que cualquier signo de elevación de la pierna extendida tiene el mismo valor diagnóstico independientemente de cuál pierna se eleve.",
      "cita": [
        {
          "donde": "NASS, recomendación Grado A",
          "texto": "Manual muscle testing, sensory testing, supine straight leg raise, Lasegue's sign and crossed Lasegue's sign are recommended for use in diagnosing lumbar disc herniation with radiculopathy."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: el Lasègue ipsilateral es el que se obtiene al elevar la pierna sintomática, no la sana; además es sensible pero poco específico, lo contrario de lo que describe el caso.",
        "Correcta: el dolor irradiado a la pierna sintomática al elevar la pierna sana es el Lasègue cruzado, menos sensible pero más específico para hernia discal lumbar con radiculopatía.",
        "No: el signo de Kernig evalúa irritación meníngea (resistencia a la extensión de la rodilla con cadera flexionada), no radiculopatía lumbar.",
        "No: la maniobra descrita es la elevación de la pierna extendida contralateral, no una maniobra de Valsalva."
      ]
    },
    {
      "id": "mi-c186",
      "tipo": "conducta",
      "topic": "Sepsis · Antibiótico en sepsis sin choque",
      "difficulty": "residencia",
      "src": "ssc26",
      "vignette": "Hombre de 58 años consulta por fiebre de 38.9°C, taquicardia y disuria de 1 día de evolución. Cumple criterios de sepsis probable por infección urinaria, pero <span class='hy'>la presión arterial es normal y no requiere vasopresores</span>. El residente a cargo plantea completar primero los cultivos antes de iniciar el antibiótico, para no administrarlo \"a ciegas\". ¿Cuál es la conducta recomendada sobre el momento de iniciar el antibiótico?",
      "options": [
        "Esperar hasta 3 horas desde el reconocimiento, mientras se completa una evaluación rápida de la causa, como en la sepsis sin choque",
        "Iniciarlo de inmediato, idealmente dentro de la primera hora del reconocimiento, igual que en el choque séptico",
        "Diferirlo hasta tener el resultado del urocultivo, para dirigir el antibiótico según el antibiograma",
        "No hay un tiempo límite definido mientras el paciente se mantenga hemodinámicamente estable"
      ],
      "correct": 1,
      "whyCorrect": "La guía vigente ya no reserva la ventana de 1 hora solo para el choque séptico: en la sepsis probable o definitiva sin choque también se recomienda administrar el antimicrobiano de inmediato, idealmente dentro de la primera hora del reconocimiento. Esperar 3 horas corresponde a la recomendación de una edición anterior de la guía, ya revisada; diferirlo hasta el cultivo o dejarlo sin límite de tiempo retrasa innecesariamente el tratamiento.",
      "pearl": "SSC vigente: antimicrobiano inmediato, idealmente dentro de la primera hora del reconocimiento, tanto en choque séptico como en sepsis probable o definitiva sin choque.",
      "trap": "Creer que la ventana de 3 horas (de una edición anterior de la guía) sigue aplicando a la sepsis sin choque, y que solo el choque séptico exige la hora de oro.",
      "cita": [
        {
          "donde": "Recomendación 17 (fuerte, certeza muy baja)",
          "texto": "For adults with probable or definite sepsis without shock, we “recommend” administering antimicrobial therapy immediately, ideally within 1 hr of recognition."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: esa ventana de 3 horas corresponde a una edición anterior de la guía; la vigente recomienda el antimicrobiano inmediato también en la sepsis sin choque.",
        "Correcta: tanto en el choque séptico como en la sepsis probable o definitiva sin choque, se recomienda el antimicrobiano de inmediato, idealmente dentro de la primera hora.",
        "No: esperar el urocultivo retrasa un tratamiento que debe iniciarse de inmediato; el antibiótico empírico no depende del antibiograma para arrancar.",
        "No: sí existe un tiempo límite recomendado (idealmente la primera hora), independientemente de la estabilidad hemodinámica actual."
      ]
    },
    {
      "id": "mi-c187",
      "tipo": "conducta",
      "topic": "Sepsis · Lactato seriado para guiar la reanimación",
      "difficulty": "residencia",
      "src": "ssc26",
      "vignette": "Mujer de 64 años con choque séptico de foco abdominal inicia reanimación con cristaloides y noradrenalina. El lactato sérico inicial es 5.2 mmol/L. Tras alcanzar la meta de presión arterial media, el equipo discute si <span class='hy'>repetir el lactato</span> aporta algo más allá de la primera medición. ¿Cuál es la conducta recomendada?",
      "options": [
        "Medir el lactato una sola vez al ingreso; repetirlo no cambia la conducta una vez alcanzada la meta de presión arterial media",
        "Usar mediciones seriadas de lactato para guiar la reanimación continua mientras persista elevado",
        "Suspender las mediciones de lactato apenas se inicia el vasopresor, porque deja de reflejar la perfusión tisular",
        "Reemplazar el lactato por el llenado capilar como única medida de perfusión, sin necesidad de repetir el lactato"
      ],
      "correct": 1,
      "whyCorrect": "En pacientes con choque séptico o sepsis con lactato elevado, se sugiere usar mediciones seriadas de lactato para guiar la reanimación en curso, no solo una medición inicial. Alcanzar la meta de presión arterial media no sustituye el seguimiento del lactato; el llenado capilar es un complemento, no un reemplazo, de las mediciones seriadas de lactato.",
      "pearl": "Lactato elevado o choque séptico: mediciones seriadas de lactato para guiar la reanimación en curso, no solo la medición inicial.",
      "trap": "Pensar que alcanzar la meta de presión arterial media ya es suficiente y que el lactato seriado no aporta más información, o que el llenado capilar reemplaza por completo al lactato.",
      "cita": [
        {
          "donde": "Recomendación sobre reanimación guiada por lactato (condicional, certeza baja)",
          "texto": "For adults with sepsis and elevated lactate or septic shock, we “suggest” using serial lactate measurements to guide resuscitation."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: la guía sugiere mediciones seriadas, no una sola medición al ingreso, para guiar la reanimación en curso.",
        "Correcta: con lactato elevado o choque séptico, se sugiere repetir el lactato de forma seriada para guiar la reanimación continua.",
        "No: el lactato sigue aportando información incluso con el vasopresor en marcha; no hay indicación de suspenderlo en ese momento.",
        "No: el llenado capilar se usa como complemento de otras medidas de perfusión, no como reemplazo de las mediciones seriadas de lactato."
      ]
    },
    {
      "id": "mi-c188",
      "tipo": "conducta",
      "topic": "Anafilaxia · Repetición de la epinefrina intramuscular",
      "difficulty": "residencia",
      "src": "jaip_anaf26",
      "vignette": "Niño de 9 años con anafilaxia por alimentos recibe epinefrina intramuscular en cara anterolateral del muslo. A los 6 minutos persiste el estridor y la hipotensión. <span class='hy'>No hay mejoría clínica desde la primera dosis</span>. ¿Cuál es la conducta más apropiada en este momento?",
      "options": [
        "Repetir la epinefrina intramuscular ahora; puede repetirse cada 5 a 15 minutos si los síntomas persisten o recurren",
        "Esperar al menos 20 minutos desde la primera dosis antes de repetir la epinefrina, para evitar arritmias",
        "Pasar directamente a difenhidramina intravenosa como siguiente paso, sin repetir la epinefrina",
        "Iniciar de una vez infusión intravenosa continua de epinefrina, sin haber repetido antes la dosis intramuscular"
      ],
      "correct": 0,
      "whyCorrect": "Ante síntomas persistentes o recurrentes de anafilaxia, la epinefrina intramuscular se repite cada 5 a 15 minutos; a los 6 minutos sin mejoría ya es apropiado administrar una segunda dosis. No hay que esperar 20 minutos, los antihistamínicos no sustituyen a la epinefrina como tratamiento de la anafilaxia, y la infusión intravenosa continua se reserva para cuando la vía intramuscular repetida no es suficiente, no como reemplazo de la segunda dosis intramuscular.",
      "pearl": "Anafilaxia con síntomas persistentes o recurrentes: repetir la epinefrina intramuscular cada 5 a 15 minutos.",
      "trap": "Esperar más de 15 minutos para repetir la epinefrina, o saltar a antihistamínicos o a infusión intravenosa continua sin haber repetido antes la dosis intramuscular.",
      "cita": [
        {
          "donde": "Dribin TE, Sobolewski B, Campbell RL, et al.",
          "texto": "IM/IN epinephrine should be administered immediately and repeated every 5 to 15 minutes for persistent or recurrent symptoms."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "Correcta: con síntomas persistentes a los 6 minutos, corresponde repetir la epinefrina intramuscular; puede repetirse cada 5 a 15 minutos.",
        "No: no es necesario esperar 20 minutos; la epinefrina intramuscular puede repetirse ya desde los 5 minutos si persisten los síntomas.",
        "No: el antihistamínico no reemplaza a la epinefrina como tratamiento de la anafilaxia que no mejora con la primera dosis.",
        "No: la infusión intravenosa continua se considera cuando la vía intramuscular repetida no controla el cuadro, no en lugar de repetir la dosis intramuscular."
      ]
    },
    {
      "id": "mi-c189",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea papulopustular: elección de la terapia inicial",
      "difficulty": "residencia",
      "src": "ecp_rosacea25",
      "vignette": "Mujer de 38 años consulta por enrojecimiento facial persistente con <span class='hy'>pápulas y pústulas inflamatorias leves a moderadas en mejillas y mentón</span>, sin placas extensas ni lesiones resistentes a tratamiento previo. No hay cambios fimatosos ni compromiso ocular. ¿Cuál es la conducta inicial más apropiada?",
      "options": [
        "Terapia tópica (metronidazol, ácido azelaico o ivermectina), que es la primera línea en este fenotipo",
        "Doxiciclina oral en dosis subantimicrobiana desde el inicio, reservando los tópicos para si no responde",
        "Isotretinoína oral en dosis bajas como primera opción",
        "Luz pulsada intensa como primera línea, dejando los tópicos para después del procedimiento"
      ],
      "correct": 0,
      "whyCorrect": "En pápulas y pústulas inflamatorias leves a moderadas, la terapia tópica (metronidazol, ácido azelaico, ivermectina o peróxido de benzoílo encapsulado) es la primera línea. Los antibióticos orales tipo tetraciclina se reservan para cuando las lesiones son extensas o resistentes a la terapia tópica, y se usan en combinación con esta, no en lugar de ella desde el inicio. La isotretinoína oral y la luz pulsada intensa no son la primera línea en este fenotipo leve a moderado.",
      "pearl": "Pápulas y pústulas leves a moderadas de rosácea: terapia tópica primero (metronidazol, ácido azelaico o ivermectina); el antibiótico oral se reserva para enfermedad extensa o resistente, en combinación con el tópico.",
      "trap": "Saltar directo al antibiótico oral o a un procedimiento (láser) en una rosácea papulopustular leve a moderada, sin haber probado antes la terapia tópica.",
      "cita": [
        {
          "donde": "Volk K, Ulfers A, Yi RC, Feldman S, Taylor SL.",
          "texto": "For mild inflammatory papules and pustule phenotypes, topical medications – such as metronidazole, azelaic acid, ivermectin, or encapsulated benzoyl peroxide – are considered the first-line of rosacea treatment. When inflammatory lesions are widespread or resistant to topical treatment, oral tetracycline-class antibiotics like doxycycline or minocycline are often used in combination with topicals."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "Correcta: en este fenotipo leve a moderado, la terapia tópica es la primera línea de tratamiento.",
        "No: el antibiótico oral se reserva para lesiones extensas o resistentes a la terapia tópica, y se combina con esta, no la reemplaza desde el inicio.",
        "No: la isotretinoína oral no es la primera línea para pápulas y pústulas leves a moderadas de rosácea.",
        "No: los procedimientos con láser no son la primera línea en este fenotipo; además, no reemplazan a la terapia tópica inicial."
      ]
    },
    {
      "id": "mi-c190",
      "tipo": "diagnostico",
      "topic": "Reumatología · Autoanticuerpos: interpretación del título de ANA",
      "difficulty": "residencia",
      "src": "acr_eular_sle19",
      "vignette": "Mujer de 26 años consulta por fatiga y artralgias inespecíficas de 2 meses de evolución, sin rash, serositis, alteraciones hematológicas ni otros hallazgos clínicos sugestivos. Se solicitó un ANA que resultó positivo con <span class='hy'>título de 1:40</span>, sin otros autoanticuerpos ni alteraciones de complemento. ¿Cuál es la interpretación más apropiada de este resultado?",
      "options": [
        "Es diagnóstico de lupus eritematoso sistémico y debe iniciarse tratamiento",
        "Un ANA positivo a cualquier título descarta por completo el lupus",
        "No alcanza el umbral de entrada (≥1:80) y es frecuente en población sana",
        "Debe iniciarse hidroxicloroquina empírica mientras se completa el estudio"
      ],
      "correct": 2,
      "whyCorrect": "Los criterios de clasificación ACR/EULAR 2019 para lupus usan el ANA como criterio de entrada, exigiendo un título de al menos 1:80 en células HEp-2 (o una prueba equivalente); por debajo de ese umbral no se aplican los criterios aditivos. Además, un título de 1:40 es frecuente en personas sanas, lo que limita aún más su valor diagnóstico aislado.",
      "pearl": "El ANA es muy sensible pero poco específico: un título de 1:40 es común en población sana y no alcanza el umbral de entrada (≥1:80) de los criterios ACR/EULAR 2019.",
      "trap": "Tratar cualquier ANA positivo como diagnóstico de lupus (sobreinterpretación), o en el extremo opuesto, asumir que un ANA positivo a cualquier título descarta la enfermedad si es negativo.",
      "cita": [
        {
          "donde": "Aringer M, Costenbader K, Daikh D, et al., 2019 EULAR/ACR Classification Criteria for Systemic Lupus Erythematosus",
          "texto": "Entry criterion: Antinuclear antibodies (ANA) at a titer of ≥1:80 on HEp-2 cells or an equivalent positive test (ever). If absent, do not classify as SLE. If present, apply additive criteria."
        },
        {
          "donde": "Abbott A, Gilbert AL (UNC Division of Rheumatology, Allergy and Immunology), Decoding the ANA: A Guide to ANA Testing",
          "texto": "Up to 30% of healthy individuals have a positive ANA of 1:40 or greater."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: un ANA de 1:40 no alcanza el criterio de entrada de los criterios ACR/EULAR 2019.",
        "No: un ANA positivo a mayor título que 1:40 sí puede ser relevante; no todo título descarta lupus.",
        "Correcta: 1:40 no alcanza el umbral de entrada y es frecuente en población sana.",
        "No: no hay indicación de tratar sin cumplir siquiera el criterio de entrada diagnóstico."
      ]
    },
    {
      "id": "mi-c191",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea: eritema persistente sin lesiones inflamatorias",
      "difficulty": "residencia",
      "src": "ecp_rosacea25",
      "vignette": "Mujer de 44 años con rosácea de larga data consulta por enrojecimiento centrofacial persistente, sin pápulas ni pústulas. Ya evita los gatillos conocidos (sol, alcohol, bebidas calientes) y usa fotoprotector de amplio espectro, pero <span class='hy'>el eritema persiste y afecta su vida social</span>. ¿Cuál es el siguiente paso más apropiado?",
      "options": [
            "Doxiciclina oral en dosis antiinflamatoria",
            "Un vasoconstrictor tópico como brimonidina u oximetazolina",
            "Isotretinoína oral en dosis bajas",
            "Láser de colorante pulsado como primera opción, antes de probar algo tópico"
      ],
      "correct": 1,
      "whyCorrect": "Cuando las medidas no farmacológicas (evitar gatillos, fotoprotección, cuidado suave de la piel) no son suficientes para el eritema facial persistente, el siguiente paso es un vasoconstrictor tópico (brimonidina u oximetazolina), que produce alivio temporal del enrojecimiento. Los antibióticos orales y la isotretinoína se reservan para casos más severos, y el láser no es el primer paso tras fallar solo las medidas generales.",
      "pearl": "Eritema persistente que no mejora con medidas generales: el siguiente escalón es un vasoconstrictor tópico (brimonidina u oximetazolina), no un antibiótico oral ni el láser de entrada.",
      "trap": "Saltar directo a tratamiento oral o a un procedimiento con láser sin haber probado antes un vasoconstrictor tópico.",
      "cita": [
            {
                  "donde": "Volk K, Ulfers A, Yi RC, Feldman S, Taylor SL.",
                  "texto": "For persistent facial erythema and flushing, management typically begins with non-pharmacologic measures such as trigger avoidance, gentle skin care, and daily use of broad-spectrum sun protection. For moderate to severe patients, topical vasoconstrictors such as brimonidine or oxymetazoline may provide temporary relief."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: los antibióticos orales se reservan para casos más severos, no es el siguiente paso tras solo medidas generales.",
            "Correcta: el vasoconstrictor tópico es el siguiente escalón tras agotar las medidas no farmacológicas.",
            "No: la isotretinoína oral se reserva para casos refractarios a otros tratamientos, no es el segundo paso.",
            "No: el láser se usa para telangiectasias establecidas o casos más avanzados, no reemplaza probar antes un tópico."
      ]
    },
    {
      "id": "mi-c192",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea: flushing refractorio al manejo tópico",
      "difficulty": "residencia",
      "src": "ecp_rosacea25",
      "vignette": "Hombre de 50 años con rosácea eritematotelangiectásica continúa con episodios frecuentes de flushing facial a pesar de evitar gatillos y usar un vasoconstrictor tópico de forma adecuada. <span class='hy'>No tiene antecedentes de asma, bradicardia sinusal ni fenómeno de Raynaud</span>. ¿Cuál es una alternativa sistémica razonable para el flushing en este punto?",
      "options": [
            "Propranolol o carvedilol oral en dosis bajas",
            "Prednisolona oral en curso corto",
            "Doxiciclina 100 mg dos veces al día de forma indefinida",
            "Isotretinoína oral en dosis altas"
      ],
      "correct": 0,
      "whyCorrect": "Los betabloqueadores no selectivos (propranolol, el más usado, o carvedilol) se emplean como tratamiento fuera de etiqueta para el flushing y el eritema de la rosácea cuando las medidas tópicas no son suficientes. Los corticoides sistémicos no son tratamiento de la rosácea fuera de contextos excepcionales, el antibiótico oral indefinido no es la conducta estándar, y la isotretinoína en dosis altas no es la indicada para el flushing aislado.",
      "pearl": "Betabloqueadores no selectivos (propranolol es el más usado; también carvedilol) son una opción sistémica fuera de etiqueta para el flushing/eritema de rosácea refractario al tópico.",
      "trap": "Pensar que cualquier flushing refractario necesita escalar directo a un antibiótico oral o a isotretinoína, cuando los betabloqueadores son una alternativa específica para este síntoma.",
      "cita": [
            {
                  "donde": "Volk K, Ulfers A, Yi RC, Feldman S, Taylor SL.",
                  "texto": "Beta blockers are used as off-label rosacea treatment. The most commonly prescribed beta-blockers for rosacea are propranolol (10–40 mg once or twice daily), carvedilol (3.125–6.25 mg once or twice daily), and nadolol (20–40 mg once daily), with propranolol being the most frequently used."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "Correcta: los betabloqueadores no selectivos son una opción fuera de etiqueta reconocida para el flushing/eritema refractario.",
            "No: los corticoides sistémicos no son tratamiento estándar de la rosácea fuera de contextos excepcionales y pueden empeorarla.",
            "No: el antibiótico oral indefinido no es la conducta estándar ni la alternativa específica para el flushing.",
            "No: la isotretinoína en dosis altas no es la indicada para el flushing aislado sin otras lesiones."
      ]
    },
    {
      "id": "mi-c193",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea: telangiectasias ya establecidas",
      "difficulty": "residencia",
      "src": "cmq_rosacea24",
      "vignette": "Mujer de 58 años con rosácea eritematotelangiectásica de larga evolución tiene <span class='hy'>telangiectasias gruesas y bien establecidas en mejillas</span> que no han cambiado pese a meses de vasoconstrictor tópico y fotoprotección estricta. ¿Cuál es la terapia principal para reducir estas lesiones vasculares ya formadas?",
      "options": [
            "Aumentar la dosis del vasoconstrictor tópico",
            "Láser vascular (colorante pulsado) o luz pulsada intensa",
            "Doxiciclina oral en dosis antiinflamatoria",
            "Ácido azelaico tópico al 15%"
      ],
      "correct": 1,
      "whyCorrect": "Las telangiectasias ya establecidas no se resuelven con ningún tratamiento tópico u oral disponible; la terapia principal para reducirlas es la destrucción de los vasos dilatados con láser (colorante pulsado) o luz pulsada intensa, cuya energía lumínica es absorbida por la hemoglobina. Los vasoconstrictores, antibióticos y el ácido azelaico tratan el eritema o las lesiones inflamatorias, no las telangiectasias ya formadas.",
      "pearl": "Telangiectasias ya establecidas: ningún tópico ni oral las revierte. La terapia principal es el láser vascular o la luz pulsada intensa.",
      "trap": "Insistir en escalar el tratamiento tópico u oral para telangiectasias ya formadas, en vez de reconocer que necesitan terapia física con láser o luz pulsada.",
      "cita": [
            {
                  "donde": "Medina Vicent NA, Vega Memije ME, Arenas Guzmán R.",
                  "texto": "La disminución de las telangiectasias no se espera con ninguno de los tratamientos tópicos disponibles... La destrucción de los vasos dilatados con láser o luz pulsada intensa es la terapia principal para reducir las telangiectasias ya que la energía lumínica es absorbida por la hemoglobina."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: ningún tratamiento tópico disponible reduce las telangiectasias ya establecidas, por más que se aumente la dosis.",
            "Correcta: el láser vascular o la luz pulsada intensa son la terapia principal para las telangiectasias ya formadas.",
            "No: el antibiótico oral trata lesiones inflamatorias, no telangiectasias ya establecidas.",
            "No: el ácido azelaico actúa sobre el componente inflamatorio, no revierte telangiectasias ya formadas."
      ]
    },
    {
      "id": "mi-c194",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea papulopustular moderada-severa: escalar a sistémico",
      "difficulty": "residencia",
      "src": "cmq_rosacea24",
      "vignette": "Hombre de 41 años con rosácea papulopustular tiene <span class='hy'>más de 20 pápulas y pústulas confluentes</span> en mejillas y frente, con pobre respuesta a 8 semanas de monoterapia tópica con ivermectina. ¿Cuál es la conducta sistémica más apropiada en este punto?",
      "options": [
            "Isotretinoína oral en dosis altas como primera opción sistémica",
            "Prednisolona oral en curso corto",
            "Suspender todo tratamiento tópico y usar solo luz pulsada intensa",
            "Doxiciclina oral de liberación modificada 40 mg/día, combinada con el tópico"
      ],
      "correct": 3,
      "whyCorrect": "En rosácea papulopustular moderada-severa con pobre respuesta al tópico aislado, la combinación de doxiciclina oral de liberación modificada 40 mg/día con un tópico (ácido azelaico 15% o metronidazol 1%) es segura, eficaz y bien tolerada. La isotretinoína en dosis altas y los corticoides sistémicos no son la primera opción sistémica, y suspender el tópico en vez de combinarlo no está respaldado.",
      "pearl": "Papulopustular moderada-severa refractaria al tópico solo: doxiciclina 40 mg/día de liberación modificada + tópico, no suspenderlo.",
      "trap": "Pensar que escalar a sistémico significa reemplazar el tópico, cuando la evidencia respalda combinarlos, no suspenderlo.",
      "cita": [
            {
                  "donde": "Medina Vicent NA, Vega Memije ME, Arenas Guzmán R.",
                  "texto": "La combinación de doxiciclina oral de liberación modificada de 40 mg una vez al día y ácido azelaico al 15% o metronidazol al 1% en gel también es segura, eficaz y bien tolerada para la rosácea papulopustulosa."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: la isotretinoína en dosis altas no es la primera opción sistémica para este escenario.",
            "No: los corticoides sistémicos no son tratamiento estándar de la rosácea papulopustular.",
            "No: la evidencia respalda combinar el oral con el tópico, no suspender este último.",
            "Correcta: doxiciclina 40 mg/día de liberación modificada combinada con el tópico es segura y eficaz en este escenario."
      ]
    },
    {
      "id": "mi-c195",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea refractaria a doxiciclina más tópico",
      "difficulty": "residencia",
      "src": "ecp_rosacea25",
      "vignette": "Paciente de 44 años con rosácea papulopustular severa completó un curso adecuado de doxiciclina oral combinada con tópico, con <span class='hy'>mejoría mínima de las lesiones</span> y sin contraindicaciones para retinoides. ¿Cuál es la siguiente opción sistémica razonable?",
      "options": [
            "Repetir el mismo curso de doxiciclina por más tiempo",
            "Isotretinoína oral en dosis bajas",
            "Prednisolona oral en curso corto",
            "Suspender todo tratamiento y reevaluar en 6 meses"
      ],
      "correct": 1,
      "whyCorrect": "La isotretinoína oral se ha usado de forma efectiva en rosácea refractaria a otros tratamientos; en un ensayo clínico, pacientes tratados con isotretinoína 0,3 mg/kg tuvieron una reducción del 90% en el conteo de lesiones a las 12 semanas. Repetir el mismo antibiótico sin cambios, usar corticoides sistémicos o suspender todo no están respaldados en este escenario de falla terapéutica.",
      "pearl": "Rosácea papulopustular refractaria a doxiciclina + tópico: la isotretinoína oral en dosis bajas (en torno a 0,3 mg/kg) es una opción con buena respuesta documentada.",
      "trap": "Insistir en repetir el mismo esquema que ya falló, en vez de reconocer que hay una opción sistémica de segunda línea con evidencia a favor.",
      "cita": [
            {
                  "donde": "Volk K, Ulfers A, Yi RC, Feldman S, Taylor SL.",
                  "texto": "Patients treated with isotretinoin 0.3 mg/kg had 90% reduction in lesion count, declining from a median of 20 to 2 at the end of the 12-week period."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: repetir el mismo esquema que ya falló no es la conducta ante una rosácea refractaria.",
            "Correcta: la isotretinoína oral en dosis bajas tiene evidencia de buena respuesta en este escenario.",
            "No: los corticoides sistémicos no son tratamiento estándar de la rosácea refractaria.",
            "No: suspender todo tratamiento sin ofrecer una alternativa no está respaldado ante lesiones activas."
      ]
    },
    {
      "id": "mi-c196",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea: interacción entre tetraciclinas e isotretinoína",
      "difficulty": "residencia",
      "src": "ecp_rosacea25",
      "vignette": "Un paciente con rosácea papulopustular refractaria va a iniciar isotretinoína oral. Actualmente continúa tomando doxiciclina que le formuló otro médico. <span class='hy'>Antes de iniciar la isotretinoína</span>, ¿cuál es la conducta correcta respecto al antibiótico?",
      "options": [
            "Suspender la doxiciclina antes de iniciar la isotretinoína",
            "Continuar ambos medicamentos juntos sin problema",
            "Aumentar la dosis de doxiciclina para potenciar el efecto antiinflamatorio",
            "Solo reducir la dosis de doxiciclina a la mitad mientras se mantiene la isotretinoína"
      ],
      "correct": 0,
      "whyCorrect": "La isotretinoína está contraindicada en pacientes que toman antibióticos de la familia de las tetraciclinas (como la doxiciclina) por el riesgo aumentado de hipertensión intracraneal idiopática (pseudotumor cerebri). Por eso, antes de iniciar isotretinoína siempre debe suspenderse la tetraciclina, nunca combinarlas ni solo reducir la dosis.",
      "pearl": "Isotretinoína + tetraciclina (doxiciclina/minociclina) = contraindicado por riesgo de pseudotumor cerebri. Siempre suspender la tetraciclina antes de iniciar isotretinoína.",
      "trap": "Asumir que combinar o solo bajar la dosis del antibiótico es seguro, cuando la combinación con isotretinoína está contraindicada por el riesgo de hipertensión intracraneal.",
      "cita": [
            {
                  "donde": "Volk K, Ulfers A, Yi RC, Feldman S, Taylor SL.",
                  "texto": "This medication is contraindicated in patients taking tetracycline antibiotics due to increased risk of pseudotumor cerebri."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "Correcta: la combinación está contraindicada por riesgo de pseudotumor cerebri; se debe suspender la tetraciclina antes.",
            "No: combinar ambos aumenta el riesgo de hipertensión intracraneal, no es seguro.",
            "No: aumentar la dosis del antibiótico no resuelve la contraindicación con la isotretinoína.",
            "No: solo reducir la dosis no elimina el riesgo descrito de esta combinación; debe suspenderse."
      ]
    },
    {
      "id": "mi-c197",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea papulopustular: mantenimiento tras la inducción",
      "difficulty": "residencia",
      "src": "cmq_rosacea24",
      "vignette": "Paciente con rosácea papulopustular de moderada a grave completó 12 semanas de doxiciclina oral combinada con ácido azelaico tópico al 15%, con excelente respuesta. <span class='hy'>¿Cuál es la conducta de mantenimiento a largo plazo</span> más adecuada a partir de ahora?",
      "options": [
            "Continuar la doxiciclina oral de forma indefinida junto con el ácido azelaico",
            "Suspender todo tratamiento, ya que la mejoría indica remisión definitiva",
            "Aumentar la dosis de doxiciclina para prevenir recaídas",
            "Suspender la doxiciclina oral y continuar solo con ácido azelaico tópico, al menos otras 24 semanas"
      ],
      "correct": 3,
      "whyCorrect": "Tras una inducción exitosa con doxiciclina oral combinada con ácido azelaico tópico, se ha observado buen resultado a largo plazo suspendiendo el antibiótico oral y continuando solo con el ácido azelaico tópico como mantenimiento durante un periodo prolongado. La rosácea es crónica y recae con frecuencia, por lo que mantener el antibiótico de forma indefinida o suspender todo tratamiento no son las conductas respaldadas.",
      "pearl": "Tras inducir la remisión con oral + tópico, el mantenimiento a largo plazo se hace con el tópico solo (no con el antibiótico oral indefinido, ni suspendiendo todo).",
      "trap": "Pensar que una buena respuesta inicial significa remisión definitiva que permite suspender todo, o que hay que mantener el antibiótico oral para siempre.",
      "cita": [
            {
                  "donde": "Medina Vicent NA, Vega Memije ME, Arenas Guzmán R.",
                  "texto": "Se han observado excelentes resultados a largo plazo para rosácea papulopustular de moderada a grave después del tratamiento con doxiciclina dos veces al día (100 mg/día) en combinación con gel de ácido azelaico al 15% administrado durante 12 semanas, seguido de la terapia de mantenimiento con gel de ácido azelaico durante otras 24 semanas."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: mantener el antibiótico oral de forma indefinida no es la conducta de mantenimiento respaldada.",
            "No: la rosácea es crónica y recae con frecuencia; suspender todo no está respaldado tras una buena respuesta inicial.",
            "No: aumentar la dosis del antibiótico no es la conducta de mantenimiento tras lograr la remisión.",
            "Correcta: el mantenimiento a largo plazo se hace suspendiendo el oral y continuando el tópico por un periodo prolongado."
      ]
    },
    {
      "id": "mi-c198",
      "tipo": "conducta",
      "topic": "Dermatología · Rinofima incipiente vs. fibroso maduro",
      "difficulty": "residencia",
      "src": "cmq_rosacea24",
      "vignette": "Hombre de 52 años con rosácea de larga data nota engrosamiento progresivo de la punta nasal con <span class='hy'>poros dilatados e hipertrofia de glándulas sebáceas, sin fibrosis establecida aún</span>. ¿Cuál es el manejo más apropiado en esta etapa?",
      "options": [
            "Manejo quirúrgico inmediato (escisión tangencial)",
            "Higiene palpebral y lágrimas artificiales",
            "Isotretinoína oral en dosis bajas",
            "Luz pulsada intensa como único tratamiento"
      ],
      "correct": 2,
      "whyCorrect": "En el rinofima leve o incipiente (hipertrofia sebácea sin fibrosis establecida), la isotretinoína oral puede responder porque disminuye el tamaño de las glándulas sebáceas; el manejo quirúrgico se reserva para los casos más severos y fibróticos. La higiene palpebral no corresponde a esta condición (es para rosácea ocular) y la luz pulsada no es el tratamiento principal del rinofima.",
      "pearl": "Rinofima leve/incipiente, sin fibrosis todavía: puede responder a isotretinoína oral (reduce el tamaño de las glándulas sebáceas); la cirugía se reserva para casos más severos.",
      "trap": "Saltar directo a cirugía en un rinofima todavía incipiente, cuando en esa etapa puede responder a tratamiento médico.",
      "cita": [
            {
                  "donde": "Medina Vicent NA, Vega Memije ME, Arenas Guzmán R.",
                  "texto": "El rinofima leve puede responder a la terapia sistémica con isotretinoína ya que disminuye el tamaño de las glándulas sebáceas, para casos más severos se requiere manejo quirúrgico."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: la cirugía se reserva para los casos más severos y fibróticos, no para el rinofima todavía incipiente.",
            "No: la higiene palpebral corresponde al manejo de la rosácea ocular, no del rinofima.",
            "Correcta: en el rinofima leve sin fibrosis, la isotretinoína oral puede responder al reducir el tamaño de las glándulas sebáceas.",
            "No: la luz pulsada intensa no es el tratamiento principal del rinofima."
      ]
    },
    {
      "id": "mi-c199",
      "tipo": "conducta",
      "topic": "Dermatología · Rinofima fibroso avanzado",
      "difficulty": "residencia",
      "src": "cmq_rosacea24",
      "vignette": "Hombre de 66 años consulta por deformidad nasal de varios años de evolución: nariz bulbosa con <span class='hy'>tejido firme y fibroso, poros muy dilatados</span>, que no ha cambiado con ningún tratamiento tópico ni oral que le han formulado. ¿Cuál es el manejo más apropiado en este punto?",
      "options": [
            "Isotretinoína oral en dosis altas, ya que a mayor dosis se espera mayor reducción del volumen glandular",
            "Doxiciclina oral de forma indefinida",
            "Manejo quirúrgico, como escisión tangencial con bisturí",
            "Vasoconstrictor tópico (brimonidina) para reducir el volumen nasal"
      ],
      "correct": 2,
      "whyCorrect": "El rinofima fibroso ya establecido no responde a tratamiento médico (tópico ni oral), porque el cambio es estructural. El manejo apropiado es quirúrgico, como la escisión tangencial con bisturí bajo anestesia local o general, que ha dado resultados satisfactorios. La isotretinoína, la doxiciclina indefinida y el vasoconstrictor tópico no revierten la fibrosis ya establecida.",
      "pearl": "Rinofima fibroso avanzado: no responde a fármacos. El manejo es quirúrgico (escisión tangencial u otras técnicas ablativas).",
      "trap": "Insistir en tratamiento médico prolongado para un rinofima ya fibroso y establecido, en vez de reconocer que necesita manejo quirúrgico.",
      "cita": [
            {
                  "donde": "Medina Vicent NA, Vega Memije ME, Arenas Guzmán R.",
                  "texto": "Para casos más severos se requiere manejo quirúrgico. Normalmente se realizan escisiones tangenciales con bisturí bajo anestesia local o general, las cuales han dado resultados satisfactorios."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: el rinofima fibroso ya establecido no responde a tratamiento médico, por más que se aumente la dosis.",
            "No: la doxiciclina indefinida no revierte la fibrosis ya establecida del rinofima.",
            "Correcta: el manejo del rinofima fibroso avanzado es quirúrgico, como la escisión tangencial.",
            "No: el vasoconstrictor tópico actúa sobre el eritema, no sobre el tejido fibroso ya formado."
      ]
    },
    {
      "id": "mi-c200",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea ocular leve",
      "difficulty": "residencia",
      "src": "ecp_rosacea25",
      "vignette": "Mujer de 47 años con rosácea facial refiere sensación de ojo seco, ardor leve y costras matutinas en la base de las pestañas, <span class='hy'>sin dolor ocular ni disminución de la agudeza visual</span>. ¿Cuál es el manejo inicial más apropiado?",
      "options": [
            "Higiene palpebral (compresas tibias) y lágrimas artificiales sin preservantes",
            "Doxiciclina oral sistémica de entrada",
            "Remisión urgente a oftalmología por sospecha de compromiso corneal",
            "Corticoide tópico ocular de baja potencia"
      ],
      "correct": 0,
      "whyCorrect": "En la rosácea ocular con síntomas leves (ojo seco, ardor, costras), el manejo inicial es la higiene palpebral y las lágrimas artificiales sin preservantes; no hay datos de alarma que justifiquen un sistémico de entrada, una remisión urgente o un corticoide tópico ocular, que no es de primera línea en este contexto.",
      "pearl": "Rosácea ocular con síntomas leves (ojo seco, ardor, costras, sin dolor ni baja de visión): higiene palpebral + lágrimas sin preservantes, antes de pensar en sistémico.",
      "trap": "Escalar de entrada a tratamiento sistémico o a remisión urgente en un cuadro ocular leve sin datos de alarma.",
      "cita": [
            {
                  "donde": "Volk K, Ulfers A, Yi RC, Feldman S, Taylor SL.",
                  "texto": "Ocular rosacea has symptoms of red, dry, gritty, or burning eyes, and initial management includes eyelid hygiene measures and preservative-free artificial tears."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "Correcta: el manejo inicial de la rosácea ocular leve es la higiene palpebral y las lágrimas sin preservantes.",
            "No: no hay datos de alarma que justifiquen iniciar un sistémico de entrada en un cuadro ocular leve.",
            "No: no hay datos de compromiso corneal en este cuadro (sin dolor ni baja de agudeza visual) que justifiquen remisión urgente.",
            "No: el corticoide tópico ocular no es de primera línea para la rosácea ocular leve."
      ]
    },
    {
      "id": "mi-c201",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea ocular moderada-severa o refractaria",
      "difficulty": "residencia",
      "src": "ecp_rosacea25",
      "vignette": "Hombre de 52 años con rosácea ocular lleva semanas con higiene palpebral estricta y lágrimas sin preservantes, pero <span class='hy'>persiste con inflamación ocular significativa</span>. ¿Cuál es la conducta más apropiada en este punto?",
      "options": [
            "Continuar solo con medidas locales, ampliando la frecuencia de la higiene palpebral",
            "Tetraciclina sistémica y valoración por oftalmología",
            "Corticoide tópico ocular de alta potencia de forma prolongada",
            "Suspender toda medida y reevaluar en 6 meses"
      ],
      "correct": 1,
      "whyCorrect": "Cuando los síntomas oculares son más severos o persistentes pese a las medidas locales, los antibióticos tópicos o las tetraciclinas sistémicas suelen ser beneficiosos, y la referencia a oftalmología es aconsejable cuando los síntomas son significativos o empeoran, porque el compromiso ocular puede afectar la visión. Continuar solo con medidas locales, el corticoide tópico prolongado o suspender todo no son conductas respaldadas ante inflamación persistente.",
      "pearl": "Rosácea ocular que no mejora con medidas locales: tetraciclina sistémica + valoración por oftalmología, porque el compromiso ocular puede afectar la visión.",
      "trap": "Insistir solo en medidas locales cuando la inflamación ocular ya es persistente o significativa, retrasando el sistémico y la valoración oftalmológica.",
      "cita": [
            {
                  "donde": "Volk K, Ulfers A, Yi RC, Feldman S, Taylor SL.",
                  "texto": "For more severe symptoms or persistent inflammation, topical antibiotics or systemic tetracyclines are often beneficial. Because ocular involvement can affect vision and lead to complications, referral to an ophthalmologist is advisable when symptoms are significant or worsening."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: las medidas locales no son suficientes cuando la inflamación ocular ya es persistente o significativa.",
            "Correcta: ante síntomas oculares persistentes o significativos, se recomienda tetraciclina sistémica y valoración por oftalmología.",
            "No: el corticoide tópico ocular prolongado no es la conducta recomendada para la rosácea ocular.",
            "No: suspender todo seguimiento no está respaldado cuando hay inflamación ocular persistente, que puede afectar la visión."
      ]
    },
    {
      "id": "mi-c202",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea ocular: banderas rojas de compromiso corneal",
      "difficulty": "residencia",
      "src": "cmq_rosacea24",
      "vignette": "Paciente con rosácea ocular conocida consulta a urgencias por <span class='hy'>dolor ocular intenso, fotofobia marcada y disminución súbita de la agudeza visual</span>. ¿Cuál es la conducta más apropiada?",
      "options": [
            "Iniciar lágrimas artificiales y citar a control ambulatorio en una semana",
            "Iniciar doxiciclina oral y reevaluar en el servicio de dermatología",
            "Aumentar la frecuencia de la higiene palpebral en casa",
            "Remisión urgente a oftalmología"
      ],
      "correct": 3,
      "whyCorrect": "El dolor ocular intenso, la fotofobia marcada y la disminución súbita de la agudeza visual son datos de alarma de posible compromiso corneal en la rosácea ocular, que si no se trata adecuadamente puede llegar a causar ceguera. Ante estos signos, la conducta es la remisión urgente a oftalmología, no un manejo ambulatorio diferido ni medidas puramente locales.",
      "pearl": "Dolor ocular intenso + fotofobia + baja súbita de visión en rosácea ocular: remisión urgente a oftalmología, porque sin tratamiento adecuado puede llegar a causar ceguera.",
      "trap": "Manejar como un brote ocular leve más (solo lágrimas o higiene palpebral) un cuadro con signos de alarma que exige evaluación oftalmológica urgente.",
      "cita": [
            {
                  "donde": "Medina Vicent NA, Vega Memije ME, Arenas Guzmán R.",
                  "texto": "Si no se trata adecuadamente, la rosácea ocular puede llegar a causar ceguera."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: un manejo ambulatorio diferido no es apropiado ante signos de alarma de posible compromiso corneal.",
            "No: la doxiciclina oral sola, sin remisión urgente, no es suficiente ante estos signos de alarma.",
            "No: la higiene palpebral por sí sola no es suficiente ante signos de alarma de compromiso corneal.",
            "Correcta: los signos de alarma obligan a la remisión urgente a oftalmología, por el riesgo de ceguera."
      ]
    },
    {
      "id": "mi-c203",
      "tipo": "diagnostico",
      "topic": "Dermatología · Rosácea papulopustular vs. acné vulgar",
      "difficulty": "residencia",
      "src": "cmq_rosacea24",
      "vignette": "Mujer de 37 años consulta por lesiones faciales inflamatorias que le han manejado como «acné del adulto» sin mejoría. Al examen hay pápulas y pústulas en mejillas, <span class='hy'>sin ningún comedón</span>, y no hay lesiones en el tronco. ¿Cuál de los siguientes hallazgos distingue mejor esta presentación del acné vulgar?",
      "options": [
            "La edad de inicio en la adultez, más tardía que la del acné",
            "La presencia de dolor facial intenso",
            "La localización exclusiva en el mentón",
            "La ausencia de respuesta a cualquier tratamiento tópico"
      ],
      "correct": 0,
      "whyCorrect": "El acné vulgar típicamente empieza a una edad más temprana, tiene comedones y suele afectar también el tronco; la ausencia de comedones y el inicio en la edad adulta, como en este caso, orientan hacia rosácea papulopustular en lugar de acné vulgar. El dolor facial intenso y la localización exclusiva en el mentón no son los hallazgos distintivos entre ambas entidades, y la falta de respuesta a cualquier tópico tampoco es un criterio diferencial.",
      "pearl": "Rosácea papulopustular vs. acné vulgar: el acné empieza a una edad más temprana, tiene comedones y afecta el tronco; la rosácea no tiene comedones y aparece más tarde.",
      "trap": "Buscar un hallazgo llamativo (dolor, localización) como diferencial, cuando lo clásico es la edad de inicio y la ausencia de comedones.",
      "cita": [
            {
                  "donde": "Medina Vicent NA, Vega Memije ME, Arenas Guzmán R. — Tabla 4, diagnóstico diferencial de rosácea papulopustulosa",
                  "texto": "Acné vulgar • Empieza a una edad más temprana • Hay comedones • Afecta el tronco"
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "Correcta: el acné vulgar empieza a una edad más temprana que la rosácea papulopustular, que suele aparecer en la edad adulta.",
            "No: el dolor facial intenso no es el hallazgo distintivo clásico entre rosácea papulopustular y acné vulgar.",
            "No: la localización exclusiva en el mentón no es el criterio diferencial descrito entre ambas entidades.",
            "No: la falta de respuesta a cualquier tópico no es un criterio diferencial entre rosácea y acné."
      ]
    },
    {
      "id": "mi-c204",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea pediátrica: elección del antibiótico sistémico",
      "difficulty": "residencia",
      "src": "cmq_rosacea24",
      "vignette": "Niño de 6 años con rosácea facial moderada que no ha respondido a higiene y tratamiento tópico requiere un antibiótico oral. <span class='hy'>Tiene 6 años de edad</span>. ¿Cuál es la elección más apropiada?",
      "options": [
            "Doxiciclina oral en dosis bajas",
            "Minociclina oral",
            "Eritromicina oral, en lugar de una tetraciclina",
            "Cualquier tetraciclina, ajustando solo la dosis por peso"
      ],
      "correct": 2,
      "whyCorrect": "El tratamiento de la rosácea en niños es similar al de los adultos, pero se prefiere la eritromicina en lugar de las tetraciclinas (doxiciclina, minociclina), ya que estas últimas están contraindicadas en niños menores de ocho años. Por eso, en este niño de 6 años, ni la doxiciclina, ni la minociclina, ni ninguna tetraciclina ajustada por peso son apropiadas.",
      "pearl": "Rosácea en menores de 8 años: evitar tetraciclinas (doxiciclina, minociclina); se prefiere la eritromicina oral.",
      "trap": "Pensar que basta con ajustar la dosis de una tetraciclina por peso para usarla en un niño pequeño, cuando está contraindicada por la edad, no por la dosis.",
      "cita": [
            {
                  "donde": "Medina Vicent NA, Vega Memije ME, Arenas Guzmán R.",
                  "texto": "El tratamiento para la rosácea en los niños es similar al de los adultos, pero se prefiere la eritromicina en lugar de las tetraciclinas, ya que estas últimas están contraindicadas en niños menores de ocho años."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: la doxiciclina es una tetraciclina, contraindicada en menores de 8 años.",
            "No: la minociclina también es una tetraciclina, contraindicada en menores de 8 años.",
            "Correcta: se prefiere la eritromicina en lugar de las tetraciclinas en niños menores de 8 años.",
            "No: ninguna tetraciclina es apropiada en este niño; la contraindicación es por la edad, no por la dosis."
      ]
    },
    {
      "id": "mi-c205",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea fulminans (pioderma facial)",
      "difficulty": "residencia",
      "src": "git_rosfulm16",
      "vignette": "Mujer joven consulta por aparición súbita, en pocos días, de nódulos faciales grandes y confluentes con pústulas, sin comedones ni signos sistémicos. <span class='hy'>El cuadro inició hace pocos días, sin antecedente de acné previo</span>. ¿Cuál es el manejo recomendado?",
      "options": [
            "Isotretinoína oral asociada a un curso corto de corticoide sistémico y tópico",
            "Doxiciclina oral como monoterapia prolongada",
            "Corticoide tópico de alta potencia en monoterapia",
            "Observación expectante, ya que remite espontáneamente sin tratamiento"
      ],
      "correct": 0,
      "whyCorrect": "La rosácea fulminans (antes llamada pioderma facial) es una forma aguda y dramática de rosácea, de inicio súbito en mujeres jóvenes, sin comedones y sin síntomas sistémicos. El tratamiento recomendado es isotretinoína oral asociada a un curso corto de corticoide sistémico y tópico.",
      "pearl": "Rosácea fulminans: nódulos faciales súbitos sin comedones en mujer joven → isotretinoína oral + curso corto de corticoide sistémico y tópico.",
      "trap": "Pensar que, por tratarse de una erupción pustulosa aguda, un corticoide tópico solo o la doxiciclina en monoterapia bastan, sin la isotretinoína que es la base del manejo recomendado.",
      "cita": [
            {
                  "donde": "Mantovani L, Zauli S, Virgili A, Bettoli V.",
                  "texto": "Oral isotretinoin associated with a short course of systemic and topical corticosteroids represent the recommended treatment."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "Correcta: la isotretinoína oral con un curso corto de corticoide sistémico y tópico es el manejo recomendado en rosácea fulminans.",
            "No: la doxiciclina en monoterapia prolongada no es el manejo recomendado para este cuadro agudo.",
            "No: el corticoide tópico solo, sin isotretinoína, no es el manejo recomendado.",
            "No: la rosácea fulminans requiere tratamiento activo; la observación expectante no es la conducta recomendada."
      ]
    },
    {
      "id": "mi-c206",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea en el embarazo",
      "difficulty": "residencia",
      "src": "doj_rosembz21",
      "vignette": "Gestante con rosácea papulopustular leve-moderada requiere tratamiento tópico. <span class='hy'>Está embarazada actualmente</span>. Entre ivermectina tópica y metronidazol tópico, ¿cuál es la opción más apropiada?",
      "options": [
            "Ivermectina tópica, por ser más eficaz que el metronidazol tópico",
            "Ninguna de las dos, ya que ambas están formalmente contraindicadas en el embarazo",
            "Isotretinoína oral en dosis bajas, por su perfil de seguridad",
            "Metronidazol tópico, dado el perfil de seguridad más favorable en el embarazo"
      ],
      "correct": 3,
      "whyCorrect": "Aunque la ivermectina tópica es más eficaz que el metronidazol tópico para la rosácea, tiene una categoría de embarazo más preocupante. El metronidazol tópico tiene un perfil de seguridad más favorable para su uso durante la gestación.",
      "pearl": "Rosácea en el embarazo: entre ivermectina y metronidazol tópicos, se prefiere el metronidazol por su categoría de embarazo más favorable, aunque sea menos eficaz.",
      "trap": "Asumir que la opción tópica más eficaz en general (ivermectina) es también la más apropiada en el embarazo, ignorando su categoría de embarazo más preocupante.",
      "cita": [
            {
                  "donde": "Gomolin T, Cline A, Pereira F.",
                  "texto": "Topical ivermectin was more effective than metronidazole, but has a more concerning pregnancy category."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: la ivermectina tópica, pese a ser más eficaz, tiene una categoría de embarazo más preocupante.",
            "No: el metronidazol tópico sí es una opción con perfil de seguridad más favorable en el embarazo.",
            "No: la isotretinoína oral está contraindicada en el embarazo por teratogenicidad.",
            "Correcta: el metronidazol tópico tiene un perfil de seguridad más favorable que la ivermectina tópica durante la gestación."
      ]
    },
    {
      "id": "mi-c207",
      "tipo": "conducta",
      "topic": "Dermatología · Eritema de rebote con brimonidina tópica",
      "difficulty": "residencia",
      "src": "doj_rosbrim15",
      "vignette": "Mujer con rosácea eritematotelangiectásica inicia brimonidina tópica con buena respuesta inicial, pero refiere que, varias horas después de cada aplicación, el eritema facial empeora progresivamente respecto a su estado basal, mejorando solo con una nueva aplicación. <span class='hy'>El empeoramiento ocurre horas después de cada aplicación, no con la primera dosis</span>. ¿Cuál es la conducta más apropiada?",
      "options": [
            "Reconocer un eritema de rebote asociado a la brimonidina y suspenderla",
            "Aumentar la frecuencia de aplicación de la brimonidina para sostener el efecto",
            "Duplicar la concentración de la brimonidina tópica",
            "Interpretar el empeoramiento como progresión natural de la rosácea, sin relación con el fármaco"
      ],
      "correct": 0,
      "whyCorrect": "El patrón descrito —empeoramiento progresivo del eritema basal horas después de cada aplicación, que mejora solo con una nueva dosis— corresponde a un eritema de rebote asociado al uso tópico de brimonidina, un efecto adverso reportado y potencialmente angustiante para el paciente. La conducta apropiada es reconocerlo y suspender el medicamento.",
      "pearl": "Brimonidina tópica: un eritema que empeora horas después de cada aplicación y mejora con una nueva dosis sugiere eritema de rebote, no progresión de la rosácea.",
      "trap": "Atribuir el empeoramiento a la evolución natural de la rosácea o intentar sostener el efecto aumentando la dosis o la frecuencia, en lugar de reconocer el patrón de rebote y suspender el fármaco.",
      "cita": [
            {
                  "donde": "Werner K, Kobayashi TT.",
                  "texto": "Rebound erythema secondary to use of topical brimonidine in the setting of rosacea is an important, possibly significantly distressing potential side effect."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "Correcta: el patrón descrito corresponde a eritema de rebote por brimonidina tópica; la conducta apropiada es suspenderla.",
            "No: aumentar la frecuencia de aplicación perpetúa el ciclo de rebote en lugar de resolverlo.",
            "No: duplicar la concentración no está descrito como manejo y no resuelve el rebote.",
            "No: el patrón horario descrito, ligado a cada aplicación, no corresponde a progresión espontánea de la enfermedad."
      ]
    },
    {
      "id": "mi-c208",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea inducida por corticoide refractaria",
      "difficulty": "residencia",
      "src": "ccid_rostofa22",
      "vignette": "Paciente con rosácea inducida por el uso prolongado de corticoide tópico facial no mejora pese al tratamiento convencional tras suspender el corticoide. <span class='hy'>No ha respondido al tratamiento convencional</span>. ¿Cuál de las siguientes opciones ha mostrado buena respuesta clínica en este escenario?",
      "options": [
            "Reiniciar el mismo corticoide tópico a menor potencia",
            "Un inhibidor de JAK como el tofacitinib",
            "Retinoide tópico en altas concentraciones",
            "Benzoilperóxido tópico en monoterapia"
      ],
      "correct": 1,
      "whyCorrect": "En un caso de rosácea inducida por corticoide refractaria al tratamiento convencional, el inhibidor de JAK tofacitinib ha mostrado buena eficacia clínica, por lo que se plantea como una alternativa prometedora para pacientes que no responden a la terapia convencional.",
      "pearl": "Rosácea inducida por corticoide refractaria al manejo convencional: el tofacitinib (inhibidor de JAK) es una alternativa con buena respuesta descrita.",
      "trap": "Reiniciar el corticoide tópico que causó el cuadro, aunque sea a menor potencia, perpetúa la rosácea inducida por esteroide en lugar de tratarla.",
      "cita": [
            {
                  "donde": "Li T, Wang H, Wang C, Hao P.",
                  "texto": "JAK inhibitor tofacitinib may be a promising agent for the treatment with steroid-induced rosacea, especially for patients who have failed to conventional therapy."
            }
      ],
      "verificado": "2026-12-15",
      "porOpcion": [
            "No: reiniciar el corticoide tópico, aunque a menor potencia, perpetúa la causa del cuadro.",
            "Correcta: el tofacitinib, un inhibidor de JAK, ha mostrado buena respuesta en rosácea inducida por corticoide refractaria.",
            "No: el retinoide tópico en altas concentraciones no está descrito como manejo de este escenario refractario.",
            "No: el benzoilperóxido en monoterapia no está descrito como manejo de este escenario refractario."
      ]
    },
    {
      "id": "mi-c209",
      "tipo": "conducta",
      "topic": "Neumología · NAC: factores de riesgo para Pseudomonas y SAMR",
      "difficulty": "dificil",
      "src": "acin_nac26",
      "vignette": "Hombre de 68 años con EPOC grave y <span class='hy'>bronquiectasias bilaterales</span>, quien recibió antibiótico intravenoso en una hospitalización hace <span class='hy'>6 semanas</span>, ingresa por fiebre, esputo purulento en aumento e infiltrado nuevo en lóbulo medio. CURB-65: 2, SpO2 86 %, sin criterios de UCI ni cavitaciones. ¿Conducta empírica y seguimiento a las 48-72 horas?",
      "options": [
        "Piperacilina-tazobactam o cefepime con cultivo/PCR y desescalamiento a 48-72 h si son negativos",
        "Ceftriaxona sola, por no estar en UCI, escalando únicamente si hay deterioro clínico franco",
        "Vancomicina más metronidazol intravenosos solo por la hospitalización reciente, sin otro factor de riesgo",
        "Ertapenem más linezolid de entrada para cubrir Pseudomonas y SAMR simultáneamente"
      ],
      "correct": 0,
      "whyCorrect": "Las bronquiectasias, la enfermedad pulmonar estructural grave y la hospitalización con antibiótico intravenoso en los últimos 90 días son factores de riesgo reconocidos para Pseudomonas aeruginosa. La guía recomienda cobertura empírica con cefepime o piperacilina-tazobactam, tomar cultivo o PCR y desescalar si son negativos a las 48-72 horas.",
      "pearl": "No dar cobertura empírica para SAMR o Pseudomonas sin factores de riesgo: el sobretratamiento se asocia a más daño renal y mayor mortalidad ajustada.",
      "trap": "Elegir vancomicina o un carbapenémico «por la hospitalización reciente» sin revisar los factores de riesgo específicos para cada germen.",
      "cita": [
        {
          "donde": "Recomendación 14.3-14.4",
          "texto": "Recomendamos iniciar cobertura empírica para P. aeruginosa en pacientes adultos con diagnóstico de NAC moderada o grave que presenten: Aislamiento respiratorio previo de P. aeruginosa. Factores de riesgo clínicos. Recomendamos iniciar tratamiento con cefepime o piperacilina-tazobactam, según disponibilidad y perfil clínico, realizar cultivo o PCR para confirmar o descartar la necesidad de continuar la terapia."
        },
        {
          "donde": "Factores de riesgo identificados para Pseudomonas aeruginosa",
          "texto": "Hospitalización en los últimos 90 días. Uso reciente de antimicrobianos. Alimentación por sonda. Enfermedades pulmonares estructurales (enfermedad pulmonar obstructiva crónica grave, bronquiectasias). Antecedente de infección por el microorganismo. Empiema."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "Correcta: cefepime o piperacilina-tazobactam cubren Pseudomonas; cultivo/PCR permiten desescalar a las 48-72 h si son negativos.",
        "No: no cubre Pseudomonas pese a los factores de riesgo presentes (bronquiectasias, EPOC grave, antibiótico IV reciente).",
        "No: vancomicina más metronidazol no cubre Pseudomonas y agrega cobertura anaerobia innecesaria.",
        "No: sobretratamiento; cubre Pseudomonas y SAMR a la vez sin evidencia de SAMR en este caso."
      ]
    },
    {
      "id": "mi-c210",
      "tipo": "conducta",
      "topic": "Neumología · NAC por aspiración: cobertura anaerobia",
      "difficulty": "residencia",
      "src": "acin_nac26",
      "vignette": "Hombre de 79 años con secuelas de ACV y disfagia orofaríngea presenta broncoaspiración presenciada; 36 horas después tiene fiebre y consolidación en el segmento posterior del lóbulo superior derecho, <span class='hy'>sin derrame, niveles hidroaéreos ni cavitaciones</span>. CURB-65: 2, estable. ¿Debe añadirse cobertura anaerobia?",
      "options": [
        "Sí: agregar metronidazol o clindamicina de rutina a todo paciente con sospecha de aspiración, incluso sin cavitación ni absceso",
        "No de rutina; esquema estándar de NAC hospitalizada, reservando cobertura anaerobia dirigida solo si hay absceso, neumonía necrosante cavitada o empiema",
        "Sí, pero solo con moxifloxacino más metronidazol durante 14 días por el riesgo de absceso pulmonar tardío",
        "No dar ningún antibiótico durante 72 horas, asumiendo que se trata únicamente de neumonitis química por aspiración"
      ],
      "correct": 1,
      "whyCorrect": "La guía recomienda no añadir cobertura anaerobia de forma rutinaria ante sospecha de aspiración; se reserva exclusivamente para absceso pulmonar, neumonía necrosante/cavitada o empiema, que este paciente no tiene.",
      "pearl": "Los betalactámicos usuales de la NAC ya tienen actividad parcial frente a anaerobios; añadir metronidazol o clindamicina sin absceso o empiema no mejora desenlaces y sube el riesgo de C. difficile.",
      "trap": "Agregar cobertura anaerobia «por la macroaspiración» sin esperar signos de absceso, cavitación o empiema.",
      "cita": [
        {
          "donde": "Recomendación 15",
          "texto": "Sugerimos no adicionar cobertura anaerobia de forma rutinaria en neumonía por aspiración, excepto en los pacientes con sospecha de absceso pulmonar o empiema."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "No: añadir cobertura anaerobia sin absceso, cavitación o empiema no mejora desenlaces y aumenta el riesgo de C. difficile.",
        "Correcta: sin absceso, neumonía necrosante ni empiema, el esquema estándar ya basta; la cobertura anaerobia dirigida se reserva para esos escenarios.",
        "No: el moxifloxacino más metronidazol por 14 días no es la conducta recomendada de rutina ante aspiración sin complicación.",
        "No: retrasar el antibiótico 72 h no está indicado; hay fiebre y consolidación radiológica compatibles con NAC."
      ]
    },
    {
      "id": "mi-c211",
      "tipo": "conducta",
      "topic": "Neumología · NAC hospitalizada: criterios de estabilidad y switch oral",
      "difficulty": "residencia",
      "src": "acin_nac26",
      "vignette": "Mujer de 58 años hospitalizada por NAC moderada, con ceftriaxona 1 g IV/día durante 48 horas. Al tercer día: T 37,4 °C, FC 88 lpm, FR 20 rpm, PA 118/74 mmHg, <span class='hy'>SpO2 93 % al aire ambiente</span> (sin oxígeno en las últimas 12 horas), estado mental basal y tolerancia oral adecuada. ¿Conducta?",
      "options": [
        "Mantener ceftriaxona intravenosa hasta completar 7 días intrahospitalarios",
        "Pasar a vía oral y dejarla hospitalizada 24 horas adicionales de observación obligatoria",
        "Switch a amoxicilina 1 g VO c/8 h para completar 5 días totales y dar egreso el mismo día",
        "Pedir procalcitonina y radiografía de control antes de decidir el paso a vía oral"
      ],
      "correct": 2,
      "whyCorrect": "Cumple los criterios prácticos de estabilidad clínica (temperatura, frecuencia cardiaca y respiratoria, presión arterial, saturación sin aumento de oxígeno, estado mental basal y tolerancia oral), por lo que la guía indica el switch a vía oral para completar 5 días totales y el alta el mismo día, sin observación adicional obligatoria.",
      "pearl": "La mayoría de los pacientes hospitalizados por NAC alcanzan estabilidad clínica alrededor del tercer día; si no la alcanzan hacia el quinto, hay que reconsiderar patógenos resistentes o focos complicados.",
      "trap": "Exigir 24 horas de observación extra o estudios adicionales (procalcitonina, radiografía) para un switch oral que la estabilidad clínica ya justifica.",
      "cita": [
        {
          "donde": "Criterios prácticos de estabilidad clínica para el switch a vía oral",
          "texto": "Los criterios prácticos de estabilidad para considerar el paso incluyen, temperatura ≤38 °C, FC ≤100/min, FR ≤24/min, PAS mayor a 90 mmHg sin vasopresores, saturación mayor a 90 % o PaO2 >60 mmHg con requerimiento de oxígeno suplementario estable (sin incremento en las últimas 48 horas), estado mental basal, tolerancia oral y mejoría clínica como disminución de la tos o la disnea, sin empeoramiento radiológico o hemodinámico."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "No: prolongar la vía IV pese a cumplir criterios de estabilidad clínica no aporta beneficio y retrasa el alta.",
        "No: la estabilidad clínica ya justifica el alta el mismo día; exigir 24 h de observación adicional no está indicado.",
        "Correcta: cumple los criterios prácticos de estabilidad clínica; el switch oral y el alta el mismo día son la conducta indicada.",
        "No: la procalcitonina o una radiografía de control no son necesarias para decidir el switch oral cuando ya hay estabilidad clínica."
      ]
    },
    {
      "id": "mi-c212",
      "tipo": "conducta",
      "topic": "Neumología · NAC: calidad del esputo (Murray-Washington) y procalcitonina",
      "difficulty": "residencia",
      "src": "acin_nac26",
      "vignette": "El laboratorio reporta en el Gram de esputo expectorado de un adulto hospitalizado por NAC: <span class='hy'>32 leucocitos y 6 células epiteliales escamosas por campo (100x)</span>, con diplococos grampositivos lanceolados. El residente pregunta si debe usarse la procalcitonina para decidir si inicia el antibiótico.",
      "options": [
        "Rechazar la muestra por tener más de 25 leucocitos epiteliales y usar procalcitonina sola para decidir el inicio del antibiótico",
        "Usar pruebas cromatográficas rápidas de influenza y antígeno urinario de Legionella en todo paciente, ambulatorio incluido",
        "La procalcitonina elevada reemplaza por completo la radiografía de tórax y los hemocultivos para el diagnóstico inicial",
        "La muestra es aceptable según Murray-Washington; la procalcitonina no debe usarse sola para iniciar antibióticos, pero sí junto con la evolución clínica"
      ],
      "correct": 3,
      "whyCorrect": "Con >25 leucocitos y <10 células epiteliales escamosas por campo, la muestra cae en los grupos 4-5 de Murray-Washington, aceptables. La guía recomienda no usar procalcitonina sérica sola para decidir el inicio de antibióticos, pero sí junto con la evolución clínica para reducir la duración del tratamiento.",
      "pearl": "Grupos 1-2-3 de Murray-Washington (pocos leucocitos o muchas células epiteliales) son muestras inaceptables por contaminación orofaríngea; solo se procesan los grupos 4 y 5.",
      "trap": "Rechazar una muestra con buena celularidad inflamatoria solo por tener muchos leucocitos, o dejar que la procalcitonina sola decida si se inicia el antibiótico.",
      "cita": [
        {
          "donde": "Tabla 1. Criterios de Murray-Washington",
          "texto": "Número de células por campo 100X. Leucocitos / Células epiteliales escamosas: Grupo 1 <10 / >25. Grupo 2 10-25 / >25. Grupo 3 >25 / >25. Grupo 4 >25 / 10-25. Grupo 5 >25 / <10. Muestras aceptables grupos 4-5, inaceptables grupos 1-2-3."
        },
        {
          "donde": "Recomendación 9.1 y 9.2",
          "texto": "Recomendamos no usar procalcitonina sérica como criterio aislado para decidir el inicio de antibióticos en pacientes adultos con diagnóstico de NAC. Sugerimos usar procalcitonina y la evolución clínica para reducir la duración del tratamiento antibiótico en pacientes adultos con diagnóstico de NAC."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "No: con >25 leucocitos y pocas células epiteliales (grupos 4-5) la muestra es aceptable, no se rechaza; además la guía no recomienda procalcitonina sola para iniciar antibiótico.",
        "No: las pruebas rápidas de influenza y el antígeno urinario de Legionella no se piden de rutina a todo paciente ambulatorio.",
        "No: la procalcitonina no reemplaza la radiografía de tórax ni los hemocultivos para el diagnóstico.",
        "Correcta: la muestra cae en los grupos 4-5 de Murray-Washington (aceptables); la procalcitonina se usa junto con la evolución clínica para acortar la duración del tratamiento, no sola para decidir su inicio."
      ]
    },
    {
      "id": "mi-c213",
      "tipo": "diagnostico",
      "topic": "Neumología · NAC con derrame: criterios de complicación y drenaje",
      "difficulty": "dificil",
      "src": "acin_nac26",
      "vignette": "Hombre de 49 años hospitalizado por NAC izquierda tiene en la ecografía un derrame libre de 22 mm. La toracocentesis diagnóstica muestra líquido turbio con <span class='hy'>pH 7,12, glucosa 32 mg/dL y LDH 1.480 UI/L</span>, con cocos grampositivos en parejas en el Gram. ¿Cómo se clasifica el derrame y qué conducta corresponde?",
      "options": [
        "Derrame complicado/empiema (pH bajo, glucosa baja, LDH alta y Gram positivo); indicar drenaje pleural oportuno",
        "Derrame no complicado; continuar el antibiótico en monoterapia sin drenar ni repetir estudios",
        "Trasudado secundario a sepsis; indicar albúmina y diurético en vez de drenaje",
        "Repetir la toracocentesis diagnóstica en 48 horas antes de decidir si se drena"
      ],
      "correct": 0,
      "whyCorrect": "Un pH ≤7,20, Gram/cultivo positivo, glucosa baja y LDH alta son criterios de complicación del derrame paraneumónico; ante estos hallazgos corresponde clasificarlo como complicado/empiema y proceder al drenaje pleural oportuno en lugar de observar o repetir la punción.",
      "pearl": "La toracocentesis diagnóstica temprana se indica con cualquier derrame moderado o grande (≥10 mm en imagen), precisamente para no perder esta ventana de clasificación.",
      "trap": "Esperar una segunda punción o tratar de resolver con antibiótico solo un derrame que ya cumple criterios bioquímicos y microbiológicos de complicación.",
      "cita": [
        {
          "donde": "Criterios de complicación del derrame paraneumónico",
          "texto": "Se consideran criterios de complicación la presencia de pus, pH pleural ≤ 7.20, Gram/cultivo positivo, glucosa baja, LDH alta o presencia de loculaciones."
        },
        {
          "donde": "Recomendación 8",
          "texto": "Sugerimos realizar toracocentesis diagnostica temprana en pacientes adultos con diagnóstico de NAC con derrame moderado/grande ≥10 mm en imágenes con el fin de clasificar el derrame en no complicado vs. complicado/empiema y decidir drenaje oportuno."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "Correcta: pH ≤7,20, Gram positivo, glucosa baja y LDH alta son criterios de complicación; corresponde clasificarlo como complicado/empiema y drenar.",
        "No: los hallazgos bioquímicos y microbiológicos ya cumplen criterios de complicación; no es un derrame no complicado que se maneje solo con antibiótico.",
        "No: no es un trasudado; es un exudado con hallazgos infecciosos, no cardiogénico ni relacionado con hipoalbuminemia.",
        "No: repetir la punción retrasa el drenaje de un derrame que ya cumple criterios bioquímicos y microbiológicos de complicación."
      ]
    },
    {
      "id": "mi-c214",
      "tipo": "conducta",
      "topic": "Neumología · NAC: vacunación actualizada en adultos",
      "difficulty": "basica",
      "src": "acin_nac26",
      "vignette": "Mujer de 54 años con diabetes bien controlada; nunca ha recibido vacuna contra neumococo ni contra el virus sincitial respiratorio (VSR), y recibió influenza hace 14 meses. ¿Qué esquema de vacunación corresponde según la guía colombiana de NAC?",
      "options": [
        "Esperar a los 65 años para neumococo, aplicar VSR ahora mismo y repetir influenza cada 2 años",
        "Vacuna neumocócica ahora por comorbilidad y edad mayor de 50 años, influenza anual, diferir VSR a los 60",
        "Aplicar VSR y neumococo hoy mismo y omitir la vacuna de influenza hasta los 60 años",
        "Aplicar solo PPSV23 y repetirla cada 5 años de forma indefinida"
      ],
      "correct": 1,
      "whyCorrect": "La guía recomienda vacunación neumocócica en mayores de 50 años o con comorbilidades de riesgo (como esta paciente, que ya cumple ambos criterios), influenza anual en todos los adultos sin contraindicación, y VSR en dosis única solo a partir de los 60 años.",
      "pearl": "La vacunación contra VSR en adultos es de una única dosis a partir de los 60 años; no se repite por ahora de forma rutinaria.",
      "trap": "Aplicar VSR antes de los 60 años o esperar hasta los 65 para vacunar contra neumococo en una paciente que ya tiene una comorbilidad de riesgo a los 54.",
      "cita": [
        {
          "donde": "Recomendación 24.3 y 24.4",
          "texto": "Recomendamos la vacunación con una única dosis contra VSR en adultos mayores de 60 años. Recomendamos la vacunación neumocócica en adultos mayores de 50 años, pacientes con comorbilidades especialmente respiratorias o cardiovasculares, o alto riesgo de enfermedad por Streptococcus pneumoniae."
        },
        {
          "donde": "Recomendación 24.1",
          "texto": "Recomendamos la vacunación anual contra influenza en todos los adultos sin contraindicaciones."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "No: no hay que esperar a los 65 años para neumococo (ya cumple criterio a los 50 con comorbilidad), ni aplicar VSR antes de los 60, ni espaciar la influenza cada 2 años.",
        "Correcta: cumple criterio de neumococo (>50 años y comorbilidad), influenza anual en todo adulto sin contraindicación, y VSR en dosis única solo desde los 60 años.",
        "No: la vacuna VSR está indicada desde los 60 años, no antes; y la influenza se recomienda anualmente en todos los adultos, no se omite.",
        "No: la guía no limita la vacunación a una sola presentación (PPSV23) repetida cada 5 años de forma indefinida."
      ]
    },
    {
      "id": "mi-c215",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea: tratamiento dirigido por fenotipo clínico",
      "difficulty": "residencia",
      "src": "ecp_rosacea25",
      "vignette": "Mujer de 40 años con rosácea presenta a la vez eritema centrofacial persistente con telangiectasias y, en otra zona de la cara, pápulas y pústulas inflamatorias activas: <span class='hy'>cumple rasgos de más de un fenotipo a la vez</span>. ¿Cuál es el enfoque de tratamiento más apropiado?",
      "options": [
        "Individualizar el tratamiento combinando terapias dirigidas a cada fenotipo presente",
        "Clasificarla en un único subtipo fijo y tratarla solo según ese subtipo de por vida",
        "Iniciar isotretinoína sistémica de entrada solo por presentar más de un fenotipo",
        "No iniciar ningún tratamiento hasta definir un solo fenotipo predominante en ella"
      ],
      "correct": 0,
      "whyCorrect": "La rosácea se maneja de forma más efectiva cuando el tratamiento se individualiza según los fenotipos presentes (eritematotelangiectásico, papulopustular, fimatoso, ocular), que pueden coexistir y recibir terapias dirigidas combinadas, en lugar de forzar un único subtipo fijo o esperar a que se defina uno solo antes de tratar.",
      "pearl": "La rosácea no es un diagnóstico de subtipo único: el tratamiento se dirige a los fenotipos presentes, que pueden combinarse en el mismo paciente.",
      "trap": "Forzar la clasificación en un solo subtipo fijo, o escalar directo a isotretinoína, cuando en realidad coexisten varios fenotipos y cada uno admite terapia dirigida.",
      "cita": [
        {
          "donde": "Volk K, Ulfers A, Yi RC, Feldman S, Taylor SL. Expert opinion.",
          "texto": "Rosacea management is most effective when treatment is individualized based on phenotype."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "Correcta: el manejo más efectivo individualiza el tratamiento según los fenotipos presentes, que pueden combinarse.",
        "No: la rosácea no exige forzar un único subtipo fijo cuando coexisten varios fenotipos.",
        "No: la isotretinoína de entrada no es el manejo inicial recomendado solo por presentar más de un fenotipo.",
        "No: no es necesario esperar a definir un solo fenotipo predominante antes de tratar; se individualiza según lo presente."
      ]
    },
    {
      "id": "mi-c216",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea papulopustular: terapia oral combinada tras falla tópica",
      "difficulty": "residencia",
      "src": "ecp_rosacea25",
      "vignette": "Hombre de 45 años con rosácea papulopustular moderada lleva <span class='hy'>8 semanas con metronidazol tópico al 1%</span> sin respuesta adecuada; persisten pápulas y pústulas inflamatorias centrofaciales. ¿Cuál es el siguiente paso más apropiado?",
      "options": [
        "Suspender todo tratamiento tópico y continuar solo con protector solar",
        "Iniciar corticoide tópico de alta potencia para un control más rápido",
        "Agregar doxiciclina oral en dosis antiinflamatoria (40 mg/día) junto con la terapia tópica",
        "Iniciar isotretinoína en dosis estándar de acné (0.5-1 mg/kg/día) de entrada"
      ],
      "correct": 2,
      "whyCorrect": "Los medicamentos orales, incluida la doxiciclina en dosis antiinflamatoria, son eficaces en formas leves a moderadas de rosácea y pueden prescribirse en combinación con la terapia tópica, en lugar de suspender el tópico, usar corticoide tópico (que empeora la rosácea) o escalar directo a isotretinoína en dosis de acné.",
      "pearl": "Doxiciclina oral en dosis antiinflamatoria (40 mg/día) se puede combinar con la terapia tópica cuando esta sola no controla la rosácea papulopustular.",
      "trap": "Usar un corticoide tópico de alta potencia para «controlar rápido» la rosácea, cuando en realidad puede empeorarla.",
      "cita": [
        {
          "donde": "Volk K, Ulfers A, Yi RC, Feldman S, Taylor SL. Expert opinion.",
          "texto": "Oral medications, including doxycycline and minocycline, are efficacious in treating mild to moderate forms of rosacea. Oral medications can be prescribed in combination with topical therapy."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "No: suspender el tópico no está respaldado; puede combinarse con terapia oral.",
        "No: el corticoide tópico de alta potencia puede empeorar la rosácea, no es el siguiente paso recomendado.",
        "Correcta: la doxiciclina oral en dosis antiinflamatoria puede combinarse con la terapia tópica en rosácea leve a moderada que no responde al tópico solo.",
        "No: la isotretinoína en dosis de acné no es el siguiente paso tras una sola falla a 8 semanas de tópico; se reserva para casos refractarios al oral combinado."
      ]
    },
    {
      "id": "mi-c217",
      "tipo": "conducta",
      "topic": "Dermatología · Rosácea ocular: fotofobia persistente como criterio de referencia",
      "difficulty": "residencia",
      "src": "ecp_rosacea25",
      "vignette": "Mujer de 38 años con rosácea ocular, en manejo con higiene palpebral y lágrimas artificiales, consulta porque desde hace 3 semanas presenta <span class='hy'>fotofobia marcada y persistente</span> que le impide trabajar frente a pantallas, sin dolor ocular intenso ni cambios en la agudeza visual. ¿Cuál es la conducta más apropiada?",
      "options": [
        "Esperar a que aparezca dolor ocular intenso o pérdida de visión antes de remitir a oftalmología",
        "Tetraciclina sistémica y valoración por oftalmología, dado que el síntoma es significativo y persistente",
        "Aumentar solo la frecuencia de las lágrimas artificiales sin otros cambios",
        "Iniciar corticoide tópico ocular de alta potencia sin remisión a oftalmología"
      ],
      "correct": 1,
      "whyCorrect": "La referencia a oftalmología es aconsejable cuando los síntomas oculares son significativos o empeoran, sin que haga falta esperar a que aparezcan dolor intenso o pérdida de visión; una fotofobia marcada y persistente que limita la actividad diaria ya cumple ese umbral y amerita tetraciclina sistémica más valoración oftalmológica.",
      "pearl": "El umbral para remitir a oftalmología en rosácea ocular es «síntomas significativos o que empeoran», no solo dolor intenso o pérdida de visión.",
      "trap": "Esperar a que aparezcan signos más dramáticos (dolor intenso, pérdida de visión) antes de remitir, cuando la fotofobia marcada y persistente ya es suficiente para hacerlo.",
      "cita": [
        {
          "donde": "Volk K, Ulfers A, Yi RC, Feldman S, Taylor SL.",
          "texto": "For more severe symptoms or persistent inflammation, topical antibiotics or systemic tetracyclines are often beneficial. Because ocular involvement can affect vision and lead to complications, referral to an ophthalmologist is advisable when symptoms are significant or worsening."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "No: no es necesario esperar a dolor intenso o pérdida de visión; el umbral de referencia es «síntomas significativos o que empeoran».",
        "Correcta: la fotofobia marcada y persistente ya es un síntoma significativo que justifica tetraciclina sistémica y valoración oftalmológica.",
        "No: aumentar solo las lágrimas artificiales no es suficiente ante un síntoma significativo y persistente.",
        "No: el corticoide tópico ocular de alta potencia sin remisión no es la conducta recomendada."
      ]
    },
    {
      "id": "mi-c218",
      "tipo": "conducta",
      "topic": "Neumología · NAC e influenza: riesgo de SAMR por coinfección",
      "difficulty": "residencia",
      "src": "acin_nac26",
      "vignette": "Hombre de 45 años sin comorbilidades, sin hospitalizaciones ni antibióticos recientes, hospitalizado por NAC moderada. Tiene antecedente de <span class='hy'>infección por influenza hace 10 días</span> y ahora presenta nuevos infiltrados con esputo purulento. ¿Cuál es la conducta más apropiada respecto a cobertura antimicrobiana y corticosteroides?",
      "options": [
        "Tratamiento estándar sin cobertura anti-SAMR y agregar corticosteroides por la etiología viral de base",
        "Cobertura empírica anti-Pseudomonas en lugar de anti-SAMR, y corticosteroides sistémicos a dosis altas por la etiología viral",
        "Manejo ambulatorio con amoxicilina y sin pruebas adicionales",
        "Cobertura empírica anti-SAMR (vancomicina o linezolid) por el antecedente de infección reciente por influenza, sin corticosteroides"
      ],
      "correct": 3,
      "whyCorrect": "La infección reciente por influenza es un factor de riesgo identificado para SAMR, por lo que corresponde cobertura empírica anti-SAMR (vancomicina o linezolid); además, en la NAC asociada a influenza la guía sugiere no utilizar corticosteroides, a diferencia de la NAC grave sin esa etiología.",
      "pearl": "La infección reciente por influenza es un factor de riesgo reconocido para SAMR en NAC, y en la NAC por influenza no se sugieren corticosteroides.",
      "trap": "Agregar corticosteroides por tratarse de una etiología viral de base: en la NAC por influenza la guía sugiere justamente no usarlos.",
      "cita": [
        {
          "donde": "Factores de riesgo para SAMR (Recomendación 14.1)",
          "texto": "Los factores de riesgo identificados para desarrollar infección respiratoria por SAMR: hospitalización en los últimos 90 días, uso reciente de antimicrobianos, alimentación por sonda, enfermedad renal crónica en diálisis, infección reciente por influenza, uso de drogas inyectables, empiema o absceso."
        },
        {
          "donde": "Recomendación 18.4 (débil, baja calidad)",
          "texto": "Sugerimos la no utilización de corticosteroides en pacientes adultos con diagnóstico de NAC por influenza."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "No: la etiología viral de base no justifica corticosteroides; en la NAC por influenza se sugiere justamente no usarlos.",
        "No: el factor de riesgo presente es la infección reciente por influenza (ligada a SAMR), no a Pseudomonas; y los corticosteroides a dosis altas tampoco están indicados.",
        "No: el cuadro requiere manejo hospitalario, no ambulatorio, dado que ya está hospitalizado con nuevos infiltrados y esputo purulento.",
        "Correcta: la infección reciente por influenza es factor de riesgo para SAMR (cobertura con vancomicina o linezolid) y no se sugieren corticosteroides en la NAC por influenza."
      ]
    },
    {
      "id": "mi-c219",
      "tipo": "diagnostico",
      "topic": "Síncope · Caída inexplicada en el adulto mayor: la incontinencia urinaria no distingue síncope de epilepsia",
      "difficulty": "residencia",
      "src": "nejm_sincope26",
      "vignette": "Hombre de 74 años que vive solo es llevado a urgencias por una fractura facial tras una caída mientras caminaba con su perro. No hubo testigos, no recuerda el episodio y <span class='hy'>presentó incontinencia urinaria</span> durante la caída. Está alerta, sin focalización neurológica, y el ECG de 12 derivaciones es normal. ¿Cuál es la interpretación más adecuada de este hallazgo?",
      "options": [
        "La incontinencia urinaria orienta de forma específica a una crisis epiléptica no presenciada y debe iniciarse estudio neurológico antes que cardiovascular",
        "La incontinencia urinaria no distingue entre síncope y epilepsia, por lo que debe tratarse la lesión y estudiar causas cardiovasculares y ortostáticas en observación",
        "La falta de testigos y de recuerdo del episodio excluye por completo el síncope reflejo o cardíaco como causa de la caída",
        "La amnesia del evento junto con el trauma facial permite clasificar el caso como bajo riesgo y dar alta sin más estudio"
      ],
      "correct": 1,
      "whyCorrect": "La incontinencia urinaria puede ocurrir en 10 a 20 % de los episodios sincopales, en especial en adultos mayores, por lo que no diferencia síncope de epilepsia. Ante una caída inexplicada con trauma en un adulto mayor corresponde manejar la lesión y estudiar causas cardiovasculares y ortostáticas en observación, sin asumir una causa neurológica solo por ese signo.",
      "pearl": "La incontinencia urinaria durante la pérdida de consciencia no distingue síncope de epilepsia: ocurre en 10-20 % de los síncopes, sobre todo en adultos mayores.",
      "trap": "Asumir que la incontinencia urinaria confirma una crisis epiléptica y retrasar la evaluación cardiovascular ante una caída inexplicada del adulto mayor.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Sección «Syncope Mimics», p. 584.",
          "texto": "urinary incontinence does not distinguish between syncope and epilepsy and may occur in 10 to 20% of syncopal events, particularly in older adults."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: la incontinencia urinaria no es específica de epilepsia; también ocurre en 10-20 % de los síncopes.",
        "Correcta: la incontinencia urinaria no diferencia síncope de epilepsia; la caída inexplicada en el adulto mayor debe estudiarse en observación por causas cardiovasculares y ortostáticas.",
        "No: la ausencia de testigos y la amnesia del episodio son frecuentes en el síncope mismo y no lo excluyen.",
        "No: una caída con trauma mayor en un adulto mayor sin causa clara no es, por definición, de bajo riesgo."
      ]
    },
    {
      "id": "mi-c220",
      "tipo": "diagnostico",
      "topic": "Síncope · Hipotensión ortostática clásica: el umbral cambia si hay hipertensión supina",
      "difficulty": "dificil",
      "src": "nejm_sincope26",
      "vignette": "Mujer de 68 años con hipertensión arterial consulta por mareo intenso y un síncope al incorporarse de la cama. En la prueba de ortostatismo, su presión en decúbito es <span class='hy'>164/92 mmHg</span> y a los 2 minutos de pie es 140/84 mmHg (descenso de 24/8 mmHg). ¿Cómo se interpreta mejor este resultado?",
      "options": [
        "Confirma hipotensión ortostática clásica porque supera el umbral general de 20 mmHg de descenso sistólico dentro de los primeros 3 minutos",
        "Confirma hipotensión ortostática inicial, porque la caída ocurrió antes de completar los 3 minutos de bipedestación",
        "Descarta cualquier forma de hipotensión ortostática, porque el criterio exige caída simultánea de sistólica ≥ 20 y diastólica ≥ 10 mmHg",
        "No cumple el criterio de hipotensión ortostática clásica, porque con hipertensión en decúbito se exige un descenso sistólico ≥ 30 mmHg en los primeros 3 minutos"
      ],
      "correct": 3,
      "whyCorrect": "El criterio general de hipotensión ortostática clásica es un descenso sostenido de PAS ≥ 20 mmHg o PAD ≥ 10 mmHg dentro de los 3 minutos de bipedestación, pero en pacientes con hipertensión en decúbito supino el umbral exigido para la PAS asciende a ≥ 30 mmHg, precisamente para evitar sobrediagnóstico por la variabilidad basal elevada. Esta paciente solo cayó 24 mmHg, por lo que no cumple ese umbral ajustado.",
      "pearl": "Con hipertensión en decúbito supino, el umbral de hipotensión ortostática clásica sube de 20 a 30 mmHg de caída sistólica.",
      "trap": "Aplicar siempre el umbral genérico de 20 mmHg sin ajustar por la presión basal en decúbito del paciente.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Sección «Evaluation», p. 584.",
          "texto": "Classic orthostatic hypotension is defined by a sustained decrease in the systolic blood pressure of at least 20 mm Hg (or of ≥30 mm Hg with supine hypertension) or in the diastolic blood pressure of least 10 mm Hg within 3 minutes after standing."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: 20 mmHg es el umbral estándar, pero no aplica sin ajuste cuando hay hipertensión en decúbito.",
        "No: la hipotensión ortostática inicial se mide latido a latido en los primeros 15 segundos, no a los 2 minutos.",
        "No: el criterio es disyuntivo («o»), no exige caída simultánea de sistólica y diastólica.",
        "Correcta: con hipertensión en decúbito el umbral de PAS sube a ≥ 30 mmHg, y esta paciente solo cayó 24 mmHg."
      ]
    },
    {
      "id": "mi-c221",
      "tipo": "diagnostico",
      "topic": "Síncope · Hipotensión posprandial: umbral y mecanismo del secuestro esplácnico",
      "difficulty": "residencia",
      "src": "nejm_sincope26",
      "vignette": "Hombre de 76 años con enfermedad de Parkinson y diabetes presenta dos episodios de pérdida transitoria de consciencia, ocurridos <span class='hy'>unos 75 minutos después del almuerzo</span>. El ECG de 12 derivaciones es normal y la medición ortostática en ayunas no mostró caída tensional. ¿Qué hallazgo confirmaría el mecanismo más probable?",
      "options": [
        "Un descenso de la presión sistólica de al menos 20 mmHg dentro de las 2 horas posteriores a la comida",
        "Un descenso de la presión sistólica de al menos 30 mmHg en los primeros 15 minutos tras comer, con bradicardia sinusal menor de 40 lpm",
        "Un aumento sostenido de la frecuencia cardíaca mayor de 30 lpm tras 10 minutos de bipedestación posprandial",
        "Un descenso de la presión diastólica de al menos 15 mmHg a las 4 horas de la ingesta"
      ],
      "correct": 0,
      "whyCorrect": "La hipotensión posprandial es una causa frecuente de síncope en adultos mayores y en pacientes con disfunción autonómica (Parkinson, diabetes). Se define por una caída de la PAS ≥ 20 mmHg dentro de las 2 horas posteriores a una comida, por fallo en la compensación cardiovascular ante el secuestro de sangre esplácnico durante la digestión.",
      "pearl": "Hipotensión posprandial: caída de PAS ≥ 20 mmHg dentro de las 2 horas tras comer, por secuestro esplácnico de sangre durante la digestión.",
      "trap": "Confundir la hipotensión posprandial con la taquicardia postural ortostática o con la hipoglucemia reactiva, que tienen otros criterios y ventanas de tiempo.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Sección «Evaluation», p. 584.",
          "texto": "Postprandial hypotension can also cause syncope and is defined by a decrease in the systolic blood pressure of at least 20 mm Hg within 2 hours after a meal owing to impaired cardiovascular compensation for splanchnic blood pooling during digestion; it often co-occurs with orthostatic hypotension."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "Correcta: hipotensión posprandial = caída de PAS ≥ 20 mmHg dentro de las 2 horas tras comer, por secuestro esplácnico.",
        "No: el umbral y la ventana temporal son incorrectos, y la atribuye a bradicardia refleja en lugar del mecanismo descrito.",
        "No: describe el criterio de taquicardia postural ortostática, no de hipotensión posprandial.",
        "No: umbral y ventana temporal erróneos; se confunde con un cuadro de hipoglucemia reactiva."
      ]
    },
    {
      "id": "mi-c222",
      "tipo": "diagnostico",
      "topic": "Síncope · Rendimiento diagnóstico de los estudios de rutina frente a la prueba de ortostatismo",
      "difficulty": "basica",
      "src": "udea_sincope_mi20",
      "vignette": "Hombre de 54 años acude a urgencias de primer nivel tras un episodio de pérdida de consciencia de 25 segundos, de pie en una fila calurosa, precedido de náuseas y diaforesis, con recuperación inmediata y sin trauma. El examen neurológico, la prueba de ortostatismo y el ECG de 12 derivaciones son normales. ¿Cuál es la conducta diagnóstica más apropiada?",
      "options": [
        "Solicitar tomografía simple de cráneo y electroencefalograma, para descartar de entrada causas neurológicas silentes aunque no haya trauma ni focalización",
        "Solicitar troponina ultrasensible, dímero D y ecocardiograma transtorácico de rutina, sin que haya sospecha clínica de síndrome coronario ni de tromboembolismo",
        "Evitar los estudios neurológicos y los biomarcadores de rutina, y enfocar el manejo en educación sobre síncope reflejo",
        "Solicitar Doppler carotídeo bilateral y prueba de mesa basculante prioritarios, antes de dar cualquier recomendación al paciente"
      ],
      "correct": 2,
      "whyCorrect": "Con una historia típica de síncope reflejo, examen físico y neurológico normales y ECG normal, pedir de forma indiscriminada TC de cráneo, EEG, Doppler carotídeo o enzimas cardíacas aporta al diagnóstico en menos del 1 % de los casos, frente al 20 % de la prueba de ortostatismo, y solo aumenta costos y estancias sin beneficio.",
      "pearl": "En síncope reflejo típico con ECG normal, los estudios de rutina (enzimas, EEG, TC de cráneo, Doppler carotídeo) aportan al diagnóstico en menos del 1 % de los casos, frente al 20 % de la prueba de ortostatismo.",
      "trap": "Pedir TC de cráneo, EEG, Doppler carotídeo o enzimas cardíacas «por protocolo» sin que la historia o el examen lo sugieran.",
      "cita": [
        {
          "donde": "Zapata Cárdenas A. Sección «Ayudas diagnósticas», p. 22.",
          "texto": "En un gran estudio observacional con pacientes adultos, la realización de enzimas cardiacas, electroencefalograma (EEG), tomografía de cráneo y la ecografía carotídea, ayudaron a determinar la causa del síncope en menos del 1 % de los casos; en comparación con la prueba de ortostatismo que pudo contribuir al diagnóstico en el 20 %."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: la TC y el EEG de rutina, sin trauma craneal ni sospecha firme, aportan al diagnóstico en menos del 1 % de los casos.",
        "No: pedir troponina y dímero D de rutina sin sospecha clínica de SCA o TEP no mejora el rendimiento diagnóstico.",
        "Correcta: los estudios de rutina aportan menos del 1 % frente al 20 % de la prueba de ortostatismo; en historia típica basta educación sobre síncope reflejo.",
        "No: el Doppler carotídeo casi nunca diagnostica síncope y el tilt-test se desestimula cuando la historia ya es típica."
      ]
    },
    {
      "id": "mi-c223",
      "tipo": "diagnostico",
      "topic": "Síncope · Semiología que orienta a causa cardíaca: pródromo breve, cianosis y recuperación rápida",
      "difficulty": "residencia",
      "src": "udea_sincope_mi20",
      "vignette": "Hombre de 61 años sin síncopes previos pierde el conocimiento mientras está sentado en su oficina, con palpitaciones de apenas unos segundos antes de caer. Un compañero relata <span class='hy'>cianosis breve durante el episodio</span> y recuperación rápida y completa al minuto. ¿Qué combinación de hallazgos orienta con más fuerza a una causa cardíaca?",
      "options": [
        "Duración menor de 5 minutos, palpitaciones aisladas y ausencia de relajación de esfínteres",
        "Primer episodio después de los 35 años, pródromo menor de 5 segundos, aparición en reposo, cianosis durante el evento y recuperación rápida y completa",
        "Ocurrencia en posición sentada prolongada, palidez con diaforesis y recuperación progresiva con fatiga residual",
        "Primer episodio en edad adulta, pródromo autonómico mayor de 10 segundos y recuperación lenta con confusión transitoria"
      ],
      "correct": 1,
      "whyCorrect": "La semiología clásica que orienta a causa cardíaca incluye: edad del primer episodio ≥ 35 años, pródromo ausente o menor de 5 segundos, aparición en reposo o supino, cianosis durante la inconsciencia y recuperación rápida y completa. Las demás combinaciones describen hallazgos propios del síncope reflejo o no discriminan entre ambos.",
      "pearl": "Pródromo < 5 segundos, aparición en reposo, cianosis y recuperación rápida y completa orientan a síncope cardíaco; pródromo > 5 segundos, palidez/diaforesis y recuperación lenta orientan a reflejo.",
      "trap": "Asumir que la sola duración breve o la ausencia de incontinencia ya discriminan síncope cardíaco de reflejo.",
      "cita": [
        {
          "donde": "Zapata Cárdenas A. Sección «Interrogatorio», p. 21.",
          "texto": "Pródromos: síntomas como náuseas, dolor abdominal, malestar general, palpitaciones, alteraciones visuales, etc. Si están presentes y duran más de 5 segundos sugieren un síncope reflejo; pero si están ausentes o duran menos de 5 segundos sugieren un síncope cardiaco."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: la duración breve y la ausencia de incontinencia no discriminan síncope cardíaco de reflejo.",
        "Correcta: edad ≥ 35 años, pródromo < 5 s, reposo, cianosis y recuperación rápida y completa orientan a síncope cardíaco.",
        "No: palidez, diaforesis y recuperación lenta en posición sentada prolongada orientan a síncope reflejo, no cardíaco.",
        "No: un pródromo > 5 s sugiere síncope reflejo y la confusión prolongada sugiere más bien crisis epiléptica."
      ]
    },
    {
      "id": "mi-c224",
      "tipo": "conducta",
      "topic": "Síncope · Observación estructurada de 6 a 12 horas en riesgo intermedio",
      "difficulty": "residencia",
      "src": "nejm_sincope26",
      "vignette": "Hombre de 65 años con hipertensión controlada consulta por un síncope sin causa clara tras historia clínica, examen físico y ECG de 12 derivaciones, sin inestabilidad hemodinámica ni hallazgos de alto riesgo, por lo que se clasifica en <span class='hy'>riesgo intermedio</span>. ¿Cuál es la estrategia más costo-efectiva en urgencias?",
      "options": [
        "Ingresar a un protocolo estructurado de observación en urgencias con 6 a 12 horas de monitorización cardíaca",
        "Hospitalizar de rutina en sala general con telemetría durante al menos 72 horas",
        "Dar de alta inmediata desde el triage con Holter ambulatorio de 24 horas en 4 semanas",
        "Solicitar coronariografía por tomografía y estudio electrofisiológico invasivo antes de definir el egreso"
      ],
      "correct": 0,
      "whyCorrect": "En pacientes de riesgo intermedio con síncope de causa incierta, un protocolo estructurado de observación en urgencias con 6 a 12 horas de monitorización cardíaca reduce las hospitalizaciones, con desenlaces similares a 30 días y 6 meses frente a la hospitalización rutinaria.",
      "pearl": "En síncope de riesgo intermedio, la observación estructurada en urgencias de 6-12 horas reduce ingresos con desenlaces equivalentes a la hospitalización rutinaria.",
      "trap": "Hospitalizar de rutina a todo paciente de riesgo intermedio, o darlo de alta sin ninguna observación ni monitorización.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Sección «Management and Treatment», p. 586.",
          "texto": "In patients at intermediate risk with an unclear cause of syncope, the use of a structured emergency-department observation protocol with 6 to 12 hours of cardiac monitoring is effective in reducing the incidence of hospital admission."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "Correcta: la observación estructurada de 6-12 h reduce hospitalizaciones con desenlaces equivalentes.",
        "No: la hospitalización rutinaria es para alto riesgo; en riesgo intermedio no mejora desenlaces frente a la observación y eleva costos.",
        "No: en riesgo intermedio no debe darse alta directa sin observación estructurada.",
        "No: son estudios invasivos o avanzados sin indicación inicial sin sospecha de cardiopatía estructural."
      ]
    },
    {
      "id": "mi-c225",
      "tipo": "conducta",
      "topic": "Síncope · Contraindicaciones del masaje del seno carotídeo",
      "difficulty": "residencia",
      "src": "udea_sincope_mi20",
      "vignette": "Hombre de 72 años con dos síncopes al girar la cabeza mientras se afeitaba tiene antecedente de un <span class='hy'>ataque isquémico transitorio hace 6 semanas</span> y un soplo carotídeo derecho sin Doppler de cuello aún disponible. ¿Cuál es la conducta correcta respecto al masaje del seno carotídeo?",
      "options": [
        "Realizarlo de inmediato de forma bilateral simultánea durante 10 segundos en decúbito supino",
        "Realizarlo solo en el lado izquierdo durante 5 segundos en bipedestación, para evitar manipular la carótida con soplo",
        "Realizarlo bajo monitorización continua tras una dosis de carga de ácido acetilsalicílico",
        "Evitar el masaje del seno carotídeo por el AIT reciente y el soplo carotídeo sin estenosis descartada por imagen"
      ],
      "correct": 3,
      "whyCorrect": "El masaje del seno carotídeo está contraindicado en pacientes con AIT o ACV en los últimos 3 meses y en quienes presentan soplos carotídeos mientras no se haya excluido una estenosis significativa por imagen, por el riesgo de complicaciones neurológicas isquémicas.",
      "pearl": "El masaje del seno carotídeo se evita si hay AIT/ACV en los últimos 3 meses o soplo carotídeo sin estenosis descartada por imagen.",
      "trap": "Pensar que aplicar el masaje solo del lado sin soplo, o cubrirlo con antiagregación, elimina la contraindicación por el AIT reciente.",
      "cita": [
        {
          "donde": "Zapata Cárdenas A. Sección «Examen Físico», p. 22.",
          "texto": "Cabe destacar que la recomendación establece que el masaje del seno carotídeo debe ser evitado en pacientes con ataque isquémico transitorio (AIT) previo, accidente cerebrovascular en los últimos 3 meses, o en aquellos con soplos carotídeos (a menos que se haya excluido una estenosis significativa por imagen)."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: el masaje nunca se realiza bilateral simultáneo, y aquí además está contraindicado por el AIT reciente y el soplo.",
        "No: el AIT en los últimos 3 meses contraindica la maniobra, sin importar el lado elegido.",
        "No: la antiagregación no elimina la contraindicación por AIT reciente ni por soplo carotídeo no estudiado.",
        "Correcta: el AIT reciente (< 3 meses) y el soplo carotídeo sin estenosis descartada por imagen contraindican el masaje del seno carotídeo."
      ]
    },
    {
      "id": "mi-c226",
      "tipo": "diagnostico",
      "topic": "Síncope · Masaje del seno carotídeo: por qué repetirlo en bipedestación",
      "difficulty": "residencia",
      "src": "udea_sincope_mi20",
      "vignette": "Mujer de 66 años con síncope recurrente al usar collares ajustados, sin AIT/ACV y con auscultación carotídea normal, recibe masaje secuencial del seno carotídeo en decúbito supino bajo monitorización continua, <span class='hy'>sin reproducir pausas ni hipotensión</span>. ¿Cuál es el paso siguiente más adecuado?",
      "options": [
        "Descartar de forma definitiva el síndrome del seno carotídeo e iniciar estudio de epilepsia del lóbulo temporal",
        "Prolongar el masaje a 30 segundos continuos en decúbito supino, tras suspender la medicación antihipertensiva",
        "Repetir el masaje del seno carotídeo en posición vertical bajo monitorización continua de FC y PA",
        "Solicitar de inmediato implante de marcapasos bicameral empírico por la alta sospecha clínica"
      ],
      "correct": 2,
      "whyCorrect": "El masaje del seno carotídeo debe realizarse tanto en decúbito supino como en bipedestación con monitorización continua de frecuencia cardíaca y presión arterial, porque hasta el 30 % de los pacientes solo expresan el reflejo anormal en posición vertical.",
      "pearl": "El masaje del seno carotídeo negativo en decúbito debe repetirse en bipedestación: hasta el 30 % de las respuestas anormales solo aparecen de pie.",
      "trap": "Descartar el síndrome del seno carotídeo tras un masaje negativo en decúbito, sin completar la fase en bipedestación.",
      "cita": [
        {
          "donde": "Zapata Cárdenas A. Sección «Examen Físico», p. 22.",
          "texto": "Realizar esto en la posición vertical es importante porque el 30 % de los pacientes tienen el reflejo anormal solo en posición vertical."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: descartar el diagnóstico sin la fase en bipedestación genera falsos negativos en hasta el 30 % de los casos.",
        "No: prolongar el masaje a 30 segundos no es el protocolo estándar (10 segundos por lado) y añade riesgo.",
        "Correcta: hasta el 30 % de los pacientes solo expresan el reflejo anormal en posición vertical, por lo que debe repetirse de pie.",
        "No: no se implanta marcapasos sin documentar antes la pausa o la caída tensional diagnóstica durante el masaje."
      ]
    },
    {
      "id": "mi-c227",
      "tipo": "critica",
      "topic": "Síncope · Ensayo ASPIRED: monitorización ambulatoria inmediata de 14 días",
      "difficulty": "avanzada",
      "src": "nejm_aspired26",
      "vignette": "Hombre de 59 años ingresa por un síncope que permanece inexplicado tras la evaluación inicial en urgencias. El equipo discute colocar un parche de monitorización ECG ambulatoria inmediata de 14 días frente al manejo estándar, <span class='hy'>según el ensayo aleatorizado ASPIRED</span>. ¿Cuál es la conclusión más rigurosa de esta evidencia?",
      "options": [
        "Redujo de forma estadísticamente significativa el número de episodios de síncope reportados a 1 año",
        "No redujo significativamente los episodios de síncope reportados a 1 año (desenlace primario), pero incrementó la detección de arritmias clínicamente relevantes",
        "Resultó inferior al cuidado estándar en la detección de arritmias graves y obligó a implantar más registradores de eventos implantables",
        "Demostró que la mortalidad por todas las causas, desenlace primario del estudio, se redujo a la mitad"
      ],
      "correct": 1,
      "whyCorrect": "En el ensayo ASPIRED (2234 pacientes), la monitorización ambulatoria inmediata de 14 días no redujo significativamente el desenlace primario (episodios de síncope reportados a 1 año: razón de tasas de incidencia 0,89; IC95 % 0,68-1,18; P = 0,43), pero en los desenlaces secundarios detectó más arritmias clínicamente relevantes (22,0 % frente a 9,0 %; odds ratio 2,95) y se asoció con menor mortalidad, un hallazgo secundario a interpretar con cautela.",
      "pearl": "ASPIRED: la monitorización inmediata de 14 días no cambió el número de síncopes reportados a 1 año, pero casi triplicó la detección de arritmias clínicamente relevantes.",
      "trap": "Confundir un desenlace secundario favorable (más arritmias detectadas, menor mortalidad) con el resultado del desenlace primario, que fue neutro.",
      "cita": [
        {
          "donde": "Reed MJ et al. (ASPIRED). Abstract y Tabla 3.",
          "texto": "Among patients with unexplained syncope after an ED evaluation, initiating 14-day ambulatory cardiac monitoring did not reduce the number of self-reported syncope episodes at one year."
        },
        {
          "donde": "Reed MJ et al. (ASPIRED). Resultados, Tabla 3.",
          "texto": "Clinically relevant cardiac arrhythmia at 1 year (Serious or symptomatic) — no./total no. (%): 98/1085 (9.0) Standard Care vs 241/1095 (22.0) Intervention; Odds Ratio (95% CI) 2.95 (2.28 to 3.81)."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: el desenlace primario (episodios de síncope a 1 año) no mostró diferencia significativa.",
        "Correcta: el desenlace primario fue neutro, pero la detección de arritmias clínicamente relevantes casi se triplicó con el parche.",
        "No: la detección de arritmias fue muy superior con el parche, y la tasa de uso de registrador implantable fue similar entre grupos.",
        "No: la mortalidad fue un desenlace secundario, no el primario, y debe interpretarse con cautela."
      ]
    },
    {
      "id": "mi-c228",
      "tipo": "critica",
      "topic": "Síncope · ASPIRED: por qué extender la monitorización a los 14 días completos",
      "difficulty": "avanzada",
      "src": "nejm_aspired26",
      "vignette": "A un paciente con síncope inexplicado se le indica un parche de monitorización ECG ambulatoria por 14 días. Al día 7 pregunta si puede retirarlo porque <span class='hy'>ya lleva una semana sin síntomas</span> y cree que eso equivale a un monitoreo completo. Según los datos del ensayo ASPIRED, ¿cuál es la orientación más precisa?",
      "options": [
        "Puede retirarlo al día 7, porque más del 98 % de las arritmias relevantes se detectan en las primeras 72 horas, antes de completar la primera semana",
        "Debe retirarlo al día 7 si tiene buena adherencia, ya que extender el registro a la segunda semana solo aumenta falsos positivos sin ningún beneficio diagnóstico",
        "Debe cambiarlo de inmediato por un Holter convencional de 24 horas, porque el parche pierde toda capacidad de análisis después de la primera semana",
        "Conviene completar los 14 días: aunque la mayoría se detecta en 7 días, la segunda semana aporta un 28 % más"
      ],
      "correct": 3,
      "whyCorrect": "En el ensayo ASPIRED, el 72 % de las arritmias clínicamente relevantes se detectaron en los primeros 7 días, pero un 28 % adicional se identificó durante la segunda semana de monitorización, con un número necesario a monitorizar de aproximadamente 7 para detectar una arritmia relevante, por lo que retirar el dispositivo al día 7 dejaría sin diagnosticar a una proporción considerable de pacientes.",
      "pearl": "En ASPIRED, el 72 % de las arritmias relevantes se detectaron en la primera semana, pero el 28 % restante solo apareció en la segunda: por eso conviene completar los 14 días.",
      "trap": "Suponer que «una semana sin síntomas» equivale a un monitoreo completo, cuando casi un tercio de las arritmias relevantes solo se detectan en la segunda semana.",
      "cita": [
        {
          "donde": "Reed MJ et al. (ASPIRED). Sección «Patient-Reported Outcomes».",
          "texto": "The majority of clinically relevant cardiac arrhythmias (131 of 183 [72%]) were detected within 7 days, with a further 52 (28%) identified during the second week of device monitoring."
        },
        {
          "donde": "Reed MJ et al. (ASPIRED). Discusión.",
          "texto": "Around one in five monitored participants had a clinically relevant arrhythmia, with a number needed to monitor of approximately seven."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: la mayoría se detecta en la primera semana, pero no el 98 % en 72 horas; además, el 28 % restante se identifica en la segunda semana.",
        "No: la segunda semana aporta un 28 % adicional de arritmias clínicamente relevantes, no solo falsos positivos.",
        "No: el parche sigue siendo analizable más allá de la primera semana; no existe indicación de cambiarlo por Holter de 24 h.",
        "Correcta: el 72 % de las arritmias relevantes se detecta en 7 días, pero el 28 % restante solo en la segunda semana, con NNM de aproximadamente 7."
      ]
    },
    {
      "id": "mi-c229",
      "tipo": "diagnostico",
      "topic": "Síncope · ECG de alto riesgo: bloqueo bifascicular y bradicardia sinusal inapropiada",
      "difficulty": "residencia",
      "src": "nejm_sincope26",
      "vignette": "Hombre de 58 años consulta tras un síncope súbito sin pródromos. Está asintomático y estable, pero su ECG muestra <span class='hy'>bloqueo completo de rama derecha con hemibloqueo anterosuperior izquierdo</span> y frecuencia sinusal de 44 lpm, sin tomar fármacos cronotrópicos negativos. ¿Cómo debe interpretarse y manejarse este ECG?",
      "options": [
        "Son hallazgos sugestivos de síncope arrítmico (bloqueo bifascicular y bradicardia sinusal inapropiada sin fármacos) que justifican hospitalización y estudio cardiológico",
        "Corresponden a variantes crónicas benignas de la conducción en mayores de 55 años, con control ambulatorio por medicina general",
        "La bradicardia sinusal entre 40 y 50 lpm descarta causa arrítmica mientras no haya bloqueo AV completo o pausa mayor de 5 segundos",
        "El bloqueo bifascicular solo sugiere síncope arrítmico si se acompaña de elevación del ST o QTc mayor de 500 ms"
      ],
      "correct": 0,
      "whyCorrect": "Tanto el bloqueo bifascicular (bloqueo de rama derecha o izquierda combinado con hemibloqueo anterior o posterior izquierdo) como la bradicardia sinusal inapropiada asintomática de 40-50 lpm sin fármacos cronotrópicos negativos son hallazgos del ECG que sugieren síncope arrítmico de alto riesgo y justifican ingreso para evaluación y monitorización.",
      "pearl": "Bloqueo bifascicular y bradicardia sinusal 40-50 lpm sin fármacos son, cada uno por separado, hallazgos de ECG que sugieren síncope arrítmico de alto riesgo.",
      "trap": "Minimizar el bloqueo bifascicular o la bradicardia leve como hallazgos benignos aislados en el adulto mayor, sin ingresarlo a estudio.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Tabla 1 «Clinical Features That Can Suggest a Diagnosis on Initial Evaluation», p. 586.",
          "texto": "ECG findings suggesting arrhythmic syncope: Bifascicular block (defined as either left or right bundle-branch block combined with left anterior or left posterior fascicular block)... Asymptomatic mild inappropriate sinus bradycardia (40–50 beats/min) or slow atrial fibrillation (40–50 beats/min) in the absence of negatively chronotropic medications."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "Correcta: bloqueo bifascicular y bradicardia sinusal inapropiada 40-50 lpm sin fármacos sugieren síncope arrítmico de alto riesgo.",
        "No: el bloqueo bifascicular en un paciente con síncope es un marcador clásico de alto riesgo arrítmico, no una variante benigna.",
        "No: la bradicardia sinusal 40-50 lpm sin fármacos ya sugiere por sí sola síncope arrítmico, sin necesidad de bloqueo AV completo.",
        "No: el bloqueo bifascicular es un criterio de alto riesgo independiente, no condicionado a otros hallazgos de ECG."
      ]
    },
    {
      "id": "mi-c230",
      "tipo": "conducta",
      "topic": "Síncope · Síndrome del seno carotídeo traumático confirmado: marcapasos y desprescripción",
      "difficulty": "avanzada",
      "src": "nejm_sincope26",
      "vignette": "Hombre de 75 años con hipertensión (en tratamiento con antihipertensivos y un antidepresivo) tuvo dos síncopes con trauma craneofacial. Con ECG y ecocardiograma basales normales, el masaje del seno carotídeo en bipedestación reproduce pérdida de consciencia con <span class='hy'>una pausa cardíaca de 4,0 segundos</span>. ¿Cuál es la conducta terapéutica más adecuada?",
      "options": [
        "Iniciar fludrocortisona y midodrina como monoterapia y diferir cualquier dispositivo hasta completar 2 años de registro con monitor implantable",
        "Implantar un desfibrilador automático por el trauma mayor, manteniendo sin cambios los antihipertensivos y el antidepresivo",
        "Implantar un marcapasos bicameral por síndrome del seno carotídeo cardioinhibitorio traumático, junto con ajuste de los fármacos que favorecen hipotensión",
        "Realizar ablación de venas pulmonares y añadir un betabloqueador oral para el reflejo vasovagal residual"
      ],
      "correct": 2,
      "whyCorrect": "Con el mecanismo ya confirmado (pausa ≥ 3 segundos con pérdida de consciencia durante el masaje en bipedestación), lo razonable es proceder al implante de un marcapasos bicameral, junto con la modificación de los posibles fármacos culpables (antihipertensivos y antidepresivos) para manejar también el componente ortostático, dado que el síncope complejo con múltiples mecanismos coexistentes es frecuente en adultos mayores.",
      "pearl": "Ante síndrome del seno carotídeo cardioinhibitorio confirmado y traumático, el marcapasos se acompaña siempre de revisar y ajustar los fármacos que favorecen hipotensión.",
      "trap": "Colocar el marcapasos sin desprescribir los fármacos hipotensores, dejando sin tratar el componente ortostático coexistente.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Sección «Conclusion», p. 589.",
          "texto": "Such a diagnosis would be established with a cardiac pause of at least 3 seconds during upright carotid sinus massage during which the patient would lose consciousness... given the patient's age and injuries, it would be reasonable to proceed directly to implantation of a dual-chamber cardiac pacemaker for syncope attributed to carotid sinus syndrome, coupled with modification of possible culprit medications (antihypertensive and antidepressant medications) to manage orthostatic hypotension."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: el mecanismo ya está confirmado; diferir el marcapasos solo expone a nuevos traumas graves.",
        "No: el desfibrilador se indica para arritmias ventriculares o alto riesgo de muerte súbita, no para bradicardia por seno carotídeo.",
        "Correcta: con el mecanismo confirmado, se procede al marcapasos bicameral junto con la desprescripción de los fármacos hipotensores.",
        "No: la ablación de venas pulmonares es para fibrilación auricular, y el betabloqueador empeoraría la bradicardia y la hipotensión."
      ]
    },
    {
      "id": "mi-c231",
      "tipo": "conducta",
      "topic": "Síncope · Qué antihipertensivos tienen menor riesgo de eventos hipotensores en el adulto mayor",
      "difficulty": "residencia",
      "src": "nejm_sincope26",
      "vignette": "Mujer de 79 años con hipertensión y dos síncopes ortostáticos recientes toma hidroclorotiazida, prazosina y amitriptilina. Se decide suspender el diurético y el antidepresivo tricíclico, pero <span class='hy'>necesita mantener control antihipertensivo con el menor riesgo de hipotensión</span>. ¿Qué clases farmacológicas tienen el menor riesgo de eventos hipotensores?",
      "options": [
        "Diuréticos tiazídicos en dosis bajas y antagonistas alfa-adrenérgicos de liberación prolongada",
        "Betabloqueadores cardioselectivos y vasodilatadores arteriales directos",
        "Antagonistas de los receptores de mineralocorticoides combinados con nitratos de acción prolongada",
        "Inhibidores de la enzima convertidora de angiotensina y bloqueadores de los canales de calcio"
      ],
      "correct": 3,
      "whyCorrect": "Una revisión sistemática de 78 estudios en adultos mayores mostró que, de todos los antihipertensivos, los inhibidores de la enzima convertidora de angiotensina (OR 0,85) y los bloqueadores de los canales de calcio (OR 0,81) tienen el menor riesgo de eventos hipotensores, mientras que diuréticos, alfa-bloqueadores, betabloqueadores, vasodilatadores y nitratos están entre los fármacos culpables frecuentes.",
      "pearl": "En adultos mayores con síncope, los IECA y los calcioantagonistas son los antihipertensivos con menor riesgo de eventos hipotensores.",
      "trap": "Elegir diuréticos, alfa-bloqueadores, betabloqueadores o nitratos como «antihipertensivo seguro» en un paciente con síncope ortostático reciente.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Sección «Management and Treatment», p. 587.",
          "texto": "A large systematic review of 78 studies involving older adults showed that of all antihypertensive agents, the lowest risks of hypotensive events were associated with angiotensin-converting–enzyme inhibitors (odds ratio, 0.85; 95% CI, 0.81 to 0.89) and calcium-channel blockers (odds ratio, 0.81; 95% CI, 0.74 to 0.90)."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: los diuréticos y los alfa-bloqueadores están entre los principales culpables de hipotensión ortostática.",
        "No: los vasodilatadores y, con frecuencia, los betabloqueadores se asocian a hipotensión y bradicardia en el adulto mayor.",
        "No: los nitratos figuran entre los fármacos culpables de síncope y caídas en el adulto mayor.",
        "Correcta: los IECA (OR 0,85) y los calcioantagonistas (OR 0,81) tienen el menor riesgo de eventos hipotensores entre los antihipertensivos."
      ]
    },
    {
      "id": "mi-c232",
      "tipo": "conducta",
      "topic": "Síncope · Tratamiento farmacológico de la hipotensión ortostática persistente",
      "difficulty": "avanzada",
      "src": "nejm_sincope26",
      "vignette": "Hombre de 70 años con disfunción autonómica e hipotensión ortostática sintomática persiste limitado pese a hidratación, sal y desprescripción de vasodilatadores. Se evalúa iniciar <span class='hy'>terapia farmacológica dirigida a los síntomas ortostáticos</span>. ¿Qué perfil de eficacia corresponde a los principales agentes disponibles?",
      "options": [
        "Fludrocortisona y piridostigmina son los únicos con evidencia definitiva de reducción consistente de síntomas, mientras midodrina carece de eficacia demostrada",
        "Droxidopa y midodrina redujeron consistentemente los síntomas ortostáticos, mientras atomoxetina y fludrocortisona mostraron eficacia moderada",
        "Octreótida en monoterapia es el agente de primera línea por su evidencia sólida en ensayos aleatorizados",
        "Los betabloqueadores y los diuréticos ahorradores de potasio son la terapia más consistente al modular el tono venoso esplácnico"
      ],
      "correct": 1,
      "whyCorrect": "En la revisión de estudios sobre hipotensión ortostática, droxidopa y midodrina redujeron de forma consistente los síntomas ortostáticos; atomoxetina y fludrocortisona mostraron eficacia moderada, sin evidencia definitiva para esta última; y piridostigmina con octreótida mostraron solo potencial en casos refractarios, sin evidencia robusta.",
      "pearl": "Droxidopa y midodrina son los fármacos con reducción más consistente de síntomas ortostáticos; piridostigmina + octreótida solo tienen potencial en refractarios, sin evidencia robusta.",
      "trap": "Invertir la jerarquía de evidencia, subestimando midodrina y sobreestimando piridostigmina u octreótida como primera línea.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Secciones «Management and Treatment» y «Areas of Uncertainty», p. 587-589.",
          "texto": "droxidopa and midodrine therapy each consistently reduced orthostatic symptoms; atomoxetine and fludrocortisone each showed moderate efficacy; and pyridostigmine and octreotide, as combination therapy, showed potential for the treatment of refractory orthostatic hypotension, but robust evidence for use was lacking."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: invierte la jerarquía de evidencia al subestimar midodrina y sobreestimar fludrocortisona/piridostigmina.",
        "Correcta: droxidopa y midodrina reducen consistentemente los síntomas; atomoxetina y fludrocortisona tienen eficacia moderada.",
        "No: octreótida carece de evidencia robusta y no es de primera línea en monoterapia.",
        "No: los betabloqueadores y diuréticos empeoran la hipotensión ortostática en lugar de tratarla."
      ]
    },
    {
      "id": "mi-c233",
      "tipo": "diagnostico",
      "topic": "Síncope · MAPA de 24 horas: el hallazgo con mayor especificidad para síncope reflejo",
      "difficulty": "avanzada",
      "src": "nejm_sincope26",
      "vignette": "Mujer de 51 años con episodios recurrentes de sospecha de síncope reflejo, examen y ECG normales, sin cardiopatía estructural, se somete a un monitoreo ambulatorio de presión arterial de 24 horas. ¿Qué hallazgo del MAPA tiene una <span class='hy'>especificidad del 91 %</span> para apoyar el diagnóstico de síncope reflejo?",
      "options": [
        "Uno o más descensos diurnos de la presión sistólica por debajo de 90 mmHg",
        "Un patrón «dipper» nocturno fisiológico, con caída del 10 % de la presión arterial media durante el sueño",
        "Un aumento de la presión diastólica mayor de 20 mmHg durante las primeras horas de la mañana",
        "Una variabilidad de la presión sistólica menor de 5 mmHg durante las 24 horas, sin episodios sintomáticos"
      ],
      "correct": 0,
      "whyCorrect": "En un estudio transversal con pacientes con síncope reflejo establecido, presentar uno o más descensos diurnos de la PAS por debajo de 90 mmHg mostró una especificidad del 91 % (y sensibilidad del 32 %) para el diagnóstico de síncope reflejo.",
      "pearl": "Uno o más descensos diurnos de PAS < 90 mmHg en el MAPA tienen 91 % de especificidad para síncope reflejo (sensibilidad 32 %).",
      "trap": "Confundir el patrón «dipper» nocturno fisiológico, o la variabilidad tensional baja, con un hallazgo diagnóstico de síncope reflejo.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Sección «Risk Stratification», p. 585.",
          "texto": "In one cross-sectional diagnosis study involving patients with established reflex syncope, one or more daytime decreases in the systolic blood pressure to less than 90 mm Hg carried a 91% specificity and 32% sensitivity for the diagnosis of reflex syncope."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "Correcta: uno o más descensos diurnos de PAS < 90 mmHg tienen 91 % de especificidad para síncope reflejo.",
        "No: el patrón dipper nocturno (caída del 10 %) es fisiológico y no diagnostica síncope reflejo.",
        "No: el ascenso diastólico matutino no identifica el fenotipo hipotensivo reflejo.",
        "No: una baja variabilidad de 24 horas no caracteriza el síncope reflejo hipotensivo."
      ]
    },
    {
      "id": "mi-c234",
      "tipo": "conducta",
      "topic": "Síncope · Alto riesgo sin unidad de síncope disponible: por qué se prefiere la hospitalización general en nuestro medio",
      "difficulty": "dificil",
      "src": "udea_sincope_gandara",
      "vignette": "Hombre de 62 años consulta a urgencias tras un síncope de 1 minuto mientras estaba sentado, con un pródromo de apenas <span class='hy'>6 segundos</span>. Tiene infarto de miocardio hace 2 años con FEVI 38 %, PA actual 118/74 mmHg y tacto rectal sin sangrado. El ECG muestra ritmo sinusal sin isquemia aguda, QTc 430 ms y QRS 100 ms. La institución no cuenta con unidad de síncope. ¿Cuál es la conducta más apropiada?",
      "options": [
        "Riesgo bajo porque el ECG actual no muestra isquemia aguda, la PAS es > 90 mmHg y el tacto rectal es normal; esto basta para dar de alta con educación y control ambulatorio diferido por consulta externa, sin importar los antecedentes cardiológicos previos",
        "Alto riesgo por criterio mayor (cardiopatía estructural/infarto previo con FEVI baja), reforzado por criterios menores (síncope en sedestación y pródromo < 10 s); ante la falta habitual de unidades de síncope en nuestro medio, corresponde hospitalización general para monitorización y estudio",
        "Alto riesgo exclusivamente por el QTc de 430 ms, lo que por sí solo indica implante directo de cardiodesfibrilador sin necesidad de estudio electrofisiológico previo ni valoración por cardiología especializada",
        "Riesgo intermedio elegible para alta directa si una escala de riesgo (como la de San Francisco) arroja un puntaje bajo, ya que estas escalas reemplazan por completo al juicio clínico individualizado del médico tratante"
      ],
      "correct": 1,
      "whyCorrect": "La cardiopatía estructural con FEVI baja e infarto previo es un criterio mayor de alto riesgo, y se suma a criterios menores como el síncope en sedestación y el pródromo corto (< 10 s). La ausencia habitual de unidades de síncope en los centros de nuestro medio hace que la conducta más probable sea el cuidado hospitalario general para la mayoría de estos pacientes, en lugar de un protocolo de observación corta especializada.",
      "pearl": "Ante alto riesgo sin unidad de síncope disponible (lo habitual en Colombia), la conducta más probable es la hospitalización general, no solo la observación corta.",
      "trap": "Pasar por alto el antecedente mayor de cardiopatía estructural y dar de alta solo porque el ECG actual, la PAS y el tacto rectal son normales en el momento de la evaluación.",
      "cita": [
        {
          "donde": "Gándara Ricardo JA. Síncope: abordaje diagnóstico. Sección «Enfoque inicial en Urgencias», p. 395.",
          "texto": "la no disponibilidad de unidades de síncope en la gran mayoría de centros en nuestro medio, por lo tanto lo más probable es el cuidado hospitalario general para la gran mayoría de pacientes."
        },
        {
          "donde": "Gándara Ricardo JA. Síncope: abordaje diagnóstico. Figura 2, p. 395-396.",
          "texto": "Menor (solo de alto riesgo si se asocia con cardiopatía estructural o ECG anormal): • Sin síntomas previos o con pródromos cortos (< 10 s) • Historia familiar de muerte súbita cardiaca prematura • Síncope en sedestación"
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: ignora el antecedente mayor de infarto previo con FEVI baja y los criterios menores presentes.",
        "Correcta: criterio mayor (cardiopatía estructural) más criterios menores, en un medio sin unidades de síncope, orientan a hospitalización general.",
        "No: un QTc de 430 ms no cumple el corte mayor de QT largo (> 460 ms) ni indica CDI directo.",
        "No: las escalas de riesgo no sustituyen el juicio clínico ante criterios mayores de alto riesgo."
      ]
    },
    {
      "id": "mi-c235",
      "tipo": "diagnostico",
      "topic": "Síncope · Pseudosíncope psicógeno: duración prolongada, ojos cerrados y signos vitales normales o altos",
      "difficulty": "residencia",
      "src": "udea_sincope_neuro_cap23",
      "vignette": "Mujer de 26 años consulta por «desmayos» diarios frente a familiares que duran entre 8 y 12 minutos. Durante un episodio presenciado en sala de observación, mantiene <span class='hy'>los ojos firmemente cerrados</span>, no responde al llamado verbal, pero conserva PA de 126/80 mmHg y FC de 94 lpm, sin palidez, diaforesis ni cianosis, y sin pródromos autonómicos típicos. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Síncope vasovagal prolongado por respuesta vaso-depresora severa con conservación compensatoria del gasto cardíaco",
        "Cataplexia secundaria a narcolepsia, definida por aparente inconsciencia prolongada con estabilidad hemodinámica",
        "Ataque isquémico transitorio vertebrobasilar, que causa pérdida prolongada de la conciencia aislada sin signos focales",
        "Pseudosíncope psicógeno (trastorno funcional): se distingue por larga duración, ojos cerrados durante el evento y signos vitales normales o elevados"
      ],
      "correct": 3,
      "whyCorrect": "El pseudosíncope psicógeno simula una pérdida de conciencia sin hipoperfusión cerebral global real. Sus rasgos característicos incluyen duración prolongada (varios minutos), ojos cerrados durante el episodio, ausencia de pródromos autonómicos típicos y presión arterial y frecuencia cardíaca normales o incluso elevadas.",
      "pearl": "En el trastorno funcional (pseudosíncope), los ojos suelen permanecer cerrados y los signos vitales son normales o altos; en el síncope verdadero los ojos suelen abrirse y hay hipotensión y/o bradicardia.",
      "trap": "Catalogar como síncope vasovagal prolongado un episodio de minutos de duración con signos vitales normales y ojos cerrados.",
      "cita": [
        {
          "donde": "Cartagena Agudelo Y, Silva Ríos J. Síncope (Capítulo 23). Sección «Otros diagnósticos diferenciales neurológicos — Trastorno funcional», p. 374.",
          "texto": "Trastorno funcional: hay una aparente pérdida de conciencia. Sus características distintivas son: los ojos permanecen cerrados durante el evento, la duración es prolongada (varios minutos), no hay cambios hemodinámicos significativos (la presión arterial y la frecuencia cardíaca son normales o elevadas) y no hay pródromos autonómicos típicos."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: el síncope vasovagal es breve y cursa con hipotensión y/o bradicardia, no con signos vitales normales o altos.",
        "No: la cataplexia se desencadena por emociones fuertes y no cursa con episodios diarios de minutos de duración sin desencadenante emocional.",
        "No: un AIT vertebrobasilar casi nunca causa pérdida global de conciencia aislada sin déficits focales de tronco.",
        "Correcta: duración prolongada, ojos cerrados y signos vitales normales o elevados definen el trastorno funcional (pseudosíncope)."
      ]
    },
    {
      "id": "mi-c236",
      "tipo": "diagnostico",
      "topic": "Síncope · Cataplexia frente a síncope situacional por risa: conciencia preservada sin amnesia",
      "difficulty": "residencia",
      "src": "udea_sincope_gandara",
      "vignette": "Un hombre de 41 años relata caídas súbitas al reír intensamente, durante las cuales pierde por completo el tono muscular y no puede responder por unos segundos; sin embargo, al recuperarse <span class='hy'>recuerda exactamente toda la conversación</span> ocurrida alrededor, sin ningún grado de amnesia ni confusión. ¿Cuál es la entidad que explica mejor este cuadro?",
      "options": [
        "Síndrome de robo de la subclavia, caracterizado por pérdida flácida provocada por la risa sin signos neurológicos focales",
        "Síncope situacional por risa, puesto que la conservación de la conciencia y la ausencia de amnesia definen el síncope reflejo",
        "Cataplexia: pérdida súbita del tono muscular desencadenada por emociones fuertes, con conciencia preservada y sin amnesia posterior",
        "Ataque isquémico transitorio carotídeo, que produce de manera característica caídas aisladas por hipoperfusión global"
      ],
      "correct": 2,
      "whyCorrect": "La cataplexia produce una caída súbita con pérdida del tono muscular desencadenada por emociones intensas (especialmente la risa), pero la persona conserva la conciencia y no presenta amnesia posterior, lo que la separa de una verdadera pérdida transitoria de la conciencia.",
      "pearl": "En la cataplexia la conciencia está preservada y no hay amnesia del evento; en el síncope situacional por risa sí hay pérdida real de la conciencia con amnesia del período.",
      "trap": "Llamar «síncope situacional» a un cuadro sin pérdida real de la conciencia ni amnesia, solo porque el desencadenante es emocional.",
      "cita": [
        {
          "donde": "Gándara Ricardo JA. Síncope: abordaje diagnóstico. Tabla 2, p. 391.",
          "texto": "Cataplexia | Caídas con parálisis flácida y sin respuesta, pero sin amnesia posterior."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: el robo de la subclavia cursa con signos neurológicos focales, no con un desencadenante emocional puro sin amnesia.",
        "No: el síncope situacional sí implica pérdida real de la conciencia y amnesia del período de inconsciencia.",
        "Correcta: la cataplexia conserva la conciencia y no deja amnesia posterior, a diferencia del síncope verdadero.",
        "No: un AIT carotídeo casi nunca causa pérdida de conciencia y se presenta con signos neurológicos focales acusados."
      ]
    },
    {
      "id": "mi-c237",
      "tipo": "conducta",
      "topic": "Síncope · Midodrina frente a fludrocortisona en hipotensión ortostática neurogénica persistente",
      "difficulty": "avanzada",
      "src": "udea_sincope_neuro_cap23",
      "vignette": "Un hombre de 67 años con falla autonómica por enfermedad de Parkinson persiste con síncopes ortostáticos diarios pese a hidratación, sal, medias de compresión y elevación de la cabecera. ¿Qué fármaco ofrece el perfil de seguridad más adecuado para iniciar, y qué advertencia práctica debe darse al prescribirlo?",
      "options": [
        "Midodrina (agonista α₁, aprobada por la FDA desde 1996): es la estrategia más segura por su duración de acción corta (3–3,5 h); debe evitarse dentro de las 3 a 4 horas previas a acostarse por riesgo de hipertensión supina",
        "Fludrocortisona de forma crónica: aprobada por la FDA como 1.ª línea en hipotensión ortostática neurogénica, sin riesgo de hipokalemia, hipertrofia ventricular ni nefrotoxicidad a largo plazo",
        "Droxidopa, disponible ampliamente en nuestro medio: es la primera opción farmacológica por su efecto mineralocorticoide sostenido de 12 horas y su perfil de seguridad renal",
        "Metoprolol de liberación prolongada, fármaco de elección para producir vasoconstricción periférica sostenida y corregir la hipotensión ortostática en este tipo de pacientes"
      ],
      "correct": 0,
      "whyCorrect": "Tras agotar medidas no farmacológicas, la midodrina es la opción disponible más segura en nuestro medio, por su acción corta (3–3,5 h) que permite usarla en las horas de mayor actividad y evitarla antes de dormir. La fludrocortisona no está aprobada por la FDA para hipotensión ortostática por su riesgo de fibrosis cardíaca y renal, nefrotoxicidad, hipertensión supina e hipokalemia.",
      "pearl": "Midodrina (3–3,5 h de acción): no debe tomarse 3-4 horas antes de dormir por riesgo de hipertensión supina. Fludrocortisona: sin aprobación FDA para HO, con riesgo renal, cardíaco e hipokalemia.",
      "trap": "Asumir que la fludrocortisona es de primera línea aprobada para hipotensión ortostática, o que la droxidopa ya está disponible en nuestro medio.",
      "cita": [
        {
          "donde": "Cartagena Agudelo Y, Silva Ríos J. Síncope (Capítulo 23). Sección «Manejo del síncope por ortostatismo», p. 376-377.",
          "texto": "Midodrina: agonista selectivo de los receptores adrenérgicos α1, aumenta la presión arterial de 10 mm Hg a 30 mm Hg 1 hora después, aprobado por la FDA desde 1996. ... Duración de la acción: 3–3.5 horas. ... Efectos adversos: hipertensión arterial (HTA) supina (no deben tomarlo dentro de las 3 a 4 horas antes de acostarse) ... Fludrocortisona: ... No está aprobada por la FDA para el manejo de hipotensión ortostática por el perfil de efectos adversos, principalmente porque produce inflamación y fibrosis cardiaca y renal, además de un efecto nefrotóxico directo."
        },
        {
          "donde": "Cartagena Agudelo Y, Silva Ríos J. Síncope (Capítulo 23). Sección «Manejo del síncope por ortostatismo», p. 377.",
          "texto": "Existe una tercera estrategia farmacológica que aún no está en nuestro medio, la droxidopa, un aminoácido sintético oral que se convierte en norepinefrina, con tiempo de vida media corto."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "Correcta: la midodrina es la estrategia disponible más segura, pero no debe tomarse 3-4 h antes de acostarse por hipertensión supina.",
        "No: la fludrocortisona carece de aprobación FDA para HO y conlleva riesgo de hipertrofia ventricular, hipokalemia y nefrotoxicidad.",
        "No: la droxidopa aún no está disponible en nuestro medio y es un profármaco de norepinefrina, no un mineralocorticoide.",
        "No: los betabloqueadores pueden empeorar la hipotensión y la bradicardia en hipotensión ortostática."
      ]
    },
    {
      "id": "mi-c238",
      "tipo": "diagnostico",
      "topic": "Síncope · Utilidad real de la mesa basculante: no sirve para vigilar la respuesta al tratamiento",
      "difficulty": "dificil",
      "src": "udea_sincope_gandara",
      "vignette": "Una mujer de 32 años con síncope vasovagal típico recibe educación y maniobras de contrapresión. En control pide repetir una mesa basculante (tilt test) <span class='hy'>«para comprobar si ya se curó»</span> y pregunta por qué no le ordenaron un electroencefalograma. ¿Cuál es la respuesta correcta?",
      "options": [
        "El tilt test es el método estándar para vigilar la respuesta al tratamiento y un resultado negativo descarta definitivamente el síncope reflejo en cualquier paciente",
        "El EEG debe pedirse en todo síncope vasovagal, como parte obligatoria de la evaluación rutinaria inicial, independientemente de la sospecha clínica de crisis epiléptica",
        "El tilt test carece por completo de utilidad para evaluar la hipotensión ortostática retardada o para diferenciar el pseudosíncope psicógeno de las crisis convulsivas en cualquier escenario",
        "El tilt test tiene un rendimiento muy pobre para valorar la respuesta al tratamiento (no se aconseja para ello) y un resultado negativo no descarta el síncope reflejo; el EEG solo se solicita ante alta sospecha de crisis epiléptica"
      ],
      "correct": 3,
      "whyCorrect": "La mesa basculante se reserva para valorar fallo autonómico (hipotensión ortostática retardada, POTS) o diferenciar el pseudosíncope psicógeno y las crisis epilépticas cuando persisten dudas tras la evaluación inicial, pero su rendimiento para vigilar la eficacia terapéutica es muy pobre y no se aconseja para ese fin; además, la ausencia de síncope durante la prueba no descarta un mecanismo neuralmente mediado. El EEG no forma parte de la evaluación rutinaria del síncope.",
      "pearl": "El tilt test sirve para evaluar hipotensión ortostática retardada, POTS y diferenciar pseudosíncope/convulsiones — pero NO para vigilar respuesta al tratamiento ni para «confirmar la curación».",
      "trap": "Pedir un tilt test de control para verificar si el paciente «ya se curó», o solicitar un EEG de rutina sin sospecha clínica de epilepsia.",
      "cita": [
        {
          "donde": "Gándara Ricardo JA. Síncope: abordaje diagnóstico. Sección «Mesa basculante o tilt test», p. 399-400.",
          "texto": "la ausencia de síncope durante la misma no descarta mecanismos neuralmente mediados. ... Su rendimiento es muy pobre para valorar la respuesta al tratamiento, por lo cual no se aconseja para este fin."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: un tilt test negativo no descarta síncope reflejo, y su rendimiento para seguir la respuesta terapéutica es muy pobre.",
        "No: el EEG no forma parte de la evaluación rutinaria del síncope; solo se pide ante alta sospecha de crisis epiléptica.",
        "No: justamente la HO retardada, el POTS y la diferenciación con pseudosíncope/convulsiones son los usos útiles del tilt test.",
        "Correcta: el tilt test no sirve para vigilar la respuesta al tratamiento y un resultado negativo no excluye el síncope reflejo."
      ]
    },
    {
      "id": "mi-c239",
      "tipo": "diagnostico",
      "topic": "Síncope · Patrón de Brugada tipo 1 y otras banderas rojas electrocardiográficas de síncope arrítmico",
      "difficulty": "avanzada",
      "src": "nejm_sincope26",
      "vignette": "Un hombre de 38 años acude tras un síncope súbito en reposo sin pródromos. En el ECG de 12 derivaciones se observa ritmo sinusal, FC 66 lpm y <span class='hy'>elevación del segmento ST con morfología tipo 1 en V1–V3</span>, sin dolor torácico. ¿Cómo se interpreta este trazado y qué otros hallazgos electrocardiográficos obligan a descartar síncope arrítmico grave?",
      "options": [
        "Variante normal en adultos jóvenes sin significado patológico, salvo que coexista además con un bloqueo incompleto de rama derecha visible en V1",
        "Patrón de Brugada tipo 1 (bandera roja mayor arrítmica); otras banderas incluyen bloqueo AV Mobitz II o completo, pausa sinusal > 3 s, QRS preexcitado, QTc < 340 ms o > 460 ms y ondas épsilon",
        "Hallazgo típico de estenosis aórtica moderada, que en ausencia de síntomas permite egreso ambulatorio directo con Holter de 24 horas y cita de control",
        "Trazado clásico de pericarditis aguda difusa, que solo requiere manejo con AINE y colchicina, sin necesidad de monitorización electrocardiográfica intrahospitalaria"
      ],
      "correct": 1,
      "whyCorrect": "La elevación del ST con morfología tipo 1 en V1–V3 corresponde al patrón de Brugada tipo 1, predictor mayor de síncope arrítmico y muerte súbita. Otros hallazgos electrocardiográficos de alto riesgo incluyen bloqueo AV Mobitz II o de tercer grado, pausas sinusales > 3 s, QRS preexcitado, QTc corto (< 340 ms) o largo (> 460 ms), taquicardia ventricular y ondas épsilon.",
      "pearl": "Brugada tipo 1 (ST elevado en V1-V3) es una bandera roja mayor de síncope arrítmico; se agrupa con Mobitz II/BAV completo, pausas > 3 s, QRS preexcitado, QTc extremo y ondas épsilon.",
      "trap": "Confundir el patrón de Brugada tipo 1 con una variante normal o con hallazgos de pericarditis o estenosis aórtica.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Table 1 (ECG findings suggesting arrhythmic syncope), p. 586.",
          "texto": "ST-segment elevation with type 1 morphology in leads V1, V2, and V3 (Brugada syndrome) / Negative T waves in right precordial leads, epsilon waves suggestive of arrhythmogenic right ventricular cardiomyopathy"
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: el patrón de Brugada tipo 1 no es una variante normal, independientemente del bloqueo de rama.",
        "Correcta: es un patrón de Brugada tipo 1, bandera roja mayor que se agrupa con otros hallazgos arrítmicos de alto riesgo.",
        "No: esta morfología en V1-V3 no corresponde a estenosis aórtica ni permite egreso ambulatorio diferido.",
        "No: la pericarditis cursa con elevación cóncava difusa y descenso del PR, no con este patrón tras síncope en reposo."
      ]
    },
    {
      "id": "mi-c240",
      "tipo": "conducta",
      "topic": "Síncope · Tratamiento del síncope reflejo: maniobras de contrapresión, betabloqueadores poco efectivos y cardioneuroablación emergente",
      "difficulty": "dificil",
      "src": "udea_sincope_neuro_cap23",
      "vignette": "Una mujer de 29 años presenta síncopes vasovagales recurrentes pese a evitar desencadenantes e hidratarse bien, con pródromos claros de náuseas y visión en túnel durante ~20 segundos antes de caer. ¿Cuál es la intervención inicial correcta al aparecer los pródromos, y qué papel tienen los betabloqueadores y la cardioneuroablación?",
      "options": [
        "Iniciar betabloqueadores como 1.ª línea farmacológica obligatoria en esta paciente, por ser considerados la terapia más eficaz disponible en el síncope reflejo puro",
        "Indicar marcapasos bicameral de forma inmediata, antes incluso de intentar las medidas físicas conservadoras, porque previene también la hipotensión vasodepresora pura en la mayoría de los casos descritos",
        "Realizar maniobras de contrapresión física (cruce de piernas, agarre de manos o cuclillas) al inicio de los pródromos; los betabloqueadores han demostrado ser poco efectivos y no se recomiendan, y la cardioneuroablación es una terapia emergente aún en evaluación",
        "Indicar restricción estricta de sal y líquidos en todos los pacientes normotensos con síncope reflejo, como medida preventiva principal para reducir la recurrencia de los episodios"
      ],
      "correct": 2,
      "whyCorrect": "La primera línea en síncope reflejo consiste en educación, hidratación, sal (si no hay hipertensión) y maniobras físicas de contrapresión al notar los pródromos. Los betabloqueadores han demostrado ser poco efectivos y no se recomiendan. La cardioneuroablación de los plexos ganglionares epicárdicos es una intervención prometedora para el síncope reflejo cardioinhibitorio, pero sus ensayos aleatorizados controlados aún están en curso.",
      "pearl": "En síncope reflejo: maniobras de contrapresión al inicio del pródromo sí funcionan; los betabloqueadores NO se recomiendan; la cardioneuroablación es prometedora pero aún en evaluación.",
      "trap": "Indicar betabloqueadores como primera línea farmacológica del síncope reflejo, o marcapasos antes de agotar las medidas físicas y educativas.",
      "cita": [
        {
          "donde": "Cartagena Agudelo Y, Silva Ríos J. Síncope (Capítulo 23). Sección «Manejo del síncope reflejo», p. 374-376.",
          "texto": "Maniobras de contrapresión: son maniobras físicas que el paciente puede realizar ante la aparición de los pródromos para aumentar el gasto cardíaco y la presión arterial, abortando así el episodio. ... Los betabloqueadores han demostrado ser poco efectivos y no se recomiendan."
        },
        {
          "donde": "Kenny RA. Syncope. Sección «Management and Treatment», p. 588.",
          "texto": "Cardioneural ablation is a newer intervention for vagally mediated syncope in which ablation of the epicardial ganglionated plexuses reduces vagal activity; this procedure may be a promising tool for the treatment of bradycardia reflex syncope. Randomized, controlled trials of cardioneural ablation are ongoing"
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: los betabloqueadores han demostrado ser poco efectivos en síncope reflejo y no se recomiendan.",
        "No: el marcapasos se reserva para bradicardia documentada y no corrige la vasodilatación independiente de la frecuencia cardíaca; las medidas físicas van primero.",
        "Correcta: maniobras de contrapresión al inicio del pródromo, sin betabloqueadores, con cardioneuroablación aún en evaluación.",
        "No: la medida correcta en pacientes no hipertensos es aumentar, no restringir, la ingesta de líquidos y sal."
      ]
    },
    {
      "id": "mi-c241",
      "tipo": "conducta",
      "topic": "Síncope · Bloqueo bifascicular con síncope inexplicado: por qué un Holter de 24 h no basta y las escalas no reemplazan el juicio clínico",
      "difficulty": "avanzada",
      "src": "udea_sincope_gandara",
      "vignette": "Un hombre de 71 años presenta un síncope inexplicado sin trauma grave. Su ECG muestra bloqueo de rama derecha con hemibloqueo anterosuperior izquierdo (<span class='hy'>bloqueo bifascicular</span>) y FEVI preservada en el ecocardiograma. Un residente propone dar de alta con Holter de 24 horas, apoyado únicamente en un puntaje bajo de la escala de San Francisco. ¿Cuál es el enfoque más consistente?",
      "options": [
        "Dar alta inmediata con Holter de 24 horas de uso ambulatorio y control por consulta externa, porque un puntaje bajo de la escala de San Francisco autoriza a ignorar por completo el hallazgo del bloqueo bifascicular en el ECG inicial",
        "Solicitar únicamente una mesa basculante para definir si el bloqueo bifascicular obedece a un reflejo vasovagal benigno, antes de considerar cualquier otro estudio adicional",
        "No egresar solo con Holter de 24 h: el bloqueo bifascicular con síncope inexplicado es una bandera roja que suele requerir estudio adicional de la conducción (estudio electrofisiológico o registrador implantable) según el riesgo del paciente; ninguna escala clínica reemplaza al juicio médico",
        "Implantar obligatoriamente un cardiodesfibrilador implantable en todo paciente con bloqueo bifascicular, aunque la FEVI sea preservada y no exista taquicardia ventricular documentada previamente"
      ],
      "correct": 2,
      "whyCorrect": "El bloqueo bifascicular es una alteración significativa de la conducción intraventricular y una bandera roja electrocardiográfica de síncope cardíaco. Un Holter de 24 h suele ser insuficiente para descartar progresión a bloqueo AV paroxístico, por lo que se evalúa estudio adicional dirigido al sistema de conducción según el perfil de riesgo. Las guías de síncope desaconsejan emplear escalas clínicas como única herramienta de estratificación, por encima del juicio clínico individualizado.",
      "pearl": "El bloqueo bifascicular con síncope inexplicado es una alteración significativa de la conducción intraventricular (bandera roja); ninguna escala de riesgo sustituye el juicio clínico para decidir el estudio adicional.",
      "trap": "Confiar en un puntaje bajo de una escala de riesgo para dar de alta a un paciente con una alteración significativa de la conducción cardíaca.",
      "cita": [
        {
          "donde": "Gándara Ricardo JA. Síncope: abordaje diagnóstico. Sección «Enfoque inicial en Urgencias», p. 394.",
          "texto": "las guías más recientes de sincope desaconsejan el empleo de las escalas de riesgo como única herramienta para la estratificación de los pacientes en el servicio de emergencias y proponen métodos clínicos basados en la historia clínica, la exploración física y los hallazgos electrocardiográficos"
        },
        {
          "donde": "Gándara Ricardo JA. Síncope: abordaje diagnóstico. Sección «Enfoque inicial en Urgencias», p. 393-394.",
          "texto": "alteraciones de la conducción intraventricular, significativa por alternancia en el bloqueo de las ramas del haz de His."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: ninguna escala clínica es superior al juicio médico ante una alteración significativa de la conducción como el bloqueo bifascicular.",
        "No: el tilt test no evalúa la progresión a bloqueo AV completo en un paciente de 71 años con bloqueo bifascicular.",
        "Correcta: el bloqueo bifascicular es bandera roja; se evalúa estudio adicional del sistema de conducción, y ninguna escala reemplaza el juicio clínico.",
        "No: el CDI no se indica de forma indiscriminada por bloqueo bifascicular aislado con FEVI preservada sin arritmia ventricular documentada."
      ]
    },
    {
      "id": "mi-c242",
      "tipo": "diagnostico",
      "topic": "Síncope · Selección del monitoreo cardíaco ambulatorio según la frecuencia de los episodios",
      "difficulty": "avanzada",
      "src": "nejm_sincope26",
      "vignette": "Un paciente de 55 años presenta síncopes inexplicados muy esporádicos (<span class='hy'>~1 episodio cada 6 meses</span>) sin causa clara tras la evaluación inicial y sin criterios inmediatos de hospitalización. ¿Qué estrategia de monitoreo ambulatorio se ajusta mejor a la frecuencia de sus síntomas?",
      "options": [
        "Repetir un Holter de 24 horas de forma mensual, porque garantiza un alto rendimiento diagnóstico incluso en eventos tan espaciados en el tiempo como estos",
        "Considerar un registrador cardíaco implantable (ILR), dado que los monitores externos de 1 a 4 semanas se ajustan mejor a episodios semanales o de 1-2 veces al mes y no a eventos semestrales",
        "Descartar cualquier estrategia de monitoreo prolongado y exigir en su lugar 72 horas continuas de observación hospitalaria para correlacionar los síntomas",
        "Solicitar Doppler carotídeo y electroencefalograma seriados cada 6 meses, por considerarse las pruebas con mayor correlación síntoma-ritmo en este contexto"
      ],
      "correct": 1,
      "whyCorrect": "La selección del monitor depende de la frecuencia de los eventos: para episodios diarios o semanales se prefiere Holter o parche externo; para 1-2 eventos al mes, monitoreo externo prolongado de hasta 4 semanas; y para eventos muy infrecuentes (como cada 6 meses), un monitor cardíaco implantable (ILR), que puede tener una batería de hasta 4 años.",
      "pearl": "Frecuencia de eventos guía el monitor: diario/semanal → Holter o parche; 1-2/mes → externo hasta 4 semanas; muy infrecuente (p. ej. semestral) → ILR (batería hasta 4 años).",
      "trap": "Repetir Holter de 24 horas en un paciente con eventos muy espaciados, en quien el rendimiento de ese estudio es bajo por la escasa periodicidad de los síntomas.",
      "cita": [
        {
          "donde": "Kenny RA. Syncope. Sección «Diagnostic Testing», p. 587.",
          "texto": "Given a battery life of up to 4 years in these devices, less-frequent events can be tracked."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: el Holter de 24 h tiene rendimiento bajo en eventos esporádicos como este.",
        "Correcta: para eventos muy infrecuentes (p. ej. semestrales) el ILR, con batería de hasta 4 años, es la estrategia más ajustada.",
        "No: la observación hospitalaria de 72 h no está indicada ni es práctica para eventos que ocurren cada 6 meses.",
        "No: ni el Doppler carotídeo ni el EEG seriados son herramientas de correlación síntoma-ritmo en síncope inexplicado."
      ]
    },
    {
          "id": "mi-c243",
          "tipo": "conducta",
          "topic": "Osteoporosis · Discrepancia regulatoria FDA vs. INVIMA sobre romosozumab y riesgo cardiovascular",
          "difficulty": "residencia",
          "src": "udea_roman_osteo",
          "vignette": "Mujer de 73 años con fractura vertebral T12 reciente y antecedente de infarto agudo de miocardio con stent hace 4 años, actualmente asintomática. DXA con T-score lumbar <span class='hy'>-3,4</span> y cuello femoral -2,9. Se plantea iniciar romosozumab. ¿Qué consideración regulatoria es correcta en el contexto colombiano?",
          "options": [
                  "La FDA y el INVIMA comparten exactamente el mismo criterio de restricción: solo el año previo al evento cardiovascular.",
                  "El INVIMA es más permisivo que la FDA y permite romosozumab sin ninguna restricción en todo paciente con enfermedad cardiovascular estable y controlada, incluso con eventos recientes.",
                  "La FDA solo \"sugiere\" una posible asociación (restricción ligada al año previo), pero en Colombia el INVIMA es más restrictivo frente al antecedente cardiovascular: preferir un osteoformador alternativo como teriparatida.",
                  "Ambas agencias retiraron por completo la advertencia cardiovascular de romosozumab tras los estudios FRAME y ARCH, sin ninguna diferencia regulatoria vigente."
          ],
          "correct": 2,
          "whyCorrect": "El capítulo de Román González (UdeA) describe que la FDA \"sugiere\" que romosozumab \"puede\" asociarse a más eventos cardiovasculares y contraindica su uso ante eventos cardiovasculares en el año previo, mientras que en el medio colombiano el INVIMA adopta una postura más restrictiva frente al antecedente cardiovascular. Ante esa diferencia regulatoria, en pacientes con antecedente cardiovascular (como esta paciente, con IAM con stent) conviene preferir una alternativa como teriparatida, que además es de elección en fractura vertebral aguda dolorosa.",
          "pearl": "FDA vs. INVIMA en romosozumab: la FDA limita su restricción a eventos cardiovasculares en el año previo; en Colombia, el INVIMA es más restrictivo frente al antecedente cardiovascular. Ante esa discrepancia, prefiera un osteoformador alternativo como teriparatida.",
          "trap": "Asumir que basta con que el evento cardiovascular haya ocurrido hace más de 1 año (criterio FDA) para iniciar romosozumab sin considerar la postura más restrictiva del INVIMA en Colombia.",
          "cita": [
                {
                      "donde": "Román González A. Manejo médico de la osteoporosis. Cap. 2, XXXII Curso de Actualización en Ginecología y Obstetricia, UdeA, 2024.",
                      "texto": "la FDA \"sugiere\" que Romosozumab \"puede\" asociarse a más eventos cardiovasculares y contraindica su uso en pacientes con eventos cardiovasculares en el año previo. En nuestro medio, INVIMA indica que no debe usarse en pacientes con..."
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: las dos agencias no comparten el mismo criterio; el texto describe una postura más restrictiva del INVIMA frente al antecedente cardiovascular.",
                "No: es al contrario, el INVIMA adopta la postura más restrictiva frente al antecedente cardiovascular.",
                "Correcta: existe una diferencia regulatoria real entre FDA (restricción ligada al año previo) e INVIMA (postura más restrictiva ante el antecedente cardiovascular), que debe orientar a preferir otro osteoformador en este tipo de pacientes.",
                "No: ninguna de las dos agencias retiró la señal de advertencia cardiovascular de romosozumab."
          ]
    },
    {
          "id": "mi-c244",
          "tipo": "conducta",
          "topic": "Osteoporosis · Switch bisfosfonato oral → terapia anabólica sin periodo de lavado",
          "difficulty": "residencia",
          "src": "lancet_osteo25",
          "vignette": "Mujer de 71 años en alendronato semanal desde hace 4 años con adherencia comprobada, que sufre dos fracturas por fragilidad pese al tratamiento (falla terapéutica confirmada). Se decide iniciar una terapia anabólica. ¿Qué evidencia respalda la conducta sobre el periodo de lavado y la elección entre romosozumab y teriparatida en este escenario?",
          "options": [
                  "Debe suspenderse el alendronato 6-12 meses de lavado antes de iniciar cualquier anabólico, para no atenuar la respuesta ósea posterior al cambio.",
                  "El bisfosfonato oral previo atenúa ~1/3 la ganancia de DMO con romosozumab o teriparatida en el primer año, pero la DMO final de columna y cadera es menor con teriparatida que con romosozumab; no requiere lavado.",
                  "La respuesta anabólica es idéntica para ambos fármacos tras un bisfosfonato oral, así que la elección debe basarse solo en el costo, la disponibilidad local y la preferencia del paciente, sin otro criterio.",
                  "El pretratamiento con bisfosfonato oral potencia la respuesta anabólica de teriparatida muy por encima de la de romosozumab en este escenario clínico."
          ],
          "correct": 1,
          "whyCorrect": "Según el Seminar de The Lancet (2025), un ensayo aleatorizado mostró que el pretratamiento con bisfosfonato oral por 3 años atenúa en cerca de un tercio la ganancia de DMO de columna y cadera tanto con romosozumab como con teriparatida durante los primeros 12 meses, pero la DMO resultante en columna y cadera fue menor con teriparatida que con romosozumab. El cambio se hace sin periodo de lavado.",
          "pearl": "Bisfosfonato oral previo atenúa ~1/3 la respuesta anabólica a romosozumab o teriparatida en el primer año, pero entre ambos, romosozumab logra mayor DMO de columna y cadera que teriparatida; no se requiere lavado para el switch.",
          "trap": "Indicar un periodo de lavado de varios meses antes de iniciar el anabólico tras bisfosfonato oral: la evidencia no lo respalda.",
          "cita": [
                {
                      "donde": "Ye C, Ebeling PR, Kline GA. Osteoporosis (Seminar). The Lancet, 2025;406(10514):2003-2016.",
                      "texto": "pretreatment with an oral bisphosphonate for 3 years attenuated spine and hip BMD treatment to both romosozumab and teriparatide by about one-third over 12 months, but BMD at the spine and hip were lower for teriparatide"
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: el texto no respalda un periodo de lavado previo al cambio.",
                "Correcta: hay atenuación compartida de ~1/3 en el primer año, pero la DMO final de columna y cadera es menor con teriparatida que con romosozumab.",
                "No: la respuesta no es idéntica; la DMO resultante difiere entre ambos fármacos.",
                "No: el pretratamiento atenúa la respuesta a ambos; la DMO final favorece a romosozumab, no a teriparatida."
          ]
    },
    {
          "id": "mi-c245",
          "tipo": "conducta",
          "topic": "Osteoporosis · Switch denosumab → teriparatida en monoterapia (DATA-SWITCH)",
          "difficulty": "residencia",
          "src": "lancet_osteo25",
          "vignette": "Mujer de 74 años en denosumab cada 6 meses durante 3 años, con nueva fractura vertebral. Un médico propone suspender denosumab e iniciar teriparatida en monoterapia. ¿Qué describe la evidencia sobre esta secuencia?",
          "options": [
                  "El pretratamiento con denosumab seguido de teriparatida en monoterapia produce disminución transitoria de DMO en los primeros 12 meses con recuperación parcial a los 24 meses (DATA-SWITCH): secuencia no ideal.",
                  "La secuencia denosumab → teriparatida en monoterapia está formalmente contraindicada por riesgo inmediato de fractura atípica de fémur en el primer mes.",
                  "Teriparatida pierde por completo su biodisponibilidad subcutánea si el paciente recibió un anticuerpo monoclonal como denosumab en los meses previos.",
                  "El estudio DATA-SWITCH demostró que esta secuencia es equivalente en eficacia densitométrica a mantener denosumab de forma indefinida, sin diferencias relevantes en DMO de cadera o columna."
          ],
          "correct": 0,
          "whyCorrect": "El Seminar de The Lancet describe que, en un ensayo aleatorizado, el pretratamiento con denosumab seguido de teriparatida resultó en disminuciones transitorias de la DMO de columna y cadera durante los primeros 12 meses, con recuperación parcial hacia los 24 meses — un efecto atribuido al retiro de denosumab sumado al estímulo inicial de resorción de la teriparatida (DATA-SWITCH). Por eso la secuencia inversa (antirresortivo primero, anabólico después) es considerada menos ideal, aunque es más frecuente en la práctica clínica.",
          "pearl": "Denosumab → teriparatida en monoterapia: pérdida transitoria de DMO en los primeros 12 meses con recuperación parcial a los 24 meses (DATA-SWITCH). No es la secuencia preferida.",
          "trap": "Describir el efecto como una contraindicación absoluta o como pérdida ósea irreversible: el estudio describe un efecto transitorio con recuperación parcial, no una catástrofe permanente.",
          "cita": [
                {
                      "donde": "Ye C, Ebeling PR, Kline GA. Osteoporosis (Seminar). The Lancet, 2025;406(10514):2003-2016.",
                      "texto": "pretreatment with denosumab followed by teriparatide resulted in transient decreases in spine and hip BMD over 12 months with partial recovery by 24 months"
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "Correcta: el efecto descrito es una disminución transitoria de DMO con recuperación parcial a los 24 meses, lo que hace preferible otra secuencia.",
                "No: no se describe como contraindicación por fractura atípica de fémur.",
                "No: no hay alteración de biodisponibilidad subcutánea descrita; el fenómeno es óseo (recambio), no farmacocinético.",
                "No: DATA-SWITCH mostró un efecto transitorio desfavorable frente a otras secuencias, no equivalencia con mantener denosumab."
          ]
    },
    {
          "id": "mi-c246",
          "tipo": "conducta",
          "topic": "Osteoporosis · Criterios para finalizar vacaciones terapéuticas y reiniciar tratamiento",
          "difficulty": "residencia",
          "src": "cor2026_osteo",
          "vignette": "Mujer de 68 años que completó 5 años de alendronato e inició vacaciones terapéuticas hace 2 años. Ahora requiere prednisona 10 mg/día por más de 6 meses y su DXA muestra una caída de DMO en cadera total mayor que el cambio mínimo significativo del equipo, con retorno del T-score a <span class='hy'>≤ -2,5</span>. ¿Qué indica reiniciar el tratamiento antifractura?",
          "options": [
                  "Solo una nueva fractura por fragilidad justifica reiniciar tratamiento; los demás hallazgos densitométricos o clínicos intermedios deben esperar a que se cumplan 3 años fijos de vacaciones, sin excepción.",
                  "Los criterios para finalizar una vacación de bisfosfonatos incluyen: nueva fractura por fragilidad, caída de DMO que supere el cambio mínimo significativo, o aumento del riesgo clínico (glucocorticoides); esta paciente cumple dos de ellos.",
                  "Las vacaciones terapéuticas deben mantenerse un mínimo de 5 años continuos antes de reevaluarse, sin importar los hallazgos clínicos o densitométricos intermedios que aparezcan.",
                  "El uso de glucocorticoides prolongados no es un criterio reconocido para finalizar una vacación terapéutica de bisfosfonatos según estas guías."
          ],
          "correct": 1,
          "whyCorrect": "Las guías norteamericanas comparadas (AACE 2020, BHOF 2022, OCCPG 2023) coinciden en que terminar una vacación de bisfosfonatos y reiniciar tratamiento está indicado ante una nueva fractura por fragilidad, una disminución de DMO que supere el cambio mínimo significativo, o un aumento del riesgo clínico de fractura como el inicio de glucocorticoides. Esta paciente cumple el criterio de DMO (caída > CMS con retorno a T-score ≤ -2,5) y el de riesgo clínico (glucocorticoides prolongados).",
          "pearl": "Criterios para terminar vacaciones y reiniciar: 1) nueva fractura por fragilidad, 2) caída de DMO > cambio mínimo significativo, 3) aumento del riesgo clínico (p. ej. glucocorticoides). No es necesario esperar un tiempo fijo si ya hay un criterio presente.",
          "trap": "Exigir que se cumplan 3 o 5 años fijos de vacaciones antes de reevaluar, ignorando que los criterios clínicos/densitométricos pueden adelantar el reinicio.",
          "cita": [
                {
                      "donde": "Rae GM, Walisser K, Towheed T, Adachi JD. Similarities and Differences Between Three North American Treatment Guidelines for the Management of Osteoporosis. Current Osteoporosis Reports, 2026;24:30.",
                      "texto": "Criteria to end a bisphosphonate holiday and restart therapy include a new fragility fracture, a significant decrease in BMD exceeding the least significant change, or an increase in clinical fracture risk such as glucocorticoid initiation."
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: una disminución de DMO > CMS o un aumento del riesgo clínico también son criterios reconocidos, no solo la fractura.",
                "Correcta: la paciente cumple el criterio de DMO y el de riesgo clínico; no es necesario esperar un tiempo fijo.",
                "No: no existe ese requisito mínimo fijo de 5 años continuos en las guías comparadas.",
                "No: el inicio de glucocorticoides sí se reconoce como un aumento del riesgo clínico que justifica reiniciar tratamiento."
          ]
    },
    {
          "id": "mi-c247",
          "tipo": "conducta",
          "topic": "Osteoporosis · Adherencia real, falla terapéutica y fractura por fragilidad típica vs. atípica",
          "difficulty": "residencia",
          "src": "lancet_osteo25",
          "vignette": "Mujer de 65 años con 4 meses de alendronato semanal que confiesa tomarlo solo 2 veces al mes, por epigastralgia. Sufre una fractura de radio distal tras caída desde su altura. ¿Cuál es la conducta correcta respecto a la continuidad del bisfosfonato y la clasificación de falla terapéutica?",
          "options": [
                  "Los bisfosfonatos deben suspenderse ante cualquier fractura por fragilidad, típica o atípica, para no retardar la consolidación ósea en curso.",
                  "Debe declararse falla terapéutica confirmada a bisfosfonatos tras esta fractura y escalarse de inmediato a un fármaco anabólico diario, sin reevaluar primero la adherencia real ni el tiempo de uso.",
                  "Los bisfosfonatos no afectan la consolidación de fracturas por fragilidad típicas (solo se suspenden ante fractura atípica de fémur); la falla terapéutica real exige ≥6-12 meses de uso con adherencia ≥70-80 %, que esta paciente no cumple.",
                  "Debe duplicarse la dosis semanal de alendronato para compensar la baja adherencia referida por la paciente durante estos 4 meses."
          ],
          "correct": 2,
          "whyCorrect": "El Seminar de The Lancet señala explícitamente que los bisfosfonatos no necesitan suspenderse por una consolidación de fractura saludable, excepto en el contexto de fractura atípica de fémur. Para hablar de falla terapéutica real a bisfosfonatos orales se requieren al menos 6-12 meses de tratamiento con adherencia adecuada (≥70-80 %), lo que esta paciente —con 4 meses de uso irregular— no cumple.",
          "pearl": "Bisfosfonatos: no se suspenden por una fractura por fragilidad típica (solo por fractura atípica de fémur). Falla terapéutica real = ≥6-12 meses de uso con adherencia ≥70-80 %.",
          "trap": "Confundir cualquier fractura durante el tratamiento con \"falla terapéutica\", sin considerar el tiempo de uso ni la adherencia real.",
          "cita": [
                {
                      "donde": "Ye C, Ebeling PR, Kline GA. Osteoporosis (Seminar). The Lancet, 2025;406(10514):2003-2016.",
                      "texto": "Bisphosphonates do not need to be withdrawn for healthy fracture healing except in the atypical femur fracture setting."
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: los bisfosfonatos no retardan la consolidación de fracturas por fragilidad típicas.",
                "No: con solo 4 meses de uso irregular no se cumplen los criterios de falla terapéutica real.",
                "Correcta: solo la fractura atípica de fémur obliga a suspender el bisfosfonato; la falla terapéutica exige ≥6-12 meses con adherencia ≥70-80 %.",
                "No: duplicar la dosis no está respaldado y no resuelve el problema de adherencia ni la intolerancia gastrointestinal."
          ]
    },
    {
          "id": "mi-c248",
          "tipo": "diagnostico",
          "topic": "Osteoporosis · Enfermedad renal crónica 4-5D y enfermedad ósea adinámica antes de iniciar antirresortivo",
          "difficulty": "residencia",
          "src": "lancet_osteo25",
          "vignette": "Mujer de 66 años con enfermedad renal crónica estadio 5D en hemodiálisis, hospitalizada por fractura de cadera. PTH intacta 42 pg/mL (<span class='hy'>menor a 1,6 veces el límite superior normal</span>) y fosfatasa alcalina ósea en el límite inferior. Se plantea iniciar denosumab. ¿Cuál es la conducta prioritaria antes de iniciar un antirresortivo?",
          "options": [
                  "Iniciar denosumab de inmediato en hospitalización, ya que la enfermedad renal crónica estadio 5D no modifica el riesgo de hipocalcemia asociado a este fármaco.",
                  "Descartar enfermedad ósea adinámica (poco probable solo si PTH >1,6 × LSN o fosfatasa alcalina ósea elevada, ausentes aquí) y corregir vitamina D/calcitriol antes de iniciar el antirresortivo.",
                  "Indicar directamente ácido zoledrónico IV en dosis plena sin ajuste, pues los bisfosfonatos no requieren ninguna precaución especial en ERC avanzada.",
                  "Omitir cualquier evaluación adicional del metabolismo óseo-mineral, pues en diálisis crónica el riesgo de hipocalcemia inducida por fármacos es prácticamente nulo."
          ],
          "correct": 1,
          "whyCorrect": "Antes de iniciar un antirresortivo en ERC estadios 4-5D debe descartarse enfermedad ósea adinámica, la cual es poco probable solo si la PTH es mayor a 1,6 veces el límite superior normal o la fosfatasa alcalina ósea está elevada; en esta paciente ambos marcadores son bajos, lo que hace probable la adinamia. Debe corregirse primero la deficiencia de vitamina D/calcitriol antes de considerar el antirresortivo, dado el alto riesgo de hipocalcemia en ERC avanzada.",
          "pearl": "ERC 4-5D antes de antirresortivo: descartar hueso adinámico (poco probable solo si PTH > 1,6 × LSN o FA ósea elevada); corregir vitamina D/calcitriol antes de iniciar denosumab por riesgo de hipocalcemia.",
          "trap": "Iniciar denosumab de inmediato en ERC 5D sin descartar primero enfermedad ósea adinámica ni corregir la vitamina D, exponiendo a hipocalcemia severa.",
          "cita": [
                {
                      "donde": "Ye C, Ebeling PR, Kline GA. Osteoporosis (Seminar). The Lancet, 2025;406(10514):2003-2016.",
                      "texto": "use of an antiresorptive drug in CKD stages 4-5D, adynamic bone disease should be excluded (ie, adynamic bone disease is unlikely if serum parathyroid hormone >1.6 × upper limit of normal or bone-specific alkaline phosphatase in the upper third of normal range or above)"
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: en ERC 5D el riesgo de hipocalcemia con denosumab es alto, no irrelevante.",
                "Correcta: debe descartarse hueso adinámico (poco probable solo con PTH alta o FA ósea elevada, ausentes aquí) y corregir vitamina D/calcitriol antes del antirresortivo.",
                "No: los bisfosfonatos sí requieren precaución/ajuste en ERC avanzada.",
                "No: el riesgo de hipocalcemia en diálisis con antirresortivos es real y debe evaluarse, no omitirse."
          ]
    },
    {
          "id": "mi-c249",
          "tipo": "conducta",
          "topic": "Osteoporosis en hombres · La trampa de la testosterona (TRAVERSE)",
          "difficulty": "residencia",
          "src": "lancet_osteo25",
          "vignette": "Hombre de 72 años con fractura vertebral previa y disminución leve de libido, testosterona total 260 ng/dL. Solicita iniciar gel de testosterona como tratamiento único para proteger sus huesos. ¿Cuál es la conducta basada en evidencia?",
          "options": [
                  "Iniciar testosterona transdérmica en monoterapia, ya que redujo de forma significativa las fracturas clínicas en el ensayo pivotal de hipogonadismo masculino.",
                  "Diferir cualquier fármaco antifractura en este paciente, pues los hombres tienen menor mortalidad que las mujeres tras sufrir una fractura de cadera.",
                  "En el ensayo pivotal de testosterona el riesgo de fracturas clínicas aumentó (HR 1,43); la testosterona no sustituye a un antifractura probado: iniciar tratamiento estándar (p. ej. ácido zoledrónico).",
                  "Indicar testosterona combinada con raloxifeno oral como esquema de primera línea formalmente aprobado para el tratamiento de la osteoporosis masculina."
          ],
          "correct": 2,
          "whyCorrect": "Los hombres representan hasta el 40 % de las fracturas por fragilidad y tienen mayor mortalidad posfractura de cadera que las mujeres. En el ensayo pivotal de testosterona en hipogonadismo, la terapia aumentó paradójicamente el riesgo de fracturas clínicas (HR 1,43; IC95% 1,04-1,97), por lo que no reemplaza a un fármaco antifractura probado.",
          "pearl": "Testosterona en hipogonadismo: aumentó el riesgo de fracturas clínicas en el ensayo pivotal (HR 1,43). No sustituye a un antifractura probado en el hombre con osteoporosis.",
          "trap": "Asumir que corregir la testosterona basta para proteger el hueso: el ensayo pivotal mostró el efecto opuesto sobre el riesgo de fractura.",
          "cita": [
                {
                      "donde": "Ye C, Ebeling PR, Kline GA. Osteoporosis (Seminar). The Lancet, 2025;406(10514):2003-2016.",
                      "texto": "Men account for up to 40% of fragility fractures and have higher post-hip fracture mortality... a landmark randomised controlled trial of testosterone... was an increase in fracture risk in the testosterone arm (hazard ratio 1·43, 95% CI 1·04-1·97)"
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: el ensayo pivotal mostró un aumento, no una reducción, del riesgo de fracturas con testosterona.",
                "No: los hombres tienen mayor, no menor, mortalidad posfractura de cadera.",
                "Correcta: el ensayo pivotal mostró HR 1,43 de fracturas con testosterona; debe usarse un antifractura probado en su lugar.",
                "No: no existe tal esquema aprobado de primera línea; raloxifeno no está indicado en hombres."
          ]
    },
    {
          "id": "mi-c250",
          "tipo": "diagnostico",
          "topic": "Osteoporosis · FRAX paradójico en mayores de 85 años y tiempo al beneficio del tratamiento",
          "difficulty": "residencia",
          "src": "lancet_osteo25",
          "vignette": "Mujer de 88 años, independiente, con expectativa de vida estimada mayor a 3 años, T-score de cuello femoral -2,9. Al recalcular el FRAX a 10 años, su puntaje bajó respecto al que tenía a los 78 años. ¿Cómo debe interpretarse y manejarse este hallazgo?",
          "options": [
                  "El descenso del FRAX en esta paciente demuestra una reducción biológica real del riesgo de fractura, por lo que puede diferirse con seguridad cualquier tratamiento.",
                  "El FRAX a 10 años puede bajar paradójicamente por mortalidad competitiva en >85 años: usar QFracture/Garvan y tratar si la expectativa de vida supera 6-12 meses (tiempo al beneficio ~12,4 y ~20,3 meses).",
                  "Diferir cualquier fármaco antifractura en mayores de 85 años porque el tiempo mínimo al beneficio del tratamiento supera los 5 años de exposición continua.",
                  "Indicar únicamente vitamina D en dosis altas como monoterapia, por ser la intervención con mayor evidencia de reducción de fracturas en este grupo etario."
          ],
          "correct": 1,
          "whyCorrect": "En adultos mayores de 85 años, las probabilidades de FRAX a 10 años pueden disminuir paradójicamente por el efecto de la mortalidad competitiva; en este grupo son útiles herramientas con horizontes de predicción más cortos como QFracture o Garvan. El tiempo mínimo de tratamiento para prevenir una fractura no vertebral es de 12,4 meses (IC95% 6,3-18,4) y para evitar una fractura de cadera es de 20,3 meses (IC95% 11,0-29,7), por lo que debe tratarse si la expectativa de vida supera los 6-12 meses.",
          "pearl": "FRAX a 10 años puede bajar paradójicamente en >85 años por mortalidad competitiva (usar QFracture/Garvan). Tiempo al beneficio: ~12,4 meses (no vertebral) y ~20,3 meses (cadera); tratar si la expectativa de vida supera 6-12 meses.",
          "trap": "Interpretar la caída del FRAX en el muy anciano como una mejoría biológica real del riesgo óseo, en vez de un artefacto estadístico por mortalidad competitiva.",
          "cita": [
                {
                      "donde": "Ye C, Ebeling PR, Kline GA. Osteoporosis (Seminar). The Lancet, 2025;406(10514):2003-2016.",
                      "texto": "12·4 months (95% CI 6·3-18·4) of therapy was the minimum required to prevent one non-vertebral fracture in 100 treated women and 20·3 months (11·0-29·7) of therapy was the minimum required to avoid one hip fracture"
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: el descenso del FRAX en el muy anciano es un artefacto por mortalidad competitiva, no una mejoría biológica real.",
                "Correcta: usar herramientas de horizonte corto (QFracture/Garvan) y tratar si la expectativa de vida supera 6-12 meses, dado el tiempo al beneficio descrito.",
                "No: el tiempo al beneficio es mucho menor (12,4 y 20,3 meses), no 5 años.",
                "No: la vitamina D en monoterapia no reemplaza el tratamiento farmacológico antifractura en esta paciente de alto riesgo."
          ]
    },
    {
          "id": "mi-c251",
          "tipo": "conducta",
          "topic": "Osteoporosis · Cirugía bariátrica, inhibidores de bomba de protones y elección de sal de calcio",
          "difficulty": "residencia",
          "src": "udea_roman_osteo",
          "vignette": "Mujer de 61 años con bypass gástrico en Y de Roux hace 5 años y uso crónico de omeprazol, con osteoporosis confirmada por DXA. ¿Cuál es la conducta más apropiada respecto a la vía de administración del tratamiento antirresortivo?",
          "options": [
                  "Alendronato oral semanal, ya que el antecedente de cirugía bariátrica no modifica en nada la indicación habitual de bisfosfonatos orales en esta paciente.",
                  "Los bisfosfonatos orales no se recomiendan tras cirugía bariátrica (ni en trastornos esofágicos); ante intolerancia gastrointestinal se prefiere la vía intravenosa.",
                  "Ibandronato oral mensual, por tener supuestamente mejor perfil de absorción intestinal que otros bisfosfonatos tras la cirugía bariátrica de esta paciente.",
                  "Risedronato oral semanal, siempre que se administre junto con las comidas para mejorar artificialmente su absorción gástrica en este contexto."
          ],
          "correct": 1,
          "whyCorrect": "El capítulo de Román González (UdeA) señala explícitamente que los bisfosfonatos orales no se recomiendan en pacientes con trastornos esofágicos o con antecedente personal de cirugía bariátrica, y que ante intolerancia gastrointestinal puede pasarse a la presentación intravenosa.",
          "pearl": "Cirugía bariátrica u trastorno esofágico → evitar bisfosfonato oral; preferir vía intravenosa (ácido zoledrónico) ante intolerancia gastrointestinal.",
          "trap": "Mantener un bisfosfonato oral en un paciente con antecedente de cirugía bariátrica asumiendo que la vía oral es intercambiable con la parenteral.",
          "cita": [
                {
                      "donde": "Román González A. Manejo médico de la osteoporosis. Cap. 2, XXXII Curso de Actualización en Ginecología y Obstetricia, UdeA, 2024.",
                      "texto": "Los bisfosfonatos orales no se recomiendan en pacientes con trastornos esofágicos o con antecedentes personales de cirugía bariátrica. Si hay intolerancia gastrointestinal, se puede pasar a la presentación intravenosa."
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: la cirugía bariátrica sí modifica la indicación; el bisfosfonato oral no se recomienda en este contexto.",
                "Correcta: ante cirugía bariátrica (o trastorno esofágico) se evita el bisfosfonato oral y se prefiere la vía intravenosa si hay intolerancia GI.",
                "No: ibandronato es también oral y comparte la misma limitación tras cirugía bariátrica.",
                "No: risedronato oral también comparte la misma limitación; administrarlo con las comidas no la resuelve."
          ]
    },
    {
          "id": "mi-c252",
          "tipo": "conducta",
          "topic": "Osteoporosis · La fractura de radio distal como \"el llanto del hueso\"",
          "difficulty": "residencia",
          "src": "udea_roman_osteo",
          "vignette": "Mujer de 58 años sufre una fractura de radio distal tras una caída de su propia altura. No se le solicita densitometría ni se investiga osteoporosis. ¿Qué concepto clínico describe mejor la importancia de este tipo de fractura entre los 50 y 65 años?",
          "options": [
                  "Es una fractura de bajo impacto clínico en este rango de edad que no amerita ningún estudio adicional de fragilidad ósea subyacente, pues el mecanismo de caída fue de baja energía habitual.",
                  "Entre los 50 y 65 años, la fractura de radio distal es \"el llanto del hueso\": con frecuencia no se estudia ni se asume como osteoporosis, por lo que debe investigarse y manejarse como tal.",
                  "Solo las fracturas de cadera o de columna justifican iniciar estudio de osteoporosis en mujeres de este rango de edad específico.",
                  "La fractura de radio distal en este contexto solo orienta hacia un mecanismo traumático de alta energía y descarta fragilidad ósea de base."
          ],
          "correct": 1,
          "whyCorrect": "El capítulo de Román González (UdeA) describe que la fractura de radio ocurre típicamente entre los 50 y 65 años y es \"el llanto del hueso\" con osteoporosis, pero lamentablemente con frecuencia no se captura, no se estudia con densitometría y no se asume como osteoporosis; el autor recomienda estudiar y manejar estos casos como osteoporosis.",
          "pearl": "Fractura de radio distal entre 50-65 años = \"el llanto del hueso\": señal centinela de fragilidad ósea con frecuencia subestudiada; debe investigarse y manejarse como osteoporosis.",
          "trap": "Descartar la fractura de radio distal como un evento traumático aislado sin relevancia para el riesgo óseo, sobre todo en la década de los 50-65 años.",
          "cita": [
                {
                      "donde": "Román González A. Manejo médico de la osteoporosis. Cap. 2, XXXII Curso de Actualización en Ginecología y Obstetricia, UdeA, 2024.",
                      "texto": "Fractura de radio: Esta fractura ocurre típicamente entre los 50 y 65 años y es el llanto del hueso con osteoporosis. Desafortunadamente, no se captura, no se hace densitometría y no se asume como osteoporosis. Estos casos siempre los estudio y manejo como osteoporosis"
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: es precisamente en este rango de edad donde esta fractura suele subestudiarse pese a ser una señal centinela de fragilidad ósea.",
                "Correcta: la fractura de radio distal 50-65 años es \"el llanto del hueso\"; debe estudiarse y manejarse como osteoporosis aunque suele pasarse por alto.",
                "No: la fractura de radio distal en este rango de edad también debe motivar estudio de osteoporosis.",
                "No: en mujeres posmenopáusicas de 50-65 años una caída de su propia altura es justamente el mecanismo típico de fractura por fragilidad, no de alta energía."
          ]
    },
    {
          "id": "mi-c253",
          "tipo": "conducta",
          "topic": "Osteoporosis · Osteopenia en mayores de 65 años: vitamina D en monoterapia (VITAL/D-Health) vs. ácido zoledrónico",
          "difficulty": "residencia",
          "src": "udea_roman_osteo",
          "vignette": "Mujer de 68 años sana, sin fracturas previas, con DXA de osteopenia (columna lumbar -1,7, cuello femoral -1,6) y 25-OH-vitamina D normal. Pregunta si tomar vitamina D en altas dosis reducirá sus fracturas o si existe una alternativa farmacológica para su osteopenia. ¿Cuál es la respuesta basada en evidencia?",
          "options": [
                  "La vitamina D en monoterapia reduce de forma sustancial las fracturas en adultos sanos, por lo que resulta innecesaria cualquier otra medida farmacológica.",
                  "La vitamina D aislada no redujo fracturas en grandes ensayos (VITAL, D-Health) en adultos sanos; en osteopenia >65 años se describe el uso de ácido zoledrónico c/18 meses (NNT 15).",
                  "Debe iniciarse romosozumab mensual en esta paciente, por tratarse de un caso de osteopenia considerada de alto riesgo inminente de fractura.",
                  "Debe iniciarse denosumab y suspenderse sin ninguna terapia puente apenas el cuello femoral supere el umbral de -1,5 DE en esta paciente."
          ],
          "correct": 1,
          "whyCorrect": "La vitamina D en monoterapia no ha demostrado reducir el riesgo de fracturas en adultos sanos (confirmado en grandes ensayos aleatorizados como VITAL y D-Health). En mujeres mayores de 65 años con osteopenia, el Dr. Román (UdeA) describe su enfoque de usar ácido zoledrónico cada 18 meses, basado en el estudio \"Fracture Prevention with Zoledronate in Older Women with Osteopenia\", con un NNT de 15 en este escenario.",
          "pearl": "Vitamina D en monoterapia no reduce fracturas en adultos sanos. Osteopenia >65 años: ácido zoledrónico cada 18 meses (NNT 15) es una alternativa descrita en la literatura UdeA.",
          "trap": "Asumir que la vitamina D en dosis altas por sí sola previene fracturas, ignorando la evidencia negativa de los grandes ensayos aleatorizados.",
          "cita": [
                {
                      "donde": "Román González A. Manejo médico de la osteoporosis. Cap. 2, XXXII Curso de Actualización en Ginecología y Obstetricia, UdeA, 2024.",
                      "texto": "Si tiene más de 65 años recomiendo zoledronico cada 18 meses basado en el estudio \"Fracture Prevention with Zoledronate in Older Women with Osteopenia\" El NNT en este escenario es de 15."
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: los grandes ensayos aleatorizados no mostraron reducción de fracturas con vitamina D aislada en adultos sanos.",
                "Correcta: vitamina D aislada sin beneficio antifractura demostrado; en osteopenia >65 años, zoledrónico c/18 meses (NNT 15) es la alternativa descrita.",
                "No: romosozumab se reserva para riesgo muy alto/inminente, no para osteopenia sin fracturas.",
                "No: denosumab no debe suspenderse sin terapia puente antirresortiva por riesgo de rebote."
          ]
    },
    {
          "id": "mi-c254",
          "tipo": "conducta",
          "topic": "Osteoporosis · Terapia hormonal en la ventana segura y discrepancia de monitoreo OCCPG vs. AACE",
          "difficulty": "residencia",
          "src": "cor2026_osteo",
          "vignette": "Mujer de 56 años, menopausia hace 2 años, con bochornos severos y osteoporosis densitométrica, que desarrolló esofagitis erosiva con alendronato. Se decide iniciar terapia hormonal con estradiol transdérmico. ¿Qué discrepancia existe entre guías norteamericanas respecto al monitoreo de esta paciente en tratamiento antirresortivo/hormonal?",
          "options": [
                  "Todas las guías norteamericanas coinciden exactamente en repetir la DXA cada 3 años y en evitar por completo cualquier uso de marcadores de recambio óseo (BTM) para el seguimiento.",
                  "El OCCPG recomienda DXA tras 3 años sin BTM de rutina; el AACE recomienda DXA cada 1-2 años y apoya el uso de BTM para evaluar adherencia y respuesta al tratamiento.",
                  "El AACE desaconseja por completo cualquier uso de la densitometría de seguimiento en pacientes ya tratados, independientemente del riesgo basal.",
                  "El OCCPG exige mediciones trimestrales obligatorias de marcadores de recambio óseo en toda paciente que reciba terapia hormonal de reemplazo."
          ],
          "correct": 1,
          "whyCorrect": "La comparación de guías norteamericanas (AACE 2020, BHOF 2022, OCCPG 2023) muestra que el OCCPG recomienda repetir la DXA después de 3 años de terapia (incluyendo tras vacaciones terapéuticas) y desaconseja el uso rutinario de marcadores de recambio óseo (BTM) y de herramientas de riesgo de fractura para el monitoreo, mientras que el AACE recomienda repetir la DXA cada 1-2 años y apoya el uso de BTM para evaluar adherencia y respuesta al tratamiento.",
          "pearl": "Discrepancia de monitoreo: OCCPG → DXA cada 3 años, sin BTM de rutina. AACE → DXA cada 1-2 años, con apoyo al uso de BTM para adherencia/respuesta.",
          "trap": "Asumir que todas las guías norteamericanas coinciden en la frecuencia de DXA y en el rol de los BTM: existe una discrepancia real entre OCCPG y AACE.",
          "cita": [
                {
                      "donde": "Rae GM, Walisser K, Towheed T, Adachi JD. Similarities and Differences Between Three North American Treatment Guidelines for the Management of Osteoporosis. Current Osteoporosis Reports, 2026;24:30.",
                      "texto": "Repeat BMD every 1-2 years; ... supports use of BTMs to assess adherence and response ... Repeat BMD after 3 years of therapy and ... discourages routine use of BTMs and fracture-risk tools for monitoring"
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: existe una discrepancia real de frecuencia y de rol de los BTM entre guías.",
                "Correcta: OCCPG (DXA c/3 años, sin BTM rutinarios) difiere del AACE (DXA c/1-2 años, con apoyo al uso de BTM).",
                "No: el AACE sí recomienda DXA de seguimiento, cada 1-2 años.",
                "No: no existe tal exigencia trimestral obligatoria de marcadores en las guías comparadas."
          ]
    },
    {
          "id": "mi-c255",
          "tipo": "conducta",
          "topic": "Osteoporosis · Suspensión de denosumab y transición a antirresortivo oral/IV a los 6 meses",
          "difficulty": "residencia",
          "src": "ects_denosumab21",
          "vignette": "Mujer de 68 años completó 2 años de denosumab subcutáneo cada 6 meses por osteoporosis y decide suspenderlo. No se dispone de marcadores de recambio óseo (CTX/PINP) en su institución. ¿Cuál es la conducta recomendada para evitar la pérdida acelerada de masa ósea y el riesgo de fracturas por rebote?",
          "options": [
                  "Suspender denosumab sin ningún tratamiento antirresortivo posterior, dado que su efecto antirresortivo persiste de forma indefinida tras la última dosis.",
                  "Iniciar un tratamiento antirresortivo alternativo (p. ej. zoledronato IV) aproximadamente 6 meses después de la última inyección de denosumab.",
                  "Esperar al menos 18 meses tras la última dosis antes de iniciar cualquier antirresortivo, para permitir que el efecto de denosumab se disipe completamente.",
                  "Iniciar el antirresortivo alternativo solo si aparecen síntomas clínicos de fractura, sin necesidad de anticipar la transición."
          ],
          "correct": 1,
          "whyCorrect": "La posición de la ECTS (2021) establece que, ante la suspensión de denosumab, debe iniciarse tratamiento antirresortivo alternativo 6 meses después de la última inyección, para prevenir el aumento rápido del recambio óseo y la pérdida acelerada de masa ósea que ocurre tras perder el efecto de denosumab.",
          "pearl": "Denosumab no tiene efecto residual prolongado como los bisfosfonatos: su suspensión sin terapia de transición provoca rebote rápido de recambio óseo. Transición recomendada: ~6 meses tras la última dosis.",
          "trap": "Asumir que denosumab, por ser un fármaco inyectable de acción prolongada, deja un efecto protector óseo duradero tras su suspensión — es justo lo opuesto: el rebote es rápido y requiere terapia puente.",
          "cita": [
                {
                      "donde": "Tsourdi E, Zillikens MC, Meier C, et al. Fracture Risk and Management of Discontinuation of Denosumab Therapy: A Systematic Review and Position Statement by ECTS. J Clin Endocrinol Metab. 2021;106(1):264-281.",
                      "texto": "In case of denosumab discontinuation, alternative antiresorptive treatment should be initiated 6 months after the final denosumab injection."
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: el efecto de denosumab no es indefinido; su suspensión sin terapia posterior conlleva rebote de recambio óseo.",
                "Correcta: la ECTS recomienda iniciar el antirresortivo alternativo 6 meses después de la última inyección.",
                "No: esperar 18 meses expone a una ventana prolongada de pérdida ósea acelerada sin protección.",
                "No: la transición debe anticiparse de forma programada, no reactiva a la aparición de fracturas."
          ]
    },
    {
          "id": "mi-c256",
          "tipo": "conducta",
          "topic": "Osteoporosis · Decisión de repetir infusión de zoledronato según disponibilidad de marcadores",
          "difficulty": "residencia",
          "src": "ects_denosumab21",
          "vignette": "Un servicio de endocrinología redacta un protocolo institucional para decidir cuándo repetir la infusión de zoledronato en pacientes que la recibieron como primera dosis de transición tras denosumab. Algunos centros de la red cuentan con laboratorio para CTX/PINP y otros no. ¿Qué regla cumple con ambos escenarios según la evidencia?",
          "options": [
                  "Donde haya laboratorio, usar CTX/PINP a los 3-6 meses (umbral: CTX <280 ng/L, PINP <35 µg/L); sin laboratorio, repetir la infusión a los 6 meses como medida empírica.",
                  "En cualquier centro, solicitar una densitometría ósea a los 6 meses como único criterio para decidir si se repite la infusión, sin necesidad de laboratorio.",
                  "Repetir la infusión de zoledronato cada 3 meses de forma fija en todos los centros, haya o no laboratorio disponible.",
                  "Donde no haya laboratorio, suspender el seguimiento activo hasta que el centro adquiera capacidad de medir CTX y PINP."
          ],
          "correct": 0,
          "whyCorrect": "La ECTS propone un enfoque dual: donde hay disponibilidad, guiar la decisión con marcadores de recambio óseo (BTM) medidos a los 3 y 6 meses de la infusión, considerando una respuesta adecuada cuando CTX está por debajo de 280 ng/L y PINP por debajo de 35 µg/L; donde no hay BTM disponibles, el enfoque pragmático es administrar una segunda infusión de zoledronato 6 meses después de la primera, sin esperar a disponer de laboratorio.",
          "pearl": "Con BTM: CTX <280 ng/L y PINP <35 µg/L a los 3-6 meses definen respuesta adecuada. Sin BTM: segunda infusión empírica a los 6 meses.",
          "trap": "Exigir el mismo criterio (laboratorio o calendario fijo) para todo centro, ignorando que la guía da una ruta específica para cuando no hay marcadores disponibles.",
          "cita": [
                {
                      "donde": "Tsourdi E, Zillikens MC, Meier C, et al. Fracture Risk and Management of Discontinuation of Denosumab Therapy: A Systematic Review and Position Statement by ECTS. J Clin Endocrinol Metab. 2021;106(1):264-281.",
                      "texto": "monitor the effect with BTMs, for example, 3 and 6 months after the zoledronate infusion; in case of increased BTMs ... repeated infusion of zoledronate should be considered ... the CTX concentration should be below 280 ng/L and the PINP concentration below 35 µg/L ... In case BTMs are not available for monitoring the patients, a pragmatic approach could be administrating a second infusion of zoledronate 6 months after the first infusion."
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "Correcta: BTM a 3-6 meses con umbrales CTX/PINP donde hay laboratorio; segunda infusión empírica a los 6 meses donde no lo hay.",
                "No: la densitometría no es el criterio de seguimiento a corto plazo propuesto por la guía para esta decisión.",
                "No: un calendario fijo cada 3 meses no corresponde al esquema de la guía (3-6 meses tras la primera infusión).",
                "No: la ausencia de laboratorio no justifica suspender el seguimiento; existe una alternativa empírica recomendada."
          ]
    },
    {
          "id": "mi-c257",
          "tipo": "conducta",
          "topic": "Osteoporosis · Fracturas vertebrales de rebote post-denosumab: evitar vertebroplastia y reiniciar tratamiento",
          "difficulty": "residencia",
          "src": "ects_denosumab21",
          "vignette": "Paciente que suspendió denosumab sin terapia de transición adecuada presenta múltiples fracturas vertebrales por compresión con dolor intenso, documentadas como fracturas de rebote asociadas a la suspensión. ¿Cuál es la conducta más apropiada respecto al manejo intervencionista y farmacológico?",
          "options": [
                  "Realizar vertebroplastia de forma preferente como primera línea, ya que reduce el riesgo de nuevas fracturas vertebrales adyacentes en este contexto.",
                  "Evitar la vertebroplastia por su asociación con nuevas fracturas vertebrales adyacentes, y reiniciar denosumab o zoledronato IV junto con analgesia.",
                  "Suspender todo tratamiento antirresortivo de forma definitiva, ya que la paciente ya demostró una respuesta inadecuada a denosumab.",
                  "Indicar reposo absoluto prolongado sin reiniciar ningún antirresortivo, hasta resolución espontánea del dolor."
          ],
          "correct": 1,
          "whyCorrect": "En series de casos de pacientes que suspendieron denosumab, la vertebroplastia se ha identificado como un posible factor precipitante de nuevas fracturas vertebrales en el período inmediato posterior al procedimiento, hallazgo confirmado en reportes posteriores. El reinicio del tratamiento antirresortivo (denosumab o zoledronato IV) permite el descenso rápido de CTX y el control del recambio óseo elevado, por lo que debe reiniciarse junto con analgesia.",
          "pearl": "Fracturas vertebrales de rebote post-denosumab: evitar vertebroplastia (riesgo de nuevas fracturas adyacentes); reiniciar antirresortivo (denosumab o zoledronato IV) + analgesia.",
          "trap": "Suponer que la vertebroplastia es una opción segura o de primera línea ante fracturas vertebrales agudas en este contexto específico, o que una respuesta de rebote contraindica reiniciar el tratamiento antirresortivo.",
          "cita": [
                {
                      "donde": "Tsourdi E, Zillikens MC, Meier C, et al. Fracture Risk and Management of Discontinuation of Denosumab Therapy: A Systematic Review and Position Statement by ECTS. J Clin Endocrinol Metab. 2021;106(1):264-281.",
                      "texto": "Anastasilakis et al identified vertebroplasty as a possible precipitating factor for further VFx during the immediate time following the procedure in a large case series of patients discontinuing denosumab. Subsequently, this finding was confirmed in other reports. ... Usually, CTX rapidly decreases on reinitiation of treatment."
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: la vertebroplastia se ha asociado a nuevas fracturas vertebrales adyacentes en este contexto, no es la conducta preferente.",
                "Correcta: evitar vertebroplastia y reiniciar denosumab o zoledronato IV junto con analgesia, dado que el CTX desciende rápidamente al reiniciar tratamiento.",
                "No: la respuesta de rebote no contraindica reiniciar el antirresortivo; al contrario, reiniciarlo controla el recambio óseo elevado.",
                "No: el reposo sin tratamiento antirresortivo deja sin controlar el recambio óseo elevado causante del rebote."
          ]
    },
    {
          "id": "mi-c258",
          "tipo": "conducta",
          "topic": "Endocrinología · Orbitopatía tiroidea: cese de tabaquismo como medida universal",
          "difficulty": "residencia",
          "src": "eugogo21",
          "vignette": "Mujer de 34 años fumadora de 10 cigarrillos al día es diagnosticada con enfermedad de Graves; al examen oftalmológico no se encuentra retracción palpebral, exoftalmos ni signos inflamatorios oculares. ¿Qué recomendación respecto al tabaquismo corresponde dar a esta paciente?",
          "options": [
                  "No es necesario abordar el tabaquismo en este momento, porque al no tener signos de orbitopatía el riesgo ocular es irrelevante.",
                  "Instarla a dejar de fumar, independientemente de si tiene o no orbitopatía manifiesta en este momento.",
                  "Posponer la conversación sobre tabaquismo hasta que aparezcan los primeros signos de orbitopatía activa.",
                  "Recomendar solo reducir el consumo de cigarrillos, ya que la suspensión completa no aporta beneficio adicional sobre la reducción parcial."
          ],
          "correct": 1,
          "whyCorrect": "La EUGOGO recomienda, con el grado más alto de evidencia (1, ØØØØ), instar a todo paciente con enfermedad de Graves a dejar de fumar, sin importar si tiene o no orbitopatía manifiesta en el momento de la consulta. El tabaquismo aumenta el riesgo de desarrollar orbitopatía, se asocia a formas más graves, a mayor riesgo tras yodo radiactivo y a peor respuesta a la inmunosupresión.",
          "pearl": "Cese de tabaquismo: recomendación de grado más alto en EUGOGO, para todo paciente con enfermedad de Graves, tenga o no orbitopatía manifiesta.",
          "trap": "Pensar que la ausencia actual de signos oculares exime de abordar el tabaquismo, cuando la recomendación aplica de forma universal, irrespectiva de la presencia de orbitopatía.",
          "cita": [
                {
                      "donde": "Recommendation #3",
                      "texto": "Physicians should urge all patients with Graves' hyperthyroidism, irrespective of the presence/absence of GO, to refrain from smoking"
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: la recomendación de cesar tabaquismo aplica a todo paciente con enfermedad de Graves, tenga o no orbitopatía en ese momento.",
                "Correcta: EUGOGO insta a dejar de fumar a todo paciente con Graves, con la evidencia de mayor calidad, sin importar si hay orbitopatía manifiesta.",
                "No: la recomendación no se pospone a la aparición de signos oculares; aplica desde el diagnóstico de la enfermedad de Graves.",
                "No: la guía recomienda refrenar el tabaquismo por completo, no una reducción parcial del consumo."
          ]
    },
    {
          "id": "mi-c259",
          "tipo": "conducta",
          "topic": "Endocrinología · Orbitopatía tiroidea: profilaxis con glucocorticoides antes de yodo radiactivo",
          "difficulty": "residencia",
          "src": "eugogo21",
          "vignette": "Hombre de 41 años, fumador activo, con enfermedad de Graves e hipertiroidismo severo e inestable, sin orbitopatía manifiesta al examen ocular. Se decide tratamiento con yodo radiactivo para su hipertiroidismo. ¿Qué conducta respecto a la orbitopatía corresponde en este caso?",
          "options": [
                  "No requiere ninguna profilaxis, ya que al no tener orbitopatía manifiesta el yodo radiactivo no representa riesgo ocular adicional.",
                  "Administrar profilaxis con prednisona oral en dosis bajas, por reunir factores de riesgo para desarrollar orbitopatía tras el yodo radiactivo.",
                  "Diferir el yodo radiactivo de forma indefinida hasta que el paciente deje de fumar por completo.",
                  "Indicar directamente metilprednisolona intravenosa en el esquema semanal estándar, como si ya tuviera orbitopatía moderada a grave activa."
          ],
          "correct": 1,
          "whyCorrect": "La EUGOGO recomienda profilaxis con prednisona/prednisolona oral en pacientes tratados con yodo radiactivo que tienen riesgo de progresión o desarrollo de novo de orbitopatía (fumadores, hipertiroidismo severo/inestable, TSHR-Ab séricos altos), aunque no tengan orbitopatía manifiesta al momento del tratamiento. El régimen de alto riesgo es 0,3-0,5 mg/kg/peso como dosis inicial, con reducción progresiva y suspensión a los 3 meses.",
          "pearl": "Profilaxis con prednisona oral antes de yodo radiactivo: indicada si hay factores de riesgo (tabaquismo, hipertiroidismo inestable, TSHR-Ab alto), aunque no haya orbitopatía manifiesta todavía.",
          "trap": "Asumir que la ausencia actual de orbitopatía manifiesta descarta la necesidad de profilaxis, cuando la indicación depende de los factores de riesgo para desarrollarla de novo tras el yodo radiactivo, no de tenerla ya presente.",
          "cita": [
                {
                      "donde": "Recommendation #5",
                      "texto": "Oral prednisone/prednisolone prophylaxis should be given to radioactive iodine (RAI)-treated patients at risk of progression or de novo development of GO (smokers, severe/unstable hyperthyroidism, high serum TSHR-Ab). Regimen: high risk: 0.3-0.5 mg/kg/bodyweight as starting dose, tapered, and withdrawn after 3 months"
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: los factores de riesgo presentes (tabaquismo, hipertiroidismo inestable) obligan a dar profilaxis aunque no haya orbitopatía manifiesta todavía.",
                "Correcta: profilaxis con prednisona oral en dosis bajas, por reunir factores de riesgo para desarrollar orbitopatía de novo tras el yodo radiactivo.",
                "No: la guía no exige diferir el yodo radiactivo; propone cubrir el riesgo con profilaxis glucocorticoidea concomitante.",
                "No: el esquema intravenoso semanal es para orbitopatía moderada a grave ya activa, no para profilaxis en quien aún no la tiene."
          ]
    },
    {
          "id": "mi-c260",
          "tipo": "conducta",
          "topic": "Endocrinología · Orbitopatía tiroidea: selenio oral en enfermedad leve y activa",
          "difficulty": "residencia",
          "src": "eugogo21",
          "vignette": "Mujer de 46 años con enfermedad de Graves de inicio reciente presenta orbitopatía leve y activa, con mínima retracción palpebral y molestias oculares leves, sin compromiso de la agudeza visual ni diplopía. ¿Cuál es la conducta recomendada además de las medidas locales y el control de factores de riesgo?",
          "options": [
                  "Iniciar de inmediato metilprednisolona intravenosa en el esquema semanal estándar, igual que en la orbitopatía moderada a grave activa.",
                  "Dar suplementación oral con selenio durante 6 meses, dado que mejora las manifestaciones oculares y la calidad de vida, y suele prevenir la progresión a formas más graves.",
                  "No ofrecer ningún tratamiento adicional, ya que la orbitopatía leve y activa no se beneficia de ninguna intervención más allá de la observación.",
                  "Indicar rituximab como primera línea, reservando los glucocorticoides para si progresa a una forma más grave."
          ],
          "correct": 1,
          "whyCorrect": "En la orbitopatía leve y activa de inicio reciente, la EUGOGO recomienda suplementación oral con selenio durante 6 meses, ya que mejora las manifestaciones oculares y la calidad de vida y usualmente previene la progresión a formas más graves de orbitopatía. La metilprednisolona intravenosa semanal y el rituximab corresponden a la orbitopatía moderada a grave activa, no a la leve.",
          "pearl": "Orbitopatía leve y activa de inicio reciente: selenio oral 6 meses, mejora manifestaciones oculares/calidad de vida y suele prevenir progresión.",
          "trap": "Escalar directamente a inmunosupresión intravenosa o biológicos reservados para la orbitopatía moderada a grave, cuando la leve y activa de inicio reciente tiene su propia intervención específica (selenio), distinta de la observación sola.",
          "cita": [
                {
                      "donde": "Recommendation #7",
                      "texto": "Mild GO should be treated with local treatments and general measures to control risk factors; a 6-month selenium supplementation should be given to patients with mild and active GO of recent onset, because it improves eye manifestations and QoL and usually prevents GO progression to more severe forms"
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "No: el esquema intravenoso semanal estándar corresponde a la orbitopatía moderada a grave activa, no a la leve.",
                "Correcta: selenio oral durante 6 meses en la orbitopatía leve y activa de inicio reciente, que mejora manifestaciones oculares/calidad de vida y suele prevenir la progresión.",
                "No: la orbitopatía leve y activa de inicio reciente sí tiene una intervención específica recomendada (selenio), más allá de solo observar.",
                "No: el rituximab es una opción de segunda línea para la orbitopatía moderada a grave activa, no la primera línea de la forma leve."
          ]
    },
    {
          "id": "mi-c261",
          "tipo": "datos",
          "topic": "Endocrinología · Orbitopatía tiroidea: puntuación de actividad clínica (CAS) y su punto de corte",
          "difficulty": "residencia",
          "src": "eugogo21",
          "vignette": "Paciente con enfermedad de Graves es evaluado con la puntuación de actividad clínica (CAS) de 7 ítems para decidir si su orbitopatía está activa o inactiva, antes de definir el tipo de tratamiento. ¿Qué valor de corte en esta escala define que la orbitopatía se considera activa?",
          "options": [
                  "Una puntuación de CAS igual o mayor a 3 de 7 define orbitopatía activa.",
                  "Una puntuación de CAS igual o mayor a 5 de 7 define orbitopatía activa.",
                  "Cualquier puntuación de CAS mayor a 0 ya define orbitopatía activa, sin un punto de corte intermedio.",
                  "El CAS de 7 ítems no tiene un punto de corte validado; solo el CAS de 10 ítems lo define."
          ],
          "correct": 0,
          "whyCorrect": "El CAS, compuesto por siete ítems, es el sistema de puntuación mejor validado para evaluar la actividad de la orbitopatía de Graves; se define como orbitopatía activa cuando el CAS es igual o mayor a 3 de 7. El CAS de diez ítems es una herramienta distinta, útil para evaluar progresión reciente, no el punto de corte de actividad del CAS de siete ítems.",
          "pearl": "CAS de 7 ítems: orbitopatía activa si CAS ≥3/7. El CAS de 10 ítems es una herramienta distinta, para evaluar progresión reciente.",
          "trap": "Confundir el punto de corte de actividad (≥3/7) con un umbral más alto o con la ausencia de un punto de corte validado, o mezclarlo con el CAS de 10 ítems que tiene un propósito diferente.",
          "cita": [
                {
                      "donde": "Classification of GO · Activity",
                      "texto": "CAS is composed of seven items: GO is defined as active if CAS is ≥ 3/7 (Table 2)."
                }
          ],
          "verificado": "2026-12-18",
          "porOpcion": [
                "Correcta: CAS ≥3/7 define orbitopatía activa, el punto de corte validado para el CAS de siete ítems.",
                "No: el punto de corte validado es ≥3/7, no ≥5/7.",
                "No: existe un punto de corte intermedio validado (≥3/7), no basta con cualquier puntuación mayor a 0.",
                "No: el CAS de siete ítems sí tiene su propio punto de corte validado (≥3/7); el de diez ítems es una herramienta distinta para progresión."
          ]
    },
    {
      "id": "mi-c262",
      "tipo": "conducta",
      "topic": "Cardiología · SCA: IAMSEST inestable y momento de la angiografía",
      "difficulty": "residencia",
      "src": "acc_acs",
      "vignette": "Mujer de 68 años con dolor torácico en reposo, depresión del ST en V4-V6 y troponina elevada. Recibe aspirina y anticoagulación. Dos horas después <span class='hy'>el dolor persiste a pesar del tratamiento médico</span> y aparecen <span class='hy'>crepitantes bibasales</span> con PA 96/60 mmHg. Está en un hospital con sala de hemodinamia. ¿Cuál es la conducta?",
      "options": [
        "Angiografía en las primeras 24 horas, por el alto riesgo del cuadro",
        "Angiografía inmediata, en menos de 2 horas, para revascularizar",
        "Infusión de tirofibán y angiografía dentro de las 24 horas",
        "Angiografía en 48 a 72 horas, tras compensar la congestión"
      ],
      "correct": 1,
      "whyCorrect": "La angina refractaria con signos de falla cardíaca define un SCA sin elevación del ST inestable: está indicada la estrategia invasiva inmediata (menos de 2 horas) con intención de revascularizar.",
      "pearl": "IAMSEST con angina refractaria, inestabilidad hemodinámica o eléctrica, edema pulmonar o insuficiencia mitral que empeora: angiografía en < 2 horas.",
      "trap": "Tratarlo como un IAMSEST estable porque no hay elevación del ST.",
      "cita": [
        {
          "donde": "6.1 Momento de la estrategia invasiva, texto de apoyo",
          "texto": "these patients are at heightened risk of adverse outcomes, and an immediate invasive strategy (<2 hours from hospital admission) with intention to perform revascularization is recommended."
        },
        {
          "donde": "6.1, inestabilidad",
          "texto": "Patients with NSTE-ACS who are unstable (eg, refractory or recurrent angina"
        },
        {
          "donde": "6.1, riesgo intermedio o bajo",
          "texto": "a delayed invasive strategy within 48 to 72 hours does not appear to increase future risk of MACE."
        },
        {
          "donde": "6.1, criterios de inestabilidad",
          "texto": "refractory or recurrent angina [despite optimal medical therapy, hemodynamic or electrical instability, acute pulmonary edema or HF, worsening mitral regurgitation]"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: el riesgo alto sin inestabilidad admite horas; la angina refractaria con congestión no.",
        "Correcta: angina refractaria con falla cardíaca pide angiografía en menos de 2 horas.",
        "No: intensificar la antiagregación no reemplaza la angiografía inmediata.",
        "No: diferir 48 a 72 horas es para riesgo intermedio o bajo, sin inestabilidad."
      ]
    },
    {
      "id": "mi-c263",
      "tipo": "conducta",
      "topic": "Cardiología · SCA: fibrinólisis cuando no se llega a tiempo a hemodinamia",
      "difficulty": "residencia",
      "src": "acc_acs",
      "vignette": "Hombre de 55 años consulta a un hospital sin sala de hemodinamia por dolor torácico de 2 horas. ECG con elevación del ST en II, III y aVF. No tiene contraindicaciones para fibrinólisis. El centro con intervención coronaria más cercano informa que <span class='hy'>el tiempo hasta el dispositivo sería de unos 180 minutos</span>. ¿Cuál es la mejor estrategia?",
      "options": [
        "Trasladar para angioplastia primaria, con antiagregación y heparina",
        "Administrar fibrinolítico y trasladar solo si no hay reperfusión",
        "Administrar fibrinolítico y trasladar para angiografía aunque reperfunda",
        "Administrar fibrinolítico y decidir angiografía según prueba de isquemia"
      ],
      "correct": 2,
      "whyCorrect": "Si el traslado para angioplastia primaria tardaría más de 120 minutos, se indica fibrinólisis y, una vez iniciada, el paciente se traslada a un centro con hemodinamia para angiografía coronaria de rutina.",
      "pearl": "Traslado > 120 min: fibrinolizar y después remitir a todos, no solo a los que fallan.",
      "trap": "Creer que tras una fibrinólisis exitosa ya no hace falta trasladar.",
      "cita": [
        {
          "donde": "5.3.1 Fibrinólisis, texto de apoyo",
          "texto": "Patients should be transferred to a PCI-capable hospital after initiation of fibrinolytic therapy for routine coronary angiography"
        },
        {
          "donde": "5.3 Umbral de traslado",
          "texto": "PPCI is superior to fibrinolytic therapy, which is used when the patient is in a non–PCI-capable hospital and transfer time to a PCI-capable hospital is anticipated to be >120 minutes."
        },
        {
          "donde": "5.3.2 Angiografía de rutina",
          "texto": "Routine early angiography with the intent to perform PCI after fibrinolysis reduces MACE in comparison to usual care (delayed coronary angiography and/or an ischemia-guided strategy of revascularization)"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: con 180 minutos se supera el límite de 120 para preferir la angioplastia primaria.",
        "No: el traslado tras la fibrinólisis no depende de que falle.",
        "Correcta: fibrinólisis y traslado para angiografía de rutina, aunque reperfunda.",
        "No: tras fibrinólisis se hace angiografía de rutina, sin esperar pruebas de isquemia."
      ]
    },
    {
      "id": "mi-c264",
      "tipo": "conducta",
      "topic": "Cardiología · SCA: falla de la fibrinólisis y angioplastia de rescate",
      "difficulty": "residencia",
      "src": "acc_acs",
      "vignette": "Hombre de 63 años con IAMCEST anterior recibió tenecteplasa en un hospital sin hemodinamia. A los 90 minutos <span class='hy'>persiste el dolor</span> y el <span class='hy'>ST se ha reducido menos del 20%</span>. PA 110/70 mmHg. ¿Cuál es la conducta?",
      "options": [
        "Segunda dosis de tenecteplasa y traslado si el ST no desciende",
        "Traslado para angiografía de rutina, sin carácter urgente",
        "Infusión de tirofibán y nuevo electrocardiograma en 90 minutos",
        "Traslado inmediato para angioplastia coronaria de rescate"
      ],
      "correct": 3,
      "whyCorrect": "El dolor persistente con escasa resolución del ST indica que la reperfusión falló: está indicada la angioplastia de rescate, asociada a menos reinfarto y falla cardíaca.",
      "pearl": "Fibrinólisis fallida (dolor, ST que no baja, inestabilidad): angioplastia de rescate, no un segundo fibrinolítico.",
      "trap": "Repetir la fibrinólisis porque el hospital no tiene hemodinamia.",
      "cita": [
        {
          "donde": "5.3.2 Angiografía tras fibrinólisis, texto de apoyo",
          "texto": "Rescue PCI is associated with improved outcomes in patients with clinical signs of failed reperfusion after fibrinolytic therapy."
        },
        {
          "donde": "5.3.2 Signos de falla",
          "texto": "persistent ST-segment elevation (<50% resolution of ST-segment elevation in the anterior leads"
        },
        {
          "donde": "5.3.2 Conducta",
          "texto": "When there are signs of failed reperfusion, patients should undergo immediate coronary angiography and rescue PCI."
        },
        {
          "donde": "5.3.2 Comparación con repetir fibrinólisis",
          "texto": "Rescue PCI significantly reduced the composite primary endpoint of death, reinfarction, stroke, or severe HF"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: ante la falla se rescata con angioplastia, no con otro fibrinolítico.",
        "No: la angiografía de rutina es para quien sí reperfundió.",
        "No: esperar otros 90 minutos prolonga la oclusión.",
        "Correcta: dolor y ST sin resolver indican reperfusión fallida."
      ]
    },
    {
      "id": "mi-c265",
      "tipo": "conducta",
      "topic": "Cardiología · SCA: elección del inhibidor P2Y12 con ACV previo",
      "difficulty": "residencia",
      "src": "acc_acs",
      "vignette": "Mujer de 66 años con IAMSEST va a angioplastia. Pesa 70 kg, no tiene alto riesgo de sangrado y no usa anticoagulantes. Entre sus antecedentes está un <span class='hy'>ataque isquémico transitorio hace un año</span>. Ya recibió aspirina. ¿Qué inhibidor P2Y12 es preferible?",
      "options": [
        "Ticagrelor, carga de 180 mg y luego 90 mg cada 12 horas",
        "Prasugrel, carga de 60 mg y luego 10 mg al día",
        "Prasugrel, carga de 60 mg y luego 5 mg al día",
        "Clopidogrel, carga de 600 mg y luego 75 mg al día"
      ],
      "correct": 0,
      "whyCorrect": "En el SCA con angioplastia se prefieren ticagrelor o prasugrel sobre clopidogrel, pero el prasugrel produjo daño neto en quienes tenían ACV o ataque isquémico transitorio previo. Queda el ticagrelor.",
      "pearl": "ACV o AIT previo: evitar prasugrel. Ticagrelor sigue siendo preferible a clopidogrel.",
      "trap": "Elegir clopidogrel «por seguridad» y renunciar a la mayor protección del ticagrelor.",
      "cita": [
        {
          "donde": "4.3.2 Inhibidores P2Y12 orales, texto de apoyo",
          "texto": "subgroup analyses using an outcome of net clinical benefit (MACE events plus bleeding) demonstrated net harm with prasugrel versus clopidogrel among patients with previous transient ischemic attack or stroke."
        },
        {
          "donde": "Mensajes principales, punto 1",
          "texto": "Ticagrelor or prasugrel is recommended in preference to clopidogrel in patients with ACS who are undergoing percutaneous coronary intervention (PCI)."
        },
        {
          "donde": "Tabla 7, prasugrel",
          "texto": "Maintenance dose 5 mg orally daily if body weight <60 kg or age ≥75 y (use caution)"
        },
        {
          "donde": "Tabla 7, ticagrelor",
          "texto": "Loading dose 180 mg orally"
        },
        {
          "donde": "4.3.2 Clopidogrel",
          "texto": "Clopidogrel is an effective alternative P2Y12 inhibitor for use in patients with high bleeding risk or contraindications to prasugrel or ticagrelor."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "Correcta: potente y sin la restricción por evento cerebrovascular previo.",
        "No: peso y edad permitirían 10 mg, pero el ataque isquémico transitorio previo lo descarta.",
        "No: reducir la dosis es para menos de 60 kg o 75 años o más, y no resuelve el antecedente.",
        "No: es la alternativa si hay alto riesgo de sangrado o contraindicación a los otros."
      ]
    },
    {
      "id": "mi-c266",
      "tipo": "conducta",
      "topic": "Cardiología · SCA: fondaparinux y angioplastia",
      "difficulty": "dificil",
      "src": "acc_acs",
      "vignette": "Hombre de 70 años con IAMSEST recibe <span class='hy'>fondaparinux</span> 2,5 mg subcutáneos al día desde el ingreso. Al día siguiente pasa a angioplastia. ¿Qué se debe hacer con la anticoagulación durante el procedimiento?",
      "options": [
        "Administrar un bolo intravenoso adicional de fondaparinux",
        "Agregar heparina no fraccionada durante el procedimiento",
        "Administrar enoxaparina 0,3 mg/kg intravenosa antes de entrar",
        "Mantener fondaparinux y añadir un inhibidor de la GP IIb/IIIa"
      ],
      "correct": 1,
      "whyCorrect": "El fondaparinux no debe usarse como único anticoagulante para una angioplastia por el riesgo de trombosis del catéter: se requiere un anticoagulante adicional, como heparina no fraccionada.",
      "pearl": "Fondaparinux: útil en manejo médico (menos sangrado), pero nunca solo en la sala de hemodinamia.",
      "trap": "Creer que la anticoagulación que ya trae basta para el procedimiento.",
      "cita": [
        {
          "donde": "4.4 Anticoagulación parenteral, texto de apoyo",
          "texto": "Fondaparinux should not be used as the sole anticoagulant to support PCI because of the risk of catheter thrombosis."
        },
        {
          "donde": "Tabla 10, heparina no fraccionada",
          "texto": "additional UFH as needed to achieve an ACT 250-300 s."
        },
        {
          "donde": "Tabla 10, enoxaparina",
          "texto": "For previous treatment with enoxaparin, if the last subcutaneous dose was administered 8-12 h earlier or if only 1 subcutaneous dose of enoxaparin has been administered, an IV dose of 0.3 mg/kg of enoxaparin should be given."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: más fondaparinux no evita la trombosis del catéter.",
        "Correcta: se añade un anticoagulante para el procedimiento.",
        "No: el refuerzo de 0,3 mg/kg es para quien venía recibiendo enoxaparina.",
        "No: un antiagregante no sustituye al anticoagulante que falta."
      ]
    },
    {
      "id": "mi-c267",
      "tipo": "conducta",
      "topic": "Cardiología · SCA: choque cardiogénico con enfermedad multivaso",
      "difficulty": "dificil",
      "src": "acc_acs",
      "vignette": "Hombre de 72 años con IAMCEST anterior llega con PA 78/50 mmHg, piel fría y lactato de 4,5 mmol/L. La angiografía muestra oclusión de la descendente anterior y <span class='hy'>lesiones del 80% en circunfleja y coronaria derecha</span>. ¿Cuál es la estrategia de revascularización inicial?",
      "options": [
        "Angioplastia de las tres arterias en el mismo procedimiento",
        "Angioplastia de la culpable y de la derecha en el mismo acto",
        "Angioplastia solo de la arteria culpable, difiriendo las demás",
        "Balón de contrapulsación y angioplastia de las tres arterias"
      ],
      "correct": 2,
      "whyCorrect": "En choque cardiogénico se revasculariza de urgencia la arteria culpable; hacer de rutina angioplastia de las no culpables en el mismo tiempo aumenta la muerte o la necesidad de terapia de reemplazo renal.",
      "pearl": "Choque: solo la culpable. Paciente estable: revascularización completa.",
      "trap": "Extrapolar la revascularización completa del paciente estable al paciente en choque.",
      "cita": [
        {
          "donde": "8.1 Revascularización en choque cardiogénico, texto de apoyo",
          "texto": "At 30 days and 1 year, the rates of death or need for renal replacement therapy were significantly higher in the group of patients randomized to multivessel PCI."
        },
        {
          "donde": "Mensajes principales, punto 6",
          "texto": "In patients with ACS and cardiogenic shock, emergency revascularization of the culprit vessel is indicated; however, routine PCI of non–infarct-related arteries at the time of PCI is not recommended."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: la angioplastia multivaso de entrada empeora los desenlaces en choque.",
        "No: tratar una no culpable en el mismo acto sigue siendo intervención multivaso.",
        "Correcta: culpable de urgencia; el resto se valora después.",
        "No: el balón no cambia que las no culpables se deban diferir."
      ]
    },
    {
      "id": "mi-c268",
      "tipo": "conducta",
      "topic": "Cardiología · SCA: revascularización completa en IAMCEST estable",
      "difficulty": "residencia",
      "src": "acc_acs",
      "vignette": "Mujer de 59 años con IAMCEST inferior recibe angioplastia exitosa de la coronaria derecha. Queda <span class='hy'>hemodinámicamente estable</span> y la angiografía muestra además una <span class='hy'>estenosis del 80% en la descendente anterior media</span>, de anatomía sencilla. No es diabética. ¿Cuál es la mejor conducta sobre esa segunda lesión?",
      "options": [
        "Tratarla solo si una prueba de esfuerzo posterior muestra isquemia",
        "Dar tratamiento médico y dilatarla solo si reaparece la angina",
        "Programar cirugía de puentes por afectar la descendente anterior",
        "Completar con angioplastia, en el mismo acto o en uno programado"
      ],
      "correct": 3,
      "whyCorrect": "En el IAMCEST estable con enfermedad multivaso de anatomía no compleja, la revascularización completa reduce eventos cardiovasculares mayores, sea en el mismo procedimiento o por etapas. La cirugía se reserva para anatomía compleja o diabetes con afectación de la descendente anterior.",
      "pearl": "IAMCEST estable multivaso: revascularizar también las lesiones no culpables significativas.",
      "trap": "Tratar solo la culpable y esperar síntomas.",
      "cita": [
        {
          "donde": "7.4.1 Enfermedad multivaso en IAMCEST, texto de apoyo",
          "texto": "These studies have demonstrated benefits to complete revascularization either at the time of PPCI"
        },
        {
          "donde": "Mensajes principales, punto 6",
          "texto": "PCI of significant nonculprit stenoses for patients with ST-segment elevation myocardial infarction can be performed in a single procedure or staged"
        },
        {
          "donde": "7.4.1 Cuándo pensar en cirugía",
          "texto": "in patients with diabetes who have MVD involving the left anterior descending artery, CABG surgery is associated with improved event-free survival when compared with PCI."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: la revascularización completa no se condiciona a esperar isquemia tardía.",
        "No: la estrategia de solo culpable deja más eventos a futuro.",
        "No: la cirugía se prefiere en anatomía compleja o diabetes; aquí no hay ninguna.",
        "Correcta: revascularización completa."
      ]
    },
    {
      "id": "mi-c269",
      "tipo": "conducta",
      "topic": "Cardiología · SCA: soplo nuevo y choque tres días después del infarto",
      "difficulty": "residencia",
      "src": "acc_acs",
      "vignette": "Hombre de 74 años que consultó tarde por un IAMCEST inferior está en el tercer día. De forma súbita presenta disnea, hipotensión y un <span class='hy'>soplo sistólico nuevo</span> en el ápex, con edema pulmonar. ¿Cuál es la conducta prioritaria?",
      "options": [
        "Ecocardiograma urgente y valoración por cirugía cardíaca",
        "Coronariografía urgente para tratar un probable reinfarto",
        "Balón de contrapulsación y cirugía diferida varias semanas",
        "Noradrenalina, diurético y nuevo ecocardiograma en 24 horas"
      ],
      "correct": 0,
      "whyCorrect": "Un soplo nuevo con falla cardíaca desproporcionada o choque sugiere una complicación mecánica, aquí rotura del músculo papilar. Se confirma con ecocardiograma y el tratamiento de elección es quirúrgico.",
      "pearl": "Soplo nuevo + choque tras un infarto = complicación mecánica hasta demostrar lo contrario: eco y cirugía.",
      "trap": "Manejarlo como reinfarto sin auscultar.",
      "cita": [
        {
          "donde": "9.1 Complicaciones mecánicas, texto de apoyo",
          "texto": "mechanical complications commonly present with recurrent or refractory chest pain or a new murmur accompanied by disproportionate HF, cardiogenic shock, or sudden cardiac death"
        },
        {
          "donde": "Ecocardiografía urgente",
          "texto": "Urgent echocardiography, which may include an initial point-of-care ultrasound by trained clinicians, is indicated for patients with cardiogenic shock, hemodynamic instability, or for suspected mechanical complications."
        },
        {
          "donde": "9.1 Cirugía",
          "texto": "it remains the treatment strategy of choice. Hemodynamic deterioration is unpredictable and can be precipitous in previously stable subjects."
        },
        {
          "donde": "9.1 Soporte como puente",
          "texto": "MCS devices can be considered as a bridge to surgery for patients with mechanical complications of AMI"
        },
        {
          "donde": "9.1 Tipos de complicación mecánica",
          "texto": "mitral valve insufficiency due to papillary muscle infarction or rupture"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "Correcta: confirmar y preparar la reparación.",
        "No: el soplo nuevo orienta a una lesión mecánica, no solo a oclusión coronaria.",
        "No: el balón puede servir de puente, pero no justifica aplazar semanas la cirugía.",
        "No: el deterioro puede ser súbito; esperar 24 horas lo expone."
      ]
    },
    {
      "id": "mi-c270",
      "tipo": "conducta",
      "topic": "Cardiología · SCA: LDL fuera de meta con estatina máxima",
      "difficulty": "residencia",
      "src": "acc_acs",
      "vignette": "Hombre de 61 años ingresa por un nuevo SCA. Toma <span class='hy'>atorvastatina 80 mg</span> con buena adherencia y su <span class='hy'>LDL es 82 mg/dL</span>. ¿Cuál es la mejor conducta sobre los lípidos?",
      "options": [
        "Cambiar a rosuvastatina 40 mg y repetir el perfil en 4 a 8 semanas",
        "Seguir igual, reforzar dieta y repetir el perfil en 4 a 8 semanas",
        "Agregar ezetimiba y repetir el perfil en 4 a 8 semanas",
        "Seguir igual y agregar un no estatínico si el LDL pasa de 100"
      ],
      "correct": 2,
      "whyCorrect": "En el SCA con estatina en dosis máxima tolerada y LDL de 70 mg/dL o más se recomienda añadir un fármaco no estatínico (ezetimiba, anticuerpos anti-PCSK9, inclisirán o ácido bempedoico).",
      "pearl": "LDL ≥ 70 con estatina máxima tras un SCA: añadir no estatina. Entre 55 y 69 también es razonable.",
      "trap": "Dar por suficiente la estatina máxima sin mirar el LDL.",
      "cita": [
        {
          "donde": "Mensajes principales, punto 3",
          "texto": "A nonstatin lipid-lowering agent (eg, ezetimibe, evolocumab, alirocumab, inclisiran, bempedoic acid) is recommended for patients already on maximally tolerated statin who have a low-density lipoprotein cholesterol level of ≥70 mg/dL (1.8 mmol/L)."
        },
        {
          "donde": "Mensajes principales, punto 9",
          "texto": "A fasting lipid panel is recommended 4 to 8 weeks after initiating or adjusting the dose of lipid-lowering therapy."
        },
        {
          "donde": "Estatina de alta intensidad",
          "texto": "Atorvastatin 40-80 mg"
        },
        {
          "donde": "Mensajes principales, punto 3",
          "texto": "It is reasonable in this high-risk population to further intensify lipid-lowering therapy if the low-density lipoprotein cholesterol level is 55 to <70 mg/dL"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: ya recibe una estatina de alta intensidad.",
        "No: con LDL de 70 o más no basta con esperar.",
        "Correcta: se añade un no estatínico y se controla a las 4 a 8 semanas.",
        "No: el umbral para añadirlo es 70 mg/dL."
      ]
    },
    {
      "id": "mi-c271",
      "tipo": "conducta",
      "topic": "Cardiología · SCA: monoterapia con ticagrelor tras angioplastia",
      "difficulty": "dificil",
      "src": "acc_acs",
      "vignette": "Mujer de 64 años tuvo un SCA tratado con stent hace 2 meses. Toma aspirina y ticagrelor, <span class='hy'>los ha tolerado bien</span>, no requiere anticoagulante y tiene <span class='hy'>antecedente de sangrado digestivo</span>. ¿Cuál es la mejor conducta antiagregante?",
      "options": [
        "Mantener aspirina y ticagrelor hasta completar 12 meses",
        "Suspender el ticagrelor y continuar con aspirina sola",
        "Suspender la aspirina y continuar con ticagrelor solo",
        "Cambiar ticagrelor por clopidogrel y mantener la aspirina"
      ],
      "correct": 2,
      "whyCorrect": "En quienes toleran la doble antiagregación con ticagrelor, pasar a ticagrelor en monoterapia a partir de 1 mes de la angioplastia reduce el sangrado sin un exceso claro de eventos isquémicos.",
      "pearl": "Tras ≥ 1 mes de doble antiagregación con ticagrelor bien tolerada: quitar la aspirina, no el ticagrelor. Con riesgo digestivo, además inhibidor de bomba.",
      "trap": "Quitar el P2Y12 y dejar la aspirina, por costumbre.",
      "cita": [
        {
          "donde": "Mensajes principales, punto 2",
          "texto": "in patients who have tolerated dual antiplatelet therapy with ticagrelor, transition to ticagrelor monotherapy is recommended ≥1 month after PCI"
        },
        {
          "donde": "Mensajes principales, punto 2",
          "texto": "Dual antiplatelet therapy with aspirin and an oral P2Y12 inhibitor is indicated for at least 12 months as the default strategy in patients with ACS who are not at high bleeding risk."
        },
        {
          "donde": "Mensajes principales, punto 2, riesgo digestivo",
          "texto": "in patients at risk for gastrointestinal bleeding, a proton pump inhibitor is recommended"
        },
        {
          "donde": "11.1 Desescalada",
          "texto": "the safety of these strategies in terms of their effects on risk of MACE is less firmly established."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: es la estrategia habitual sin riesgo de sangrado; aquí ya puede retirarse la aspirina.",
        "No: a los 2 meses el fármaco a conservar es el ticagrelor.",
        "Correcta: monoterapia con ticagrelor.",
        "No: desescalar es otra opción, pero con ticagrelor bien tolerado se recomienda dejarlo solo."
      ]
    },
    {
      "id": "mi-c272",
      "topic": "Neumología · SDRA: paciente sin intubar en cánula de alto flujo",
      "difficulty": "dificil",
      "src": "sdra_global24",
      "vignette": "Hombre de 58 años con neumonía de 3 días de evolución. Recibe <span class='hy'>cánula nasal de alto flujo a 40 L/min</span> con FiO2 0,60 y tiene SpO2 92 %. La radiografía muestra opacidades bilaterales que no se explican por derrame ni atelectasia, y el ecocardiograma no sugiere edema cardiogénico. ¿Cuál es la interpretación correcta?",
      "options": [
        "Cumple criterios de SDRA sin intubación",
        "Falta intubación con PEEP de 5 cm H2O para definirlo",
        "Falta una gasometría arterial para definirlo",
        "Es SDRA leve con la definición de entornos de bajos recursos"
      ],
      "correct": 0,
      "whyCorrect": "La SpO2/FiO2 es 92/0,60 = 153, menor o igual a 315 con SpO2 de 97 % o menos. Con cánula de alto flujo de al menos 30 L/min, opacidades bilaterales y un factor de riesgo agudo, cumple SDRA en la categoría de no intubado.",
      "pearl": "En el no intubado bastan cánula de alto flujo de al menos 30 L/min (o VNI/CPAP con 5 cm H2O) y PaO2/FiO2 ≤ 300 o SpO2/FiO2 ≤ 315.",
      "trap": "Creer que sin ventilador no se puede diagnosticar SDRA: eso era la definición de Berlín.",
      "cita": [
        {
          "donde": "Matthay MA et al. Am J Respir Crit Care Med 2024;209:37, Tabla 1 (no intubado)",
          "texto": "SpO2:FiO2 ⩽ 315 (if SpO2 ⩽ 97%) on HFNO with flow of ⩾30 L/min or NIV/CPAP with at least 5 cm H2O end-expiratory pressure"
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "diagnostico",
      "porOpcion": [
        "Correcta: alto flujo de 40 L/min y SpO2/FiO2 de 153 cumplen el criterio de no intubado.",
        "No: el alto flujo de al menos 30 L/min basta sin intubar.",
        "No: la SpO2/FiO2 sirve si la SpO2 es de 97 % o menos.",
        "No: esa categoría es para cuando no hay alto flujo, VNI ni ventilación disponibles de rutina."
      ]
    },
    {
      "id": "mi-c273",
      "topic": "Neumología · SDRA: diagnóstico en un hospital de pocos recursos",
      "difficulty": "dificil",
      "src": "sdra_global24",
      "vignette": "En un hospital sin gasometría, alto flujo, ventilación ni radiografía, una mujer de 35 años con sepsis urinaria desde hace 2 días tiene SpO2 88 % con oxígeno por cánula a 3 L/min. La ecografía pulmonar, hecha por un operador entrenado, muestra <span class='hy'>líneas B bilaterales</span> sin signos de falla cardíaca. ¿Qué concluyes?",
      "options": [
        "No puede definirse sin radiografía de tórax",
        "No puede definirse sin un flujo de al menos 30 L/min",
        "Cumple criterios de SDRA en entorno de bajos recursos",
        "Aún no alcanza el corte de hipoxemia para definirlo"
      ],
      "correct": 2,
      "whyCorrect": "Con 3 L/min la FiO2 estimada es 0,21 + 0,03 × 3 = 0,30 y la SpO2/FiO2 es 88/0,30 = 293, por debajo de 315. La ecografía es válida como imagen y en entornos de bajos recursos no se exige PEEP, flujo mínimo ni dispositivo específico.",
      "pearl": "FiO2 estimada = 0,21 + 0,03 × litros de oxígeno por minuto.",
      "trap": "Exigir radiografía, gasometría o alto flujo donde la definición no los pide.",
      "cita": [
        {
          "donde": "Matthay MA et al. Am J Respir Crit Care Med 2024;209:37, Tabla 1 (bajos recursos)",
          "texto": "SpO2:FiO2 ⩽ 315 (if SpO2 ⩽ 97%)†. Neither positive end-expiratory pressure nor a minimum flow rate of oxygen is required for diagnosis in resource-limited settings."
        },
        {
          "donde": "Matthay MA et al. Am J Respir Crit Care Med 2024;209:37, Tabla 1 (imagen)",
          "texto": "Bilateral opacities on chest radiography and computed tomography or bilateral B lines and/or consolidations on ultrasound"
        },
        {
          "donde": "Matthay MA et al. Am J Respir Crit Care Med 2024;209:37, Tabla 1 (nota)",
          "texto": "Estimated FiO2 = ambient FiO2 (e.g., 0.21) + 0.03 × O2 flow rate (L/min)."
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "diagnostico",
      "porOpcion": [
        "No: la ecografía con líneas B bilaterales sirve como imagen.",
        "No: en bajos recursos no se exige flujo mínimo.",
        "Correcta: SpO2/FiO2 de 293, líneas B bilaterales y sepsis como factor de riesgo.",
        "No: su SpO2/FiO2 de 293 ya está por debajo de 315."
      ]
    },
    {
      "id": "mi-c274",
      "topic": "Neumología · SDRA: gravedad del paciente intubado",
      "difficulty": "residencia",
      "src": "sdra_global24",
      "vignette": "Paciente intubado con SDRA por pancreatitis, ventilado con PEEP de 10 cm H2O. La gasometría muestra <span class='hy'>PaO2 90 mm Hg con FiO2 0,60</span>. ¿Cómo se clasifica su gravedad?",
      "options": [
        "Leve",
        "Moderado",
        "Grave",
        "No clasificable sin PEEP de 15 cm H2O"
      ],
      "correct": 1,
      "whyCorrect": "PaO2/FiO2 = 90/0,60 = 150. En el intubado, moderado es mayor de 100 y hasta 200.",
      "pearl": "Intubado: leve 200–300, moderado 100–200, grave ≤ 100 (con PEEP de al menos 5 cm H2O).",
      "trap": "Usar 150 como límite de gravedad: es un criterio de inclusión de ensayos, no una categoría.",
      "cita": [
        {
          "donde": "Matthay MA et al. Am J Respir Crit Care Med 2024;209:37, Tabla 1 (intubado)",
          "texto": "Moderate: 100 < PaO2:FiO2 ⩽ 200 mm Hg"
        },
        {
          "donde": "Matthay MA et al. Am J Respir Crit Care Med 2024;209:37, Tabla 1 (nota)",
          "texto": "For all severity categories of intubated ARDS, a minimum PEEP of 5 cm H2O is required."
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "datos",
      "porOpcion": [
        "No: leve exige más de 200.",
        "Correcta: la relación es 150, entre 100 y 200.",
        "No: grave es 100 o menos.",
        "No: el mínimo exigido es PEEP de 5 cm H2O."
      ]
    },
    {
      "id": "mi-c275",
      "topic": "Neumología · SDRA: oximetría cuando no hay gasometría",
      "difficulty": "dificil",
      "src": "sdra_global24",
      "vignette": "Paciente intubada por SDRA, con PEEP de 8 cm H2O y sin gasometría disponible. Con FiO2 0,50 tiene <span class='hy'>SpO2 90 %</span>. Según la relación SpO2/FiO2, ¿cuál es la gravedad?",
      "options": [
        "Leve",
        "Grave",
        "No aplicable porque la SpO2 es menor de 97 %",
        "Moderado"
      ],
      "correct": 3,
      "whyCorrect": "SpO2/FiO2 = 90/0,50 = 180. Moderado es mayor de 148 y hasta 235. La relación solo es válida con SpO2 de 97 % o menos, que aquí se cumple.",
      "pearl": "Cortes de SpO2/FiO2 en intubados: leve 235–315, moderado 148–235, grave ≤ 148.",
      "trap": "Aplicar los cortes de PaO2/FiO2 (100, 200, 300) a la SpO2/FiO2.",
      "cita": [
        {
          "donde": "Matthay MA et al. Am J Respir Crit Care Med 2024;209:37, Tabla 1 (intubado)",
          "texto": "Moderate: 100 < PaO2:FiO2 ⩽ 200 mm Hg or 148 < SpO2:FiO2 ⩽ 235 (if SpO2 ⩽ 97%)"
        },
        {
          "donde": "Matthay MA et al. Am J Respir Crit Care Med 2024;209:37, Tabla 1 (nota)",
          "texto": "SpO2:FiO2 is not valid above saturation values of 97%."
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "datos",
      "porOpcion": [
        "No: leve exige una relación mayor de 235.",
        "No: grave es 148 o menos.",
        "No: la relación es inválida por encima de 97 %, no por debajo.",
        "Correcta: 180 está entre 148 y 235."
      ]
    },
    {
      "id": "mi-c276",
      "topic": "Neumología · SDRA: ventana de tiempo para el diagnóstico",
      "difficulty": "residencia",
      "src": "sdra_global24",
      "vignette": "Ante una hipoxemia aguda con opacidades bilaterales después de una broncoaspiración, ¿cuál es el <span class='hy'>plazo máximo</span> desde el inicio del factor de riesgo para atribuirla a SDRA?",
      "options": [
        "2 días",
        "3 días",
        "7 días",
        "14 días"
      ],
      "correct": 2,
      "whyCorrect": "La hipoxemia debe iniciar o empeorar dentro de la semana siguiente al factor de riesgo o a los síntomas respiratorios nuevos. La definición global conservó ese plazo.",
      "pearl": "El plazo de 1 semana no cambió entre Berlín y la definición global.",
      "trap": "Acortarlo a 2 o 3 días, o ampliarlo por los casos de evolución lenta como COVID-19.",
      "cita": [
        {
          "donde": "Matthay MA et al. Am J Respir Crit Care Med 2024;209:37, Tabla 1 (tiempo)",
          "texto": "Acute onset or worsening of hypoxemic respiratory failure within 1 week of the estimated onset of the predisposing risk factor or new or worsening respiratory symptoms."
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "datos",
      "porOpcion": [
        "No: el plazo es más amplio.",
        "No: el plazo es más amplio.",
        "Correcta: 7 días (1 semana) desde el factor de riesgo o los síntomas.",
        "No: la definición global conservó el plazo de 1 semana."
      ]
    },
    {
      "id": "mi-c277",
      "topic": "Infectología · Úlcera genital: diagnóstico diferencial",
      "difficulty": "residencia",
      "src": "cdc_its21",
      "vignette": "Hombre de 30 años, de regreso de una zona endémica, con dos <span class='hy'>úlceras genitales profundas y dolorosas</span> de 10 días y una adenopatía inguinal dolorosa que supura. La prueba de amplificación para herpes y la serología para sífilis, tomadas hoy, son negativas. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Linfogranuloma venéreo",
        "Herpes genital primario",
        "Chancroide",
        "Sífilis primaria"
      ],
      "correct": 2,
      "whyCorrect": "Úlceras profundas y dolorosas con adenopatía inguinal supurativa y dolorosa, con herpes y sífilis descartados, configuran el diagnóstico probable de chancroide.",
      "pearl": "Úlcera dolorosa más bubón supurado: pensar en Haemophilus ducreyi después de descartar herpes y sífilis.",
      "trap": "Elegir linfogranuloma por el bubón: allí la úlcera suele ser pequeña y pasajera, no profunda y dolorosa.",
      "cita": [
        {
          "donde": "STI Treatment Guidelines, Chancroid, Diagnostic Considerations",
          "texto": "The combination of one or more deep and painful genital ulcers and tender suppurative inguinal adenopathy indicates the chancroid diagnosis"
        }
      ],
      "verificado": "2026-12-26",
      "tipo": "diagnostico",
      "porOpcion": [
        "No: no explica las úlceras profundas y dolorosas.",
        "No: la prueba de amplificación es negativa y no suele supurar el ganglio.",
        "Correcta: chancroide.",
        "No: el chancro suele ser indoloro y la serología es negativa."
      ]
    },
    {
      "id": "mi-c278",
      "topic": "Infectología · Úlcera genital: tratamiento presuntivo",
      "difficulty": "residencia",
      "src": "cdc_its21",
      "vignette": "Hombre de 34 años que tiene <span class='hy'>sexo con hombres</span>, con úlcera genital indolora de una semana. Se toman serología para sífilis y prueba de amplificación para herpes; los resultados tardan 5 días. Niega alergias. ¿Cuál es la conducta en esta consulta?",
      "options": [
        "Esperar los resultados antes de dar cualquier antibiótico",
        "Dar aciclovir empírico y decidir lo demás con la serología",
        "Biopsiar la úlcera y tratar según la histología",
        "Aplicar penicilina benzatínica hoy, sin esperar resultados"
      ],
      "correct": 3,
      "whyCorrect": "La sífilis es tan frecuente en hombres que tienen sexo con hombres que toda úlcera genital se trata de forma presuntiva en la primera consulta, después de tomar las pruebas de sífilis y herpes.",
      "pearl": "Ante sospecha de sífilis infecciosa se trata en la primera visita para cortar la transmisión.",
      "trap": "Esperar la confirmación: se pierde la oportunidad de tratar y el paciente puede no volver.",
      "cita": [
        {
          "donde": "STI Treatment Guidelines, Diseases Characterized by Genital, Anal, or Perianal Ulcers",
          "texto": "any man who has sex with men presenting with a genital ulcer should be presumptively treated for syphilis at the initial visit after syphilis and HSV tests are performed."
        }
      ],
      "verificado": "2026-12-26",
      "tipo": "conducta",
      "porOpcion": [
        "No: la conducta es tratar en la primera consulta.",
        "No: el cuadro indoloro y el riesgo obligan a cubrir sífilis.",
        "No: la biopsia se reserva para úlceras atípicas o que no responden.",
        "Correcta: tratamiento presuntivo de sífilis."
      ]
    },
    {
      "id": "mi-c279",
      "topic": "Infectología · Úlcera genital: linfogranuloma venéreo",
      "difficulty": "residencia",
      "src": "cdc_its21",
      "vignette": "Hombre de 29 años con adenopatía inguinal dolorosa tras una úlcera genital pasajera. La prueba de amplificación para <span class='hy'>Chlamydia trachomatis</span> es positiva y se sospecha linfogranuloma venéreo. Se inicia doxiciclina 100 mg cada 12 horas. ¿Por cuántos días?",
      "options": [
        "7 días",
        "10 días",
        "14 días",
        "21 días"
      ],
      "correct": 3,
      "whyCorrect": "El esquema recomendado para linfogranuloma venéreo es doxiciclina 100 mg dos veces al día por 21 días.",
      "pearl": "Linfogranuloma venéreo: tres semanas de doxiciclina, no una como en la clamidia genital no complicada.",
      "trap": "Dar los 7 días de la infección por clamidia no invasiva.",
      "cita": [
        {
          "donde": "STI Treatment Guidelines, Lymphogranuloma Venereum, Recommended Regimen",
          "texto": "Doxycycline 100 mg orally 2 times/day for 21 days"
        }
      ],
      "verificado": "2026-12-26",
      "tipo": "datos",
      "porOpcion": [
        "No: es la duración de la clamidia no complicada.",
        "No: insuficiente.",
        "No: 14 días se usa en la enfermedad pélvica inflamatoria.",
        "Correcta: 21 días."
      ]
    },
{
 "id": "mi-c280",
 "topic": "Cardiología · Arritmias: taquicardia supraventricular estable",
 "difficulty": "residencia",
 "src": "aha_rcp",
 "vignette": "Mujer de 28 años sin antecedentes, con palpitaciones de inicio súbito hace 40 minutos. FC 186/min, PA 118/74 mmHg, alerta, sin dolor torácico. El electrocardiograma muestra taquicardia <span class='hy'>regular de complejo QRS estrecho</span>. No cede con la maniobra de Valsalva modificada, repetida dos veces. ¿Cuál es el paso siguiente?",
 "options": [
  "Adenosina IV en bolo rápido",
  "Cardioversión sincronizada con sedación",
  "Amiodarona IV en infusión",
  "Digoxina IV en dosis de carga"
 ],
 "correct": 0,
 "whyCorrect": "En taquicardia regular de complejo estrecho estable que no cede con maniobras vagales, la adenosina intravenosa es la recomendación de mayor fuerza.",
 "pearl": "Estable, regular y estrecha: maniobra vagal, luego adenosina; la cardioversión queda para la inestabilidad o el fracaso de los fármacos.",
 "trap": "Cardiovertir por la frecuencia alta aunque la paciente esté estable.",
 "cita": [
  {
   "donde": "Advanced Life Support, Regular Narrow-Complex Tachycardia",
   "texto": "Adenosine is recommended for acute treatment of adult patients with regular narrow-complex tachycardias."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: adenosina tras el fracaso de las maniobras vagales.",
  "No: en estables se reserva para cuando fallan maniobras y fármacos.",
  "No: no es el fármaco de elección en esta taquicardia.",
  "No: es de acción lenta y no hace parte del manejo agudo recomendado."
 ]
},
{
 "id": "mi-c281",
 "topic": "Cardiología · Arritmias: taquicardia supraventricular en paciente con asma",
 "difficulty": "dificil",
 "src": "aha_rcp",
 "vignette": "Hombre de 33 años con <span class='hy'>asma persistente grave</span> y crisis previas por broncoespasmo, con palpitaciones de inicio súbito. FC 178/min, PA 124/80 mmHg, sin falla cardíaca. Taquicardia regular de complejo estrecho que no cede con maniobras vagales. ¿Qué fármaco está mejor indicado?",
 "options": [
  "Adenosina IV en bolo rápido",
  "Verapamilo IV en infusión lenta",
  "Amiodarona IV en dosis de carga",
  "Digoxina IV en dosis de carga"
 ],
 "correct": 1,
 "whyCorrect": "La adenosina puede causar broncoespasmo grave en asmáticos y está contraindicada. En el paciente estable con taquicardia regular estrecha, verapamilo o diltiazem intravenosos son alternativa eficaz.",
 "pearl": "Asma: evitar adenosina; usar un calcioantagonista no dihidropiridínico si no hay sospecha de falla sistólica.",
 "trap": "Aplicar el algoritmo de memoria y dar adenosina sin leer los antecedentes.",
 "cita": [
  {
   "donde": "Advanced Life Support, Regular Narrow-Complex Tachycardia",
   "texto": "Adenosine can cause severe bronchospasm in patients with asthma, and thus, is contraindicated."
  },
  {
   "donde": "Advanced Life Support, Regular Narrow-Complex Tachycardia",
   "texto": "Intravenous diltiazem or verapamil can be effective for acute treatment of adult patients with hemodynamically stable narrow-complex tachycardias that are regular."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "No: está contraindicada por el asma.",
  "Correcta: verapamilo, infundido lentamente.",
  "No: no es la opción recomendada para esta taquicardia estable.",
  "No: su efecto es lento para terminar la arritmia."
 ]
},
{
 "id": "mi-c282",
 "topic": "Cardiología · Arritmias: taquicardia supraventricular inestable",
 "difficulty": "basica",
 "src": "aha_rcp",
 "vignette": "Mujer de 61 años con palpitaciones, confusión y piel fría. FC 196/min, <span class='hy'>PA 76/48 mmHg</span>, llenado capilar lento. Taquicardia regular de complejo estrecho, sin fiebre, sangrado ni otra causa aparente. Tiene acceso venoso. ¿Cuál es la conducta?",
 "options": [
  "Adenosina IV en bolos repetidos",
  "Verapamilo IV en infusión lenta",
  "Cardioversión eléctrica sincronizada",
  "Desfibrilación no sincronizada"
 ],
 "correct": 2,
 "whyCorrect": "La hipotensión, la alteración mental y los signos de choque atribuibles a la taquicardia indican cardioversión sincronizada inmediata.",
 "pearl": "Con inestabilidad causada por la arritmia, la electricidad sincronizada va primero.",
 "trap": "Probar fármacos en un paciente en choque, o desfibrilar sin sincronizar a quien tiene pulso.",
 "cita": [
  {
   "donde": "Advanced Life Support, Regular Narrow-Complex Tachycardia",
   "texto": "Synchronized cardioversion is recommended for acute treatment of adult patients with hemodynamically unstable narrow-complex tachycardias."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "No: retrasa la cardioversión en un paciente inestable.",
  "No: agrava la hipotensión.",
  "Correcta: cardioversión sincronizada.",
  "No: la descarga sin sincronizar es para ritmos sin pulso o polimórficos."
 ]
},
{
 "id": "mi-c283",
 "topic": "Neurología · Cefalea: crisis de cefalea en racimos",
 "difficulty": "residencia",
 "src": "nice_cg150",
 "vignette": "Hombre de 35 años con dolor intenso periorbitario derecho desde hace 30 minutos, con <span class='hy'>lagrimeo, ptosis y congestión nasal</span> del mismo lado; camina inquieto. Ha tenido un episodio diario durante 2 semanas. Examen neurológico sin otros cambios; ya se descartaron causas secundarias. ¿Cuál es el tratamiento agudo más adecuado?",
 "options": [
  "Sumatriptán por vía oral al inicio del dolor",
  "Naproxeno por vía oral en dosis de carga",
  "Oxígeno al 100% con máscara de no reinhalación",
  "Verapamilo por vía oral y control en consulta"
 ],
 "correct": 2,
 "whyCorrect": "El tratamiento agudo de la cefalea en racimos es oxígeno al 100% (al menos 12 L/min, máscara de no reinhalación con reservorio) o un triptán subcutáneo o nasal.",
 "pearl": "En racimos, ni analgésicos comunes, ni opioides, ni triptanes orales sirven para la crisis.",
 "trap": "Dar triptán oral, que actúa demasiado lento, o confundir el verapamilo preventivo con el tratamiento de la crisis.",
 "cita": [
  {
   "donde": "Headaches in over 12s (CG150), recomendación 1.3.36",
   "texto": "use 100% oxygen at a flow rate of at least 12 litres per minute with a non‑rebreathing mask and a reservoir bag"
  },
  {
   "donde": "Headaches in over 12s (CG150), recomendación 1.3.38",
   "texto": "Do not offer paracetamol, NSAIDS, opioids, ergots or oral triptans for the acute treatment of cluster headache."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "No: los triptanes orales no se recomiendan en racimos.",
  "No: los antiinflamatorios no se recomiendan en racimos.",
  "Correcta: oxígeno a alto flujo.",
  "No: el verapamilo es preventivo, no aborta la crisis."
 ]
},
{
 "id": "mi-c284",
 "topic": "Neurología · Cefalea: uso excesivo de analgésicos",
 "difficulty": "residencia",
 "src": "nice_cg150",
 "vignette": "Mujer de 38 años con migraña episódica desde joven. Hace 5 meses tiene dolor bilateral opresivo <span class='hy'>22 días al mes</span>, con pocos rasgos de migraña. Toma ibuprofeno o acetaminofén <span class='hy'>18 días al mes</span> desde hace 4 meses. Examen neurológico y fondo de ojo normales. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Cefalea por uso excesivo de medicamentos",
  "Migraña crónica sin uso excesivo de fármacos",
  "Cefalea tensional crónica como único trastorno",
  "Hipertensión intracraneal idiopática"
 ],
 "correct": 0,
 "whyCorrect": "Cefalea que aparece o empeora con acetaminofén o antiinflamatorios 15 días o más al mes durante 3 meses o más obliga a considerar cefalea por uso excesivo de medicamentos.",
 "pearl": "Umbrales: 10 días al mes para triptanes, opioides o combinados; 15 días para acetaminofén o antiinflamatorios.",
 "trap": "Rotular como cefalea crónica sin preguntar cuántos días al mes toma analgésicos.",
 "cita": [
  {
   "donde": "Headaches in over 12s (CG150), recomendación 1.2.7",
   "texto": "paracetamol, aspirin or an NSAID, either alone or in any combination, on 15 days per month or more."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "diagnostico",
 "porOpcion": [
  "Correcta: supera el umbral de días y tiempo de analgésicos.",
  "No: el consumo de analgésicos supera el umbral y debe considerarse primero.",
  "No: ignora el consumo de analgésicos.",
  "No: el fondo de ojo y el examen son normales."
 ]
},
{
 "id": "mi-c285",
 "topic": "Neurología · Cefalea: profilaxis de migraña en mujer en edad fértil",
 "difficulty": "residencia",
 "src": "nice_cg150",
 "vignette": "Mujer de 26 años con migraña sin aura, <span class='hy'>6 días al mes</span>, con incapacidad laboral. No usa un método anticonceptivo de alta eficacia. No tiene asma, depresión ni bradicardia. ¿Cuál es la mejor opción preventiva?",
 "options": [
  "Topiramato con inicio en dosis baja",
  "Ácido valproico con inicio en dosis baja",
  "Propranolol con inicio en dosis baja",
  "Sumatriptán diario en dosis baja"
 ],
 "correct": 2,
 "whyCorrect": "Propranolol, topiramato o amitriptilina son las opciones preventivas. El topiramato no debe usarse en mujeres en edad fértil sin un programa de prevención del embarazo con anticoncepción de alta eficacia, así que el propranolol es la elección.",
 "pearl": "Antes de formular topiramato, preguntar por embarazo y anticoncepción.",
 "trap": "Elegir topiramato por su eficacia sin revisar la anticoncepción.",
 "cita": [
  {
   "donde": "Headaches in over 12s (CG150), Migraine, Prophylactic treatment",
   "texto": "Topiramate should not be used for migraine prophylaxis in pregnancy, or in women of childbearing potential unless the conditions of the Pregnancy Prevention Programme are fulfilled, including using highly effective contraception."
  },
  {
   "donde": "Headaches in over 12s (CG150), recomendación 1.3.18",
   "texto": "Consider propranolol, topiramate or amitriptyline for migraine prevention"
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "No: riesgo fetal sin anticoncepción de alta eficacia.",
  "No: no está entre las opciones recomendadas y es teratógeno.",
  "Correcta: propranolol.",
  "No: el triptán es para la crisis y su uso diario causa cefalea por uso excesivo."
 ]
},
{
 "id": "mi-c286",
 "topic": "Dermatología · Urticaria y angioedema: urticaria aguda espontánea",
 "difficulty": "basica",
 "src": "urtic_ryan22",
 "vignette": "Hombre de 24 años con habones pruriginosos de 3 días, que aparecen y desaparecen en menos de 24 horas, tras una infección respiratoria viral. Sin disnea, hipotensión ni síntomas digestivos. ¿Cuál es el manejo inicial?",
 "options": [
  "Prednisolona oral durante 10 días",
  "Antihistamínico de segunda generación",
  "Hidroxicina en dosis altas cada 8 horas",
  "Adrenalina intramuscular y observación"
 ],
 "correct": 1,
 "whyCorrect": "La urticaria aguda espontánea sin síntomas sistémicos se trata con un antihistamínico de segunda generación a dosis estándar, sin estudios.",
 "pearl": "La mayoría son virales o sin causa clara y se resuelven solas; no requieren paraclínicos.",
 "trap": "Formular corticoide de entrada o antihistamínicos de primera generación.",
 "cita": [
  {
   "donde": "Urticaria in primary care (Ryan D et al.), Pharmacotherapy of acute spontaneous urticaria",
   "texto": "Treatment should commence with a standard‐dose second generation antihistamine."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "No: los corticoides orales rara vez están indicados.",
  "Correcta: antihistamínico de segunda generación.",
  "No: los de primera generación se desaconsejan por sus efectos adversos.",
  "No: no hay criterios de anafilaxia."
 ]
},
{
 "id": "mi-c287",
 "topic": "Dermatología · Urticaria y angioedema: urticaria crónica sin control",
 "difficulty": "residencia",
 "src": "urtic_ryan22",
 "vignette": "Mujer de 41 años con habones casi diarios desde hace <span class='hy'>9 semanas</span>, sin desencadenante físico. Toma cetirizina 10 mg al día con buena adherencia y sigue con síntomas. ¿Cuál es el paso siguiente?",
 "options": [
  "Añadir montelukast al antihistamínico actual",
  "Iniciar prednisona en ciclo prolongado",
  "Solicitar un panel amplio de alérgenos",
  "Subir el antihistamínico hasta cuatro veces la dosis"
 ],
 "correct": 3,
 "whyCorrect": "En urticaria crónica espontánea que persiste con dosis estándar, se aumenta el antihistamínico de segunda generación hasta cuatro veces la dosis antes de remitir o escalar.",
 "pearl": "Urticaria de más de 6 semanas es crónica: primero optimizar la dosis del antihistamínico.",
 "trap": "Buscar alergia alimentaria con paneles o añadir fármacos sin haber subido la dosis.",
 "cita": [
  {
   "donde": "Urticaria in primary care (Ryan D et al.), Challenges in management",
   "texto": "Second generation, non‐sedating antihistamines should be used at up to four times standard dose in those patients with insufficient response to standard dose"
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "No: no se recomienda sumarlo en atención primaria antes de subir la dosis.",
  "No: el uso prolongado de corticoide tiene daños frecuentes y graves.",
  "No: la urticaria crónica rara vez es alérgica.",
  "Correcta: aumentar la dosis hasta cuatro veces."
 ]
},
{
 "id": "mi-c288",
 "topic": "Dermatología · Urticaria y angioedema: angioedema por bradicinina",
 "difficulty": "residencia",
 "src": "urtic_ryan22",
 "vignette": "Hombre de 62 años con edema de labios y lengua, <span class='hy'>sin habones ni prurito</span>, de instauración progresiva en 6 horas. Toma enalapril desde hace 8 meses. Antihistamínicos sin mejoría. ¿Cuál es el mecanismo más probable?",
 "options": [
  "Angioedema mediado por bradicinina",
  "Angioedema mediado por histamina",
  "Anafilaxia alimentaria en fase inicial",
  "Vasculitis urticarial con angioedema"
 ],
 "correct": 0,
 "whyCorrect": "El angioedema aislado, sin habones, en quien toma un inhibidor de la enzima convertidora es mediado por bradicinina; no responde a antihistamínicos y puede ser mortal.",
 "pearl": "Angioedema sin habones: pensar en bradicinina y revisar inhibidores de la enzima convertidora.",
 "trap": "Descartar el fármaco porque lleva meses sin problemas y tratarlo como alergia.",
 "cita": [
  {
   "donde": "Urticaria in primary care (Ryan D et al.), Urticaria definition",
   "texto": "Bradykinin induced angioedema (hereditary angioedema, angiotensin converting enzyme inhibitor (ACE‐I) induced angioedema) differs in that there is often a slower evolution with the potential for fatality."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "diagnostico",
 "porOpcion": [
  "Correcta: angioedema por inhibidor de la enzima convertidora.",
  "No: suele acompañarse de habones y prurito y responder a antihistamínicos.",
  "No: no hay exposición ni compromiso de otros sistemas.",
  "No: no hay lesiones cutáneas dolorosas ni habones."
 ]
},
{
 "id": "mi-c289",
 "topic": "Cardiología · Fibrilación auricular: indicación de anticoagulación",
 "difficulty": "residencia",
 "src": "nice_fa",
 "vignette": "Mujer de 70 años, hipertensa y diabética, con fibrilación auricular permanente detectada en un control. Asintomática, sin sangrados previos, función renal normal. Su puntaje <span class='hy'>CHA2DS2-VASc es 4</span>. ¿Cuál es la conducta para prevenir un ataque cerebrovascular?",
 "options": [
  "Ofrecer un anticoagulante oral directo",
  "Iniciar aspirina en monoterapia",
  "Iniciar clopidogrel más aspirina",
  "Vigilar sin antitrombóticos"
 ],
 "correct": 0,
 "whyCorrect": "Con CHA2DS2-VASc de 2 o más se ofrece anticoagulante oral directo, teniendo en cuenta el riesgo de sangrado.",
 "pearl": "La aspirina sola no se ofrece para prevenir el ataque cerebrovascular en fibrilación auricular.",
 "trap": "Elegir antiagregantes porque la paciente está asintomática.",
 "cita": [
  {
   "donde": "NICE NG196, Recommendations 1.6",
   "texto": "Offer anticoagulation with a direct‑acting oral anticoagulant to people with atrial fibrillation and a CHA2DS2‑VASc score of 2 or above, taking into account the risk of bleeding."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: anticoagulante oral directo.",
  "No: no se ofrece aspirina sola para prevenir el ataque cerebrovascular.",
  "No: la antiagregación no reemplaza la anticoagulación.",
  "No: el riesgo es alto."
 ]
},
{
 "id": "mi-c290",
 "topic": "Cardiología · Fibrilación auricular: riesgo muy bajo",
 "difficulty": "basica",
 "src": "nice_fa",
 "vignette": "Hombre de 52 años con fibrilación auricular paroxística. No tiene hipertensión, diabetes, falla cardíaca, enfermedad vascular ni antecedente de eventos embólicos; su <span class='hy'>CHA2DS2-VASc es 0</span>. No hay cardioversión ni ablación programadas. ¿Qué indica para prevenir embolias?",
 "options": [
  "No dar anticoagulación",
  "Anticoagulante oral directo",
  "Warfarina con INR entre 2 y 3",
  "Aspirina 100 mg al día"
 ],
 "correct": 0,
 "whyCorrect": "En menores de 65 años sin otros factores de riesgo distintos del sexo, el riesgo es muy bajo y no se ofrece anticoagulación para prevenir el ataque cerebrovascular.",
 "pearl": "CHA2DS2-VASc 0 en hombre o 1 en mujer por el solo sexo: no anticoagular.",
 "trap": "Anticoagular toda fibrilación auricular sin calcular el riesgo.",
 "cita": [
  {
   "donde": "NICE NG196, Recommendations 1.6",
   "texto": "Do not offer stroke prevention therapy with anticoagulation to people aged under 65 years with atrial fibrillation and no risk factors other than their sex"
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "datos",
 "porOpcion": [
  "Correcta: riesgo muy bajo.",
  "No: el puntaje no lo justifica.",
  "No: tampoco está indicado anticoagular con antagonistas de vitamina K.",
  "No: la aspirina no se ofrece para este fin."
 ]
},
{
 "id": "mi-c291",
 "topic": "Cardiología · Fibrilación auricular: control de frecuencia inicial",
 "difficulty": "residencia",
 "src": "nice_fa",
 "vignette": "Hombre de 66 años, activo, con fibrilación auricular persistente de varios meses y palpitaciones. FC en reposo 112/min, PA 132/80 mmHg, sin falla cardíaca; función ventricular normal. Se decide <span class='hy'>control de la frecuencia</span>. ¿Cuál fármaco es apropiado como monoterapia inicial?",
 "options": [
  "Betabloqueador diferente de sotalol",
  "Amiodarona a largo plazo",
  "Sotalol como primera elección",
  "Flecainida a dosis plena"
 ],
 "correct": 0,
 "whyCorrect": "La monoterapia inicial es un betabloqueador estándar (no sotalol) o un calcioantagonista que limite la frecuencia (diltiazem o verapamilo). La amiodarona no se usa para control de frecuencia a largo plazo.",
 "pearl": "Control de frecuencia: betabloqueador o diltiazem/verapamilo. Con falla cardíaca, no usar calcioantagonistas.",
 "trap": "Usar antiarrítmicos de control del ritmo para controlar la frecuencia.",
 "cita": [
  {
   "donde": "NICE NG196, Recommendations 1.7",
   "texto": "Offer either a standard beta‑blocker (that is, a beta‑blocker other than sotalol) or a rate‑limiting calcium‑channel blocker (diltiazem or verapamil) as initial rate‑control monotherapy"
  },
  {
   "donde": "NICE NG196, Recommendations 1.7",
   "texto": "Do not offer amiodarone for long-term rate control."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: betabloqueador estándar.",
  "No: no se ofrece para control de frecuencia a largo plazo.",
  "No: el sotalol se excluye como betabloqueador de control de frecuencia.",
  "No: es un fármaco de control del ritmo."
 ]
},
{
 "id": "mi-c292",
 "topic": "Infectología · Rabia: mordedura en la mano por perro no observable",
 "difficulty": "residencia",
 "src": "msps_rabia22",
 "vignette": "Hombre de 28 años consulta dos horas después de que un <span class='hy'>perro callejero</span> lo mordiera en la mano; la herida atraviesa solo la piel y el animal huyó. Nunca ha recibido vacuna antirrábica. Además del lavado de la herida, ¿cuál es la conducta?",
 "options": [
  "Vacuna antirrábica junto con inmunoglobulina",
  "Vacuna antirrábica sin inmunoglobulina",
  "Observar al paciente y vacunar si hay síntomas",
  "Inmunoglobulina antirrábica sin vacuna"
 ],
 "correct": 0,
 "whyCorrect": "La mordedura en manos por un perro no observable es exposición grave, sin importar su profundidad: requiere vacuna e inmunoglobulina.",
 "pearl": "Cabeza, cara, cuello, dedos, manos, pies o genitales con animal no observable: exposición grave.",
 "trap": "Clasificarla como leve porque la herida es superficial.",
 "cita": [
  {
   "donde": "Minsalud, Lineamiento de atención clínica integral para exposición rábica y rabia (2022), Tabla 2, exposición grave",
   "texto": "Mordedura independiente de su extensión o profundidad en áreas altamente inervadas o cercanas a sistema nervioso central (cabeza, cara, cuello, dedos, manos, pies o genitales) causada por un animal perro o gato NO OBSERVABLE (desconocido, callejero o muerto)."
  },
  {
   "donde": "Minsalud, Lineamiento de atención clínica integral para exposición rábica y rabia (2022), Tabla 2, conducta en exposición grave",
   "texto": "Iniciar esquema de vacunación e inmunoglobulina antirrábica."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: exposición grave.",
  "No: en la mano falta la inmunoglobulina.",
  "No: con síntomas ya no hay prevención eficaz.",
  "No: la inmunoglobulina no reemplaza la vacuna."
 ]
},
{
 "id": "mi-c293",
 "topic": "Infectología · Rabia: perro observable y sano",
 "difficulty": "residencia",
 "src": "msps_rabia22",
 "vignette": "Niña de 9 años mordida en la pantorrilla por el perro de un vecino. El animal <span class='hy'>está vivo, localizable y sin signos de rabia</span>, y su dueño acepta que sea observado. La herida es superficial. Además de lavar y notificar, ¿qué corresponde?",
 "options": [
  "Vigilar al perro 10 días sin vacunar todavía",
  "Vacunar ya y suspender si el perro sigue sano",
  "Vacunar y aplicar inmunoglobulina de inmediato",
  "Vacunar solo si el perro carece de carné"
 ],
 "correct": 0,
 "whyCorrect": "La agresión por perro o gato observable, vivo y sin signos compatibles con rabia se clasifica como no exposición, sin importar el estado de vacunación del animal. Se observa 10 días y se reclasifica si enferma, muere o se pierde.",
 "pearl": "Perro observable y sano: observación de 10 días, sin vacuna.",
 "trap": "Decidir según el carné de vacunación del perro.",
 "cita": [
  {
   "donde": "Minsalud, Lineamiento de atención clínica integral para exposición rábica y rabia (2022), Tabla 2, no exposición",
   "texto": "que sean ocasionados por perro o gato Indistintamente de su estado de vacunación, OBSERVABLE*, VIVO y sin signos compatibles con rabia al momento de la agresión."
  },
  {
   "donde": "Minsalud, Lineamiento de atención clínica integral para exposición rábica y rabia (2022), Tabla 2, conducta en no exposición",
   "texto": "en caso de pérdida, muerte o presencia de signos de rabia reclasificar exposición."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: no exposición con vigilancia.",
  "No: no hay indicación de iniciar con el animal observable.",
  "No: corresponde a exposición grave.",
  "No: la clasificación no depende del carné del animal."
 ]
},
{
 "id": "mi-c294",
 "topic": "Infectología · Rabia: clasificación de la exposición",
 "difficulty": "basica",
 "src": "msps_rabia22",
 "vignette": "Mujer de 35 años, sana, con una <span class='hy'>única mordedura superficial en el muslo</span> causada por un perro desconocido que no se pudo localizar. ¿Cómo se clasifica la exposición y qué requiere?",
 "options": [
  "Leve: vacuna antirrábica",
  "Grave: vacuna e inmunoglobulina",
  "No exposición: solo lavado",
  "Leve: inmunoglobulina sola"
 ],
 "correct": 0,
 "whyCorrect": "Una mordedura superficial única en tronco o extremidades (sin manos ni pies) por perro o gato no observable es exposición leve: lavado y esquema de vacunación, días 0, 3, 7 y 14.",
 "pearl": "Leve: única, superficial, fuera de zonas muy inervadas. Se vacuna sin inmunoglobulina.",
 "trap": "Tratar como grave toda mordedura de perro desconocido.",
 "cita": [
  {
   "donde": "Minsalud, Lineamiento de atención clínica integral para exposición rábica y rabia (2022), Tabla 2, exposición leve",
   "texto": "en miembros inferiores (muslo o pierna) o miembros superiores (hombro, brazo o antebrazo), lamedura de piel lesionada, arañazo o abrasión en piel expuesta sin sangrado, ocasionada por un perro o gato NO OBSERVABLE (perdido, desconocido, callejero)."
  },
  {
   "donde": "Minsalud, Lineamiento de atención clínica integral para exposición rábica y rabia (2022), esquema de vacunación post exposición",
   "texto": "Aplicar vacuna los días 0, 3, 7 y 14"
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "diagnostico",
 "porOpcion": [
  "Correcta: leve, se vacuna.",
  "No: no es múltiple, profunda ni en zona muy inervada.",
  "No: el animal no es observable.",
  "No: la leve se maneja con vacuna."
 ]
},
{
 "id": "mi-c295",
 "topic": "Infectología · Rabia: dosis de inmunoglobulina humana",
 "difficulty": "residencia",
 "src": "msps_rabia22",
 "vignette": "Un adulto de <span class='hy'>70 kg</span> tiene una exposición grave por mordedura de murciélago en el antebrazo. Se usará inmunoglobulina antirrábica humana. ¿Qué dosis total le corresponde?",
 "options": [
  "700 UI",
  "1400 UI",
  "2800 UI",
  "3500 UI"
 ],
 "correct": 1,
 "whyCorrect": "La inmunoglobulina humana se aplica a 20 UI/kg (70 × 20 = 1400 UI), dentro y alrededor de la herida. La equina purificada se dosifica a 40 UI/kg.",
 "pearl": "Humana 20 UI/kg; equina 40 UI/kg.",
 "trap": "Usar la dosis de la inmunoglobulina equina (2800 UI).",
 "cita": [
  {
   "donde": "Minsalud, Lineamiento de atención clínica integral para exposición rábica y rabia (2022), uso de inmunoglobulina",
   "texto": "La inmunoglobulina antirrábica humana que actualmente es la disponible en el país, no requiere prueba de sensibilidad y se aplica a dosis de 20 UI/kg de peso, dentro y alrededor de la herida."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "datos",
 "porOpcion": [
  "No: corresponde a 10 UI/kg.",
  "Correcta: 20 UI/kg.",
  "No: es la dosis de la equina (40 UI/kg).",
  "No: corresponde a 50 UI/kg."
 ]
},
{
 "id": "mi-c296",
 "topic": "Infectología · Rabia: reexposición tras un esquema completo",
 "difficulty": "dificil",
 "src": "msps_rabia22",
 "vignette": "Hombre de 40 años, inmunocompetente, sufre una nueva mordedura de un perro no observable. Hace <span class='hy'>8 meses completó las 4 dosis</span> posexposición, registradas en su carné. Además del lavado, ¿qué esquema de vacuna corresponde?",
 "options": [
  "Dos dosis, los días 0 y 3",
  "Cuatro dosis, los días 0, 3, 7 y 14",
  "Ninguna dosis por estar protegido",
  "Una sola dosis de refuerzo el día 0"
 ],
 "correct": 0,
 "whyCorrect": "Si pasaron más de 3 meses desde que terminó el esquema posexposición, se aplican dos dosis intramusculares, días 0 y 3, con vacunación documentada. Antes de 3 meses bastaría el lavado.",
 "pearl": "Reexposición: antes de 3 meses, lavado; después, dosis los días 0 y 3.",
 "trap": "Repetir el esquema completo o confiar en que no necesita nada.",
 "cita": [
  {
   "donde": "Minsalud, Lineamiento de atención clínica integral para exposición rábica y rabia (2022), re-exposición",
   "texto": "pero si han transcurrido más de 3 meses se deben aplicar dos (2) dosis intramusculares de vacuna correspondientes a los días 0 y 3"
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: dos dosis.",
  "No: no se reinicia el esquema completo.",
  "No: eso aplica si pasaron menos de 3 meses.",
  "No: el esquema es de dos dosis."
 ]
},
{
 "id": "mi-c297",
 "topic": "Cardiología · Antihipertensivos: fármacos de primera línea",
 "difficulty": "basica",
 "src": "aha_hta25",
 "vignette": "Hombre de 52 años con hipertensión estadio 1 confirmada, <span class='hy'>sin enfermedad coronaria, falla cardíaca ni otra indicación especial</span>, requiere tratamiento farmacológico. ¿Cuál NO es una opción de primera línea?",
 "options": [
  "Atenolol",
  "Clortalidona",
  "Amlodipino",
  "Losartán"
 ],
 "correct": 0,
 "whyCorrect": "Las clases de primera línea son diuréticos tipo tiazida, calcioantagonistas dihidropiridínicos de acción prolongada e IECA o ARA II. Los betabloqueadores se reservan para indicaciones específicas.",
 "pearl": "Primera línea: tiazida, dihidropiridina, IECA o ARA II.",
 "trap": "Tratar el betabloqueador como un antihipertensivo más de inicio.",
 "cita": [
  {
   "donde": "Guía AHA/ACC de presión arterial alta, sección 5.2, recomendación de tratamiento inicial",
   "texto": "thiazide-type diuretics, long-acting dihydropyridine CCB, and ACEi or ARB are recommended as first- line therapy to prevent CVD."
  },
  {
   "donde": "Guía AHA/ACC de presión arterial alta, tabla de fármacos",
   "texto": "Beta blockers are not recommended as first-line agents"
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "datos",
 "porOpcion": [
  "Correcta: no es de primera línea.",
  "No: es un diurético tipo tiazida, de primera línea.",
  "No: es una dihidropiridina, de primera línea.",
  "No: es un ARA II, de primera línea."
 ]
},
{
 "id": "mi-c298",
 "topic": "Cardiología · Antihipertensivos: combinación de bloqueadores del sistema renina",
 "difficulty": "residencia",
 "src": "aha_hta25",
 "vignette": "Mujer de 61 años con hipertensión y albuminuria recibe <span class='hy'>enalapril a dosis máxima</span> y mantiene 146/90 mm Hg con buena adherencia. ¿Cuál de estos ajustes es inadecuado?",
 "options": [
  "Añadir losartán",
  "Añadir amlodipino",
  "Añadir clortalidona",
  "Añadir indapamida"
 ],
 "correct": 0,
 "whyCorrect": "No se recomienda usar a la vez IECA, ARA II o inhibidor de renina por el riesgo de daño (mayor riesgo renal, cardiovascular e hiperkalemia). Se añade un fármaco de otra clase.",
 "pearl": "Nunca se suman dos bloqueadores del sistema renina.",
 "trap": "Creer que el doble bloqueo protege más el riñón con albuminuria.",
 "cita": [
  {
   "donde": "Guía AHA/ACC de presión arterial alta, sección 5.2, recomendación de tratamiento inicial",
   "texto": "simultaneous use of an ACEi, ARB, and/or renin inhibitor in combination is not recommended due to the potential for harm."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: combinar IECA con ARA II hace daño.",
  "No: otra clase, combinación adecuada.",
  "No: otra clase, combinación adecuada.",
  "No: otra clase, combinación adecuada."
 ]
},
{
 "id": "mi-c299",
 "topic": "Cardiología · Antihipertensivos: planeación de embarazo",
 "difficulty": "residencia",
 "src": "aha_hta25",
 "vignette": "Mujer de 31 años con hipertensión crónica controlada con losartán comenta que <span class='hy'>planea embarazarse</span> en los próximos meses. ¿Cuál es el cambio más apropiado?",
 "options": [
  "Cambiar a nifedipino de liberación prolongada",
  "Mantener losartán hasta confirmar el embarazo",
  "Cambiar a enalapril a la mitad de la dosis",
  "Cambiar a atenolol y suspender el losartán"
 ],
 "correct": 0,
 "whyCorrect": "Quien planea un embarazo no debe recibir atenolol, IECA, ARA II, inhibidores de renina, nitroprusiato ni antagonistas mineralocorticoides. Labetalol y nifedipino de liberación prolongada son los preferidos.",
 "pearl": "Antes del embarazo: cambiar a labetalol o nifedipino de liberación prolongada.",
 "trap": "Esperar el test positivo para suspender el ARA II.",
 "cita": [
  {
   "donde": "Guía AHA/ACC de presión arterial alta, sección de embarazo, recomendación 3: Harm",
   "texto": "Individuals with hypertension who are planning a pregnancy or who become pregnant should not be treated with atenolol, ACEi, ARB, direct renin inhibitors, nitroprusside, or MRA to avoid fetal harm."
  },
  {
   "donde": "Guía AHA/ACC de presión arterial alta, texto de apoyo de embarazo",
   "texto": "labetalol and extended-release nifedipine are the pre- ferred first-line agents."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: fármaco preferido.",
  "No: debe cambiarse al planear el embarazo.",
  "No: los IECA también están contraindicados.",
  "No: el atenolol también se evita."
 ]
},
{
 "id": "mi-c300",
 "topic": "Cardiología · Antihipertensivos: suspensión perioperatoria",
 "difficulty": "residencia",
 "src": "aha_hta25",
 "vignette": "Hombre de 58 años que toma clonidina y metoprolol desde hace años está programado para una <span class='hy'>cirugía abdominal electiva</span> con presión controlada. ¿Qué indicación es correcta?",
 "options": [
  "Mantenerlos sin interrupción brusca",
  "Suspender ambos la noche anterior",
  "Suspender la clonidina 24 horas antes",
  "Suspender el metoprolol el mismo día"
 ],
 "correct": 0,
 "whyCorrect": "La suspensión preoperatoria brusca de betabloqueadores o clonidina puede causar hipertensión de rebote y es potencialmente dañina.",
 "pearl": "Betabloqueador y clonidina: no suspender de golpe antes de cirugía.",
 "trap": "Suspender todo el tratamiento antihipertensivo por el ayuno.",
 "cita": [
  {
   "donde": "Guía AHA/ACC de presión arterial alta, sección perioperatoria, recomendación 3: Harm",
   "texto": "abrupt preoperative discontinuation of BB or clonidine may result in rebound hypertension and is potentially harmful."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: sin suspensión brusca.",
  "No: riesgo de rebote.",
  "No: riesgo de rebote con clonidina.",
  "No: riesgo de rebote con betabloqueador."
 ]
},
{
 "id": "mi-c301",
 "tipo": "diagnostico",
 "topic": "Gastroenterología · Enfermedad de Crohn: biopsia sin granulomas",
 "difficulty": "residencia",
 "src": "nrdp_crohn26",
 "vignette": "Hombre de 24 años con diarrea de 5 meses, dolor en fosa iliaca derecha y pérdida de 7 kg. La ileocolonoscopia muestra úlceras profundas en el íleon terminal y en el colon derecho, <span class='hy'>separadas por mucosa normal</span>. La biopsia informa inflamación crónica focal, <span class='hy'>sin granulomas</span>. El estudio de infecciones es negativo. ¿Cómo interpretas la biopsia?",
 "options": [
  "Descarta Crohn; orienta a colitis ulcerativa",
  "Obliga a repetirla hasta hallar granulomas",
  "No descarta Crohn; el conjunto lo apoya",
  "Confirma una colitis microscópica"
 ],
 "correct": 2,
 "whyCorrect": "Los granulomas no caseificantes apoyan mucho el diagnóstico, pero aparecen en una minoría de los pacientes. Una histología no diagnóstica no excluye la enfermedad de Crohn: se integra con la clínica, la endoscopia y la imagen.",
 "pearl": "Crohn sin granulomas es lo más frecuente, no la excepción.",
 "trap": "Exigir granulomas para hacer el diagnóstico.",
 "cita": [
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, evaluación endoscópica e histológica",
   "texto": "non-diagnostic histology does not exclude CD"
  },
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, evaluación endoscópica e histológica",
   "texto": "Non-caseating granulomas, although identified in only a minority of patients, are highly supportive of the diagnosis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la colitis ulcerativa da inflamación continua, no lesiones salteadas en íleon y colon derecho.",
  "No: solo una minoría los tiene; el diagnóstico no depende de ellos.",
  "Correcta: lesiones salteadas, compromiso ileal e inflamación focal apoyan Crohn.",
  "No: en la colitis microscópica la mucosa se ve normal y no hay úlceras."
 ]
},
{
 "id": "mi-c302",
 "tipo": "conducta",
 "topic": "Gastroenterología · Enfermedad de Crohn: cápsula endoscópica",
 "difficulty": "dificil",
 "src": "nrdp_crohn26",
 "vignette": "Mujer de 31 años con enfermedad de Crohn recién diagnosticada. Se quiere evaluar el intestino delgado proximal con cápsula endoscópica. Refiere <span class='hy'>distensión y cólicos después de comer</span>, que hacen sospechar una estenosis. ¿Qué se hace antes de darle la cápsula?",
 "options": [
  "Preparación intestinal y dosis de procinético",
  "Ciclo corto de esteroide para desinflamar",
  "Radiografía simple de abdomen en ayunas",
  "Prueba con cápsula de permeabilidad"
 ],
 "correct": 3,
 "whyCorrect": "La cápsula endoscópica es muy sensible para la enfermedad del intestino delgado proximal, pero puede quedar retenida en una estenosis. Si se sospecha una, primero se evalúa la permeabilidad con la cápsula diseñada para eso.",
 "pearl": "Sospecha de estenosis: cápsula de permeabilidad antes de la endoscópica.",
 "trap": "Dar la cápsula endoscópica directamente en un paciente con síntomas obstructivos.",
 "cita": [
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, evaluación endoscópica e histológica",
   "texto": "Capsule endoscopy is particularly sensitive for proximal small bowel disease but should be preceded by patency capsule assessment when stenosis is suspected because of the risk of capsule retention."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no evita la retención en una estenosis.",
  "No: no comprueba que la cápsula vaya a pasar.",
  "No: una radiografía simple no descarta la estenosis.",
  "Correcta: comprueba el paso antes de usar la cápsula endoscópica."
 ]
},
{
 "id": "mi-c303",
 "tipo": "diagnostico",
 "topic": "Gastroenterología · Enfermedad de Crohn: calprotectina fecal elevada",
 "difficulty": "residencia",
 "src": "nrdp_crohn26",
 "vignette": "Mujer de 38 años con diarrea y dolor abdominal de 6 semanas. Toma <span class='hy'>naproxeno a diario</span> por lumbalgia. La <span class='hy'>calprotectina fecal está elevada</span>. ¿Cuál es la mejor interpretación de este resultado?",
 "options": [
  "Confirma enfermedad inflamatoria intestinal",
  "Descarta que los antiinflamatorios sean la causa",
  "Es propia del síndrome de intestino irritable",
  "Indica inflamación intestinal, sin precisar la causa"
 ],
 "correct": 3,
 "whyCorrect": "La calprotectina es sensible para detectar inflamación intestinal, pero su especificidad es limitada. También sube con gastroenteritis infecciosa, enteropatía por antiinflamatorios, neoplasia colorrectal y enfermedad diverticular.",
 "pearl": "Calprotectina alta dice «hay inflamación», no «es Crohn».",
 "trap": "Diagnosticar enfermedad inflamatoria intestinal solo por la calprotectina.",
 "cita": [
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, evaluación bioquímica",
   "texto": "its specificity is limited, as elevated levels can also occur in other inflammatory conditions, including infectious gastroenteritis, NSAID-associated enteropathy, colorectal neoplasia and diverticular disease"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: su especificidad es limitada; faltan ileocolonoscopia e histología.",
  "No: la enteropatía por antiinflamatorios también la eleva.",
  "No: en el intestino irritable suele ser normal; sirve para diferenciarlos.",
  "Correcta: es sensible, pero poco específica."
 ]
},
{
 "id": "mi-c304",
 "tipo": "conducta",
 "topic": "Gastroenterología · Enfermedad de Crohn: inducción en enfermedad ileal leve",
 "difficulty": "residencia",
 "src": "nrdp_crohn26",
 "vignette": "Hombre de 29 años con enfermedad de Crohn <span class='hy'>limitada al íleon terminal, de actividad leve a moderada</span>, sin estenosis, fístulas ni compromiso perianal. ¿Qué opción es eficaz para inducir la remisión, con pocos efectos sistémicos?",
 "options": [
  "Mesalazina oral",
  "Azatioprina sola",
  "Budesonida oral",
  "Metotrexato oral"
 ],
 "correct": 2,
 "whyCorrect": "La budesonida es un esteroide de acción local, eficaz para inducir la remisión en la enfermedad ileal o del colon derecho de actividad leve a moderada. No se recomienda para mantenimiento.",
 "pearl": "Crohn ileal leve a moderado: budesonida para inducir, no para mantener.",
 "trap": "Usar mesalazina en Crohn por analogía con la colitis ulcerativa.",
 "cita": [
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, corticosteroides e inmunomoduladores",
   "texto": "is effective for induction in mildly to moderately active ileal or right-sided CD, and can achieve mucosal healing in a proportion of patients, with few systemic adverse effects, but is not recommended for maintenance of remission"
  },
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, tratamiento farmacológico",
   "texto": "5-Aminosalicylates are not recommended because they lack efficacy in CD"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: los aminosalicilatos no se recomiendan en Crohn por falta de eficacia.",
  "No: las tiopurinas son lentas y sirven para mantener, no para inducir.",
  "Correcta: acción local, con pocos efectos sistémicos.",
  "No: por vía oral no ha mostrado una eficacia comparable a la parenteral."
 ]
},
{
 "id": "mi-c305",
 "tipo": "conducta",
 "topic": "Gastroenterología · Enfermedad de Crohn: uso repetido de esteroides",
 "difficulty": "residencia",
 "src": "nrdp_crohn26",
 "vignette": "Mujer de 34 años con enfermedad de Crohn ileocolónica. Responde a la prednisona, pero ha necesitado <span class='hy'>tres ciclos en un año</span> porque recae al suspenderla. No tiene infección ni complicaciones. ¿Qué conducta sigue?",
 "options": [
  "Prednisona a dosis baja de forma indefinida",
  "Cuarto ciclo, con un descenso más lento",
  "Cambiar la prednisona por mesalazina oral",
  "Iniciar una terapia ahorradora de esteroides"
 ],
 "correct": 3,
 "whyCorrect": "Los esteroides inducen la remisión con rapidez, pero no sirven para mantenerla: no dan un beneficio sostenido y su toxicidad se acumula. Necesitarlos de forma repetida obliga a iniciar o escalar una terapia ahorradora.",
 "pearl": "Esteroide repetido en Crohn = falta terapia de mantenimiento.",
 "trap": "Alargar los esteroides porque la paciente responde a ellos.",
 "cita": [
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, corticosteroides e inmunomoduladores",
   "texto": "they are not appropriate for maintenance therapy owing to lack of sustained benefit and cumulative toxic effects"
  },
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, corticosteroides e inmunomoduladores",
   "texto": "Systemic corticosteroids should be limited to short courses, and recurrent use should prompt initiation or escalation of steroid-sparing therapy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no mantienen la remisión y acumulan toxicidad.",
  "No: repite la estrategia que ya falló tres veces.",
  "No: los aminosalicilatos no son eficaces en Crohn.",
  "Correcta: es lo indicado ante el uso recurrente."
 ]
},
{
 "id": "mi-c306",
 "tipo": "datos",
 "topic": "Gastroenterología · Enfermedad de Crohn: factor modificable de mal curso",
 "difficulty": "basica",
 "src": "nrdp_crohn26",
 "vignette": "Hombre de 27 años con enfermedad de Crohn. Fuma 10 cigarrillos al día, tiene inicio temprano de la enfermedad y compromiso ileal. Pregunta qué puede cambiar él para reducir <span class='hy'>recaídas, hospitalizaciones y cirugías</span>. ¿Cuál es el factor modificable mejor establecido?",
 "options": [
  "El consumo de lácteos",
  "El tabaquismo",
  "El ejercicio intenso",
  "El consumo de café"
 ],
 "correct": 1,
 "whyCorrect": "El tabaquismo es el factor de riesgo modificable mejor establecido de un curso adverso. Dejar de fumar de forma sostenida se asocia con desenlaces cercanos a los de quienes no han fumado.",
 "pearl": "Crohn y tabaco: dejar de fumar es parte del tratamiento.",
 "trap": "Centrar la consejería en la dieta y dejar de lado el tabaco.",
 "cita": [
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, estilo de vida",
   "texto": "Smoking is the most consistently established modifiable risk factor for an adverse disease course and is associated with increased risks of relapse, hospitalization and surgery"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no es el factor modificable mejor establecido.",
  "Correcta: se asocia con recaída, hospitalización y cirugía.",
  "No: no es el factor modificable mejor establecido.",
  "No: no es el factor modificable mejor establecido."
 ]
},
{
 "id": "mi-c307",
 "tipo": "conducta",
 "topic": "Gastroenterología · Enfermedad de Crohn: absceso intraabdominal",
 "difficulty": "residencia",
 "src": "nrdp_crohn26",
 "vignette": "Hombre de 36 años con enfermedad de Crohn ileal. Tiene fiebre y dolor en fosa iliaca derecha. La tomografía muestra un <span class='hy'>absceso de 5 cm accesible por vía percutánea</span>, sin perforación libre. Está hemodinámicamente estable. ¿Cuál es el manejo inicial?",
 "options": [
  "Resección ileocecal urgente",
  "Infliximab en dosis de inducción",
  "Antibiótico y drenaje guiado por imagen",
  "Esteroide intravenoso y reposo intestinal"
 ],
 "correct": 2,
 "whyCorrect": "El absceso intraabdominal exige controlar pronto la sepsis con antibiótico y, si es posible, drenaje percutáneo guiado por imagen. Después se optimizan la nutrición y el tratamiento, y la resección, si hace falta, se programa.",
 "pearl": "Absceso en Crohn: drenar primero; operar después y programado.",
 "trap": "Aumentar la inmunosupresión con un absceso sin drenar.",
 "cita": [
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, tratamiento quirúrgico",
   "texto": "Intra-abdominal abscesses require prompt control of sepsis with antibiotics and, where feasible, image-guided percutaneous drainage"
  },
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, tratamiento quirúrgico",
   "texto": "persistent sepsis, failure of drainage or medically refractory disease should prompt surgical intervention"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se reserva para sepsis persistente o falla del drenaje.",
  "No: primero se controla la infección.",
  "Correcta: controla la sepsis y permite diferir la cirugía.",
  "No: el esteroide no trata el absceso y la infección sigue sin controlar."
 ]
},
{
 "id": "mi-c308",
 "tipo": "datos",
 "topic": "Gastroenterología · Enfermedad de Crohn: control después de la resección",
 "difficulty": "dificil",
 "src": "nrdp_crohn26",
 "vignette": "Mujer de 40 años, asintomática después de una <span class='hy'>resección ileocecal</span> por enfermedad de Crohn estenosante. ¿Aproximadamente a qué tiempo de la cirugía se programa la ileocolonoscopia para buscar recurrencia?",
 "options": [
  "1 mes",
  "3 meses",
  "6 meses",
  "24 meses"
 ],
 "correct": 2,
 "whyCorrect": "La recurrencia después de la resección ileocecal es frecuente si no hay profilaxis, y se vigila de cerca con ileocolonoscopia alrededor de los 6 meses, aunque no haya síntomas.",
 "pearl": "Crohn operado: ileocolonoscopia cerca de los 6 meses.",
 "trap": "Esperar a que aparezcan síntomas para buscar la recurrencia.",
 "cita": [
  {
   "donde": "Honap S et al., Nat Rev Dis Primers 2026;12:88, recurrencia posoperatoria",
   "texto": "recurrence following ileocaecal resection for CD is common and should be anticipated in long-term management via tight monitoring, including ileocolonoscopy at around 6 months"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es antes del momento recomendado.",
  "No: es antes del momento recomendado.",
  "Correcta: alrededor de los 6 meses.",
  "No: es tarde; en series históricas la mayoría tenía recurrencia endoscópica en el primer año."
 ]
},
{
 "id": "mi-c309",
 "tipo": "conducta",
 "topic": "Nefrología · Nefritis lúpica: cuándo biopsiar",
 "difficulty": "residencia",
 "src": "nrdp_nl25",
 "vignette": "Mujer de 26 años con lupus eritematoso sistémico. Tiene proteinuria de <span class='hy'>0,9 g en 24 horas, confirmada en dos muestras</span>, y hematíes dismórficos en el sedimento. La creatinina y la presión arterial son normales. ¿Cuál es el siguiente paso?",
 "options": [
  "Repetir el uroanálisis en seis meses",
  "Iniciar enalapril y observar un año",
  "Ciclofosfamida empírica en dosis alta",
  "Biopsia renal para definir la clase"
 ],
 "correct": 3,
 "whyCorrect": "La biopsia se recomienda con proteinuria persistente, sobre todo si supera 0,5 g en 24 horas o hay sedimento activo. Confirma el diagnóstico, define la clase y guía el tratamiento. No hay que esperar a que suba la creatinina.",
 "pearl": "Lupus con proteinuria persistente > 0,5 g/día: biopsia, aunque la creatinina sea normal.",
 "trap": "Esperar a que se deteriore la función renal para biopsiar.",
 "cita": [
  {
   "donde": "Parodis I et al., Nat Rev Dis Primers 2025;11:69, biopsia renal",
   "texto": "A kidney biopsy is recommended in patients with persistent proteinuria, especially when levels exceed 0.5 g/24 h and/or when accompanied by other elements of activity in the urinary sediment"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ya hay proteinuria persistente y sedimento activo.",
  "No: puede acompañar, pero retrasa el diagnóstico de la clase.",
  "No: el tratamiento se define con la histología.",
  "Correcta: confirma, clasifica y guía el tratamiento."
 ]
},
{
 "id": "mi-c310",
 "tipo": "diagnostico",
 "topic": "Nefrología · Nefritis lúpica: clase según los depósitos",
 "difficulty": "dificil",
 "src": "nrdp_nl25",
 "vignette": "Mujer de 32 años con lupus y edema. Proteinuria de 4 g en 24 horas, creatinina normal. La biopsia muestra <span class='hy'>depósitos inmunes subepiteliales granulares, continuos y globales</span>, sin proliferación endocapilar. ¿A qué clase corresponde?",
 "options": [
  "Clase II",
  "Clase III",
  "Clase IV",
  "Clase V"
 ],
 "correct": 3,
 "whyCorrect": "La clase V, o membranosa, se define por depósitos inmunes subepiteliales. Las clases III y IV tienen depósitos subendoteliales, con lesión focal o difusa; la II es mesangial.",
 "pearl": "Subepitelial = V (membranosa). Subendotelial = III o IV (proliferativa).",
 "trap": "Confundir depósito subepitelial con subendotelial.",
 "cita": [
  {
   "donde": "Parodis I et al., Nat Rev Dis Primers 2025;11:69, clasificación histológica",
   "texto": "Class V is characterized by subepithelial immune deposits and can co-occur with class II, III or IV."
  },
  {
   "donde": "Parodis I et al., Nat Rev Dis Primers 2025;11:69, clasificación histológica",
   "texto": "Class III or IV comprises focal or diffuse glomerulonephritis characterized by subendothelial immune deposits."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es mesangial: hipercelularidad o expansión de la matriz con depósitos mesangiales.",
  "No: es focal, con depósitos subendoteliales.",
  "No: es difusa, con depósitos subendoteliales.",
  "Correcta: depósitos subepiteliales, patrón membranoso."
 ]
},
{
 "id": "mi-c311",
 "tipo": "conducta",
 "topic": "Nefrología · Nefritis lúpica: tratamiento inicial de la clase IV",
 "difficulty": "residencia",
 "src": "nrdp_nl25",
 "vignette": "Mujer de 28 años con lupus. La biopsia renal muestra <span class='hy'>glomerulonefritis difusa activa, clase IV</span>. Ya toma hidroxicloroquina, no está embarazada y no tiene infección. ¿Cuál de estos esquemas es adecuado como tratamiento inicial?",
 "options": [
  "Prednisona sola a dosis alta por seis meses",
  "Enalapril y control de la presión, sin inmunosupresor",
  "Glucocorticoide más micofenolato",
  "Suspender la hidroxicloroquina e iniciar azatioprina"
 ],
 "correct": 2,
 "whyCorrect": "En las clases III y IV, además del antimalárico, se combinan glucocorticoides con uno o dos inmunosupresores. La base es micofenolato o ciclofosfamida intravenosa; puede añadirse belimumab o un inhibidor de calcineurina.",
 "pearl": "Clase III o IV: antimalárico + glucocorticoide + micofenolato o ciclofosfamida, con o sin un tercer agente.",
 "trap": "Dejar el glucocorticoide como único inmunosupresor.",
 "cita": [
  {
   "donde": "Parodis I et al., Nat Rev Dis Primers 2025;11:69, tratamiento de las clases III y IV",
   "texto": "To control autoimmunity and prevent recurrent LN episodes, one or two immunosuppressive agents are combined with glucocorticoids"
  },
  {
   "donde": "Parodis I et al., Nat Rev Dis Primers 2025;11:69, nuevos tratamientos",
   "texto": "Belimumab, obinutuzumab or calcineurin inhibitors can be added to standard therapy with glucocorticoids and MMF/MPA or intravenous cyclophosphamide to increase the chance of achieving a complete kidney response"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: falta el inmunosupresor asociado, y hoy se buscan dosis menores de esteroide.",
  "No: protege el riñón, pero no controla la inflamación activa.",
  "Correcta: esquema de base, al que puede añadirse un tercer agente.",
  "No: el antimalárico se mantiene."
 ]
},
{
 "id": "mi-c312",
 "tipo": "conducta",
 "topic": "Nefrología · Nefritis lúpica: embarazo",
 "difficulty": "dificil",
 "src": "nrdp_nl25",
 "vignette": "Mujer de 30 años con nefritis lúpica en remisión, tratada con <span class='hy'>micofenolato e hidroxicloroquina</span>. Consulta con embarazo de 6 semanas. No tiene síndrome antifosfolípido. ¿Qué ajuste corresponde?",
 "options": [
  "Suspender ambos y vigilar la proteinuria cada mes",
  "Mantener micofenolato y suspender hidroxicloroquina",
  "Cambiar micofenolato por azatioprina; seguir hidroxicloroquina",
  "Cambiar micofenolato por metotrexato; seguir hidroxicloroquina"
 ],
 "correct": 2,
 "whyCorrect": "El micofenolato, la ciclofosfamida, el metotrexato y la leflunomida se evitan en el embarazo. La azatioprina, el tacrolimus y la ciclosporina son compatibles. La hidroxicloroquina se continúa y se inicia ácido acetilsalicílico en dosis baja para ayudar a prevenir la preeclampsia.",
 "pearl": "Embarazo con nefritis lúpica: fuera micofenolato, sigue hidroxicloroquina, más aspirina en dosis baja.",
 "trap": "Suspender también la hidroxicloroquina por precaución.",
 "cita": [
  {
   "donde": "Parodis I et al., Nat Rev Dis Primers 2025;11:69, embarazo",
   "texto": "pregnancy-compatible drugs, such as azathioprine, tacrolimus and ciclosporin, may be used"
  },
  {
   "donde": "Parodis I et al., Nat Rev Dis Primers 2025;11:69, embarazo",
   "texto": "Cyclophosphamide, MMF/MPA, methotrexate and leflunomide should be avoided"
  },
  {
   "donde": "Parodis I et al., Nat Rev Dis Primers 2025;11:69, embarazo",
   "texto": "is advised for all pregnancies in patients with LN and can help prevent preeclampsia"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: suspender la hidroxicloroquina quita un tratamiento que se aconseja continuar.",
  "No: hace lo contrario: deja el teratógeno y quita el fármaco seguro.",
  "Correcta: cambia a un fármaco compatible y conserva el antimalárico.",
  "No: el metotrexato también se evita en el embarazo."
 ]
},
{
 "id": "mi-c313",
 "tipo": "conducta",
 "topic": "Nefrología · Nefritis lúpica: tamizaje en lupus sin síntomas renales",
 "difficulty": "basica",
 "src": "nrdp_nl25",
 "vignette": "Mujer de 35 años con lupus de 9 años de evolución, <span class='hy'>en fase quiescente</span>. No tiene edema ni hipertensión, y su último uroanálisis fue normal. ¿Cómo se vigila el compromiso renal?",
 "options": [
  "Sin estudios mientras no tenga síntomas",
  "Biopsia renal de protocolo cada dos años",
  "Solo creatinina sérica una vez al año",
  "Uroanálisis y presión arterial periódicos"
 ],
 "correct": 3,
 "whyCorrect": "El compromiso renal suele ser asintomático y puede aparecer tarde. Por eso se hace tamizaje regular durante toda la enfermedad: presión arterial, uroanálisis y parámetros séricos, en general dos veces al año en fase quiescente y cada 1 a 3 meses si hay actividad.",
 "pearl": "Lupus: orina periódica siempre, aunque la paciente se sienta bien.",
 "trap": "Dejar de buscar nefritis porque ya pasaron los primeros años.",
 "cita": [
  {
   "donde": "Parodis I et al., Nat Rev Dis Primers 2025;11:69, diagnóstico",
   "texto": "The frequently asymptomatic nature of kidney involvement in SLE justifies regular urine testing as a screening method for detecting urinary abnormalities throughout the entire disease course, as LN can also develop late during the course of SLE."
  },
  {
   "donde": "Parodis I et al., Nat Rev Dis Primers 2025;11:69, tamizaje y prevención",
   "texto": "typically conducted biannually during quiescent phases and every 1–3 months during active disease, includes evaluation of volume status, blood pressure, urinalysis and serum parameters"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la nefritis suele empezar sin síntomas.",
  "No: la biopsia se indica por hallazgos, no como tamizaje en quien no tiene nefritis.",
  "No: puede haber proteinuria con creatinina normal.",
  "Correcta: es el tamizaje recomendado durante toda la enfermedad."
 ]
},
{
 "id": "mi-c314",
 "tipo": "conducta",
 "topic": "Hematología · Síndrome de lisis tumoral: profilaxis en riesgo alto",
 "difficulty": "residencia",
 "src": "nejm_tls25",
 "vignette": "Hombre de 22 años con linfoma de Burkitt abdominal voluminoso que iniciará quimioterapia mañana. <span class='hy'>Ácido úrico 9,8 mg/dL y creatinina 1,9 mg/dL</span> (previa 0,8). La actividad de G6PD es normal y ya recibe solución salina intravenosa. ¿Qué profilaxis de la hiperuricemia es la más adecuada?",
 "options": [
  "Alopurinol oral",
  "Febuxostat oral",
  "Rasburicasa intravenosa",
  "Bicarbonato intravenoso"
 ],
 "correct": 2,
 "whyCorrect": "Tumor muy proliferativo, ácido úrico mayor de 8 mg/dL y creatinina por encima de 1,5 veces la basal: es el perfil en el que se considera la rasburicasa. Baja el ácido úrico más rápido que los inhibidores de la xantina oxidasa, porque degrada el que ya se formó.",
 "pearl": "Alopurinol frena la producción; rasburicasa elimina el ácido úrico ya formado.",
 "trap": "Usar alopurinol por costumbre cuando el ácido úrico y la creatinina ya están elevados.",
 "cita": [
  {
   "donde": "Bociek RG, Lunning M, N Engl J Med 2025;393:1104-16, profilaxis con rasburicasa",
   "texto": "plus a baseline uric acid level that exceeds 8 mg per deciliter (476 μmol per liter) and a creatinine level higher than 1.5 times the baseline level or the upper limit of the normal range"
  },
  {
   "donde": "Bociek RG, Lunning M, N Engl J Med 2025;393:1104-16, profilaxis con rasburicasa",
   "texto": "Rasburicase is a recombinant urate oxidase that decreases uric acid levels more rapidly than xanthine oxidase inhibitors do"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: evita formar más ácido úrico, pero no elimina el que ya hay; es la opción inicial en riesgo menor.",
  "No: mismo mecanismo que el alopurinol; se reserva en general para hipersensibilidad a este.",
  "Correcta: tumor muy proliferativo con hiperuricemia y daño renal de base.",
  "No: la alcalinización ya no se recomienda."
 ]
},
{
 "id": "mi-c315",
 "tipo": "conducta",
 "topic": "Hematología · Síndrome de lisis tumoral: antes de la rasburicasa",
 "difficulty": "residencia",
 "src": "nejm_tls25",
 "vignette": "Hombre <span class='hy'>afrodescendiente</span> de 34 años con leucemia linfoblástica aguda y 140.000 leucocitos por microlitro. Se planea administrar <span class='hy'>rasburicasa</span> antes de la inducción. No conoce antecedentes hematológicos en su familia. ¿Qué estudio se debe tener antes de aplicarla?",
 "options": [
  "Electroforesis de hemoglobina",
  "Prueba de Coombs directa",
  "Dosificación de haptoglobina",
  "Actividad de G6PD"
 ],
 "correct": 3,
 "whyCorrect": "La rasburicasa genera peróxido de hidrógeno. En personas con deficiencia de G6PD ese estrés oxidativo puede causar anemia hemolítica y metahemoglobinemia, por lo que está contraindicada. Quien tiene riesgo alto de la deficiencia se tamiza antes.",
 "pearl": "Rasburicasa y deficiencia de G6PD no van juntas: hemólisis y metahemoglobinemia.",
 "trap": "Medir la G6PD durante la hemólisis: el resultado puede salir falsamente bajo.",
 "cita": [
  {
   "donde": "Bociek RG, Lunning M, N Engl J Med 2025;393:1104-16, profilaxis con rasburicasa",
   "texto": "Rasburicase is therefore contraindicated in patients with known G6PD deficiency."
  },
  {
   "donde": "Bociek RG, Lunning M, N Engl J Med 2025;393:1104-16, profilaxis con rasburicasa",
   "texto": "Persons at high risk for G6PD deficiency (e.g., persons of Mediterranean or African ancestry) should be screened before administration."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: busca hemoglobinopatías; no predice la hemólisis por rasburicasa.",
  "No: detecta hemólisis inmune, y aquí el mecanismo es oxidativo.",
  "No: sirve para detectar hemólisis en curso, no para prever el riesgo.",
  "Correcta: la deficiencia contraindica el fármaco."
 ]
},
{
 "id": "mi-c316",
 "tipo": "conducta",
 "topic": "Hematología · Síndrome de lisis tumoral: alcalinización de la orina",
 "difficulty": "dificil",
 "src": "nejm_tls25",
 "vignette": "Mujer de 45 años con leucemia mieloide aguda en el segundo día de inducción. Recibe solución salina al 0,9 % y rasburicasa. <span class='hy'>Fósforo 7,4 mg/dL</span>, ácido úrico 2 mg/dL, diuresis adecuada. Se propone añadir bicarbonato para alcalinizar la orina. ¿Qué respondes?",
 "options": [
  "Añadirlo hasta un pH urinario de 7 o más",
  "No añadirlo: favorece el depósito de fosfato cálcico",
  "Añadirlo solo si el ácido úrico vuelve a subir",
  "No añadirlo: reduce el efecto de la rasburicasa"
 ],
 "correct": 1,
 "whyCorrect": "Con un control eficaz del ácido úrico, la alcalinización ya no se recomienda. Inhibe la excreción de fósforo y puede empeorar la hiperfosfatemia, lo que aumenta la precipitación renal de fosfato cálcico y la hipocalcemia.",
 "pearl": "En lisis tumoral se hidrata, no se alcaliniza.",
 "trap": "Repetir la indicación antigua de bicarbonato para disolver el ácido úrico.",
 "cita": [
  {
   "donde": "Bociek RG, Lunning M, N Engl J Med 2025;393:1104-16, manejo de líquidos",
   "texto": "with effective management of hyperuricemia, alkalinization is no longer recommended. It inhibits phosphorus excretion and may exacerbate hyperphosphatemia, which increases the risk of renal calcium phosphate precipitation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: esa meta corresponde a una práctica que ya no se recomienda.",
  "Correcta: empeora la hiperfosfatemia, que es el problema de esta paciente.",
  "No: si el ácido úrico sube, se trata con hipouricemiantes, no con bicarbonato.",
  "No: el motivo no es una interacción, sino el efecto sobre el fósforo y el calcio."
 ]
},
{
 "id": "mi-c317",
 "tipo": "diagnostico",
 "topic": "Hematología · Síndrome de lisis tumoral: potasio alto con leucocitosis extrema",
 "difficulty": "dificil",
 "src": "nejm_tls25",
 "vignette": "Hombre de 70 años con leucemia linfocítica crónica y <span class='hy'>210.000 leucocitos por microlitro</span>, en su primera semana de tratamiento. Potasio 6,8 mmol/L. <span class='hy'>Fósforo, ácido úrico y creatinina son normales</span>, no tiene síntomas y el electrocardiograma es normal. La muestra se tomó con tubo al vacío. ¿Cuál es la explicación más probable?",
 "options": [
  "Lisis tumoral en fase inicial",
  "Insuficiencia suprarrenal primaria",
  "Acidosis tubular renal tipo 4",
  "Seudohiperpotasemia por la muestra"
 ],
 "correct": 3,
 "whyCorrect": "En neoplasias linfoides con leucocitosis extrema, las células frágiles se rompen dentro del tubo y liberan potasio. La hiperpotasemia aislada, sin aumento del fósforo ni del ácido úrico, hace poco probable la lisis tumoral. Se repite la muestra sin vacío, en tubo con heparina y con análisis rápido.",
 "pearl": "Potasio alto aislado + leucocitosis extrema + electrocardiograma normal: sospecha artefacto.",
 "trap": "Tratar el número: bajar un potasio que en realidad es normal puede causar hipopotasemia.",
 "cita": [
  {
   "donde": "Bociek RG, Lunning M, N Engl J Med 2025;393:1104-16, seudohiperpotasemia",
   "texto": "In patients with lymphoid cancers and extreme leukocytosis (e.g., >100,000 leukocytes per microliter), the laboratory artifact of pseudohyperkalemia may be observed."
  },
  {
   "donde": "Bociek RG, Lunning M, N Engl J Med 2025;393:1104-16, seudohiperpotasemia",
   "texto": "Isolated hyperkalemia in the absence of hyperphosphatemia, hyperuricemia, or both after the initiation of therapy should provide reasonable reassurance that tumor lysis is not occurring"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se esperaría aumento del fósforo, del ácido úrico o de ambos.",
  "No: nada en el cuadro la sugiere, y la leucocitosis ofrece una explicación más directa.",
  "No: faltan datos de acidosis o de enfermedad renal que la apoyen.",
  "Correcta: células frágiles que se lisan en el tubo."
 ]
},
{
 "id": "mi-c318",
 "tipo": "diagnostico",
 "topic": "Hematología · Síndrome de lisis tumoral: causa de la lesión renal",
 "difficulty": "dificil",
 "src": "nejm_tls25",
 "vignette": "Mujer de 39 años con linfoma de alto grado, 48 horas después de iniciar quimioterapia. Recibió rasburicasa. La creatinina subió de 0,9 a 2,4 mg/dL. <span class='hy'>Ácido úrico 1,2 mg/dL, fósforo 9,1 mg/dL y calcio 6,8 mg/dL</span>. No recibió contraste ni nefrotóxicos. ¿Qué mecanismo explica mejor la lesión renal?",
 "options": [
  "Cristales de ácido úrico en los túbulos",
  "Cristales de xantina en los túbulos",
  "Depósito de fosfato cálcico en los túbulos",
  "Infiltración del riñón por el linfoma"
 ],
 "correct": 2,
 "whyCorrect": "Desde que se usa rasburicasa, la hiperfosfatemia reemplazó a la hiperuricemia como causa principal de nefrotoxicidad en la lisis tumoral. El fósforo se une al calcio ionizado, causa hipocalcemia y se deposita como fosfato cálcico en los túbulos.",
 "pearl": "Lisis tumoral con ácido úrico bajo y creatinina alta: mira el fósforo.",
 "trap": "Atribuir toda lesión renal de la lisis tumoral al ácido úrico.",
 "cita": [
  {
   "donde": "Bociek RG, Lunning M, N Engl J Med 2025;393:1104-16, puntos clave",
   "texto": "With the availability of rasburicase, hyperphosphatemia has replaced hyperuricemia as the main cause of nephrotoxic effects in tumor lysis."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el ácido úrico está bajo después de la rasburicasa.",
  "No: se relaciona con los inhibidores de la xantina oxidasa, que no recibió.",
  "Correcta: fósforo alto con calcio bajo tras la lisis.",
  "No: no explica el cambio brusco del fósforo y el calcio tras la quimioterapia."
 ]
},
{
 "id": "mi-c319",
 "tipo": "conducta",
 "topic": "Hematología · Linfoma de Hodgkin: biopsia inicial",
 "difficulty": "basica",
 "src": "jama_hodgkin26",
 "vignette": "Mujer de 27 años con una adenopatía supraclavicular de 3 cm, firme e indolora, de 2 meses de evolución. Tiene <span class='hy'>prurito generalizado sin lesiones primarias</span> y la radiografía muestra ensanchamiento mediastinal. ¿Cuál es el estudio preferido para confirmar el diagnóstico?",
 "options": [
  "Biopsia escisional del ganglio",
  "Biopsia con aguja gruesa del ganglio",
  "Aspiración con aguja fina del ganglio",
  "Biopsia de médula ósea"
 ],
 "correct": 0,
 "whyCorrect": "En el linfoma de Hodgkin clásico las células de Reed-Sternberg son escasas y se necesita ver la arquitectura del ganglio. Por eso se prefiere la biopsia escisional sobre la aguja gruesa.",
 "pearl": "Sospecha de Hodgkin: ganglio completo, no un fragmento.",
 "trap": "Conformarse con una punción no diagnóstica y descartar el linfoma.",
 "cita": [
  {
   "donde": "Patel KK, Moskowitz AJ, JAMA 2026, figura de diagnóstico y manejo",
   "texto": "Lymph node biopsy to confirm cHL diagnosis (excisional preferred over core needle biopsy)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: permite ver la arquitectura y hallar células escasas.",
  "No: es una alternativa, pero da menos tejido y la escisional se prefiere.",
  "No: no conserva la arquitectura del ganglio.",
  "No: no es el estudio que confirma el diagnóstico en una paciente con un ganglio accesible."
 ]
},
{
 "id": "mi-c320",
 "tipo": "conducta",
 "topic": "Hematología · Linfoma de Hodgkin: estadificación",
 "difficulty": "residencia",
 "src": "jama_hodgkin26",
 "vignette": "Hombre de 30 años con linfoma de Hodgkin clásico confirmado en un ganglio cervical. Sin fiebre ni pérdida de peso. <span class='hy'>El hemograma es normal</span>. ¿Cómo se completa la estadificación?",
 "options": [
  "Tomografía contrastada más biopsia de médula ósea",
  "PET/CT, sin biopsia de médula ósea",
  "PET/CT más biopsia de médula ósea",
  "Resonancia corporal más gammagrafía ósea"
 ],
 "correct": 1,
 "whyCorrect": "La estadificación se hace con PET/CT, más exacta que la tomografía sola y muy sensible para el compromiso óseo. La biopsia de médula se reserva para citopenias sin explicación, y este hemograma es normal.",
 "pearl": "Hodgkin: PET/CT para todos; médula solo si hay citopenias sin explicación.",
 "trap": "Pedir biopsia de médula de rutina.",
 "cita": [
  {
   "donde": "Patel KK, Moskowitz AJ, JAMA 2026, figura de diagnóstico y manejo",
   "texto": "Positron emission tomography (PET)/computed tomography (CT) Bone marrow biopsy for patients with unexplained cytopenias"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la tomografía sola es menos exacta, y no hay citopenias que indiquen la biopsia.",
  "Correcta: PET/CT, y la médula solo si hay citopenias sin explicación.",
  "No: el PET/CT es correcto, pero la biopsia de médula no está indicada aquí.",
  "No: no es la estrategia de estadificación recomendada."
 ]
},
{
 "id": "mi-c321",
 "tipo": "diagnostico",
 "topic": "Hematología · Linfoma de Hodgkin: inmunohistoquímica",
 "difficulty": "dificil",
 "src": "jama_hodgkin26",
 "vignette": "Biopsia de ganglio mediastinal en una mujer de 25 años: células grandes aisladas sobre un fondo inflamatorio mixto. La inmunohistoquímica de esas células muestra <span class='hy'>CD30 y CD15 positivos, PAX5 débil, CD20 y CD45 negativos</span>. ¿Cuál es el diagnóstico?",
 "options": [
  "Linfoma de Hodgkin clásico",
  "Hodgkin con predominio linfocítico nodular",
  "Linfoma mediastinal primario de células B",
  "Linfoma anaplásico de células grandes"
 ],
 "correct": 0,
 "whyCorrect": "Las células de Reed-Sternberg expresan CD30 y CD15, tienen PAX5 débil y carecen de los antígenos B clásicos (CD19, CD20 y CD79a) y de CD45. El fondo inflamatorio forma casi todo el tumor.",
 "pearl": "Reed-Sternberg: CD30+, CD15+, PAX5 débil, CD20− y CD45−.",
 "trap": "Descartar un origen B porque el CD20 es negativo.",
 "cita": [
  {
   "donde": "Patel KK, Moskowitz AJ, JAMA 2026, diagnóstico",
   "texto": "typically express CD30 and CD15, have weak expression of PAX5, and lack classic B-cell antigens (CD19, CD20, and CD79a) and the common leukocyte antigen (CD45)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es el perfil típico de la célula de Reed-Sternberg.",
  "No: sus células expresan CD20 y CD45, y no CD30 ni CD15.",
  "No: expresa CD20 y CD45.",
  "No: es de estirpe T, por lo que no expresa PAX5."
 ]
},
{
 "id": "mi-c322",
 "tipo": "conducta",
 "topic": "Hematología · Linfoma de Hodgkin: seguimiento después de radioterapia",
 "difficulty": "dificil",
 "src": "jama_hodgkin26",
 "vignette": "Mujer de 31 años, en remisión de un linfoma de Hodgkin tratado con quimioterapia y <span class='hy'>radioterapia mediastinal a los 20 años</span>. No tiene síntomas, el examen de mama es normal y no hay antecedentes familiares. ¿Qué tamizaje de cáncer de mama le corresponde?",
 "options": [
  "Mamografía cada dos años desde los 50 años",
  "Mamografía anual desde los 40 años",
  "Ecografía mamaria anual desde ahora",
  "Mamografía y resonancia anuales desde ahora"
 ],
 "correct": 3,
 "whyCorrect": "En mujeres que recibieron radioterapia en el mediastino o la axila entre los 10 y los 30 años se recomienda tamizaje anual con mamografía y resonancia desde los 25 años. El riesgo de segundas neoplasias puede seguir elevado más de 25 años.",
 "pearl": "Radioterapia torácica entre los 10 y los 30 años: mamografía + resonancia cada año desde los 25.",
 "trap": "Aplicarle el tamizaje de la población general.",
 "cita": [
  {
   "donde": "Patel KK, Moskowitz AJ, JAMA 2026, supervivencia",
   "texto": "axilla between ages 10 and 30 years, the NCCN recommends annual breast screening (both mammography and magnetic resonance imaging) starting at age 25 years"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ese esquema es para riesgo promedio.",
  "No: inicia tarde para su riesgo y omite la resonancia.",
  "No: la ecografía sola no es el tamizaje recomendado.",
  "Correcta: ya pasó los 25 años y tiene el antecedente de radioterapia."
 ]
},
{
 "id": "mi-c323",
 "tipo": "conducta",
 "topic": "Endocrinología · Síndrome de Cushing: tamizaje en trabajo nocturno",
 "difficulty": "residencia",
 "src": "nrdp_cushing25",
 "vignette": "Enfermera de 36 años con estrías violáceas anchas, debilidad proximal e hipertensión reciente. No toma medicamentos. <span class='hy'>Trabaja en turnos nocturnos rotativos</span>. Su función renal es normal. ¿Qué combinación de pruebas eliges para el tamizaje de hipercortisolismo?",
 "options": [
  "Dos cortisoles salivales nocturnos y supresión con 1 mg",
  "Dos cortisoles salivales nocturnos y dos cortisoles libres en orina",
  "Cortisol sérico de la mañana y ACTH plasmática",
  "Cortisol libre en orina en dos muestras y supresión con 1 mg"
 ],
 "correct": 3,
 "whyCorrect": "Se eligen al menos dos pruebas según la persona. En quien trabaja por turnos se pierde el ritmo circadiano, así que el cortisol salival nocturno puede salir alto sin enfermedad y no debe usarse. Quedan el cortisol libre urinario y la supresión con dexametasona.",
 "pearl": "Trabajo por turnos: el cortisol salival nocturno no sirve.",
 "trap": "Usar la misma pareja de pruebas en todos los pacientes.",
 "cita": [
  {
   "donde": "Nieman LK et al., Nat Rev Dis Primers 2025;11:4, tamizaje",
   "texto": "at least two tests should be chosen based on individual patient characteristics"
  },
  {
   "donde": "Nieman LK et al., Nat Rev Dis Primers 2025;11:4, tamizaje",
   "texto": "shift workers tend to lose their diurnal rhythm; thus, a bedtime salivary cortisol measurement might be (appropriately) abnormal and should not be used"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: incluye el cortisol salival, que no es interpretable en ella.",
  "No: también incluye el cortisol salival.",
  "No: el cortisol matutino no es prueba de tamizaje, y la ACTH se mide después de confirmar.",
  "Correcta: ninguna de las dos depende del ritmo circadiano conservado."
 ]
},
{
 "id": "mi-c324",
 "tipo": "diagnostico",
 "topic": "Endocrinología · Síndrome de Cushing: supresión alterada con anticonceptivo",
 "difficulty": "dificil",
 "src": "nrdp_cushing25",
 "vignette": "Mujer de 29 años con aumento de peso. No tiene estrías ni debilidad. Toma <span class='hy'>un anticonceptivo oral con estrógeno</span>. El cortisol después de 1 mg de dexametasona no suprime, con nivel de dexametasona adecuado. <span class='hy'>Dos cortisoles libres urinarios son normales</span>. ¿Qué explica mejor la prueba alterada?",
 "options": [
  "Enfermedad de Cushing en fase temprana",
  "Metabolismo rápido de la dexametasona",
  "Aumento de la globulina fijadora de cortisol",
  "Adenoma suprarrenal con secreción leve"
 ],
 "correct": 2,
 "whyCorrect": "El estrógeno oral aumenta la globulina fijadora de cortisol. El cortisol sérico total sube aunque el libre sea normal, y la prueba de supresión sale falsamente alterada. Se mide la globulina y, si está alta, se suspende el estrógeno de 4 a 6 semanas y se repite.",
 "pearl": "Estrógeno oral: sube la globulina fijadora y da falsos positivos en la supresión con dexametasona.",
 "trap": "Pasar a buscar la causa sin confirmar el hipercortisolismo.",
 "cita": [
  {
   "donde": "Nieman LK et al., Nat Rev Dis Primers 2025;11:4, tabla 2, pruebas de tamizaje",
   "texto": "Can be falsely abnormal in patients with elevated CBG (secondary to oral oestrogen) or in those with fast metabolism of dexamethasone"
  },
  {
   "donde": "Nieman LK et al., Nat Rev Dis Primers 2025;11:4, tabla 2, pruebas de tamizaje",
   "texto": "measure CBG (if high, discontinue oestrogen for 4–6 weeks)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: sin signos específicos y con cortisol urinario normal, primero se explica el falso positivo.",
  "No: daría un nivel bajo de dexametasona, y el suyo es adecuado.",
  "Correcta: sube el cortisol total medido, no el libre.",
  "No: es menos probable que el efecto conocido del estrógeno, que hay que descartar primero."
 ]
},
{
 "id": "mi-c325",
 "tipo": "conducta",
 "topic": "Endocrinología · Síndrome de Cushing: primer paso después de confirmar",
 "difficulty": "basica",
 "src": "nrdp_cushing25",
 "vignette": "Hombre de 41 años con fracturas vertebrales, plétora facial y estrías violáceas. No usa glucocorticoides. <span class='hy'>El cortisol libre urinario y la supresión con 1 mg son claramente anormales, en dos ocasiones</span>. ¿Cuál es el paso siguiente?",
 "options": [
  "Resonancia de hipófisis con gadolinio",
  "Tomografía de glándulas suprarrenales",
  "Medición de ACTH en plasma",
  "Cateterismo de senos petrosos inferiores"
 ],
 "correct": 2,
 "whyCorrect": "Con el hipercortisolismo confirmado, el primer paso para hallar la causa es la ACTH plasmática. Si está baja, el origen es suprarrenal; si es normal o alta, el origen es hipofisario o ectópico. La imagen se elige según ese resultado.",
 "pearl": "Primero confirmar, después ACTH y por último la imagen.",
 "trap": "Pedir la imagen primero: los nódulos incidentales de hipófisis y suprarrenal son frecuentes y confunden.",
 "cita": [
  {
   "donde": "Nieman LK et al., Nat Rev Dis Primers 2025;11:4, diagnóstico diferencial",
   "texto": "measurement of plasma ACTH is the first step to determine the aetiology of CS"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: solo se justifica si la ACTH no está suprimida.",
  "No: solo se justifica si la ACTH está baja.",
  "Correcta: separa las causas dependientes e independientes de ACTH.",
  "No: es invasivo y se usa cuando ya se sabe que depende de ACTH."
 ]
},
{
 "id": "mi-c326",
 "tipo": "conducta",
 "topic": "Endocrinología · Síndrome de Cushing: ACTH suprimida",
 "difficulty": "residencia",
 "src": "nrdp_cushing25",
 "vignette": "Mujer de 47 años con hipercortisolismo confirmado, sin uso de glucocorticoides. <span class='hy'>La ACTH plasmática es menor de 5 pg/mL en dos mediciones</span>. ¿Qué estudio sigue?",
 "options": [
  "Resonancia de hipófisis",
  "Supresión con 8 mg de dexametasona",
  "Tomografía de tórax",
  "Imagen de las glándulas suprarrenales"
 ],
 "correct": 3,
 "whyCorrect": "Una ACTH menor de 10 pg/mL indica que el cortisol no depende de ACTH: la fuente es suprarrenal. Se piden imágenes de las suprarrenales para distinguir una masa unilateral de una enfermedad bilateral.",
 "pearl": "ACTH baja: mira las suprarrenales. ACTH de 20 o más: empieza por la hipófisis.",
 "trap": "Pedir resonancia de hipófisis en todo síndrome de Cushing.",
 "cita": [
  {
   "donde": "Nieman LK et al., Nat Rev Dis Primers 2025;11:4, diagnóstico diferencial",
   "texto": "Patients with low plasma ACTH values should next undergo adrenal gland imaging to identify unilateral solitary masses (adenoma or carcinoma) or bilateral masses"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es el paso inicial cuando la ACTH es de 20 pg/mL o más.",
  "No: ayuda a separar origen hipofisario de ectópico, ambos con ACTH no suprimida.",
  "No: busca un tumor productor de ACTH, que no la tendría suprimida.",
  "Correcta: la ACTH suprimida señala origen suprarrenal."
 ]
},
{
 "id": "mi-c327",
 "tipo": "conducta",
 "topic": "Endocrinología · Síndrome de Cushing: lesión hipofisaria pequeña",
 "difficulty": "avanzada",
 "src": "nrdp_cushing25",
 "vignette": "Mujer de 38 años con hipercortisolismo confirmado y <span class='hy'>ACTH de 58 pg/mL</span>. La resonancia de hipófisis muestra una <span class='hy'>lesión de 4 mm</span>. La tomografía de tórax es normal. Se dispone de todos los estudios. ¿Cuál tiene la mejor exactitud para definir el origen de la ACTH?",
 "options": [
  "Supresión con 8 mg de dexametasona",
  "Estimulación con desmopresina",
  "Muestreo de senos petrosos inferiores",
  "Repetir la resonancia en 3 meses"
 ],
 "correct": 2,
 "whyCorrect": "Una lesión menor de 6 mm no basta para diagnosticar enfermedad de Cushing: cerca del 10 % de las personas sanas tiene una lesión hipofisaria de hasta 6 mm. El muestreo bilateral de senos petrosos inferiores es el estudio con mejor exactitud para separar origen hipofisario de ectópico.",
 "pearl": "ACTH alta con lesión hipofisaria pequeña o ausente: senos petrosos, si están disponibles.",
 "trap": "Llevar a cirugía de hipófisis por un hallazgo que puede ser incidental.",
 "cita": [
  {
   "donde": "Nieman LK et al., Nat Rev Dis Primers 2025;11:4, figura 5, diagnóstico diferencial",
   "texto": "Of these, BIPSS has the best diagnostic accuracy, but is not always available."
  },
  {
   "donde": "Nieman LK et al., Nat Rev Dis Primers 2025;11:4, diagnóstico diferencial",
   "texto": "10% of healthy people have a pituitary lesion on MRI up to 6 mm in size, which could be mistaken for CD"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es una alternativa no invasiva, con menor exactitud.",
  "No: también es alternativa, con menor exactitud.",
  "Correcta: compara la ACTH de los senos petrosos con la periférica.",
  "No: retrasa el diagnóstico y no aclara el origen."
 ]
},
{
 "id": "mi-c328",
 "tipo": "diagnostico",
 "topic": "Endocrinología · Síndrome de Cushing: suspensión de un producto con glucocorticoide",
 "difficulty": "residencia",
 "src": "nrdp_cushing25",
 "vignette": "Mujer de 58 años que tomó durante 14 meses <span class='hy'>unas cápsulas «naturales» para la artrosis</span>, compradas por internet. Tiene cara redonda, equimosis y brazos delgados. Las suspendió hace una semana y presenta fatiga intensa, náuseas e hipotensión. <span class='hy'>Cortisol matutino y ACTH bajos</span>; sodio y potasio normales. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Insuficiencia suprarrenal primaria autoinmune",
  "Adenoma suprarrenal productor de cortisol",
  "Secreción ectópica de ACTH",
  "Insuficiencia suprarrenal por glucocorticoide exógeno"
 ],
 "correct": 3,
 "whyCorrect": "Algunos tónicos y preparados herbales contienen glucocorticoides. El uso prolongado causa síndrome de Cushing exógeno y suprime el eje hipotálamo-hipófisis-suprarrenal. Al suspenderlos de golpe aparece insuficiencia suprarrenal, con cortisol y ACTH bajos.",
 "pearl": "Aspecto cushingoide con cortisol bajo: busca un glucocorticoide exógeno.",
 "trap": "Preguntar solo por medicamentos formulados y omitir productos naturales, cremas e inhaladores.",
 "cita": [
  {
   "donde": "Nieman LK et al., Nat Rev Dis Primers 2025;11:4, recuadro 2, Cushing exógeno",
   "texto": "by glucocorticoid-containing tonics or herbal preparations"
  },
  {
   "donde": "Nieman LK et al., Nat Rev Dis Primers 2025;11:4, recuadro 2, Cushing exógeno",
   "texto": "The associated suppression of the hypothalamic–pituitary–adrenal (HPA) axis confers a risk of adrenal insufficiency if glucocorticoids are discontinued or the dose becomes subphysiological"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: tendría ACTH alta, y no explica el aspecto cushingoide.",
  "No: la ACTH estaría baja, pero el cortisol no.",
  "No: la ACTH y el cortisol estarían altos.",
  "Correcta: eje suprimido por el producto y suspensión brusca."
 ]
},
{
 "id": "mi-c329",
 "tipo": "conducta",
 "topic": "Hematología · Neutropenia febril: antibiótico inicial",
 "difficulty": "residencia",
 "src": "abhh_np24",
 "vignette": "Hombre de 41 años con leucemia mieloide aguda, día 10 de inducción. Tiene 38,6 °C axilar, <span class='hy'>80 neutrófilos/µL y mucositis</span>. El hisopado de ingreso mostró <span class='hy'>colonización por SAMR</span>. PA 122/74 mmHg, sin otro foco. ¿Qué antibiótico empírico inicias?",
 "options": [
  "Cefepima más vancomicina",
  "Meropenem más vancomicina",
  "Cefepima sola",
  "Meropenem solo"
 ],
 "correct": 2,
 "whyCorrect": "En la neutropenia febril estable se empieza con cefepima o piperacilina-tazobactam. No se agrega vancomicina de forma empírica, ni siquiera con mucositis, neumonía o colonización por SAMR.",
 "pearl": "La elección entre cefepima y piperacilina-tazobactam depende de la epidemiología local y de la toxicidad de cada una.",
 "trap": "Agregar vancomicina solo porque el paciente está colonizado por SAMR.",
 "cita": [
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Antibiótico empírico, recomendación 1",
   "texto": "The panel recommends cefepime or piperacillin-tazobactam as the empiric antibiotic therapy in febrile neutropenic patients"
  },
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Vancomicina, recomendación 2",
   "texto": "The panel recommends against the empiric use of vancomycin (or other anti-MRSA antibiotics) in febrile neutropenic patients who are colonized by MRSA."
  },
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Vancomicina, recomendación 3",
   "texto": "The panel recommends against the empiric use of vancomycin (or other anti-MRSA antibiotics) in febrile neutropenic patients who have pneumonia or mucositis."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la colonización por SAMR y la mucositis no justifican vancomicina empírica.",
  "No: está estable; ni el carbapenémico ni la vancomicina están indicados de entrada.",
  "Correcta: betalactámico con cubrimiento de Pseudomonas, sin vancomicina.",
  "No: no se recomienda el carbapenémico de rutina en el paciente estable."
 ]
},
{
 "id": "mi-c330",
 "tipo": "conducta",
 "topic": "Hematología · Neutropenia febril: choque y antecedente de BLEE",
 "difficulty": "dificil",
 "src": "abhh_np24",
 "vignette": "Mujer de 36 años con leucemia aguda y 40 neutrófilos/µL. Consulta con 39 °C y <span class='hy'>PA 82/46 mmHg</span>. En el ciclo anterior tuvo <span class='hy'>bacteriemia por Klebsiella productora de BLEE</span>. Además de reanimarla y tomar hemocultivos, ¿qué antibiótico eliges?",
 "options": [
  "Cefepima, y escalar según los hemocultivos",
  "Cefepima más vancomicina",
  "Meropenem, y ajustar según los hemocultivos",
  "Piperacilina-tazobactam más metronidazol"
 ],
 "correct": 2,
 "whyCorrect": "El carbapenémico no es de rutina, pero sí se recomienda si hay hipotensión o deterioro clínico y el paciente está colonizado por enterobacterias BLEE o ya tuvo una bacteriemia por ellas.",
 "pearl": "Si los hemocultivos no muestran un gramnegativo resistente, se vuelve a cefepima o piperacilina-tazobactam.",
 "trap": "Dar el esquema habitual sin mirar los aislamientos previos.",
 "cita": [
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Antibiótico empírico, recomendación 3",
   "texto": "The panel recommends the use of a carbapenem as empiric antibiotic therapy in febrile neutropenic patients who present with hypotension or clinical deterioration and are colonized by ESBL-producing enterobacteria or had a bacteremia caused by this agent in a previous episode of febrile neutropenia."
  },
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Antibiótico empírico, recomendación 4",
   "texto": "The panel recommends the switch from a special antibiotic regimen to cefepime or piperacillin-tazobactam if blood cultures do not grow a resistant Gram-negative organism."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: con hipotensión y BLEE previa no se espera el hemocultivo para dar carbapenémico.",
  "No: no cubre de forma confiable la enterobacteria BLEE.",
  "Correcta: hipotensión más bacteriemia previa por BLEE.",
  "No: no es el esquema recomendado con choque y BLEE previa."
 ]
},
{
 "id": "mi-c331",
 "tipo": "conducta",
 "topic": "Hematología · Neutropenia febril: fiebre persistente",
 "difficulty": "dificil",
 "src": "abhh_np24",
 "vignette": "Hombre de 50 años en inducción por leucemia mieloide aguda, en profilaxis con fluconazol. Lleva <span class='hy'>5 días con cefepima y sigue febril</span>, con 30 neutrófilos/µL. Está estable, sin foco y con hemocultivos negativos. ¿Qué sigue?",
 "options": [
  "Agregar vancomicina y repetir los hemocultivos",
  "Galactomanano y TC de tórax, sin antifúngico aún",
  "Caspofungina empírica desde hoy",
  "Cambiar cefepima por meropenem más vancomicina"
 ],
 "correct": 1,
 "whyCorrect": "En la fiebre persistente se prefiere la estrategia anticipada: galactomanano sérico y TC de tórax, y antifúngico si resultan sugestivos. No se recomienda el antifúngico empírico solo por fiebre tras 4 a 7 días.",
 "pearl": "También se repiten los hemocultivos. La TC de tórax se pide aunque no haya síntomas respiratorios.",
 "trap": "Iniciar un antifúngico solo porque la fiebre completa 5 días.",
 "cita": [
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Antifúngico, recomendación 1",
   "texto": "The panel recommends against the start of empiric antifungal therapy for neutropenic patients with persistent or recurrent fever after 4–7 days of antibiotic therapy."
  },
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Antifúngico, recomendación 2",
   "texto": "The panel recommends a preemptive strategy of non-prophylactic antifungal therapy in neutropenic patients, using serum galactomannan and a chest CT scan."
  },
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Vancomicina en fiebre persistente",
   "texto": "The panel recommends against the empiric use of vancomycin (or other anti-MRSA antibiotics) in patients with persistent or recurrent fever, even if the patient is colonized by MRSA."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no se agrega vancomicina por fiebre persistente sin foco.",
  "Correcta: estrategia anticipada con galactomanano y TC de tórax.",
  "No: el antifúngico empírico solo por fiebre no se recomienda.",
  "No: está estable y sin foco nuevo; la vancomicina tampoco está indicada."
 ]
},
{
 "id": "mi-c332",
 "tipo": "conducta",
 "topic": "Hematología · Neutropenia febril: dolor abdominal",
 "difficulty": "dificil",
 "src": "abhh_np24",
 "vignette": "Mujer de 29 años con leucemia linfoide aguda y 20 neutrófilos/µL, en tratamiento con cefepima por fiebre. Al tercer día aparece <span class='hy'>dolor en fosa ilíaca derecha, distensión y rebote</span>. PA 112/70 mmHg. ¿Qué haces?",
 "options": [
  "Agregar vancomicina y pedir ecografía abdominal",
  "Agregar caspofungina y pedir colonoscopia",
  "Mantener cefepima sola y pedir coprocultivo",
  "Agregar metronidazol y pedir TC de abdomen"
 ],
 "correct": 3,
 "whyCorrect": "El cuadro sugiere tiflitis (enterocolitis neutropénica). Se agrega cubrimiento de anaerobios, que la cefepima no tiene, y se pide TC de abdomen.",
 "pearl": "El dolor perianal en un paciente neutropénico también indica cubrir anaerobios.",
 "trap": "Dejar la cefepima sola porque ya cubre Pseudomonas.",
 "cita": [
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Cubrimiento de anaerobios",
   "texto": "The panel recommends the start of an anti-anaerobe antibiotic in febrile neutropenic patients who present with clinical manifestations suspicious of typhlitis or with perianal pain."
  },
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Procedimientos, recomendación 5",
   "texto": "The panel recommends that an abdominal CT scan should be obtained in febrile neutropenic patients who present with abdominal signs or symptoms."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la vancomicina no cubre anaerobios como Bacteroides y la imagen recomendada es la TC.",
  "No: el cuadro sugiere tiflitis; faltan el cubrimiento de anaerobios y la TC.",
  "No: la cefepima no cubre anaerobios.",
  "Correcta: cubrir anaerobios y confirmar con TC."
 ]
},
{
 "id": "mi-c333",
 "tipo": "conducta",
 "topic": "Hematología · Neutropenia febril: suspensión del antibiótico",
 "difficulty": "avanzada",
 "src": "abhh_np24",
 "vignette": "Hombre de 45 años tras quimioterapia, en el día 6 de piperacilina-tazobactam por neutropenia febril. Hoy tiene <span class='hy'>900 neutrófilos/µL</span> y <span class='hy'>38,1 °C</span>. Está en buen estado, con cultivos e imágenes negativos. ¿Qué haces con el antibiótico?",
 "options": [
  "Suspenderlo, aunque siga con fiebre",
  "Continuarlo hasta 48 horas sin fiebre",
  "Continuarlo hasta completar 14 días",
  "Cambiarlo por levofloxacina oral 7 días"
 ],
 "correct": 0,
 "whyCorrect": "Si la neutropenia se resuelve (más de 500/µL) y no se documentó infección, el antibiótico empírico se suspende aunque persista la fiebre.",
 "pearl": "Si hubo infección documentada, se ajusta el antibiótico y se mantiene hasta resolverla. Si sigue neutropénico y febril, no se suspende.",
 "trap": "Usar la fiebre, y no los neutrófilos y la documentación de infección, para decidir la suspensión.",
 "cita": [
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Suspensión del antibiótico, recomendación 1",
   "texto": "The panel recommends discontinuing the empiric antibiotic regimen if neutropenia resolves and there is no documentation of infection, even if the patient is still febrile."
  },
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Suspensión del antibiótico, recomendación 4",
   "texto": "The panel recommends continuing the empiric antibiotic regimen in patients who persist neutropenic and febrile."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: neutropenia resuelta y sin infección documentada.",
  "No: ya sin neutropenia ni infección documentada, la fiebre no obliga a continuar.",
  "No: no hay infección documentada que justifique 14 días.",
  "No: no hay infección documentada que tratar."
 ]
},
{
 "id": "mi-c334",
 "tipo": "conducta",
 "topic": "Hematología · Neutropenia febril: estudios iniciales",
 "difficulty": "residencia",
 "src": "abhh_np24",
 "vignette": "Mujer de 58 años con trasplante autólogo reciente y catéter central tunelizado. Tiene 38,4 °C y 100 neutrófilos/µL, <span class='hy'>sin síntomas respiratorios, urinarios ni abdominales</span>. ¿Qué estudio microbiológico o de imagen pides antes del antibiótico?",
 "options": [
  "Hemocultivos, urocultivo y radiografía de tórax",
  "Dos juegos de hemocultivos, periférico y del catéter",
  "Un hemocultivo periférico y TC de tórax",
  "Un hemocultivo del catéter y urocultivo"
 ],
 "correct": 1,
 "whyCorrect": "Antes del antibiótico se toman dos juegos de hemocultivos, de vena periférica y del catéter. Sin síntomas, el consenso no recomienda la radiografía de tórax ni el urocultivo de rutina.",
 "pearl": "Con síntomas respiratorios se pide TC de tórax y no radiografía, por su baja sensibilidad en el neutropénico.",
 "trap": "Pedir el mismo paquete de estudios de la sepsis a todo paciente neutropénico.",
 "cita": [
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Procedimientos, recomendación 1",
   "texto": "The panel recommends the collection of two sets of blood cultures from a peripheral vein and a catheter"
  },
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Procedimientos, recomendación 2",
   "texto": "The panel recommends against the performance of a chest x-ray as part of the routine procedures in febrile neutropenic patients."
  },
  {
   "donde": "Consenso ABHH de neutropenia febril, Hematol Transfus Cell Ther 2024, Procedimientos, recomendación 3",
   "texto": "The panel recommends against urine cultures as part of the routine procedures in febrile neutropenic patients."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: sin síntomas no se recomiendan radiografía ni urocultivo de rutina.",
  "Correcta: dos juegos, uno periférico y otro del catéter.",
  "No: son dos juegos, y la TC se pide si hay síntomas respiratorios o fiebre persistente.",
  "No: falta el periférico, y el urocultivo no es de rutina."
 ]
},
{
 "id": "mi-c335",
 "tipo": "conducta",
 "topic": "Hematología · Transfusión de glóbulos rojos: paciente estable",
 "difficulty": "basica",
 "src": "aabb_gr23",
 "vignette": "Hombre de 52 años hospitalizado por neumonía, sin enfermedad cardiovascular. Está estable y no sangra. La <span class='hy'>hemoglobina es de 7,6 g/dL</span>, con anemia crónica en estudio. ¿Qué haces?",
 "options": [
  "Transfundir una unidad hasta llegar a 8 g/dL",
  "Transfundir dos unidades hasta llegar a 10 g/dL",
  "No transfundir y reconsiderar si baja de 7 g/dL",
  "No transfundir y reconsiderar si baja de 6 g/dL"
 ],
 "correct": 2,
 "whyCorrect": "En el adulto hospitalizado y estable se usa una estrategia restrictiva: considerar la transfusión con hemoglobina menor de 7 g/dL.",
 "pearl": "El umbral sube a 7,5 g/dL en cirugía cardíaca y a 8 g/dL en cirugía ortopédica o enfermedad cardiovascular previa.",
 "trap": "Transfundir para normalizar la cifra en un paciente estable.",
 "cita": [
  {
   "donde": "AABB, JAMA 2023;330:1892-1902, Resumen, recomendación 1",
   "texto": "the international panel recommends a restrictive transfusion strategy considering transfusion when the hemoglobin concentration is less than 7 g/dL (strong recommendation, moderate certainty evidence)."
  },
  {
   "donde": "AABB, JAMA 2023;330:1892-1902, Resumen",
   "texto": "clinicians may choose a threshold of 7.5 g/dL for patients undergoing cardiac surgery and 8 g/dL for those undergoing orthopedic surgery or those with preexisting cardiovascular disease."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el umbral de 8 g/dL es para cirugía ortopédica o enfermedad cardiovascular previa.",
  "No: la meta liberal de 10 g/dL no mejora los desenlaces en este paciente.",
  "Correcta: estable y por encima de 7 g/dL.",
  "No: el umbral recomendado es 7 g/dL, no 6."
 ]
},
{
 "id": "mi-c336",
 "tipo": "conducta",
 "topic": "Hematología · Transfusión de glóbulos rojos: infarto agudo de miocardio",
 "difficulty": "dificil",
 "src": "aabb_iam25",
 "vignette": "Mujer de 69 años hospitalizada por <span class='hy'>infarto agudo de miocardio sin elevación del ST</span>, con <span class='hy'>hemoglobina de 8,7 g/dL</span>. Está estable, sin sangrado ni signos de sobrecarga de volumen. ¿Qué decides sobre la transfusión?",
 "options": [
  "No transfundir: el umbral es de 7 g/dL",
  "No transfundir: el umbral es de 8 g/dL",
  "Transfundir solo si aparece choque",
  "Transfundir: el umbral es de 10 g/dL"
 ],
 "correct": 3,
 "whyCorrect": "El infarto agudo es la excepción a la estrategia restrictiva. Se sugiere transfundir con hemoglobina menor de 10 g/dL, porque un umbral de 7 a 8 podría aumentar la mortalidad.",
 "pearl": "Es una recomendación condicional: se vigila la sobrecarga de volumen y se decide con el contexto clínico, no solo con la cifra.",
 "trap": "Aplicar al infarto agudo el umbral de 8 g/dL de la enfermedad cardiovascular previa.",
 "cita": [
  {
   "donde": "AABB, Ann Intern Med 2025;178:1469-1477, Recomendación",
   "texto": "For hospitalized patients with AMI, the panel suggests a liberal red cell transfusion strategy when the hemoglobin concentration is less than 10 g/dL (conditional recommendation, low-certainty evidence). A restrictive strategy of 7 to 8 g/dL may result in increased mortality in patients with AMI."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ese umbral es para el adulto estable sin infarto agudo.",
  "No: 8 g/dL aplica a enfermedad cardiovascular previa, no al infarto agudo.",
  "No: en el infarto se sugiere transfundir sin esperar el choque.",
  "Correcta: en el infarto agudo se sugiere la estrategia liberal."
 ]
},
{
 "id": "mi-c337",
 "tipo": "conducta",
 "topic": "Hematología · Transfusión de plaquetas: punción lumbar",
 "difficulty": "avanzada",
 "src": "aabb_plt25",
 "vignette": "Hombre de 33 años con leucemia aguda que necesita una <span class='hy'>punción lumbar</span> diagnóstica. No sangra, los tiempos de coagulación son normales y tiene <span class='hy'>26.000 plaquetas/µL</span>. ¿Qué haces?",
 "options": [
  "Puncionar sin transfundir: el umbral es 20.000",
  "Transfundir primero: el umbral es 30.000",
  "Transfundir primero: el umbral es 40.000",
  "Transfundir primero: el umbral es 50.000"
 ],
 "correct": 0,
 "whyCorrect": "Para la punción lumbar se recomienda transfundir plaquetas con recuento menor de 20.000/µL. La incidencia de hematoma espinal en pacientes con trombocitopenia es muy baja.",
 "pearl": "El umbral de 50.000/µL es el de la cirugía mayor no neuroaxial y los procedimientos de radiología intervencionista de alto riesgo.",
 "trap": "Exigir 50.000 plaquetas antes de toda punción lumbar.",
 "cita": [
  {
   "donde": "AABB e ICTMG, JAMA 2025;334:606-617, Resumen, recomendaciones fuertes",
   "texto": "In patients undergoing lumbar puncture, platelet transfusion is recommended when platelet count is less than 20 × 103/μL."
  },
  {
   "donde": "AABB e ICTMG, JAMA 2025;334:606-617, Resumen",
   "texto": "For adults undergoing major nonneuraxial surgery, platelet transfusion is recommended when platelet count is less than 50 × 103/μL."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: 26.000 supera el umbral de 20.000.",
  "No: el umbral recomendado para la punción lumbar es 20.000.",
  "No: el umbral recomendado para la punción lumbar es 20.000.",
  "No: 50.000 es el umbral de la cirugía mayor no neuroaxial."
 ]
},
{
 "id": "mi-c338",
 "tipo": "datos",
 "topic": "Hematología · Transfusión de plaquetas: profilaxis",
 "difficulty": "dificil",
 "src": "aabb_plt25",
 "vignette": "En la ronda revisan las solicitudes de plaquetas del día. <span class='hy'>Ninguno de los pacientes tiene sangrado mayor</span>, salvo el de la hemorragia intracerebral, que no se operará. ¿En cuál está recomendada la transfusión de plaquetas?",
 "options": [
  "Dengue con 15.000 plaquetas/µL",
  "Hemorragia intracerebral en aspirina con 130.000/µL",
  "Cirugía cardíaca con bomba y 160.000/µL",
  "Leucemia en quimioterapia con 8.000/µL"
 ],
 "correct": 3,
 "whyCorrect": "En la trombocitopenia por quimioterapia sin sangrado se recomienda la transfusión profiláctica con menos de 10.000 plaquetas/µL. En los otros tres escenarios no se recomienda.",
 "pearl": "En el trasplante autólogo y la anemia aplásica sin sangrado tampoco se recomienda la profilaxis.",
 "trap": "Transfundir plaquetas en dengue solo por la cifra.",
 "cita": [
  {
   "donde": "AABB e ICTMG, JAMA 2025;334:606-617, Resumen, recomendaciones fuertes",
   "texto": "For hypoproliferative thrombocytopenia in nonbleeding patients receiving chemotherapy or undergoing allogeneic stem cell transplant, platelet transfusion is recommended when platelet count is less than 10 × 103/μL."
  },
  {
   "donde": "AABB e ICTMG, JAMA 2025;334:606-617, Resumen, dengue",
   "texto": "In patients with consumptive thrombocytopenia due to Dengue without major bleeding, platelet transfusion is not recommended."
  },
  {
   "donde": "AABB e ICTMG, JAMA 2025;334:606-617, Resumen, hemorragia intracraneal",
   "texto": "For nonoperative intracranial hemorrhage in adults with platelet count greater than 100 × 103/μL, including those receiving antiplatelet agents, platelet transfusion is not recommended."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: en dengue sin sangrado mayor no se recomienda.",
  "No: con más de 100.000 y sin cirugía no se recomienda, aunque tome aspirina.",
  "No: sin trombocitopenia ni hemorragia mayor no se recomienda.",
  "Correcta: el umbral en quimioterapia es menor de 10.000/µL."
 ]
},
{
 "id": "mi-c339",
 "tipo": "conducta",
 "topic": "Cardiología · Pericarditis: tratamiento inicial",
 "difficulty": "residencia",
 "src": "rcm_peri26",
 "vignette": "Hombre de 34 años con <span class='hy'>dolor torácico que mejora al inclinarse hacia adelante</span> tras un cuadro viral. El ECG muestra <span class='hy'>elevación cóncava y difusa del ST con descenso del PR</span>. Troponina normal, sin derrame. PCR elevada. ¿Qué tratamiento inicias?",
 "options": [
  "Prednisona más colchicina",
  "Ibuprofeno solo, por 5 días fijos",
  "Prednisona sola, con descenso rápido",
  "Ibuprofeno en dosis alta más colchicina"
 ],
 "correct": 3,
 "whyCorrect": "La primera línea en la pericarditis aguda es aspirina o AINE en dosis antiinflamatoria más colchicina. El corticoide temprano se asocia con más recurrencias y dependencia.",
 "pearl": "La colchicina se da cerca de 3 meses. La duración del AINE la marcan los síntomas y la PCR, no un número fijo de días.",
 "trap": "Usar corticoide porque alivia rápido el dolor.",
 "cita": [
  {
   "donde": "Pericardial Diseases, Rev Cardiovasc Med 2026, Tratamiento de la pericarditis aguda",
   "texto": "First-line therapy for acute pericarditis consists of high-dose aspirin or NSAIDs in combination with colchicine, provided there are no contraindications"
  },
  {
   "donde": "Pericardial Diseases, Rev Cardiovasc Med 2026, Corticosteroides",
   "texto": "their early use, particularly at high doses, has been consistently associated with higher recurrence rates, prolonged disease course, and corticosteroid dependence"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el corticoide no es primera línea y aumenta las recurrencias.",
  "No: falta la colchicina, y el AINE no se da por días fijos.",
  "No: el corticoide temprano se asocia con recurrencia y dependencia.",
  "Correcta: AINE en dosis antiinflamatoria más colchicina."
 ]
},
{
 "id": "mi-c340",
 "tipo": "diagnostico",
 "topic": "Cardiología · Pericarditis: criterios diagnósticos",
 "difficulty": "residencia",
 "src": "rcm_peri26",
 "vignette": "Mujer de 27 años con dos días de <span class='hy'>dolor torácico pleurítico que empeora al acostarse</span>. No hay frote, y el <span class='hy'>ECG y la troponina son normales</span>. La ecografía muestra un <span class='hy'>derrame pericárdico leve que no existía hace un mes</span>. ¿Qué concluyes?",
 "options": [
  "Se descarta pericarditis, porque el ECG es normal",
  "Es pericarditis probable; falta el frote para confirmar",
  "Cumple criterios de pericarditis aguda",
  "Es un derrame inespecífico hasta tener resonancia"
 ],
 "correct": 2,
 "whyCorrect": "El diagnóstico exige al menos 2 de 4 criterios: dolor típico, frote, cambios en el ECG y derrame nuevo o que empeora. Ella tiene dolor típico y derrame nuevo.",
 "pearl": "La PCR y la resonancia apoyan el diagnóstico y el seguimiento, pero no son parte de los 4 criterios.",
 "trap": "Descartar la pericarditis porque el ECG es normal.",
 "cita": [
  {
   "donde": "Pericardial Diseases, Rev Cardiovasc Med 2026, Diagnóstico",
   "texto": "Acute pericarditis is diagnosed based on the presence of at least two of four core criteria: typical pericarditic chest pain, pericardial friction rub, characteristic electrocardiographic changes, and new or worsening pericardial effusion"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el ECG es solo uno de los 4 criterios.",
  "No: bastan 2 de 4 criterios; el frote no es obligatorio.",
  "Correcta: dolor típico más derrame nuevo.",
  "No: la resonancia no es necesaria si ya cumple 2 criterios."
 ]
},
{
 "id": "mi-c341",
 "tipo": "conducta",
 "topic": "Cardiología · Pericarditis: después de un infarto",
 "difficulty": "dificil",
 "src": "rcm_peri26",
 "vignette": "Hombre de 66 años en el <span class='hy'>tercer día de un infarto</span> tratado con angioplastia. Presenta dolor torácico nuevo que aumenta al inspirar y frote pericárdico, sin derrame ni nuevos cambios isquémicos. Junto con la colchicina, ¿qué antiinflamatorio prefieres?",
 "options": [
  "Ibuprofeno",
  "Aspirina",
  "Indometacina",
  "Prednisona"
 ],
 "correct": 1,
 "whyCorrect": "En la pericarditis posterior a un infarto o con cardiopatía isquémica se prefiere la aspirina en dosis antiinflamatoria (750 a 1.000 mg cada 8 horas) sobre los otros AINE.",
 "pearl": "Se agrega un inhibidor de la bomba de protones como gastroprotección.",
 "trap": "Usar el mismo ibuprofeno de la pericarditis viral.",
 "cita": [
  {
   "donde": "Pericardial Diseases, Rev Cardiovasc Med 2026, Tratamiento de la pericarditis aguda",
   "texto": "Aspirin is preferred in patients with ischemic heart disease or post–myocardial infarction pericarditis"
  },
  {
   "donde": "Pericardial Diseases, Rev Cardiovasc Med 2026, Dosis",
   "texto": "750–1000 mg aspirin every 8 h"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: tras un infarto se prefiere la aspirina.",
  "Correcta: es el antiinflamatorio preferido en cardiopatía isquémica.",
  "No: tras un infarto se prefiere la aspirina.",
  "No: el corticoide se evita como primera línea."
 ]
},
{
 "id": "mi-c342",
 "tipo": "conducta",
 "topic": "Cardiología · Pericarditis: recurrente y dependiente de corticoide",
 "difficulty": "avanzada",
 "src": "rcm_peri26",
 "vignette": "Mujer de 38 años con <span class='hy'>cuarta recurrencia de pericarditis idiopática</span>. Recae cada vez que baja la prednisona de 15 mg, a pesar de colchicina en dosis plena. <span class='hy'>PCR 68 mg/L</span>. No tiene infección activa. ¿Qué agregas?",
 "options": [
  "Prednisona en dosis alta por 6 meses",
  "Pericardiectomía electiva",
  "Una segunda dosis diaria de colchicina",
  "Un inhibidor de la interleucina 1"
 ],
 "correct": 3,
 "whyCorrect": "La pericarditis recurrente con inflamación objetiva, resistente a colchicina y dependiente de corticoide es la indicación de los inhibidores de IL-1, como anakinra o rilonacept. Permiten retirar el corticoide.",
 "pearl": "Antes de iniciarlos se busca infección activa. Suspender anakinra de golpe puede causar recaída.",
 "trap": "Responder a cada recaída subiendo la dosis de corticoide.",
 "cita": [
  {
   "donde": "Pericardial Diseases, Rev Cardiovasc Med 2026, Inhibidores de IL-1, guías recientes",
   "texto": "support the integration of IL-1 inhibitors into stepwise management algorithms for recurrent pericarditis, particularly in patients with objective evidence of inflammation, colchicine resistance, or corticosteroid dependence."
  },
  {
   "donde": "Pericardial Diseases, Rev Cardiovasc Med 2026, Anakinra",
   "texto": "anakinra is commonly used as a steroid-sparing strategy in patients with corticosteroid-dependent recurrent pericarditis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: subir el corticoide perpetúa la dependencia y las recurrencias.",
  "No: hay inflamación activa y queda un tratamiento médico eficaz.",
  "No: ya recibe dosis plena y es resistente.",
  "Correcta: PCR alta, resistencia a colchicina y dependencia de corticoide."
 ]
},
{
 "id": "mi-c343",
 "tipo": "conducta",
 "topic": "Cardiología · Taponamiento cardíaco",
 "difficulty": "dificil",
 "src": "rcm_peri26",
 "vignette": "Mujer de 55 años con cáncer de mama y disnea progresiva. <span class='hy'>PA 84/60 mmHg, FC 124, yugulares ingurgitadas</span> y pulmones limpios. La ecografía muestra un <span class='hy'>derrame pericárdico de tamaño moderado</span> con colapso de cavidades derechas. ¿Qué haces?",
 "options": [
  "Furosemida IV y control ecográfico en 24 horas",
  "Ibuprofeno más colchicina en cuidado intensivo",
  "Pericardiocentesis inmediata guiada por imagen",
  "Dobutamina y ventana pericárdica programada"
 ],
 "correct": 2,
 "whyCorrect": "El taponamiento se define por su efecto hemodinámico, no por el tamaño del derrame. La pericardiocentesis guiada por imagen es la medida para estabilizar de inmediato.",
 "pearl": "La ventana quirúrgica se prefiere si el derrame maligno recurre, está tabicado o se necesita biopsia pericárdica.",
 "trap": "Restarle importancia porque el derrame es solo moderado.",
 "cita": [
  {
   "donde": "Pericardial Diseases, Rev Cardiovasc Med 2026, Taponamiento",
   "texto": "tamponade is a functional diagnosis defined by hemodynamic effects rather than effusion size alone"
  },
  {
   "donde": "Pericardial Diseases, Rev Cardiovasc Med 2026, Manejo intervencionista",
   "texto": "Pericardiocentesis remains the gold standard for immediate hemodynamic stabilization and is typically performed under real-time echocardiographic or fluoroscopic guidance"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el diurético reduce el llenado y empeora el gasto cardíaco.",
  "No: trata la inflamación, no el compromiso hemodinámico.",
  "Correcta: hay taponamiento con hipotensión; se drena ya.",
  "No: con choque no se difiere el drenaje."
 ]
},
{
 "id": "mi-c344",
 "tipo": "conducta",
 "topic": "Cardiología · Miocarditis: inhibidores de puntos de control",
 "difficulty": "avanzada",
 "src": "eci_mio26",
 "vignette": "Hombre de 63 años con melanoma, tres semanas después de iniciar <span class='hy'>nivolumab e ipilimumab</span>. Tiene disnea, <span class='hy'>troponina muy elevada y bloqueo AV nuevo</span>. Las coronarias son normales. ¿Qué haces con el tratamiento?",
 "options": [
  "Suspender la inmunoterapia e iniciar ibuprofeno",
  "Suspender la inmunoterapia e iniciar corticoide en dosis alta",
  "Reducir la dosis de inmunoterapia y dar colchicina",
  "Mantener la inmunoterapia e iniciar carvedilol"
 ],
 "correct": 1,
 "whyCorrect": "La miocarditis por inhibidores de puntos de control se trata suspendiendo el inmunoterápico y dando corticoide en dosis alta.",
 "pearl": "Abatacept se ha usado como rescate en casos graves y sigue en estudio.",
 "trap": "Tratarla como una miocarditis viral no complicada, solo con soporte.",
 "cita": [
  {
   "donde": "Acute Myocarditis, Eur J Clin Invest 2026, Inmunosupresión",
   "texto": "acute myocarditis [60] is commonly treated by high‐dose corticosteroids and withdrawal of ICI therapy."
  },
  {
   "donde": "Acute Myocarditis, Eur J Clin Invest 2026, AINE en miocarditis complicada",
   "texto": "NSAIDs are generally not recommended in complicated myocarditis due to the potential risk of exacerbating heart failure"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: los AINE no se recomiendan en la miocarditis complicada.",
  "Correcta: retirar el fármaco y dar corticoide en dosis alta.",
  "No: el inmunoterápico se suspende, no se reduce.",
  "No: mantenerlo perpetúa el daño, y el betabloqueador es riesgoso con bloqueo AV."
 ]
},
{
 "id": "mi-c345",
 "tipo": "conducta",
 "topic": "Cardiología · Miocarditis: indicación de biopsia",
 "difficulty": "dificil",
 "src": "eci_mio26",
 "vignette": "Mujer de 42 años con <span class='hy'>falla cardíaca de una semana de evolución</span>. Tiene FEVI de 20 %, <span class='hy'>choque cardiogénico, taquicardia ventricular y bloqueo AV de alto grado</span>. Las coronarias son normales. Además del soporte hemodinámico, ¿qué estudio define el tratamiento?",
 "options": [
  "Resonancia cardíaca cuando se estabilice",
  "Serología viral pareada",
  "PET con fluorodesoxiglucosa",
  "Biopsia endomiocárdica"
 ],
 "correct": 3,
 "whyCorrect": "La presentación fulminante, las arritmias ventriculares y el bloqueo AV de alto grado son indicación de biopsia endomiocárdica. El tipo histológico, como la miocarditis de células gigantes, cambia el tratamiento.",
 "pearl": "En el paciente estable, la primera prueba no invasiva es la resonancia cardíaca con los criterios de Lake Louise.",
 "trap": "Esperar la resonancia en un paciente con choque.",
 "cita": [
  {
   "donde": "Acute Myocarditis, Eur J Clin Invest 2026, Diagnóstico por pasos",
   "texto": "endomyocardial biopsy (EMB) reserved for fulminant presentations, new‐onset heart failure < 2 weeks with haemodynamic compromise, ventricular arrhythmias/high‐grade AV block"
  },
  {
   "donde": "Acute Myocarditis, Eur J Clin Invest 2026, Miocarditis de células gigantes",
   "texto": "In giant cell myocarditis, treatment requires aggressive immunosuppression"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es la primera prueba en el estable; aquí retrasa el diagnóstico histológico.",
  "No: no define el tipo histológico ni el tratamiento inmunosupresor.",
  "No: no reemplaza la histología en la forma fulminante.",
  "Correcta: forma fulminante con arritmias y bloqueo AV."
 ]
},
{
 "id": "mi-c346",
 "tipo": "conducta",
 "topic": "Cardiología · Miocarditis: regreso al deporte",
 "difficulty": "residencia",
 "src": "eci_mio26",
 "vignette": "Futbolista de 22 años con <span class='hy'>miocarditis aguda</span>. La resonancia muestra edema y realce tardío, y la FEVI es de 47 %. Ya no tiene dolor y pregunta cuándo puede <span class='hy'>volver a competir</span>. ¿Cuánto tiempo de restricción le indicas?",
 "options": [
  "De 1 a 2 semanas",
  "De 4 a 6 semanas",
  "De 3 a 6 meses",
  "De 12 a 18 meses"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda evitar el deporte competitivo y el ejercicio intenso por 3 a 6 meses. El regreso exige estar sin síntomas, con FEVI normal, sin inflamación en la resonancia y sin arritmias relevantes.",
 "pearl": "Un regreso más temprano, desde 4 a 6 semanas, solo se considera de forma individual si la función es normal y la inflamación ya se resolvió en la resonancia.",
 "trap": "Autorizar el deporte porque desapareció el dolor.",
 "cita": [
  {
   "donde": "Acute Myocarditis, Eur J Clin Invest 2026, Seguimiento",
   "texto": "Current guidelines recommend abstinence from competitive sports and strenuous physical activity for 3–6 months, with return to activity contingent on symptom resolution, normalization of LVEF, resolution of inflammation on CMR and absence of clinically relevant arrhythmias"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es un tiempo insuficiente con inflamación activa.",
  "No: solo se considera si la FEVI es normal y no queda inflamación.",
  "Correcta: 3 a 6 meses, con reevaluación antes de volver.",
  "No: supera el tiempo recomendado."
 ]
},
{
 "id": "mi-c347",
 "tipo": "conducta",
 "topic": "Gastroenterología · Colitis ulcerativa: falla al corticoide en crisis grave",
 "difficulty": "dificil",
 "src": "jcm_cu24",
 "vignette": "Hombre de 31 años hospitalizado por colitis ulcerativa aguda grave. En el <span class='hy'>tercer día de metilprednisolona IV</span> sigue con <span class='hy'>9 deposiciones diarias y PCR de 62 mg/L</span>. Se descartaron C. difficile y citomegalovirus. No hay megacolon. ¿Qué sigue?",
 "options": [
  "Completar 10 días de metilprednisolona IV",
  "Duplicar la dosis de metilprednisolona IV",
  "Iniciar infliximab o ciclosporina",
  "Agregar mesalazina oral y rectal"
 ],
 "correct": 2,
 "whyCorrect": "Al tercer día, 8 o más deposiciones o PCR mayor de 45 mg/L predicen un 85 % de riesgo de colectomía. Se pasa a terapia de rescate con infliximab o ciclosporina, con cirugía informada.",
 "pearl": "En el ensayo CONSTRUCT, infliximab y ciclosporina no mostraron diferencias significativas en la supervivencia ajustada por calidad.",
 "trap": "Prolongar o subir el corticoide cuando ya hay criterios de falla.",
 "cita": [
  {
   "donde": "Future of Acute Severe Ulcerative Colitis, J Clin Med 2024;13:7723, Criterios de Oxford",
   "texto": "there is an 85% risk of progressing to colectomy"
  },
  {
   "donde": "Future of Acute Severe Ulcerative Colitis, J Clin Med 2024;13:7723, Manejo",
   "texto": "Patients who fail to respond to ICS then proceed to salvage therapies, which include options like infliximab or cyclosporine"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ya hay criterios de falla al tercer día; esperar retrasa el rescate.",
  "No: dosis mayores de 60 mg al día de metilprednisolona no dan más beneficio.",
  "Correcta: falla al corticoide, terapia de rescate.",
  "No: la mesalazina no rescata una crisis grave refractaria."
 ]
},
{
 "id": "mi-c348",
 "tipo": "conducta",
 "topic": "Gastroenterología · Colitis ulcerativa: crisis aguda grave",
 "difficulty": "residencia",
 "src": "jcm_cu24",
 "vignette": "Mujer de 26 años con colitis ulcerativa. Tiene <span class='hy'>8 deposiciones con sangre al día, 38,2 °C y FC 112</span>. Hb 9,8 g/dL. El abdomen está blando y la radiografía no muestra dilatación. ¿Cuál es el manejo inicial?",
 "options": [
  "Mesalazina oral y rectal en dosis plena, con control en una semana",
  "Hospitalizar, descartar C. difficile y dar corticoide IV",
  "Hospitalizar y hacer colectomía subtotal en 24 horas",
  "Prednisona oral ambulatoria y colonoscopia completa"
 ],
 "correct": 1,
 "whyCorrect": "Seis o más deposiciones con sangre al día más signos de toxicidad sistémica definen la colitis aguda grave. Se hospitaliza, se descarta infección y se da corticoide IV.",
 "pearl": "El manejo es conjunto con cirugía desde el ingreso. Al tercer día se evalúa la respuesta.",
 "trap": "Manejarla de forma ambulatoria porque el abdomen está blando.",
 "cita": [
  {
   "donde": "Future of Acute Severe Ulcerative Colitis, J Clin Med 2024;13:7723, Criterios de Truelove y Witts",
   "texto": "the presence of bloody stools occurring six or more times daily in conjunction with any signs of systemic toxicity."
  },
  {
   "donde": "Future of Acute Severe Ulcerative Colitis, J Clin Med 2024;13:7723, Manejo",
   "texto": "Intravenous corticosteroids (ICS) remain the cornerstone of ASUC treatment, following exclusion of secondary causes such as gastrointestinal infections like cytomegalovirus and clostridium difficile"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: hay toxicidad sistémica; no es una crisis leve.",
  "Correcta: crisis grave, corticoide IV tras descartar infección.",
  "No: sin megacolon, perforación ni falla médica no se opera de entrada.",
  "No: la crisis grave se trata en el hospital con corticoide IV."
 ]
},
{
 "id": "mi-c349",
 "tipo": "conducta",
 "topic": "Gastroenterología · Colitis ulcerativa: deseo de embarazo",
 "difficulty": "dificil",
 "src": "aga_cu24",
 "vignette": "Mujer de 28 años con <span class='hy'>colitis ulcerativa moderada a grave</span>, ambulatoria, sin respuesta a mesalazina. No ha recibido terapia avanzada y <span class='hy'>planea embarazarse este año</span>. ¿Qué medicamento eliges?",
 "options": [
  "Vedolizumab",
  "Upadacitinib",
  "Ozanimod",
  "Tofacitinib"
 ],
 "correct": 0,
 "whyCorrect": "En quien no ha recibido terapia avanzada se prefieren los fármacos de mayor eficacia, como vedolizumab o infliximab. Si planea un embarazo se evitan los inhibidores de JAK y los moduladores de S1P.",
 "pearl": "Los anti-TNF y otros biológicos en el embarazo no se asocian con un aumento importante de desenlaces adversos.",
 "trap": "Elegir por eficacia o comodidad de la vía oral sin preguntar por el embarazo.",
 "cita": [
  {
   "donde": "Guía AGA, Gastroenterology 2024, Consideraciones de implementación",
   "texto": "in women of childbearing age actively contemplating pregnancy, we recommend avoiding JAK inhibitors and S1P receptor modulators and selecting an alternate therapeutic option when possible."
  },
  {
   "donde": "Guía AGA, Gastroenterology 2024, Recomendación 3",
   "texto": "the AGA suggests using a HIGHER efficacy medication (infliximab, vedolizumab, ozanimod, etrasimod, upadacitinib*, risankizumab, guselkumab)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: biológico de mayor eficacia y compatible con el plan de embarazo.",
  "No: es inhibidor de JAK; se evita si planea embarazo.",
  "No: es modulador de S1P; se evita si planea embarazo.",
  "No: es inhibidor de JAK; se evita si planea embarazo."
 ]
},
{
 "id": "mi-c350",
 "tipo": "conducta",
 "topic": "Gastroenterología · Colitis ulcerativa: remisión con terapia combinada",
 "difficulty": "avanzada",
 "src": "aga_cu24",
 "vignette": "Hombre de 35 años con colitis ulcerativa que lleva <span class='hy'>10 meses en remisión sin corticoide con infliximab más azatioprina</span>. Quiere simplificar el tratamiento. ¿Qué le recomiendas?",
 "options": [
  "Suspender ambos y vigilar con calprotectina",
  "Suspender infliximab y seguir con azatioprina",
  "Suspender ambos y dejar mesalazina oral",
  "Mantener infliximab y decidir juntos sobre la azatioprina"
 ],
 "correct": 3,
 "whyCorrect": "En remisión sin corticoide por al menos 6 meses con anti-TNF e inmunomodulador, se sugiere no retirar el anti-TNF. Sobre retirar el inmunomodulador no hay recomendación a favor ni en contra, así que se decide con el paciente.",
 "pearl": "Quien ya escaló a inmunomodulador o terapia avanzada tras fallar la mesalazina puede suspenderla.",
 "trap": "Retirar el anti-TNF por ser el fármaco más costoso o más potente.",
 "cita": [
  {
   "donde": "Guía AGA, Gastroenterology 2024, Recomendación 12",
   "texto": "the AGA suggests AGAINST withdrawal of TNF antagonists."
  },
  {
   "donde": "Guía AGA, Gastroenterology 2024, Retiro del inmunomodulador",
   "texto": "the AGA makes no recommendation in favor of withdrawing immunomodulators or continuing combination therapy."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se sugiere no retirar el anti-TNF.",
  "No: el fármaco que se sugiere mantener es el anti-TNF.",
  "No: retirar el anti-TNF no se sugiere, y la mesalazina no lo reemplaza.",
  "Correcta: el anti-TNF se mantiene; la azatioprina se individualiza."
 ]
},
{
 "id": "mi-c351",
 "tipo": "diagnostico",
 "topic": "Neurología · Tumor cerebral: imagen con centro necrótico",
 "difficulty": "residencia",
 "src": "jama_tumsnc23",
 "vignette": "Hombre de 66 años con cefalea progresiva de 6 semanas y hemiparesia izquierda. Afebril. La resonancia muestra una lesión frontal única con <span class='hy'>realce en anillo, necrosis central, edema extenso y efecto de masa</span>. ¿Cuál es el tumor más probable?",
 "options": [
  "Meningioma",
  "Linfoma primario del sistema nervioso",
  "Astrocitoma de bajo grado",
  "Glioblastoma"
 ],
 "correct": 3,
 "whyCorrect": "Realce con necrosis central, edema en T2/FLAIR y efecto de masa es el patrón típico del glioblastoma, el tumor cerebral primario maligno más frecuente del adulto.",
 "pearl": "El diagnóstico definitivo exige tejido: la clasificación combina histología y marcadores moleculares como IDH.",
 "trap": "Asumir el diagnóstico solo con la imagen y omitir la biopsia o la resección.",
 "cita": [
  {
   "donde": "Schaff, JAMA 2023;329:574-587, Diagnóstico",
   "texto": "Glioblastomas typically show contrast-enhancement on T1-weighted sequence, central necrosis, T2-weighted/fluid-attenuated inversion recovery (T2/FLAIR) hyperintense cerebral edema, and signs of mass effect."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: realza de forma homogénea y engrosa la duramadre vecina.",
  "No: suele realzar de forma homogénea y restringir la difusión.",
  "No: suele ser hipointenso en T1, sin este patrón de necrosis.",
  "Correcta: realce, necrosis central, edema y efecto de masa."
 ]
},
{
 "id": "mi-c352",
 "tipo": "conducta",
 "topic": "Neurología · Tumor cerebral: sospecha de linfoma primario",
 "difficulty": "avanzada",
 "src": "jama_tumsnc23",
 "vignette": "Mujer de 68 años con <span class='hy'>cambios de conducta y moscas volantes</span> desde hace 2 meses. La resonancia muestra lesiones profundas múltiples con <span class='hy'>realce homogéneo y restricción de la difusión</span>. ¿Qué evaluación agregas mientras se programa la biopsia cerebral?",
 "options": [
  "Panendoscopia y colonoscopia",
  "Punción de médula ósea sin más estudios",
  "Examen ocular con lámpara de hendidura",
  "Angiografía cerebral por catéter"
 ],
 "correct": 2,
 "whyCorrect": "El cuadro sugiere linfoma primario del sistema nervioso central. Cerca del 25 % compromete vítreo o retina, así que toda sospecha exige lámpara de hendidura. La biopsia vitreorretiniana puede dar el diagnóstico.",
 "pearl": "También se busca linfoma fuera del sistema nervioso. El tratamiento de primera línea se basa en metotrexato en dosis altas.",
 "trap": "Atribuir las moscas volantes a la edad y no examinar el ojo.",
 "cita": [
  {
   "donde": "Schaff, JAMA 2023;329:574-587, Presentación clínica",
   "texto": "Slit lamp examination should be performed in all patients with suspected PCNSL and vitreoretinal biopsy may be diagnostic"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no estudia la sospecha principal ni el síntoma visual.",
  "No: el estudio sistémico es más amplio y no explica el síntoma visual.",
  "Correcta: detecta el compromiso vitreorretiniano.",
  "No: no hay sospecha de lesión vascular."
 ]
},
{
 "id": "mi-c353",
 "tipo": "conducta",
 "topic": "Neurología · Tumor cerebral: profilaxis anticonvulsivante",
 "difficulty": "residencia",
 "src": "jama_tumsnc23",
 "vignette": "Hombre de 58 años con un tumor cerebral recién diagnosticado, probable glioma. <span class='hy'>Nunca ha convulsionado</span>. La familia pide un medicamento para evitarlo. ¿Qué recomiendas?",
 "options": [
  "No dar anticonvulsivante de rutina",
  "Levetiracetam de forma indefinida",
  "Fenitoína hasta completar la radioterapia",
  "Ácido valproico hasta la resección"
 ],
 "correct": 0,
 "whyCorrect": "A quien nunca ha convulsionado no se le recomienda profilaxis anticonvulsivante de rutina. Si convulsiona, se trata y se prefieren fármacos que no inducen enzimas, como levetiracetam o lacosamida.",
 "pearl": "Fenitoína, fenobarbital y carbamazepina inducen el citocromo P450 y alteran otros medicamentos del paciente.",
 "trap": "Formular el anticonvulsivante por el solo hecho de tener un tumor.",
 "cita": [
  {
   "donde": "Schaff, JAMA 2023;329:574-587, Síntomas y complicaciones",
   "texto": "For patients who never had a seizure, routine anti-convulsant prophylaxis is not recommended"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: sin convulsiones no hay indicación de rutina.",
  "No: es de elección si convulsiona, no como profilaxis.",
  "No: no hay indicación y además induce enzimas hepáticas.",
  "No: la profilaxis de rutina no está recomendada."
 ]
},
{
 "id": "mi-c354",
 "tipo": "conducta",
 "topic": "Neurología · Tumor cerebral: tratamiento tras la resección",
 "difficulty": "residencia",
 "src": "jama_tumsnc23",
 "vignette": "Mujer de 54 años, independiente, a quien se le resecó todo el tumor visible hace 4 semanas. La patología informa <span class='hy'>glioblastoma IDH silvestre</span>. ¿Cuál es el tratamiento que sigue?",
 "options": [
  "Observación con resonancia cada 3 meses",
  "Radioterapia con temozolomida concomitante",
  "Bevacizumab como único tratamiento",
  "Metotrexato intravenoso en dosis altas"
 ],
 "correct": 1,
 "whyCorrect": "Después de la resección máxima segura se da radioterapia (60 Gy en 6 semanas) con temozolomida, entre 3 y 6 semanas después de la cirugía. Luego siguen seis ciclos mensuales de temozolomida.",
 "pearl": "La metilación del promotor de MGMT predice mejor respuesta a la temozolomida.",
 "trap": "Creer que la resección completa evita el tratamiento posterior: la recurrencia es la regla.",
 "cita": [
  {
   "donde": "Schaff, JAMA 2023;329:574-587, Tratamiento del glioblastoma",
   "texto": "Within 3–6 weeks after surgery, patients should receive radiation (60 Gy, typically given over six weeks in 30 fractions of 2 Gy) with concurrent administration of the oral alkylating agent temozolomide."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la recurrencia es inevitable y el tratamiento prolonga la vida.",
  "Correcta: es la combinación que mejoró la supervivencia.",
  "No: se usa en la recurrencia o para controlar el edema.",
  "No: es el tratamiento del linfoma primario cerebral."
 ]
},
{
 "id": "mi-c355",
 "tipo": "conducta",
 "topic": "Neurología · Tumor cerebral: meningioma incidental",
 "difficulty": "dificil",
 "src": "jama_tumsnc23",
 "vignette": "Mujer de 61 años con una resonancia pedida por un trauma leve. Hay una lesión extraaxial de <span class='hy'>18 mm con realce homogéneo y cola dural, sin edema</span>. No tiene síntomas y el examen es normal. ¿Qué haces?",
 "options": [
  "Resección programada en las próximas semanas",
  "Radiocirugía estereotáctica de entrada",
  "Biopsia para definir el grado histológico",
  "Resonancia de control en 3 meses"
 ],
 "correct": 3,
 "whyCorrect": "Un meningioma menor de 3 cm, asintomático y sin edema se puede vigilar. El esquema usual es resonancia a los 3, 6 y 12 meses, y luego cada vez más espaciada.",
 "pearl": "Después del primer año se repite cada 6 a 12 meses hasta los 5 años, y luego cada 1 a 3 años.",
 "trap": "Operar un hallazgo incidental solo porque se ve el tumor.",
 "cita": [
  {
   "donde": "Schaff, JAMA 2023;329:574-587, Meningiomas",
   "texto": "Meningiomas that are small (<3 cm), asymptomatic, and lack peritumoral edema can be monitored radiographically."
  },
  {
   "donde": "Schaff, JAMA 2023;329:574-587, Meningiomas",
   "texto": "A typical surveillance schedule is repeat MRI at 3, 6, and 12 months after diagnosis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no hay síntomas, edema ni crecimiento demostrado.",
  "No: se reserva para los que requieren intervención y no son operables.",
  "No: la imagen es típica y la lesión se puede vigilar.",
  "Correcta: pequeño, asintomático y sin edema se vigila."
 ]
},
{
 "id": "mi-c356",
 "tipo": "conducta",
 "topic": "Neurología · Tumor cerebral: corticoide prolongado",
 "difficulty": "dificil",
 "src": "jama_tumsnc23",
 "vignette": "Hombre de 60 años con glioblastoma. Lleva <span class='hy'>5 semanas con dexametasona 4 mg al día</span> y no se ha podido suspender por el edema. No tiene alergias. ¿Qué profilaxis debes agregar?",
 "options": [
  "Isoniazida con piridoxina",
  "Aciclovir o valaciclovir",
  "Trimetoprim-sulfametoxazol",
  "Fluconazol semanal"
 ],
 "correct": 2,
 "whyCorrect": "Quien recibe el equivalente a 20 mg diarios de prednisona (unos 3 mg de dexametasona) por más de un mes debe recibir profilaxis contra Pneumocystis. La primera opción es trimetoprim-sulfametoxazol.",
 "pearl": "El corticoide se mantiene en la dosis mínima que controle los síntomas y se desciende despacio.",
 "trap": "Convertir mal la dosis: 4 mg de dexametasona parecen pocos, pero superan el umbral.",
 "cita": [
  {
   "donde": "Schaff, JAMA 2023;329:574-587, Síntomas y complicaciones",
   "texto": "Patients receiving the equivalent of prednisone 20mg daily for more than a month (i.e., approximately dexamethasone 3mg daily) should receive prophylaxis for Pneumocystis pneumonia (PJP)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: requiere evidencia de infección tuberculosa latente.",
  "No: la dosis de corticoide no la indica por sí sola.",
  "Correcta: supera la dosis y el tiempo que indican profilaxis.",
  "No: no cubre Pneumocystis."
 ]
},
{
 "id": "mi-c357",
 "tipo": "conducta",
 "topic": "Neurología · Tumor cerebral: paciente frágil y MGMT",
 "difficulty": "avanzada",
 "src": "jama_tumsnc23",
 "vignette": "Mujer de 79 años con glioblastoma IDH silvestre, <span class='hy'>frágil</span>, que no toleraría radioterapia y quimioterapia juntas. El promotor de <span class='hy'>MGMT está metilado</span>. ¿Qué tratamiento único le propones?",
 "options": [
  "Radioterapia corta sola",
  "Bevacizumab solo",
  "Lomustina sola",
  "Temozolomida sola"
 ],
 "correct": 3,
 "whyCorrect": "Si no se tolera la combinación, el estado de MGMT orienta el tratamiento único: temozolomida si está metilado y radioterapia si no lo está.",
 "pearl": "MGMT repara el daño que causa la temozolomida. Metilado significa silenciado, y por eso el tumor responde mejor.",
 "trap": "Invertir la regla y dar radioterapia sola al tumor metilado.",
 "cita": [
  {
   "donde": "Schaff, JAMA 2023;329:574-587, Tratamiento del glioblastoma",
   "texto": "In patients unlikely to tolerate the combination of chemotherapy and radiation, treatment with either radiation alone (if MGMT unmethylated) or temozolomide alone (if MGMT methylated) should be considered"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es la opción si MGMT no está metilado.",
  "No: se usa para el edema o la recurrencia.",
  "No: las nitrosoureas se usan en la recurrencia.",
  "Correcta: MGMT metilado predice respuesta."
 ]
},
{
 "id": "mi-c358",
 "tipo": "diagnostico",
 "topic": "Hematología · Linfoma difuso de células B grandes: histología",
 "difficulty": "residencia",
 "src": "ajh_ldcbg26",
 "vignette": "Hombre de 67 años con una masa cervical que <span class='hy'>creció rápido en 5 semanas</span>, fiebre y pérdida de peso. La biopsia muestra arquitectura borrada por <span class='hy'>células linfoides grandes con patrón difuso, CD20 y CD79a positivos</span>. ¿Cuál es el diagnóstico?",
 "options": [
  "Linfoma de Hodgkin clásico",
  "Leucemia linfocítica crónica",
  "Linfoma difuso de células B grandes",
  "Linfoma anaplásico de células T"
 ],
 "correct": 2,
 "whyCorrect": "Células grandes que borran la arquitectura con patrón difuso y expresan marcadores B (CD19, CD20, CD79a) definen el linfoma difuso de células B grandes, el linfoma no Hodgkin más frecuente en el adulto.",
 "pearl": "Entre el 30 y el 40 % se presenta solo fuera de los ganglios. Es agresivo, pero curable en la mayoría.",
 "trap": "Pensar en Hodgkin por los síntomas B y no leer la inmunohistoquímica.",
 "cita": [
  {
   "donde": "Chong, Am J Hematol 2026;101:832-863, Introducción",
   "texto": "which shows partial or total effacement of normal tissue architecture by medium‐sized to large lymphoid cells with a diffuse or vaguely nodular growth pattern that express CD45 and pan B‐cell markers (CD19, CD20, CD22, CD79a, and/or PAX5)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: tiene células de Reed-Sternberg aisladas en un fondo inflamatorio.",
  "No: es de linfocitos pequeños y curso lento.",
  "Correcta: células grandes, patrón difuso y marcadores B.",
  "No: no expresa marcadores B como CD20 y CD79a."
 ]
},
{
 "id": "mi-c359",
 "tipo": "conducta",
 "topic": "Hematología · Linfoma difuso de células B grandes: imagen para estadificar",
 "difficulty": "residencia",
 "src": "ajh_ldcbg26",
 "vignette": "Mujer de 59 años con biopsia ganglionar que confirma <span class='hy'>linfoma difuso de células B grandes</span>. No tiene síntomas neurológicos. ¿Qué estudio de imagen prefieres para estadificar y luego medir la respuesta?",
 "options": [
  "Tomografía de cuello, tórax y abdomen",
  "Resonancia de cuerpo entero",
  "Gammagrafía con galio",
  "Tomografía por emisión de positrones (PET/CT)"
 ],
 "correct": 3,
 "whyCorrect": "PET/CT es la imagen preferida para la estadificación y para evaluar la respuesta. Tiene un valor predictivo negativo excelente.",
 "pearl": "El valor predictivo positivo es menor: la infección, la inflamación y el trauma también captan. Una captación dudosa al final del tratamiento se debe interpretar con cautela.",
 "trap": "Tomar todo PET positivo como enfermedad persistente.",
 "cita": [
  {
   "donde": "Chong, Am J Hematol 2026;101:832-863, PET/CT",
   "texto": "PET/CT is the current preferred imaging modality for DLBCL staging and response assessment"
  },
  {
   "donde": "Chong, Am J Hematol 2026;101:832-863, PET/CT",
   "texto": "Although PET/CT has an excellent negative predictive value, its positive predictive value is lower due to its propensity for false positives"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es útil, pero no es la modalidad preferida.",
  "No: no es la modalidad recomendada para este linfoma.",
  "No: la reemplazó el PET/CT.",
  "Correcta: sirve para estadificar y evaluar la respuesta."
 ]
},
{
 "id": "mi-c360",
 "tipo": "conducta",
 "topic": "Hematología · Linfoma difuso de células B grandes: estadio limitado de bajo riesgo",
 "difficulty": "avanzada",
 "src": "ajh_ldcbg26",
 "vignette": "Hombre de 42 años con linfoma difuso de células B grandes en <span class='hy'>estadio I, sin masa voluminosa, LDH normal y buen estado funcional</span>. ¿Cuál esquema mantiene la eficacia con menos toxicidad?",
 "options": [
  "R-CHOP por 2 ciclos y radioterapia",
  "Rituximab solo por 6 dosis",
  "R-CHOP por 4 ciclos y rituximab por 2 dosis",
  "R-CHOP por 8 ciclos y radioterapia"
 ],
 "correct": 2,
 "whyCorrect": "Hasta los 60 años, con estadio I o II, sin masa voluminosa, LDH normal y buen estado funcional, cuatro ciclos de R-CHOP más dos dosis de rituximab no fueron inferiores a seis ciclos.",
 "pearl": "No se agregó radioterapia de consolidación. La supervivencia libre de progresión a 3 años fue de 96 frente a 93 %.",
 "trap": "Dar seis u ocho ciclos a todos, sin mirar el riesgo.",
 "cita": [
  {
   "donde": "Chong, Am J Hematol 2026;101:832-863, Estadio limitado",
   "texto": "The investigators compared R‐CHOP × 6 versus R‐CHOP × 4 followed by two doses of rituximab without radiation consolidation."
  },
  {
   "donde": "Chong, Am J Hematol 2026;101:832-863, Estadio limitado",
   "texto": "establishing 4 cycles of RCHOP as the standard of care for these low‐risk patients"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no es un esquema respaldado para este linfoma.",
  "No: omite la quimioterapia, que es la base de la curación.",
  "Correcta: igual eficacia con menos ciclos.",
  "No: más toxicidad sin beneficio en bajo riesgo."
 ]
},
{
 "id": "mi-c361",
 "tipo": "diagnostico",
 "topic": "Hematología · Linfoma difuso de células B grandes: doble hit",
 "difficulty": "avanzada",
 "src": "ajh_ldcbg26",
 "vignette": "Mujer de 63 años con linfoma de células B grandes en estadio IV. El patólogo sospecha un linfoma <span class='hy'>«doble hit»</span>. ¿Qué resultado lo confirma?",
 "options": [
  "Expresión de MYC y BCL2 por inmunohistoquímica",
  "Reordenamiento de MYC y BCL2 por FISH",
  "Reordenamiento de MYC y BCL6 por FISH",
  "Expresión de CD10 y BCL6 por inmunohistoquímica"
 ],
 "correct": 1,
 "whyCorrect": "El doble hit se define por el reordenamiento de los genes MYC y BCL2, que se detecta por FISH. La clasificación vigente de la OMS ya no incluye los casos con MYC y BCL6 sin BCL2.",
 "pearl": "La sobreexpresión de las proteínas MYC y BCL2 por inmunohistoquímica es el «doble expresor»: otra entidad, también de peor pronóstico.",
 "trap": "Confundir doble expresor (proteínas) con doble hit (genes).",
 "cita": [
  {
   "donde": "Chong, Am J Hematol 2026;101:832-863, Clasificación",
   "texto": "High‐grade B‐cell lymphoma (HGBCL) with MYC and BCL2 and/or BCL6 rearrangements is now limited to either DLBCL or HGBCL with MYC & BCL2 rearrangements"
  },
  {
   "donde": "Chong, Am J Hematol 2026;101:832-863, Características moleculares",
   "texto": "the 5th edition of the WHO classification excludes the cases with concomitant MYC and BCL6 rearrangements (without BCL2 rearrangement) from the DH entity"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: eso define el doble expresor.",
  "Correcta: dos reordenamientos génicos detectados por FISH.",
  "No: la clasificación vigente lo excluye de esta entidad.",
  "No: orienta al origen en el centro germinal."
 ]
},
{
 "id": "mi-c362",
 "tipo": "conducta",
 "topic": "Hematología · Linfoma difuso de células B grandes: recaída temprana",
 "difficulty": "avanzada",
 "src": "ajh_ldcbg26",
 "vignette": "Hombre de 56 años, en buen estado general, con linfoma difuso de células B grandes que <span class='hy'>recae 7 meses después</span> de terminar R-CHOP. La biopsia confirma la recaída, con CD19 positivo. ¿Cuál es el tratamiento con intención curativa que corresponde?",
 "options": [
  "Repetir R-CHOP por seis ciclos",
  "Rescate con platino y trasplante autólogo",
  "Rituximab de mantenimiento",
  "Linfocitos T con receptor quimérico anti-CD19"
 ],
 "correct": 3,
 "whyCorrect": "En el paciente apto con enfermedad refractaria primaria o recaída antes de 12 meses, la terapia CAR-T anti-CD19 es el estándar de segunda línea.",
 "pearl": "Si la recaída ocurre después de 12 meses y el linfoma responde al platino, el estándar es el trasplante autólogo.",
 "trap": "Ofrecer trasplante autólogo sin mirar cuánto tardó la recaída.",
 "cita": [
  {
   "donde": "Chong, Am J Hematol 2026;101:832-863, Recaída, CAR-T",
   "texto": "For fit patients with DLBCL that is primary refractory or relapsed within 12 months, anti‐CD19 CAR‐T remains the current standard of care"
  },
  {
   "donde": "Chong, Am J Hematol 2026;101:832-863, Trasplante autólogo",
   "texto": "For fit patients who have relapsed DLBCL after more than 12 months and are transplant eligible"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la recaída temprana indica resistencia a ese esquema.",
  "No: es el estándar si recae después de 12 meses.",
  "No: no tiene intención curativa en la recaída.",
  "Correcta: recaída antes de 12 meses en paciente apto."
 ]
},
{
 "id": "mi-c363",
 "tipo": "conducta",
 "topic": "Hematología · Enfermedad de von Willebrand: tamizaje en atención primaria",
 "difficulty": "residencia",
 "src": "ash_vwdx21",
 "vignette": "Mujer de 28 años consulta en atención primaria por <span class='hy'>menstruaciones abundantes</span> y moretones ocasionales. No tiene familiares con trastornos de la coagulación ni estudios previos. ¿Cuál es el primer paso para decidir si se estudia enfermedad de von Willebrand?",
 "options": [
  "Pedir antígeno y actividad del factor",
  "Aplicar una escala validada de sangrado",
  "Pedir multímeros del factor",
  "Hacer prueba con desmopresina"
 ],
 "correct": 1,
 "whyCorrect": "Cuando la probabilidad es baja, como en atención primaria, una escala validada de sangrado define quién necesita pruebas específicas.",
 "pearl": "Si un familiar de primer grado está afectado, no se espera la escala: se piden antígeno, actividad dependiente de plaquetas y factor VIII.",
 "trap": "Pedir pruebas especializadas a toda paciente con menstruación abundante.",
 "cita": [
  {
   "donde": "ASH/ISTH/NHF/WFH, diagnóstico, Blood Adv 2021, recomendación 1",
   "texto": "the panel recommends using a validated bleeding-assessment tool (BAT) as an initial screening test to determine who needs specific blood testing"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se piden si la escala resulta anormal.",
  "Correcta: es el tamizaje cuando la probabilidad es baja.",
  "No: sirven para clasificar el subtipo.",
  "No: se usa con el diagnóstico ya hecho."
 ]
},
{
 "id": "mi-c364",
 "tipo": "conducta",
 "topic": "Hematología · Enfermedad de von Willebrand: familiar afectado",
 "difficulty": "dificil",
 "src": "ash_vwdx21",
 "vignette": "Hombre de 19 años asintomático. A su <span class='hy'>madre le confirmaron enfermedad de von Willebrand tipo 1</span>. La escala de sangrado del joven es normal. ¿Qué haces?",
 "options": [
  "Descartar la enfermedad por la escala normal",
  "Repetir la escala en un año",
  "Pedir TPT y estudiar solo si está prolongado",
  "Pedir antígeno, actividad del factor y factor VIII"
 ],
 "correct": 3,
 "whyCorrect": "Con un familiar de primer grado afectado la probabilidad es cercana al 50 %. No se usa la escala para decidir: se piden las pruebas específicas.",
 "pearl": "Esto aplica también a hombres y niños, tengan o no síntomas de sangrado.",
 "trap": "Descartar la enfermedad con una escala normal en una familia afectada.",
 "cita": [
  {
   "donde": "ASH/ISTH/NHF/WFH, diagnóstico, Blood Adv 2021, recomendación 3",
   "texto": "For patients with a high probability of VWD (eg, affected first-degree relative), the panel recommends against relying on a BAT to decide whether to order specific blood testing"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: con alta probabilidad la escala no la descarta.",
  "No: retrasa un estudio que ya está indicado.",
  "No: el TPT puede ser normal en la enfermedad.",
  "Correcta: son las pruebas específicas iniciales."
 ]
},
{
 "id": "mi-c365",
 "tipo": "diagnostico",
 "topic": "Hematología · Enfermedad de von Willebrand: confirmación del tipo 1",
 "difficulty": "dificil",
 "src": "ash_vwdx21",
 "vignette": "Mujer de 24 años con <span class='hy'>epistaxis frecuente y sangrado abundante tras una extracción dental</span>. En estado basal, el <span class='hy'>antígeno del factor es de 0,42 UI/mL y la actividad de 0,40 UI/mL</span>; el laboratorio usa 0,50 como límite inferior. ¿Cómo lo interpretas?",
 "options": [
  "Es un valor bajo sin enfermedad",
  "Confirma enfermedad tipo 1",
  "Sugiere enfermedad tipo 2A",
  "Es normal si su grupo sanguíneo es O"
 ],
 "correct": 1,
 "whyCorrect": "Con sangrado anormal, un nivel menor de 0,50 UI/mL confirma el tipo 1. Si no hay sangrado, se exige un nivel menor de 0,30. La relación actividad/antígeno es 0,95 y descarta el tipo 2.",
 "pearl": "No se necesitan rangos distintos según el grupo sanguíneo ABO.",
 "trap": "Exigir menos de 0,30 a una paciente que sí sangra.",
 "cita": [
  {
   "donde": "ASH/ISTH/NHF/WFH, diagnóstico, Blood Adv 2021, recomendación 6",
   "texto": "The panel recommends a VWF level of <0.30 IU/mL regardless of bleeding, and for patients with abnormal bleeding, a VWF level of <0.50 IU/mL to confirm the diagnosis of type 1 VWD"
  },
  {
   "donde": "ASH/ISTH/NHF/WFH, diagnóstico, Blood Adv 2021, recomendación 6",
   "texto": "ABO-specific reference ranges are not required."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: con sangrado, menos de 0,50 hace el diagnóstico.",
  "Correcta: sangrado anormal y nivel menor de 0,50.",
  "No: la relación actividad/antígeno sería menor de 0,7.",
  "No: no se requieren rangos por grupo sanguíneo."
 ]
},
{
 "id": "mi-c366",
 "tipo": "conducta",
 "topic": "Hematología · Enfermedad de von Willebrand: cuándo tomar la muestra",
 "difficulty": "residencia",
 "src": "ash_vwdx21",
 "vignette": "Mujer de 22 años con historia de sangrado mucoso. En urgencias, <span class='hy'>durante una hemorragia aguda por trauma</span>, el antígeno y la actividad del factor de von Willebrand salieron en 0,70 UI/mL. ¿Qué concluyes?",
 "options": [
  "El resultado descarta la enfermedad",
  "El resultado confirma el tipo 2",
  "Se debe repetir la prueba en estado basal",
  "Se debe pedir estudio genético de inmediato"
 ],
 "correct": 2,
 "whyCorrect": "El factor de von Willebrand es un reactante de fase aguda: sube con el sangrado, el trauma y el embarazo. Un valor normal en ese momento no descarta la enfermedad y se repite en estado basal.",
 "pearl": "La edad y las enfermedades crónicas también elevan el nivel.",
 "trap": "Descartar la enfermedad con una muestra tomada durante el evento agudo.",
 "cita": [
  {
   "donde": "ASH/ISTH/NHF/WFH, diagnóstico, Blood Adv 2021, recomendación 6",
   "texto": "VWF is an acute-phase reactant that increases in response to a variety of stimuli (eg, bleed, trauma, pregnancy). VWD diagnostic testing should be performed when patients are at a baseline state of health."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: pudo subir por el trauma y la hemorragia.",
  "No: la relación actividad/antígeno es de 1.",
  "Correcta: se necesita una muestra en estado basal.",
  "No: primero se repiten las pruebas básicas."
 ]
},
{
 "id": "mi-c367",
 "tipo": "conducta",
 "topic": "Hematología · Enfermedad de von Willebrand: contraindicación de la desmopresina",
 "difficulty": "dificil",
 "src": "ash_vwtx21",
 "vignette": "Hombre de 30 años con enfermedad de von Willebrand <span class='hy'>tipo 2B</span> que necesita una cirugía menor. El cirujano propone <span class='hy'>desmopresina</span>. ¿Por qué no debe recibirla?",
 "options": [
  "Porque puede causar trombocitopenia",
  "Porque su efecto tarda más de una semana",
  "Porque inhibe la síntesis del factor VIII",
  "Porque destruye los multímeros grandes"
 ],
 "correct": 0,
 "whyCorrect": "En el tipo 2B el factor se une en exceso a las plaquetas. La desmopresina libera más de ese factor anormal y puede causar trombocitopenia. Se prefiere concentrado de factor.",
 "pearl": "En el tipo 3 también está contraindicada, pero por falta de eficacia.",
 "trap": "Tratar todos los tipos de enfermedad de von Willebrand con desmopresina.",
 "cita": [
  {
   "donde": "ASH/ISTH/NHF/WFH, manejo, Blood Adv 2021, desmopresina",
   "texto": "Desmopressin is contraindicated in type 3 VWD because of a lack of efficacy and in type 2B VWD because of increased platelet binding with subsequent thrombocytopenia."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: aumenta la unión a las plaquetas y las consume.",
  "No: actúa en horas; el problema es la trombocitopenia.",
  "No: eleva el factor VIII en plasma.",
  "No: libera factor almacenado; no destruye multímeros."
 ]
},
{
 "id": "mi-c368",
 "tipo": "conducta",
 "topic": "Hematología · Enfermedad de von Willebrand: menstruación abundante y deseo de embarazo",
 "difficulty": "dificil",
 "src": "ash_vwtx21",
 "vignette": "Mujer de 31 años con enfermedad de von Willebrand tipo 1 y <span class='hy'>menstruaciones abundantes</span>. La valoración ginecológica es normal. <span class='hy'>Quiere quedar embarazada este año</span>. ¿Qué tratamiento prefieres?",
 "options": [
  "Desmopresina intranasal",
  "Anticonceptivo oral combinado",
  "Ácido tranexámico",
  "Dispositivo con levonorgestrel"
 ],
 "correct": 2,
 "whyCorrect": "Si desea embarazo, se prefiere el ácido tranexámico sobre la desmopresina. Si no lo desea, se puede elegir entre terapia hormonal y ácido tranexámico.",
 "pearl": "Además, se busca y se trata la deficiencia de hierro.",
 "trap": "Formular un método hormonal sin preguntar por el deseo de embarazo.",
 "cita": [
  {
   "donde": "ASH/ISTH/NHF/WFH, manejo, Blood Adv 2021, recomendación 6b",
   "texto": "The panel suggests using tranexamic acid over desmopressin to treat women with VWD and heavy menstrual bleeding who wish to conceive"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el panel prefiere el ácido tranexámico.",
  "No: impide el embarazo que desea.",
  "Correcta: controla el sangrado sin impedir la concepción.",
  "No: impide el embarazo que desea."
 ]
},
{
 "id": "mi-c369",
 "tipo": "conducta",
 "topic": "Hematología · Enfermedad de von Willebrand: cirugía mayor",
 "difficulty": "avanzada",
 "src": "ash_vwtx21",
 "vignette": "Hombre de 45 años con enfermedad de von Willebrand tipo 3, en el primer día de una <span class='hy'>cirugía mayor</span>, con concentrado de factor. ¿Qué meta de niveles mantienes en el posoperatorio?",
 "options": [
  "Solo factor VIII de 0,50 UI/mL o más por 3 días",
  "Solo factor de von Willebrand de 0,50 UI/mL o más por 1 día",
  "Factor VIII y von Willebrand de 0,30 UI/mL o más por 3 días",
  "Factor VIII y von Willebrand de 0,50 UI/mL o más por 3 días"
 ],
 "correct": 3,
 "whyCorrect": "Tras una cirugía mayor se busca mantener la actividad de ambos factores en 0,50 UI/mL o más, por al menos 3 días.",
 "pearl": "La duración se ajusta al tipo de cirugía. En el tipo 3 la desmopresina no es eficaz: se usa concentrado.",
 "trap": "Vigilar solo el factor VIII y olvidar el factor de von Willebrand.",
 "cita": [
  {
   "donde": "ASH/ISTH/NHF/WFH, manejo, Blood Adv 2021, recomendación 4a",
   "texto": "The panel suggests targeting both FVIII and VWF activity levels of ≥0.50 IU/mL for at least 3 days after surgery"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el panel desaconseja usar solo el factor VIII como meta.",
  "No: faltan el factor VIII y la duración mínima.",
  "No: la meta es más alta: 0,50.",
  "Correcta: ambos factores, al menos 3 días."
 ]
},
{
 "id": "mi-c370",
 "tipo": "conducta",
 "topic": "Oncología · Hipercalcemia maligna: tratamiento inicial",
 "difficulty": "residencia",
 "src": "ca_urgonco22",
 "vignette": "Hombre de 66 años con carcinoma escamocelular de pulmón. Está somnoliento, estreñido y <span class='hy'>deshidratado</span>. Calcio corregido 15,1 mg/dL y creatinina 1,9 mg/dL. No tiene falla cardíaca. ¿Cuál es el tratamiento inicial?",
 "options": [
  "Furosemida IV y restricción de calcio",
  "Hidrocortisona IV y calcitonina",
  "Hemodiálisis urgente",
  "Solución salina IV y ácido zoledrónico"
 ],
 "correct": 3,
 "whyCorrect": "La hipercalcemia grave se trata con hidratación vigorosa inmediata y un bifosfonato IV temprano. La calcitonina puede ayudar en las primeras 48 horas, mientras actúa el bifosfonato.",
 "pearl": "Si no responde al bifosfonato, la alternativa es el denosumab.",
 "trap": "Dar un diurético de asa a un paciente deshidratado: empeora el calcio y el riñón.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 2",
   "texto": "Immediate aggressive intravenous hydration with normal saline"
  },
  {
   "donde": "Oncologic emergencies and urgencies, tabla 2",
   "texto": "Early intravenous bisphosphonate administration (most commonly zolendronic acid)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el diurético empeora la deshidratación y la lesión renal.",
  "No: la calcitonina es un complemento y falta hidratar.",
  "No: antes se hidrata y se inhibe la resorción ósea.",
  "Correcta: corrige el volumen y frena la salida de calcio del hueso."
 ]
},
{
 "id": "mi-c371",
 "tipo": "datos",
 "topic": "Oncología · Hipercalcemia maligna: corrección por albúmina",
 "difficulty": "basica",
 "src": "ca_urgonco22",
 "vignette": "Mujer de 59 años con cáncer de mama metastásico, confusa. <span class='hy'>Calcio total 12,6 mg/dL y albúmina 2,0 g/dL</span>. No hay calcio iónico disponible. ¿Cuál es su calcio corregido?",
 "options": [
  "11,0 mg/dL",
  "12,6 mg/dL",
  "14,2 mg/dL",
  "15,8 mg/dL"
 ],
 "correct": 2,
 "whyCorrect": "Se suma 0,8 por cada g/dL que le falta a la albúmina para llegar a 4: 12,6 + 0,8 × (4 − 2) = 14,2 mg/dL. Es una hipercalcemia grave, porque llega a 14 o más.",
 "pearl": "Leve: 10,5 a 11,9. Moderada: 12 a 13,9. Grave: 14 o más.",
 "trap": "Clasificar la gravedad con el calcio total sin corregirlo.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 2",
   "texto": "In patients with hypoalbuminemia, observed serum calcium must be further increased by 0.8*(4.0 – serum albumin) mg/dL"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la corrección se suma, no se resta.",
  "No: es el valor sin corregir.",
  "Correcta: 12,6 más 1,6.",
  "No: suma el doble de lo debido."
 ]
},
{
 "id": "mi-c372",
 "tipo": "conducta",
 "topic": "Oncología · Compresión medular: imagen de elección",
 "difficulty": "residencia",
 "src": "ca_urgonco22",
 "vignette": "Hombre de 71 años con cáncer de próstata y metástasis óseas. Tiene dolor dorsal progresivo de 3 semanas y <span class='hy'>debilidad de ambas piernas</span> desde ayer. Reflejos aumentados. No tiene contraindicación para resonancia. ¿Qué imagen pides?",
 "options": [
  "Radiografía de columna dorsal",
  "Resonancia de columna dorsal",
  "Resonancia de toda la columna",
  "Tomografía de columna dorsolumbar"
 ],
 "correct": 2,
 "whyCorrect": "Ante la sospecha de compresión medular maligna, tras el examen neurológico se hace resonancia de toda la columna.",
 "pearl": "La tomografía es la alternativa si no tolera la resonancia, pero rinde menos. La retención urinaria y la anestesia perineal son signos tardíos.",
 "trap": "Limitar la imagen a la zona donde duele.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 3",
   "texto": "Comprehensive neurologic examination followed by total spine MRI is the gold standard"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no muestra la médula ni el espacio epidural.",
  "No: puede dejar lesiones en otros niveles sin ver.",
  "Correcta: es el estudio de elección.",
  "No: es para quien no puede hacerse la resonancia."
 ]
},
{
 "id": "mi-c373",
 "tipo": "conducta",
 "topic": "Oncología · Compresión medular: tratamiento inmediato",
 "difficulty": "residencia",
 "src": "ca_urgonco22",
 "vignette": "Mujer de 58 años con cáncer de mama. La resonancia muestra una <span class='hy'>metástasis en T8 que comprime la médula</span>. Camina con dificultad desde hace 24 horas y el dolor es intenso. Además del analgésico opioide, ¿qué haces ahora?",
 "options": [
  "Quimioterapia y control en 1 semana",
  "Dexametasona IV y valoración urgente para cirugía o radioterapia",
  "Radioterapia programada, sin corticosteroide, para no alterar la imagen",
  "Ácido zoledrónico y corsé"
 ],
 "correct": 1,
 "whyCorrect": "Se inicia dexametasona, 10 mg IV y luego 4 mg cada 6 horas. Al mismo tiempo se consulta de urgencia a neurocirugía y a radioterapia.",
 "pearl": "Si no es candidata a cirugía, se ofrece radioterapia estereotáctica paliativa.",
 "trap": "Esperar al déficit completo: la lesión vascular de la médula puede ser irreversible.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 3",
   "texto": "Opiate pain control and dexamethasone 10 mg IV loading dose followed by 4 mg every 6 h are initiated along with urgent neurosurgical and radiation oncology consultation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no descomprime a tiempo.",
  "Correcta: reduce el edema y define la descompresión.",
  "No: omitir la dexametasona deja el edema sin tratar.",
  "No: no resuelve la compresión."
 ]
},
{
 "id": "mi-c374",
 "tipo": "conducta",
 "topic": "Oncología · Síndrome de vena cava superior con estridor",
 "difficulty": "dificil",
 "src": "ca_urgonco22",
 "vignette": "Hombre de 62 años con masa mediastinal. Tiene edema de cara y cuello, venas dilatadas en el tórax y, desde hoy, <span class='hy'>estridor y confusión</span>. La tomografía muestra obstrucción casi completa de la vena cava superior por compresión. Ya tiene la cabecera elevada y la vía aérea vigilada. ¿Qué lo alivia más rápido?",
 "options": [
  "Furosemida IV en dosis altas",
  "Radioterapia fraccionada",
  "Biopsia y quimioterapia al tener el resultado",
  "Stent venoso urgente"
 ],
 "correct": 3,
 "whyCorrect": "El estridor, la alteración mental o el compromiso hemodinámico obligan a restablecer el flujo de urgencia, con stent, trombólisis o trombectomía.",
 "pearl": "El tratamiento definitivo es reducir el tumor, por lo que oncología clínica y radioterapia deben valorarlo pronto.",
 "trap": "Usar diuréticos como tratamiento principal: su uso debe ser mínimo.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 3",
   "texto": "Urgent thrombolysis, thrombectomy, or placement of a venous stent may alleviate stridor, altered mental status, and hemody- namic compromise"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el uso de diuréticos debe ser mínimo.",
  "No: ayuda a reducir el tumor, pero tarda en aliviar.",
  "No: es necesaria, pero no resuelve la urgencia.",
  "Correcta: restablece el flujo de inmediato."
 ]
},
{
 "id": "mi-c375",
 "tipo": "conducta",
 "topic": "Oncología · Masa cerebral y sospecha de linfoma",
 "difficulty": "avanzada",
 "src": "ca_urgonco22",
 "vignette": "Mujer de 64 años con cefalea leve y cambios de conducta de 3 semanas. La resonancia muestra una masa periventricular homogénea que <span class='hy'>sugiere linfoma primario</span>. Está alerta, sin signos de herniación ni desviación de la línea media. ¿Qué conducta evita perder el diagnóstico?",
 "options": [
  "Iniciar dexametasona y programar la biopsia",
  "Hacer punción lumbar antes de cualquier imagen",
  "No dar dexametasona hasta tomar la biopsia",
  "Iniciar radioterapia sin biopsia"
 ],
 "correct": 2,
 "whyCorrect": "El corticosteroide puede reducir el linfoma y dejar una biopsia sin valor diagnóstico. En una paciente estable se espera a tomar la muestra.",
 "pearl": "En otros tumores con edema cerebral, la dexametasona sí es parte del manejo inicial.",
 "trap": "Dar dexametasona por reflejo a toda masa cerebral.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 3",
   "texto": "Dexamethasone dosing as above is recommended except when lymphoma is suspected because this can compromise the diagnostic biopsy by shrinking the mass"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: puede reducir la masa y alterar la biopsia.",
  "No: con hipertensión intracraneal hay riesgo de herniación.",
  "Correcta: está estable y se protege la muestra.",
  "No: falta la confirmación del tejido."
 ]
},
{
 "id": "mi-c376",
 "tipo": "conducta",
 "topic": "Oncología · Embolia pulmonar masiva con alto riesgo de sangrado",
 "difficulty": "dificil",
 "src": "ca_urgonco22",
 "vignette": "Hombre de 60 años con glioblastoma y <span class='hy'>hemorragia intracraneal hace 10 días</span>. Presenta disnea súbita, PA 74/40 mmHg y saturación de 84 %. La angiotomografía muestra embolia en ambas arterias pulmonares principales. El centro tiene hemodinamia disponible. ¿Qué tratamiento de reperfusión eliges?",
 "options": [
  "Alteplasa IV en dosis plena",
  "Trombectomía por catéter",
  "Apixabán en dosis de carga",
  "Filtro de vena cava como única medida"
 ],
 "correct": 1,
 "whyCorrect": "La embolia masiva con inestabilidad exige reperfusión. Con alto riesgo de sangrado, se prefiere la trombectomía por catéter a la trombólisis sistémica.",
 "pearl": "El dímero D no ayuda en el paciente con cáncer, porque suele estar alto.",
 "trap": "Dar trombólisis por la inestabilidad sin revisar el riesgo de sangrado.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 3",
   "texto": "Systemic thrombolysis is indicated for massive PE with hemo- dynamic compromise except in patients with a high risk of bleeding for whom catheter- assisted thrombectomy is indicated"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el sangrado intracraneal reciente la contraindica.",
  "Correcta: reperfunde sin trombólisis sistémica.",
  "No: no reperfunde a tiempo a un paciente en choque.",
  "No: no trata la obstrucción que causa el choque."
 ]
},
{
 "id": "mi-c377",
 "tipo": "conducta",
 "topic": "Oncología · Inmunoterapia: diarrea por colitis",
 "difficulty": "residencia",
 "src": "ca_urgonco22",
 "vignette": "Mujer de 55 años con melanoma tratada con ipilimumab y nivolumab, última dosis hace 2 semanas. Tiene <span class='hy'>9 deposiciones líquidas al día</span> con moco y dolor abdominal. Coprocultivo y prueba de C. difficile negativos; la colonoscopia muestra colitis difusa. ¿Cuál es el tratamiento inicial?",
 "options": [
  "Loperamida y seguir la inmunoterapia",
  "Vancomicina oral por 10 días",
  "Mesalazina oral",
  "Prednisolona, 1 a 2 mg/kg al día"
 ],
 "correct": 3,
 "whyCorrect": "Es una colitis inmunomediada. La primera línea de casi todos los efectos inmunomediados es un glucocorticoide en dosis alta, 1 a 2 mg/kg al día.",
 "pearl": "Estos efectos son más frecuentes entre las semanas 12 y 16, pero pueden aparecer con la primera dosis o meses después de terminar.",
 "trap": "Tratarla como la diarrea habitual de la quimioterapia.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 5",
   "texto": "First-line therapy for all irAEs is high-dose glucocorticoids (1-2 mg/kg), either oral or parenteral as clinically indicated"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: enmascara el cuadro y deja activa la causa.",
  "No: la prueba de C. difficile es negativa.",
  "No: no es la primera línea en la colitis inmunomediada.",
  "Correcta: frena la respuesta inmune."
 ]
},
{
 "id": "mi-c378",
 "tipo": "diagnostico",
 "topic": "Oncología · Inmunoterapia: cefalea, fatiga e hipotensión",
 "difficulty": "dificil",
 "src": "ca_urgonco22",
 "vignette": "Hombre de 63 años con melanoma, 10 semanas después de iniciar ipilimumab. Tiene cefalea, fatiga intensa y PA 86/50 mmHg. Sodio 126 mEq/L, potasio 4,3 mEq/L, <span class='hy'>TSH 0,1 mUI/L con T4 libre baja</span>, cortisol matutino muy bajo. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Hipofisitis inmunomediada",
  "Tiroiditis en fase de tirotoxicosis",
  "Insuficiencia suprarrenal primaria",
  "Hipotiroidismo primario"
 ],
 "correct": 0,
 "whyCorrect": "La TSH baja con T4 baja indica una falla central. Junto con el cortisol bajo y la cefalea, corresponde a hipofisitis por el inhibidor de punto de control.",
 "pearl": "La crisis suprarrenal, con hipotensión e hiponatremia, necesita tratamiento de inmediato.",
 "trap": "Atribuir la fatiga y la cefalea al cáncer.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 5",
   "texto": "Subtherapeutic TSH levels with concomitant low thyroid func- tion tests in the absence of supplementation can corroborate the diagnosis"
  },
  {
   "donde": "Oncologic emergencies and urgencies, tabla 5",
   "texto": "Adrenal crisis- driven hypotension and hyponatremia require emer- gent intervention"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: hay falla de los ejes tiroideo y suprarrenal.",
  "No: la T4 libre estaría alta.",
  "No: no explica la falla tiroidea central y el potasio suele subir.",
  "No: la TSH estaría alta."
 ]
},
{
 "id": "mi-c379",
 "tipo": "diagnostico",
 "topic": "Oncología · Inmunoterapia: bloqueo auriculoventricular",
 "difficulty": "avanzada",
 "src": "ca_urgonco22",
 "vignette": "Mujer de 68 años con cáncer de pulmón, 4 semanas después de la segunda dosis de pembrolizumab. Tiene disnea y síncope. El ECG muestra <span class='hy'>bloqueo auriculoventricular completo</span> y la troponina está muy elevada. Las coronarias son normales y no ha recibido antraciclinas ni radioterapia. ¿Cuál es la causa más probable?",
 "options": [
  "Miocardiopatía por quimioterapia",
  "Metástasis pericárdica con taponamiento",
  "Miocarditis por inhibidor de punto de control",
  "Infarto por embolia coronaria"
 ],
 "correct": 2,
 "whyCorrect": "La miocarditis inmunomediada ocurre en menos del 1 %, pero puede causar falla cardíaca, taquicardia ventricular o bloqueo completo. Se inicia glucocorticoide en dosis alta de inmediato.",
 "pearl": "La miositis puede cursar también con troponina elevada: mide creatina-cinasa.",
 "trap": "Descartar la inmunoterapia porque la paciente solo recibió dos dosis.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 5",
   "texto": "Occurs in <1% but can present with decompensated heart failure or with highly morbid arrhythmias, including ventricular tachycardia or complete atrioventricular block"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no recibió antraciclinas ni radioterapia.",
  "No: no explica el bloqueo completo con troponina tan alta.",
  "Correcta: es rara y potencialmente mortal.",
  "No: las coronarias son normales."
 ]
},
{
 "id": "mi-c380",
 "tipo": "conducta",
 "topic": "Oncología · Terapia CAR-T: confusión y afasia",
 "difficulty": "avanzada",
 "src": "ca_urgonco22",
 "vignette": "Hombre de 57 años con linfoma, 9 días después de recibir células CAR-T. Está <span class='hy'>somnoliento, con afasia y temblor</span>, y acaba de convulsionar. No tiene fiebre ni hipotensión. Tomografía, glucemia y electrolitos normales. Ya se controló la convulsión. ¿Qué tratamiento dirigido indicas?",
 "options": [
  "Tocilizumab",
  "Dexametasona IV",
  "Inmunoglobulina IV",
  "Rituximab"
 ],
 "correct": 1,
 "whyCorrect": "Es el síndrome de neurotoxicidad asociado a células inmunitarias. Los casos graves se tratan con corticosteroide IV en dosis alta.",
 "pearl": "Puede aparecer hasta 12 semanas después de la infusión, por lo que la primera consulta puede ser en urgencias.",
 "trap": "Usar tocilizumab: no sirve para prevenir ni tratar la neurotoxicidad.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 5",
   "texto": "high- dose IV corticosteroids are given for severe ICANS"
  },
  {
   "donde": "Oncologic emergencies and urgencies, tabla 5",
   "texto": "Tocilizumab is not effective in preventing or managing neurotoxicity"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: trata la liberación de citocinas, no la neurotoxicidad.",
  "Correcta: es el tratamiento de la forma grave.",
  "No: no es el tratamiento de esta complicación.",
  "No: no es el tratamiento de esta complicación."
 ]
},
{
 "id": "mi-c381",
 "tipo": "conducta",
 "topic": "Oncología · Terapia CAR-T: fiebre e hipotensión",
 "difficulty": "avanzada",
 "src": "ca_urgonco22",
 "vignette": "Mujer de 49 años, 2 días después de recibir células CAR-T. T 39,6 °C, PA 80/44 mmHg <span class='hy'>pese a líquidos, oxígeno y vasopresor</span>. Ferritina y proteína C reactiva muy altas. Está orientada. Ya recibe antibiótico empírico y los cultivos son negativos. ¿Qué agregas primero?",
 "options": [
  "Infliximab",
  "Micofenolato",
  "Globulina antitimocítica",
  "Tocilizumab"
 ],
 "correct": 3,
 "whyCorrect": "Es un síndrome de liberación de citocinas que no cede con soporte. Se indica tocilizumab, que bloquea la interleucina 6, y luego corticosteroide si se necesita.",
 "pearl": "Se parece a la sepsis: se cubre con antibiótico mientras se descarta.",
 "trap": "Seguir solo con soporte cuando ya fracasó.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 5",
   "texto": "If supportive care measures are insufficient, patients first receive to- cilizumab, then corticosteroids, concurrently or sequentially"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se usa en efectos inmunomediados refractarios al corticosteroide.",
  "No: se usa en efectos inmunomediados refractarios al corticosteroide.",
  "No: se usa en efectos inmunomediados refractarios al corticosteroide.",
  "Correcta: bloquea la vía principal del síndrome."
 ]
},
{
 "id": "mi-c382",
 "tipo": "diagnostico",
 "topic": "Oncología · Encefalopatía durante terapia antiangiogénica",
 "difficulty": "dificil",
 "src": "ca_urgonco22",
 "vignette": "Mujer de 61 años con cáncer de colon tratada con <span class='hy'>bevacizumab</span>. Presenta cefalea, visión borrosa, confusión y una convulsión. PA 208/118 mmHg. La tomografía no muestra hemorragia. La resonancia muestra <span class='hy'>edema parietooccipital bilateral</span> en T2. ¿Cuál es el diagnóstico?",
 "options": [
  "Encefalopatía posterior reversible",
  "Metástasis cerebrales múltiples",
  "Trombosis de senos venosos",
  "Encefalitis herpética"
 ],
 "correct": 0,
 "whyCorrect": "El edema vasogénico parietooccipital bilateral en una paciente con antiangiogénico e hipertensión es típico del síndrome de encefalopatía posterior reversible.",
 "pearl": "No tiene un tratamiento específico: el manejo es de soporte, con control de la presión.",
 "trap": "Quedarse con la tomografía normal y no pedir la resonancia.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 5",
   "texto": "an MRI should be obtained to evaluate for vasogenic edema in the parieto- occipital region bilaterally on T2- weighted images, which is diagnostic"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: el fármaco, la presión y la imagen coinciden.",
  "No: se verían lesiones focales, no edema bilateral simétrico.",
  "No: suele causar infartos o hemorragias de distribución venosa.",
  "No: afecta sobre todo los lóbulos temporales."
 ]
},
{
 "id": "mi-c383",
 "tipo": "diagnostico",
 "topic": "Oncología · Disnea después de radioterapia torácica",
 "difficulty": "residencia",
 "src": "ca_urgonco22",
 "vignette": "Mujer de 67 años que <span class='hy'>terminó radioterapia por cáncer de pulmón hace 7 semanas</span>. Tiene tos seca, disnea y T 37,8 °C. No recibió inmunoterapia. Cultivos y panel viral negativos; la angiotomografía descarta embolia y muestra <span class='hy'>opacidades limitadas al campo irradiado</span>. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Neumonía bacteriana",
  "Linfangitis carcinomatosa",
  "Edema pulmonar cardiogénico",
  "Neumonitis por radiación"
 ],
 "correct": 3,
 "whyCorrect": "Aparece entre 3 y 12 semanas después de terminar la radioterapia, con tos seca, disnea y febrícula. Es un diagnóstico de exclusión.",
 "pearl": "Se trata con corticosteroide en descenso lento y oxígeno si lo necesita.",
 "trap": "Formular varios antibióticos sin mirar la fecha ni el campo de la radioterapia.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, tabla 4",
   "texto": "Radiation pneumonitis is a diagnosis of exclusion that typically presents 3- 12 wks after completion of radiotherapy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: los estudios son negativos y el patrón sigue el campo irradiado.",
  "No: no se limita al campo de radiación.",
  "No: no respeta los bordes del campo irradiado.",
  "Correcta: coinciden el tiempo, la clínica y la imagen."
 ]
},
{
 "id": "mi-c384",
 "tipo": "datos",
 "topic": "Oncología · Dolor por cáncer: dosis de rescate",
 "difficulty": "avanzada",
 "src": "ca_urgonco22",
 "vignette": "Hombre de 52 años con cáncer de páncreas que toma <span class='hy'>morfina oral, 120 mg al día</span>. Consulta por una crisis de dolor intenso. Función renal normal. Equivalencia: 10 mg IV de morfina equivalen a 30 mg orales. ¿Cuál es la dosis inicial de rescate de morfina IV?",
 "options": [
  "1 mg",
  "4 mg",
  "12 mg",
  "40 mg"
 ],
 "correct": 1,
 "whyCorrect": "Los 120 mg orales equivalen a 40 mg IV al día. El rescate inicial es el 10 % de la dosis diaria total: 4 mg IV.",
 "pearl": "En el adulto mayor se usa el 5 %. Si el dolor sigue, la dosis IV se puede repetir a los 15 minutos.",
 "trap": "Calcular el 10 % sobre la dosis oral y darlo por vía IV: serían 12 mg, el triple.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, manejo del dolor",
   "texto": "Optimal initial breakthrough dosing for adults is 10% of the total daily opiate dose (5% in the elderly)"
  },
  {
   "donde": "Oncologic emergencies and urgencies, tabla 6",
   "texto": "Morphine 10 mg 30 mg"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es una dosis insuficiente.",
  "Correcta: es el 10 % de 40 mg IV.",
  "No: olvida convertir de oral a IV.",
  "No: es la dosis equivalente de todo el día."
 ]
},
{
 "id": "mi-c385",
 "tipo": "conducta",
 "topic": "Oncología · Dolor por cáncer: depresión respiratoria por opioide",
 "difficulty": "dificil",
 "src": "ca_urgonco22",
 "vignette": "Mujer de 70 años con metástasis óseas y uso crónico de morfina. Tras un aumento de dosis está somnolienta, <span class='hy'>con FR 6 rpm</span> y saturación de 87 %, con pulso firme. Ya recibe oxígeno y ventilación asistida. ¿Cómo administras la naloxona?",
 "options": [
  "2 mg IV en bolo, repetidos cada 2 minutos",
  "0,4 mg IV en bolo único",
  "0,04 mg IV cada 5 minutos, hasta que respire bien",
  "No darla, por el riesgo de dolor"
 ],
 "correct": 2,
 "whyCorrect": "Se diluyen 0,4 mg en 10 mL de solución salina y se da 1 mL, es decir 0,04 mg, cada 5 minutos. La meta es recuperar la respiración sin quitar toda la analgesia.",
 "pearl": "Revisa la función renal: la morfina se evita en la lesión renal aguda.",
 "trap": "Revertir por completo el opioide y provocar una crisis de dolor incontrolable.",
 "cita": [
  {
   "donde": "Oncologic emergencies and urgencies, manejo del dolor",
   "texto": "1 mL of low- dose nalox- one (0.4 mg naloxone in 10 mL normal saline) is admin- istered every 5 minutes until a satisfactory respiratory rate is restored"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: puede provocar un dolor grave e incontrolable.",
  "No: es diez veces la dosis inicial recomendada en este contexto.",
  "Correcta: es la titulación con dosis bajas.",
  "No: la depresión respiratoria amenaza la vida."
 ]
}
],
  "fichas": [
    {
      "id": "hy1",
      "title": "Sepsis y choque séptico",
      "badge": "Surviving Sepsis",
      "src": "ssc26",
      "accent": "#06b6d4",
      "thresholds": [
        {
          "label": "Cristaloides",
          "val": "≥ 30 mL/kg en 3 h (sugerencia)"
        },
        {
          "label": "PAM inicial",
          "val": "65 mmHg; 60–65 si ≥ 65 años"
        },
        {
          "label": "Vasopresor 1.ª línea",
          "val": "Noradrenalina"
        },
        {
          "label": "Vía",
          "val": "Periférica, sin esperar la central"
        }
      ],
      "redFlag": "Hipotensión que persiste tras los líquidos: iniciar noradrenalina ya, por vía periférica si no hay acceso central.",
      "trap": "Tomar los 30 mL/kg como obligatorios: en la SSC 2026 es una sugerencia condicional con certeza baja.",
      "cita": [
        {
          "donde": "Recomendación 10 (condicional, certeza baja)",
          "texto": "For adults with sepsis-induced hypoperfusion or septic shock, we “suggest” administering at least 30 mL/kg of IV crystalloid in the first 3 hr."
        },
        {
          "donde": "Recomendación 13 (fuerte, certeza moderada)",
          "texto": "For adults with septic shock, we “recommend” an initial MAP target of 65 mm Hg over higher MAP targets."
        },
        {
          "donde": "Recomendación 14 (condicional)",
          "texto": "For adults with septic shock 65 years old or older, we “suggest” an initial MAP range of 60–65 mm Hg over higher ranges."
        },
        {
          "donde": "Recomendación 55 (condicional)",
          "texto": "For adults with septic shock, we “suggest” using norepinephrine as the first-line agent over vasopressin or angiotensin II."
        },
        {
          "donde": "Recomendación 12 (condicional, certeza muy baja)",
          "texto": "In adults with septic shock, we “suggest” starting vasopressors peripherally to restore mean arterial pressure rather than delaying initiation until central venous access is secured."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "hy2",
      "title": "Cetoacidosis diabética (CAD)",
      "badge": "Emergencia Endocrina",
      "src": "ada_cri",
      "accent": "#f59e0b",
      "thresholds": [
        {
          "label": "Glucosa",
          "val": "≥ 200 mg/dL o diabetes conocida"
        },
        {
          "label": "Cetosis",
          "val": "β-hidroxibutirato ≥ 3.0 mmol/L"
        },
        {
          "label": "Acidosis",
          "val": "pH < 7.3 y/o HCO₃ < 18"
        },
        {
          "label": "Regla del K+",
          "val": "< 3.5: reponer K+ y diferir la insulina"
        },
        {
          "label": "Bicarbonato",
          "val": "Solo si pH < 7.0"
        }
      ],
      "redFlag": "K+ < 3.5 mmol/L: reponer potasio antes de la insulina; si no, arritmias y debilidad respiratoria.",
      "trap": "Suspender la insulina cuando la glucosa baja de 250 mg/dL: se agrega dextrosa al 5 o 10 % y se sigue con la insulina.",
      "cita": [
        {
          "donde": "Criterios diagnósticos de CAD (figura)",
          "texto": "Glucose ≥200 mg/dL (11.1 mmol/L) OR prior history of diabetes · β-Hydroxybutyrate concentration ≥3.0 mmol/L OR urine ketone strip 2+ or greater · pH <7.3 and/or bicarbonate concentration <18 mmol/L"
        },
        {
          "donde": "Tratamiento: potasio",
          "texto": "Low-normal or low potassium levels (<3.5 mmol/L) are present on admission in 5–10% of patients with DKA; in such cases, potassium replacement should begin at a rate of 10 mmol/h, and insulin therapy should be delayed until the potassium level increases to >3.5 mmol/L to avoid life-threatening arrhythmias and respiratory muscle weakness."
        },
        {
          "donde": "Tratamiento: bicarbonato",
          "texto": "bicarbonate administration should be considered if the acidosis is severe (i.e., pH <7.0)"
        },
        {
          "donde": "Algoritmo de manejo: líquidos IV (figura)",
          "texto": "When glucose reaches <250 mg/dL, add 5% or 10% dextrose to the 0.9% NaCl/crystalloid"
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "hy4",
      "title": "Hiperkalemia grave",
      "badge": "Electrocardiograma",
      "src": "ukka_k",
      "accent": "#10b981",
      "thresholds": [
        {
          "label": "1.° Proteger el corazón",
          "val": "Gluconato de Ca 10 %, 30 mL en 10 min"
        },
        {
          "label": "2.° Meter K+ a la célula",
          "val": "Insulina 10 U + glucosa 25 g IV (K+ ≥ 6.5)"
        },
        {
          "label": "Adyuvante",
          "val": "Salbutamol nebulizado 10–20 mg"
        },
        {
          "label": "3.° Sacar K+",
          "val": "Resonio ya no de rutina"
        }
      ],
      "redFlag": "El salbutamol nunca va solo en la hiperkalemia grave: siempre acompaña a la insulina-glucosa.",
      "trap": "Creer que el calcio baja el K+: solo protege el corazón; después hay que redistribuir y eliminar.",
      "cita": [
        {
          "donde": "Guideline 16.2a (2C)",
          "texto": "We suggest that an equivalent dose (6.8 mmol) of IV calcium is given to patients with hyperkalaemia in the presence of ECG changes at a dose and rate of 30ml 10% Calcium Gluconate over 10 minutes OR 10ml 10% Calcium Chloride over 5 minutes guided by the clinical setting."
        },
        {
          "donde": "Guideline 16.3.1 (1B)",
          "texto": "We recommend that insulin-glucose (10 units soluble insulin in 25g glucose) by intravenous infusion is used to treat severe hyperkalaemia (K+ ≥ 6.5 mmol/l)."
        },
        {
          "donde": "Guideline 16.4.1 (1B)",
          "texto": "We recommend nebulised salbutamol 10-20 mg is used as adjuvant therapy for severe (K+ ≥ 6.5 mmol/L) hyperkalaemia."
        },
        {
          "donde": "Guideline 16.4.3 (1A)",
          "texto": "We recommend that salbutamol is not used as monotherapy in the treatment of severe hyperkalaemia."
        },
        {
          "donde": "Cation-exchange resin (2B)",
          "texto": "We recommend that calcium resonium should no longer be routinely used in the management of acute hyperkalaemia."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "mi-f01",
      "title": "Insuficiencia cardíaca: clasificación ESC 2026",
      "badge": "ESC 2026",
      "src": "esc_ic26",
      "thresholds": [
        {
          "label": "FE reducida",
          "val": "FEVI < 50 % + síntomas o signos"
        },
        {
          "label": "FE preservada",
          "val": "FEVI ≥ 50 % + alteración estructural o funcional"
        },
        {
          "label": "FE levemente reducida",
          "val": "Eliminada en 2026"
        },
        {
          "label": "NT-proBNP: IC probable (ambulatorio)",
          "val": "≥ 125 (< 50 años) · ≥ 250 (50–75) · ≥ 500 (> 75) pg/mL"
        },
        {
          "label": "NT-proBNP muy alto",
          "val": "> 5.000 pg/mL: suele indicarse ingreso"
        }
      ],
      "redFlag": "NT-proBNP > 5.000 pg/mL en IC descompensada: riesgo muy alto; por lo general se recomienda hospitalizar.",
      "trap": "Usar el umbral único de 125 pg/mL en ancianos: más del 75 % de las personas sanas mayores de 80 años lo superan.",
      "cita": [
        {
          "donde": "Tabla 4: nuevos conceptos",
          "texto": "HFrEF has been expanded to include LVEF up to 50% · HFmrEF has been removed · HFpEF includes LVEF from 50% and above · Decompensated HF replaces acute HF"
        },
        {
          "donde": "Definición y clasificación de la IC",
          "texto": "(i) HFrEF: characterized by LVEF <50% and symptoms and/or signs of HF. (ii) HFpEF: characterized by LVEF ≥50% and symptoms and/or signs of HF and objective evidence of cardiac structural and/or functional abnormalities consistent with the presence of left ventricular (LV) diastolic dysfunction/raised LV filling pressures"
        },
        {
          "donde": "Diagnóstico: péptidos natriuréticos",
          "texto": "The suggested age-adjusted NT-proBNP levels, above which HF is ‘likely’ in the outpatient setting, were ≥125 pg/mL for those aged <50 years, ≥250 pg/mL between 50 and 75 years, and ≥500 pg/mL over 75 years."
        },
        {
          "donde": "Diagnóstico: péptidos natriuréticos",
          "texto": "More than 75% of a healthy population >80 years were found to exceed the 125 pg/mL NT-proBNP threshold."
        },
        {
          "donde": "IC descompensada: diagnóstico",
          "texto": "NT-pro-BNP >5000 pg/mL indicates very high risk, and admission is generally recommended."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "mi-f02",
      "title": "NAC: dónde tratarla (Colombia 2026)",
      "badge": "Guía ACIN 2026",
      "src": "acin_nac26",
      "thresholds": [
        {
          "label": "CURB-65 0–1",
          "val": "Riesgo bajo (< 1,5 %): ambulatorio"
        },
        {
          "label": "CURB-65 2",
          "val": "Riesgo intermedio (9,2 %): hospitalización en sala"
        },
        {
          "label": "CURB-65 3–5",
          "val": "Riesgo alto (22 %): hospitalización urgente, evaluar UCI"
        },
        {
          "label": "SatO₂ < 90 %",
          "val": "Hospitalizar aunque el CURB-65 sea bajo"
        },
        {
          "label": "Ingreso a UCI",
          "val": "1 criterio mayor o ≥ 3 menores (IDSA/ATS)"
        }
      ],
      "redFlag": "Hipotensión con vasopresores o insuficiencia respiratoria con ventilación mecánica: ingreso directo a UCI.",
      "trap": "Decidir solo con el puntaje: el juicio clínico prevalece sobre la escala.",
      "cita": [
        {
          "donde": "Anexo, Tarjeta 1: CURB-65 y lugar de atención",
          "texto": "0-1 Bajo (< 1.5%) Ambulatorio (Considerar ingreso si hay hipoxemia o intolerancia oral) 2 Intermedio (9.2%) Hospitalización (Sala General o Estancia Corta) 3-5 Alto (22%) Hospitalización Urgente (Evaluar criterios de UCI)"
        },
        {
          "donde": "Anexo, Tarjeta 1: nota",
          "texto": "La saturación de oxígeno < 90% es criterio de hospitalización independiente del CURB-65."
        },
        {
          "donde": "Anexo, Tarjeta 1: nota",
          "texto": "Nota: el juicio clínico prevalece sobre la escala."
        },
        {
          "donde": "Anexo, Tarjeta 2: ingreso a UCI (IDSA/ATS modificados)",
          "texto": "Se recomienda ingreso a UCI si cumple 1 Criterio Mayor o ≥ 3 Criterios Menores."
        },
        {
          "donde": "Recomendación 10.2 (fuerte, moderada calidad)",
          "texto": "Recomendamos admisión directa a UCI en pacientes con hipotensión que requiere vasopresores o insuficiencia respiratoria que requiere ventilación mecánica."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "mi-f03",
      "title": "NAC: antibiótico empírico (Colombia 2026)",
      "badge": "Guía ACIN 2026",
      "src": "acin_nac26",
      "thresholds": [
        {
          "label": "Ambulatoria",
          "val": "Amoxicilina 1 g c/8 h VO (o claritromicina, o doxiciclina)"
        },
        {
          "label": "Hospitalizada no grave",
          "val": "Ampicilina/sulbactam o ceftriaxona en monoterapia"
        },
        {
          "label": "Grave",
          "val": "Betalactámico + claritromicina"
        },
        {
          "label": "Riesgo de SAMR",
          "val": "Vancomicina o linezolid; confirmar con cultivo o PCR"
        },
        {
          "label": "Riesgo de P. aeruginosa",
          "val": "Cefepime o piperacilina-tazobactam"
        },
        {
          "label": "Duración (no grave)",
          "val": "5 días en total, según estabilidad clínica"
        }
      ],
      "redFlag": "Evolución tórpida a las 48–72 horas en sala: agregar un macrólido.",
      "trap": "Quinolonas en NAC: la guía pide evitarlas por resistencia y efectos adversos graves.",
      "cita": [
        {
          "donde": "Recomendación 11 (fuerte, moderada calidad)",
          "texto": "Recomendamos el uso de antibióticos orales como amoxicilina 1 g cada 8 horas, claritromicina 500 mg cada 12 horas (existen presentaciones que ofrecen la posibilidad de administrar 1g en una dosis única diaria), doxiciclina 100 mg cada 12 horas en pacientes adultos con diagnóstico de NAC que requieren manejo ambulatorio sin factores de riesgo para SAMR o P. aeruginosa."
        },
        {
          "donde": "Recomendación 12.1 (fuerte, moderada calidad)",
          "texto": "Recomendamos la terapia empírica con un betalactámico como ampicilina/sulbactam o ceftriaxona en monoterapia en pacientes adultos con diagnóstico de NAC que requieren manejo intrahospitalario sin criterios de gravedad y sin factores de riesgo para SAMR o P. aeruginosa"
        },
        {
          "donde": "Recomendación 13 (fuerte, moderada calidad)",
          "texto": "Recomendamos la terapia con un betalactámico como ampicilina/sulbactam o ceftriaxona en combinación con claritromicina en adultos con diagnóstico de NAC grave."
        },
        {
          "donde": "Recomendaciones 14.2 y 14.4 (fuertes, baja calidad)",
          "texto": "Recomendamos iniciar tratamiento con vancomicina o linezolid, según disponibilidad y perfil clínico, realizar cultivo o PCR para confirmar o descartar la necesidad de continuar la terapia. · Recomendamos iniciar tratamiento con cefepime o piperacilina-tazobactam, según disponibilidad y perfil clínico, realizar cultivo o PCR para confirmar o descartar la necesidad de continuar la terapia."
        },
        {
          "donde": "Recomendación 17.1 (fuerte, moderada calidad)",
          "texto": "En pacientes adultos con diagnóstico de NAC no grave, recomendamos una duración de 5 días en total, teniendo en cuenta como criterio para la suspensión del tratamiento la estabilidad clínica."
        },
        {
          "donde": "Punto de buena práctica (pregunta 12)",
          "texto": "En los pacientes con evolución clínica tórpida a las 48 a 72 horas de iniciado el tratamiento antibiótico se recomienda adicionar terapia empírica con macrólido"
        },
        {
          "donde": "Punto de buena práctica (pregunta 12)",
          "texto": "Evitar el uso de quinolonas en pacientes adultos con diagnóstico de NAC, debido a su impacto en la resistencia antimicrobiana y efectos adversos graves."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "mi-f04",
      "title": "CONFIDENCE: finerenona + empagliflozina en ERC con DM2",
      "badge": "Ensayo NEJM 2025",
      "src": "confidence",
      "thresholds": [
        {
          "label": "Población",
          "val": "ERC (TFGe 30–90) con albuminuria y DM2, ya con IECA o ARA II"
        },
        {
          "label": "Diseño",
          "val": "Aleatorizado 1:1:1, doble ciego, comparador activo"
        },
        {
          "label": "Desenlace primario",
          "val": "Cambio de la albúmina/creatinina urinaria a 180 días (sustituto)"
        },
        {
          "label": "Combinación vs finerenona",
          "val": "29 % más reducción (razón 0,71; IC 95 % 0,61–0,82)"
        },
        {
          "label": "Combinación vs empagliflozina",
          "val": "32 % más reducción (razón 0,68; IC 95 % 0,59–0,79)"
        },
        {
          "label": "Seguridad",
          "val": "Poco frecuentes: hipotensión, lesión renal aguda e hiperpotasemia que obligaran a suspender"
        }
      ],
      "redFlag": "La caída temprana de la TFGe fue mayor con la combinación, pero en su mayoría reversible al suspender.",
      "trap": "Es un desenlace sustituto a 6 meses: no demuestra menos diálisis ni menos eventos cardiovasculares.",
      "cita": [
        {
          "donde": "Resumen, métodos",
          "texto": "We randomly assigned participants with chronic kidney disease (estimated glomerular filtration rate [eGFR], 30 to 90 ml per minute per 1.73 m2 of body-surface area), albuminuria (a urinary albumin-to-creatinine ratio of 100 to ≤5000 [with albumin measured in milligrams and creatinine measured in grams]), and type 2 diabetes, who were already taking a renin–angiotensin system inhibitor, in a 1:1:1 ratio"
        },
        {
          "donde": "Métodos, diseño",
          "texto": "was a double-blind, randomized, active-controlled trial of finerenone alone, empagliflozin alone, or the combination of the two therapies"
        },
        {
          "donde": "Resumen, métodos",
          "texto": "The primary outcome was the relative change in the log-transformed mean urinary albumin-to-creatinine ratio from baseline to 180 days."
        },
        {
          "donde": "Resumen, resultados",
          "texto": "At day 180, the reduction in the urinary albumin-to-creatinine ratio with combination therapy was 29% greater than that with finerenone alone (least-squares mean ratio of the difference in the change from baseline, 0.71; 95% confidence interval [CI], 0.61 to 0.82; P<0.001) and 32% greater than that with empagliflozin alone (least-squares mean ratio of the difference in the change from baseline, 0.68; 95% CI, 0.59 to 0.79; P<0.001)."
        },
        {
          "donde": "Resumen, resultados",
          "texto": "Symptomatic hypotension, acute kidney injury, and hyperkalemia leading to drug discontinuation were uncommon."
        },
        {
          "donde": "Resultados, seguridad",
          "texto": "Most of the early decline in the eGFR was reversible with drug discontinuation at 180 days."
        },
        {
          "donde": "Discusión, limitaciones",
          "texto": "The trial used a surrogate end point, and we did not follow the participants long enough to adequately measure differences among groups in cardiovascular outcomes or clinical kidney disease progression."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "mi-f05",
      "title": "TEP: cómo confirmarlo o descartarlo",
      "badge": "AHA/ACC 2026",
      "src": "tep26",
      "thresholds": [
        {
          "label": "Probabilidad < 50 %",
          "val": "Dímero D ajustado por edad (edad × 10 μg/L desde los 50 años)"
        },
        {
          "label": "YEARS sin criterios",
          "val": "Umbral de dímero D 1000 μg/L"
        },
        {
          "label": "YEARS con ≥ 1 criterio",
          "val": "Umbral 500 μg/L (TVP, hemoptisis, TEP más probable)"
        },
        {
          "label": "Probabilidad > 50 %",
          "val": "Imagen directa: angioTC (preferida sobre V/Q)"
        },
        {
          "label": "No puede angioTC",
          "val": "Gammagrafía V/Q (mejor SPECT) antes que angioRM"
        },
        {
          "label": "Ecocardiograma",
          "val": "No confirma ni descarta el TEP"
        }
      ],
      "redFlag": "Gestante con criterios YEARS y radiografía normal: angioTC de baja dosis.",
      "trap": "Corte fijo de 500 μg/L en ancianos: más angioTC innecesarias sin ganar seguridad.",
      "cita": [
        {
          "donde": "Evaluación clínica, recomendación 2 (2a, B-R)",
          "texto": "In adult patients undergoing evaluation for PE and who have a low or intermediate clinical probability of PE (<50%) by risk assessment, an age-adjusted D-dimer value below the threshold (age × 10 μg/L for fibrinogen equivalent units assays) effectively excludes PE and the need for imaging."
        },
        {
          "donde": "Evaluación clínica, nota del algoritmo YEARS",
          "texto": "YEARS algorithm: A D-dimer threshold of 500 μg/L in patients who have ≥1 of the following: 1) clinical signs of DVT; 2) hemoptysis; and/or 3) PE as the most likely diagnosis. A D-dimer threshold of 1000 μg/L is used for patients who have no YEARS criteria."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 1 (1, A)",
          "texto": "In patients presenting with symptoms and signs suggestive of acute PE, imaging is recommended for those who are deemed high probability (>50% probability of PE) by a validated clinic risk prediction score or an elevated D-dimer level in order to confirm or exclude PE."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 3 (1, B-R)",
          "texto": "In patients undergoing imaging evaluation, a CTPA is recommended in preference to a V/Q scan to confirm the diagnosis of acute PE."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 6 (2a, B-R)",
          "texto": "In patients with suspected acute PE who cannot undergo a CTPA, it is reasonable to perform a V/Q scan in preference to contrast-enhanced magnetic resonance angiography (MRA) to improve the diagnostic yield."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 5 (2a, B-R)",
          "texto": "In patients undergoing evaluation for PE, V/Q single-photon emission computed tomography (SPECT) is reasonable in preference to a planar V/Q scan as a diagnostic study."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 9 (3: sin beneficio, B-NR)",
          "texto": "In patients with suspected acute PE, an echocardiogram is not recommended to confirm or refute the diagnosis of PE."
        },
        {
          "donde": "Pruebas diagnósticas, recomendación 4 (2a, B-NR)",
          "texto": "In pregnant patients presenting with symptoms, YEARS criteria suggestive of acute PE, and a normal chest x-ray, imaging evaluation with lowradiation dose CTPA is reasonable over low-dose perfusion scintigraphy."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "mi-f06",
      "title": "Doble antiagregación: elegir y dosificar el riesgo",
      "badge": "Antiagregación",
      "src": "acc_antiag26",
      "thresholds": [
        {
          "label": "Prasugrel vs clopidogrel (SCA + ICP)",
          "val": "Menos eventos (12,1 → 9,9 %), más sangrado mayor (1,8 → 2,4 %)"
        },
        {
          "label": "Prasugrel: no usar",
          "val": "ACV o AIT previo (daño neto)"
        },
        {
          "label": "Prasugrel: sin beneficio neto",
          "val": "≥ 75 años o < 60 kg"
        },
        {
          "label": "PRECISE-DAPT ≥ 25",
          "val": "Alto riesgo de sangrado: considerar doble antiagregación < 12 meses"
        },
        {
          "label": "SCA + anticoagulante oral",
          "val": "Aspirina solo 1–4 semanas; luego clopidogrel + anticoagulante"
        },
        {
          "label": "Aspirina en prevención primaria",
          "val": "No de rutina; solo en muy alto riesgo isquémico"
        }
      ],
      "redFlag": "Triple terapia más allá de 4 semanas: el sangrado sube sin ganancia clara.",
      "trap": "Elegir el antiagregante más potente sin estimar el riesgo de sangrado.",
      "cita": [
        {
          "donde": "TRITON-TIMI 38 · Resumen, resultados",
          "texto": "The primary efficacy end point occurred in 12.1% of patients receiving clopidogrel and 9.9% of patients receiving prasugrel (hazard ratio for prasugrel vs. clopidogrel, 0.81; 95% confidence interval [CI], 0.73 to 0.90; P<0.001)."
        },
        {
          "donde": "TRITON-TIMI 38 · Resumen, resultados",
          "texto": "Major bleeding was observed in 2.4% of patients receiving prasugrel and in 1.8% of patients receiving clopidogrel (hazard ratio, 1.32; 95% CI, 1.03 to 1.68; P = 0.03)."
        },
        {
          "donde": "TRITON-TIMI 38 · Resultados, beneficio clínico neto",
          "texto": "patients who had a previous stroke or transient ischemic attack had net harm from prasugrel (hazard ratio, 1.54; 95% CI, 1.02 to 2.32; P = 0.04), patients 75 years of age or older had no net benefit from prasugrel (hazard ratio, 0.99; 95% CI, 0.81 to 1.21; P = 0.92), and patients weighing less than 60 kg had no net benefit from prasugrel (hazard ratio, 1.03; 95% CI, 0.69 to 1.53; P = 0.89)."
        },
        {
          "donde": "PRECISE-DAPT · Discusión",
          "texto": "PRECISE-DAPT score showed potential to identify patients at high bleeding risk (score ≥25) who might benefit from a shortened (ie, <12 months) DAPT duration."
        },
        {
          "donde": "Tabla de recomendaciones: necesidad de anticoagulante oral (2025 ACC/AHA SCA, clase 1)",
          "texto": "In patients with ACS who require oral anticoagulant therapy, aspirin should be discontinued after 1–4 wks of triple antithrombotic therapy, with continued use of a P2Y12 inhibitor (preferably clopidogrel) and an oral anticoagulant to reduce bleeding risk."
        },
        {
          "donde": "Resumen",
          "texto": "Recent data do not support a benefit for primary prevention of ASCVD in unselected populations with routine aspirin use; consideration should be reserved for those at highest ischemic risk."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "mi-f07",
      "title": "Hidrocefalia de presión normal idiopática",
      "badge": "JAMA 2026",
      "src": "jama_inph",
      "thresholds": [
        {
          "label": "Marcha",
          "val": "Base amplia, lenta, «magnética», con mal giro: 85–95 %, suele ser lo primero"
        },
        {
          "label": "Orina",
          "val": "Urgencia, nicturia o incontinencia: 75–90 %"
        },
        {
          "label": "Cognición",
          "val": "Atención y velocidad de procesamiento: 60–80 %"
        },
        {
          "label": "Imagen",
          "val": "Ventriculomegalia; índice de Evans a menudo > 0,30"
        },
        {
          "label": "Prueba clave",
          "val": "Punción lumbar de 30–50 mL con medición objetiva de la marcha"
        },
        {
          "label": "Tratamiento",
          "val": "Derivación de LCR, sobre todo ventriculoperitoneal"
        }
      ],
      "redFlag": "La imagen es necesaria para el diagnóstico, pero no predice quién responde a la derivación.",
      "trap": "Confundirla con Parkinson (marcha de base estrecha) o Alzheimer, que además coexisten en 20–30 %.",
      "cita": [
        {
          "donde": "Resumen, observaciones",
          "texto": "Gait disturbance, including a broad-based, slow, shuffling gait and impaired turning, occurs in 85% to 95% of patients with iNPH and is often the earliest symptom."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Urinary dysfunction occurs in approximately 75% to 90% of patients with iNPH and commonly includes urgency, nocturia, urge incontinence, or leakage."
        },
        {
          "donde": "Tabla: diagnóstico diferencial",
          "texto": "Evans index often >0.30 (CT/MRI)"
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Patients being evaluated for iNPH should undergo large-volume lumbar puncture with removal of 30 to 50 mL of CSF to confirm the diagnosis and predict shunt responsiveness, measured as improvement in objective gait measures starting within hours after drainage."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "iNPH is diagnosed primarily based on characteristic clinical findings and neuroimaging (typically brain magnetic resonance imaging) demonstrating cerebral ventricular and subarachnoid space enlargement. Although necessary for diagnosis, these neuroimaging findings are not reliably associated with response to treatment."
        },
        {
          "donde": "Tratamiento",
          "texto": "Treatment for iNPH is CSF diversion with shunt placement, most commonly performed with ventriculoperitoneal shunts, although ventriculoatrial and lumboperitoneal shunts may have similar efficacy."
        },
        {
          "donde": "Tabla: diagnóstico diferencial (Parkinson)",
          "texto": "Narrow-based shuffling gait"
        },
        {
          "donde": "Diagnóstico diferencial",
          "texto": "Symptoms of iNPH may be attributed to normal aging or misdiagnosed as Parkinson disease or Alzheimer disease, which are present in 20% to 30% of patients with iNPH and may have overlapping clinical features such as gait disturbance and cognitive dysfunction."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "mi-f08",
      "title": "Dolor neuropático: diagnóstico y primera línea",
      "badge": "Nat Rev Dis Primers",
      "src": "nrdp_np",
      "thresholds": [
        {
          "label": "Definición",
          "val": "Lesión o enfermedad del sistema somatosensorial"
        },
        {
          "label": "Posible",
          "val": "Historia compatible y distribución neuroanatómica plausible"
        },
        {
          "label": "Probable",
          "val": "+ signos sensitivos en el examen: ya se trata"
        },
        {
          "label": "Definitivo",
          "val": "+ prueba objetiva (neurofisiología, biopsia de piel)"
        },
        {
          "label": "Primera línea",
          "val": "Pregabalina, gabapentina, duloxetina, tricíclicos"
        },
        {
          "label": "Tamizaje",
          "val": "DN4 o LANSS"
        }
      ],
      "redFlag": "Alodinia: dolor por un estímulo que normalmente no duele.",
      "trap": "Esperar la confirmación objetiva para empezar el tratamiento.",
      "cita": [
        {
          "donde": "Resumen",
          "texto": "Neuropathic pain is caused by a lesion or disease of the somatosensory system, including peripheral fibres (Aβ, Aδ and C fibres) and central neurons, and affects 7–10% of the general population."
        },
        {
          "donde": "Diagnóstico: sistema de graduación",
          "texto": "If the patient’s history suggests the presence of a neurological lesion or disease and the pain could be related to such (for example, using validated screening tools) and the pain distribution is neuroanatomically plausible, the pain is termed ‘possible’ neuropathic pain."
        },
        {
          "donde": "Diagnóstico: sistema de graduación",
          "texto": "‘Probable’ neuropathic pain requires supporting evidence obtained by a clinical examination of sensory signs (for example, bedside testing and quantitative sensory testing). ‘Definite’ neuropathic pain requires that an objective diagnostic test confirms the lesion or disease of the somatosensory nervous system (for example, neurophysiological tests and skin biopsy). A minimum finding of probable neuropathic pain should lead to treatment."
        },
        {
          "donde": "Tratamiento de primera línea",
          "texto": "pregabalin (a GABA analogue), gabapentin (a GABA inhibitor), duloxetine (a serotonin–noradrenaline reuptake inhibitor) and various tricyclic antidepressants have strong recommendations for use and are recommended as first-line treatments for peripheral and central neuropathic pain."
        },
        {
          "donde": "Epidemiología: herramientas de tamizaje",
          "texto": "In using screening tools, such as the Douleur Neuropathique 4 questions (DN4) or the Leeds Assessment of Neuropathic Symptoms and Signs (LANSS) pain scale"
        },
        {
          "donde": "Glosario",
          "texto": "Allodynia Pain caused by a normally non-painful stimulus."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "mi-f09",
      "title": "Demencia: cómo se diagnostica",
      "badge": "JAMA 2019",
      "src": "jama_dem",
      "thresholds": [
        {
          "label": "Definición",
          "val": "Pérdida adquirida en varios dominios cognitivos que afecta la función social o laboral"
        },
        {
          "label": "Historia",
          "val": "Deterioro y actividades diarias, corroborado por un familiar o amigo"
        },
        {
          "label": "Tamizaje MoCA",
          "val": "< 24 puntos: evaluación de seguimiento"
        },
        {
          "label": "Examen dudoso",
          "val": "Pruebas neuropsicológicas"
        },
        {
          "label": "Neuroimagen",
          "val": "Atrofia focal, infartos o tumor"
        },
        {
          "label": "Atípica (< 65 años, rápida)",
          "val": "Considerar LCR o pruebas genéticas"
        }
      ],
      "redFlag": "Focalidad neurológica en el examen: piensa en ACV.",
      "trap": "Suponer una sola causa: lo habitual es Alzheimer más enfermedad cerebrovascular.",
      "cita": [
        {
          "donde": "Resumen, observaciones",
          "texto": "Dementia is an acquired loss of cognition in multiple cognitive domains sufficiently severe to affect social or occupational function."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Diagnosing dementia requires a history evaluating for cognitive decline and impairment in daily activities, with corroboration from a close friend or family member, in addition to a thorough mental status examination by a clinician"
        },
        {
          "donde": "Evaluación cognitiva",
          "texto": "One commonly used screening tool is the Montreal Cognitive Assessment (MoCA; range, 0-30; follow-up evaluation to screening recommended if score is <24)."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "if the assessment is inconclusive (eg, symptoms present, but normal examination findings), neuropsychological testing can help determine whether dementia is present."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Brain neuroimaging may demonstrate structural changes including, but not limited to, focal atrophy, infarcts, and tumor, that may not be identified on physical examination."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Additional evaluation with cerebrospinal fluid assays or genetic testing may be considered in atypical dementia cases, such as age of onset younger than 65 years, rapid symptom onset, and/or impairment in multiple cognitive domains but not episodic memory."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Dementia is commonly associated with more than 1 neuropathology, usually Alzheimer disease with cerebrovascular pathology."
        },
        {
          "donde": "Resumen, observaciones",
          "texto": "Physical examination may help identify the etiology of dementia. For example, focal neurologic abnormalities suggest stroke."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "mi-f10",
      "title": "Tiñas: diagnóstico y tratamiento",
      "badge": "AFP 2025",
      "src": "afp_tinea",
      "thresholds": [
        {
          "label": "Diagnóstico",
          "val": "KOH con microscopía directa, cuando sea posible"
        },
        {
          "label": "Onicomicosis",
          "val": "Confirmar antes de tratar (KOH, cultivo, PAS o PCR)"
        },
        {
          "label": "Onicomicosis: tratamiento",
          "val": "Terbinafina oral"
        },
        {
          "label": "Tiña de la cabeza",
          "val": "Terbinafina oral (cursos más cortos que griseofulvina)"
        },
        {
          "label": "Tiña crural",
          "val": "Respeta el escroto; si lo compromete, piensa en candidiasis"
        },
        {
          "label": "Sin pruebas ni dermatólogo",
          "val": "Prueba de 2 semanas con antimicótico tópico sin corticoide"
        }
      ],
      "redFlag": "Kerion: tratar pronto para evitar cicatriz y alopecia permanente.",
      "trap": "Cremas que combinan antimicótico y corticoide: generalmente se deben evitar.",
      "cita": [
        {
          "donde": "Recomendaciones clave (C)",
          "texto": "When feasible, in-office diagnostic testing (eg, potassium hydroxide preparation with direct microscopy) should be used for the diagnosis of tinea infection."
        },
        {
          "donde": "Recomendaciones clave (C)",
          "texto": "Before initiating treatment, suspected onychomycosis should be confirmed with diagnostic testing, such as potassium hydroxide preparation, culture, periodic acid– Schiff stain, or polymerase chain reaction."
        },
        {
          "donde": "Recomendaciones clave (A)",
          "texto": "Oral terbinafine is preferred for onychomycosis because it is well-tolerated, inexpensive, and more effective than other agents."
        },
        {
          "donde": "Recomendaciones clave (A)",
          "texto": "Terbinafine is preferred for the treatment of tinea capitis, with shorter treatment courses than griseofulvin."
        },
        {
          "donde": "Tiña crural",
          "texto": "The scrotum typically is spared, and scrotal involvement may help differentiate tinea cruris from candidiasis."
        },
        {
          "donde": "Recomendaciones clave (C)",
          "texto": "When diagnostic testing or dermatology referral is impractical for suspected tinea corporis, a 2-week trial of topical antifungal therapy (without a corticosteroid component), with follow-up to document improvement, should be considered."
        },
        {
          "donde": "Tiña de la cabeza",
          "texto": "Prompt treatment of kerion is critical to prevent scarring and permanent hair loss."
        },
        {
          "donde": "Recomendaciones clave (C)",
          "texto": "Combination antifungal-corticosteroid products, such as clotrimazole-betamethasone, generally should be avoided."
        }
      ],
      "verificado": "2026-11-15"
    }
  ],
  "tarjetas": [
    {
      "id": 1,
      "src": "aha_acv",
      "front": "Meta de PA antes de trombolizar un ACV isquémico",
      "back": "< 185/110 mmHg",
      "estado": "pendiente"
    },
    {
      "id": 2,
      "src": "aha_acv",
      "front": "Ventana para alteplasa IV en ACV isquémico",
      "back": "Hasta 4.5 h desde la última vez que se vio bien al paciente",
      "estado": "pendiente"
    },
    {
      "id": 3,
      "src": "ada_soc27",
      "front": "Glucosa en ayunas diagnóstica de diabetes",
      "back": "≥ 126 mg/dL (confirmar en 2 ocasiones)",
      "estado": "pendiente"
    },
    {
      "id": 4,
      "src": "ada_soc27",
      "front": "HbA1c diagnóstica de diabetes",
      "back": "≥ 6.5 %",
      "estado": "pendiente"
    },
    {
      "id": 5,
      "src": "eu_hna",
      "front": "Velocidad máxima de corrección de Na⁺ en hiponatremia crónica",
      "back": "8–10 mEq/L en 24 h (riesgo de desmielinización osmótica)",
      "estado": "pendiente"
    },
    {
      "id": 6,
      "src": "atls11",
      "front": "Tríada de Beck",
      "back": "Hipotensión + ingurgitación yugular + ruidos cardíacos apagados → taponamiento",
      "estado": "pendiente"
    },
    {
      "id": 7,
      "src": "acc_fa",
      "front": "FA con inestabilidad hemodinámica",
      "back": "Cardioversión eléctrica sincronizada",
      "estado": "pendiente"
    },
    {
      "id": 8,
      "src": "nice_fa",
      "front": "Umbral para anticoagular en FA (NICE)",
      "back": "Ofrecer un anticoagulante oral directo con CHA₂DS₂-VASc ≥ 2; considerarlo en hombres con 1. Siempre valorando el riesgo de sangrado.",
      "cita": [
        {
          "donde": "Recomendaciones 1.6.3 y 1.6.4 [2021]",
          "texto": "Offer anticoagulation with a direct‑acting oral anticoagulant to people with atrial fibrillation and a CHA2DS2‑VASc score of 2 or above, taking into account the risk of bleeding. · Consider anticoagulation with a direct‑acting oral anticoagulant for men with atrial fibrillation and a CHA2DS2‑VASc score of 1, taking into account the risk of bleeding."
        }
      ],
      "verificado": "2026-11-15",
      "estado": "pendiente"
    },
    {
      "id": 9,
      "src": "nice_nm",
      "front": "CURB-65: riesgo y conducta",
      "back": "0–1: riesgo bajo (< 3 %), alta con seguimiento · 2: intermedio (3–15 %), considerar hospital, hospital en casa o atención el mismo día · 3–5: alto (> 15 %), hospitalizar y valorar cuidados críticos",
      "cita": [
        {
          "donde": "Recuadro 2: CURB65",
          "texto": "1 point for each of the following prognostic features: confusion (abbreviated Mental Test score 8 or less, or new disorientation in person, place or time) · raised blood urea nitrogen (over 7 mmol/litre) · raised respiratory rate (30 breaths per minute or more) · low blood pressure (diastolic 60 mmHg or less, or systolic less than 90 mmHg) · age 65 years or more. 0 or 1: low risk (less than 3% mortality risk) · 2: intermediate risk (3% to 15% mortality risk) · 3 to 5: high risk (more than 15% mortality risk)."
        },
        {
          "donde": "Recomendación 1.2.9 [2025]",
          "texto": "Consider: inpatient care for adults with a CURB65 score of 3 or more, with referral to critical care services if appropriate · one of the following options for adults with a CURB65 score of 2: virtual ward or SDEC unit or hospital at home service or inpatient care · discharge home, with referral to primary care-led services and safety netting advice for adults with a CURB65 score of 0 or 1."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 10,
      "src": "ukka_k",
      "front": "Primer paso en hiperkalemia con cambios en ECG",
      "back": "Gluconato de calcio al 10 %, 30 mL IV en 10 min (protege el corazón, no baja el K⁺)",
      "cita": [
        {
          "donde": "Guideline 16.2a (2C)",
          "texto": "We suggest that an equivalent dose (6.8 mmol) of IV calcium is given to patients with hyperkalaemia in the presence of ECG changes at a dose and rate of 30ml 10% Calcium Gluconate over 10 minutes OR 10ml 10% Calcium Chloride over 5 minutes guided by the clinical setting."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 11,
      "src": "ada_soc27",
      "front": "Hipoglucemia en paciente consciente",
      "back": "15 g de carbohidrato oral, glucemia de control a los 15 min",
      "estado": "pendiente"
    },
    {
      "id": 12,
      "src": "goldf",
      "front": "Antídoto de opioides",
      "back": "Naloxona",
      "estado": "pendiente"
    },
    {
      "id": 13,
      "src": "goldf",
      "front": "Antídoto de benzodiacepinas",
      "back": "Flumazenil (cuidado: convulsiones en consumidores crónicos)",
      "estado": "pendiente"
    },
    {
      "id": 14,
      "src": "goldf",
      "front": "Antídoto de organofosforados",
      "back": "Atropina (meta: secar secreciones) + pralidoxima",
      "estado": "pendiente"
    },
    {
      "id": 15,
      "src": "apap",
      "front": "Antídoto del paracetamol",
      "back": "N-acetilcisteína (ideal < 8 h)",
      "estado": "pendiente"
    },
    {
      "id": 16,
      "src": "goldf",
      "front": "Antídoto de la metahemoglobinemia",
      "back": "Azul de metileno",
      "estado": "pendiente"
    },
    {
      "id": 17,
      "src": "aha_rcp",
      "front": "Adrenalina en paro cardíaco del adulto (AHA 2025)",
      "back": "1 mg cada 3–5 min, vía IV preferida sobre IO; en FV/TV sin pulso, después de que fallen las primeras descargas",
      "estado": "pendiente"
    },
    {
      "id": 18,
      "src": "aha_rcp",
      "front": "Ritmos desfibrilables",
      "back": "FV y TV sin pulso",
      "estado": "pendiente"
    },
    {
      "id": 19,
      "src": "aha_rcp",
      "front": "RCP de calidad en adulto: profundidad y frecuencia",
      "back": "5–6 cm · 100–120 compresiones/min",
      "estado": "pendiente"
    },
    {
      "id": 20,
      "src": "rcuk_ana",
      "front": "Adrenalina en anafilaxia (adulto)",
      "back": "500 µg IM (0.5 mL de adrenalina 1 mg/mL) en la cara anterolateral del muslo; repetir a los 5 min si persisten problemas de vía aérea, respiración o circulación",
      "cita": [
        {
          "donde": "Dosis de adrenalina IM",
          "texto": "Adult and child > 12 years: 500 micrograms IM (0.5 mL of 1 mg/ml adrenaline)"
        },
        {
          "donde": "Resumen de recomendaciones",
          "texto": "Repeat IM adrenaline after 5 minutes if Airway/Breathing/Circulation problems persist."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 21,
      "src": "ssc26",
      "front": "Choque séptico: vasopresor de primera línea",
      "back": "Noradrenalina; PAM inicial 65 mmHg (60–65 en ≥ 65 años)",
      "cita": [
        {
          "donde": "Recomendación 55 (condicional)",
          "texto": "For adults with septic shock, we “suggest” using norepinephrine as the first-line agent over vasopressin or angiotensin II."
        },
        {
          "donde": "Recomendación 13 (fuerte, certeza moderada)",
          "texto": "For adults with septic shock, we “recommend” an initial MAP target of 65 mm Hg over higher MAP targets."
        },
        {
          "donde": "Recomendación 14 (condicional)",
          "texto": "For adults with septic shock 65 years old or older, we “suggest” an initial MAP range of 60–65 mm Hg over higher ranges."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 47,
      "src": "aha_acv",
      "front": "Tenecteplasa en ACV isquémico: dosis",
      "back": "0.25 mg/kg IV en bolo (máx. 25 mg), alternativa a la alteplasa en < 4.5 h",
      "estado": "pendiente"
    },
    {
      "id": 48,
      "src": "aha_acv",
      "front": "PA durante y 24 h después de trombolizar un ACV",
      "back": "< 180/105 mmHg (bajar < 140 de sistólica no aporta beneficio)",
      "estado": "pendiente"
    },
    {
      "id": 49,
      "src": "ssc26",
      "front": "Choque séptico en ≥ 65 años: PAM inicial objetivo (SSC 2026)",
      "back": "60–65 mmHg",
      "cita": [
        {
          "donde": "Recomendación 14 (condicional)",
          "texto": "For adults with septic shock 65 years old or older, we “suggest” an initial MAP range of 60–65 mm Hg over higher ranges."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 53,
      "src": "aha_tep",
      "front": "TEP: heparina parenteral inicial (AHA/ACC 2026)",
      "back": "HBPM recomendada sobre heparina no fraccionada (categorías C1–E1): menos recurrencia y menos sangrado mayor",
      "cita": [
        {
          "donde": "Anticoagulación, recomendación 2 (COR 1, LOE B-R)",
          "texto": "In patients with acute PE in AHA/ACC Categories C1-E1 who require parenteral anticoagulant therapy initially, LMWH is recommended over UFH to reduce recurrent VTE and major bleeding."
        }
      ],
      "verificado": "2026-11-15",
      "estado": "pendiente"
    }
  ],
  "revision": "verificada"
});
