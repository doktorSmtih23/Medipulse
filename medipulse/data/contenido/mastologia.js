// Mastología: contenido incluido en la app · paquete "mastologia" (módulo aparte; aún no entra al diagnóstico).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los "id" nunca se cambian ni se reutilizan: el progreso de cada usuario se guarda con ellos.
MP_CONTENIDO.agregar({
  "especialidad": "Mastología",
  "prefijo": "mas",
  "paquete": "mastologia",
  "actualizado": "2026-12-31",
  "casos": [
    {
      "id": "mas-c01",
      "tipo": "conducta",
      "topic": "Lesiones con atipia · Hiperplasia ductal atípica",
      "difficulty": "residencia",
      "src": "asbrs_atipia26",
      "vignette": "Mujer de 52 años. La mamografía de tamizaje muestra <span class='hy'>microcalcificaciones agrupadas con distorsión de la arquitectura</span>. La biopsia con aguja gruesa, concordante con la imagen, informa <span class='hy'>hiperplasia ductal atípica</span>, confirmada por dos patólogos. ¿Qué haces?",
      "options": [
        "Mastectomía simple por el alto riesgo de cáncer invasor",
        "Escisión diagnóstica, sin exigir márgenes negativos",
        "Resonancia magnética de mama para decidir si se opera",
        "Solo control con mamografía anual, sin más estudios"
      ],
      "correct": 1,
      "whyCorrect": "La mayoría de las hiperplasias ductales atípicas en biopsia con aguja gruesa se extirpan para descartar algo más grave. A diferencia del CLIS pleomórfico y florido, no se exige margen negativo. Esta paciente no cumple los criterios para observar, porque hay distorsión.",
      "pearl": "Se puede observar sin cirugía solo si cumple todo: no palpable, solo calcificaciones (sin masa, asimetría ni distorsión), lesión focal, más del 50 % de las calcificaciones muestreadas y concordancia.",
      "trap": "Pedir resonancia para decidir: no debe cambiar la indicación de escisión.",
      "cita": [
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Resumen",
          "texto": "Currently available evidence supports the need to diagnostically excise most ADH, P-LCIS, and F-LCIS cases identified on core biopsy, although some ADH cases fulfilling strict criteria and multidisciplinary consensus can be observed. P-LCIS and F-LCIS require a negative margin, but ADH does not."
        },
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Tabla 2, enunciado 3b",
          "texto": "Calcifications alone seen on mammogram with no associated mass, asymmetry, or distortion"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la conducta es la escisión diagnóstica, no la mastectomía.",
        "Correcta: escisión diagnóstica; en la hiperplasia ductal atípica no se exige margen negativo.",
        "No: la resonancia no debe cambiar la indicación de escisión.",
        "No: hay distorsión; no cumple los criterios para observar sin cirugía."
      ]
    },
    {
      "id": "mas-c02",
      "tipo": "conducta",
      "topic": "Lesiones con atipia · Carcinoma lobulillar in situ clásico",
      "difficulty": "residencia",
      "src": "asbrs_atipia26",
      "vignette": "Mujer de 46 años, sin antecedente de cáncer de mama. La biopsia con aguja gruesa de unas calcificaciones informa <span class='hy'>carcinoma lobulillar in situ clásico</span>, <span class='hy'>concordante</span> con la imagen. ¿Cuál es la conducta?",
      "options": [
        "Escisión quirúrgica de toda la zona con márgenes negativos",
        "Escisión diagnóstica sin importar los márgenes",
        "Observación, asesoría de riesgo y ofrecer quimioprevención",
        "Radioterapia sobre la mama afectada después de la biopsia"
      ],
      "correct": 2,
      "whyCorrect": "El CLIS clásico y la hiperplasia lobulillar atípica concordantes no requieren escisión. Sí aumentan el riesgo de cáncer de por vida: se asesora a la paciente y se ofrecen estrategias de reducción del riesgo, incluida la quimioprevención.",
      "pearl": "Los modelos de Gail, Tyrer-Cuzick (v7 y v8) y del BCSC sobreestiman el riesgo en estas pacientes: no se usan para calcularlo.",
      "trap": "Operar el CLIS clásico como si fuera un carcinoma ductal in situ.",
      "cita": [
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Resumen",
          "texto": "ALH and C-LCIS can be safely observed if the core biopsy diagnosis is concordant with imaging features (ie, radiographic-pathologic concordance is established)."
        },
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Tabla 3, enunciado 1a",
          "texto": "Patients diagnosed with ALH and C-LCIS with no personal history of breast cancer should be counseled about their increased lifetime risk of breast cancer and should be offered risk-reducing strategies, including chemoprevention."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el CLIS clásico concordante no requiere escisión.",
        "No: el CLIS clásico concordante no requiere escisión; se observa y se ofrece quimioprevención.",
        "Correcta: observación, asesoría del riesgo y ofrecer quimioprevención.",
        "No: el CLIS clásico concordante se observa; se ofrecen estrategias de reducción del riesgo."
      ]
    },
    {
      "id": "mas-c03",
      "tipo": "conducta",
      "topic": "Lesiones con atipia · CLIS pleomórfico",
      "difficulty": "dificil",
      "src": "asbrs_atipia26",
      "vignette": "Mujer de 58 años. La biopsia con aguja gruesa de una lesión mamográfica informa <span class='hy'>carcinoma lobulillar in situ pleomórfico</span>. ¿Qué conducta quirúrgica corresponde?",
      "options": [
        "Observación con una mamografía de control a los 6 meses",
        "Solo quimioprevención, sin cirugía",
        "Escisión diagnóstica sin importar el estado de los márgenes",
        "Escisión con margen negativo"
      ],
      "correct": 3,
      "whyCorrect": "El CLIS pleomórfico y el florido se extirpan siempre, sea cual sea el estudio que los detectó, y requieren margen negativo (sin lesión en la tinta).",
      "pearl": "Margen negativo: sí en CLIS pleomórfico y florido; no en hiperplasia ductal atípica; no hace falta reoperar por HLA o CLIS clásico en el margen.",
      "trap": "Manejarlo como un CLIS clásico, que se puede observar.",
      "cita": [
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Resumen",
          "texto": "P-LCIS and F-LCIS require a negative margin, but ADH does not."
        },
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Tabla 3, enunciado 3b",
          "texto": "P-LCIS and F-LCIS identified on core biopsy should be followed by diagnostic excision regardless of the imaging modality of diagnosis."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el CLIS pleomórfico se extirpa siempre.",
        "No: el CLIS pleomórfico requiere escisión diagnóstica.",
        "No: el CLIS pleomórfico requiere margen negativo.",
        "Correcta: escisión con margen negativo."
      ]
    },
    {
      "id": "mas-c04",
      "tipo": "conducta",
      "topic": "Lesiones con atipia · Atipia epitelial plana",
      "difficulty": "basica",
      "src": "asbrs_atipia26",
      "vignette": "Mujer de 49 años. La biopsia con aguja gruesa de unas calcificaciones informa <span class='hy'>atipia epitelial plana</span> como único hallazgo, <span class='hy'>concordante</span> con la imagen. No tiene otros factores de riesgo. ¿Qué le indicas?",
      "options": [
        "Volver al tamizaje que le corresponde por su edad",
        "Escisión diagnóstica de toda la zona que se biopsió",
        "Quimioprevención con tamoxifeno durante cinco años",
        "Resonancia magnética de mama cada año de por vida"
      ],
      "correct": 0,
      "whyCorrect": "Con concordancia confirmada, la atipia epitelial plana sola no suele requerir escisión y no hay evidencia de que aumente el riesgo de cáncer de mama: vuelve al tamizaje habitual para su edad.",
      "pearl": "Segunda lectura de patología: se recomienda en la hiperplasia ductal atípica, se considera en la atipia epitelial plana y no hace falta en HLA ni CLIS.",
      "trap": "Tratarla como hiperplasia ductal atípica (escisión o quimioprevención).",
      "cita": [
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Resumen",
          "texto": "Provided radiologic-pathologic concordance is confirmed, diagnostic excision is generally not indicated after a diagnosis of FEA alone."
        },
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Resumen",
          "texto": "There is no evidence that FEA is associated with an elevated future breast cancer risk."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: la atipia epitelial plana sola concordante vuelve al tamizaje habitual.",
        "No: con concordancia, la atipia epitelial plana sola no suele requerir escisión.",
        "No: no hay evidencia de que la atipia epitelial plana aumente el riesgo de cáncer de mama.",
        "No: no hay evidencia de que aumente el riesgo; vuelve al tamizaje habitual."
      ]
    },
    {
      "id": "mas-c05",
      "tipo": "diagnostico",
      "topic": "Lesiones con atipia · Segunda lectura de patología",
      "difficulty": "residencia",
      "src": "asbrs_atipia26",
      "vignette": "En una biopsia de mama con aguja gruesa, ¿en cuál de estos diagnósticos se recomienda <span class='hy'>confirmar con un segundo patólogo</span>?",
      "options": [
        "Hiperplasia lobulillar atípica",
        "Carcinoma lobulillar in situ clásico",
        "Hiperplasia ductal atípica",
        "Carcinoma lobulillar in situ florido"
      ],
      "correct": 2,
      "whyCorrect": "La hiperplasia ductal atípica tiene mucho desacuerdo diagnóstico, incluso entre expertos, porque se confunde con el carcinoma ductal in situ de bajo grado: se confirma siempre. En la HLA y el CLIS no hace falta.",
      "pearl": "Segunda lectura: siempre en HDA, considerarla en la atipia epitelial plana, no necesaria en HLA ni CLIS.",
      "trap": "Pedir segunda lectura para toda lesión lobulillar.",
      "cita": [
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Resumen",
          "texto": "A second pathology review confirmation is recommended for ADH, should be considered for FEA, and is not necessary for ALH or LCIS."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: en la hiperplasia lobulillar atípica la segunda lectura no es necesaria.",
        "No: en el CLIS la segunda lectura no es necesaria.",
        "Correcta: la segunda lectura se recomienda en la hiperplasia ductal atípica.",
        "No: en el CLIS la segunda lectura no es necesaria."
      ]
    },
    {
      "id": "mas-c06",
      "tipo": "conducta",
      "topic": "Lesiones con atipia · Atipia en el margen de resección",
      "difficulty": "residencia",
      "src": "asbrs_atipia26",
      "vignette": "Mujer de 55 años operada con <span class='hy'>cirugía conservadora por un carcinoma ductal in situ</span>. El tumor salió con márgenes negativos, pero la patología informa <span class='hy'>hiperplasia ductal atípica en un margen</span>. ¿Qué haces con ese margen?",
      "options": [
        "Reoperar para ampliar ese margen hasta dejarlo libre",
        "No reoperar por la hiperplasia atípica en el margen",
        "Completar con una mastectomía total de esa mama",
        "Radioterapia adicional dirigida solo a ese margen"
      ],
      "correct": 1,
      "whyCorrect": "Cuando se opera por un cáncer in situ o invasor, encontrar hiperplasia ductal atípica en el margen no obliga a reoperar. Lo mismo pasa con la atipia epitelial plana, la hiperplasia lobulillar atípica y el CLIS clásico.",
      "pearl": "La excepción: si en el margen queda CLIS pleomórfico o florido, se puede considerar reoperar.",
      "trap": "Ampliar márgenes por atipia como si fuera el carcinoma.",
      "cita": [
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Tabla 2, enunciado 3d",
          "texto": "In patients undergoing surgery for in situ or invasive breast cancer, re-excision is not required for ADH identified at the margin of resection."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la hiperplasia ductal atípica en el margen no obliga a reoperar.",
        "Correcta: no se reopera por hiperplasia ductal atípica en el margen.",
        "No: la hiperplasia ductal atípica en el margen no obliga a reoperar.",
        "No: la hiperplasia ductal atípica en el margen no requiere tratamiento adicional del margen."
      ]
    },
    {
      "id": "mas-c07",
      "tipo": "conducta",
      "topic": "Lesiones con atipia · Resonancia tras hiperplasia ductal atípica",
      "difficulty": "residencia",
      "src": "asbrs_atipia26",
      "vignette": "Mujer de 50 años con <span class='hy'>hiperplasia ductal atípica</span> en biopsia con aguja gruesa de calcificaciones, concordante. Le indicarán escisión diagnóstica. ¿Pides resonancia antes para buscar un cáncer oculto?",
      "options": [
        "Sí, y si capta se cambia a mastectomía",
        "Sí, para decidir la extensión de la mastectomía",
        "Sí, se pide con toda atipia",
        "No: no es necesaria ni cambia la decisión"
      ],
      "correct": 3,
      "whyCorrect": "Con un diagnóstico concordante de HDA en mamografía no hace falta más imagen. La resonancia para buscar cáncer oculto no es necesaria y no debe cambiar la decisión de hacer la escisión diagnóstica.",
      "pearl": "Tampoco se indica una resección más amplia ni mastectomía por una HDA, aunque la zona en la imagen sea extensa.",
      "trap": "Usar la resonancia para decidir si se opera.",
      "cita": [
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Tabla 2, enunciado 2a",
          "texto": "No additional diagnostic imaging workup is necessary for concordant, mammographic diagnosis of ADH on core biopsy. The use of MRI to assess for the presence of occult malignancy after a core needle biopsy showing ADH is not necessary and should not influence the decision for diagnostic excision."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la resonancia no cambia la decisión de la escisión diagnóstica en una atipia.",
        "No: no se indica mastectomía por una hiperplasia ductal atípica.",
        "No: con hiperplasia ductal atípica concordante no hace falta más imagen.",
        "Correcta: la resonancia no es necesaria ni debe cambiar la decisión de escisión."
      ]
    },
    {
      "id": "mas-c08",
      "tipo": "critica",
      "topic": "Lesiones con atipia · Cálculo del riesgo",
      "difficulty": "dificil",
      "src": "asbrs_atipia26",
      "vignette": "Mujer de 45 años con diagnóstico reciente de <span class='hy'>hiperplasia lobulillar atípica</span>, sin antecedente de cáncer. Quieres estimar su riesgo de cáncer de mama para asesorarla. ¿Qué tienes en cuenta?",
      "options": [
        "Gail y Tyrer-Cuzick sobreestiman su riesgo",
        "El modelo de Gail es el indicado en atipia",
        "Tyrer-Cuzick v8 es el único modelo validado aquí",
        "Su riesgo es el de la población general"
      ],
      "correct": 0,
      "whyCorrect": "Los modelos de Gail, Tyrer-Cuzick (v7 y v8) y del Breast Cancer Screening Consortium no deben usarse en HLA ni CLIS clásico: sobreestiman el riesgo. Se recomienda una evaluación integral del riesgo con un profesional con experiencia.",
      "pearl": "Sí tiene un riesgo aumentado de por vida: se asesora y se ofrecen estrategias de reducción, incluida la quimioprevención.",
      "trap": "Calcular el riesgo con Gail y asesorar con esa cifra.",
      "cita": [
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Tabla 3, enunciado 1c",
          "texto": "The Gail breast cancer risk-assessment model, Tyrer-Cuzick Risk Calculator v.7 and v.8 model, and Breast Cancer Screening Consortium risk model should not be used to estimate breast cancer risk in patients with ALH or C-LCIS as they overestimate risk for women with these diagnoses."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: Gail, Tyrer-Cuzick y BCSC sobreestiman el riesgo en la HLA y el CLIS clásico.",
        "No: el modelo de Gail no debe usarse en estas pacientes; sobreestima el riesgo.",
        "No: Tyrer-Cuzick v8 tampoco debe usarse; sobreestima el riesgo.",
        "No: tiene un riesgo aumentado de por vida."
      ]
    },
    {
      "id": "mas-c09",
      "tipo": "conducta",
      "topic": "Lesiones con atipia · Seguimiento de la HDA observada",
      "difficulty": "residencia",
      "src": "asbrs_atipia26",
      "vignette": "Mujer de 57 años con <span class='hy'>hiperplasia ductal atípica focal</span> en calcificaciones, sin masa ni distorsión, más de la mitad de las calcificaciones muestreadas y concordancia. El equipo decide <span class='hy'>observar sin escisión</span>. ¿Qué seguimiento propones?",
      "options": [
        "Resonancia de mama cada 6 meses durante 5 años",
        "Mamografía a los 6 meses y luego tamizaje",
        "Mamografía a los 3 meses y luego anual con resonancia",
        "Ninguno: vuelve al tamizaje habitual en 2 años"
      ],
      "correct": 1,
      "whyCorrect": "Si cumple los criterios para no operar, se puede considerar una mamografía a los 6 meses antes de volver al tamizaje según la edad. La resonancia anual se considera después de una evaluación integral del riesgo.",
      "pearl": "Los criterios para observar sin escisión son: no palpable, solo calcificaciones, HDA focal, más del 50 % muestreado y concordancia.",
      "trap": "Pedir resonancia seriada a toda paciente observada.",
      "cita": [
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Tabla 2, enunciado 7a",
          "texto": "For those patients with ADH who met the aforementioned selection criteria for omission of diagnostic excision, a 6-mo follow-up mammogram may be considered before returning to age-appropriate screening. Annual MRI surveillance may be considered after a comprehensive risk assessment and a discussion of the risks and benefits."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la resonancia anual se considera solo tras una evaluación integral del riesgo.",
        "Correcta: mamografía a los 6 meses y luego tamizaje según la edad.",
        "No: se hace mamografía a los 6 meses y luego tamizaje habitual, sin resonancia.",
        "No: se puede considerar una mamografía a los 6 meses antes de volver al tamizaje."
      ]
    },
    {
      "id": "mas-c10",
      "tipo": "conducta",
      "topic": "Lesiones con atipia · Quimioprevención en el CLIS pleomórfico",
      "difficulty": "residencia",
      "src": "asbrs_atipia26",
      "vignette": "Mujer de 52 años, sin antecedente de cáncer, con <span class='hy'>carcinoma lobulillar in situ pleomórfico, receptor de estrógeno positivo</span>, ya extirpado con margen negativo. ¿Qué más le ofreces?",
      "options": [
        "Mastectomía bilateral con reconstrucción inmediata",
        "Radioterapia de toda la mama de rutina",
        "Quimioprevención y asesoría del riesgo",
        "Reescisión para ampliar el margen a 5 mm"
      ],
      "correct": 2,
      "whyCorrect": "Con CLIS pleomórfico o florido se asesora sobre el riesgo aumentado de por vida. Si el receptor de estrógeno es positivo, se ofrece quimioprevención; si no se conoce, se considera en todas.",
      "pearl": "En el CLIS pleomórfico y florido la magnitud del riesgo futuro aún es incierta, pero se trata como lesión de alto riesgo.",
      "trap": "Dar de alta sin hablar de quimioprevención porque el margen quedó negativo.",
      "cita": [
        {
          "donde": "ASBrS/SBI/CAP 2026, JAMA Surgery 2026;161(10), Tabla 3, enunciado 1b",
          "texto": "Patients diagnosed with P-LCIS or F-LCIS with no personal history of breast cancer should be counseled about their increased lifetime risk of breast cancer. If estrogen receptor status is available, chemoprevention should be offered to those with estrogen receptor–positive P-LCIS or F-LCIS; otherwise, chemoprevention should be considered for all patients."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: con margen negativo se ofrece quimioprevención, no mastectomía.",
        "No: lo que se ofrece es quimioprevención y asesoría del riesgo.",
        "Correcta: receptor de estrógeno positivo: quimioprevención y asesoría del riesgo.",
        "No: el margen ya es negativo y no se exige ampliarlo."
      ]
    },
    {
      "id": "mas-c11",
      "tipo": "critica",
      "topic": "Tamizaje · Sobrediagnóstico",
      "difficulty": "residencia",
      "src": "rcna_sobrediag21",
      "vignette": "Una mujer de 84 años tuvo un carcinoma detectado por mamografía de tamizaje y murió 2 años después por un infarto, antes de que el cáncer diera síntomas. ¿Cómo se llama este fenómeno?",
      "options": [
        "Sobrediagnóstico tipo I",
        "Falso positivo de la mamografía",
        "Sesgo de tiempo de espera puro",
        "Cáncer de intervalo"
      ],
      "correct": 0,
      "whyCorrect": "Sobrediagnóstico es un cáncer detectado en el tamizaje que no habría dado síntomas ni daño en la vida de la paciente. El tipo I (obligado) es el que no se habría manifestado antes de morir por otra causa, como la enfermedad cardiovascular. El tipo II es un cáncer muy indolente o que incluso regresa.",
      "pearl": "Al ajustar por tiempo de adelanto e incidencia de fondo, las estimaciones más confiables de sobrediagnóstico son menores de 10 %.",
      "trap": "Confundir sobrediagnóstico con falso positivo: en el sobrediagnóstico sí hay cáncer.",
      "cita": [
        {
          "donde": "Overdiagnosis and Risks of Breast Cancer Screening, Radiol Clin N Am 2021;59:19-27, Sobrediagnóstico",
          "texto": "Overdiagnosis is the concept that breast cancer detected at screening may not become clinically apparent or harm a patient in her lifetime."
        },
        {
          "donde": "Overdiagnosis and Risks of Breast Cancer Screening, Radiol Clin N Am 2021;59:19-27, Sobrediagnóstico",
          "texto": "Type I overdiagnosis, which has also been referred to as obligate overdiagnosis, is a screen-detected cancer that would not have become clinically evident prior to a patient’s death from a noncancer etiology, such as cardiovascular disease."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: cáncer del tamizaje que no se habría manifestado antes de morir por otra causa: sobrediagnóstico tipo I.",
        "No: en el sobrediagnóstico sí hay cáncer; en el falso positivo no.",
        "No: el fenómeno descrito es sobrediagnóstico tipo I.",
        "No: el fenómeno descrito es sobrediagnóstico tipo I: el cáncer no se habría manifestado antes de su muerte."
      ],
      "estado": "pendiente"
    },
    {
      "id": "mas-c12",
      "tipo": "critica",
      "topic": "Tamizaje · Magnitud del sobrediagnóstico",
      "difficulty": "dificil",
      "src": "rcna_sobrediag21",
      "vignette": "Una paciente leyó que «un tercio de los cánceres de mama del tamizaje son sobrediagnóstico». Según esta revisión, al ajustar por tiempo de adelanto e incidencia de fondo, ¿cuánto es?",
      "options": [
        "Alrededor de 30 %",
        "Más de 50 %",
        "Entre 20 y 25 %",
        "Menos de 10 %"
      ],
      "correct": 3,
      "whyCorrect": "Las estimaciones dependen de la tendencia de la incidencia de fondo, del tiempo de adelanto de la mamografía, del seguimiento, de la edad de la población y de si se incluye el carcinoma ductal in situ. Ajustando por tiempo de adelanto e incidencia de fondo, las más confiables son menores de 10 %.",
      "pearl": "La mamografía de tamizaje contribuyó a una reducción de 40 % en la mortalidad por cáncer de mama en Estados Unidos (1989 a 2016).",
      "trap": "Citar cifras de sobrediagnóstico sin ajustar por el tiempo de adelanto.",
      "cita": [
        {
          "donde": "Overdiagnosis and Risks of Breast Cancer Screening, Radiol Clin N Am 2021;59:19-27, Estimación",
          "texto": "When lead time and background incidence of breast cancer are adjusted for, the most reliable estimates of breast cancer overdiagnosis are less than 10%."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: ajustando por tiempo de adelanto e incidencia de fondo, es menos de 10 %.",
        "No: las estimaciones más confiables son menores de 10 %.",
        "No: las estimaciones más confiables son menores de 10 %.",
        "Correcta: ajustando por tiempo de adelanto e incidencia de fondo, menos de 10 %."
      ],
      "estado": "pendiente"
    },
    {
      "id": "mas-c13",
      "tipo": "critica",
      "topic": "Tamizaje · Riesgos de la mamografía",
      "difficulty": "basica",
      "src": "rcna_sobrediag21",
      "vignette": "A una mujer de 48 años le recomiendan biopsia por un hallazgo de la mamografía de tamizaje y el resultado es <span class='hy'>benigno</span>. ¿Cómo se clasifica este resultado entre los riesgos del tamizaje?",
      "options": [
        "Biopsia falsa positiva",
        "Sobrediagnóstico del cáncer",
        "Cáncer de intervalo",
        "Sobretratamiento"
      ],
      "correct": 0,
      "whyCorrect": "Una biopsia falsa positiva ocurre cuando la recomendación de biopsia de un hallazgo mamográfico termina en un resultado benigno. Los riesgos del tamizaje son sobrediagnóstico y sobretratamiento, mamografía falsa positiva, biopsia falsa positiva y radiación.",
      "pearl": "El falso positivo se considera un daño por la ansiedad que causa y por el uso de recursos.",
      "trap": "Llamar sobrediagnóstico a una biopsia benigna: en el sobrediagnóstico sí hay cáncer.",
      "cita": [
        {
          "donde": "Overdiagnosis and Risks of Breast Cancer Screening, Radiol Clin N Am 2021;59:19-27, Biopsia y mamografía falsas positivas",
          "texto": "A false-positive biopsy (FPB) occurs when a recommendation for biopsy of a mammographic detected finding results in a benign pathologic result."
        },
        {
          "donde": "Overdiagnosis and Risks of Breast Cancer Screening, Radiol Clin N Am 2021;59:19-27, Introducción",
          "texto": "The risks of screening mammography include overdiagnosis/overtreatment, false-positive screening, false-positive biopsy, and radiation exposure."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: recomendación de biopsia por la mamografía con resultado benigno: biopsia falsa positiva.",
        "No: en el sobrediagnóstico sí hay cáncer; aquí la biopsia fue benigna.",
        "No: es una biopsia falsa positiva: el resultado fue benigno.",
        "No: no hubo cáncer que tratar; es una biopsia falsa positiva."
      ],
      "estado": "pendiente"
    },
{
 "id": "mas-c14",
 "tipo": "conducta",
 "topic": "Mastalgia · Estudio inicial",
 "difficulty": "residencia",
 "src": "udea_gin24",
 "vignette": "Mujer de 28 años con dolor en ambas mamas <span class='hy'>la semana previa a la menstruación</span>, desde hace 6 meses. El examen de mamas y axilas es <span class='hy'>normal</span> y no tiene factores de riesgo de cáncer. ¿Cuál es la conducta?",
 "options": [
  "Ecografía mamaria bilateral",
  "Mamografía y ecografía",
  "Suspender el café y el chocolate",
  "Explicar, ajustar el sostén y observar"
 ],
 "correct": 3,
 "whyCorrect": "Es una mastalgia cíclica. Con menos de 40 años, examen normal y sin factores de riesgo, no se necesitan imágenes. Explicarle que no hay signos de cáncer y usar un sostén adecuado suele bastar.",
 "pearl": "El cáncer rara vez se presenta solo con dolor: la asociación va de 0,4 a 0,6 %.",
 "trap": "Pedir imágenes para calmar la ansiedad: generan hallazgos sin importancia y más preocupación.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "Las mujeres menores de 40 años, con examen físico negativo y sin los factores de riesgo ya mencionados, no requieren estudio imaginológico"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "muy rara vez un cáncer se manifiesta únicamente con dolor. Dicha asociación fluctúa entre 0.4 y 0.6%"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "En la inmensa mayoría de pacientes el examen físico y las imágenes, si estaban indicadas, serán negativos. En estos casos es suficiente con transmitirle tranquilidad a la paciente, dejándole muy claro que no se ha encontrado signos de cáncer"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "Un brasier que sea de talla y copa adecuadas proporciona alivio de la mastalgia en 75 a 85% de los casos"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "por el bajo rendimiento y la alta probabilidad de hallazgos no significativos, que terminan generando preocupación innecesaria"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "pero ante una anomalía palpable es imprescindible solicitar ecografía y/o mamografía."
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "Las metilxantinas presentes en la cafeína, teobromina (chocolate), teofilina (té) son otros agentes que se han mencionado como causales, pero no se obtiene mejoría consistente al suspenderlos."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: se pide ante una anomalía palpable.",
  "No: no se justifica a esta edad con examen normal.",
  "No: al suspenderlos no hay mejoría consistente.",
  "Correcta: es suficiente en la gran mayoría de los casos."
 ]
},
{
 "id": "mas-c15",
 "tipo": "conducta",
 "topic": "Mastalgia · Primer medicamento",
 "difficulty": "residencia",
 "src": "udea_gin24",
 "vignette": "Mujer de 36 años con mastalgia cíclica, examen normal y sin signos de cáncer. Tras 4 meses de <span class='hy'>sostén deportivo ajustado y frío local</span>, el dolor aún interfiere con su trabajo. ¿Cuál es el primer medicamento que indicas?",
 "options": [
  "Danazol oral",
  "Diclofenaco tópico",
  "Ibuprofeno oral",
  "Progesterona tópica"
 ],
 "correct": 1,
 "whyCorrect": "Si las medidas locales fallan y el dolor limita la vida diaria, la primera línea es un antiinflamatorio tópico, 2 a 3 veces al día. El diclofenaco y el piroxicam son los más efectivos.",
 "pearl": "El danazol y el tamoxifeno se dejan para casos graves que no respondieron, formulados por especialista.",
 "trap": "Usar diuréticos: no se ha demostrado que la retención de líquidos cause el dolor.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "Los antiinflamatorios tópicos constituyen la primera línea de tratamiento farmacológico."
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "Tres ensayos clínicos aleatorizados que compararon con placebo, demostraron que los antiinflamatorios tópicos aplicados 2 a 3 veces al día son efectivos hasta en 92% de casos de mastalgia, y se evitan los efectos secundarios del tratamiento oral o parenteral"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "Los que muestran las mejores tasas de respuesta son el diclofenaco y el piroxicam, siendo el ibuprofeno de menor efectividad"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "Los tratamientos hormonales se reservan para pacientes con cuadros severos de mastalgia y que hayan recibido los tratamientos previos. Deben ser formulados por especialista, idealmente ginecólogo o mastólogo"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "Danazol Es un derivado de la testosterona … Los efectos colaterales se describen hasta en 30%"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "La progesterona oral o inyectada no tiene utilidad alguna y es poco utilizada, según la evidencia proveniente de estudios aleatorizados con placebo. Tampoco la crema de progesterona aplicada localmente en las mamas."
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, mastalgia",
   "texto": "También se ha atribuido la retención hídrica sin que se haya demostrado nada al respecto, por lo cual los diuréticos no tienen cabida en su manejo."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: es para casos graves y tiene efectos adversos hasta en 30 %.",
  "Correcta: es eficaz y evita los efectos sistémicos.",
  "No: el tópico evita los efectos del tratamiento oral.",
  "No: la crema de progesterona no ha demostrado utilidad."
 ]
},
{
 "id": "mas-c16",
 "tipo": "conducta",
 "topic": "Tamizaje · Mamografía: edad de inicio y periodicidad",
 "difficulty": "residencia",
 "src": "uspstf_mama24",
 "vignette": "Mujer de 41 años, asintomática y de riesgo promedio. Según la fuerza de tarea de servicios preventivos de Estados Unidos (USPSTF), ¿qué le ofreces?",
 "options": [
  "Mamografía cada dos años desde ahora",
  "Mamografía anual desde los 50 años",
  "Ecografía anual hasta los 50 años",
  "Examen clínico y mamografía a los 45"
 ],
 "correct": 0,
 "whyCorrect": "La USPSTF recomienda mamografía cada dos años entre los 40 y 74 años en mujeres de riesgo promedio.",
 "pearl": "En Colombia la Resolución 3280 define su propio esquema: revisa cuál marco pide la pregunta.",
 "trap": "Usar la edad de inicio de recomendaciones previas.",
 "cita": [
  {
   "donde": "USPSTF 2024, tamizaje de cáncer de mama (JAMA), Recomendación",
   "texto": "The USPSTF recommends biennial screening mammography for women aged 40 to 74 years"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: desde los 40, cada dos años.",
  "No: inicia antes y es bienal.",
  "No: la ecografía no es la prueba de tamizaje.",
  "No: no hay razón para esperar."
 ]
},
{
 "id": "mas-c17",
 "tipo": "diagnostico",
 "topic": "Tamizaje · Mamografía: mayores de 75 años",
 "difficulty": "dificil",
 "src": "uspstf_mama24",
 "vignette": "Mujer de 78 años, sana, pregunta si debe seguir con la mamografía. ¿Qué concluye la USPSTF sobre su grupo de edad?",
 "options": [
  "Recomienda suspenderla",
  "Recomienda hacerla cada año",
  "La evidencia es insuficiente",
  "Recomienda cambiar a resonancia"
 ],
 "correct": 2,
 "whyCorrect": "A los 75 años o más la evidencia es insuficiente para establecer el balance de beneficios y daños. La decisión se individualiza.",
 "pearl": "Evidencia insuficiente no es lo mismo que recomendar en contra.",
 "trap": "Leer un enunciado de evidencia insuficiente como una prohibición.",
 "cita": [
  {
   "donde": "USPSTF 2024, tamizaje de cáncer de mama (JAMA), Mayores de 75",
   "texto": "screening mammography in women 75 years or older"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no recomienda en contra.",
  "No: no hay recomendación a favor.",
  "Correcta: no se puede establecer el balance.",
  "No: la resonancia no la reemplaza."
 ]
},
{
 "id": "mas-c18",
 "tipo": "conducta",
 "topic": "Tamizaje · Mamografía: mamas densas",
 "difficulty": "avanzada",
 "src": "uspstf_mama24",
 "vignette": "Mujer de 50 años con mamografía negativa que informa <span class='hy'>mamas densas</span>. Pregunta por ecografía o resonancia complementaria. Según la USPSTF, ¿qué le explicas?",
 "options": [
  "Se recomienda ecografía cada año",
  "Se recomienda resonancia cada dos años",
  "No hay evidencia suficiente aún",
  "Están contraindicadas por falsos positivos"
 ],
 "correct": 2,
 "whyCorrect": "Para el tamizaje suplementario con ecografía o resonancia en mamas densas, la evidencia es insuficiente.",
 "pearl": "Las mamas densas no sacan a la paciente del grupo de riesgo promedio para la mamografía bienal.",
 "trap": "Ordenar una segunda imagen como si fuera una recomendación establecida.",
 "cita": [
  {
   "donde": "USPSTF 2024, tamizaje de cáncer de mama (JAMA), Mamas densas",
   "texto": "supplemental screening for breast cancer using breast ultrasonography or magnetic resonance imaging"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no hay recomendación a favor.",
  "No: tampoco para resonancia.",
  "Correcta: no está definido el balance.",
  "No: no las declara contraindicadas."
 ]
},
{
 "id": "mas-c19",
 "tipo": "diagnostico",
 "topic": "Tamizaje · Mamografía: a quién no aplica",
 "difficulty": "dificil",
 "src": "uspstf_mama24",
 "vignette": "Cuatro pacientes de 45 años piden tamizaje. ¿En cuál <span class='hy'>no aplica</span> la recomendación bienal de riesgo promedio?",
 "options": [
  "Con madre con cáncer de mama",
  "Con mamas densas en la mamografía",
  "Con radioterapia de tórax en la niñez",
  "Con menarquia antes de los doce años de edad"
 ],
 "correct": 2,
 "whyCorrect": "La recomendación no aplica a portadoras de variantes de alto riesgo, a quienes recibieron radiación torácica en dosis altas siendo jóvenes, ni a quienes tuvieron cáncer o una lesión de alto riesgo.",
 "pearl": "Un familiar de primer grado o las mamas densas sí están incluidos.",
 "trap": "Excluir a toda paciente con antecedente familiar.",
 "cita": [
  {
   "donde": "USPSTF 2024, tamizaje de cáncer de mama (JAMA), Población",
   "texto": "a history of high-dose radiation therapy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: está incluida en la recomendación.",
  "No: también está incluida.",
  "Correcta: requiere otra estrategia.",
  "No: no la excluye."
 ]
},
{
 "id": "mas-c20",
 "tipo": "conducta",
 "topic": "Tamizaje · Mamografía: familiar de primer grado",
 "difficulty": "dificil",
 "src": "uspstf_mama24",
 "vignette": "Mujer de 43 años cuya hermana tuvo cáncer de mama a los 60. No se conocen variantes genéticas. ¿Cómo la clasifica la recomendación de la USPSTF para la mamografía?",
 "options": [
  "Fuera de la recomendación general de tamizaje",
  "Solo resonancia anual",
  "Candidata a mastectomía reductora",
  "Incluida: mamografía cada dos años"
 ],
 "correct": 3,
 "whyCorrect": "La recomendación sí se aplica a mujeres con antecedente familiar en primer grado. La valoración del riesgo genético se hace aparte.",
 "pearl": "El antecedente familiar obliga además a evaluar si amerita consejería genética.",
 "trap": "Confundir antecedente familiar con variante patogénica confirmada.",
 "cita": [
  {
   "donde": "USPSTF 2024, tamizaje de cáncer de mama (JAMA), Población",
   "texto": "ommendations apply to persons who have factors associated with"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: está incluida.",
  "No: no reemplaza la mamografía.",
  "No: no hay indicación quirúrgica.",
  "Correcta: sigue el esquema bienal."
 ]
},
{
 "id": "mas-c21",
 "tipo": "datos",
 "topic": "Tamizaje · Mamografía: tomosíntesis",
 "difficulty": "avanzada",
 "src": "uspstf_mama24",
 "vignette": "Radiología ofrece <span class='hy'>tomosíntesis</span> para el tamizaje. Según la USPSTF, ¿cómo se debe usar?",
 "options": [
  "Sola, porque reemplaza la imagen en dos dimensiones",
  "Junto con imagen 2D, real o sintética",
  "Solo en mamas densas",
  "No sirve para tamizaje"
 ],
 "correct": 1,
 "whyCorrect": "La mamografía digital y la tomosíntesis son efectivas. La tomosíntesis debe acompañarse de mamografía digital o de una imagen 2D sintética.",
 "pearl": "La imagen sintética evita sumar una segunda exposición.",
 "trap": "Creer que la tomosíntesis es un estudio complementario aparte.",
 "cita": [
  {
   "donde": "USPSTF 2024, tamizaje de cáncer de mama (JAMA), Modalidad",
   "texto": "DBT must be accompanied by traditional digital mammog"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: requiere una imagen 2D.",
  "Correcta: es la forma indicada.",
  "No: no se limita a mamas densas.",
  "No: es una modalidad válida."
 ]
}
],
  "fichas": [],
  "tarjetas": [],
  "revision": "verificada"
});
