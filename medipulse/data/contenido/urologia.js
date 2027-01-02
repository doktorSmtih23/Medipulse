// Urología: contenido incluido en la app · paquete "urologia" (módulo aparte; aún no entra al diagnóstico).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los "id" nunca se cambian ni se reutilizan: el progreso de cada usuario se guarda con ellos.
MP_CONTENIDO.agregar({
  "especialidad": "Urología",
  "prefijo": "uro",
  "paquete": "urologia",
  "actualizado": "2027-01-02",
  "casos": [
    {
      "id": "uro-c01",
      "tipo": "diagnostico",
      "topic": "Litiasis urinaria · Diagnóstico por imagen",
      "difficulty": "basica",
      "src": "nrdp_litiasis26",
      "vignette": "Hombre de 38 años con <span class='hy'>dolor lumbar izquierdo súbito, tipo cólico, que irradia a la ingle</span>, con náuseas y hematuria microscópica. No tiene fiebre. ¿Qué estudio es el de referencia para confirmar el cálculo?",
      "options": [
        "Tomografía de abdomen sin contraste",
        "Urografía excretora con medio de contraste",
        "Radiografía simple de abdomen de pie",
        "Ecografía renal y de las vías urinarias"
      ],
      "correct": 0,
      "whyCorrect": "La tomografía sin contraste es el patrón de referencia: muestra el cálculo y los signos secundarios de obstrucción (hidronefrosis, edema perirrenal y aumento del tamaño renal).",
      "pearl": "La ecografía detecta 70 % de los cálculos renales, pero solo 57,3 % de los ureterales: sirve de inicio para ver obstrucción, no para descartar un cálculo en el uréter.",
      "trap": "Quedarse con una ecografía normal o pedir urografía con contraste.",
      "cita": [
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Diagnóstico",
          "texto": "A non-contrast CT scan is the gold standard for diagnosis of kidney stones and secondary signs of obstruction (hydronephrosis, perinephric stranding and renal engorgement)."
        },
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Diagnóstico",
          "texto": "Ultrasonography has a sensitivity of 70% and specificity of 94% for identifying renal stones, but sensitivity is considerably lower, at 57.3%, for ureteral stones."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: la tomografía sin contraste es el patrón de referencia.",
        "No: el patrón de referencia es la tomografía sin contraste.",
        "No: el patrón de referencia es la tomografía sin contraste, que también muestra los signos de obstrucción.",
        "No: la ecografía detecta solo 57,3 % de los cálculos ureterales; no es el patrón de referencia."
      ]
    },
    {
      "id": "uro-c02",
      "tipo": "diagnostico",
      "topic": "Litiasis urinaria · Cólico renal en el embarazo",
      "difficulty": "residencia",
      "src": "nrdp_litiasis26",
      "vignette": "Mujer de 27 años con <span class='hy'>embarazo de 24 semanas</span> consulta por dolor lumbar derecho tipo cólico que irradia a la ingle. Signos vitales normales, sin fiebre. ¿Cuál es el primer estudio de imagen?",
      "options": [
        "Tomografía de abdomen con baja dosis",
        "Ecografía renal y de vías urinarias",
        "Resonancia magnética de abdomen y pelvis",
        "Urografía excretora con pocas placas"
      ],
      "correct": 1,
      "whyCorrect": "En embarazadas y niños la ecografía es el estudio de elección; la resonancia es la segunda opción y la tomografía de baja dosis, la tercera.",
      "pearl": "Orden en el embarazo: ecografía → resonancia → tomografía de baja dosis.",
      "trap": "Pedir tomografía de entrada porque es el patrón de referencia en la población general.",
      "cita": [
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Diagnóstico",
          "texto": "Ultrasonography has a sensitivity of 70% and specificity of 94% for identifying renal stones, but sensitivity is considerably lower, at 57.3%, for ureteral stones. This imaging modality can be used initially to detect obstruction. It is the test of choice in sensitive populations, such as pregnant women and children, for whom MRI and low-dose CT are the second-line and third-line options, respectively."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: en el embarazo la tomografía de baja dosis es la tercera opción.",
        "Correcta: en embarazadas la ecografía es el estudio de elección.",
        "No: la resonancia es la segunda opción, después de la ecografía.",
        "No: en el embarazo el orden es ecografía, resonancia y tomografía de baja dosis."
      ]
    },
    {
      "id": "uro-c03",
      "tipo": "conducta",
      "topic": "Litiasis urinaria · Tratamiento según el tamaño",
      "difficulty": "residencia",
      "src": "nrdp_litiasis26",
      "vignette": "Mujer de 50 años con un <span class='hy'>cálculo de 26 mm en la pelvis renal</span> derecha, sintomático, con función renal normal. ¿Cuál es el tratamiento de primera línea?",
      "options": [
        "Litotricia extracorpórea con ondas de choque",
        "Ureteroscopia flexible con láser y canastilla",
        "Observación con control de imagen en 6 meses",
        "Nefrolitotomía percutánea"
      ],
      "correct": 3,
      "whyCorrect": "Para cálculos mayores de 20 mm la nefrolitotomía percutánea es la primera línea. Hasta 20 mm se proponen la ureteroscopia o la litotricia extracorpórea.",
      "pearl": "En cálculos de polo inferior de hasta 20 mm, sobre todo con anatomía desfavorable o cálculos duros, puede preferirse la ureteroscopia.",
      "trap": "Ofrecer litotricia extracorpórea a un cálculo de más de 20 mm.",
      "cita": [
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Manejo",
          "texto": "For stones ≤20 mm, both ureteroscopy and SWL are proposed in international guidelines, although for lower pole stones ≤20 mm, especially those with unfavourable anatomy or hard stones, ureteroscopy might be preferred. For stones >20 mm, PCNL is the proposed first-line treatment option."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la litotricia se propone para cálculos de hasta 20 mm.",
        "No: la ureteroscopia se propone para cálculos de hasta 20 mm.",
        "No: es un cálculo sintomático de más de 20 mm; se trata.",
        "Correcta: para cálculos de más de 20 mm la nefrolitotomía percutánea es la primera línea."
      ]
    },
    {
      "id": "uro-c04",
      "tipo": "conducta",
      "topic": "Litiasis urinaria · Prevención: calcio en la dieta",
      "difficulty": "residencia",
      "src": "nrdp_litiasis26",
      "vignette": "Hombre de 44 años con su <span class='hy'>primer cálculo de oxalato de calcio</span>, ya expulsado. Leyó que debe dejar los lácteos y pregunta cuánto calcio puede comer. ¿Qué le recomiendas?",
      "options": [
        "Dieta baja en calcio, menos de 400 mg al día",
        "Suspender todos los productos lácteos de por vida",
        "Calcio de 1 a 1,2 g al día, sin restringirlo",
        "Calcio libre, pero solo en suplementos lejos de la comida"
      ],
      "correct": 2,
      "whyCorrect": "Restringir el calcio aumenta el riesgo: el calcio de la comida se une al oxalato en el intestino; si falta, se absorbe más oxalato y se excreta más por la orina. Se recomienda 1 a 1,2 g/día, sin restricción.",
      "pearl": "La sal sí se limita: 4 a 5 g de cloruro de sodio al día (2.000 mg de sodio).",
      "trap": "Indicar dieta baja en calcio a quien forma cálculos de oxalato de calcio.",
      "cita": [
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Prevención",
          "texto": "Paradoxically, low dietary calcium intake increases stone risk by reducing intestinal binding of oxalate, leading to increased absorption and urinary oxalate excretion."
        },
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Prevención",
          "texto": "Calcium intake should be 1–1.2 g/day and not restricted."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: restringir el calcio aumenta el riesgo, porque se absorbe más oxalato.",
        "No: el calcio no se restringe; se recomienda 1 a 1,2 g al día.",
        "Correcta: 1 a 1,2 g al día de calcio, sin restringirlo.",
        "No: el calcio de la comida es el que se une al oxalato en el intestino."
      ]
    },
    {
      "id": "uro-c05",
      "tipo": "datos",
      "topic": "Litiasis urinaria · Prevención: líquidos",
      "difficulty": "basica",
      "src": "nrdp_litiasis26",
      "vignette": "Mujer de 35 años después de su <span class='hy'>primer episodio de litiasis</span>. Quiere saber cuánto líquido debe tomar para no repetir. ¿Qué meta le indicas?",
      "options": [
        "Orinar 2 a 2,5 L al día (tomar 2,5 a 3 L)",
        "Tomar cerca de 1 litro de agua repartido durante el día",
        "Lograr una diuresis de al menos 1 litro diario",
        "Orinar 1,5 L al día (tomar 2 L)"
      ],
      "correct": 0,
      "whyCorrect": "La meta es producir 2 a 2,5 L de orina al día, lo que exige tomar 2,5 a 3 L. En un ensayo, lograr al menos 2 L/día de orina bajó la recurrencia de 27,0 % a 12,1 % en 5 años.",
      "pearl": "El agua es la base; los jugos cítricos suman porque aumentan el citrato urinario y alcalinizan la orina.",
      "trap": "Dar una meta de líquidos baja (1 L) o expresarla solo como lo que se toma, sin la diuresis.",
      "cita": [
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Prevención",
          "texto": "A target of producing 2–2.5 l of urine daily, and therefore fluid intake of 2.5–3 l, is advised."
        },
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Prevención",
          "texto": "increased water intake to achieve ≥2 l/day urine volume reduced stone recurrence from 27.0% to 12.1% (P = 0.008) over 5 years"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: la meta es orinar 2 a 2,5 L al día, lo que exige tomar 2,5 a 3 L.",
        "No: 1 L es una meta baja; hay que tomar 2,5 a 3 L.",
        "No: la meta de diuresis es de 2 a 2,5 L al día.",
        "No: la meta tras litiasis es una diuresis de 2 a 2,5 L, que exige tomar más de 2 L."
      ]
    },
    {
      "id": "uro-c06",
      "tipo": "diagnostico",
      "topic": "Litiasis urinaria · Cálculo de estruvita",
      "difficulty": "residencia",
      "src": "nrdp_litiasis26",
      "vignette": "Mujer de 61 años con <span class='hy'>infecciones urinarias a repetición por Proteus mirabilis</span> y un cálculo coraliforme en el riñón izquierdo. La orina tiene <span class='hy'>pH alcalino</span>. ¿De qué está hecho probablemente el cálculo?",
      "options": [
        "Oxalato de calcio, el tipo más frecuente",
        "Ácido úrico, que precipita en orina ácida",
        "Fosfato de amonio y magnesio (estruvita)",
        "Cistina, por un defecto hereditario"
      ],
      "correct": 2,
      "whyCorrect": "Las bacterias productoras de ureasa (Proteus mirabilis, Klebsiella y algunos estafilococos) hidrolizan la urea a amoníaco y alcalinizan la orina, lo que precipita el fosfato de amonio y magnesio (estruvita) y la carbonato apatita.",
      "pearl": "El pH orienta: menor de 5,5 favorece el ácido úrico; mayor de 6,5, el fosfato de calcio.",
      "trap": "Pensar en ácido úrico ante un cálculo grande: ese precipita en orina ácida, no alcalina.",
      "cita": [
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Fisiopatología",
          "texto": "Urease-producing bacteria, such as Proteus mirabilis, Klebsiella species and some Staphylococcus strains, hydrolyse urea to ammonia and carbon dioxide, generating alkaline urine, which promotes the precipitation of magnesium ammonium phosphate (struvite) and carbonate apatite."
        },
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Fisiopatología",
          "texto": "a persistently low urinary pH (<5.5) favours uric acid precipitation, whereas high urinary pH (>6.5) facilitates calcium phosphate crystallization"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la orina alcalina con Proteus orienta a estruvita.",
        "No: el ácido úrico precipita en orina ácida, no alcalina.",
        "Correcta: las bacterias productoras de ureasa alcalinizan la orina y precipitan estruvita.",
        "No: las infecciones por bacterias productoras de ureasa orientan a estruvita."
      ]
    },
    {
      "id": "uro-c07",
      "tipo": "conducta",
      "topic": "Litiasis urinaria · Hipercalciuria",
      "difficulty": "residencia",
      "src": "nrdp_litiasis26",
      "vignette": "Hombre de 47 años con <span class='hy'>cálculos de oxalato de calcio recurrentes</span>. La orina de 24 h muestra <span class='hy'>hipercalciuria</span>; ya toma suficiente agua y come calcio normal. ¿Qué fármaco puede reducir las recurrencias?",
      "options": [
        "Furosemida a dosis bajas",
        "Tiazida o indapamida",
        "Suplemento de calcio con la comida",
        "Bicarbonato de sodio cada 8 horas"
      ],
      "correct": 1,
      "whyCorrect": "En quien forma cálculos de calcio con hipercalciuria, las tiazidas o los diuréticos parecidos a las tiazidas (indapamida) pueden reducir las recurrencias, según ensayos y revisiones sistemáticas.",
      "pearl": "La sal aumenta la calciuria: limitar el sodio a menos de 100 mmol al día puede reducir la hipercalciuria y la recurrencia.",
      "trap": "Usar un diurético de asa, que aumenta la calciuria.",
      "cita": [
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Prevención farmacológica",
          "texto": "Specifically for calcium stone formers with hypercalciuria (calcium oxalate or calcium phosphate), prescription of thiazides or thiazide-like diuretics (that is, indapamide) may reduce recurrences according to historical randomized controlled trials (RCTs) and systematic reviews."
        },
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Prevención",
          "texto": "High sodium intake increases urinary calcium excretion through shared transport mechanisms in the renal tubule; restriction to <100 mmol sodium per day may reduce hypercalciuria and stone recurrence."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: lo que puede reducir las recurrencias en la hipercalciuria son las tiazidas o la indapamida.",
        "Correcta: tiazidas o indapamida en quien forma cálculos de calcio con hipercalciuria.",
        "No: ya come calcio normal; el fármaco indicado es una tiazida o la indapamida.",
        "No: en la hipercalciuria lo que reduce las recurrencias son las tiazidas o la indapamida."
      ]
    },
    {
      "id": "uro-c08",
      "tipo": "conducta",
      "topic": "Litiasis urinaria · Cálculo de ácido úrico",
      "difficulty": "residencia",
      "src": "nrdp_litiasis26",
      "vignette": "Hombre de 58 años con gota y un <span class='hy'>cálculo renal radiolúcido de ácido úrico</span> de 12 mm, sin obstrucción ni infección. La orina tiene <span class='hy'>pH de 5,0</span>. ¿Qué tratamiento puede disolverlo?",
      "options": [
        "Litotricia extracorpórea de urgencia",
        "Acidificar la orina con vitamina C",
        "Restringir el calcio de la dieta",
        "Citrato de potasio para alcalinizar"
      ],
      "correct": 3,
      "whyCorrect": "El citrato disuelve los cálculos de ácido úrico puros porque alcaliniza la orina. En un estudio con 24 pacientes que iban para cirugía, el citrato de potasio (solo o con alopurinol) los disolvió por completo en 67 %.",
      "pearl": "El ácido úrico precipita en orina ácida (pH menor de 5,5): por eso se alcaliniza.",
      "trap": "Mandar a cirugía un cálculo de ácido úrico sin intentar disolverlo.",
      "cita": [
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Tratamiento médico",
          "texto": "Citrate therapy effectively dissolves pure uric acid stones through urinary alkalinization, with dissolution time varying by stone size and degree of alkalinization."
        },
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Tratamiento médico",
          "texto": "In a retrospective study in 24 patients with uric acid stones initially referred for surgery, medical dissolution therapy with potassium citrate (alone or with allopurinol) achieved complete stone resolution in 67% of patients and partial reduction (mean 68% decrease in stone burden) in 33% of patients."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: los cálculos de ácido úrico pueden disolverse con citrato antes de intervenir.",
        "No: el ácido úrico precipita en orina ácida; hay que alcalinizar, no acidificar.",
        "No: es un cálculo de ácido úrico; se disuelve alcalinizando la orina.",
        "Correcta: el citrato de potasio alcaliniza la orina y disuelve los cálculos de ácido úrico puros."
      ]
    },
    {
      "id": "uro-c09",
      "tipo": "conducta",
      "topic": "Litiasis urinaria · Hipocitraturia",
      "difficulty": "basica",
      "src": "nrdp_litiasis26",
      "vignette": "Mujer de 36 años con cálculos de calcio. La orina de 24 h muestra <span class='hy'>citrato de 250 mg/día</span>. Además del agua, ¿qué bebida le suma beneficio?",
      "options": [
        "Jugos de frutas cítricas",
        "Bebidas colas",
        "Té negro concentrado",
        "Leche entera en abundancia"
      ],
      "correct": 0,
      "whyCorrect": "La hipocitraturia (citrato urinario menor de 320 mg/día) quita el efecto inhibidor del citrato sobre la cristalización del calcio. El agua es la base, pero los jugos cítricos suman porque aumentan el citrato urinario y alcalinizan la orina.",
      "pearl": "El citrato inhibe la cristalización del calcio; también el magnesio y la proteína de Tamm-Horsfall son inhibidores en la orina.",
      "trap": "Olvidar el citrato urinario en el estudio metabólico.",
      "cita": [
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Fisiopatología",
          "texto": "Hypocitraturia is characterized by urinary citrate excretion of <320 mg/day and reduces the natural inhibitory effect of citrate on calcium crystallization."
        },
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Prevención",
          "texto": "In general, water is the main component of fluid therapy, although citrus fruit juices show an additional beneficial effect through increasing urinary citrates and urine alkalinization."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: los jugos cítricos aumentan el citrato urinario y alcalinizan la orina.",
        "No: lo que suma beneficio son los jugos cítricos, que aumentan el citrato urinario.",
        "No: lo que suma beneficio son los jugos cítricos, que aumentan el citrato urinario.",
        "No: el problema es la hipocitraturia; suman los jugos cítricos, que aumentan el citrato."
      ]
    },
    {
      "id": "uro-c10",
      "tipo": "conducta",
      "topic": "Litiasis urinaria · Catéter doble J tras ureteroscopia",
      "difficulty": "dificil",
      "src": "nrdp_litiasis26",
      "vignette": "Mujer de 44 años a quien le hicieron una <span class='hy'>ureteroscopia sin complicaciones</span> por un cálculo ureteral. Pregunta si es obligatorio dejarle catéter doble J. ¿Qué dice la evidencia?",
      "options": [
        "Se deja de rutina, al menos 6 semanas completas",
        "Sin él aumentan las urgencias y reoperaciones",
        "El beneficio de dejarlo de rutina es incierto",
        "Se deja de rutina durante 1 a 2 semanas"
      ],
      "correct": 2,
      "whyCorrect": "Cada vez más cirujanos no dejan doble J después de una ureteroscopia no complicada: una revisión Cochrane encontró un beneficio incierto sobre las consultas de urgencia no planeadas y las intervenciones adicionales.",
      "pearl": "El doble J se ha usado para asegurar el drenaje en los primeros días, porque el edema y los fragmentos pequeños pueden obstruir.",
      "trap": "Creer que el doble J es obligatorio después de toda ureteroscopia.",
      "cita": [
        {
          "donde": "Kidney stones, Nature Reviews Disease Primers 2026;12:74, Manejo quirúrgico",
          "texto": "An increasing number of surgeons are not inserting double-J ureteral stents after uncomplicated ureteroscopies, and a Cochrane review reported uncertain benefit of stent placement regarding unplanned emergency room visits and ancillary interventions."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: no es obligatorio; el beneficio de dejarlo de rutina es incierto.",
        "No: la revisión Cochrane encontró un beneficio incierto sobre urgencias e intervenciones adicionales.",
        "Correcta: tras una ureteroscopia no complicada, el beneficio del doble J de rutina es incierto.",
        "No: en una ureteroscopia sin complicaciones el beneficio de dejarlo de rutina es incierto."
      ]
    },
    {
      "id": "uro-c11",
      "tipo": "conducta",
      "topic": "Infección urinaria · Prostatitis bacteriana aguda",
      "difficulty": "residencia",
      "src": "jama_prostatitis25",
      "vignette": "Hombre de 52 años con <span class='hy'>fiebre de 39 °C, escalofríos</span>, disuria y dolor perineal. Al tacto, la próstata está caliente y muy dolorosa. ¿Qué haces?",
      "options": [
        "Pedir PSA para descartar un cáncer de próstata",
        "Hemocultivos y antibiótico de amplio espectro",
        "Masaje prostático para tomar el cultivo de secreción",
        "Alfa-bloqueador y control en un mes"
      ],
      "correct": 1,
      "whyCorrect": "La prostatitis bacteriana aguda es una infección urinaria con compromiso de la próstata, casi siempre por gramnegativos (E. coli, Klebsiella, Pseudomonas). Se tratan con antibiótico de amplio espectro (ceftriaxona, piperacilina-tazobactam o ciprofloxacina) por 2 a 4 semanas. Se toman hemocultivos si hay fiebre: 21 % tiene bacteriemia.",
      "pearl": "El PSA no está indicado en la evaluación de la prostatitis aguda.",
      "trap": "Pedir PSA o hacer masaje prostático en una prostatitis aguda.",
      "cita": [
        {
          "donde": "Prostatitis: A Review, JAMA 2025;334(11), Resumen",
          "texto": "First-line therapy for acute prostatitis is broad-spectrum intravenous or oral antibiotics, such as intravenous piperacillin-tazobactam, ceftriaxone, or oral ciprofloxacin, which has a 92% to 97% success rate when prescribed for 2 to 4 weeks for people with febrile UTI and acute prostatitis."
        },
        {
          "donde": "Prostatitis: A Review, JAMA 2025;334(11), Evaluación",
          "texto": "Blood cultures should be obtained for patients with fever because 21% of patients with acute bacterial prostatitis have bacteremia."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el PSA no está indicado en la evaluación de la prostatitis aguda.",
        "Correcta: hemocultivos por la fiebre y antibiótico de amplio espectro por 2 a 4 semanas.",
        "No: el masaje prostático no se hace en la prostatitis aguda.",
        "No: es una infección febril; se toman hemocultivos y se da antibiótico de amplio espectro."
      ]
    },
    {
      "id": "uro-c12",
      "tipo": "conducta",
      "topic": "Infección urinaria · Prostatitis bacteriana crónica",
      "difficulty": "residencia",
      "src": "jama_prostatitis25",
      "vignette": "Hombre de 58 años con <span class='hy'>infecciones urinarias a repetición por la misma cepa de E. coli</span> y molestia pélvica intermitente. ¿Cuál es el tratamiento de primera línea?",
      "options": [
        "Nitrofurantoína por 5 días como en la cistitis",
        "Ciprofloxacina por 3 días",
        "Alfa-bloqueador sin antibiótico",
        "Fluoroquinolona al menos 4 semanas"
      ],
      "correct": 3,
      "whyCorrect": "La prostatitis bacteriana crónica es una infección persistente de la próstata que se presenta como infecciones urinarias recurrentes por la misma cepa. Se trata con levofloxacina o ciprofloxacina al menos 4 semanas.",
      "pearl": "Hasta 74 % la causan gramnegativos como E. coli. El PSA no sirve para diagnosticarla y puede subir por la inflamación.",
      "trap": "Tratarla con un ciclo corto como una cistitis.",
      "cita": [
        {
          "donde": "Prostatitis: A Review, JAMA 2025;334(11), Resumen",
          "texto": "Chronic bacterial prostatitis is defined as a persistent bacterial infection of the prostate, typically presenting as recurrent UTIs from the same strain."
        },
        {
          "donde": "Prostatitis: A Review, JAMA 2025;334(11), Tratamiento",
          "texto": "Chronic bacterial prostatitis should be treated with at least 4 weeks of oral fluoroquinolones."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: tratarla con un ciclo corto como una cistitis es la trampa.",
        "No: la prostatitis bacteriana crónica se trata al menos 4 semanas.",
        "No: es una infección persistente; se trata con fluoroquinolona al menos 4 semanas.",
        "Correcta: fluoroquinolona oral al menos 4 semanas."
      ]
    },
    {
      "id": "uro-c13",
      "tipo": "conducta",
      "topic": "Dolor pélvico · Prostatitis crónica / dolor pélvico crónico",
      "difficulty": "residencia",
      "src": "jama_prostatitis25",
      "vignette": "Hombre de 36 años con <span class='hy'>dolor pélvico desde hace 5 meses</span>, polaquiuria y chorro débil. Urocultivo negativo, residuo posmiccional normal y sin otra causa. ¿Qué tratamiento oral de primera línea indicas?",
      "options": [
        "Ciprofloxacina por 4 semanas",
        "Ibuprofeno por 6 meses",
        "Alfa-bloqueador",
        "Pregabalina como primera opción"
      ],
      "correct": 2,
      "whyCorrect": "El síndrome de prostatitis crónica o dolor pélvico crónico es dolor pélvico de al menos 3 meses con síntomas urinarios, sin infección, cáncer, obstrucción ni retención. Con síntomas urinarios, la primera línea oral es un alfa-bloqueador (tamsulosina, alfuzosina).",
      "pearl": "Los antiinflamatorios, la pregabalina y el extracto de polen dan cambios modestos en el puntaje de síntomas.",
      "trap": "Dar antibiótico prolongado con urocultivo negativo.",
      "cita": [
        {
          "donde": "Prostatitis: A Review, JAMA 2025;334(11), Resumen",
          "texto": "Chronic prostatitis/chronic pelvic pain syndrome (CP/CPPS) presents as pelvic pain or discomfort for at least 3 months and is associated with urinary symptoms, such as urinary frequency."
        },
        {
          "donde": "Prostatitis: A Review, JAMA 2025;334(11), Resumen",
          "texto": "First-line oral therapy for CP/CPPS with urinary symptoms is α-blockers (eg, tamsulosin, alfuzosin; ΔNIH-CPSI score difference vs placebo = −10.8 to −4.8)."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: con urocultivo negativo no se da antibiótico prolongado.",
        "No: los antiinflamatorios dan cambios modestos; la primera línea con síntomas urinarios es el alfa-bloqueador.",
        "Correcta: con síntomas urinarios, la primera línea oral es un alfa-bloqueador.",
        "No: la pregabalina da cambios modestos; la primera línea con síntomas urinarios es el alfa-bloqueador."
      ]
    },
    {
      "id": "uro-c14",
      "tipo": "diagnostico",
      "topic": "Infección urinaria · Infección urinaria recurrente en la mujer",
      "difficulty": "basica",
      "src": "afp_itu26",
      "vignette": "Mujer de 34 años con su <span class='hy'>tercera cistitis del año</span>; las dos anteriores fueron en marzo y julio. ¿Cómo la clasificas y qué pides en cada episodio?",
      "options": [
        "ITU recurrente; uroanálisis y urocultivo",
        "No es recurrente: necesita 4 episodios al año",
        "ITU recurrente; solo tratar sin cultivo",
        "Cistitis aislada; ecografía renal y cistoscopia"
      ],
      "correct": 0,
      "whyCorrect": "ITU recurrente es 2 o más en 6 meses o 3 o más en un año. En cada episodio se pide uroanálisis y urocultivo con antibiograma: confirma la infección, guía el tratamiento y distingue persistencia de la misma bacteria de reinfección.",
      "pearl": "Las imágenes o la cistoscopia se reservan para banderas rojas: hematuria persistente, sospecha de litiasis, anomalías estructurales o pielonefritis recurrente.",
      "trap": "Tratar cada episodio a ciegas sin cultivo.",
      "cita": [
        {
          "donde": "Recurrent UTI in Women, Am Fam Physician 2026;113(6):568-577, Resumen",
          "texto": "Recurrent urinary tract infection (UTI) is defined as two or more UTIs within 6 months or three or more within 1 year."
        },
        {
          "donde": "Recurrent UTI in Women, Am Fam Physician 2026;113(6):568-577, Resumen",
          "texto": "When women present with recurrent UTI symptoms, urinalysis and urine culture should be obtained."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: 3 o más en un año es recurrente; en cada episodio, uroanálisis y urocultivo.",
        "No: es recurrente desde 2 en 6 meses o 3 en un año.",
        "No: en cada episodio se pide urocultivo con antibiograma.",
        "No: es recurrente, y las imágenes o la cistoscopia se reservan para banderas rojas."
      ]
    },
    {
      "id": "uro-c15",
      "tipo": "conducta",
      "topic": "Infección urinaria · Bacteriuria asintomática",
      "difficulty": "basica",
      "src": "afp_itu26",
      "vignette": "Mujer de 70 años, sin síntomas urinarios, con un <span class='hy'>urocultivo de control con más de 100.000 UFC/mL de E. coli</span>. No está embarazada ni la van a operar. ¿Qué haces?",
      "options": [
        "Nitrofurantoína por 5 días",
        "No tratarla",
        "Fosfomicina dosis única",
        "Ciprofloxacina por 7 días"
      ],
      "correct": 1,
      "whyCorrect": "La bacteriuria asintomática no se trata, salvo en embarazadas o antes de un procedimiento urológico invasivo. Puede resolverse sola.",
      "pearl": "Incontinencia y vejiga hiperactiva en mujeres mayores se confunden a menudo con infección y llevan a antibióticos innecesarios.",
      "trap": "Tratar un urocultivo positivo sin síntomas.",
      "cita": [
        {
          "donde": "Recurrent UTI in Women, Am Fam Physician 2026;113(6):568-577, Resumen",
          "texto": "Asymptomatic bacteriuria should not be treated, except in patients who are pregnant or undergoing invasive urologic procedures."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la bacteriuria asintomática no se trata, salvo en embarazadas o antes de un procedimiento urológico.",
        "Correcta: no se trata; no está embarazada ni la van a operar.",
        "No: la bacteriuria asintomática no se trata.",
        "No: la bacteriuria asintomática no se trata."
      ]
    },
    {
      "id": "uro-c16",
      "tipo": "conducta",
      "topic": "Infección urinaria · Duración del tratamiento y seguimiento",
      "difficulty": "residencia",
      "src": "afp_itu26",
      "vignette": "Mujer de 29 años con ITU recurrente tratada con éxito. Pregunta si un tratamiento más largo o un urocultivo de control evitarán nuevas infecciones. ¿Qué le dices?",
      "options": [
        "Sí: 14 días de antibiótico reducen la recurrencia",
        "Sí: se repite el cultivo al terminar",
        "Alargar el tratamiento no reduce la recurrencia",
        "Necesita cistoscopia tras cada episodio"
      ],
      "correct": 2,
      "whyCorrect": "Un tratamiento más largo no reduce la recurrencia. Tampoco se repiten pruebas al terminar el antibiótico en mujeres no embarazadas, salvo que sigan los síntomas.",
      "pearl": "La prevención empieza con cambios de conducta e higiene; luego, profilaxis antibiótica con decisión compartida.",
      "trap": "Alargar el antibiótico o pedir urocultivo de control a toda paciente.",
      "cita": [
        {
          "donde": "Recurrent UTI in Women, Am Fam Physician 2026;113(6):568-577, Resumen",
          "texto": "Longer duration of therapy does not reduce the risk of recurrent UTI."
        },
        {
          "donde": "Recurrent UTI in Women, Am Fam Physician 2026;113(6):568-577, Seguimiento",
          "texto": "Physicians should not perform follow-up testing after completion of antibiotics in nonpregnant patients unless symptoms persist."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: un tratamiento más largo no reduce la recurrencia.",
        "No: no se repiten pruebas al terminar el antibiótico si no hay síntomas.",
        "Correcta: alargar el tratamiento no reduce la recurrencia.",
        "No: la cistoscopia se reserva para banderas rojas."
      ]
    },
    {
      "id": "uro-c17",
      "tipo": "critica",
      "topic": "Cáncer de próstata · Tamizaje con PSA y resonancia",
      "difficulty": "dificil",
      "src": "nejm_goteborg24",
      "vignette": "En el ensayo GÖTEBORG-2, a hombres de 50 a 60 años con PSA de 3 ng/mL o más se les hizo resonancia: un grupo recibía biopsia sistemática y otro solo biopsia dirigida a lesiones de la resonancia. ¿Qué mostró omitir la biopsia si la resonancia era negativa?",
      "options": [
        "Aumentó al doble los cánceres avanzados detectados",
        "No cambió el sobrediagnóstico",
        "Duplicó los eventos adversos graves de la biopsia",
        "Bajó más de la mitad los cánceres insignificantes"
      ],
      "correct": 3,
      "whyCorrect": "La biopsia solo dirigida por resonancia redujo el diagnóstico de cáncer clínicamente insignificante (RR 0,43), sin diferencia significativa en el cáncer clínicamente significativo (RR 0,84; IC 0,66 a 1,07). El riesgo de un cáncer incurable fue muy bajo.",
      "pearl": "El sobrediagnóstico es el gran daño del tamizaje con PSA: la resonancia antes de la biopsia lo reduce.",
      "trap": "Creer que omitir la biopsia sistemática deja pasar más cánceres avanzados: no hubo diferencia significativa (15 frente a 23).",
      "cita": [
        {
          "donde": "GÖTEBORG-2, N Engl J Med 2024;391:1083-95, Resultados",
          "texto": "The relative risk of detecting clinically insignificant cancer in the MRI-targeted biopsy group as compared with the systematic biopsy group was 0.43 (95% confidence interval [CI], 0.32 to 0.57; P<0.001)"
        },
        {
          "donde": "GÖTEBORG-2, N Engl J Med 2024;391:1083-95, Conclusiones",
          "texto": "In this trial, omitting biopsy in patients with negative MRI results eliminated more than half of diagnoses of clinically insignificant prostate cancer, and the associated risk of having incurable cancer diagnosed at screening or as interval cancer was very low."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: no hubo diferencia significativa en el cáncer clínicamente significativo.",
        "No: el sobrediagnóstico bajó; el RR de cáncer insignificante fue 0,43.",
        "No: lo que mostró fue menos sobrediagnóstico: más de la mitad menos de cánceres insignificantes.",
        "Correcta: omitir la biopsia con resonancia negativa eliminó más de la mitad de los cánceres insignificantes."
      ]
    },
{
 "id": "uro-c18",
 "tipo": "conducta",
 "topic": "Cáncer de próstata · familiar joven con cáncer",
 "difficulty": "dificil",
 "src": "acs_prost26",
 "vignette": "Hombre de 46 años, no afrodescendiente y sano. A su <span class='hy'>padre le diagnosticaron cáncer de próstata a los 58 años</span>. Según la Sociedad Americana contra el Cáncer, ¿qué tamizaje le corresponde?",
 "options": [
  "PSA cada año desde ahora",
  "PSA cada 2 años desde ahora",
  "PSA cada año desde los 50 años",
  "PSA cada 2 años desde los 50 años"
 ],
 "correct": 0,
 "whyCorrect": "Un familiar de primer grado diagnosticado antes de los 65 años es antecedente fuerte. El tamizaje es anual entre los 45 y los 69 años.",
 "pearl": "En Colombia la Resolución 3280 usa otro esquema: PSA y tacto rectal cada 5 años entre los 50 y los 75 años.",
 "trap": "Tratar todo antecedente familiar como si diera el mismo riesgo.",
 "cita": [
  {
   "donde": "American Cancer Society 2026, detección temprana del cáncer de próstata, recomendación 2.2",
   "texto": "every year from ages 45 through 69 years for non‐Black men with a strong family history of prostate cancer, including a first‐degree relative diagnosed before age 65 years"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: tiene antecedente familiar fuerte.",
  "No: es para un solo familiar diagnosticado a los 65 años o más.",
  "No: con este antecedente se inicia a los 45 años.",
  "No: es el esquema de riesgo promedio."
 ]
},
{
 "id": "uro-c19",
 "tipo": "conducta",
 "topic": "Cáncer de próstata · confirmar el PSA alto",
 "difficulty": "dificil",
 "src": "acs_prost26",
 "vignette": "Hombre de 58 años sin síntomas. En el tamizaje tiene <span class='hy'>PSA de 3,8 ng/ml</span>, el primero elevado. ¿Cuál es el paso siguiente?",
 "options": [
  "Biopsia sistemática",
  "Resonancia de próstata",
  "Repetir el PSA",
  "Control en 2 años"
 ],
 "correct": 2,
 "whyCorrect": "Un valor de 3 ng/ml o más es anormal a su edad y primero se confirma. En un estudio, casi la mitad volvió a la normalidad a las 2 semanas.",
 "pearl": "Si se confirma, la resonancia o un biomarcador validado ayudan a decidir la biopsia.",
 "trap": "Enviar a biopsia con un solo resultado.",
 "cita": [
  {
   "donde": "American Cancer Society 2026, detección temprana del cáncer de próstata, sección sobre repetir el PSA",
   "texto": "only 179 (52%) of the levels remained elevated when retested after 2 weeks"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: falta confirmar el resultado.",
  "No: se pide cuando la elevación se confirma.",
  "Correcta: muchos valores se normalizan.",
  "No: el valor es anormal y necesita seguimiento."
 ]
},
{
 "id": "uro-c20",
 "tipo": "conducta",
 "topic": "Cáncer de próstata · PSA alto confirmado",
 "difficulty": "dificil",
 "src": "acs_prost26",
 "vignette": "Hombre de 61 años con PSA de 5,1 ng/ml. <span class='hy'>Al repetirlo da 5,3 ng/ml</span>. Tacto rectal normal, sin infección urinaria. ¿Qué le ofreces ahora?",
 "options": [
  "Biopsia sistemática directa",
  "Resonancia de próstata",
  "Ciprofloxacina y otro PSA",
  "Gammagrafía ósea"
 ],
 "correct": 1,
 "whyCorrect": "Con la elevación confirmada se ofrece resonancia, un biomarcador validado o ambos. El resultado orienta la biopsia.",
 "pearl": "Así se evitan biopsias innecesarias y se reduce el sobrediagnóstico.",
 "trap": "Saltar de un PSA alto a la biopsia en todos los casos.",
 "cita": [
  {
   "donde": "American Cancer Society 2026, detección temprana del cáncer de próstata, recomendación 3.5.1",
   "texto": "should be offered further evaluation with a magnetic resonance imaging and/or a validated biomarker"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se reserva para casos como tacto sospechoso o PSA muy alto.",
  "Correcta: guía la decisión de biopsia.",
  "No: no hay datos de infección.",
  "No: aún no hay diagnóstico de cáncer."
 ]
},
{
 "id": "uro-c21",
 "tipo": "diagnostico",
 "topic": "Cáncer de próstata · PSA con finasterida",
 "difficulty": "avanzada",
 "src": "acs_prost26",
 "vignette": "Hombre de 64 años que toma <span class='hy'>finasterida hace 2 años</span> por hiperplasia prostática. PSA de 2,1 ng/ml. ¿Cómo interpretas el resultado?",
 "options": [
  "Normal: vale 2,1",
  "Normal: equivale a cerca de 1",
  "Anormal: equivale a cerca de 4,2",
  "Anormal: equivale a cerca de 8,4"
 ],
 "correct": 2,
 "whyCorrect": "Los inhibidores de la 5-alfa reductasa bajan el PSA cerca de 50%. El valor medido se multiplica por 2.",
 "pearl": "El valor corregido supera el corte de 3 ng/ml y debe confirmarse.",
 "trap": "Leer el PSA sin revisar los medicamentos.",
 "cita": [
  {
   "donde": "American Cancer Society 2026, detección temprana del cáncer de próstata, sección Benign prostatic hyperplasia",
   "texto": "the measured PSA result should be doubled with the corrected value being used to define an abnormal result"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: falta corregir por el fármaco.",
  "No: el fármaco baja el PSA, no lo sube.",
  "Correcta: 2,1 por 2 da 4,2.",
  "No: se multiplica por 2, no por 4."
 ]
},
{
 "id": "uro-c22",
 "tipo": "conducta",
 "topic": "Cáncer de próstata · cuándo dejar de tamizar",
 "difficulty": "residencia",
 "src": "acs_prost26",
 "vignette": "Hombre de <span class='hy'>77 años</span> con falla cardíaca avanzada. No tiene síntomas urinarios y sus PSA previos son normales. Pide otro PSA. ¿Qué le recomiendas?",
 "options": [
  "Suspender el tamizaje",
  "PSA cada año",
  "PSA cada 2 años",
  "Solo tacto rectal cada año"
 ],
 "correct": 0,
 "whyCorrect": "No se recomienda tamizar desde los 75 años ni con expectativa de vida menor de 10 años.",
 "pearl": "Con la edad aumentan los falsos positivos, las complicaciones de la biopsia y el sobrediagnóstico.",
 "trap": "Seguir tamizando por costumbre.",
 "cita": [
  {
   "donde": "American Cancer Society 2026, detección temprana del cáncer de próstata, recomendación 3.3",
   "texto": "The ACS does not recommend prostate cancer screening in men ages 75 years and older or in men at any age with <10 years life expectancy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: el daño supera el beneficio.",
  "No: ya pasó la edad de tamizaje.",
  "No: ya pasó la edad de tamizaje.",
  "No: el tacto no se recomienda como tamizaje."
 ]
},
{
 "id": "uro-c23",
 "tipo": "datos",
 "topic": "Cáncer de próstata · corte de PSA después de los 70",
 "difficulty": "avanzada",
 "src": "acs_prost26",
 "vignette": "Hombre de 72 años, activo y sin enfermedades. Decidió seguir con el tamizaje después de conversar sobre riesgos y beneficios. ¿<span class='hy'>Desde qué valor de PSA</span> se estudia a su edad?",
 "options": [
  "2,5 ng/ml",
  "3,0 ng/ml",
  "4,0 ng/ml",
  "6,5 ng/ml"
 ],
 "correct": 3,
 "whyCorrect": "Entre los 70 y 74 años el corte es 6,5 ng/ml. Entre los 45 y 69 años es 3 ng/ml.",
 "pearl": "A esta edad la decisión de tamizar es individual.",
 "trap": "Usar un solo corte para todas las edades.",
 "cita": [
  {
   "donde": "American Cancer Society 2026, detección temprana del cáncer de próstata, Resumen",
   "texto": "men ages 70–74 years with PSA levels ≥6.5 ng/mL"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es menor que el corte de cualquier grupo.",
  "No: es el corte entre los 45 y 69 años.",
  "No: es un corte tradicional que esta guía no usa.",
  "Correcta: es el corte entre los 70 y 74 años."
 ]
},
{
 "id": "uro-c24",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Retención urinaria aguda · antes de retirar la sonda",
 "difficulty": "dificil",
 "src": "afu_retencion25",
 "vignette": "Hombre de 70 años con hiperplasia prostática y retención urinaria aguda. Ya tiene sonda y función renal normal. <span class='hy'>Vas a intentar retirarla</span> en 3 días. ¿Qué inicias mientras tanto?",
 "options": [
  "Finasterida",
  "Oxibutinina",
  "Tamsulosina",
  "Desmopresina"
 ],
 "correct": 2,
 "whyCorrect": "Un alfabloqueador por 2 a 3 días mejora la probabilidad de orinar al retirar la sonda.",
 "pearl": "Alfuzosina, tamsulosina y silodosina tienen eficacia similar.",
 "trap": "Retirar la sonda sin preparar al paciente.",
 "cita": [
  {
   "donde": "French Journal of Urology 2025, retención urinaria aguda, Resumen",
   "texto": "administered for 2-3days significantly improve trial without catheter success rates"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: tarda meses en hacer efecto.",
  "No: puede empeorar la retención.",
  "Correcta: facilita la micción al retirar la sonda.",
  "No: no mejora el vaciado."
 ]
},
{
 "id": "uro-c25",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Retención urinaria aguda · duración de la sonda",
 "difficulty": "dificil",
 "src": "afu_retencion25",
 "vignette": "Hombre de 68 años con primer episodio de retención urinaria aguda por hiperplasia prostática. Drenó 700 ml. Creatinina normal, sin infección, recibe alfabloqueador. ¿<span class='hy'>Cuándo intentas retirar la sonda</span>?",
 "options": [
  "A los 3 días",
  "A las 2 semanas",
  "A las 4 semanas",
  "Después de la cirugía"
 ],
 "correct": 0,
 "whyCorrect": "Un uso corto, menor de 3 a 5 días, reduce complicaciones sin empeorar el resultado.",
 "pearl": "No hay evidencia suficiente para operar de inmediato sin este intento.",
 "trap": "Dejar la sonda varias semanas por precaución.",
 "cita": [
  {
   "donde": "French Journal of Urology 2025, retención urinaria aguda, Resumen",
   "texto": "Short catheterization duration (<3-5days) reduces complications without compromising outcomes"
  },
  {
   "donde": "French Journal of Urology 2025, retención urinaria aguda, Resumen",
   "texto": "Evidence remains insufficient to recommend immediate surgery without trial without catheter"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: un uso corto reduce complicaciones.",
  "No: aumenta el riesgo de complicaciones.",
  "No: aumenta el riesgo de complicaciones.",
  "No: primero se intenta retirar la sonda."
 ]
},
{
 "id": "uro-c26",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Torsión testicular · duda diagnóstica",
 "difficulty": "dificil",
 "src": "lakar_escroto24",
 "vignette": "Niño de 11 años con dolor testicular derecho hace 4 horas y vómito. El testículo está alto y muy sensible. <span class='hy'>El Doppler no es concluyente</span>. ¿Qué haces?",
 "options": [
  "Antibiótico y control en 24 horas",
  "Repetir el Doppler en 12 horas",
  "Analgesia y reposo",
  "Exploración quirúrgica urgente"
 ],
 "correct": 3,
 "whyCorrect": "Ninguna prueba descarta la torsión con certeza. Si persiste la duda se explora de inmediato.",
 "pearl": "La isquemia puede ser irreversible en pocas horas.",
 "trap": "Tranquilizarse con un Doppler dudoso.",
 "cita": [
  {
   "donde": "Läkartidningen 2024, escroto agudo en niños, Resumen",
   "texto": "none of these tools can with completely accuracy rule out a testicular torsion, and uncertainty should prompt an acute scrotal exploration"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: retrasa el tratamiento de una posible torsión.",
  "No: se pierde tiempo de isquemia.",
  "No: no trata una posible torsión.",
  "Correcta: la duda obliga a explorar."
 ]
},
{
 "id": "uro-c27",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Torsión testicular · cirugía del testículo viable",
 "difficulty": "avanzada",
 "src": "lakar_escroto24",
 "vignette": "Adolescente de 14 años llevado a cirugía por torsión testicular izquierda. Al destorcerlo <span class='hy'>el testículo recupera el color</span>. ¿Qué procedimiento completas?",
 "options": [
  "Fijar solo el izquierdo",
  "Fijar ambos testículos",
  "Orquiectomía izquierda",
  "Cerrar sin fijar ninguno"
 ],
 "correct": 1,
 "whyCorrect": "El tratamiento es destorcer y fijar los dos testículos.",
 "pearl": "La orquiectomía se reserva para el testículo totalmente necrótico.",
 "trap": "Olvidar el testículo contralateral.",
 "cita": [
  {
   "donde": "Läkartidningen 2024, escroto agudo en niños, Resumen",
   "texto": "The treatment of a testicular torsion is detorsion and bilateral orchidopexy, or unilateral orchidectomy in case of a completely necrotic testicle"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: también se fija el contralateral.",
  "Correcta: protege los dos testículos.",
  "No: el testículo es viable.",
  "No: la torsión puede repetirse."
 ]
},
{
 "id": "uro-c28",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Torsión testicular · después de la detorsión manual",
 "difficulty": "avanzada",
 "src": "psi_detorsion26",
 "vignette": "Adolescente de 15 años con torsión testicular. Mientras alistan el quirófano haces <span class='hy'>detorsión manual y el dolor desaparece</span>. El Doppler muestra flujo. ¿Qué sigue?",
 "options": [
  "Alta con cita en urología en 1 mes",
  "Observación 24 horas y alta",
  "Exploración y fijación urgentes",
  "Doppler en 1 semana"
 ],
 "correct": 2,
 "whyCorrect": "La detorsión manual es un complemento. No reemplaza la exploración ni la fijación urgentes.",
 "pearl": "Intentarla se asoció con menos orquiectomías, pero la certeza de la evidencia es baja.",
 "trap": "Dar alta porque el dolor cedió.",
 "cita": [
  {
   "donde": "Pediatric Surgery International 2026, detorsión manual, Resumen",
   "texto": "MD may be used as an adjunct if it does not delay urgent exploration and fixation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el testículo sigue sin fijar.",
  "No: el testículo sigue sin fijar.",
  "Correcta: la cirugía sigue siendo urgente.",
  "No: retrasa el tratamiento definitivo."
 ]
},
{
 "id": "uro-c29",
 "tipo": "conducta",
 "topic": "Hematuria · Microhematuria: evaluación inicial",
 "difficulty": "residencia",
 "src": "aua_microhem25",
 "vignette": "Hombre de 48 años con <span class='hy'>microhematuria confirmada en el sedimento</span>, sin síntomas. Además de la historia clínica, ¿qué incluye la evaluación inicial?",
 "options": [
  "Antígeno prostático y ecografía",
  "Urotomografía antes de examinarlo",
  "Citología urinaria en tres muestras",
  "Presión arterial y creatinina"
 ],
 "correct": 3,
 "whyCorrect": "La evaluación inicial incluye historia, examen físico con presión arterial y creatinina, para buscar riesgo de neoplasia, enfermedad renal médica y causas benignas.",
 "pearl": "El antecedente de tabaquismo se debe detallar en paquetes-año.",
 "trap": "Pedir imagen sin valorar la enfermedad renal.",
 "cita": [
  {
   "donde": "Guía AUA/SUFU de microhematuria, actualización 2025, Evaluación inicial",
   "texto": "including blood pressure measurement"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no evalúa la causa renal.",
  "No: la imagen se decide según el riesgo.",
  "No: no hace parte del estudio inicial.",
  "Correcta: orienta a enfermedad renal y riesgo."
 ]
},
{
 "id": "uro-c30",
 "tipo": "conducta",
 "topic": "Hematuria · Microhematuria: paciente de riesgo bajo",
 "difficulty": "dificil",
 "src": "aua_microhem25",
 "vignette": "Mujer de 34 años, no fumadora, con <span class='hy'>5 eritrocitos por campo</span> en un solo uroanálisis, sin otros factores de riesgo. ¿Qué haces?",
 "options": [
  "Cistoscopia y ecografía renal de entrada",
  "Urotomografía multifásica",
  "Repetir el uroanálisis en seis meses",
  "No hacer ningún control"
 ],
 "correct": 2,
 "whyCorrect": "En el riesgo bajo o despreciable se repite el uroanálisis dentro de seis meses en lugar de hacer cistoscopia o imagen de entrada.",
 "pearl": "Si la hematuria persiste, se reclasifica a riesgo intermedio o alto.",
 "trap": "Someter a cistoscopia a un paciente de riesgo casi nulo.",
 "cita": [
  {
   "donde": "Guía AUA/SUFU de microhematuria, actualización 2025, Riesgo bajo",
   "texto": "obtain repeat UA within six months rather than perform immediate cystos"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es la conducta del riesgo intermedio.",
  "No: expone a radiación sin necesidad.",
  "Correcta: es la conducta recomendada.",
  "No: hay que confirmar que desaparece."
 ]
},
{
 "id": "uro-c31",
 "tipo": "conducta",
 "topic": "Hematuria · Microhematuria: persistencia en riesgo bajo",
 "difficulty": "avanzada",
 "src": "aua_microhem25",
 "vignette": "Hombre de 36 años clasificado como <span class='hy'>riesgo bajo</span> por microhematuria. A los cinco meses el uroanálisis sigue mostrando eritrocitos. ¿Qué sigue?",
 "options": [
  "Esperar otro año y repetir",
  "Reclasificar y evaluar según el riesgo",
  "Dar antibiótico empírico y alta sin control",
  "Citología y, si es normal, alta"
 ],
 "correct": 1,
 "whyCorrect": "Quien tiene riesgo bajo y persiste con microhematuria se reclasifica como intermedio o alto y se estudia según ese estrato.",
 "pearl": "El control no es el final del estudio: define el paso siguiente.",
 "trap": "Seguir repitiendo el uroanálisis sin escalar.",
 "cita": [
  {
   "donde": "Guía AUA/SUFU de microhematuria, actualización 2025, Reclasificación",
   "texto": "should be reclassified as interme"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: retrasa el diagnóstico.",
  "Correcta: cambia de estrato.",
  "No: no hay infección documentada.",
  "No: la citología no descarta tumor."
 ]
},
{
 "id": "uro-c32",
 "tipo": "conducta",
 "topic": "Hematuria · Microhematuria: riesgo intermedio",
 "difficulty": "residencia",
 "src": "aua_microhem25",
 "vignette": "Hombre de 52 años, fumador de 15 paquetes-año, con <span class='hy'>15 eritrocitos por campo</span>. No tiene antecedentes familiares. ¿Qué estudio recomiendas?",
 "options": [
  "Cistoscopia y ecografía renal",
  "Repetir el uroanálisis en un año",
  "Solo ecografía de vías urinarias",
  "Citología urinaria aislada"
 ],
 "correct": 0,
 "whyCorrect": "En el riesgo intermedio se recomienda cistoscopia y ecografía renal. El tumor de vejiga es la neoplasia que más se encuentra.",
 "pearl": "La imagen sola no permite descartar un tumor de vejiga.",
 "trap": "Cambiar la cistoscopia por una ecografía.",
 "cita": [
  {
   "donde": "Guía AUA/SUFU de microhematuria, actualización 2025, Riesgo intermedio",
   "texto": "Clinicians should recommend cystoscopy and renal ultrasound in patients with MH"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: evalúa vejiga y riñón.",
  "No: es demasiado tarde para su riesgo.",
  "No: no evalúa bien la vejiga.",
  "No: no reemplaza la cistoscopia."
 ]
},
{
 "id": "uro-c33",
 "tipo": "diagnostico",
 "topic": "Hematuria · Microhematuria: mujer mayor sin otros riesgos",
 "difficulty": "avanzada",
 "src": "aua_microhem25",
 "vignette": "Abogada jubilada de 68 años consulta por un hallazgo del chequeo anual: hematíes en la orina. <span class='hy'>Jamás ha fumado</span>, no tiene antecedentes relevantes y el recuento es de seis por campo. ¿Qué categoría de riesgo de neoplasia le asignas?",
 "options": [
  "Bajo o despreciable",
  "Intermedio",
  "Alto por la edad",
  "No se puede clasificar"
 ],
 "correct": 1,
 "whyCorrect": "En las mujeres, la edad de 60 años o más ubica en riesgo intermedio. La edad por sí sola no las clasifica como de riesgo alto.",
 "pearl": "En los hombres los cortes de edad son distintos.",
 "trap": "Aplicar a la mujer los mismos cortes de edad del hombre.",
 "cita": [
  {
   "donde": "Guía AUA/SUFU de microhematuria, actualización 2025, Estratificación",
   "texto": "should not be categorized"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la edad ya la saca del riesgo bajo.",
  "Correcta: por edad queda en intermedio.",
  "No: la edad sola no la hace de alto riesgo.",
  "No: los datos bastan."
 ]
},
{
 "id": "uro-c34",
 "tipo": "conducta",
 "topic": "Hematuria · Microhematuria: citología y marcadores",
 "difficulty": "dificil",
 "src": "aua_microhem25",
 "vignette": "Hombre de 66 años de alto riesgo con microhematuria. Piden <span class='hy'>marcadores urinarios para decidir si hacen la cistoscopia</span>. ¿Qué respondes?",
 "options": [
  "Sí: si son negativos se omite",
  "Sí: si además la citología resulta normal",
  "No se usan de rutina para decidirlo",
  "Solo si es fumador activo"
 ],
 "correct": 2,
 "whyCorrect": "No se debe usar de rutina la citología ni los marcadores urinarios para decidir la cistoscopia en los pacientes de riesgo bajo o alto.",
 "pearl": "La citología puede servir si la cistoscopia es dudosa o persisten síntomas irritativos.",
 "trap": "Evitar la cistoscopia por un marcador negativo.",
 "cita": [
  {
   "donde": "Guía AUA/SUFU de microhematuria, actualización 2025, Marcadores",
   "texto": "should not routinely use urine cytology or urine-based tumor markers to decide whether to perform cystoscopy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: un negativo no descarta en alto riesgo.",
  "No: tampoco la citología decide.",
  "Correcta: el paciente requiere cistoscopia.",
  "No: el tabaquismo no cambia la regla."
 ]
},
{
 "id": "uro-c35",
 "tipo": "conducta",
 "topic": "Hematuria · Microhematuria: antecedente de síndrome de Lynch",
 "difficulty": "dificil",
 "src": "aua_microhem25",
 "vignette": "Mujer de 31 años con microhematuria de bajo grado. Su madre y ella tienen <span class='hy'>síndrome de Lynch</span>. ¿Qué agregas a la evaluación?",
 "options": [
  "Nada: es de riesgo bajo",
  "Citología urinaria cada seis meses",
  "Solo un uroanálisis anual",
  "Imagen de la vía urinaria alta"
 ],
 "correct": 3,
 "whyCorrect": "Con antecedente personal o familiar de síndrome de Lynch se estudia la vía urinaria alta sin importar el estrato de riesgo.",
 "pearl": "Lo mismo aplica al antecedente familiar de carcinoma renal o a un síndrome genético de tumor renal.",
 "trap": "Quedarse con el estrato calculado por edad y tabaco.",
 "cita": [
  {
   "donde": "Guía AUA/SUFU de microhematuria, actualización 2025, Imagen alta",
   "texto": "clinicians should perform upper tract imaging regardless of risk category"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el síndrome cambia la conducta.",
  "No: no reemplaza la imagen.",
  "No: no estudia el tracto superior.",
  "Correcta: tiene riesgo de tumor urotelial alto."
 ]
},
{
 "id": "uro-c36",
 "tipo": "conducta",
 "topic": "Hematuria · Microhematuria: tras una evaluación negativa",
 "difficulty": "residencia",
 "src": "aua_microhem25",
 "vignette": "Hombre de 57 años con cistoscopia y ecografía normales por microhematuria. Está asintomático. ¿Cómo sigue el control?",
 "options": [
  "Cistoscopia anual por cinco años",
  "Urotomografía al cabo de un año",
  "Decidir con él si repite el uroanálisis",
  "Uroanálisis mensual durante todo un año"
 ],
 "correct": 2,
 "whyCorrect": "Tras un estudio negativo se toma una decisión compartida sobre repetir o no el uroanálisis. La mayoría no necesita seguimiento urológico.",
 "pearl": "La hematuria macroscópica o síntomas nuevos obligan a reevaluar.",
 "trap": "Programar cistoscopias periódicas sin indicación.",
 "cita": [
  {
   "donde": "Guía AUA/SUFU de microhematuria, actualización 2025, Seguimiento",
   "texto": "engage in SDM regarding whether to repeat UA in the future"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: aporta muy poco diagnóstico.",
  "No: no hay indicación de imagen.",
  "Correcta: es una decisión compartida.",
  "No: no se justifica esa frecuencia."
 ]
},
{
 "id": "uro-c37",
 "tipo": "conducta",
 "topic": "Hematuria · Microhematuria: cistoscopia normal y síntomas irritativos",
 "difficulty": "avanzada",
 "src": "aua_microhem25",
 "vignette": "Hombre de 64 años, fumador, con cistoscopia e imagen normales, pero <span class='hy'>persisten la microhematuria y la urgencia miccional</span>. ¿Qué examen puede solicitarse?",
 "options": [
  "Citología urinaria",
  "Antibiograma seriado",
  "Urodinamia",
  "Biopsia renal"
 ],
 "correct": 0,
 "whyCorrect": "En el alto riesgo con microhematuria persistente y síntomas irritativos o factores para carcinoma in situ puede pedirse citología.",
 "pearl": "El carcinoma in situ puede no verse en la cistoscopia.",
 "trap": "Cerrar el estudio pese a los síntomas.",
 "cita": [
  {
   "donde": "Guía AUA/SUFU de microhematuria, actualización 2025, Citología",
   "texto": "Clinicians may obtain urine cytology for high-risk patients with equivocal findings"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: busca carcinoma in situ.",
  "No: no hay datos de infección.",
  "No: no evalúa la causa maligna.",
  "No: no hay datos de enfermedad glomerular."
 ]
},
{
 "id": "uro-c38",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Urología · Priapismo: gasometría cavernosa",
 "difficulty": "residencia",
 "src": "aua_pri21",
 "vignette": "Hombre con erección dolorosa de seis horas y cuerpos cavernosos rígidos. La sangre aspirada es oscura. ¿Qué <span class='hy'>gasometría cavernosa</span> confirma el tipo isquémico?",
 "options": [
  "Oxígeno alto, dióxido de carbono bajo y pH normal",
  "Oxígeno normal, dióxido de carbono normal y pH alto",
  "Oxígeno bajo, dióxido de carbono alto y pH ácido",
  "Oxígeno bajo, dióxido de carbono bajo y pH alto"
 ],
 "correct": 2,
 "whyCorrect": "El priapismo isquémico agudo cursa con poco o ningún flujo cavernoso y gases anormales: hipoxia, hipercapnia y acidosis.",
 "pearl": "Isquémico: hipoxia, hipercapnia y acidosis.",
 "trap": "Confundirlo con la sangre arterial del no isquémico.",
 "cita": [
  {
   "donde": "AUA/SMSNA, priapismo isquémico agudo, resumen, definición",
   "texto": "characterized by little or no cavernous blood flow and abnormal cavernous blood gases (ie, hypoxic, hypercarbic, acidotic) represents a medical emergency"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: corresponde a sangre arterial, de flujo alto.",
  "No: no refleja isquemia.",
  "Correcta: es el patrón isquémico.",
  "No: la isquemia acumula dióxido de carbono y ácido."
 ]
},
{
 "id": "uro-c39",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Urología · Priapismo: secuela de no tratar",
 "difficulty": "basica",
 "src": "aua_pri21",
 "vignette": "Paciente con priapismo isquémico de varias horas duda en aceptar el tratamiento. ¿Qué <span class='hy'>secuela</span> debes explicarle?",
 "options": [
  "Infertilidad por atrofia de ambos testículos",
  "Fibrosis de los cavernosos y disfunción eréctil",
  "Estrechez de la uretra con retención urinaria",
  "Cáncer de pene a mediano plazo"
 ],
 "correct": 1,
 "whyCorrect": "Es una urgencia que puede llevar a fibrosis cavernosa y posterior disfunción eréctil.",
 "pearl": "Priapismo isquémico: el tiempo es tejido.",
 "trap": "Restarle urgencia porque no amenaza la vida.",
 "cita": [
  {
   "donde": "AUA/SMSNA, priapismo isquémico agudo, resumen, secuela",
   "texto": "represents a medical emergency and may lead to cavernosal fibrosis and subsequent erectile dysfunction."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el testículo no se afecta.",
  "Correcta: es la consecuencia descrita.",
  "No: la uretra no es la que sufre.",
  "No: no hay relación descrita."
 ]
},
{
 "id": "uro-c40",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Urología · Priapismo: tipo no isquémico",
 "difficulty": "dificil",
 "src": "aua_pri22",
 "vignette": "Joven con erección parcial, indolora, desde hace dos días tras un golpe en el periné. La gasometría cavernosa es de <span class='hy'>aspecto arterial</span>. ¿Cómo lo enfocas?",
 "options": [
  "No es una urgencia; decidir según el paciente",
  "Fenilefrina intracavernosa repetida ya mismo",
  "Derivación quirúrgica distal de urgencia",
  "Prótesis peneana antes de que aparezca fibrosis"
 ],
 "correct": 0,
 "whyCorrect": "El priapismo no isquémico no es una urgencia y su tratamiento se basa en los objetivos del paciente, los recursos y la experiencia.",
 "pearl": "No isquémico: no es urgencia.",
 "trap": "Tratarlo como si fuera isquémico.",
 "cita": [
  {
   "donde": "AUA/SMSNA, priapismo recurrente y no isquémico, resumen, no isquémico",
   "texto": "NIP is not an emergency and treatment must be based on patient objectives, available resources, and clinician experience."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: permite un manejo sin prisa.",
  "No: es un tratamiento del tipo isquémico.",
  "No: no hay isquemia que descomprimir.",
  "No: es desproporcionado y sin indicación."
 ]
},
{
 "id": "uro-c41",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Urología · Priapismo: paciente con anemia falciforme",
 "difficulty": "avanzada",
 "src": "aua_pri22",
 "vignette": "Hombre con anemia de células falciformes llega con <span class='hy'>priapismo isquémico de cinco horas</span>. ¿Cuál es la conducta inicial?",
 "options": [
  "Hidratación y oxígeno, y ver evolución varias horas",
  "Exanguinotransfusión antes de tocar el pene",
  "Analgesia opioide y alta con control por hematología",
  "Aliviar la erección, con el manejo de su anemia a la par"
 ],
 "correct": 3,
 "whyCorrect": "En anemia falciforme el manejo inicial se centra en el alivio urológico de la erección, y las medidas propias de la enfermedad se dan de forma simultánea.",
 "pearl": "Falciforme: tratar el pene sin esperar a la hematología.",
 "trap": "Dar solo medidas sistémicas y perder tiempo.",
 "cita": [
  {
   "donde": "AUA/SMSNA, priapismo recurrente y no isquémico, resumen, anemia falciforme",
   "texto": "Sickle cell disease patients presenting with an acute ischemic priapism event should initially be managed with a focus on urologic relief of the erection; standard sickle cell assessment and interventions should be considered concurrent with urologic intervention."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: retrasa la descompresión.",
  "No: no debe anteceder al alivio urológico.",
  "No: deja la isquemia sin tratar.",
  "Correcta: ambas cosas, con prioridad urológica."
 ]
},
{
 "id": "uro-c42",
 "tipo": "conducta",
 "topic": "Litiasis urinaria · analgesia del cólico",
 "difficulty": "basica",
 "src": "akram_lit24",
 "vignette": "Mujer de 36 años con cólico renal por un <span class='hy'>cálculo ureteral de 4 mm, sin fiebre</span>, con función renal normal y sin contraindicaciones farmacológicas. ¿Cuál es tu primera medida para el dolor?",
 "options": [
  "Opioide intravenoso en dosis tituladas",
  "Antiinflamatorio no esteroideo",
  "Alfabloqueante oral",
  "Derivación urinaria"
 ],
 "correct": 1,
 "whyCorrect": "Los antiinflamatorios no esteroideos y el paracetamol alivian mejor que los opioides y son la primera línea si no hay contraindicaciones.",
 "pearl": "Cólico renal: AINE de primera línea.",
 "trap": "Empezar con opioides porque el dolor es intenso.",
 "cita": [
  {
   "donde": "Akram M, et al. J Clin Med 2024 (guías EAU y AUA): analgesia",
   "texto": "provide better pain relief than opioids; hence, they should be used as a first-line drug after ruling out contraindications"
  },
  {
   "donde": "Akram M, et al. J Clin Med 2024 (guías EAU y AUA): analgesia",
   "texto": "Pain persisting despite analgesia warrants renal decompression"
  },
  {
   "donde": "Akram M, et al. J Clin Med 2024 (guías EAU y AUA), 3.1. Medical Treatment",
   "texto": "Several drugs are available to be used as medical expulsive therapy (MET) for urolithiasis [3,4,5]. These include α-blockers, calcium channel inhibitors, and phosphodiesterase type 5 (PDE5) inhibitors"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: alivia menos que un AINE o el paracetamol.",
  "Correcta: mejor alivio que los opioides.",
  "No: es terapia expulsiva, no la analgesia.",
  "No: se reserva para el dolor que no cede."
 ]
},
{
 "id": "uro-c43",
 "tipo": "datos",
 "topic": "Litiasis urinaria · densidad y ondas de choque",
 "difficulty": "avanzada",
 "src": "akram_lit24",
 "vignette": "Vas a escoger tratamiento para un cálculo renal de 12 mm. ¿Por encima de qué <span class='hy'>densidad en la tomografía</span> es poco probable que la litotricia extracorpórea funcione?",
 "options": [
  "500 unidades Hounsfield",
  "700 unidades Hounsfield",
  "1000 unidades Hounsfield",
  "1500 unidades Hounsfield"
 ],
 "correct": 2,
 "whyCorrect": "La litotricia extracorpórea es poco eficaz en cálculos con densidad mayor de 1000 unidades Hounsfield.",
 "pearl": "Más de 1000 UH: la litotricia extracorpórea probablemente falle.",
 "trap": "Decidir solo por el tamaño y olvidar la densidad.",
 "cita": [
  {
   "donde": "Akram M, et al. J Clin Med 2024 (guías EAU y AUA): densidad",
   "texto": "SWL is unlikely to be effective for stones with a density of >1000 HU"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el umbral descrito es mayor.",
  "No: el umbral descrito es mayor.",
  "Correcta: es el umbral de mala respuesta.",
  "No: desde antes ya es poco probable que funcione."
 ]
},
{
 "id": "uro-c44",
 "tipo": "conducta",
 "topic": "Andrología · Infertilidad masculina: azoospermia, primer enfoque",
 "difficulty": "residencia",
 "src": "mja_inf25",
 "vignette": "Hombre de 31 años con <span class='hy'>azoospermia confirmada</span>. Se quiere definir si es obstructiva o por falla de producción. ¿Qué evaluación permite orientarlo inicialmente?",
 "options": [
  "Ecografía abdominal y antígeno prostático",
  "Biopsia testicular diagnóstica de entrada",
  "Anticuerpos antiespermatozoide en semen",
  "Volumen y pH del semen, examen escrotal y FSH"
 ],
 "correct": 3,
 "whyCorrect": "La diferenciación inicial entre azoospermia obstructiva y no obstructiva se hace con el volumen y el pH seminal, el examen escrotal y la FSH; la biopsia diagnóstica no se usa de rutina.",
 "pearl": "Azoospermia: semen (volumen y pH), testículos y FSH antes que biopsia.",
 "trap": "Pedir biopsia testicular como primer paso.",
 "cita": [
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 13",
   "texto": "Clinically evaluate men with azoospermia to differentiate genital tract obstruction"
  },
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 14",
   "texto": "Diagnostic testicular biopsy should not be used routinely to differentiate between OA and NOA"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no distinguen obstrucción de falla testicular.",
  "No: no se usa de rutina para clasificarla.",
  "No: no hacen parte de la evaluación inicial.",
  "Correcta: es la evaluación inicial recomendada."
 ]
},
{
 "id": "uro-c45",
 "tipo": "diagnostico",
 "topic": "Andrología · Infertilidad masculina: obstrucción de conductos eyaculadores",
 "difficulty": "dificil",
 "src": "mja_inf25",
 "vignette": "Hombre con azoospermia, <span class='hy'>semen ácido y de bajo volumen</span>, testículos de tamaño normal, gonadotropinas normales y conductos deferentes palpables. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Obstrucción de los conductos eyaculadores",
  "Ausencia bilateral de los conductos deferentes",
  "Azoospermia no obstructiva por falla testicular",
  "Hipogonadismo hipogonadotrópico congénito"
 ],
 "correct": 0,
 "whyCorrect": "Azoospermia ácida de bajo volumen con gonadotropinas y testículos normales y deferentes palpables define el cuadro de obstrucción de conductos eyaculadores; se estudia con ecografía transrectal o resonancia.",
 "pearl": "Semen ácido y escaso con deferentes presentes: obstrucción eyaculatoria.",
 "trap": "Pensar en agenesia deferente aunque los deferentes se palpen.",
 "cita": [
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 27",
   "texto": "acidic low volume azoospermia with normal gonadotrophins and testicular volumes, and palpable vas deferens"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: reúne los criterios clínicos.",
  "No: en ella los deferentes no se palpan.",
  "No: suele haber testículos pequeños y FSH alta.",
  "No: cursa con gonadotropinas bajas."
 ]
},
{
 "id": "uro-c46",
 "tipo": "conducta",
 "topic": "Andrología · Infertilidad masculina: ausencia de deferentes",
 "difficulty": "dificil",
 "src": "mja_inf25",
 "vignette": "En la consulta por infertilidad, al examen <span class='hy'>no se palpan los conductos deferentes</span> en ninguno de los dos lados. ¿Qué estudios son obligatorios?",
 "options": [
  "Cariotipo y microdeleciones del Y",
  "Gen CFTR e imagen de las vías renales",
  "Biopsia testicular y prolactina sérica",
  "Ecografía escrotal y marcadores tumorales"
 ],
 "correct": 1,
 "whyCorrect": "Ante alteración estructural de los deferentes se recomienda estudiar el gen CFTR (fibrosis quística) y hacer imagen para detectar anomalías renales.",
 "pearl": "Sin deferentes: CFTR y riñones.",
 "trap": "Pedir cariotipo, que no se ofrece de rutina en la azoospermia obstructiva.",
 "cita": [
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 22",
   "texto": "gene testing in men with structural abnormalities of the vas deferens"
  },
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 24",
   "texto": "Recommend imaging for renal abnormalities in men with structural abnormalities of the vas deferens"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: en obstrucción la espermatogénesis suele ser normal.",
  "Correcta: cubren las dos asociaciones relevantes.",
  "No: no responden a la causa de la ausencia.",
  "No: no estudian la asociación genética ni renal."
 ]
},
{
 "id": "uro-c47",
 "tipo": "conducta",
 "topic": "Andrología · Infertilidad masculina: testosterona y deseo reproductivo",
 "difficulty": "residencia",
 "src": "mja_inf25",
 "vignette": "Hombre de 34 años con testosterona baja y fatiga, que <span class='hy'>quiere tener hijos pronto</span>, pide que le formulen testosterona. ¿Cuál es la conducta?",
 "options": [
  "Prescribirla en dosis baja junto con un antioxidante",
  "Prescribirla en gel para mejorar el conteo espermático",
  "Prescribirla inyectada y repetir espermograma al año",
  "No prescribirla y estudiar la causa del hipogonadismo"
 ],
 "correct": 3,
 "whyCorrect": "No se debe prescribir testosterona a hombres con intención reproductiva actual o cercana; si hay hipogonadismo hipogonadotrópico, la espermatogénesis se induce con hCG y FSH.",
 "pearl": "Quiere hijos: nada de testosterona exógena.",
 "trap": "Tratar la cifra baja sin preguntar por el deseo de fertilidad.",
 "cita": [
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 64",
   "texto": "Do not prescribe testosterone for men with current or imminent reproductive intent"
  },
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 63",
   "texto": "induce spermatogenesis with hCG and FSH, as needed"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: ninguna dosis es adecuada con ese deseo.",
  "No: suprime las gonadotropinas y baja el conteo.",
  "No: agravaría la infertilidad durante meses.",
  "Correcta: la testosterona externa frena la espermatogénesis."
 ]
},
{
 "id": "uro-c48",
 "tipo": "conducta",
 "topic": "Andrología · Varicocele: indicación de tratamiento",
 "difficulty": "residencia",
 "src": "mja_inf25",
 "vignette": "Pareja con infertilidad; él tiene <span class='hy'>varicocele izquierdo palpable</span> y oligozoospermia en dos muestras. La evaluación de ella es normal. ¿Qué corresponde ofrecer?",
 "options": [
  "Considerar la corrección del varicocele",
  "Contraindicar toda cirugía del varicocele",
  "Iniciar testosterona y repetir el semen",
  "Tratar solo si aparece dolor testicular"
 ],
 "correct": 0,
 "whyCorrect": "Se considera tratar el varicocele en hombres infértiles con varicocele clínico y alguna de estas: parámetros seminales anormales (no azoospermia), infertilidad inexplicada, fragmentación de ADN elevada o fallas de reproducción asistida.",
 "pearl": "Varicocele palpable + semen alterado + infertilidad: considerar corrección.",
 "trap": "Creer que el varicocele solo se opera por dolor.",
 "cita": [
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 41",
   "texto": "Consider varicocele treatment in men with infertility who have a clinical varicocele(s)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: cumple las condiciones para considerarlo.",
  "No: hay indicación cuando es clínico y altera el semen.",
  "No: la testosterona empeora la producción.",
  "No: el dolor no es requisito en este escenario."
 ]
},
{
 "id": "uro-c49",
 "tipo": "conducta",
 "topic": "Andrología · Varicocele: varicocele subclínico",
 "difficulty": "dificil",
 "src": "mja_inf25",
 "vignette": "Hombre infértil con semen alterado. No se palpa varicocele, pero la <span class='hy'>ecografía informa venas dilatadas</span>. ¿Qué conducta es adecuada respecto a ese hallazgo?",
 "options": [
  "Programar varicocelectomía antes de 6 meses",
  "No operar un varicocele que solo se ve en imagen",
  "Embolizar las venas para mejorar el semen",
  "Repetir ecografía cada mes hasta operar"
 ],
 "correct": 1,
 "whyCorrect": "No se debe considerar la varicocelectomía en adolescentes ni adultos con varicocele subclínico; el clínicamente significativo se define por ser palpable, con maniobra de Valsalva.",
 "pearl": "Varicocele subclínico: no se opera.",
 "trap": "Operar la imagen en lugar del paciente.",
 "cita": [
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 44",
   "texto": "Do not consider varicocelectomy in adolescents or men who have sub"
  },
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 40",
   "texto": "including with Valsalva manoeuvre, to identify a potentially clinically significant"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el hallazgo ecográfico aislado no la justifica.",
  "Correcta: sin varicocele palpable no hay indicación.",
  "No: la embolización tampoco está indicada.",
  "No: no hay un umbral ecográfico que obligue a operar."
 ]
},
{
 "id": "uro-c50",
 "tipo": "conducta",
 "topic": "Andrología · Varicocele: adolescente",
 "difficulty": "residencia",
 "src": "mja_inf25",
 "vignette": "Adolescente de 15 años con varicocele izquierdo palpable. ¿Cuál hallazgo apoya <span class='hy'>considerar cirugía</span>?",
 "options": [
  "Venas visibles solo al hacer Valsalva",
  "Presencia del varicocele en un examen",
  "Antecedente familiar de varicocele",
  "Testículo izquierdo de menor volumen"
 ],
 "correct": 3,
 "whyCorrect": "En adolescentes con varicocele clínico se considera la varicocelectomía si el volumen del testículo del mismo lado está reducido o hay disfunción testicular progresiva.",
 "pearl": "Adolescente: operar por testículo que no crece o que se deteriora.",
 "trap": "Operar la sola presencia del varicocele.",
 "cita": [
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 43",
   "texto": "Consider surgical varicocelectomy in adolescents with a clinical varicocele who have"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: describe un grado bajo sin daño demostrado.",
  "No: su sola presencia no obliga a operar.",
  "No: no es criterio de cirugía.",
  "Correcta: indica afectación del testículo."
 ]
},
{
 "id": "uro-c51",
 "tipo": "conducta",
 "topic": "Andrología · Varicocele: varicocele derecho aislado",
 "difficulty": "avanzada",
 "src": "mja_inf25",
 "vignette": "Hombre de 29 años infértil con un <span class='hy'>varicocele derecho aislado, pequeño</span>, sin otros síntomas. ¿Qué se indica sobre imagen abdominal?",
 "options": [
  "No pedirla de rutina solo por ese hallazgo",
  "Pedir tomografía para descartar un tumor renal",
  "Pedir resonancia de abdomen y de pelvis",
  "Pedir venografía antes de cualquier decisión"
 ],
 "correct": 0,
 "whyCorrect": "La guía recomienda no hacer imagen abdominal de rutina solo por un varicocele derecho aislado pequeño o moderado, en contra de la enseñanza clásica de buscar masa retroperitoneal en todo varicocele derecho.",
 "pearl": "Derecho aislado pequeño o moderado: sin imagen abdominal de rutina.",
 "trap": "Aplicar la regla antigua de tomografía para todo varicocele derecho.",
 "cita": [
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 39",
   "texto": "Do not routinely perform abdominal imaging solely for an isolated small or moderate right varicocele"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es lo que recomienda la guía.",
  "No: no se justifica de rutina con este tamaño.",
  "No: añade costo sin indicación.",
  "No: es un estudio invasivo sin indicación."
 ]
},
{
 "id": "uro-c52",
 "tipo": "conducta",
 "topic": "Andrología · Infertilidad masculina: recuperación de espermatozoides",
 "difficulty": "dificil",
 "src": "mja_inf25",
 "vignette": "Hombre con <span class='hy'>azoospermia no obstructiva</span> cuya pareja hará fertilización in vitro. ¿Cuál es el método preferido para obtener espermatozoides?",
 "options": [
  "Aspiración testicular con aguja fina",
  "Extracción testicular microquirúrgica",
  "Aspiración microquirúrgica del epidídimo",
  "Biopsia diagnóstica y luego nueva cirugía"
 ],
 "correct": 1,
 "whyCorrect": "En la azoospermia no obstructiva la microextracción testicular (micro-TESE) es el método preferido; la aspiración con aguja no se recomienda y la biopsia previa no es necesaria.",
 "pearl": "No obstructiva: micro-TESE.",
 "trap": "Usar la técnica epididimaria propia de la obstrucción.",
 "cita": [
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 56",
   "texto": "TESE is the preferred method of sperm retrieval in men with NOA"
  },
  {
   "donde": "Guía australiana de infertilidad masculina (2025), enunciado 59",
   "texto": "are not recommended for surgical sperm retrieval in NOA"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se recomienda en este tipo de azoospermia.",
  "Correcta: es la técnica preferida.",
  "No: se usa cuando la causa es obstructiva.",
  "No: la biopsia previa puede comprometer la recuperación."
 ]
},
{
 "calculo": "TWIST: tumefacción 2 + testículo duro 2 + reflejo cremastérico ausente 1 + testículo elevado 1 + náuseas o vómito 1 = 7 puntos (alto riesgo: 6 a 7).",
 "id": "uro-c53",
 "tipo": "conducta",
 "lote": "2027-01-02",
 "topic": "Urología · Escroto agudo: sospecha de torsión testicular",
 "difficulty": "residencia",
 "src": "siams_tt26",
 "vignette": "Adolescente de 13 años consulta a un hospital de segundo nivel por 3 horas de dolor intenso en el testículo izquierdo, de inicio súbito mientras dormía, con náuseas y dos vómitos. No ha tenido trauma, fiebre ni disuria. El hemiescroto izquierdo está aumentado de volumen, con el testículo duro y más alto que el derecho; no se obtiene reflejo cremastérico en ese lado. Hay cirujano y quirófano disponibles; la ecografía Doppler podría hacerse en dos horas. ¿Cuál es la conducta más adecuada?",
 "options": [
  "Pedir ecografía Doppler y decidir según el flujo testicular",
  "Hacer detorsión manual y observar si cede el dolor",
  "Llevar a exploración quirúrgica del escroto",
  "Iniciar antibiótico y analgésico y reevaluar en seis horas"
 ],
 "correct": 2,
 "whyCorrect": "La escala TWIST suma 7 puntos: riesgo alto de torsión. Se lleva directamente a exploración quirúrgica. El Doppler queda para el riesgo intermedio o bajo y la detorsión manual no reemplaza la cirugía.",
 "pearl": "Dolor escrotal agudo con TWIST de riesgo alto: exploración quirúrgica sin pasar por imágenes.",
 "trap": "Retrasar la cirugía esperando la ecografía cuando la clínica ya es de alto riesgo.",
 "cita": [
  {
   "donde": "SIAMS-SIEDP, recomendación 7.2",
   "texto": "We recommend direct surgical exploration for all cases of acute-onset scrotal pain without trauma and a high-risk TWIST score"
  },
  {
   "donde": "SIAMS-SIEDP, escala TWIST",
   "texto": "Presence of testicular swelling 2 points Presence of hard testicle 2 points Absence of cremasteric reflex 1 point Presence of high-riding testicle 1 point Presence of nausea/vomiting 1 point"
  },
  {
   "donde": "SIAMS-SIEDP, grados de riesgo",
   "texto": "6–7 points High risk"
  },
  {
   "donde": "SIAMS-SIEDP, recomendación 7.3",
   "texto": "in cases of acute-onset scrotal pain without trauma and an intermediate or low-risk TWIST score"
  },
  {
   "donde": "SIAMS-SIEDP, recomendación 7.7",
   "texto": "We recommend against manual detorsion as a substitute for surgical exploration"
  }
 ],
 "porOpcion": [
  "No: la ecografía es para el riesgo intermedio o bajo.",
  "No: la detorsión manual no reemplaza la exploración.",
  "Correcta: riesgo alto, cirugía directa.",
  "No: con puntaje de alto riesgo corresponde explorar, no observar con tratamiento médico."
 ],
 "estado": "pendiente"
},
{
 "id": "uro-c54",
 "tipo": "conducta",
 "lote": "2027-01-02",
 "topic": "Urología · Escroto agudo: apéndice testicular torcido en la exploración",
 "difficulty": "residencia",
 "src": "burst_tor22",
 "vignette": "Niño de 10 años con dolor escrotal derecho de inicio brusco desde hace 6 horas, con náuseas. No tiene fiebre ni síntomas urinarios. Por sospecha de torsión testicular se lleva a exploración quirúrgica. El cordón espermático está sin rotación y el testículo tiene color normal. Se encuentra un apéndice testicular torcido y necrótico, que se reseca. El epidídimo es normal y no hay deformidad en badajo de campana. ¿Cuál es la conducta con respecto a la fijación testicular?",
 "options": [
  "Fijar el testículo del lado derecho",
  "No fijar ninguno de los dos testículos",
  "Fijar ambos testículos en el mismo tiempo",
  "Fijar el testículo del lado izquierdo"
 ],
 "correct": 1,
 "whyCorrect": "Sin torsión del cordón y con otra causa que explica el cuadro, como un apéndice torcido, el testículo no se fija de rutina. La fijación y la exploración del otro lado dependen de que haya deformidad en badajo de campana, que aquí no existe.",
 "pearl": "Apéndice torcido sin badajo de campana: se reseca y no se fija el testículo.",
 "trap": "Fijar los dos testículos como si se hubiera encontrado una torsión del cordón.",
 "cita": [
  {
   "donde": "BURST/BAUS, otra causa hallada",
   "texto": "Where no torsion is found intra‐operatively but other pathology is evident, such as epididymo‐orchitis or a torted testicular appendage, the testis should not be routinely fixed."
  },
  {
   "donde": "BURST/BAUS, badajo de campana",
   "texto": "If a bell clapper deformity is evident on the symptomatic side, the testis should be fixed in place to prevent future torsion."
  },
  {
   "donde": "BURST/BAUS, lado contralateral",
   "texto": "In the presence of a bell clapper deformity, if the pathology is anything other than epididymo‐orchitis (to prevent seeding of infection), the contralateral side should then be explored to investigate for a bell clapper on the contralateral side."
  }
 ],
 "porOpcion": [
  "No: se fijaría ese lado si hubiera badajo de campana.",
  "Correcta: otra causa evidente y anclaje normal, sin fijación.",
  "No: no hubo torsión del cordón ni anclaje anormal.",
  "No: el otro lado se explora cuando hay badajo de campana en el sintomático."
 ],
 "verificado": "2027-01-02"
}
],
  "fichas": [],
  "tarjetas": [],
  "revision": "verificada"
});
