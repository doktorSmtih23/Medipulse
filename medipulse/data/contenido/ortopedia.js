// Ortopedia y Traumatología: contenido incluido en la app · paquete "ortopedia" (módulo aparte).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los "id" nunca se cambian ni se reutilizan: el progreso de cada usuario se guarda con ellos.
MP_CONTENIDO.agregar({
  "especialidad": "Ortopedia y Traumatología",
  "prefijo": "ort",
  "paquete": "ortopedia",
  "actualizado": "2026-12-31",
  "casos": [
    {
      "id": "ort-c01",
      "tipo": "conducta",
      "topic": "Ortopedia infantil · Artritis séptica de cadera",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Lactante de 9 meses con fiebre de 39 °C, irritable, que <span class='hy'>no mueve la pierna derecha</span> y llora mucho al movilizarle la cadera. La ecografía muestra <span class='hy'>derrame en la cadera</span>. ¿Qué haces?",
      "options": [
        "Artrotomía urgente y antibiótico intravenoso",
        "Artrocentesis con aguja y antibiótico oral en casa",
        "Reposo y antiinflamatorio, con control en una semana",
        "Esperar la radiografía de control a las 3 semanas"
      ],
      "correct": 0,
      "whyCorrect": "La sospecha de artritis séptica de cadera obliga a la artrotomía urgente para descomprimir, lavar y drenar; la artrocentesis con aguja es insuficiente. Se suma antibiótico intravenoso.",
      "pearl": "En la radiografía, la afectación ósea aparece solo 2 a 3 semanas después del inicio: no se espera a verla.",
      "trap": "Tratar con artrocentesis o esperar cambios radiológicos.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 78",
          "texto": "La sospecha de artritis séptica justifica la artrotomía urgente de la cadera para su adecuada descompresión, lavado y posterior drenaje; la artrocentesis con jeringa y aguja es insuficiente. Simultáneamente, es necesario el empleo de antibioterapia intravenosa."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: artrotomía urgente para descomprimir, lavar y drenar, con antibiótico IV.",
        "No: la artrocentesis con aguja es insuficiente.",
        "No: la sospecha de artritis séptica obliga a la artrotomía urgente.",
        "No: la afectación ósea en la radiografía aparece a las 2 a 3 semanas; no se espera a verla."
      ]
    },
    {
      "id": "ort-c02",
      "tipo": "conducta",
      "topic": "Ortopedia infantil · Sinovitis transitoria de cadera",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Niño de 4 años con cojera y dolor en la cadera que se irradia a la rodilla desde ayer. Tuvo un <span class='hy'>resfriado hace 10 días</span>. Está <span class='hy'>afebril y con buen estado general</span>; los exámenes descartan infección. ¿Qué tratamiento indicas?",
      "options": [
        "Antibiótico intravenoso por 3 semanas",
        "Artrotomía para lavado de la articulación",
        "Arnés de Pavlik durante 6 semanas",
        "Reposo, analgésicos y observación"
      ],
      "correct": 3,
      "whyCorrect": "La sinovitis transitoria es la causa más frecuente de dolor de cadera de 3 a 8 años, suele seguir a una infección respiratoria viral y remite en 1 a 4 semanas: el tratamiento es solo sintomático.",
      "pearl": "Es un diagnóstico de exclusión: primero se descartan la artritis séptica, el Perthes y la osteomielitis.",
      "trap": "Tratar como artritis séptica a un niño sin fiebre ni compromiso sistémico.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 78",
          "texto": "es la causa más frecuente de dolor coxofemoral en niños de 3 a 8 años"
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 78",
          "texto": "La mayor parte de los casos remiten en 1-4 semanas. El único tratamiento necesario es sintomático: observación, reposo y analgésicos o antiinflamatorios."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: es afebril, con buen estado general y exámenes que descartan infección.",
        "No: el tratamiento de la sinovitis transitoria es solo sintomático.",
        "No: el tratamiento de la sinovitis transitoria es solo sintomático.",
        "Correcta: sinovitis transitoria: reposo, analgésicos y observación."
      ]
    },
    {
      "id": "ort-c03",
      "tipo": "diagnostico",
      "topic": "Ortopedia infantil · Perthes",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Niño de 6 años, de talla baja, con <span class='hy'>cojera de inicio insidioso</span> desde hace 2 meses y dolor leve en la cadera. Al examen hay <span class='hy'>limitación de la abducción y de la rotación interna</span>; los laboratorios son normales. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Artritis séptica de la cadera",
        "Epifisiólisis femoral proximal",
        "Enfermedad de Legg-Calvé-Perthes",
        "Displasia del desarrollo de la cadera"
      ],
      "correct": 2,
      "whyCorrect": "El Perthes es una isquemia de la epífisis femoral en crecimiento; es más frecuente de 4 a 8 años, en varones, con retraso de la edad ósea, claudicación insidiosa y limitación de la abducción y la rotación interna.",
      "pearl": "Laboratorio normal y radiografía en cinco fases: inicial, densificación, fragmentación, reosificación y remodelación.",
      "trap": "Pensar en epifisiólisis: esa es del adolescente.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 78",
          "texto": "Puede aparecer entre los 2 y los 13 años, pero la mayor parte de los casos ocurren entre los 4 y 8 años."
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 78",
          "texto": "La clínica se presenta con claudicación insidiosa de la marcha, dolor moderado y limitación de la movilidad de la cadera, especialmente abducción y rotación interna. Los estudios de laboratorio son negativos."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: los laboratorios son normales y el inicio es insidioso.",
        "No: la epifisiólisis es del adolescente.",
        "Correcta: 4 a 8 años, claudicación insidiosa y limitación de la abducción y la rotación interna.",
        "No: el cuadro de un niño de 6 años con claudicación insidiosa y laboratorio normal es el del Perthes."
      ]
    },
    {
      "id": "ort-c04",
      "tipo": "conducta",
      "topic": "Ortopedia infantil · Epifisiólisis femoral proximal",
      "difficulty": "dificil",
      "src": "cto_tm",
      "vignette": "Adolescente de 13 años, <span class='hy'>obeso</span>, con dolor en la rodilla izquierda y cojera de 2 meses; camina sin apoyo. Al flexionar la cadera, el muslo <span class='hy'>se va a rotación externa</span>. La radiografía muestra un deslizamiento leve de la epífisis. ¿Qué tratamiento corresponde?",
      "options": [
        "Reducción forzada de la epífisis y luego tornillo",
        "Fijación in situ con tornillo, sin reducir",
        "Yeso pelvipédico por 8 semanas sin cirugía",
        "Reposo y antiinflamatorios hasta que cierre la fisis"
      ],
      "correct": 1,
      "whyCorrect": "Con deslizamiento leve se fija in situ con un tornillo canulado y sin reducción, por el riesgo de necrosis. El dolor en la rodilla retrasa el diagnóstico y la rotación externa al flexionar (signo de Drehmann) es muy característica.",
      "pearl": "Epifisiólisis: varón preadolescente, obeso, con retraso de la madurez sexual.",
      "trap": "Reducir la epífisis antes de fijarla.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 80",
          "texto": "El miembro se encuentra en rotación externa y la limitación de la rotación interna aumenta a medida que se flexiona la cadera (signo de Drehmann), lo que supone un hallazgo muy característico."
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 80",
          "texto": "se tratan mediante fijación in situ, sin reducción (por riesgo de necrosis) con un tornillo canulado."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: no se reduce, por el riesgo de necrosis.",
        "Correcta: fijación in situ con tornillo canulado, sin reducir.",
        "No: el tratamiento es la fijación in situ con tornillo canulado.",
        "No: el tratamiento es la fijación in situ con tornillo canulado."
      ]
    },
    {
      "id": "ort-c05",
      "tipo": "conducta",
      "topic": "Ortopedia infantil · Pie zambo",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Recién nacido con <span class='hy'>pie derecho en equino, varo y aducto</span>, que se corrige parcialmente con la manipulación. ¿Cuándo y cómo inicias el tratamiento?",
      "options": [
        "A los 6 meses, con liberación quirúrgica",
        "Al empezar a caminar, con plantillas",
        "Lo antes posible, con yesos de Ponseti",
        "Solo observación: es un pie plano fisiológico"
      ],
      "correct": 2,
      "whyCorrect": "El tratamiento del pie zambo debe empezar lo antes posible, idealmente el primer día de vida; en los flexibles se usan yesos sucesivos que corrigen el aducto, el varo y el equino (método de Ponseti).",
      "pearl": "La cirugía (6 a 12 meses) queda para los pies rígidos o que no responden a los yesos.",
      "trap": "Confundirlo con el pie plano valgo flexible, que es fisiológico hasta los 7 años.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 83",
          "texto": "El tratamiento de esta deformidad debe comenzarse lo antes posible; si es posible, el primer día de vida. En los pies zambos flexibles, se realiza tratamiento conservador con yesos sucesivos que progresivamente corrigen el aducto, el varo y el equino (“método de Ponseti”)"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la cirugía queda para los pies rígidos o que no responden a los yesos.",
        "No: el tratamiento debe empezar lo antes posible, idealmente el primer día de vida.",
        "Correcta: lo antes posible, con yesos sucesivos de Ponseti.",
        "No: el pie plano valgo flexible es fisiológico; este pie en equino, varo y aducto es un pie zambo."
      ]
    },
    {
      "id": "ort-c06",
      "tipo": "diagnostico",
      "topic": "Ortopedia infantil · Osgood-Schlatter",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Futbolista de 13 años con dolor y <span class='hy'>abultamiento en la tuberosidad anterior de la tibia</span> que empeora al jugar. ¿Cuál es el diagnóstico?",
      "options": [
        "Osteosarcoma de tibia proximal",
        "Enfermedad de Osgood-Schlatter",
        "Rotura del ligamento cruzado anterior",
        "Lesión del menisco interno"
      ],
      "correct": 1,
      "whyCorrect": "El Osgood-Schlatter, la osteocondrosis más frecuente, es una apofisitis de la tuberosidad tibial anterior en niños deportivamente activos hacia los 13 o 14 años.",
      "pearl": "Dolor a la presión local e hinchazón en la tuberosidad tibial de un adolescente deportista.",
      "trap": "Pensar primero en un tumor ante el abultamiento.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 71",
          "texto": "La osteocondrosis más frecuente, el Osgood-Schlatter, es una apofisitis de la tuberosidad tibial anterior en niños deportivamente activos hacia los 13-14 años."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: es un adolescente deportista con dolor y abultamiento en la tuberosidad tibial: Osgood-Schlatter.",
        "Correcta: apofisitis de la tuberosidad tibial anterior en un niño deportista de 13 años.",
        "No: el dolor y el abultamiento están en la tuberosidad tibial anterior: Osgood-Schlatter.",
        "No: el dolor y el abultamiento están en la tuberosidad tibial anterior: Osgood-Schlatter."
      ]
    },
    {
      "id": "ort-c07",
      "tipo": "conducta",
      "topic": "Traumatología · Fractura del cuello femoral",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Mujer de 82 años que se cae en casa. Tiene <span class='hy'>acortamiento y rotación externa</span> de la pierna. La radiografía muestra una <span class='hy'>fractura subcapital totalmente desplazada</span> (Garden IV). ¿Qué tratamiento indicas?",
      "options": [
        "Osteosíntesis con tornillos canulados",
        "Tracción de partes blandas por 6 semanas",
        "Tratamiento conservador con reposo en cama",
        "Artroplastia (prótesis de cadera)"
      ],
      "correct": 3,
      "whyCorrect": "En el paciente de edad avanzada, la fractura del cuello femoral desplazada se trata con artroplastia; la no desplazada, con osteosíntesis. En los jóvenes se intenta conservar la cabeza femoral.",
      "pearl": "Complicaciones propias del cuello femoral: necrosis isquémica y ausencia de consolidación.",
      "trap": "Fijar con tornillos una fractura desplazada en una anciana.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 21",
          "texto": "Jóvenes: osteosíntesis con tornillos Edad avanzada: • Osteosíntesis, si no está desplazada • Artroplastia, si está desplazada"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la osteosíntesis en la edad avanzada es para la fractura no desplazada.",
        "No: en la edad avanzada la fractura desplazada se trata con artroplastia.",
        "No: en la edad avanzada la fractura desplazada se trata con artroplastia.",
        "Correcta: anciana con fractura desplazada: artroplastia."
      ]
    },
    {
      "id": "ort-c08",
      "tipo": "diagnostico",
      "topic": "Traumatología · Luxación anterior de hombro",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Hombre de 25 años con <span class='hy'>luxación anterior de hombro</span> tras una caída en bicicleta. Después de reducirla refiere <span class='hy'>adormecimiento en la cara lateral del hombro</span> y le cuesta separar el brazo. ¿Qué nervio está lesionado?",
      "options": [
        "Nervio musculocutáneo del brazo",
        "Nervio supraescapular",
        "Nervio radial",
        "Nervio axilar (circunflejo)"
      ],
      "correct": 3,
      "whyCorrect": "La lesión neurológica característica de la luxación anterior de hombro es la del nervio axilar o circunflejo, que inerva el deltoides y el redondo menor: da hipoestesia lateral del hombro y dificultad para la abducción.",
      "pearl": "Siempre radiografía antes de reducir, para no manipular una fractura-luxación.",
      "trap": "Confundirlo con el radial, que es el de la fractura de la diáfisis humeral.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 33",
          "texto": "El nervio axilar o circunflejo se encarga de inervar al deltoides y al redondo menor, por lo que su lesión producirá un área de hipoestesia en la cara lateral del hombro y una dificultad a la abducción."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la hipoestesia lateral del hombro y la dificultad para la abducción son del nervio axilar.",
        "No: la lesión neurológica característica de la luxación anterior es la del nervio axilar.",
        "No: el radial es el de la fractura de la diáfisis humeral.",
        "Correcta: nervio axilar (circunflejo): hipoestesia lateral del hombro y dificultad para la abducción."
      ]
    },
    {
      "id": "ort-c09",
      "tipo": "diagnostico",
      "topic": "Traumatología · Fractura de diáfisis humeral",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Hombre de 35 años con <span class='hy'>fractura cerrada de la diáfisis del húmero</span> tras un accidente. Al examen <span class='hy'>no puede extender la muñeca</span> («mano caída»). ¿Qué esperas y qué haces?",
      "options": [
        "Neuroapraxia radial: inmovilizar y vigilar",
        "Explorar el nervio ya: es una sección completa",
        "Lesión del mediano: liberar el túnel del carpo",
        "Lesión del cubital: transposición del nervio"
      ],
      "correct": 0,
      "whyCorrect": "La lesión del nervio radial es la complicación aguda típica de la fractura diafisaria de húmero. Suele ser una neuroapraxia que se recupera en 3 o 4 meses; solo se opera si empeora con el tratamiento conservador o si la fractura es abierta.",
      "pearl": "Es más frecuente en la fractura oblicua del tercio distal (Holstein-Lewis).",
      "trap": "Operar de entrada una mano caída en una fractura cerrada.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 14",
          "texto": "La lesión del radial suele ser una neuroapraxia que normalmente se recupera en 3 o 4 meses, y que solo requiere abordaje quirúrgico si empeora al intentar la inmovilización con tratamiento conservador o en las fracturas abiertas"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: suele ser una neuroapraxia radial que se recupera en 3 o 4 meses.",
        "No: solo se opera si empeora con el tratamiento conservador o si la fractura es abierta.",
        "No: la mano caída en la fractura de la diáfisis humeral es del nervio radial.",
        "No: la mano caída en la fractura de la diáfisis humeral es del nervio radial."
      ]
    },
    {
      "id": "ort-c10",
      "tipo": "diagnostico",
      "topic": "Traumatología · Embolia grasa",
      "difficulty": "dificil",
      "src": "cto_tm",
      "vignette": "Hombre de 22 años con <span class='hy'>fractura de diáfisis femoral</span> aún no fijada. A las 36 horas, después de estar estable, presenta <span class='hy'>disnea, confusión y petequias en el tórax y las conjuntivas</span>. PaO2 de 52 mmHg. ¿Qué cuadro presenta?",
      "options": [
        "Síndrome de embolia grasa",
        "Tromboembolismo pulmonar por TVP",
        "Neumonía por aspiración",
        "Síndrome compartimental del muslo"
      ],
      "correct": 0,
      "whyCorrect": "Tras un intervalo lúcido, la tríada de insuficiencia respiratoria, alteración neurológica cambiante y petequias en tórax, axila, cuello y conjuntiva define la embolia grasa; la fractura más asociada es la de diáfisis femoral.",
      "pearl": "La fijación precoz de la fractura reduce el riesgo; diferirla lo aumenta.",
      "trap": "Pensar en TEP sin notar las petequias y la alteración neurológica.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 10",
          "texto": "La fractura más frecuentemente asociada a síndrome de embolia grasa es la de la diáfisis femoral."
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 10",
          "texto": "1. Insuficiencia respiratoria a raíz de un síndrome de distrés respiratorio del adulto (SDRA). 2. Sintomatología neurológica cambiante (con predominio de afectación del nivel de consciencia). 3. Petequias en tórax, axila, raíz del cuello y conjuntiva."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: insuficiencia respiratoria, alteración neurológica y petequias tras fractura femoral: embolia grasa.",
        "No: las petequias y la alteración neurológica orientan a embolia grasa.",
        "No: la tríada con petequias tras la fractura de fémur es la de la embolia grasa.",
        "No: la tríada respiratoria, neurológica y de petequias es la de la embolia grasa."
      ]
    },
    {
      "id": "ort-c11",
      "tipo": "diagnostico",
      "topic": "Traumatología · Rotura del tendón de Aquiles",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Hombre de 45 años que sintió un <span class='hy'>golpe en el talón</span> al saltar jugando tenis. Boca abajo, al <span class='hy'>apretar la pantorrilla el pie no hace flexión plantar</span>. ¿Qué maniobra hiciste y qué indica?",
      "options": [
        "Lachman positivo: rotura del cruzado",
        "Thompson: rotura del Aquiles",
        "McMurray positivo: lesión del menisco",
        "Cajón anterior: esguince del tobillo"
      ],
      "correct": 1,
      "whyCorrect": "La maniobra de Thompson se hace en decúbito prono comprimiendo la masa gemelar: si no hay flexión plantar pasiva, el tendón de Aquiles está roto.",
      "pearl": "El tratamiento quirúrgico reduce el riesgo de nueva rotura frente al ortopédico.",
      "trap": "Confundir la maniobra de Thompson con las de la rodilla.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 49",
          "texto": "La maniobra de Thompson ayuda en el diagnóstico y se realiza colocando al paciente en decúbito prono y comprimiendo la masa gemelar, sin obtener una flexión plantar pasiva, al estar roto el tendón de Aquiles"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el Lachman es una maniobra de la rodilla.",
        "Correcta: maniobra de Thompson sin flexión plantar: rotura del Aquiles.",
        "No: el McMurray es una maniobra de la rodilla.",
        "No: comprimir la pantorrilla en decúbito prono es la maniobra de Thompson."
      ]
    },
    {
      "id": "ort-c12",
      "tipo": "diagnostico",
      "topic": "Traumatología · Ligamento cruzado anterior",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Futbolista de 24 años que <span class='hy'>giró sobre la rodilla</span> y sintió un chasquido; la rodilla se hinchó en 1 a 2 horas. ¿Qué maniobra es la más sensible para la lesión que sospechas?",
      "options": [
        "Cajón posterior a 90° de flexión",
        "Bostezo en varo con la rodilla a 30°",
        "Maniobra de Lachman a 30° de flexión",
        "Maniobra de McMurray en flexión forzada"
      ],
      "correct": 2,
      "whyCorrect": "Giro con hemartros rápido sugiere rotura del cruzado anterior; la traslación anterior de la tibia a 30° de flexión (Lachman) es la maniobra más sensible.",
      "pearl": "El cajón anterior se hace a 90° y es menos sensible que el Lachman.",
      "trap": "Usar el cajón posterior, que explora el cruzado posterior.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 43",
          "texto": "tanto a 30° de flexión (maniobra de Lachman, más sensible), como a 90° de flexión (test del cajón anterior, especialmente llamativo con la pierna en rotación externa)"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el cajón posterior explora el cruzado posterior.",
        "No: la lesión que se sospecha es la del cruzado anterior; la más sensible es el Lachman.",
        "Correcta: Lachman a 30° de flexión, la más sensible para el cruzado anterior.",
        "No: la maniobra más sensible para el cruzado anterior es el Lachman."
      ]
    },
    {
      "id": "ort-c13",
      "tipo": "diagnostico",
      "topic": "Tumores óseos · Osteoma osteoide",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Hombre de 23 años con <span class='hy'>dolor en el muslo que lo despierta de noche</span> y que <span class='hy'>cede con aspirina</span>. La imagen muestra una lesión lítica de 8 mm rodeada de hueso denso en el fémur proximal. ¿Cuál es el diagnóstico?",
      "options": [
        "Osteoma osteoide",
        "Sarcoma de Ewing del fémur",
        "Metástasis de un carcinoma",
        "Quiste óseo aneurismático"
      ],
      "correct": 0,
      "whyCorrect": "El osteoma osteoide es típico del adulto joven: dolor sordo de predominio nocturno que cede con AAS u otros AINE, con un nidus lítico menor de 1 cm rodeado de hueso engrosado; su localización más frecuente es el fémur proximal.",
      "pearl": "Si el dolor se controla con AINE se puede observar; si no, ablación con radiofrecuencia guiada por TC.",
      "trap": "Alarmarse por malignidad ante el dolor nocturno sin ver el nidus pequeño.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 63",
          "texto": "Tumor típico de adultos jóvenes que ocasiona dolor sordo e intenso, de predominio nocturno, que cede con AAS (ácido acetilsalicílico) y otros AINE. Radiológicamente constan de un nidus lítico de pequeño tamaño (< 1 cm), rodeado de una zona de hueso engrosado y denso. Su localización más frecuente es el fémur proximal."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: adulto joven, dolor nocturno que cede con aspirina y nidus menor de 1 cm: osteoma osteoide.",
        "No: el nidus lítico menor de 1 cm con hueso denso y dolor que cede con aspirina es un osteoma osteoide.",
        "No: el cuadro típico del adulto joven con nidus pequeño es el osteoma osteoide.",
        "No: el nidus lítico menor de 1 cm rodeado de hueso denso es el del osteoma osteoide."
      ]
    },
    {
      "id": "ort-c14",
      "tipo": "diagnostico",
      "topic": "Tumores óseos · Osteosarcoma: diagnóstico",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Adolescente de 15 años con dolor y aumento de volumen sobre la rodilla, febrícula y pérdida de peso. Tiene la <span class='hy'>fosfatasa alcalina elevada</span>. La radiografía muestra una lesión mixta en la <span class='hy'>metáfisis del fémur distal</span> con imagen en <span class='hy'>sol naciente y triángulo de Codman</span>. ¿Qué sospechas?",
      "options": [
        "Tumor de células gigantes",
        "Osteosarcoma",
        "Osteocondroma de la rodilla",
        "Condroblastoma epifisario"
      ],
      "correct": 1,
      "whyCorrect": "El osteosarcoma es más frecuente en la segunda década, en las metáfisis de fémur distal y tibia proximal; da dolor, síndrome constitucional y febrícula, fosfatasa alcalina alta y reacción perióstica en sol naciente con triángulo de Codman.",
      "pearl": "Metastatiza sobre todo al pulmón y a veces al mismo hueso (skip metastasis): la resonancia debe incluir todo el segmento.",
      "trap": "Confundirlo con un tumor de células gigantes, que es epifisario y del adulto de 20 a 40 años.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 66",
          "texto": "Su localización más común la constituyen las metáfisis de fémur distal y tibia proximal"
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 66",
          "texto": "Clínicamente, cursa con dolor, síndrome constitucional y febrícula. Las pruebas de laboratorio muestran aumento de la fosfatasa alcalina, y radiológicamente aparece como una lesión lítica con áreas blásticas, patrón permeativo y reacción perióstica (sol naciente, triángulo de Codman)"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el tumor de células gigantes es epifisario y del adulto de 20 a 40 años.",
        "Correcta: segunda década, metáfisis del fémur distal, sol naciente y triángulo de Codman.",
        "No: la reacción perióstica en sol naciente con fosfatasa alcalina alta orienta a osteosarcoma.",
        "No: la lesión metafisaria con sol naciente y triángulo de Codman orienta a osteosarcoma."
      ]
    },
    {
      "id": "ort-c15",
      "tipo": "conducta",
      "topic": "Tumores óseos · Osteosarcoma: tratamiento",
      "difficulty": "dificil",
      "src": "cto_tm",
      "vignette": "Joven de 16 años con <span class='hy'>osteosarcoma intramedular de alto grado</span> de la tibia proximal, sin metástasis. ¿Cuál es el tratamiento de elección?",
      "options": [
        "Quimioterapia y resección amplia",
        "Radioterapia exclusiva sin cirugía",
        "Curetaje del tumor y relleno con cemento",
        "Amputación inmediata sin quimioterapia"
      ],
      "correct": 0,
      "whyCorrect": "La resección con márgenes amplios con quimioterapia preoperatoria y posoperatoria logra una supervivencia a 5 años del 70 %; la quimioterapia neoadyuvante es lo que más ha mejorado la supervivencia.",
      "pearl": "Se intenta preservar el miembro; la amputación queda para mal pronóstico, recidiva, afectación distal o fractura patológica.",
      "trap": "Tratar un sarcoma con curetaje, que es un margen intralesional.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 66",
          "texto": "Con los regímenes actuales de resección quirúrgica con márgenes amplios, asociada a quimioterapia preoperatoria y posoperatoria, la supervivencia a los 5 años es del 70%."
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 63",
          "texto": "La quimioterapia neoadyuvante (preoperatoria y posoperatoria) ha sido el factor que más ha contribuido a mejorar la supervivencia de pacientes con osteosarcoma y sarcoma de Ewing."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: quimioterapia preoperatoria y posoperatoria con resección de márgenes amplios.",
        "No: el tratamiento es la resección amplia con quimioterapia.",
        "No: el curetaje es un margen intralesional; se hace resección amplia.",
        "No: se intenta preservar el miembro, y la quimioterapia neoadyuvante es lo que más mejoró la supervivencia."
      ]
    },
    {
      "id": "ort-c16",
      "tipo": "diagnostico",
      "topic": "Tumores óseos · Ewing",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Niño de 12 años con dolor en el muslo, <span class='hy'>masa palpable y fiebre</span>. La radiografía muestra una lesión en la <span class='hy'>diáfisis del fémur</span> con reacción perióstica <span class='hy'>en capas de cebolla</span>. ¿Qué estudio confirma el diagnóstico más probable y qué hallazgo esperas?",
      "options": [
        "Hemocultivo: Staphylococcus aureus",
        "Biopsia: células redondas con t(11;22)",
        "Gammagrafía: captación difusa por Paget",
        "Biopsia: nidus menor de 1 cm"
      ],
      "correct": 1,
      "whyCorrect": "El sarcoma de Ewing aparece de 10 a 30 años, en metáfisis y diáfisis, con dolor, masa, fiebre y capas de cebolla; el 95 % tiene la translocación t(11;22). Se confunde fácilmente con osteomielitis: el diagnóstico definitivo requiere biopsia.",
      "pearl": "Es radiosensible; la pelvis es la localización de peor pronóstico.",
      "trap": "Tratarlo como osteomielitis por la fiebre y las capas de cebolla.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 66",
          "texto": "El 95% presenta la traslocación cromosómica t(11;22)"
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 66",
          "texto": "Clínicamente, estos tumores se caracterizan por presentar dolor, masa palpable"
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 66",
          "texto": "Es frecuente que presenten reacción perióstica en “capas de cebolla”. Pueden confundirse fácilmente con osteomielitis."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: se confunde con osteomielitis, pero el diagnóstico definitivo requiere biopsia.",
        "Correcta: biopsia: sarcoma de Ewing, con la translocación t(11;22) en el 95 %.",
        "No: el diagnóstico definitivo del Ewing requiere biopsia.",
        "No: el nidus menor de 1 cm es del osteoma osteoide."
      ]
    },
    {
      "id": "ort-c17",
      "tipo": "diagnostico",
      "topic": "Tumores óseos · Tumor de células gigantes",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Mujer de 30 años con dolor en la rodilla. La radiografía muestra una lesión lítica <span class='hy'>multiloculada en «pompas de jabón»</span> en la <span class='hy'>epífisis de la tibia proximal</span>. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Osteosarcoma de la metáfisis",
        "Quiste óseo esencial juvenil",
        "Tumor de células gigantes",
        "Encondroma de la tibia"
      ],
      "correct": 2,
      "whyCorrect": "El tumor de células gigantes es típico de las epífisis de fémur distal, tibia proximal y radio distal en personas de 20 a 40 años, más en mujeres, con aspecto multiloculado.",
      "pearl": "Agresividad intermedia: recidiva local del 10 al 25 % y metástasis pulmonares ocasionales (2 %).",
      "trap": "Pensar en osteosarcoma: este es metafisario y de la segunda década.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 64",
          "texto": "Tumor típico de las epífisis de los huesos largos (por orden de frecuencia, fémur distal, tibia proximal, radio distal) de pacientes de 20 a 40 años."
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 64",
          "texto": "Radiológicamente, suele presentarse como un tumor con múltiples cavidades (multiloculado)"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el osteosarcoma es metafisario y de la segunda década.",
        "No: el quiste óseo esencial es de niños y adolescentes.",
        "Correcta: lesión epifisaria multiloculada en una mujer de 20 a 40 años: tumor de células gigantes.",
        "No: la lesión epifisaria multiloculada de la tibia proximal a los 30 años es un tumor de células gigantes."
      ]
    },
    {
      "id": "ort-c18",
      "tipo": "conducta",
      "topic": "Tumores óseos · Osteocondroma",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Niño de 10 años con una <span class='hy'>prominencia ósea dura</span> cerca de la rodilla, indolora, que no le molesta. La radiografía muestra una excrecencia pediculada del fémur distal. ¿Qué haces?",
      "options": [
        "Resecarla ya, antes de que siga creciendo",
        "Biopsia urgente por sospecha de sarcoma",
        "Quimioterapia y luego resección amplia",
        "No tratarla, porque no causa síntomas"
      ],
      "correct": 3,
      "whyCorrect": "El osteocondroma, el tumor óseo benigno más frecuente, no requiere tratamiento si no da síntomas; si hay que resecarlo, conviene esperar a que termine el crecimiento.",
      "pearl": "Si sigue creciendo en la edad adulta, sospecha transformación maligna (más en la exostosis hereditaria múltiple).",
      "trap": "Operarlo en pleno crecimiento: aumenta la recidiva y puede lesionar la fisis.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 65",
          "texto": "Es el tumor óseo benigno más frecuente."
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 65",
          "texto": "Si la lesión no ocasiona síntomas por su prominencia (compresión vasculonerviosa, irritación local con bursitis, resaltes tendinosos o musculares), no requiere tratamiento."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: si no da síntomas no se trata; y si se reseca, se espera a que termine el crecimiento.",
        "No: es el tumor óseo benigno más frecuente y no da síntomas.",
        "No: el osteocondroma es benigno; si no da síntomas no se trata.",
        "Correcta: el osteocondroma asintomático no requiere tratamiento."
      ]
    },
    {
      "id": "ort-c19",
      "tipo": "diagnostico",
      "topic": "Tumores óseos · Quiste óseo esencial",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Niño de 9 años que se fractura el húmero tras una caída menor. La radiografía muestra una lesión lítica <span class='hy'>central</span>, bien delimitada, que adelgaza las corticales en el <span class='hy'>húmero proximal</span>, junto a la fisis. ¿Qué es?",
      "options": [
        "Quiste óseo aneurismático",
        "Quiste óseo esencial",
        "Sarcoma de Ewing",
        "Tumor de células gigantes"
      ],
      "correct": 1,
      "whyCorrect": "El quiste óseo esencial es de niños y adolescentes, central y junto a la fisis, sobre todo en el húmero proximal; suele ser asintomático hasta que produce una fractura patológica.",
      "pearl": "A veces la propia fractura lo cura.",
      "trap": "Confundirlo con el aneurismático, que suele ser excéntrico.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 64",
          "texto": "Tumor típico de niños y adolescentes que se desarrolla de forma central (a diferencia del quiste óseo aneurismático, que suele ser excéntrico) junto a las fisis. Su localización más frecuente es el húmero proximal, seguido del fémur proximal. Suele ser asintomático hasta que ocasiona la producción de una fractura patológica."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el quiste óseo aneurismático suele ser excéntrico.",
        "Correcta: lesión central junto a la fisis del húmero proximal en un niño con fractura: quiste óseo esencial.",
        "No: la lesión central bien delimitada junto a la fisis con fractura por caída menor es un quiste óseo esencial.",
        "No: el tumor de células gigantes es de 20 a 40 años y epifisario."
      ]
    },
    {
      "id": "ort-c20",
      "tipo": "conducta",
      "topic": "Tumores óseos · Condrosarcoma",
      "difficulty": "dificil",
      "src": "cto_tm",
      "vignette": "Hombre de 62 años con dolor en la cadera desde hace meses. La imagen muestra un tumor grande en la <span class='hy'>pelvis con calcificaciones</span> y sin reacción perióstica. La biopsia confirma un condrosarcoma. ¿Qué tratamiento indicas?",
      "options": [
        "Radioterapia como tratamiento único",
        "Quimioterapia y luego observación",
        "Resección quirúrgica del tumor",
        "Curetaje y relleno con injerto"
      ],
      "correct": 2,
      "whyCorrect": "El condrosarcoma, maligno de la quinta a séptima década, sobre todo en pelvis y fémur y húmero proximales, es resistente a la radioterapia y a la quimioterapia: el tratamiento de elección es la resección quirúrgica.",
      "pearl": "El factor pronóstico más importante es el grado histológico.",
      "trap": "Darle radioterapia o quimioterapia como a un Ewing.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 66",
          "texto": "El condrosarcoma es el tumor maligno típico de pacientes entre la quinta y séptima décadas de la vida"
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 66",
          "texto": "Estos tumores son resistentes a la radioterapia y quimioterapia, por lo que el tratamiento de elección es la resección quirúrgica."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el condrosarcoma es resistente a la radioterapia.",
        "No: el condrosarcoma es resistente a la quimioterapia.",
        "Correcta: el tratamiento de elección es la resección quirúrgica.",
        "No: es un tumor maligno; el tratamiento de elección es la resección quirúrgica."
      ]
    },
    {
      "id": "ort-c21",
      "tipo": "diagnostico",
      "topic": "Tumores óseos · Metástasis óseas: origen",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Hombre de 72 años con dolor lumbar. La gammagrafía y las radiografías muestran varias <span class='hy'>lesiones osteoblásticas</span> en la columna y la pelvis. ¿Cuál es el origen más probable?",
      "options": [
        "Carcinoma papilar de tiroides",
        "Carcinoma de riñón",
        "Mieloma múltiple",
        "Carcinoma de próstata"
      ],
      "correct": 3,
      "whyCorrect": "Las metástasis son el tumor óseo más común después de los 50 años y suelen ser líticas; el carcinoma de próstata es el que con más frecuencia da lesiones osteoblásticas.",
      "pearl": "Orden de frecuencia: mama en la mujer, próstata en el varón, pulmón, riñón y tiroides; la columna es el sitio más común.",
      "trap": "Pensar en mieloma, que da lesiones líticas «en sacabocados».",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 67",
          "texto": "Radiológicamente, lo más frecuente es que ocasionen lesiones líticas; el carcinoma de próstata es el más comúnmente responsable de lesiones osteoblásticas"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el carcinoma de próstata es el que más da lesiones osteoblásticas.",
        "No: las metástasis suelen ser líticas; las osteoblásticas son sobre todo de próstata.",
        "No: el mieloma da lesiones líticas en sacabocados.",
        "Correcta: el carcinoma de próstata es el que más da metástasis osteoblásticas."
      ]
    },
    {
      "id": "ort-c22",
      "tipo": "conducta",
      "topic": "Tumores óseos · Metástasis óseas: fractura inminente",
      "difficulty": "dificil",
      "src": "cto_tm",
      "vignette": "Mujer de 58 años con cáncer de mama y una metástasis lítica de <span class='hy'>3,5 cm</span> en el fémur proximal que <span class='hy'>destruye el 60 % de la cortical</span> y <span class='hy'>duele al apoyar</span>. ¿Qué haces?",
      "options": [
        "Solo bifosfonatos y control",
        "Muletas y nueva radiografía en 3 meses",
        "Solo quimioterapia sistémica",
        "Fijación quirúrgica y radioterapia"
      ],
      "correct": 3,
      "whyCorrect": "Dolor al apoyar, tamaño mayor de 2,5 a 3 cm y afectación de más del 50 % de la cortical son criterios de fractura inminente: la cirugía con radioterapia posoperatoria y el tratamiento oncológico mejora la supervivencia y la calidad de vida.",
      "pearl": "Los bifosfonatos mejoran síntomas y retrasan complicaciones, pero no sustituyen la estabilización.",
      "trap": "Esperar a que la fractura ocurra.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 67",
          "texto": "En pacientes con criterios de fractura inminente (dolor al soportar peso, tamaño superior a 2,5-3 cm y afectación de más del 50% de la cortical) y con fracturas patológicas, el tratamiento quirúrgico, asociado a radioterapia posoperatoria y al tratamiento oncológico específico del tumor, mejora la supervivencia y calidad de vida de estos pacientes"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: los bifosfonatos no sustituyen la estabilización.",
        "No: cumple criterios de fractura inminente; no se espera a que ocurra.",
        "No: con fractura inminente se asocia la cirugía y la radioterapia al tratamiento oncológico.",
        "Correcta: criterios de fractura inminente: fijación quirúrgica y radioterapia."
      ]
    },
    {
      "id": "ort-c23",
      "tipo": "conducta",
      "topic": "Tumores óseos · Biopsia de un tumor óseo",
      "difficulty": "dificil",
      "src": "cto_tm",
      "vignette": "Adolescente con una lesión agresiva en el fémur distal en la radiografía. En el servicio de urgencias proponen hacer la <span class='hy'>biopsia hoy</span>, antes de la resonancia, para «ganar tiempo». ¿Qué es lo correcto?",
      "options": [
        "Biopsia incisional en urgencias con un abordaje transverso",
        "Biopsia excisional de todo el tumor ahora",
        "Completar imagen y que biopsie el cirujano",
        "No biopsiar: tratar según la radiografía"
      ],
      "correct": 2,
      "whyCorrect": "Todos los estudios de imagen deben hacerse antes de la biopsia, que debe hacerla el cirujano que realizará la resección definitiva, con un trayecto que no comprometa la cirugía posterior.",
      "pearl": "La biopsia excisional solo se hace en tumores benignos.",
      "trap": "Biopsiar antes de la resonancia o por un trayecto que luego no se puede resecar.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 62",
          "texto": "Todos los estudios de imagen deben completarse antes de realizar la biopsia, ya que de lo contrario puede ocasionar imágenes artefactuales. La biopsia debe realizarla el cirujano que vaya a realizar la resección definitiva del tumor y su trayecto no debe comprometer zonas de difícil resección posterior."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el trayecto de la biopsia debe planearse para resecarse junto con el tumor; lo decide el cirujano oncológico tras completar la imagen.",
        "No: la biopsia excisional solo se hace en tumores benignos.",
        "Correcta: completar la imagen y que biopsie el cirujano que hará la resección.",
        "No: se necesita biopsia, hecha después de completar la imagen."
      ]
    },
    {
      "id": "ort-c24",
      "tipo": "conducta",
      "topic": "Tumores óseos · Encondroma",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Mujer de 28 años con una lesión lítica con <span class='hy'>calcificaciones centrales</span> en una <span class='hy'>falange de la mano</span>, hallada por casualidad y sin síntomas. ¿Qué haces?",
      "options": [
        "Observación",
        "Resección amplia del dedo",
        "Quimioterapia neoadyuvante",
        "Radioterapia local"
      ],
      "correct": 0,
      "whyCorrect": "El encondroma se localiza sobre todo en las falanges de las manos, suele ser asintomático y con calcificaciones centrales, y solo requiere observación; las lesiones grandes o con fractura se tratan con curetaje e injerto.",
      "pearl": "Múltiples encondromas: Ollier; con angiomas de partes blandas: Maffucci (mayor riesgo de malignizar).",
      "trap": "Tratar como maligna una lesión condral asintomática de la mano.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 65",
          "texto": "La localización más frecuente del encondroma son las falanges de las manos. Generalmente son asintomáticos, a menos que ocasionen una fractura patológica. Como otros tumores de estirpe condral, suelen presentar calcificaciones centrales. Únicamente requieren observación"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: el encondroma asintomático solo requiere observación.",
        "No: el encondroma asintomático solo requiere observación.",
        "No: es una lesión benigna; solo requiere observación.",
        "No: es una lesión benigna; solo requiere observación."
      ]
    },
    {
      "id": "cir-c27",
      "tipo": "conducta",
      "topic": "Traumatología · Síndrome compartimental",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Hombre de 24 años con fractura de tibia inmovilizada hace 6 horas. Refiere <span class='hy'>dolor desproporcionado que no cede con opioides</span> y que aumenta al extender pasivamente los dedos. Pulsos pedios presentes. ¿Qué haces?",
      "options": [
        "Más analgesia y elevar la pierna por encima del corazón",
        "Retirar el vendaje y fasciotomía urgente si persiste",
        "Esperar a que desaparezcan los pulsos para operar",
        "Doppler arterial y control en 12 horas"
      ],
      "correct": 1,
      "whyCorrect": "Es un síndrome compartimental: isquemia muscular con dolor precoz y desproporcionado, que empeora con el estiramiento pasivo. Los pulsos presentes no lo descartan. Se retiran vendajes y yesos, y la fasciotomía es el tratamiento definitivo.",
      "pearl": "Secuela de no operar a tiempo en el antebrazo: contractura isquémica de Volkmann.",
      "trap": "Esperar a la ausencia de pulsos: es un signo tardío, cuando el músculo ya está perdido.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología",
          "texto": "El síndrome compartimental es un cuadro de isquemia muscular con dolor precoz y desproporcionado; la fasciotomía es su tratamiento definitivo."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: el dolor desproporcionado que no cede con opioides indica síndrome compartimental; más analgesia no lo trata.",
        "Correcta: retirar vendajes y yesos; la fasciotomía es el tratamiento definitivo.",
        "No: la ausencia de pulsos es un signo tardío, cuando el músculo ya está perdido.",
        "No: los pulsos presentes no descartan el síndrome compartimental; no se espera."
      ]
    },
    {
      "id": "cir-c28",
      "tipo": "conducta",
      "topic": "Traumatología · Fractura de escafoides",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Mujer de 22 años que cayó sobre la mano extendida; dolor en la <span class='hy'>tabaquera anatómica</span>. En las proyecciones de escafoides se ve una fractura sin desplazar. ¿Qué tratamiento?",
      "options": [
        "Férula de muñeca por 2 semanas y luego movilizar libremente",
        "Yeso que incluya el primer dedo por 2 a 3 meses",
        "Cirugía inmediata con tornillo",
        "Vendaje elástico y analgésicos"
      ],
      "correct": 1,
      "whyCorrect": "La fractura de escafoides sin desplazar se trata con yeso que incluye el primer dedo durante 2 a 3 meses. Por la dificultad diagnóstica se piden cuatro proyecciones de escafoides; si se desplaza, se opera.",
      "pearl": "Dolor en la tabaquera con radiografía normal: inmovilizar y repetir la radiografía a las 2 semanas.",
      "trap": "Tratarla como un esguince: el escafoides tiene riesgo de seudoartrosis y necrosis.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología",
          "texto": "Si se visualiza una fractura sin desplazar de escafoides, es necesaria la inmovilización con escayola, incluyendo el primer dedo durante 2 o 3 meses."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la fractura sin desplazar se inmoviliza con yeso que incluye el primer dedo por 2 a 3 meses.",
        "Correcta: yeso que incluye el primer dedo durante 2 a 3 meses.",
        "No: se opera si se desplaza; esta no está desplazada.",
        "No: tratarla como un esguince es la trampa: hay riesgo de seudoartrosis y necrosis."
      ]
    },
    {
      "id": "cir-c29",
      "tipo": "conducta",
      "topic": "Traumatología · Luxación traumática de cadera",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Conductor de 35 años tras choque frontal (rodilla contra el tablero). La pierna está <span class='hy'>acortada, en flexión, aducción y rotación interna</span>. Radiografía: luxación posterior de cadera sin fractura. ¿Qué haces?",
      "options": [
        "Tracción y reducción electiva en 1 semana",
        "Reducción cerrada urgente bajo anestesia",
        "Artroplastia total de cadera inmediata",
        "Reposo en cama y radiografía de control"
      ],
      "correct": 1,
      "whyCorrect": "La luxación de cadera es una urgencia: reducción cerrada bajo anestesia lo antes posible, luego estabilización transitoria con tracción y carga parcial por 2 a 3 meses. El retraso aumenta el riesgo de necrosis de la cabeza femoral.",
      "pearl": "Luxación posterior: flexión, aducción y rotación interna. Vigilar el nervio ciático.",
      "trap": "Diferir la reducción: la necrosis avascular depende del tiempo.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología",
          "texto": "La luxación de cadera requiere de urgencia una reducción cerrada bajo anestesia y posterior estabilización transitoria con tracción, pasado lo cual el paciente debe mantener carga parcial durante 2 o 3 meses."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la reducción es urgente; el retraso aumenta el riesgo de necrosis de la cabeza femoral.",
        "Correcta: reducción cerrada urgente bajo anestesia.",
        "No: el tratamiento es la reducción cerrada urgente bajo anestesia.",
        "No: es una urgencia; se reduce lo antes posible."
      ]
    },
    {
      "id": "cir-c30",
      "tipo": "conducta",
      "topic": "Traumatología · Fractura abierta",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Motociclista de 28 años con <span class='hy'>fractura abierta de tibia</span> y herida de 3 cm. Estable. ¿Qué medidas son las más importantes al inicio?",
      "options": [
        "Cerrar la herida en urgencias y alta",
        "Antibiótico oral por 3 días",
        "Esperar el cultivo de la herida para el antibiótico",
        "Antibiótico IV en bolo y profilaxis antitetánica"
      ],
      "correct": 3,
      "whyCorrect": "Lo más importante al inicio de una fractura abierta es el antibiótico intravenoso en bolo y la cobertura antitetánica, seguidos de desbridamiento y estabilización. Se clasifica según Gustilo y Anderson.",
      "pearl": "Gustilo: I (herida menor de 1 cm), II (1 a 10 cm), III (más de 10 cm o lesión grave de partes blandas).",
      "trap": "Cerrar la herida sin lavado ni desbridamiento.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología",
          "texto": "Las medidas más importantes en el inicio del tratamiento de una fractura abierta son la antibioterapia intravenosa en bolo y la cobertura antitetánica."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: cerrar la herida sin lavado ni desbridamiento es la trampa.",
        "No: lo indicado es el antibiótico intravenoso en bolo.",
        "No: el antibiótico IV se da en bolo desde el inicio.",
        "Correcta: antibiótico IV en bolo y cobertura antitetánica."
      ]
    },
    {
      "id": "ort-c25",
      "tipo": "conducta",
      "topic": "Traumatología · Luxación de rodilla con índice tobillo-brazo bajo",
      "difficulty": "residencia",
      "src": "ocna_rodilla25",
      "vignette": "Hombre de 23 años con luxación de rodilla en un partido de fútbol, ya reducida. Los <span class='hy'>pulsos distales se palpan</span>, pero el <span class='hy'>índice tobillo-brazo es 0,8</span>. ¿Qué sigue?",
      "options": [
        "Angiotomografía y cirugía vascular urgente",
        "Alta con rodillera y control en una semana",
        "Resonancia de rodilla para planear la cirugía",
        "Repetir el índice tobillo-brazo en 24 horas"
      ],
      "correct": 0,
      "whyCorrect": "Con índice tobillo-brazo menor de 0,9 se pide angiotomografía y valoración urgente por cirugía vascular. Palpar los pulsos no basta: hasta en 30 % de las lesiones de la arteria poplítea los pulsos están presentes.",
      "pearl": "El retraso en el diagnóstico vascular es lo que más empeora el pronóstico: las amputaciones aumentan cuando pasan más de 8 horas.",
      "trap": "Descartar la lesión vascular porque los pulsos se palpan.",
      "cita": [
        {
          "donde": "Acute Management of Traumatic Knee Dislocations, Orthop Clin N Am 2025;56:299-304, Puntos clave",
          "texto": "Ankle Brachial Indices should be performed on all suspected knee dislocations, and if less than 0.9, advanced imaging in the form of a computed tomography angiogram should be obtained with emergent vascular consultation."
        },
        {
          "donde": "Acute Management of Traumatic Knee Dislocations, Orthop Clin N Am 2025;56:299-304, Pronóstico",
          "texto": "palpable pulses alone do not rule out arterial injury, as it has been reported that pulses can be present in about 30% of cases with a popliteal artery lesion."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: índice menor de 0,9: angiotomografía y valoración vascular urgente.",
        "No: los pulsos se palpan hasta en 30 % de las lesiones de la poplítea; con índice de 0,8 se estudia.",
        "No: con índice menor de 0,9 lo urgente es la angiotomografía.",
        "No: con índice menor de 0,9 se estudia ya; el retraso empeora el pronóstico."
      ]
    },
    {
      "id": "ort-c26",
      "tipo": "conducta",
      "topic": "Traumatología · Luxación de rodilla con índice tobillo-brazo normal",
      "difficulty": "residencia",
      "src": "ocna_rodilla25",
      "vignette": "Mujer de 30 años con luxación de rodilla reducida en urgencias. Pulsos simétricos e <span class='hy'>índice tobillo-brazo de 1,0</span>. La radiografía muestra reducción concéntrica. ¿Qué haces?",
      "options": [
        "Arteriografía de rutina antes de darle de alta del servicio",
        "Alta hoy mismo con muletas y rodillera",
        "Hospitalizar 24 a 48 h con controles vasculares",
        "Fijador externo inmediato en el quirófano"
      ],
      "correct": 2,
      "whyCorrect": "Con índice mayor de 0,9 y pulsos simétricos no se recomienda la arteriografía de rutina ni la interconsulta vascular. Pero se hospitaliza al menos 24 a 48 horas con controles vasculares seriados: puede aparecer una trombosis por lesión de la íntima o un síndrome compartimental.",
      "pearl": "Entre 40 y 60 % de las luxaciones de rodilla llegan ya reducidas en la primera radiografía: sospéchala en todo trauma de rodilla con dolor.",
      "trap": "Dar de alta porque el índice inicial fue normal.",
      "cita": [
        {
          "donde": "Acute Management of Traumatic Knee Dislocations, Orthop Clin N Am 2025;56:299-304, Evaluación vascular",
          "texto": "if ABI’s are greater than 0.9 and the pulse examination is symmetric, consultation is generally not recommended. In addition, routine use of angiography is not recommended unless these same criteria are met."
        },
        {
          "donde": "Acute Management of Traumatic Knee Dislocations, Orthop Clin N Am 2025;56:299-304, Puntos clave",
          "texto": "Patients should be monitored for a minimum of 24 to 48 hours with serial examinations to detect delayed vascular injury or compartment syndrome."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: con índice mayor de 0,9 y pulsos simétricos no se recomienda la arteriografía de rutina.",
        "No: se hospitaliza al menos 24 a 48 horas por el riesgo de lesión vascular tardía.",
        "Correcta: hospitalizar 24 a 48 horas con controles vasculares seriados.",
        "No: las indicaciones de fijador externo son luxación abierta, lesión vascular o reducción que no se mantiene."
      ]
    },
    {
      "id": "ort-c27",
      "tipo": "conducta",
      "topic": "Traumatología · Luxación abierta de rodilla",
      "difficulty": "residencia",
      "src": "ocna_rodilla25",
      "vignette": "Hombre de 35 años con <span class='hy'>luxación abierta de rodilla</span> tras un choque de moto, sin lesión vascular. ¿Qué estabilización corresponde después del desbridamiento?",
      "options": [
        "Solo rodillera articulada desde el primer día",
        "Yeso cerrado sobre la herida por 6 semanas",
        "Reconstrucción de ligamentos en la misma cirugía",
        "Fijador externo"
      ],
      "correct": 3,
      "whyCorrect": "Las 3 indicaciones de fijador externo en la luxación aguda de rodilla son la luxación abierta (permite manejar y vigilar los tejidos blandos), la lesión vascular y la reducción que no se mantiene con férula o rodillera.",
      "pearl": "Si hay lesión vascular, el fijador externo se pone antes de revascularizar, coordinando con cirugía vascular.",
      "trap": "Cerrar la herida con un yeso o reconstruir ligamentos de urgencia.",
      "cita": [
        {
          "donde": "Acute Management of Traumatic Knee Dislocations, Orthop Clin N Am 2025;56:299-304, Puntos clave",
          "texto": "Indications for external fixator application include inability to maintain reduction, open injury, and vascular injury."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la luxación abierta es indicación de fijador externo.",
        "No: el fijador externo permite manejar y vigilar los tejidos blandos.",
        "No: la estabilización indicada en la luxación abierta es el fijador externo.",
        "Correcta: la luxación abierta es una indicación de fijador externo."
      ]
    },
    {
      "id": "ort-c28",
      "tipo": "conducta",
      "topic": "Traumatología · Lesión del nervio peroneo en la luxación de rodilla",
      "difficulty": "dificil",
      "src": "ocna_rodilla25",
      "vignette": "Hombre de 27 años con luxación de rodilla con lesión de la esquina posterolateral. Al examen tiene <span class='hy'>pie caído</span>. La herida es cerrada y no hay sospecha de sección del nervio. ¿Qué haces con el nervio?",
      "options": [
        "Explorar el nervio de urgencia en la misma cirugía",
        "No explorarlo ahora; órtesis tobillo-pie",
        "Neurorrafia en las primeras 6 horas",
        "Electromiografía urgente antes de reducir"
      ],
      "correct": 1,
      "whyCorrect": "El nervio peroneo común es el que más se lesiona (16 a 40 %), sobre todo si hay lesión posterolateral, y solo se recupera en 20 a 50 %. Sin herida abierta ni sección evidente reparable, no se explora de inmediato: se maneja con órtesis tobillo-pie o transferencia tendinosa.",
      "pearl": "También puede lesionarse el nervio tibial: el examen neurológico inicial debe ser completo.",
      "trap": "Explorar de urgencia todo nervio lesionado en una luxación cerrada.",
      "cita": [
        {
          "donde": "Acute Management of Traumatic Knee Dislocations, Orthop Clin N Am 2025;56:299-304, Pronóstico y complicaciones",
          "texto": "Unless there is an open traumatic wound or obvious repairable transection, immediate nerve exploration is not indicated. In most cases, patients are either managed with an ankle foot orthosis or tendon transfer surgery."
        },
        {
          "donde": "Acute Management of Traumatic Knee Dislocations, Orthop Clin N Am 2025;56:299-304, Pronóstico y complicaciones",
          "texto": "In addition to vascular injury, nerve injuries are quite common, with common peroneal nerve injury rates ranging from 16% to 40%."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: sin herida abierta ni sección evidente no se explora de inmediato.",
        "Correcta: no se explora ahora; se maneja con órtesis tobillo-pie.",
        "No: sin herida abierta ni sección reparable no se explora de inmediato.",
        "No: el manejo del nervio sin sección evidente es con órtesis tobillo-pie."
      ]
    },
    {
      "id": "ort-c29",
      "tipo": "conducta",
      "topic": "Traumatología · Prevención secundaria tras fractura de cadera",
      "difficulty": "basica",
      "src": "jama_cadera26",
      "vignette": "Mujer de 78 años operada por <span class='hy'>fractura de cadera</span> tras una caída en casa. Antes del alta, ¿qué debe incluir el plan para evitar otra fractura?",
      "options": [
        "Solo calcio y vitamina D, sin otro fármaco",
        "Esperar la densitometría a los 2 años para decidir",
        "Antirresortivo, fisioterapia y prevenir caídas",
        "Reposo prolongado en cama para proteger la cadera"
      ],
      "correct": 2,
      "whyCorrect": "Tras una fractura de cadera se indica fisioterapia, estrategias contra las caídas (ejercicios de fuerza, retirar fármacos que las favorecen, como antidepresivos) y un antirresortivo: bifosfonato (alendronato, ácido zoledrónico) o denosumab.",
      "pearl": "La mortalidad al año de una fractura de cadera es de 22 % (mediana).",
      "trap": "Dar de alta solo con calcio y vitamina D.",
      "cita": [
        {
          "donde": "Hip Fractures: A Review, JAMA 2026, Resumen",
          "texto": "Patients with hip fracture benefit from physical therapy and fall reduction strategies, such as muscle-strengthening exercises and modifying medications associated with increased fall risk, such as antidepressants, and should be treated with antiresorptive medications, such as bisphosphonates (alendronate, zoledronic acid) or denosumab to prevent subsequent fracture."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: se indica un antirresortivo además de la fisioterapia y la prevención de caídas.",
        "No: el antirresortivo se indica tras la fractura de cadera.",
        "Correcta: antirresortivo, fisioterapia y estrategias contra las caídas.",
        "No: se indica fisioterapia y ejercicios de fuerza."
      ]
    },
    {
      "id": "ort-c30",
      "tipo": "diagnostico",
      "topic": "Traumatología · Clasificación de la fractura de cadera",
      "difficulty": "basica",
      "src": "jama_cadera26",
      "vignette": "Hombre de 82 años con fractura de cadera tras una caída. ¿Cuál de estas fracturas es <span class='hy'>extracapsular</span> y además la más frecuente?",
      "options": [
        "Intertrocantérica",
        "Del cuello femoral",
        "De la cabeza femoral",
        "Subcapital desplazada"
      ],
      "correct": 0,
      "whyCorrect": "Las intracapsulares son las del cuello femoral (34 %) y las de la cabeza (raras). Las extracapsulares son las intertrocantéricas (48 %, la más frecuente) y las subtrocantéricas (5,8 %).",
      "pearl": "La edad es el gran factor de riesgo: el riesgo sube 35 % por cada 5 años.",
      "trap": "Clasificar la fractura del cuello femoral como extracapsular.",
      "cita": [
        {
          "donde": "Hip Fractures: A Review, JAMA 2026, Resumen",
          "texto": "Intracapsular hip fractures include femoral neck (34%) and femoral head (rare). Extracapsular fractures consist of intertrochanteric (48%) and subtrochanteric fractures (5.8%)."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: la intertrocantérica es extracapsular y la más frecuente (48 %).",
        "No: la del cuello femoral es intracapsular.",
        "No: la de la cabeza femoral es intracapsular y rara.",
        "No: la subcapital es del cuello femoral, intracapsular."
      ]
    },
    {
      "id": "ort-c31",
      "tipo": "datos",
      "topic": "Traumatología · Pronóstico de la fractura de cadera",
      "difficulty": "residencia",
      "src": "jama_cadera26",
      "vignette": "La hija de una paciente de 80 años operada por fractura de cadera pregunta qué esperar en el primer año. ¿Qué le dices, según los datos?",
      "options": [
        "Casi todos vuelven a su estado previo al mes",
        "La mortalidad al año es menor de 5 %",
        "Ninguno recupera la marcha sin ayuda",
        "Al año fallece cerca de 1 de cada 5"
      ],
      "correct": 3,
      "whyCorrect": "La mediana de mortalidad al año es de 22 %, y solo 42 a 71 % recupera su nivel previo de actividades básicas de la vida diaria a los 6 meses.",
      "pearl": "En Estados Unidos (2008 a 2017), la mortalidad al año fue de 26,9 % en hombres y 18,5 % en mujeres.",
      "trap": "Subestimar la mortalidad de la fractura de cadera.",
      "cita": [
        {
          "donde": "Hip Fractures: A Review, JAMA 2026, Resumen",
          "texto": "The median 1-year mortality rate after a hip fracture is 22% and approximately 42% to 71% of patients regain their prefracture level of basic activities of daily living within 6 months."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: solo 42 a 71 % recupera su nivel previo de actividades a los 6 meses.",
        "No: la mediana de mortalidad al año es de 22 %.",
        "No: 42 a 71 % recupera su nivel previo de actividades a los 6 meses.",
        "Correcta: la mediana de mortalidad al año es de 22 %, cerca de 1 de cada 5."
      ]
    },
    {
      "id": "ort-c32",
      "tipo": "diagnostico",
      "topic": "Traumatología · Lesión de nervio periférico: clasificación de Seddon",
      "difficulty": "residencia",
      "src": "jcot_nervio19",
      "vignette": "Tras un trauma cerrado en el brazo, un paciente presenta debilidad motora transitoria distal a la lesión, <span class='hy'>sin pérdida de la continuidad anatómica del nervio</span>. ¿Qué tipo de lesión según la clasificación de Seddon es más consistente con este hallazgo?",
      "options": [
        "Neurapraxia: pérdida funcional transitoria sin pérdida de la continuidad del nervio",
        "Axonotmesis: disrupción del axón y la mielina, con preservación del perineuro y el epineuro",
        "Neurotmesis: pérdida funcional completa por desconexión total del nervio",
        "Lesión de cuarto grado de Sunderland: disrupción del axón, el endoneuro y el perineuro"
      ],
      "correct": 0,
      "whyCorrect": "La neurapraxia es la lesión nerviosa más leve: produce pérdida funcional transitoria sin que se pierda la continuidad anatómica del nervio, a diferencia de la axonotmesis y la neurotmesis, que sí implican disrupción estructural.",
      "pearl": "Neurapraxia = déficit funcional transitorio, nervio anatómicamente íntegro; es el único grado sin ninguna disrupción estructural.",
      "trap": "Confundir cualquier debilidad transitoria con axonotmesis, sin verificar que en la neurapraxia no hay disrupción del axón ni de sus cubiertas.",
      "cita": [
        {
          "donde": "Management of peripheral nerve injury (Bhandari PS), J Clin Orthop Trauma 2019, Sección 1.1",
          "texto": "In neurapraxia, transient functional loss is observed without affecting loss of nerve continuity."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: la neurapraxia es pérdida funcional transitoria sin pérdida de la continuidad del nervio.",
        "No: la axonotmesis sí implica disrupción del axón y la mielina, a diferencia del caso descrito.",
        "No: la neurotmesis implica desconexión completa del nervio, no una debilidad transitoria.",
        "No: el cuarto grado de Sunderland implica disrupción estructural, que no está presente aquí."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ort-c33",
      "tipo": "conducta",
      "topic": "Traumatología · Lesión de nervio periférico: axonotmesis vs. neurotmesis",
      "difficulty": "residencia",
      "src": "jcot_nervio19",
      "vignette": "Un paciente tiene una lesión nerviosa con disrupción del axón y la mielina, pero con <span class='hy'>preservación del perineuro y el epineuro</span>. ¿Qué implica esto respecto a la necesidad de cirugía?",
      "options": [
        "La axonotmesis puede recuperarse espontáneamente, sin necesidad de reparación quirúrgica, a diferencia de la neurotmesis",
        "La axonotmesis requiere reparación quirúrgica inmediata en cualquier caso, igual que la neurotmesis, por el mismo mecanismo de lesión",
        "La axonotmesis equivale clínicamente a la neurapraxia y no amerita ningún seguimiento electrofisiológico",
        "La axonotmesis descarta por completo cualquier grado de degeneración walleriana distal a la lesión"
      ],
      "correct": 0,
      "whyCorrect": "Al preservarse el perineuro y el epineuro en la axonotmesis, los axones regenerantes tienen una vía estructural para alcanzar su destino, por lo que se espera recuperación espontánea completa, a diferencia de la neurotmesis, que no se recupera sin cirugía.",
      "pearl": "Se espera recuperación completa en neurapraxia y en axonotmesis; solo la neurotmesis requiere cirugía para recuperarse.",
      "trap": "Tratar la axonotmesis como si necesitara cirugía igual que la neurotmesis, por tener disrupción axonal, sin considerar que sus cubiertas de sostén están intactas.",
      "cita": [
        {
          "donde": "Management of peripheral nerve injury (Bhandari PS), J Clin Orthop Trauma 2019, Sección 1.1 y 1.4",
          "texto": "along with preservation of perineurium and epineurium is observed in axonotmesis... While complete recovery is expected in neuropraxia and axonotmesis, neurotmesis will not recover without surgical intervention."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: la axonotmesis se recupera espontáneamente, sin cirugía, a diferencia de la neurotmesis.",
        "No: la axonotmesis no requiere reparación quirúrgica inmediata; se espera recuperación espontánea.",
        "No: la axonotmesis sí tiene disrupción axonal y amerita seguimiento electrofisiológico, a diferencia de la neurapraxia.",
        "No: en la axonotmesis sí ocurre degeneración walleriana distal a la lesión, tras la disrupción axonal."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ort-c34",
      "tipo": "diagnostico",
      "topic": "Traumatología · Lesión de nervio periférico: momento del EMG",
      "difficulty": "residencia",
      "src": "jcot_nervio19",
      "vignette": "Un paciente con sospecha de lesión nerviosa periférica reciente es llevado a electromiografía <span class='hy'>al tercer día tras la lesión</span>, y el estudio no muestra cambios de denervación. ¿Cómo interpretas este hallazgo?",
      "options": [
        "Puede esperarse hasta 2-3 semanas tras la lesión, pues antes de ese plazo el músculo puede no mostrar cambios de denervación en el EMG",
        "El EMG debe realizarse en las primeras 24 horas, porque los cambios de denervación aparecen de inmediato tras la lesión, sin ningún retraso",
        "El EMG no aporta información útil en la evaluación de una lesión nerviosa periférica reciente",
        "Un EMG normal en cualquier momento tras la lesión descarta de forma definitiva una lesión axonal"
      ],
      "correct": 0,
      "whyCorrect": "Los cambios de denervación en el EMG (potenciales de fibrilación) tardan en aparecer; se recomienda esperar 2-3 semanas tras la lesión antes de considerar el estudio como verdaderamente normal.",
      "pearl": "Un EMG hecho muy temprano (días) puede ser falsamente normal; hay que esperar 2-3 semanas para que aparezcan los cambios de denervación.",
      "trap": "Descartar una lesión axonal por un EMG normal realizado demasiado pronto, antes de que puedan aparecer los cambios de denervación esperados.",
      "cita": [
        {
          "donde": "Management of peripheral nerve injury (Bhandari PS), J Clin Orthop Trauma 2019, Sección 1.5",
          "texto": "EMG studies should be done after 2–3 weeks of injury for the muscle to show denervation changes."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: hay que esperar 2-3 semanas para que el músculo muestre cambios de denervación en el EMG.",
        "No: los cambios de denervación no aparecen de inmediato; requieren 2-3 semanas para manifestarse.",
        "No: el EMG sí es útil, pero su interpretación depende del momento en que se realice tras la lesión.",
        "No: un EMG normal hecho demasiado pronto no descarta una lesión axonal, por el retraso en los cambios de denervación."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ort-c35",
      "tipo": "conducta",
      "topic": "Traumatología · Lesión de nervio periférico: trauma penetrante vs. contuso",
      "difficulty": "residencia",
      "src": "jcot_nervio19",
      "vignette": "Dos pacientes tienen déficit neurológico distal en una extremidad: el paciente A por una herida penetrante, el paciente B por un <span class='hy'>trauma contuso cerrado</span>, sin herida. ¿Cuál es la combinación correcta de conducta inicial para cada uno?",
      "options": [
        "Paciente A: exploración y reparación inmediata del nervio. Paciente B: examen seriado, permitiendo recuperación espontánea",
        "Paciente A: examen seriado. Paciente B: exploración y reparación inmediata del nervio, invirtiendo la conducta de cada caso",
        "Ambos pacientes deben manejarse con exploración quirúrgica inmediata, sin importar el mecanismo de la lesión nerviosa",
        "Ambos pacientes deben manejarse con examen seriado, sin indicación de exploración quirúrgica en ningún escenario"
      ],
      "correct": 0,
      "whyCorrect": "En el trauma penetrante con déficit neurológico está indicada la exploración y reparación inmediata del nervio, por la alta probabilidad de sección; en el trauma contuso se recomienda el examen seriado, permitiendo la recuperación espontánea antes de considerar una reparación diferida.",
      "pearl": "Trauma penetrante + déficit = exploración y reparación inmediata; trauma contuso = examen seriado y recuperación espontánea esperada.",
      "trap": "Invertir las conductas: aplicar observación expectante a una herida penetrante, o exploración inmediata innecesaria a un trauma contuso que aún puede recuperarse solo.",
      "cita": [
        {
          "donde": "Management of peripheral nerve injury (Bhandari PS), J Clin Orthop Trauma 2019, Sección 1.7",
          "texto": "If the nerve injury is due to penetrating trauma with neurological deficit, immediate exploration and repair of nerve is indicated... if the mechanism is due to blunt trauma the serial examination is necessary for allowing spontaneous recovery to occur."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: penetrante → exploración y reparación inmediata; contuso → examen seriado y recuperación espontánea.",
        "No: esta combinación invierte la conducta correcta para cada mecanismo de lesión.",
        "No: el trauma contuso no exige exploración inmediata; se espera recuperación espontánea con examen seriado.",
        "No: el trauma penetrante con déficit sí tiene indicación de exploración y reparación inmediata del nervio."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ort-c37",
      "tipo": "conducta",
      "topic": "Traumatología · Lesión de nervio periférico: brecha nerviosa y tipo de reparación",
      "difficulty": "residencia",
      "src": "jcot_nervio19",
      "vignette": "Tras la sección de un nervio periférico, la brecha entre los cabos nerviosos es de <span class='hy'>3 cm</span>, y no es posible aproximarlos sin tensión. ¿Cuál es la conducta quirúrgica recomendada?",
      "options": [
        "Se prefiere un injerto de nervio, pues la reparación directa sin tensión ya no es posible con una brecha de ese tamaño",
        "Debe intentarse en cualquier caso la reparación directa con una sola sutura 8-0, sin importar la tensión resultante en los cabos nerviosos",
        "Una brecha mayor de 2 cm no cambia en nada la conducta quirúrgica frente a una brecha menor a ese tamaño",
        "El injerto de nervio está contraindicado cuando la brecha supera los 2 cm entre los cabos nerviosos"
      ],
      "correct": 0,
      "whyCorrect": "Cuando la brecha nerviosa supera los 2 cm y la reparación directa quedaría bajo tensión, está indicado el injerto de nervio en lugar de forzar una sutura directa tensionada.",
      "pearl": "Brecha >2 cm con tensión en la reparación directa → injerto de nervio, no sutura directa forzada.",
      "trap": "Forzar una reparación directa bajo tensión en una brecha de 3 cm, en vez de optar por un injerto de nervio como indica la evidencia.",
      "cita": [
        {
          "donde": "Management of peripheral nerve injury (Bhandari PS), J Clin Orthop Trauma 2019, Sección 1.10 y 1.11",
          "texto": "A direct repair is recommended if two nerve ends can be held without tension by a single 8-0 suture... When nerve gap exceeds 2 cms and direct nerve repair is under tension nerve grafts are indicated."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: con una brecha de 3 cm y tensión en la reparación directa, está indicado el injerto de nervio.",
        "No: la reparación directa solo se recomienda cuando los cabos pueden aproximarse sin tensión.",
        "No: una brecha mayor de 2 cm sí cambia la conducta, favoreciendo el injerto sobre la reparación directa.",
        "No: el injerto de nervio es precisamente la conducta indicada cuando la brecha supera los 2 cm bajo tensión."
      ],
      "estado": "pendiente"
    },
{
 "id": "ort-c38",
 "tipo": "conducta",
 "topic": "Traumatología · Fractura abierta: irrigación",
 "difficulty": "residencia",
 "src": "aaos_iso22",
 "vignette": "Hombre de 31 años con <span class='hy'>fractura abierta de tibia</span> tras caer de una moto; la herida mide 4 cm y tiene tierra. Ya recibió antibiótico IV y toxoide tetánico. En quirófano, ¿con qué solución irrigas la herida?",
 "options": [
  "Solución salina con jabón de Castilla",
  "Solución salina con bacitracina",
  "Solución salina sin aditivos",
  "Solución salina con yodopovidona"
 ],
 "correct": 2,
 "whyCorrect": "La irrigación se hace con solución salina sin aditivos. Los aditivos como el jabón y los antibióticos ayudan poco y pueden hacer daño.",
 "pearl": "La presión de irrigación (muy baja, baja o alta) no cambia los desenlaces; la muy baja además cuesta menos.",
 "trap": "Agregar jabón o antibiótico porque la herida está sucia.",
 "cita": [
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Initial Wound Management – Irrigation",
   "texto": "Irrigation with saline (without additives) is recommended for management of open wounds in major extremity trauma."
  },
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Irrigation and Fixation, Rationale",
   "texto": "there is little help and potential harm to additives such as soap and antibiotics. Saline alone is sufficient for initial irrigation of these wounds."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el jabón aporta poco y puede hacer daño.",
  "No: agregar antibiótico a la solución aporta poco y puede hacer daño.",
  "Correcta: la solución salina sola es suficiente.",
  "No: se recomienda solución salina sin ningún aditivo."
 ]
},
{
 "id": "ort-c39",
 "tipo": "conducta",
 "topic": "Traumatología · Fractura abierta: antibiótico en Gustilo III",
 "difficulty": "dificil",
 "src": "aaos_iso22",
 "vignette": "Mujer de 35 años atropellada, con fractura abierta de tibia, <span class='hy'>herida de 14 cm y daño extenso de tejidos blandos (Gustilo IIIA)</span>. No tiene alergias. ¿Qué profilaxis antibiótica sistémica prefieres?",
 "options": [
  "Cefazolina sola",
  "Cefazolina más vancomicina",
  "Clindamicina sola",
  "Piperacilina-tazobactam"
 ],
 "correct": 3,
 "whyCorrect": "La cefazolina o la clindamicina sirven en la mayoría de los traumas mayores de extremidades. En la Gustilo III, y quizá en la II, se prefiere agregar cubrimiento para gramnegativos, y la guía señala piperacilina-tazobactam.",
 "pearl": "Agregar vancomicina o gentamicina a la cefazolina no parece ayudar.",
 "trap": "Dar la misma cefazolina sola de una fractura Gustilo I.",
 "cita": [
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Perioperative and Postoperative Antibiotics – Systemic",
   "texto": "antibiotic prophylaxis with systemic cefazolin or clindamycin be administered, except for Type III (and possibly Type II) open fractures, for which additional Gram-negative coverage is preferred."
  },
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Antibiotics – Systemic and Local, Rationale",
   "texto": "for Type III fractures, piperacillin-tazobactam is preferred. The addition of gentamicin or vancomycin to cefazolin does not appear to be helpful."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: en la Gustilo III se prefiere cubrir también gramnegativos.",
  "No: agregar vancomicina a la cefazolina no parece ayudar y no cubre gramnegativos.",
  "No: la clindamicina no cubre gramnegativos aerobios.",
  "Correcta: en la Gustilo III se prefiere por su cubrimiento de gramnegativos."
 ]
},
{
 "id": "ort-c40",
 "tipo": "conducta",
 "topic": "Traumatología · Fractura abierta: duración de la profilaxis",
 "difficulty": "residencia",
 "src": "aaos_iso22",
 "vignette": "Hombre de 24 años con <span class='hy'>fractura abierta de radio Gustilo I</span>, herida de 0,5 cm. Se hizo desbridamiento, fijación y cierre sin complicaciones. Recibe cefazolina. ¿Cuánto tiempo la mantienes?",
 "options": [
  "Hasta retirar los puntos de la herida",
  "Cinco días por vía intravenosa",
  "Un día y luego se suspende",
  "Un día y luego cefalexina oral una semana"
 ],
 "correct": 2,
 "whyCorrect": "En las fracturas cerradas y en las abiertas de bajo grado no hace falta prolongar la profilaxis más de un día. La excepción es la Gustilo III y quizá la II.",
 "pearl": "En fracturas abiertas, dar 2 a 3, 4 a 5 o más de 5 días de antibiótico no bajó el riesgo de infección frente a un solo día.",
 "trap": "Prolongar el antibiótico hasta que la herida cicatrice.",
 "cita": [
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Antibiotics – Systemic and Local, Rationale",
   "texto": "In closed and open fractures (except Type III and possibly Type II open fractures), there is no need to continue antibiotic prophylaxis longer than a day."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: mantenerlo hasta retirar puntos no reduce la infección.",
  "No: más de un día no aporta en una fractura Gustilo I.",
  "Correcta: en la Gustilo I basta con un día de profilaxis.",
  "No: completar con antibiótico oral no es necesario."
 ]
},
{
 "id": "ort-c41",
 "tipo": "conducta",
 "topic": "Traumatología · Fractura abierta: momento del desbridamiento",
 "difficulty": "dificil",
 "src": "aaos_iso22",
 "vignette": "Hombre de 40 años atendido en un hospital rural sin ortopedista, <span class='hy'>7 horas después</span> de una fractura abierta de tibia Gustilo II. Ya recibió antibiótico IV y tétanos; los pulsos y la sensibilidad son normales. El hospital de referencia está a 3 horas. ¿Qué haces con el desbridamiento?",
 "options": [
  "Hacerlo ya en urgencias, porque pasó el límite de 6 horas",
  "Remitirlo para desbridarlo en quirófano antes de 24 horas",
  "Remitirlo y programarlo a las 72 horas, al bajar el edema",
  "Remitirlo y desbridar solo si aparecen signos de infección"
 ],
 "correct": 1,
 "whyCorrect": "El desbridamiento se hace en quirófano tan pronto como sea razonable e idealmente antes de 24 horas del trauma. La regla de las 6 horas no tiene respaldo firme: unas horas más pueden servir para operar con equipo y recursos adecuados.",
 "pearl": "Lo que no se puede demorar es el antibiótico: la entrega temprana baja el riesgo de infección profunda.",
 "trap": "Desbridar sin condiciones adecuadas por cumplir la regla de las 6 horas.",
 "cita": [
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Surgery Timing",
   "texto": "It is suggested that patients with open fractures are brought to the OR for debridement and irrigation as soon as reasonable, and ideally before 24 hours post injury."
  },
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Initial Antibiotics",
   "texto": "Early delivery of antibiotics is suggested to lower the risk of deep infection in the setting of open fracture in major extremity trauma."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la regla de las 6 horas no tiene respaldo firme y el desbridamiento se hace en quirófano.",
  "Correcta: tan pronto como sea razonable, idealmente antes de 24 horas.",
  "No: 72 horas supera el límite ideal de 24 horas.",
  "No: toda fractura abierta se desbrida; no se espera a que se infecte."
 ]
},
{
 "id": "ort-c42",
 "tipo": "conducta",
 "topic": "Traumatología · Fractura abierta: cobertura de la herida",
 "difficulty": "dificil",
 "src": "aaos_iso22",
 "vignette": "Mujer de 29 años con <span class='hy'>fractura abierta de tibia Gustilo IIIB</span>, desbridada y con fijador externo. El hueso está expuesto y necesita un colgajo. Está estable y la herida se ve limpia. ¿Cuándo programas la cobertura definitiva?",
 "options": [
  "A las 3 semanas, tras terapia de presión negativa",
  "Cuando el injerto óseo ya esté consolidado",
  "Antes de 7 días desde el trauma",
  "Entre los días 10 y 14, si el cultivo es negativo"
 ],
 "correct": 2,
 "whyCorrect": "Se sugiere cubrir la herida antes de 7 días desde el trauma. La cobertura temprana muy probablemente reduce la infección profunda, la estancia y el número de cirugías.",
 "pearl": "Esos días sirven para estabilizar al paciente, remitirlo y planear el colgajo con cirugía plástica.",
 "trap": "Prolongar la presión negativa y retrasar el colgajo.",
 "cita": [
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Wound Coverage",
   "texto": "Wound coverage fewer than 7 days from injury date is suggested."
  },
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Wound Coverage, Acceptability",
   "texto": "Early wound coverage is preferable, and within 7 days appears to strike a reasonable balance between clinical urgency and practicality."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: esperar 3 semanas deja el hueso expuesto y aumenta el riesgo de infección.",
  "No: la cobertura es temprana y no espera la consolidación.",
  "Correcta: la cobertura se sugiere antes de 7 días.",
  "No: supera el límite de 7 días sugerido."
 ]
},
{
 "id": "ort-c43",
 "tipo": "datos",
 "topic": "Traumatología · Fractura abierta: presión negativa",
 "difficulty": "avanzada",
 "src": "aaos_iso22",
 "vignette": "En el servicio discuten si usar <span class='hy'>terapia de presión negativa en las fracturas abiertas ya fijadas</span>, en lugar de apósitos sellados. ¿Qué muestra la evidencia de mejor calidad sobre ese uso?",
 "options": [
  "Reduce la infección profunda, pero no las amputaciones",
  "Reduce las amputaciones, pero no la infección profunda",
  "Mejora la discapacidad a los 12 meses",
  "No reduce complicaciones de la herida ni amputaciones"
 ],
 "correct": 3,
 "whyCorrect": "Tras fijar una fractura abierta, la presión negativa no ofrece ventaja frente a los apósitos sellados: no disminuye las complicaciones de la herida ni las amputaciones, y cuesta más.",
 "pearl": "En fracturas cerradas ya fijadas sí puede reducir las reintervenciones y la infección, sobre todo en incisiones de alto riesgo como pilón, platillo tibial o calcáneo.",
 "trap": "Extrapolar a la fractura abierta el beneficio visto en incisiones cerradas de alto riesgo.",
 "cita": [
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Negative Pressure Wound Therapy – Open and Closed Fractures",
   "texto": "after open fracture fixation, negative pressure wound therapy does not appear to offer an advantage when compared to sealed dressings as it does not decrease wound complications or amputations."
  },
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Negative Pressure Wound Therapy, Rationale",
   "texto": "The use of NPWT did not improve patient self-rated disability at 12 months, and rates of deep infection were not reduced with NPWT compared to standard dressings."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: los ensayos grandes no mostraron menos infección profunda.",
  "No: tampoco disminuye las amputaciones.",
  "No: no mejoró la discapacidad a los 12 meses.",
  "Correcta: no ofrece ventaja frente a los apósitos sellados."
 ]
},
{
 "id": "ort-c44",
 "tipo": "conducta",
 "topic": "Traumatología · Fractura abierta: cierre primario",
 "difficulty": "dificil",
 "src": "aaos_iso22",
 "vignette": "Hombre de 27 años con fractura abierta de tibia Gustilo II. Tras un <span class='hy'>desbridamiento completo en quirófano</span>, la herida de 5 cm queda <span class='hy'>limpia, con bordes viables y sin tensión</span>. La fractura quedó fijada. ¿Qué haces con la herida?",
 "options": [
  "Dejarla abierta y cerrarla a los 5 días",
  "Dejarla abierta hasta tener el cultivo",
  "Cubrirla con un injerto de piel al tercer día",
  "Cerrarla en esa misma cirugía"
 ],
 "correct": 3,
 "whyCorrect": "Si es posible cerrar y no hay contaminación evidente, se recomienda cerrar la herida abierta. Tras un desbridamiento completo por un cirujano con experiencia, el cierre primario es seguro y se asocia con menos infección profunda.",
 "pearl": "En una cohorte de fracturas Gustilo I a IIIA, el cierre primario diferido tuvo más de 4 veces la infección del cierre inmediato.",
 "trap": "Dejar abierta por norma toda fractura abierta, aunque la herida haya quedado limpia.",
 "cita": [
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Open Wound Closure",
   "texto": "Closing an open wound when it is feasible, without any gross contamination is recommended."
  },
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Open Wound Closure, Rationale",
   "texto": "the rate of infection was more than four times higher in those managed with delayed primary closure compared to those closed immediately."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el cierre diferido se asoció con más infección que el inmediato.",
  "No: el cierre depende de que la herida esté limpia tras desbridar, no del cultivo.",
  "No: los bordes cierran sin tensión; no requiere injerto.",
  "Correcta: herida limpia y sin tensión tras desbridar: se cierra."
 ]
},
{
 "id": "ort-c45",
 "tipo": "datos",
 "topic": "Traumatología · Vancomicina local en fractura de platillo tibial",
 "difficulty": "avanzada",
 "src": "aaos_iso22",
 "vignette": "Hombre de 45 años que será operado de una <span class='hy'>fractura de platillo tibial</span> de alto riesgo de infección. El cirujano piensa aplicar <span class='hy'>vancomicina en polvo en la herida</span> antes de cerrar. ¿Qué efecto demostró esa medida?",
 "options": [
  "Menos infección profunda por gramnegativos",
  "Menos infección profunda por grampositivos",
  "Menos infección por ambos grupos de gérmenes",
  "Menos infección superficial, pero no profunda"
 ],
 "correct": 1,
 "whyCorrect": "En un ensayo clínico en fracturas de platillo tibial o pilón, la vancomicina en polvo bajó la probabilidad de infección profunda. El efecto se debió a los grampositivos, no a los gramnegativos.",
 "pearl": "Los antibióticos locales (vancomicina en polvo, perlas con tobramicina, clavos con gentamicina) pueden ser útiles, pero no reemplazan la profilaxis sistémica.",
 "trap": "Suponer que la vancomicina local también protege de los gramnegativos.",
 "cita": [
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Antibiotics – Systemic and Local, Rationale",
   "texto": "The probability of deep infection was lower in the vancomycin powder than the control group with the effect of vancomycin powder attributed to its reduction against Gram-positive but not Gram-negative infections."
  },
  {
   "donde": "AAOS, Prevention of Surgical Site Infections After Major Extremity Trauma, Perioperative and Postoperative Antibiotics – Local",
   "texto": "local antibiotic prophylactic strategies, such as vancomycin powder, tobramycin- impregnated beads, or gentamicin-covered nails, may be beneficial."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no hubo efecto sobre los gramnegativos.",
  "Correcta: el beneficio se debió a los grampositivos.",
  "No: el efecto fue solo sobre los grampositivos.",
  "No: lo que disminuyó fue la infección profunda."
 ]
},
{
 "id": "ort-c46",
 "tipo": "conducta",
 "topic": "Columna · lumbalgia sin signos de alarma",
 "difficulty": "residencia",
 "src": "kngf_lumb24",
 "vignette": "Hombre de 35 años con <span class='hy'>dolor lumbar de 5 días</span> tras cargar cajas. No tiene fiebre, trauma, cáncer ni déficit neurológico. Pide una resonancia. ¿Qué haces?",
 "options": [
  "Ordenar resonancia lumbar",
  "Ordenar radiografía lumbar",
  "Ordenar tomografía lumbar",
  "Explicar que no la necesita"
 ],
 "correct": 3,
 "whyCorrect": "Sin signos de alarma no se recomiendan imágenes. Se explica el pronóstico y se mantiene la actividad.",
 "pearl": "Evita palabras como desgaste o degeneración, porque aumentan el miedo al movimiento.",
 "trap": "Pedir una imagen para tranquilizar al paciente.",
 "cita": [
  {
   "donde": "European Journal of Physical and Rehabilitation Medicine 2024, KNGF guideline on low back pain, Tabla VII",
   "texto": "this type of diagnostics is not recommended for patients with LBP without warning signs"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no se indica sin signos de alarma.",
  "No: tampoco se indica sin signos de alarma.",
  "No: agrega radiación sin beneficio.",
  "Correcta: la imagen no cambia el manejo."
 ]
},
{
 "id": "ort-c47",
 "tipo": "conducta",
 "topic": "Columna · reposo",
 "difficulty": "residencia",
 "src": "kngf_lumb24",
 "vignette": "Mujer de 42 años con dolor lumbar agudo de intensidad 5/10, sin signos de alarma. Trabaja en oficina. ¿Qué le indicas sobre la <span class='hy'>actividad</span>?",
 "options": [
  "Reposo en cama 3 días",
  "Reposo en cama 7 días",
  "Incapacidad hasta quedar sin dolor",
  "Seguir activa según tolerancia"
 ],
 "correct": 3,
 "whyCorrect": "Mantenerse activa y limitar el reposo acelera la recuperación.",
 "pearl": "Explica que cerca de la mitad de los pacientes está sin dolor a los 3 meses.",
 "trap": "Indicar reposo prolongado por miedo a empeorar la lesión.",
 "cita": [
  {
   "donde": "European Journal of Physical and Rehabilitation Medicine 2024, KNGF guideline on low back pain, Tabla VII",
   "texto": "recovery can be expedited by remaining active and limiting bed rest"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el reposo no acelera la recuperación.",
  "No: el reposo largo retrasa la recuperación.",
  "No: puede retomar actividades aun con dolor.",
  "Correcta: favorece la recuperación."
 ]
},
{
 "id": "ort-c48",
 "tipo": "conducta",
 "topic": "Columna · ciática reciente",
 "difficulty": "dificil",
 "src": "kngf_lumb24",
 "vignette": "Hombre de 40 años con <span class='hy'>ciática de 2 semanas</span> hasta el pie. Lasègue positivo, fuerza normal y esfínteres normales. Tolera el dolor. ¿Cuál es el manejo inicial?",
 "options": [
  "Resonancia y remisión a cirugía",
  "Resonancia y manejo conservador",
  "Manejo conservador sin resonancia",
  "Microdiscectomía temprana"
 ],
 "correct": 2,
 "whyCorrect": "La mayoría mejora mucho en los primeros 3 meses sin cirugía. Demostrar la hernia no cambia el manejo conservador.",
 "pearl": "La hernia se retrae sola en la mayoría de los casos.",
 "trap": "Pedir resonancia a toda ciática en la primera consulta.",
 "cita": [
  {
   "donde": "European Journal of Physical and Rehabilitation Medicine 2024, KNGF guideline on low back pain, Tabla VII",
   "texto": "by means of a MRI has no added value in conservative treatment"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no tiene indicación de cirugía.",
  "No: la imagen no cambia este manejo.",
  "Correcta: es el manejo de los primeros 3 meses.",
  "No: no hay déficit ni falla del manejo."
 ]
},
{
 "id": "ort-c49",
 "tipo": "conducta",
 "topic": "Columna · ciática con alarma",
 "difficulty": "dificil",
 "src": "kngf_lumb24",
 "vignette": "Mujer de 45 años en manejo por ciática. Desde ayer tiene <span class='hy'>anestesia en silla de montar y no logra orinar</span>. ¿Qué haces?",
 "options": [
  "Remitir a urgencias hoy",
  "Resonancia ambulatoria en 2 semanas",
  "Pasar sonda y control en 3 días",
  "Aumentar la analgesia y observar"
 ],
 "correct": 0,
 "whyCorrect": "Son signos de compresión de la cola de caballo. Necesita valoración e imagen urgentes.",
 "pearl": "También alarman la incontinencia y la pérdida progresiva de fuerza en las piernas.",
 "trap": "Atribuir la retención de orina a los analgésicos.",
 "cita": [
  {
   "donde": "European Journal of Physical and Rehabilitation Medicine 2024, KNGF guideline on low back pain, Tabla VII",
   "texto": "unintentional loss of urine or bowel movement or inability to urinate"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: el retraso puede dejar daño permanente.",
  "No: la imagen no puede esperar.",
  "No: no trata la compresión.",
  "No: ignora los signos de alarma."
 ]
},
{
 "id": "ort-c50",
 "tipo": "conducta",
 "topic": "Columna · ciática que no mejora",
 "difficulty": "avanzada",
 "src": "kngf_lumb24",
 "vignette": "Hombre de 50 años con ciática sin déficit motor. Tras <span class='hy'>8 semanas de ejercicio y analgesia</span> el dolor sigue y le impide trabajar. ¿Qué haces?",
 "options": [
  "Reposo en cama 2 semanas",
  "Reevaluar y considerar remisión",
  "Repetir el mismo plan 6 meses",
  "Dar de alta con analgésicos"
 ],
 "correct": 1,
 "whyCorrect": "Si no hay mejoría suficiente en 6 a 8 semanas, se revisan las opciones: seguir conservador o remitir.",
 "pearl": "La resonancia se indica cuando se piensa en cirugía u otra terapia especializada.",
 "trap": "Prolongar un plan que ya falló.",
 "cita": [
  {
   "donde": "European Journal of Physical and Rehabilitation Medicine 2024, KNGF guideline on low back pain, Tabla VII",
   "texto": "if the complaints have not sufficiently improved after six to eight weeks, a referral to the physician"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el reposo no acelera la recuperación.",
  "Correcta: es el momento de revisar el plan.",
  "No: demora otras opciones.",
  "No: sigue con limitación importante."
 ]
},
{
 "id": "ort-c51",
 "tipo": "datos",
 "topic": "Columna · pronóstico",
 "difficulty": "dificil",
 "src": "kngf_lumb24",
 "vignette": "Cuatro pacientes consultan por dolor lumbar de una semana sin signos de alarma. ¿Cuál tiene <span class='hy'>mayor riesgo de que el dolor persista</span>?",
 "options": [
  "El que hace ejercicio cada semana",
  "El que cree que no va a mejorar",
  "El que tiene su primer episodio",
  "El que está contento en su trabajo"
 ],
 "correct": 1,
 "whyCorrect": "Las expectativas negativas de recuperación predicen dolor persistente.",
 "pearl": "También predicen mal curso el miedo al movimiento, la depresión, el dolor en la pierna y los episodios previos.",
 "trap": "Evaluar solo factores físicos y no los psicosociales.",
 "cita": [
  {
   "donde": "European Journal of Physical and Rehabilitation Medicine 2024, KNGF guideline on low back pain, Tabla V",
   "texto": "Negative expectations about recovery or catastrophizing"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la actividad puede favorecer la recuperación.",
  "Correcta: es un factor de mal pronóstico.",
  "No: el riesgo aumenta con episodios previos.",
  "No: lo que predice mal curso es la insatisfacción."
 ]
},
{
 "id": "ort-c52",
 "tipo": "datos",
 "topic": "Columna · definición de lumbalgia crónica",
 "difficulty": "basica",
 "src": "ghrp_oms25",
 "vignette": "Mujer de 39 años con dolor lumbar persistente sin enfermedad ni lesión que lo explique. ¿Desde cuándo se considera <span class='hy'>crónico</span>?",
 "options": [
  "Más de 4 semanas",
  "Más de 6 semanas",
  "Más de 3 meses",
  "Más de 6 meses"
 ],
 "correct": 2,
 "whyCorrect": "La lumbalgia primaria crónica dura más de 3 meses y no se atribuye a una enfermedad o lesión estructural.",
 "pearl": "Explica al menos 90 % de las lumbalgias crónicas en atención primaria.",
 "trap": "Usar 6 meses como punto de corte.",
 "cita": [
  {
   "donde": "Global Health Research and Policy 2025, WHO guideline on chronic primary low back pain, Introducción",
   "texto": "a persistent or recurrent pain experience of more than three months duration"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: aún no es crónico.",
  "No: aún no es crónico.",
  "Correcta: es el punto de corte.",
  "No: supera el punto de corte."
 ]
},
{
 "id": "ort-c53",
 "tipo": "conducta",
 "topic": "Columna · antiinflamatorio en el adulto mayor",
 "difficulty": "dificil",
 "src": "ghrp_oms25",
 "vignette": "Hombre de 76 años con lumbalgia primaria crónica. Pide <span class='hy'>naproxeno diario</span>. No tiene signos de alarma. ¿Qué le recomiendas?",
 "options": [
  "Ejercicio sin antiinflamatorio",
  "Naproxeno diario más omeprazol",
  "Celecoxib diario sin protector",
  "Diclofenaco intramuscular cada mes"
 ],
 "correct": 0,
 "whyCorrect": "La recomendación a favor de los antiinflamatorios no se extiende a los adultos mayores, por falta de beneficio y posible daño.",
 "pearl": "El plan combina educación, ejercicio y apoyo psicosocial.",
 "trap": "Aplicar al anciano la misma indicación del adulto joven.",
 "cita": [
  {
   "donde": "Global Health Research and Policy 2025, WHO guideline on chronic primary low back pain, sección Building block 5",
   "texto": "the recommendation for NSAIDs does not apply to older people due to the lack of evidence for benefits and evidence for potential harms"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: evita daño y mantiene la función.",
  "No: el protector no quita el riesgo renal ni cardíaco.",
  "No: también es un antiinflamatorio.",
  "No: también es un antiinflamatorio."
 ]
},
{
 "id": "ort-c54",
 "tipo": "diagnostico",
 "topic": "Ortopedia · Manguito rotador: maniobra del supraespinoso",
 "difficulty": "basica",
 "src": "nejm_rotador24",
 "vignette": "Oficinista de 55 años con dolor lateral de hombro nocturno. Tiene debilidad al resistir la elevación en el plano escapular <span class='hy'>con el pulgar hacia abajo</span>. ¿Qué tendón se está evaluando?",
 "options": [
  "Subescapular",
  "Redondo menor",
  "Infraespinoso",
  "Supraespinoso"
 ],
 "correct": 3,
 "whyCorrect": "La posición de lata vacía evalúa el supraespinoso, que asiste la abducción del brazo.",
 "pearl": "El subescapular asiste la rotación interna; infraespinoso y redondo menor, la externa.",
 "trap": "Atribuir toda debilidad del hombro al deltoides o a un rotador.",
 "cita": [
  {
   "donde": "Revisión NEJM de manguito rotador, Examen",
   "texto": "especially in the empty-can position"
  },
  {
   "donde": "Revisión NEJM de manguito rotador, Anatomía",
   "texto": "supraspinatus (assists with abduction of the arm)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es rotador interno.",
  "No: es rotador externo.",
  "No: es rotador externo.",
  "Correcta: es la maniobra de lata vacía."
 ]
},
{
 "id": "ort-c55",
 "tipo": "conducta",
 "topic": "Ortopedia · Manguito rotador: imagen de rutina",
 "difficulty": "residencia",
 "src": "nejm_rotador24",
 "vignette": "Hombre de 50 años con dolor de hombro atraumático de 6 semanas; historia y examen sugieren claramente <span class='hy'>tendinopatía degenerativa</span>. En atención primaria, ¿qué haces primero?",
 "options": [
  "Fisioterapia estructurada",
  "Resonancia de hombro",
  "Artroscopia diagnóstica",
  "Ecografía seriada"
 ],
 "correct": 0,
 "whyCorrect": "Cuando el diagnóstico es confiable, la fisioterapia es un primer paso apropiado; no se recomienda imagen avanzada de rutina en atención primaria porque hay roturas incidentales.",
 "pearl": "Se pide ecografía o resonancia si hay duda, posible cirugía o se necesita conocer la extensión.",
 "trap": "Pedir resonancia antes de tratar.",
 "cita": [
  {
   "donde": "Revisión NEJM de manguito rotador, Tratamiento",
   "texto": "physical therapy is an appropriate initial step"
  },
  {
   "donde": "Revisión NEJM de manguito rotador, Imagen",
   "texto": "routine imaging in primary care settings is not recommended"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: se inicia tratamiento.",
  "No: no cambia la conducta inicial.",
  "No: no es un estudio inicial.",
  "No: no aporta al seguimiento inicial."
 ]
},
{
 "id": "ort-c56",
 "tipo": "conducta",
 "topic": "Ortopedia · Manguito rotador: rotura traumática",
 "difficulty": "residencia",
 "src": "nejm_rotador24",
 "vignette": "Hombre de 42 años que tras una <span class='hy'>caída de una escalera alta</span> no puede elevar el brazo; la ecografía muestra rotura completa. ¿Cuál es la conducta?",
 "options": [
  "Fisioterapia por 6 meses",
  "Infiltración subacromial y reposo",
  "Reparación quirúrgica pronta",
  "Cabestrillo y control anual"
 ],
 "correct": 2,
 "whyCorrect": "Las roturas traumáticas se operan pronto para evitar la degeneración muscular y la retracción del tendón.",
 "pearl": "La mayoría de las degenerativas, en cambio, se manejan sin cirugía.",
 "trap": "Aplicar el manejo conservador de la rotura degenerativa a una traumática.",
 "cita": [
  {
   "donde": "Revisión NEJM de manguito rotador, Trauma",
   "texto": "traumatic rotator-cuff tears should be treated operatively soon after"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el músculo se deteriora.",
  "No: no repara el tendón.",
  "Correcta: cirugía temprana.",
  "No: retrasa el tratamiento."
 ]
},
{
 "id": "ort-c57",
 "tipo": "datos",
 "topic": "Ortopedia · Manguito rotador: tamaño de la rotura y dolor",
 "difficulty": "dificil",
 "src": "nejm_rotador24",
 "vignette": "Paciente con rotura degenerativa pregunta si el <span class='hy'>tamaño</span> visto en la resonancia explica cuánto le duele. ¿Qué es cierto?",
 "options": [
  "La relación con el dolor es débil",
  "El dolor crece con el tamaño",
  "Solo duelen las roturas completas",
  "El grosor predice la función"
 ],
 "correct": 0,
 "whyCorrect": "El tamaño y el grosor de la rotura no se asocian fuertemente con el dolor ni con la función.",
 "pearl": "Por eso no se opera solo por la imagen.",
 "trap": "Indicar cirugía por el tamaño visto en la resonancia.",
 "cita": [
  {
   "donde": "Revisión NEJM de manguito rotador, Correlación",
   "texto": "not strongly associated with shoulder pain and function"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: se trata al paciente.",
  "No: no hay esa relación.",
  "No: las parciales también duelen.",
  "No: no es predictor fuerte."
 ]
},
{
 "id": "ort-c58",
 "tipo": "conducta",
 "topic": "Ortopedia · Manguito rotador: descompresión subacromial",
 "difficulty": "dificil",
 "src": "nejm_rotador24",
 "vignette": "Mujer con dolor subacromial por enfermedad del manguito sin rotura reparable; le ofrecen <span class='hy'>descompresión artroscópica</span>. ¿Qué muestra la evidencia?",
 "options": [
  "Supera claramente a la fisioterapia",
  "No supera a la cirugía simulada",
  "Previene las roturas futuras",
  "Es el tratamiento inicial"
 ],
 "correct": 1,
 "whyCorrect": "La descompresión subacromial no fue superior a la cirugía simulada y no se recomienda.",
 "pearl": "La acromioplastia tampoco se recomienda de rutina en la reparación.",
 "trap": "Creer que ampliar el espacio resuelve el dolor.",
 "cita": [
  {
   "donde": "Revisión NEJM de manguito rotador, Cirugía",
   "texto": "subacromial decompression was not superior to sham surgery"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no está demostrado.",
  "Correcta: no se recomienda.",
  "No: no hay esa evidencia.",
  "No: lo inicial es conservador."
 ]
},
{
 "id": "ort-c59",
 "tipo": "datos",
 "topic": "Ortopedia · Manguito rotador: infiltración",
 "difficulty": "residencia",
 "src": "nejm_rotador24",
 "vignette": "Paciente que no logra hacer fisioterapia por dolor recibe una <span class='hy'>infiltración subacromial de corticoide</span>. ¿Qué beneficio puede esperar?",
 "options": [
  "Curación del tendón",
  "Reducción de la rotura",
  "Alivio permanente",
  "Alivio de corto plazo"
 ],
 "correct": 3,
 "whyCorrect": "El corticoide subacromial puede dar alivio del dolor y mejoría funcional a corto plazo; la evidencia es limitada.",
 "pearl": "Sirve para facilitar la fisioterapia.",
 "trap": "Presentarla como tratamiento definitivo y repetirla sin límite.",
 "cita": [
  {
   "donde": "Revisión NEJM de manguito rotador, Infiltración",
   "texto": "provide short-term pain relief"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no repara tejido.",
  "No: no modifica la rotura.",
  "No: el efecto no perdura.",
  "Correcta: efecto transitorio."
 ]
},
{
 "id": "ort-c60",
 "tipo": "conducta",
 "topic": "Ortopedia · Manguito rotador: plasma rico en plaquetas",
 "difficulty": "avanzada",
 "src": "nejm_rotador24",
 "vignette": "Deportista recreativo con rotura parcial degenerativa pide <span class='hy'>plasma rico en plaquetas</span>. ¿Qué le respondes?",
 "options": [
  "Que es de primera línea en roturas",
  "Reemplaza la fisioterapia",
  "No se recomienda actualmente",
  "Se indica antes de operar"
 ],
 "correct": 2,
 "whyCorrect": "Faltan ensayos aleatorizados robustos, así que las terapias ortobiológicas no se recomiendan actualmente.",
 "pearl": "Lo mismo aplica a las células madre.",
 "trap": "Aceptar una terapia popular sin evidencia.",
 "cita": [
  {
   "donde": "Revisión NEJM de manguito rotador, Biológicos",
   "texto": "their use is not currently recommended"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no tiene respaldo.",
  "No: no la reemplaza.",
  "Correcta: sin evidencia suficiente.",
  "No: no es requisito."
 ]
},
{
 "id": "ort-c61",
 "tipo": "datos",
 "topic": "Ortopedia · Manguito rotador: quién se beneficia de cirugía",
 "difficulty": "avanzada",
 "src": "nejm_rotador24",
 "vignette": "En roturas degenerativas que no mejoran, ¿qué perfil se asocia en estudios observacionales a <span class='hy'>mejor resultado quirúrgico</span>?",
 "options": [
  "Mayor edad y rotura grande",
  "Más joven y rotura pequeña",
  "Infiltración grasa avanzada",
  "Alto temor al movimiento"
 ],
 "correct": 1,
 "whyCorrect": "La cirugía se asocia a mejor función y menos dolor en pacientes más jóvenes, con roturas pequeñas y bajo temor y evitación.",
 "pearl": "La infiltración grasa se asocia a peores resultados.",
 "trap": "Reservar la cirugía para las roturas más grandes y antiguas.",
 "cita": [
  {
   "donde": "Revisión NEJM de manguito rotador, Pronóstico",
   "texto": "function and reduced pain in patients who are younger"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es el peor perfil.",
  "Correcta: es el grupo favorable.",
  "No: empeora el pronóstico.",
  "No: empeora el pronóstico."
 ]
},
{
 "id": "ort-c62",
 "tipo": "diagnostico",
 "topic": "Traumatología · Dolor femororrotuliano: diagnóstico",
 "difficulty": "basica",
 "src": "jama_rodilla23",
 "vignette": "Corredora de 22 años con dolor <span class='hy'>alrededor y detrás de la rótula</span> que aparece al hacer sentadillas y subir escaleras, sin trauma, derrame ni bloqueo. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Rotura degenerativa del menisco medial",
  "Dolor femororrotuliano",
  "Artrosis tibiofemoral incipiente",
  "Lesión crónica del ligamento cruzado anterior"
 ],
 "correct": 1,
 "whyCorrect": "El dolor femororrotuliano es típico de menores de 40 años físicamente activos; el dolor anterior al hacer sentadilla es muy sensible para el diagnóstico.",
 "pearl": "La sentadilla reproduce el dolor con 91 % de sensibilidad y 50 % de especificidad.",
 "trap": "Buscar una lesión meniscal en todo dolor de rodilla del deportista.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Resumen",
   "texto": "Patellofemoral pain typically affects people younger than 40 years who are physically active"
  },
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Resumen",
   "texto": "The presence of anterior knee pain during a squat is approximately 91% sensitive and 50% specific for patellofemoral pain."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es de mayores de 40 y duele en la interlínea.",
  "Correcta: edad, actividad y dolor con la sentadilla.",
  "No: la edad y el patrón no corresponden.",
  "No: daría inestabilidad tras un trauma."
 ]
},
{
 "id": "ort-c63",
 "tipo": "conducta",
 "topic": "Traumatología · Dolor femororrotuliano: primera línea",
 "difficulty": "residencia",
 "src": "jama_rodilla23",
 "vignette": "Hombre de 27 años con diagnóstico clínico de <span class='hy'>dolor femororrotuliano</span> desde hace tres meses. ¿Cuál es el manejo inicial recomendado?",
 "options": [
  "Infiltración de ácido hialurónico en la rodilla",
  "Inmovilización con férula durante seis semanas",
  "Ejercicios de cadera y rodilla, con ortesis o vendaje",
  "Artroscopia para regularizar el cartílago rotuliano"
 ],
 "correct": 2,
 "whyCorrect": "Se recomiendan ejercicios de fortalecimiento de cadera y rodilla combinados con ortesis plantares o vendaje rotuliano; no hay indicación de cirugía.",
 "pearl": "La ortesis y el vendaje son complementos del ejercicio.",
 "trap": "Saltar a la infiltración o a la cirugía antes de la rehabilitación.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Resumen",
   "texto": "For patellofemoral pain, hip and knee strengthening exercises in combination with foot orthoses or patellar taping are recommended, with no indication for surgery."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no ha mostrado diferencias clínicas relevantes.",
  "No: la inmovilización debilita el cuádriceps.",
  "Correcta: es la primera línea.",
  "No: la cirugía no está indicada."
 ]
},
{
 "id": "ort-c64",
 "tipo": "conducta",
 "topic": "Traumatología · Dolor femororrotuliano: falta de respuesta",
 "difficulty": "dificil",
 "src": "jama_rodilla23",
 "vignette": "Mujer de 31 años con dolor femororrotuliano persistente tras un programa de ejercicio poco constante. Pide que la operen. ¿Qué le responde?",
 "options": [
  "La artroscopia está indicada si el dolor supera tres meses",
  "La cirugía generalmente no está indicada en este cuadro",
  "La artroplastia femororrotuliana es el paso que sigue",
  "La meniscectomía parcial suele resolver estos casos"
 ],
 "correct": 1,
 "whyCorrect": "La remisión a cirugía (artroscopia o artroplastia femororrotuliana) en general no está indicada por falta de ensayos que muestren beneficio.",
 "pearl": "El dolor femororrotuliano no siempre se resuelve solo: conviene insistir en rehabilitación.",
 "trap": "Creer que la persistencia del dolor obliga a operar.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Dolor femororrotuliano, tratamiento",
   "texto": "Referral for surgery (eg, arthroscopy to remove damaged structures, patello- femoral arthroplasty) is generally not indicated for PFP"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el tiempo de dolor no crea la indicación.",
  "Correcta: no hay beneficio demostrado.",
  "No: no está indicada en este cuadro.",
  "No: el problema no es meniscal."
 ]
},
{
 "id": "ort-c65",
 "tipo": "datos",
 "topic": "Traumatología · Dolor femororrotuliano: vendaje rotuliano",
 "difficulty": "dificil",
 "src": "jama_rodilla23",
 "vignette": "Sobre el <span class='hy'>vendaje rotuliano</span> en el dolor femororrotuliano, ¿qué afirmación es correcta?",
 "options": [
  "Usado solo, iguala al programa de ejercicio",
  "Empeora el dolor cuando se suma al ejercicio",
  "Reemplaza a las ortesis plantares y al ejercicio",
  "Ayuda cuando se combina con ejercicio, no solo"
 ],
 "correct": 3,
 "whyCorrect": "El vendaje mejora el dolor cuando se combina con ejercicio; aislado no se asoció con mejoría.",
 "pearl": "La técnica de McConnell es la más usada.",
 "trap": "Prescribir solo el vendaje y omitir el ejercicio.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Dolor femororrotuliano, vendaje",
   "texto": "taping in isolation was not associated with improved outcomes"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aislado no mostró mejoría.",
  "No: combinado se asoció con mejoría.",
  "No: ninguno reemplaza al ejercicio.",
  "Correcta: es un complemento del ejercicio."
 ]
},
{
 "id": "ort-c66",
 "tipo": "datos",
 "topic": "Traumatología · Rotura meniscal: examen físico",
 "difficulty": "residencia",
 "src": "jama_rodilla23",
 "vignette": "Ante la sospecha de <span class='hy'>rotura de menisco</span>, ¿qué maniobra tiene mayor sensibilidad de forma aislada?",
 "options": [
  "Dolor a la palpación de la interlínea",
  "Prueba de McMurray",
  "Sentadilla en una pierna",
  "Percepción de chasquidos por el paciente"
 ],
 "correct": 0,
 "whyCorrect": "El dolor en la interlínea articular tiene sensibilidad de 83 %, frente a 61 % de McMurray.",
 "pearl": "Combinar maniobras rinde más que una sola.",
 "trap": "Descartar la rotura porque McMurray es negativo.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Resumen",
   "texto": "joint line tenderness (83% sensitivity; 83% specificity) assist diagnosis of meniscal tears."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la de mayor sensibilidad.",
  "No: su sensibilidad es cercana a 61 %.",
  "No: orienta a dolor femororrotuliano.",
  "No: los síntomas mecánicos son poco precisos."
 ]
},
{
 "id": "ort-c67",
 "tipo": "conducta",
 "topic": "Traumatología · Menisco degenerativo con síntomas mecánicos",
 "difficulty": "residencia",
 "src": "jama_rodilla23",
 "vignette": "Hombre de 56 años con dolor en la interlínea medial, chasquidos y <span class='hy'>sensación de trabado intermitente</span>, sin rodilla bloqueada. La resonancia muestra una rotura degenerativa. ¿Qué indica?",
 "options": [
  "Meniscectomía parcial artroscópica pronta",
  "Lavado artroscópico con desbridamiento",
  "Sutura del menisco por vía artroscópica",
  "Terapia con ejercicio como primera línea"
 ],
 "correct": 3,
 "whyCorrect": "En la rotura degenerativa el ejercicio es la primera línea y la cirugía no está indicada ni siquiera con síntomas mecánicos como chasquido o trabado.",
 "pearl": "La meniscectomía no superó a la cirugía simulada.",
 "trap": "Tomar el chasquido o el trabado como indicación automática de artroscopia.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Resumen",
   "texto": "For degenerative meniscal tears, exercise therapy is first-line treatment"
  },
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Resumen",
   "texto": "indicated even in the presence of mechanical symptoms (eg, locking, catching)."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aporta poco frente al ejercicio.",
  "No: no tiene beneficio en este contexto.",
  "No: la sutura es para roturas traumáticas periféricas.",
  "Correcta: es la primera línea."
 ]
},
{
 "id": "ort-c68",
 "tipo": "conducta",
 "topic": "Traumatología · Rodilla bloqueada tras trauma",
 "difficulty": "basica",
 "src": "jama_rodilla23",
 "vignette": "Futbolista de 24 años que tras un giro queda con la rodilla <span class='hy'>bloqueada</span> y con derrame. ¿Qué conducta corresponde?",
 "options": [
  "Remitir a ortopedia para valorar cirugía",
  "Fisioterapia durante tres meses y control",
  "Infiltrar corticoide y permitir el apoyo",
  "Radiografía normal permite dar de alta"
 ],
 "correct": 0,
 "whyCorrect": "Una rodilla traumática con bloqueo agudo o inestable que cede debe remitirse al ortopedista.",
 "pearl": "El bloqueo sugiere una rotura desplazada en asa de balde.",
 "trap": "Aplicar a una rodilla bloqueada el manejo conservador de la rotura estable.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Recuadro de preguntas",
   "texto": "Patients with a history of knee trauma and swelling with an acutely obstructed (locked) knee or unstable knee that gives way should be referred to an orthopedic surgeon."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: probable rotura desplazada.",
  "No: es para roturas sin bloqueo.",
  "No: no libera el bloqueo mecánico.",
  "No: la radiografía no muestra el menisco."
 ]
},
{
 "id": "ort-c69",
 "tipo": "datos",
 "topic": "Traumatología · Rotura meniscal asintomática en resonancia",
 "difficulty": "residencia",
 "src": "jama_rodilla23",
 "vignette": "A un adulto de 50 años sin dolor ni lesión previa le encuentran una <span class='hy'>rotura meniscal en una resonancia</span>. ¿Cómo se interpreta?",
 "options": [
  "Es un hallazgo frecuente que puede ser incidental",
  "Indica artroscopia para evitar que progrese",
  "Es muy rara sin trauma y obliga a repetirla",
  "Explica cualquier dolor que aparezca después"
 ],
 "correct": 0,
 "whyCorrect": "Las roturas meniscales incidentales son frecuentes: cerca de 19 % de los adultos de 40 años o más sin dolor la tienen en la resonancia.",
 "pearl": "La imagen se interpreta a la luz de la clínica.",
 "trap": "Operar la imagen y no al paciente.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Diagnóstico por imagen",
   "texto": "However, incidental meniscal tears on imaging are also com- mon."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: la clínica manda.",
  "No: sin síntomas no se opera.",
  "No: es frecuente sin trauma.",
  "No: un hallazgo previo no prueba la causa."
 ]
},
{
 "id": "ort-c70",
 "tipo": "conducta",
 "topic": "Traumatología · Menisco: cuándo pedir resonancia",
 "difficulty": "residencia",
 "src": "jama_rodilla23",
 "vignette": "Mujer de 58 años con dolor de interlínea de inicio insidioso, sin trauma, bloqueo ni síntomas generales. ¿Qué hace respecto a la <span class='hy'>resonancia magnética</span>?",
 "options": [
  "Pedirla en la primera consulta a toda persona",
  "Pedirla antes de autorizar la fisioterapia",
  "No pedirla de rutina en la evaluación inicial",
  "Reemplazarla por una tomografía de rodilla"
 ],
 "correct": 2,
 "whyCorrect": "La resonancia sistemática no está indicada en la evaluación inicial, en especial en personas de edad media o mayores, donde las roturas asintomáticas son comunes.",
 "pearl": "Se reserva para síntomas persistentes sin diagnóstico claro o signos de alarma.",
 "trap": "Condicionar la rehabilitación a tener la imagen.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Diagnóstico por imagen",
   "texto": "Systematic use of MRI is not indicated in first-line assessment"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: genera hallazgos incidentales.",
  "No: la fisioterapia no requiere la imagen.",
  "Correcta: el diagnóstico inicial es clínico.",
  "No: la tomografía no es el estudio de menisco."
 ]
},
{
 "id": "ort-c71",
 "tipo": "conducta",
 "topic": "Traumatología · Reparación meniscal: cuándo",
 "difficulty": "dificil",
 "src": "jama_rodilla23",
 "vignette": "Deportista de 21 años con rotura traumática <span class='hy'>en la zona periférica</span> de un menisco por lo demás sano, que irá a artroscopia. ¿Qué procedimiento es una opción?",
 "options": [
  "Meniscectomía total",
  "Reemplazo parcial de rodilla",
  "Sutura o reparación meniscal",
  "Meniscectomía de toda la zona vascular"
 ],
 "correct": 2,
 "whyCorrect": "La reparación es una opción en roturas traumáticas que comprometen el tejido periférico vascularizado de un menisco sano.",
 "pearl": "Preservar menisco protege el cartílago a largo plazo.",
 "trap": "Resecar un menisco que podía repararse.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Tratamiento de roturas traumáticas",
   "texto": "Meniscal repair is an arthroscopic option for traumatic tears"
  },
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Tratamiento de roturas traumáticas",
   "texto": "when the tear involves the peripheral vascularized tissue"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: acelera la artrosis.",
  "No: no hay artrosis que lo justifique.",
  "Correcta: la periferia vascularizada puede cicatrizar.",
  "No: sacrifica el tejido que mejor cicatriza."
 ]
},
{
 "id": "ort-c72",
 "tipo": "datos",
 "topic": "Traumatología · Meniscectomía parcial: riesgo a largo plazo",
 "difficulty": "dificil",
 "src": "jama_rodilla23",
 "vignette": "Frente al manejo no quirúrgico de la rotura meniscal, ¿qué desenlace a largo plazo se ha asociado con la <span class='hy'>meniscectomía parcial</span>?",
 "options": [
  "Menor riesgo de desarrollar artrosis de rodilla",
  "Mayor probabilidad de requerir artroplastia",
  "Mayor retorno al deporte que con rehabilitación",
  "Desaparición del dolor de forma permanente"
 ],
 "correct": 1,
 "whyCorrect": "En una gran base de datos, quienes recibieron meniscectomía parcial requirieron con más frecuencia artroplastia de rodilla (11,4 % frente a 9,5 %).",
 "pearl": "Por eso se prefiere preservar el menisco cuando es posible.",
 "trap": "Pensar que quitar el fragmento protege la articulación.",
 "cita": [
  {
   "donde": "Evaluación y tratamiento del dolor de rodilla (JAMA, 2023), Pronóstico",
   "texto": "undergoing partial meniscectomy demon- strated a greater propensity to"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se asocia con más artrosis, no menos.",
  "Correcta: es un dato observacional.",
  "No: los ensayos no mostraron diferencia.",
  "No: no lo garantiza."
 ]
},
{
 "id": "ort-c73",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Ortopedia · Túnel del carpo: diagnóstico",
 "difficulty": "residencia",
 "src": "aaos_stc24",
 "vignette": "Mujer de 45 años con <span class='hy'>parestesias nocturnas en los tres primeros dedos</span> y examen característico, sin atrofia. ¿Qué necesitas para diagnosticar?",
 "options": [
  "Electrodiagnóstico antes de rotular el cuadro",
  "Ecografía del nervio mediano a todo paciente",
  "La clínica, apoyada en una escala validada",
  "Resonancia de muñeca y columna cervical"
 ],
 "correct": 2,
 "whyCorrect": "Es un diagnóstico clínico; en la presentación típica se apoyan herramientas validadas como CTS-6, sin usar de rutina ecografía ni electrodiagnóstico, que se reservan para la duda o la posible recurrencia.",
 "pearl": "Presentación típica: diagnóstico clínico.",
 "trap": "Exigir electromiografía a todo paciente.",
 "cita": [
  {
   "donde": "AAOS, síndrome del túnel del carpo, síntesis (resumen), clínico",
   "texto": "without routine reliance on ultrasonography or electrodiagnostic testing, which may be reserved for diagnostic uncertainty or potentially recurrent cases."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se reserva para la duda diagnóstica.",
  "No: no se usa de rutina.",
  "Correcta: es lo recomendado.",
  "No: no aporta en el cuadro típico."
 ]
},
{
 "id": "ort-c74",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Ortopedia · Túnel del carpo: infiltración",
 "difficulty": "dificil",
 "src": "aaos_stc24",
 "vignette": "Paciente con síntomas leves pregunta qué puede esperar de una <span class='hy'>infiltración de corticoide</span> en el carpo.",
 "options": [
  "Curación definitiva en la mayoría de los casos",
  "Alivio corto sin cambiar el curso",
  "Ningún beneficio frente al placebo a corto plazo",
  "Alivio solo si se repite de forma mensual"
 ],
 "correct": 1,
 "whyCorrect": "La infiltración con corticoide muestra beneficio a corto plazo, pero no modifica el curso de la enfermedad a largo plazo.",
 "pearl": "Infiltrar alivia, no cura.",
 "trap": "Prometer resolución con una inyección.",
 "cita": [
  {
   "donde": "AAOS, síndrome del túnel del carpo, síntesis (resumen), infiltración",
   "texto": "corticosteroid injection demonstrates short-term benefit but does not alter the long-term disease course."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el efecto es transitorio.",
  "Correcta: es lo que muestra la evidencia.",
  "No: sí alivia a corto plazo.",
  "No: no hay tal esquema."
 ]
},
{
 "id": "ort-c75",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Ortopedia · Túnel del carpo: intervenciones sin beneficio",
 "difficulty": "dificil",
 "src": "aaos_stc24",
 "vignette": "Albañil con adormecimiento leve de la mano pide que le 'pongan algo' para aguantar <span class='hy'>las próximas semanas de obra</span>. ¿Qué medida tiene beneficio demostrado?",
 "options": [
  "Ultrasonido terapéutico",
  "Antiinflamatorios orales",
  "Plasma rico en plaquetas",
  "Infiltración con corticoide"
 ],
 "correct": 3,
 "whyCorrect": "El ultrasonido terapéutico, los corticoides orales, los antiinflamatorios y el plasma rico en plaquetas carecen de evidencia de beneficio; la infiltración con corticoide sí da alivio corto.",
 "pearl": "AINE, ultrasonido y plasma no sirven en el túnel del carpo.",
 "trap": "Recetar antiinflamatorios por reflejo.",
 "cita": [
  {
   "donde": "AAOS, síndrome del túnel del carpo, síntesis (resumen), sin evidencia",
   "texto": "therapeutic ultrasound, oral corticosteroids, nonsteroidal anti-inflammatory drugs, and platelet-rich plasma injections, lack evidence of clinical benefit and thus are not recommended."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no está recomendado.",
  "No: no están recomendados.",
  "No: no está recomendado.",
  "Correcta: tiene beneficio a corto plazo."
 ]
},
{
 "id": "ort-c76",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Ortopedia · Túnel del carpo: indicación de cirugía",
 "difficulty": "basica",
 "src": "aaos_stc24",
 "vignette": "Hombre de 58 años con túnel del carpo y <span class='hy'>atrofia de la eminencia tenar</span>. ¿Cuál es la mejor conducta?",
 "options": [
  "Liberación quirúrgica del carpo",
  "Férula nocturna por un año",
  "Infiltraciones repetidas",
  "Antiinflamatorios y control"
 ],
 "correct": 0,
 "whyCorrect": "La liberación del túnel carpiano, abierta o endoscópica, se indica con síntomas moderados a graves, atrofia tenar o falla del manejo conservador.",
 "pearl": "Atrofia tenar: a cirugía.",
 "trap": "Prolongar el manejo conservador con daño axonal.",
 "cita": [
  {
   "donde": "AAOS, síndrome del túnel del carpo, síntesis (resumen), cirugía",
   "texto": "when pursued for moderate to severe symptoms, thenar atrophy, or failure of nonoperative management, may be performed via open or endoscopic release."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: la atrofia indica cirugía.",
  "No: demora con daño ya establecido.",
  "No: no cambian el curso.",
  "No: carecen de beneficio."
 ]
},
{
 "id": "ort-c77",
 "tipo": "conducta",
 "topic": "Traumatología · Luxación de rodilla: inestabilidad que persiste tras reducir",
 "difficulty": "residencia",
 "src": "efort_mlk26",
 "vignette": "Hombre con luxación cerrada de rodilla reducida, índice tobillo-brazo normal y piel sana. En la férula la rodilla <span class='hy'>vuelve a subluxarse</span>. ¿Cómo la estabilizas?",
 "options": [
  "Fijador externo transarticular",
  "Yeso inguinopédico cerrado bien moldeado",
  "Reconstrucción de ambos cruzados en la primera semana",
  "Ortesis articulada bloqueada en extensión"
 ],
 "correct": 0,
 "whyCorrect": "La fijación externa que cruza la rodilla está indicada ante lesión vascular, luxación abierta o con fractura, compromiso de tejidos blandos o inestabilidad persistente.",
 "pearl": "Rodilla que no se mantiene reducida: fijador externo transarticular.",
 "trap": "Insistir con inmovilización externa que no controla la articulación.",
 "cita": [
  {
   "donde": "Revisión EFORT de rodilla multiligamentaria (2026), indicaciones",
   "texto": "Knee-spanning external fixation is indicated in vascular injury, open or fracture-dislocations, soft-tissue compromise, or persistent instability"
  },
  {
   "donde": "EFORT Open Rev 2026, fijación externa",
   "texto": "Modern staged protocols typically employ immediate KSEF placement, followed by delayed definitive ligament reconstruction once soft-tissue swelling has resolved"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: mantiene la reducción.",
  "No: la indicación ante inestabilidad persistente es el fijador externo.",
  "No: la reconstrucción se hace por etapas, tras estabilizar.",
  "No: ante inestabilidad persistente se indica el fijador externo."
 ]
},
{
 "id": "ort-c78",
 "tipo": "datos",
 "topic": "Traumatología · Luxación de rodilla: complicación más frecuente",
 "difficulty": "basica",
 "src": "efort_mlk26",
 "vignette": "A un paciente que se recuperará de una reconstrucción por lesión multiligamentaria de rodilla le explicas los riesgos. ¿Cuál es la <span class='hy'>complicación posoperatoria más frecuente</span>?",
 "options": [
  "Artrofibrosis",
  "Falla del injerto",
  "Infección profunda",
  "Lesión del nervio peroneo"
 ],
 "correct": 0,
 "whyCorrect": "La artrofibrosis es la complicación posoperatoria más frecuente, con tasas de 8 a 20 %.",
 "pearl": "Rodilla multiligamentaria: la rigidez es la complicación posoperatoria más común.",
 "trap": "Pensar primero en infección.",
 "cita": [
  {
   "donde": "EFORT Open Rev 2026, lesión multiligamentaria de rodilla, Complications",
   "texto": "Infection rates remain relatively low at approximately 1–2%"
  },
  {
   "donde": "EFORT Open Rev 2026, lesión multiligamentaria de rodilla, Neurological evaluation in knee dislocation",
   "texto": "Peroneal nerve injury is typically traction-related and is associated with lateral-sided ligament injuries, especially LCL and PLC disruption."
  },
  {
   "donde": "EFORT Open Rev 2026, complicaciones",
   "texto": "Arthrofibrosis is the most frequently reported complication, with rates ranging from 8 to 20%"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: es la más frecuente, de 8 a 20 %.",
  "No: la más frecuente es la artrofibrosis.",
  "No: su frecuencia es baja, cerca del 1 al 2 %.",
  "No: suele producirse por tracción en el trauma inicial."
 ]
},
{
 "id": "ort-c79",
 "tipo": "datos",
 "topic": "Traumatología · Luxación de rodilla: momento de la reconstrucción",
 "difficulty": "dificil",
 "src": "efort_mlk26",
 "vignette": "Un paciente pregunta si conviene reconstruir los ligamentos <span class='hy'>cuanto antes</span> tras su luxación de rodilla. ¿Qué le respondes sobre operar temprano frente a diferido?",
 "options": [
  "Función similar y más rigidez",
  "Mejor función y más rigidez",
  "Mejor función y menos rigidez",
  "Función similar y menos rigidez"
 ],
 "correct": 0,
 "whyCorrect": "La evidencia actual no muestra superioridad clara de la reconstrucción temprana sobre la diferida, y la cirugía temprana aumenta el riesgo de rigidez; suele hacerse entre 3 y 6 semanas.",
 "pearl": "Temprano no es claramente mejor y aumenta la rigidez.",
 "trap": "Asumir que toda rotura ligamentaria mejora operada de inmediato.",
 "cita": [
  {
   "donde": "Revisión EFORT de rodilla multiligamentaria (2026), comparación",
   "texto": "Current evidence shows no clear superiority of early versus delayed reconstruction in functional outcomes, although early surgery increases stiffness risk"
  },
  {
   "donde": "Revisión EFORT de rodilla multiligamentaria (2026), plazo",
   "texto": "with reconstruction commonly performed later at 3-6 weeks"
  },
  {
   "donde": "Revisión EFORT de rodilla multiligamentaria (2026), rigidez",
   "texto": "early surgical intervention (<3 weeks) has been associated with more than double the odds of postoperative stiffness compared with delayed surgery (≥3 weeks; OR 2.18)"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: sin superioridad funcional clara y con más rigidez.",
  "No: no se ha demostrado superioridad funcional clara.",
  "No: la cirugía temprana aumenta la rigidez.",
  "No: la rigidez es mayor con la cirugía temprana."
 ]
},
{
 "id": "ort-c80",
 "tipo": "conducta",
 "topic": "Traumatología · Luxación de rodilla: lesión de alto grado de la esquina posterolateral",
 "difficulty": "avanzada",
 "src": "efort_mlk26",
 "vignette": "Paciente con luxación de rodilla y lesión de <span class='hy'>alto grado de la esquina posterolateral</span>. Al planear la cirugía diferida, ¿qué manejo prefieres para esa estructura?",
 "options": [
  "Reconstrucción anatómica con injerto",
  "Fijador externo hasta que cicatrice la esquina",
  "Reparación del colateral peroneo y del poplíteo",
  "Ortesis articulada de rodilla"
 ],
 "correct": 0,
 "whyCorrect": "Para las lesiones de alto grado de la esquina posterolateral y del colateral medial se prefiere la reconstrucción anatómica a la reparación, por menos fallas y complicaciones.",
 "pearl": "Esquina posterolateral de alto grado: reconstruir, no solo reparar.",
 "trap": "Suturar una estructura que falla con frecuencia al repararla.",
 "cita": [
  {
   "donde": "Revisión EFORT de rodilla multiligamentaria (2026), técnica",
   "texto": "Anatomic reconstruction is generally favored over repair for high-grade PLC and MCL injuries due to lower failure and complication rates"
  },
  {
   "donde": "EFORT Open Rev 2026, lesión multiligamentaria de rodilla, Posterolateral corner",
   "texto": "Notably, repair of the fibular collateral ligament and popliteus complex – often combined with staged cruciate reconstruction – was associated with a markedly higher failure rate of 38%, whereas hybrid or anatomic reconstruction techniques demonstrated failure rates closer to 9%."
  },
  {
   "donde": "Revisión EFORT de rodilla multiligamentaria (2026), Medial collateral ligament and posteromedial corner",
   "texto": "Isolated MCL injuries can frequently be managed nonoperatively in a hinged knee brace"
  },
  {
   "donde": "EFORT Open Rev 2026, fijación externa",
   "texto": "Contemporary evidence supports the selective use of knee-spanning external fixation (KSEF) as a temporizing strategy"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: falla menos que la reparación.",
  "No: el fijador externo es una medida temporal.",
  "No: esa reparación tuvo una falla marcadamente mayor.",
  "No: ese manejo se describe para el colateral medial aislado."
 ]
},
{
 "id": "ort-c81",
 "tipo": "conducta",
 "topic": "Traumatología · Reglas de Ottawa: tobillo con indicación de radiografía",
 "difficulty": "basica",
 "src": "cur_msk26",
 "vignette": "Hombre de 29 años con inversión del tobillo hace 2 horas. Tiene dolor maleolar y <span class='hy'>dolor a la palpación en la punta del maléolo lateral</span>. Camina cojeando. ¿Qué haces?",
 "options": [
  "Pedir resonancia magnética urgente",
  "Dar alta con vendaje sin imagen",
  "Pedir radiografía de tobillo",
  "Pedir tomografía computarizada"
 ],
 "correct": 2,
 "whyCorrect": "Con dolor en la zona maleolar más dolor en el borde posterior o la punta de un maléolo, está indicada la radiografía aunque el paciente camine.",
 "pearl": "Ottawa tobillo: dolor óseo maleolar o no dar cuatro pasos.",
 "trap": "Creer que caminar descarta la fractura.",
 "cita": [
  {
   "donde": "Rossie D. Cureus 2026: regla de tobillo",
   "texto": "Ankle radiographs are indicated when there is pain in the malleolar zone plus either tenderness at the posterior edge or tip of either malleolus, or inability to bear weight for four steps"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el primer estudio.",
  "No: hay dolor óseo en el maléolo.",
  "Correcta: cumple un criterio óseo de la regla.",
  "No: se reserva si la radiografía no aclara."
 ]
},
{
 "id": "ort-c82",
 "tipo": "conducta",
 "topic": "Traumatología · Reglas de Ottawa: tobillo sin criterios",
 "difficulty": "residencia",
 "src": "cur_msk26",
 "vignette": "Mujer de 24 años con esguince en inversión. Dolor maleolar, sin dolor en bordes ni puntas óseas; duele por delante del maléolo lateral. <span class='hy'>Dio cuatro pasos al caer y los da en urgencias</span>. ¿Qué haces?",
 "options": [
  "Inmovilizar con yeso y citar a ortopedia",
  "Pedir radiografía de tobillo en tres planos",
  "Pedir radiografía de pie y de tobillo",
  "Manejar como esguince sin radiografía"
 ],
 "correct": 3,
 "whyCorrect": "Sin dolor óseo en los maléolos y con capacidad de dar cuatro pasos, la regla no indica radiografía y ayuda a evitar imágenes innecesarias.",
 "pearl": "Sin criterios de Ottawa no hace falta radiografía.",
 "trap": "Pedir radiografía a todo tobillo doloroso.",
 "cita": [
  {
   "donde": "Rossie D. Cureus 2026: regla de tobillo",
   "texto": "Ankle radiographs are indicated when there is pain in the malleolar zone plus either tenderness at the posterior edge or tip of either malleolus, or inability to bear weight for four steps"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es excesivo para un esguince sin criterios.",
  "No: no hay criterios óseos.",
  "No: tampoco hay dolor en el mediopié.",
  "Correcta: no cumple ningún criterio."
 ]
},
{
 "id": "ort-c83",
 "tipo": "diagnostico",
 "topic": "Traumatología · Reglas de Ottawa: pie",
 "difficulty": "dificil",
 "src": "cur_msk26",
 "vignette": "Futbolista con torsión del pie. Refiere dolor en el mediopié. Los maléolos no duelen. ¿Qué hallazgo <span class='hy'>indica radiografía del pie</span>?",
 "options": [
  "Dolor delante del maléolo lateral",
  "Dolor en la base del quinto metatarsiano",
  "Edema difuso en el dorso del pie",
  "Dolor en la punta del maléolo medial"
 ],
 "correct": 1,
 "whyCorrect": "La radiografía de pie se indica con dolor en el mediopié más dolor en la base del quinto metatarsiano o en el navicular, o incapacidad para cargar.",
 "pearl": "Ottawa pie: base del quinto metatarsiano y navicular.",
 "trap": "Aplicar los puntos del tobillo al mediopié.",
 "cita": [
  {
   "donde": "Rossie D. Cureus 2026: regla de pie",
   "texto": "Foot radiographs are indicated when there is pain in the midfoot zone plus tenderness at the base of the fifth metatarsal or the navicular"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es el sitio ligamentario del esguince.",
  "Correcta: es un punto de la regla del pie.",
  "No: el edema no es criterio de la regla.",
  "No: es criterio de radiografía de tobillo."
 ]
},
{
 "id": "ort-c84",
 "tipo": "conducta",
 "topic": "Traumatología · Reglas de Ottawa: rodilla",
 "difficulty": "dificil",
 "src": "cur_msk26",
 "vignette": "Mujer de 61 años que se golpeó la rodilla al caer. Flexiona más de 90 grados, carga el peso y <span class='hy'>no tiene dolor en rótula ni peroné</span>. ¿Qué decides?",
 "options": [
  "Pedir resonancia para descartar fractura",
  "Dar alta sin imagen por carga conservada",
  "Pedir radiografía de rodilla por la edad",
  "Puncionar la rodilla antes de decidir"
 ],
 "correct": 2,
 "whyCorrect": "La regla de rodilla indica radiografía si hay cualquiera de estos: edad de 55 años o más, dolor aislado en la rótula, dolor en la cabeza del peroné, no flexionar a 90 grados o no dar cuatro pasos.",
 "pearl": "Ottawa rodilla: 55 años o más ya basta.",
 "trap": "Ignorar la edad como criterio independiente.",
 "cita": [
  {
   "donde": "Rossie D. Cureus 2026: regla de rodilla",
   "texto": "Knee radiographs are recommended in patients with acute knee injury if any of the following are present: age 55 years or older"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la radiografía es el primer estudio.",
  "No: cumple el criterio de edad.",
  "Correcta: la edad por sí sola la indica.",
  "No: no hay indicación para puncionar."
 ]
},
{
 "id": "ort-c85",
 "tipo": "diagnostico",
 "topic": "Traumatología · Lesión de Lisfranc: sospecha clínica",
 "difficulty": "residencia",
 "src": "cur_msk26",
 "vignette": "Hombre de 35 años con dolor en el mediopié tras pisar mal con el pie en punta. No puede cargar y aparece <span class='hy'>equimosis en el arco plantar</span>. ¿Qué lesión sospechas?",
 "options": [
  "Rotura del tendón de Aquiles",
  "Esguince lateral del tobillo",
  "Fractura de la base del quinto",
  "Lesión del complejo de Lisfranc"
 ],
 "correct": 3,
 "whyCorrect": "La equimosis plantar en el arco es muy específica de lesión de Lisfranc, junto con dolor tarsometatarsiano e incapacidad de cargar desproporcionada.",
 "pearl": "Equimosis plantar en el arco: Lisfranc.",
 "trap": "Rotularlo como esguince simple.",
 "cita": [
  {
   "donde": "Rossie D. Cureus 2026: equimosis",
   "texto": "The most characteristic clinical finding is plantar ecchymosis at the arch of the foot, which is highly specific for Lisfranc injury when present"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: afecta la parte posterior y la flexión plantar.",
  "No: el dolor sería perimaleolar lateral.",
  "No: duele en el borde lateral, sin equimosis del arco.",
  "Correcta: es el hallazgo característico."
 ]
},
{
 "id": "ort-c86",
 "tipo": "diagnostico",
 "topic": "Traumatología · Lesión de Lisfranc: proyección útil",
 "difficulty": "avanzada",
 "src": "cur_msk26",
 "vignette": "Paciente con sospecha de lesión de Lisfranc y <span class='hy'>radiografías sin apoyo de apariencia normal</span>. Tolera algo de carga. ¿Qué pides?",
 "options": [
  "Alta con analgesia y control si persiste",
  "Radiografía del pie con carga de peso",
  "Ecografía del tendón de Aquiles",
  "Radiografía de tobillo en tres planos"
 ],
 "correct": 1,
 "whyCorrect": "Las radiografías sin carga pueden parecer normales; la proyección anteroposterior con apoyo es el estudio estándar y una diástasis mayor de 2 mm entre las bases del primer y segundo metatarsianos es diagnóstica.",
 "pearl": "Lisfranc: radiografía con carga; más de 2 mm es diagnóstico.",
 "trap": "Confiar en una radiografía sin apoyo normal.",
 "cita": [
  {
   "donde": "Rossie D. Cureus 2026: carga",
   "texto": "Standard NWB radiographs may appear normal; weight-bearing AP views of the foot are the standard diagnostic study when the patient can tolerate them"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se puede perder una lesión inestable.",
  "Correcta: la carga revela la inestabilidad.",
  "No: estudia otra estructura.",
  "No: no muestra las articulaciones tarsometatarsianas."
 ]
},
{
 "id": "ort-c87",
 "tipo": "diagnostico",
 "topic": "Traumatología · Fascitis plantar: diagnóstico clínico",
 "difficulty": "basica",
 "src": "jmu_fp23",
 "vignette": "Mujer de 45 años con dolor en el talón medial, <span class='hy'>peor con los primeros pasos de la mañana</span>, que mejora al caminar. Duele al palpar el tubérculo medial del calcáneo. ¿Diagnóstico?",
 "options": [
  "Fractura por estrés del calcáneo",
  "Síndrome del túnel tarsiano",
  "Fascitis plantar",
  "Tendinopatía de Aquiles"
 ],
 "correct": 2,
 "whyCorrect": "El cuadro típico es dolor inferior y medial del talón, peor con los primeros pasos al levantarse, con sensibilidad en el tubérculo medial del calcáneo.",
 "pearl": "Dolor al primer paso de la mañana: fascitis plantar.",
 "trap": "Atribuirlo al espolón calcáneo de la radiografía.",
 "cita": [
  {
   "donde": "Tseng WC, et al. J Med Ultrasound 2023: clínica",
   "texto": "The typical clinical history of PF includes pain at the inferior and medial heel and is worst with the first few steps out of bed in the morning"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el dolor empeora con la actividad.",
  "No: daría síntomas neuropáticos.",
  "Correcta: es la presentación típica.",
  "No: duele en la parte posterior del talón."
 ]
},
{
 "id": "ort-c88",
 "tipo": "conducta",
 "topic": "Ortopedia · Artritis séptica: aspirar antes del antibiótico",
 "difficulty": "residencia",
 "src": "sanjo23",
 "vignette": "Hombre de 60 años con rodilla caliente, roja y con derrame desde ayer. Tiene 37,9 °C y está <span class='hy'>hemodinámicamente estable</span>. ¿Cuál es el paso siguiente?",
 "options": [
  "Iniciar antiinflamatorio y reevaluar según la proteína C reactiva",
  "Iniciar antibiótico empírico y aspirar si no mejora en 48 horas",
  "Pedir resonancia magnética antes de cualquier otra intervención",
  "Aspirar la articulación y tomar hemocultivos antes del antibiótico"
 ],
 "correct": 3,
 "whyCorrect": "En el paciente sin sepsis, el antibiótico se inicia después de aspirar líquido sinovial y tomar hemocultivos, para no falsear los cultivos.",
 "pearl": "Primero la muestra, luego el antibiótico (salvo sepsis).",
 "trap": "Dar antibiótico antes de puncionar y perder el germen.",
 "cita": [
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: secuencia",
   "texto": "We suggest the antibiotic treatment for suspected SANJO should be started after aspiration of synovial fluid for laboratory analysis and obtaining blood cultures"
  },
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: prontitud",
   "texto": "We recommend aspiration of synovial fluid should be performed as quickly as possible when SANJO is suspected"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: ningún examen de sangre confirma ni descarta.",
  "No: el antibiótico previo puede negativizar el cultivo.",
  "No: demora el diagnóstico, que se basa en la punción.",
  "Correcta: preserva el rendimiento de los cultivos."
 ]
},
{
 "id": "ort-c89",
 "tipo": "conducta",
 "topic": "Ortopedia · Artritis séptica: sepsis asociada",
 "difficulty": "basica",
 "src": "sanjo23",
 "vignette": "Mujer con artritis de cadera, <span class='hy'>hipotensión, taquicardia y confusión</span>. La punción requiere guía y aún no está disponible. ¿Qué haces primero?",
 "options": [
  "Esperar la punción guiada para no alterar el cultivo",
  "Iniciar antibiótico empírico sin demora y reanimar",
  "Programar artroscopia electiva al día siguiente",
  "Indicar antiinflamatorio hasta tener el cultivo"
 ],
 "correct": 1,
 "whyCorrect": "Con sepsis o choque séptico el antibiótico empírico se inicia cuanto antes, según el protocolo de sepsis.",
 "pearl": "Sepsis manda: no se retrasa el antibiótico por el cultivo.",
 "trap": "Aplicar la regla de aspirar primero también al paciente séptico.",
 "cita": [
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: sepsis",
   "texto": "In cases with sepsis or septic shock, empirical antibiotic treatment must be started as soon as possible according to institutional sepsis guidelines"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la demora aumenta el riesgo vital.",
  "Correcta: la sepsis obliga a tratar de inmediato.",
  "No: el tratamiento no puede esperar al día siguiente.",
  "No: no trata la infección ni la sepsis."
 ]
},
{
 "id": "ort-c90",
 "tipo": "conducta",
 "topic": "Ortopedia · Artritis séptica: cristales no la descartan",
 "difficulty": "dificil",
 "src": "sanjo23",
 "vignette": "Hombre con gota conocida y monoartritis de tobillo. El líquido muestra <span class='hy'>cristales de urato</span> y 70.000 leucocitos por µL. ¿Qué haces?",
 "options": [
  "Infiltrar corticoide intraarticular y dar de alta",
  "Confirmar crisis de gota y tratar solo con colchicina",
  "Cultivar y manejar como posible artritis séptica",
  "Descartar infección porque los cristales la excluyen"
 ],
 "correct": 2,
 "whyCorrect": "La presencia de cristales no descarta la infección, y un recuento mayor de 50.000 la sugiere.",
 "pearl": "Gota y sepsis articular pueden coexistir.",
 "trap": "Cerrar el diagnóstico al ver cristales.",
 "cita": [
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: cristales",
   "texto": "Gout and pseudogout may also increase levels of white blood cell count in the joint. Nevertheless, the presence of crystals does not rule out SANJO"
  },
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: recuento",
   "texto": "A synovial white blood cell count of > 50 000 cells µL"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el corticoide puede agravar una infección.",
  "No: deja sin tratar una posible infección.",
  "Correcta: hay que descartar infección con cultivo.",
  "No: los cristales no excluyen la infección."
 ]
},
{
 "id": "ort-c91",
 "tipo": "datos",
 "topic": "Ortopedia · Artritis séptica: recuento sugestivo",
 "difficulty": "residencia",
 "src": "sanjo23",
 "vignette": "Al analizar el líquido sinovial de una monoartritis aguda, ¿a partir de qué <span class='hy'>recuento de leucocitos</span> se considera sugestivo de artritis séptica?",
 "options": [
  "Más de 2.000 por µL",
  "Más de 10.000 por µL",
  "Más de 50.000 por µL",
  "Más de 200.000 por µL"
 ],
 "correct": 2,
 "whyCorrect": "Más de 50.000 por µL la sugiere, aunque no basta por sí solo; menos de 25.000 reduce la probabilidad sin excluirla.",
 "pearl": "Más de 50.000 sugiere; menos de 25.000 no excluye.",
 "trap": "Tomar el punto de corte como diagnóstico definitivo.",
 "cita": [
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: alto",
   "texto": "A synovial white blood cell count of > 50 000 cells µL"
  },
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: bajo",
   "texto": "decreases post-test probability, but it cannot exclude SANJO"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es el umbral de líquido inflamatorio inicial.",
  "No: es inespecífico entre causas inflamatorias.",
  "Correcta: es el umbral sugestivo descrito.",
  "No: exigirlo dejaría pasar muchos casos."
 ]
},
{
 "id": "ort-c92",
 "tipo": "conducta",
 "topic": "Ortopedia · Artritis séptica: antibiótico empírico",
 "difficulty": "residencia",
 "src": "sanjo23",
 "vignette": "Adulto sano con artritis séptica de rodilla. El <span class='hy'>Gram no muestra gérmenes</span> y no tiene factores de riesgo para resistentes. ¿Qué esquema empírico eliges?",
 "options": [
  "Ciprofloxacino más clindamicina",
  "Vancomicina más meropenem",
  "Ceftriaxona más metronidazol",
  "Cefazolina más ceftriaxona"
 ],
 "correct": 3,
 "whyCorrect": "Sin riesgo de resistentes y con Gram negativo, se sugiere una penicilina o cefalosporina antiestafilocócica más ceftriaxona, o amoxicilina-clavulánico sola.",
 "pearl": "Cubrir estafilococo y estreptococo, ajustar con el cultivo.",
 "trap": "Usar cobertura de resistentes sin factores de riesgo.",
 "cita": [
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: empírico",
   "texto": "In the absence of risk factors for resistant microorganisms and with negative Gram stain, the authors recommend a combination of semisynthetic penicillin (e.g. cloxacillin, cefazoline) plus ceftriaxone or monotherapy with amoxicillin"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el esquema sugerido.",
  "No: cobertura de resistentes sin indicación.",
  "No: añade anaerobios sin razón.",
  "Correcta: es la combinación sugerida."
 ]
},
{
 "id": "ort-c93",
 "tipo": "datos",
 "topic": "Ortopedia · Artritis séptica: germen en menores de cinco años",
 "difficulty": "residencia",
 "src": "sanjo23",
 "vignette": "Niño de 2 años con artritis séptica de tobillo. Además de Staphylococcus aureus, ¿qué germen debe cubrir el esquema empírico por su <span class='hy'>edad</span>?",
 "options": [
  "Pseudomonas aeruginosa",
  "Kingella kingae",
  "Mycoplasma pneumoniae",
  "Enterococcus faecalis"
 ],
 "correct": 1,
 "whyCorrect": "En menores de cinco años se debe cubrir Kingella kingae.",
 "pearl": "Menor de 5 años: pensar en Kingella.",
 "trap": "Cubrir solo estafilococo sin mirar la edad.",
 "cita": [
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: edad",
   "texto": "Kingella kingae should be covered"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es la cobertura indicada por la edad.",
  "Correcta: es el germen propio de esta edad.",
  "No: no es causa habitual de artritis séptica.",
  "No: no es la cobertura indicada por la edad."
 ]
},
{
 "id": "ort-c94",
 "tipo": "datos",
 "topic": "Ortopedia · Artritis séptica: duración en el niño",
 "difficulty": "dificil",
 "src": "sanjo23",
 "vignette": "Escolar inmunocompetente con artritis séptica diagnosticada temprano y buena respuesta al antibiótico. ¿Cuál es la <span class='hy'>duración total</span> sugerida?",
 "options": [
  "1 semana",
  "2 a 3 semanas",
  "6 a 8 semanas",
  "12 a 16 semanas"
 ],
 "correct": 1,
 "whyCorrect": "En la forma no complicada se dan mínimo 2 a 4 días intravenosos y 2 a 3 semanas en total.",
 "pearl": "No complicada en niños: ciclo corto, 2 a 3 semanas.",
 "trap": "Prolongar el tratamiento como en la osteomielitis complicada.",
 "cita": [
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: total",
   "texto": "The duration of therapy for non-complicated p-SANJO is 2–3 weeks."
  },
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: intravenoso",
   "texto": "The minimum duration of intravenous antibiotic therapy for non-complicated p-SANJO is 2–4 d."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: queda por debajo de la duración sugerida.",
  "Correcta: es la duración sugerida.",
  "No: es más larga de lo necesario.",
  "No: es mucho más larga de lo necesario."
 ]
},
{
 "id": "ort-c95",
 "tipo": "conducta",
 "topic": "Ortopedia · Artritis séptica: origen tuberculoso temprano",
 "difficulty": "dificil",
 "src": "sanjo23",
 "vignette": "Migrante de zona endémica con monoartritis de rodilla de tres meses. Se confirma <span class='hy'>artritis tuberculosa temprana</span>, sin abscesos grandes. ¿Qué indicas?",
 "options": [
  "Lavado artroscópico y cefazolina",
  "Sinovectomía urgente antes de los fármacos",
  "Artroplastia total de rodilla inmediata",
  "Tratamiento antituberculoso sin cirugía"
 ],
 "correct": 3,
 "whyCorrect": "Los casos tempranos se tratan solo con fármacos; la cirugía se evita en la fase activa salvo abscesos grandes, hueso desvitalizado o mala respuesta.",
 "pearl": "TB articular temprana: manejo médico.",
 "trap": "Tratarla como una artritis piógena con lavado urgente.",
 "cita": [
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: temprana",
   "texto": "Early cases of TB arthritis should be treated with medical therapy alone"
  },
  {
   "donde": "Ravn C, et al. (SANJO), J Bone Jt Infect 2023: cirugía",
   "texto": "Surgical intervention should be avoided in the active phase of TB arthritis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no trata la micobacteria.",
  "No: la cirugía se evita en la fase activa.",
  "No: no procede en una infección activa temprana.",
  "Correcta: los casos tempranos se manejan con fármacos."
 ]
},
{
 "id": "ort-c96",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Pie equinovaro: recidiva",
 "difficulty": "residencia",
 "src": "aap_clubfoot22",
 "vignette": "Niño de 2 años tratado con Ponseti con buena corrección inicial, que ahora presenta <span class='hy'>recidiva de la deformidad</span>. ¿Qué debes averiguar primero?",
 "options": [
  "Si usó calzado deportivo de suela rígida",
  "Si caminó después de los doce meses de edad",
  "Cómo se ha usado la férula y si se suspendió antes",
  "Si tiene antecedente familiar de pie plano"
 ],
 "correct": 2,
 "whyCorrect": "La recurrencia es muy alta cuando la fase de férula no se cumple bien o se suspende antes de tiempo; la educación de los padres es clave.",
 "pearl": "Recidiva tras Ponseti: revisar adherencia a la férula.",
 "trap": "Atribuir la recidiva a un fracaso del método sin preguntar por la férula.",
 "cita": [
  {
   "donde": "Cady R, et al. (AAP), Pediatrics 2022, resumen: férula",
   "texto": "There is a very high rate of recurrent deformity when bracing is not done properly or is stopped prematurely."
  },
  {
   "donde": "Cady R, et al. (AAP), Pediatrics 2022, resumen: padres",
   "texto": "An important factor in the ultimate success of the Ponseti method is parental understanding of the bracing phase."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no explica la recurrencia.",
  "No: no es la causa descrita de recidiva.",
  "Correcta: es la causa principal de recidiva.",
  "No: no tiene relación con la recidiva."
 ]
},
{
 "id": "ort-c97",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Perthes: imagen temprana",
 "difficulty": "residencia",
 "src": "ojrd_lcpd22",
 "vignette": "Escolar con dolor en la ingle desde hace 3 semanas. Sospechas necrosis de la cabeza femoral, pero las proyecciones anteroposterior y en rana salieron <span class='hy'>sin alteraciones</span>. ¿Qué estudio sigue?",
 "options": [
  "Ecografía como estudio definitivo",
  "Tomografía computarizada de pelvis",
  "Radiografía de control en un año",
  "Resonancia magnética de cadera"
 ],
 "correct": 3,
 "whyCorrect": "La resonancia puede mostrar alteraciones del fémur proximal antes que la radiografía y permite diagnóstico y tratamiento oportunos.",
 "pearl": "Radiografía normal con sospecha: resonancia.",
 "trap": "Dar el alta con una radiografía inicial normal.",
 "cita": [
  {
   "donde": "Rodríguez-Olivas AO, et al. Orphanet J Rare Dis 2022: resonancia",
   "texto": "MRI may show proximal femoral abnormalities before radiography in the setting of Legg–Calvé–Perthes disease"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no define la necrosis de la cabeza.",
  "No: aporta poco en la fase inicial e irradia.",
  "No: se perdería el momento de actuar.",
  "Correcta: detecta el daño antes que la radiografía."
 ]
},
{
 "id": "ort-c98",
 "tipo": "datos",
 "topic": "Ortopedia infantil · Perthes: clasificación del pilar lateral",
 "difficulty": "dificil",
 "src": "ojrd_lcpd22",
 "vignette": "En la fase de fragmentación, la radiografía muestra que el <span class='hy'>pilar lateral</span> de la epífisis ha perdido más del 50 % de su altura. ¿Qué grupo de Herring es?",
 "options": [
  "Grupo C de Herring",
  "Grupo A de Herring",
  "Grupo B de Herring",
  "Catterall tipo I"
 ],
 "correct": 0,
 "whyCorrect": "La clasificación de Herring se basa en la altura del pilar lateral: A sin compromiso, B pérdida menor del 50 %, C mayor del 50 %.",
 "pearl": "Herring: A intacto, B <50 %, C >50 %.",
 "trap": "Confundirla con Catterall, que mide la extensión de la lesión.",
 "cita": [
  {
   "donde": "Rodríguez-Olivas AO, et al. Orphanet J Rare Dis 2022: grupos",
   "texto": "group B: height loss < 50%; and group C: height loss > 50%"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: pérdida mayor de la mitad de la altura.",
  "No: el grupo A conserva toda la altura.",
  "No: el grupo B pierde menos del 50 %.",
  "No: Catterall I es compromiso de 0 a 25 %."
 ]
},
{
 "id": "ort-c99",
 "tipo": "datos",
 "topic": "Ortopedia infantil · Perthes: pronóstico según la edad",
 "difficulty": "basica",
 "src": "ojrd_lcpd22",
 "vignette": "Los padres de un niño con Perthes preguntan por el pronóstico. ¿Qué factor de la <span class='hy'>edad de presentación</span> es desfavorable?",
 "options": [
  "Inicio entre los 5 y 7 años",
  "Inicio en la adolescencia",
  "Inicio poco después de los 4 años",
  "La edad no modifica el pronóstico"
 ],
 "correct": 1,
 "whyCorrect": "Los niños de 5 a 7 años tienen mejor pronóstico que los mayores; en la adolescencia el pronóstico es malo.",
 "pearl": "Perthes: a mayor edad de inicio, peor pronóstico.",
 "trap": "Creer que el inicio tardío es más benigno.",
 "cita": [
  {
   "donde": "Rodríguez-Olivas AO, et al. Orphanet J Rare Dis 2022: edad",
   "texto": "patients in adolescence have a poor prognosis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es el grupo de mejor evolución.",
  "Correcta: se asocia a mal pronóstico.",
  "No: no es la edad de peor evolución.",
  "No: la edad es un factor pronóstico."
 ]
},
{
 "id": "ort-c100",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Perthes: manejo inicial del dolor",
 "difficulty": "residencia",
 "src": "ojrd_lcpd22",
 "vignette": "Niño de 6 años con Perthes ya confirmado que presenta <span class='hy'>dolor y rigidez</span> de la cadera. ¿Cuál es la primera medida?",
 "options": [
  "Tracción cutánea hospitalaria de entrada",
  "Osteotomía femoral de urgencia",
  "Reposo 5 a 7 días y antiinflamatorios",
  "Artroplastia de apoyo en la misma semana"
 ],
 "correct": 2,
 "whyCorrect": "El dolor o la rigidez se manejan primero con reposo de 5 a 7 días y antiinflamatorios; la tracción es para quienes no responden.",
 "pearl": "Dolor y rigidez: reposo y AINE antes que nada.",
 "trap": "Saltar a la tracción o a la cirugía sin probar el reposo.",
 "cita": [
  {
   "donde": "Rodríguez-Olivas AO, et al. Orphanet J Rare Dis 2022: reposo",
   "texto": "Patients with hip pain or stiffness should rest for 5 to 7 days"
  },
  {
   "donde": "Rodríguez-Olivas AO, et al. Orphanet J Rare Dis 2022: tracción",
   "texto": "Patients who do not respond to rest are hospitalized and placed in bilateral skin traction"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se usa si el reposo falla.",
  "No: la cirugía se reserva a casos seleccionados.",
  "Correcta: es el primer paso.",
  "No: es una opción de casos graves en mayores."
 ]
},
{
 "id": "ort-c101",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Perthes: indicación de cirugía",
 "difficulty": "dificil",
 "src": "ojrd_lcpd22",
 "vignette": "Niño de 5 años con Perthes en fase inicial, <span class='hy'>movilidad completa e indolora</span> y compromiso de la cabeza femoral de bajo riesgo radiológico. ¿Qué conducta tomas?",
 "options": [
  "Liberación percutánea de los abductores",
  "Osteotomía de Salter preventiva",
  "Osteotomía femoral varizante precoz",
  "Manejo sin cirugía con seguimiento"
 ],
 "correct": 3,
 "whyCorrect": "En fases iniciales, con movilidad completa e indolora y bajo riesgo radiológico, en general no se requiere cirugía.",
 "pearl": "Móvil, indoloro y bajo riesgo: observar.",
 "trap": "Operar por el solo diagnóstico.",
 "cita": [
  {
   "donde": "Rodríguez-Olivas AO, et al. Orphanet J Rare Dis 2022: no quirúrgico",
   "texto": "surgical treatment is not necessary in patients at early stages, which have full and painless range of motion of the hip"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se usa si hay contractura en aducción.",
  "No: se reserva para mayor área de daño.",
  "No: se reserva para mayor área de daño.",
  "Correcta: es la conducta adecuada."
 ]
},
{
 "id": "ort-c102",
 "tipo": "diagnostico",
 "topic": "Ortopedia infantil · Tortícolis muscular congénita: lado afectado",
 "difficulty": "residencia",
 "src": "acc_cmt24",
 "vignette": "Lactante que mantiene la cabeza <span class='hy'>inclinada a la derecha</span> y mira hacia la izquierda desde el nacimiento. Sospechas tortícolis muscular. ¿Qué músculo está acortado?",
 "options": [
  "Esternocleidomastoideo derecho",
  "Esternocleidomastoideo izquierdo",
  "Trapecio superior izquierdo",
  "Escaleno anterior izquierdo"
 ],
 "correct": 0,
 "whyCorrect": "El recién nacido flexiona lateralmente la cabeza hacia el lado enfermo y la rota hacia el lado sano.",
 "pearl": "Inclina hacia el lado enfermo y mira al sano.",
 "trap": "Atribuir la lesión al lado hacia el que mira.",
 "cita": [
  {
   "donde": "Revisión de tortícolis congénita (Matijević, 2024), Clinical Features",
   "texto": "performs lateral flexion of the head ipsilaterally, i.e., towards the diseased side, and rotates the head contralaterally, looking towards the healthy side"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: la cabeza se inclina hacia él.",
  "No: ese es el lado sano, hacia donde mira.",
  "No: no es el músculo implicado.",
  "No: no produce este patrón."
 ]
},
{
 "id": "ort-c103",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Tortícolis muscular congénita: masa en el músculo",
 "difficulty": "residencia",
 "src": "acc_cmt24",
 "vignette": "Lactante de 6 semanas con una <span class='hy'>masa indolora en el esternocleidomastoideo</span> y rotación cervical limitada. ¿Cuál es el manejo?",
 "options": [
  "Observar hasta los 6 meses sin intervenir",
  "Iniciar ya fisioterapia con estiramientos",
  "Hacer biopsia de la masa antes de tratar",
  "Programar tenotomía en las próximas semanas"
 ],
 "correct": 1,
 "whyCorrect": "El tratamiento es conservador y el inicio temprano de la fisioterapia es más eficaz; empezar antes del primer mes logra rango normal en 1,5 meses en la gran mayoría, y el retraso alarga el tratamiento.",
 "pearl": "Tortícolis con masa: fisioterapia temprana, no biopsia ni espera.",
 "trap": "Esperar resolución espontánea por tratarse de una masa benigna.",
 "cita": [
  {
   "donde": "Revisión de tortícolis congénita (Matijević, 2024), Treatment",
   "texto": "There is strong evidence that earlier initiation of physical therapy is more effective than later initiation of physical therapy"
  },
  {
   "donde": "Revisión de tortícolis congénita (Matijević, 2024), Clinical Features",
   "texto": "Two to three weeks after delivery, a painless palpable mass, shortening of the SCM muscle and its hypertonus appear"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el retraso empeora el resultado.",
  "Correcta: la edad al inicio marca el pronóstico.",
  "No: el cuadro es típico y clínico.",
  "No: la cirugía es para el fracaso conservador."
 ]
},
{
 "id": "ort-c104",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Tortícolis muscular congénita: alteración asociada",
 "difficulty": "dificil",
 "src": "acc_cmt24",
 "vignette": "Niña de 2 meses con tortícolis muscular confirmada. Además de iniciar fisioterapia, ¿qué <span class='hy'>alteración asociada</span> debes buscar activamente?",
 "options": [
  "Atresia de las vías biliares",
  "Cardiopatía congénita cianosante",
  "Displasia del desarrollo de la cadera",
  "Malrotación del intestino medio"
 ],
 "correct": 2,
 "whyCorrect": "La revisión reporta displasia congénita de cadera en hasta 20 % de los niños con tortícolis muscular, por lo que se debe estudiar la cadera.",
 "pearl": "Tortícolis muscular: revisa la cadera.",
 "trap": "Tratar solo el cuello y omitir el resto del examen.",
 "cita": [
  {
   "donde": "Revisión de tortícolis congénita (Matijević, 2024), Diagnosis",
   "texto": "Since children with muscular torticollis also have congenital hip dysplasia in 20% of cases (every fifth child), it is necessary to take an x-ray of the hip"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no guarda relación con este cuadro.",
  "No: no es la asociación descrita.",
  "Correcta: es la asociación que hay que descartar.",
  "No: no guarda relación con este cuadro."
 ]
},
{
 "id": "ort-c105",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Tortícolis muscular congénita: fracaso del manejo conservador",
 "difficulty": "residencia",
 "src": "acc_cmt24",
 "vignette": "Niño de <span class='hy'>14 meses</span> con tortícolis muscular persistente pese a fisioterapia bien cumplida desde los primeros meses. ¿Qué sigue?",
 "options": [
  "Alta: se corregirá sola al caminar",
  "Más fisioterapia igual hasta los 5 años",
  "Inmovilización rígida del cuello por meses",
  "Cirugía: tenotomía del músculo acortado"
 ],
 "correct": 3,
 "whyCorrect": "La persistencia a pesar del tratamiento conservador después del año de edad requiere cirugía, habitualmente entre los 12 y 18 meses.",
 "pearl": "Persiste tras el año de fisioterapia: cirugía.",
 "trap": "Prolongar indefinidamente el manejo conservador.",
 "cita": [
  {
   "donde": "Revisión de tortícolis congénita (Matijević, 2024), Surgical treatment",
   "texto": "persistence of CMT despite conservative treatment after the child is one year old requires surgical treatment"
  },
  {
   "donde": "Revisión de tortícolis congénita (Matijević, 2024), Surgical treatment",
   "texto": "The operation is most often performed between 12 and 18 months of age"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay base para esperar resolución.",
  "No: se pierde la ventana de corrección.",
  "No: no corrige el acortamiento.",
  "Correcta: cumple el criterio de fracaso."
 ]
},
{
 "id": "ort-c106",
 "tipo": "datos",
 "topic": "Ortopedia infantil · Tortícolis muscular congénita: factor de peor pronóstico",
 "difficulty": "dificil",
 "src": "acc_cmt24",
 "vignette": "Tres lactantes inician fisioterapia por tortícolis muscular. ¿Qué hallazgo predice <span class='hy'>tratamiento más largo</span> y mayor probabilidad de cirugía?",
 "options": [
  "Masa fibrosa en el esternocleidomastoideo",
  "Inicio de la terapia antes del primer mes",
  "Forma postural, sin aumento del tono",
  "Rango pasivo cervical casi simétrico"
 ],
 "correct": 0,
 "whyCorrect": "Se asocian con peor resultado la masa fibrosa, un mayor déficit del rango pasivo y una mayor edad al iniciar el tratamiento.",
 "pearl": "Masa, gran déficit e inicio tardío: peor pronóstico.",
 "trap": "Confundir los factores de buen pronóstico con los de riesgo.",
 "cita": [
  {
   "donde": "Revisión de tortícolis congénita (Matijević, 2024), Duration of treatment",
   "texto": "presence of a fibrous mass in the SCM; 2) a more serious deficit in the passive range of motion"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es uno de los tres factores adversos.",
  "No: empezar temprano mejora el pronóstico.",
  "No: es la forma más leve.",
  "No: lo adverso es el déficit marcado."
 ]
},
{
 "id": "ort-c107",
 "tipo": "diagnostico",
 "topic": "Ortopedia infantil · Fractura supracondílea: fractura oculta",
 "difficulty": "residencia",
 "src": "children_sch25",
 "vignette": "Niño de 5 años cayó sobre la mano extendida y tiene dolor en el codo. No se ve trazo desplazado, pero hay <span class='hy'>signo de la almohadilla grasa posterior</span>. ¿Qué se debe considerar?",
 "options": [
  "Pronación dolorosa de la cabeza del radio",
  "Fractura supracondílea no desplazada",
  "Contusión sin lesión ósea",
  "Luxación posterior del codo"
 ],
 "correct": 1,
 "whyCorrect": "En las fracturas tipo I el único signo radiológico puede ser el derrame visible como almohadilla grasa, que predice una fractura oculta en cerca de 75% de los casos.",
 "pearl": "Almohadilla grasa tras un trauma: trate como fractura oculta.",
 "trap": "Dar de alta como contusión porque no se ve el trazo.",
 "cita": [
  {
   "donde": "Revisión de fractura supracondílea (Surd, 2025), evaluación radiológica",
   "texto": "with a 75% positive prediction of an occult fracture"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: ocurre por tracción y no produce derrame así.",
  "Correcta: el derrame sugiere una fractura sin desplazar.",
  "No: el signo obliga a descartar lesión ósea.",
  "No: sería evidente en la radiografía."
 ]
},
{
 "id": "ort-c108",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Fractura supracondílea: sin desplazamiento",
 "difficulty": "basica",
 "src": "children_sch25",
 "vignette": "Niña de 6 años con fractura supracondílea <span class='hy'>Gartland tipo I</span>, pulso y función nerviosa normales. ¿Cuál es el tratamiento?",
 "options": [
  "Reducción abierta con placa y tornillos",
  "Reducción cerrada y clavos percutáneos de urgencia",
  "Inmovilizar con yeso y cabestrillo 3 a 4 semanas",
  "Tracción esquelética hospitalizada 3 semanas"
 ],
 "correct": 2,
 "whyCorrect": "Las fracturas tipo I y IIA se inmovilizan con yeso (flexión de 60 a 90 grados) y cabestrillo durante 3 a 4 semanas.",
 "pearl": "Gartland I: yeso, no clavos.",
 "trap": "Operar una fractura estable.",
 "cita": [
  {
   "donde": "Revisión de fractura supracondílea (Surd, 2025), manejo no quirúrgico",
   "texto": "Gartland type I and IIA supracondylar humeral fracture treatment consists of immobilization"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el manejo habitual en niños.",
  "No: se reserva para las desplazadas.",
  "Correcta: la fractura es estable.",
  "No: no está indicada en una fractura estable."
 ]
},
{
 "id": "ort-c109",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Fractura supracondílea: desplazada",
 "difficulty": "residencia",
 "src": "children_sch25",
 "vignette": "Niño de 7 años con fractura supracondílea <span class='hy'>completamente desplazada</span>, cerrada y con pulso presente. ¿Qué tratamiento corresponde como primera opción?",
 "options": [
  "Cabestrillo y control radiográfico en 3 semanas",
  "Yeso braquiopalmar en flexión forzada del codo",
  "Reducción abierta y placa como primera elección",
  "Reducción cerrada y fijación con clavos percutáneos"
 ],
 "correct": 3,
 "whyCorrect": "Las fracturas tipo IIB y III se tratan habitualmente con reducción cerrada bajo fluoroscopia y clavos de Kirschner percutáneos; la reducción abierta queda para el fracaso o situaciones complejas.",
 "pearl": "Desplazada: reducción cerrada y clavos.",
 "trap": "Abrir de entrada o intentar solo yeso.",
 "cita": [
  {
   "donde": "Revisión de fractura supracondílea (Surd, 2025), manejo quirúrgico",
   "texto": "Gartland type IIB and III fractures are usually treated with closed reduction under fluoroscopy and percutaneous pinning of Kirschner wires"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: una fractura sin contacto no se deja así.",
  "No: no mantiene la reducción y arriesga la circulación.",
  "No: se prefiere evitar abrir cuando es posible.",
  "Correcta: es la forma más usada."
 ]
},
{
 "id": "ort-c110",
 "tipo": "diagnostico",
 "topic": "Ortopedia infantil · Fractura supracondílea: nervio más lesionado",
 "difficulty": "dificil",
 "src": "children_sch25",
 "vignette": "Niña con fractura supracondílea desplazada. Al pedirle el signo de OK <span class='hy'>no flexiona las falanges distales del pulgar y del índice</span>. ¿Qué nervio está comprometido?",
 "options": [
  "Interóseo anterior",
  "Interóseo posterior",
  "Cubital en el codo",
  "Musculocutáneo"
 ],
 "correct": 0,
 "whyCorrect": "El nervio más lesionado es el interóseo anterior, rama del mediano; se evalúa pidiendo flexionar la interfalángica del pulgar y la distal del índice (signo de OK).",
 "pearl": "Sin signo de OK: interóseo anterior.",
 "trap": "Atribuirlo al cubital, que se evalúa abriendo los dedos.",
 "cita": [
  {
   "donde": "Revisión de fractura supracondílea (Surd, 2025), evaluación clínica",
   "texto": "The anterior interosseous nerve can be evaluated by asking the patient to flex the thumb’s interphalangeal joint and the index’s distal interphalangeal joint (OK sign)"
  },
  {
   "donde": "Revisión de fractura supracondílea (Surd, 2025), evaluación clínica",
   "texto": "The most commonly injured nerve is the anterior interosseous (median nerve)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: inerva esos flexores profundos.",
  "No: es rama del radial y extiende los dedos.",
  "No: se evalúa con la separación de los dedos.",
  "No: flexiona el codo, no los dedos."
 ]
},
{
 "id": "ort-c111",
 "tipo": "diagnostico",
 "topic": "Ortopedia infantil · Fractura supracondílea: lesión al fijar",
 "difficulty": "dificil",
 "src": "children_sch25",
 "vignette": "Niño operado con clavos cruzados. Antes movía bien la mano y ahora <span class='hy'>no puede separar los dedos</span>. ¿Cuál es la causa más probable?",
 "options": [
  "Lesión del radial por los clavos laterales",
  "Lesión del cubital por el clavo medial",
  "Lesión del mediano por la tracción",
  "Síndrome compartimental del brazo"
 ],
 "correct": 1,
 "whyCorrect": "La configuración cruzada da más estabilidad, pero aumenta el daño iatrogénico del nervio cubital, reportado entre 1,4% y 15,6%.",
 "pearl": "Déficit cubital nuevo tras clavos cruzados: clavo medial.",
 "trap": "Atribuir a la fractura un déficit que apareció después de operar.",
 "cita": [
  {
   "donde": "Revisión de fractura supracondílea (Surd, 2025), manejo quirúrgico",
   "texto": "cross-pinning of the surgical material gives better biomechanical stability of the fracture, but there is a higher chance of iatrogenic ulnar nerve damage"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no explica la pérdida de la separación de dedos.",
  "Correcta: el clavo medial pasa junto al cubital.",
  "No: el mediano no separa los dedos.",
  "No: daría dolor intenso y compromiso difuso."
 ]
},
{
 "id": "ort-c112",
 "tipo": "datos",
 "topic": "Ortopedia infantil · Fractura supracondílea: desplazamiento y riesgo",
 "difficulty": "avanzada",
 "src": "children_sch25",
 "vignette": "En una fractura supracondílea el fragmento distal está desplazado en sentido <span class='hy'>posterolateral</span>. ¿Qué estructuras están en mayor riesgo?",
 "options": [
  "Nervio cubital y arteria cubital",
  "Nervio radial y arteria colateral radial",
  "Nervio mediano y arteria braquial",
  "Nervio axilar y arteria axilar"
 ],
 "correct": 2,
 "whyCorrect": "El desplazamiento posterolateral afecta el nervio mediano y la arteria braquial; el desplazamiento medial, más frecuente, pone en riesgo el radial.",
 "pearl": "Posterolateral: mediano y braquial. Posteromedial: radial.",
 "trap": "Invertir la relación entre desplazamiento y nervio.",
 "cita": [
  {
   "donde": "Revisión de fractura supracondílea (Surd, 2025), manejo quirúrgico",
   "texto": "while posterolateral displacement affects the median nerve and brachial artery"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es la asociación descrita.",
  "No: el radial sufre con el desplazamiento medial.",
  "Correcta: quedan tensos sobre el fragmento proximal.",
  "No: están en el hombro, lejos de la fractura."
 ]
},
{
 "id": "ort-c113",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Fractura supracondílea: mano sin pulso",
 "difficulty": "dificil",
 "src": "children_sch25",
 "vignette": "Niño de 6 años con fractura supracondílea muy desplazada y <span class='hy'>sin pulso radial palpable</span>. ¿Cuál es la conducta inicial?",
 "options": [
  "Anticoagular y diferir la cirugía 48 horas",
  "Pedir angiografía antes de mover la fractura",
  "Inmovilizar en flexión de 120 grados y observar el pulso",
  "Reducir y fijar de urgencia, y reevaluar la perfusión"
 ],
 "correct": 3,
 "whyCorrect": "La reducción cerrada con fijación a menudo restaura el pulso y la perfusión; si no lo hace puede requerirse exploración abierta.",
 "pearl": "Sin pulso y desplazada: primero reducir.",
 "trap": "Demorar la reducción por pedir imágenes vasculares.",
 "cita": [
  {
   "donde": "Revisión de fractura supracondílea (Surd, 2025), mano sin pulso",
   "texto": "Surgical management consists of closed reduction and internal fixation, often leading to pulse and perfusion restoration"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no trata la causa mecánica.",
  "No: retrasa la medida que puede restaurarlo.",
  "No: la hiperflexión empeora la circulación.",
  "Correcta: corregir la deformidad suele recuperar el flujo."
 ]
},
{
 "id": "ort-c114",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Fractura supracondílea: pérdida del flujo tras fijar",
 "difficulty": "avanzada",
 "src": "children_sch25",
 "vignette": "Tras reducción cerrada y clavos, la mano que tenía señal vascular <span class='hy'>la pierde</span>. ¿Qué se debe hacer?",
 "options": [
  "Retirar los clavos y explorar por vía anterior",
  "Mantener la fijación y vigilar durante 24 horas",
  "Aplicar calor local y repetir el Doppler luego",
  "Agregar un tercer clavo lateral de refuerzo"
 ],
 "correct": 0,
 "whyCorrect": "Perder la señal vascular después de reducir y fijar sugiere estructuras interpuestas en el foco: se retiran los clavos y se explora de forma abierta por abordaje anterior.",
 "pearl": "Se pierde el flujo tras fijar: retirar clavos y explorar.",
 "trap": "Esperar mientras la arteria sigue atrapada.",
 "cita": [
  {
   "donde": "Revisión de fractura supracondílea (Surd, 2025), mano sin pulso",
   "texto": "Such interposition should be considered when vascular signal is lost after closed reduction and fixation and should prompt pin removal and open exploration via an anterior approach"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: libera la estructura atrapada.",
  "No: la isquemia no permite esperar.",
  "No: no resuelve una arteria interpuesta.",
  "No: más fijación mantiene el atrapamiento."
 ]
},
{
 "id": "ort-c115",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Epifisiólisis femoral proximal: conducta al sospecharla",
 "difficulty": "residencia",
 "src": "afp_scfe25",
 "vignette": "Escolar de 12 años que consulta por dolor en el muslo y alteración de la marcha. Las imágenes confirman el <span class='hy'>deslizamiento de la epífisis</span>. ¿Qué se indica de inmediato?",
 "options": [
  "Fisioterapia de cadera y control en un mes",
  "No apoyar la extremidad y remitir a ortopedia",
  "Antiinflamatorio y reposo deportivo relativo",
  "Reducir en urgencias bajo sedación y enyesar"
 ],
 "correct": 1,
 "whyCorrect": "Para evitar que el deslizamiento avance, se suspende el apoyo de inmediato y se remite de urgencia al ortopedista para fijación quirúrgica.",
 "pearl": "Epifisiólisis: sin apoyo y remisión urgente.",
 "trap": "Manejarla como una sobrecarga y dejar caminar.",
 "cita": [
  {
   "donde": "Revisión de epifisiólisis (Am Fam Physician 2025), manejo inicial",
   "texto": "patients should be immediately placed into non-weight-bearing status and urgently referred to an orthopedic surgeon for surgical fixation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: seguir cargando favorece que avance.",
  "Correcta: frena la progresión hasta la fijación.",
  "No: no detiene el deslizamiento.",
  "No: la manipulación forzada daña la irrigación."
 ]
},
{
 "id": "ort-c116",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Epifisiólisis femoral proximal: proyecciones",
 "difficulty": "basica",
 "src": "afp_scfe25",
 "vignette": "Niño de 13 años con dolor mal localizado en la rodilla y la ingle, y <span class='hy'>rotación interna de la cadera limitada</span>. ¿Qué estudio inicial pide?",
 "options": [
  "Ecografía de cadera en busca de derrame",
  "Radiografía de rodilla anteroposterior y lateral",
  "Radiografía de pelvis anteroposterior y en rana",
  "Gammagrafía ósea de los miembros inferiores"
 ],
 "correct": 2,
 "whyCorrect": "La epifisiólisis suele diagnosticarse con radiografías de pelvis anteroposterior y en posición de rana; puede presentarse solo con dolor en el muslo o la rodilla.",
 "pearl": "Dolor de rodilla en un adolescente: examinar y radiografiar la cadera.",
 "trap": "Estudiar solo la rodilla porque ahí duele.",
 "cita": [
  {
   "donde": "Revisión de epifisiólisis (Am Fam Physician 2025), diagnóstico",
   "texto": "typically diagnosed from anteroposterior pelvis and frog-leg radiographs"
  },
  {
   "donde": "Revisión de epifisiólisis (Am Fam Physician 2025), presentación",
   "texto": "present with poorly localized pain in the hip, groin, thigh, buttock, low back, or knee"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no define el deslizamiento.",
  "No: el dolor es referido desde la cadera.",
  "Correcta: muestran el desplazamiento de la epífisis.",
  "No: no es el estudio de primera línea."
 ]
},
{
 "id": "ort-c117",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Ortopedia infantil · Epifisiólisis femoral proximal: signo al examen",
 "difficulty": "residencia",
 "src": "afp_scfe25",
 "vignette": "Adolescente con marcha antálgica. Al <span class='hy'>flexionar pasivamente la cadera</span>, el muslo se va solo a rotación externa y abducción. ¿Cómo se llama ese hallazgo y qué sugiere?",
 "options": [
  "Signo de Trendelenburg, Perthes",
  "Signo de Galeazzi, displasia",
  "Maniobra de Ortolani, luxación",
  "Signo de Drehmann, epifisiólisis"
 ],
 "correct": 3,
 "whyCorrect": "La rotación externa y abducción obligadas al flexionar la cadera es el signo de Drehmann, característico de la epifisiólisis.",
 "pearl": "Drehmann: la cadera rota hacia fuera al flexionarla.",
 "trap": "Confundirlo con maniobras de displasia del lactante.",
 "cita": [
  {
   "donde": "Revisión de epifisiólisis (Am Fam Physician 2025), examen físico",
   "texto": "Passive flexion of the hip may induce an obligatory external rotation and abduction (Drehmann sign)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: valora la pelvis en apoyo monopodal.",
  "No: compara la altura de las rodillas.",
  "No: reduce una cadera luxada en el neonato.",
  "Correcta: es la descripción del signo."
 ]
},
{
 "id": "ort-c118",
 "tipo": "diagnostico",
 "topic": "Ortopedia infantil · Epifisiólisis atípica: cuándo sospecharla",
 "difficulty": "dificil",
 "src": "jposna_scfe23",
 "vignette": "Cuál de estos pacientes con epifisiólisis obliga a buscar una <span class='hy'>causa endocrina o metabólica</span>?",
 "options": [
  "Niña de 8 años con talla baja",
  "Niño de 13 años con obesidad",
  "Niño de 12 años y talla alta",
  "Niña de 12 años que hace deporte"
 ],
 "correct": 0,
 "whyCorrect": "Se recomienda tamizar a los menores de 10 o mayores de 16 años, con talla o peso bajo el percentil 50, con compromiso bilateral o con deslizamiento en valgo.",
 "pearl": "Fuera de 10 a 16 años o bajo el percentil 50: estudiar.",
 "trap": "Creer que la obesidad convierte el caso en atípico.",
 "cita": [
  {
   "donde": "Revisión de epifisiólisis atípica (Lindgren, 2023), recomendaciones de tamizaje",
   "texto": "We recommend patients younger than 10 or older than 16, presenting with a height below the 50"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: reúne edad atípica y talla baja.",
  "No: es el perfil típico de la forma idiopática.",
  "No: edad y talla típicas.",
  "No: la edad es la habitual."
 ]
},
{
 "id": "ort-c119",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Epifisiólisis atípica: laboratorios iniciales",
 "difficulty": "dificil",
 "src": "jposna_scfe23",
 "vignette": "Niño de 9 años, delgado, con <span class='hy'>epifisiólisis en ambas caderas</span>. ¿Qué exámenes inician el estudio de la causa?",
 "options": [
  "Factor reumatoide, ANA y complemento",
  "TSH, paratohormona y perfil metabólico",
  "Cortisol, prolactina y catecolaminas",
  "Hemograma, VSG y proteína C reactiva"
 ],
 "correct": 1,
 "whyCorrect": "El tamizaje de causas endocrinas y metabólicas empieza con TSH, PTH y un panel metabólico completo; el resto se ajusta según las alteraciones.",
 "pearl": "Epifisiólisis atípica: TSH, PTH y panel metabólico.",
 "trap": "Pedir perfil inmunológico o de infección.",
 "cita": [
  {
   "donde": "Revisión de epifisiólisis atípica (Lindgren, 2023), recomendaciones de tamizaje",
   "texto": "Screening lab work for underlying endocrine and metabolic conditions should start with TSH, PTH, and a comprehensive metabolic panel"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es una enfermedad autoinmune articular.",
  "Correcta: cubren tiroides, paratiroides y riñón.",
  "No: no son el tamizaje inicial.",
  "No: orientan a infección, no a la causa."
 ]
},
{
 "id": "ort-c120",
 "tipo": "datos",
 "topic": "Ortopedia infantil · Epifisiólisis atípica: endocrinopatía más frecuente",
 "difficulty": "residencia",
 "src": "jposna_scfe23",
 "vignette": "¿Cuál es la <span class='hy'>endocrinopatía que más se asocia</span> con epifisiólisis femoral proximal?",
 "options": [
  "Déficit de hormona de crecimiento",
  "Hiperparatiroidismo",
  "Hipotiroidismo",
  "Hipogonadismo hipogonadotrópico"
 ],
 "correct": 2,
 "whyCorrect": "El hipotiroidismo es la endocrinopatía más comúnmente asociada; a menudo el deslizamiento aparece antes de diagnosticarlo.",
 "pearl": "Epifisiólisis y endocrino: pensar primero en tiroides.",
 "trap": "Responder hormona de crecimiento por ser conocida.",
 "cita": [
  {
   "donde": "Revisión de epifisiólisis atípica (Lindgren, 2023), hipotiroidismo",
   "texto": "Hypothyroidism is the most common endocrinopathy associated with SCFE"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se asocia, pero con menor frecuencia.",
  "No: es mucho más raro en niños.",
  "Correcta: es la asociación más frecuente.",
  "No: se describe en pocos casos."
 ]
},
{
 "id": "ort-c121",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Epifisiólisis atípica: fijación contralateral",
 "difficulty": "avanzada",
 "src": "jposna_scfe23",
 "vignette": "Adolescente con <span class='hy'>enfermedad renal terminal</span> y epifisiólisis en una sola cadera. ¿Qué conducta quirúrgica es adecuada?",
 "options": [
  "Osteotomía correctora del lado sano",
  "Fijar solo la cadera afectada",
  "Diferir la cirugía hasta el trasplante",
  "Fijar in situ ambas caderas"
 ],
 "correct": 3,
 "whyCorrect": "Con deslizamiento unilateral y una endocrinopatía o enfermedad renal de base se recomienda fijación in situ bilateral por el alto riesgo contralateral; además se corrige la alteración metabólica.",
 "pearl": "Unilateral pero con enfermedad de base: fijar las dos.",
 "trap": "Tratar igual que la forma idiopática unilateral.",
 "cita": [
  {
   "donde": "Revisión de epifisiólisis atípica (Lindgren, 2023), manejo",
   "texto": "Patients presenting with a unilateral slip who are diagnosed with an underlying endocrinopathy or renal disease should undergo bilateral in situ screw fixation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no corresponde a una cadera sin deslizar.",
  "No: deja expuesta una fisis de alto riesgo.",
  "No: el deslizamiento progresaría.",
  "Correcta: previene el deslizamiento del otro lado."
 ]
},
{
 "id": "ort-c122",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Columna · Estenosis lumbar: cuadro clínico",
 "difficulty": "residencia",
 "src": "afp_stenosis24",
 "vignette": "Hombre de 66 años con dolor lumbar que irradia a ambos glúteos y piernas, <span class='hy'>empeora al caminar y alivia al sentarse</span> o inclinarse. ¿Qué es lo más probable?",
 "options": [
  "Estenosis del canal lumbar",
  "Enfermedad arterial periférica",
  "Hernia discal lumbar aguda",
  "Sacroilitis inflamatoria"
 ],
 "correct": 0,
 "whyCorrect": "El dolor urente o tipo calambre en glúteos y piernas que empeora de pie o al caminar y mejora al flexionarse o sentarse es característico de la estenosis lumbar degenerativa.",
 "pearl": "Mejora al inclinarse: canal estrecho.",
 "trap": "Confundirlo con claudicación vascular, que cede al detenerse aunque siga de pie.",
 "cita": [
  {
   "donde": "Revisión de estenosis lumbar (Am Fam Physician 2024), cuadro clínico",
   "texto": "worsens with standing and walking and improves with bending forward or sitting"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el patrón postural típico.",
  "No: el dolor cede con solo detenerse.",
  "No: suele empeorar al sentarse y ser unilateral.",
  "No: es propia de jóvenes con rigidez matutina."
 ]
},
{
 "id": "ort-c123",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Columna · Estenosis lumbar: estudio",
 "difficulty": "basica",
 "src": "afp_stenosis24",
 "vignette": "Mujer de 70 años con <span class='hy'>claudicación neurógena</span> que afecta su marcha y se plantea intervenirla. ¿Qué imagen se recomienda?",
 "options": [
  "Radiografía simple de columna lumbar",
  "Resonancia magnética de columna lumbar",
  "Gammagrafía ósea de cuerpo completo",
  "Ecografía Doppler de miembros inferiores"
 ],
 "correct": 1,
 "whyCorrect": "La resonancia es la prueba recomendada porque permite medir el canal en cortes transversales.",
 "pearl": "Estenosis: resonancia.",
 "trap": "Quedarse con la radiografía, que no muestra el canal.",
 "cita": [
  {
   "donde": "Revisión de estenosis lumbar (Am Fam Physician 2024), diagnóstico",
   "texto": "Magnetic resonance imaging is the recommended diagnostic test because it allows cross-sectional measurement of the spinal canal"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no permite medir el canal.",
  "Correcta: muestra el canal y las raíces.",
  "No: no evalúa la compresión neural.",
  "No: estudia vasos, no el canal."
 ]
},
{
 "id": "ort-c124",
 "tipo": "conducta",
 "topic": "Columna · Lumbalgia aguda: fármacos",
 "difficulty": "dificil",
 "src": "afp_lbp25",
 "vignette": "Adulto con <span class='hy'>lumbalgia aguda inespecífica</span>, sin irradiación ni señales de alarma. ¿Cuál es el manejo inicial más adecuado?",
 "options": [
  "Acetaminofén en horario y calor local",
  "Reposo en cama y relajante muscular",
  "Actividad habitual y un AINE",
  "Corticoide oral en ciclo corto"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda continuar la actividad habitual y evitar el reposo en cama; los AINE son una opción farmacológica de primera línea. No se recomiendan de rutina benzodiazepinas, gabapentinoides, opioides ni acetaminofén.",
 "pearl": "El calor local varias veces al día también ayuda al dolor y a la movilidad.",
 "trap": "Formular acetaminofén por costumbre.",
 "cita": [
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), tratamiento",
   "texto": "first-line treatment involves maintaining activity, use of heat therapy, and other nonpharmacologic treatments"
  },
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), tratamiento",
   "texto": "Drugs that should not routinely be used include benzodiazepines, gabapentin, pregabalin, opioids, and acetaminophen"
  },
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), texto completo",
   "texto": "Continuing usual activity and avoidance of bed rest are recommended for patients."
  },
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), texto completo",
   "texto": "Heat therapy for 20 minutes several times daily is also beneficial, improving pain, range of motion, and disability in several small studies."
  },
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), texto completo",
   "texto": "Nonsteroidal anti-inflammatory drugs provide low to moderate pain reduction and functional improvement and are a firstline pharmacotherapy option across multiple guidelines."
  },
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), texto completo",
   "texto": "Acetaminophen is no more effective than placebo"
  },
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), texto completo",
   "texto": "Short-interval systemic corticosteroids improve function and slightly improve pain in patients with acute radicular low back pain;​however, they do not improve nonradicular acute low back pain, are not recommended by guidelines, and should be used with caution."
  },
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), texto completo",
   "texto": "Nonbenzodiazepine muscle relaxants (eg, cyclobenzaprine, tizanidine [Zanaflex], methocarbamol) are supported by moderate-certainty evidence for small pain and functional improvements but with increased risk of adverse effects;​these drugs similarly are not recommended by guidelines."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el acetaminofén no es más eficaz que el placebo.",
  "No: se recomienda evitar el reposo en cama.",
  "Correcta: corresponde a la primera línea.",
  "No: no mejora el dolor lumbar sin irradiación."
 ]
},
{
 "id": "ort-c125",
 "tipo": "conducta",
 "topic": "Columna · Lumbalgia aguda: cuándo estudiar",
 "difficulty": "residencia",
 "src": "afp_lbp25",
 "vignette": "Adulto con lumbalgia inespecífica que sigue con dolor <span class='hy'>9 semanas después</span> pese a un manejo adecuado, sin irradiación ni déficit. ¿Qué corresponde plantear a partir de ahora?",
 "options": [
  "Aplazar todo estudio hasta las 12 semanas",
  "Considerar imágenes y laboratorios",
  "Cambiar el AINE por un opioide",
  "Añadir un corticoide sistémico en ciclo corto"
 ],
 "correct": 1,
 "whyCorrect": "El dolor que persiste más de 8 semanas pese a tratamiento apropiado amerita considerar imágenes y laboratorios para identificar causas específicas.",
 "pearl": "La lumbalgia se considera crónica cuando dura más de 12 semanas.",
 "trap": "Esperar a que se vuelva crónica para estudiarla.",
 "cita": [
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), seguimiento",
   "texto": "Patients with pain persisting beyond 8 weeks despite appropriate therapy should be considered for imaging and laboratory evaluation"
  },
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), texto completo",
   "texto": "Acute low back pain is defined as pain lasting up to 4 weeks, subacute low back pain as lasting 4 to 12 weeks, and chronic low back pain as lasting more than 12 weeks."
  },
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), texto completo",
   "texto": "Opioids do not significantly reduce acute low back pain except in acute traumatic injuries;​they are not recommended in situations other than those."
  },
  {
   "donde": "Revisión de lumbalgia aguda (Am Fam Physician 2025), texto completo",
   "texto": "Short-interval systemic corticosteroids improve function and slightly improve pain in patients with acute radicular low back pain;​however, they do not improve nonradicular acute low back pain, are not recommended by guidelines, and should be used with caution."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: desde las 8 semanas ya debe considerarse el estudio.",
  "Correcta: corresponde a ese umbral.",
  "No: los opioides no se recomiendan fuera del trauma agudo.",
  "No: en dolor agudo sin irradiación no mejora y no se recomienda."
 ]
},
{
 "id": "ort-c126",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Ortopedia infantil · Enfermedad de Sever",
 "difficulty": "residencia",
 "src": "afp_overuse23",
 "vignette": "Niño de 10 años futbolista con <span class='hy'>dolor en el talón</span> que empeora al correr. Duele al comprimir el calcáneo con las dos manos. ¿Diagnóstico?",
 "options": [
  "Apofisitis del calcáneo",
  "Fascitis plantar",
  "Fractura de estrés de tibia",
  "Coalición tarsiana"
 ],
 "correct": 0,
 "whyCorrect": "La apofisitis calcánea es una causa frecuente de dolor de talón en el deportista joven y se diagnostica clínicamente con la prueba de compresión del calcáneo.",
 "pearl": "Niño deportista y dolor de talón: comprimir el calcáneo.",
 "trap": "Rotularlo como fascitis plantar del adulto.",
 "cita": [
  {
   "donde": "Revisión de lesiones por sobreuso infantil (Am Fam Physician 2023), apofisitis calcánea",
   "texto": "Calcaneal apophysitis is a common cause of heel pain in young athletes and can be diagnosed clinically with the calcaneal squeeze test"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: la compresión reproduce el dolor.",
  "No: duele en la planta y es del adulto.",
  "No: el dolor no está en el calcáneo.",
  "No: produce rigidez del retropié."
 ]
},
{
 "id": "ort-c127",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Ortopedia infantil · Muñeca del gimnasta",
 "difficulty": "dificil",
 "src": "afp_overuse23",
 "vignette": "Gimnasta de 11 años con <span class='hy'>dolor crónico de muñeca</span> y sensibilidad en la fisis distal del radio. ¿Manejo inicial?",
 "options": [
  "Infiltración con corticoide en la fisis",
  "Inmovilización y manejo conservador",
  "Epifisiodesis temprana del radio distal",
  "Continuar entrenando con analgésicos"
 ],
 "correct": 1,
 "whyCorrect": "La muñeca del gimnasta es una lesión por sobreuso de la epífisis distal del radio y se maneja de forma conservadora con inmovilización.",
 "pearl": "Fisis del radio irritada: inmovilizar.",
 "trap": "Dejar que siga cargando con analgesia.",
 "cita": [
  {
   "donde": "Revisión de lesiones por sobreuso infantil (Am Fam Physician 2023), muñeca del gimnasta",
   "texto": "Gymnast's wrist should be managed conservatively with immobilization"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: daña un cartílago de crecimiento.",
  "Correcta: permite recuperar la fisis.",
  "No: es cirugía no indicada de entrada.",
  "No: la carga perpetúa la lesión."
 ]
},
{
 "id": "ort-c128",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Ortopedia infantil · Codo del lanzador",
 "difficulty": "avanzada",
 "src": "afp_overuse23",
 "vignette": "Beisbolista de 12 años con dolor en la cara medial del codo y <span class='hy'>menor velocidad de lanzamiento</span>. ¿Qué lesión explica el cuadro?",
 "options": [
  "Osteocondritis del cóndilo lateral",
  "Epicondilitis lateral del codo",
  "Apofisitis del epicóndilo medial",
  "Bursitis del olécranon"
 ],
 "correct": 2,
 "whyCorrect": "El codo de las ligas menores es una apofisitis del epicóndilo medial; suele referirse pérdida de velocidad o de precisión al lanzar.",
 "pearl": "Lanzador con dolor medial: apófisis medial.",
 "trap": "Pensar en el codo de tenista del adulto.",
 "cita": [
  {
   "donde": "Revisión de lesiones por sobreuso infantil (Am Fam Physician 2023), codo de ligas menores",
   "texto": "little league elbow is an apophysitis of the medial epicondyle"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el dolor es lateral.",
  "No: duele en la cara lateral y es del adulto.",
  "Correcta: es la lesión por tracción medial.",
  "No: produce tumefacción posterior."
 ]
},
{
 "id": "ort-c129",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Mano · Dedo en gatillo",
 "difficulty": "residencia",
 "src": "afp_occup25",
 "vignette": "Operaria que sujeta herramientas todo el día presenta un dedo que <span class='hy'>se traba al extenderlo</span>. ¿Cuál es el tratamiento de primera línea?",
 "options": [
  "Inmovilización con yeso por seis semanas",
  "Liberación quirúrgica inmediata de la polea",
  "Antibiótico oral durante diez días",
  "Infiltración local con corticosteroide"
 ],
 "correct": 3,
 "whyCorrect": "El dedo en gatillo es una tenosinovitis estenosante de los flexores; la infiltración con corticoide es de primera línea.",
 "pearl": "Dedo en gatillo: infiltrar primero.",
 "trap": "Ir a cirugía sin intentar la infiltración.",
 "cita": [
  {
   "donde": "Revisión de lesiones ocupacionales (Am Fam Physician 2025), dedo en gatillo",
   "texto": "Corticosteroid injection is a first-line treatment for trigger finger"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el manejo recomendado.",
  "No: queda para el fracaso conservador.",
  "No: no es una infección.",
  "Correcta: es la primera línea."
 ]
}
],
  "fichas": [
    {
      "id": "ort-f01",
      "title": "Cadera infantil según la edad",
      "badge": "Ortopedia infantil",
      "thresholds": [
        {
          "label": "Sinovitis transitoria",
          "val": "3 a 8 años; tras infección respiratoria viral; autolimitada en 1 a 4 semanas"
        },
        {
          "label": "Perthes",
          "val": "4 a 8 años, varón, talla baja; limita abducción y rotación interna"
        },
        {
          "label": "Epifisiólisis",
          "val": "Adolescente obeso; rotación externa al flexionar la cadera (Drehmann); fijación in situ"
        },
        {
          "label": "Artritis séptica",
          "val": "Lactante séptico con seudoparálisis; artrotomía urgente"
        }
      ],
      "trap": "Dar por sinovitis transitoria un cuadro con fiebre y compromiso sistémico.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 78",
          "texto": "es la causa más frecuente de dolor coxofemoral en niños de 3 a 8 años"
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 80",
          "texto": "Es la causa más frecuente de dolor, claudicación de la marcha y limitación de la movilidad de la cadera del adolescente."
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 78",
          "texto": "Clínicamente, cursa con un cuadro séptico sistémico, acompañado de inmovilidad (seudoparálisis) del miembro afectado"
        }
      ],
      "src": "cto_tm",
      "area": "Ortopedia infantil",
      "verificado": "2026-11-25"
    },
    {
      "id": "ort-f02",
      "title": "Nervio en riesgo según la fractura",
      "badge": "Traumatología",
      "thresholds": [
        {
          "label": "Húmero proximal / luxación anterior de hombro",
          "val": "Nervio axilar (circunflejo)"
        },
        {
          "label": "Diáfisis humeral",
          "val": "Nervio radial (mano caída)"
        },
        {
          "label": "Monteggia",
          "val": "Nervio interóseo posterior (rama del radial)"
        },
        {
          "label": "Radio distal",
          "val": "Nervio mediano"
        }
      ],
      "trap": "Asociar la mano caída con la luxación de hombro: es del radial, en la diáfisis humeral.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 19",
          "texto": "Fracturas húmero proximal → nervio axilar o circunflejo. • Fracturas diáfisis humeral → nervio radial. • Fractura-luxación de Monteggia → nervio interóseo posterior (rama del nervio radial). • Fractura distal radio → nervio mediano."
        }
      ],
      "src": "cto_tm",
      "area": "Traumatología",
      "verificado": "2026-11-25"
    },
    {
      "id": "ort-f03",
      "title": "Fractura de cadera: cuello femoral",
      "badge": "Traumatología",
      "thresholds": [
        {
          "label": "Clínica",
          "val": "Acortamiento, rotación externa e impotencia funcional"
        },
        {
          "label": "Garden",
          "val": "I incompleta impactada en valgo · II completa no desplazada · III desplazada parcialmente · IV totalmente desplazada"
        },
        {
          "label": "Tratamiento en jóvenes",
          "val": "Osteosíntesis con tornillos: conservar la cabeza femoral"
        },
        {
          "label": "Tratamiento en edad avanzada",
          "val": "Osteosíntesis si no está desplazada; artroplastia si está desplazada"
        }
      ],
      "trap": "Poner prótesis a un joven con fractura del cuello femoral: se intenta conservar su cabeza femoral.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 22",
          "texto": "tipo I (incompleta, no desplazada, impactada en valgo), tipo II (completa, no desplazada ni impactada), tipo III (completa, desplazada parcialmente en varo) y tipo IV (completa, totalmente desplazada)."
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 22",
          "texto": "Por tanto, en los pacientes jóvenes hay que intentar conservar su propia cabeza femoral y evitar la artroplastia"
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 1",
          "texto": "La fractura de cadera cursa con acortamiento y rotación externa e impotencia funcional."
        }
      ],
      "src": "cto_tm",
      "area": "Traumatología",
      "verificado": "2026-11-25"
    },
    {
      "id": "ort-f04",
      "title": "Síndrome de embolia grasa",
      "badge": "Traumatología",
      "thresholds": [
        {
          "label": "Cuándo",
          "val": "Fracturas de huesos largos de miembros inferiores (sobre todo diáfisis femoral), tras un intervalo lúcido"
        },
        {
          "label": "Tríada",
          "val": "Insuficiencia respiratoria (SDRA), alteración neurológica cambiante y petequias en tórax, axila, cuello y conjuntiva"
        },
        {
          "label": "Laboratorio",
          "val": "Hipoxemia (PO2 < 60 mmHg), anemia y trombocitopenia"
        },
        {
          "label": "Radiografía de tórax",
          "val": "Imagen en «tormenta de nieve»"
        }
      ],
      "trap": "Diferir la fijación de la fractura: aumenta el riesgo.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 10",
          "texto": "El parámetro analítico de mayor valor es la presencia de hipoxemia (generalmente PO2 < 60 mmHg), habitualmente acompañada de anemia y trombocitopenia. La radiografía de tórax presenta característicamente una imagen en “tormenta de nieve” progresiva"
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 10",
          "texto": "y aumenta si se difiere la fijación quirúrgica definitiva."
        }
      ],
      "src": "cto_tm",
      "area": "Traumatología",
      "verificado": "2026-11-25"
    },
    {
      "id": "ort-f05",
      "title": "Tumores óseos: qué pensar según la edad",
      "badge": "Tumores óseos",
      "thresholds": [
        {
          "label": "Recién nacido",
          "val": "Metástasis de neuroblastoma"
        },
        {
          "label": "Infancia y adolescencia",
          "val": "Quiste óseo unicameral, condroblastoma"
        },
        {
          "label": "Hasta el adulto joven",
          "val": "Quiste aneurismático, osteosarcoma, Ewing"
        },
        {
          "label": "Adulto joven",
          "val": "Osteoma osteoide, tumor de células gigantes"
        },
        {
          "label": "Adulto",
          "val": "Condrosarcoma"
        },
        {
          "label": "Edad avanzada",
          "val": "Metástasis y mieloma"
        }
      ],
      "trap": "Olvidar que, en general, las metástasis son el tumor óseo más frecuente.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 60",
          "texto": "Recién nacido: metástasis de neuroblastoma. • Infancia y adolescencia: quiste óseo unicameral, condroblastoma. • Infancia, adolescencia y adulto joven: quiste óseo aneurismático, osteosarcoma, tumor de Ewing. • Adulto joven: osteoma osteoide, tumor de células gigantes. • Adulto: condrosarcoma. • Paciente de edad avanzada: metástasis, mieloma."
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 60",
          "texto": "El tumor óseo benign o más frecuente es el osteocondroma, el tumor óseo maligno más común lo constituyen las metástasis, y el tumor óseo maligno primario más frecuente es el mieloma, seguido en orden por osteosarcoma, sarcoma de Ewing y condrosarcoma."
        }
      ],
      "src": "cto_tm",
      "area": "Tumores óseos",
      "verificado": "2026-11-25"
    },
    {
      "id": "ort-f06",
      "title": "Tumores óseos: localización e imagen",
      "badge": "Tumores óseos",
      "thresholds": [
        {
          "label": "Epifisarios",
          "val": "Condroblastoma (niños) y tumor de células gigantes (adulto)"
        },
        {
          "label": "Diafisarios",
          "val": "Ewing, granuloma eosinófilo, adamantinoma, mieloma y metástasis"
        },
        {
          "label": "Capas de cebolla",
          "val": "Ewing (y osteomielitis)"
        },
        {
          "label": "Sol naciente y triángulo de Codman",
          "val": "Osteosarcoma"
        },
        {
          "label": "Nidus",
          "val": "Osteoma osteoide"
        },
        {
          "label": "Calcificaciones",
          "val": "Tumores condrales (condroblastoma, encondroma, condrosarcoma)"
        }
      ],
      "trap": "Olvidar que la mayoría de los tumores asientan en la metáfisis: lo epifisario o diafisario orienta.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 61",
          "texto": "La mayor parte de los tumores asientan en las metáfisis de los huesos, pero existen ciertas localizaciones que orientan hacia ciertos tumores: • Tumores típicamente epifisarios: condroblastoma (niños) y tumor de células gigantes (adulto). • Tumores típicamente diafisarios: sarcoma de Ewing, granuloma eosinófilo, adamantinoma (especialmente en la tibia), mieloma y metástasis"
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 61",
          "texto": "Finas láminas superpuestas (imagen en capas de cebolla, como en el tumor de Ewing y la osteomielitis)"
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 61",
          "texto": "o de las zonas de despegamiento perióstico (triángulo de Codman), como en el osteosarcoma."
        },
        {
          "donde": "Manual CTO 14.ª ed., Traumatología, p. 61",
          "texto": "Nidus (zona radiotransparente rodeada de un halo de formación de hueso y engrosamiento cortical): osteoma osteoide. • Calcificaciones: tumores de estirpe condral (condroblastoma, encondroma, condrosarcoma)."
        }
      ],
      "src": "cto_tm",
      "area": "Tumores óseos",
      "verificado": "2026-11-25"
    }
  ],
  "tarjetas": [],
  "revision": "verificada"
});
