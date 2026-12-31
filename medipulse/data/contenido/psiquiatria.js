// Psiquiatría: contenido incluido en la app · paquete "psiquiatria" (módulo aparte; aún no entra al diagnóstico).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los "id" nunca se cambian ni se reutilizan: el progreso de cada usuario se guarda con ellos.
MP_CONTENIDO.agregar({
  "especialidad": "Psiquiatría",
  "prefijo": "psq",
  "paquete": "psiquiatria",
  "actualizado": "2026-12-31",
  "casos": [
    {
      "id": "psq-c01",
      "tipo": "conducta",
      "topic": "Estrés postraumático · Tratamiento de primera línea",
      "difficulty": "basica",
      "src": "nice_tept",
      "vignette": "Mujer de 29 años que fue asaltada con arma hace <span class='hy'>6 semanas</span>. Tiene recuerdos intrusivos, pesadillas, evita salir sola y está hipervigilante. ¿Qué le ofreces?",
      "options": [
        "Una sesión de debriefing psicológico",
        "Benzodiacepina en la noche por 3 meses",
        "Esperar 6 meses: suele resolverse solo",
        "TCC individual centrada en el trauma"
      ],
      "correct": 3,
      "whyCorrect": "A los adultos con TEPT o síntomas clínicamente importantes que consultan más de 1 mes después del trauma se les ofrece una intervención individual de terapia cognitivo-conductual centrada en el trauma.",
      "pearl": "Más de 3 meses tras un trauma no relacionado con combate también se ofrece EMDR.",
      "trap": "Ofrecer debriefing o benzodiacepinas.",
      "cita": [
        {
          "donde": "NICE NG116 Post-traumatic stress disorder (2018), recomendación 1.6.16",
          "texto": "Offer an individual trauma-focused CBT intervention to adults with a diagnosis of PTSD or clinically important symptoms of PTSD who have presented more than 1 month after a traumatic event."
        },
        {
          "donde": "NICE NG116 Post-traumatic stress disorder (2018), recomendación 1.6.19",
          "texto": "Offer EMDR to adults with a diagnosis of PTSD or clinically important symptoms of PTSD who have presented more than 3 months after a non-combat-related trauma."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: NICE indica no ofrecer debriefing para prevenir ni tratar el TEPT.",
        "No: no es lo que NICE ofrece; el tratamiento de primera línea es la TCC centrada en el trauma.",
        "No: con síntomas más de 1 mes después del trauma se ofrece tratamiento, no espera.",
        "Correcta: TCC individual centrada en el trauma, por presentarse más de 1 mes después."
      ],
      "estado": "pendiente"
    },
    {
      "id": "psq-c02",
      "tipo": "conducta",
      "topic": "Estrés postraumático · Debriefing tras un desastre",
      "difficulty": "residencia",
      "src": "nice_tept",
      "vignette": "Tras una avalancha en un municipio, la brigada de salud propone hacer <span class='hy'>debriefing psicológico a todos los sobrevivientes</span> en la primera semana para prevenir el estrés postraumático. ¿Qué opinas?",
      "options": [
        "No: no se ofrece para prevenir ni para tratar el TEPT",
        "Sí: si se hace en las primeras 72 horas lo previene",
        "Sí, sumando una benzodiacepina a quien no duerma",
        "Solo a quienes tengan síntomas intensos de ansiedad"
      ],
      "correct": 0,
      "whyCorrect": "NICE recomienda no ofrecer debriefing centrado en lo psicológico para prevenir ni para tratar el TEPT, y no ofrecer fármacos, incluidas las benzodiacepinas, para prevenirlo.",
      "pearl": "En niños y adolescentes de 7 a 17 años expuestos a un trauma colectivo en el último mes se puede considerar una TCC grupal centrada en el trauma.",
      "trap": "Creer que el debriefing temprano previene el TEPT.",
      "cita": [
        {
          "donde": "NICE NG116 Post-traumatic stress disorder (2018), recomendación 1.6.5",
          "texto": "Do not offer psychologically-focused debriefing for the prevention or treatment of PTSD."
        },
        {
          "donde": "NICE NG116 Post-traumatic stress disorder (2018), recomendación 1.6.24",
          "texto": "Do not offer drug treatments, including benzodiazepines, to prevent PTSD in adults."
        },
        {
          "donde": "NICE NG116 Post-traumatic stress disorder (2018), recomendación 1.6.7",
          "texto": "Consider a group trauma-focused CBT intervention for children and young people aged 7 to 17 years if there has been an event within the last month leading to large‑scale shared trauma."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "Correcta: NICE indica no ofrecer debriefing para prevenir ni tratar el TEPT.",
        "No: el debriefing no se ofrece para prevenir el TEPT, sea cual sea el momento.",
        "No: tampoco se ofrecen fármacos, incluidas las benzodiacepinas, para prevenir el TEPT.",
        "No: la recomendación de no ofrecer debriefing incluye el tratamiento, no solo la prevención."
      ],
      "estado": "pendiente"
    },
    {
      "id": "psq-c03",
      "tipo": "conducta",
      "topic": "Estrés postraumático · Si prefiere fármacos",
      "difficulty": "residencia",
      "src": "nice_tept",
      "vignette": "Hombre de 40 años con TEPT desde hace 5 meses tras un accidente de tránsito. Conoce las psicoterapias, pero <span class='hy'>prefiere un tratamiento farmacológico</span>. ¿Qué consideras?",
      "options": [
        "Alprazolam en dosis bajas por tiempo indefinido",
        "Sertralina o venlafaxina, con revisión periódica",
        "Paroxetina más risperidona desde el inicio",
        "Ningún fármaco: el TEPT solo se trata con psicoterapia"
      ],
      "correct": 1,
      "whyCorrect": "Si el adulto con TEPT prefiere un tratamiento farmacológico, NICE indica considerar venlafaxina o un ISRS, como la sertralina, y revisar el tratamiento con regularidad.",
      "pearl": "Las benzodiacepinas no se ofrecen para prevenir el TEPT.",
      "trap": "Usar benzodiacepinas o negar el tratamiento farmacológico a quien lo prefiere.",
      "cita": [
        {
          "donde": "NICE NG116 Post-traumatic stress disorder (2018), recomendación 1.6.25",
          "texto": "Consider venlafaxine or a selective serotonin reuptake inhibitor (SSRI), such as sertraline, for adults with a diagnosis of PTSD if the person has a preference for drug treatment. Review this treatment regularly."
        },
        {
          "donde": "NICE NG116 Post-traumatic stress disorder (2018), recomendación 1.6.24",
          "texto": "Do not offer drug treatments, including benzodiazepines, to prevent PTSD in adults."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: el fármaco que NICE considera es venlafaxina o un ISRS como la sertralina, no una benzodiacepina.",
        "Correcta: venlafaxina o un ISRS como la sertralina, revisando el tratamiento con regularidad.",
        "No: sin psicosis no se indica antipsicótico; el fármaco de primera línea es un ISRS o venlafaxina.",
        "No: si la persona prefiere fármacos, NICE indica considerar venlafaxina o un ISRS."
      ],
      "estado": "pendiente"
    },
    {
      "id": "psq-c04",
      "tipo": "conducta",
      "topic": "Psicosis · Primer episodio",
      "difficulty": "residencia",
      "src": "nice_psicosis",
      "vignette": "Joven de 22 años con <span class='hy'>primer episodio psicótico</span>: alucinaciones auditivas e ideas delirantes de persecución desde hace 2 meses, sin consumo de sustancias ni causa orgánica. Vive con sus padres. ¿Qué tratamiento le ofreces?",
      "options": [
        "Solo terapia cognitivo-conductual hasta ver si cede",
        "Antipsicótico de depósito intramuscular desde el inicio",
        "Antipsicótico oral con intervención familiar y TCC",
        "Benzodiacepina por 4 semanas y luego reevaluar"
      ],
      "correct": 2,
      "whyCorrect": "En el primer episodio psicótico NICE indica ofrecer un antipsicótico oral junto con intervenciones psicológicas: intervención familiar y TCC individual. Las intervenciones psicológicas son más efectivas con el antipsicótico.",
      "pearl": "En atención primaria no se inicia el antipsicótico ante un primer cuadro psicótico sin consultar con un psiquiatra.",
      "trap": "Ofrecer solo psicoterapia como si fuera igual de efectiva, o empezar con depósito.",
      "cita": [
        {
          "donde": "NICE CG178 Psychosis and schizophrenia in adults (2014, actualizada en 2026), recomendación 1.3.4.1",
          "texto": "For people with first episode psychosis offer: oral antipsychotic medication (see the section on how to use antipsychotic medication) in conjunction with psychological interventions (family intervention and individual CBT, delivered as described in the section on how to deliver psychological interventions)."
        },
        {
          "donde": "NICE CG178 Psychosis and schizophrenia in adults (2014, actualizada en 2026), recomendación 1.3.4.2",
          "texto": "Advise people who want to try psychological interventions alone that these are more effective when delivered in conjunction with antipsychotic medication."
        },
        {
          "donde": "NICE CG178 Psychosis and schizophrenia in adults (2014, actualizada en 2026), recomendación 1.3.2.1",
          "texto": "Do not start antipsychotic medication for a first presentation of sustained psychotic symptoms in primary care unless it is done in consultation with a consultant psychiatrist."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: las intervenciones psicológicas son más efectivas junto con el antipsicótico.",
        "No: NICE indica un antipsicótico oral en el primer episodio.",
        "Correcta: antipsicótico oral junto con intervención familiar y TCC individual.",
        "No: no es el tratamiento que NICE indica para el primer episodio psicótico."
      ]
    },
    {
      "id": "psq-c05",
      "tipo": "conducta",
      "topic": "Psicosis · Antes de iniciar el antipsicótico",
      "difficulty": "dificil",
      "src": "nice_psicosis",
      "vignette": "Vas a iniciar un antipsicótico en un hombre de 30 años con esquizofrenia. Tiene presión arterial alta. ¿Qué registras antes de empezar?",
      "options": [
        "Peso, cintura, PA, glucemia o HbA1c, lípidos, prolactina y ECG",
        "Solo hemograma, porque el riesgo principal es la agranulocitosis",
        "Solo peso y glucemia, lo que más cambia con el fármaco",
        "Perfil metabólico y ECG solo si hay antecedente cardiaco"
      ],
      "correct": 0,
      "whyCorrect": "Antes de iniciar un antipsicótico se registran peso, perímetro de cintura, pulso y presión arterial, glucemia en ayunas o HbA1c, perfil lipídico y prolactina, trastornos del movimiento y estado nutricional. Se ofrece un ECG si hay riesgo cardiovascular específico, como la hipertensión.",
      "pearl": "Efectos que se discuten al elegir el antipsicótico: metabólicos, extrapiramidales, cardiovasculares (QT) y hormonales (prolactina).",
      "trap": "Iniciar sin línea de base metabólica o pedir estudios que no cambian la conducta.",
      "cita": [
        {
          "donde": "NICE CG178 Psychosis and schizophrenia in adults (2014, actualizada en 2026), recomendación 1.3.6.1",
          "texto": "Before starting antipsychotic medication, undertake and record the following baseline investigations: weight (plotted on a chart) waist circumference pulse and blood pressure fasting blood glucose or glycosylated haemoglobin (HbA1c) blood lipid profile and prolactin levels assessment of any movement disorders assessment of nutritional status, diet and level of physical activity."
        },
        {
          "donde": "NICE CG178 Psychosis and schizophrenia in adults (2014, actualizada en 2026), recomendación 1.3.6.2",
          "texto": "Before starting antipsychotic medication, offer the person with psychosis or schizophrenia an electrocardiogram (ECG) if: specified in the summary of product characteristics (SPC) a physical examination has identified specific cardiovascular risk (such as diagnosis of high blood pressure)"
        },
        {
          "donde": "NICE CG178 Psychosis and schizophrenia in adults (2014, actualizada en 2026), recomendación 1.3.5.1",
          "texto": "Provide information and discuss the likely benefits and possible side effects of each drug, including: metabolic (including weight gain and diabetes) extrapyramidal (including akathisia, dyskinesia and dystonia) cardiovascular (including prolonging the QT interval) hormonal (including increasing plasma prolactin)"
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "Correcta: línea de base metabólica, prolactina y ECG porque tiene hipertensión.",
        "No: la línea de base de NICE es metabólica, cardiovascular y de prolactina, no solo un hemograma.",
        "No: la línea de base incluye PA, lípidos, prolactina y ECG.",
        "No: la línea de base completa se registra en todos antes de iniciar."
      ]
    },
    {
      "id": "psq-c06",
      "tipo": "conducta",
      "topic": "Esquizofrenia · Resistente al tratamiento",
      "difficulty": "residencia",
      "src": "nice_psicosis",
      "vignette": "Mujer de 35 años con esquizofrenia que <span class='hy'>no respondió a dos antipsicóticos</span> en dosis y tiempo adecuados; uno de ellos era de segunda generación. ¿Qué le ofreces?",
      "options": [
        "Un tercer antipsicótico de primera generación",
        "Clozapina",
        "Dos antipsicóticos juntos desde ahora",
        "Terapia electroconvulsiva como siguiente paso"
      ],
      "correct": 1,
      "whyCorrect": "Si la esquizofrenia no responde pese al uso secuencial de al menos 2 antipsicóticos en dosis adecuadas, al menos uno de segunda generación distinto de la clozapina, NICE indica ofrecer clozapina.",
      "pearl": "Dejar de fumar cambia el metabolismo de la clozapina y la olanzapina: hay que vigilar sus efectos.",
      "trap": "Seguir rotando antipsicóticos o combinarlos antes de la clozapina.",
      "cita": [
        {
          "donde": "NICE CG178 Psychosis and schizophrenia in adults (2014, actualizada en 2026), recomendación 1.5.7.2",
          "texto": "Offer clozapine to people with schizophrenia whose illness has not responded adequately to treatment despite the sequential use of adequate doses of at least 2 different antipsychotic drugs. At least 1 of the drugs should be a non-clozapine second-generation antipsychotic."
        },
        {
          "donde": "NICE CG178 Psychosis and schizophrenia in adults (2014, actualizada en 2026), recomendación 1.1.2.3",
          "texto": "Be aware of the potential significant impact of reducing cigarette smoking on the metabolism of other drugs, particularly clozapine and olanzapine."
        },
        {
          "donde": "NICE CG178 Psychosis and schizophrenia in adults (2014, actualizada en 2026), recomendación 1.5.7.3",
          "texto": "For people with schizophrenia whose illness has not responded adequately to clozapine at an optimised dose, healthcare professionals should consider recommendation 1.5.7.1 (including measuring therapeutic drug levels) before adding a second antipsychotic to augment treatment with clozapine."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: tras 2 antipsicóticos sin respuesta, NICE indica clozapina.",
        "Correcta: esquizofrenia resistente tras 2 antipsicóticos adecuados: clozapina.",
        "No: un segundo antipsicótico se considera para aumentar la clozapina cuando esta no basta, no antes.",
        "No: lo que NICE indica en esta situación es la clozapina."
      ]
    },
    {
      "id": "psq-c07",
      "tipo": "conducta",
      "topic": "TOC · Deterioro moderado",
      "difficulty": "residencia",
      "src": "nice_toc",
      "vignette": "Hombre de 26 años con <span class='hy'>obsesiones de contaminación y lavado de manos</span> de 3 horas al día que ya le afectan el trabajo (deterioro funcional moderado). ¿Qué le ofreces?",
      "options": [
        "Benzodiacepina para la ansiedad",
        "TCC de baja intensidad guiada, sin fármaco",
        "ISRS más antipsicótico desde el inicio",
        "ISRS o TCC intensiva con exposición"
      ],
      "correct": 3,
      "whyCorrect": "En el adulto con TOC y deterioro funcional moderado se ofrece elegir entre un ISRS o una TCC más intensiva que incluya exposición y prevención de respuesta (más de 10 horas de terapeuta), porque su eficacia parece comparable.",
      "pearl": "TOC con deterioro grave: ISRS más TCC con exposición y prevención de respuesta, combinados.",
      "trap": "Dar benzodiacepinas o antipsicóticos de primera línea.",
      "cita": [
        {
          "donde": "NICE CG31 Obsessive-compulsive disorder and body dysmorphic disorder (2005), recomendación 1.5.1.3",
          "texto": "Adults with OCD with moderate functional impairment should be offered the choice of either a course of an SSRI or more intensive CBT (including ERP; more than 10 therapist hours per patient), because these treatments appear to be comparably efficacious."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: el tratamiento que indica NICE es un ISRS o una TCC con exposición y prevención de respuesta.",
        "No: con deterioro moderado se ofrece ISRS o TCC intensiva con exposición.",
        "No: el antipsicótico solo se agrega si falla el ISRS.",
        "Correcta: con deterioro moderado se elige entre un ISRS o TCC intensiva con exposición."
      ],
      "estado": "pendiente"
    },
    {
      "id": "psq-c08",
      "tipo": "conducta",
      "topic": "TOC · Deterioro grave",
      "difficulty": "dificil",
      "src": "nice_toc",
      "vignette": "Mujer de 34 años con TOC: rituales de verificación de más de 6 horas al día; <span class='hy'>dejó de trabajar y casi no sale de casa</span> (deterioro funcional grave). ¿Qué le ofreces?",
      "options": [
        "Solo TCC de baja intensidad",
        "Solo un ISRS y control en 6 meses",
        "ISRS y TCC con exposición, combinados",
        "ISRS y TCC de baja intensidad, combinados"
      ],
      "correct": 2,
      "whyCorrect": "En el adulto con TOC y deterioro funcional grave se ofrece el tratamiento combinado: ISRS más TCC con exposición y prevención de respuesta.",
      "pearl": "La TCC de baja intensidad (hasta 10 horas) es para el deterioro leve o si la persona la prefiere.",
      "trap": "Quedarse con un solo tratamiento en el TOC grave.",
      "cita": [
        {
          "donde": "NICE CG31 Obsessive-compulsive disorder and body dysmorphic disorder (2005), recomendación 1.5.1.4",
          "texto": "Adults with OCD with severe functional impairment should be offered combined treatment with an SSRI and CBT (including ERP)."
        },
        {
          "donde": "NICE CG31 Obsessive-compulsive disorder and body dysmorphic disorder (2005), recomendación 1.5.1.1",
          "texto": "In the initial treatment of adults with OCD, low intensity psychological treatments (including exposure and response prevention [ERP]; up to 10 therapist hours per patient) should be offered if the patient's degree of functional impairment is mild"
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: la TCC de baja intensidad es para el deterioro leve.",
        "No: con deterioro grave se ofrece el tratamiento combinado, no un solo fármaco.",
        "Correcta: con deterioro grave, ISRS más TCC con exposición y prevención de respuesta.",
        "No: con deterioro grave se requiere TCC intensiva con exposición."
      ],
      "estado": "pendiente"
    },
    {
      "id": "psq-c09",
      "tipo": "diagnostico",
      "topic": "Depresión mayor · Umbral diagnóstico frente a otros diagnósticos similares",
      "difficulty": "residencia",
      "src": "dsm5tr",
      "vignette": "Mujer de 31 años consulta por ánimo triste y anhedonia presentes casi todos los días durante <span class='hy'>las últimas 2 semanas</span>, junto con insomnio, fatiga y disminución del apetito, sin un desencadenante identificable. No hay antecedente de duelo reciente ni de un estresor psicosocial claro. ¿Cuál es el diagnóstico más apropiado?",
      "options": [
        "Trastorno depresivo mayor",
        "Trastorno de adaptación con ánimo deprimido",
        "Trastorno depresivo persistente (distimia)",
        "Duelo no complicado"
      ],
      "correct": 0,
      "whyCorrect": "Cumple el umbral del DSM-5-TR para un episodio depresivo mayor: al menos 5 síntomas presentes casi todos los días durante el mismo período de 2 semanas, siendo uno de ellos el ánimo deprimido o la anhedonia (aquí tiene ambos, más insomnio, fatiga y cambio de apetito = 5 síntomas).",
      "pearl": "El umbral son 5 síntomas en 2 semanas, y al menos uno debe ser ánimo deprimido o anhedonia; no basta con cualquier combinación de síntomas inespecíficos.",
      "trap": "Confundir con trastorno de adaptación (requiere un estresor identificable y no siempre alcanza el umbral de síntomas) o con distimia (requiere síntomas de menor intensidad durante al menos 2 años, no 2 semanas).",
      "cita": [
        {
          "donde": "StatPearls (Bains N, et al.), Major Depressive Disorder, NCBI Bookshelf NBK559078",
          "texto": "Per the Diagnostic and Statistical Manual of Mental Disorders, 5th Edition (DSM-5), an individual must have five of the above-mentioned symptoms, of which one must be a depressed mood or anhedonia causing social or occupational impairment, to be diagnosed with MDD."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "Correcta: cumple el umbral de 5 síntomas en 2 semanas, incluyendo ánimo deprimido y anhedonia.",
        "No: el trastorno de adaptación requiere un estresor psicosocial identificable, que aquí no está presente.",
        "No: la distimia requiere síntomas de menor intensidad durante al menos 2 años, no un cuadro de 2 semanas con 5 síntomas.",
        "No: el duelo no complicado no cursa con el cuadro sintomático completo de un episodio depresivo mayor ni se presenta sin pérdida reciente."
      ]
    },
    {
      "id": "psq-c10",
      "tipo": "diagnostico",
      "topic": "Trastorno bipolar · Manía frente a hipomanía: criterio de duración",
      "difficulty": "dificil",
      "src": "dsm5tr",
      "vignette": "Hombre de 27 años con antecedente de trastorno bipolar es llevado a urgencias por su familia. Lleva <span class='hy'>4 días</span> con ánimo eufórico-irritable, disminución de la necesidad de dormir, grandiosidad y lenguaje acelerado; durante el episodio intentó saltar desde un puente convencido de que podía volar, por lo que requiere hospitalización involuntaria. ¿Cómo se clasifica este episodio según los criterios diagnósticos?",
      "options": [
        "Episodio hipomaníaco, por la duración de apenas 4 días",
        "Episodio mixto, por combinar euforia e irritabilidad",
        "Ciclotimia, por el antecedente previo de trastorno bipolar",
        "Episodio maníaco: la hospitalización sustituye el requisito de duración"
      ],
      "correct": 3,
      "whyCorrect": "El episodio maníaco se define como un período de ánimo anormal y persistentemente elevado, expansivo o irritable con aumento de la actividad o energía, que dura al menos 1 semana y la mayor parte del día, casi todos los días, o de cualquier duración si es necesaria la hospitalización. Aquí la hospitalización por riesgo de daño hace que el criterio se cumpla aunque solo lleve 4 días.",
      "pearl": "La hipomanía (≥4 días) nunca requiere hospitalización ni causa deterioro funcional marcado; si hay hospitalización, psicosis o deterioro grave, el episodio es maníaco sin importar la duración.",
      "trap": "Mirar solo el número de días (4, que parecería hipomanía) sin considerar que la hospitalización por sí sola satisface el criterio de duración para manía.",
      "cita": [
        {
          "donde": "StatPearls, Bipolar Disorder, NCBI Bookshelf NBK558998",
          "texto": "A manic episode is defined as a distinct period of abnormally and persistently elevated, expansive, or irritable mood and abnormally increased goal-directed activity or energy, lasting at least 1 week and present most of the day, nearly every day, or of any duration if hospitalization is necessary."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: la duración en días por sí sola no decide la clasificación cuando hay hospitalización.",
        "No: 'episodio mixto' no es una categoría diagnóstica separada en el DSM-5-TR; se usa el especificador 'con características mixtas'.",
        "No: la ciclotimia no se aplica a un episodio agudo como este, sino a un patrón crónico de síntomas leves.",
        "Correcta: la hospitalización necesaria por el episodio hace que se clasifique como manía, aunque lleve solo 4 días."
      ]
    },
    {
      "id": "psq-c11",
      "tipo": "diagnostico",
      "topic": "Delirium · Diferenciación de la demencia por inicio y curso",
      "difficulty": "residencia",
      "src": "dsm5tr",
      "vignette": "Hombre de 78 años, sin diagnóstico previo de deterioro cognitivo, es hospitalizado por una infección urinaria. En <span class='hy'>las últimas 24 horas</span> presenta desorientación, dificultad marcada para mantener la atención en la conversación, y los familiares notan que está lúcido por momentos y confuso minutos después, empeorando durante la noche. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Delirium",
        "Demencia de inicio agudo",
        "Trastorno psicótico breve",
        "Depresión con síntomas cognitivos (pseudodemencia)"
      ],
      "correct": 0,
      "whyCorrect": "El delirium se caracteriza por alteración de la atención y la conciencia que se desarrolla en un período corto (horas a días) y tiende a fluctuar durante el día, típicamente secundario a una causa médica identificable (aquí, la infección urinaria). La demencia, en contraste, tiene un inicio insidioso y un curso estable, no fluctuante.",
      "pearl": "Inicio agudo + curso fluctuante + falla de atención = delirium hasta demostrar lo contrario; buscar y tratar la causa subyacente es el paso prioritario, no solo sedar o esperar.",
      "trap": "Llamarlo 'demencia de inicio agudo': la demencia, por definición, no tiene un inicio agudo ni un curso fluctuante en horas.",
      "cita": [
        {
          "donde": "Merck Manual Professional Edition, Delirium (Diagnosis of Delirium)",
          "texto": "Disturbance in attention (eg, difficulty focusing or following what is said) and awareness (ie, reduced orientation to the environment) ... The disturbance develops over a short period of time (over hours to days) and tends to fluctuate during the day."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "Correcta: inicio agudo, curso fluctuante y falla de atención con causa médica identificable son el cuadro típico de delirium.",
        "No: la demencia no tiene un inicio agudo en horas; es un diagnóstico de exclusión aquí.",
        "No: no hay síntomas psicóticos predominantes descritos, y el curso fluctuante apunta a delirium.",
        "No: la pseudodemencia depresiva tiene un curso más insidioso y no fluctúa en horas como aquí."
      ]
    },
    {
      "id": "psq-c12",
      "tipo": "diagnostico",
      "topic": "TDAH en adultos · Umbral de síntomas distinto al de la infancia",
      "difficulty": "residencia",
      "src": "dsm5tr",
      "vignette": "Mujer de 24 años consulta por dificultad para concentrarse en el trabajo. Refiere 5 síntomas de inatención (falla en prestar atención a detalles, dificultad para mantener la atención, parece no escuchar, no sigue instrucciones hasta el final, evita tareas que requieren esfuerzo mental sostenido) presentes en los últimos 6 meses, tanto en el trabajo como en su vida social. Al indagar, refiere que varios de estos síntomas ya estaban presentes <span class='hy'>desde antes de los 12 años</span>, aunque nunca fue evaluada en ese momento. ¿Cumple los criterios diagnósticos de TDAH?",
      "options": [
        "No, el umbral en adultos también es de 6 síntomas de inatención",
        "No, el TDAH no puede diagnosticarse por primera vez en la edad adulta",
        "Sí, en adultos basta con 5 síntomas y hay síntomas desde antes de los 12 años",
        "Sí, pero solo si los síntomas aparecieron después de los 12 años"
      ],
      "correct": 2,
      "whyCorrect": "El DSM-5-TR reduce el umbral de síntomas para adolescentes mayores y adultos (17 años o más): se requieren al menos 5 síntomas (no 6, que aplica a niños menores) de inatención o de hiperactividad-impulsividad, además de evidencia de que varios síntomas ya estaban presentes antes de los 12 años, aunque el diagnóstico formal se haga en la adultez.",
      "pearl": "En ≥17 años el umbral baja a 5 síntomas por dominio; lo que no cambia es la exigencia de que el patrón haya comenzado antes de los 12 años.",
      "trap": "Aplicar el umbral de 6 síntomas (el de los niños) a un adulto, o rechazar el diagnóstico solo porque se evalúa por primera vez en la adultez.",
      "cita": [
        {
          "donde": "DSM-5-TR, criterios diagnósticos de TDAH (reproducidos en wvadhd.org, DSM-5-TR Criteria for Attention-Deficit/Hyperactivity Disorder)",
          "texto": "For older adolescents and adults (age 17 and older), at least five symptoms are required. ... Several inattentive or hyperactive-impulsive symptoms were present prior to age 12."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: el umbral de 6 síntomas es para niños; en adultos (≥17 años) basta con 5.",
        "No: el diagnóstico sí puede formalizarse en la adultez, siempre que haya evidencia de síntomas desde antes de los 12 años.",
        "Correcta: cumple el umbral de 5 síntomas para adultos, y hay evidencia retrospectiva de síntomas antes de los 12 años.",
        "No: el criterio exige evidencia de síntomas antes de los 12 años, no después; esta opción invierte el criterio."
      ]
    },
    {
      "id": "psq-c13",
      "tipo": "diagnostico",
      "topic": "Trastorno de pánico · Ataque de pánico aislado frente al trastorno",
      "difficulty": "residencia",
      "src": "dsm5tr",
      "vignette": "Hombre de 33 años tuvo un episodio único de taquicardia, disnea, sudoración y miedo intenso a morir que alcanzó su punto máximo en pocos minutos, hace <span class='hy'>2 semanas</span>, y se resolvió espontáneamente. Desde entonces no ha tenido más episodios, no le preocupa tener otro y no ha cambiado ninguna de sus actividades habituales. ¿Cumple los criterios diagnósticos de trastorno de pánico?",
      "options": [
        "Sí, un ataque de pánico ya es por sí solo diagnóstico de trastorno de pánico",
        "Sí, porque tuvo taquicardia, disnea y miedo intenso, que son suficientes",
        "No, falta el mes de preocupación persistente o el cambio de conducta tras el ataque",
        "No, porque los ataques de pánico no pueden ser episodios aislados"
      ],
      "correct": 2,
      "whyCorrect": "El ataque de pánico es una especificación de síntomas, no un diagnóstico por sí mismo. El trastorno de pánico requiere, además de ataques recurrentes e inesperados, que al menos uno sea seguido de 1 mes o más de preocupación persistente por tener más ataques, por sus consecuencias, o de un cambio de conducta desadaptativo relacionado (como evitación). Este paciente no cumple ese segundo criterio.",
      "pearl": "Un ataque de pánico aislado y sin secuelas conductuales/cognitivas no es trastorno de pánico; lo que define el trastorno es lo que pasa en el mes después del ataque.",
      "trap": "Diagnosticar trastorno de pánico solo por la presencia de un ataque de pánico, sin verificar el mes de preocupación persistente o cambio conductual que exige el criterio.",
      "cita": [
        {
          "donde": "StatPearls, Panic Disorder, NCBI Bookshelf NBK430973",
          "texto": "According to DSM 5 (Fifth Edition) criteria, at least one panic attack must be followed by one month or more of persistent concern over having more attacks, worry about the consequences of the attacks or maladaptive behavior such as avoidance of work or school activities."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: un ataque de pánico es un especificador de síntomas, no un diagnóstico por sí solo.",
        "No: los síntomas del ataque en sí no bastan; lo que falta es la secuela de al menos 1 mes.",
        "Correcta: falta el mes de preocupación persistente o cambio de conducta exigido tras el ataque.",
        "No: sí pueden ocurrir como episodios aislados; lo que determina el trastorno es lo que ocurre después."
      ]
    },
    {
      "id": "psq-c14",
      "tipo": "diagnostico",
      "topic": "Abstinencia alcohólica · Umbral diagnóstico de síntomas",
      "difficulty": "basica",
      "src": "dsm5tr",
      "vignette": "Hombre de 45 años con consumo crónico y abundante de alcohol suspendió el consumo hace <span class='hy'>18 horas</span>. Presenta temblor de manos, insomnio, náuseas y ansiedad, sin alucinaciones ni convulsiones. ¿Cumple los criterios diagnósticos de síndrome de abstinencia alcohólica?",
      "options": [
        "No, las alucinaciones o las convulsiones son obligatorias para el diagnóstico",
        "Sí, cumple el cese de consumo abundante más al menos 2 síntomas del criterio (tiene 4)",
        "No, se requieren al menos 4 síntomas, no 2, para el diagnóstico",
        "Sí, pero solo si los síntomas aparecen después de 72 horas de abstinencia"
      ],
      "correct": 1,
      "whyCorrect": "El criterio diagnóstico exige el cese o la reducción de un consumo de alcohol abundante y prolongado, más 2 o más de un listado de síntomas (autonómicos, temblor, insomnio, náuseas o vómito, alucinaciones transitorias, agitación psicomotora, ansiedad, o convulsiones) que se desarrollan en horas a pocos días tras el cese. Este paciente cumple ambos criterios con margen (4 síntomas, no solo 2).",
      "pearl": "Ni las alucinaciones ni las convulsiones son obligatorias: son síntomas posibles dentro de la lista, y basta con 2 cualesquiera de los 8 listados.",
      "trap": "Pensar que se necesitan los síntomas más graves (alucinaciones, convulsiones) para diagnosticar abstinencia, cuando el umbral real es solo 2 síntomas de una lista de 8, que pueden ser leves.",
      "cita": [
        {
          "donde": "DSM-5, criterios diagnósticos de abstinencia alcohólica (reproducidos en wikidoc.org, Alcohol withdrawal diagnostic criteria)",
          "texto": "A. Cessation of (or reduction in) alcohol use that has been heavy and prolonged. ... B. Two (or more) of the following, developing within several hours to a few days after the cessation of (or reduction in) alcohol use described in Criterion A: 1. Autonomic hyperactivity ... 2. Increased hand tremor. 3. Insomnia. 4. Nausea or vomiting. 5. Transient visual, tactile, or auditory hallucinations or illusions. 6. Psychomotor agitation. 7. Anxiety. 8. Generalized tonic-clonic seizures."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: las alucinaciones y convulsiones son solo 2 de los 8 síntomas posibles, no son obligatorias.",
        "Correcta: cumple el cese de consumo abundante más al menos 2 síntomas del listado (tiene 4).",
        "No: el umbral real son 2 síntomas, no 4.",
        "No: el criterio no exige un tiempo mínimo de 72 horas; los síntomas se desarrollan en horas a pocos días."
      ]
    },
    {
      "id": "psq-c15",
      "tipo": "conducta",
      "topic": "Riesgo suicida · Uso inapropiado de escalas de estratificación",
      "difficulty": "residencia",
      "src": "nice_ng225",
      "vignette": "Paciente que consulta a urgencias tras un episodio de autolesión. El equipo que lo atiende aplica una escala estructurada de estratificación de riesgo y, al obtener un puntaje de <span class='hy'>\"riesgo bajo\"</span>, decide dar de alta sin una evaluación clínica adicional. ¿Qué es lo incorrecto en esta conducta?",
      "options": [
        "Nada: las escalas de riesgo son la herramienta recomendada para decidir el alta",
        "Usar la escala para decidir el alta, en vez de una evaluación clínica individualizada",
        "El error fue no usar una escala distinta, más validada que la empleada",
        "El error fue no repetir la misma escala dos veces para confirmar el resultado"
      ],
      "correct": 1,
      "whyCorrect": "Las guías actuales son explícitas: no se deben usar herramientas ni escalas de evaluación de riesgo para predecir el suicidio futuro o la repetición de la autolesión, ni para decidir quién recibe tratamiento o quién es dado de alta, ni para clasificar a la persona en 'riesgo bajo/medio/alto' con ese fin. El error no es la escala elegida, sino usar cualquier escala con ese propósito.",
      "pearl": "Ninguna escala de estratificación (ni SAD PERSONS ni otra) debe decidir el alta o el tratamiento: la decisión es clínica e individualizada, no un puntaje.",
      "trap": "Pensar que el problema fue la escala específica o la falta de repetirla, cuando el problema de fondo es usar cualquier escala de este tipo para esa decisión.",
      "cita": [
        {
          "donde": "NICE NG225 Self-harm: assessment, management and preventing recurrence (2022), recomendaciones 1.6.1-1.6.2",
          "texto": "Do not use risk assessment tools and scales to predict future suicide or repetition of self-harm. Do not use risk assessment tools and scales to determine who should and should not be offered treatment or who should be discharged."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: las guías actuales desaconsejan explícitamente usar escalas de riesgo para decidir el alta.",
        "Correcta: el error es usar la escala para esa decisión, no cuál escala se usó.",
        "No: el problema no es la escala específica; es usar cualquier escala con ese propósito.",
        "No: repetir la escala no corrige el problema de fondo, que es depender de un puntaje para decidir el alta."
      ]
    },
    {
      "id": "psq-c16",
      "tipo": "diagnostico",
      "topic": "Síndrome neuroléptico maligno · Diferenciación del síndrome serotoninérgico",
      "difficulty": "dificil",
      "src": "ijtr_ss19",
      "vignette": "Paciente en tratamiento con un antipsicótico desde hace <span class='hy'>4 días</span> desarrolla, de forma progresiva, rigidez muscular, hipertermia y alteración del estado de conciencia. Al examen: hiporreflexia y rigidez tipo 'en tubo de plomo', sin clonus ni mioclonías. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Síndrome serotoninérgico, por la hipertermia y la rigidez muscular",
        "Hipertermia maligna, desencadenada por un anestésico inhalado o succinilcolina",
        "Toxicidad anticolinérgica, por la alteración del estado de conciencia",
        "Síndrome neuroléptico maligno, por el curso en días y la rigidez en tubo de plomo"
      ],
      "correct": 3,
      "whyCorrect": "El síndrome neuroléptico maligno (SNM) típicamente se instaura en días (no horas) tras el uso de un antagonista dopaminérgico, con disminución de la actividad neuromuscular (hipocinesia y rigidez 'en tubo de plomo'); la hiperreflexia y el clonus son raros en el SNM. El síndrome serotoninérgico, en cambio, suele instaurarse más rápido (usualmente en menos de 24 horas) y se caracteriza por hiperactividad neuromuscular (hiperreflexia, clonus, mioclonías).",
      "pearl": "SNM: días, hipocinesia, rigidez en tubo de plomo, hiporreflexia, sin clonus. Síndrome serotoninérgico: más rápido, hiperreflexia con clonus y mioclonías.",
      "trap": "Diagnosticar síndrome serotoninérgico solo por la hipertermia y la rigidez, sin notar que la ausencia de clonus/hiperreflexia y el curso en días apuntan a SNM.",
      "cita": [
        {
          "donde": "Scotton WJ, Hill LJ, Williams AC, Barnes NM, Serotonin Syndrome: Pathophysiology, Clinical Features, Management, and Potential Future Directions",
          "texto": "While SS is characterised by neuromuscular hyperactivity (hyperreflexia with clonus, myoclonus, and tremor), in NMS, there is usually decreased neuromuscular activity with extrapyramidal features (hypokinesia and lead-pipe rigidity). Importantly in NMS, hyperreflexia and clonus are rarely feature[d]. ... Established orthodoxy is that NMS develops over days to weeks while SS develops more rapidly (usually within 24 h)."
        }
      ],
      "verificado": "2026-12-14",
      "porOpcion": [
        "No: el síndrome serotoninérgico cursa con hiperreflexia y clonus, no con hiporreflexia.",
        "No: no hay exposición a anestésicos inhalados ni succinilcolina en este caso.",
        "No: la toxicidad anticolinérgica cursa con tono y reflejos normales, no con rigidez en tubo de plomo.",
        "Correcta: curso en días, hipocinesia, rigidez en tubo de plomo e hiporreflexia son el cuadro típico de SNM."
      ],
      "estado": "pendiente"
    },
{
 "id": "psq-c17",
 "topic": "Trastorno bipolar · manía en mujer en edad fértil",
 "difficulty": "residencia",
 "src": "oms_mhgap23",
 "vignette": "Mujer de 26 años, sin método anticonceptivo, con trastorno bipolar y <span class='hy'>episodio maníaco actual</span>. No está embarazada y requiere iniciar tratamiento farmacológico. ¿Cuál es la opción que debe evitarse?",
 "options": [
  "Valproato",
  "Quetiapina",
  "Aripiprazol",
  "Olanzapina"
 ],
 "correct": 0,
 "whyCorrect": "En la manía del adulto pueden ofrecerse antipsicóticos orales o estabilizadores, pero el ácido valproico no debe usarse en mujeres y niñas en edad fértil por el alto riesgo de defectos congénitos y trastornos del neurodesarrollo.",
 "pearl": "Mujer en edad fértil: sin valproato.",
 "trap": "Elegirlo por su eficacia antimaníaca sin mirar el potencial reproductivo.",
 "cita": [
  {
   "donde": "OMS, mhGAP guideline for mental, neurological and substance use disorders (2023), recomendación PSY7.2",
   "texto": "Valproic acid (sodium valproate) should not be used in women and girls of childbearing potential, owing to the high risk of birth defects and neurodevelopmental disorders in babies in utero."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: está contraindicado en edad fértil.",
  "No: es un antipsicótico oral recomendado en manía.",
  "No: es un antipsicótico oral recomendado en manía.",
  "No: es un antipsicótico oral recomendado en manía."
 ]
},
{
 "id": "psq-c18",
 "topic": "Trastorno bipolar · depresión bipolar y antidepresivos",
 "difficulty": "dificil",
 "src": "oms_mhgap23",
 "vignette": "Hombre de 34 años con trastorno bipolar, sin medicación, consulta por un <span class='hy'>episodio depresivo</span> moderado a grave. El tratante considera usar fluoxetina. ¿Cómo debe indicarse?",
 "options": [
  "Junto con un estabilizador del ánimo",
  "Sola, a la dosis usual antidepresiva",
  "Sola, a la mitad de la dosis habitual",
  "Alternada cada mes con venlafaxina"
 ],
 "correct": 0,
 "whyCorrect": "Si se elige fluoxetina o venlafaxina para la depresión bipolar, deben coadministrarse con un estabilizador del ánimo (quetiapina, olanzapina, carbamazepina, valproato o litio).",
 "pearl": "Antidepresivo en depresión bipolar: nunca sin estabilizador.",
 "trap": "Tratarla como una depresión unipolar.",
 "cita": [
  {
   "donde": "OMS, mhGAP guideline for mental, neurological and substance use disorders (2023), recomendación PSY9",
   "texto": "If fluoxetine or venlafaxine are chosen, they should be co-administered with a mood stabilizer (namely quetiapine, olanzapine, carbamazepine, valproic acid [sodium valproate], lithium)."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: con estabilizador.",
  "No: la monoterapia antidepresiva no es lo recomendado.",
  "No: bajar la dosis no reemplaza al estabilizador.",
  "No: ambas requieren estabilizador."
 ]
},
{
 "id": "psq-c19",
 "topic": "Trastorno bipolar · uso de litio sin laboratorio disponible",
 "difficulty": "residencia",
 "src": "oms_mhgap23",
 "vignette": "En un municipio apartado, un adulto con trastorno bipolar en remisión necesita tratamiento de mantenimiento. <span class='hy'>No es posible medir exámenes de laboratorio</span> en la región. ¿Qué es lo más apropiado respecto al litio?",
 "options": [
  "Evitarlo y usar otro estabilizador o antipsicótico",
  "Iniciarlo a dosis baja y vigilar solo por clínica",
  "Iniciarlo y controlar los niveles una vez al año",
  "Indicarlo en días alternos para reducir toxicidad"
 ],
 "correct": 0,
 "whyCorrect": "El litio es primera línea solo si hay monitorización clínica y de laboratorio; si los exámenes no están disponibles debe evitarse y considerar otros estabilizadores o antipsicóticos.",
 "pearl": "Sin laboratorio no hay litio.",
 "trap": "Sustituir la monitorización de laboratorio por vigilancia clínica.",
 "cita": [
  {
   "donde": "OMS, mhGAP guideline for mental, neurological and substance use disorders (2023), observaciones de PSY8",
   "texto": "If laboratory examinations are not available or feasible, lithium should be avoided and other mood stabilizers or antipsychotics should be considered."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: evitar el litio.",
  "No: la dosis baja no permite omitir el laboratorio.",
  "No: sin laboratorio no hay control posible.",
  "No: no corrige la falta de monitorización."
 ]
},
{
 "id": "psq-c20",
 "topic": "Trastorno bipolar · duración mínima del mantenimiento",
 "difficulty": "basica",
 "src": "oms_mhgap23",
 "vignette": "Adulto con trastorno bipolar que logró la <span class='hy'>remisión</span> de un episodio maníaco y tolera bien su estabilizador del ánimo. Pregunta por cuánto tiempo, como mínimo, debería considerarse el mantenimiento.",
 "options": [
  "1 mes",
  "3 meses",
  "6 meses",
  "24 meses"
 ],
 "correct": 2,
 "whyCorrect": "La terapia de mantenimiento con estabilizadores o antipsicóticos debe considerarse por al menos seis meses en adultos con trastorno bipolar en remisión.",
 "pearl": "Mantenimiento: mínimo seis meses, individualizando.",
 "trap": "Suspender al desaparecer los síntomas.",
 "cita": [
  {
   "donde": "OMS, mhGAP guideline for mental, neurological and substance use disorders (2023), recomendación PSY3",
   "texto": "Maintenance therapy with mood stabilizers or antipsychotic medicines should be considered for at least six months for adults with bipolar disorder in remission"
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "datos",
 "porOpcion": [
  "No: es insuficiente.",
  "No: es menor que el mínimo.",
  "Correcta: al menos seis meses.",
  "No: puede ser necesario, pero no es el mínimo señalado."
 ]
},
{
 "id": "psq-c21",
 "tipo": "diagnostico",
 "topic": "Catatonia · reconocimiento",
 "difficulty": "residencia",
 "src": "bap_cat23",
 "vignette": "Mujer de 27 años con depresión grave. Lleva 3 días sin hablar ni comer. <span class='hy'>Si le levantas el brazo, lo deja en esa posición</span>. Resiste las instrucciones. Signos vitales normales. ¿Qué diagnóstico haces?",
 "options": [
  "Síndrome neuroléptico maligno",
  "Delirium hipoactivo",
  "Catatonia",
  "Mutismo selectivo"
 ],
 "correct": 2,
 "whyCorrect": "Tiene mutismo, catalepsia y negativismo. Bastan tres signos de la lista para el diagnóstico.",
 "pearl": "Puede acompañar a la depresión, la manía, la psicosis o a una enfermedad médica.",
 "trap": "Asociar la catatonia solo con la esquizofrenia.",
 "cita": [
  {
   "donde": "Clinical Medicine 2023, resumen de la guía BAP de catatonia, recuadro 1",
   "texto": "Clinical picture dominated by at least three of the following clinical features"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: faltan la fiebre y el antipsicótico.",
  "No: la catalepsia y el negativismo orientan a otra causa.",
  "Correcta: cumple tres signos.",
  "No: no explica la catalepsia."
 ]
},
{
 "id": "psq-c22",
 "tipo": "diagnostico",
 "topic": "Catatonia · prueba diagnóstica",
 "difficulty": "dificil",
 "src": "bap_cat23",
 "vignette": "Hombre de 35 años inmóvil y mudo. Dudas si es catatonia. Registras los signos y aplicas <span class='hy'>lorazepam 2 mg intravenoso</span>. ¿Qué resultado apoya el diagnóstico?",
 "options": [
  "Menos signos, 50 %, a los 5 minutos",
  "Sedación profunda a los 5 minutos",
  "Menos signos, 10 %, a las 24 horas",
  "Ausencia de cambios a los 30 minutos"
 ],
 "correct": 0,
 "whyCorrect": "Una reducción de los signos del 50 % apoya el diagnóstico. Por vía intravenosa se evalúa a los 5 minutos.",
 "pearl": "Por vía intramuscular se espera 15 minutos y por vía oral 30.",
 "trap": "Tomar la sedación como respuesta positiva.",
 "cita": [
  {
   "donde": "Clinical Medicine 2023, resumen de la guía BAP de catatonia, sección Work-up",
   "texto": "a reduction in catatonic signs of 50% supports a diagnosis of catatonia"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es el criterio de respuesta.",
  "No: sedar no equivale a mejorar los signos.",
  "No: la respuesta es insuficiente y tardía.",
  "No: no apoya el diagnóstico."
 ]
},
{
 "id": "psq-c23",
 "tipo": "conducta",
 "topic": "Catatonia · tratamiento inicial",
 "difficulty": "residencia",
 "src": "bap_cat23",
 "vignette": "Mujer de 44 años con trastorno bipolar y catatonia confirmada. No tiene enfermedad respiratoria. ¿Qué <span class='hy'>fármaco inicias</span>?",
 "options": [
  "Haloperidol",
  "Biperideno",
  "Fluoxetina",
  "Lorazepam"
 ],
 "correct": 3,
 "whyCorrect": "El tratamiento específico son las benzodiacepinas, la terapia electroconvulsiva o ambas. El lorazepam es la más estudiada.",
 "pearl": "La causa de base se trata al mismo tiempo.",
 "trap": "Dar un antipsicótico como primera medida.",
 "cita": [
  {
   "donde": "Clinical Medicine 2023, resumen de la guía BAP de catatonia, sección Benzodiazepines",
   "texto": "lorazepam has been most studied and, thus, is the preferred option"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: aumenta el riesgo de síndrome neuroléptico maligno.",
  "No: trata la distonía por fármacos.",
  "No: no trata el cuadro agudo.",
  "Correcta: es el fármaco preferido."
 ]
},
{
 "id": "psq-c24",
 "tipo": "conducta",
 "topic": "Catatonia · respuesta parcial al lorazepam",
 "difficulty": "avanzada",
 "src": "bap_cat23",
 "vignette": "Hombre de 29 años con catatonia. Recibe <span class='hy'>lorazepam 4 mg al día, con mejoría parcial y sin sedación</span>. Respira bien. ¿Cuál es el siguiente paso?",
 "options": [
  "Suspenderlo por falla",
  "Subir la dosis de lorazepam",
  "Cambiar a olanzapina",
  "Mantener la dosis 4 semanas"
 ],
 "correct": 1,
 "whyCorrect": "La dosis se sube hasta que el cuadro ceda, aparezca sedación o se llegue al menos a 16 mg al día.",
 "pearl": "El retiro también debe ser gradual.",
 "trap": "Declarar falla con una dosis baja.",
 "cita": [
  {
   "donde": "Clinical Medicine 2023, resumen de la guía BAP de catatonia, sección Benzodiazepines",
   "texto": "until catatonia is fully treated, sedation occurs or dose reaches at least 16 mg/day"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: aún no se ha completado la titulación.",
  "Correcta: hay margen y tolera el fármaco.",
  "No: el antipsicótico exige cautela en catatonia.",
  "No: prolonga un cuadro con complicaciones."
 ]
},
{
 "id": "psq-c25",
 "tipo": "conducta",
 "topic": "Catatonia · enfermedad respiratoria grave",
 "difficulty": "avanzada",
 "src": "bap_cat23",
 "vignette": "Hombre de 61 años con <span class='hy'>EPOC grave e hipercapnia</span>. Presenta catatonia y no come ni bebe. ¿Qué tratamiento específico prefieres?",
 "options": [
  "Lorazepam en dosis altas",
  "Clonazepam nocturno",
  "Terapia electroconvulsiva",
  "Haloperidol intramuscular"
 ],
 "correct": 2,
 "whyCorrect": "En enfermedad respiratoria grave se prefiere la terapia electroconvulsiva. Las benzodiacepinas pueden deprimir la respiración.",
 "pearl": "Se usa la forma bilateral, mínimo dos veces por semana.",
 "trap": "Dar benzodiacepinas sin valorar la función respiratoria.",
 "cita": [
  {
   "donde": "Clinical Medicine 2023, resumen de la guía BAP de catatonia, tabla 2",
   "texto": "Consider ECT, rather than benzodiazepines, in severe respiratory disease"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: puede agravar la hipercapnia.",
  "No: tiene el mismo riesgo respiratorio.",
  "Correcta: evita la depresión respiratoria.",
  "No: el antipsicótico exige cautela."
 ]
},
{
 "id": "psq-c26",
 "tipo": "conducta",
 "topic": "Catatonia · primer episodio sin causa clara",
 "difficulty": "dificil",
 "src": "bap_cat23",
 "vignette": "Mujer de 22 años sin antecedentes. En una semana presentó <span class='hy'>ansiedad, movimientos anormales de la boca, una convulsión</span> y ahora catatonia. La resonancia es normal. ¿Qué estudio orienta la causa?",
 "options": [
  "Anticuerpos contra el receptor NMDA",
  "Niveles de ceruloplasmina",
  "Polisomnografía nocturna",
  "Electromiografía de los cuatro miembros"
 ],
 "correct": 0,
 "whyCorrect": "La encefalitis autoinmune, sobre todo contra el receptor NMDA, es una causa importante de catatonia. Los anticuerpos se buscan en suero y, en lo posible, en líquido cefalorraquídeo.",
 "pearl": "En los servicios médicos, las causas médicas son al menos tan frecuentes como las psiquiátricas.",
 "trap": "Remitir a psiquiatría sin estudiar causas médicas.",
 "cita": [
  {
   "donde": "Clinical Medicine 2023, resumen de la guía BAP de catatonia, recuadro 3",
   "texto": "consider assessing for antibodies to the NMDA receptor and other relevant antibodies in the serum and ideally in cerebrospinal fluid"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: el cuadro sugiere encefalitis autoinmune.",
  "No: la evolución no sugiere enfermedad de Wilson.",
  "No: no orienta la causa.",
  "No: no estudia una encefalitis."
 ]
},
{
 "id": "psq-c27",
 "tipo": "conducta",
 "topic": "Catatonia · catatonia tras suspender un fármaco",
 "difficulty": "avanzada",
 "src": "bap_cat23",
 "vignette": "Hombre de 39 años con esquizofrenia, estable por años. <span class='hy'>Dejó la clozapina hace 5 días porque se le acabó</span>. No tuvo efectos adversos. Presenta catatonia sin fiebre. Además del lorazepam, ¿qué consideras?",
 "options": [
  "Iniciar haloperidol de depósito",
  "Iniciar biperideno",
  "Suspender todo antipsicótico por un año",
  "Reiniciar pronto la clozapina"
 ],
 "correct": 3,
 "whyCorrect": "El retiro de clozapina puede causar catatonia. Si no se suspendió por un efecto adverso grave, se reinicia pronto.",
 "pearl": "El retiro de benzodiacepinas también puede causarla.",
 "trap": "No preguntar por fármacos suspendidos.",
 "cita": [
  {
   "donde": "Clinical Medicine 2023, resumen de la guía BAP de catatonia, sección Treatment considerations",
   "texto": "If clozapine has recently been discontinued for reasons other than for severe adverse effects, prompt reinstatement should be considered"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: aumenta el riesgo de síndrome neuroléptico maligno.",
  "No: no trata el retiro de clozapina.",
  "No: deja la psicosis sin tratamiento.",
  "Correcta: corrige la causa probable."
 ]
},
{
 "id": "psq-c28",
 "tipo": "conducta",
 "topic": "Catatonia · complicaciones médicas",
 "difficulty": "dificil",
 "src": "bap_cat23",
 "vignette": "Mujer de 50 años con catatonia, <span class='hy'>inmóvil en cama desde hace 6 días</span>. Recibe lorazepam y líquidos. Tiene función renal normal y no hay sangrado. ¿Qué medida agregas?",
 "options": [
  "Restricción de líquidos",
  "Tromboprofilaxis",
  "Sujeción mecánica",
  "Antibiótico profiláctico"
 ],
 "correct": 1,
 "whyCorrect": "La inmovilidad aumenta el riesgo de trombosis venosa y embolia pulmonar. La prevención hace parte del manejo.",
 "pearl": "También se previenen las úlceras por presión y se asegura la nutrición.",
 "trap": "Tratar solo los signos psiquiátricos.",
 "cita": [
  {
   "donde": "Clinical Medicine 2023, resumen de la guía BAP de catatonia, sección Treatment considerations",
   "texto": "Prevention and management of medical complications can include thromboprophylaxis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: aumenta el riesgo de lesión renal.",
  "Correcta: previene la trombosis.",
  "No: agrava la inmovilidad.",
  "No: no se da sin infección."
 ]
},
{
 "id": "psq-c29",
 "tipo": "conducta",
 "topic": "Insomnio · tratamiento inicial",
 "difficulty": "residencia",
 "src": "aasm_ins26",
 "vignette": "Mujer de 43 años con dificultad para conciliar el sueño desde hace 8 meses y <span class='hy'>cansancio marcado en el día</span>. No toma fármacos ni tiene otra enfermedad. Puede asistir a terapia. ¿Qué ofreces primero?",
 "options": [
  "Zolpidem cada noche",
  "Terapia cognitivo-conductual más zolpidem",
  "Educación en higiene del sueño",
  "Terapia cognitivo-conductual sola"
 ],
 "correct": 3,
 "whyCorrect": "La terapia cognitivo-conductual para insomnio sola va antes que la combinación. Agregar un fármaco no mejora de forma relevante la gravedad ni los síntomas del día.",
 "pearl": "El orden es: terapia sola, luego combinación, luego fármaco solo.",
 "trap": "Pensar que combinar desde el inicio rinde más.",
 "cita": [
  {
   "donde": "Guía AASM 2026 de tratamiento combinado del insomnio, Recomendación 2",
   "texto": "the AASM suggests against the use of combination treatment of CBT-I plus insomnia medication over CBT-I alone"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el fármaco solo es la última de las tres opciones.",
  "No: no supera a la terapia sola.",
  "No: no se aconseja como tratamiento único.",
  "Correcta: es la opción preferida."
 ]
},
{
 "id": "psq-c30",
 "tipo": "conducta",
 "topic": "Insomnio · paciente que ya toma un hipnótico",
 "difficulty": "dificil",
 "src": "aasm_ins26",
 "vignette": "Hombre de 55 años con insomnio crónico. Toma <span class='hy'>zolpidem hace 4 meses y sigue con despertares</span>. No ronca ni tiene depresión. ¿Qué ajuste haces?",
 "options": [
  "Agregar terapia cognitivo-conductual",
  "Agregar trazodona",
  "Cambiar a difenhidramina",
  "Cambiar a melatonina nocturna"
 ],
 "correct": 0,
 "whyCorrect": "La combinación supera al fármaco solo en gravedad del insomnio y continuidad del sueño. De ahí se infiere que sumar la terapia ayuda a quien ya toma un hipnótico.",
 "pearl": "La recomendación es condicional y con baja certeza de la evidencia.",
 "trap": "Sumar o cambiar fármacos sin ofrecer terapia.",
 "cita": [
  {
   "donde": "Guía AASM 2026 de tratamiento combinado del insomnio, sección Discussion",
   "texto": "adding CBT-I to existing pharmacotherapy would be beneficial in such cases"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: mejora lo que el fármaco no resolvió.",
  "No: hay recomendación condicional en contra.",
  "No: hay recomendación condicional en contra.",
  "No: hay recomendación condicional en contra."
 ]
},
{
 "id": "psq-c31",
 "tipo": "conducta",
 "topic": "Insomnio · cuándo pedir estudio del sueño",
 "difficulty": "residencia",
 "src": "aasm_ins26",
 "vignette": "Cuatro adultos consultan por insomnio de más de 3 meses. ¿En cuál <span class='hy'>pides un estudio objetivo del sueño</span>?",
 "options": [
  "Mujer de 30 años que tarda 2 horas en dormirse",
  "Hombre de 51 años que ronca y hace pausas",
  "Mujer de 45 años con ansiedad y despertares",
  "Hombre de 62 años que despierta a las 4 a. m."
 ],
 "correct": 1,
 "whyCorrect": "El insomnio crónico se diagnostica con la historia clínica. El estudio se pide si se sospecha otro trastorno, como la apnea del sueño.",
 "pearl": "El ronquido con pausas orienta a un trastorno respiratorio del sueño.",
 "trap": "Pedir polisomnografía a todo paciente con insomnio.",
 "cita": [
  {
   "donde": "Guía AASM 2026 de tratamiento combinado del insomnio, sección Introduction",
   "texto": "best practice recommends objective sleep testing in patients with high suspicion of another sleep disorder"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es insomnio de conciliación y basta la historia.",
  "Correcta: sugiere apnea del sueño.",
  "No: la ansiedad se evalúa en la consulta.",
  "No: es despertar precoz y basta la historia."
 ]
},
{
 "id": "psq-c32",
 "tipo": "conducta",
 "topic": "Insomnio · cuándo combinar desde el inicio",
 "difficulty": "avanzada",
 "src": "aasm_ins26",
 "vignette": "Operador de grúa de 38 años con insomnio crónico. Tiene pocos síntomas en el día, pero <span class='hy'>necesita aumentar pronto las horas de sueño</span> por su trabajo. Acepta la terapia. ¿Qué opción es razonable?",
 "options": [
  "Terapia de relajación sola",
  "Higiene del sueño más valeriana",
  "Terapia cognitivo-conductual más hipnótico",
  "Hipnótico solo por tiempo indefinido"
 ],
 "correct": 2,
 "whyCorrect": "La combinación es razonable si se valora más aumentar temprano el tiempo total de sueño y menos la mejoría de los síntomas del día.",
 "pearl": "Los oficios con riesgo de accidente son un ejemplo que da la guía.",
 "trap": "Aplicar la preferencia por la terapia sola sin mirar lo que el paciente necesita.",
 "cita": [
  {
   "donde": "Guía AASM 2026 de tratamiento combinado del insomnio, Recomendación 2, comentario",
   "texto": "Patients who place higher value on increasing total sleep time early in the course of treatment"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no busca aumentar pronto el sueño total.",
  "No: ninguna de las dos se aconseja sola.",
  "Correcta: responde a esa prioridad.",
  "No: la combinación supera al fármaco solo."
 ]
},
{
 "id": "psq-c33",
 "tipo": "conducta",
 "topic": "Insomnio · terapia de un solo componente",
 "difficulty": "dificil",
 "src": "aasm_ins26",
 "vignette": "Mujer de 49 años con insomnio crónico. En su municipio <span class='hy'>no hay terapia cognitivo-conductual completa</span> y no desea hipnóticos. ¿Qué intervención única tiene recomendación a favor?",
 "options": [
  "Control de estímulos",
  "Higiene del sueño",
  "Difenhidramina",
  "Valeriana"
 ],
 "correct": 0,
 "whyCorrect": "El control de estímulos, la restricción del sueño y la relajación tienen recomendación condicional a favor como terapia única.",
 "pearl": "La higiene del sueño como único tratamiento tiene recomendación condicional en contra.",
 "trap": "Entregar una hoja de higiene del sueño y dar por tratado el insomnio.",
 "cita": [
  {
   "donde": "Guía AASM 2026 de tratamiento combinado del insomnio, sección Introduction",
   "texto": "the single-component therapies stimulus control, sleep restriction therapy, and relaxation therapy"
  },
  {
   "donde": "Guía AASM 2026 de tratamiento combinado del insomnio, sección Introduction",
   "texto": "received a conditional recommendation against its use as a single-component treatment"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: sirve como componente único.",
  "No: sola no se aconseja.",
  "No: hay recomendación condicional en contra.",
  "No: hay recomendación condicional en contra."
 ]
},
{
 "id": "psq-c34",
 "tipo": "diagnostico",
 "topic": "Personalidad límite · reconocimiento",
 "difficulty": "residencia",
 "src": "cns_tlp23",
 "vignette": "Mujer de 23 años con <span class='hy'>cambios de ánimo que duran horas</span> tras peleas con su pareja. Tiene relaciones inestables, atracones, cortes repetidos en los brazos y dudas sobre quién es. Así ha sido desde la adolescencia. ¿Qué diagnóstico explica el cuadro?",
 "options": [
  "Trastorno bipolar tipo II",
  "Trastorno límite de la personalidad",
  "Trastorno depresivo mayor",
  "Trastorno histriónico de la personalidad"
 ],
 "correct": 1,
 "whyCorrect": "Reúne desregulación emocional, impulsividad e inestabilidad de la identidad y de las relaciones.",
 "pearl": "Los cambios duran horas y dependen de lo que pasa con otras personas.",
 "trap": "Llamar bipolaridad a cambios de ánimo de pocas horas.",
 "cita": [
  {
   "donde": "CNS Drugs 2023, Borderline Personality Disorder, sección Introduction",
   "texto": "emotion dysregulation (intense, rapidly changing emotions), impulsivity"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la hipomanía dura días, no horas.",
  "Correcta: explica todo el patrón.",
  "No: no explica la impulsividad ni la identidad inestable.",
  "No: predomina la búsqueda de atención, no la autolesión."
 ]
},
{
 "id": "psq-c35",
 "tipo": "conducta",
 "topic": "Personalidad límite · tratamiento de base",
 "difficulty": "residencia",
 "src": "cns_tlp23",
 "vignette": "Hombre de 27 años con trastorno límite de la personalidad, <span class='hy'>sin otro trastorno mental</span>. Tiene impulsividad y peleas frecuentes. ¿Cuál es el tratamiento de base?",
 "options": [
  "Terapia dialéctica conductual",
  "Quetiapina en dosis baja",
  "Lamotrigina",
  "Fluoxetina"
 ],
 "correct": 0,
 "whyCorrect": "La base es una psicoterapia específica. Ningún psicofármaco tiene aprobación para este trastorno.",
 "pearl": "La terapia basada en la mentalización es otra opción con evidencia.",
 "trap": "Formular un fármaco para cada síntoma y terminar en polifarmacia.",
 "cita": [
  {
   "donde": "CNS Drugs 2023, Borderline Personality Disorder, Resumen",
   "texto": "The prescription of medications should be considered only as an adjunct to BPD-specific psychotherapy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es una psicoterapia con evidencia.",
  "No: a lo sumo es un complemento.",
  "No: un ensayo grande no mostró beneficio.",
  "No: se usa mucho, pero con poca evidencia."
 ]
},
{
 "id": "psq-c36",
 "tipo": "conducta",
 "topic": "Personalidad límite · tristeza de pocos días",
 "difficulty": "dificil",
 "src": "cns_tlp23",
 "vignette": "Mujer de 25 años con trastorno límite de la personalidad en psicoterapia. Lleva <span class='hy'>2 días muy triste desde que discutió con su hermana</span> y se hizo cortes superficiales. No tiene plan suicida. ¿Qué haces?",
 "options": [
  "Iniciar sertralina",
  "Iniciar valproato",
  "Intervención psicoterapéutica de crisis",
  "Agregar olanzapina a la terapia"
 ],
 "correct": 2,
 "whyCorrect": "Es una microdepresión: breve, ligada a un conflicto y con autolesión. Suele responder a la intervención psicoterapéutica de crisis y poco a los antidepresivos.",
 "pearl": "La duración ayuda a separarla de la depresión mayor.",
 "trap": "Diagnosticar depresión mayor con dos días de síntomas.",
 "cita": [
  {
   "donde": "CNS Drugs 2023, Borderline Personality Disorder, Tabla 1",
   "texto": "Often respond to psychotherapeutic crisis interventions, but limited clinical response to antidepressants"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la respuesta a antidepresivos es limitada.",
  "No: no trata una crisis breve.",
  "Correcta: es lo que suele resolverla.",
  "No: suma un fármaco sin indicación."
 ]
},
{
 "id": "psq-c37",
 "tipo": "conducta",
 "topic": "Personalidad límite · con depresión leve a moderada",
 "difficulty": "dificil",
 "src": "cns_tlp23",
 "vignette": "Mujer de 30 años con trastorno límite de la personalidad. Presenta un <span class='hy'>episodio depresivo mayor moderado</span> de 4 semanas, sin riesgo suicida inminente. No recibe tratamiento. ¿Qué indicas primero?",
 "options": [
  "Venlafaxina en dosis crecientes",
  "Escitalopram más quetiapina",
  "Escitalopram en dosis usual",
  "Psicoterapia específica del trastorno"
 ],
 "correct": 3,
 "whyCorrect": "En un episodio leve a moderado la primera línea es la psicoterapia específica. El antidepresivo se considera si el episodio es grave o no mejora.",
 "pearl": "Tratar el trastorno de personalidad también favorece la remisión de la depresión.",
 "trap": "Empezar por el fármaco en todo episodio depresivo.",
 "cita": [
  {
   "donde": "CNS Drugs 2023, Borderline Personality Disorder, sección Comorbid Mood Disorders",
   "texto": "the recommended first-line treatment for a patient with BPD with a mild–moderate MDD episode is BPD-specific psychotherapy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es segunda línea entre los antidepresivos.",
  "No: es polifarmacia desde el inicio.",
  "No: se deja para episodio grave o sin respuesta.",
  "Correcta: es la primera línea en este grado."
 ]
},
{
 "id": "psq-c38",
 "tipo": "conducta",
 "topic": "Personalidad límite · elección del antidepresivo",
 "difficulty": "dificil",
 "src": "cns_tlp23",
 "vignette": "Hombre de 32 años con trastorno límite de la personalidad y depresión mayor grave. Ya está en psicoterapia y tuvo <span class='hy'>dos intoxicaciones voluntarias con fármacos</span>. ¿Qué antidepresivo eliges?",
 "options": [
  "Amitriptilina",
  "Clomipramina",
  "Sertralina",
  "Tranilcipromina"
 ],
 "correct": 2,
 "whyCorrect": "Se evita un fármaco peligroso en sobredosis. Los inhibidores de la recaptación de serotonina son la primera línea.",
 "pearl": "Conviene suspender lo que no funcione y no acumular antidepresivos.",
 "trap": "Formular un tricíclico a quien tiene riesgo de intoxicarse.",
 "cita": [
  {
   "donde": "CNS Drugs 2023, Borderline Personality Disorder, sección Comorbid Mood Disorders",
   "texto": "are not recommended due to the risk of overdose, lower tolerability profiles, and potential adverse reactions"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es un tricíclico, riesgoso en sobredosis.",
  "No: es un tricíclico, riesgoso en sobredosis.",
  "Correcta: es de primera línea y más segura.",
  "No: es un inhibidor de la monoaminooxidasa."
 ]
},
{
 "id": "psq-c39",
 "tipo": "conducta",
 "topic": "Personalidad límite · con ansiedad",
 "difficulty": "dificil",
 "src": "cns_tlp23",
 "vignette": "Mujer de 28 años con trastorno límite de la personalidad y ansiedad generalizada que <span class='hy'>no cede con la psicoterapia</span>. Pide un fármaco. ¿Qué formulas junto con la terapia?",
 "options": [
  "Alprazolam",
  "Venlafaxina",
  "Clonazepam",
  "Imipramina"
 ],
 "correct": 1,
 "whyCorrect": "Los inhibidores de la recaptación de serotonina, o de serotonina y noradrenalina, son la primera línea farmacológica para la ansiedad.",
 "pearl": "Las benzodiacepinas pueden causar adicción, desinhibición y más conducta suicida.",
 "trap": "Formular una benzodiacepina porque alivia rápido.",
 "cita": [
  {
   "donde": "CNS Drugs 2023, Borderline Personality Disorder, sección Comorbid Anxiety Disorders",
   "texto": "All clinical guidelines advise against the use of benzodiazepines due to their addictive potential"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es una benzodiacepina.",
  "Correcta: tiene el grado más alto de recomendación.",
  "No: es una benzodiacepina.",
  "No: es un tricíclico, con más efectos adversos."
 ]
},
{
 "id": "psq-c40",
 "tipo": "conducta",
 "topic": "Personalidad límite · con trastorno por consumo de alcohol",
 "difficulty": "avanzada",
 "src": "cns_tlp23",
 "vignette": "Hombre de 35 años con trastorno límite de la personalidad y trastorno por consumo de alcohol. Terminó la desintoxicación y está en psicoterapia. ¿Qué haces para <span class='hy'>prevenir recaídas</span>?",
 "options": [
  "Ofrecer naltrexona",
  "Esperar a que remita el trastorno límite",
  "Dar diazepam de mantenimiento",
  "Dar quetiapina como primera opción"
 ],
 "correct": 0,
 "whyCorrect": "Estos pacientes se benefician de los fármacos para el alcohol igual que quienes no tienen el trastorno límite. Se deben ofrecer.",
 "pearl": "El acamprosato y el disulfiram son otras opciones.",
 "trap": "Negar el tratamiento por el diagnóstico de personalidad.",
 "cita": [
  {
   "donde": "CNS Drugs 2023, Borderline Personality Disorder, sección Comorbid Substance Use Disorders",
   "texto": "which include disulfiram, naltrexone, and acamprosate for relapse prevention, should always be offered to these patients"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: tiene el mismo beneficio que en otros pacientes.",
  "No: retrasa un tratamiento útil.",
  "No: conviene limitar los sedantes.",
  "No: es un uso no aprobado, para considerar después."
 ]
},
{
 "id": "psq-c41",
 "tipo": "diagnostico",
 "topic": "Anorexia nerviosa · peso todavía normal",
 "difficulty": "dificil",
 "src": "cfp_an23",
 "vignette": "Adolescente de 16 años que bajó del percentil 95 al 50 de peso en 7 meses. Ayuna, <span class='hy'>teme engordar y se ve gorda</span> pese a tener un peso normal para la edad. No tiene atracones ni purgas. ¿Cuál es el diagnóstico?",
 "options": [
  "Bulimia nerviosa",
  "Anorexia nerviosa atípica",
  "Trastorno por atracón",
  "Dieta sin trastorno"
 ],
 "correct": 1,
 "whyCorrect": "Cumple los criterios de anorexia, salvo el bajo peso. El riesgo por desnutrición es similar.",
 "pearl": "La pérdida de peso en quien tenía obesidad suele felicitarse y no estudiarse.",
 "trap": "Descartar un trastorno alimentario porque el índice de masa corporal es normal.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2023, Approach to anorexia nervosa, sección Definitions",
   "texto": "loses a considerable amount of weight but nonetheless remains in a range considered healthy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: faltan atracones y conductas para compensarlos.",
  "Correcta: la pérdida es grande y el peso sigue en rango normal.",
  "No: no hay atracones.",
  "No: hay miedo a engordar y distorsión de la imagen."
 ]
},
{
 "id": "psq-c42",
 "tipo": "diagnostico",
 "topic": "Anorexia nerviosa · subtipo",
 "difficulty": "residencia",
 "src": "cfp_an23",
 "vignette": "Mujer de 17 años con bajo peso, miedo a engordar y distorsión de su imagen. En los últimos 3 meses <span class='hy'>se provoca el vómito cuatro veces por semana</span>. ¿Cómo la clasificas?",
 "options": [
  "Anorexia nerviosa restrictiva",
  "Bulimia nerviosa",
  "Anorexia nerviosa atípica",
  "Anorexia nerviosa con purgas"
 ],
 "correct": 3,
 "whyCorrect": "El subtipo se define por lo que hizo en los últimos 3 meses. El bajo peso separa este cuadro de la bulimia.",
 "pearl": "Los callos en los nudillos y las glándulas salivales grandes orientan a purga grave.",
 "trap": "Diagnosticar bulimia por el vómito sin mirar el peso.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2023, Approach to anorexia nervosa, Recuadro 1",
   "texto": "Binge-eating and purging type—during the past 3 mo has regularly engaged in binge eating or purging"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ese subtipo no tiene purgas regulares.",
  "No: en la bulimia no hay peso bajo.",
  "No: en la atípica el peso está en rango normal.",
  "Correcta: hay bajo peso y purgas regulares."
 ]
},
{
 "id": "psq-c43",
 "tipo": "conducta",
 "topic": "Anorexia nerviosa · criterio de hospitalización",
 "difficulty": "dificil",
 "src": "cfp_an23",
 "vignette": "Cuatro adolescentes con anorexia nerviosa consultan el mismo día. Todas están alertas y tienen electrolitos normales. ¿A cuál <span class='hy'>hospitalizas</span>?",
 "options": [
  "Peso en 85 % de la meta",
  "Presión arterial de 100/65 mm Hg",
  "Frecuencia de 44 por minuto en el día",
  "Temperatura de 36,2 °C"
 ],
 "correct": 2,
 "whyCorrect": "Una frecuencia menor de 50 por minuto en el día es indicación de hospitalizar.",
 "pearl": "También lo son menos de 75 % del peso meta, presión menor de 90/60 mm Hg y temperatura menor de 35,6 °C.",
 "trap": "Atribuir la bradicardia a que hace mucho ejercicio.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2023, Approach to anorexia nervosa, Recuadro 2",
   "texto": "Heart rate <50 BPM in the daytime or <45 BPM overnight"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el corte es menos de 75 %.",
  "No: el corte es menos de 90/60 mm Hg.",
  "Correcta: está por debajo de 50 en el día.",
  "No: el corte es menos de 35,6 °C."
 ]
},
{
 "id": "psq-c44",
 "tipo": "conducta",
 "topic": "Anorexia nerviosa · tratamiento ambulatorio",
 "difficulty": "residencia",
 "src": "cfp_an23",
 "vignette": "Niña de 14 años con anorexia nerviosa, estable y <span class='hy'>sin criterios de hospitalización</span>. Vive con sus padres, que quieren ayudar. ¿Qué tratamiento propones?",
 "options": [
  "Terapia basada en la familia con renutrición",
  "Fluoxetina con control mensual",
  "Olanzapina como único tratamiento",
  "Psicoterapia individual sin los padres"
 ],
 "correct": 0,
 "whyCorrect": "La renutrición y la psicoterapia son la base. En adolescentes la terapia basada en la familia es la más eficaz.",
 "pearl": "Al inicio los cuidadores supervisan 3 comidas y 3 refrigerios al día.",
 "trap": "Dejar que la paciente maneje sola su alimentación desde el comienzo.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2023, Approach to anorexia nervosa, sección Outpatient treatment overview",
   "texto": "The core components of treatment are renourishment and psychotherapy, with family-based therapy being the most effective treatment"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: une las dos bases del tratamiento.",
  "No: el antidepresivo ayuda poco con desnutrición.",
  "No: es un complemento con evidencia en desarrollo.",
  "No: deja por fuera a los cuidadores."
 ]
},
{
 "id": "psq-c45",
 "tipo": "conducta",
 "topic": "Anorexia nerviosa · antidepresivo",
 "difficulty": "dificil",
 "src": "cfp_an23",
 "vignette": "Adolescente de 15 años con anorexia nerviosa y peso en 78 % de la meta. Desde que perdió peso está <span class='hy'>triste y ansiosa</span>. No tiene ideas suicidas y no tenía síntomas antes. ¿Qué haces con el ánimo?",
 "options": [
  "Iniciar fluoxetina ya",
  "Renutrir y volver a evaluar",
  "Iniciar bupropión ya",
  "Iniciar alprazolam"
 ],
 "correct": 1,
 "whyCorrect": "La desnutrición causa ansiedad, tristeza e irritabilidad. El antidepresivo da poco beneficio hasta que el cerebro se renutre.",
 "pearl": "Se considera si hay una comorbilidad clara y el peso ya se acerca a la meta.",
 "trap": "Formular un antidepresivo en la primera consulta.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2023, Approach to anorexia nervosa, sección Pharmacotherapy",
   "texto": "Antidepressants confer limited benefit until the brain has been renourished"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: rinde poco con este peso.",
  "Correcta: los síntomas pueden mejorar al recuperar peso.",
  "No: es un antidepresivo y rinde poco con este peso.",
  "No: no trata la causa."
 ]
},
{
 "id": "psq-c46",
 "tipo": "conducta",
 "topic": "Anorexia nerviosa · meta de peso",
 "difficulty": "dificil",
 "src": "cfp_an23",
 "vignette": "Adolescente de 15 años con anorexia nerviosa. Creció por el <span class='hy'>percentil 75 de peso hasta los 13 años</span> y hoy está en el 20. ¿Cómo fijas la meta de peso?",
 "options": [
  "Percentil 50 para la edad",
  "Peso que ella acepte",
  "Su curva previa de crecimiento",
  "Peso mínimo sin bradicardia"
 ],
 "correct": 2,
 "whyCorrect": "Se proyecta el peso que tendría si hubiera seguido en su propia curva.",
 "pearl": "El regreso de la menstruación también indica que se acerca a la meta.",
 "trap": "Usar el percentil 50 como meta para todas las pacientes.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2023, Approach to anorexia nervosa, sección Initial assessment",
   "texto": "using a patient’s prior growth curve to project weight as if they had continued to grow along their curve without weight loss"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: queda por debajo de lo que le corresponde.",
  "No: la enfermedad distorsiona esa decisión.",
  "Correcta: es la referencia propia de la paciente.",
  "No: la estabilidad no equivale a recuperación."
 ]
},
{
 "id": "psq-c47",
 "tipo": "conducta",
 "topic": "Anorexia nerviosa · riesgo al renutrir",
 "difficulty": "avanzada",
 "src": "cfp_an23",
 "vignette": "Niña de 13 años con anorexia nerviosa y peso en <span class='hy'>70 % de la meta</span>. Frecuencia de 58 por minuto, presión de 96/62 mm Hg y electrolitos normales. ¿Dónde inicias la renutrición?",
 "options": [
  "En casa con control semanal",
  "En casa con control cada 2 semanas",
  "En hospital de día sin laboratorio",
  "Hospitalizada"
 ],
 "correct": 3,
 "whyCorrect": "Con menos de 75 % del peso meta hay riesgo de síndrome de realimentación. Se renutre en el hospital.",
 "pearl": "En el manejo ambulatorio los exámenes se repiten al menos cada mes al comienzo.",
 "trap": "Tranquilizarse porque los electrolitos están normales antes de alimentar.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2023, Approach to anorexia nervosa, sección Monitoring",
   "texto": "generally those with a higher degree of malnutrition at presentation (ie, <75% TGW), should be admitted for renourishment"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el riesgo exige vigilancia en el hospital.",
  "No: es un control muy espaciado para este riesgo.",
  "No: se deben vigilar los electrolitos.",
  "Correcta: está por debajo de 75 % de la meta."
 ]
},
{
 "id": "psq-c48",
 "tipo": "datos",
 "topic": "Anorexia nerviosa · tamizaje",
 "difficulty": "residencia",
 "src": "cfp_an23",
 "vignette": "En una consulta de adolescentes quieres aplicar un <span class='hy'>cuestionario corto de 5 preguntas</span> para detectar anorexia nerviosa. ¿Cuál usas?",
 "options": [
  "SCOFF",
  "CRAFFT",
  "PHQ-9",
  "GAD-7"
 ],
 "correct": 0,
 "whyCorrect": "El SCOFF tiene 5 preguntas y alta sensibilidad para anorexia nerviosa.",
 "pearl": "Un resultado positivo obliga a preguntar por ingesta, peso, imagen corporal y purgas.",
 "trap": "Usar una escala de ánimo para buscar un trastorno alimentario.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2023, Approach to anorexia nervosa, sección Screening for EDs in adolescents",
   "texto": "The British 5-item SCOFF questionnaire is a commonly used screening tool with high sensitivity for AN"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es el cuestionario para este fin.",
  "No: detecta consumo de sustancias.",
  "No: detecta depresión.",
  "No: detecta ansiedad."
 ]
},
{
 "id": "psq-c49",
 "tipo": "diagnostico",
 "topic": "Consumo de alcohol · gravedad del trastorno",
 "difficulty": "residencia",
 "src": "cmaj_oh23",
 "vignette": "Hombre de 40 años. En el último año bebió más de lo planeado, intentó dejarlo sin lograrlo, faltó al trabajo por beber y siguió pese a peleas con su pareja. <span class='hy'>Cumple 4 criterios</span>. ¿Cómo lo clasificas?",
 "options": [
  "Consumo de bajo riesgo",
  "Trastorno leve",
  "Trastorno moderado",
  "Trastorno grave"
 ],
 "correct": 2,
 "whyCorrect": "El trastorno es leve con 2 a 3 criterios, moderado con 4 a 5 y grave con 6 o más.",
 "pearl": "La gravedad define si se ofrece medicación, además de psicoterapia.",
 "trap": "Exigir abstinencia física para hacer el diagnóstico.",
 "cita": [
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, sección Diagnosis",
   "texto": "Patients are diagnosed with mild AUD if they have 2–3 criteria; moderate AUD with 4–5 criteria; and severe AUD with 6 or more criteria"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: cumple criterios de trastorno.",
  "No: el leve tiene 2 a 3 criterios.",
  "Correcta: cumple 4 criterios.",
  "No: el grave tiene 6 o más criterios."
 ]
},
{
 "id": "psq-c50",
 "tipo": "datos",
 "topic": "Consumo de alcohol · tamizaje de una pregunta",
 "difficulty": "residencia",
 "src": "cmaj_oh23",
 "vignette": "Mujer de 33 años en control general. Quieres hacer tamizaje de alcohol con <span class='hy'>una sola pregunta</span>. ¿Cuántas veces en el último año tomó en un día al menos cuántos tragos?",
 "options": [
  "2 tragos",
  "3 tragos",
  "4 tragos",
  "5 tragos"
 ],
 "correct": 2,
 "whyCorrect": "La pregunta única usa 4 o más tragos en un día para mujeres y 5 o más para hombres.",
 "pearl": "Si es positiva se sigue con el AUDIT o el AUDIT-C.",
 "trap": "Usar en mujeres el mismo corte de los hombres.",
 "cita": [
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, sección Screening",
   "texto": "How many times in the past year have you had 5 or more drinks in a day (for males) or 4 or more drinks in a day (for females)?"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: está por debajo del corte.",
  "No: está por debajo del corte.",
  "Correcta: es el corte para mujeres.",
  "No: es el corte para hombres."
 ]
},
{
 "id": "psq-c51",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · después de un tamizaje positivo",
 "difficulty": "dificil",
 "src": "cmaj_oh23",
 "vignette": "Hombre de 38 años con <span class='hy'>AUDIT de 17</span>. No ha tenido convulsiones ni síntomas al dejar de beber. ¿Qué sigue?",
 "options": [
  "Entrevista diagnóstica e intervención breve",
  "Diazepam por 5 días",
  "Repetir el cuestionario dentro de un año",
  "Sertralina y control en un mes"
 ],
 "correct": 0,
 "whyCorrect": "Un puntaje de 16 o más es de alto riesgo. Se confirma con entrevista diagnóstica y se ofrece intervención breve.",
 "pearl": "Una sola conversación de 5 minutos con entrevista motivacional ya reduce el consumo.",
 "trap": "Tomar el AUDIT como diagnóstico definitivo.",
 "cita": [
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, Tabla 2",
   "texto": "All patients who screen positive for high-risk alcohol use should be offered brief intervention"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: confirma el trastorno e inicia el manejo.",
  "No: no tiene abstinencia.",
  "No: el riesgo ya es alto.",
  "No: no trata el consumo de alcohol."
 ]
},
{
 "id": "psq-c52",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · riesgo de abstinencia grave",
 "difficulty": "dificil",
 "src": "cmaj_oh23",
 "vignette": "Hombre de 52 años que bebe a diario y quiere dejarlo mañana. Tuvo <span class='hy'>delirium tremens hace un año</span>. Vive solo. ¿Cómo manejas la suspensión?",
 "options": [
  "En casa con gabapentina",
  "En casa con clonidina",
  "Hospitalizado con carbamazepina",
  "Hospitalizado con benzodiacepina"
 ],
 "correct": 3,
 "whyCorrect": "El antecedente de delirium tremens indica alto riesgo. Se ofrece benzodiacepina por corto tiempo, idealmente hospitalizado.",
 "pearl": "Un puntaje PAWSS de 4 o más también señala alto riesgo.",
 "trap": "Aconsejar que deje de beber de golpe en casa.",
 "cita": [
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, Tabla 2",
   "texto": "clinicians should offer a short-term benzodiazepine prescription, ideally in an inpatient setting"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es una opción para bajo riesgo.",
  "No: es una opción para bajo riesgo.",
  "No: no es el fármaco para alto riesgo.",
  "Correcta: previene convulsiones y delirium."
 ]
},
{
 "id": "psq-c53",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · abstinencia de bajo riesgo",
 "difficulty": "avanzada",
 "src": "cmaj_oh23",
 "vignette": "Mujer de 41 años con trastorno por consumo de alcohol. Quiere dejar de beber. <span class='hy'>PAWSS de 2</span>, sin convulsiones previas y con apoyo familiar. ¿Qué le ofreces para la abstinencia?",
 "options": [
  "Hospitalización y diazepam",
  "Gabapentina ambulatoria",
  "Quetiapina ambulatoria",
  "Hospitalización y lorazepam"
 ],
 "correct": 1,
 "whyCorrect": "Con PAWSS menor de 4 se prefiere manejo ambulatorio con un fármaco que no sea benzodiacepina.",
 "pearl": "Carbamazepina y clonidina son otras opciones, con evidencia más débil.",
 "trap": "Formular benzodiacepinas a toda persona que deja el alcohol.",
 "cita": [
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, Tabla 2",
   "texto": "clinicians should consider offering nonbenzodiazepine medications, such as gabapentin, carbamazepine or clonidine for withdrawal management in an outpatient setting"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: su riesgo es bajo.",
  "Correcta: es una opción segura para bajo riesgo.",
  "No: el antipsicótico no se recomienda.",
  "No: su riesgo es bajo."
 ]
},
{
 "id": "psq-c54",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · meta de beber menos",
 "difficulty": "dificil",
 "src": "cmaj_oh23",
 "vignette": "Hombre de 45 años con trastorno moderado por consumo de alcohol. No quiere dejarlo del todo, sino <span class='hy'>beber menos</span>. Hígado y riñón normales, no usa opioides. ¿Qué fármaco ofreces?",
 "options": [
  "Naltrexona",
  "Acamprosato",
  "Sertralina",
  "Diazepam"
 ],
 "correct": 0,
 "whyCorrect": "La naltrexona sirve si la meta es la abstinencia o reducir el consumo. El acamprosato se prefiere si la meta es la abstinencia.",
 "pearl": "Se puede iniciar aunque la persona siga bebiendo.",
 "trap": "Negar el tratamiento a quien no busca abstinencia total.",
 "cita": [
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, Tabla 2",
   "texto": "Naltrexone is recommended for patients who have a treatment goal of either abstinence or a reduction in alcohol consumption"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: ayuda a reducir el consumo.",
  "No: se recomienda cuando la meta es abstinencia.",
  "No: no trata este trastorno.",
  "No: no se usa como tratamiento de mantenimiento."
 ]
},
{
 "id": "psq-c55",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · paciente que usa opioides",
 "difficulty": "avanzada",
 "src": "cmaj_oh23",
 "vignette": "Mujer de 50 años con trastorno grave por consumo de alcohol que busca abstinencia. Toma <span class='hy'>morfina por dolor crónico</span>. Creatinina normal. ¿Qué fármaco eliges?",
 "options": [
  "Naltrexona",
  "Acamprosato",
  "Diazepam",
  "Quetiapina"
 ],
 "correct": 1,
 "whyCorrect": "La naltrexona está contraindicada con cualquier uso actual de opioides. El acamprosato es la otra primera línea.",
 "pearl": "La naltrexona puede precipitar abstinencia de opioides.",
 "trap": "Iniciar naltrexona sin preguntar por analgésicos.",
 "cita": [
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, Tabla 3",
   "texto": "Any current opioid use (prescribed or nonmedical)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: está contraindicada con opioides.",
  "Correcta: es primera línea y no interfiere con la morfina.",
  "No: no se usa como mantenimiento y suma sedación.",
  "No: el antipsicótico no se recomienda."
 ]
},
{
 "id": "psq-c56",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · paciente con enfermedad renal",
 "difficulty": "avanzada",
 "src": "cmaj_oh23",
 "vignette": "Hombre de 57 años con trastorno grave por consumo de alcohol y <span class='hy'>filtración glomerular de 20 ml/min</span>. Función hepática normal, no usa opioides. ¿Cuál fármaco está contraindicado?",
 "options": [
  "Naltrexona",
  "Acamprosato",
  "Gabapentina",
  "Topiramato"
 ],
 "correct": 1,
 "whyCorrect": "El acamprosato está contraindicado en insuficiencia renal grave.",
 "pearl": "Naltrexona, gabapentina y topiramato exigen precaución en enfermedad renal.",
 "trap": "Mirar solo la función hepática antes de elegir.",
 "cita": [
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, Tabla 3",
   "texto": "Acamprosate hypersensitivity\n Severe renal impairment"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: requiere precaución, no está contraindicada.",
  "Correcta: no se usa con daño renal grave.",
  "No: requiere precaución y ajuste.",
  "No: requiere precaución, no está contraindicado."
 ]
},
{
 "id": "psq-c57",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · depresión asociada",
 "difficulty": "avanzada",
 "src": "cmaj_oh23",
 "vignette": "Hombre de 36 años con trastorno moderado por consumo de alcohol y ánimo bajo desde que bebe más. No tiene ideas suicidas ni antecedente psiquiátrico. Pide <span class='hy'>un antidepresivo</span>. ¿Qué haces?",
 "options": [
  "Iniciar sertralina",
  "Iniciar trazodona en la noche",
  "Tratar primero el consumo",
  "Iniciar quetiapina"
 ],
 "correct": 2,
 "whyCorrect": "No se recomienda iniciar un inhibidor de recaptación de serotonina en este contexto. No mejora el ánimo y puede aumentar el consumo.",
 "pearl": "Si ya lo tomaba con beneficio demostrado, se puede continuar con vigilancia.",
 "trap": "Sumar fármacos para cada síntoma causado por el alcohol.",
 "cita": [
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, Tabla 2",
   "texto": "Prescribing SSRI antidepressants is not recommended for adult and youth patients with AUD and a concurrent anxiety or depressive disorder"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: aporta poco y puede aumentar el consumo.",
  "No: en un ensayo aumentó el consumo.",
  "Correcta: el tratamiento del consumo va primero.",
  "No: el antipsicótico no se recomienda."
 ]
},
{
 "id": "psq-c58",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · benzodiacepina a largo plazo",
 "difficulty": "residencia",
 "src": "cmaj_oh23",
 "vignette": "Mujer de 47 años que terminó el manejo de la abstinencia hace una semana. Está sin síntomas y pide <span class='hy'>seguir con diazepam para no recaer</span>. Tiene trastorno grave. ¿Qué haces?",
 "options": [
  "Continuar diazepam 3 meses",
  "Cambiar a clonazepam",
  "Alta sin más tratamiento",
  "Suspenderlo y ofrecer naltrexona"
 ],
 "correct": 3,
 "whyCorrect": "Las benzodiacepinas no son tratamiento de mantenimiento. Todo paciente que supera la abstinencia debe recibir tratamiento continuo.",
 "pearl": "La medicación se mantiene al menos 6 meses y luego se revisa.",
 "trap": "Creer que el tratamiento termina con la abstinencia.",
 "cita": [
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, Tabla 2",
   "texto": "Benzodiazepines should not be prescribed as ongoing treatment for AUD"
  },
  {
   "donde": "CMAJ 2023, Canadian guideline for alcohol use disorder, Tabla 2",
   "texto": "All patients who complete withdrawal management should be offered ongoing AUD care"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no previene recaídas y crea dependencia.",
  "No: también es una benzodiacepina.",
  "No: necesita seguimiento y tratamiento.",
  "Correcta: es primera línea de mantenimiento."
 ]
},
{
 "id": "psq-c59",
 "tipo": "conducta",
 "topic": "TOC · dosis del antidepresivo",
 "difficulty": "dificil",
 "src": "ijp_toc26",
 "vignette": "Hombre de 29 años con TOC. Toma <span class='hy'>fluoxetina 20 mg hace 6 semanas</span>, la tolera bien y mejoró poco. ¿Qué haces?",
 "options": [
  "Cambiar a sertralina",
  "Subir la fluoxetina",
  "Agregar risperidona",
  "Cambiar a clomipramina"
 ],
 "correct": 1,
 "whyCorrect": "El TOC necesita dosis más altas que la depresión. Para fluoxetina son 60 a 80 mg.",
 "pearl": "Una prueba adecuada dura al menos 12 semanas.",
 "trap": "Declarar falla con dosis y tiempo insuficientes.",
 "cita": [
  {
   "donde": "Indian Journal of Psychiatry 2026, Clinical practice guidelines for OCD, sección Dose of SSRI",
   "texto": "OCD be treated with a higher dose of SSRI than that used in depression"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la dosis actual aún es insuficiente.",
  "Correcta: todavía no llega a la dosis útil.",
  "No: se agrega si falla una prueba adecuada.",
  "No: es segunda línea y no ha fallado la primera."
 ]
},
{
 "id": "psq-c60",
 "tipo": "datos",
 "topic": "TOC · duración de la prueba",
 "difficulty": "dificil",
 "src": "ijp_toc26",
 "vignette": "Mujer de 31 años que inicia escitalopram para TOC. Pregunta <span class='hy'>cuánto debe esperar</span> para saber si sirve. ¿Qué respondes?",
 "options": [
  "2 semanas",
  "4 semanas",
  "6 semanas",
  "12 semanas"
 ],
 "correct": 3,
 "whyCorrect": "Una prueba adecuada dura al menos 12 semanas, con dosis plenas alcanzadas en las primeras 4 a 6.",
 "pearl": "Explicar este retraso mejora la adherencia.",
 "trap": "Usar el mismo plazo que en la depresión.",
 "cita": [
  {
   "donde": "Indian Journal of Psychiatry 2026, Clinical practice guidelines for OCD, sección Duration of trial",
   "texto": "an adequate trial of an SSRI (or clomipramine) should be at least for 12 weeks"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es muy pronto para juzgar.",
  "No: apenas se completa la titulación.",
  "No: falta tiempo con dosis plena.",
  "Correcta: es el tiempo mínimo."
 ]
},
{
 "id": "psq-c61",
 "tipo": "conducta",
 "topic": "TOC · respuesta parcial",
 "difficulty": "avanzada",
 "src": "ijp_toc26",
 "vignette": "Hombre de 35 años con TOC y respuesta parcial a sertralina 200 mg por 14 semanas. Hay <span class='hy'>terapeuta entrenado disponible</span> y acepta. ¿Qué agregas primero?",
 "options": [
  "Quetiapina en dosis baja",
  "Terapia cognitivo-conductual",
  "Clonazepam en la noche",
  "Olanzapina en dosis baja"
 ],
 "correct": 1,
 "whyCorrect": "La terapia cognitivo-conductual es la opción preferida para potenciar cuando está disponible.",
 "pearl": "Si no es posible, risperidona o aripiprazol en dosis bajas son la opción antipsicótica.",
 "trap": "Pasar de una vez a un antipsicótico.",
 "cita": [
  {
   "donde": "Indian Journal of Psychiatry 2026, Clinical practice guidelines for OCD, sección Switching/Augmenting with CBT/BT",
   "texto": "CBT/BT is a potential first-line augmenting option for partial/nonresponders to SSRI treatment"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: sus resultados son inconsistentes.",
  "Correcta: tiene la mejor evidencia para potenciar.",
  "No: no es una opción de potenciación recomendada.",
  "No: sus resultados son inconsistentes."
 ]
},
{
 "id": "psq-c62",
 "tipo": "conducta",
 "topic": "TOC · antipsicótico para potenciar",
 "difficulty": "avanzada",
 "src": "ijp_toc26",
 "vignette": "Mujer de 44 años con TOC. Tuvo respuesta parcial a fluvoxamina 300 mg por 16 semanas y <span class='hy'>ya completó terapia cognitivo-conductual</span>. Vas a agregar un antipsicótico. ¿Cuál eliges?",
 "options": [
  "Quetiapina",
  "Olanzapina",
  "Aripiprazol",
  "Haloperidol"
 ],
 "correct": 2,
 "whyCorrect": "Aripiprazol y risperidona son los antipsicóticos de primera línea para potenciar.",
 "pearl": "Se usan en dosis bajas y por al menos 8 semanas antes de juzgar.",
 "trap": "Escoger el antipsicótico más sedante.",
 "cita": [
  {
   "donde": "Indian Journal of Psychiatry 2026, Clinical practice guidelines for OCD, sección Antipsychotics",
   "texto": "risperidone and aripiprazole can be considered as the first-line antipsychotic augmenting agents"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: su evidencia es inconsistente.",
  "No: su evidencia es inconsistente.",
  "Correcta: tiene eficacia más consistente.",
  "No: es segunda línea y se tolera peor."
 ]
},
{
 "id": "psq-c63",
 "tipo": "conducta",
 "topic": "TOC · cuándo suspender",
 "difficulty": "dificil",
 "src": "ijp_toc26",
 "vignette": "Hombre de 27 años con TOC en <span class='hy'>remisión hace 3 meses</span> con sertralina. La tolera bien y quiere suspenderla. ¿Qué le aconsejas?",
 "options": [
  "Suspenderla ahora de golpe",
  "Bajarla en 4 semanas",
  "Seguir 1 a 2 años en remisión",
  "Cambiarla por clonazepam"
 ],
 "correct": 2,
 "whyCorrect": "El tratamiento se mantiene al menos 1 a 2 años después de la remisión. Suspenderlo antes aumenta la recaída.",
 "pearl": "Muchos pacientes con enfermedad grave o recaídas previas lo necesitan indefinidamente.",
 "trap": "Retirar el fármaco apenas desaparecen los síntomas.",
 "cita": [
  {
   "donde": "Indian Journal of Psychiatry 2026, Clinical practice guidelines for OCD, sección Maintenance treatment",
   "texto": "Guidelines recommend continuation of SSRIs/clomipramine for at least 1–2 years after achieving remission"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es muy pronto y de forma brusca.",
  "No: el riesgo de recaída sigue alto.",
  "Correcta: reduce el riesgo de recaída.",
  "No: no mantiene la remisión."
 ]
},
{
 "id": "psq-c64",
 "tipo": "diagnostico",
 "topic": "TOC · frente a personalidad obsesiva",
 "difficulty": "dificil",
 "src": "ijp_toc26",
 "vignette": "Mujer de 38 años perfeccionista y rígida. Revisa cada informe varias veces porque <span class='hy'>le parece la forma correcta de trabajar</span>. No tiene pensamientos intrusivos ni rituales. Es así desde joven. ¿Cuál es el diagnóstico?",
 "options": [
  "TOC con buena introspección",
  "TOC con pobre introspección",
  "Trastorno de ansiedad generalizada",
  "Personalidad obsesivo-compulsiva"
 ],
 "correct": 3,
 "whyCorrect": "El rasgo es estable y la persona lo ve como propio. No hay obsesiones ni compulsiones.",
 "pearl": "En el TOC los pensamientos son intrusivos, ajenos y causan angustia.",
 "trap": "Llamar TOC a todo perfeccionismo.",
 "cita": [
  {
   "donde": "Indian Journal of Psychiatry 2026, Clinical practice guidelines for OCD, Tabla 2",
   "texto": "enduring and pervasive pattern of excessive preoccupation with perfectionism, orderliness and rigid control"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: faltan obsesiones y compulsiones.",
  "No: faltan obsesiones y compulsiones.",
  "No: no refiere preocupaciones excesivas.",
  "Correcta: es un patrón estable sin obsesiones."
 ]
},
{
 "id": "psq-c65",
 "tipo": "conducta",
 "topic": "TOC · con trastorno bipolar",
 "difficulty": "avanzada",
 "src": "ijp_toc26",
 "vignette": "Hombre de 30 años con trastorno bipolar estable con litio. Ahora tiene <span class='hy'>TOC con rituales de 2 horas al día</span>. ¿Qué tratamiento prefieres para el TOC?",
 "options": [
  "Fluoxetina en dosis altas",
  "Terapia cognitivo-conductual",
  "Clomipramina",
  "Venlafaxina"
 ],
 "correct": 1,
 "whyCorrect": "Los antidepresivos pueden provocar manía o ciclos rápidos. En estos pacientes suele preferirse la psicoterapia.",
 "pearl": "El TOC empeora en las fases depresivas y mejora en las de manía.",
 "trap": "Tratar el TOC sin tener en cuenta el trastorno bipolar.",
 "cita": [
  {
   "donde": "Indian Journal of Psychiatry 2026, Clinical practice guidelines for OCD, sección Comorbidity",
   "texto": "psychotherapy is often the preferred treatment modality, with careful consideration of mood-stabilizing strategies"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: puede provocar un viraje a manía.",
  "Correcta: trata el TOC sin riesgo de viraje.",
  "No: puede provocar un viraje a manía.",
  "No: puede provocar un viraje a manía."
 ]
},
{
 "id": "psq-c66",
 "tipo": "conducta",
 "topic": "TOC · inicio en el embarazo",
 "difficulty": "avanzada",
 "src": "ijp_toc26",
 "vignette": "Gestante de 20 semanas con <span class='hy'>TOC de inicio reciente</span>, moderado, sin ideas suicidas. No recibe tratamiento. ¿Qué opción prefieres?",
 "options": [
  "Exposición con prevención de respuesta",
  "Paroxetina en dosis altas",
  "Clomipramina",
  "Esperar hasta después del parto"
 ],
 "correct": 0,
 "whyCorrect": "En el TOC recién diagnosticado en embarazo o posparto se prefiere la terapia cognitivo-conductual con exposición.",
 "pearl": "Si ya tomaba un fármaco, se pesa el riesgo de recaída antes de retirarlo.",
 "trap": "Aplazar todo tratamiento por el embarazo.",
 "cita": [
  {
   "donde": "Indian Journal of Psychiatry 2026, Clinical practice guidelines for OCD, sección Pregnancy",
   "texto": "For newly diagnosed OCD during pregnancy and in the postpartum period, CBT/ERP is the preferred option"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es eficaz y evita exponer al feto a fármacos.",
  "No: la psicoterapia va primero.",
  "No: es segunda línea y se tolera peor.",
  "No: deja a la paciente sin tratamiento."
 ]
},
{
 "id": "psq-c67",
 "tipo": "conducta",
 "topic": "Trastornos de ansiedad · fármaco para ansiedad generalizada",
 "difficulty": "residencia",
 "src": "oms_ansiedad24",
 "vignette": "Mujer de 36 años con <span class='hy'>ansiedad generalizada hace 8 meses</span>. No tiene acceso a psicoterapia y acepta tomar un fármaco. ¿Cuál inicias en primer nivel?",
 "options": [
  "Amitriptilina",
  "Clonazepam",
  "Sertralina",
  "Propranolol"
 ],
 "correct": 2,
 "whyCorrect": "La OMS recomienda un inhibidor de la recaptación de serotonina. Ninguno mostró ser mejor que otro del grupo.",
 "pearl": "Los tricíclicos no tienen evidencia suficiente en ansiedad generalizada.",
 "trap": "Iniciar una benzodiacepina como tratamiento de fondo.",
 "cita": [
  {
   "donde": "World Psychiatry 2024, recomendaciones de la OMS para ansiedad y pánico, recomendaciones",
   "texto": "recommend the use of selective serotonin reuptake inhibitors (SSRIs) for GAD and PD"
  },
  {
   "donde": "World Psychiatry 2024, recomendaciones de la OMS para ansiedad y pánico, recomendaciones",
   "texto": "There was insufficient evidence for the use of TCAs in a‐dults with GAD"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: falta evidencia en ansiedad generalizada.",
  "No: la OMS no lo recomienda como tratamiento.",
  "Correcta: es del grupo recomendado.",
  "No: no está entre los fármacos recomendados."
 ]
},
{
 "id": "psq-c68",
 "tipo": "datos",
 "topic": "Trastornos de ansiedad · uso de benzodiacepinas",
 "difficulty": "dificil",
 "src": "oms_ansiedad24",
 "vignette": "Hombre de 42 años con trastorno de pánico y un episodio de <span class='hy'>ansiedad aguda grave</span>. Decides dar una benzodiacepina mientras inicia el tratamiento de fondo. ¿Por cuánto tiempo como máximo?",
 "options": [
  "7 días",
  "14 días",
  "30 días",
  "90 días"
 ],
 "correct": 0,
 "whyCorrect": "Solo se usan ante síntomas agudos graves y por 3 a 7 días.",
 "pearl": "En primer nivel se formulan en exceso para la ansiedad.",
 "trap": "Renovar la fórmula mes tras mes.",
 "cita": [
  {
   "donde": "World Psychiatry 2024, recomendaciones de la OMS para ansiedad y pánico, recomendaciones",
   "texto": "only be used for severe, acute anxiety symptoms and only as a very short‐term measure (3‐7 days)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es el límite recomendado.",
  "No: supera el límite de 7 días.",
  "No: supera el límite de 7 días.",
  "No: supera el límite de 7 días."
 ]
},
{
 "id": "psq-c69",
 "tipo": "conducta",
 "topic": "Trastornos de ansiedad · pánico sin acceso al fármaco de elección",
 "difficulty": "avanzada",
 "src": "oms_ansiedad24",
 "vignette": "Mujer de 29 años con <span class='hy'>trastorno de pánico</span> en un hospital rural. No hay inhibidores de recaptación de serotonina ni psicoterapia. Electrocardiograma normal, sin riesgo suicida. ¿Qué opción farmacológica usas?",
 "options": [
  "Alprazolam diario",
  "Imipramina",
  "Haloperidol",
  "Carbamazepina"
 ],
 "correct": 1,
 "whyCorrect": "Los tricíclicos se recomiendan en el trastorno de pánico cuando no hay inhibidores de recaptación de serotonina.",
 "pearl": "Esta alternativa vale para pánico, no para ansiedad generalizada.",
 "trap": "Usar una benzodiacepina de forma continua porque es lo disponible.",
 "cita": [
  {
   "donde": "World Psychiatry 2024, recomendaciones de la OMS para ansiedad y pánico, recomendaciones",
   "texto": "tricyclic antidepressants (TCAs) are recommended only for PD in cases where SSRIs are unavailable"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no se recomienda como tratamiento.",
  "Correcta: es la alternativa si falta la primera línea.",
  "No: un antipsicótico no trata el pánico.",
  "No: no está entre los fármacos recomendados."
 ]
},
{
 "id": "psq-c70",
 "tipo": "conducta",
 "topic": "Trastornos de ansiedad · psicoterapia a distancia",
 "difficulty": "dificil",
 "src": "oms_ansiedad24",
 "vignette": "Hombre de 25 años con ansiedad generalizada. Prefiere psicoterapia, vive lejos y <span class='hy'>solo puede conectarse por internet</span>. ¿Qué le ofreces?",
 "options": [
  "Terapia cognitivo-conductual digital",
  "Autoayuda sin ningún seguimiento",
  "Esperar hasta tener cita presencial",
  "Lorazepam hasta conseguir terapia"
 ],
 "correct": 0,
 "whyCorrect": "La terapia digital y la presencial tienen resultados muy parecidos.",
 "pearl": "La autoayuda guiada funciona mejor que la que no tiene guía.",
 "trap": "Negar la terapia digital por creerla inferior.",
 "cita": [
  {
   "donde": "World Psychiatry 2024, recomendaciones de la OMS para ansiedad y pánico, recomendaciones",
   "texto": "minimal to no differences between digital and face‐to‐face interventions"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: rinde casi igual que la presencial.",
  "No: la autoayuda guiada es más eficaz.",
  "No: retrasa un tratamiento que ya es posible.",
  "No: solo se usa por pocos días ante síntomas graves."
 ]
},
{
 "id": "psq-c71",
 "tipo": "conducta",
 "topic": "Trastornos de ansiedad · medidas complementarias",
 "difficulty": "residencia",
 "src": "oms_ansiedad24",
 "vignette": "Mujer de 48 años con ansiedad generalizada que ya recibe escitalopram y psicoterapia. Pregunta <span class='hy'>qué más puede hacer</span>. ¿Qué le recomiendas?",
 "options": [
  "Diazepam cada noche",
  "Agregar imipramina",
  "Agregar quetiapina",
  "Ejercicio y relajación"
 ],
 "correct": 3,
 "whyCorrect": "La OMS recomienda ejercicio estructurado y técnicas de manejo del estrés, como relajación o atención plena.",
 "pearl": "Se adapta al trabajo y la rutina de la persona.",
 "trap": "Sumar fármacos antes de ofrecer medidas no farmacológicas.",
 "cita": [
  {
   "donde": "World Psychiatry 2024, recomendaciones de la OMS para ansiedad y pánico, recomendaciones",
   "texto": "Stress management techniques, including relaxation and/or mindfulness training, are also recommended for adults with GAD and/or PD, as is engagement in structured physical exercise"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no se recomienda como tratamiento.",
  "No: falta evidencia en ansiedad generalizada.",
  "No: no hay motivo para un antipsicótico.",
  "Correcta: ambas medidas están recomendadas."
 ]
},
{
 "id": "psq-c72",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Trastornos de la conducta alimentaria · bulimia nerviosa",
 "difficulty": "dificil",
 "src": "abp_tca26",
 "vignette": "Mujer de 22 años con índice de masa corporal de 23. Hace 6 meses tiene <span class='hy'>atracones y vómito provocado 4 veces por semana</span>. Potasio y electrocardiograma normales, sin riesgo suicida. ¿Qué manejo inicias?",
 "options": [
  "Hospitalizar y dar olanzapina",
  "Hospitalizar y dar nutrición por sonda",
  "Ambulatorio con terapia cognitivo-conductual",
  "Ambulatorio solo con dieta hipocalórica"
 ],
 "correct": 2,
 "whyCorrect": "La bulimia estable se trata de forma ambulatoria, con nutrición estructurada y terapia cognitivo-conductual.",
 "pearl": "El peso suele ser normal y puede retrasar el diagnóstico.",
 "trap": "Hospitalizar a toda persona con bulimia.",
 "cita": [
  {
   "donde": "Brazilian Journal of Psychiatry 2026, guía de trastornos de la conducta alimentaria, Resumen",
   "texto": "BN is typically managed in an outpatient setting, focusing on structured nutritional care and CBT-based treatment"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: está estable y ese fármaco no es el preferido.",
  "No: está estable y puede comer.",
  "Correcta: es el tratamiento de base.",
  "No: restringir la comida favorece los atracones."
 ]
},
{
 "id": "psq-c73",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Trastornos de la conducta alimentaria · fármaco en bulimia",
 "difficulty": "dificil",
 "src": "abp_tca26",
 "vignette": "Mujer de 26 años con bulimia nerviosa. Sigue con atracones y purgas tras 3 meses de terapia bien realizada. <span class='hy'>Vas a agregar un fármaco</span>. ¿Cuál prefieres?",
 "options": [
  "Fluoxetina",
  "Bupropión",
  "Topiramato",
  "Mirtazapina"
 ],
 "correct": 0,
 "whyCorrect": "El fármaco es complemento de la terapia y la fluoxetina es el preferido.",
 "pearl": "No reemplaza el tratamiento nutricional ni psicológico.",
 "trap": "Usar el fármaco como tratamiento único.",
 "cita": [
  {
   "donde": "Brazilian Journal of Psychiatry 2026, guía de trastornos de la conducta alimentaria, Resumen",
   "texto": "with pharmacotherapy adjunctive, preferably fluoxetine"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es el fármaco preferido.",
  "No: puede provocar convulsiones en bulimia.",
  "No: no es el fármaco preferido.",
  "No: no es el fármaco preferido."
 ]
},
{
 "id": "psq-c74",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Trastornos de la conducta alimentaria · trastorno por atracón",
 "difficulty": "avanzada",
 "src": "abp_tca26",
 "vignette": "Hombre de 34 años con atracones semanales <span class='hy'>sin vómito, laxantes ni ejercicio excesivo</span>. Mejoró poco con terapia cognitivo-conductual. No tiene enfermedad cardíaca ni consumo de sustancias. ¿Qué fármaco es el preferido?",
 "options": [
  "Olanzapina",
  "Carbonato de litio",
  "Mirtazapina",
  "Lisdexanfetamina"
 ],
 "correct": 3,
 "whyCorrect": "Es un trastorno por atracón. Si hace falta un fármaco, se prefiere la lisdexanfetamina.",
 "pearl": "La ausencia de conductas compensatorias lo diferencia de la bulimia.",
 "trap": "Tratarlo como si fuera bulimia.",
 "cita": [
  {
   "donde": "Brazilian Journal of Psychiatry 2026, guía de trastornos de la conducta alimentaria, Resumen",
   "texto": "BED is treated in an outpatient setting with structured care and CBT, with lisdexamfetamine as the preferred pharmacotherapy when needed"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: aumenta el apetito y el peso.",
  "No: no es tratamiento de este trastorno.",
  "No: aumenta el apetito y el peso.",
  "Correcta: es el fármaco preferido."
 ]
},
{
 "id": "psq-c75",
 "tipo": "conducta",
 "topic": "TDAH · preescolar de 4 años",
 "difficulty": "residencia",
 "src": "jama_tdah26",
 "vignette": "Niño de <span class='hy'>4 años</span> con hiperactividad e impulsividad persistentes en casa y en el jardín, que ya afectan su convivencia. El diagnóstico de TDAH está confirmado. ¿Cuál es el tratamiento inicial?",
 "options": [
  "Entrenamiento a padres en manejo de la conducta",
  "Metilfenidato de liberación prolongada a dosis baja",
  "Guanfacina de liberación prolongada en la noche",
  "Terapia cognitivo conductual individual para el niño"
 ],
 "correct": 0,
 "whyCorrect": "En menores de 6 años el entrenamiento parental en manejo conductual es la primera línea. El medicamento se considera solo en casos graves.",
 "pearl": "Antes de los 6 años: primero entrenar a los padres.",
 "trap": "Formular estimulante de entrada en el preescolar.",
 "cita": [
  {
   "donde": "TDAH, menores de 6 años",
   "texto": "For children younger than 6 years, parent behavioral management training (PBMT) is first-line treatment."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: el entrenamiento a padres es la primera línea en preescolares.",
  "No: el metilfenidato se reserva para casos graves o sin respuesta.",
  "No: no es la primera medida y la evidencia en preescolares es escasa.",
  "No: a esa edad la intervención se dirige a los padres."
 ]
},
{
 "id": "psq-c76",
 "tipo": "conducta",
 "topic": "TDAH · escolar de 8 años",
 "difficulty": "basica",
 "src": "jama_tdah26",
 "vignette": "Niña de <span class='hy'>8 años</span> con TDAH de presentación combinada y deterioro escolar claro. No tiene tics, cardiopatía ni otra comorbilidad, y la familia acepta medicación. ¿Qué se recomienda como primera línea farmacológica?",
 "options": [
  "Atomoxetina con ajuste gradual durante varias semanas",
  "Estimulante: metilfenidato o una anfetamina",
  "Clonidina de liberación prolongada en dos tomas",
  "Bupropión como antidepresivo con efecto sobre la atención"
 ],
 "correct": 1,
 "whyCorrect": "Desde los 6 años las guías recomiendan metilfenidato o anfetaminas como primera línea; atomoxetina, guanfacina y clonidina son opciones adicionales.",
 "pearl": "≥6 años: estimulante primero, con apoyo conductual cuando se necesite.",
 "trap": "Empezar por un no estimulante por temor a los estimulantes.",
 "cita": [
  {
   "donde": "TDAH, 6 años o más",
   "texto": "For individuals with ADHD aged 6 years and older, guidelines recommend methylphenidate or amphetamines as first-line treatment, and atomoxetine, guanfacine, and clonidine as additional options"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es una alternativa de segunda línea.",
  "Correcta: los estimulantes son la primera línea desde los 6 años.",
  "No: se usa como alternativa o ante comorbilidades específicas.",
  "No: tiene menor efecto y no es de primera línea."
 ]
},
{
 "id": "psq-c77",
 "tipo": "conducta",
 "topic": "TDAH · riesgo de desvío del medicamento",
 "difficulty": "residencia",
 "src": "jama_tdah26",
 "vignette": "Joven de 19 años con TDAH que vive en una residencia universitaria. Reconoce que un compañero le ha pedido <span class='hy'>venderle sus tabletas</span> y que antes compartió medicación. ¿Qué opción farmacológica conviene considerar?",
 "options": [
  "Metilfenidato de liberación inmediata en tres tomas diarias",
  "Anfetamina de liberación inmediata con fórmula mensual",
  "Un no estimulante, por la preocupación de desvío",
  "Suspender todo tratamiento hasta que termine la carrera"
 ],
 "correct": 2,
 "whyCorrect": "Cuando preocupa el mal uso o el desvío deben considerarse los no estimulantes. Además se pueden usar acuerdos de tratamiento, cantidades pequeñas, conteo de tabletas y control de los surtidos.",
 "pearl": "Riesgo de desvío: piensa en no estimulante y en controles de la fórmula.",
 "trap": "Formular liberación inmediata, que tiene más potencial de desvío.",
 "cita": [
  {
   "donde": "TDAH, desvío",
   "texto": "nonstimulants should be considered when misuse or diversion is a concern."
  },
  {
   "donde": "TDAH, formulaciones",
   "texto": "long-acting stimulant formulations are preferable for treatment of daytime symptoms and are associated with lower diversion and misuse potential than immediate-release stimulants."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la liberación inmediata tiene mayor potencial de desvío.",
  "No: mantiene un estimulante de alto potencial de mal uso.",
  "Correcta: el riesgo de desvío es una razón para elegir un no estimulante.",
  "No: dejar sin tratamiento también tiene riesgos y no es necesario."
 ]
},
{
 "id": "psq-c78",
 "tipo": "conducta",
 "topic": "TDAH · control antes de formular",
 "difficulty": "basica",
 "src": "jama_tdah26",
 "vignette": "Adolescente de 14 años con TDAH que va a iniciar metilfenidato. Está sano y no tiene antecedentes cardiovasculares. ¿Qué debe medirse <span class='hy'>antes de empezar</span> y en los controles?",
 "options": [
  "Electrocardiograma y ecocardiograma cada tres meses",
  "Hemograma y función hepática antes de cada fórmula",
  "Niveles séricos del medicamento en cada visita",
  "Presión arterial y frecuencia cardíaca de forma periódica"
 ],
 "correct": 3,
 "whyCorrect": "Se recomienda medir presión arterial y frecuencia cardíaca antes de iniciar y luego de forma regular, por ejemplo cada seis meses, ajustando ante cambios clínicamente significativos.",
 "pearl": "Estimulantes: presión y pulso basales y periódicos.",
 "trap": "Pedir exámenes cardíacos o de laboratorio de rutina sin indicación.",
 "cita": [
  {
   "donde": "TDAH, signos vitales",
   "texto": "Guidelines recommend assessment of blood pressure and heartrate prior to starting ADHD medication and regularly thereafter"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se piden de rutina en un joven sano sin antecedentes.",
  "No: no son el control recomendado para este medicamento.",
  "No: la dosis se ajusta por respuesta clínica y efectos adversos.",
  "Correcta: son los controles recomendados antes y durante el tratamiento."
 ]
},
{
 "id": "psq-c79",
 "tipo": "conducta",
 "topic": "TDAH · sin respuesta a un estimulante",
 "difficulty": "residencia",
 "src": "jama_tdah26",
 "vignette": "Niño de 10 años con TDAH que toma metilfenidato con buena adherencia y dosis optimizada, <span class='hy'>sin mejoría de los síntomas</span>. ¿Cuál es el siguiente paso más razonable?",
 "options": [
  "Probar la otra clase de estimulante, una anfetamina",
  "Subir por encima de la dosis máxima aprobada",
  "Cambiar a bupropión como segunda línea",
  "Descartar el diagnóstico y suspender todo medicamento"
 ],
 "correct": 0,
 "whyCorrect": "Si no hay mejoría con una clase de estimulante, la otra puede ser adecuada. Las dosis por encima de las aprobadas no muestran beneficio adicional a nivel de grupo.",
 "pearl": "Falla de una clase de estimulante: prueba la otra antes de abandonar los estimulantes.",
 "trap": "Seguir subiendo la dosis más allá de lo aprobado.",
 "cita": [
  {
   "donde": "TDAH, cambio de clase",
   "texto": "If ADHD symptoms do not improve with one stimulant class (methylphenidate or amphetamine), the other class may be suitable."
  },
  {
   "donde": "TDAH, dosis",
   "texto": "no additional benefit"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: la otra clase de estimulante es el paso siguiente.",
  "No: superar las dosis aprobadas no aporta beneficio y suma riesgo.",
  "No: no es la opción que sigue tras fallar un solo estimulante.",
  "No: la falta de respuesta a un fármaco no descarta el diagnóstico."
 ]
},
{
 "id": "psq-c80",
 "tipo": "conducta",
 "topic": "TDAH · falla de dos estimulantes",
 "difficulty": "dificil",
 "src": "jama_tdah26",
 "vignette": "Adolescente de 15 años sin mejoría con metilfenidato y luego con una anfetamina. Antes de cambiar a un no estimulante, ¿qué hay que <span class='hy'>descartar primero</span>?",
 "options": [
  "Un polimorfismo genético del metabolismo del fármaco",
  "Mala adherencia y factores ajenos al medicamento",
  "Alteración estructural en una resonancia cerebral",
  "Deterioro cognitivo mediante pruebas neuropsicológicas"
 ],
 "correct": 1,
 "whyCorrect": "Tras dos estimulantes sin respuesta se puede pasar o agregar un no estimulante, después de excluir falta de adherencia y factores no farmacológicos, como estrés pasajero o una comorbilidad psiquiátrica nueva.",
 "pearl": "Antes de declarar falla: ¿la toma? ¿apareció estrés o una comorbilidad?",
 "trap": "Cambiar de fármaco sin revisar la adherencia.",
 "cita": [
  {
   "donde": "TDAH, antes de cambiar",
   "texto": "guideline-recommended options include switching to or adding a nonstimulant medication, after excluding medication nonadherence and factors contributing to"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se requiere para decidir el siguiente paso.",
  "Correcta: la adherencia y los factores externos se revisan primero.",
  "No: el TDAH no se valora con imagen para este fin.",
  "No: las pruebas no explican por sí solas la falta de respuesta."
 ]
},
{
 "id": "psq-c81",
 "tipo": "diagnostico",
 "topic": "TDAH · inicio en la edad adulta",
 "difficulty": "dificil",
 "src": "jama_tdah26",
 "vignette": "Mujer de 34 años con falta de concentración desde hace un año, después de un ascenso. En el colegio tenía buen rendimiento sin apoyo y <span class='hy'>no hubo síntomas antes de los 12 años</span>. Duerme mal y se nota preocupada. ¿Qué es lo más adecuado?",
 "options": [
  "Iniciar estimulante como prueba diagnóstica y terapéutica",
  "Diagnosticar TDAH de inicio adulto por el deterioro actual",
  "Buscar ansiedad, trastorno del ánimo o consumo de sustancias",
  "Pedir pruebas neuropsicológicas para confirmar el TDAH"
 ],
 "correct": 2,
 "whyCorrect": "El diagnóstico exige varios síntomas antes de los 12 años. Aunque existe la presentación de inicio adulto, la mayoría de esos casos se excluyen con un diagnóstico diferencial cuidadoso, sobre todo con ansiedad, ánimo y sustancias.",
 "pearl": "Sin historia infantil, piensa primero en el diagnóstico diferencial.",
 "trap": "Diagnosticar TDAH por cualquier queja de concentración reciente.",
 "cita": [
  {
   "donde": "TDAH, adultos",
   "texto": "Although adult-onset ADHD can occur, most cases are excluded by careful differential diagnosis (mainly with anxiety, mood, and substance use disorders75)"
  },
  {
   "donde": "TDAH, criterio de edad",
   "texto": "Diagnosis requires several ADHD symptoms before age 12 years"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la respuesta a un estimulante no sirve para diagnosticar.",
  "No: falta el antecedente de síntomas en la infancia.",
  "Correcta: primero hay que descartar las causas más probables.",
  "No: las pruebas neuropsicológicas no confirman el diagnóstico."
 ]
},
{
 "id": "psq-c82",
 "tipo": "conducta",
 "topic": "TDAH · escala positiva del colegio",
 "difficulty": "residencia",
 "src": "jama_tdah26",
 "vignette": "Un profesor remite a un niño de 7 años con una <span class='hy'>escala de síntomas muy alta</span>. Los padres preguntan si con ese puntaje ya se puede formular. ¿Qué corresponde?",
 "options": [
  "Formular, porque la escala fue diligenciada por un docente",
  "Repetir la escala en un mes y decidir según el puntaje",
  "Pedir un electroencefalograma antes de confirmar",
  "Hacer entrevista clínica y verificar deterioro en dos ambientes"
 ],
 "correct": 3,
 "whyCorrect": "Las escalas apoyan la entrevista y el seguimiento, pero ninguna debe usarse sola. El diagnóstico se basa en la entrevista, con síntomas que afectan el funcionamiento en dos o más ambientes.",
 "pearl": "Una escala orienta; el diagnóstico es clínico.",
 "trap": "Diagnosticar con un puntaje.",
 "cita": [
  {
   "donde": "TDAH, escalas",
   "texto": "None of these tools should be used in isolation to make a diagnosis."
  },
  {
   "donde": "TDAH, criterios",
   "texto": "occur in 2 or more settings (eg, home and school)."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: una sola fuente no establece el diagnóstico.",
  "No: repetir la escala no reemplaza la entrevista clínica.",
  "No: el electroencefalograma no diagnostica TDAH.",
  "Correcta: el diagnóstico exige entrevista y afectación en varios ambientes."
 ]
},
{
 "id": "psq-c83",
 "tipo": "conducta",
 "topic": "TDAH · evaluar causas que lo imitan",
 "difficulty": "dificil",
 "src": "jama_tdah26",
 "vignette": "Niño de 9 años <span class='hy'>distraído solo en clase</span>, que parece no escuchar cuando le hablan, ronca y amanece cansado. Antes de confirmar TDAH, ¿qué conviene evaluar?",
 "options": [
  "Audición, visión, sueño y presencia de anemia",
  "Resonancia cerebral y electroencefalograma de sueño",
  "Coeficiente intelectual como criterio de exclusión",
  "Prueba terapéutica con metilfenidato por un mes"
 ],
 "correct": 0,
 "whyCorrect": "Se deben tamizar problemas de audición y visión, que pueden simular inatención, y evaluar trastornos del sueño y anemia, que producen fatiga y empeoran la atención.",
 "pearl": "Antes de etiquetar: oye, ve, duerme y no tiene anemia.",
 "trap": "Atribuir toda distracción a TDAH.",
 "cita": [
  {
   "donde": "TDAH, tamizaje",
   "texto": "screen for hearing and vision impairments that may contribute toADHD symptoms and evaluate for conditions such as sleepdisorders and anemia, which can cause fatigue that may increase inattention."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: esas condiciones pueden imitar o agravar la inatención.",
  "No: no son exámenes de rutina ante esta sospecha.",
  "No: no descarta las causas sensoriales ni del sueño.",
  "No: la respuesta al fármaco no diferencia las causas."
 ]
},
{
 "id": "psq-c84",
 "tipo": "datos",
 "topic": "TDAH · pruebas neuropsicológicas",
 "difficulty": "residencia",
 "src": "jama_tdah26",
 "vignette": "Una familia solicita pruebas neuropsicológicas para <span class='hy'>confirmar o descartar</span> el TDAH. ¿Qué se les debe explicar sobre su utilidad?",
 "options": [
  "Son el estándar de referencia para establecer el diagnóstico",
  "No son lo bastante específicas para hacer el diagnóstico",
  "Un resultado normal descarta el trastorno en la mayoría",
  "Solo sirven para decidir la dosis inicial del estimulante"
 ],
 "correct": 1,
 "whyCorrect": "Las pruebas neuropsicológicas no son suficientemente específicas para diagnosticar TDAH, porque las alteraciones que muestran también aparecen en otros trastornos; sí ayudan a identificar fortalezas y debilidades cognitivas.",
 "pearl": "Útiles para planear apoyos, no para diagnosticar.",
 "trap": "Condicionar el diagnóstico a una batería de pruebas.",
 "cita": [
  {
   "donde": "TDAH, pruebas neuropsicológicas",
   "texto": "ing is not sufficiently specific to diagnose ADHD"
  },
  {
   "donde": "TDAH, utilidad",
   "texto": "neuropsychological testing for individuals with ADHD can be useful to identify cognitive strengths and weaknesses"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el diagnóstico es clínico, por entrevista y criterios.",
  "Correcta: las alteraciones no son exclusivas del TDAH.",
  "No: un resultado normal no descarta el diagnóstico.",
  "No: la dosis se titula por respuesta y tolerancia."
 ]
},
{
 "id": "psq-c85",
 "tipo": "conducta",
 "topic": "TDAH · descanso periódico del medicamento",
 "difficulty": "avanzada",
 "src": "jama_tdah26",
 "vignette": "Escolar con TDAH controlado con un estimulante desde hace dos años. Los padres preguntan si debe tomarlo indefinidamente sin reevaluar. ¿Qué sugiere la evidencia citada por las guías?",
 "options": [
  "Suspenderlo de forma definitiva al cumplir dos años",
  "Mantener la dosis sin cambios hasta la edad adulta",
  "Hacer una pausa breve periódica y valorar los síntomas",
  "Alternar cada semana entre estimulante y no estimulante"
 ],
 "correct": 2,
 "whyCorrect": "Las guías recomiendan pausas periódicas, en general una vez al año por algunas semanas, para evaluar la gravedad sin fármaco. Si los síntomas empeoran pronto, lo sensato es reiniciar sin esperar a completar el periodo.",
 "pearl": "Reevaluar la necesidad: pausa anual breve y supervisada.",
 "trap": "Continuar de por vida sin revisar si aún se necesita.",
 "cita": [
  {
   "donde": "TDAH, pausas",
   "texto": "mend periodic “medication holidays,” typically once per year for afew weeks, to assess ADHD symptom severity without pharmacologic treatment."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay un plazo fijo que obligue a retirarlo.",
  "No: el beneficio y el daño deben revisarse periódicamente.",
  "Correcta: la pausa breve permite valorar si sigue siendo necesario.",
  "No: esa alternancia no está recomendada."
 ]
},
{
 "id": "psq-c86",
 "tipo": "datos",
 "topic": "TDAH · beneficios observados del tratamiento",
 "difficulty": "dificil",
 "src": "jama_tdah26",
 "vignette": "Unos padres dudan en aceptar el medicamento porque creen que aumenta el riesgo de accidentes y suicidio. Según grandes estudios observacionales que emulan ensayos, ¿con qué se asoció la <span class='hy'>farmacoterapia</span>?",
 "options": [
  "Más conductas suicidas y menor mortalidad por accidentes",
  "Menor criminalidad sin cambios en la mortalidad global",
  "Ningún cambio en accidentes, suicidio o consumo de sustancias",
  "Menor mortalidad, conductas suicidas y choques de tránsito"
 ],
 "correct": 3,
 "whyCorrect": "En emulaciones de ensayos con personas de 6 a 64 años, el tratamiento se asoció con menor mortalidad prematura, menos conductas suicidas, menos diagnósticos de consumo de sustancias, menos criminalidad y menos colisiones de transporte.",
 "pearl": "Son asociaciones observacionales, pero apuntan a beneficio, no a daño.",
 "trap": "Creer que el tratamiento aumenta el riesgo de suicidio.",
 "cita": [
  {
   "donde": "TDAH, desenlaces",
   "texto": "pharmacotherapy was associated with decreased premature mortality (crude 2-year mortality: 17.3 per 10 000 with pharmacotherapy vs 31.8 per 10 000 without pharmacotherapy), criminality (incidence rate: 65.1 vs 76.1 per 1000 person-years), suicidal behaviors (14.5 vs 16.9 per 1000 person-years), substance use disorder diagnoses (58.7 vs 69.1 per 1000 person-years), and transport collisions (24.0 vs 27.5 per 1000 person-years)."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: las conductas suicidas fueron menores con tratamiento.",
  "No: la mortalidad también fue menor con tratamiento.",
  "No: hubo reducciones en varios de esos desenlaces.",
  "Correcta: se asoció con menor riesgo en esos desenlaces."
 ]
},
{
 "id": "psq-c87",
 "tipo": "datos",
 "topic": "Esquizofrenia · Clozapina y miocarditis: dosis de inicio",
 "difficulty": "basica",
 "src": "clozcam25",
 "vignette": "Hombre con esquizofrenia resistente va a iniciar <span class='hy'>clozapina</span>. ¿Cuál es la dosis del primer día para reducir el riesgo de miocarditis?",
 "options": [
  "12,5 mg",
  "50 mg",
  "100 mg",
  "150 mg"
 ],
 "correct": 0,
 "whyCorrect": "El consenso fija el inicio en 12,5 mg al día, con titulación lenta.",
 "pearl": "Clozapina: empezar con 12,5 mg.",
 "trap": "Titular rápido porque el paciente está muy sintomático.",
 "cita": [
  {
   "donde": "Consenso internacional de miocarditis por clozapina, inicio",
   "texto": "The starting dose of clozapine was set to 12.5 mg per day."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la dosis inicial definida.",
  "No: es la meta preferida hacia el día 7.",
  "No: corresponde a la meta del día 14.",
  "No: es demasiado rápido y aumenta el riesgo."
 ]
},
{
 "id": "psq-c88",
 "tipo": "conducta",
 "topic": "Esquizofrenia · Clozapina y miocarditis: qué vigilar el primer mes",
 "difficulty": "residencia",
 "src": "clozcam25",
 "vignette": "Paciente hospitalizada inicia clozapina sin antecedentes cardíacos. ¿Qué laboratorios se deben repetir <span class='hy'>cada semana durante las primeras cuatro</span>?",
 "options": [
  "Troponina ultrasensible, PCR y hemograma",
  "Péptido natriurético, lípidos y glucosa",
  "CK total, transaminasas y creatinina",
  "Niveles de clozapina y prolactina"
 ],
 "correct": 0,
 "whyCorrect": "El mínimo es troponina ultrasensible, proteína C reactiva y hemograma semanales en las primeras cuatro semanas, además de signos vitales y electrocardiograma.",
 "pearl": "Primer mes: troponina, PCR y hemograma cada semana.",
 "trap": "Vigilar solo los neutrófilos.",
 "cita": [
  {
   "donde": "Consenso internacional de miocarditis por clozapina, monitoreo",
   "texto": "weekly monitoring of hs-troponin, CRP and FBC was recommended in the first 4 weeks."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el esquema mínimo de tamizaje.",
  "No: el péptido es del esquema ampliado y el resto es metabólico.",
  "No: la CK total no es el marcador propuesto.",
  "No: no detectan daño miocárdico."
 ]
},
{
 "id": "psq-c89",
 "tipo": "diagnostico",
 "topic": "Esquizofrenia · Clozapina y miocarditis: fiebre en la tercera semana",
 "difficulty": "residencia",
 "src": "clozcam25",
 "vignette": "Hombre en el <span class='hy'>día 20 de clozapina</span> presenta fiebre, malestar tipo gripal y disnea leve. ¿Qué se debe descartar primero?",
 "options": [
  "Miocarditis asociada a clozapina",
  "Síndrome neuroléptico maligno",
  "Síndrome metabólico por el antipsicótico",
  "Recaída psicótica con somatización"
 ],
 "correct": 0,
 "whyCorrect": "La miocarditis suele aparecer en el primer mes, en promedio hacia el día 21, con síntomas inespecíficos como fiebre, cuadro gripal, dolor torácico o disnea.",
 "pearl": "Fiebre y disnea en el primer mes de clozapina: troponina.",
 "trap": "Atribuir el cuadro a una virosis sin pedir marcadores.",
 "cita": [
  {
   "donde": "Consenso internacional de miocarditis por clozapina, momento de aparición",
   "texto": "The average onset of CAM is typically around 21 days after initiating treatment"
  },
  {
   "donde": "Consenso internacional de miocarditis por clozapina, síntomas",
   "texto": "Patients may present with non-specific symptoms such as flu-like symptoms, fever, fatigue, chest pain or dyspnoea."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: coincide en tiempo y en síntomas.",
  "No: faltan rigidez y alteración de la conciencia.",
  "No: no produce un cuadro febril agudo.",
  "No: es un diagnóstico de exclusión aquí."
 ]
},
{
 "id": "psq-c90",
 "tipo": "conducta",
 "topic": "Esquizofrenia · Clozapina y miocarditis: interacción con anticonvulsivante",
 "difficulty": "dificil",
 "src": "clozcam25",
 "vignette": "Se va a iniciar clozapina en una paciente que además recibe <span class='hy'>ácido valproico</span> para el ánimo, con alternativas disponibles. ¿Cuál es la conducta preferida?",
 "options": [
  "Evitar el valproato durante el inicio",
  "Subir el valproato para prevenir convulsiones",
  "Titular la clozapina más rápido",
  "Mantener ambos sin vigilancia adicional"
 ],
 "correct": 0,
 "whyCorrect": "El valproato aumenta el riesgo de miocarditis: no usarlo si es clínicamente justificable o, si se mantiene, titular más lento y vigilar más.",
 "pearl": "Valproato más clozapina: más riesgo de miocarditis.",
 "trap": "Verlo solo como protector contra convulsiones.",
 "cita": [
  {
   "donde": "Consenso internacional de miocarditis por clozapina, valproato",
   "texto": "Do not use if clinically justifiable, or consider slower titration speed and enhanced monitoring"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: retira un factor de riesgo modificable.",
  "No: aumenta la exposición al factor de riesgo.",
  "No: la titulación rápida también eleva el riesgo.",
  "No: si se mantiene, exige vigilancia mayor."
 ]
},
{
 "id": "psq-c91",
 "tipo": "datos",
 "topic": "Esquizofrenia · Clozapina y miocarditis: infección reciente antes de iniciar",
 "difficulty": "avanzada",
 "src": "clozcam25",
 "vignette": "Paciente candidato a clozapina tuvo una <span class='hy'>infección bacteriana con fiebre</span> ya resuelta. Si es posible esperar, ¿cuánto desde que cedió la fiebre antes de iniciar?",
 "options": [
  "Al menos 2 a 3 días",
  "Al menos 2 a 3 semanas",
  "Al menos 2 a 3 meses",
  "Al menos 6 meses"
 ],
 "correct": 1,
 "whyCorrect": "Se recomienda esperar al menos 2 a 3 semanas tras resolver la fiebre de una infección viral o bacteriana, para no sumar riesgo de miocarditis.",
 "pearl": "Tras infección febril: esperar 2 a 3 semanas.",
 "trap": "Iniciar al día siguiente de ceder la fiebre.",
 "cita": [
  {
   "donde": "Consenso internacional de miocarditis por clozapina, espera tras infección",
   "texto": "at least 2–3 weeks (89.3%, N = 56) after a viral or bacterial infection (after resolution of the fever)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la inflamación puede persistir.",
  "Correcta: es el plazo del consenso.",
  "No: retrasa de más un tratamiento necesario.",
  "No: es el plazo de reexposición tras miocarditis grave."
 ]
},
{
 "id": "psq-c92",
 "tipo": "conducta",
 "topic": "Esquizofrenia · Clozapina y miocarditis: reexposición no recomendada",
 "difficulty": "avanzada",
 "src": "clozcam25",
 "vignette": "Paciente tuvo miocarditis por clozapina con <span class='hy'>choque cardiogénico</span>. Se recuperó, pero la psicosis reapareció. ¿Qué se aconseja sobre reintroducirla?",
 "options": [
  "No reexponer a la clozapina",
  "Reiniciar a las 8 semanas con la dosis previa",
  "Reiniciar ya con 100 mg y troponina mensual",
  "Reiniciar si la fracción de eyección supera 30 %"
 ],
 "correct": 0,
 "whyCorrect": "En presentaciones graves, como choque cardiogénico o arritmias ventriculares, o si el corazón no volvió a su estado basal, no se recomienda la reexposición.",
 "pearl": "Miocarditis grave: no hay reexposición.",
 "trap": "Aplicar el plazo de los casos leves a uno grave.",
 "cita": [
  {
   "donde": "Consenso internacional de miocarditis por clozapina, reexposición",
   "texto": "In such severe presentations, or in situations where cardiac status has not returned to the pre-CAM baseline, rechallenge is not recommended by the core group."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: la gravedad la contraindica.",
  "No: ese plazo es para episodios leves y con titulación lenta.",
  "No: es una dosis peligrosa y sin vigilancia suficiente.",
  "No: exige 50 % y aquí la gravedad lo impide."
 ]
},
{
 "id": "psq-c93",
 "tipo": "datos",
 "topic": "Esquizofrenia · Clozapina y miocarditis: requisito ecocardiográfico para reexponer",
 "difficulty": "dificil",
 "src": "clozcam25",
 "vignette": "Tras una miocarditis leve ya resuelta se considera la reexposición. ¿Qué <span class='hy'>fracción de eyección mínima</span> en el ecocardiograma se exige?",
 "options": [
  "35 %",
  "40 %",
  "45 %",
  "50 %"
 ],
 "correct": 3,
 "whyCorrect": "Antes de reexponer se piden troponina, PCR, hemograma, signos vitales, electrocardiograma y ecocardiograma con fracción de eyección de al menos 50 %.",
 "pearl": "Reexposición: FEVI de 50 % o más.",
 "trap": "Aceptar una función apenas recuperada.",
 "cita": [
  {
   "donde": "Consenso internacional de miocarditis por clozapina, antes de reexponer",
   "texto": "transthoracic echocardiography with a left ventricular ejection fraction of at least 50%."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: corresponde a disfunción importante.",
  "No: aún hay disfunción.",
  "No: no alcanza el mínimo exigido.",
  "Correcta: es el requisito mínimo."
 ]
},
{
 "id": "psq-c94",
 "tipo": "diagnostico",
 "topic": "Esquizofrenia · Clozapina y miocarditis: criterios diagnósticos",
 "difficulty": "avanzada",
 "src": "clozcam25",
 "vignette": "Paciente con clozapina tiene <span class='hy'>troponina elevada de novo</span>, palpitaciones y función sistólica disminuida; se descartaron síndrome coronario e infección. No hay resonancia aún. ¿Qué se concluye?",
 "options": [
  "Cumple criterios clínicos de miocarditis",
  "No puede diagnosticarse sin biopsia",
  "No puede diagnosticarse sin resonancia",
  "No es miocarditis si faltan fiebre y eosinofilia"
 ],
 "correct": 0,
 "whyCorrect": "El diagnóstico clínico exige troponina elevada con un criterio mayor (resonancia) o dos menores; síntomas y caída de la función sistólica son dos menores.",
 "pearl": "Troponina más dos criterios menores bastan.",
 "trap": "Esperar la biopsia para actuar.",
 "cita": [
  {
   "donde": "Consenso internacional de miocarditis por clozapina, criterios",
   "texto": "Cardiac troponin elevation (new or significant change from baseline) with one major criterion or two minor criteria, after exclusion of acute coronary syndromes and acute infectious myocarditis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: troponina y dos criterios menores.",
  "No: la biopsia se reserva para casos con compromiso grave.",
  "No: la resonancia es uno de los caminos, no el único.",
  "No: ninguno de los dos se exige."
 ]
},
{
 "id": "psq-c95",
 "tipo": "diagnostico",
 "topic": "Trastorno bipolar · Embarazo y posparto: tamizaje positivo para bipolaridad",
 "difficulty": "residencia",
 "src": "canmat_peri25",
 "vignette": "Gestante con síntomas depresivos obtiene <span class='hy'>8 puntos en el cuestionario de trastornos del ánimo</span> (MDQ), sin las preguntas suplementarias. ¿Cómo se interpreta?",
 "options": [
  "Descarta bipolaridad por su alto valor predictivo",
  "Confirma trastorno bipolar y permite iniciar litio",
  "Tamizaje positivo que exige evaluación diagnóstica",
  "No sirve porque no se ha validado en el embarazo"
 ],
 "correct": 2,
 "whyCorrect": "Con corte de 7 o más identifica posibles casos, pero solo la mitad de los positivos tiene trastorno bipolar, así que requiere evaluación diagnóstica.",
 "pearl": "MDQ: sirve para descartar; el positivo se confirma.",
 "trap": "Diagnosticar con el cuestionario.",
 "cita": [
  {
   "donde": "Guía CANMAT de salud mental perinatal, tamizaje",
   "texto": "positive cases need to be followed by a diagnostic assessment since only 50% of those scoring positive in the MDQ have a diagnosis of BD."
  },
  {
   "donde": "Guía CANMAT de salud mental perinatal, corte",
   "texto": "when a cut-off score of 7 or above is used"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el valor predictivo negativo aplica a los negativos.",
  "No: un tamizaje no diagnostica.",
  "Correcta: el positivo se confirma clínicamente.",
  "No: hay evidencia en población perinatal."
 ]
},
{
 "id": "psq-c96",
 "tipo": "conducta",
 "topic": "Trastorno bipolar · Embarazo y posparto: psicosis de inicio súbito tras el parto",
 "difficulty": "dificil",
 "src": "canmat_peri25",
 "vignette": "Puérpera sin antecedentes conocidos presenta, al <span class='hy'>quinto día posparto</span>, insomnio, desorganización y delirios. ¿Qué es indispensable antes de atribuirlo a una psicosis posparto?",
 "options": [
  "Iniciar antidepresivo y revalorar en cuatro semanas",
  "Examen físico, neurológico y laboratorios con toxicológico",
  "Dar psicoterapia ambulatoria y seguir en la consulta",
  "Aplicar un cuestionario de depresión y esperar evolución"
 ],
 "correct": 1,
 "whyCorrect": "Debe hacerse examen físico y neurológico completo y laboratorios básicos, incluido toxicológico en orina, para descartar una causa orgánica.",
 "pearl": "Psicosis puerperal: primero descartar causa orgánica.",
 "trap": "Asumir que todo es psiquiátrico.",
 "cita": [
  {
   "donde": "Guía CANMAT de salud mental perinatal, evaluación",
   "texto": "There should be a full physical and neurological examination and basic laboratory testing including urine toxicology, to rule out any organic cause."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el antidepresivo solo puede agravarla.",
  "Correcta: descarta causas médicas.",
  "No: es una urgencia.",
  "No: el cuadro es psicótico y urgente."
 ]
},
{
 "id": "psq-c97",
 "tipo": "conducta",
 "topic": "Trastorno bipolar · Embarazo y posparto: prevención en quien ya tuvo psicosis posparto",
 "difficulty": "avanzada",
 "src": "canmat_peri25",
 "vignette": "Mujer con trastorno bipolar I que tuvo una <span class='hy'>psicosis tras su primer parto</span> planea otro embarazo. ¿Qué fármaco tiene la mejor evidencia para prevenir un nuevo episodio?",
 "options": [
  "Clonazepam",
  "Sertralina",
  "Ácido valproico",
  "Litio"
 ],
 "correct": 3,
 "whyCorrect": "El litio es el que tiene mejor evidencia para prevenir la psicosis posparto, en especial con antecedente de psicosis posparto y trastorno bipolar I.",
 "pearl": "Antecedente de psicosis posparto: pensar en litio.",
 "trap": "Esperar a que reaparezcan los síntomas.",
 "cita": [
  {
   "donde": "Guía CANMAT de salud mental perinatal, profilaxis",
   "texto": "Lithium appears to have the best evidence in the prevention of postpartum psychosis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no previene el episodio.",
  "No: un antidepresivo solo puede inducir viraje.",
  "No: no se recomienda en el periodo perinatal.",
  "Correcta: es la mejor evidencia disponible."
 ]
},
{
 "id": "psq-c98",
 "tipo": "conducta",
 "topic": "Trastorno bipolar · Embarazo y posparto: estabilizada que llega al parto",
 "difficulty": "residencia",
 "src": "canmat_peri25",
 "vignette": "Gestante con trastorno bipolar, en remisión con un antipsicótico bien tolerado, pregunta si debe <span class='hy'>suspenderlo al nacer el bebé</span>. ¿Qué se aconseja?",
 "options": [
  "Cambiarlo por un antidepresivo durante el puerperio",
  "Suspenderlo el día del parto y reiniciar si recae",
  "Continuar el tratamiento de mantenimiento en el posparto",
  "Reducirlo a la mitad hasta terminar la lactancia"
 ],
 "correct": 2,
 "whyCorrect": "Quienes están en remisión con tratamiento antimaníaco o antipsicótico en el embarazo deben continuarlo en el posparto, con vigilancia estrecha.",
 "pearl": "Remisión en el embarazo: mantener en el posparto.",
 "trap": "Retirar el fármaco justo en el periodo de mayor riesgo.",
 "cita": [
  {
   "donde": "Guía CANMAT de salud mental perinatal, mantenimiento",
   "texto": "those with BD in remission on appropriate antimanic or antipsychotic treatment in pregnancy should continue their maintenance pharmacotherapy into the postpartum"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aumenta el riesgo de viraje.",
  "No: deja sin protección el periodo crítico.",
  "Correcta: el posparto es de alto riesgo de recaída.",
  "No: la reducción no está sustentada."
 ]
},
{
 "id": "psq-c99",
 "tipo": "conducta",
 "topic": "Trastorno bipolar · Embarazo y posparto: manía aguda durante el embarazo",
 "difficulty": "dificil",
 "src": "canmat_peri25",
 "vignette": "Embarazada de 22 semanas con trastorno bipolar I, sin tratamiento, ingresa con un <span class='hy'>episodio maníaco</span>. ¿Cuál es una opción de primera línea?",
 "options": [
  "Ácido valproico",
  "Quetiapina",
  "Carbamazepina",
  "Fluoxetina"
 ],
 "correct": 1,
 "whyCorrect": "En la manía durante el embarazo, quetiapina y aripiprazol son las monoterapias de primera línea.",
 "pearl": "Manía en la gestación: quetiapina o aripiprazol.",
 "trap": "Usar el esquema de fuera del embarazo sin ajustar.",
 "cita": [
  {
   "donde": "Guía CANMAT de salud mental perinatal, manía",
   "texto": "quetiapine (despite concerns about a small increased risk for metabolic and sedative side effects) and aripiprazole"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se recomienda en el periodo perinatal.",
  "Correcta: es primera línea por seguridad y eficacia.",
  "No: no es primera línea y es teratógena.",
  "No: un antidepresivo agrava la manía."
 ]
},
{
 "id": "psq-c100",
 "tipo": "conducta",
 "topic": "Trastorno bipolar · Embarazo y posparto: llega tomando ácido valproico",
 "difficulty": "residencia",
 "src": "canmat_peri25",
 "vignette": "En la consulta preconcepcional, una paciente eutímica desde hace dos años refiere que toma <span class='hy'>divalproato</span>. ¿Qué plan conviene proponerle?",
 "options": [
  "Continuarlo y agregar solo más ácido fólico",
  "Mantenerlo sin cambios porque ya demostró ser eficaz",
  "Suspenderlo de golpe y observar hasta el parto",
  "Valorar en serio el cambio a otro fármaco sin desestabilizarla"
 ],
 "correct": 3,
 "whyCorrect": "Por el riesgo de malformaciones y alteraciones del neurodesarrollo se debe valorar seriamente el cambio, aun si ha sido eficaz, cuidando la estabilidad.",
 "pearl": "Valproato y embarazo: planear el cambio antes.",
 "trap": "Dejarlo porque funciona.",
 "cita": [
  {
   "donde": "Guía CANMAT de salud mental perinatal, valproato",
   "texto": "Serious consideration should be given to switching valproic acid to another medication even if it has been an effective treatment"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el folato no anula el riesgo.",
  "No: ignora la teratogenicidad.",
  "No: la suspensión brusca favorece la recaída.",
  "Correcta: reduce el riesgo sin descuidar la salud mental."
 ]
},
{
 "id": "psq-c101",
 "tipo": "conducta",
 "topic": "Trastorno bipolar · Embarazo y posparto: depresión bipolar en la gestante",
 "difficulty": "dificil",
 "src": "canmat_peri25",
 "vignette": "En el segundo trimestre, una paciente con antecedente de manía lleva tres semanas con <span class='hy'>anhedonia, hipersomnia y desesperanza</span>, sin ideación suicida. ¿Qué se prefiere iniciar?",
 "options": [
  "Ácido valproico o carbamazepina",
  "Sertralina o fluoxetina en monoterapia",
  "Quetiapina o lamotrigina",
  "Alprazolam o zolpidem"
 ],
 "correct": 2,
 "whyCorrect": "Para la depresión bipolar I aguda en el embarazo la primera línea es quetiapina o lamotrigina, teniendo presente que las concentraciones de lamotrigina bajan.",
 "pearl": "Depresión bipolar I en embarazo: quetiapina o lamotrigina.",
 "trap": "Tratarla como una depresión unipolar.",
 "cita": [
  {
   "donde": "Guía CANMAT de salud mental perinatal, depresión bipolar",
   "texto": "For acute BD I depression, quetiapine and lamotrigine are first-line recommendations in pregnancy"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se recomiendan en este contexto.",
  "No: el antidepresivo solo arriesga viraje.",
  "Correcta: son las de primera línea.",
  "No: no tratan el episodio."
 ]
},
{
 "id": "psq-c102",
 "tipo": "datos",
 "topic": "Trastorno bipolar · Embarazo y posparto: litio inmediatamente después del parto",
 "difficulty": "avanzada",
 "src": "canmat_peri25",
 "vignette": "Puérpera cuya dosis de litio se había subido en el embarazo reinicia la dosis previa a la gestación tras el parto. <span class='hy'>¿Cuándo medir la litemia?</span>",
 "options": [
  "A las 4 a 6 horas",
  "A los 5 a 7 días",
  "A las 4 a 6 semanas",
  "A los 3 a 6 meses"
 ],
 "correct": 1,
 "whyCorrect": "Tras el parto se reanuda la dosis previa al embarazo y se mide la concentración 5 a 7 días después para ajustar.",
 "pearl": "Litio posparto: dosis previa y litemia en 5–7 días.",
 "trap": "Mantener la dosis alta del embarazo sin controlar.",
 "cita": [
  {
   "donde": "Guía CANMAT de salud mental perinatal, litio posparto",
   "texto": "Monitor the lithium level 5–7 days later, and adjust the dose as needed"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aún no hay estado estable.",
  "Correcta: es el plazo indicado.",
  "No: se arriesga toxicidad o recaída antes.",
  "No: es demasiado tarde."
 ]
},
{
 "id": "psq-c103",
 "tipo": "conducta",
 "topic": "Trastorno bipolar · Embarazo y posparto: litio y preeclampsia",
 "difficulty": "dificil",
 "src": "canmat_peri25",
 "vignette": "Gestante en tratamiento con litio desarrolla <span class='hy'>preeclampsia</span> a las 35 semanas. ¿Qué se debe hacer con el litio?",
 "options": [
  "Agregar un antiinflamatorio para el dolor",
  "Duplicar la dosis para evitar la recaída",
  "Mantenerlo sin medir niveles ni función renal",
  "Suspenderlo por el riesgo de toxicidad renal"
 ],
 "correct": 3,
 "whyCorrect": "La preeclampsia altera la función renal y eleva el riesgo de toxicidad materna y fetal, por lo que el litio se debe suspender.",
 "pearl": "Preeclampsia: retirar el litio.",
 "trap": "Olvidar que el litio se elimina por el riñón.",
 "cita": [
  {
   "donde": "Guía CANMAT de salud mental perinatal, preeclampsia",
   "texto": "Lithium should be held for any patient that develops preeclampsia due to impaired kidney function"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: los antiinflamatorios elevan la litemia.",
  "No: aumenta la toxicidad.",
  "No: la función renal está comprometida.",
  "Correcta: se evita la toxicidad."
 ]
},
{
 "id": "psq-c104",
 "tipo": "conducta",
 "topic": "Trastorno bipolar · Embarazo y posparto: proteger el sueño",
 "difficulty": "residencia",
 "src": "canmat_peri25",
 "vignette": "Puérpera con trastorno bipolar en remisión tiene tomas nocturnas cada dos horas. ¿Qué intervención <span class='hy'>no farmacológica</span> se recomienda con énfasis para evitar la recaída?",
 "options": [
  "Proteger el sueño con apoyo en las tomas nocturnas",
  "Aumentar el ejercicio intenso en las noches",
  "Restringir el sueño diurno y nocturno a cuatro horas",
  "Suspender las visitas y dejarla sola con el bebé"
 ],
 "correct": 0,
 "whyCorrect": "La protección del sueño se recomienda con fuerza para prevenir recaídas, incluida la psicosis posparto; puede lograrse con otro adulto que dé leche extraída o fórmula.",
 "pearl": "Bipolaridad posparto: cuidar el sueño es tratamiento.",
 "trap": "Ver el desvelo como inevitable.",
 "cita": [
  {
   "donde": "Guía CANMAT de salud mental perinatal, sueño",
   "texto": "Sleep protection interventions are highly recommended for the prevention of relapse in perinatal bipolar disorder, including to help prevent postpartum psychosis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: previene recaídas.",
  "No: interfiere con el descanso.",
  "No: la privación de sueño precipita episodios.",
  "No: necesita apoyo, no aislamiento."
 ]
},
{
 "id": "psq-c105",
 "tipo": "conducta",
 "topic": "Psicosis · Primer episodio en mujeres: antipsicótico preferido",
 "difficulty": "residencia",
 "src": "schbul_fep26",
 "vignette": "Mujer de 22 años con un primer episodio psicótico, sin comorbilidades, teme subir de peso y perder la menstruación. ¿Cuál antipsicótico se <span class='hy'>prefiere ofrecer de entrada</span>?",
 "options": [
  "Olanzapina",
  "Aripiprazol",
  "Risperidona",
  "Paliperidona"
 ],
 "correct": 1,
 "whyCorrect": "El aripiprazol es la primera elección por su perfil favorable de prolactina y cardiometabólico.",
 "pearl": "Mujer con primer episodio: aripiprazol.",
 "trap": "Empezar olanzapina por costumbre.",
 "cita": [
  {
   "donde": "Guía del primer antipsicótico en mujeres, primera elección",
   "texto": "we recommend aripiprazole as the preferred medicine."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: alto riesgo cardiometabólico.",
  "Correcta: menor riesgo de prolactina y metabólico.",
  "No: eleva la prolactina.",
  "No: eleva la prolactina."
 ]
},
{
 "id": "psq-c106",
 "tipo": "datos",
 "topic": "Psicosis · Primer episodio en mujeres: dosis de inicio en la adulta",
 "difficulty": "avanzada",
 "src": "schbul_fep26",
 "vignette": "Se va a iniciar aripiprazol en una mujer de 28 años con un primer episodio. El panel consideró alta la dosis de arranque del fabricante. <span class='hy'>¿Con cuánto se recomienda empezar?</span>",
 "options": [
  "2 mg al día",
  "5 mg al día",
  "10 mg al día",
  "30 mg al día"
 ],
 "correct": 1,
 "whyCorrect": "Se recomienda iniciar con 5 mg en mujeres adultas, porque los 10 mg del fabricante se consideraron demasiado altos.",
 "pearl": "Aripiprazol en mujeres: iniciar con 5 mg.",
 "trap": "Copiar la dosis de la etiqueta.",
 "cita": [
  {
   "donde": "Guía del primer antipsicótico en mujeres, dosis de inicio",
   "texto": "A starting dose of 5 mg for adult females is therefore recommended."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es menor que la sugerida para la adulta.",
  "Correcta: es la dosis recomendada.",
  "No: es la del fabricante, que se consideró alta.",
  "No: es una dosis máxima, no de inicio."
 ]
},
{
 "id": "psq-c107",
 "tipo": "conducta",
 "topic": "Psicosis · Primer episodio en mujeres: fármacos que no van de primera línea",
 "difficulty": "residencia",
 "src": "schbul_fep26",
 "vignette": "Adolescente de 16 años con primer episodio psicótico. La familia pide el medicamento que le dio buen resultado a un primo. ¿Cuál de estos <span class='hy'>no se recomienda como primera línea</span> en ella?",
 "options": [
  "Lurasidona",
  "Aripiprazol",
  "Brexpiprazol",
  "Olanzapina"
 ],
 "correct": 3,
 "whyCorrect": "Los de mayor riesgo, como olanzapina, quetiapina, risperidona, paliperidona, amisulprida y los de primera generación, no van de primera línea en mujeres.",
 "pearl": "Olanzapina no es primera línea en mujeres con primer episodio.",
 "trap": "Elegir por la experiencia de otro paciente.",
 "cita": [
  {
   "donde": "Guía del primer antipsicótico en mujeres, no primera línea",
   "texto": "olanzapine, quetiapine, risperidone, paliperidone, and amisulpride—are not recommended first-line."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es opción en adolescentes.",
  "No: es la primera elección.",
  "No: es una alternativa en adolescentes.",
  "Correcta: su riesgo metabólico la excluye del inicio."
 ]
},
{
 "id": "psq-c108",
 "tipo": "datos",
 "topic": "Psicosis · Primer episodio en mujeres: anticoncepción con cariprazina",
 "difficulty": "avanzada",
 "src": "schbul_fep26",
 "vignette": "Mujer en edad fértil que recibe cariprazina decide suspenderla. ¿Por cuánto tiempo <span class='hy'>después de la última dosis</span> debe mantener anticoncepción altamente efectiva?",
 "options": [
  "Al menos 1 semana",
  "Al menos 4 semanas",
  "Al menos 10 semanas",
  "Al menos 26 semanas"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda anticoncepción altamente efectiva durante el tratamiento y al menos 10 semanas después de la última dosis.",
 "pearl": "Cariprazina: anticoncepción hasta 10 semanas después.",
 "trap": "Pensar que el riesgo termina al suspender.",
 "cita": [
  {
   "donde": "Guía del primer antipsicótico en mujeres, cariprazina",
   "texto": "contraceptive methods are recommended during treatment with cariprazine and for at least ten weeks following the last dose of cariprazine."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el fármaco persiste mucho más.",
  "No: sigue siendo insuficiente.",
  "Correcta: es el plazo recomendado.",
  "No: excede lo indicado."
 ]
},
{
 "id": "psq-c109",
 "tipo": "diagnostico",
 "topic": "Psicosis · Primer episodio en mujeres: cuánto esperar el efecto",
 "difficulty": "dificil",
 "src": "schbul_fep26",
 "vignette": "Al quinto día de aripiprazol, la paciente sigue con ideas delirantes, sin riesgo inminente ni efectos adversos. La familia dice que fracasó. ¿Cómo se interpreta?",
 "options": [
  "Es fracaso confirmado y debe pasar a clozapina",
  "Aún no alcanza el estado estable; tarda cerca de 2 semanas",
  "Hay resistencia al tratamiento y se agrega otro antipsicótico",
  "La dosis no sirve y debe triplicarse de inmediato"
 ],
 "correct": 1,
 "whyCorrect": "Por su vida media larga, el aripiprazol tarda aproximadamente 2 semanas en llegar al estado estable y su efecto es más lento.",
 "pearl": "Aripiprazol: dar tiempo, cerca de 2 semanas.",
 "trap": "Cambiar a los pocos días.",
 "cita": [
  {
   "donde": "Guía del primer antipsicótico en mujeres, vida media",
   "texto": "may take longer to reach steady state (approximately 2 weeks) resulting in a longer time-to-effect."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se han probado dos esquemas completos.",
  "Correcta: el efecto aún está en desarrollo.",
  "No: es demasiado pronto para hablar de resistencia.",
  "No: aumenta efectos adversos sin fundamento."
 ]
},
{
 "id": "psq-c110",
 "tipo": "conducta",
 "topic": "Psicosis · Primer episodio en mujeres: opción en la adolescente",
 "difficulty": "dificil",
 "src": "schbul_fep26",
 "vignette": "Paciente de 15 años que no toleró el aripiprazol por acatisia. Se busca otro agonista parcial recomendado para su edad. ¿Cuál es?",
 "options": [
  "Amisulprida",
  "Cariprazina",
  "Brexpiprazol",
  "Haloperidol"
 ],
 "correct": 2,
 "whyCorrect": "El brexpiprazol es la opción recomendada entre los 13 y 17 años; la cariprazina quedó solo para adultas.",
 "pearl": "Adolescente: brexpiprazol como alternativa.",
 "trap": "Extrapolar las opciones de la adulta.",
 "cita": [
  {
   "donde": "Guía del primer antipsicótico en mujeres, adolescentes",
   "texto": "brexpiprazole and cariprazine* are also recommended with brexpiprazole an option for females aged 13-17 years."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: eleva la prolactina y no es de primera línea.",
  "No: se recomienda solo en adultas.",
  "Correcta: está recomendado para su edad.",
  "No: es de primera generación."
 ]
},
{
 "id": "psq-c111",
 "tipo": "conducta",
 "topic": "Psicosis · Primer episodio en mujeres: pensar en clozapina desde el inicio",
 "difficulty": "avanzada",
 "src": "schbul_fep26",
 "vignette": "En la primera consulta de una mujer con psicosis de inicio reciente, el equipo arma el plan de seguimiento. ¿Qué se recomienda <span class='hy'>respecto a la clozapina</span>?",
 "options": [
  "Mencionarla solo tras cinco años de enfermedad",
  "Iniciarla como primer fármaco en todas",
  "Descartarla en mujeres por sus efectos",
  "Empezar a planearla desde la primera presentación"
 ],
 "correct": 3,
 "whyCorrect": "Se recomienda empezar a planear el uso de clozapina desde la primera presentación, sin que sea un fármaco de primera línea.",
 "pearl": "Clozapina: anticipar, no iniciar de entrada.",
 "trap": "Esperar años para considerar la resistencia.",
 "cita": [
  {
   "donde": "Guía del primer antipsicótico en mujeres, revisión",
   "texto": "A recommendation to start planning for clozapine from the time of first presentation is also detailed."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el retraso empeora el pronóstico.",
  "No: no es de primera línea.",
  "No: no está contraindicada por sexo.",
  "Correcta: evita retrasos si hay resistencia."
 ]
},
{
 "id": "psq-c112",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Esquizofrenia · Clozapina y neutrófilos: umbral para considerar suspender",
 "difficulty": "avanzada",
 "src": "anc_cloz26",
 "vignette": "Paciente en clozapina hace 5 meses, sin antecedentes hematológicos. Según el consenso de expertos, ¿con qué <span class='hy'>recuento absoluto de neutrófilos</span> por litro se considera suspenderla?",
 "options": [
  "Menos de 0,5 × 10⁹",
  "Menos de 1,0 × 10⁹",
  "Menos de 2,0 × 10⁹",
  "Menos de 3,5 × 10⁹"
 ],
 "correct": 1,
 "whyCorrect": "El consenso propone bajar el umbral para considerar la suspensión a 1,0 × 10⁹ células por litro en la población general.",
 "pearl": "Clozapina: considerar suspender con neutrófilos <1,0.",
 "trap": "Aplicar el umbral de leucocitos totales.",
 "cita": [
  {
   "donde": "Consenso mundial de vigilancia de la clozapina, resumen, umbrales",
   "texto": "lowering ANC thresholds for consideration of clozapine cessation to 1·0 × 10^9^ cells per L"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: ese umbral es para el fenotipo Duffy nulo.",
  "Correcta: es el umbral propuesto en general.",
  "No: es más restrictivo que lo propuesto.",
  "No: ese valor no es de neutrófilos para suspender."
 ]
},
{
 "id": "psq-c113",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Esquizofrenia · Clozapina y neutrófilos: fenotipo Duffy nulo",
 "difficulty": "dificil",
 "src": "anc_cloz26",
 "vignette": "Hombre afrodescendiente en clozapina, con fenotipo <span class='hy'>Duffy nulo</span> confirmado, tiene neutrófilos de 0,9 × 10⁹/L, estables y sin fiebre. ¿Qué corresponde según el consenso?",
 "options": [
  "Aplicar su umbral de 0,5 y no suspender por esta cifra",
  "Suspender de inmediato por estar bajo 1,0",
  "Suspender y no volver a ofrecer clozapina",
  "Cambiar a olanzapina por neutropenia grave"
 ],
 "correct": 0,
 "whyCorrect": "Para las personas Duffy nulas el umbral propuesto es 0,5 × 10⁹ células por litro, porque sus recuentos basales son más bajos.",
 "pearl": "Duffy nulo: el umbral es 0,5.",
 "trap": "Privar de clozapina por una neutropenia benigna.",
 "cita": [
  {
   "donde": "Consenso mundial de vigilancia de la clozapina, resumen, Duffy nulo",
   "texto": "(0·5 × 10^9^ cells per L for Duffy antigen receptor for chemokines-null individuals)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: 0,9 está por encima de su umbral.",
  "No: ese umbral es para la población general.",
  "No: se perdería un tratamiento útil sin motivo.",
  "No: la cifra no es neutropenia grave para su fenotipo."
 ]
},
{
 "id": "psq-c114",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Esquizofrenia · Clozapina y neutrófilos: hasta cuándo el hemograma rutinario",
 "difficulty": "residencia",
 "src": "anc_cloz26",
 "vignette": "Paciente estable en clozapina, con neutrófilos normales en todos sus controles, pregunta <span class='hy'>hasta cuándo seguirán los hemogramas de rutina</span>. ¿Qué propone el consenso?",
 "options": [
  "Suspenderlos a las 18 semanas",
  "Suspenderlos después de 2 años",
  "Suspenderlos después de 10 años",
  "Mantenerlos de por vida"
 ],
 "correct": 1,
 "whyCorrect": "Se recomienda dejar el recuento rutinario de neutrófilos después de 2 años de tratamiento.",
 "pearl": "Hemograma rutinario: hasta los 2 años.",
 "trap": "Creer que dura toda la vida.",
 "cita": [
  {
   "donde": "Consenso mundial de vigilancia de la clozapina, resumen, duración",
   "texto": "discontinuing routine ANC monitoring after 2 years."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es muy pronto.",
  "Correcta: es lo propuesto.",
  "No: es más de lo necesario.",
  "No: es la práctica que se busca cambiar."
 ]
},
{
 "id": "psq-c115",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Esquizofrenia · Clozapina y neutrófilos: qué más se vigila",
 "difficulty": "residencia",
 "src": "anc_cloz26",
 "vignette": "Tras años sin problemas hematológicos, el control de un paciente en clozapina se reduce al recuento de células. ¿Qué otros efectos adversos <span class='hy'>deben vigilarse activamente</span>?",
 "options": [
  "Estreñimiento, síndrome metabólico, sialorrea y taquicardia",
  "Ototoxicidad, neuropatía periférica y cataratas",
  "Hiperplasia gingival, hirsutismo y temblor fino",
  "Tendinitis, fotosensibilidad y manchas dentales"
 ],
 "correct": 0,
 "whyCorrect": "El consenso pide vigilar síndrome metabólico, estreñimiento, reflujo, sialorrea, enuresis nocturna, taquicardia, apnea del sueño y sedación, entre otros.",
 "pearl": "Clozapina: no es solo el hemograma.",
 "trap": "Olvidar el estreñimiento, que puede ser grave.",
 "cita": [
  {
   "donde": "Consenso mundial de vigilancia de la clozapina, resumen, efectos adversos",
   "texto": "should address the metabolic syndrome, constipation, gastro-oesophageal reflux, sialorrhea, nocturnal enuresis, tachycardia, sleep apnoea, sedation, and other ADRs."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: son los que el consenso enumera.",
  "No: corresponden a otros fármacos.",
  "No: son típicos de ciertos antiepilépticos e inmunosupresores.",
  "No: corresponden a antibióticos."
 ]
},
{
 "id": "psq-c116",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Riesgo suicida · psicoterapia tras un intento",
 "difficulty": "residencia",
 "src": "annals_suic25",
 "vignette": "Hombre de 24 años, valorado dos semanas después de un <span class='hy'>intento de suicidio</span>. Persiste ideación intermitente, sin plan actual ni psicosis. ¿Qué psicoterapia tiene mejor respaldo para reducir un nuevo intento?",
 "options": [
  "Psicoterapia psicoanalítica de larga duración",
  "Terapia cognitivo-conductual",
  "Psicoeducación grupal sobre depresión",
  "Terapia de apoyo sin estructura definida"
 ],
 "correct": 1,
 "whyCorrect": "La guía recomienda la terapia cognitivo-conductual para reducir los intentos y la ideación en quienes tienen antecedente de conducta suicida o de violencia autodirigida.",
 "pearl": "Intento previo: terapia cognitivo-conductual.",
 "trap": "Ofrecer apoyo inespecífico como si fuera equivalente.",
 "cita": [
  {
   "donde": "Guía VA/DoD 2024 de riesgo suicida (sinopsis, Ann Intern Med 2025), recomendación",
   "texto": "Cognitive behavioral therapy was also recommended for reducing the risk for suicide attempts and decreasing suicidal ideation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es la intervención recomendada.",
  "Correcta: es la recomendada tras un intento.",
  "No: informa, pero no es la recomendada.",
  "No: no tiene la misma recomendación."
 ]
},
{
 "id": "psq-c117",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Riesgo suicida · seguimiento después del alta",
 "difficulty": "basica",
 "src": "annals_suic25",
 "vignette": "Mujer de 37 años que egresa tras un <span class='hy'>intento de suicidio</span>. Vive lejos y podría faltar a los controles. Además del plan de tratamiento, ¿qué estrategia añade para prevenir la repetición?",
 "options": [
  "Contrato escrito de no hacerse daño",
  "Control único a los seis meses",
  "Comunicaciones periódicas tras el alta",
  "Entrega de una escala para autoaplicar"
 ],
 "correct": 2,
 "whyCorrect": "La guía recomienda las comunicaciones periódicas después de un intento previo como estrategia de prevención.",
 "pearl": "El contacto repetido tras el alta también previene.",
 "trap": "Creer que un contrato de no suicidio protege.",
 "cita": [
  {
   "donde": "Guía VA/DoD 2024 de riesgo suicida (sinopsis, Ann Intern Med 2025), seguimiento",
   "texto": "Periodic communications after previous suicide attempts were also recommended as a prevention strategy."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es una estrategia recomendada aquí.",
  "No: es tardío y aislado.",
  "Correcta: estrategia recomendada.",
  "No: una escala sola no previene."
 ]
},
{
 "id": "psq-c118",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Riesgo suicida · esquizofrenia con conducta suicida",
 "difficulty": "dificil",
 "src": "annals_suic25",
 "vignette": "Hombre de 29 años con <span class='hy'>esquizofrenia</span> y dos intentos de suicidio pese a adherencia a risperidona. Síntomas psicóticos parcialmente controlados. ¿Qué cambio farmacológico considera?",
 "options": [
  "Cambiar a clozapina",
  "Agregar una benzodiacepina fija",
  "Cambiar a haloperidol",
  "Agregar un estabilizador del ánimo"
 ],
 "correct": 0,
 "whyCorrect": "La clozapina tiene un papel en el manejo del riesgo suicida en personas con esquizofrenia.",
 "pearl": "Esquizofrenia y riesgo suicida: piense en clozapina.",
 "trap": "Dejar la clozapina solo para la falta de respuesta psicótica.",
 "cita": [
  {
   "donde": "Guía VA/DoD 2024 de riesgo suicida (sinopsis, Ann Intern Med 2025), fármacos",
   "texto": "Pharmacologic treatments, such as clozapine or ketamine infusion, also have a role in the management of suicide risk"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: fármaco con papel específico.",
  "No: no trata el riesgo de base.",
  "No: no aporta beneficio específico.",
  "No: no es la opción señalada."
 ]
},
{
 "id": "psq-c119",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Riesgo suicida · depresión mayor con ideación",
 "difficulty": "residencia",
 "src": "annals_suic25",
 "vignette": "Mujer de 45 años hospitalizada con <span class='hy'>trastorno depresivo mayor</span> e ideación suicida intensa. El psiquiatra busca, además de la protección y el antidepresivo, una opción con papel sobre el riesgo suicida. ¿Cuál es?",
 "options": [
  "Propranolol oral",
  "Bupropión en dosis bajas",
  "Zolpidem nocturno",
  "Infusión de ketamina"
 ],
 "correct": 3,
 "whyCorrect": "La infusión de ketamina tiene un papel en el manejo del riesgo suicida en el trastorno depresivo mayor.",
 "pearl": "Depresión mayor con riesgo suicida: ketamina como opción.",
 "trap": "Esperar solo el efecto tardío del antidepresivo.",
 "cita": [
  {
   "donde": "Guía VA/DoD 2024 de riesgo suicida (sinopsis, Ann Intern Med 2025), fármacos",
   "texto": "also have a role in the management of suicide risk among those with schizophrenia or major depressive disorder, respectively."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no actúa sobre el riesgo suicida.",
  "No: no es la opción descrita.",
  "No: solo trata el insomnio.",
  "Correcta: opción con papel descrito."
 ]
},
{
 "id": "psq-c120",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Riesgo suicida · tamizaje poblacional",
 "difficulty": "avanzada",
 "src": "annals_suic25",
 "vignette": "Una institución propone un <span class='hy'>programa de tamizaje de riesgo suicida</span> y afirma que está demostrado que reduce las muertes. Según la revisión de la guía, ¿qué puede responderse sobre esa evidencia?",
 "options": [
  "Demuestra reducción clara de las muertes",
  "Es insuficiente para recomendar a favor o en contra",
  "Demuestra que aumenta los intentos",
  "Indica suspender cualquier instrumento validado"
 ],
 "correct": 1,
 "whyCorrect": "La evidencia es insuficiente para recomendar a favor o en contra de los programas de tamizaje como forma de reducir intentos o muertes; sí existen instrumentos validados para identificar poblaciones de mayor riesgo.",
 "pearl": "Tamizaje: evidencia insuficiente sobre desenlaces duros.",
 "trap": "Confundir identificar riesgo con reducir muertes.",
 "cita": [
  {
   "donde": "Guía VA/DoD 2024 de riesgo suicida (sinopsis, Ann Intern Med 2025), tamizaje",
   "texto": "insufficient evidence to recommend for or against suicide risk screening programs as a means for reducing suicide attempts or deaths"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se ha demostrado.",
  "Correcta: así lo concluye la guía.",
  "No: no se describe daño.",
  "No: hay instrumentos útiles para identificar riesgo."
 ]
},
{
 "id": "psq-c121",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Depresión mayor · recaída frente a síntomas de suspensión",
 "difficulty": "residencia",
 "src": "jamapsy_disc25",
 "vignette": "Mujer con depresión mayor en remisión suspendió su antidepresivo. Semanas después, ya sin mareo ni náuseas, reaparecen <span class='hy'>ánimo bajo persistente y anhedonia</span>. ¿Cómo interpretas el cuadro?",
 "options": [
  "Recaída de la depresión",
  "Síndrome de suspensión tardío",
  "Trastorno de ansiedad por suspensión",
  "Viraje a un trastorno bipolar"
 ],
 "correct": 0,
 "whyCorrect": "El empeoramiento del ánimo no se asoció con la suspensión: cuando la depresión aparece más adelante, indica recaída.",
 "pearl": "Ánimo bajo que reaparece después de suspender: pensar en recaída.",
 "trap": "Atribuir a la suspensión un nuevo episodio depresivo.",
 "cita": [
  {
   "donde": "Metaanálisis de síntomas por suspensión de antidepresivos (JAMA Psychiatry 2025), ánimo y suspensión",
   "texto": "Mood worsening was not associated with discontinuation"
  },
  {
   "donde": "Metaanálisis de síntomas por suspensión de antidepresivos (JAMA Psychiatry 2025), interpretación",
   "texto": "later presentation of depression after discontinuation is indicative of depression relapse"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el regreso de la enfermedad.",
  "No: la suspensión no se asoció con empeorar el ánimo.",
  "No: el cuadro es depresivo, no ansioso.",
  "No: no hay síntomas de manía."
 ]
},
{
 "id": "psq-c122",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Depresión mayor · síntoma de suspensión más frecuente",
 "difficulty": "basica",
 "src": "jamapsy_disc25",
 "vignette": "Vas a retirar el antidepresivo a un adulto en remisión y le explicas qué puede sentir en los primeros días. Según los ensayos aleatorizados, ¿cuál es el <span class='hy'>síntoma de suspensión más prevalente</span>?",
 "options": [
  "Mareo",
  "Náuseas",
  "Nerviosismo",
  "Tristeza"
 ],
 "correct": 0,
 "whyCorrect": "El mareo fue el síntoma de suspensión más prevalente; náuseas, vértigo y nerviosismo también aumentan, y no se asoció con síntomas depresivos.",
 "pearl": "Suspensión de antidepresivo: el mareo es lo más frecuente.",
 "trap": "Esperar tristeza como síntoma de suspensión.",
 "cita": [
  {
   "donde": "Metaanálisis de síntomas por suspensión de antidepresivos (JAMA Psychiatry 2025), más prevalente",
   "texto": "Dizziness was the most prevalent discontinuation symptom"
  },
  {
   "donde": "Metaanálisis de síntomas por suspensión de antidepresivos (JAMA Psychiatry 2025), depresión",
   "texto": "Discontinuation was not associated with depression symptoms"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el más prevalente.",
  "No: aumenta, pero es menos prevalente.",
  "No: aumenta, pero es menos prevalente.",
  "No: no se asoció con la suspensión."
 ]
},
{
 "id": "psq-c123",
 "tipo": "datos",
 "topic": "Depresión mayor · adyuvante con mejor aceptabilidad",
 "difficulty": "dificil",
 "src": "jamapsy_adj26",
 "vignette": "Paciente con depresión mayor sin remisión pese a un antidepresivo. Vas a añadir un antipsicótico atípico y le preocupa <span class='hy'>terminar abandonándolo</span>. ¿Cuál mostró la mejor aceptabilidad como adyuvante?",
 "options": [
  "Aripiprazol",
  "Cariprazina",
  "Brexpiprazol",
  "Lumateperona"
 ],
 "correct": 0,
 "whyCorrect": "El aripiprazol tuvo la mejor aceptabilidad, medida como abandono por cualquier causa. La comparación es indirecta, sin estudios que los enfrenten. La lumateperona tuvo la mayor eficacia y la menor aceptabilidad.",
 "pearl": "Al elegir el adyuvante se sopesan juntas la eficacia y la aceptabilidad.",
 "trap": "Elegir por eficacia sin mirar los abandonos.",
 "cita": [
  {
   "donde": "Metaanálisis en red de antipsicóticos adyuvantes (JAMA Psychiatry 2026), aceptabilidad",
   "texto": "with aripiprazole exhibiting the highest acceptability"
  },
  {
   "donde": "Metaanálisis en red de antipsicóticos adyuvantes (JAMA Psychiatry 2026), texto completo",
   "texto": "Compared to placebo, lumateperone had the highest efficacy (RR, 1.72; 95% CrI, 1.40-2.15)"
  },
  {
   "donde": "Metaanálisis en red de antipsicóticos adyuvantes (JAMA Psychiatry 2026), texto completo",
   "texto": "Clinical decisions regarding atypical antipsychotics need to simultaneously weigh estimated relative efficacy as well as acceptability."
  },
  {
   "donde": "Metaanálisis en red de antipsicóticos adyuvantes (JAMA Psychiatry 2026), texto completo",
   "texto": "and acceptability (ie, all-cause discontinuation)."
  },
  {
   "donde": "Metaanálisis en red de antipsicóticos adyuvantes (JAMA Psychiatry 2026), texto completo",
   "texto": "The highest acceptability was noted for aripiprazole (RR, 1.16; 95% CrI, 0.89-1.50)"
  },
  {
   "donde": "Metaanálisis en red de antipsicóticos adyuvantes (JAMA Psychiatry 2026), texto completo",
   "texto": "followed by cariprazine (RR, 1.44; 95% CrI, 1.15-1.82), brexpiprazole (RR, 1.47; 95% CrI, 1.18-1.85), quetiapine XR (RR, 1.56; 95% CrI, 1.14-2.12), and lumateperone (RR, 2.30; 95% CrI, 1.45-3.84)"
  },
  {
   "donde": "Metaanálisis en red de antipsicóticos adyuvantes (JAMA Psychiatry 2026), texto completo",
   "texto": "there are no head-to-head trials"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: tuvo el menor abandono relativo.",
  "No: tuvo más abandonos que el aripiprazol.",
  "No: también tuvo más abandonos que el aripiprazol.",
  "No: fue el de mayor eficacia y el de más abandonos."
 ]
},
{
 "id": "psq-c124",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Consumo de alcohol · instrumento de tamizaje",
 "difficulty": "basica",
 "src": "mja_alcohol21",
 "vignette": "Hombre de 45 años hospitalizado por gastritis. Refiere que <span class='hy'>bebe con frecuencia</span> y quieres detectar un consumo de riesgo con el instrumento de mejor desempeño. ¿Cuál aplicas?",
 "options": [
  "Volumen corpuscular medio",
  "Cuestionario CAGE",
  "Escala CIWA-Ar",
  "Cuestionario AUDIT"
 ],
 "correct": 3,
 "whyCorrect": "El AUDIT es el instrumento de tamizaje más efectivo y se recomienda en atención primaria y hospitalaria.",
 "pearl": "Tamizaje de alcohol: AUDIT; gravedad de la abstinencia: CIWA-Ar.",
 "trap": "Usar una escala de abstinencia para tamizar.",
 "cita": [
  {
   "donde": "Haber PS, et al. Med J Aust 2021: tamizaje",
   "texto": "The Alcohol Use Disorders Identification Test (AUDIT) is the most effective screening tool"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es un marcador de apoyo, no de tamizaje.",
  "No: es más corto y menos efectivo.",
  "No: mide la gravedad de la abstinencia.",
  "Correcta: es el de mejor desempeño."
 ]
},
{
 "id": "psq-c125",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · abstinencia leve: dónde y con qué",
 "difficulty": "residencia",
 "src": "mja_alcohol21",
 "vignette": "Hombre de 38 años con temblor e insomnio tras suspender el alcohol. Está orientado, <span class='hy'>sin convulsiones ni delirium previos, y vive con su familia</span>. ¿Qué plan propones?",
 "options": [
  "Ambulatorio, con acamprosato para los síntomas",
  "Hospitalización con diazepam en dosis fija continua",
  "Ambulatorio, con haloperidol como único fármaco",
  "Ambulatorio, con diazepam en descenso gradual"
 ],
 "correct": 3,
 "whyCorrect": "La mayoría de las abstinencias se puede manejar de forma ambulatoria con apoyo adecuado, con esquemas de diazepam en descenso y entrega diaria.",
 "pearl": "Abstinencia sin factores de gravedad: ambulatoria y con descenso de benzodiacepina.",
 "trap": "Usar un fármaco de mantenimiento de abstinencia para tratar los síntomas agudos.",
 "cita": [
  {
   "donde": "Haber PS, et al. Med J Aust 2021: ámbito",
   "texto": "Most cases of withdrawal can be managed in an ambulatory setting with appropriate support"
  },
  {
   "donde": "Haber PS, et al. Med J Aust 2021: fármaco",
   "texto": "Tapering diazepam regimens (Level A) with daily staged supply from a pharmacy or clinic are recommended"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: sirve para mantener la abstinencia, no para la fase aguda.",
  "No: no hay indicación de hospitalizar ni de dosis fija.",
  "No: el antipsicótico no previene convulsiones.",
  "Correcta: es el manejo recomendado."
 ]
},
{
 "id": "psq-c126",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · abstinencia en el adulto mayor",
 "difficulty": "avanzada",
 "src": "mja_alcohol21",
 "vignette": "Mujer de <span class='hy'>78 años</span>, frágil, con síndrome de abstinencia alcohólica que requiere benzodiacepina. ¿Cuál es preferible?",
 "options": [
  "Clordiazepóxido",
  "Diazepam",
  "Lorazepam",
  "Clonazepam"
 ],
 "correct": 2,
 "whyCorrect": "En el adulto mayor se sugiere una benzodiacepina de acción más corta; entre las opciones es el lorazepam.",
 "pearl": "Mayor y frágil: benzodiacepina de acción corta.",
 "trap": "Repetir el diazepam del adulto joven, que se acumula.",
 "cita": [
  {
   "donde": "Haber PS, et al. Med J Aust 2021: adulto mayor",
   "texto": "Consider shorter acting benzodiazepines for withdrawal management"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: también se acumula.",
  "No: vida media larga con metabolitos activos.",
  "Correcta: es la de acción más corta.",
  "No: vida media prolongada."
 ]
},
{
 "id": "psq-c127",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · mantener la abstinencia",
 "difficulty": "residencia",
 "src": "mja_alcohol21",
 "vignette": "Hombre con dependencia del alcohol que completó la desintoxicación y <span class='hy'>quiere mantenerse sin beber</span>. ¿Qué medicamento de primera línea indicas?",
 "options": [
  "Topiramato",
  "Diazepam continuado",
  "Baclofeno",
  "Acamprosato"
 ],
 "correct": 3,
 "whyCorrect": "El acamprosato se recomienda para ayudar a mantener la abstinencia; baclofeno y topiramato no son de primera línea.",
 "pearl": "Tras la desintoxicación: acamprosato para sostener la abstinencia.",
 "trap": "Prolongar la benzodiacepina después de la fase aguda.",
 "cita": [
  {
   "donde": "Haber PS, et al. Med J Aust 2021: mantenimiento",
   "texto": "Acamprosate is recommended to help maintain abstinence from alcohol"
  },
  {
   "donde": "Haber PS, et al. Med J Aust 2021: segunda línea",
   "texto": "baclofen and topiramate exists, but their side effect profiles are complex and neither should be a first-line medication"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es de primera línea.",
  "No: es para la abstinencia aguda.",
  "No: no es de primera línea.",
  "Correcta: es de primera línea."
 ]
},
{
 "id": "psq-c128",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · prevenir recaída en consumo intenso",
 "difficulty": "residencia",
 "src": "mja_alcohol21",
 "vignette": "Mujer con dependencia del alcohol, sin consumo de opioides y con función hepática conservada, cuyo objetivo es <span class='hy'>evitar recaer en el consumo intenso</span>. ¿Qué indicas?",
 "options": [
  "Diazepam de mantenimiento",
  "Disulfiram sin supervisión",
  "Naltrexona",
  "Topiramato de entrada"
 ],
 "correct": 2,
 "whyCorrect": "La naltrexona se recomienda para prevenir la recaída en el consumo intenso.",
 "pearl": "Evitar recaída en consumo intenso: naltrexona.",
 "trap": "Dar disulfiram a quien no tiene supervisión ni busca abstinencia total.",
 "cita": [
  {
   "donde": "Haber PS, et al. Med J Aust 2021: recaída",
   "texto": "Naltrexone is recommended for prevention of relapse to heavy drinking"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: genera dependencia y no previene recaídas.",
  "No: exige supervisión estrecha.",
  "Correcta: es la indicación del fármaco.",
  "No: no es de primera línea."
 ]
},
{
 "id": "psq-c129",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Consumo de alcohol · cuándo usar disulfiram",
 "difficulty": "avanzada",
 "src": "mja_alcohol21",
 "vignette": "Un colega propone disulfiram para el tratamiento de la dependencia del alcohol. ¿En cuál de estos pacientes <span class='hy'>es razonable</span>?",
 "options": [
  "Vive sin apoyo y rechaza cualquier seguimiento",
  "Quiere reducir el consumo sin dejarlo del todo",
  "Cursa con abstinencia aguda y aún está bebiendo",
  "Motivado a la abstinencia y con toma supervisada"
 ],
 "correct": 3,
 "whyCorrect": "El disulfiram solo se recomienda con supervisión estrecha y en pacientes motivados para la abstinencia.",
 "pearl": "Disulfiram: motivación y supervisión, ambas.",
 "trap": "Formularlo para reducir consumo, lo que expone a la reacción aversiva.",
 "cita": [
  {
   "donde": "Haber PS, et al. Med J Aust 2021: condiciones",
   "texto": "Disulfiram is only recommended in close supervision settings where patients are motivated for abstinence"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: falta la supervisión.",
  "No: cualquier ingesta desencadena la reacción.",
  "No: está contraindicado si hay alcohol en el organismo.",
  "Correcta: cumple las dos condiciones."
 ]
},
{
 "id": "psq-c130",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Consumo de alcohol · dependencia durante la gestación",
 "difficulty": "residencia",
 "src": "mja_alcohol21",
 "vignette": "Gestante de 16 semanas que reconoce <span class='hy'>dependencia del alcohol</span> y desea dejarlo. ¿Cuál es la conducta recomendada?",
 "options": [
  "Iniciar naltrexona ambulatoria y control en el primer mes",
  "Manejo ambulatorio con diazepam en esquema de descenso",
  "Hospitalizar en unidad materna con especialista en adicciones",
  "Consejería breve para reducir el consumo y seguimiento"
 ],
 "correct": 2,
 "whyCorrect": "La gestante con dependencia del alcohol debe hospitalizarse para tratamiento en una unidad materna que cuente con especialista en adicciones.",
 "pearl": "Gestante dependiente: hospitalizar.",
 "trap": "Aplicar el manejo ambulatorio del adulto no gestante.",
 "cita": [
  {
   "donde": "Haber PS, et al. Med J Aust 2021: gestación",
   "texto": "Pregnant women who are alcohol dependent should be admitted to hospital for treatment in an appropriate maternity unit that has an addiction specialist"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el abordaje inicial en la gestante.",
  "No: en gestación se requiere hospitalizar.",
  "Correcta: es el ámbito recomendado.",
  "No: insuficiente ante dependencia."
 ]
}
],
  "fichas": [],
  "tarjetas": [],
  "revision": "verificada"
});
