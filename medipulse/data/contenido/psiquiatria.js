// Psiquiatría: contenido incluido en la app · paquete "psiquiatria" (módulo aparte; aún no entra al diagnóstico).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los "id" nunca se cambian ni se reutilizan: el progreso de cada usuario se guarda con ellos.
MP_CONTENIDO.agregar({
  "especialidad": "Psiquiatría",
  "prefijo": "psq",
  "paquete": "psiquiatria",
  "actualizado": "2026-12-24",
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
}
],
  "fichas": [],
  "tarjetas": [],
  "revision": "verificada"
});
