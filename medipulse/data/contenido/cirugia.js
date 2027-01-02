// Cirugía: contenido incluido en la app · paquete "starter" (versión gratuita, una de las 4 básicas).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los "id" nunca se cambian ni se reutilizan: el progreso de cada usuario se guarda con ellos.
// Los nuevos usan el prefijo de la especialidad: cir-c01 (casos), cir-f01 (fichas), cir-t01 (tarjetas).
// Anestesiología y Otorrinolaringología se separaron a su propio archivo (tests/contenido.spec.js: IDS_MOVIDOS); sus ids cir-c* se conservan.
MP_CONTENIDO.agregar({
  "especialidad": "Cirugía",
  "prefijo": "cir",
  "paquete": "starter",
  "actualizado": "2027-01-02",
  "casos": [
    {
      "id": 6,
      "tipo": "conducta",
      "topic": "Abdomen Agudo · Vesícula",
      "difficulty": "dificil",
      "src": "tg18",
      "vignette": "Mujer de 46 años consulta por dolor en hipocondrio derecho de 36 horas, fiebre de 38.4°C y vómitos. <span class='hy'>Signo de Murphy positivo</span>. Leucocitos 15.200/mm³. Ecografía: litiasis vesicular, pared engrosada de 5 mm y líquido pericolecístico. <span class='hy'>Bilirrubina total y fosfatasa alcalina normales</span>. ¿Conducta?",
      "options": [
        "CPRE urgente antes de cualquier intervención quirúrgica",
        "Colangiorresonancia antes de operar para descartar coledocolitiasis",
        "Colecistostomía percutánea como tratamiento definitivo",
        "Antibioticoterapia IV + colecistectomía laparoscópica temprana"
      ],
      "correct": 3,
      "whyCorrect": "Tiene un signo local (Murphy), signos sistémicos (fiebre, leucocitosis) e imagen característica: colecistitis aguda definitiva según TG18, sin colestasis. Es leve (grado I) y la paciente tolera la cirugía, así que TG18 indica colecistectomía laparoscópica pronto tras el inicio.",
      "pearl": "TG18 propone la cirugía temprana en quien la tolera, sin importar exactamente cuánto tiempo pasó desde el inicio (ya no exige el límite estricto de 72 h).",
      "trap": "Diferir la colecistectomía varias semanas en una paciente que tolera la cirugía.",
      "cita": [
        {
          "donde": "TG18, criterios diagnósticos de colecistitis aguda (tabla 1)",
          "texto": "A. Local signs of inflammation etc. (1) Murphy’s sign, (2) RUQ mass/pain/tenderness B. Systemic signs of inflammation etc. (1) Fever, (2) elevated CRP, (3) elevated WBC count C. Imaging findings Imaging findings characteristic of acute cholecystitis Suspected diagnosis: one item in A + one item in B Definite diagnosis: one item in A + one item in B + C"
        },
        {
          "donde": "TG18, algoritmo de manejo: grado I",
          "texto": "Grade I (mild) AC: Lap-C should ideally be performed soon after onset if the CCI and ASA-PS scores suggest the patient can withstand surgery."
        },
        {
          "donde": "TG18, algoritmo de manejo: pregunta 3 (recomendación 2, nivel B)",
          "texto": "If a patient is deemed capable of withstanding surgery for AC, we propose early surgery regardless of exactly how much time has passed since onset."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: no hay colestasis (bilirrubina y fosfatasa normales); es una colecistitis aguda leve.",
        "No: sin datos de colangitis ni de obstrucción biliar no se pide de rutina; la colecistitis se opera de forma temprana.",
        "No: se reserva para pacientes de alto riesgo quirúrgico; esta paciente puede operarse de forma temprana.",
        "Correcta: colecistitis aguda grado I: antibiótico y colecistectomía laparoscópica temprana."
      ],
      "estado": "pendiente"
    },
    {
      "id": 10,
      "tipo": "conducta",
      "topic": "Trauma · Tórax",
      "difficulty": "dificil",
      "src": "nice_tr",
      "vignette": "Joven sufre herida por arma blanca en hemitórax derecho. Llega con <span class='hy'>disnea severa, PA 70/40 mmHg, ingurgitación yugular, desviación traqueal a la izquierda y abolición del murmullo vesicular derecho</span>. ¿Acción inmediata?",
      "options": [
        "Pericardiocentesis subxifoidea guiada por ecografía en la sala de reanimación",
        "Radiografía de tórax portátil urgente para confirmar el diagnóstico antes de actuar",
        "Descompresión torácica inmediata y luego tubo de tórax",
        "Intubación orotraqueal con presión positiva antes de descomprimir el tórax"
      ],
      "correct": 2,
      "whyCorrect": "Es un neumotórax a tensión con inestabilidad hemodinámica (hipotensión, ingurgitación yugular, desviación traqueal y murmullo abolido). NICE indica descomprimir antes de cualquier imagen, con toracostomía abierta seguida de tubo de tórax.",
      "pearl": "NICE: preferir la toracostomía abierta a la descompresión con aguja si hay experiencia, y vigilar la recurrencia después de descomprimir.",
      "trap": "Pedir una radiografía antes de descomprimir a un paciente inestable.",
      "cita": [
        {
          "donde": "Recomendación 1.4.1",
          "texto": "In patients with tension pneumothorax, perform chest decompression before imaging only if they have either haemodynamic instability or severe respiratory compromise."
        },
        {
          "donde": "Recomendación 1.4.2",
          "texto": "Perform chest decompression using open thoracostomy followed by a chest drain in patients with tension pneumothorax."
        },
        {
          "donde": "Recomendaciones 1.3.5 y 1.3.6 (prehospitalario)",
          "texto": "Use open thoracostomy instead of needle decompression if the expertise is available, followed by a chest drain via the thoracostomy in patients who are breathing spontaneously. · Observe patients after chest decompression for signs of recurrence of the tension pneumothorax."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: la desviación traqueal y el murmullo abolido indican neumotórax a tensión, no taponamiento.",
        "No: con inestabilidad se descomprime antes de cualquier imagen.",
        "Correcta: descompresión torácica inmediata y luego tubo de tórax.",
        "No: con neumotórax a tensión e inestabilidad se descomprime de inmediato."
      ],
      "estado": "pendiente"
    },
    {
      "id": 15,
      "tipo": "conducta",
      "topic": "Abdomen Agudo · Apendicitis",
      "difficulty": "residencia",
      "src": "wses_app",
      "vignette": "Hombre de 21 años con <span class='hy'>dolor periumbilical que migró a fosa ilíaca derecha</span> hace 14 horas, anorexia, náuseas, T° 37.9°C, Blumberg positivo y leucocitos 14.500/mm³ con neutrofilia. ¿Conducta?",
      "options": [
        "Apendicectomía laparoscópica en las primeras 24 horas",
        "Tomografía de abdomen y pelvis con contraste, y operar solo si es positiva",
        "Metronidazol oral ambulatorio, sin cirugía",
        "Alta con analgésicos y control en 24 horas si persiste el dolor"
      ],
      "correct": 0,
      "whyCorrect": "Es un cuadro típico de apendicitis aguda no complicada. La WSES 2025 recomienda la apendicectomía laparoscópica dentro de las 24 horas del ingreso, con una sola dosis de antibiótico profiláctico antes de la cirugía y sin antibiótico posoperatorio.",
      "pearl": "WSES 2025: el antibiótico sin cirugía es una alternativa en el adulto con apendicitis no complicada, con vigilancia clínica y decisión compartida. Para estratificar el riesgo recomienda las escalas AIR, AAS y PAS.",
      "trap": "Dejar antibiótico después de operar una apendicitis no complicada: la WSES 2025 lo desaconseja.",
      "cita": [
        {
          "donde": "Recomendación 9.1 (fuerte, certeza moderada)",
          "texto": "We recommend performing laparoscopic appendectomy within 24 hours of hospital admission in adult patients with uncomplicated acute appendicitis who have been selected for surgical management."
        },
        {
          "donde": "Recomendación 15.1 (fuerte, certeza moderada)",
          "texto": "We recommend administering a single dose of preoperative prophylactic antibiotics to adult patients with uncomplicated acute appendicitis undergoing laparoscopic appendectomy to reduce the risk of surgical site infections and postoperative intra-abdominal abscess."
        },
        {
          "donde": "Recomendación 17.1 (condicional, certeza baja)",
          "texto": "In adult patients with uncomplicated acute appendicitis undergoing laparoscopic appendectomy, we suggest against administering postoperative antibiotics."
        },
        {
          "donde": "Recomendación 5.1 (condicional, certeza moderada)",
          "texto": "We suggest the use of antibiotics as an alternative to appendectomy for the treatment of uncomplicated appendicitis in adult patients, provided there is appropriate clinical monitoring and shared decision-making."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: apendicectomía laparoscópica en las primeras 24 horas del ingreso.",
        "No: con cuadro clásico y leucocitosis el diagnóstico es clínico y no se retrasa la cirugía por imágenes adicionales.",
        "No: el metronidazol solo no cubre los gérmenes de la apendicitis y el cuadro requiere apendicectomía temprana.",
        "No: es una apendicitis; se opera en las primeras 24 horas."
      ]
    },
    {
      "id": 24,
      "tipo": "conducta",
      "topic": "Vía biliar · Colangitis",
      "difficulty": "dificil",
      "src": "tg18",
      "vignette": "Hombre de 66 años con fiebre de 39 °C, <span class='hy'>ictericia y dolor en hipocondrio derecho</span>. Además está confuso y con PA 82/50 mmHg. Bilirrubina 6.8 mg/dL. Ecografía: colédoco dilatado de 11 mm con litiasis. ¿Conducta?",
      "options": [
        "Reanimación + antibióticos IV + drenaje biliar urgente (CPRE)",
        "Antibióticos orales y CPRE electiva en 6 semanas",
        "Colecistectomía laparoscópica urgente",
        "Colangiorresonancia antes de cualquier tratamiento"
      ],
      "correct": 0,
      "whyCorrect": "Es una colangitis aguda definitiva (fiebre, ictericia y dilatación biliar con litiasis) con alteración de la conciencia, que es disfunción neurológica: grado III (grave) según TG18. El tratamiento es soporte, antibiótico y drenaje biliar temprano; la CPRE drena la vía y trata la causa.",
      "pearl": "La tríada de Charcot es muy específica pero poco sensible; TG18 no la usa como criterio diagnóstico. Antibiótico de 4 a 7 días una vez controlado el foco.",
      "trap": "Ir directo a la colecistectomía: la urgencia es drenar la vía biliar, no quitar la vesícula.",
      "cita": [
        {
          "donde": "TG18, criterios diagnósticos de colangitis aguda (tabla 2)",
          "texto": "A. Systemic inflammation A-1. Fever and/or shaking chills A-2. Laboratory data: evidence of inflammatory response B. Cholestasis B-1. Jaundice B-2. Laboratory data: abnormal liver function tests C. Imaging C-1. Biliary dilatation C-2. Evidence of the etiology on imaging (stricture, stone, stent etc.) Suspected diagnosis: one item in A + one item in either B or C Definite diagnosis: one item in A, one item in B and one item in C"
        },
        {
          "donde": "TG18, gravedad de la colangitis (tabla 4)",
          "texto": "“Grade III” acute cholangitis is defined as acute cholangitis that is associated with the onset of dysfunction at least in any one of the following organs/systems: 1. Cardiovascular dysfunction: hypotension requiring dopamine ≥5 µg/kg per min, or any dose of norepinephrine 2. Neurological dysfunction: disturbance of consciousness 3. Respiratory dysfunction: PaO2/FiO2 ratio <300 …"
        },
        {
          "donde": "TG18, gravedad de la colangitis",
          "texto": "Early diagnosis, early biliary drainage and/or treatment for etiology, and antimicrobial administration are fundamental treatment for acute cholangitis classified not only “Grade III (severe)” and “Grade II (moderate)” but also “Grade I (mild)”."
        },
        {
          "donde": "TG18, terapia antimicrobiana (recomendación 1, nivel C)",
          "texto": "Once the source of infection is controlled, antimicrobial therapy for patients with acute cholangitis is recommended for the duration of 4 to 7 days."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: colangitis grado III: reanimación, antibiótico y drenaje biliar urgente.",
        "No: es una colangitis grave; el drenaje biliar es temprano, no electivo.",
        "No: la urgencia es drenar la vía biliar, no quitar la vesícula.",
        "No: el diagnóstico ya está hecho; lo urgente es soporte, antibiótico y drenaje biliar."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c01",
      "tipo": "conducta",
      "topic": "Páncreas · Pancreatitis aguda",
      "difficulty": "residencia",
      "src": "nice_pan",
      "vignette": "Hombre de 52 años, bebedor social, con dolor epigástrico intenso irradiado a la espalda y vómitos desde hace 30 horas. Lipasa 6 veces el valor normal; la ecografía muestra colelitiasis. Al tercer día persiste con <span class='hy'>falla orgánica y criterios de pancreatitis grave</span>, sin fiebre ni signos de infección. ¿Qué indica la guía NICE?",
      "options": [
        "Iniciar meropenem profiláctico para evitar la infección de la necrosis",
        "Ayuno estricto y nutrición parenteral total hasta que mejore el dolor",
        "Nutrición enteral iniciada dentro de las 72 horas, sin antibiótico profiláctico",
        "CPRE urgente a las 24 horas aunque no haya colangitis"
      ],
      "correct": 2,
      "whyCorrect": "En la pancreatitis aguda grave o moderadamente grave, NICE indica ofrecer nutrición enteral, iniciada dentro de las 72 horas del ingreso; la parenteral solo si la enteral falla o está contraindicada. No se ofrecen antimicrobianos profilácticos.",
      "pearl": "Necrosis pancreática infectada o sospechada: abordaje endoscópico cuando sea anatómicamente posible; si no, percutáneo.",
      "trap": "Dar antibiótico «profiláctico» en la pancreatitis grave sin infección: NICE lo desaconseja. Tampoco se asume que la causa es el alcohol solo porque el paciente bebe.",
      "cita": [
        {
          "donde": "Recomendaciones 1.2.6 y 1.2.7",
          "texto": "Offer enteral nutrition to anyone with severe or moderately severe acute pancreatitis. Start within 72 hours of presentation and aim to meet their nutritional requirements as soon as possible. · Offer anyone with severe or moderately severe acute pancreatitis parenteral nutrition only if enteral nutrition has failed or is contraindicated."
        },
        {
          "donde": "Recomendación 1.2.3",
          "texto": "Do not offer prophylactic antimicrobials to people with acute pancreatitis."
        },
        {
          "donde": "Recomendaciones 1.2.8 y 1.2.9",
          "texto": "Offer people with acute pancreatitis an endoscopic approach for managing infected or suspected infected pancreatic necrosis when anatomically possible. · Offer a percutaneous approach when an endoscopic approach is not anatomically possible."
        },
        {
          "donde": "Recomendación 1.2.1",
          "texto": "Do not assume that a person's acute pancreatitis is alcohol-related just because they drink alcohol."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: NICE indica no ofrecer antimicrobianos profilácticos.",
        "No: se ofrece nutrición enteral en las primeras 72 horas; la parenteral solo si la enteral falla.",
        "Correcta: nutrición enteral en las primeras 72 horas, sin antibiótico profiláctico.",
        "No: la CPRE urgente se reserva para colangitis u obstrucción biliar persistente; la pancreatitis biliar sin ellas no la requiere."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c02",
      "tipo": "conducta",
      "topic": "Vía biliar · Coledocolitiasis",
      "difficulty": "dificil",
      "src": "udea_cir25",
      "vignette": "Mujer de 44 años con colelitiasis sintomática y bilirrubinas elevadas, <span class='hy'>sin colangitis ni pancreatitis</span>. La colangiorresonancia muestra 2 cálculos de 5 mm en el colédoco, que mide <span class='hy'>6 mm</span>, y un cístico de 5 mm. El hospital tiene cirujanos con experiencia en exploración laparoscópica de la vía biliar. ¿Cuál es la mejor conducta?",
      "options": [
        "CPRE preoperatoria y colecistectomía laparoscópica en un segundo tiempo",
        "Colecistectomía laparoscópica sola y CPRE solo si persiste la ictericia",
        "Colecistectomía laparoscópica con coledocotomía para extraer los cálculos",
        "Colecistectomía laparoscópica con exploración transcística de la vía biliar en el mismo acto"
      ],
      "correct": 3,
      "whyCorrect": "Con experiencia local, la exploración laparoscópica de la vía biliar en el mismo acto que la colecistectomía resuelve todo en un solo procedimiento, con eficacia similar a la CPRE previa y menos estancia. El abordaje transcístico es el preferido; la coledocotomía se evita cuando el colédoco mide menos de 7 mm por el riesgo de estenosis. La CPRE preoperatoria se prefiere en colangitis o pancreatitis, que esta paciente no tiene.",
      "pearl": "Coledocotomía laparoscópica: preferida con cístico < 4 mm, cálculos intrahepáticos o > 6 mm; evitarla si el colédoco mide < 7 mm (estenosis).",
      "trap": "Elegir la coledocotomía porque «limpia mejor»: con un colédoco de 6 mm aumenta el riesgo de estenosis. Y la CPRE previa no es obligatoria si no hay colangitis ni pancreatitis.",
      "cita": [
        {
          "donde": "Manejo de la coledocolitiasis por laparoscopia",
          "texto": "se debe evitar cuando hay un conducto biliar común (CBC) menor de 7 mm para reducir el riesgo de estenosis"
        },
        {
          "donde": "Manejo de la coledocolitiasis por laparoscopia",
          "texto": "excepto los pacientes con pancreatitis aguda y colangitis en los que se opta por la CPRE preoperatoria"
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "No: la CPRE preoperatoria se prefiere en colangitis o pancreatitis, que no tiene.",
        "No: con cálculos en el colédoco, la exploración en el mismo acto lo resuelve en un solo procedimiento.",
        "No: con un colédoco de 6 mm la coledocotomía aumenta el riesgo de estenosis.",
        "Correcta: colecistectomía con exploración transcística en el mismo acto."
      ]
    },
    {
      "id": "cir-c03",
      "tipo": "conducta",
      "topic": "Trauma · Recto",
      "difficulty": "dificil",
      "src": "udea_cir25",
      "vignette": "Hombre de 27 años con herida por arma de fuego de trayectoria transpélvica, <span class='hy'>hemodinámicamente estable</span> y sin irritación peritoneal. La tomografía y la proctoscopia rígida muestran una lesión del recto <span class='hy'>extraperitoneal que compromete menos del 25 % de la circunferencia</span>. ¿Cuál es la conducta?",
      "options": [
        "Colostomía derivativa, drenaje presacro y lavado del recto distal",
        "Resección del segmento lesionado y anastomosis primaria",
        "Laparotomía exploratoria y colostomía terminal",
        "Manejo conservador o reparación primaria, sin colostomía ni lavado distal"
      ],
      "correct": 3,
      "whyCorrect": "La lesión extraperitoneal no destructiva (< 25 % de la circunferencia) se maneja de forma conservadora o con reparación primaria; las guías favorecen no hacer ostomía. Las «cuatro D» (desbridamiento, derivación, drenaje y lavado distal) ya no son la regla: el lavado distal se asocia a más morbilidad infecciosa y el drenaje presacro no se recomienda de rutina en lesiones no destructivas.",
      "pearl": "Recto extraperitoneal: > 25 % de la circunferencia (destructiva) → colostomía; < 25 % (no destructiva) → conservador o reparación primaria, sin ostomía.",
      "trap": "Aplicar las «cuatro D» de la guerra: el lavado del recto distal puede aumentar la mortalidad y la morbilidad infecciosa.",
      "cita": [
        {
          "donde": "Trauma de recto, abordaje inicial para el cirujano general",
          "texto": "En caso de que la lesión afecte menos del 25 % de la circunferencia (lesión no destructiva), se puede optar por un manejo conservador o una reparación primaria (1). Actualmente, las guías favorecen la no realización de ostomías en lesiones no destructivas"
        },
        {
          "donde": "Trauma de recto, abordaje inicial para el cirujano general",
          "texto": "el lavado rectal puede estar asociado a mayor mortalidad y morbilidad infecciosa en comparación con la no realización de lavado"
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "No: las «cuatro D» ya no son la regla; el lavado distal se asocia a más morbilidad infecciosa.",
        "No: la lesión no destructiva se maneja de forma conservadora o con reparación primaria.",
        "No: las guías favorecen no hacer ostomía en lesiones no destructivas.",
        "Correcta: lesión extraperitoneal de menos del 25 %: conservador o reparación primaria, sin ostomía."
      ]
    },
    {
      "id": "cir-c04",
      "tipo": "datos",
      "topic": "Infecciones · Gangrena de Fournier",
      "difficulty": "dificil",
      "src": "udea_cir25",
      "vignette": "Hombre de 61 años con diabetes mal controlada, 3 días de dolor perineal <span class='hy'>desproporcionado al examen</span>, edema escrotal y crepitación al palpar. Está febril y taquicárdico. El puntaje LRINEC calculado es de 5. Se inicia la reanimación y el antibiótico de amplio espectro. ¿En cuánto tiempo debe hacerse el desbridamiento quirúrgico?",
      "options": [
        "Ninguno por ahora: un LRINEC menor de 6 descarta la fascitis necrosante",
        "Solo si la resonancia confirma gas en la fascia o en el tejido blando",
        "Después de 48 horas de antibiótico, cuando se delimite bien la necrosis",
        "En las primeras 6 a 12 horas, y repetir cada 24 a 72 horas"
      ],
      "correct": 3,
      "whyCorrect": "La gangrena de Fournier es una emergencia quirúrgica: el desbridamiento agresivo en las primeras 6 a 12 horas, repetido cada 24 a 72 horas hasta no encontrar más necrosis, junto con antibiótico de amplio espectro temprano, es lo que reduce la mortalidad. Un LRINEC menor de 6 no la descarta (sensibilidad cercana al 68 %) y las imágenes no deben demorar la cirugía.",
      "pearl": "Fournier: reanimación + antibiótico de amplio espectro + desbridamiento en 6 a 12 h, repetido cada 24 a 72 h. Las escalas y las imágenes apoyan, no deciden ni retrasan.",
      "trap": "Confiarse de un LRINEC bajo: con probabilidad pretest del 50 %, un puntaje menor de 6 deja una probabilidad postest cercana al 27 %. Es una escala para sumar sospecha, no para descartar.",
      "cita": [
        {
          "donde": "Gangrena de Fournier, ¿qué hay de nuevo en su manejo?",
          "texto": "Se recomienda realizar la intervención quirúrgica en las primeras 6 a 12 horas del diagnóstico, la cirugía debe ser agresiva, con retiro de todo el tejido necrótico presente, y repetida cada 24 a 72 horas hasta que no haya tejido necrótico adicional"
        },
        {
          "donde": "Gangrena de Fournier, ¿qué hay de nuevo en su manejo?",
          "texto": "un puntaje menor de 6 no reduce significativamente la probabilidad post- test de fascitis necrosante en pacientes con moderado riesgo, en la medida que un paciente pre-test tiene probabilidad de 50 % y con LRINEC continúa con riesgo del 27,3 %"
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "No: un LRINEC menor de 6 no descarta la fascitis necrosante.",
        "No: las imágenes no deben demorar la cirugía.",
        "No: el desbridamiento se hace en las primeras 6 a 12 horas.",
        "Correcta: desbridamiento agresivo en 6 a 12 horas, repetido cada 24 a 72 horas."
      ]
    },
    {
      "id": "cir-c05",
      "tipo": "conducta",
      "topic": "Tórax · Nódulo pulmonar solitario",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Mujer de 56 años, no fumadora, a quien se le hizo una tomografía de abdomen por dolor lumbar. En la base pulmonar derecha aparece un <span class='hy'>nódulo sólido de 7 mm, de bordes lisos</span>, sin otros hallazgos. ¿Qué conducta es la adecuada?",
      "options": [
        "PET-CT para definir si es metabólicamente activo",
        "Biopsia percutánea guiada por tomografía",
        "Seguimiento con tomografía de tórax, sin PET ni biopsia",
        "Resección quirúrgica diagnóstica y terapéutica"
      ],
      "correct": 2,
      "whyCorrect": "Los nódulos sólidos de 8 mm o menos son difícilmente accesibles a la biopsia y el PET tiene muy baja sensibilidad en ese tamaño, por lo que la Sociedad de Fleischner propone observación con tomografía. Además, el riesgo de malignidad de un nódulo de 6 a 8 mm es de apenas 1 a 2 %.",
      "pearl": "Nódulo sólido ≤ 8 mm → vigilancia con TC. > 8 mm → según la probabilidad de malignidad: baja, seguimiento; intermedia, PET (o biopsia); alta, cirugía previa biopsia.",
      "trap": "Pedir un PET a un nódulo pequeño: en ≤ 8 mm su sensibilidad es muy baja y un resultado negativo no tranquiliza.",
      "cita": [
        {
          "donde": "Nódulo pulmonar solitario: enfoque diagnóstico",
          "texto": "Los NPS sólidos ≤8 mm son difícilmente accesibles a las técnicas de biopsia y el PET tiene muy baja sensibilidad, por lo que se propone según las recomendaciones de la Sociedad de Fleischner una pauta de observación"
        },
        {
          "donde": "Nódulo pulmonar solitario: enfoque diagnóstico",
          "texto": "La probabilidad de malignidad es inferior a 1 % para los NP menores de 6 mm y del 1 - 2 % para los de 6 - 8 mm"
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "No: en nódulos de 8 mm o menos el PET tiene muy baja sensibilidad.",
        "No: los nódulos de 8 mm o menos son difícilmente accesibles a la biopsia.",
        "Correcta: nódulo sólido de 8 mm o menos: seguimiento con tomografía.",
        "No: en nódulos sólidos de 8 mm o menos se propone observación; el riesgo de malignidad es de 1 a 2 %."
      ]
    },
    {
      "id": "cir-c06",
      "tipo": "diagnostico",
      "topic": "Infecciones · Sitio operatorio",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Hombre de 38 años, día 6 después de una apendicectomía abierta. La herida está eritematosa en sus bordes y drena pus. Al abrirla, la infección <span class='hy'>compromete la piel, el tejido celular subcutáneo y la fascia</span>; la cavidad abdominal no tiene colecciones en la ecografía. ¿Cuál es el diagnóstico?",
      "options": [
        "Infección del sitio operatorio incisional superficial",
        "Infección del sitio operatorio de órgano-espacio",
        "Infección del sitio operatorio incisional profunda",
        "No es infección del sitio operatorio porque ocurrió después del día 5"
      ],
      "correct": 2,
      "whyCorrect": "La infección del sitio operatorio se define dentro de los primeros 30 días de la cirugía (90 si hay material protésico). Es incisional superficial si afecta solo piel y tejido celular subcutáneo; si compromete tejidos superficiales y profundos, como la fascia, es incisional profunda. Es de órgano-espacio cuando afecta el órgano o la cavidad manipulada.",
      "pearl": "ISO superficial: abrir y lavar la herida; antibiótico solo si hay celulitis importante o signos sistémicos (fiebre, leucocitos > 12.000). Profunda u órgano-espacio: control del foco y antibiótico dirigido.",
      "trap": "Clasificarla como superficial porque «la herida drena pus»: lo que define la clase es la capa más profunda comprometida.",
      "cita": [
        {
          "donde": "¿Qué hay de nuevo en infección de sitio operatorio?",
          "texto": "dentro de los primeros 30 días después de la cirugía o 90 días en caso de implantación de material protésico"
        },
        {
          "donde": "¿Qué hay de nuevo en infección de sitio operatorio?",
          "texto": "Si se evidencia que la infección involucra tejidos superficiales y profundos, se considera ISO incisional profunda."
        },
        {
          "donde": "¿Qué hay de nuevo en infección de sitio operatorio?",
          "texto": "los antibióticos están indicados únicamente cuando hay eritema considerable de la piel u otros signos de celulitis o cuando hay signos sistémicos de infección como fiebre o leucocitosis (mayor a 12.000 cel/mm3)"
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "No: compromete también la fascia; eso la hace incisional profunda.",
        "No: no hay colecciones en la cavidad; no compromete el órgano o espacio manipulado.",
        "Correcta: compromete piel, subcutáneo y fascia: incisional profunda.",
        "No: la infección del sitio operatorio se define dentro de los primeros 30 días."
      ]
    },
    {
      "id": "cir-c07",
      "tipo": "conducta",
      "topic": "Vascular · Disección aguda de aorta",
      "difficulty": "residencia",
      "src": "udea_urg26",
      "vignette": "Hombre de 58 años, hipertenso, con dolor torácico desgarrante irradiado a la espalda. PA <span class='hy'>186/104 mmHg, FC 108 lpm</span>. La angiotomografía confirma una disección aguda de aorta. Mientras se define la conducta quirúrgica, ¿cuál es el primer fármaco?",
      "options": [
        "Nitroprusiato IV como primera medida, para bajar rápido la presión arterial",
        "Hidralazina IV en bolo para bajar la presión rápidamente",
        "Enalaprilato IV como primera medida",
        "Betabloqueador IV (esmolol, labetalol o metoprolol) hasta FC 60 a 70"
      ],
      "correct": 3,
      "whyCorrect": "En la disección aórtica lo que mata es el impulso del ventrículo sobre la pared, no el valor aislado de la presión: el manejo es antiimpulso. Primero un betabloqueador IV para llevar la FC a 60 a 70 lpm; si persiste la hipertensión, se añade un vasodilatador IV, evitando la taquicardia refleja. Meta de PAS: 100 a 120 mmHg. La analgesia IV potente es parte del manejo.",
      "pearl": "Disección aórtica: primero frecuencia (betabloqueador, FC 60–70), después presión (vasodilatador, PAS 100–120), y analgesia potente.",
      "trap": "Empezar con un vasodilatador solo: la taquicardia refleja aumenta el estrés sobre la pared aórtica.",
      "cita": [
        {
          "donde": "Manejo médico emergente de la disección aguda de aorta",
          "texto": "En la disección aguda de aorta, lo que mata al paciente es el impulso del ventrículo sobre la pared aórtica, no el valor aislado de la presión arterial, por esto el objetivo es el manejo antiimpulso, no solo “antihipertensivo”."
        },
        {
          "donde": "Manejo médico emergente de la disección aguda de aorta",
          "texto": "se debe iniciar beta-bloqueadores intravenosos como primera medida, si persiste hipertensión tras el control de la frecuencia, se pueden añadir vasodilatadores intravenosos, evitando la taquicardia refleja."
        },
        {
          "donde": "Manejo médico emergente de la disección aguda de aorta",
          "texto": "Metas: Frecuencia Cardiaca: 60 a 70 lpm Presión arterial sistólica 100 - 120 mmHg"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: un vasodilatador solo produce taquicardia refleja; primero el betabloqueador.",
        "No: los vasodilatadores directos aumentan la taquicardia y el estrés de la pared aórtica; primero se da un betabloqueador.",
        "No: primero se baja la frecuencia cardiaca; un vasodilatador solo aumenta la fuerza de eyección contra la pared aórtica.",
        "Correcta: betabloqueador IV hasta FC de 60 a 70; después, vasodilatador si hace falta."
      ]
    },
    {
      "id": "cir-c08",
      "tipo": "conducta",
      "topic": "Vascular · Isquemia aguda de extremidades",
      "difficulty": "residencia",
      "src": "udea_urg26",
      "vignette": "Mujer de 74 años con fibrilación auricular sin anticoagulación. Desde hace 4 horas tiene dolor y frialdad en la pierna derecha. Hay <span class='hy'>pérdida sensitiva por encima de los dedos y debilidad leve</span> del pie; el Doppler arterial es inaudible. ¿Cuál es la conducta?",
      "options": [
        "Heparina no fraccionada IV y revascularización urgente",
        "Ácido acetilsalicílico, analgesia y Doppler programado en 48 horas",
        "Ejercicio supervisado y cilostazol, como en la claudicación intermitente",
        "Amputación primaria por pérdida irreversible del tejido"
      ],
      "correct": 0,
      "whyCorrect": "Es una isquemia aguda Rutherford IIb: pérdida sensitiva por encima de los dedos y debilidad leve a moderada, con la extremidad salvable si se trata urgentemente. Se anticoagula de inmediato con heparina no fraccionada (bolo de 80 UI/kg e infusión de 18 UI/kg/h) y se revasculariza. La amputación se plantea en el estadio III (anestesia y parálisis completas).",
      "pearl": "Rutherford: I sin amenaza; IIa salvable si se trata rápido; IIb salvable si se trata urgente (pérdida sensitiva más allá de los dedos, debilidad); III daño irreversible.",
      "trap": "Tratarla como una claudicación crónica o esperar estudios: el tiempo define si la extremidad se salva.",
      "cita": [
        {
          "donde": "Manejo médico de la isquemia aguda de extremidades",
          "texto": "Es una urgencia vascular que requiere reconocimiento rápido e implementación temprana de terapias de revascularización inmediata para preservar la viabilidad de la extremidad."
        },
        {
          "donde": "Manejo médico de la isquemia aguda de extremidades",
          "texto": "IIb Extremidad salvable si se trata urgentemente Pérdida sensorial (por encima de los dedos), debilidad motora leve o moderada. Doppler usualmente inaudible."
        },
        {
          "donde": "Manejo médico de la isquemia aguda de extremidades",
          "texto": "Bolo inicial: 80 UI/kg IV Infusión continua: 18 UI/kg/h, ajustada según TPTa"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: isquemia aguda IIb: heparina no fraccionada IV y revascularización urgente.",
        "No: es una urgencia vascular; esperar estudios pone en riesgo la extremidad.",
        "No: tratarla como una claudicación crónica es la trampa.",
        "No: la amputación se plantea en el estadio III; esta extremidad (IIb) es salvable."
      ]
    },
    {
      "id": "cir-c09",
      "tipo": "datos",
      "topic": "Esófago · Barrett con displasia de bajo grado",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Hombre de 58 años con reflujo crónico. La endoscopia de alta definición con biopsias muestra <span class='hy'>esófago de Barrett con displasia de bajo grado</span>, confirmada por el patólogo. ¿Cuándo es el siguiente control?",
      "options": [
        "Endoscopia con biopsias en 6 meses",
        "Endoscopia en 3 a 5 años, como en el Barrett sin displasia",
        "Esofagectomía, por el riesgo de cáncer",
        "Solo inhibidor de bomba, sin más endoscopias"
      ],
      "correct": 0,
      "whyCorrect": "Con Barrett y displasia de bajo grado, el Colegio Americano de Gastroenterología recomienda una nueva endoscopia con biopsias a los 6 meses del diagnóstico; si persiste, otra al año y luego anual. La progresión anual a adenocarcinoma es de 0,54 % con displasia de bajo grado, frente a 0,2 a 0,5 % sin displasia y 1,73 % con alto grado.",
      "pearl": "Factores de progresión del Barrett: sexo masculino, displasia de bajo grado y segmento más largo. La endoscopia índice debe ser de alta calidad (alta definición y cromoendoscopia).",
      "trap": "Vigilarlo como un Barrett sin displasia, o saltar a la esofagectomía.",
      "cita": [
        {
          "donde": "Esófago de Barrett desde el consultorio",
          "texto": "Ante el hallazgo de esófago de Barrett con displasia de bajo grado la recomendación del colegio americano de gastroenterología es realizar un nuevo control endoscópico y toma de biopsia en 6 meses desde el diagnóstico."
        },
        {
          "donde": "Esófago de Barrett desde el consultorio",
          "texto": "la tasa anual de progresión a adenocarcinoma de esófago para aquellos pacientes sin displasia era de 0,2 al 0,5 %, con displasia de bajo grado 0,54 % y de alto grado 1,73 %"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: displasia de bajo grado: nueva endoscopia con biopsias a los 6 meses.",
        "No: el control cada 3 a 5 años es para el Barrett sin displasia.",
        "No: lo indicado es vigilancia endoscópica a los 6 meses; la progresión anual es de 0,54 %.",
        "No: con displasia de bajo grado se hace una nueva endoscopia con biopsias a los 6 meses."
      ]
    },
    {
      "id": "cir-c10",
      "tipo": "conducta",
      "topic": "Cirugía pediátrica · Invaginación intestinal",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Niño de 14 meses con episodios de llanto intenso y encogimiento de piernas, vómito y deposición con moco y sangre. La ecografía muestra el <span class='hy'>signo de la dona</span>. Está <span class='hy'>hemodinámicamente estable</span>, sin signos de peritonitis. ¿Cuál es el tratamiento de primera línea?",
      "options": [
        "Laparotomía y reducción manual de inmediato",
        "Colon por enema con bario para confirmar y luego cirugía",
        "Reducción con enema guiado por ecografía",
        "Observar 24 horas: muchas se reducen solas"
      ],
      "correct": 2,
      "whyCorrect": "En el niño estable, la primera línea es la reducción radiológica: un enema de aire, agua o contraste hidrosoluble guiado por imagen, de preferencia ecografía. La cirugía inmediata se reserva para el paciente inestable o con peritonitis o perforación. El colon por enema con bario quedó desplazado por la ecografía, porque es invasivo e irradia.",
      "pearl": "Invaginación: el 75 % ocurre en los primeros 2 años y el 95 % es idiopática. Después de los 3 años, buscar una «cabeza» de invaginación (Meckel, pólipo, linfoma, púrpura de Henoch-Schönlein).",
      "trap": "Ir directo a cirugía en un niño estable.",
      "cita": [
        {
          "donde": "Abdomen agudo del menor de 5 años, todo un reto diagnóstico",
          "texto": "en un paciente estable, la primera línea es la reducción radiológica, que consiste en un enema de aire, agua o contraste hidrosoluble guiado por imagen, ya sea fluoroscopia o ecografía, esta última de elección."
        },
        {
          "donde": "Abdomen agudo del menor de 5 años, todo un reto diagnóstico",
          "texto": "el 75 % ocurre en los primeros dos años de vida y el 90 % en los primeros tres. El 95 % de los casos son idiopáticos"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: la cirugía inmediata se reserva para el niño inestable o con peritonitis o perforación.",
        "No: el colon por enema con bario quedó desplazado por la ecografía, porque es invasivo e irradia.",
        "Correcta: en el niño estable, reducción con enema guiado por ecografía.",
        "No: la primera línea en el niño estable es la reducción radiológica."
      ]
    },
    {
      "id": "cir-c11",
      "tipo": "conducta",
      "topic": "Abdomen Agudo · Apendicitis no complicada",
      "difficulty": "basica",
      "src": "udea_cir25",
      "vignette": "Mujer de 25 años operada por apendicitis aguda. En la apendicectomía laparoscópica se encuentra un <span class='hy'>apéndice inflamado sin perforación ni peritonitis</span>. Recibió la profilaxis antes de la cirugía. ¿Qué antibiótico indicas después?",
      "options": [
        "Ninguno en el posoperatorio",
        "Ceftriaxona y metronidazol IV por 5 días",
        "Amoxicilina-clavulanato oral por 7 días",
        "Ciprofloxacino y metronidazol oral por 10 días"
      ],
      "correct": 0,
      "whyCorrect": "En la apendicitis no complicada no se requieren antibióticos en el posoperatorio. La forma complicada, con perforación o peritonitis, sí se beneficia de 4 a 5 días de antibiótico después de la cirugía.",
      "pearl": "Apendicitis no complicada sin apendicolito: el manejo no operatorio con antibióticos es una alternativa que se discute con el paciente (WSES 2025).",
      "trap": "Prolongar el antibiótico en una apendicitis no complicada «por seguridad».",
      "cita": [
        {
          "donde": "¿Qué hay de nuevo en apendicitis aguda?",
          "texto": "En apendicitis no complicada no se requieren antibióticos en el postoperatorio"
        },
        {
          "donde": "¿Qué hay de nuevo en apendicitis aguda?",
          "texto": "estos pacientes si se benefician de tratamiento antibiótico postquirúrgico de 4-5 días"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: en la apendicitis no complicada no se requieren antibióticos en el posoperatorio.",
        "No: los 4 a 5 días de antibiótico son para la apendicitis complicada.",
        "No: en la apendicitis no complicada no se requieren antibióticos en el posoperatorio.",
        "No: en la apendicitis no complicada no se requieren antibióticos en el posoperatorio."
      ]
    },
    {
      "id": "cir-c12",
      "tipo": "conducta",
      "topic": "Cirugía pediátrica · Cuerpo extraño",
      "difficulty": "basica",
      "src": "udea_cir25",
      "vignette": "Niña de 3 años que se tragó una moneda hace 3 horas. Está <span class='hy'>asintomática</span>, come y traga bien. La radiografía muestra la moneda <span class='hy'>en el estómago</span>. ¿Qué haces?",
      "options": [
        "Endoscopia hoy para extraerla",
        "Laxante y enema para acelerar la salida",
        "Observar en casa y controlar que salga",
        "Cirugía si no sale en 24 horas"
      ],
      "correct": 2,
      "whyCorrect": "Las monedas suelen pasar solas al estómago y salen espontáneamente en un máximo de 4 semanas. Solo requieren extracción si dan síntomas, si están en el esófago al evaluarlas o si no avanzan en 3 a 4 días.",
      "pearl": "Las pilas y los imanes son distintos: una pila puede producir necrosis por presión, descarga eléctrica y fuga alcalina; varios imanes atrapan asas y las perforan.",
      "trap": "Extraer de rutina una moneda que ya está en el estómago y no da síntomas.",
      "cita": [
        {
          "donde": "Ingesta de cuerpo extraño en pediatría",
          "texto": "Monedas: Por lo general, estas pasan espontáneamente al estómago y en un tiempo máximo de 4 semanas presentan salida espontánea. Sólo requiere extracción vía endoscópica o quirúrgica aquellas que: • Producen síntomas. • Que estén en el esófago al momento de la evaluación. • Si el objeto no avanza durante 3 – 4 días."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: una moneda en el estómago sin síntomas no se extrae de rutina.",
        "No: las monedas salen solas en un máximo de 4 semanas; se observa.",
        "Correcta: asintomática y en el estómago: observar; sale sola en un máximo de 4 semanas.",
        "No: se extrae solo si da síntomas, está en el esófago o no avanza en 3 a 4 días."
      ]
    },
    {
      "id": "cir-c13",
      "tipo": "conducta",
      "topic": "Coloproctología · Absceso anorrectal",
      "difficulty": "basica",
      "src": "udea_cir25",
      "vignette": "Hombre de 42 años, diabético, con 3 días de dolor anal pulsátil y una masa fluctuante, roja y caliente <span class='hy'>junto al borde anal</span>. Febrícula. ¿Cuál es el tratamiento?",
      "options": [
        "Antibiótico oral por 10 días y control",
        "Baños de asiento, analgésicos y control",
        "Fistulotomía en el mismo acto quirúrgico",
        "Drenaje quirúrgico del absceso"
      ],
      "correct": 3,
      "whyCorrect": "El tratamiento de los abscesos anorrectales es el drenaje quirúrgico, con la incisión sobre el área más fluctuante y lo más cerca posible del borde anal, para que una posible fístula sea corta, sin dañar el esfínter. El empaquetamiento solo se indica si sangra después del drenaje. La fístula se trata en el mismo acto solo si el compromiso del esfínter es mínimo y claro.",
      "pearl": "Recurrencia del absceso: drenaje inadecuado, loculaciones y fístula asociada (un tercio de los casos).",
      "trap": "Tratarlo solo con antibiótico: sin drenaje, el absceso no se resuelve.",
      "cita": [
        {
          "donde": "Urgencias anorrectales",
          "texto": "El tratamiento de los abscesos anorrectales es el drenaje quirúrgico. La incisión debería realizarse sobre el área más fluctuante de la colección y lo más cercano posible al borde anal para minimizar la longitud de una potencial fístula, además se debe evitar el daño al esfínter."
        },
        {
          "donde": "Urgencias anorrectales",
          "texto": "Sólo está indicado el empaquetamiento de las heridas si hay sangrado después del drenaje."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: sin drenaje, el absceso no se resuelve.",
        "No: el tratamiento del absceso anorrectal es el drenaje quirúrgico.",
        "No: la fístula se trata en el mismo acto solo si el compromiso del esfínter es mínimo y claro.",
        "Correcta: drenaje quirúrgico sobre el área más fluctuante, cerca del borde anal."
      ]
    },
    {
      "id": "cir-c14",
      "tipo": "diagnostico",
      "topic": "Cabeza y cuello · Nódulo tiroideo",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Mujer de 45 años con un nódulo tiroideo de 2 cm hallado en el examen. La <span class='hy'>TSH está suprimida</span>. ¿Cuál es el siguiente estudio?",
      "options": [
        "Biopsia por aspiración con aguja fina de inmediato",
        "Repetir la ecografía en un año",
        "Tiroidectomía total diagnóstica",
        "Gammagrafía de tiroides"
      ],
      "correct": 3,
      "whyCorrect": "La gammagrafía con tecnecio no se usa de rutina, pero está indicada cuando la TSH está suprimida o baja, para saber si el nódulo es funcionante. Los nódulos hiperfuncionantes rara vez son malignos; los no funcionantes son los que tienen indicación de biopsia por aspiración.",
      "pearl": "Bethesda, riesgo de malignidad: II benigno < 4 %; III 15–30 %; IV 20–35 %; V 60–75 %; VI > 97 %.",
      "trap": "Puncionar de entrada un nódulo con TSH suprimida, sin saber si es funcionante.",
      "cita": [
        {
          "donde": "Enfoque del paciente adulto con nódulo tiroideo",
          "texto": "se recomienda realizarse cuando se encuentre la TSH sérica suprimida o en límites inferiores para evaluar la funcionalidad del nódulo"
        },
        {
          "donde": "Enfoque del paciente adulto con nódulo tiroideo",
          "texto": "ayuda en la diferenciación de los nódulos no funcionales, que tienen indicación de ACAF, de los nódulos hiperfuncionantes."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: con TSH suprimida, primero se define si el nódulo es funcionante con gammagrafía.",
        "No: con TSH suprimida, el siguiente estudio es la gammagrafía.",
        "No: primero se define si el nódulo es funcionante con gammagrafía.",
        "Correcta: TSH suprimida: gammagrafía para saber si el nódulo es funcionante."
      ]
    },
    {
      "id": "cir-c15",
      "tipo": "conducta",
      "topic": "Colon · Diverticulitis no complicada",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Hombre de 55 años, inmunocompetente, con dolor en fosa ilíaca izquierda y fiebre baja. La tomografía muestra <span class='hy'>diverticulitis del sigmoides con inflamación pericólica, sin absceso ni perforación</span> (Hinchey Ia). Tolera la vía oral. ¿Qué indicas?",
      "options": [
        "Analgesia ambulatoria sin antibiótico",
        "Hospitalizar y dar antibiótico IV por 10 días",
        "Sigmoidectomía electiva tras este primer episodio",
        "Drenaje percutáneo guiado por tomografía"
      ],
      "correct": 0,
      "whyCorrect": "En la diverticulitis no complicada (Hinchey 0 y Ia) la evidencia respalda evitar los antibióticos: no cambian la recurrencia, las complicaciones, la recuperación ni la necesidad de cirugía. El pilar es el manejo del dolor y los cambios en el estilo de vida. El antibiótico se considera en pacientes seleccionados.",
      "pearl": "Diverticulitis complicada: absceso, perforación, fístula u obstrucción.",
      "trap": "Darle antibiótico a toda diverticulitis por reflejo.",
      "cita": [
        {
          "donde": "Estado del arte de la diverticulitis aguda",
          "texto": "El uso racional de antibióticos y los estudios han respaldado evitar el uso de antibióticos en diverticulitis Hinchey 0 y Ia, lo que demuestra que no hay diferencias clínicas en la recurrencia, complicaciones, tiempo de recuperación y necesidad de manejo quirúrgico."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: Hinchey Ia: manejo del dolor sin antibiótico.",
        "No: en Hinchey 0 y Ia los antibióticos no cambian la recurrencia, las complicaciones ni la recuperación.",
        "No: es una diverticulitis no complicada; el pilar es el manejo del dolor.",
        "No: no hay absceso que drenar."
      ]
    },
    {
      "id": "cir-c16",
      "tipo": "conducta",
      "topic": "Cirugía pediátrica · Criptorquidia",
      "difficulty": "basica",
      "src": "udea_cir25",
      "vignette": "Lactante de 6 meses con el testículo derecho <span class='hy'>no palpable en el escroto</span> desde el nacimiento; el izquierdo está en su sitio. ¿Qué haces?",
      "options": [
        "Esperar hasta los 2 años por si desciende solo",
        "Gonadotropina coriónica y control en un año",
        "Remitir ya para orquidopexia antes de 18 meses",
        "Ecografía y resonancia antes de cualquier remisión"
      ],
      "correct": 2,
      "whyCorrect": "Después de los 6 meses el descenso espontáneo es poco probable. Las guías de la AUA y la EAU recomiendan la orquidopexia antes de los 18 meses, y la AUA señala que se debe remitir a cirugía pediátrica a los 6 meses. Esperar no aporta beneficio.",
      "pearl": "Criptorquidia: una de las malformaciones congénitas más comunes; afecta la fertilidad y se asocia a mayor riesgo de malignidad.",
      "trap": "Esperar a los 2 años por un descenso que después de los 6 meses es poco probable.",
      "cita": [
        {
          "donde": "Calendario quirúrgico en pediatría",
          "texto": "La actualización de las guías de la AUA (2014) y la EAU (2024) recomiendan que la orquiopexia se realice antes de los 18 meses de edad, y la AUA señala la importancia de derivar al especialista en cirugía pediátrica a los 6 meses."
        },
        {
          "donde": "Calendario quirúrgico en pediatría",
          "texto": "después de los 6 meses, el descenso espontáneo del testículo es poco probable"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: después de los 6 meses el descenso espontáneo es poco probable.",
        "No: las guías recomiendan la orquidopexia antes de los 18 meses.",
        "Correcta: remitir a los 6 meses para orquidopexia antes de los 18 meses.",
        "No: lo indicado es remitir ya a cirugía pediátrica."
      ]
    },
    {
      "id": "cir-c17",
      "tipo": "conducta",
      "topic": "Coloproctología · Fisura anal aguda",
      "difficulty": "basica",
      "src": "udea_cir25",
      "vignette": "Mujer de 28 años con <span class='hy'>dolor anal cortante al defecar</span> y sangre roja en las heces desde hace 2 semanas. Al separar los glúteos se ve un desgarro en la <span class='hy'>línea media posterior</span>. ¿Qué indicas?",
      "options": [
        "Esfinterotomía interna lateral de urgencia en el mismo ingreso",
        "Antibiótico oral por posible absceso y control en una semana",
        "Tacto rectal y anoscopia para confirmar",
        "Fibra, baños de asiento y diltiazem tópico"
      ],
      "correct": 3,
      "whyCorrect": "Es una fisura anal aguda (menos de 6 semanas, línea media posterior). El manejo médico es de primera línea: 25 a 30 g de fibra al día, agua, analgesia no opioide, baños de asiento y un relajante del esfínter. Los calcioantagonistas tópicos (diltiazem, nifedipino) son la primera opción: igual de eficaces que los nitratos, con menos efectos adversos y recurrencias.",
      "pearl": "Fisuras laterales o múltiples hacen pensar en VIH, Crohn, tuberculosis o sífilis.",
      "trap": "Operar de urgencia: la esfinterotomía es para la falla del manejo médico y no se hace en urgencias.",
      "cita": [
        {
          "donde": "Urgencias anorrectales",
          "texto": "los bloqueadores de canales de calcio como diltiazem y nifedipino tienen eficacia similar a los nitratos, con menor tasa de efectos secundarios y de recurrencias, por lo que son la primera opción de manejo."
        },
        {
          "donde": "Urgencias anorrectales",
          "texto": "La opción de manejo quirúrgico está indicada para pacientes que fallan al manejo médico, esta no se realiza en situaciones de emergencia, y comprende la esfinterotomía interna lateral."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: la esfinterotomía es para la falla del manejo médico y no se hace en urgencias.",
        "No: es una fisura anal aguda en la línea media posterior, no un absceso.",
        "No: el desgarro en la línea media posterior ya hace el diagnóstico; se inicia manejo médico.",
        "Correcta: manejo médico con fibra, baños de asiento y diltiazem tópico."
      ]
    },
    {
      "id": "cir-c18",
      "tipo": "conducta",
      "topic": "Trauma · Toracostomía de pequeño calibre",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Hombre de 34 años, estable, con herida por arma cortopunzante en hemitórax derecho y <span class='hy'>hemotórax</span> en la radiografía. Hay tubo de 14 Fr y de 32 Fr. ¿Qué calibre usas?",
      "options": [
        "Solo el de 32 Fr: el hemotórax exige gran calibre",
        "Ninguno: se observa sin drenaje con radiografía cada 6 horas",
        "Cualquiera: en trauma los resultados son similares",
        "Dos tubos de gran calibre desde el inicio, anterior y posterior"
      ],
      "correct": 2,
      "whyCorrect": "Los estudios que comparan tubos de pequeño (14 Fr o menos) y gran calibre en trauma (neumotórax y hemotórax) no muestran diferencias en falla, complicaciones, empiema, tubos adicionales, estancia ni mortalidad.",
      "pearl": "Se inserta en el triángulo de seguridad (pectoral mayor, dorsal ancho, base de la axila), usualmente en el quinto espacio intercostal; la succión no es rutinaria.",
      "trap": "Creer que el hemotórax siempre exige un tubo grueso.",
      "cita": [
        {
          "donde": "Toracostomía cerrada, Estado del Arte",
          "texto": "se han encontrado similares resultados clínicos, sin diferencias significativas con respecto a falla terapéutica, complicaciones relacionadas con la inserción del tubo, desarrollo de empiema, necesidad de tubos adicionales, tiempo de estancia hospitalaria, admisión UCI, estancia UCI ni mortalidad en el contexto de trauma (neumo/hemotórax)"
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: en trauma los tubos de pequeño calibre dan resultados similares, también en el hemotórax.",
        "No: tiene un hemotórax; se drena.",
        "Correcta: en trauma los tubos de 14 Fr o menos y los de gran calibre dan resultados similares.",
        "No: no hay diferencias entre calibres; no se necesitan dos tubos gruesos."
      ]
    },
    {
      "id": "cir-c19",
      "tipo": "conducta",
      "topic": "Trauma · Hígado de alto grado",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Mujer de 25 años tras accidente de moto. <span class='hy'>PA 118/76 mmHg, FC 92</span>, sostenida sin transfusiones. La tomografía muestra una <span class='hy'>lesión hepática AAST grado IV con extravasación de contraste</span>. ¿Qué haces?",
      "options": [
        "Laparotomía inmediata por el grado IV",
        "Alta con control ecográfico ambulatorio en una semana",
        "Empaquetamiento hepático y relaparotomía programada a las 48 horas",
        "Manejo no operatorio con angioembolización"
      ],
      "correct": 3,
      "whyCorrect": "El tratamiento lo decide el estado hemodinámico, no el grado: estable, va a manejo no operatorio aun con lesión de alto grado. La extravasación de contraste indica angioembolización.",
      "pearl": "Inestable (PAS <90 con signos de choque): cirugía obligatoria con empaquetamiento y control de daños.",
      "trap": "Operar por el grado de la lesión en una paciente estable.",
      "cita": [
        {
          "donde": "Abordaje del paciente con trauma hepático complejo",
          "texto": "se considera que el manejo quirúrgico es una medida obligatoria en pacientes inestables, mientras que el manejo no operatorio se realiza en pacientes hemodinámicamente estables incluso en pacientes con lesiones de alto grado."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: el tratamiento lo decide el estado hemodinámico, no el grado.",
        "No: la extravasación de contraste indica angioembolización.",
        "No: el empaquetamiento y el control de daños son para la paciente inestable.",
        "Correcta: estable: manejo no operatorio con angioembolización por la extravasación."
      ]
    },
    {
      "id": "cir-c20",
      "tipo": "datos",
      "topic": "Trauma · REBOA",
      "difficulty": "dificil",
      "src": "udea_cir25",
      "vignette": "Hombre de 45 años con <span class='hy'>fractura de pelvis inestable</span> y choque hemorrágico que no responde a la reanimación, sin sangrado en tórax ni abdomen. Se decide REBOA. ¿En qué zona y por cuánto tiempo máximo ideal?",
      "options": [
        "Zona 1, hasta 60 minutos",
        "Zona 2, sobre las arterias renales",
        "Zona 3, idealmente 30 minutos o menos",
        "Zona 1, sin límite mientras haya pulso"
      ],
      "correct": 2,
      "whyCorrect": "La zona 3 (de la arteria renal más distal a la bifurcación) se usa en hemorragia pélvica, con oclusión idealmente de 30 minutos o menos (máximo 59). La zona 1 es para hemorragia abdominal (idealmente 15 minutos o menos) y la zona 2 está contraindicada.",
      "pearl": "Contraindicaciones absolutas: taponamiento cardíaco y sospecha de disección traumática de la aorta.",
      "trap": "Ocluir en zona 1 una hemorragia pélvica: más isquemia visceral sin beneficio.",
      "cita": [
        {
          "donde": "Realidades del REBOA en trauma",
          "texto": "Zona 3: Desde la arteria renal más distal hasta la bifurcación. Utilizada para hemorragias pélvicas."
        },
        {
          "donde": "Realidades del REBOA en trauma",
          "texto": "Zona 3: ≤30 minutos, con un máximo de 59 minutos."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: la zona 1 es para la hemorragia abdominal.",
        "No: la zona 2 está contraindicada.",
        "Correcta: hemorragia pélvica: zona 3, idealmente 30 minutos o menos.",
        "No: la zona 1 es para la hemorragia abdominal y la oclusión tiene límite de tiempo."
      ]
    },
    {
      "id": "cir-c21",
      "tipo": "conducta",
      "topic": "Trauma · Carótida penetrante",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Hombre de 22 años con herida por arma blanca en zona II del cuello, <span class='hy'>hematoma pulsátil, PA 80/50 mmHg</span> y hemiparesia izquierda de 1 hora. ¿Qué haces?",
      "options": [
        "Angiotomografía de cuello antes de decidir la conducta",
        "Cirugía inmediata con reparo de la carótida",
        "Ligadura sistemática de la carótida común e interna",
        "Observación en UCI con anticoagulación plena"
      ],
      "correct": 1,
      "whyCorrect": "Inestable y con déficit neurológico agudo por trauma penetrante de carótida: el manejo es quirúrgico inmediato y se busca el reparo primario. La imagen es para pacientes estables con signos de duda.",
      "pearl": "Contraindican la revascularización: coma, ventana mayor de 6 horas y alto riesgo de transformación hemorrágica.",
      "trap": "Llevar a imagen a un paciente inestable con signos duros.",
      "cita": [
        {
          "donde": "Trauma carotídeo",
          "texto": "Pacientes inestables, pacientes con déficit neurológico agudo secundario a un trauma penetrante de carótida, el manejo es netamente quirúrgico y se debería realizar un reparo primario."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: la imagen es para pacientes estables; este está inestable con déficit neurológico.",
        "Correcta: inestable con déficit neurológico: cirugía inmediata con reparo primario.",
        "No: se busca el reparo primario, no la ligadura sistemática.",
        "No: el manejo es quirúrgico inmediato."
      ]
    },
    {
      "id": "cir-c22",
      "tipo": "conducta",
      "topic": "Trauma · Vena cava inferior",
      "difficulty": "dificil",
      "src": "udea_cir25",
      "vignette": "En laparotomía por herida por arma de fuego, el paciente está <span class='hy'>inestable, con sangrado activo y lesión de colon</span>. Se encuentra una lesión compleja de la <span class='hy'>vena cava infrarrenal</span>. ¿Qué opción es válida?",
      "options": [
        "Ligar la cava infrarrenal",
        "Injerto protésico de interposición",
        "Reparo con parche aunque prolongue la cirugía",
        "Shunt temporal de la cava y reparo diferido a las 24 horas"
      ],
      "correct": 0,
      "whyCorrect": "En el segmento infrarrenal la circulación colateral (venas lumbares) hace que la ligadura se tolere. En un paciente inestable con sangrado activo y lesiones asociadas, la ligadura es una opción descrita. En lesiones suprarrenales y retrohepáticas generalmente no se liga.",
      "pearl": "El segmento infrarrenal es el más lesionado (39 %) y el de mejor supervivencia; el retrohepático, el de peor pronóstico.",
      "trap": "Insistir en una reconstrucción larga en un paciente en control de daños, o usar injerto protésico con contaminación intestinal.",
      "cita": [
        {
          "donde": "Trauma de vena cava inferior: se liga o se repara",
          "texto": "Cuando el paciente está hemodinámicamente inestable con sangrado activo, lesiones graves asociadas, o cuando la reparación produce estenosis del vaso, la ligadura es una opción quirúrgica descrita."
        },
        {
          "donde": "Trauma de vena cava inferior: se liga o se repara",
          "texto": "La ligadura de la VCI generalmente no se realiza en lesiones suprarrenales y retrohepáticas."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "Correcta: en el segmento infrarrenal la ligadura se tolera y es una opción en el inestable.",
        "No: con contaminación intestinal no se usa injerto protésico.",
        "No: en control de daños no se insiste en una reconstrucción larga.",
        "No: con el paciente inestable la cava infrarrenal se liga para acortar la cirugía; el shunt no es la conducta habitual."
      ]
    },
    {
      "id": "cir-c23",
      "tipo": "conducta",
      "topic": "Trauma · Isquemia aguda de extremidad",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Hombre de 30 años con herida por arma de fuego en el muslo y <span class='hy'>pie frío sin pulsos</span>. El cirujano vascular llega en 3 horas. ¿Qué haces mientras tanto?",
      "options": [
        "Esperar al cirujano: la ventana segura de revascularización es de 6 horas",
        "Derivación arterial temporal (shunt) y revascularizar pronto",
        "Amputación primaria por el tiempo de isquemia esperado",
        "Anticoagular con heparina y reevaluar la perfusión en 12 horas"
      ],
      "correct": 1,
      "whyCorrect": "La ventana clásica de 6 horas se está revaluando: el salvamento de la extremidad cae de forma notable después de 3 horas. Las guías priorizan la revascularización temprana y el uso de shunts arteriales cuando la reparación definitiva no es inmediata.",
      "pearl": "Un índice tobillo-brazo mayor de 0,9 se ha usado para descartar lesión arterial, pero esa evidencia viene sobre todo de oclusión no traumática.",
      "trap": "Confiarse en la ventana de 6 horas.",
      "cita": [
        {
          "donde": "Isquemia aguda traumática de miembros inferiores",
          "texto": "Diversos estudios han documentado que la probabilidad de salvamento de la extremidad disminuye progresivamente a medida que aumenta el tiempo de isquemia, con una caída notable después de las 3 horas y un aumento exponencial del riesgo de amputación después de las 6 horas (12–14)."
        },
        {
          "donde": "Isquemia aguda traumática de miembros inferiores",
          "texto": "diversas guías internacionales han recomendado priorizar estrategias de revascularización temprana y utilizar medidas de control temporal como el uso de shunts arteriales en entornos donde la reparación definitiva no es inmediata (6)."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: la ventana de 6 horas se está revaluando; el salvamento cae después de 3 horas.",
        "Correcta: shunt arterial temporal y revascularización temprana.",
        "No: se priorizan la revascularización temprana y los shunts arteriales.",
        "No: el salvamento cae de forma notable después de 3 horas; no se espera."
      ]
    },
    {
      "id": "cir-c24",
      "tipo": "diagnostico",
      "topic": "Esófago · Síndrome de Boerhaave",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Hombre de 52 años con <span class='hy'>dolor torácico intenso tras vómitos</span> por ingesta de alcohol, enfisema subcutáneo cervical y taquicardia. ¿Qué estudio pides?",
      "options": [
        "Endoscopia digestiva alta urgente para ver el desgarro",
        "Tomografía con contraste o esofagografía por TC",
        "Esofagograma con bario, que da mejor detalle de la mucosa",
        "Radiografía de tórax y, si es normal, observar con analgesia"
      ],
      "correct": 1,
      "whyCorrect": "Sospecha de Boerhaave (ruptura espontánea tras vómitos, hombre de 40 a 60 años). La tomografía con contraste y la esofagografía por TC son el estudio de elección. Si se usa esofagograma, el contraste debe ser hidrosoluble: el bario causa mediastinitis química.",
      "pearl": "La mortalidad (10 a 20 %) se duplica con 24 horas de retraso en el diagnóstico.",
      "trap": "Usar bario en una sospecha de perforación.",
      "cita": [
        {
          "donde": "Perforación esofágica",
          "texto": "La tomografía computada con contraste y la esofagografía por TC son el examen de imagen de elección en pacientes con sospecha de perforación esofágica."
        },
        {
          "donde": "Perforación esofágica",
          "texto": "Esofagograma: implica el consumo de material de contraste (idealmente hidrosoluble por el riesgo de mediastinitis química con el bario) para visualizar el lumen esofágico y detectar fugas."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: el estudio de elección es la tomografía con contraste o la esofagografía por TC.",
        "Correcta: tomografía con contraste o esofagografía por TC.",
        "No: el bario causa mediastinitis química; si se usa esofagograma, el contraste es hidrosoluble.",
        "No: la radiografía puede ser normal las primeras horas; la sospecha de perforación esofágica exige imagen con contraste."
      ]
    },
    {
      "id": "cir-c25",
      "tipo": "diagnostico",
      "topic": "Esófago · Hernia hiatal paraesofágica",
      "difficulty": "basica",
      "src": "udea_cir25",
      "vignette": "Mujer de 74 años con plenitud posprandial y disnea. Al examen hay <span class='hy'>matidez en la base izquierda y ruidos intestinales en el tórax</span>. Sospechas una hernia hiatal grande. ¿Qué estudio la clasifica mejor?",
      "options": [
        "Radiografía contrastada de esófago, estómago y duodeno",
        "Ecografía abdominal con ventana subxifoidea",
        "Manometría esofágica de alta resolución, antes que cualquier imagen",
        "pH-metría de 24 horas con impedancia"
      ],
      "correct": 0,
      "whyCorrect": "La radiografía contrastada de vías digestivas altas es el método de elección: ubica la unión gastroesofágica, clasifica el tipo de hernia (I a IV) y descarta vólvulo.",
      "pearl": "Las tipo I (por deslizamiento) suelen ser asintomáticas; las II a IV dan más síntomas y complicaciones agudas (vólvulo, obstrucción, sangrado).",
      "trap": "Pedir pruebas funcionales (manometría, pH-metría) para clasificar la anatomía.",
      "cita": [
        {
          "donde": "Hernia hiatal",
          "texto": "la radiografía contrastada de las vías digestivas altas (radiografía de esófago, estómago y duodeno) es el método de elección porque permite realizar una clasificación más adecuada del tipo de hernia, ya que se puede visualizar la ubicación de la UGE y descartar la presencia de un vólvulo asociado."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "Correcta: la radiografía contrastada ubica la unión gastroesofágica y clasifica la hernia.",
        "No: el método de elección es la radiografía contrastada de vías digestivas altas.",
        "No: las pruebas funcionales no clasifican la anatomía de la hernia.",
        "No: las pruebas funcionales no clasifican la anatomía de la hernia."
      ]
    },
    {
      "id": "cir-c26",
      "tipo": "conducta",
      "topic": "Perioperatorio · Analgesia multimodal",
      "difficulty": "residencia",
      "src": "udea_cir25",
      "vignette": "Hombre de 48 años con <span class='hy'>consumo crónico de opioides</span> por dolor lumbar, programado para laparotomía. ¿Qué agregas a la analgesia multimodal para controlar el dolor y ahorrar opioides?",
      "options": [
        "Duplicar la dosis de morfina sin otros fármacos",
        "Ketamina en infusión perioperatoria",
        "Suspender los opioides la víspera",
        "Solo acetaminofén, sin AINE"
      ],
      "correct": 1,
      "whyCorrect": "La ketamina en infusión es muy efectiva en cirugía mayor dolorosa y en pacientes con consumo crónico de opioides, en quienes la tolerancia es un reto. En infusión tiene un perfil hemodinámico seguro.",
      "pearl": "Si no hay epidural, la lidocaína en infusión es una alternativa muy efectiva en cirugía abdominal mayor.",
      "trap": "Subir solo el opioide en un paciente con tolerancia.",
      "cita": [
        {
          "donde": "Manejo del dolor perioperatorio: importancia de la analgesia multimodal",
          "texto": "Otro escenario en donde ha demostrado gran impacto es en el manejo de dolor de pacientes con consumo crónico de opioides, que representa un gran reto por el fenómeno de tolerancia en estos pacientes (21,22)."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: subir solo el opioide en un paciente con tolerancia es la trampa.",
        "Correcta: ketamina en infusión, efectiva en quien consume opioides de forma crónica.",
        "No: lo que suma en el paciente con consumo crónico de opioides es la ketamina en infusión.",
        "No: lo que suma en el paciente con consumo crónico de opioides es la ketamina en infusión."
      ]
    },
    {
      "id": "cir-c31",
      "tipo": "conducta",
      "topic": "Pared abdominal · Hernia inguinal en la mujer",
      "difficulty": "residencia",
      "src": "nrdp_hernia25",
      "vignette": "Mujer de 47 años, sana, con una <span class='hy'>hernia inguinal derecha asintomática</span> que encontró al bañarse. Se reduce fácil. Pregunta si puede esperar sin operarse. ¿Qué le recomiendas?",
      "options": [
        "Espera vigilante con control anual en consulta",
        "Reparación quirúrgica programada",
        "Faja inguinal y control solo si aparece dolor",
        "Ecografía cada 6 meses para medir el defecto"
      ],
      "correct": 1,
      "whyCorrect": "La espera vigilante es segura en hombres sanos y asintomáticos, pero no está validada ni se recomienda en mujeres: en ellas la incarceración y la estrangulación son más frecuentes.",
      "pearl": "En la mujer piensa también en hernia femoral: es más frecuente en ellas y es la que más se estrangula.",
      "trap": "Extender a la mujer la espera vigilante que se acepta en el hombre asintomático.",
      "cita": [
        {
          "donde": "Groin hernia, Nature Reviews Disease Primers 2025;11:47, Manejo",
          "texto": "While watchful waiting has been found to be safe in otherwise healthy and asymptomatic male patients, it is not a validated or recommended option in female patients due to a higher rate of incarceration and strangulation."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la espera vigilante no está validada ni se recomienda en mujeres.",
        "Correcta: en la mujer se programa la reparación por más incarceración y estrangulación.",
        "No: en la mujer se recomienda la reparación, por más incarceración y estrangulación.",
        "No: en la mujer se recomienda la reparación, por más incarceración y estrangulación."
      ]
    },
    {
      "id": "cir-c32",
      "tipo": "conducta",
      "topic": "Pared abdominal · Espera vigilante en la hernia inguinal",
      "difficulty": "residencia",
      "src": "nrdp_hernia25",
      "vignette": "Hombre de 63 años, sano, con una <span class='hy'>hernia inguinal izquierda pequeña, sin síntomas</span>, reductible. No quiere operarse por ahora. ¿Qué le explicas?",
      "options": [
        "Debe operarse ya: el riesgo de estrangulación es alto",
        "La espera es segura, pero la mayoría termina operándose",
        "Solo se opera si la hernia mide más de 5 cm",
        "La espera vigilante solo se permite en menores de 50 años"
      ],
      "correct": 1,
      "whyCorrect": "En el hombre sano y asintomático la espera vigilante es segura: el riesgo de complicaciones que obliguen a cirugía urgente es bajo. Pero un tercio se opera a los 3 años y dos tercios a los 10, sobre todo porque aparece dolor.",
      "pearl": "Cirugía urgente frente a programada: la mortalidad a 30 días va de 0 a 11,8 % frente a 0 a 1,7 %.",
      "trap": "Decir que toda hernia asintomática debe operarse ya por riesgo de estrangulación.",
      "cita": [
        {
          "donde": "Groin hernia, Nature Reviews Disease Primers 2025;11:47, Manejo",
          "texto": "Watchful waiting was associated with a low risk of progression to symptomatic hernia or complications requiring emergency surgery for incarceration or strangulation. However, one-third of the patients crossed over to surgery after 3 years and two-thirds after 10 years, mainly owing to pain progression."
        },
        {
          "donde": "Groin hernia, Nature Reviews Disease Primers 2025;11:47, Mortalidad",
          "texto": "A systematic review indicates that emergency hernia repairs have a 30-day mortality rate of 0–11.8%, compared with 0–1.7% for elective repairs, representing a 26-fold increase."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: en el hombre sano y asintomático el riesgo de complicaciones urgentes es bajo.",
        "Correcta: la espera es segura, pero un tercio se opera a los 3 años y dos tercios a los 10.",
        "No: en el hombre sano y asintomático la espera vigilante es segura.",
        "No: en el hombre sano y asintomático la espera vigilante es segura."
      ]
    },
    {
      "id": "cir-c33",
      "tipo": "conducta",
      "topic": "Pared abdominal · Técnica de reparación abierta",
      "difficulty": "basica",
      "src": "nrdp_hernia25",
      "vignette": "Hombre de 55 años con <span class='hy'>hernia inguinal sintomática</span> que se operará por vía abierta, con anestesia local. ¿Cuál es la técnica abierta de referencia?",
      "options": [
        "Lichtenstein, con malla y sin tensión",
        "Bassini, con sutura de los tejidos",
        "Shouldice, reparación en varios planos",
        "McVay, al ligamento de Cooper"
      ],
      "correct": 0,
      "whyCorrect": "La técnica de Lichtenstein (malla sin tensión) es la técnica abierta mejor evaluada y la preferida: buenos resultados, curva de aprendizaje corta y se puede hacer con anestesia local. Es el patrón con el que se comparan las demás.",
      "pearl": "Las reparaciones sin malla (con tejido propio) se prefieren en niños, adolescentes y en quien tuvo complicaciones por una malla.",
      "trap": "Elegir una reparación con tejido en un adulto sin contraindicación para la malla.",
      "cita": [
        {
          "donde": "Groin hernia, Nature Reviews Disease Primers 2025;11:47, Manejo",
          "texto": "The Lichtenstein technique, popularized by Irving Lichtenstein in the 1980s and refined by Dr Parviz Amid, is the best evaluated and most utilized open mesh-based technique and is the preferred open approach for inguinal hernia repair owing to its favourable outcomes, short learning curve and ability to be performed under local anaesthesia."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: Lichtenstein, la técnica abierta con malla mejor evaluada y preferida.",
        "No: las reparaciones con tejido se prefieren en niños, adolescentes o tras complicaciones de malla.",
        "No: la técnica abierta de referencia es Lichtenstein, con malla.",
        "No: la técnica abierta de referencia es Lichtenstein, con malla."
      ]
    },
    {
      "id": "cir-c34",
      "tipo": "conducta",
      "topic": "Cirugía pediátrica · Hernia inguinal del prematuro",
      "difficulty": "residencia",
      "src": "nrdp_hernia25",
      "vignette": "Lactante de 2 meses, nacido a las <span class='hy'>32 semanas</span>, con una <span class='hy'>hernia inguinal derecha</span> que se reduce sola. Está asintomático. ¿Qué le dices a la mamá?",
      "options": [
        "Esperar: casi todas cierran solas antes del año",
        "Usar un braguero hasta que cumpla los 2 años",
        "Programar la reparación quirúrgica",
        "Operar solo si llega a incarcerarse"
      ],
      "correct": 2,
      "whyCorrect": "En niños la hernia inguinal se incarcera en 7 % de los casos y en 11 % de los prematuros: casi siempre requiere reparación quirúrgica.",
      "pearl": "En niños y adolescentes se prefiere la reparación con tejido propio, sin malla.",
      "trap": "Esperar a que cierre sola u operar solo si se incarcera.",
      "cita": [
        {
          "donde": "Groin hernia, Nature Reviews Disease Primers 2025;11:47, Epidemiología",
          "texto": "The risk of incarceration is 7% in all paediatric cases, with 11% in preterm children, necessitating surgical repair in nearly all instances."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la hernia del prematuro se incarcera en 11 % y casi siempre requiere cirugía.",
        "No: casi siempre requiere reparación quirúrgica.",
        "Correcta: programar la reparación; en prematuros se incarcera en 11 %.",
        "No: esperar a que se incarcere es la trampa; se programa la reparación."
      ]
    },
    {
      "id": "cir-c35",
      "tipo": "diagnostico",
      "topic": "Pared abdominal · Diagnóstico de la hernia inguinal",
      "difficulty": "basica",
      "src": "nrdp_hernia25",
      "vignette": "Hombre de 40 años con un <span class='hy'>abultamiento inguinal reductible que aumenta al toser</span>; al examen la hernia es evidente. ¿Qué estudio pides antes de remitirlo a cirugía?",
      "options": [
        "Ecografía inguinal para confirmar el diagnóstico",
        "Tomografía de abdomen y pelvis con contraste",
        "Resonancia magnética de la región inguinal",
        "Ninguno: el diagnóstico es clínico"
      ],
      "correct": 3,
      "whyCorrect": "El examen físico es la base del diagnóstico. Las imágenes se reservan para cuando la clínica no es clara: hernia oculta o masa atípica. Casi la mitad de los pacientes con hernia evidente recibe una ecografía innecesaria.",
      "pearl": "Si hay síntomas pero no se palpa la masa (obesidad, mujer con posible hernia femoral), sí se pide ecografía dinámica o tomografía.",
      "trap": "Pedir ecografía de rutina a una hernia clínicamente evidente.",
      "cita": [
        {
          "donde": "Groin hernia, Nature Reviews Disease Primers 2025;11:47, Diagnóstico",
          "texto": "In 2021, an Australian study revealed that nearly half of the patients referred to a surgeon with clinically apparent inguinal hernias also underwent unnecessary groin ultrasounds. Imaging should be reserved for cases where the clinical presentation is unclear and the surgeon is uncertain of the diagnosis."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: con una hernia clínicamente evidente la ecografía es innecesaria.",
        "No: las imágenes se reservan para cuando la clínica no es clara.",
        "No: las imágenes se reservan para cuando la clínica no es clara.",
        "Correcta: el diagnóstico es clínico."
      ]
    },
    {
      "id": "cir-c36",
      "tipo": "conducta",
      "topic": "Colon · Diverticulitis perforada con peritonitis purulenta",
      "difficulty": "dificil",
      "src": "suc_divert24",
      "vignette": "Hombre de 59 años con diverticulitis sigmoidea y <span class='hy'>peritonitis purulenta generalizada (Hinchey III)</span>. Está <span class='hy'>hemodinámicamente estable</span> tras la reanimación. ¿Qué cirugía es la más adecuada?",
      "options": [
        "Lavado peritoneal laparoscópico sin resección",
        "Sigmoidectomía con anastomosis primaria",
        "Colostomía en asa, sin resecar el sigmoides",
        "Drenaje percutáneo y antibiótico sin cirugía"
      ],
      "correct": 1,
      "whyCorrect": "En el paciente sin compromiso hemodinámico por la sepsis, la evidencia reciente apoya la resección con anastomosis primaria, con o sin ileostomía de protección, en lugar del Hartmann. El lavado laparoscópico no se recomienda en la peritonitis purulenta o fecaloidea.",
      "pearl": "Las dos opciones de resección son con anastomosis primaria (con o sin ileostomía) o sin anastomosis (Hartmann); la anastomosis se apoya cuando la sepsis no compromete la hemodinamia.",
      "trap": "Hacer lavado laparoscópico: en el ensayo LOLA tuvo más eventos adversos y se detuvo antes de tiempo.",
      "cita": [
        {
          "donde": "Current Management of Diverticulitis, Surg Clin N Am 2024;104:529-543, Manejo quirúrgico",
          "texto": "Recent data have supported primary anastomosis with or without proximal diversion in patients who are not hemodynamically compromised by sepsis."
        },
        {
          "donde": "Current Management of Diverticulitis, Surg Clin N Am 2024;104:529-543, Lavado laparoscópico",
          "texto": "Laparoscopic lavage is not recommended in cases of feculent or purulent peritonitis."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el lavado laparoscópico no se recomienda en la peritonitis purulenta.",
        "Correcta: sin compromiso hemodinámico, resección con anastomosis primaria.",
        "No: lo indicado es resecar; sin compromiso hemodinámico, con anastomosis primaria.",
        "No: con peritonitis purulenta generalizada se hace resección."
      ]
    },
    {
      "id": "cir-c37",
      "tipo": "conducta",
      "topic": "Colon · Colonoscopia después de la diverticulitis complicada",
      "difficulty": "residencia",
      "src": "suc_divert24",
      "vignette": "Mujer de 62 años que se recupera de una <span class='hy'>diverticulitis complicada con absceso</span>, tratada con drenaje percutáneo y antibiótico. Nunca se ha hecho colonoscopia. ¿Qué sigue?",
      "options": [
        "Colonoscopia a las 6 semanas",
        "Colonoscopia solo si hay sangrado rectal",
        "Tomografía de control cada año por 5 años",
        "Colectomía urgente antes del alta"
      ],
      "correct": 0,
      "whyCorrect": "Tras una diverticulitis complicada se hace colonoscopia a las 6 semanas para descartar un cáncer que acompañe al cuadro: el riesgo es de 11 % frente a 0,7 % en la no complicada. Se omite si tuvo una colonoscopia de buena calidad en el último año.",
      "pearl": "Los abscesos pequeños (menos de 5 cm) que responden a drenaje y antibiótico no siempre requieren colectomía de intervalo.",
      "trap": "Omitir la colonoscopia porque el cuadro ya se resolvió.",
      "cita": [
        {
          "donde": "Current Management of Diverticulitis, Surg Clin N Am 2024;104:529-543, Evaluación tras la recuperación",
          "texto": "After recovery from an episode of acute complicated diverticulitis, patients should be evaluated endoscopically with a colonoscopy at 6 weeks after the initial episode to evaluate for concomitant malignancy."
        },
        {
          "donde": "Current Management of Diverticulitis, Surg Clin N Am 2024;104:529-543, Evaluación tras la recuperación",
          "texto": "Meta-analyses performed showed that the risk of concomitant malignancy in patients with complicated diverticulitis was 11% (vs 0.7% in patients with uncomplicated disease)."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: colonoscopia a las 6 semanas para descartar un cáncer concomitante (11 %).",
        "No: se hace colonoscopia a las 6 semanas aunque no haya sangrado.",
        "No: lo indicado es la colonoscopia a las 6 semanas.",
        "No: los abscesos pequeños que responden a drenaje y antibiótico no siempre requieren colectomía."
      ]
    },
    {
      "id": "cir-c38",
      "tipo": "conducta",
      "topic": "Trauma · Hemotórax masivo",
      "difficulty": "residencia",
      "src": "wses_torax25",
      "vignette": "Hombre de 24 años con herida por arma cortopunzante en el hemitórax izquierdo. Al pasar el tubo de tórax salen <span class='hy'>1.600 mL de sangre</span> y sigue hipotenso pese a la reanimación. ¿Qué sigue?",
      "options": [
        "Segundo tubo de tórax y observar el drenaje",
        "Tomografía de tórax antes de decidir",
        "Toracotomía para controlar el sangrado",
        "Videotoracoscopia programada al día siguiente"
      ],
      "correct": 2,
      "whyCorrect": "Se opera ante inestabilidad hemodinámica con sangrado intratorácico activo: más de 1.500 mL al poner el tubo, o más de 200 mL/h durante 3 horas seguidas sin otra causa.",
      "pearl": "Hemotórax masivo: más de 1.500 mL de sangre en la cavidad. Se reconoce pronto, se drena y se repone sangre.",
      "trap": "Llevar a tomografía a un paciente inestable que sigue sangrando por el tubo.",
      "cita": [
        {
          "donde": "WSES-AAST, Thoracic trauma, World J Emerg Surg 2025;20:78, Hemotórax",
          "texto": "Surgery should be considered in case of hemodynamic instability and active intrathoracic bleeding (more than 1500 mL of blood or more than 200 mL/h over 3 consecutive hours without other causes of bleeding)."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: más de 1.500 mL al poner el tubo con inestabilidad indica cirugía.",
        "No: no se lleva a tomografía a un paciente inestable que sigue sangrando.",
        "Correcta: más de 1.500 mL con inestabilidad: toracotomía.",
        "No: con inestabilidad y sangrado activo se opera ya."
      ]
    },
    {
      "id": "cir-c39",
      "tipo": "conducta",
      "topic": "Trauma · Neumotórax abierto",
      "difficulty": "basica",
      "src": "wses_torax25",
      "vignette": "Hombre de 30 años con una <span class='hy'>herida soplante en el hemitórax derecho</span> tras un impacto de arma de fuego. Taquipneico, con burbujeo por la herida. ¿Cuál es el manejo inicial?",
      "options": [
        "Cerrar la herida con sutura en urgencias y vigilar",
        "Intubar y esperar la radiografía de tórax",
        "Toracotomía de reanimación inmediata",
        "Apósito oclusivo en 3 lados y tubo de tórax"
      ],
      "correct": 3,
      "whyCorrect": "El neumotórax abierto se maneja primero con un apósito oclusivo sellado en tres lados; después se pone el tubo de tórax y se repara el defecto de la pared.",
      "pearl": "El apósito en 3 lados funciona como válvula: deja salir el aire y no lo deja entrar.",
      "trap": "Cerrar herméticamente la herida sin tubo: convierte el neumotórax abierto en uno a tensión.",
      "cita": [
        {
          "donde": "WSES-AAST, Thoracic trauma, World J Emerg Surg 2025;20:78, Neumotórax",
          "texto": "Open PNX should be initially managed with a three-sided occlusive dressing then tube thoracostomy and chest wall defect repair should be performed."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: cerrar herméticamente sin tubo puede convertirlo en un neumotórax a tensión.",
        "No: el manejo inicial es el apósito oclusivo en 3 lados.",
        "No: el manejo inicial es el apósito oclusivo en 3 lados y luego el tubo de tórax.",
        "Correcta: apósito oclusivo en 3 lados, luego tubo de tórax y reparación de la pared."
      ]
    },
    {
      "id": "cir-c40",
      "tipo": "conducta",
      "topic": "Trauma · Tórax inestable",
      "difficulty": "residencia",
      "src": "wses_torax25",
      "vignette": "Mujer de 52 años tras un choque de moto. Tiene <span class='hy'>tórax inestable</span> por fracturas de 5 costillas en dos sitios. Está <span class='hy'>hemodinámicamente estable</span>. ¿Qué tratamiento de las fracturas debe considerarse?",
      "options": [
        "Estabilización quirúrgica de las costillas",
        "Solo analgesia y fisioterapia respiratoria intensiva",
        "Vendaje compresivo del tórax por 6 semanas",
        "Ventilación mecánica como fijación interna"
      ],
      "correct": 0,
      "whyCorrect": "La estabilización quirúrgica de las fracturas costales debe considerarse en todo paciente con tórax inestable que esté hemodinámicamente estable: los estudios muestran mejores resultados que el manejo no operatorio.",
      "pearl": "Si en la misma cirugía hay sospecha de lesión de órganos o un hemotórax o neumotórax que persiste pese al tubo, se considera videotoracoscopia.",
      "trap": "Usar la ventilación mecánica para «fijar» el tórax.",
      "cita": [
        {
          "donde": "WSES-AAST, Thoracic trauma, World J Emerg Surg 2025;20:78, Fracturas costales",
          "texto": "Surgical stabilization of rib fractures should be considered in all hemodynamically stable patients presenting with a flail chest (LoE Moderate, GoR Moderate)."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: con tórax inestable y estabilidad hemodinámica se considera la estabilización quirúrgica.",
        "No: la estabilización quirúrgica da mejores resultados que el manejo no operatorio.",
        "No: lo que se considera es la estabilización quirúrgica de las costillas.",
        "No: usar la ventilación mecánica para «fijar» el tórax es la trampa."
      ]
    },
    {
      "id": "cir-c41",
      "tipo": "conducta",
      "topic": "Trauma · Neumotórax oculto",
      "difficulty": "residencia",
      "src": "wses_torax25",
      "vignette": "Hombre de 35 años, estable, con trauma cerrado de tórax. La radiografía en decúbito es normal, pero la tomografía muestra un <span class='hy'>neumotórax pequeño, de 2 cm en el ápice</span>. No necesita ventilación mecánica. ¿Qué haces?",
      "options": [
        "Tubo de tórax de inmediato",
        "Observación sin drenaje",
        "Toracotomía exploratoria",
        "Aspiración con aguja cada 6 horas"
      ],
      "correct": 1,
      "whyCorrect": "El neumotórax oculto pequeño (hasta 3,5 cm en el ápice) se puede observar: puede no necesitar drenaje.",
      "pearl": "Se llama oculto porque no se ve en la radiografía en decúbito y aparece en la tomografía o en el EFAST.",
      "trap": "Poner tubo a todo neumotórax que aparece en la tomografía.",
      "cita": [
        {
          "donde": "WSES-AAST, Thoracic trauma, World J Emerg Surg 2025;20:78, Neumotórax",
          "texto": "Small (rim up to 3.5 cm at the pulmonary apex) or lately diagnosed small occult PNX can be observed and may not require drainage."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el neumotórax oculto pequeño puede no necesitar drenaje.",
        "Correcta: neumotórax oculto de hasta 3,5 cm en el ápice: observación.",
        "No: el neumotórax oculto pequeño se observa.",
        "No: el neumotórax oculto pequeño se observa sin drenaje."
      ]
    },
    {
      "id": "cir-c42",
      "tipo": "conducta",
      "topic": "Trauma · Lesión de colon",
      "difficulty": "residencia",
      "src": "wses_colon26",
      "vignette": "Hombre de 28 años con herida por arma cortopunzante en el abdomen, <span class='hy'>hemodinámicamente estable</span>. En la laparotomía hay una <span class='hy'>laceración pequeña del colon transverso</span>, no destructiva. ¿Qué haces?",
      "options": [
        "Colostomía en asa de rutina",
        "Reparación primaria del colon",
        "Resección y colostomía terminal",
        "Reparación primaria con ileostomía de protección"
      ],
      "correct": 1,
      "whyCorrect": "En el paciente estable se prefiere la reparación primaria o la resección con anastomosis antes que la derivación de rutina. Si la lesión es de bajo grado, basta la reparación primaria.",
      "pearl": "No se recomienda dejar ileostomía o colostomía de protección de rutina después de reparar o anastomosar.",
      "trap": "Hacer colostomía por costumbre, como se hacía antes.",
      "cita": [
        {
          "donde": "WSES, Colon and rectal injuries, JAMA Surgery 2026, Recomendación 3.1",
          "texto": "We recommend primary repair or resection with anastomosis over routine fecal diversion in hemodynamically stable patients with intraperitoneal colon injury; for low-grade injuries, primary repair alone is preferred over resection with anastomosis."
        },
        {
          "donde": "WSES, Colon and rectal injuries, JAMA Surgery 2026, Recomendación 4.1",
          "texto": "We suggest against the routine use of protective ileostomy or loop colostomy after primary repair or resection with anastomosis in adult traumatic colon injury."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: en el paciente estable se prefiere la reparación primaria a la derivación de rutina.",
        "Correcta: lesión de bajo grado en el paciente estable: reparación primaria.",
        "No: en la lesión de bajo grado basta la reparación primaria.",
        "No: no se recomienda la ileostomía de protección de rutina."
      ]
    },
    {
      "id": "cir-c43",
      "tipo": "datos",
      "topic": "Trauma · Antibiótico tras lesión intestinal",
      "difficulty": "basica",
      "src": "wses_colon26",
      "vignette": "Mujer de 33 años operada por una <span class='hy'>herida de colon</span> por arma cortopunzante: se reparó y se cerró sin complicaciones. ¿Hasta cuándo das el antibiótico?",
      "options": [
        "Por 7 días, por la contaminación fecal",
        "Hasta que retiren los puntos de la piel",
        "Máximo 24 horas tras controlar el foco",
        "Por 14 días si hubo heces en la cavidad"
      ],
      "correct": 2,
      "whyCorrect": "El antibiótico posoperatorio se suspende dentro de las 24 horas siguientes al control definitivo del foco y el cierre. Prolongarlo no previene más infecciones del sitio operatorio y aumenta los efectos adversos.",
      "pearl": "Otras recomendaciones de la misma guía: las anastomosis con grapas y manuales son equivalentes, y en pacientes seleccionados se aconseja la nutrición enteral temprana.",
      "trap": "Alargar el antibiótico «por si acaso» porque hubo contaminación.",
      "cita": [
        {
          "donde": "WSES, Colon and rectal injuries, JAMA Surgery 2026, Recomendación 15",
          "texto": "We recommend discontinuing postoperative antibiotic regimens within 24 h after definitive source control and closure of traumatic bowel injuries."
        },
        {
          "donde": "WSES, Colon and rectal injuries, JAMA Surgery 2026, Recomendación 15",
          "texto": "Continuing antibiotic prophylaxis beyond this 24-h window yields no additional benefit in preventing surgical site infection and increases the risk of adverse effects."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el antibiótico se suspende dentro de las 24 horas del control del foco.",
        "No: el antibiótico se suspende dentro de las 24 horas del control del foco.",
        "Correcta: máximo 24 horas tras el control definitivo del foco y el cierre.",
        "No: prolongarlo no previene más infecciones y aumenta los efectos adversos."
      ]
    },
    {
      "id": "cir-c44",
      "tipo": "conducta",
      "topic": "Trauma · Lesión destructiva del recto",
      "difficulty": "dificil",
      "src": "wses_colon26",
      "vignette": "Hombre de 26 años, <span class='hy'>hemodinámicamente estable</span>, con herida por arma de fuego de alta energía y una <span class='hy'>lesión destructiva del recto</span> que deja bordes sanos y bien perfundidos tras resecar. ¿Qué cirugía sugiere la guía?",
      "options": [
        "Colostomía terminal sin resecar el recto lesionado",
        "Reparación primaria simple de los bordes de la herida",
        "Solo drenaje presacro y lavado del recto distal",
        "Resección y anastomosis, con o sin ostomía"
      ],
      "correct": 3,
      "whyCorrect": "En el paciente estable con lesión destructiva del recto se sugiere resección con anastomosis primaria, con o sin ostomía de derivación, cuando sea posible. La colostomía se reserva para lesiones destructivas de alta energía que no dejan bordes sanos o para la inestabilidad como parte del control de daños.",
      "pearl": "Lesión no destructiva con buena irrigación: reparación primaria si es técnicamente posible en el paciente estable.",
      "trap": "Hacer colostomía a toda lesión destructiva, aunque el paciente esté estable y los bordes queden sanos.",
      "cita": [
        {
          "donde": "WSES, Colon and rectal injuries, JAMA Surgery 2026, Recomendación 9.2",
          "texto": "In stable patients with destructive rectal injury, we suggest resection and primary anastomosis with or without diverting ostomy, when feasible."
        },
        {
          "donde": "WSES, Colon and rectal injuries, JAMA Surgery 2026, Recomendación 9.3",
          "texto": "We recommend reserving colostomy for selected cases of destructive high-energy rectal injuries that are difficult to excise leaving healthy, well-perfused edges, or for hemodynamic instability as part of damage-control surgery."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la colostomía se reserva para bordes que no quedan sanos o para la inestabilidad.",
        "No: la reparación primaria es para la lesión no destructiva; esta es destructiva.",
        "No: lo sugerido en la lesión destructiva del paciente estable es resección y anastomosis.",
        "Correcta: resección y anastomosis primaria, con o sin ostomía de derivación."
      ]
    },
    {
      "id": "cir-c45",
      "tipo": "conducta",
      "topic": "Trauma · Reanimación de control de daños",
      "difficulty": "residencia",
      "src": "sangre_total26",
      "vignette": "Hombre de 31 años con herida penetrante en el abdomen, <span class='hy'>PA 70/40 y FC 140</span>, en choque hemorrágico. Va para cirugía. ¿Con qué reanimas mientras llega al quirófano?",
      "options": [
        "Hemoderivados balanceados o sangre total",
        "2 litros de cristaloide y después reevaluar",
        "Coloides sintéticos para expandir el volumen",
        "Vasopresor para llegar a PA sistólica de 120"
      ],
      "correct": 0,
      "whyCorrect": "La reanimación de control de daños entiende el trauma como una «falla de la sangre»: se pasó de reanimar con cristaloides a dar temprano hemoderivados balanceados. La sangre total muestra un claro beneficio de supervivencia en el trauma penetrante; en el cerrado los resultados son mixtos.",
      "pearl": "La sangre total reduce el total de transfusiones y simplifica la logística frente a los componentes separados.",
      "trap": "Empezar con litros de cristaloide antes de la sangre.",
      "cita": [
        {
          "donde": "Current Clinical Implications of Whole Blood in Trauma Resuscitation, Curr Anesthesiol Rep 2026;16:12, Introducción",
          "texto": "The Damage Control Resuscitation paradigm, which recognizes trauma as a cause of ‘blood failure,’ has driven a transition from crystalloid-based to early balanced blood product resuscitation as part of a multifaceted approach to management."
        },
        {
          "donde": "Current Clinical Implications of Whole Blood in Trauma Resuscitation, Curr Anesthesiol Rep 2026;16:12, Resumen",
          "texto": "Recent prospective randomized trials and observational studies indicate a pronounced survival advantage in penetrating trauma, whereas blunt trauma phenotypes exhibit mixed outcomes and potential coagulopathy risks."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: reanimación de control de daños con hemoderivados balanceados o sangre total.",
        "No: empezar con litros de cristaloide antes de la sangre es la trampa.",
        "No: la reanimación de control de daños usa hemoderivados balanceados tempranos.",
        "No: la reanimación de control de daños usa hemoderivados balanceados tempranos."
      ]
    },
    {
      "id": "cir-c46",
      "tipo": "conducta",
      "topic": "Quemaduras · Escisión temprana",
      "difficulty": "residencia",
      "src": "burn_sepsis26",
      "vignette": "Mujer de 40 años con <span class='hy'>quemaduras profundas en el 35 % de la superficie corporal</span>, ya reanimada y estable al tercer día. ¿Qué medida es la que más reduce la mortalidad por sepsis de la quemadura?",
      "options": [
        "Antibiótico profiláctico sistémico hasta el alta",
        "Escisión tangencial temprana e injerto",
        "Curaciones diarias esperando que la escara se desprenda",
        "Cultivos de vigilancia diarios de la herida"
      ],
      "correct": 1,
      "whyCorrect": "El avance más importante para reducir la mortalidad por sepsis de la herida fue la escisión tangencial temprana con injerto: se retira la escara, que es tejido necrótico y avascular donde crecen las bacterias, usualmente en los primeros 7 días.",
      "pearl": "El antibiótico profiláctico para los procedimientos quirúrgicos no debe pasar de 24 a 48 horas.",
      "trap": "Esperar a que la escara se desprenda sola.",
      "cita": [
        {
          "donde": "Sepsis in the major burn patient, Crit Care Sepsis Severe Infect 2026;1:16, Manejo quirúrgico",
          "texto": "The single most important advance in reducing mortality from burn wound sepsis has been the adoption of early tangential excision and grafting."
        },
        {
          "donde": "Sepsis in the major burn patient, Crit Care Sepsis Severe Infect 2026;1:16, Manejo antimicrobiano",
          "texto": "The duration of therapy should be the shortest effective course, and prophylactic antibiotics for surgical procedures should not exceed 24–48 hours."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el antibiótico profiláctico para cirugía no debe pasar de 24 a 48 horas.",
        "Correcta: la escisión tangencial temprana con injerto es el avance que más redujo la mortalidad por sepsis.",
        "No: esperar a que la escara se desprenda deja el tejido necrótico donde crecen las bacterias.",
        "No: lo que más reduce la mortalidad por sepsis es retirar la escara con escisión temprana."
      ]
    },
    {
      "id": "cir-c47",
      "tipo": "conducta",
      "topic": "Quemaduras · Sospecha de sepsis en el gran quemado",
      "difficulty": "dificil",
      "src": "burn_sepsis26",
      "vignette": "Hombre de 45 años con quemaduras del 50 %, en el día 8. Desde el ingreso tiene <span class='hy'>fiebre, taquicardia y leucocitosis</span>. Hoy aparecen <span class='hy'>trombocitopenia, hiperglucemia nueva e intolerancia a la nutrición enteral</span>. ¿Qué haces?",
      "options": [
        "Nada nuevo: es la respuesta inflamatoria de la quemadura",
        "Esperar a que la procalcitonina pase de 2 ng/mL",
        "Buscar el foco e iniciar antibiótico empírico",
        "Bajar la nutrición enteral a la mitad y vigilar"
      ],
      "correct": 2,
      "whyCorrect": "La fiebre, la taquicardia y la leucocitosis aparecen en muchos quemados sin infección. Por eso la American Burn Association usa criterios propios: con sospecha clínica y 3 o más de sus 6 predictores (temperatura extrema, taquicardia progresiva, taquipnea, trombocitopenia, hiperglucemia, intolerancia enteral) se busca el foco y se inicia antibiótico empírico.",
      "pearl": "Los criterios de respuesta inflamatoria sistémica no sirven en el gran quemado: los cumple sin estar infectado.",
      "trap": "Atribuir todo a la respuesta inflamatoria de la quemadura.",
      "cita": [
        {
          "donde": "Sepsis in the major burn patient, Crit Care Sepsis Severe Infect 2026;1:16, Diagnóstico",
          "texto": "Many burn patients fulfil systemic inflammatory response syndrome criteria (fever, tachycardia, tachypnoea and leukocytosis) in the absence of infection, limiting the specificity of these diagnostic parameters."
        },
        {
          "donde": "Sepsis in the major burn patient, Crit Care Sepsis Severe Infect 2026;1:16, Criterios de la American Burn Association",
          "texto": "A clinical suspicion of infection, in addition to meeting at least 3 of the 6 burn-specific predictors, should prompt an investigation for the infectious source and initiation of empiric systemic antibiotics. These include abnormalities such as extreme temperature changes, progressive tachycardia, tachypnoea, thrombocytopenia, hyperglycaemia, and intolerance to enteral feeding."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: cumple 3 o más predictores de la American Burn Association: se busca el foco.",
        "No: con sospecha clínica y 3 o más predictores se inicia antibiótico empírico.",
        "Correcta: sospecha clínica con 3 o más predictores: buscar el foco y antibiótico empírico.",
        "No: la intolerancia enteral es uno de los predictores de sepsis; se busca el foco."
      ]
    },
    {
      "id": "cir-c48",
      "tipo": "critica",
      "topic": "Perioperatorio · Presión negativa en la incisión",
      "difficulty": "dificil",
      "src": "inpwt_ssi26",
      "vignette": "Un metaanálisis de 85 ensayos (16.980 pacientes) compara la <span class='hy'>terapia de presión negativa en la incisión cerrada</span> con el apósito estándar. ¿Qué conclusión es correcta?",
      "options": [
        "Reduce la infección de órgano y espacio y la mortalidad",
        "No cambia la infección superficial ni la profunda",
        "Reduce la infección superficial sin aumentar los efectos adversos",
        "NNT 21 para evitar 1 infección; NNH 18 para ampollas"
      ],
      "correct": 3,
      "whyCorrect": "Redujo la infección global, la profunda y la superficial, pero no la de órgano y espacio, los reingresos ni la mortalidad. Hay que tratar 21 pacientes para evitar una infección, y por cada 18 aparece una ampolla en la piel: el beneficio y el daño son de tamaño parecido.",
      "pearl": "Por eso los autores proponen usarla de forma selectiva en pacientes de alto riesgo.",
      "trap": "Leer solo la reducción relativa del riesgo sin mirar el NNT y el NNH.",
      "cita": [
        {
          "donde": "Incisional NPWT for prevention of SSI, JAMA Surgery 2026, Resultados",
          "texto": "The number needed to treat was 21 for SSI; the number needed to harm was 18 for skin blistering and 11 for device-related adverse events."
        },
        {
          "donde": "Incisional NPWT for prevention of SSI, JAMA Surgery 2026, Resultados",
          "texto": "No significant differences were observed for organ-space SSI, readmission, or mortality."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: no redujo la infección de órgano y espacio ni la mortalidad.",
        "No: sí redujo la infección superficial y la profunda.",
        "No: el beneficio viene con efectos adversos de la piel, como las ampollas (NNH 18).",
        "Correcta: NNT 21 para evitar una infección y NNH 18 para ampollas."
      ]
    },
    {
      "id": "cir-c49",
      "tipo": "diagnostico",
      "topic": "Trauma · Herida toracoabdominal izquierda en paciente estable",
      "difficulty": "residencia",
      "src": "udea_toracoab22",
      "vignette": "Hombre de 25 años con <span class='hy'>herida por arma cortopunzante toracoabdominal izquierda</span>. Está <span class='hy'>estable, sin irritación peritoneal</span> y la radiografía de tórax es normal. ¿Qué estudio recomiendas para descartar lesión del diafragma?",
      "options": [
        "Tomografía de tórax y abdomen con contraste",
        "Laparoscopia diagnóstica",
        "Ecografía E-FAST y alta si es negativa",
        "Observación 24 horas sin estudios"
      ],
      "correct": 1,
      "whyCorrect": "La laparoscopia es el estándar de referencia: diagnostica y repara en el mismo acto, con valor predictivo negativo de 96 %. La tomografía no basta para descartar la lesión: se le escapan entre 12 y 63 % de las heridas del diafragma.",
      "pearl": "Se prefiere la laparoscopia a la toracoscopia: las lesiones del tórax suelen resolverse con un tubo, pero 53 a 88,9 % de los pacientes estables tienen lesiones abdominales que pueden requerir cirugía.",
      "trap": "Dar de alta con una tomografía o una ecografía normales.",
      "cita": [
        {
          "donde": "Memorias UdeA 2022, Enfoque del paciente con trauma toracoabdominal, Laparoscopia y toracoscopia",
          "texto": "Debido a una mayor capacidad diagnóstica de la laparoscopia frente a los estudios de imagen disponibles se recomienda recurrir a ella en los pacientes estables hemodinámicamente, sin signos de irritación y trauma penetrante toracoabdominal."
        },
        {
          "donde": "Memorias UdeA 2022, Enfoque del paciente con trauma toracoabdominal, Tomografía computarizada",
          "texto": "El alto porcentaje de lesiones inadvertidas en la tomografía, que varía del 12 % al 63 % hacen que la TAC no sea suficiente para descartar trauma diafragmático."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: a la tomografía se le escapan entre 12 y 63 % de las heridas del diafragma.",
        "Correcta: laparoscopia diagnóstica, que diagnostica y repara en el mismo acto.",
        "No: una ecografía o una tomografía normales no descartan la lesión del diafragma.",
        "No: en la herida toracoabdominal estable se recurre a la laparoscopia."
      ]
    },
    {
      "id": "cir-c50",
      "tipo": "diagnostico",
      "topic": "Trauma · Límites del área toracoabdominal",
      "difficulty": "basica",
      "src": "udea_toracoab22",
      "vignette": "Mujer de 30 años con una herida por arma cortopunzante en la <span class='hy'>región lateral izquierda, a nivel del séptimo espacio intercostal</span>. ¿Por qué debes sospechar lesión del diafragma?",
      "options": [
        "La herida está en el área toracoabdominal",
        "Toda herida torácica lesiona el diafragma",
        "El diafragma solo se lesiona por debajo de las costillas",
        "Solo si hay neumotórax en la radiografía"
      ],
      "correct": 0,
      "whyCorrect": "La región toracoabdominal va, por arriba, del cuarto espacio intercostal adelante, el sexto en la región lateral y la punta de la escápula (octavo espacio) atrás. Una herida en esa zona puede lesionar el diafragma y vísceras del tórax y del abdomen.",
      "pearl": "La lesión del diafragma es izquierda en 75 a 80 % de los casos; la bilateral es rara (3 %).",
      "trap": "Manejar como herida solo torácica una lesión por debajo del cuarto espacio anterior o del sexto lateral.",
      "cita": [
        {
          "donde": "Memorias UdeA 2022, Enfoque del paciente con trauma toracoabdominal, Introducción",
          "texto": "En 1989, Madden describió los límites superiores de la región toracoabdominal así: cuarto espacio intercostal en la zona anterior, sexto espacio intercostal en la región lateral, y a nivel posterior el ángulo inferior de la escápula que corresponde al octavo espacio intercostal."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: el sexto espacio lateral es el límite superior del área toracoabdominal.",
        "No: el riesgo es por estar en el área toracoabdominal, no por ser una herida torácica cualquiera.",
        "No: el área toracoabdominal empieza en el cuarto espacio adelante y el sexto lateral.",
        "No: el riesgo depende de la ubicación en el área toracoabdominal, no del neumotórax."
      ]
    },
    {
      "id": "cir-c51",
      "tipo": "conducta",
      "topic": "Trauma · Herida diafragmática aislada",
      "difficulty": "residencia",
      "src": "udea_toracoab22",
      "vignette": "En la laparoscopia de un paciente estable con herida toracoabdominal izquierda se encuentra una <span class='hy'>laceración de 1 cm del diafragma</span>, sin otras lesiones. ¿Qué haces?",
      "options": [
        "Dejarla: los defectos pequeños cierran solos",
        "Observar y repetir la laparoscopia en 48 h",
        "Reparar la laceración del diafragma",
        "Solo dejar tubo de tórax y antibiótico"
      ],
      "correct": 2,
      "whyCorrect": "Las heridas aisladas del diafragma también se reparan: el movimiento continuo con la respiración hace muy improbable que el defecto cierre solo; al contrario, crece y da complicaciones como la hernia.",
      "pearl": "La diferencia de presión entre abdomen y pleura (7 a 20 cmH2O, y en el trauma cerrado puede pasar de 100) empuja las vísceras por el defecto.",
      "trap": "Pensar que un defecto pequeño del diafragma cicatriza solo.",
      "cita": [
        {
          "donde": "Memorias UdeA 2022, Enfoque del paciente con trauma toracoabdominal, Enfoque diagnóstico y terapéutico",
          "texto": "Esto también aplica para las heridas diafragmáticas aisladas, ya que su continuo movimiento en relación con la mecánica respiratoria hace muy improbable un cierre espontáneo del defecto, y por el contrario, suelen progresar en tamaño y generar complicaciones."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: por el movimiento respiratorio el defecto no cierra solo; crece.",
        "No: las heridas aisladas del diafragma se reparan.",
        "Correcta: las heridas aisladas del diafragma también se reparan.",
        "No: el defecto del diafragma se repara; si no, crece y da complicaciones."
      ]
    },
    {
      "id": "cir-c52",
      "tipo": "datos",
      "topic": "Trauma · Hernia diafragmática traumática tardía",
      "difficulty": "dificil",
      "src": "udea_toracoab22",
      "vignette": "Hombre de 38 años con <span class='hy'>herida por arma cortopunzante toracoabdominal izquierda hace 2 años</span>, manejada sin cirugía. Ahora consulta por plenitud temprana, dolor toracoabdominal y vómito. La radiografía muestra un <span class='hy'>nivel hidroaéreo en el hemitórax izquierdo</span>. ¿Qué víscera es la que más se hernia de ese lado?",
      "options": [
        "Bazo",
        "Intestino grueso",
        "Hígado",
        "Estómago"
      ],
      "correct": 3,
      "whyCorrect": "Es una hernia diafragmática traumática que pasó inadvertida. Del lado izquierdo se hernian, en orden: estómago, bazo, colon, hígado, intestino delgado y epiplón. Si se complica, la mortalidad llega a 60 % y a 80 % si la víscera se estrangula.",
      "pearl": "La mayoría de las hernias crónicas se diagnostican en los 3 años siguientes, pero pueden aparecer hasta 20 años después. Del lado derecho el hígado protege y, si hay hernia, suele ser el hígado.",
      "trap": "Atribuir los síntomas a otra causa sin recordar la herida antigua.",
      "cita": [
        {
          "donde": "Memorias UdeA 2022, Enfoque del paciente con trauma toracoabdominal, Epidemiología",
          "texto": "Los órganos que más frecuentemente se hernian al lado izquierdo son, en orden de frecuencia, el estómago, bazo, intestino grueso, hígado, intestino delgado y omento."
        },
        {
          "donde": "Memorias UdeA 2022, Enfoque del paciente con trauma toracoabdominal, Epidemiología",
          "texto": "Cuando esto ocurre, la mortalidad puede ascender hasta un 60 % y en casos de estrangulamiento de la víscera herniada, puede ser tan alta como del 80 %."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el bazo es el segundo en frecuencia del lado izquierdo.",
        "No: del lado izquierdo, el más frecuente es el estómago.",
        "No: el hígado se hernia sobre todo del lado derecho.",
        "Correcta: del lado izquierdo, el estómago es la víscera que más se hernia."
      ]
    },
    {
      "id": "cir-c53",
      "tipo": "critica",
      "topic": "Perioperatorio · Náusea y vómito posoperatorios",
      "difficulty": "dificil",
      "src": "teas_nvpo26",
      "vignette": "En un ensayo con 232 mujeres con náusea y vómito posoperatorios moderados a graves tras cirugía de tiroides o de columna cervical, la estimulación eléctrica del punto PC6 logró remisión a las 2 h en 77,6 % frente a 55,2 % con metoclopramida. El NNT fue 4,46. ¿Cómo lo interpretas?",
      "options": [
        "Hay que tratar 25 pacientes para lograr 1 mejoría",
        "Cerca de 5 tratadas logran 1 remisión adicional",
        "Sirve igual para hombres y cualquier cirugía",
        "El efecto es significativo, así que no necesita confirmación en otros ensayos"
      ],
      "correct": 1,
      "whyCorrect": "Un NNT de 4,46 quiere decir que, por cada 5 pacientes tratadas con estimulación en vez de metoclopramida, 1 más logra alivio importante. La recaída a las 24 h también fue menor: 12,2 % frente a 56,3 %.",
      "pearl": "Límite del estudio: solo incluyó mujeres y cirugías con poco dolor posoperatorio, así que no se puede generalizar.",
      "trap": "Leer el NNT como un número de cientos o asumir que el resultado sirve para cualquier paciente.",
      "cita": [
        {
          "donde": "TEAS vs Metoclopramide for PONV, JAMA Surgery 2026;161(3):268-273, Resultados",
          "texto": "This translated to a 50% reduction in PONV risk with TEAS (risk ratio, 0.50; 95% CI, 0.34-0.73). The attributable risk difference was 22% (95% CI, 11.0%-35.0%), yielding a number needed to treat of 4.46 (95% CI, 2.85-9.42), indicating that 1 additional case of significant relief is achieved per 5 patients treated with TEAS."
        },
        {
          "donde": "TEAS vs Metoclopramide for PONV, JAMA Surgery 2026;161(3):268-273, Limitaciones",
          "texto": "First, the generalizability of our findings is constrained by the gender-restricted sampling strategy for the reason noted above."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el NNT es cercano a 5; un valor de 25 no corresponde a lo observado.",
        "Correcta: por cada 5 tratadas con estimulación, 1 más logra la remisión.",
        "No: el estudio solo incluyó mujeres; no se puede generalizar.",
        "No: un solo ensayo de 232 mujeres con cirugías específicas no permite generalizar sin replicación."
      ]
    },
    {
      "id": "cir-c54",
      "tipo": "diagnostico",
      "topic": "Vía biliar · Gravedad de la colecistitis aguda",
      "difficulty": "residencia",
      "src": "tg18_dx",
      "vignette": "Mujer de 55 años con dolor en el hipocondrio derecho y fiebre <span class='hy'>desde hace 4 días</span>. Murphy positivo, leucocitos 14.000. La ecografía confirma colecistitis aguda. No tiene disfunción de órganos. ¿Qué grado tiene según Tokio 2018?",
      "options": [
        "Grado I (leve)",
        "Grado II (moderada)",
        "Grado III (grave)",
        "No se puede graduar sin tomografía"
      ],
      "correct": 1,
      "whyCorrect": "Es grado II porque los síntomas llevan más de 72 horas. Basta uno de estos: leucocitos mayores de 18.000, masa dolorosa palpable en el hipocondrio derecho, más de 72 h de evolución o inflamación local marcada (gangrena, absceso, peritonitis biliar, colecistitis enfisematosa).",
      "pearl": "Grado III es el que tiene disfunción de órganos; grado I, el que no cumple criterios de II ni de III.",
      "trap": "Graduar solo por los leucocitos y olvidar el tiempo de evolución.",
      "cita": [
        {
          "donde": "Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis, J Hepatobiliary Pancreat Sci 2018;25:41-54, Tabla de gravedad",
          "texto": "“Grade II” acute cholecystitis is associated with any one of the following conditions: 1. Elevated WBC count (>18,000/mm3) 2. Palpable tender mass in the right upper abdominal quadrant 3. Duration of complaints >72 h 4. Marked local inflammation (gangrenous cholecystitis, pericholecystic abscess, hepatic abscess, biliary peritonitis, emphysematous cholecystitis)"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: más de 72 horas de evolución ya la hacen grado II.",
        "Correcta: grado II por más de 72 horas de síntomas.",
        "No: el grado III exige disfunción de órganos, que no tiene.",
        "No: el grado se define con criterios clínicos y de laboratorio."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c55",
      "tipo": "diagnostico",
      "topic": "Vía biliar · Sospecha frente a diagnóstico definitivo",
      "difficulty": "basica",
      "src": "tg18_dx",
      "vignette": "Hombre de 48 años en urgencias con <span class='hy'>Murphy positivo, temperatura de 38,4 °C y proteína C reactiva alta</span>. Todavía no le han hecho ningún estudio de imagen. Según Tokio 2018, ¿en qué categoría está y qué sigue?",
      "options": [
        "Sospecha; ecografía abdominal para confirmar",
        "Diagnóstico definitivo; operar sin imágenes",
        "Diagnóstico definitivo; pedir gammagrafía",
        "Sospecha; tomografía con contraste de entrada"
      ],
      "correct": 0,
      "whyCorrect": "Un signo local (Murphy, dolor o masa en el hipocondrio derecho) más uno sistémico (fiebre, PCR o leucocitos elevados) da sospecha. El diagnóstico definitivo exige además la imagen, y la ecografía abdominal es el primer estudio.",
      "pearl": "El signo de Murphy solo tiene sensibilidad de 20,5 % (especificidad 87,5 %): no basta para descartar.",
      "trap": "Dar el diagnóstico por definitivo sin imagen.",
      "cita": [
        {
          "donde": "Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis, J Hepatobiliary Pancreat Sci 2018;25:41-54, Criterios diagnósticos",
          "texto": "Suspected diagnosis: one item in A + one item in B Definite diagnosis: one item in A + one item in B + C"
        },
        {
          "donde": "Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis, J Hepatobiliary Pancreat Sci 2018;25:41-54, Imágenes",
          "texto": "Abdominal US should be the first method of diagnostic imaging used for acute cholecystitis."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: signo local más sistémico es sospecha; la ecografía confirma.",
        "No: el diagnóstico definitivo exige además la imagen.",
        "No: sin imagen es solo sospecha, y el primer estudio es la ecografía.",
        "No: el primer estudio de imagen es la ecografía abdominal."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c56",
      "tipo": "conducta",
      "topic": "Vía biliar · Colecistitis grado II con alto riesgo quirúrgico",
      "difficulty": "residencia",
      "src": "tg18_flow",
      "vignette": "Hombre de 78 años con colecistitis aguda <span class='hy'>grado II</span>, con <span class='hy'>Charlson de 7 y ASA III</span>. ¿Qué recomienda Tokio 2018?",
      "options": [
        "Colecistectomía laparoscópica temprana en las primeras 72 h",
        "Tratamiento médico o drenaje, y colecistectomía luego",
        "Colecistectomía abierta de urgencia",
        "Antibiótico y alta sin cirugía posterior"
      ],
      "correct": 1,
      "whyCorrect": "En el grado II se hace colecistectomía laparoscópica temprana si Charlson es 5 o menos y ASA 2 o menos. Si no, primero tratamiento médico o drenaje de la vesícula, y la colecistectomía después.",
      "pearl": "Riesgo quirúrgico en grado I y II: Charlson 6 o más y ASA 3 o más.",
      "trap": "Operar de inmediato a todo paciente con colecistitis sin mirar su riesgo.",
      "cita": [
        {
          "donde": "Tokyo Guidelines 2018: flowchart for the management of acute cholecystitis, J Hepatobiliary Pancreat Sci 2018;25:55-72, Resumen",
          "texto": "For Grade II AC, if patients meet the criteria of CCI ≤5 and ASA-PS ≤2, TG18 recommends early Lap-C performed by experienced surgeons; and if not, after medical treatment and/or gallbladder drainage, Lap-C would be indicated."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la colecistectomía temprana en grado II exige Charlson de 5 o menos y ASA de 2 o menos.",
        "Correcta: con Charlson 7 y ASA III, primero tratamiento médico o drenaje y luego colecistectomía.",
        "No: no cumple criterios para cirugía temprana; primero tratamiento médico o drenaje.",
        "No: tras el tratamiento médico o el drenaje está indicada la colecistectomía."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c57",
      "tipo": "conducta",
      "topic": "Vía biliar · Colecistitis grado III con factores predictivos negativos",
      "difficulty": "dificil",
      "src": "tg18_flow",
      "vignette": "Mujer de 81 años con colecistitis aguda <span class='hy'>grado III</span>, con <span class='hy'>bilirrubina total de 3,1 mg/dL y confusión</span>. Ya recibe antibiótico y soporte. ¿Qué haces?",
      "options": [
        "Drenaje biliar temprano y cirugía diferida",
        "Colecistectomía laparoscópica urgente",
        "Solo antibiótico, sin drenaje ni cirugía",
        "Colecistectomía abierta en las primeras 6 h"
      ],
      "correct": 0,
      "whyCorrect": "La ictericia (bilirrubina 2 mg/dL o más), la disfunción neurológica y la respiratoria son factores predictivos negativos en el grado III: aumentan la mortalidad quirúrgica. Si no es candidata a cirugía temprana, se hace drenaje biliar temprano o urgente y la colecistectomía cuando mejore.",
      "pearl": "La disfunción renal y la cardiovascular son «fallas favorables»: suelen revertir con el soporte y no contraindican la cirugía temprana en un centro con experiencia.",
      "trap": "Operar de urgencia a una paciente con factores predictivos negativos.",
      "cita": [
        {
          "donde": "Tokyo Guidelines 2018: flowchart for the management of acute cholecystitis, J Hepatobiliary Pancreat Sci 2018;25:55-72, Factores predictivos",
          "texto": "Based on these studies, the TG18 guidelines define neurological dysfunction, respiratory dysfunction, and coexistence of jaundice (TBil ≥2 mg/dl) as negative predictive factors in Grade III AC, as multivariate analysis has shown these independent factors to be associated with a significant increase surgical mortality rates (mortality rate within 30 days of surgery)."
        },
        {
          "donde": "Tokyo Guidelines 2018: flowchart for the management of acute cholecystitis, J Hepatobiliary Pancreat Sci 2018;25:55-72, Resumen",
          "texto": "If the patient is not considered suitable for early surgery, TG18 recommends early/urgent biliary drainage followed by delayed Lap-C once the patient’s overall condition has improved."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: con factores predictivos negativos, drenaje biliar temprano y colecistectomía diferida.",
        "No: la ictericia y la disfunción neurológica aumentan la mortalidad quirúrgica.",
        "No: si no es candidata a cirugía temprana, se hace drenaje biliar temprano.",
        "No: operar de urgencia con factores predictivos negativos es la trampa."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c58",
      "tipo": "diagnostico",
      "topic": "Páncreas · Diagnóstico de pancreatitis aguda",
      "difficulty": "basica",
      "src": "iap25",
      "vignette": "Mujer de 40 años con <span class='hy'>dolor epigástrico agudo irradiado a la espalda</span> y <span class='hy'>lipasa 5 veces el límite superior</span>. En la ecografía hay colelitiasis; el páncreas no se ve por interposición de gas. ¿Qué te falta para diagnosticar pancreatitis aguda?",
      "options": [
        "Tomografía contrastada de abdomen para confirmar",
        "Nada más: ya cumple dos de tres criterios",
        "Amilasa además de la lipasa",
        "Resonancia magnética de páncreas"
      ],
      "correct": 1,
      "whyCorrect": "El diagnóstico exige 2 de 3 criterios: dolor abdominal superior agudo, lipasa o amilasa mayor de 3 veces el límite superior, e imagen compatible. Con dolor típico y lipasa 5 veces, el diagnóstico está hecho sin imagen del páncreas.",
      "pearl": "La ecografía al ingreso sirve para buscar cálculos (causa), no para diagnosticar la pancreatitis.",
      "trap": "Pedir tomografía para «confirmar» cuando ya se cumplen dos criterios.",
      "cita": [
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 1",
          "texto": "Acute pancreatitis (AP) should be diagnosed based on the fulfillment of two out of three criteria: (i) clinical- acute upper abdominal pain, (ii) biochemical-elevated pancreatic enzymes (serum lipase or amylase concentration >3 times upper limit of normal) and (iii) imaging- features of acute pancreatic inflammation with or without necrosis on abdominal imaging, typically computed tomography or ultrasonography (USG)."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: ya cumple dos de tres criterios; no hace falta imagen del páncreas.",
        "Correcta: dolor típico y lipasa mayor de 3 veces: diagnóstico hecho.",
        "No: basta la lipasa o la amilasa mayor de 3 veces el límite superior.",
        "No: ya cumple dos de tres criterios; no hace falta imagen."
      ]
    },
    {
      "id": "cir-c59",
      "tipo": "conducta",
      "topic": "Páncreas · Cuándo pedir tomografía en pancreatitis",
      "difficulty": "residencia",
      "src": "iap25",
      "vignette": "Hombre de 45 años, bebedor, con pancreatitis aguda diagnosticada por dolor típico y lipasa elevada. Lleva <span class='hy'>10 horas de síntomas</span>, está estable y responde al manejo. El residente quiere una tomografía hoy para medir la gravedad. ¿Qué haces?",
      "options": [
        "Tomografía contrastada hoy para medir la necrosis",
        "Resonancia hoy en lugar de tomografía",
        "Tomografía sin contraste a las 24 horas",
        "No pedirla; solo si no mejora, a las 72-96 h"
      ],
      "correct": 3,
      "whyCorrect": "La tomografía inicial se pide si hay duda diagnóstica o si no responde al manejo o empeora. Para evaluar la gravedad, el mejor momento es al menos 72 a 96 horas después del inicio de los síntomas.",
      "pearl": "La tomografía temprana de rutina (antes de 48 h) no está recomendada.",
      "trap": "Pedir tomografía al ingreso en un paciente que va bien y ya tiene diagnóstico.",
      "cita": [
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 7",
          "texto": "Initial CT assessment in AP should be done if there is (i) diagnostic uncertainty and (ii) failure to respond to conservative treatment or clinical deterioration. The optimal timing for initial conventional CT to assess severity is at least 72–96 hours after the onset of symptoms."
        },
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Comentarios a la recomendación 7",
          "texto": "However, routine early CT within 48 hours is not recommended in AP"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la tomografía temprana de rutina (antes de 48 horas) no está recomendada.",
        "No: no hay duda diagnóstica ni mala evolución que justifique imagen hoy.",
        "No: para la gravedad, el mejor momento es a las 72 a 96 horas, y solo si no mejora.",
        "Correcta: no pedirla; si no mejora, a las 72 a 96 horas."
      ]
    },
    {
      "id": "cir-c60",
      "tipo": "conducta",
      "topic": "Páncreas · Líquidos en pancreatitis aguda",
      "difficulty": "residencia",
      "src": "iap25",
      "vignette": "Mujer de 38 años con pancreatitis aguda leve. <span class='hy'>PA 118/74 mmHg, FC 88</span>, sin signos de hipovolemia. ¿Qué líquidos indicas según la IAP 2025?",
      "options": [
        "Solución salina 0,9 % a 3 ml/kg/h",
        "Bolo de 20 ml/kg y Ringer a 3 ml/kg/h",
        "Lactato de Ringer a 1,5 ml/kg/h",
        "Lactato de Ringer a 5 a 10 ml/kg/h durante 24 horas"
      ],
      "correct": 2,
      "whyCorrect": "Se usa lactato de Ringer a un ritmo moderado de 1,5 ml/kg/h. El bolo se da solo si hay hipovolemia o hipotensión al ingreso, y se añaden líquidos según el hematocrito y los signos clínicos.",
      "pearl": "En el ensayo que comparó líquidos agresivos (bolo de 20 ml/kg y 3 ml/kg/h) con moderados, la sobrecarga de volumen fue de 21 % frente a 6 %, y se detuvo antes de tiempo.",
      "trap": "Reanimar con volúmenes agresivos a todo paciente con pancreatitis.",
      "cita": [
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 10",
          "texto": "Lactated Ringer's solution should be used for fluid therapy in patients with acute pancreatitis."
        },
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 11",
          "texto": "A moderate fluid infusion rate of 1.5 ml/kg/h is recommended. A fluid bolus is recommended if the patient has hypovolemia or hypotension at presentation. Additional fluids may be given depending on hematocrit and clinical signs of hypovolemia."
        },
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Comentarios a la recomendación 11",
          "texto": "an incidence of fluid overload in 21 % of patients in the aggressive fluids arm vs. 6 % in patients receiving moderate fluids (p < 0.01)."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: se usa lactato de Ringer a 1,5 ml/kg/h.",
        "No: el bolo es solo si hay hipovolemia o hipotensión; los líquidos agresivos dieron más sobrecarga.",
        "Correcta: lactato de Ringer a 1,5 ml/kg/h.",
        "No: la reanimación agresiva aumenta la sobrecarga de volumen sin mejorar los desenlaces."
      ]
    },
    {
      "id": "cir-c61",
      "tipo": "conducta",
      "topic": "Páncreas · Cuándo reiniciar la vía oral",
      "difficulty": "basica",
      "src": "iap25",
      "vignette": "Hombre de 50 años con pancreatitis aguda leve. En el <span class='hy'>segundo día</span> el dolor está controlado, <span class='hy'>tiene hambre y no vomita</span>. La lipasa sigue elevada. ¿Qué dieta indicas?",
      "options": [
        "Dieta sólida baja en grasa desde ya",
        "Ayuno hasta que la lipasa se normalice",
        "Sonda nasoyeyunal y nutrición enteral",
        "Nutrición parenteral total por 5 días"
      ],
      "correct": 0,
      "whyCorrect": "En la pancreatitis leve o moderada se inicia la vía oral en cuanto el paciente tenga apetito y no vomite. Es seguro empezar con una dieta sólida regular baja en grasa; no hay que esperar a que la lipasa baje ni pasar por líquidos claros.",
      "pearl": "Si no tolera la vía oral, nutrición enteral por sonda, idealmente en las primeras 72 horas.",
      "trap": "Esperar a que la lipasa se normalice para dar comida.",
      "cita": [
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 22",
          "texto": "In patients with predicted mild to moderate pancreatitis, oral feeding can be started as soon as possible when patients have an appetite and there is no vomiting. It is safe to start oral feeding with a regular, low-fat, solid diet."
        },
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 23",
          "texto": "Early enteral tube feeding, preferably within 72 hours of the onset of acute pancreatitis, is recommended if patients cannot tolerate oral feeding."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: con apetito y sin vómito, dieta sólida baja en grasa desde ya.",
        "No: no hay que esperar a que la lipasa baje.",
        "No: la sonda es para quien no tolera la vía oral; él tiene hambre y no vomita.",
        "No: tolera la vía oral; se inicia dieta oral."
      ]
    },
    {
      "id": "cir-c62",
      "tipo": "conducta",
      "topic": "Páncreas · Necrosis infectada",
      "difficulty": "dificil",
      "src": "iap25",
      "vignette": "Hombre de 55 años con pancreatitis necrosante. En el <span class='hy'>día 12</span> tiene fiebre y la tomografía muestra <span class='hy'>gas en la colección necrótica</span>, aún mal delimitada. Recibe antibiótico de amplio espectro, está estable y sin falla orgánica nueva. ¿Qué haces?",
      "options": [
        "Necrosectomía abierta urgente",
        "Seguir antibiótico y diferir el drenaje",
        "Suspender el antibiótico y observar",
        "Drenaje percutáneo y necrosectomía hoy mismo"
      ],
      "correct": 1,
      "whyCorrect": "Con necrosis infectada estable, se mantiene el antibiótico y la intervención se difiere hasta que la colección se encapsule (necrosis encapsulada), lo que toma unas 3 a 4 semanas. Luego se sigue el abordaje escalonado: drenaje percutáneo o endoscópico y, si hace falta, necrosectomía mínimamente invasiva.",
      "pearl": "Un drenaje antes de 4 semanas puede servir si falla el manejo médico, siempre que la colección ya esté al menos parcialmente encapsulada.",
      "trap": "Operar de entrada una necrosis infectada estable y mal delimitada.",
      "cita": [
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 37",
          "texto": "Interventional treatment should be delayed in patients with suspected or confirmed infected necrotizing pancreatitis, if possible, to allow for the collection to become ‘walled-off’ (Walled off necrosis; WON) with better demarcation and liquefaction of the necrosis, which generally takes around 3–4 weeks."
        },
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 40",
          "texto": "The step-up approach consisting of initial antibiotics, then percutaneous drainage or endoscopic transluminal drainage followed, if necessary, by minimally invasive necrosectomy via the retroperitoneal route or per-oral endoscopic necrosectomy is recommended for suspected or confirmed infected necrotizing pancreatitis."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: operar de entrada una necrosis infectada estable y mal delimitada es la trampa.",
        "Correcta: seguir el antibiótico y diferir la intervención hasta que la colección se encapsule.",
        "No: hay necrosis infectada; se mantiene el antibiótico.",
        "No: la intervención se difiere hasta que la colección se encapsule."
      ]
    },
    {
      "id": "cir-c63",
      "tipo": "conducta",
      "topic": "Páncreas · Pancreatitis por hipercalcemia",
      "difficulty": "dificil",
      "src": "iap25",
      "vignette": "Mujer de 60 años con pancreatitis aguda y <span class='hy'>calcio sérico de 14,8 mg/dL</span>. Está <span class='hy'>somnolienta</span>. ¿Con qué líquido haces la expansión de volumen?",
      "options": [
        "Lactato de Ringer a 1,5 ml/kg/h",
        "Lactato de Ringer y vitamina D",
        "Restricción de líquidos y furosemida sola",
        "Solución salina isotónica"
      ],
      "correct": 3,
      "whyCorrect": "Con calcio mayor de 14 mg/dL o alteración del estado de conciencia se baja el calcio de urgencia: expansión de volumen con solución salina isotónica, no con lactato de Ringer, y sin suplementos de calcio ni vitamina D. Luego se mide la PTH para buscar hiperparatiroidismo primario.",
      "pearl": "Es la excepción a la regla del lactato de Ringer en pancreatitis.",
      "trap": "Usar lactato de Ringer por costumbre en la pancreatitis con hipercalcemia grave.",
      "cita": [
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Afirmación de buena práctica 63",
          "texto": "In addition, patients with serum calcium levels >14 mg/dL or hypercalcemia accompanied by altered sensorium require emergent measures to reduce serum calcium levels, including volume expansion with isotonic saline (and not lactated Ringer's solution), and avoidance of calcium supplements and Vitamin D."
        },
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Afirmación de buena práctica 62",
          "texto": "Patients with AP and elevated serum calcium levels should be further evaluated by measuring serum parathyroid hormone (PTH)."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: con calcio mayor de 14 mg/dL la expansión se hace con solución salina, no con lactato de Ringer.",
        "No: se evitan los suplementos de calcio y vitamina D.",
        "No: la medida urgente es la expansión de volumen con solución salina isotónica.",
        "Correcta: expansión de volumen con solución salina isotónica."
      ]
    },
    {
      "id": "cir-c64",
      "tipo": "conducta",
      "topic": "Páncreas · Pancreatitis por hipertrigliceridemia",
      "difficulty": "residencia",
      "src": "iap25",
      "vignette": "Hombre de 42 años <span class='hy'>diabético</span> con pancreatitis aguda y <span class='hy'>triglicéridos de 2.400 mg/dL</span>. No tiene falla orgánica. Además del manejo estándar, ¿qué usas primero para bajar los triglicéridos?",
      "options": [
        "Plasmaféresis de entrada",
        "Fibrato por vía oral desde el ingreso",
        "Insulina intravenosa",
        "Heparina no fraccionada por 2 semanas"
      ],
      "correct": 2,
      "whyCorrect": "La insulina es la primera línea para bajar los triglicéridos en la pancreatitis por hipertrigliceridemia: recomendada en diabéticos y opcional en no diabéticos. La plasmaféresis se considera solo si hay falla orgánica persistente con triglicéridos altos, sobre todo con falla renal.",
      "pearl": "Ayuno las primeras 48 horas y luego dieta blanda baja en grasa por vía oral.",
      "trap": "Ir directo a la plasmaféresis en un paciente sin falla orgánica.",
      "cita": [
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 64",
          "texto": "Besides the standard care for acute pancreatitis, insulin is recommended in diabetics and may be considered in non-diabetic patients as the first- line therapy to reduce serum triglyceride (TG) levels for hypertriglyceridemia-associated acute pancreatitis (HTGP)."
        },
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 65",
          "texto": "In patients with HTGP, plasmapheresis may be considered in case of persistent organ failure with high TG levels, particularly in patients with acute renal failure."
        },
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 66",
          "texto": "Patients with HTGP should fast for the first 48 hours, followed by an oral low-fat soft diet."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la plasmaféresis se considera solo con falla orgánica persistente.",
        "No: la primera línea para bajar los triglicéridos es la insulina.",
        "Correcta: insulina como primera línea, recomendada en diabéticos.",
        "No: la primera línea para bajar los triglicéridos es la insulina."
      ]
    },
    {
      "id": "cir-c65",
      "tipo": "conducta",
      "topic": "Páncreas · CPRE en pancreatitis biliar",
      "difficulty": "residencia",
      "src": "iap25",
      "vignette": "Mujer de 47 años con pancreatitis biliar <span class='hy'>predicha grave</span>. <span class='hy'>Sin fiebre ni ictericia</span>, bilirrubina 1,8 mg/dL y colédoco no dilatado. ¿Indicas CPRE temprana?",
      "options": [
        "No hacer CPRE temprana",
        "Sí, CPRE en las primeras 24 h por ser grave",
        "Sí, CPRE en 72 h para prevenir la necrosis",
        "Sí, papilotomía y prótesis de rutina"
      ],
      "correct": 0,
      "whyCorrect": "La CPRE temprana no está indicada en la pancreatitis biliar sin colangitis, sea leve o grave. Se hace CPRE temprana cuando hay colangitis aguda, y de forma electiva si la colangiorresonancia o la ecoendoscopia muestran un cálculo en el colédoco.",
      "pearl": "Gravedad no es lo mismo que obstrucción: lo que manda la CPRE temprana es la colangitis.",
      "trap": "Indicar CPRE solo porque la pancreatitis es grave.",
      "cita": [
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 28",
          "texto": "ii. Early ERCP/ES is not recommended in predicted severe acute biliary pancreatitis without acute cholangitis (Strong recommendation; moderate quality evidence) iii. Early ERCP/ES is recommended in patients with acute biliary pancreatitis and acute cholangitis"
        },
        {
          "donde": "ASGE guideline on choledocholithiasis, Gastrointest Endosc 2019;89:1075-105, Pregunta 2",
          "texto": "In patients with gallstone pancreatitis without cholangitis or biliary obstruction/choledocholithiasis we recommend against urgent (<48 hours) ERCP."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: sin colangitis no está indicada la CPRE temprana, aunque sea grave.",
        "No: la gravedad no indica la CPRE temprana; la colangitis sí.",
        "No: sin colangitis ni obstrucción no se hace CPRE temprana.",
        "No: sin colangitis ni obstrucción no se hace CPRE."
      ]
    },
    {
      "id": "cir-c66",
      "tipo": "conducta",
      "topic": "Vía biliar · Coledocolitiasis de riesgo alto",
      "difficulty": "residencia",
      "src": "asge19",
      "vignette": "Mujer de 50 años con cólico biliar e ictericia, sin fiebre. <span class='hy'>Bilirrubina total 5,2 mg/dL</span>. Ecografía: colelitiasis y <span class='hy'>colédoco de 9 mm</span>, sin cálculo visible en la vía biliar. ¿Qué sigue según la ASGE?",
      "options": [
        "Colangiorresonancia antes de decidir",
        "CPRE directa",
        "Colecistectomía sin estudiar la vía biliar",
        "Ecoendoscopia antes de decidir"
      ],
      "correct": 1,
      "whyCorrect": "Es riesgo alto: bilirrubina mayor de 4 mg/dL con colédoco dilatado (más de 6 mm con vesícula). Los criterios de riesgo alto son ese, un cálculo visto en el colédoco o la colangitis, y llevan directo a CPRE.",
      "pearl": "Riesgo intermedio (pruebas hepáticas alteradas, edad mayor de 55 años o colédoco dilatado solo): colangiorresonancia, ecoendoscopia o estudio intraoperatorio.",
      "trap": "Pedir más imágenes a una paciente que ya cumple criterio de riesgo alto.",
      "cita": [
        {
          "donde": "ASGE guideline on choledocholithiasis, Gastrointest Endosc 2019;89:1075-105, Pregunta 6",
          "texto": "we suggest the following HIGH-RISK criteria to directly prompt ERCP for suspected choledocholithiasis: (1) CBD stone on ultrasound or cross-sectional imaging or (2) Total bilirubin >4 mg/dL AND dilated common bile duct on imaging (>6 mm with gallbladder in situ) or (3) Ascending cholangitis."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: ya cumple un criterio de riesgo alto; va directo a CPRE.",
        "Correcta: bilirrubina mayor de 4 mg/dL con colédoco dilatado: CPRE directa.",
        "No: tiene riesgo alto de coledocolitiasis; hay que tratar la vía biliar.",
        "No: ya cumple un criterio de riesgo alto; va directo a CPRE."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c67",
      "tipo": "diagnostico",
      "topic": "Vía biliar · Coledocolitiasis de riesgo intermedio",
      "difficulty": "residencia",
      "src": "asge19",
      "vignette": "Hombre de <span class='hy'>62 años</span> con colelitiasis sintomática. Fosfatasa alcalina y transaminasas <span class='hy'>levemente elevadas</span>, bilirrubina 1,6 mg/dL. Colédoco de 5 mm, sin cálculos visibles. ¿Qué sigue?",
      "options": [
        "CPRE diagnóstica",
        "Colecistectomía sin estudiar la vía biliar",
        "Tomografía de abdomen con contraste",
        "Colangiorresonancia o ecoendoscopia"
      ],
      "correct": 3,
      "whyCorrect": "Tiene riesgo intermedio (pruebas hepáticas alteradas y edad mayor de 55 años) sin criterios de riesgo alto. Se confirma con colangiorresonancia o ecoendoscopia (o colangiografía o ecografía intraoperatorias); la elección depende de la experiencia local y la disponibilidad.",
      "pearl": "La CPRE diagnóstica se evita: tiene riesgo y poco beneficio.",
      "trap": "Ir a CPRE sin confirmar el cálculo en un paciente de riesgo intermedio.",
      "cita": [
        {
          "donde": "ASGE guideline on choledocholithiasis, Gastrointest Endosc 2019;89:1075-105, Pregunta 6",
          "texto": "In patients with INTERMEDIATE-RISK criteria of abnormal liver tests or age >55 years or dilated CBD on ultrasound, we suggest EUS, MRCP, laparoscopic intraoperative cholangiography (IOC), or laparoscopic intraoperative ultrasound for further evaluation."
        },
        {
          "donde": "ASGE guideline on choledocholithiasis, Gastrointest Endosc 2019;89:1075-105, Pregunta 1",
          "texto": "In patients with intermediate risk of choledocholithiasis we suggest either EUS or MRCP given high specificity; consider factors including patient preference, local expertise, and availability."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: en el riesgo intermedio no se va a CPRE sin confirmar el cálculo.",
        "No: tiene riesgo intermedio; se estudia la vía biliar.",
        "No: se confirma con colangiorresonancia o ecoendoscopia.",
        "Correcta: riesgo intermedio: colangiorresonancia o ecoendoscopia."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c68",
      "tipo": "conducta",
      "topic": "Vía biliar · Colelitiasis sintomática de riesgo bajo",
      "difficulty": "basica",
      "src": "asge19",
      "vignette": "Mujer de 35 años con cólicos biliares a repetición. <span class='hy'>Pruebas hepáticas normales</span> y <span class='hy'>colédoco de 4 mm</span> en la ecografía. ¿Qué haces?",
      "options": [
        "Colangiorresonancia antes de operar",
        "Colecistectomía sin colangiografía",
        "CPRE antes de la colecistectomía",
        "Colecistectomía con colangiografía intraoperatoria"
      ],
      "correct": 1,
      "whyCorrect": "Sin ningún factor de riesgo de coledocolitiasis (pruebas hepáticas normales, menor de 55 años, colédoco no dilatado), la ASGE sugiere colecistectomía sin colangiografía intraoperatoria.",
      "pearl": "Los factores de riesgo intermedio son pruebas hepáticas alteradas, edad mayor de 55 años y colédoco dilatado en la ecografía.",
      "trap": "Estudiar la vía biliar en una paciente sin ningún factor de riesgo.",
      "cita": [
        {
          "donde": "ASGE guideline on choledocholithiasis, Gastrointest Endosc 2019;89:1075-105, Pregunta 6",
          "texto": "For patients with symptomatic cholelithiasis without any of these risk factors, we suggest cholecystecomy without IOC."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: sin factores de riesgo no se estudia la vía biliar.",
        "Correcta: sin factores de riesgo, colecistectomía sin colangiografía intraoperatoria.",
        "No: sin factores de riesgo no se estudia la vía biliar.",
        "No: sin factores de riesgo se sugiere colecistectomía sin colangiografía."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c69",
      "tipo": "conducta",
      "topic": "Páncreas · Colecistectomía tras pancreatitis biliar leve",
      "difficulty": "basica",
      "src": "iap25",
      "vignette": "Mujer de 41 años con <span class='hy'>pancreatitis biliar leve</span>. Al tercer día ya no tiene dolor y tolera la dieta. ¿Cuándo indicas la colecistectomía?",
      "options": [
        "Alta y colecistectomía en 6 a 8 semanas",
        "Alta sin cirugía si no vuelve a doler",
        "Colecistectomía antes del alta",
        "CPRE con papilotomía en lugar de cirugía"
      ],
      "correct": 2,
      "whyCorrect": "En la pancreatitis biliar leve, la colecistectomía temprana en la misma hospitalización es segura y previene la recurrencia. La ASGE recomienda lo mismo.",
      "pearl": "Si se hizo CPRE con papilotomía, igual se recomienda la colecistectomía cuando el paciente pueda operarse.",
      "trap": "Dar de alta y programar la cirugía para semanas después.",
      "cita": [
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 84",
          "texto": "Early cholecystectomy during index admission for mild biliary pancreatitis is safe and is recommended to prevent recurrence of acute pancreatitis."
        },
        {
          "donde": "ASGE guideline on choledocholithiasis, Gastrointest Endosc 2019;89:1075-105, Pregunta 5",
          "texto": "Same-admission cholecystectomy is recommended for patients with mild gallstone pancreatitis."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: en la pancreatitis biliar leve se opera en la misma hospitalización.",
        "No: la colecistectomía previene la recurrencia de la pancreatitis.",
        "Correcta: colecistectomía en la misma hospitalización.",
        "No: aun con papilotomía se recomienda la colecistectomía."
      ]
    },
    {
      "id": "cir-c70",
      "tipo": "conducta",
      "topic": "Páncreas · Colecistectomía tras pancreatitis necrosante",
      "difficulty": "residencia",
      "src": "iap25",
      "vignette": "Hombre de 58 años con <span class='hy'>pancreatitis biliar necrosante</span> y <span class='hy'>colecciones peripancreáticas</span>. En el día 15 mejora y tolera la vía oral. ¿Cuándo se hace la colecistectomía?",
      "options": [
        "Colecistectomía antes del alta",
        "Colecistectomía abierta y necrosectomía urgente",
        "No operar: basta con la CPRE",
        "Diferirla hasta que resuelvan las colecciones"
      ],
      "correct": 3,
      "whyCorrect": "En la pancreatitis moderada o grave, sobre todo necrosante con colecciones, la colecistectomía se difiere hasta que las colecciones casi se hayan resuelto. La colecistectomía en la misma hospitalización es para la pancreatitis leve.",
      "pearl": "Leve: antes del alta. Necrosante con colecciones: diferida.",
      "trap": "Aplicar la regla de la pancreatitis leve a una necrosante.",
      "cita": [
        {
          "donde": "IAP Revised Guidelines on Acute Pancreatitis 2025, Pancreatology 2025, Recomendación 85",
          "texto": "Cholecystectomy should be delayed in patients with moderate and severe acute pancreatitis, in particular, those with necrotizing pancreatitis and peripancreatic fluid collections, until the collections nearly resolve."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la colecistectomía antes del alta es para la pancreatitis leve.",
        "No: en la necrosante con colecciones la colecistectomía se difiere.",
        "No: la colecistectomía se hace, pero diferida.",
        "Correcta: diferirla hasta que las colecciones casi se hayan resuelto."
      ]
    },
    {
      "id": "cir-c76",
      "tipo": "conducta",
      "topic": "Quemaduras · Primeros auxilios (ILCOR 2026)",
      "difficulty": "basica",
      "src": "ilcor26",
      "vignette": "Niño de 3 años que se derramó agua hirviendo en el antebrazo hace 5 minutos. La madre llama: tiene hielo, crema dental y una llave de agua. ¿Qué le indicas como primer auxilio?",
      "options": [
        "Aplicar hielo directo para enfriar más rápido",
        "Untar crema dental o aceite sobre la quemadura",
        "Enfriar ya con agua corriente",
        "No mojarla y cubrirla con una toalla seca hasta llegar"
      ],
      "correct": 2,
      "whyCorrect": "ILCOR recomienda enfriar de inmediato las quemaduras térmicas con agua corriente, en adultos y niños, como primer auxilio. No pudo recomendar una duración específica porque no se demostraron diferencias entre las duraciones estudiadas. En niños pequeños que se enfrían con agua corriente hay que vigilar signos de enfriamiento excesivo.",
      "pearl": "Quemadura térmica: agua corriente de inmediato. En el niño pequeño, vigila que no se enfríe de más.",
      "trap": "Retrasar el enfriamiento o usar remedios caseros.",
      "cita": [
        {
          "donde": "ILCOR 2026 CoSTR, primeros auxilios: enfriamiento de quemaduras",
          "texto": "We recommend the immediate active cooling of thermal burns using running water as a first aid intervention for adults and children (strong recommendation, very low–certainty evidence)."
        },
        {
          "donde": "ILCOR 2026 CoSTR, primeros auxilios: enfriamiento de quemaduras",
          "texto": "Young children with thermal burns being actively cooled with running water should be monitored for signs and/or symptoms of excessive body cooling (good practice statement)."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: el primer auxilio recomendado es enfriar con agua corriente.",
        "No: el primer auxilio recomendado es enfriar de inmediato con agua corriente.",
        "Correcta: agua corriente de inmediato y, en un niño pequeño, vigilar el enfriamiento excesivo.",
        "No: ILCOR recomienda enfriar de inmediato, no esperar."
      ]
    },
    {
      "id": "cir-c77",
      "tipo": "conducta",
      "topic": "Pie diabético · Úlcera plantar neuropática: descarga",
      "difficulty": "residencia",
      "src": "nrdp_pie26",
      "vignette": "Hombre de 61 años con diabetes y una úlcera neuropática plantar en el antepié, <span class='hy'>sin infección ni isquemia</span>. Usa zapatos convencionales. ¿Qué descarga es la de primera línea?",
      "options": [
        "Zapato convencional cómodo y curaciones diarias",
        "Bota removible hasta el tobillo, solo para salir",
        "Yeso de contacto total o bota no removible",
        "Reposo en cama absoluto hasta que cierre"
      ],
      "correct": 2,
      "whyCorrect": "Para la úlcera plantar neuropática del antepié o mediopié, el IWGDF recomienda como primera línea una descarga no removible hasta la rodilla: yeso de contacto total o una bota hasta la rodilla que no se pueda retirar. Reduce la presión plantar 80 a 90 % frente al calzado convencional y evita la falta de adherencia.",
      "pearl": "Úlcera plantar neuropática: descarga no removible hasta la rodilla (yeso de contacto total). Si no se tolera, removible, pero en toda actividad con carga.",
      "trap": "Confiar en curaciones sin quitar la presión que causa la úlcera.",
      "cita": [
        {
          "donde": "Nat Rev Dis Primers 2026, pie diabético, tratamiento",
          "texto": "For an appropriate neuropathic plantar forefoot or midfoot ulcer, the IWGDF recommend a non-removable knee-high offloading device, either a total contact cast or a knee-high walker rendered irremovable, as first-line therapy"
        },
        {
          "donde": "Nat Rev Dis Primers 2026, pie diabético, tratamiento",
          "texto": "These devices reduce plantar pressure by 80–90% compared with conventional footwear while minimizing opportunities for non-adherence"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: sin descarga sigue la presión plantar; la primera línea es la descarga no removible.",
        "No: la primera línea es no removible y hasta la rodilla; si es removible, se usa en toda actividad con carga.",
        "Correcta: yeso de contacto total o bota hasta la rodilla no removible.",
        "No: la primera línea es la descarga no removible hasta la rodilla."
      ]
    },
    {
      "id": "cir-c78",
      "tipo": "diagnostico",
      "topic": "Pie diabético · Perfusión con arterias calcificadas",
      "difficulty": "dificil",
      "src": "nrdp_pie26",
      "vignette": "Mujer de 70 años con diabetes desde hace 25 años y úlcera en el talón. Pulsos pedios no palpables. El índice tobillo-brazo es de <span class='hy'>1,4</span>. ¿Qué concluyes?",
      "options": [
        "Perfusión normal: no tiene enfermedad arterial",
        "ITB falso alto: medir la presión en el dedo",
        "Revascularizar de urgencia por el ITB elevado",
        "Amputar porque no hay pulsos palpables"
      ],
      "correct": 1,
      "whyCorrect": "En la diabetes de larga evolución es común la calcificación de la media, que vuelve las arterias poco compresibles y eleva falsamente la presión del tobillo y el ITB. Por eso la perfusión se evalúa en toda úlcera con la presión en el dedo, el índice dedo-brazo o la presión de perfusión cutánea.",
      "pearl": "ITB alto (poco compresible) en diabéticos: no descarta isquemia; usa presión del dedo o índice dedo-brazo.",
      "trap": "Confiar en un ITB alto en una diabética de larga evolución sin pulsos.",
      "cita": [
        {
          "donde": "Nat Rev Dis Primers 2026, pie diabético, fisiopatología",
          "texto": "rendering arteries poorly compressible and producing falsely elevated ankle pressures and ankle–brachial index (ABI) values"
        },
        {
          "donde": "Nat Rev Dis Primers 2026, pie diabético, figura de manejo",
          "texto": "Toe pressure, TBI, TP or skin perfusion pressure (ABI unreliable with medial arterial calcification)"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: con calcificación de la media el ITB puede estar falsamente elevado.",
        "Correcta: la calcificación eleva falsamente el ITB; se mide la presión en el dedo.",
        "No: un ITB alto aquí no es un hallazgo que se revascularice; hay que medir bien la perfusión.",
        "No: primero se evalúa la perfusión con presión en el dedo o índice dedo-brazo."
      ]
    },
    {
      "id": "cir-c81",
      "tipo": "conducta",
      "topic": "Trauma · Mordedura de perro",
      "difficulty": "residencia",
      "src": "aast_abx24",
      "vignette": "Hombre de 40 años con mordedura de perro en el antebrazo, con heridas punzantes. Se lavó y se revisó el estado antitetánico. ¿Qué antibiótico profiláctico indicas?",
      "options": [
        "Ninguno: las mordeduras de perro casi no se infectan",
        "Cefalexina por 14 días",
        "Amoxicilina-clavulanato por 3 a 5 días",
        "Ciprofloxacino por 10 días"
      ],
      "correct": 2,
      "whyCorrect": "Las mordeduras de humano, perro o gato suelen tratarse con antibiótico por la alta carga y variedad de gérmenes de la boca y porque las heridas punzantes los inoculan en profundidad. El esquema es un curso corto de 3 a 5 días con amoxicilina-clavulanato; en alérgicos a la penicilina, clindamicina más trimetoprim-sulfametoxazol.",
      "pearl": "Mordedura (humano, perro, gato): amoxicilina-clavulanato 3 a 5 días; en alérgicos, clindamicina más TMP-SMX.",
      "trap": "No dar profilaxis en una mordedura punzante, o dar cursos largos.",
      "cita": [
        {
          "donde": "AAST 2024, profilaxis antibiótica en trauma",
          "texto": "wounds caused by human, cat, and dog bites (the most common bite wounds encountered) are often treated with antibiotics due to the high load of more variable pathogens found in the oral cavity and the wound mechanism"
        },
        {
          "donde": "AAST 2024, profilaxis antibiótica en trauma, tabla 2",
          "texto": "Short course, 3–5 days ► Amoxicillin-clavulanate ► Clindamycin plus trimethoprim-sulfamethoxazole for penicillin-allergic patients"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: las mordeduras suelen tratarse con antibiótico por los gérmenes de la boca.",
        "No: es un curso corto de 3 a 5 días con amoxicilina-clavulanato.",
        "Correcta: amoxicilina-clavulanato por 3 a 5 días.",
        "No: el esquema es amoxicilina-clavulanato en curso corto."
      ]
    },
    {
      "id": "cir-c82",
      "tipo": "conducta",
      "topic": "Trauma · Quemaduras: antibiótico profiláctico",
      "difficulty": "basica",
      "src": "aast_abx24",
      "vignette": "Mujer de 30 años con quemaduras de segundo grado en el 18 % de la superficie corporal, sin signos de infección. El interno pregunta si inicia antibiótico profiláctico. ¿Qué respondes?",
      "options": [
        "Sí: cefazolina mientras haya heridas abiertas sin cubrir por injerto",
        "Sí: vancomicina por el riesgo de SARM",
        "No: no se recomienda el antibiótico profiláctico de rutina",
        "Solo si la quemadura pasa del 10 %"
      ],
      "correct": 2,
      "whyCorrect": "No se recomienda el uso rutinario de antibióticos profilácticos en pacientes quemados. Se tratan las infecciones cuando aparecen.",
      "pearl": "Quemado: sin antibiótico profiláctico de rutina.",
      "trap": "Dar antibiótico profiláctico a todo quemado.",
      "cita": [
        {
          "donde": "AAST 2024, profilaxis antibiótica en trauma",
          "texto": "Are prophylactic antibiotics indicated in the setting of burn injury? Recommendations: Routine use of prophylactic antibiotics is not recommended for burn patients."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: el antibiótico profiláctico de rutina no se recomienda en quemados.",
        "No: el antibiótico profiláctico de rutina no se recomienda en quemados.",
        "Correcta: no se recomienda el antibiótico profiláctico de rutina en quemados.",
        "No: la recomendación no depende del porcentaje: no se da de rutina."
      ]
    },
    {
      "id": "cir-c89",
      "tipo": "diagnostico",
      "topic": "Trauma · Cuello: zona I y estudios asociados",
      "difficulty": "residencia",
      "src": "rodriguez_cuello_toc",
      "vignette": "Hombre de 24 años con herida por arma blanca en la base del cuello, <span class='hy'>por debajo del cartílago cricoides, limitada superiormente por este</span>, hemodinámicamente estable, sin hematoma expansivo, sin soplo ni déficit neurológico. ¿Qué estudio adicional es indispensable, dada la localización de la herida?",
      "options": [
        "Ecografía abdominal, porque la zona I compromete estructuras intraabdominales",
        "Radiografía de tórax, por el riesgo de lesión torácica asociada en la zona I",
        "Resonancia magnética cervical simple, sin contraste, como único estudio solicitado",
        "Ninguno adicional: basta con el examen físico seriado durante la observación"
      ],
      "correct": 1,
      "whyCorrect": "La zona I del cuello va desde el borde superior de las clavículas y la horquilla esternal hasta el cartílago cricoides, y comparte estructuras con el tórax; por eso, ante una herida penetrante en esta zona se debe descartar compromiso pulmonar, lo que hace indispensable la radiografía de tórax.",
      "pearl": "Zona I: horquilla esternal/clavículas hasta el cricoides (comparte estructuras con el tórax). Zona II: cricoides hasta el ángulo de la mandíbula (la más lesionada, ~47%). Zona III: ángulo de la mandíbula hasta la base del cráneo.",
      "trap": "Evaluar toda herida de cuello igual, sin considerar que la zona I comparte estructuras con el tórax y exige descartar compromiso pulmonar.",
      "cita": [
        {
          "donde": "AbstracTOC Trauma de cuello (Rodríguez Cano SC), Tabla 1",
          "texto": "I. Límite inferior: borde superior de las clavículas y la horquilla esternal. Límite superior: Cartílago cricoides."
        },
        {
          "donde": "AbstracTOC Trauma de cuello (Rodríguez Cano SC)",
          "texto": "Las heridas penetrantes en zona 1, se debe descartar compromiso pulmonar."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la zona I no incluye estructuras intraabdominales; su límite superior es el cartílago cricoides.",
        "Correcta: la zona I comparte estructuras con el tórax (vértice pulmonar, grandes vasos), por lo que debe descartarse compromiso pulmonar con radiografía de tórax.",
        "No: la resonancia magnética simple no es el estudio indicado para descartar compromiso torácico asociado a una herida de zona I.",
        "No: la localización en zona I exige descartar compromiso pulmonar con un estudio adicional, no solo el examen físico seriado."
      ]
    },
    {
      "id": "cir-c90",
      "tipo": "conducta",
      "topic": "Trauma · Cuello: signos duros vs. signos blandos",
      "difficulty": "residencia",
      "src": "rodriguez_cuello_toc",
      "vignette": "Mujer de 30 años con herida por arma blanca en zona II del cuello. Está hemodinámicamente estable; al examen tiene <span class='hy'>un hematoma cervical estable, no expansivo, sin soplo ni déficit neurológico</span>. ¿Cuál es la conducta más apropiada?",
      "options": [
        "Exploración quirúrgica inmediata del cuello, por tratarse de zona II",
        "Angiotomografía de cuello y observación, dado que solo presenta un signo blando de lesión vascular",
        "Ligadura profiláctica de la carótida ipsilateral",
        "Alta con manejo ambulatorio, sin ningún estudio adicional, por estar hemodinámicamente estable en este momento"
      ],
      "correct": 1,
      "whyCorrect": "Un hematoma cervical estable (no expansivo), sin soplo, frémito ni déficit neurológico, es un signo blando de lesión vascular. En un paciente hemodinámicamente estable, los signos blandos permiten estudio diagnóstico (angiotomografía) con observación, reservando la exploración quirúrgica inmediata para los signos duros.",
      "pearl": "Signos duros de lesión vascular cervical (hemorragia pulsátil, hematoma expansivo, soplo/frémito, choque refractario, ausencia de pulsos) → manejo quirúrgico. Signos blandos (hematoma estable, disminución de pulsos, trayecto vascular de la herida) → angiotomografía y observación si el paciente está estable.",
      "trap": "Decidir la cirugía inmediata solo por la zona anatómica (II), sin considerar que el paciente está estable y únicamente presenta un signo blando.",
      "cita": [
        {
          "donde": "AbstracTOC Trauma de cuello (Rodríguez Cano SC), Tabla 3",
          "texto": "Lesión vascular. Signos duros (certeza): Hemorragia pulsátil, hematoma expansivo, soplo, frémito o choque refractario, ausencia de pulsos. Signos blandos (sugestivos): Historia de sangrado, hematoma estable, trayecto vascular, disminución de pulsos, HPAF."
        },
        {
          "donde": "AbstracTOC Trauma de cuello (Rodríguez Cano SC)",
          "texto": "Signos duros = manejo quirúrgico. Signos leves = estudios adicionales."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la zona II no define por sí sola la conducta; un hematoma estable es un signo blando, no un signo duro.",
        "Correcta: un hematoma estable sin otros signos duros es un signo blando; en un paciente estable, esto permite angiotomografía y observación.",
        "No: no hay indicación de ligadura profiláctica; el signo blando permite estudio diagnóstico, no una intervención vascular directa.",
        "No: la herida penetrante de cuello con un signo blando exige estudio adicional (angiotomografía), no solo alta con manejo ambulatorio."
      ]
    },
    {
      "id": "cir-c91",
      "tipo": "conducta",
      "topic": "Trauma · Cuello: abandono de la exploración quirúrgica obligatoria por zonas",
      "difficulty": "residencia",
      "src": "botero_cuello_slides",
      "vignette": "Un residente sugiere explorar quirúrgicamente de inmediato toda herida penetrante en zona II del cuello, sin importar los signos clínicos, siguiendo el abordaje clásico por zonas. <span class='hy'>¿Por qué el enfoque actual ha abandonado la exploración quirúrgica obligatoria para toda herida de zona II?</span>",
      "options": [
        "Porque la exploración quirúrgica obligatoria de la zona II se asociaba a más del 25% de cervicotomías no terapéuticas",
        "Porque las heridas de zona II se manejan únicamente con angiografía, sin ninguna posibilidad de manejo quirúrgico posterior",
        "Porque la zona II no contiene estructuras vasculares relevantes para el trauma penetrante",
        "Porque el abordaje por zonas fue reemplazado por un protocolo que solo tiene en cuenta la zona III del cuello"
      ],
      "correct": 0,
      "whyCorrect": "La exploración quirúrgica obligatoria de toda herida de zona II se abandonó porque se asociaba a una alta tasa de cervicotomías no terapéuticas (más del 25%), lo que impulsó el abordaje actual basado en los signos clínicos (duros/blandos) y la estabilidad hemodinámica, más que en la zona anatómica por sí sola.",
      "pearl": "El abordaje 'sin zonas' no elimina la utilidad de las zonas para orientar qué estructuras buscar, pero reemplaza la cirugía obligatoria por zona con una decisión basada en signos clínicos y estabilidad hemodinámica.",
      "trap": "Pensar que abandonar la exploración obligatoria por zonas significa que la zona ya no aporta ninguna información útil para el manejo.",
      "cita": [
        {
          "donde": "Trauma de cuello (Botero Mora LM)",
          "texto": "Exploración quirúrgica mandatoria. Abordaje selectivo por zonas. Zona II > 25% cervicotomías no terapéuticas. Abordaje sin zonas. British Journal of Surgery 2012; 99(Suppl 1): 149–154"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: la exploración obligatoria de zona II se asociaba a más del 25% de cervicotomías no terapéuticas, lo que llevó al abordaje actual basado en signos clínicos.",
        "No: la zona II sí puede requerir manejo quirúrgico cuando hay signos duros; la angiografía no sustituye la cirugía en esos casos.",
        "No: la zona II contiene estructuras vasculares relevantes (carótidas, vertebrales); el abandono del abordaje por zonas no se debe a su irrelevancia vascular.",
        "No: el abordaje actual no se limita a la zona III; tiene en cuenta los signos clínicos y la estabilidad hemodinámica en cualquier zona."
      ]
    },
    {
      "id": "cir-c92",
      "tipo": "conducta",
      "topic": "Abdomen Agudo · Apendicitis: probabilidad baja en las escalas",
      "difficulty": "residencia",
      "src": "wses_app",
      "vignette": "Mujer de 24 años con dolor leve en fosa ilíaca derecha desde hace 6 horas, sin fiebre, sin signos de irritación peritoneal, con leucocitos normales y prueba de embarazo negativa. Su puntaje en una escala clínica de apendicitis es <span class='hy'>de probabilidad baja</span>. ¿Qué conducta es la más adecuada?",
      "options": [
        "Llevar a apendicectomía diagnóstica sin estudios adicionales",
        "Usar el puntaje para guiar observación o imagen antes de decidir",
        "Iniciar antibiótico intravenoso y programar cirugía electiva",
        "Solicitar tomografía con contraste antes de cualquier otra cosa"
      ],
      "correct": 1,
      "whyCorrect": "Las escalas de riesgo (AIR, AAS, PAS) sirven para identificar pacientes con probabilidad baja de apendicitis y para guiar si se necesita imagen u observación.",
      "pearl": "Escala de riesgo primero: la probabilidad orienta si basta observar o si hace falta imagen.",
      "trap": "Saltar a cirugía o a tomografía sin estratificar la probabilidad.",
      "cita": [
        {
          "donde": "Recomendación 2 (condicional, certeza baja)",
          "texto": "We suggest using risk stratification scores based on clinical and laboratory findings (AIR score, AAS, and PAS) to identify patients at low probability for acute appendicitis and to guide the need for further imaging or observation."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: con probabilidad baja operar sin estudio aumenta las apendicectomías negativas.",
        "Correcta: la escala identifica baja probabilidad y guía observación o imagen.",
        "No: no hay diagnóstico que justifique antibiótico ni cirugía electiva.",
        "No: la tomografía no es el primer paso obligado en una probabilidad baja."
      ]
    },
    {
      "id": "cir-c93",
      "tipo": "datos",
      "topic": "Abdomen Agudo · Apendicitis complicada: duración del antibiótico",
      "difficulty": "residencia",
      "src": "wses_app",
      "vignette": "Hombre de 35 años operado por laparoscopia de una apendicitis <span class='hy'>perforada con peritonitis localizada</span>. Se logró un control adecuado del foco y evoluciona afebril y tolerando la vía oral. ¿Cuánto tiempo de antibiótico posoperatorio se sugiere?",
      "options": [
        "Ninguna dosis después de la cirugía",
        "Un curso de 10 a 14 días completos",
        "Un curso de 5 a 7 días completos",
        "Un curso corto de 2 a 3 días"
      ],
      "correct": 3,
      "whyCorrect": "En apendicitis complicada con control adecuado del foco se sugiere un curso corto de 2 a 3 días en lugar de 5 a 7 días.",
      "pearl": "Complicada con buen control del foco: 2-3 días. No complicada: sin antibiótico posoperatorio.",
      "trap": "Prolongar el antibiótico solo porque hubo perforación.",
      "cita": [
        {
          "donde": "Recomendación 19.1 (condicional, certeza moderada)",
          "texto": "We suggest using a short course of postoperative antibiotics (2-3 days) instead of a longer course (5-7 days) after adequate source control in adult patients with complicated acute appendicitis submitted to laparoscopic appendectomy."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: suspender de entrada es la conducta de la apendicitis no complicada.",
        "No: un esquema tan prolongado no aporta con el foco controlado.",
        "No: 5 a 7 días es el esquema largo que no se prefiere.",
        "Correcta: 2 a 3 días tras un control adecuado del foco."
      ]
    },
    {
      "id": "cir-c94",
      "tipo": "conducta",
      "topic": "Abdomen Agudo · Apendicitis no complicada: manejo sin cirugía",
      "difficulty": "residencia",
      "src": "wses_app",
      "vignette": "Mujer de 29 años con apendicitis aguda <span class='hy'>no complicada confirmada por imagen</span>, hemodinámicamente estable. Pregunta si hay una alternativa a operarse. ¿Qué le respondes?",
      "options": [
        "No existe: toda apendicitis confirmada requiere cirugía inmediata",
        "Sí: analgesia y control ambulatorio, sin necesidad de antibiótico",
        "Sí: antibiótico, con seguimiento clínico y decisión compartida",
        "Sí: drenaje percutáneo guiado y cirugía diferida en 6 semanas"
      ],
      "correct": 2,
      "whyCorrect": "El antibiótico es una alternativa a la apendicectomía en la apendicitis no complicada del adulto, con monitorización clínica adecuada y decisión compartida.",
      "pearl": "No complicada: antibiótico es opción si hay seguimiento y el paciente decide informado.",
      "trap": "Creer que la única conducta aceptable es operar de inmediato.",
      "cita": [
        {
          "donde": "Recomendación 5.1 (condicional, certeza moderada)",
          "texto": "We suggest the use of antibiotics as an alternative to appendectomy for the treatment of uncomplicated appendicitis in adult patients, provided there is appropriate clinical monitoring and shared decision-making."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: hay alternativa en casos seleccionados con apendicitis no complicada.",
        "No: el manejo no operatorio se basa en antibiótico, no solo en analgesia.",
        "Correcta: antibiótico con monitorización y decisión compartida.",
        "No: no hay colección que drenar en una apendicitis no complicada."
      ]
    },
    {
      "id": "cir-c95",
      "tipo": "conducta",
      "topic": "Abdomen Agudo · Absceso apendicular: seguimiento",
      "difficulty": "residencia",
      "src": "wses_app",
      "vignette": "Hombre de 52 años manejado sin cirugía por una apendicitis complicada con <span class='hy'>absceso periapendicular</span>, con antibiótico y drenaje. Un mes después está asintomático. ¿Cuál es el paso que no debe omitirse?",
      "options": [
        "Dar el alta definitiva, pues la resolución clínica es suficiente",
        "Repetir ciclos mensuales de antibiótico para evitar recurrencia",
        "Hacer seguimiento dirigido a descartar una neoplasia subyacente",
        "Medir reactantes de fase aguda cada mes durante dos años"
      ],
      "correct": 2,
      "whyCorrect": "Tras el manejo no operatorio de una apendicitis complicada con absceso, el seguimiento es esencial para detectar neoplasias.",
      "pearl": "Absceso apendicular tratado sin cirugía: seguimiento para descartar neoplasia, sobre todo en adultos mayores.",
      "trap": "Asumir que si los síntomas desaparecen no hay nada más que estudiar.",
      "cita": [
        {
          "donde": "Resumen de hallazgos (seguimiento)",
          "texto": "follow-up strategies are essential after nonoperative management of complicated appendicitis with abscess to detect neoplasms."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: la mejoría clínica no descarta un tumor del apéndice o del ciego.",
        "No: repetir antibióticos sin indicación no previene ni estudia nada.",
        "Correcta: el seguimiento busca detectar neoplasias.",
        "No: los reactantes no sirven para descartar una neoplasia."
      ]
    },
    {
      "id": "cir-c96",
      "tipo": "conducta",
      "topic": "Obstrucción intestinal · Adherencias sin signos de alarma",
      "difficulty": "residencia",
      "src": "ormc_sbo25",
      "vignette": "Hombre de 60 años con antecedente de laparotomía, con dolor cólico, vómito y distensión. Está estable, <span class='hy'>sin peritonitis ni signos de estrangulación</span> y la tomografía sugiere obstrucción de alto grado por adherencias. ¿Cuál es el manejo inicial?",
      "options": [
        "Manejo no operatorio con descompresión y vigilancia estrecha",
        "Laparotomía urgente, por tratarse de un alto grado de obstrucción",
        "Laparoscopia inmediata para evitar una segunda obstrucción",
        "Procinéticos por vía oral y alta con control en una semana"
      ],
      "correct": 0,
      "whyCorrect": "En el paciente estable es aceptable empezar con manejo no operatorio sin importar el grado de obstrucción; la exploración se reserva para peritonitis, estrangulación o deterioro clínico.",
      "pearl": "Estable y sin peritonitis ni estrangulación: nada por boca, líquidos, sonda si hay vómito o distensión, y contraste hidrosoluble temprano.",
      "trap": "Operar de entrada porque la obstrucción es de alto grado.",
      "cita": [
        {
          "donde": "Recomendaciones, nivel 1",
          "texto": "Non-operative management is acceptable as initial management in stable patients, despite the grade of obstruction"
        },
        {
          "donde": "Recomendaciones, nivel 1",
          "texto": "Patients with generalized peritonitis, signs of strangulation or with other evidence of clinical deterioration due to SBO should undergo timely surgical exploration"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: estable y sin signos de alarma, se empieza sin cirugía.",
        "No: el grado de obstrucción por sí solo no obliga a operar.",
        "No: operar no se justifica solo para prevenir recurrencias.",
        "No: requiere hospitalización, ayuno y descompresión, no alta."
      ]
    },
    {
      "id": "cir-c97",
      "tipo": "conducta",
      "topic": "Obstrucción intestinal · Contraste hidrosoluble",
      "difficulty": "residencia",
      "src": "ormc_sbo25",
      "vignette": "Mujer de 55 años con obstrucción por adherencias en manejo no operatorio, estable. Recibió contraste hidrosoluble y a las 24 horas <span class='hy'>el contraste no ha llegado al colon</span>. ¿Qué conducta es la más adecuada?",
      "options": [
        "Iniciar líquidos por vía oral y planear el alta en el día",
        "Administrar procinéticos y retirar la sonda nasogástrica",
        "Suspender la vigilancia radiológica y reevaluar en una semana",
        "Considerar cirugía, o seguir en vigilancia estrecha si continúa estable"
      ],
      "correct": 3,
      "whyCorrect": "Sin contraste en el colon a las 24 horas se considera la intervención o continuar observando si está estable, con radiografías de seguimiento y umbral bajo para operar.",
      "pearl": "Contraste en colon: iniciar líquidos. Sin contraste a las 24 h: pensar en cirugía; si no progresa en 3 a 5 días, operar.",
      "trap": "Actuar como si la obstrucción se hubiera resuelto.",
      "cita": [
        {
          "donde": "Algoritmo propuesto",
          "texto": "If no contrast in colon at 24 hours, consider operative intervention vs. continued observation if stable"
        },
        {
          "donde": "Algoritmo propuesto",
          "texto": "If no progression of contrast in ~3-5 days despite clinical stability, then proceed to surgery"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: la dieta se avanza cuando el contraste llega al colon.",
        "No: nada indica que se haya resuelto la obstrucción.",
        "No: la observación debe incluir control radiológico seguido.",
        "Correcta: considerar cirugía o seguir observando si está estable."
      ]
    },
    {
      "id": "cir-c98",
      "tipo": "conducta",
      "topic": "Obstrucción intestinal · Signos tomográficos de isquemia",
      "difficulty": "residencia",
      "src": "ormc_sbo25",
      "vignette": "Hombre de 68 años con obstrucción intestinal. La tomografía muestra <span class='hy'>realce disminuido de la pared, edema mesentérico y ascitis</span> y el dolor ha empeorado. ¿Qué conducta corresponde?",
      "options": [
        "Sonda nasogástrica y reevaluación clínica en 3 a 5 días",
        "Contraste hidrosoluble y radiografía de control en 24 horas",
        "Exploración quirúrgica sin demorar con un ensayo conservador",
        "Antibiótico y nueva tomografía al día siguiente"
      ],
      "correct": 2,
      "whyCorrect": "El realce anormal de la pared, el edema mesentérico y la ascitis sugieren isquemia; con deterioro clínico se indica cirugía.",
      "pearl": "Sospecha de isquemia en tomografía: umbral muy bajo para operar.",
      "trap": "Aplicar el ensayo conservador a un paciente con signos de isquemia.",
      "cita": [
        {
          "donde": "Recomendaciones, nivel 2",
          "texto": "CT findings suggestive of ischemia should prompt a low threshold to operate"
        },
        {
          "donde": "Manejo quirúrgico",
          "texto": "Immediate surgery is indicated for those that develop peritonitis, signs of bowel ischemia or clinical deterioration"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: esperar varios días permite que progrese la necrosis.",
        "No: el contraste se usa cuando no hay indicación de cirugía.",
        "Correcta: signos de isquemia y deterioro obligan a explorar.",
        "No: esperar otra imagen aumenta el riesgo de necrosis."
      ]
    },
    {
      "id": "cir-c99",
      "tipo": "conducta",
      "topic": "Obstrucción intestinal · Selección para laparoscopia",
      "difficulty": "residencia",
      "src": "wses_cesena23",
      "vignette": "Se va a operar un paciente con obstrucción por adherencias que no resolvió con manejo conservador. ¿Cuál de estos escenarios es <span class='hy'>el más favorable para el abordaje laparoscópico</span>?",
      "options": [
        "Estable, con banda única probable y distensión moderada",
        "Inestable, con sepsis abdominal grave por peritonitis",
        "Con distensión intestinal severa que ocupa toda la cavidad",
        "Con falla cardiopulmonar que contraindica el neumoperitoneo"
      ],
      "correct": 0,
      "whyCorrect": "La banda única o las adherencias limitadas son el escenario ideal. La inestabilidad, la sepsis grave, la distensión severa y la falla cardiopulmonar lo desaconsejan; la distensión moderada no es contraindicación estricta.",
      "pearl": "Laparoscopia en obstrucción: estable, banda única, sin distensión severa. Una laparotomía media previa no la contraindica por sí sola.",
      "trap": "Ofrecer laparoscopia a cualquier paciente sin valorar estabilidad ni distensión.",
      "cita": [
        {
          "donde": "Abordaje laparoscópico en obstrucción por adherencias",
          "texto": "one of the eligibility criteria for the laparoscopic approach would be the presence of either a single band or a limited extent of adhesions"
        },
        {
          "donde": "Abordaje laparoscópico en obstrucción por adherencias",
          "texto": "CT findings of moderate small bowel distension, should not be seen as strict contraindications for a laparoscopic approach"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: estable, banda única y distensión moderada.",
        "No: la inestabilidad y la sepsis grave desaconsejan la laparoscopia.",
        "No: la distensión severa limita el espacio y aumenta el riesgo.",
        "No: la contraindicación del neumoperitoneo la descarta."
      ]
    },
    {
      "id": "cir-c100",
      "tipo": "diagnostico",
      "topic": "Úlcera péptica perforada · Imagen",
      "difficulty": "residencia",
      "src": "stettler_ppu25",
      "vignette": "Hombre de 58 años, usuario crónico de AINE, con dolor epigástrico súbito. Está estable y la <span class='hy'>radiografía de tórax de pie no muestra aire libre</span>, pero la sospecha clínica persiste. ¿Cuál es el siguiente estudio?",
      "options": [
        "Tomografía computarizada de abdomen",
        "Ecografía abdominal completa en la cabecera",
        "Endoscopia digestiva alta diagnóstica urgente",
        "Repetir la radiografía en 24 horas"
      ],
      "correct": 0,
      "whyCorrect": "La tomografía tiene una precisión diagnóstica cercana al 98 % y muestra neumoperitoneo, líquido en la transcavidad y, a veces, la solución de continuidad duodenal.",
      "pearl": "Radiografía negativa no descarta perforación: pida tomografía.",
      "trap": "Descartar la perforación porque no hay aire libre en la radiografía.",
      "cita": [
        {
          "donde": "Clinical Features and Diagnosis",
          "texto": "The diagnostic accuracy of CT imaging to diagnose PUD approaches 98%"
        },
        {
          "donde": "Clinical Features and Diagnosis",
          "texto": "With a positive upright x-ray and enough clinical suspicion, a CT scan is not always necessary"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: es el estudio más preciso cuando la radiografía no aclara.",
        "No: tiene menor rendimiento para aire libre y sitio de perforación.",
        "No: insuflar con sospecha de perforación puede agravar la fuga.",
        "No: retrasar el diagnóstico aumenta la mortalidad."
      ]
    },
    {
      "id": "cir-c101",
      "tipo": "conducta",
      "topic": "Úlcera péptica perforada · Reparo",
      "difficulty": "residencia",
      "src": "stettler_ppu25",
      "vignette": "Mujer de 45 años, estable, con úlcera duodenal perforada de 8 mm y menos de 12 horas de evolución. El equipo tiene experiencia en laparoscopia. ¿Qué procedimiento es el indicado?",
      "options": [
        "Drenaje percutáneo guiado, sin cerrar la perforación",
        "Antrectomía con reconstrucción, por vía abierta",
        "Vagotomía troncal asociada a piloroplastia, por vía abierta",
        "Cierre primario con parche de epiplón, por laparoscopia"
      ],
      "correct": 3,
      "whyCorrect": "En la perforación pequeña el procedimiento de elección es la reparación quirúrgica, abierta o laparoscópica: cierre simple o cierre con parche de epiplón. La resección y la vagotomía no son rutinarias.",
      "pearl": "Úlcera pequeña: cerrar y cubrir con epiplón; la vía depende de la experiencia.",
      "trap": "Agregar una cirugía antiácida definitiva de forma rutinaria.",
      "cita": [
        {
          "donde": "Repair of Perforated Gastroduodenal Ulcers",
          "texto": "Surgical repair is the procedure of choice to treat small PPU and can be accomplished through the traditional open route utilizing a midline laparotomy incision or laparoscopic techniques"
        },
        {
          "donde": "Future of Surgical Management",
          "texto": "the use of vagotomy has become exceptionally limited"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: deja la perforación abierta.",
        "No: la resección no es necesaria en una perforación pequeña.",
        "No: la vagotomía hoy es excepcional.",
        "Correcta: reparo simple con parche, por la vía que domina el equipo."
      ]
    },
    {
      "id": "cir-c102",
      "tipo": "conducta",
      "topic": "Úlcera péptica perforada · Úlcera gigante periampular",
      "difficulty": "residencia",
      "src": "stettler_ppu25",
      "vignette": "Hombre de 72 años con peritonitis. En cirugía se halla una <span class='hy'>perforación duodenal de 3,5 cm muy cercana a la ampolla de Vater</span>, con tejidos friables. ¿Cuál opción es la más segura?",
      "options": [
        "Pancreatoduodenectomía en el mismo tiempo quirúrgico",
        "Cierre primario a tensión de los bordes, sin drenajes",
        "Derivación y control con triple sonda de drenaje",
        "Vagotomía altamente selectiva sin tratar el defecto"
      ],
      "correct": 2,
      "whyCorrect": "Cerca de la ampolla no se recomienda la resección anatómica con pancreatoduodenectomía: el paciente con peritonitis tolera mal un procedimiento largo. El drenaje con triple sonda puede ser lo más seguro.",
      "pearl": "Úlcera gigante y periampular en paciente séptico: control de daños antes que resección compleja.",
      "trap": "Hacer una resección mayor en un paciente con peritonitis.",
      "cita": [
        {
          "donde": "Repair of Complex or Giant Perforated Gastroduodenal Ulcers",
          "texto": "An anatomic resection for ulcers near the ampulla of vater (via pancreaticoduodenectomy) is generally not recommended"
        },
        {
          "donde": "Repair of Complex or Giant Perforated Gastroduodenal Ulcers",
          "texto": "Other modalities such as triple tube drainage may be the safest and most appropriate operation for these patients"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: es un procedimiento largo y de alto riesgo en este contexto.",
        "No: un cierre a tensión sobre tejido friable se fuga.",
        "Correcta: controla la fuga con menor agresión.",
        "No: deja la perforación sin control."
      ]
    },
    {
      "id": "cir-c103",
      "tipo": "conducta",
      "topic": "Úlcera péptica perforada · Manejo inicial",
      "difficulty": "residencia",
      "src": "stettler_ppu25",
      "vignette": "Hombre de 66 años con úlcera perforada confirmada por tomografía, en espera de quirófano. Además de líquidos y sonda nasogástrica, ¿qué debe recibir?",
      "options": [
        "Supresión ácida y antibiótico empírico",
        "Antifúngico sistémico como monoterapia inicial",
        "Antiácidos orales y dieta líquida fraccionada",
        "Corticoide sistémico para limitar la peritonitis química"
      ],
      "correct": 0,
      "whyCorrect": "El manejo inicial incluye reanimación con líquidos, descompresión nasogástrica, supresión ácida y antibiótico empírico que cubra la flora del intestino anterior.",
      "pearl": "Perforación: líquidos, sonda, inhibidor de bomba y antibiótico, sin retrasar la cirugía.",
      "trap": "Esperar el hallazgo operatorio para iniciar antibiótico.",
      "cita": [
        {
          "donde": "Future of Surgical Management",
          "texto": "Initial management will always consist of fluid resuscitation, nasogastric decompression, acid suppression, and empiric antibiotic therapy to cover foregut enteric flora"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: completa el manejo inicial.",
        "No: el antifúngico solo no cubre la flora bacteriana.",
        "No: el paciente debe quedar sin vía oral.",
        "No: los corticoides no son parte del manejo y favorecen complicaciones."
      ]
    },
    {
      "id": "cir-c104",
      "tipo": "diagnostico",
      "topic": "Isquemia mesentérica · Valor de los biomarcadores",
      "difficulty": "residencia",
      "src": "esvs_mesent25",
      "vignette": "Mujer de 78 años con fibrilación auricular y dolor abdominal intenso, desproporcionado al examen físico. El <span class='hy'>lactato y el dímero D son normales</span>. ¿Cómo interpretas estos resultados?",
      "options": [
        "Descartan la isquemia mesentérica y orientan a otra causa",
        "No bastan para descartarla; hay que seguir el estudio",
        "Indican que la isquemia es venosa y no arterial",
        "Permiten observar 24 horas y repetirlos antes de imagen"
      ],
      "correct": 1,
      "whyCorrect": "No se recomienda una medición aislada de lactato o dímero D para confirmar ni descartar isquemia mesentérica aguda.",
      "pearl": "Dolor desproporcionado + fibrilación auricular: angiotomografía, con lactato normal o no.",
      "trap": "Tranquilizarse con un lactato normal.",
      "cita": [
        {
          "donde": "Recomendación 31 (clase III, nivel C)",
          "texto": "A single measurement of a biomarker such as lactate or D dimer to confirm or rule out the diagnosis in patients with a clinical suspicion of acute mesenteric ischaemia is not recommended."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: un valor normal aislado no excluye el diagnóstico.",
        "Correcta: la sospecha clínica obliga a continuar el estudio.",
        "No: los biomarcadores no distinguen el mecanismo.",
        "No: esperar retrasa la revascularización."
      ]
    },
    {
      "id": "cir-c105",
      "tipo": "diagnostico",
      "topic": "Isquemia mesentérica · Imagen con falla renal",
      "difficulty": "residencia",
      "src": "esvs_mesent25",
      "vignette": "Hombre de 74 años con sospecha de isquemia mesentérica aguda y <span class='hy'>creatinina de 2,4 mg/dL</span>. ¿Qué estudio debes solicitar?",
      "options": [
        "Resonancia programada después de hidratar 24 horas",
        "Tomografía sin contraste para proteger la función renal",
        "Ecografía Doppler y esperar a que mejore la creatinina",
        "Angiotomografía urgente con contraste, pese a la función renal"
      ],
      "correct": 3,
      "whyCorrect": "Se recomienda angiotomografía urgente con fases arterial y venosa en pacientes con sospecha de isquemia mesentérica aguda, sin importar la función renal.",
      "pearl": "La isquemia intestinal mata antes que la nefropatía por contraste: angiotomografía ya.",
      "trap": "Omitir el contraste por la creatinina.",
      "cita": [
        {
          "donde": "Recomendación 33 (clase I)",
          "texto": "is recommended in patients suspected of acute mesenteric ischaemia, regardless of renal function."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: el retraso aumenta la necrosis intestinal.",
        "No: sin contraste no se evalúan los vasos mesentéricos.",
        "No: el Doppler no reemplaza la angiotomografía urgente.",
        "Correcta: el contraste no se omite por la función renal."
      ]
    },
    {
      "id": "cir-c106",
      "tipo": "conducta",
      "topic": "Isquemia mesentérica · Revascularización de primera línea",
      "difficulty": "residencia",
      "src": "esvs_mesent25",
      "vignette": "Mujer de 70 años con <span class='hy'>oclusión embólica de la arteria mesentérica superior</span>, estable y sin peritonitis, en un centro con cirugía abierta y endovascular disponibles. ¿Cuál es la primera línea?",
      "options": [
        "Anticoagulación sola y observación por 48 horas",
        "Resección del intestino y revascularización después",
        "Revascularización endovascular",
        "Infusión de vasodilatadores como único tratamiento"
      ],
      "correct": 2,
      "whyCorrect": "La revascularización endovascular debe considerarse primera línea en la oclusión trombótica o embólica de la arteria mesentérica superior; además se prefiere revascularizar antes de resecar.",
      "pearl": "Oclusión de la mesentérica superior: endovascular primero; revascularizar antes de resecar.",
      "trap": "Resecar intestino antes de restaurar el flujo.",
      "cita": [
        {
          "donde": "Recomendación 37",
          "texto": "Endovascular revascularisation should be considered as first line therapy in patients with acute mesenteric ischaemia due to thrombotic or embolic superior mesenteric artery occlusion."
        },
        {
          "donde": "Recomendación 35",
          "texto": "Revascularisation first before bowel resection should be considered in patients with acute mesenteric ischaemia."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: anticoagular sin revascularizar deja el intestino isquémico.",
        "No: el orden preferido es revascularizar antes de resecar.",
        "Correcta: es la primera línea en oclusión trombótica o embólica.",
        "No: los vasodilatadores se consideran en la isquemia no oclusiva."
      ]
    },
    {
      "id": "cir-c107",
      "tipo": "conducta",
      "topic": "Isquemia mesentérica · Intestino tras revascularizar",
      "difficulty": "residencia",
      "src": "esvs_mesent25",
      "vignette": "Paciente operado por isquemia mesentérica aguda. Tras revascularizar, hay que <span class='hy'>resecar un segmento necrótico</span> y el resto del intestino tiene viabilidad dudosa. ¿Qué estrategia es la más adecuada?",
      "options": [
        "Anastomosis primaria y cierre definitivo del abdomen",
        "Resecar sin reconstruir y programar una segunda mirada",
        "Resección amplia de todo el intestino de aspecto dudoso",
        "Cerrar sin resecar y observar con lactatos seriados"
      ],
      "correct": 1,
      "whyCorrect": "En quienes requieren resección durante la revascularización aguda debe considerarse resecar sin reconstrucción primaria y hacer una laparotomía de segunda mirada.",
      "pearl": "Cirugía de control de daños: reseca lo muerto, no anastomoses, vuelve a mirar.",
      "trap": "Anastomosar un intestino que aún puede progresar a necrosis.",
      "cita": [
        {
          "donde": "Recomendación 40",
          "texto": "Resection without primary reconstruction and second look laparotomy for definitive treatment should be considered in patients undergoing acute mesenteric revascularisation who need bowel resection."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: la anastomosis en intestino dudoso tiene riesgo de fuga.",
        "Correcta: resección sin reconstrucción y segunda mirada.",
        "No: resecar de más puede causar intestino corto.",
        "No: el tejido necrótico debe retirarse."
      ]
    },
    {
      "id": "cir-c108",
      "tipo": "conducta",
      "topic": "Colon · Cáncer T1 resecado por endoscopia",
      "difficulty": "residencia",
      "src": "jsccr_colon24",
      "vignette": "Hombre de 62 años a quien se resecó en bloque por colonoscopia un pólipo de colon sigmoide. La patología informa adenocarcinoma que invade la submucosa 1.800 µm, con márgenes libres, pero con <span class='hy'>invasión linfovascular</span>. Tiene buen estado funcional. ¿Qué conducta es la más adecuada?",
      "options": [
        "Vigilancia con colonoscopia, porque los márgenes están libres",
        "Repetir la resección endoscópica sobre la cicatriz",
        "Resección intestinal adicional con disección ganglionar",
        "Quimioterapia adyuvante con oxaliplatino sin cirugía"
      ],
      "correct": 2,
      "whyCorrect": "En el carcinoma T1 la invasión linfovascular es un factor de riesgo de metástasis ganglionar, igual que la invasión submucosa profunda, la histología poco diferenciada y la gemación tumoral. El margen libre no informa sobre los ganglios.",
      "pearl": "T1 resecado: mire profundidad, grado, gemación y linfovascular, no solo el margen.",
      "trap": "Darse por satisfecho con márgenes libres.",
      "cita": [
        {
          "donde": "Pregunta clínica sobre tratamiento adicional tras resección endoscópica",
          "texto": "Risk factors for regional lymph-node metastasis in pT1 cancer include the depth of submucosal invasion"
        },
        {
          "donde": "Pregunta clínica sobre tratamiento adicional tras resección endoscópica",
          "texto": "additional bowel resection should be considered when submucosal invasion is 2,000 μm or greater, even if other risk factors for lymph-node metastasis are negative"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: el margen libre no descarta metástasis en ganglios.",
        "No: la endoscopia no trata los ganglios.",
        "Correcta: con factores de riesgo ganglionar se completa la cirugía.",
        "No: la quimioterapia no reemplaza la resección ganglionar."
      ]
    },
    {
      "id": "cir-c109",
      "tipo": "conducta",
      "topic": "Colon · Extensión de la linfadenectomía en T1",
      "difficulty": "residencia",
      "src": "jsccr_colon24",
      "vignette": "Mujer de 58 años con un cáncer de colon <span class='hy'>clínicamente T1 con invasión profunda</span>, sin adenopatías ni metástasis, que no es candidata a resección endoscópica. ¿Qué disección ganglionar es necesaria?",
      "options": [
        "Sin disección ganglionar (D0)",
        "Disección D2",
        "Solo ganglios pericólicos (D1)",
        "Disección D3 extendida a ganglios paraaórticos"
      ],
      "correct": 1,
      "whyCorrect": "Para el cáncer pT1 es necesaria la disección D2, porque cerca del 10 % tiene metástasis ganglionar y alrededor del 2 % compromete ganglios intermedios.",
      "pearl": "pTis: D0 posible. pT1: D2. cT2: al menos D2.",
      "trap": "Creer que un tumor temprano no necesita linfadenectomía.",
      "cita": [
        {
          "donde": "Estrategia quirúrgica, estadios 0 a III",
          "texto": "D2 dissection is necessary for pT1 cancer, because the incidence of lymph-node metastasis is approximately 10%"
        },
        {
          "donde": "Estrategia quirúrgica, estadios 0 a III",
          "texto": "Lymph-node dissection is unnecessary for pTis cancer (D0)"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: D0 es para el carcinoma in situ (pTis).",
        "Correcta: cubre ganglios pericólicos e intermedios.",
        "No: deja sin tratar los ganglios intermedios.",
        "No: los paraaórticos no hacen parte de la disección estándar."
      ]
    },
    {
      "id": "cir-c110",
      "tipo": "datos",
      "topic": "Colon · Márgenes de la resección",
      "difficulty": "residencia",
      "src": "jsccr_colon24",
      "vignette": "Se programa colectomía por un adenocarcinoma de colon ascendente sin metástasis. Un residente pregunta hasta dónde suele extenderse la metástasis en <span class='hy'>ganglios pericólicos</span> desde el borde del tumor. ¿Cuál respuesta es la correcta?",
      "options": [
        "Es rara a más de 2 cm del borde del tumor",
        "Es frecuente hasta 20 cm, en ambas direcciones",
        "Depende sobre todo de cuál sea la arteria nutricia",
        "Es rara a más de 10 cm del borde del tumor"
      ],
      "correct": 3,
      "whyCorrect": "En una cohorte prospectiva de 2.996 resecciones de colon en estadios I a III, solo 4 casos (0,1 %) tenían metástasis pericólicas a más de 10 cm del tumor.",
      "pearl": "Colon: la regla de los 10 cm. El margen distal corto es propio del recto.",
      "trap": "Trasladar al colon los márgenes distales del recto.",
      "cita": [
        {
          "donde": "Márgenes de resección",
          "texto": "metastasis of the pericolic lymph nodes more than 10 cm away from the tumor edge is rare"
        },
        {
          "donde": "Márgenes de resección",
          "texto": "only four cases (0.1%) had metastasis to pericolic lymph nodes located more than 10 cm away from the tumor edge"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: distancias tan cortas se manejan en el margen distal del recto.",
        "No: a esa distancia casi no se encuentran metástasis.",
        "No: el estudio no halló diferencias según la arteria nutricia.",
        "Correcta: más allá de 10 cm es excepcional."
      ]
    },
    {
      "id": "cir-c111",
      "tipo": "conducta",
      "topic": "Colon · Adyuvancia en estadio III",
      "difficulty": "residencia",
      "src": "jsccr_colon24",
      "vignette": "Hombre de 55 años operado de cáncer de colon, con márgenes libres. La patología es <span class='hy'>pT3 N1 M0</span>. Se recuperó sin complicaciones y tiene buen estado funcional. ¿Qué sigue?",
      "options": [
        "Quimioterapia adyuvante con oxaliplatino y una fluoropirimidina",
        "Vigilancia con antígeno carcinoembrionario, sin más tratamiento",
        "Radioterapia adyuvante sobre el lecho quirúrgico",
        "Colectomía total para prevenir un segundo tumor"
      ],
      "correct": 0,
      "whyCorrect": "En el colon estadio III, la combinación con oxaliplatino (CAPOX o FOLFOX) reduce cerca del 20 % el riesgo de recurrencia o muerte frente a 5-fluorouracilo con leucovorina.",
      "pearl": "Ganglios positivos en colon: adyuvancia con CAPOX o FOLFOX.",
      "trap": "Quedarse en vigilancia porque la resección fue completa.",
      "cita": [
        {
          "donde": "Pregunta clínica sobre adyuvancia en estadio III",
          "texto": "a 6-month course of oxaliplatin (OX)-based combination therapy (CAPOX or FOLFOX) reduced the relative risk of recurrence or death by approximately 20%"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: estadio III tiene indicación de adyuvancia.",
        "No: la vigilancia sola deja sin tratar la enfermedad microscópica.",
        "No: la radioterapia no es la adyuvancia del cáncer de colon.",
        "No: no hay indicación de resecar más colon."
      ]
    },
    {
      "id": "cir-c112",
      "tipo": "diagnostico",
      "topic": "Recto · Estadificación local",
      "difficulty": "residencia",
      "src": "esmo_recto25",
      "vignette": "Mujer de 64 años con adenocarcinoma de recto medio confirmado por biopsia. Ya tiene colonoscopia completa. ¿Qué estudio es <span class='hy'>obligatorio para definir el tratamiento según el riesgo</span>?",
      "options": [
        "Ecografía endorrectal como único estudio local",
        "Tomografía por emisión de positrones de cuerpo entero",
        "Resonancia magnética de pelvis",
        "Radiografía de colon con doble contraste"
      ],
      "correct": 2,
      "whyCorrect": "La resonancia es obligatoria en la estadificación para estratificar el tratamiento según el riesgo: profundidad, ganglios, fascia mesorrectal e invasión vascular extramural. La ecografía endorrectal sirve para distinguir T1 de T2.",
      "pearl": "Recto: resonancia de pelvis más tomografía de tórax y abdomen.",
      "trap": "Estadificar el recto igual que el colon, solo con tomografía.",
      "cita": [
        {
          "donde": "Recomendaciones de estadificación",
          "texto": "MRI is mandatory as part of the staging work-up to stratify for risk-adapted treatment"
        },
        {
          "donde": "Recomendaciones de estadificación",
          "texto": "ERUS is recommended for T staging of localised tumours (cT1 versus cT2)"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: es útil en tumores muy tempranos, no como único estudio.",
        "No: no evalúa la fascia mesorrectal.",
        "Correcta: define las categorías de riesgo.",
        "No: no estadifica el tumor."
      ]
    },
    {
      "id": "cir-c113",
      "tipo": "conducta",
      "topic": "Recto · Respuesta clínica completa",
      "difficulty": "residencia",
      "src": "esmo_recto25",
      "vignette": "Hombre de 59 años con cáncer de recto bajo que recibió tratamiento neoadyuvante total buscando preservar el órgano. La reevaluación muestra <span class='hy'>respuesta clínica completa</span> y desea evitar la cirugía si es seguro hacerlo. ¿Qué conducta se recomienda?",
      "options": [
        "Resección abdominoperineal en las siguientes semanas",
        "Excisión local del sitio donde estaba el tumor",
        "Biopsias de la cicatriz antes de decidir",
        "Observar y esperar con controles estrictos"
      ],
      "correct": 3,
      "whyCorrect": "Con respuesta clínica completa y deseo de preservar el órgano se recomienda observar y esperar, con resonancia, endoscopia y tacto rectal cada 3 meses durante los primeros 2 años. Las biopsias no se recomiendan para decidirlo.",
      "pearl": "Respuesta completa: observar y esperar; si hay recrecimiento, resección de rescate.",
      "trap": "Operar un tumor que desapareció, o exigir una biopsia negativa.",
      "cita": [
        {
          "donde": "Recomendaciones de observar y esperar",
          "texto": "For lower or middle third tumours, a watch-and-wait strategy is recommended in patients with cCR when organ preservation is intended"
        },
        {
          "donde": "Recomendaciones de reevaluación",
          "texto": "In case of a cCR, biopsies cannot be recommended to determine a watch-and-wait approach"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: asume la morbilidad de una cirugía que puede evitarse.",
        "No: no hay lesión que resecar.",
        "No: su valor en este escenario no está claro.",
        "Correcta: preserva la función con vigilancia estrecha."
      ]
    },
    {
      "id": "cir-c114",
      "tipo": "conducta",
      "topic": "Recto · Tumor con deficiencia de reparación",
      "difficulty": "residencia",
      "src": "esmo_recto25",
      "vignette": "Mujer de 47 años con adenocarcinoma de recto localmente avanzado. La biopsia muestra <span class='hy'>pérdida de las proteínas de reparación del ADN (dMMR)</span> y no hay metástasis. ¿Cuál es el tratamiento inicial recomendado?",
      "options": [
        "Quimiorradioterapia con capecitabina",
        "Inmunoterapia anti-PD-1 con dostarlimab",
        "Quimioterapia neoadyuvante con FOLFOX",
        "Resección del mesorrecto sin tratamiento previo"
      ],
      "correct": 1,
      "whyCorrect": "En el recto localmente avanzado dMMR o con inestabilidad microsatelital alta se recomienda dostarlimab durante 6 meses; la quimioterapia neoadyuvante no se recomienda en estos tumores. La guía aclara que ese uso no está aprobado por la EMA ni la FDA.",
      "pearl": "Pida estado MMR en la biopsia: cambia el tratamiento del recto.",
      "trap": "Aplicar el esquema habitual sin mirar el estado MMR.",
      "cita": [
        {
          "donde": "Recomendaciones para tumores dMMR o MSI-H",
          "texto": "Patients with locally advanced dMMR or MSI-H tumours in the upper, middle or lower third of the rectum should receive dostarlimab for a planned treatment duration of 6 months"
        },
        {
          "donde": "Recomendaciones de quimioterapia neoadyuvante",
          "texto": "Neoadjuvant ChT cannot be recommended for dMMR and MSI-H tumours"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: es el esquema de los tumores con reparación conservada.",
        "Correcta: estos tumores responden a la inmunoterapia.",
        "No: no se recomienda en tumores dMMR.",
        "No: se opera si el tumor persiste o recurre."
      ]
    },
    {
      "id": "cir-c115",
      "tipo": "diagnostico",
      "topic": "Gástrico · Laparoscopia de estadificación",
      "difficulty": "residencia",
      "src": "esmo_gastrico26",
      "vignette": "Hombre de 66 años con adenocarcinoma gástrico resecable, candidato a quimioterapia perioperatoria. La tomografía de tórax, abdomen y pelvis <span class='hy'>no muestra metástasis</span>. ¿Qué puede añadirse a la estadificación antes de iniciar el tratamiento?",
      "options": [
        "Laparoscopia diagnóstica, con o sin lavado peritoneal",
        "Tomografía por emisión de positrones de forma rutinaria",
        "Resonancia de cerebro en busca de metástasis",
        "Biopsia ganglionar abierta por laparotomía"
      ],
      "correct": 0,
      "whyCorrect": "En el cáncer gástrico resecable candidato a quimioterapia perioperatoria puede recomendarse la laparoscopia, con o sin lavado para citología. La tomografía por emisión de positrones no se recomienda de rutina en estómago.",
      "pearl": "La tomografía puede no ver la siembra peritoneal: mírela con laparoscopia.",
      "trap": "Pedir PET por inercia, como en el esófago.",
      "cita": [
        {
          "donde": "Recomendaciones de estadificación",
          "texto": "Diagnostic laparoscopy, with or without peritoneal washings for cytology, can be recommended in patients with resectable gastric cancer who are candidates for perioperative ChT"
        },
        {
          "donde": "Recomendaciones de estadificación",
          "texto": "is not routinely recommended for gastric cancer"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: detecta enfermedad peritoneal oculta.",
        "No: no se recomienda de rutina en cáncer gástrico.",
        "No: no hay síntomas que la justifiquen.",
        "No: es invasiva y no es la vía indicada."
      ]
    },
    {
      "id": "cir-c116",
      "tipo": "conducta",
      "topic": "Gástrico · Enfermedad localmente avanzada",
      "difficulty": "residencia",
      "src": "esmo_gastrico26",
      "vignette": "Mujer de 61 años con adenocarcinoma gástrico <span class='hy'>cT3 N1 M0</span>, en buen estado general y apta para quimioterapia intensiva. ¿Cuál es la estrategia estándar?",
      "options": [
        "Gastrectomía inicial y quimioterapia solo si recurre",
        "Quimiorradioterapia definitiva sin cirugía",
        "FLOT perioperatorio con cirugía radical",
        "Quimioterapia paliativa hasta la progresión"
      ],
      "correct": 2,
      "whyCorrect": "En el adenocarcinoma gástrico localmente avanzado (cT2 o más, o con ganglios, sin metástasis) el estándar es FLOT perioperatorio con cirugía radical; si está disponible, añadir durvalumab es la opción preferida. La cirugía radical incluye gastrectomía D2 en centros de alto volumen.",
      "pearl": "cT2 o N+ sin metástasis: quimioterapia antes y después, con gastrectomía D2.",
      "trap": "Llevar primero a cirugía un tumor localmente avanzado.",
      "cita": [
        {
          "donde": "Recomendaciones para enfermedad localizada",
          "texto": "For locally advanced (≥cT2 or cN+, M0) GOAC, perioperative FLOT"
        },
        {
          "donde": "Recomendaciones para enfermedad localizada",
          "texto": "D2 gastrectomy at high-volume centres is recommended for radical gastric cancer surgery"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: se pierde el beneficio del tratamiento preoperatorio.",
        "No: se reserva para irresecables o no aptos para cirugía.",
        "Correcta: es el estándar con intención curativa.",
        "No: la enfermedad es potencialmente curable."
      ]
    },
    {
      "id": "cir-c117",
      "tipo": "conducta",
      "topic": "Gástrico · Cáncer temprano y resección endoscópica",
      "difficulty": "residencia",
      "src": "esmo_gastrico26",
      "vignette": "Hombre de 70 años con adenocarcinoma gástrico <span class='hy'>limitado a la mucosa (T1a), bien diferenciado, de 18 mm, sin úlcera</span> ni sospecha de ganglios. ¿Qué tratamiento es el preferido?",
      "options": [
        "Gastrectomía subtotal con linfadenectomía D2",
        "Quimioterapia perioperatoria y luego gastrectomía",
        "Ablación endoscópica con argón del área afectada",
        "Disección endoscópica submucosa en bloque"
      ],
      "correct": 3,
      "whyCorrect": "En el estómago la disección submucosa es la técnica preferida para lograr resección en bloque; una resección R0 de un pT1 bien diferenciado sin invasión linfovascular es curativa si la lesión no está ulcerada.",
      "pearl": "Temprano, diferenciado, sin úlcera: disección submucosa y revisar la patología.",
      "trap": "Hacer gastrectomía a una lesión curable por endoscopia, o destruirla sin pieza para patología.",
      "cita": [
        {
          "donde": "Resección endoscópica",
          "texto": "For gastric AC, ESD is the preferred technique in the stomach to enable"
        },
        {
          "donde": "Resección endoscópica",
          "texto": "R0 resection is curative for pT1 well-differentiated lesions without LVI, regardless of size, if non-ulcerated or ≤3 cm if ulcerated"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: es sobretratamiento para esta lesión.",
        "No: la quimioterapia es para enfermedad localmente avanzada.",
        "No: destruye el tejido y no permite confirmar curación.",
        "Correcta: cura y permite estudiar la pieza completa."
      ]
    },
    {
      "id": "cir-c118",
      "tipo": "conducta",
      "topic": "Perioperatorio · Prueba de esfuerzo preoperatoria",
      "difficulty": "residencia",
      "src": "aha_periop24",
      "vignette": "Mujer de 63 años, hipertensa controlada, programada para colecistectomía electiva. No tiene síntomas cardiacos y <span class='hy'>sube tres pisos sin detenerse</span>. El electrocardiograma no muestra cambios nuevos. ¿Qué conducta es la adecuada antes de la cirugía?",
      "options": [
        "Solicitar una prueba de esfuerzo con imagen",
        "Operar sin solicitar pruebas de esfuerzo",
        "Solicitar coronariografía por la hipertensión",
        "Aplazar la cirugía tres meses y reevaluar"
      ],
      "correct": 1,
      "whyCorrect": "Con capacidad funcional adecuada no debe hacerse prueba de esfuerzo de rutina antes de la cirugía, porque el beneficio de revascularizar antes de operar es limitado.",
      "pearl": "Pregunte primero por la capacidad funcional: si es adecuada, no pida estrés de rutina.",
      "trap": "Pedir estudios cardiacos a todo paciente mayor con hipertensión.",
      "cita": [
        {
          "donde": "Recomendaciones sobre pruebas de esfuerzo",
          "texto": "routine preoperative stress testing should not be performed in patients with adequate functional capacity"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: no cambiaría la conducta en una paciente con buena capacidad funcional.",
        "Correcta: su capacidad funcional es adecuada.",
        "No: no hay síntomas ni indicación coronaria.",
        "No: retrasa la cirugía sin beneficio."
      ]
    },
    {
      "id": "cir-c119",
      "tipo": "datos",
      "topic": "Perioperatorio · Cirugía electiva después de un stent",
      "difficulty": "residencia",
      "src": "aha_periop24",
      "vignette": "Hombre de 58 años que consulta para hernioplastia inguinal electiva, sin signos de encarcelación. Hace <span class='hy'>5 meses tuvo un síndrome coronario agudo tratado con stent medicado</span> y recibe doble antiagregación. ¿Cuándo programar la cirugía?",
      "options": [
        "Programarla ya, suspendiendo ambos antiagregantes",
        "Programarla al completar 30 días sin aspirina",
        "Aplazarla hasta completar al menos 12 meses",
        "Operar ahora y suspender el inhibidor de P2Y12"
      ],
      "correct": 2,
      "whyCorrect": "Tras una angioplastia con stent medicado hecha por síndrome coronario agudo, la cirugía no cardiaca electiva debe aplazarse al menos 12 meses.",
      "pearl": "Stent medicado por síndrome coronario agudo: lo electivo espera 12 meses.",
      "trap": "Operar lo electivo suspendiendo antiagregantes antes de tiempo.",
      "cita": [
        {
          "donde": "Recomendaciones sobre momento de la cirugía tras angioplastia",
          "texto": "In patients with DES-PCI performed for ACS, elective NCS should be delayed ≥12 months after PCI"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: expone a trombosis del stent.",
        "No: 30 días es el mínimo absoluto, no el plazo tras un síndrome coronario agudo.",
        "Correcta: la hernia puede esperar y el riesgo trombótico no.",
        "No: interrumpe antes de tiempo la doble antiagregación."
      ]
    },
    {
      "id": "cir-c120",
      "tipo": "conducta",
      "topic": "Perioperatorio · Fiebre posoperatoria temprana",
      "difficulty": "residencia",
      "src": "sp_fiebre26",
      "vignette": "Mujer de 45 años en el <span class='hy'>primer día posoperatorio</span> de una hernioplastia limpia electiva. Tiene 38,1 °C, frecuencia cardiaca de 84, presión normal, herida sin cambios y sin otros síntomas. ¿Qué conducta es la más adecuada?",
      "options": [
        "Hemocultivos, radiografía y urocultivo de inmediato",
        "Antibiótico de amplio espectro de forma empírica",
        "Tomografía abdominal para descartar un absceso",
        "Vigilancia clínica, sin estudios extensos por ahora"
      ],
      "correct": 3,
      "whyCorrect": "En los primeros 2 días la fiebre suele esperarse y por lo general no requiere estudios extensos, pero hay que vigilar la aparición de signos clínicos.",
      "pearl": "Fiebre en las primeras 48 horas y paciente estable: examine y vigile.",
      "trap": "Pedir un paquete completo de estudios ante cualquier fiebre temprana.",
      "cita": [
        {
          "donde": "Etiología, según el momento de aparición",
          "texto": "During the first 2 postoperative days, this response is generally anticipated and typically does not require extensive diagnostic evaluation, although patients should be monitored carefully for evolving clinical signs"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: bajo rendimiento en este momento y sin foco.",
        "No: no hay infección sospechada.",
        "No: no hubo apertura de cavidad ni hay síntomas.",
        "Correcta: respuesta inflamatoria esperable y sin signos de alarma."
      ]
    },
    {
      "id": "cir-c121",
      "tipo": "diagnostico",
      "topic": "Perioperatorio · Fiebre posoperatoria tardía",
      "difficulty": "residencia",
      "src": "sp_fiebre26",
      "vignette": "Hombre de 67 años, <span class='hy'>sexto día posoperatorio</span> de una laparotomía. Estuvo afebril hasta hoy, cuando presenta 38,6 °C. ¿Cómo debe interpretarse esta fiebre?",
      "options": [
        "Probable infección: buscar el foco",
        "Respuesta inflamatoria normal al trauma",
        "Reacción esperable a la anestesia general",
        "Atelectasia propia de las primeras horas"
      ],
      "correct": 0,
      "whyCorrect": "A medida que pasan los días del posoperatorio aumenta la probabilidad de causas infecciosas: infección del sitio operatorio, neumonía, infección urinaria, abscesos e infección asociada a catéter. También hay causas no infecciosas, como trombosis y embolia pulmonar.",
      "pearl": "El día en que aparece la fiebre ordena el diagnóstico diferencial.",
      "trap": "Atribuir a la inflamación una fiebre que aparece tarde.",
      "cita": [
        {
          "donde": "Etiología, según el momento de aparición",
          "texto": "As the postoperative interval increases, the likelihood of infectious causes rises"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: es una fiebre tardía y nueva.",
        "No: eso explica la fiebre de las primeras 48 horas.",
        "No: no aparece varios días después.",
        "No: la atelectasia se asocia a los primeros días."
      ]
    },
    {
      "id": "cir-c122",
      "tipo": "diagnostico",
      "topic": "Perioperatorio · Sospecha de fuga anastomótica",
      "difficulty": "residencia",
      "src": "hernandez_fuga21",
      "vignette": "Hombre de 70 años, quinto día tras una hemicolectomía derecha con anastomosis. Presenta <span class='hy'>dolor abdominal creciente, taquicardia, fiebre e íleo</span>. Está hemodinámicamente estable. ¿Cuál es el estudio de elección?",
      "options": [
        "Radiografía simple de abdomen de pie y acostado",
        "Tomografía de abdomen y pelvis con contraste",
        "Colonoscopia para revisar la anastomosis",
        "Ecografía abdominal a la cabecera"
      ],
      "correct": 1,
      "whyCorrect": "La tomografía de abdomen y pelvis es la modalidad de elección ante la sospecha de fuga en el posoperatorio inmediato. El aire y las colecciones alrededor de la anastomosis deben alertar; la extravasación de contraste es el signo más específico.",
      "pearl": "Dolor, taquicardia, fiebre e íleo tras una anastomosis: piense en fuga y pida tomografía.",
      "trap": "Atribuir el cuadro a íleo y esperar.",
      "cita": [
        {
          "donde": "Diagnóstico radiológico",
          "texto": "CT of the abdomen and pelvis has become the imaging modality of choice for suspected leaks in the immediate postoperative period"
        },
        {
          "donde": "Diagnóstico clínico",
          "texto": "increasing abdominal pain, tachycardia, fever, tachypnea, and ileus"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: no detecta colecciones ni el sitio de la fuga.",
        "Correcta: muestra colecciones, gas y extravasación, y permite guiar un drenaje.",
        "No: la insuflación puede agravar el defecto y no ve colecciones.",
        "No: el gas intestinal limita mucho la evaluación."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c123",
      "tipo": "diagnostico",
      "topic": "Perioperatorio · Proteína C reactiva y fuga anastomótica",
      "difficulty": "residencia",
      "src": "hernandez_fuga21",
      "vignette": "Mujer de 61 años, cuarto día tras una colectomía electiva. Está sin dolor, tolera la vía oral y quiere irse a casa. El equipo mide proteína C reactiva y procalcitonina. <span class='hy'>¿Para qué sirven sobre todo</span> en este momento?",
      "options": [
        "Para confirmar por sí solas que hay una fuga",
        "Para localizar el sitio de la anastomosis afectada",
        "Para descartar una fuga con alta certeza",
        "Para decidir reoperar sin necesidad de imagen"
      ],
      "correct": 2,
      "whyCorrect": "Su principal valor es descartar la fuga anastomótica con alta certeza en los primeros 5 días, sobre todo si se usan juntas. Si están elevadas apoyan el diagnóstico, pero no bastan sin el cuadro clínico.",
      "pearl": "PCR y procalcitonina bajas apoyan el alta; altas obligan a mirar al paciente y a la imagen.",
      "trap": "Tratar un biomarcador elevado como diagnóstico.",
      "cita": [
        {
          "donde": "Biomarcadores en el diagnóstico de fuga",
          "texto": "the value of these tests lies in their ability to rule out AL with a high degree of certainty within the first 5 PODs"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: se elevan con cualquier inflamación o infección.",
        "No: un marcador en sangre no localiza nada.",
        "Correcta: tienen buen rendimiento para descartar.",
        "No: la decisión exige clínica e imagen."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c124",
      "tipo": "conducta",
      "topic": "Perioperatorio · Evisceración",
      "difficulty": "residencia",
      "src": "sp_dehisc26",
      "vignette": "Hombre de 72 años, séptimo día tras una laparotomía de urgencia. Después de toser sale líquido abundante y se observan <span class='hy'>asas intestinales por la herida</span>. ¿Cuál es la conducta inmediata?",
      "options": [
        "Reintroducir las asas y suturar la piel en la cama",
        "Colocar faja abdominal y observar en la sala",
        "Pedir tomografía antes de decidir la conducta",
        "Cubrir con gasas salinas tibias y llevar a cirugía"
      ],
      "correct": 3,
      "whyCorrect": "Ante una evisceración se cubre el intestino con gasas humedecidas en solución salina tibia y se prepara la exploración abdominal urgente para reintroducir las asas y cerrar.",
      "pearl": "Evisceración: cubrir, hidratar y quirófano.",
      "trap": "Intentar resolverla en la cama o retrasar con imágenes.",
      "cita": [
        {
          "donde": "Tratamiento",
          "texto": "the bowel should be wrapped in gauze moistened with warm saline to prevent fluid losses, and the patient should be prepared for emergent abdominal exploration"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: no corrige la falla de la fascia y puede lesionar las asas.",
        "No: es una urgencia quirúrgica.",
        "No: el diagnóstico ya es visible.",
        "Correcta: protege el intestino y repara la causa."
      ]
    },
    {
      "id": "cir-c125",
      "tipo": "conducta",
      "topic": "Perioperatorio · Cierre de la laparotomía mediana",
      "difficulty": "residencia",
      "src": "ehs_ahs22",
      "vignette": "Al terminar una colectomía electiva por laparotomía mediana, el cirujano quiere <span class='hy'>reducir el riesgo de hernia incisional</span>. ¿Qué técnica de cierre de la fascia se sugiere?",
      "options": [
        "Sutura continua de puntadas pequeñas y absorción lenta",
        "Sutura continua de puntadas grandes y absorción rápida",
        "Puntos separados con seda, en un solo plano total",
        "Puntos de retención en masa sin cierre de fascia"
      ],
      "correct": 0,
      "whyCorrect": "Para el cierre electivo de la línea media se sugiere sutura continua con puntadas pequeñas y material de absorción lenta. Es una recomendación débil.",
      "pearl": "Línea media electiva: continua, puntadas pequeñas, absorción lenta.",
      "trap": "Creer que puntadas grandes dan un cierre más fuerte.",
      "cita": [
        {
          "donde": "Recomendación sobre técnica de cierre",
          "texto": "A continuous small-bites suturing technique with a slowly absorbable suture is suggested for closure of elective midline incisions"
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "Correcta: es la técnica sugerida.",
        "No: ni las puntadas grandes ni la absorción rápida son lo sugerido.",
        "No: material no absorbible y técnica que no se recomienda para este cierre.",
        "No: la fascia es la capa que evita la hernia."
      ]
    },
    {
      "id": "cir-c126",
      "tipo": "conducta",
      "topic": "Coloproctología · Sangrado rectal con hemorroides",
      "difficulty": "residencia",
      "src": "ascrs_hemo24",
      "vignette": "Hombre de 57 años con hemorroides internas conocidas que consulta por sangre roja con la deposición. Refiere <span class='hy'>cambio reciente del hábito intestinal</span> y nunca se ha estudiado el colon. ¿Qué conducta es la adecuada?",
      "options": [
        "Ligar las hemorroides y controlar en tres meses",
        "Indicar fibra y atribuir el sangrado a las hemorroides",
        "Estudiar todo el colon por vía endoscópica",
        "Solicitar sangre oculta en materia fecal"
      ],
      "correct": 2,
      "whyCorrect": "El sangrado rectal no debe atribuirse de entrada a las hemorroides. En pacientes seleccionados con hemorroides y sangrado está indicada la evaluación endoscópica completa del colon.",
      "pearl": "Hemorroides visibles no descartan otra causa de sangrado.",
      "trap": "Tratar las hemorroides y dejar sin estudiar el colon.",
      "cita": [
        {
          "donde": "Recomendación sobre evaluación endoscópica",
          "texto": "Complete endoscopic evaluation of the colon is indicated in select patients with symptomatic hemorrhoids and rectal bleeding"
        },
        {
          "donde": "Evaluación del paciente",
          "texto": "Rectal bleeding should not automatically be attributed to hemorrhoids"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: trata antes de saber de dónde sangra.",
        "No: puede retrasar el diagnóstico de un cáncer.",
        "Correcta: la edad y el cambio de hábito obligan a descartar neoplasia.",
        "No: ya hay sangrado visible; la prueba no aporta."
      ]
    },
    {
      "id": "cir-c127",
      "tipo": "conducta",
      "topic": "Coloproctología · Hemorroides internas sin respuesta a medidas conservadoras",
      "difficulty": "residencia",
      "src": "ascrs_hemo24",
      "vignette": "Mujer de 41 años con hemorroides internas <span class='hy'>grado II</span> que siguen sangrando después de dos meses de fibra, líquidos y cambios de hábitos. La colonoscopia fue normal. ¿Qué sigue?",
      "options": [
        "Ligadura con banda elástica en el consultorio",
        "Hemorroidectomía escisional en quirófano",
        "Hemorroidopexia con grapadora circular",
        "Esfinterotomía lateral interna parcial"
      ],
      "correct": 0,
      "whyCorrect": "La mayoría de las hemorroides grado I o II sintomáticas, y algunas grado III que no responden al manejo conservador, se tratan con procedimientos de consultorio; la ligadura es la opción más efectiva de ese grupo.",
      "pearl": "Grado II refractario: ligadura antes que cirugía.",
      "trap": "Saltar del manejo dietario a la hemorroidectomía.",
      "cita": [
        {
          "donde": "Recomendación sobre procedimientos de consultorio",
          "texto": "Hemorrhoid banding is considered the most effective office-based treatment"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "Correcta: efectiva y de baja morbilidad.",
        "No: se reserva para grados III y IV o fracaso de lo anterior.",
        "No: no se recomienda de rutina como primera línea.",
        "No: es un tratamiento de la fisura anal."
      ]
    },
    {
      "id": "cir-c128",
      "tipo": "conducta",
      "topic": "Coloproctología · Fístula transesfinteriana",
      "difficulty": "residencia",
      "src": "ascrs_fist22",
      "vignette": "Hombre de 46 años con supuración perianal persistente. La resonancia muestra una <span class='hy'>fístula transesfinteriana</span> sin colección. No tiene enfermedad inflamatoria intestinal y le preocupa perder continencia. ¿Qué técnica es apropiada?",
      "options": [
        "Fistulotomía abierta de todo el trayecto",
        "Ligadura del trayecto interesfintérico (LIFT)",
        "Sello del trayecto con pegamento de fibrina",
        "Esfinterotomía lateral interna"
      ],
      "correct": 1,
      "whyCorrect": "Las fístulas transesfinterianas pueden tratarse con ligadura del trayecto interesfintérico, que no secciona el esfínter. La fistulotomía abierta se reserva para fístulas simples con función esfinteriana normal.",
      "pearl": "Si la fístula atraviesa el esfínter externo, piense en técnicas que lo conserven: LIFT o colgajo de avance.",
      "trap": "Abrir todo el trayecto y lesionar el esfínter.",
      "cita": [
        {
          "donde": "Recomendación sobre fístulas transesfinterianas",
          "texto": "Transsphincteric fistulas may be treated with ligation of the intersphincteric fistula tract (LIFT) procedure"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: secciona fibras del esfínter y arriesga la continencia.",
        "Correcta: trata el trayecto conservando el esfínter.",
        "No: es relativamente ineficaz.",
        "No: es un tratamiento de la fisura anal."
      ]
    },
    {
      "id": "cir-c129",
      "tipo": "conducta",
      "topic": "Coloproctología · Fístula anal simple",
      "difficulty": "residencia",
      "src": "ascrs_fist22",
      "vignette": "Mujer de 38 años con supuración perianal crónica. Se confirma una <span class='hy'>fístula simple y baja</span>, sin enfermedad inflamatoria intestinal y con función normal del esfínter. ¿Qué tratamiento es el indicado?",
      "options": [
        "Tapón de fístula o sello de fibrina",
        "Antibiótico prolongado y vigilancia",
        "Colostomía de derivación transitoria",
        "Fistulotomía dejando abierto el trayecto"
      ],
      "correct": 3,
      "whyCorrect": "Los pacientes con fístula simple y esfínter normal pueden tratarse con fistulotomía. El tapón y el pegamento de fibrina son relativamente ineficaces.",
      "pearl": "Fístula simple con buen esfínter: fistulotomía.",
      "trap": "Elegir un tapón por parecer menos invasivo.",
      "cita": [
        {
          "donde": "Recomendación sobre fístula simple",
          "texto": "Patients with a simple fistula-in-ano and normal anal sphincter function may be treated with lay-open fistulotomy"
        },
        {
          "donde": "Recomendación sobre tapón y fibrina",
          "texto": "The anal fistula plug and fibrin glue are relatively ineffective treatments for fistula-in-ano"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: son relativamente ineficaces.",
        "No: no cierran el trayecto.",
        "No: es desproporcionada para una fístula simple.",
        "Correcta: alta curación con bajo riesgo en este caso."
      ]
    },
    {
      "id": "cir-c130",
      "tipo": "conducta",
      "topic": "Vascular · Aneurisma de aorta abdominal asintomático",
      "difficulty": "residencia",
      "src": "esvs_aaa24",
      "vignette": "Hombre de 70 años a quien una ecografía le encuentra un aneurisma de aorta abdominal de <span class='hy'>46 mm</span>, sin dolor ni otros síntomas. Pide que lo operen. ¿Qué conducta es la indicada?",
      "options": [
        "Reparación endovascular programada en las próximas semanas",
        "Reparación abierta mientras el riesgo quirúrgico sea bajo",
        "Vigilancia con imagen y control de riesgo cardiovascular",
        "Alta sin seguimiento por ser un hallazgo de poca importancia"
      ],
      "correct": 2,
      "whyCorrect": "En hombres con aneurisma asintomático menor de 55 mm no se recomienda la reparación electiva; se sigue con imagen y se controlan los factores de riesgo.",
      "pearl": "Hombre asintomático: umbral de 55 mm; en mujeres se considera desde 50 mm.",
      "trap": "Operar un aneurisma pequeño por la ansiedad que genera.",
      "cita": [
        {
          "donde": "Recomendación sobre umbral de reparación",
          "texto": "Men with an asymptomatic abdominal aortic aneurysm < 55 mm are not recommended for elective repair"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: está por debajo del umbral.",
        "No: el bajo riesgo quirúrgico no cambia el umbral.",
        "Correcta: el riesgo de ruptura no justifica operar.",
        "No: puede crecer y necesita seguimiento."
      ]
    },
    {
      "id": "cir-c131",
      "tipo": "conducta",
      "topic": "Vascular · Aneurisma roto: reanimación inicial",
      "difficulty": "residencia",
      "src": "esvs_aaa24",
      "vignette": "Hombre de 76 años con dolor lumbar súbito, masa abdominal pulsátil y ecografía con aneurisma de aorta. Está consciente, con <span class='hy'>presión sistólica de 85 mm Hg</span>, y el equipo vascular va en camino. ¿Cómo debe reanimarse?",
      "options": [
        "Con cristaloides hasta lograr una sistólica de 120 mm Hg",
        "Con hipotensión permisiva mientras se controla el sangrado",
        "Con vasopresor en dosis altas para normalizar la presión",
        "Con dos litros de coloide antes de cualquier imagen"
      ],
      "correct": 1,
      "whyCorrect": "En el aneurisma roto se recomienda una política de hipotensión permisiva: la reanimación agresiva puede aumentar el sangrado.",
      "pearl": "Aneurisma roto y consciente: no persiga una presión normal.",
      "trap": "Infundir grandes volúmenes para corregir la cifra.",
      "cita": [
        {
          "donde": "Recomendación sobre manejo del aneurisma roto",
          "texto": "For patients with a ruptured abdominal aortic aneurysm, a policy of permissive hypotension is recommended"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: puede deshacer el coágulo y diluir factores.",
        "Correcta: limita el sangrado hasta el control quirúrgico.",
        "No: eleva la presión sobre la ruptura.",
        "No: el volumen masivo agrava la coagulopatía."
      ]
    },
    {
      "id": "cir-c132",
      "tipo": "conducta",
      "topic": "Trauma · Lesión esplénica con extravasación arterial",
      "difficulty": "residencia",
      "src": "wses_bazo22",
      "vignette": "Mujer de 29 años tras un choque, con lesión esplénica en la tomografía y <span class='hy'>extravasación arterial de contraste</span>. Se mantiene hemodinámicamente estable. No hay otras lesiones que requieran cirugía. ¿Qué conducta es la indicada?",
      "options": [
        "Esplenectomía por laparotomía urgente",
        "Observación con hemoglobina seriada",
        "Repetir la tomografía en 48 horas",
        "Embolización de la arteria esplénica"
      ],
      "correct": 3,
      "whyCorrect": "En el paciente hemodinámicamente estable con extravasación arterial en la tomografía se sugiere la embolización como primera intervención, sin importar el grado de la lesión.",
      "pearl": "Estable con extravasación: embolizar. Inestable: cirugía.",
      "trap": "Operar a un paciente estable, o solo observar un sangrado activo.",
      "cita": [
        {
          "donde": "Resultados del consenso",
          "texto": "splenic artery embolization (SAE) as the first-line intervention in patients with hemodynamic stability and arterial blush on CT scan, irrespective of injury grade"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: se reserva para inestabilidad o fracaso.",
        "No: hay sangrado activo que debe tratarse.",
        "No: esperar permite que siga sangrando.",
        "Correcta: detiene el sangrado y conserva el bazo."
      ]
    },
    {
      "id": "cir-c133",
      "tipo": "datos",
      "topic": "Trauma · Tromboprofilaxis en el manejo no operatorio del bazo",
      "difficulty": "residencia",
      "src": "wses_bazo22",
      "vignette": "Hombre de 45 años con lesión esplénica de <span class='hy'>alto grado (AAST IV)</span> en manejo no operatorio, estable 36 horas después del ingreso, con hemoglobina sin cambios. ¿Qué indica sobre la tromboprofilaxis?",
      "options": [
        "Iniciar heparina de bajo peso entre 48 y 72 horas",
        "Contraindicarla durante toda la hospitalización",
        "Iniciarla a las dos semanas, ya dado de alta",
        "Usar solo medias de compresión por un mes"
      ],
      "correct": 0,
      "whyCorrect": "Sin complicaciones específicas, se sugiere iniciar heparina de bajo peso molecular dentro de las 48 a 72 horas del ingreso en las lesiones de alto grado (dentro de las primeras 24 horas en las de bajo grado).",
      "pearl": "El bazo en manejo conservador no contraindica la profilaxis: solo se ajusta el momento.",
      "trap": "Suspender indefinidamente la profilaxis por miedo al sangrado.",
      "cita": [
        {
          "donde": "Recomendación sobre tromboprofilaxis",
          "texto": "within 48–72 h for those with WSES Class II–III (AAST Grade III–V) splenic injuries"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "Correcta: previene trombosis con un momento seguro.",
        "No: el trauma aumenta el riesgo de trombosis.",
        "No: deja sin protección el periodo de mayor riesgo.",
        "No: es insuficiente si ya puede usarse heparina."
      ]
    },
    {
      "id": "cir-c134",
      "tipo": "conducta",
      "topic": "Trauma · Fractura de pelvis: medida prehospitalaria",
      "difficulty": "residencia",
      "src": "eu_trauma23",
      "vignette": "Motociclista de 33 años, hipotenso en la escena, con dolor pélvico y <span class='hy'>sospecha de fractura de pelvis</span>. No hay sangrado externo. ¿Qué medida debe añadirse antes del traslado?",
      "options": [
        "Comprobar la estabilidad con maniobras repetidas",
        "Aplicar torniquetes en ambos muslos",
        "Colocar un cinturón o faja pélvica",
        "Aplicar pantalón antichoque neumático"
      ],
      "correct": 2,
      "whyCorrect": "Ante sospecha de fractura pélvica se recomienda el cinturón pélvico en el ámbito prehospitalario para limitar el sangrado que amenaza la vida.",
      "pearl": "Sospecha de pelvis rota: cinturón a nivel de los trocánteres y traslado.",
      "trap": "Explorar una y otra vez una pelvis que puede sangrar.",
      "cita": [
        {
          "donde": "Recomendación sobre el anillo pélvico",
          "texto": "We recommend the adjunct use of a pelvic binder in the pre-hospital setting to limit life-threatening bleeding in the presence of a suspected pelvic fracture"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: puede romper coágulos y aumentar la hemorragia.",
        "No: no controlan el sangrado pélvico.",
        "Correcta: cierra el anillo y reduce el sangrado.",
        "No: no es la medida recomendada."
      ]
    },
    {
      "id": "cir-c135",
      "tipo": "conducta",
      "topic": "Trauma · Fractura de pelvis con sangrado persistente",
      "difficulty": "residencia",
      "src": "eu_trauma23",
      "vignette": "Hombre de 50 años con disrupción del anillo pélvico. Ya tiene cinturón pélvico y transfusión, pero <span class='hy'>sigue hipotenso</span> y la angioembolización tardará más de dos horas. ¿Qué procedimiento está indicado?",
      "options": [
        "Esperar la angioembolización transfundiendo",
        "Empaquetamiento extraperitoneal de la pelvis",
        "Osteosíntesis interna definitiva de la pelvis",
        "Tomografía corporal total antes de decidir"
      ],
      "correct": 1,
      "whyCorrect": "Se recomienda el empaquetamiento extraperitoneal temporal cuando el sangrado persiste o la angioembolización no puede lograrse a tiempo.",
      "pearl": "Pelvis que sigue sangrando y sin angiografía a tiempo: empaquetar.",
      "trap": "Esperar un recurso que no llegará a tiempo.",
      "cita": [
        {
          "donde": "Recomendación sobre empaquetamiento",
          "texto": "We recommend temporary extra-peritoneal packing when bleeding is ongoing and/or when angioembolisation cannot be achieved in a timely manner"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: la demora cuesta vidas.",
        "Correcta: controla el sangrado venoso y óseo de inmediato.",
        "No: la cirugía definitiva no se hace en el paciente inestable.",
        "No: un paciente inestable no debe retrasarse en el tomógrafo."
      ]
    },
    {
      "id": "cir-c136",
      "topic": "Proctología · Absceso anorrectal: qué buscar además del absceso",
      "difficulty": "residencia",
      "src": "wses_anorrectal21",
      "vignette": "Hombre de 45 años, sin antecedentes conocidos, con absceso perianal de 3 días confirmado al tacto rectal. Está afebril y hemodinámicamente estable. Además de planear el drenaje, ¿qué <span class='hy'>estudio de rutina</span> sugiere la guía?",
      "options": [
        "Glucemia, hemoglobina glucosilada y cetonas urinarias",
        "Hemograma, creatinina, PCR, procalcitonina y lactato",
        "Resonancia magnética de pelvis",
        "Ecografía endoanal para buscar trayecto fistuloso"
      ],
      "correct": 0,
      "whyCorrect": "Se sugiere medir glucemia, HbA1c y cetonas en orina para detectar una diabetes no diagnosticada. El panel inflamatorio se reserva para signos de infección sistémica y las imágenes para presentaciones atípicas o complejas.",
      "pearl": "Todo absceso anorrectal es oportunidad de detectar diabetes.",
      "trap": "Pedir imágenes o panel de sepsis en un absceso típico sin signos sistémicos.",
      "cita": [
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, absceso: laboratorio",
          "texto": "In patients with suspected anorectal abscess, we suggest to check serum glucose, hemoglobin a1c, and urine ketones in order to identify an undetected diabetes mellitus"
        },
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, absceso: signos sistémicos",
          "texto": "In patients with suspected anorectal abscess and signs of systemic infection or sepsis, we suggest to request a complete blood count, serum creatinine, and inflammatory markers"
        },
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, absceso: imágenes",
          "texto": "we suggest the use of imaging investigations in case of atypical presentation and in case of suspicion of occult supralevator abscesses, complex anal fistula, or perianal Crohn’s disease"
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "diagnostico",
      "porOpcion": [
        "Correcta: busca diabetes no diagnosticada.",
        "No: ese panel es para signos de infección sistémica o sepsis.",
        "No: la imagen se reserva para presentación atípica o enfermedad compleja.",
        "No: no hay presentación atípica ni sospecha de fístula compleja."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c137",
      "topic": "Proctología · Absceso anorrectal: cuándo pedir imagen",
      "difficulty": "residencia",
      "src": "wses_anorrectal21",
      "vignette": "Mujer de 33 años con dolor anorrectal profundo y fiebre. La región perianal se ve normal y el dolor no permite un tacto completo. Tiene <span class='hy'>enfermedad de Crohn</span>. ¿Cuál es el paso diagnóstico indicado?",
      "options": [
        "Manejo analgésico y nueva valoración en 48 horas",
        "Exploración con estilete en consultorio",
        "Resonancia, tomografía o endosonografía",
        "Antibiótico y observación sin imágenes"
      ],
      "correct": 2,
      "whyCorrect": "La presentación es atípica y hay sospecha de absceso oculto o enfermedad de Crohn perianal: se sugiere imagen (resonancia, tomografía o endosonografía según recursos).",
      "pearl": "Imagen en absceso anorrectal: presentación atípica, supraelevador oculto, fístula compleja o Crohn.",
      "trap": "Descartar absceso porque la piel perianal se ve normal.",
      "cita": [
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, absceso: sondeo",
          "texto": "we suggest against probing to search for a possible fistula, to avoid iatrogenic complications"
        },
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, absceso: imágenes",
          "texto": "In patients with suspected anorectal abscess, we suggest the use of imaging investigations in case of atypical presentation and in case of suspicion of occult supralevator abscesses, complex anal fistula, or perianal Crohn’s disease. Suggested techniques are MRI, CT scan, or endosonography"
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "diagnostico",
      "porOpcion": [
        "No: retrasa el diagnóstico de un posible absceso oculto.",
        "No: se sugiere no sondear, para evitar daño iatrogénico.",
        "Correcta: presentación atípica con Crohn.",
        "No: falta definir si hay un absceso oculto."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c138",
      "topic": "Proctología · Gangrena de Fournier: imagen y momento de operar",
      "difficulty": "dificil",
      "src": "wses_anorrectal21",
      "vignette": "Hombre de 62 años diabético con gangrena de Fournier. Tras reanimación adecuada persiste con <span class='hy'>PA 80/45 mm Hg</span>. ¿Qué haces respecto a la tomografía?",
      "options": [
        "Pedirla con contraste para definir la extensión",
        "No pedirla y proceder a la cirugía",
        "Pedirla sin contraste por riesgo renal",
        "Sustituirla por resonancia para mayor detalle"
      ],
      "correct": 1,
      "whyCorrect": "Con inestabilidad hemodinámica persistente se sugiere no hacer tomografía, y en todo caso la imagen no debe retrasar la cirugía.",
      "pearl": "Fournier: tomografía solo en el estable; nunca a costa del desbridamiento.",
      "trap": "Querer delimitar la extensión antes de operar a un paciente inestable.",
      "cita": [
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, Fournier: imágenes",
          "texto": "In patients with Fournier’s gangrene, we recommend that imaging should not delay surgical intervention"
        },
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, Fournier: inestable",
          "texto": "In patients with Fournier’s gangrene and hemodynamic instability persisting after proper resuscitation, we suggest against CT imaging"
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "diagnostico",
      "porOpcion": [
        "No: la inestabilidad persistente la contraindica en la práctica.",
        "Correcta: sin tomografía y sin retrasar la cirugía.",
        "No: el problema es el retraso, no el contraste.",
        "No: la resonancia tampoco debe retrasar la cirugía."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c139",
      "topic": "Proctología · Cuerpo extraño rectal: estudio inicial",
      "difficulty": "residencia",
      "src": "wses_anorrectal21",
      "vignette": "Hombre de 38 años, estable, refiere un <span class='hy'>objeto de vidrio retenido en el recto</span> desde hace 6 horas. No hay signos de peritonitis. ¿Qué haces primero?",
      "options": [
        "Tacto rectal para definir la altura del objeto",
        "Tomografía de abdomen con contraste",
        "Radiografías de tórax, abdomen y pelvis en dos proyecciones",
        "Extracción inmediata bajo sedación"
      ],
      "correct": 2,
      "whyCorrect": "Se recomiendan radiografías anteroposterior y lateral para definir posición, forma, tamaño y neumoperitoneo. El tacto rectal se sugiere hacerlo después de la radiografía para evitar lesiones al examinador.",
      "pearl": "Primero radiografía, después tacto rectal.",
      "trap": "Empezar por el tacto ante un objeto que puede ser cortante.",
      "cita": [
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, cuerpo extraño: radiografía",
          "texto": "we recommend lateral and anteroposterior plain X-ray film of the chest, abdomen, and pelvis to identify the foreign body position"
        },
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, cuerpo extraño: tacto",
          "texto": "we suggest to perform digital rectal examination after the acquisition of an abdomen X-ray, whenever possible, to prevent accidental injury to the surgeon from sharp objects"
        },
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, cuerpo extraño: tomografía",
          "texto": "In hemodynamically stable patients with suspected retained anorectal foreign body and a suspected perforation, we recommend a contrast enhanced CT scan of the abdomen"
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "diagnostico",
      "porOpcion": [
        "No: se hace después de la radiografía.",
        "No: la tomografía es para el estable con sospecha de perforación.",
        "Correcta: ubica el objeto y busca neumoperitoneo.",
        "No: antes hay que definir forma, posición y perforación."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c140",
      "topic": "Proctología · Várices anorrectales sangrantes: meta de hemoglobina",
      "difficulty": "residencia",
      "src": "wses_anorrectal21",
      "vignette": "Paciente cirrótico con sangrado grave por várices anorrectales, en reanimación. ¿Qué <span class='hy'>metas de hemoglobina y presión arterial media</span> se recomiendan?",
      "options": [
        "Hemoglobina > 9 g/dL y PAM > 65 mm Hg",
        "Hemoglobina > 7 g/dL y PAM > 65 mm Hg",
        "Hemoglobina > 7 g/dL y PAM > 85 mm Hg",
        "Hemoglobina > 10 g/dL y PAM > 75 mm Hg"
      ],
      "correct": 1,
      "whyCorrect": "Se recomienda mantener hemoglobina por encima de 7 g/dL y presión arterial media mayor de 65 mm Hg, evitando la sobrecarga de líquidos.",
      "pearl": "En sangrado variceal la transfusión es restrictiva.",
      "trap": "Transfundir hasta metas altas, con más presión portal.",
      "cita": [
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, várices: reanimación",
          "texto": "In patients with anorectal varices and severe bleeding, we recommend to maintain an Hb level of at least > 7 g/dl (4.5 mmol/l) during the resuscitation phase and a mean arterial pressure > 65 mmhg, but avoiding fluid overload"
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "datos",
      "porOpcion": [
        "No: la meta de hemoglobina es 7 g/dL.",
        "Correcta: estrategia restrictiva y sin sobrecarga.",
        "No: la PAM meta es 65 mm Hg.",
        "No: ambas metas son más altas de lo recomendado."
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c141",
      "topic": "Proctología · Várices anorrectales: momento de la colonoscopia urgente",
      "difficulty": "dificil",
      "src": "wses_anorrectal21",
      "vignette": "Paciente con hipertensión portal y sangrado rectal que <span class='hy'>continúa activo</span>, con sospecha de várices anorrectales. ¿En qué plazo se sugiere la colonoscopia urgente con endoscopia alta?",
      "options": [
        "Dentro de 6 horas",
        "Dentro de 12 horas",
        "Dentro de 48 horas",
        "Dentro de 24 horas"
      ],
      "correct": 3,
      "whyCorrect": "Ante signos de alto riesgo o sangrado activo se sugiere colonoscopia urgente, con endoscopia alta, dentro de las 24 horas de la presentación.",
      "pearl": "Primera línea: anoproctoscopia o sigmoidoscopia flexible; si hay alto riesgo, colonoscopia en 24 horas.",
      "trap": "Aplazar la colonoscopia pese a que el sangrado sigue activo.",
      "cita": [
        {
          "donde": "Guía WSES-AAST de urgencias anorrectales 2021, várices: endoscopia",
          "texto": "In patients with suspected bleeding anorectal varices and high-risk features or evidence of ongoing bleeding, we suggest to perform an urgent colonoscopy (plus upper endoscopy) within 24 hours of presentation"
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "datos",
      "porOpcion": [
        "No: el plazo sugerido es de 24 horas.",
        "No: el plazo sugerido es de 24 horas.",
        "No: con sangrado activo no se espera tanto.",
        "Correcta: dentro de las 24 horas."
      ],
      "estado": "pendiente"
    },
{
 "id": "cir-c142",
 "topic": "Trauma · Trauma raquimedular: momento de la cirugía",
 "difficulty": "basica",
 "src": "aospine24",
 "vignette": "Hombre de 27 años con fractura luxación cervical tras un clavado, con déficit motor y sensitivo incompleto. Está estabilizado y sin contraindicaciones quirúrgicas. ¿En qué plazo desde la lesión se recomienda completar la descompresión quirúrgica cuando es médicamente posible?",
 "options": [
  "Primeras 8 horas",
  "Primeras 24 horas",
  "Primeras 48 horas",
  "Primeras 72 horas"
 ],
 "correct": 1,
 "whyCorrect": "La recomendación fuerte es completar la descompresión dentro de las primeras 24 horas cuando sea médicamente factible.",
 "pearl": "Lesión medular aguda: descompresión antes de 24 horas.",
 "trap": "Diferir la cirugía esperando que ceda el edema.",
 "cita": [
  {
   "donde": "AO Spine-Praxis Guidelines in Acute Spinal Cord Injury, texto completo",
   "texto": "could not make a definitive recommendation regarding what might be considered an ultra-early decompression or the impact of earlier time thresholds (ie <4, <8 hours) on neurological recovery."
  },
  {
   "donde": "AO Spine-Praxis Guidelines in Acute Spinal Cord Injury, texto completo",
   "texto": "the GDG made a strong recommendation that surgical decompression be completed within 24 hours after injury when medically feasible."
  }
 ],
 "verificado": "2026-12-28",
 "tipo": "datos",
 "porOpcion": [
  "No: no hay recomendación definida para plazos menores de 24 horas.",
  "Correcta: 24 horas.",
  "No: supera el plazo de 24 horas.",
  "No: supera el plazo de 24 horas."
 ]
},
{
 "id": "cir-c143",
 "topic": "Trauma · Trauma raquimedular: meta de presión arterial",
 "difficulty": "dificil",
 "src": "aospine24",
 "vignette": "Mujer de 45 años en cuidado intensivo por lesión medular cervical traumática aguda, ya descomprimida. Volemia adecuada, sin sangrado activo, PA media 64 mmHg. ¿Qué meta de presión arterial media se sugiere?",
 "options": [
  "PAM de 65 a 90 mmHg",
  "PAM de 75 a 95 mmHg",
  "PAM de 85 a 105 mmHg",
  "PAM de 95 a 110 mmHg"
 ],
 "correct": 1,
 "whyCorrect": "Se sugiere mantener la presión arterial media entre 75-80 mmHg como límite inferior y 90-95 mmHg como superior, durante 3 a 7 días. La recomendación es débil, con evidencia de muy baja calidad.",
 "pearl": "Evitar la hipotensión en la médula lesionada: PAM mínima 75-80 mmHg.",
 "trap": "Aceptar una PAM por debajo de 75 mmHg.",
 "cita": [
  {
   "donde": "AO Spine-Praxis Guidelines in Acute Spinal Cord Injury, Hemodynamic Management",
   "texto": "mean arterial pressure (MAP) be maintained between 75-80 mmHg on the low end to between 90-95 on the upper end for between 3 to 7 days post-injury."
  },
  {
   "donde": "AO Spine-Praxis Guidelines in Acute Spinal Cord Injury, texto completo",
   "texto": "the GDG acknowledged the very low quality of available evidence and formulated weak recommendations"
  }
 ],
 "verificado": "2026-12-27",
 "tipo": "datos",
 "porOpcion": [
  "No: el límite inferior sugerido es 75-80 mmHg.",
  "Correcta: entre 75-80 y 90-95 mmHg.",
  "No: su límite superior supera el de 90-95 mmHg.",
  "No: queda por encima del límite superior de 90-95 mmHg."
 ]
},
{
 "id": "cir-c144",
 "topic": "Trauma · Trauma raquimedular: duración del soporte hemodinámico",
 "difficulty": "residencia",
 "src": "aospine24",
 "vignette": "Paciente con lesión medular traumática aguda en quien se inició soporte para sostener la presión arterial media en la meta. Se encuentra estable. ¿Durante cuánto tiempo después de la lesión se sugiere mantener esa meta?",
 "options": [
  "1 a 2 días",
  "3 a 7 días",
  "8 a 10 días",
  "11 a 14 días"
 ],
 "correct": 1,
 "whyCorrect": "La meta de presión arterial media se sugiere durante 3 a 7 días tras la lesión; es una recomendación débil, con evidencia de muy baja calidad.",
 "pearl": "Meta de PAM en lesión medular: de 3 a 7 días.",
 "trap": "Suspender la meta antes del tercer día.",
 "cita": [
  {
   "donde": "AO Spine-Praxis Guidelines in Acute Spinal Cord Injury, Hemodynamic Management",
   "texto": "for between 3 to 7 days post-injury"
  },
  {
   "donde": "AO Spine-Praxis Guidelines in Acute Spinal Cord Injury, Hemodynamic Management",
   "texto": "the GDG acknowledged the very low quality of available evidence and formulated weak recommendations"
  }
 ],
 "verificado": "2026-12-27",
 "tipo": "datos",
 "porOpcion": [
  "No: es más corto que lo sugerido.",
  "Correcta: 3 a 7 días.",
  "No: excede lo sugerido.",
  "No: excede lo sugerido."
 ]
},
{
 "id": "cir-c145",
 "topic": "Cabeza y cuello · Nódulo tiroideo: umbral de punción por ecografía",
 "difficulty": "residencia",
 "src": "eta_nod23",
 "vignette": "Mujer de 41 años, eutiroidea, con un nódulo tiroideo único de <span class='hy'>12 mm clasificado EU-TIRADS 4</span>. No hay adenopatías sospechosas, radiación previa ni antecedente familiar. ¿Cuál es la conducta?",
 "options": [
  "Reevaluar el nódulo en un año",
  "Hacer punción con aguja fina",
  "Solicitar gammagrafía tiroidea",
  "Reevaluar en tres a cinco años"
 ],
 "correct": 0,
 "whyCorrect": "En EU-TIRADS 4 la punción se indica con más de 15 mm; hasta 15 mm se reevalúa en un año.",
 "pearl": "Cortes EU-TIRADS para punción: 5 más de 10 mm, 4 más de 15 mm, 3 más de 20 mm.",
 "trap": "Puncionar todo nódulo de riesgo intermedio sin mirar el tamaño.",
 "cita": [
  {
   "donde": "2023 European Thyroid Association Clinical Practice Guidelines for thyroid nodule management, recomendaciones",
   "texto": "EU-TIRADS 4 (≤15 mm): - Re-evaluate the nodule in 1 year"
  },
  {
   "donde": "2023 European Thyroid Association Clinical Practice Guidelines for thyroid nodule management, recomendaciones",
   "texto": "FNA indication should be based on the following size cut-offs: - EU-TIRADS 5: >10 mm - EU-TIRADS 4: >15 mm - EU-TIRADS 3: >20 mm"
  },
  {
   "donde": "ETA 2023, nódulo tiroideo, texto completo",
   "texto": "Thyroid scintigraphy should be performed when serum TSH is subnormal"
  }
 ],
 "verificado": "2026-12-28",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: seguimiento en un año.",
  "No: no alcanza el corte de 15 mm.",
  "No: se indica cuando la TSH está baja, y es eutiroidea.",
  "No: en EU-TIRADS 4 de hasta 15 mm se reevalúa al año."
 ]
},
{
 "id": "cir-c146",
 "topic": "Cabeza y cuello · Nódulo tiroideo: citología discordante",
 "difficulty": "dificil",
 "src": "eta_nod23",
 "vignette": "Hombre de 48 años con un nódulo tiroideo de 18 mm <span class='hy'>EU-TIRADS 5</span>. La primera punción se informa como <span class='hy'>Bethesda II (benigno)</span>. TSH normal, sin adenopatías. ¿Cuál es la conducta?",
 "options": [
  "Repetir la punción con aguja fina",
  "Reevaluar el nódulo en 3 a 5 años",
  "Tomar una biopsia con aguja gruesa",
  "Ofrecer cirugía diagnóstica"
 ],
 "correct": 0,
 "whyCorrect": "Cuando la ecografía indica alto riesgo y la citología es benigna hay discordancia: en EU-TIRADS 5 mayor de 10 mm se repite la punción.",
 "pearl": "Ecografía de alto riesgo manda repetir, aunque la primera citología sea benigna.",
 "trap": "Quedarse solo con la citología.",
 "cita": [
  {
   "donde": "2023 European Thyroid Association Clinical Practice Guidelines for thyroid nodule management, recomendaciones",
   "texto": "EU-TIRADS 5 (>10 mm): repeat FNA"
  },
  {
   "donde": "2023 European Thyroid Association Clinical Practice Guidelines for thyroid nodule management, recomendaciones",
   "texto": "discrepancy between US risk score (i.e. high risk) and cytological findings (i.e. benign cytology)"
  },
  {
   "donde": "ETA 2023, nódulo tiroideo, texto completo",
   "texto": "Bethesda II - EU-TIRADS 3 (>20 mm) and 4 (>15 mm): re-evaluate the nodule in 3–5 years"
  },
  {
   "donde": "ETA 2023, nódulo tiroideo, Table 1, biopsia con aguja gruesa",
   "texto": "Core-needle biopsy should not be used as a first-line tool to assess thyroid nodules after US but could be considered a second-line procedure for specific conditions"
  },
  {
   "donde": "ETA 2023, nódulo tiroideo, biopsia con aguja gruesa",
   "texto": "repeat inadequate FNA as an alternative to diagnostic surgery"
  },
  {
   "donde": "ETA 2023, nódulo tiroideo, biopsia con aguja gruesa",
   "texto": "repeat Bethesda class III cytology"
  }
 ],
 "verificado": "2026-12-28",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: segunda punción.",
  "No: ese intervalo es para EU-TIRADS 3 o 4 benignos.",
  "No: se considera si la punción repetida es inadecuada o repite Bethesda III.",
  "No: antes se repite la punción."
 ]
},
{
 "id": "cir-c147",
 "topic": "Cabeza y cuello · Nódulo tiroideo: Bethesda IV",
 "difficulty": "residencia",
 "src": "eta_nod23",
 "vignette": "Mujer de 36 años con un nódulo tiroideo de 25 mm EU-TIRADS 3, eutiroidea. La punción se informa como <span class='hy'>Bethesda IV (neoplasia folicular)</span>. No hay pruebas moleculares disponibles. ¿Cuál es la conducta?",
 "options": [
  "Ofrecer cirugía diagnóstica",
  "Repetir la punción en tres meses",
  "Reevaluar el nódulo en cinco años",
  "Ablación térmica del nódulo"
 ],
 "correct": 0,
 "whyCorrect": "En Bethesda IV se ofrece cirugía sea cual sea la clase EU-TIRADS; las pruebas moleculares se consideran si existen. Si la enfermedad es de un solo lóbulo, lobectomía.",
 "pearl": "Bethesda IV: cirugía, sea cual sea la clase EU-TIRADS.",
 "trap": "Tratarla como citología benigna porque la ecografía es de bajo riesgo.",
 "cita": [
  {
   "donde": "2023 European Thyroid Association Clinical Practice Guidelines for thyroid nodule management, recomendaciones",
   "texto": "Bethesda IV - All nodules, regardless of EU-TIRADS class: offer surgery"
  },
  {
   "donde": "2023 European Thyroid Association Clinical Practice Guidelines for thyroid nodule management, cirugía",
   "texto": "For diseases limited to one lobe, lobectomy/hemithyroidectomy is recommended."
  },
  {
   "donde": "ETA 2023, nódulo tiroideo, texto completo",
   "texto": "Bethesda II - EU-TIRADS 3 (>20 mm) and 4 (>15 mm): re-evaluate the nodule in 3–5 years"
  },
  {
   "donde": "ETA 2023, nódulo tiroideo, recomendaciones de manejo (Bethesda IV)",
   "texto": "molecular testing if available"
  }
 ],
 "verificado": "2026-12-27",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: cirugía.",
  "No: en Bethesda IV se ofrece cirugía.",
  "No: ese control es para la citología benigna.",
  "No: en Bethesda IV se ofrece cirugía."
 ]
},
{
 "id": "cir-c148",
 "tipo": "conducta",
 "topic": "Vascular · Várices: telangiectasias sin síntomas",
 "difficulty": "residencia",
 "src": "svs_varices23",
 "vignette": "Mujer de 34 años que consulta por <span class='hy'>telangiectasias y venas reticulares en los muslos</span>. No tiene dolor, edema, sangrado ni cambios en la piel. Solo le preocupa la apariencia. ¿Pides eco-Doppler venoso?",
 "options": [
  "No, porque en este caso no se hace de rutina",
  "Sí, para medir el diámetro de la safena",
  "Sí, para descartar trombosis profunda",
  "Sí, antes de cualquier escleroterapia"
 ],
 "correct": 0,
 "whyCorrect": "En la clase C1 asintomática no se recomienda el eco-Doppler de rutina, porque puede llevar a ablaciones innecesarias de la safena.",
 "pearl": "Se puede pedir en C1 con sangrado o con dolor o ardor intensos.",
 "trap": "Encontrar un reflujo sin importancia clínica y terminar tratándolo.",
 "cita": [
  {
   "donde": "SVS/AVF/AVLS, várices parte II, 2023, afirmación 1.5.1",
   "texto": "DUS evaluation of the lower extremity veins should not be routinely performed, since testing could result in unnecessary saphenous vein ablation procedures."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: C1 sin síntomas no lo requiere.",
  "No: el diámetro no define la necesidad de tratar.",
  "No: no hay edema ni dolor que la sugieran.",
  "No: no es un requisito de rutina en C1 asintomática."
 ]
},
{
 "id": "cir-c149",
 "tipo": "datos",
 "topic": "Vascular · Várices: definición de reflujo",
 "difficulty": "dificil",
 "src": "svs_varices23",
 "vignette": "En un eco-Doppler venoso de pie, el flujo retrógrado dura <span class='hy'>0,7 segundos en la safena mayor y 0,7 segundos en la vena femoral</span>. ¿Cómo lo interpretas?",
 "options": [
  "Reflujo patológico en ambas venas",
  "Sin reflujo patológico en ninguna",
  "Reflujo en la femoral, no en la safena",
  "Reflujo en la safena, no en la femoral"
 ],
 "correct": 3,
 "whyCorrect": "El umbral es distinto: más de 0,5 segundos en las venas superficiales, la tibial, la femoral profunda y las perforantes, y más de 1 segundo en la femoral común, la femoral y la poplítea.",
 "pearl": "No se exige un diámetro mínimo para diagnosticar reflujo patológico.",
 "trap": "Usar el mismo umbral para el sistema superficial y el femoropoplíteo.",
 "cita": [
  {
   "donde": "SVS/AVF/AVLS, várices parte II, 2023, observación 1.3.1",
   "texto": "Reflux is defined as a minimum value >500 ms of reversed flow in the superficial truncal veins"
  },
  {
   "donde": "SVS/AVF/AVLS, várices parte II, 2023, observación 1.3.1",
   "texto": "A minimum value of >1 second of reversed flow is diagnostic of reflux in the common femoral, femoral, and popliteal veins."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la femoral no supera 1 segundo.",
  "No: la safena supera 0,5 segundos.",
  "No: es al revés.",
  "Correcta: 0,7 supera 0,5, pero no 1 segundo."
 ]
},
{
 "id": "cir-c150",
 "tipo": "conducta",
 "topic": "Vascular · Várices: tratamiento del reflujo de la safena",
 "difficulty": "residencia",
 "src": "svs_varices23",
 "vignette": "Hombre de 48 años con várices y pesadez que limita su trabajo. El eco-Doppler muestra <span class='hy'>reflujo axial de la safena mayor</span>. Es candidato a intervención y <span class='hy'>desea operarse</span>. ¿Qué le ofreces?",
 "options": [
  "Compresión elástica por 3 meses y luego decidir",
  "Compresión elástica como tratamiento definitivo",
  "Ablación endovenosa de la safena",
  "Ligadura alta y safenectomía"
 ],
 "correct": 2,
 "whyCorrect": "En el candidato que quiere tratarse, la ablación endovenosa se prefiere sobre la compresión a largo plazo y sobre la ligadura con safenectomía. No se recomienda exigir 3 meses de compresión antes.",
 "pearl": "La cirugía abierta es la opción si no hay equipo o experiencia para la ablación, o si la anatomía no la permite.",
 "trap": "Exigir un período de medias antes de intervenir.",
 "cita": [
  {
   "donde": "SVS/AVF/AVLS, várices parte II, 2023, recomendación 4.1.1",
   "texto": "we recommend treatment with endovenous ablation over HL&S of the GSV"
  },
  {
   "donde": "SVS/AVF/AVLS, várices parte II, 2023, recomendación 2.1.4",
   "texto": "we suggest against a 3-month trial of compression therapy before intervention"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la guía sugiere no exigir esa prueba.",
  "No: se reserva para quien no es candidato o la prefiere.",
  "Correcta: es la intervención de elección.",
  "No: es la alternativa si no hay ablación disponible."
 ]
},
{
 "id": "cir-c151",
 "tipo": "conducta",
 "topic": "Vascular · Várices: trombosis superficial de la safena",
 "difficulty": "dificil",
 "src": "svs_varices23",
 "vignette": "Mujer de 55 años con cordón doloroso en el muslo. El eco-Doppler muestra <span class='hy'>trombosis de la safena mayor de 8 cm de longitud, a 10 cm de la unión safenofemoral</span>. No hay trombosis profunda. ¿Qué tratamiento indicas?",
 "options": [
  "Fondaparinux 2,5 mg al día por 45 días",
  "Ibuprofeno y compresas por 14 días",
  "Enoxaparina 40 mg al día por 10 días",
  "Warfarina con INR de 2 a 3 por 6 meses"
 ],
 "correct": 0,
 "whyCorrect": "Si la trombosis superficial está por encima de la rodilla, a más de 3 cm de la unión y mide más de 5 cm, se recomienda fondaparinux 2,5 mg subcutáneo diario por 45 días.",
 "pearl": "La alternativa, si no puede inyectarse, es rivaroxabán 10 mg al día por 45 días.",
 "trap": "Tratarla solo con antiinflamatorios: alivian el dolor, pero no previenen el tromboembolismo.",
 "cita": [
  {
   "donde": "SVS/AVF/AVLS, várices parte II, 2023, recomendación 12.1.1",
   "texto": "above the knee >3 cm from the SFJ and >5 cm in length, whether associated with varicose veins or not, we recommend fondaparinux 2.5 mg subcutaneously daily for 45 days"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: cumple localización, distancia y longitud.",
  "No: no previene el tromboembolismo venoso.",
  "No: la guía desaconseja la heparina de bajo peso en este caso.",
  "No: no es el esquema recomendado para esta lesión."
 ]
},
{
 "id": "cir-c152",
 "tipo": "conducta",
 "topic": "Vascular · Várices: trombosis cerca de la unión safenofemoral",
 "difficulty": "dificil",
 "src": "svs_varices23",
 "vignette": "Hombre de 60 años con várices y dolor inguinal. El eco-Doppler muestra trombosis de la safena mayor cuyo extremo está <span class='hy'>a 2 cm de la unión safenofemoral</span>. La vena femoral está libre. ¿Cuál es la conducta?",
 "options": [
  "Fondaparinux 2,5 mg al día por 45 días",
  "Eco-Doppler de control en 7 días sin anticoagular",
  "Ligadura urgente de la unión safenofemoral",
  "Anticoagulación plena por 6 semanas o más"
 ],
 "correct": 3,
 "whyCorrect": "Cuando el trombo está a 3 cm o menos de la unión safenofemoral, se trata con anticoagulación plena por un mínimo de 6 semanas.",
 "pearl": "La distancia a la unión define la dosis: más de 3 cm, dosis profiláctica; 3 cm o menos, dosis plena.",
 "trap": "Tratarla con dosis profiláctica como cualquier trombosis superficial.",
 "cita": [
  {
   "donde": "SVS/AVF/AVLS, várices parte II, 2023, afirmación 12.1.2",
   "texto": "For patients with SVT of the main saphenous trunks ≤3 cm from the SFJ, treatment with full anticoagulation for a minimum of 6 weeks should be continued."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ese esquema aplica a más de 3 cm de la unión.",
  "No: el riesgo de extensión exige anticoagular ya.",
  "No: la conducta recomendada es anticoagular.",
  "Correcta: está a 3 cm o menos de la unión."
 ]
},
{
 "id": "cir-c153",
 "tipo": "conducta",
 "topic": "Vascular · Várices: perforantes incompetentes",
 "difficulty": "avanzada",
 "src": "svs_varices23",
 "vignette": "Mujer de 50 años con várices sintomáticas <span class='hy'>sin edema, cambios en la piel ni úlcera</span> (clase C2). Hay reflujo de la safena mayor y <span class='hy'>dos perforantes incompetentes</span>. Se le hará ablación de la safena. ¿Qué haces con las perforantes?",
 "options": [
  "Ablación en el mismo procedimiento",
  "Ligadura quirúrgica una semana antes",
  "Escleroterapia un mes antes",
  "No tratarlas en este procedimiento"
 ],
 "correct": 3,
 "whyCorrect": "En la clase C2 con reflujo de la safena se recomienda no tratar las perforantes en la misma ablación inicial.",
 "pearl": "Se pueden tratar después si quedan várices residuales o recurrentes causadas por esas perforantes.",
 "trap": "Tratar todo reflujo que muestre el eco-Doppler.",
 "cita": [
  {
   "donde": "SVS/AVF/AVLS, várices parte II, 2023, recomendación 10.1.1",
   "texto": "we recommend against treatment of incompetent perforating veins concomitant with initial ablation of the saphenous veins"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la guía recomienda no hacerlo en C2.",
  "No: no están indicadas antes de tratar la safena.",
  "No: no están indicadas antes de tratar la safena.",
  "Correcta: primero se trata la safena y se reevalúa."
 ]
},
{
 "id": "cir-c154",
 "tipo": "conducta",
 "topic": "Vascular · Várices: várices suprapúbicas",
 "difficulty": "dificil",
 "src": "svs_varices23",
 "vignette": "Mujer de 39 años con várices en la pierna izquierda, <span class='hy'>várices suprapúbicas, edema del muslo y dolor al caminar que cede al elevar la pierna</span>. ¿Qué debes buscar antes de tratar las várices?",
 "options": [
  "Aneurisma de la safena mayor",
  "Obstrucción venosa iliofemoral",
  "Enfermedad arterial periférica",
  "Insuficiencia de la safena menor"
 ],
 "correct": 1,
 "whyCorrect": "Las várices suprapúbicas o de la pared abdominal, el edema del muslo y la claudicación venosa sugieren obstrucción iliofemoral. Se estudia con eco-Doppler u otra imagen.",
 "pearl": "Las várices suprapúbicas funcionan como colaterales que rodean la obstrucción.",
 "trap": "Tratarlas como várices primarias y perder la vía colateral.",
 "cita": [
  {
   "donde": "SVS/AVF/AVLS, várices parte II, 2023, afirmación 1.5.4",
   "texto": "evaluation for iliofemoral venous obstruction with DUS or with other imaging studies should be performed if suprapubic or abdominal wall varicosities are present"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no explica las várices suprapúbicas.",
  "Correcta: colaterales, edema del muslo y claudicación venosa.",
  "No: el dolor arterial empeora al elevar la pierna.",
  "No: no produce edema del muslo ni colaterales suprapúbicas."
 ]
},
{
 "id": "cir-c155",
 "tipo": "conducta",
 "topic": "Vascular · Várices: sangrado agudo",
 "difficulty": "basica",
 "src": "svs_varices23",
 "vignette": "Hombre de 70 años llega con <span class='hy'>sangrado activo de una várice del tobillo</span> tras rascarse. Está hemodinámicamente estable. ¿Cuál es la primera medida?",
 "options": [
  "Torniquete proximal en el muslo",
  "Sutura inmediata de la várice",
  "Elevar la pierna y comprimir el sitio",
  "Vitamina K intravenosa y observación"
 ],
 "correct": 2,
 "whyCorrect": "La elevación de la pierna y la compresión directa, con escleroterapia si se requiere, se intentan antes de suturar. La presión venosa cae al elevar la pierna.",
 "pearl": "Una vez controlado, se busca la incompetencia venosa y se trata para evitar que se repita.",
 "trap": "Suturar o poner un torniquete antes de elevar y comprimir.",
 "cita": [
  {
   "donde": "SVS/AVF/AVLS, várices parte II, 2023, afirmación 13.1",
   "texto": "leg elevation, direct compression, and sclerotherapy should be attempted before suture ligation to control bleeding"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es innecesario y puede aumentar la congestión venosa.",
  "No: se reserva para cuando fallan las medidas iniciales.",
  "Correcta: controla la mayoría de estos sangrados.",
  "No: no trata la causa, que es la presión venosa."
 ]
},
{
 "id": "cir-c156",
 "tipo": "diagnostico",
 "topic": "Cirugía pediátrica · Vómito bilioso en el neonato",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Recién nacido a término de 5 días, antes sano, con <span class='hy'>vómito verde de inicio súbito</span>, irritabilidad y distensión abdominal. ¿Qué diagnóstico debes descartar primero?",
 "options": [
  "Reflujo gastroesofágico",
  "Estenosis hipertrófica del píloro",
  "Vólvulo del intestino medio",
  "Alergia a la proteína de la leche"
 ],
 "correct": 2,
 "whyCorrect": "El vómito bilioso súbito en un recién nacido sano se considera vólvulo por malrotación hasta demostrar lo contrario. El riesgo es la necrosis de todo el intestino medio.",
 "pearl": "El 70 % de los vólvulos por malrotación ocurre en la primera semana de vida.",
 "trap": "Atribuir el vómito verde a reflujo o a la técnica de alimentación.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años",
   "texto": "La aparición súbita de vómitos de aspecto bilioso es el síntoma cardinal, y en este contexto el vólvulo debe ser la principal sospecha diagnóstica hasta que se demuestre lo contrario"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 93",
   "texto": "La mayoría de los vólvulos por malrotación ocurren en el primer mes de vida, con el 70 % de casos en la primera semana de vida"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el vómito no es bilioso.",
  "No: el vómito no es bilioso.",
  "Correcta: es una emergencia quirúrgica.",
  "No: no explica un inicio súbito con vómito verde."
 ]
},
{
 "id": "cir-c157",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Vólvulo con choque",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Neonato de 8 días con vómito bilioso, <span class='hy'>abdomen rígido, sangrado rectal y choque</span>. Sospechas un vólvulo del intestino medio. ¿Qué haces?",
 "options": [
  "Tránsito intestinal con contraste",
  "Tomografía de abdomen contrastada",
  "Enema de reducción guiado por ecografía",
  "Reanimación y cirugía urgente"
 ],
 "correct": 3,
 "whyCorrect": "Con signos de isquemia no se retrasa el tratamiento para obtener imágenes. Se reanima y se lleva a devolvulación quirúrgica.",
 "pearl": "El tránsito intestinal es el estándar en el paciente estable, no en el vólvulo agudo.",
 "trap": "Pedir el estudio de mayor precisión en un paciente inestable.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años",
   "texto": "cuando la presentación es de un vólvulo, la urgencia es la reanimación hídrica y la devolvulación quirúrgica"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 94",
   "texto": "representa el estándar de oro para su diagnóstico pues permite ubicar el ligamento de Treitz; sin embargo, no tiene papel en el escenario de las complicaciones de malrotación"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 90",
   "texto": "en un paciente estable, la primera línea es la reducción radiológica"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no tiene papel en el vólvulo agudo.",
  "No: retrasa la cirugía.",
  "No: es el tratamiento de la invaginación estable.",
  "Correcta: la isquemia avanza con cada hora."
 ]
},
{
 "id": "cir-c158",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Sangrado rectal indoloro",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Niño de 2 años, sano, con <span class='hy'>rectorragia abundante e indolora</span>. Hemoglobina de 7,5 g/dL. El abdomen es blando y no hay fisuras. ¿Qué estudio orienta el diagnóstico más probable?",
 "options": [
  "Gammagrafía con tecnecio 99",
  "Ecografía de abdomen",
  "Tomografía de abdomen contrastada",
  "Videocápsula endoscópica"
 ],
 "correct": 0,
 "whyCorrect": "El cuadro es típico del divertículo de Meckel. El tecnecio 99 se capta en la mucosa gástrica ectópica, que produce ácido y ulcera el intestino vecino.",
 "pearl": "Una gammagrafía negativa no lo descarta: puede no haber mucosa gástrica.",
 "trap": "Atribuir a una fisura o a una colitis un sangrado indoloro que causa anemia.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años",
   "texto": "Utiliza un radio marcador con afinidad por la mucosa gástrica"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 92",
   "texto": "los divertículos que no tienen mucosa gástrica ectópica pueden ser pasados por alto"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 92",
   "texto": "Ecografía de abdomen: en pacientes pediátricos con dolor abdominal es, a menudo, la primera modalidad de imagen realizada, pero requiere de un alto nivel de sospecha para realizar el diagnóstico de un divertículo de Meckel. En una cantidad no apreciable de pacientes puede ser mal diagnosticado como apendicitis aguda"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 92",
   "texto": "Tomografía axial computarizada (TAC): puede ser de ayuda en el diagnóstico de alguna de las complicaciones causadas por el divertículo (invaginación, obstrucción intestinal, inflamación, perforación), pero puede ser poco específica en los pacientes que no se presentan de esta manera"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 92",
   "texto": "se han descrito varios reportes de caso con uso de video cápsula endoscópica para la detección del foco de sangrado con resultados positivos, pero se requiere de mayor experiencia debido a que solo han sido pocos casos los reportados con esta indicación"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: detecta mucosa gástrica ectópica.",
  "No: exige una sospecha muy dirigida y suele confundirlo.",
  "No: es poco específica sin una complicación como la invaginación.",
  "No: para este uso hay pocos casos descritos."
 ]
},
{
 "id": "cir-c159",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Apéndice normal en la cirugía",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Niña de 6 años operada por sospecha de apendicitis. En la laparoscopia el <span class='hy'>apéndice es normal</span>. ¿Qué debes hacer antes de terminar?",
 "options": [
  "Extirpar el apéndice y cerrar",
  "Revisar el íleon distal",
  "Biopsiar un ganglio del mesenterio",
  "Revisar el colon ascendente"
 ],
 "correct": 1,
 "whyCorrect": "Un divertículo de Meckel inflamado simula una apendicitis. Si el apéndice es normal, se revisa el íleon distal para buscarlo.",
 "pearl": "El divertículo se localiza en el borde antimesentérico, a unos 60 cm de la válvula ileocecal.",
 "trap": "Terminar la cirugía sin explicar el dolor.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años",
   "texto": "siempre es mandatorio la búsqueda de un divertículo de Meckel cuando se hace un diagnóstico preoperatorio de apendicitis aguda y no se encuentra patología apendicular"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 91",
   "texto": "localizado en el borde antimesentérico del intestino"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 91",
   "texto": "localizarse a 2 pies de la válvula ileocecal (60 cm)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: deja sin buscar la causa del dolor.",
  "Correcta: allí se encuentra el divertículo de Meckel.",
  "No: la búsqueda obligada es la del divertículo.",
  "No: el divertículo está en el íleon y no en el colon."
 ]
},
{
 "id": "cir-c160",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Analgesia antes del cirujano",
 "difficulty": "basica",
 "src": "udea_cir25",
 "vignette": "Niño de 4 años con dolor intenso en fosa ilíaca derecha y sospecha de apendicitis. <span class='hy'>El cirujano llega en 2 horas</span>. ¿Qué haces con la analgesia?",
 "options": [
  "Iniciar morfina intravenosa ahora",
  "Iniciar tramadol intravenoso ahora",
  "Esperar y que la indique el cirujano",
  "Darla si la ecografía es negativa"
 ],
 "correct": 0,
 "whyCorrect": "La analgesia no enmascara los signos ni causa errores diagnósticos, así que no se aplaza. En el dolor intenso se usa un opioide como la morfina.",
 "pearl": "También se suspende la vía oral y se inician líquidos.",
 "trap": "Dejar al niño con dolor para «no tapar el cuadro».",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años",
   "texto": "la analgesia no enmascara los síntomas y que no lleva a fallas en el diagnóstico"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 87",
   "texto": "La analgesia es un pilar fundamental en el manejo preoperatorio y no se debería postergar su inicio esperando la valoración por cirujano"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 84",
   "texto": "Tramadol (no usar en <10 años)"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 87",
   "texto": "se debe suspender la vía oral como anticipo a una intervención quirúrgica, por lo que es crucial iniciar líquidos de mantenimiento"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 87",
   "texto": "siendo muy frecuente el uso de acetaminofén, AINES y morfina intravenosos"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: alivia sin enmascarar el diagnóstico.",
  "No: el tramadol no se usa antes de los 10 años.",
  "No: la analgesia no se debe aplazar hasta esa valoración.",
  "No: el inicio no depende del resultado de la imagen."
 ]
},
{
 "id": "cir-c161",
 "tipo": "datos",
 "topic": "Cirugía pediátrica · Apendicitis en el menor de 3 años",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Un lactante de 18 meses tiene apendicitis perforada con peritonitis generalizada. ¿Qué característica anatómica explica que a esa edad <span class='hy'>la infección no quede contenida</span>?",
 "options": [
  "Base apendicular ancha, en embudo",
  "Hiperplasia del tejido linfoide",
  "Apéndice de luz larga y delgada",
  "Epiplón poco desarrollado"
 ],
 "correct": 3,
 "whyCorrect": "En los niños pequeños el epiplón es inmaduro y no puede contener el material purulento. Por eso es más frecuente la peritonitis generalizada que el plastrón.",
 "pearl": "La presentación atípica retrasa el diagnóstico y aumenta la perforación.",
 "trap": "Esperar un plastrón palpable como en el niño mayor.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años",
   "texto": "en niños pequeños el epiplón no está bien desarrollado, y es incapaz de contener el material purulento"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 84",
   "texto": "La luz apendicular es larga y delgada, con forma de tubo, menos en lactantes, donde tiene forma de embudo (con una base amplia), razón principal por la que es poco frecuente la apendicitis"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 85",
   "texto": "agrandamiento del tejido linfático (hiperplasia linfoide)"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Abdomen agudo del menor de 5 años, p. 84",
   "texto": "El riesgo de perforación incrementa con retrasos en el diagnóstico"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: esa forma hace menos frecuente la apendicitis.",
  "No: es una causa de obstrucción de la luz.",
  "No: en el lactante el apéndice tiene forma de embudo.",
  "Correcta: no logra contener el material purulento."
 ]
},
{
 "id": "cir-c162",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Hernia umbilical",
 "difficulty": "basica",
 "src": "udea_cir25",
 "vignette": "Niña de 2 años, sana, con hernia umbilical <span class='hy'>reducible de 0,8 cm</span>, sin dolor. El defecto se ha reducido con el tiempo. ¿Qué indicas?",
 "options": [
  "Reparación electiva en este mes",
  "Reparación al cumplir los 3 años",
  "Observar hasta los 5 años",
  "Ecografía cada 3 meses"
 ],
 "correct": 2,
 "whyCorrect": "La mayoría de los defectos se cierra de forma espontánea antes de los 4 años. Si es asintomática, no se opera antes de los 5 años.",
 "pearl": "Se opera antes si se complica, si hay una condición predisponente o si es grande y no disminuye a los 2 años.",
 "trap": "Aplicar la regla de la hernia inguinal, que se opera al diagnóstico.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría",
   "texto": "Si el niño está asintomático y no presenta signos de complicaciones, no se recomienda realizar manejo quirúrgico antes de los 5 años"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 115",
   "texto": "mayoría de los defectos (hasta un 90 %) se cierran antes de los 4 años"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 115",
   "texto": "la intervención quirúrgica está indicada antes de esta edad en casos de hernia umbilical asociada a síndromes genéticos o condiciones predisponentes (como hipotiroidismo), o en hernias de gran tamaño cuyo defecto no disminuye a los 2 años de vida"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 120",
   "texto": "es crucial mantener una vigilancia clínica adecuada"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es probable el cierre espontáneo.",
  "No: sin complicaciones no se opera antes de los 5 años.",
  "Correcta: es probable que cierre sola.",
  "No: el seguimiento es clínico."
 ]
},
{
 "id": "cir-c163",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Hernia epigástrica",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Niño de 3 años con una masa pequeña y reducible en la línea media, <span class='hy'>entre el ombligo y el apéndice xifoides</span>. Duele a la palpación. ¿Cuál es la conducta?",
 "options": [
  "Observar hasta los 5 años",
  "Programar la reparación",
  "Operar de urgencia esa misma noche",
  "Reevaluar en un año con ecografía"
 ],
 "correct": 1,
 "whyCorrect": "Es una hernia epigástrica. A diferencia de la umbilical, no se resuelve sola, y la corrección se programa al confirmar el diagnóstico.",
 "pearl": "Casi dos tercios de las hernias epigástricas son asintomáticas y reducibles.",
 "trap": "Tratarla como una hernia umbilical.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría",
   "texto": "A diferencia de las hernias umbilicales, las hernias epigástricas no se resuelven espontáneamente"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 114",
   "texto": "Casi dos tercios de las hernias epigástricas son asintomáticas y reducibles"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 115",
   "texto": "por lo que se recomienda programar su corrección quirúrgica de manera electiva una vez se confirme el diagnóstico"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 115",
   "texto": "no se recomienda realizar manejo quirúrgico antes de los 5 años"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es la conducta en la hernia umbilical.",
  "Correcta: no cierra de forma espontánea.",
  "No: es reducible; la corrección se programa de forma electiva.",
  "No: al confirmar el diagnóstico se programa la cirugía."
 ]
},
{
 "id": "cir-c164",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Hidrocele persistente",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Niño de <span class='hy'>3 años</span> con aumento del escroto derecho que transilumina, crece durante el día y disminuye al dormir. ¿Qué indicas?",
 "options": [
  "Punción y aspiración",
  "Observar hasta los 5 años",
  "Corticoide tópico",
  "Remitir para cirugía"
 ],
 "correct": 3,
 "whyCorrect": "El cambio de tamaño durante el día indica un hidrocele comunicante. Si persiste después del primer año, se corrige con la ligadura del conducto peritoneovaginal.",
 "pearl": "Antes del año se observa, porque suele resolverse.",
 "trap": "Seguir esperando porque parece benigno: después del primer año está indicada la cirugía.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría",
   "texto": "Si no se resuelven después del primer año, lo más probable es que se trate de un hidrocele comunicante, en cuyo caso está indicada la corrección quirúrgica"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 117",
   "texto": "Los hidroceles en niños se manejan de forma expectante hasta el primer año de vida, ya que suelen resolverse espontáneamente y son comunes al nacer"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 117",
   "texto": "El hidrocele comunicante varía de tamaño a lo largo del día, con un aumento de volumen durante la actividad diurna y en posición de bipedestación"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la corrección es ligar el conducto peritoneovaginal.",
  "No: ya pasó la edad de cierre esperado.",
  "No: se usa en la fimosis.",
  "Correcta: persiste después del año."
 ]
},
{
 "id": "cir-c165",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Fimosis fisiológica",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Niño de 2 años cuyo prepucio no se retrae. El <span class='hy'>orificio es flexible y sin cicatriz</span>. Orina bien y no ha tenido infecciones. ¿Qué le indicas a la madre?",
 "options": [
  "Higiene y esperar su evolución",
  "Retraer un poco en cada baño",
  "Circuncisión electiva",
  "Dilatación en consulta"
 ],
 "correct": 0,
 "whyCorrect": "Es una fimosis fisiológica. Forzar el prepucio puede causar cicatrices, fimosis patológica o parafimosis.",
 "pearl": "Antes de pensar en cirugía se puede usar un corticoide tópico durante 6 a 8 semanas.",
 "trap": "Recomendar ejercicios de retracción a esta edad.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría",
   "texto": "no se debe retraer el prepucio antes de los 3 años de vida"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 119",
   "texto": "fimosis fisiológica se caracteriza por un orificio prepucial flexible y sin cicatrices"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 119",
   "texto": "puede considerarse un tratamiento médico conservador utilizando corticosteroides tópicos (en concentraciones de 0,05-0,1 %), aplicados directamente en la salida del prepucio dos veces al día durante un ciclo de 6 a 8 semanas, lo que ha demostrado una tasa de éxito superior al 80 %"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 119",
   "texto": "Las indicaciones para realizar la circuncisión antes de los 4 años incluyen infecciones urinarias recurrentes en ausencia de anomalías del tracto urinario, parafimosis o balanitis a repetición"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: se resuelve con el crecimiento.",
  "No: puede causar cicatrices.",
  "No: no tiene una indicación.",
  "No: forzar el prepucio puede causar cicatrices."
 ]
},
{
 "id": "cir-c166",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Criptorquidia con hipospadias",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Recién nacido con testículo izquierdo no palpable e <span class='hy'>hipospadias proximal</span>. ¿Qué debes hacer además de remitir a cirugía pediátrica?",
 "options": [
  "Esperar el descenso hasta los 6 meses",
  "Estudio endocrino y genético",
  "Resonancia de abdomen",
  "Gonadotropina coriónica"
 ],
 "correct": 1,
 "whyCorrect": "La criptorquidia con hipospadias, o la ausencia bilateral de testículos palpables, sugiere una alteración de la diferenciación sexual. Requiere estudio endocrino y genético.",
 "pearl": "Para el testículo no palpable, ninguna técnica de imagen ha superado a la laparoscopia.",
 "trap": "Tratarlos como dos malformaciones aisladas.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría",
   "texto": "criptorquidia unilateral asociada con hipospadias sugiere una alteración en la diferenciación sexual y requiere estudios endocrinos y genéticos adicionales"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Calendario quirúrgico en pediatría, p. 118",
   "texto": "Hasta el momento, ninguna técnica de imagen para testículos no palpables ha demostrado ser superior a la laparoscopia"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: retrasa un diagnóstico importante.",
  "Correcta: busca una alteración de la diferenciación sexual.",
  "No: no es el estudio prioritario.",
  "No: no reemplaza el estudio de la diferenciación sexual."
 ]
},
{
 "id": "cir-c167",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Pila de botón en el esófago",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Niño de 2 años con sialorrea. Falta la pila de un juguete y la radiografía muestra un <span class='hy'>disco metálico en el esófago medio</span>. La ingesta fue hace 1 hora. ¿Qué haces?",
 "options": [
  "Broncoscopia urgente",
  "Endoscopia en las próximas 24 horas",
  "Radiografía de control en 6 horas",
  "Endoscopia urgente"
 ],
 "correct": 3,
 "whyCorrect": "Una pila de botón en el esófago exige intervención urgente: puede causar necrosis, perforación y fístulas.",
 "pearl": "Las complicaciones incluyen perforación, estenosis y fístula traqueoesofágica.",
 "trap": "Confundirla con una moneda y esperar su paso.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría",
   "texto": "Intervención urgente Obstrucción esofágica Pila de botón en esófago"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría, p. 130",
   "texto": "Aquellas pilas que se encuentren más allá del esófago y el paciente se encuentre asintomático: puede darse de alta, con observación en casa y control radiológico"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría, p. 131",
   "texto": "Complicaciones de la ingesta de pilas de botón: • Fístulas traqueoesofágicas. • Perforación y estenosis esofágica"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría, p. 130",
   "texto": "necrosis licuefactiva por fuga de solución alcalina"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la pila está en el esófago, no en la vía aérea.",
  "No: una pila en el esófago no admite espera.",
  "No: la situación exige intervenir de inmediato.",
  "Correcta: evita la necrosis del esófago."
 ]
},
{
 "id": "cir-c168",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Ingesta de imanes",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Niña de 5 años que se tragó <span class='hy'>dos imanes de alta potencia</span> hace 2 horas. Está asintomática. La radiografía los muestra en el estómago. ¿Qué haces?",
 "options": [
  "Extracción endoscópica urgente",
  "Observar mientras siga asintomática",
  "Laxante y radiografía en 48 horas",
  "Laparotomía exploratoria urgente"
 ],
 "correct": 0,
 "whyCorrect": "Dos imanes pueden atraerse a través de las paredes intestinales y causar necrosis, perforación y fístulas. En el esófago o el estómago se extraen de inmediato.",
 "pearl": "Un imán junto con un objeto metálico tiene el mismo riesgo.",
 "trap": "Aplicar la conducta expectante de las monedas.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría",
   "texto": "Los imanes en esófago o estómago requieren de extracción inmediata"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría, p. 131",
   "texto": "La atracción de sus polos puede generar tracción y atrapamiento de las paredes intestinales, que puede generar necrosis por presión, obstrucciones, ulceración, perforación y formación de fístulas"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría, p. 129",
   "texto": "1 imán con 1 objeto metálico"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría, p. 129",
   "texto": "Objetos como baterías, imanes o elementos afilados pueden requerir extracción incluso si no hay síntomas, para evitar complicaciones"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: evita que pasen al intestino.",
  "No: dos imanes se extraen aunque no den síntomas.",
  "No: aplaza una extracción que debe ser inmediata.",
  "No: en el estómago la extracción es endoscópica."
 ]
},
{
 "id": "cir-c169",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Aspiración con radiografía normal",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Niño de 2 años que <span class='hy'>se atragantó con maní</span> hace un día. Tiene tos y sibilancias solo en el hemitórax derecho. La radiografía de tórax es normal. ¿Qué sigue?",
 "options": [
  "Salbutamol y control en una semana",
  "Antibiótico por neumonía",
  "Broncoscopia",
  "Radiografía en espiración y control en 48 horas"
 ],
 "correct": 2,
 "whyCorrect": "La mayoría de los cuerpos extraños aspirados son radiolúcidos. Una radiografía normal no los descarta cuando hay atragantamiento y hallazgos unilaterales.",
 "pearl": "El período sin síntomas tras el atragantamiento no indica resolución.",
 "trap": "Descartar la aspiración por una radiografía normal.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría",
   "texto": "Las radiografías de tórax normales no son suficientes para descartar ACE"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría, p. 125",
   "texto": "la mayoría de los cuerpos extraños son radiolúcidos"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría, p. 124",
   "texto": "puede ir seguido de un periodo sin síntomas, lo cual no debe confundirse con una resolución, ya que podría retrasar el diagnóstico"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Ingesta de cuerpo extraño en pediatría, p. 125",
   "texto": "El árbol traqueobronquial debe ser examinado en todos los casos con sospecha moderada o alta de ACE mediante broncoscopia"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: las sibilancias son focales y hay atragantamiento.",
  "No: no hay datos de infección.",
  "Correcta: confirma y permite extraerlo.",
  "No: aplaza la extracción con una sospecha alta."
 ]
},
{
 "id": "cir-c170",
 "tipo": "conducta",
 "topic": "Infecciones · Sitio operatorio: duración de la profilaxis",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Mujer de 50 años a quien se le hizo una colecistectomía electiva. Recibió cefazolina antes de la incisión y la cirugía no tuvo complicaciones. ¿Cuándo debe terminar la <span class='hy'>profilaxis antibiótica</span>?",
 "options": [
  "A las 24 horas de la cirugía",
  "Al terminar la cirugía",
  "A las 48 horas, con la herida limpia",
  "Al dar el alta hospitalaria"
 ],
 "correct": 1,
 "whyCorrect": "La profilaxis no se debe prolongar después de terminar la cirugía: es una recomendación fuerte de la OMS.",
 "pearl": "La profilaxis va 30 a 60 minutos antes de la incisión; con vancomicina, dentro de las 2 horas previas.",
 "trap": "Dar «un día más» por seguridad.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, ¿Qué hay de nuevo en infección de sitio operatorio?",
   "texto": "No se debe prolongar la proﬁlaxis antibiótica luego de ﬁnalizado el acto quirúrgico"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, ¿Qué hay de nuevo en infección de sitio operatorio?, p. 76",
   "texto": "Administrar antibiótico proﬁláctico dentro de las 2 horas anteriores a la incisión quirúrgica en el caso de vancomicina y en los demás casos con 60 a 30 minutos antes es suﬁciente"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: prolongarla no agrega beneficio.",
  "Correcta: no hay beneficio en prolongarla.",
  "No: prolongarla no agrega beneficio.",
  "No: la profilaxis termina con la cirugía."
 ]
},
{
 "id": "cir-c171",
 "tipo": "conducta",
 "topic": "Infecciones · Sitio operatorio: manejo del vello",
 "difficulty": "basica",
 "src": "udea_cir25",
 "vignette": "Vas a operar a un hombre por hernia inguinal y el <span class='hy'>vello interfiere con el campo</span>. ¿Cómo lo retiras?",
 "options": [
  "Cuchilla la noche anterior",
  "Cuchilla en el quirófano",
  "Crema depilatoria una semana antes",
  "Máquina eléctrica"
 ],
 "correct": 3,
 "whyCorrect": "Se prefiere no retirar el vello. Si es necesario, se usa máquina eléctrica y no cuchilla.",
 "pearl": "La piel se prepara con clorhexidina en base alcohólica.",
 "trap": "Rasurar de rutina la noche anterior.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, ¿Qué hay de nuevo en infección de sitio operatorio?",
   "texto": "De realizarse, se debe hacer con máquina eléctrica (clipper) y nunca rasurado con cuchilla"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, ¿Qué hay de nuevo en infección de sitio operatorio?, p. 76",
   "texto": "El lavado de la piel en el sitio de la incisión se debe hacer con soluciones antisépicas de gluconato de clorhexidina con base alcohólica"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: se recomienda no rasurar con cuchilla.",
  "No: el problema es la cuchilla y no el momento.",
  "No: la recomendación es la máquina eléctrica.",
  "Correcta: es la forma recomendada si hay que retirar el vello."
 ]
},
{
 "id": "cir-c172",
 "tipo": "datos",
 "topic": "Infecciones · Sitio operatorio: plazo con prótesis",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Hombre de 60 años con hernioplastia con <span class='hy'>malla hace 70 días</span>. Presenta un absceso profundo en contacto con la malla. ¿Cómo lo clasificas según el tiempo?",
 "options": [
  "Infección del sitio operatorio",
  "Infección no relacionada con la cirugía",
  "Infección adquirida en la comunidad",
  "Reacción a cuerpo extraño"
 ],
 "correct": 0,
 "whyCorrect": "El plazo de vigilancia es de 30 días después de la cirugía, pero se extiende a 90 días si se implantó material protésico.",
 "pearl": "La malla cuenta como material protésico.",
 "trap": "Aplicar el límite de 30 días a todas las cirugías.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, ¿Qué hay de nuevo en infección de sitio operatorio?",
   "texto": "dentro de los primeros 30 días después de la cirugía o 90 días en caso de implantación de material protésico"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, ¿Qué hay de nuevo en infección de sitio operatorio?, p. 75",
   "texto": "salvamento del material protésico como, por ejemplo, las mallas de polipropileno"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: está dentro de los 90 días.",
  "No: con prótesis el plazo es mayor.",
  "No: compromete el sitio operado.",
  "No: un absceso indica infección."
 ]
},
{
 "id": "cir-c173",
 "tipo": "datos",
 "topic": "Infecciones · Sitio operatorio: clase de herida",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Hombre de 66 años operado por diverticulitis perforada con <span class='hy'>peritonitis</span>. ¿Cómo clasificas la herida quirúrgica?",
 "options": [
  "Limpia",
  "Limpia-contaminada",
  "Contaminada",
  "Sucia-infectada"
 ],
 "correct": 3,
 "whyCorrect": "Una víscera perforada con infección establecida corresponde a una herida sucia-infectada.",
 "pearl": "La inflamación aguda no purulenta corresponde a una herida contaminada.",
 "trap": "Llamar contaminada a toda herida con contenido intestinal.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, ¿Qué hay de nuevo en infección de sitio operatorio?",
   "texto": "Heridas con tejido desvitalizado retenido y aquellas que involucran una infección clínica existente o vísceras perforadas"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, ¿Qué hay de nuevo en infección de sitio operatorio?, p. 72",
   "texto": "derrame macroscópico del tracto gastrointestinal, y las incisiones en las que se encuentra inﬂamación aguda no purulenta se incluyen en esta categoría"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: hay infección y se ingresó al tracto digestivo.",
  "No: exige un ingreso controlado y sin infección.",
  "No: no incluye la infección establecida.",
  "Correcta: hay perforación e infección."
 ]
},
{
 "id": "cir-c174",
 "tipo": "diagnostico",
 "topic": "Tórax · Nódulo pulmonar: calcificación en palomitas de maíz",
 "difficulty": "basica",
 "src": "udea_cir25",
 "vignette": "Hombre de 48 años con un nódulo de 14 mm, de bordes lisos, con <span class='hy'>grasa y calcificación en palomitas de maíz</span>. ¿Cuál es el diagnóstico?",
 "options": [
  "Adenocarcinoma",
  "Hamartoma",
  "Metástasis",
  "Tumor carcinoide"
 ],
 "correct": 1,
 "whyCorrect": "La calcificación en palomitas de maíz es propia del hamartoma, y la grasa apoya que es benigno.",
 "pearl": "La calcificación puntiforme o excéntrica sugiere malignidad.",
 "trap": "Creer que toda calcificación indica benignidad.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Nódulo pulmonar solitario: Enfoque diagnóstico",
   "texto": "calcificación en palomitas de maíz, que es patognomónica de los hamartomas"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Nódulo pulmonar solitario: Enfoque diagnóstico, p. 61",
   "texto": "La presencia de grasa es un signo de benignidad"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Nódulo pulmonar solitario: Enfoque diagnóstico, p. 61",
   "texto": "Los nódulos malignos pueden mostrar patrones de calcificación puntiformes y excéntricos"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: suele tener bordes irregulares y la grasa apunta a benignidad.",
  "Correcta: tiene el patrón característico.",
  "No: la grasa apunta a benignidad.",
  "No: la calcificación en palomitas es propia del hamartoma."
 ]
},
{
 "id": "cir-c175",
 "tipo": "datos",
 "topic": "Tórax · Nódulo pulmonar: consistencia y riesgo",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Se comparan cuatro nódulos pulmonares de tamaño similar en la tomografía. ¿Cuál <span class='hy'>consistencia</span> se asocia con mayor riesgo de malignidad?",
 "options": [
  "Sólido",
  "Vidrio esmerilado puro",
  "Parcialmente sólido",
  "Sólido con calcificación central"
 ],
 "correct": 2,
 "whyCorrect": "El nódulo parcialmente sólido tiene un riesgo de malignidad cercano al 50 %, mayor que el del vidrio esmerilado puro y el del sólido.",
 "pearl": "Las lesiones mayores de 3 cm se consideran malignas hasta que se demuestre lo contrario.",
 "trap": "Suponer que el nódulo sólido es siempre el más peligroso.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Nódulo pulmonar solitario: Enfoque diagnóstico, p. 61",
   "texto": "las lesiones >3 cm, deben considerarse malignas hasta que se demuestre lo contrario"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Nódulo pulmonar solitario: Enfoque diagnóstico, p. 60",
   "texto": "Los nódulos parcialmente sólidos tienen un mayor riesgo de malignidad en comparación con los nódulos sólidos"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Nódulo pulmonar solitario: Enfoque diagnóstico, p. 61",
   "texto": "entre los nódulos subsólidos, los parcialmente sólidos, tienen un riesgo de malignidad del 50 %, mientras que los de vidrio esmerilado puros representan menor riesgo de malignidad, un 15 %"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: su riesgo es menor.",
  "No: su riesgo es cercano al 15 %.",
  "Correcta: es el de mayor riesgo.",
  "No: la calcificación central sugiere benignidad."
 ]
},
{
 "id": "cir-c176",
 "tipo": "conducta",
 "topic": "Tórax · Nódulo pulmonar: probabilidad alta",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Hombre de 68 años, fumador de 50 paquetes-año, con buena función pulmonar. Tiene un nódulo sólido de <span class='hy'>22 mm, espiculado, en el lóbulo superior derecho</span>, sin adenopatías ni metástasis. La probabilidad de malignidad es mayor de 65 %. ¿Qué opción es adecuada?",
 "options": [
  "Tomografía de control en 3 meses",
  "Tomografía de control en 12 meses",
  "Radioterapia estereotáctica",
  "Cirugía diagnóstica y terapéutica"
 ],
 "correct": 3,
 "whyCorrect": "Con probabilidad alta de malignidad y paciente operable se puede optar por cirugía, que confirma el diagnóstico y trata la lesión. La fuente plantea la cirugía después de la biopsia.",
 "pearl": "En un nódulo sólido mayor de 8 mm, el control por tomografía es la vía cuando la probabilidad es baja.",
 "trap": "Vigilar un nódulo con alta sospecha.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Nódulo pulmonar solitario: Enfoque diagnóstico, p. 63",
   "texto": "En aquellos con PM alta se puede optar por cirugía diagnóstica y terapéutica previo toma de biopsia"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Nódulo pulmonar solitario: Enfoque diagnóstico, p. 63",
   "texto": "En los NPS sólidos >8 mm con baja PM se debe realizar una TC simple a los 3 - 6 meses, 9 - 12 meses y a los 24 meses"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es para la probabilidad baja.",
  "No: retrasa el tratamiento.",
  "No: es operable y puede ir a cirugía.",
  "Correcta: es operable y tiene probabilidad alta."
 ]
},
{
 "id": "cir-c177",
 "tipo": "datos",
 "topic": "Tórax · Toracostomía: sitio de disección",
 "difficulty": "basica",
 "src": "udea_cir25",
 "vignette": "Al colocar un tubo de tórax, ¿por dónde debe entrar la pinza a la pleura para <span class='hy'>no lesionar el paquete intercostal</span>?",
 "options": [
  "Borde inferior de la costilla superior",
  "Borde superior de la costilla inferior",
  "Punto medio del espacio intercostal",
  "Sobre el cartílago, junto al esternón"
 ],
 "correct": 1,
 "whyCorrect": "El paquete vasculonervioso va por el borde inferior de cada costilla. Se ingresa sobre el borde superior de la costilla inferior.",
 "pearl": "El triángulo de seguridad se trabaja usualmente a la altura del quinto arco intercostal.",
 "trap": "Confundir los bordes y lesionar la arteria intercostal.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Toracostomía cerrada, Estado del Arte",
   "texto": "reborde superior de la costilla inferior para evitar lesionar el paquete vasculonervioso intercostal"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Toracostomía cerrada, Estado del Arte, p. 186",
   "texto": "Se localiza el triángulo de seguridad del tórax, el cual está delimitado por borde posterior del pectoral mayor, borde anterior del dorsal ancho, la base de la axila y el reborde del arco costal donde se trabajará, usualmente a nivel del quinto arco intercostal"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: por allí pasa el paquete.",
  "Correcta: evita el paquete.",
  "No: el trayecto va sobre el borde superior de la costilla inferior.",
  "No: el ingreso es por el triángulo de seguridad."
 ]
},
{
 "id": "cir-c178",
 "tipo": "conducta",
 "topic": "Tórax · Toracostomía: tubo desalojado",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Hombre con tubo de tórax por neumotórax. Al día siguiente el tubo está <span class='hy'>parcialmente salido</span>, con un orificio fuera de la piel. El neumotórax persiste. ¿Qué haces?",
 "options": [
  "Reintroducirlo con técnica estéril",
  "Fijarlo donde está y aumentar la succión",
  "Retirarlo y observar con radiografía",
  "Retirarlo y colocar uno nuevo"
 ],
 "correct": 3,
 "whyCorrect": "Un tubo desalojado no se reintroduce por el riesgo de infección. Se retira y se coloca otro si aún se necesita.",
 "pearl": "Un enfisema subcutáneo extenso o la falta de drenaje obligan a revisar la posición.",
 "trap": "Empujar el tubo para «salvarlo».",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Toracostomía cerrada, Estado del Arte",
   "texto": "Todos los tubos desalojados, se deben retirar, no reintroducir por el riesgo de complicaciones infecciosas"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Toracostomía cerrada, Estado del Arte, p. 197",
   "texto": "Se debe sospechar cuando no hay drenaje adecuado del tubo o hay enfisema subcutáneo extenso"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Toracostomía cerrada, Estado del Arte, p. 196",
   "texto": "no se recomienda el uso rutinario de succión negativa externa"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: lleva riesgo de infección.",
  "No: no corrige la posición y la succión rutinaria no se recomienda.",
  "No: el neumotórax persiste y necesita drenaje.",
  "Correcta: evita la infección y drena la pleura."
 ]
},
{
 "id": "cir-c179",
 "tipo": "conducta",
 "topic": "Tórax · Toracostomía: control tras el retiro",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Mujer de 28 años a quien le retiraron el tubo de tórax hace 4 horas, con maniobra de Valsalva. Está <span class='hy'>asintomática y satura 97 %</span>. ¿Qué indicas?",
 "options": [
  "Radiografía a las 6 horas del retiro",
  "Oxígeno suplementario por 24 horas",
  "Observar y estudiar según síntomas",
  "Ecografía pleural antes del alta"
 ],
 "correct": 2,
 "whyCorrect": "La radiografía de rutina después del retiro no cambia la conducta ni los desenlaces. Se pide solo si aparecen síntomas.",
 "pearl": "El retiro se puede hacer en inspiración o en espiración, con Valsalva.",
 "trap": "Pedir imágenes por costumbre.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Toracostomía cerrada, Estado del Arte",
   "texto": "Se recomienda entonces no realizar radiografías de control rutinarias y solo en caso de presentar síntomas"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Toracostomía cerrada, Estado del Arte, p. 197",
   "texto": "no es crucial definir el retiro en una fase específica del ciclo respiratorio, siempre y cuando se realice con maniobra de Valsalva"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Toracostomía cerrada, Estado del Arte, p. 197",
   "texto": "no sólo no tiene impacto en la conducta a seguir ni en los desenlaces del paciente"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: sin síntomas no cambia la conducta.",
  "No: satura bien y está asintomática.",
  "Correcta: la imagen se reserva para quien tiene síntomas.",
  "No: sin síntomas no se pide imagen de control."
 ]
},
{
 "id": "cir-c180",
 "tipo": "diagnostico",
 "topic": "Esófago · Tríada de Borchardt",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Mujer de 78 años con hernia hiatal gigante. Tiene dolor epigástrico súbito, <span class='hy'>arcadas sin vómito, y no es posible pasar la sonda nasogástrica</span>. ¿Qué complicación sospechas?",
 "options": [
  "Vólvulo gástrico agudo",
  "Perforación esofágica",
  "Pancreatitis aguda",
  "Infarto de miocardio inferior"
 ],
 "correct": 0,
 "whyCorrect": "Dolor epigástrico, arcadas no productivas e imposibilidad de pasar la sonda forman la tríada de Borchardt, propia del vólvulo gástrico agudo.",
 "pearl": "Puede causar necrosis y perforación, por lo que es una urgencia.",
 "trap": "Atribuir los síntomas al reflujo ya conocido.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Hernia hiatal",
   "texto": "imposibilidad para el paso de sonda nasogástrica) en pacientes con vólvulo gástrico agudo"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Hernia hiatal, p. 158",
   "texto": "puede generar igualmente complicaciones mecánicas secundarias, obstrucción, necrosis y perforación gástrica"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: tiene la tríada completa.",
  "No: suele seguir a vómito o instrumentación.",
  "No: no impide el paso de la sonda.",
  "No: no explica que la sonda no pase."
 ]
},
{
 "id": "cir-c181",
 "tipo": "diagnostico",
 "topic": "Esófago · Hernia hiatal y anemia",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Mujer de 72 años con anemia ferropénica. La colonoscopia es normal. La endoscopia muestra una hernia hiatal gigante con <span class='hy'>erosiones lineales en el pliegue gástrico, a la altura del diafragma</span>. ¿Qué explica la anemia?",
 "options": [
  "Lesión de Dieulafoy",
  "Várices gástricas",
  "Gastritis atrófica",
  "Úlceras de Cameron"
 ],
 "correct": 3,
 "whyCorrect": "Las úlceras de Cameron causan un sangrado lento y progresivo que, en hernias gigantes, puede manifestarse solo como anemia.",
 "pearl": "En una hernia gigante, la anemia crónica puede ser el único hallazgo.",
 "trap": "Considerar la hernia un hallazgo sin relación con la anemia.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Hernia hiatal",
   "texto": "sangrado endoluminal lento y progresivo generado por úlceras de Cameron"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Hernia hiatal, p. 157",
   "texto": "especialmente en hernias gigantes, el único hallazgo de presentación es la anemia crónica"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no explica unas erosiones lineales a esa altura.",
  "No: no son erosiones lineales.",
  "No: no se localiza a la altura del diafragma.",
  "Correcta: son típicas de la hernia grande."
 ]
},
{
 "id": "cir-c182",
 "tipo": "conducta",
 "topic": "Esófago · Hernia hiatal por deslizamiento",
 "difficulty": "basica",
 "src": "udea_cir25",
 "vignette": "Hombre de 55 años a quien se le hizo una endoscopia de tamizaje. Tiene una <span class='hy'>hernia hiatal tipo I de 2 cm</span>. No tiene síntomas ni esofagitis. ¿Qué indicas?",
 "options": [
  "Funduplicatura laparoscópica",
  "Vigilancia clínica",
  "Inhibidor de bomba de protones",
  "Reparación con malla"
 ],
 "correct": 1,
 "whyCorrect": "La hernia tipo I asintomática no requiere cirugía. La indicación quirúrgica depende del reflujo y de su respuesta al tratamiento.",
 "pearl": "Las tipo II a IV sintomáticas sí tienen indicación de reparación.",
 "trap": "Operar por el hallazgo endoscópico.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Hernia hiatal",
   "texto": "cuando son asintomáticas no requieren tratamiento quirúrgico"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Hernia hiatal, p. 159",
   "texto": "Para todos los pacientes sintomáticos que no tengan una contraindicación mayor a la anestesia general y/o múltiples factores de riesgo para recurrencia, está recomendada la reparación quirúrgica"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Hernia hiatal, p. 158",
   "texto": "La indicación de manejo quirúrgico estará estrechamente relacionada con la ERGE y su sintomatología"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no tiene reflujo que tratar.",
  "Correcta: es asintomática.",
  "No: no tiene síntomas ni esofagitis que tratar.",
  "No: no tiene indicación."
 ]
},
{
 "id": "cir-c183",
 "tipo": "conducta",
 "topic": "Esófago · Perforación durante una endoscopia",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Durante una dilatación endoscópica se ve una <span class='hy'>perforación de 8 mm en el esófago distal</span>. El paciente está estable y la contaminación es mínima. ¿Qué haces?",
 "options": [
  "Cierre con clips en el mismo procedimiento",
  "Esofagectomía de urgencia",
  "Terminar y pedir esofagograma en 24 horas",
  "Exclusión esofágica con esofagostomía"
 ],
 "correct": 0,
 "whyCorrect": "Las lesiones que se advierten durante la endoscopia se tratan por esa vía. Los clips son el método estándar en las perforaciones menores de 2 cm.",
 "pearl": "Se agregan antibiótico de amplio espectro, ayuno e inhibidor de bomba.",
 "trap": "Retrasar el cierre: la mortalidad se duplica después de 24 horas.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Perforación esofágica",
   "texto": "los clips endoscópicos son el método estándar para perforaciones pequeñas (<2 cm)"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Perforación esofágica, p. 266",
   "texto": "se duplica con retrasos de 24 horas"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Perforación esofágica, p. 268",
   "texto": "Antibioticoterapia intravenosa de amplio espectro (aerobios y anaerobios)"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Perforación esofágica, p. 268",
   "texto": "Inhibidor de bomba de protones"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Perforación esofágica, p. 268",
   "texto": "Monitorización hemodinámica, reanimación volumétrica. • Nada vía oral"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: cierra la lesión sin retraso.",
  "No: se reserva para lesiones extensas o esófago enfermo.",
  "No: retrasa el tratamiento.",
  "No: se reserva para casos graves."
 ]
},
{
 "id": "cir-c184",
 "tipo": "datos",
 "topic": "Esófago · Causa más frecuente de perforación",
 "difficulty": "basica",
 "src": "udea_cir25",
 "vignette": "¿Cuál es la <span class='hy'>causa más frecuente</span> de perforación del esófago?",
 "options": [
  "Vómito intenso o repetido",
  "Trauma penetrante",
  "Ingesta de cuerpo extraño",
  "Procedimiento endoscópico"
 ],
 "correct": 3,
 "whyCorrect": "La mayoría son iatrogénicas, sobre todo por endoscopia terapéutica, como las dilataciones. La ruptura espontánea explica cerca del 15 %.",
 "pearl": "En las iatrogénicas, las partes más afectadas son la hipofaringe y el esófago distal.",
 "trap": "Pensar primero en el síndrome de Boerhaave por ser el más descrito.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Perforación esofágica",
   "texto": "Perforaciones iatrogénicas: Es la causa más común, principalmente por procedimientos endoscópicos"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Perforación esofágica, p. 266",
   "texto": "Las partes más afectadas son la hipofaringe y el esófago distal"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Perforación esofágica, p. 266",
   "texto": "son la principal causa no iatrogénica (15 % de los casos)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: explica cerca del 15 %.",
  "No: es poco frecuente.",
  "No: es una causa rara.",
  "Correcta: es la causa principal."
 ]
},
{
 "id": "cir-c185",
 "tipo": "datos",
 "topic": "Esófago · Clasificación de Praga",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "La endoscopia de un hombre con reflujo muestra mucosa de Barrett que rodea <span class='hy'>todo el esófago por 2 cm y una lengüeta que llega a 5 cm</span>. ¿Cómo se informa?",
 "options": [
  "C5M2",
  "C2M3",
  "C2M5",
  "C2M7"
 ],
 "correct": 2,
 "whyCorrect": "En la clasificación de Praga, C es la extensión circunferencial y M la extensión máxima. Aquí son 2 y 5 cm.",
 "pearl": "Un segmento de más de 3 cm se considera largo y progresa más a adenocarcinoma.",
 "trap": "Informar en M solo la longitud de la lengüeta.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Esófago de Barrett desde el consultorio",
   "texto": "En estos criterios se expresa la afectación circunferencial con la letra C y la extensión máxima con la letra M"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Esófago de Barrett desde el consultorio, p. 42",
   "texto": "así como la extensión proximal a la parte superior de los pliegues gástricos"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Esófago de Barrett desde el consultorio, p. 43",
   "texto": "segmento largo, es definido como compromiso mayor a 3 cm"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Esófago de Barrett desde el consultorio, p. 43",
   "texto": "se ha descrito una mayor proporción de progresión a adenocarcinoma de esófago en aquellas personas con Esófago de Barrett de segmento largo"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: invierte los valores.",
  "No: M se mide desde los pliegues gástricos.",
  "Correcta: 2 cm circunferenciales y 5 cm máximos.",
  "No: M no es la suma de las dos medidas."
 ]
},
{
 "id": "cir-c186",
 "tipo": "conducta",
 "topic": "Trauma · Lesión rectal: localización",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Hombre de 29 años, estable, con herida transpélvica por arma de fuego. La tomografía sugiere lesión rectal, pero <span class='hy'>no define si está por encima o por debajo del peritoneo</span>. ¿Qué estudio sigue?",
 "options": [
  "Tacto rectal repetido",
  "Proctoscopia rígida",
  "Resonancia de pelvis",
  "Laparoscopia diagnóstica"
 ],
 "correct": 1,
 "whyCorrect": "El tratamiento depende de si la lesión es intra o extraperitoneal. La proctoscopia rígida la localiza, y combinada con la tomografía alcanza una sensibilidad de 97 %.",
 "pearl": "Un tacto rectal normal no descarta la lesión.",
 "trap": "Decidir la derivación sin conocer la localización.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Trauma de recto abordaje inicial para el cirujano general",
   "texto": "es fundamental complementar el diagnóstico con una proctoscopia rígida para precisar la localización de la lesión"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Trauma de recto abordaje inicial para el cirujano general, p. 20",
   "texto": "Debe considerarse que este tiene una sensibilidad del 33 al 52 %, con una alta tasa de falsos negativos del 63 al 67 %"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Trauma de recto abordaje inicial para el cirujano general, p. 21",
   "texto": "se puede optar por una laparoscopia diagnóstica para descartar un componente intraperitoneal"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Trauma de recto abordaje inicial para el cirujano general, p. 21",
   "texto": "El empleo combinado de estas técnicas permite lograr una sensibilidad del 97 %"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: tiene muchos falsos negativos.",
  "Correcta: define localización y tamaño.",
  "No: no es el complemento indicado de la tomografía.",
  "No: se reserva si la proctoscopia no logra localizarla."
 ]
},
{
 "id": "cir-c187",
 "tipo": "conducta",
 "topic": "Trauma · Signos duros de lesión vascular",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Hombre de 25 años con herida por arma cortopunzante en el muslo. Hay un <span class='hy'>hematoma pulsátil en expansión</span> y no se palpan los pulsos del pie. ¿Qué haces?",
 "options": [
  "Angiotomografía",
  "Índice tobillo-brazo",
  "Arteriografía de urgencia",
  "Exploración quirúrgica inmediata"
 ],
 "correct": 3,
 "whyCorrect": "El hematoma pulsátil en expansión y la ausencia de pulsos son signos duros. Confirman la lesión vascular y justifican la exploración sin más estudios.",
 "pearl": "La angiotomografía se usa cuando hay signos blandos.",
 "trap": "Retrasar el control del sangrado para obtener una imagen.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Isquemia aguda traumática de miembros inferiores",
   "texto": "proporciona evidencia definitiva de lesión vascular y justifica la exploración quirúrgica inmediata"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Isquemia aguda traumática de miembros inferiores, p. 258",
   "texto": "en ausencia de estos, pueden presentarse signos de duda o signos blandos (Tabla 4), como disminución de pulsos, hematoma pequeño no pulsátil, déficit neurológico asociado o heridas en proximidad a un vaso principal"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es para los signos blandos.",
  "No: es poco confiable en trauma y retrasa el manejo.",
  "No: con signos duros se explora sin más estudios.",
  "Correcta: tiene signos duros."
 ]
},
{
 "id": "cir-c188",
 "tipo": "conducta",
 "topic": "Trauma · Fractura con pulso ausente",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Mujer de 32 años con fractura desplazada de fémur distal. <span class='hy'>No se palpa el pulso pedio</span>. No hay sangrado ni hematoma en expansión. ¿Qué haces primero?",
 "options": [
  "Alinear la extremidad y reevaluar",
  "Medir el índice tobillo-brazo",
  "Pedir angiotomografía de inmediato",
  "Llevar a exploración vascular"
 ],
 "correct": 0,
 "whyCorrect": "En una fractura o luxación primero se realinea la extremidad y luego se vuelve a evaluar el flujo distal.",
 "pearl": "Si el pulso no regresa, se estudia y trata la lesión vascular con urgencia.",
 "trap": "Concluir que la arteria está lesionada antes de alinear.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, Isquemia aguda traumática de miembros inferiores",
   "texto": "requieren la reducción o realineación de las lesiones antes de evaluar el flujo distal"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Isquemia aguda traumática de miembros inferiores, p. 259",
   "texto": "no recomienda su uso en trauma vascular"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: la reducción puede recuperar el flujo.",
  "No: no se recomienda en el trauma vascular.",
  "No: antes se realinea y se vuelve a examinar.",
  "No: antes se reduce la fractura y se reevalúa."
 ]
},
{
 "id": "cir-c189",
 "tipo": "conducta",
 "topic": "Cabeza y cuello · Nódulo tiroideo: primer estudio con TSH normal",
 "difficulty": "basica",
 "src": "udea_cir25",
 "vignette": "Mujer de 39 años con un nódulo palpable de 2 cm en el lóbulo derecho. No tiene síntomas ni antecedentes familiares. <span class='hy'>TSH de 2,1 mUI/L</span>. ¿Qué estudio sigue?",
 "options": [
  "Gammagrafía de tiroides",
  "Tiroglobulina sérica",
  "Ecografía tiroidea",
  "Tomografía de cuello"
 ],
 "correct": 2,
 "whyCorrect": "Con TSH normal o alta no se hace gammagrafía. La ecografía caracteriza el nódulo y los ganglios, y define si se punciona.",
 "pearl": "La gammagrafía se reserva para la TSH suprimida o en el límite inferior.",
 "trap": "Pedir gammagrafía a todo nódulo.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 165",
   "texto": "En evidencia de una TSH normal o alta, no hay indicación de realizar la gammagrafía"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 164",
   "texto": "deben ser evaluados de forma inicial con un ultrasonido de tiroides formal y con estudios hormonales"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 171",
   "texto": "se recomienda realizarse cuando se encuentre la TSH sérica suprimida o en límites inferiores"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: solo aporta si la TSH está suprimida.",
  "No: no distingue benigno de maligno.",
  "Correcta: estima el riesgo y guía la punción.",
  "No: no es el estudio inicial del nódulo."
 ]
},
{
 "id": "cir-c190",
 "tipo": "conducta",
 "topic": "Cabeza y cuello · Nódulo tiroideo: laboratorio según el antecedente",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Hombre de 33 años con un nódulo tiroideo de 1,8 cm y TSH normal. Su <span class='hy'>hermano tiene neoplasia endocrina múltiple tipo 2</span>. ¿Qué examen agregas a la evaluación inicial?",
 "options": [
  "Calcitonina",
  "Tiroglobulina",
  "Paratohormona",
  "Anticuerpos antiperoxidasa"
 ],
 "correct": 0,
 "whyCorrect": "La calcitonina no se pide de rutina. Sí se pide con antecedente de carcinoma medular o de neoplasia endocrina múltiple tipo 2, o con metástasis ganglionar.",
 "pearl": "Otras causas la elevan: enfermedad renal crónica, hipergastrinemia y tabaquismo.",
 "trap": "Omitirla porque no hace parte del estudio de rutina.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 165",
   "texto": "pacientes con antecedentes familiares o personales de carcinoma medular de tiroides, de NEM2"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 165",
   "texto": "su elevación es multicausal: enfermedad renal crónica, hipergastrinemia, alcoholismo, tabaquismo"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 165",
   "texto": "La medición de paratohormona tampoco es recomendada de rutina"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: busca un carcinoma medular.",
  "No: no distingue benigno de maligno.",
  "No: no se recomienda en la evaluación inicial.",
  "No: orienta a tiroiditis autoinmune."
 ]
},
{
 "id": "cir-c191",
 "tipo": "conducta",
 "topic": "Cabeza y cuello · Nódulo tiroideo: nódulo caliente",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Mujer de 52 años con TSH suprimida. La gammagrafía muestra un nódulo de 2,5 cm <span class='hy'>con captación alta que suprime el resto de la glándula</span>. La ecografía no tiene signos de sospecha. ¿Qué haces?",
 "options": [
  "Punción guiada del nódulo",
  "Punción solo si crece en un año",
  "Lobectomía diagnóstica",
  "Tratar el hipertiroidismo, sin punción"
 ],
 "correct": 3,
 "whyCorrect": "El nódulo hiperfuncionante rara vez es maligno, por lo que no se sugiere puncionarlo. Se trata el hipertiroidismo.",
 "pearl": "En un bocio multinodular se puncionan los nódulos fríos que cumplan criterios.",
 "trap": "Decidir la punción solo por el tamaño.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 171",
   "texto": "Estos nódulos rara vez son malignos, por lo que no se sugiere realizar ACAF"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 171",
   "texto": "los nódulos no funcionales, que tienen indicación de ACAF"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 175",
   "texto": "Las guías recomiendan el yodo radiactivo en pacientes con NT hiperfuncionantes y solitarios, como alternativa a la cirugía"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: en un nódulo caliente el tamaño no la indica.",
  "No: la indicación no depende de ese crecimiento.",
  "No: el riesgo de cáncer es muy bajo.",
  "Correcta: rara vez es maligno."
 ]
},
{
 "id": "cir-c192",
 "tipo": "conducta",
 "topic": "Cabeza y cuello · Nódulo tiroideo: muestra no diagnóstica",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Mujer de 44 años con un nódulo sólido de 2 cm. La punción se informa como <span class='hy'>Bethesda I</span>, por pocas células foliculares. ¿Qué haces?",
 "options": [
  "Repetir la punción guiada",
  "Lobectomía diagnóstica",
  "Ecografía en 24 meses",
  "Pruebas moleculares"
 ],
 "correct": 0,
 "whyCorrect": "Una muestra no diagnóstica se repite, sin importar el aspecto ecográfico. No equivale a un resultado benigno.",
 "pearl": "Una muestra adecuada tiene al menos seis grupos de diez células foliculares.",
 "trap": "Tomar la falta de células como un resultado tranquilizador.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 173, tabla 4",
   "texto": "Se recomienda repetir ACAF independiente de la caracterización"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 171",
   "texto": "Para que una muestra sea adecuada, se requieren al menos seis grupos de células foliculares y cada grupo debe estar compuesto por al menos diez células foliculares benignas"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 172",
   "texto": "Si la primera biopsia resulta una prueba no diagnóstica o no satisfactoria, o discrepa una caracterización ecográfica de alto riesgo y hallazgos citológicos sugestivos de benignidad, debe repetirse la biopsia"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: aún no hay diagnóstico.",
  "No: se valora si la segunda tampoco es diagnóstica.",
  "No: deja el nódulo sin diagnóstico.",
  "No: lo molecular se plantea en citología indeterminada."
 ]
},
{
 "id": "cir-c193",
 "tipo": "conducta",
 "topic": "Cabeza y cuello · Nódulo tiroideo: atipia de significado incierto",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Hombre de 47 años con un nódulo de 1,8 cm TI-RADS 4. La primera punción se informa como <span class='hy'>Bethesda III</span>. No hay adenopatías. ¿Cuál es el siguiente paso?",
 "options": [
  "Tiroidectomía total",
  "Yodo radiactivo",
  "Repetir la punción",
  "Control ecográfico en 24 meses"
 ],
 "correct": 2,
 "whyCorrect": "Ante una primera atipia de significado incierto se repite la punción y se agregan pruebas moleculares si hay. Si se confirma en un nódulo TI-RADS 4 o 5, se considera cirugía o vigilancia activa.",
 "pearl": "El riesgo de malignidad estimado es de 15 a 30 %.",
 "trap": "Operar con la primera citología indeterminada.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 173, tabla 4",
   "texto": "Repetir ACAF independiente de los hallazgos"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 172",
   "texto": "Atipia de signiﬁcado incierto (III) 15-30 %"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 173",
   "texto": "Se recomienda cirugía versus vigilancia activa** + pruebas moleculares"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 173",
   "texto": "Si TI-RADS 4 o 5 + 2do ACAF Bethesda III Se recomienda cirugía versus vigilancia activa"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es excesiva sin confirmar.",
  "No: se plantea en los nódulos hiperfuncionantes.",
  "Correcta: aclara la citología.",
  "No: una primera atipia pide repetir la punción."
 ]
},
{
 "id": "cir-c194",
 "tipo": "conducta",
 "topic": "Cabeza y cuello · Nódulo tiroideo: nódulo quístico puro",
 "difficulty": "basica",
 "src": "udea_cir25",
 "vignette": "Mujer de 30 años con un hallazgo incidental en la tiroides: nódulo de 22 mm <span class='hy'>puramente quístico, sin componente sólido</span>. No tiene síntomas. ¿Qué haces?",
 "options": [
  "Punción por medir más de 2 cm",
  "No puncionar",
  "Lobectomía",
  "Gammagrafía"
 ],
 "correct": 1,
 "whyCorrect": "El nódulo quístico puro tiene un riesgo de cáncer menor del 1 % y no se punciona con fin diagnóstico.",
 "pearl": "La ablación con etanol sirve en los nódulos quísticos con síntomas o mayores de 3 cm.",
 "trap": "Aplicar a un quiste el umbral de tamaño de un nódulo sólido.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 169, tabla 1, fila «Benigno» (riesgo y biopsia)",
   "texto": "Benigno Nódulos puramente quísticos (sin componente sólido) <1 Sin biopsia"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 175",
   "texto": "La ablación con etanol es un tratamiento seguro, económico y eficaz en los NT quísticos sintomáticos o mayores de 3 cm"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el tamaño no la justifica en un quiste puro.",
  "Correcta: el riesgo es menor del 1 %.",
  "No: no hay síntomas ni sospecha.",
  "No: se reserva para la TSH suprimida o en el límite inferior."
 ]
},
{
 "id": "cir-c195",
 "tipo": "diagnostico",
 "topic": "Cabeza y cuello · Nódulo tiroideo: signo clínico de malignidad",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Cuatro pacientes tienen un nódulo tiroideo de 2 cm. ¿Cuál presenta el hallazgo que <span class='hy'>más sugiere malignidad</span>?",
 "options": [
  "Mujer con temblor y TSH suprimida",
  "Mujer con bocio difuso sin cambios en años",
  "Hombre con dolor cervical y fiebre",
  "Hombre con ronquera nueva y ganglio cervical"
 ],
 "correct": 3,
 "whyCorrect": "La ronquera nueva sugiere parálisis de una cuerda vocal y la adenopatía sugiere metástasis. Ambos apuntan a cáncer invasivo.",
 "pearl": "El sexo masculino, el crecimiento rápido y la irradiación en la infancia también aumentan el riesgo.",
 "trap": "Atribuir la ronquera a una laringitis.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 164",
   "texto": "cambios en el tono de la voz como ronquera, disfonía o voz debilitada (sospecha de parálisis de las cuerdas vocales)"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 164",
   "texto": "asociadas a linfadenopatía cervical previamente ausente sugieren malignidad"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 164",
   "texto": "Antecedentes personales de radioterapia o radiación en la infancia en cabeza y cuello"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, nódulo tiroideo, p. 164",
   "texto": "Sexo masculino (del 20-30 % de riesgo de malignidad"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: orienta a nódulo funcionante.",
  "No: no tiene un signo de alarma.",
  "No: no figura entre los signos de sospecha.",
  "Correcta: sugiere invasión y metástasis."
 ]
},
{
 "id": "cir-c196",
 "tipo": "conducta",
 "topic": "Trauma · Hígado: inestable con FAST positivo",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Hombre de 28 años tras choque en moto. <span class='hy'>PA de 74/40 mmHg pese a hemocomponentes</span>. El FAST muestra líquido en el espacio hepatorrenal. ¿Qué haces?",
 "options": [
  "Laparotomía inmediata",
  "Tomografía con contraste",
  "Angioembolización inmediata",
  "Laparoscopia de urgencia"
 ],
 "correct": 0,
 "whyCorrect": "La inestabilidad con FAST positivo es indicación de cirugía. El estado hemodinámico decide, no el grado de la lesión.",
 "pearl": "El manejo no operatorio y la laparoscopia son para pacientes estables.",
 "trap": "Llevar a tomografía a un paciente inestable.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 217, tabla 4",
   "texto": "Inestabilidad hemodinámica con FAST positivo"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 217",
   "texto": "se considera que el manejo quirúrgico es una medida obligatoria en pacientes inestables, mientras que el manejo no operatorio se realiza en pacientes hemodinámicamente estables incluso en pacientes con lesiones de alto grado"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 218",
   "texto": "Está indicada sólo en pacientes estables hemodinámicamente"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: controla la hemorragia.",
  "No: retrasa el control del sangrado.",
  "No: es para pacientes estables con extravasación.",
  "No: solo se usa en pacientes estables."
 ]
},
{
 "id": "cir-c197",
 "tipo": "conducta",
 "topic": "Trauma · Hígado: primera maniobra en la laparotomía",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "En la laparotomía por trauma cerrado hay <span class='hy'>sangrado hepático profuso</span> de varias laceraciones. ¿Cuál es la primera maniobra para controlarlo?",
 "options": [
  "Resección hepática mayor",
  "Exclusión vascular total",
  "Compresión y empaquetamiento",
  "Ligadura de la vena porta"
 ],
 "correct": 2,
 "whyCorrect": "La compresión manual y el empaquetamiento con compresas son la medida más rápida y eficaz. Si no basta, sigue la maniobra de Pringle.",
 "pearl": "El empaquetamiento funciona peor en el sangrado arterial y en la herida penetrante.",
 "trap": "Empezar con una resección mayor en el paciente inestable.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 219",
   "texto": "Es la medida más rápida y efectiva para el control de sangrado de forma aguda"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 220",
   "texto": "Si con el empaquetamiento no logra controlar el sangrado, el siguiente paso es realizar la maniobra de Pringle"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no se recomienda en la primera cirugía.",
  "No: es una medida extrema.",
  "Correcta: es la medida inicial.",
  "No: se evita por el riesgo de necrosis."
 ]
},
{
 "id": "cir-c198",
 "tipo": "diagnostico",
 "topic": "Trauma · Hígado: sangrado que persiste con Pringle",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Durante la laparotomía por trauma hepático haces la <span class='hy'>maniobra de Pringle y el sangrado oscuro continúa</span> con la misma intensidad. No hay variantes arteriales. ¿Qué lesión sospechas?",
 "options": [
  "Vena porta en el hilio",
  "Arteria hepática derecha",
  "Conducto colédoco",
  "Vena cava retrohepática"
 ],
 "correct": 3,
 "whyCorrect": "La maniobra ocluye la arteria hepática y la porta. Si el sangrado sigue, viene de la cava retrohepática, de las venas hepáticas o de una arteria aberrante.",
 "pearl": "El pedículo hepático que se pinza lo forman la vena porta, la arteria hepática propia y el colédoco.",
 "trap": "Prolongar el pinzamiento esperando que cese.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 221",
   "texto": "la presencia de una arteria hepática aberrante o una laceración de la vena cava/vena hepática retrohepática"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 213",
   "texto": "la identificación del pedículo hepático, compuesto por la vena porta"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: queda ocluida por la maniobra.",
  "No: queda ocluida por la maniobra.",
  "No: no causa un sangrado así.",
  "Correcta: no depende del pedículo hepático."
 ]
},
{
 "id": "cir-c199",
 "tipo": "datos",
 "topic": "Trauma · Hígado: tiempo de pinzamiento",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "El sangrado hepático cede con la <span class='hy'>maniobra de Pringle</span> y vas a ligar los vasos de la laceración. ¿Cuánto debe durar como máximo cada periodo de pinzamiento?",
 "options": [
  "5 minutos",
  "30 minutos",
  "60 minutos",
  "90 minutos"
 ],
 "correct": 1,
 "whyCorrect": "Cada periodo de oclusión del pedículo se limita a 30 minutos para reducir la isquemia del hígado.",
 "pearl": "La maniobra de Pringle se usa cuando el sangrado persiste pese al empaquetamiento.",
 "trap": "Olvidar el reloj mientras se repara la lesión.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 220",
   "texto": "Máximo 30 min por cada periodo de pinzamiento para limitar isquemia"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 220",
   "texto": "Si con el empaquetamiento no logra controlar el sangrado, el siguiente paso es realizar la maniobra de Pringle"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es más corto que el límite.",
  "Correcta: es el máximo por periodo.",
  "No: aumenta la isquemia.",
  "No: aumenta la isquemia."
 ]
},
{
 "id": "cir-c200",
 "tipo": "conducta",
 "topic": "Trauma · Hígado: ligadura de la arteria hepática derecha",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "En una cirugía de control de daños tuviste que <span class='hy'>ligar la arteria hepática derecha</span>. El sangrado cesó. ¿Qué procedimiento agregas?",
 "options": [
  "Esplenectomía",
  "Colecistectomía",
  "Derivación biliodigestiva",
  "Ligadura de la vena porta"
 ],
 "correct": 1,
 "whyCorrect": "Al ligar la arteria hepática derecha la vesícula puede necrosarse, por eso se retira.",
 "pearl": "Si la vena porta no se puede reparar, se liga solo con la arteria hepática intacta.",
 "trap": "Dejar la vesícula y encontrar una necrosis días después.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 222",
   "texto": "en caso de ligadura de la hepática derecha, se debe realizar colecistectomía por el riesgo de necrosis"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 222",
   "texto": "Si no es posible reparar la vena porta y se debe ligar, se recomienda sólo en caso de arteria hepática intacta"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el bazo no depende de esa arteria.",
  "Correcta: evita la necrosis de la vesícula.",
  "No: no hay lesión biliar.",
  "No: causaría necrosis del hígado."
 ]
},
{
 "id": "cir-c201",
 "tipo": "datos",
 "topic": "Trauma · Hígado: retiro de las compresas",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Un paciente quedó con <span class='hy'>empaquetamiento hepático y abdomen abierto</span>. Ya está estable y sin coagulopatía en cuidado intensivo. ¿Cuándo programas el retiro de las compresas?",
 "options": [
  "Entre 6 y 12 horas",
  "Entre 24 y 48 horas",
  "Entre 5 y 7 días",
  "Entre 10 y 14 días"
 ],
 "correct": 1,
 "whyCorrect": "Una vez estabilizado, el paciente vuelve en 24 a 48 horas para retirar las compresas y cerrar la pared.",
 "pearl": "Mientras se espera el retiro, la reanimación sigue en cuidado intensivo.",
 "trap": "Retirar las compresas sin haber corregido la fisiología.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 219",
   "texto": "debe ser llevado en 24 a 48 horas para desempaquetamiento"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma hepático, p. 219",
   "texto": "luego debe continuar la etapa de reanimación en UCI"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es antes del plazo recomendado.",
  "Correcta: es el plazo recomendado una vez estable.",
  "No: supera el plazo recomendado.",
  "No: supera el plazo recomendado."
 ]
},
{
 "id": "cir-c202",
 "tipo": "diagnostico",
 "topic": "Trauma · Hígado: clasificación según la hemodinamia",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Mujer de 31 años con una laceración hepática <span class='hy'>AAST grado II y PA de 80/50 mmHg</span> con signos de choque hemorrágico. ¿Cómo la clasifica la escala de la WSES?",
 "options": [
  "Leve, grado I",
  "Moderada, grado II",
  "Grave, grado III",
  "Grave, grado IV"
 ],
 "correct": 3,
 "whyCorrect": "La escala de la WSES suma la anatomía y la hemodinamia. Cualquier lesión con inestabilidad pasa al grado IV.",
 "pearl": "El grado III corresponde a lesiones AAST IV y V en pacientes estables.",
 "trap": "Clasificar solo por la profundidad de la laceración.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 212, tabla 2",
   "texto": "Grave III IV - V Estable IV I - VI Inestable"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 212",
   "texto": "Presión arterial sistólica < 90 mmHg con evidencia clínica de choque hemorrágico"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es para AAST I estable.",
  "No: es para AAST II y III estables.",
  "No: es para AAST IV y V estables.",
  "Correcta: la inestabilidad define ese grado."
 ]
},
{
 "id": "cir-c203",
 "tipo": "conducta",
 "topic": "Trauma · REBOA: contraindicación",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Hombre de 24 años con herida por arma blanca paraesternal. PA de 65/40 mmHg, ingurgitación yugular y <span class='hy'>líquido pericárdico en el FAST</span>. ¿Qué haces?",
 "options": [
  "REBOA en zona 1 y traslado",
  "REBOA en zona 3 y traslado",
  "Descomprimir el pericardio en cirugía",
  "Cristaloides hasta normalizar la presión"
 ],
 "correct": 2,
 "whyCorrect": "El taponamiento es una causa mecánica de choque. El REBOA no lo resuelve y está contraindicado.",
 "pearl": "La otra contraindicación absoluta es la sospecha de disección traumática de la aorta.",
 "trap": "Tratar todo choque por trauma como hemorragia del torso.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 230",
   "texto": "En este contexto, el REBOA no es efectivo, ya que la causa de la hipoperfusión es mecánica y no hemorrágica"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 230",
   "texto": "Sospecha de disección traumática de la aorta: La insuflación del balón puede agravar la disección y provocar isquemia severa"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no alivia el taponamiento.",
  "No: no alivia el taponamiento.",
  "Correcta: trata la causa del choque.",
  "No: retrasa la descompresión."
 ]
},
{
 "id": "cir-c204",
 "tipo": "datos",
 "topic": "Trauma · REBOA: sangrado abdominal",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Mujer de 35 años con hemoperitoneo masivo y PA de 65/30 mmHg. Se decide un REBOA <span class='hy'>entre la subclavia izquierda y el tronco celíaco</span>. ¿Qué tiempo de oclusión conviene no superar idealmente?",
 "options": [
  "5 minutos",
  "15 minutos",
  "60 minutos",
  "90 minutos"
 ],
 "correct": 1,
 "whyCorrect": "Esa es la zona 1. La oclusión prolongada causa isquemia distal y falla multiorgánica; idealmente no pasa de 15 minutos.",
 "pearl": "En la zona 3, usada en hemorragias pélvicas, el tiempo de oclusión tolerado es mayor.",
 "trap": "Usar en la zona 1 los tiempos de la zona 3.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 229",
   "texto": "Zona 1: Idealmente ≤15 minutos"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 229",
   "texto": "Zona 3: Desde la arteria renal más distal hasta la bifurcación. Utilizada para hemorragias pélvicas"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 229",
   "texto": "Zona 3: ≤30 minutos, con un máximo de 59 minutos"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 231",
   "texto": "La oclusión prolongada puede provocar isquemia distal e insuficiencia multiorgánica"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el tiempo ideal descrito para esa zona es mayor.",
  "Correcta: es el límite ideal de la zona 1.",
  "No: supera los límites descritos para las dos zonas.",
  "No: con esa duración aumenta mucho la isquemia distal."
 ]
},
{
 "id": "cir-c205",
 "tipo": "diagnostico",
 "topic": "Trauma · REBOA: al desinflar el balón",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Tras controlar el sangrado, <span class='hy'>se desinfla el balón aórtico</span>. En minutos hay hipotensión y ondas T picudas. No hay sangrado activo. ¿Qué explica el cuadro?",
 "options": [
  "Embolia pulmonar",
  "Reperfusión con hiperkalemia",
  "Taponamiento cardíaco",
  "Hipercalcemia por transfusión"
 ],
 "correct": 1,
 "whyCorrect": "Al volver el flujo a tejidos isquémicos se liberan potasio y ácido láctico, y cae la presión. Por eso el balón se desinfla lentamente y con anestesia avisada.",
 "pearl": "También se espera hipocalcemia.",
 "trap": "Desinflar de golpe al terminar la cirugía.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 229",
   "texto": "como acidosis láctica, hiperkalemia e hipocalcemia"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no explica las ondas T picudas.",
  "Correcta: une la caída de presión y las ondas T.",
  "No: no explica las ondas T picudas.",
  "No: se espera hipocalcemia."
 ]
},
{
 "id": "cir-c206",
 "tipo": "conducta",
 "topic": "Trauma · Carótida: signos de duda",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Hombre de 30 años con herida por arma blanca en el cuello, zona II. <span class='hy'>Estable, sangró en la escena y ahora no</span>. No hay soplo ni hematoma expansivo, y los pulsos temporales están presentes. ¿Qué haces?",
 "options": [
  "Cirugía inmediata",
  "Angiotomografía de cuello",
  "Alta con signos de alarma",
  "Arteriografía como primer estudio"
 ],
 "correct": 1,
 "whyCorrect": "El antecedente de sangrado es un signo de duda. En el paciente estable se pide angiotomografía.",
 "pearl": "Los signos de certeza llevan a cirugía: sangrado activo, soplo o frémito, hematoma expansivo o pulsátil, y ausencia de pulso.",
 "trap": "Descartar lesión vascular porque ya no sangra.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 238",
   "texto": "deberían ser llevados a una imagen, ya sea ecografía, angioTAC o arteriografía"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 238",
   "texto": "Siendo en la actualidad el estándar de oro, el angioTAC de cuello, con adecuada sensibilidad y especificidad para lesiones vasculares, mayor disponibilidad, no invasivo"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, REBOA, p. 238",
   "texto": "siendo signos de certeza: sangrado activo, soplo o thrill, hematoma expansivo o pulsátil o ausencia de pulsos temporales, si estos están presentes, el paciente tiene indicación de cirugía emergente"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no tiene signos de certeza.",
  "Correcta: es el estudio de elección en el estable.",
  "No: el sangrado previo obliga a estudiar.",
  "No: es invasiva y no es la primera opción."
 ]
},
{
 "id": "cir-c207",
 "tipo": "diagnostico",
 "topic": "Trauma · Carótida: trauma cerrado",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Mujer de 29 años tras choque frontal, con dolor cervical por el cinturón. La angiotomografía muestra una <span class='hy'>dilatación sacular de 4 mm en la carótida interna</span>, con flujo conservado. ¿Qué grado es en la escala de Denver?",
 "options": [
  "Grado I",
  "Grado II",
  "Grado III",
  "Grado IV"
 ],
 "correct": 2,
 "whyCorrect": "El pseudoaneurisma es el grado III. Los grados I y II son disecciones según la estrechez, el IV es oclusión y el V es transección.",
 "pearl": "Si mide menos de 5 mm, se puede manejar con antitrombóticos y control por imagen.",
 "trap": "Pensar que el grado depende solo de la estrechez.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma carotídeo cerrado, p. 240",
   "texto": "pseudoaneurisma menor de 5 mm en tamaño, signos de isquemia cerebral que no sean candidatos a manejo endovascular, oclusión del vaso con competencia del polígono de Willis, pueden ser observados sin aumentar la morbimortalidad"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, Trauma carotídeo cerrado, p. 238, tabla 1 (grados de Denver)",
   "texto": "I Irregularidad luminal o disección con menos del 25 % de estrechez II Disección o hematoma intraluminal con mayor o igual al 25 % de estrechez, trombo intraluminal, ﬂap intraluminal elevado III Pseudoaneurisma IV Oclusión V Transección con extravasación sanguínea"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es estrechez menor del 25 %.",
  "No: es estrechez del 25 % o más.",
  "Correcta: corresponde a pseudoaneurisma.",
  "No: corresponde a oclusión."
 ]
},
{
 "id": "cir-c208",
 "tipo": "conducta",
 "topic": "Trauma · Carótida: lesión mínima",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Hombre de 40 años con trauma cerrado de cuello y examen neurológico normal. La angiotomografía muestra un <span class='hy'>colgajo intimal sin alteración del flujo</span> en la carótida interna. No hay sangrado. ¿Qué indicas?",
 "options": [
  "Reparo abierto con injerto",
  "Stent carotídeo inmediato",
  "Antiagregante y control por imagen",
  "Observación sin antitrombóticos"
 ],
 "correct": 2,
 "whyCorrect": "Las lesiones mínimas en pacientes estables se manejan con antitrombóticos y seguimiento. El antiagregante se prefiere por costo.",
 "pearl": "La mayoría de las lesiones con estenosis se resuelven solo con antitrombóticos.",
 "trap": "Poner un stent a toda lesión visible.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma carotídeo cerrado, p. 240",
   "texto": "si se prefiere la terapia antiplaquetaria por el costo"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma carotídeo cerrado, p. 240",
   "texto": "lesiones mínimas definidas como un flap intimal sin alteración en el flujo"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma carotídeo cerrado, p. 240",
   "texto": "el 90 % de las lesiones estenosis resolverán, y el 67 % de vasos ocluidos recanalizarán con terapia antitrombótica sola"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma carotídeo cerrado, p. 240",
   "texto": "La terapia antitrombótica se usa para lograr prevenir la trombosis, detener la embolización o prevenir la propagación del trombo cuando ya se ha formado"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: una lesión mínima se puede manejar sin cirugía.",
  "No: se reserva para lesiones mayores.",
  "Correcta: previene la embolización.",
  "No: sin antitrombótico persiste el riesgo de embolia."
 ]
},
{
 "id": "cir-c209",
 "tipo": "datos",
 "topic": "Trauma · Carótida: control por imagen",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Mujer de 34 años con lesión carotídea cerrada grado I que recibe aspirina. Está asintomática. ¿<span class='hy'>Cuándo repites la angiotomografía</span>?",
 "options": [
  "1 a 2 días",
  "7 a 10 días",
  "45 a 60 días",
  "90 a 180 días"
 ],
 "correct": 1,
 "whyCorrect": "Se repite a los 7 a 10 días, porque hasta el 60 % de las lesiones cambia de grado en ese intervalo.",
 "pearl": "El control a los 3 a 6 meses es para seguir un pseudoaneurisma.",
 "trap": "Dejar la clasificación inicial como definitiva.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma carotídeo cerrado, p. 240",
   "texto": "Un seguimiento con angioTAC de cuello a los 7 a 10 días después de la lesión es requerido"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma carotídeo cerrado, p. 240",
   "texto": "En pacientes con un pseudoaneurisma, una TAC a los 3 a 6 meses es necesaria"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma carotídeo cerrado, p. 240",
   "texto": "ya que hasta el 60 % de los pacientes, las lesiones pueden cambiar su clasificación de gravedad en este intervalo de tiempo"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es antes del plazo recomendado.",
  "Correcta: en ese lapso cambian muchas lesiones.",
  "No: retrasa la reclasificación.",
  "No: es el control del pseudoaneurisma."
 ]
},
{
 "id": "cir-c210",
 "tipo": "conducta",
 "topic": "Trauma · Vena cava: lesión suprarrenal",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Durante una laparotomía hallas una lesión de la <span class='hy'>vena cava por encima de las venas renales</span>. El paciente está inestable y no tolera un reparo largo. ¿Qué alternativa eliges?",
 "options": [
  "Ligadura definitiva",
  "Injerto protésico",
  "Shunt intravascular",
  "Observar el hematoma"
 ],
 "correct": 2,
 "whyCorrect": "La cava suprarrenal no se liga de rutina: puede causar congestión y falla renal. Si el paciente está inestable, el shunt conserva el flujo hasta el reparo.",
 "pearl": "La ligadura infrarrenal sí se tolera.",
 "trap": "Aplicar a la cava suprarrenal lo que vale para la infrarrenal.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 250",
   "texto": "si el paciente está inestable una alternativa adecuada es el uso de shunt intravascular"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 250",
   "texto": "la ligadura suprarrenal se asocia con una morbilidad significativa que incluye nefropatía congestiva e insuficiencia renal"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 249",
   "texto": "La ligadura de la VCI generalmente no se realiza en lesiones suprarrenales"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 250",
   "texto": "Mientras que la ligadura de la cava infrarrenal es bien tolerada"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: arriesga congestión y falla renal.",
  "No: toma mucho tiempo en un inestable.",
  "Correcta: conserva el flujo y ahorra tiempo.",
  "No: la hemorragia necesita control."
 ]
},
{
 "id": "cir-c211",
 "tipo": "datos",
 "topic": "Trauma · Vena cava: exposición quirúrgica",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Vas a explorar un hematoma por lesión de la <span class='hy'>vena cava infrarrenal</span>. ¿Qué maniobra te da la mejor exposición?",
 "options": [
  "Maniobra de Mattox izquierda",
  "Maniobra de Pringle",
  "Toracotomía izquierda",
  "Maniobra de Cattell-Braasch"
 ],
 "correct": 3,
 "whyCorrect": "La movilización medial de las vísceras derechas expone la cava infrarrenal y suprarrenal. Se acompaña de la maniobra de Kocher.",
 "pearl": "La maniobra de Mattox moviliza las vísceras izquierdas y expone la aorta suprarrenal.",
 "trap": "Confundir la rotación visceral derecha con la izquierda.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 249",
   "texto": "se realiza la movilización medial de las vísceras del lado derecho"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 248",
   "texto": "Aorta Abdominal Suprarrenal. Tronco Celíaco y Ramas. Arteria Mesentérica Superior. Vena Mesentérica Superior. Vasos Renales Proximales. Movilización medial de la víscera sobre el lado izquierdo (Maniobra de Mattox)"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 248",
   "texto": "Movilización de la víscera sobre el lado derecha (Maniobra de Catell-Braash)"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 249",
   "texto": "acompañada de movilización duodenal (Maniobra de Kocher)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: expone la aorta desde la izquierda.",
  "No: ocluye el pedículo hepático.",
  "No: no da acceso a la cava infrarrenal.",
  "Correcta: rota las vísceras derechas."
 ]
},
{
 "id": "cir-c212",
 "tipo": "conducta",
 "topic": "Trauma · Vena cava: hematoma estable",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Hombre de 37 años con trauma cerrado, <span class='hy'>estable y sin peritonitis</span>. La tomografía muestra lesión de la vena cava con hematoma retroperitoneal que no crece ni tiene extravasación. ¿Qué opción es razonable?",
 "options": [
  "Observación estrecha con imágenes",
  "Laparotomía y ligadura de la cava",
  "Exploración del hematoma por laparoscopia",
  "Alta con control clínico en una semana"
 ],
 "correct": 0,
 "whyCorrect": "En casos seleccionados, con paciente y hematoma estables, se puede observar con imágenes. Si una lesión cerrada requiere reparo y el paciente está estable, se prefiere la vía endovascular.",
 "pearl": "Si el hematoma se expande, es pulsátil o sangra, se explora.",
 "trap": "Operar todo hematoma retroperitoneal.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 249",
   "texto": "se puede considerar el tratamiento no operatorio con observación estrecha y seguimiento con imágenes en pacientes hemodinámicamente estables"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 249",
   "texto": "se recomienda la exploración quirúrgica de los hematomas retroperitoneales en pacientes hemodinámicamente inestables o que tienen un hematoma retroperitoneal inestable (en expansión, pulsátil o con sangrado activo)"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, trauma de vena cava, p. 251",
   "texto": "En los pacientes que están lo suficientemente estables como para someterse a estudios de imagen y se descubre que tienen lesiones cerradas de la VCI, se los debe tratar preferentemente con reparación endovascular"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: el paciente y el hematoma están estables.",
  "No: la exploración se reserva para la inestabilidad.",
  "No: un hematoma estable no requiere exploración.",
  "No: necesita observación estrecha y seguimiento con imágenes."
 ]
},
{
 "id": "cir-c213",
 "tipo": "conducta",
 "topic": "Perioperatorio · Dolor posoperatorio: morfina intratecal",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Mujer de 45 años que recibió <span class='hy'>morfina intratecal</span> a las 8:00 para una histerectomía. A las 14:00 está despierta y sin dolor. Piden pasarla a un cuarto sin vigilancia. ¿Qué indicas?",
 "options": [
  "Trasladarla tras 6 horas estable",
  "Vigilarla hasta completar 12 horas",
  "Vigilarla hasta completar 24 horas",
  "Dar naloxona preventiva y trasladarla"
 ],
 "correct": 2,
 "whyCorrect": "La morfina sube por el líquido cefalorraquídeo y puede causar depresión respiratoria tardía. La vigilancia dura 24 horas.",
 "pearl": "Su efecto analgésico también dura hasta 24 horas.",
 "trap": "Confiarse porque está despierta en las primeras horas.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, morfina intratecal",
   "texto": "deben permanecer bajo vigilancia clínica durante 24 horas"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, morfina intratecal, p. 146",
   "texto": "tiene un efecto analgésico de hasta 24 horas de duración"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la depresión respiratoria puede ser tardía.",
  "No: el riesgo continúa después de 12 horas.",
  "Correcta: cubre el periodo de riesgo.",
  "No: lo indicado es la vigilancia clínica durante 24 horas."
 ]
},
{
 "id": "cir-c214",
 "tipo": "datos",
 "topic": "Perioperatorio · Dolor posoperatorio: cuándo evitar la epidural",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Hombre de 63 años programado para cirugía abdominal mayor. Se quiere poner un catéter epidural. ¿Qué hallazgo <span class='hy'>contraindica la técnica</span>?",
 "options": [
  "Creatinina de 3,1 mg/dl",
  "Hemoglobina de 7,8 g/dl",
  "Tiempo de protrombina 1,3 veces el control",
  "Plaquetas de 42.000"
 ],
 "correct": 3,
 "whyCorrect": "La analgesia neuraxial está contraindicada con plaquetas menores de 50.000 o tiempos de coagulación mayores de 1,5 veces el control.",
 "pearl": "También la contraindican la infección en el sitio y el rechazo del paciente.",
 "trap": "Revisar el hemograma y pasar por alto las plaquetas.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, analgesia neuraxial, p. 147",
   "texto": "infección sobre el sitio de inserción, o rechazo del paciente"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, analgesia neuraxial, p. 147",
   "texto": "La analgesia neuraxial está contraindicada en caso de coagulopatía (tiempos de coagulación por encima de 1,5 del control o conteo plaquetario <50.000)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: por sí sola no contraindica la técnica.",
  "No: por sí sola no contraindica la técnica.",
  "No: no supera 1,5 veces el control.",
  "Correcta: sube el riesgo de hematoma epidural."
 ]
},
{
 "id": "cir-c215",
 "tipo": "conducta",
 "topic": "Perioperatorio · Dolor posoperatorio: alternativa a la epidural",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Mujer de 58 años, va a colectomía abierta. Tiene <span class='hy'>infección de piel en el sitio de punción</span> epidural. Sin arritmias ni enfermedad hepática. ¿Qué infusión ofrece una analgesia comparable?",
 "options": [
  "Lidocaína intravenosa",
  "Dexmedetomidina intravenosa",
  "Magnesio intravenoso",
  "Midazolam intravenoso"
 ],
 "correct": 0,
 "whyCorrect": "La infusión de lidocaína no fue inferior a la epidural en cirugía abdominal abierta.",
 "pearl": "La epidural puede fallar hasta en 32% de los casos.",
 "trap": "Poner la epidural a pesar de la infección local.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, infusiones analgésicas",
   "texto": "no inferioridad en comparación con el uso de la analgesia"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, infusiones analgésicas",
   "texto": "una alternativa altamente efectiva en pacientes sometidos\na cirugía abdominal mayor"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, infusiones analgésicas, p. 146",
   "texto": "puede llegar a tener una tasa de fallas de hasta 32 %"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: es la alternativa descrita para este caso.",
  "No: la alternativa descrita a la epidural es la lidocaína.",
  "No: no es la infusión comparada con la epidural.",
  "No: es un sedante y no sustituye la analgesia epidural."
 ]
},
{
 "id": "cir-c216",
 "tipo": "datos",
 "topic": "Perioperatorio · Dolor posoperatorio: acetaminofén en hepatopatía",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Hombre de 60 años con cirrosis compensada, en posoperatorio de herniorrafia. ¿Cómo manejas el <span class='hy'>acetaminofén</span>?",
 "options": [
  "Usarlo con un máximo de 4 g al día",
  "Usarlo con un máximo de 2 g al día",
  "Suspenderlo y usar un antiinflamatorio",
  "Suspenderlo y usar un opioide en infusión"
 ],
 "correct": 1,
 "whyCorrect": "En hepatopatía se reduce a la mitad: 2 g al día.",
 "pearl": "La desnutrición y el consumo de sustancias también aumentan el riesgo hepático.",
 "trap": "Usar la dosis habitual porque la cirrosis está compensada.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, acetaminofén",
   "texto": "la disminución de la dosis\ndiaria total a 2 g/día es una estrategia prudente"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, acetaminofén, p. 149",
   "texto": "En pacientes con hepatopatía su dosis máxima debe ser reducida a la mitad (2 g/día)"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, acetaminofén, p. 145",
   "texto": "trastorno por uso de sustancias, y desnutrición"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: con hepatopatía el máximo se reduce a la mitad.",
  "Correcta: es la mitad de la dosis habitual.",
  "No: puede usarse si se reduce la dosis.",
  "No: puede usarse si se reduce la dosis."
 ]
},
{
 "id": "cir-c217",
 "tipo": "conducta",
 "topic": "Perioperatorio · Dolor posoperatorio: antiinflamatorio y anastomosis",
 "difficulty": "avanzada",
 "src": "udea_cir25",
 "vignette": "Hombre de 66 años operado de urgencia por cáncer de colon obstructivo, con anastomosis primaria. <span class='hy'>Albúmina de 2,4 g/dl</span>. Creatinina normal. ¿Qué conviene evitar en el plan analgésico?",
 "options": [
  "Acetaminofén",
  "Bloqueo del plano transverso",
  "Diclofenaco",
  "Morfina titulada"
 ],
 "correct": 2,
 "whyCorrect": "Los antiinflamatorios se asocian a fuga de la anastomosis en hombres con cirugía colorrectal urgente y albúmina baja.",
 "pearl": "En fracturas, el uso corto no aumentó la falta de unión.",
 "trap": "Pensar solo en el riñón al formular un antiinflamatorio.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, AINE",
   "texto": "está asociado al uso de AINES en\npacientes masculinos sometidos a cirugía colorrectal urgente,\ncon albúmina sérica baja"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, AINE, p. 145",
   "texto": "los AINES pueden ser usados a corto plazo como analgesia en fracturas sin incremento del riesgo de no unión"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es parte de la base analgésica.",
  "No: reduce el dolor y el uso de opioides.",
  "Correcta: este paciente reúne los factores de riesgo.",
  "No: se puede usar si el dolor es intenso."
 ]
},
{
 "id": "cir-c218",
 "tipo": "diagnostico",
 "topic": "Perioperatorio · Dolor posoperatorio: dolor de rebote",
 "difficulty": "dificil",
 "src": "udea_cir25",
 "vignette": "Mujer de 34 años operada de la muñeca con bloqueo del plexo braquial. Se fue a casa sin dolor y sin analgésicos. A las 14 horas <span class='hy'>recupera la movilidad y aparece dolor intenso</span>. Los dedos están rosados y el estiramiento pasivo no duele. ¿Qué ocurrió?",
 "options": [
  "Síndrome compartimental",
  "Lesión del plexo braquial",
  "Toxicidad del anestésico local",
  "Dolor de rebote"
 ],
 "correct": 3,
 "whyCorrect": "El dolor de rebote aparece cuando el bloqueo deja de hacer efecto.",
 "pearl": "Se previene con educación y analgésicos iniciados antes de que pase el bloqueo.",
 "trap": "Dar de alta sin analgésicos porque no hay dolor.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, dolor de rebote",
   "texto": "consiste en la exacerbación aguda\ndel dolor en el momento en el que el bloqueo deja de hacer\nefecto"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, dolor de rebote, p. 147",
   "texto": "Para su prevención es fundamental la educación al paciente y la instrucción sobre el uso de analgesia sistémica multimodal adecuada durante el periodo de transición entre el efecto pleno del bloqueo y su resolución"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el dolor coincide con el fin del bloqueo y no hay signos de otra causa.",
  "No: recuperó la movilidad.",
  "No: se presenta con síntomas neurológicos o cardiacos.",
  "Correcta: coincide con el fin del bloqueo."
 ]
},
{
 "id": "cir-c219",
 "tipo": "diagnostico",
 "topic": "Perioperatorio · Dolor posoperatorio: dolor crónico",
 "difficulty": "residencia",
 "src": "udea_cir25",
 "vignette": "Mujer de 41 años con ansiedad. <span class='hy'>Hace 5 meses</span> la operaron de mastectomía y sigue con ardor en la pared torácica. La herida está sana y las imágenes no muestran recaída. ¿Cómo clasificas el dolor?",
 "options": [
  "Dolor crónico posoperatorio",
  "Dolor agudo posoperatorio",
  "Dolor referido cervical",
  "Dolor somatomorfo"
 ],
 "correct": 0,
 "whyCorrect": "Se llama crónico posoperatorio cuando persiste o reaparece después de 3 meses de la cirugía.",
 "pearl": "Mastectomía, toracotomía, herniorrafia y amputación son cirugías de riesgo.",
 "trap": "Atribuirlo a la ansiedad sin reconocer el cuadro.",
 "cita": [
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, introducción",
   "texto": "dolor que persiste o\nque recurre luego de 3 meses de la intervención quirúrgica"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, introducción, p. 148",
   "texto": "Algunas cirugías más asociadas a DCPO son las mastectomías, toracotomías, herniorrafia inguinal, amputaciones de miembros y cirugía de columna"
  },
  {
   "donde": "Memorias de Cirugía UdeA 2025, dolor perioperatorio, introducción, p. 148",
   "texto": "También ocurre más frecuentemente en mujeres, jóvenes, pacientes con IMC alto, pacientes con síndromes dolorosos crónicos preexistentes (fibromialgia, lumbalgia, migraña), uso crónico de opioides, y comorbilidades psiquiátricas, especialmente la ansiedad"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: pasó de 3 meses y no hay otra causa.",
  "No: ya superó los 3 meses.",
  "No: el dolor está en el sitio operado.",
  "No: la ansiedad es un factor de riesgo, no el diagnóstico."
 ]
},
{
 "id": "cir-c220",
 "tipo": "conducta",
 "topic": "Trauma · Colon y recto: signo tomográfico que obliga a operar",
 "difficulty": "residencia",
 "src": "wses_colon26",
 "vignette": "Hombre de 34 años tras un choque vehicular, estable y con dolor abdominal. La tomografía con contraste muestra <span class='hy'>discontinuidad focal de la pared del colon</span>. ¿Qué haces?",
 "options": [
  "Observación con examen seriado",
  "Repetir la tomografía en 24 horas",
  "Lavado peritoneal diagnóstico",
  "Laparotomía de urgencia"
 ],
 "correct": 3,
 "whyCorrect": "La discontinuidad de la pared es un signo muy específico de lesión intestinal y exige cirugía.",
 "pearl": "También son muy específicos el aire extraluminal sin otra causa y la extravasación mesentérica activa.",
 "trap": "Seguir observando porque el paciente está estable.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Diagnóstico",
   "texto": "We recommend performing emergent laparotomy when CT demonstrates highly specific signs of"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el hallazgo ya indica cirugía.",
  "No: retrasa el control de la contaminación.",
  "No: no agrega información útil.",
  "Correcta: el signo es suficiente para operar."
 ]
},
{
 "id": "cir-c221",
 "tipo": "datos",
 "topic": "Trauma · Colon y recto: hallazgos específicos",
 "difficulty": "avanzada",
 "src": "wses_colon26",
 "vignette": "Residente que revisa la tomografía de un trauma cerrado de abdomen. ¿Cuál de estos hallazgos es <span class='hy'>casi 100% específico</span> de lesión intestinal o mesentérica quirúrgica?",
 "options": [
  "Extravasación mesentérica activa",
  "Engrosamiento de la pared de un asa",
  "Líquido libre en la pelvis",
  "Estriación de la grasa mesentérica"
 ],
 "correct": 0,
 "whyCorrect": "La discontinuidad de la pared, el aire extraluminal y la extravasación mesentérica activa son casi 100% específicos, aunque poco sensibles.",
 "pearl": "Ningún hallazgo aislado distingue con seguridad todas las lesiones quirúrgicas; la combinación de varios sube la certeza.",
 "trap": "Operar o descartar lesión por el líquido libre aislado.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Diagnóstico",
   "texto": "Three findings—focal bowel wall discontinuity, ex-"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es uno de los tres signos muy específicos.",
  "No: es un hallazgo inespecífico.",
  "No: es sensible pero poco específico.",
  "No: es inespecífico."
 ]
},
{
 "id": "cir-c222",
 "tipo": "conducta",
 "topic": "Trauma · Colon y recto: tomografía sin indicación clara",
 "difficulty": "dificil",
 "src": "wses_colon26",
 "vignette": "Mujer de 41 años con trauma cerrado de alta energía. La primera tomografía <span class='hy'>no define indicación quirúrgica</span>, pero al otro día sigue con dolor y taquicardia leve. ¿Qué haces?",
 "options": [
  "Alta con analgésicos y control en una semana",
  "Examen seriado y repetir la imagen",
  "Laparotomía sin más estudios",
  "Iniciar vía oral y observar"
 ],
 "correct": 1,
 "whyCorrect": "Con un mecanismo de alto riesgo y sin mejoría clara se recomienda examen seriado y repetir la imagen en 24 a 48 horas. La sensibilidad sube mucho.",
 "pearl": "Cualquier deterioro clínico obliga a operar, sin importar la imagen.",
 "trap": "Creer que una tomografía negativa descarta la lesión.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Imagen de control",
   "texto": "We recommend repeat imaging in patients with a high-risk mechanism lacking a definitive operative"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el cuadro no se ha resuelto.",
  "Correcta: aumenta la sensibilidad del diagnóstico.",
  "No: aún no hay indicación definitiva.",
  "No: ignora los signos de alarma."
 ]
},
{
 "id": "cir-c223",
 "tipo": "conducta",
 "topic": "Trauma · Colon y recto: reconstrucción tras control de daños",
 "difficulty": "avanzada",
 "src": "wses_colon26",
 "vignette": "Hombre de 30 años en la segunda cirugía tras control de daños por lesión destructiva del colon. Está caliente, <span class='hy'>sin vasopresores</span> y la fascia cierra sin tensión. ¿Qué haces con el colon?",
 "options": [
  "Dejar el asa en discontinuidad",
  "Anastomosis primaria diferida",
  "Colostomía definitiva de entrada",
  "Abdomen abierto sin reconstruir"
 ],
 "correct": 1,
 "whyCorrect": "Con la fisiología restaurada y la fascia que cierra, se prefiere restablecer la continuidad antes que dejar el intestino en discontinuidad.",
 "pearl": "La tasa de fuga sube cuando la fascia no se puede cerrar en la primera reintervención.",
 "trap": "Derivar por reflejo a todo paciente que pasó por control de daños.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Control de daños",
   "texto": "intestinal continuity (by primary repair at the index operation or delayed primary anastomosis at the first reoperation)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: prolonga la discontinuidad sin necesidad.",
  "Correcta: la fisiología y el cierre lo permiten.",
  "No: no hay razón para derivar de forma permanente.",
  "No: la fascia ya puede cerrarse."
 ]
},
{
 "id": "cir-c224",
 "tipo": "conducta",
 "topic": "Trauma · Colon y recto: control de daños con vasopresores",
 "difficulty": "dificil",
 "src": "wses_colon26",
 "vignette": "Hombre de 52 años reintervenido tras control de daños por herida del colon izquierdo. <span class='hy'>Sigue dependiente de vasopresores</span> y el abdomen no cierra. ¿Qué es lo más prudente?",
 "options": [
  "Anastomosis primaria sin protección",
  "Derivación fecal con colostomía",
  "Anastomosis grapada más drenaje",
  "Resección del colon sin más manejo"
 ],
 "correct": 1,
 "whyCorrect": "La dependencia persistente de vasopresores y la imposibilidad de cerrar la fascia favorecen la derivación.",
 "pearl": "Con soporte vasopresor persistente la fuga puede acercarse al 50%.",
 "trap": "Anastomosar porque la técnica es posible.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Derivación selectiva",
   "texto": "persistent vasopressor support is required after damage-control laparotomy, when fascial closure cannot be achieved"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el riesgo de fuga es muy alto.",
  "Correcta: evita una fuga en un paciente inestable.",
  "No: el tipo de sutura no reduce ese riesgo.",
  "No: deja el problema sin resolver."
 ]
},
{
 "id": "cir-c225",
 "tipo": "conducta",
 "topic": "Trauma · Colon y recto: ostomía de protección",
 "difficulty": "dificil",
 "src": "wses_colon26",
 "vignette": "Mujer de 27 años estable, con resección y anastomosis de colon sigmoide por arma de fuego. Sin choque, transfusiones ni contaminación importante. ¿Agregas una <span class='hy'>ileostomía de protección</span>?",
 "options": [
  "Sí, por tratarse de una herida por arma de fuego",
  "Sí, porque toda anastomosis traumática la exige",
  "No, no se recomienda de rutina",
  "No, pero se deja la piel y la fascia abiertas"
 ],
 "correct": 2,
 "whyCorrect": "No se recomienda la ostomía de protección de rutina después de reparar o anastomosar. Se reserva para alteración fisiológica importante o condiciones de alto riesgo.",
 "pearl": "La presencia de una anastomosis por sí sola no justifica derivar.",
 "trap": "Decidir por el mecanismo y no por la fisiología.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Ostomía de protección",
   "texto": "We suggest against the routine use of protective ileostomy or loop colostomy after primary repair"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el mecanismo aislado no lo justifica.",
  "No: no es una regla.",
  "Correcta: no hay factores que la indiquen.",
  "No: dejar el abdomen abierto no es la alternativa."
 ]
},
{
 "id": "cir-c226",
 "tipo": "diagnostico",
 "topic": "Trauma · Colon y recto: marca del cinturón de seguridad",
 "difficulty": "residencia",
 "src": "wses_colon26",
 "vignette": "Mujer de 36 años, pasajera en un choque frontal, estable. Tiene una <span class='hy'>equimosis del cinturón por encima de las espinas ilíacas</span> y la tomografía inicial no muestra lesión de víscera. ¿Cómo la manejas?",
 "options": [
  "Alta con analgésicos tras 6 horas",
  "Laparotomía exploratoria inmediata",
  "Vigilancia estrecha por riesgo intestinal",
  "Control ambulatorio en una semana"
 ],
 "correct": 2,
 "whyCorrect": "Las contusiones del cinturón por encima de las espinas ilíacas anterosuperiores y las hernias lumbares traumáticas obligan a sospechar más y vigilar de cerca.",
 "pearl": "Una tomografía negativa no descarta la lesión intestinal.",
 "trap": "Tranquilizarse por la primera imagen.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Pared abdominal",
   "texto": "abdominal wall injuries: seatbelt contusions above the anterior superior iliac spine and traumatic lumbar hernias"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el riesgo de lesión oculta persiste.",
  "No: aún no hay indicación de cirugía.",
  "Correcta: es un marcador de lesión oculta.",
  "No: el control llegaría tarde."
 ]
},
{
 "id": "cir-c227",
 "tipo": "conducta",
 "topic": "Trauma · Colon y recto: adyuvantes históricos del recto",
 "difficulty": "dificil",
 "src": "wses_colon26",
 "vignette": "Hombre de 33 años con herida penetrante civil del recto extraperitoneal. Harás una colostomía proximal. ¿Qué haces con el <span class='hy'>drenaje presacro y el lavado distal</span>?",
 "options": [
  "Ambos de forma rutinaria",
  "Solo el lavado distal de rutina",
  "Solo el drenaje presacro de rutina",
  "Ninguno de los dos de rutina"
 ],
 "correct": 3,
 "whyCorrect": "Ninguno se recomienda de rutina. No redujeron las infecciones y el lavado se asoció con más complicaciones abdominales.",
 "pearl": "El drenaje presacro selectivo se puede considerar si la herida no se puede ver o la contaminación es muy grande.",
 "trap": "Repetir la regla antigua de derivar, lavar, drenar y reparar.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Recto extraperitoneal",
   "texto": "We recommend against routine presacral drainage in extraperitoneal rectal injury"
  },
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Recto extraperitoneal",
   "texto": "We recommend against the routine use of distal rectal washout"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ninguno ha mostrado beneficio.",
  "No: el lavado se asoció con más complicaciones.",
  "No: el drenaje rutinario no está indicado.",
  "Correcta: se abandonan como rutina."
 ]
},
{
 "id": "cir-c228",
 "tipo": "datos",
 "topic": "Trauma · Colon y recto: tipo de anastomosis",
 "difficulty": "residencia",
 "src": "wses_colon26",
 "vignette": "Vas a reconstruir el colon de un paciente traumatizado. Compañeros discuten si es mejor la <span class='hy'>sutura manual o la grapadora</span>. ¿Qué dice la evidencia?",
 "options": [
  "La grapadora tiene menos fugas",
  "La manual tiene menos abscesos intraabdominales",
  "La grapadora reduce la mortalidad",
  "No hay superioridad clara de ninguna"
 ],
 "correct": 3,
 "whyCorrect": "Ninguna técnica ha demostrado superioridad en fuga ni infección. Se elige según el intestino, la contaminación, la fisiología y la experiencia.",
 "pearl": "La grapadora puede acortar el tiempo de construcción.",
 "trap": "Creer que la técnica de sutura compensa una mala perfusión.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Técnica",
   "texto": "anastomosis may be used. Stapled anastomosis may shorten anastomotic construction time, but no clear superiority"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no se ha demostrado.",
  "No: no se ha demostrado.",
  "No: no cambia la mortalidad.",
  "Correcta: son equivalentes en los desenlaces."
 ]
},
{
 "id": "cir-c229",
 "tipo": "conducta",
 "topic": "Trauma · Colon y recto: nutrición temprana",
 "difficulty": "residencia",
 "src": "wses_colon26",
 "vignette": "Hombre de 45 años, estable, operado hace un día con reparación primaria de colon. No tiene choque, isquemia ni sepsis abdominal. ¿Cuándo <span class='hy'>inicias la nutrición enteral</span>?",
 "options": [
  "Entre las 24 y 48 horas",
  "A los 5 días con gases",
  "Al cerrar la herida de piel",
  "Tras una semana de parenteral"
 ],
 "correct": 0,
 "whyCorrect": "Se recomienda nutrición enteral temprana, a las 24 a 48 horas, en el paciente estable sin isquemia, discontinuidad, choque ni sepsis sin resolver.",
 "pearl": "El abdomen abierto por sí solo no la contraindica.",
 "trap": "Esperar el ruido intestinal para alimentar.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Nutrición",
   "texto": "We recommend initiating early enteral nutrition within 24-48 h after operative repair of colon or rectal trauma"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: reduce las complicaciones sépticas.",
  "No: retrasa sin beneficio.",
  "No: la piel no define la nutrición.",
  "No: la enteral es preferible a la parenteral."
 ]
},
{
 "id": "cir-c230",
 "tipo": "conducta",
 "topic": "Trauma · Colon y recto: cierre de la colostomía",
 "difficulty": "dificil",
 "src": "wses_colon26",
 "vignette": "Hombre de 38 años con colostomía tras trauma. Tuvo <span class='hy'>abdomen abierto, tres reintervenciones</span> y sigue desnutrido. ¿Cuándo planeas cerrarla?",
 "options": [
  "Antes del alta, en la misma hospitalización",
  "A las dos semanas, en una fecha fija",
  "De forma diferida, cuando se recupere",
  "No se cierra: queda como definitiva"
 ],
 "correct": 2,
 "whyCorrect": "Con abdomen abierto, múltiples reintervenciones y mala recuperación nutricional se sugiere el cierre diferido.",
 "pearl": "El cierre temprano se considera solo en pacientes bien seleccionados y recuperados.",
 "trap": "Cerrar por calendario y no por el estado del paciente.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Cierre de la ostomía",
   "texto": "We suggest delayed reversal in patients with persistent infection, open-abdomen management, multiple"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: aún no está recuperado.",
  "No: el calendario fijo no aplica.",
  "Correcta: depende de la recuperación.",
  "No: se puede cerrar más adelante."
 ]
},
{
 "id": "cir-c231",
 "tipo": "conducta",
 "topic": "Trauma · Colon y recto: viabilidad del intestino",
 "difficulty": "avanzada",
 "src": "wses_colon26",
 "vignette": "En una laparotomía por trauma hay un desgarro del mesenterio y un asa de <span class='hy'>viabilidad dudosa</span>. ¿Qué ayuda objetiva puedes usar además del juicio clínico?",
 "options": [
  "Angiografía con verde de indocianina",
  "Oximetría tisular portátil",
  "Lactato del líquido peritoneal",
  "Temperatura de la serosa con termografía"
 ],
 "correct": 0,
 "whyCorrect": "La angiografía por fluorescencia con verde de indocianina es un complemento útil para valorar la perfusión.",
 "pearl": "La oximetría tisular todavía no se recomienda de rutina en este contexto. Si no hay fluorescencia, la valoración clínica sigue siendo la referencia.",
 "trap": "Demorar la resección de un asa claramente inviable por buscar la prueba.",
 "cita": [
  {
   "donde": "JAMA Surgery 2026, recomendaciones WSES sobre trauma de colon y recto, Perfusión",
   "texto": "We suggest considering objective perfusion assessment using indocyanine green fluorescence angiography"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: mide la perfusión de forma objetiva.",
  "No: no tiene evidencia suficiente.",
  "No: no evalúa el segmento dudoso.",
  "No: no es una prueba validada."
 ]
},
{
 "id": "cir-c232",
 "tipo": "conducta",
 "topic": "Trauma · Tórax: neumotórax pequeño",
 "difficulty": "residencia",
 "src": "wses_torax25",
 "vignette": "Hombre de 29 años con trauma cerrado de tórax, estable y sin disnea. Tiene un <span class='hy'>neumotórax de 1,5 cm</span> y no necesita ventilación mecánica. ¿Qué haces?",
 "options": [
  "Observar al menos 24 horas",
  "Tubo de tórax de gran calibre",
  "Toracostomía digital",
  "Toracoscopia temprana"
 ],
 "correct": 0,
 "whyCorrect": "El neumotórax pequeño, de 2 cm o menos, en un paciente estable puede manejarse de forma conservadora con observación de al menos 24 horas.",
 "pearl": "Si hay compromiso respiratorio o hemodinámico, o ventilación con presión positiva, el tubo es casi obligatorio.",
 "trap": "Poner tubo a todo neumotórax traumático.",
 "cita": [
  {
   "donde": "Guía WSES-AAST 2025 de trauma de tórax, Neumotórax",
   "texto": "in stable patients can be managed conservatively with at least 24 h of observation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es estable y el neumotórax es pequeño.",
  "No: es más invasivo de lo necesario.",
  "No: es para la descompresión de urgencia.",
  "No: no hay indicación quirúrgica."
 ]
},
{
 "id": "cir-c233",
 "tipo": "conducta",
 "topic": "Trauma · Tórax: hemotórax pequeño",
 "difficulty": "dificil",
 "src": "wses_torax25",
 "vignette": "Mujer de 47 años estable tras una caída, con fracturas de dos costillas y un <span class='hy'>hemotórax estimado en 200 mL</span>. ¿Cuál es el manejo razonable?",
 "options": [
  "Tubo de tórax de inmediato",
  "Fibrinolítico intrapleural",
  "Toracotomía de urgencia",
  "Manejo conservador y vigilancia"
 ],
 "correct": 3,
 "whyCorrect": "El hemotórax menor de 300 mL en un paciente estable puede manejarse de forma conservadora.",
 "pearl": "Desde 500 mL se debe considerar el drenaje.",
 "trap": "Drenar cualquier sangre en la pleura.",
 "cita": [
  {
   "donde": "Guía WSES-AAST 2025 de trauma de tórax, Hemotórax",
   "texto": "in stable patients, can be managed conservatively"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el volumen no lo exige.",
  "No: no es el tratamiento inicial.",
  "No: no hay sangrado activo ni inestabilidad.",
  "Correcta: es pequeño y la paciente está estable."
 ]
},
{
 "id": "cir-c234",
 "tipo": "datos",
 "topic": "Trauma · Tórax: cuándo drenar el hemotórax",
 "difficulty": "avanzada",
 "src": "wses_torax25",
 "vignette": "Hombre de 55 años estable con un <span class='hy'>hemotórax de 700 mL</span> diagnosticado por tomografía. Se decide drenarlo. ¿En qué plazo es óptimo hacerlo?",
 "options": [
  "En la primera hora",
  "Antes de las 72 horas",
  "Entre el día 5 y el 7",
  "Solo si aparece fiebre"
 ],
 "correct": 1,
 "whyCorrect": "El hemotórax de 500 mL o más se debe considerar para drenaje, y el momento óptimo es dentro de las 72 horas.",
 "pearl": "Dejar sangre retenida favorece el empiema y el atrapamiento pulmonar.",
 "trap": "Esperar a que la colección se complique.",
 "cita": [
  {
   "donde": "Guía WSES-AAST 2025 de trauma de tórax, Hemotórax",
   "texto": "should be considered for drainage and the optimal timing for drainage is within 72 h"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: en un paciente estable no hay ese apremio.",
  "Correcta: es el plazo recomendado.",
  "No: llega tarde.",
  "No: no se espera a la infección."
 ]
},
{
 "id": "cir-c235",
 "tipo": "conducta",
 "topic": "Trauma · Tórax: sangrado por el tubo",
 "difficulty": "dificil",
 "src": "wses_torax25",
 "vignette": "Hombre de 33 años con herida penetrante. El tubo drenó 900 mL al insertarlo y luego <span class='hy'>250 mL por hora durante 3 horas</span> seguidas, sin otra causa. ¿Qué indicas?",
 "options": [
  "Un segundo tubo de tórax",
  "Pinzar el tubo para taponar",
  "Transfundir y observar 6 horas",
  "Cirugía de tórax"
 ],
 "correct": 3,
 "whyCorrect": "Más de 200 mL por hora durante 3 horas consecutivas, o más de 1.500 mL de sangre, son indicación de considerar cirugía.",
 "pearl": "No hace falta llegar a 1.500 mL si el ritmo persiste.",
 "trap": "Fijarse solo en el volumen inicial.",
 "cita": [
  {
   "donde": "Guía WSES-AAST 2025 de trauma de tórax, Hemotórax",
   "texto": "more than 200 mL/h over 3 consec"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no detiene el sangrado.",
  "No: puede empeorar la mecánica y ocultar la pérdida.",
  "No: retrasa el control de la fuente.",
  "Correcta: el ritmo de sangrado la indica."
 ]
},
{
 "id": "cir-c236",
 "tipo": "conducta",
 "topic": "Trauma · Tórax: embolia aérea cerebral",
 "difficulty": "avanzada",
 "src": "wses_torax25",
 "vignette": "Hombre de 31 años con herida penetrante de pulmón, en ventilación con presión positiva. Presenta déficit neurológico súbito y se confirma <span class='hy'>embolia gaseosa cerebral</span>. ¿Qué tratamiento específico indicas?",
 "options": [
  "Trombólisis intravenosa",
  "Anticoagulación plena",
  "Oxigenoterapia hiperbárica",
  "Manitol y craniectomía"
 ],
 "correct": 2,
 "whyCorrect": "La oxigenoterapia hiperbárica se recomienda en la embolia aérea cerebral porque reduce los émbolos de gas y mejora el desenlace neurológico.",
 "pearl": "También hay que identificar y cerrar la entrada de aire: sellar heridas del tórax o corregir catéteres.",
 "trap": "Tratar el déficit como un ACV trombótico.",
 "cita": [
  {
   "donde": "Guía WSES-AAST 2025 de trauma de tórax, Embolia aérea",
   "texto": "aric oxygen therapy is recommended for man- aging cerebral air embolism"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no hay un trombo que disolver.",
  "No: no actúa sobre el gas.",
  "Correcta: reduce los émbolos de aire.",
  "No: no trata la causa."
 ]
},
{
 "id": "cir-c237",
 "tipo": "diagnostico",
 "topic": "Trauma · Tórax: laparoscopia con lesión del diafragma",
 "difficulty": "avanzada",
 "src": "wses_torax25",
 "vignette": "Durante una laparoscopia por trauma, el paciente presenta hipotensión súbita y <span class='hy'>aumento de la presión de la vía aérea</span> al insuflar. Se sospecha lesión del diafragma. ¿Qué está pasando?",
 "options": [
  "Neumotórax a tensión",
  "Embolia grasa",
  "Broncoaspiración",
  "Taponamiento cardíaco"
 ],
 "correct": 0,
 "whyCorrect": "Con el diafragma roto, el gas de la insuflación pasa al tórax y puede producir neumotórax a tensión.",
 "pearl": "Puede exigir un tubo de tórax o convertir a cirugía abierta.",
 "trap": "Atribuir la caída de la presión solo al sangrado.",
 "cita": [
  {
   "donde": "Guía WSES-AAST 2025 de trauma de tórax, Diafragma",
   "texto": "aware of the risk of developing tension pneumothorax due to abdominal insufflation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: el gas entra al tórax por el defecto.",
  "No: no se relaciona con la insuflación.",
  "No: no explica la hipotensión inmediata al insuflar.",
  "No: el antecedente apunta al diafragma."
 ]
},
{
 "id": "cir-c238",
 "tipo": "conducta",
 "topic": "Trauma · Tórax: antibiótico al pasar un tubo",
 "difficulty": "dificil",
 "src": "wses_torax25",
 "vignette": "Hombre de 40 años con neumotórax por <span class='hy'>trauma cerrado</span>. Se le hará una toracostomía de urgencia y no habrá cirugía. ¿Indicas antibiótico profiláctico?",
 "options": [
  "Sí, cefazolina por 7 días",
  "Sí, mientras tenga el tubo",
  "No se sugiere en este caso",
  "Sí, con cobertura anaerobia"
 ],
 "correct": 2,
 "whyCorrect": "La profilaxis no se sugiere con el procedimiento de descompresión. El beneficio se ve en las lesiones penetrantes.",
 "pearl": "Sí está indicada en lesiones penetrantes y cuando hay exploración quirúrgica.",
 "trap": "Asociar tubo de tórax con antibiótico obligatorio.",
 "cita": [
  {
   "donde": "Guía WSES-AAST 2025 de trauma de tórax, Profilaxis",
   "texto": "only patients with penetrating injuries can benefit from antibiotic prophylaxis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no hay indicación.",
  "No: la duración del tubo no la justifica.",
  "Correcta: es un trauma cerrado sin cirugía.",
  "No: no se requiere cobertura alguna."
 ]
},
{
 "id": "cir-c239",
 "tipo": "datos",
 "topic": "Trauma · Tórax: momento de fijar las costillas",
 "difficulty": "dificil",
 "src": "wses_torax25",
 "vignette": "Mujer de 58 años con tórax inestable, candidata a <span class='hy'>fijación quirúrgica de las costillas</span> y sin contraindicaciones. ¿Cuándo es mejor operarla?",
 "options": [
  "En las primeras 6 horas",
  "Entre las 48 y 72 horas",
  "Después de dos semanas",
  "Solo si falla el destete al mes"
 ],
 "correct": 1,
 "whyCorrect": "La estabilización quirúrgica se debe hacer dentro de las 48 a 72 horas. Si hay contraindicación, lo antes posible entre los días 3 y 7.",
 "pearl": "La analgesia adecuada sigue siendo parte del manejo, se opere o no.",
 "trap": "Dejar la fijación como último recurso.",
 "cita": [
  {
   "donde": "Guía WSES-AAST 2025 de trauma de tórax, Tórax inestable",
   "texto": "formed within 48–72 h after injury"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no se requiere esa urgencia.",
  "Correcta: es la ventana recomendada.",
  "No: se pierde el beneficio.",
  "No: no se espera tanto."
 ]
},
{
 "id": "cir-c240",
 "tipo": "conducta",
 "topic": "Trauma · Tórax: seudoquiste pulmonar traumático",
 "difficulty": "avanzada",
 "src": "wses_torax25",
 "vignette": "Joven de 17 años con trauma cerrado, hemoptisis leve y un <span class='hy'>seudoquiste pulmonar</span> en la tomografía, sin fiebre ni sangrado importante. ¿Qué haces?",
 "options": [
  "Lobectomía",
  "Drenaje percutáneo",
  "Manejo conservador con seguimiento",
  "Antibiótico y embolización arterial"
 ],
 "correct": 2,
 "whyCorrect": "Los quistes y seudoquistes postraumáticos se manejan de forma conservadora, vigilando cambios de tamaño o síntomas hasta que se resuelvan.",
 "pearl": "La cirugía se reserva para infección, sangrado grave o fracaso del manejo conservador.",
 "trap": "Operar una lesión que suele resolverse sola.",
 "cita": [
  {
   "donde": "Guía WSES-AAST 2025 de trauma de tórax, Seudoquiste",
   "texto": "lung cysts and pseudocysts should be managed conservatively"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es excesivo.",
  "No: no hay colección infectada.",
  "Correcta: no hay complicaciones.",
  "No: no hay sangrado que embolizar."
 ]
},
{
 "id": "cir-c241",
 "tipo": "diagnostico",
 "topic": "Cirugía pediátrica · Estenosis pilórica: prueba de elección",
 "difficulty": "basica",
 "src": "bjr_piloro22",
 "vignette": "Lactante de 5 semanas con <span class='hy'>vómito no bilioso en proyectil</span> después de cada toma, queda con hambre y no gana peso. No se palpa ninguna masa. ¿Qué estudio solicita para confirmar la sospecha?",
 "options": [
  "Ecografía abdominal del píloro",
  "Radiografía simple de abdomen",
  "Serie gastroduodenal con contraste",
  "Tomografía abdominal con contraste"
 ],
 "correct": 0,
 "whyCorrect": "La ecografía, hecha por personal con experiencia, es un método válido, no invasivo y permite observar directamente el canal pilórico.",
 "pearl": "El contraste digestivo se reserva para cuando la ecografía no define.",
 "trap": "Pedir primero un estudio con radiación porque no se palpa la oliva.",
 "cita": [
  {
   "donde": "Metaanálisis de diagnóstico de la estenosis pilórica (British Journal of Radiology, 2022), Discusión",
   "texto": "ultrasonography by an experienced ultrasonographer or (pediatric) radiologist is a valid method to diagnose IHPS"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: ve el canal pilórico y no irradia.",
  "No: se considera obsoleta para este diagnóstico.",
  "No: irradia y queda para ecografía no diagnóstica.",
  "No: no tiene un papel en esta sospecha."
 ]
},
{
 "id": "cir-c242",
 "tipo": "diagnostico",
 "topic": "Cirugía pediátrica · Estenosis pilórica: grosor muscular",
 "difficulty": "residencia",
 "src": "bjr_piloro22",
 "vignette": "Lactante de 6 semanas con vómito en proyectil. La ecografía muestra un <span class='hy'>músculo pilórico de 3,4 mm</span> de grosor, medido por un radiólogo con experiencia. ¿Cómo interpreta el hallazgo según la mejor evidencia agrupada?",
 "options": [
  "No confirma, porque el umbral útil es 4 mm",
  "Apoya el diagnóstico de estenosis pilórica",
  "No es interpretable sin una serie con contraste",
  "Descarta el diagnóstico por estar bajo 5 mm"
 ],
 "correct": 1,
 "whyCorrect": "Con un punto de corte de 3 mm la sensibilidad y la especificidad agrupadas superan a las obtenidas con 4 mm.",
 "pearl": "Con vómito compatible y ecografía positiva, el lactante pasa a corrección y cirugía.",
 "trap": "Aferrarse al corte de 4 mm y dejar pasar el caso.",
 "cita": [
  {
   "donde": "Metaanálisis de diagnóstico de la estenosis pilórica (British Journal of Radiology, 2022), Discusión",
   "texto": "We advise to use PMT ≥ 3 mm to confirm the diagnosis of IHPS."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el corte de 3 mm fue algo más exacto que 4 mm.",
  "Correcta: supera el corte aconsejado de 3 mm.",
  "No: la ecografía basta cuando es positiva.",
  "No: ese umbral no es un criterio usado."
 ]
},
{
 "id": "cir-c243",
 "tipo": "diagnostico",
 "topic": "Cirugía pediátrica · Estenosis pilórica: oliva ausente",
 "difficulty": "residencia",
 "src": "bjr_piloro22",
 "vignette": "Un interno descarta estenosis pilórica en un lactante con vómito en proyectil porque <span class='hy'>no palpó la oliva pilórica</span>. ¿Qué le responde?",
 "options": [
  "Que la palpación negativa la descarta con seguridad",
  "Que la palpación es muy sensible en manos actuales",
  "Que la oliva ausente no la descarta",
  "Que basta repetir la palpación al día siguiente"
 ],
 "correct": 2,
 "whyCorrect": "La sensibilidad de la palpación varía ampliamente, es limitada y parece haber empeorado con los años.",
 "pearl": "El signo clásico es útil si está, pero su ausencia no excluye nada.",
 "trap": "Cerrar el diagnóstico diferencial con el examen físico solo.",
 "cita": [
  {
   "donde": "Metaanálisis de diagnóstico de la estenosis pilórica (British Journal of Radiology, 2022), Discusión",
   "texto": "palpation of a pyloric ‘olive’ has limited sensitivity and that this appears to be worsening over time"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: su sensibilidad es limitada y variable.",
  "No: la sensibilidad ha ido disminuyendo.",
  "Correcta: se necesita ecografía.",
  "No: repetir el examen solo retrasa el diagnóstico."
 ]
},
{
 "id": "cir-c244",
 "tipo": "diagnostico",
 "topic": "Cirugía pediátrica · Estenosis pilórica: trastorno ácido-base",
 "difficulty": "basica",
 "src": "ajps_piloro22",
 "vignette": "Lactante de 7 semanas con <span class='hy'>10 días de vómito en proyectil</span> y deshidratación, con estenosis pilórica confirmada. ¿Qué alteración metabólica espera encontrar?",
 "options": [
  "Acidosis metabólica con cloro y potasio altos",
  "Acidosis metabólica con brecha aniónica alta",
  "Alcalosis respiratoria con sodio muy elevado",
  "Alcalosis metabólica con cloro y potasio bajos"
 ],
 "correct": 3,
 "whyCorrect": "La pérdida de ácido clorhídrico produce deshidratación y alcalosis metabólica hipoclorémica e hipopotasémica.",
 "pearl": "El cloro bajo limita la excreción de bicarbonato y sostiene la alcalosis.",
 "trap": "Suponer acidosis por ser un niño deshidratado que vomita.",
 "cita": [
  {
   "donde": "Estudio de corrección metabólica preoperatoria en estenosis pilórica (African Journal of Paediatric Surgery, 2022), Introducción",
   "texto": "Loss of hydrochloric acid (HCl) leads to dehydration and metabolic alkalosis with hypochloraemia and hypokalaemia."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se pierde ácido y el cloro baja.",
  "No: el trastorno primario es una alcalosis.",
  "No: el origen no es ventilatorio.",
  "Correcta: es el patrón por pérdida gástrica."
 ]
},
{
 "id": "cir-c245",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Estenosis pilórica: primer paso",
 "difficulty": "residencia",
 "src": "ajps_piloro22",
 "vignette": "Lactante de 6 semanas con ecografía positiva. Tiene <span class='hy'>pH 7,56, cloro 82 mmol/L y bicarbonato 36 mmol/L</span>, con signos de deshidratación. ¿Cuál es la conducta?",
 "options": [
  "Reanimar con líquidos IV y corregir electrolitos antes de operar",
  "Llevar a piloromiotomía de urgencia en las próximas dos horas",
  "Iniciar bicarbonato de sodio y operar en cuanto suba el sodio",
  "Dar fórmula espesada por sonda y diferir la cirugía un mes"
 ],
 "correct": 0,
 "whyCorrect": "La cirugía no es una urgencia inmediata: primero se restituyen líquidos y se corrigen cloro y potasio hasta normalizar el estado ácido-base.",
 "pearl": "Se recomienda reposición IV apropiada antes de la corrección quirúrgica.",
 "trap": "Operar de inmediato a un lactante alcalótico.",
 "cita": [
  {
   "donde": "Estudio de corrección metabólica preoperatoria en estenosis pilórica (African Journal of Paediatric Surgery, 2022), Introducción",
   "texto": "Appropriate fluid resuscitation with intravenous (IV) 0.45% saline is required before corrective surgery."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: la corrección metabólica precede a la cirugía.",
  "No: la anestesia en alcalosis franca es riesgosa.",
  "No: el bicarbonato agravaría la alcalosis.",
  "No: la obstrucción no se resuelve con la dieta."
 ]
},
{
 "id": "cir-c246",
 "tipo": "datos",
 "topic": "Cirugía pediátrica · Estenosis pilórica: listo para cirugía",
 "difficulty": "dificil",
 "src": "ajps_piloro22",
 "vignette": "Lactante con estenosis pilórica en reposición IV, hospitalizado en un centro que exige <span class='hy'>corrección metabólica antes de anestesiar</span>. ¿Con cuál control de gases y electrolitos puede programarse la cirugía?",
 "options": [
  "pH 7,44, bicarbonato 25, cloro 101, potasio normal",
  "pH 7,46, bicarbonato 34, cloro 99, potasio normal",
  "pH 7,48, bicarbonato 27, cloro 84, potasio normal",
  "pH 7,56, bicarbonato 25, cloro 101, potasio normal"
 ],
 "correct": 0,
 "whyCorrect": "En el estudio se operaba con pH menor de 7,5, bicarbonato menor de 28 mmol/L, cloro mayor de 95 mmol/L y potasio normal.",
 "pearl": "Basta un parámetro fuera de meta para seguir reponiendo.",
 "trap": "Fijarse solo en el pH y pasar por alto cloro o bicarbonato.",
 "cita": [
  {
   "donde": "Estudio de corrección metabólica preoperatoria en estenosis pilórica (African Journal of Paediatric Surgery, 2022), Métodos",
   "texto": "surgery was only carried out when metabolic derangements were within acceptable range, i.e., pH below 7.5, serum bicarbonate <28 mmol/L, chloride level more than 95 mmol/l and a normal serum potassium."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: todos los parámetros están en meta.",
  "No: el bicarbonato sigue alto.",
  "No: el cloro sigue bajo.",
  "No: el pH aún está alcalótico."
 ]
},
{
 "id": "cir-c247",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Estenosis pilórica: papel del cloro",
 "difficulty": "residencia",
 "src": "ajps_piloro22",
 "vignette": "En un lactante con estenosis pilórica y alcalosis hipoclorémica se discute la reposición. ¿Qué aporte es el que <span class='hy'>permite revertir la alcalosis</span>?",
 "options": [
  "El aporte de bicarbonato de sodio",
  "El aporte suficiente de cloro",
  "El aporte de gluconato de calcio",
  "El aporte de agua libre sin sales"
 ],
 "correct": 1,
 "whyCorrect": "La reposición de cloro permite excretar bicarbonato y revierte las alteraciones electrolíticas por pérdida de contenido gástrico.",
 "pearl": "El cloro total administrado se correlacionó con la rapidez de la corrección.",
 "trap": "Corregir solo volumen sin reponer cloro.",
 "cita": [
  {
   "donde": "Estudio de corrección metabólica preoperatoria en estenosis pilórica (African Journal of Paediatric Surgery, 2022), Introducción",
   "texto": "chloride administration can reverse the pattern of electrolyte abnormalities and metabolic alkalosis associated with loss of gastric content."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aumentaría la alcalosis que se quiere corregir.",
  "Correcta: sin cloro no se excreta el bicarbonato.",
  "No: no actúa sobre la alcalosis.",
  "No: no repone el ion perdido y diluye el sodio."
 ]
},
{
 "id": "cir-c248",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Estenosis pilórica: tratamiento definitivo",
 "difficulty": "basica",
 "src": "pedrep_piloro25",
 "vignette": "Lactante de 5 semanas con estenosis pilórica, ya <span class='hy'>hidratado y con electrolitos normales</span>. Los padres preguntan cuál es el tratamiento definitivo. ¿Qué les indica?",
 "options": [
  "Piloroplastia con resección",
  "Gastroyeyunostomía",
  "Piloromiotomía",
  "Dilatación endoscópica con balón"
 ],
 "correct": 2,
 "whyCorrect": "La piloromiotomía, que abre longitudinalmente la capa seromuscular hipertrófica, es el estándar de manejo.",
 "pearl": "Puede hacerse abierta o por laparoscopia.",
 "trap": "Proponer resecar o derivar cuando basta seccionar el músculo.",
 "cita": [
  {
   "donde": "Metaanálisis de piloromiotomía laparoscópica y abierta (Pediatric Reports, 2025), Introducción",
   "texto": "which is the gold standard for managing children with IHPS"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se requiere resecar el píloro.",
  "No: es una derivación innecesaria.",
  "Correcta: es el tratamiento de referencia.",
  "No: no es el manejo de referencia."
 ]
},
{
 "id": "cir-c249",
 "tipo": "datos",
 "topic": "Cirugía pediátrica · Estenosis pilórica: vía laparoscópica",
 "difficulty": "residencia",
 "src": "pedrep_piloro25",
 "vignette": "Se comparan las dos vías de piloromiotomía para un lactante en un centro con poca experiencia laparoscópica. ¿Qué desventaja mostró la <span class='hy'>laparoscopia</span> frente a la cirugía abierta?",
 "options": [
  "Más infecciones de la herida operatoria",
  "Más horas hasta la alimentación plena",
  "Mayor tasa de piloromiotomía incompleta",
  "Más reintervenciones con diferencia clara"
 ],
 "correct": 2,
 "whyCorrect": "La laparoscopia logró alimentación plena antes y tuvo menos infección de herida, pero más miotomías incompletas.",
 "pearl": "La experiencia del cirujano pesa en la elección de la vía.",
 "trap": "Creer que la vía mínimamente invasiva gana en todos los desenlaces.",
 "cita": [
  {
   "donde": "Metaanálisis de piloromiotomía laparoscópica y abierta (Pediatric Reports, 2025), Conclusiones",
   "texto": "LP is associated with a higher incidence of incomplete pyloromyotomy"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la laparoscopia tuvo menos infecciones.",
  "No: la laparoscopia la logró más pronto.",
  "Correcta: es su principal desventaja.",
  "No: la diferencia no fue significativa."
 ]
},
{
 "id": "cir-c250",
 "tipo": "diagnostico",
 "topic": "Cirugía pediátrica · Estenosis pilórica: vómito posoperatorio",
 "difficulty": "dificil",
 "src": "pedrep_piloro25",
 "vignette": "Lactante operado por laparoscopia hace 10 días. Persiste con <span class='hy'>vómito en proyectil tras cada toma, sin ganar peso</span>, con herida sana y abdomen blando. ¿Qué causa de reintervención debe sospechar primero?",
 "options": [
  "Hernia incisional encarcelada",
  "Piloromiotomía incompleta",
  "Infección del sitio operatorio",
  "Seroma de la pared abdominal"
 ],
 "correct": 1,
 "whyCorrect": "Las miotomías incompletas fueron la principal razón de reintervención, y se concentraron en la vía laparoscópica.",
 "pearl": "El vómito leve aislado puede verse tras la cirugía; la persistencia sin ganancia de peso obliga a estudiar.",
 "trap": "Atribuir un vómito obstructivo persistente a la herida.",
 "cita": [
  {
   "donde": "Metaanálisis de piloromiotomía laparoscópica y abierta (Pediatric Reports, 2025), Discusión",
   "texto": "Ten out of sixteen reoperations were due to incomplete pyloromyotomies"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: daría una masa dolorosa en la herida.",
  "Correcta: la obstrucción persiste.",
  "No: la herida está sana.",
  "No: no produce obstrucción gástrica."
 ]
},
{
 "id": "cir-c251",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Estenosis pilórica: ecografía negativa",
 "difficulty": "avanzada",
 "src": "bjr_piloro22",
 "vignette": "Prematuro pequeño para su edad, con vómito en proyectil que persiste; la <span class='hy'>primera ecografía no cumple criterios</span> de estenosis pilórica. Está estable. ¿Qué conducta es la adecuada?",
 "options": [
  "Descartar la estenosis y dar de alta con fórmula",
  "Llevar a cirugía exploratoria sin más estudios",
  "Pedir tomografía abdominal para aclarar el caso",
  "Repetir la ecografía en un par de días"
 ],
 "correct": 3,
 "whyCorrect": "Los lactantes con bajo peso o poca edad pueden no alcanzar todavía los criterios, por lo que se sugiere repetir la ecografía.",
 "pearl": "Los puntos de corte se derivan sobre todo de nacidos a término.",
 "trap": "Dar por excluido el diagnóstico con una sola ecografía en un prematuro.",
 "cita": [
  {
   "donde": "Metaanálisis de diagnóstico de la estenosis pilórica (British Journal of Radiology, 2022), Discusión",
   "texto": "infants with low (birth)weight and age might not meet the diagnostic criteria and suggest in these cases repeated sonography after a couple of days"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la prueba inicial puede ser falsamente negativa.",
  "No: no se opera sin diagnóstico.",
  "No: la tomografía no tiene papel aquí.",
  "Correcta: el músculo puede engrosar después."
 ]
},
{
 "id": "cir-c252",
 "tipo": "conducta",
 "topic": "Colon · Poliposis adenomatosa: a quién hacer panel genético",
 "difficulty": "residencia",
 "src": "acg_polip26",
 "vignette": "Hombre de 48 años sin antecedentes familiares conocidos, con <span class='hy'>24 adenomas</span> acumulados en sus colonoscopias. ¿Cuál es el siguiente paso?",
 "options": [
  "Colonoscopia de control en 10 años",
  "Estudiar solo el gen APC",
  "Panel multigénico germinal",
  "Colectomía antes de estudiarlo"
 ],
 "correct": 2,
 "whyCorrect": "Con 20 o más adenomas acumulados se recomienda el panel multigénico germinal; con 10 a 19 se sugiere.",
 "pearl": "El panel mínimo incluye APC, MUTYH y los genes de reparación, entre otros.",
 "trap": "Contar solo los pólipos de la última colonoscopia.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Recomendación 1",
   "texto": "cumulative lifetime adenomatous colorectal polyps, we"
  },
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Recomendación 1",
   "texto": "recommend MGPT to evaluate for the presence of a germline pathogenic variant"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el riesgo de cáncer obliga a estudiar antes.",
  "No: deja por fuera otros genes causales.",
  "Correcta: es la recomendación fuerte.",
  "No: primero se define la causa y la carga."
 ]
},
{
 "id": "cir-c253",
 "tipo": "diagnostico",
 "topic": "Colon · Poliposis adenomatosa: manifestaciones extracolónicas",
 "difficulty": "residencia",
 "src": "acg_polip26",
 "vignette": "Joven con un <span class='hy'>tumor desmoide</span> mesentérico e hipertrofia bilateral del epitelio pigmentario de la retina. ¿Qué gen debe estudiarse?",
 "options": [
  "STK11",
  "MUTYH",
  "MLH1",
  "APC"
 ],
 "correct": 3,
 "whyCorrect": "Desmoides, carcinoma tiroideo cribiforme morular, hipertrofia pigmentaria retiniana bilateral o múltiple y hepatoblastoma indican estudiar APC.",
 "pearl": "Estas manifestaciones pueden preceder a los pólipos.",
 "trap": "Esperar a la colonoscopia para sospechar la poliposis familiar.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Recomendación 3",
   "texto": "features of FAP including desmoid"
  },
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Recomendación 3",
   "texto": "we recommend germline APC testing"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: causa otro síndrome polipósico.",
  "No: su poliposis no se anuncia así.",
  "No: se asocia al síndrome de Lynch.",
  "Correcta: corresponde a poliposis adenomatosa familiar."
 ]
},
{
 "id": "cir-c254",
 "tipo": "diagnostico",
 "topic": "Colon · Poliposis adenomatosa: panel negativo",
 "difficulty": "dificil",
 "src": "acg_polip26",
 "vignette": "Mujer con <span class='hy'>14 adenomas</span> acumulados y panel multigénico germinal <span class='hy'>negativo</span>. ¿Cómo se clasifica?",
 "options": [
  "Síndrome de Lynch sin variante hallada",
  "Poliposis adenomatosa familiar atenuada",
  "Poliposis colónica de causa no conocida",
  "Poliposis asociada al gen MUTYH"
 ],
 "correct": 2,
 "whyCorrect": "Diez o más adenomas acumulados con panel negativo cumplen criterios de poliposis colónica de etiología no conocida.",
 "pearl": "Con 20 o más conviene colonoscopia cada 1 a 3 años.",
 "trap": "Asignar un síndrome genético sin variante que lo respalde.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Concepto clave 6",
   "texto": "cumulative colorectal adenomas and negative multigene panel testing meet criteria for CPUE"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se define por el número de adenomas.",
  "No: requiere una variante de APC o el fenotipo familiar.",
  "Correcta: es la categoría descrita.",
  "No: exigiría variantes en MUTYH."
 ]
},
{
 "id": "cir-c255",
 "tipo": "datos",
 "topic": "Colon · Poliposis adenomatosa: inicio de colonoscopia en la forma clásica",
 "difficulty": "residencia",
 "src": "acg_polip26",
 "vignette": "Niño asintomático cuya madre tiene poliposis adenomatosa familiar <span class='hy'>clásica</span>. ¿A qué edad debe hacerse la primera colonoscopia?",
 "options": [
  "Entre los 2 y 5 años",
  "Entre los 10 y 15 años",
  "Entre los 20 y 25 años",
  "Entre los 45 y 50 años"
 ],
 "correct": 1,
 "whyCorrect": "En la forma clásica la colonoscopia basal se hace entre los 10 y 15 años y se repite cada 1 a 3 años.",
 "pearl": "En la forma atenuada o por MUTYH se empieza a los 18 a 20 años.",
 "trap": "Esperar a la edad del tamizaje de la población general.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Concepto clave 7",
   "texto": "should undergo baseline colonoscopy by age 10"
  },
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Concepto clave 7",
   "texto": "and continue colonoscopy every 1"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es antes de lo indicado.",
  "Correcta: es la edad recomendada.",
  "No: corresponde al inicio de la endoscopia alta.",
  "No: es el tamizaje de riesgo promedio."
 ]
},
{
 "id": "cir-c256",
 "tipo": "conducta",
 "topic": "Colon · Poliposis adenomatosa: rectosigma poco comprometido",
 "difficulty": "dificil",
 "src": "acg_polip26",
 "vignette": "Paciente con poliposis familiar que requiere cirugía y tiene <span class='hy'>8 adenomas en el recto</span>. ¿Qué procedimiento se sugiere?",
 "options": [
  "Colectomía segmentaria del tramo afectado",
  "Proctocolectomía total con reservorio ileal",
  "Proctocolectomía total con ileostomía terminal",
  "Colectomía total con anastomosis ileorrectal"
 ],
 "correct": 3,
 "whyCorrect": "Con recto respetado (20 adenomas o menos) se sugiere colectomía total con anastomosis ileorrectal para mejorar la calidad de vida.",
 "pearl": "El recto conservado exige endoscopia anual.",
 "trap": "Proponer la cirugía más extensa a todo paciente.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Recomendación 5",
   "texto": "In individuals with rectal sparing FAP"
  },
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Recomendación 5",
   "texto": "suggest total colectomy and ileorectal anastomosis over total proctocolectomy and ileal pouch anal anastomosis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no reduce el riesgo del colon restante.",
  "No: se prefiere con más de 20 adenomas rectales.",
  "No: es más mutilante de lo necesario.",
  "Correcta: preserva la función."
 ]
},
{
 "id": "cir-c257",
 "tipo": "conducta",
 "topic": "Colon · Poliposis adenomatosa: recto muy comprometido",
 "difficulty": "dificil",
 "src": "acg_polip26",
 "vignette": "Hombre de 28 años con poliposis familiar e innumerables pólipos, <span class='hy'>más de 20 en el recto</span>. Prioriza reducir el riesgo de cáncer rectal. ¿Qué cirugía se sugiere?",
 "options": [
  "Colectomía total con anastomosis ileorrectal",
  "Proctocolectomía total con reservorio ileoanal",
  "Hemicolectomía derecha con vigilancia anual",
  "Resecciones endoscópicas y sulindaco"
 ],
 "correct": 1,
 "whyCorrect": "Con más de 20 adenomas rectales se sugiere proctocolectomía total con anastomosis del reservorio ileal al ano en quien priorice reducir el riesgo de proctectomía secundaria y cáncer rectal.",
 "pearl": "La decisión pesa el riesgo oncológico contra el resultado funcional.",
 "trap": "Conservar un recto muy poliposo.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Recomendación 4",
   "texto": "We suggest total proctocolectomy with ileal pouch anal anastomosis over total colectomy with ileorectal anastomosis in individuals with FAP who have"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: deja un recto de alto riesgo.",
  "Correcta: retira colon y recto.",
  "No: deja la mayor parte de la mucosa en riesgo.",
  "No: no sustituye la cirugía indicada."
 ]
},
{
 "id": "cir-c258",
 "tipo": "conducta",
 "topic": "Colon · Poliposis adenomatosa: quimioprevención",
 "difficulty": "residencia",
 "src": "acg_polip26",
 "vignette": "Paciente con poliposis familiar y <span class='hy'>colectomía ya indicada</span> pide tomar celecoxib en lugar de operarse. ¿Qué le respondes?",
 "options": [
  "Aceptar y repetir colonoscopia en un año",
  "No reemplaza la colectomía indicada",
  "Aceptar si combina celecoxib y sulindaco",
  "Aceptar mientras no tenga síntomas"
 ],
 "correct": 1,
 "whyCorrect": "Hay recomendación fuerte contra usar quimioprevención como reemplazo de la colectomía cuando la cirugía está indicada.",
 "pearl": "Puede ser un complemento de la vigilancia endoscópica en casos seleccionados.",
 "trap": "Confundir reducción de pólipos con prevención demostrada del cáncer.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Recomendación 6",
   "texto": "We recommend against chemoprevention as a replacement for colectomy in patients with"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: retrasa un tratamiento necesario.",
  "Correcta: es solo un complemento.",
  "No: ninguna combinación la sustituye.",
  "No: el cáncer puede ser asintomático."
 ]
},
{
 "id": "cir-c259",
 "tipo": "datos",
 "topic": "Colon · Poliposis adenomatosa: vigilancia duodenal según Spigelman",
 "difficulty": "dificil",
 "src": "acg_polip26",
 "vignette": "Paciente con poliposis familiar cuya endoscopia muestra poliposis duodenal <span class='hy'>Spigelman III</span>. ¿En cuánto tiempo se repite?",
 "options": [
  "En 3 a 6 meses",
  "En 6 a 12 meses",
  "En 2 a 3 años",
  "En 3 a 5 años"
 ],
 "correct": 1,
 "whyCorrect": "Los intervalos sugeridos son: estadio 0 cada 3 a 5 años, I cada 3, II cada 2 a 3, III cada 6 a 12 meses y IV cada 3 a 6 meses.",
 "pearl": "La papila duodenal debe visualizarse en la vigilancia.",
 "trap": "Usar el mismo intervalo para todos los estadios.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Recomendación 9",
   "texto": "6–12 mo for SS III, and every 3–6 mo for SS IV"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es el intervalo del estadio IV.",
  "Correcta: es el del estadio III.",
  "No: es el del estadio II.",
  "No: es el del estadio 0."
 ]
},
{
 "id": "cir-c260",
 "tipo": "conducta",
 "topic": "Colon · Poliposis adenomatosa: adenoma duodenal grande",
 "difficulty": "residencia",
 "src": "acg_polip26",
 "vignette": "Endoscopia de vigilancia: adenoma duodenal de <span class='hy'>14 mm</span> en un paciente con poliposis familiar. ¿Qué se sugiere?",
 "options": [
  "Iniciar quimioprevención y no resecar",
  "Vigilar de nuevo en 3 a 5 años",
  "Intervenirlo en lugar de solo vigilar",
  "Duodenopancreatectomía de entrada"
 ],
 "correct": 2,
 "whyCorrect": "Con adenomas duodenales mayores de 10 mm o con displasia de alto grado se sugiere intervención terapéutica; endoscópica o quirúrgica se individualiza.",
 "pearl": "La experiencia endoscópica disponible pesa en la elección.",
 "trap": "Saltar a cirugía mayor o limitarse a observar.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Recomendación 10",
   "texto": "we suggest therapeutic intervention over surveillance alone."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: los fármacos no suplen la resección.",
  "No: el intervalo es demasiado largo para esta lesión.",
  "Correcta: supera el umbral para tratar.",
  "No: no es el primer paso obligado."
 ]
},
{
 "id": "cir-c261",
 "tipo": "datos",
 "topic": "Colon · Poliposis adenomatosa: inicio de endoscopia alta",
 "difficulty": "basica",
 "src": "acg_polip26",
 "vignette": "Joven de 16 años con poliposis adenomatosa familiar en seguimiento del colon. ¿Cuándo debe iniciar la <span class='hy'>vigilancia endoscópica alta</span>, sin antecedentes familiares de inicio precoz?",
 "options": [
  "Entre los 20 y 25 años",
  "Entre los 30 y 35 años",
  "Entre los 40 y 45 años",
  "Solo si aparecen síntomas"
 ],
 "correct": 0,
 "whyCorrect": "La vigilancia alta se inicia a los 20 a 25 años en poliposis familiar clásica o atenuada, y a los 30 a 35 en la asociada a MUTYH.",
 "pearl": "Puede adelantarse según el fenotipo familiar.",
 "trap": "Ocuparse solo del colon.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Concepto clave 19",
   "texto": "Upper endoscopic surveillance should begin at age 20"
  },
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Concepto clave 19",
   "texto": "35 yr in MAP, or earlier based on the upper gastrointestinal phenotype"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la edad recomendada.",
  "No: corresponde a la forma por MUTYH.",
  "No: es demasiado tarde.",
  "No: los adenomas duodenales son silentes."
 ]
},
{
 "id": "cir-c262",
 "tipo": "conducta",
 "topic": "Colon · Poliposis adenomatosa: seguimiento tras anastomosis",
 "difficulty": "basica",
 "src": "acg_polip26",
 "vignette": "Mujer operada de colectomía total con <span class='hy'>anastomosis ileorrectal</span> por poliposis. ¿Con qué frecuencia mínima sugieres la endoscopia baja?",
 "options": [
  "Cada año",
  "Cada 3 años",
  "Cada 5 años",
  "No requiere más"
 ],
 "correct": 0,
 "whyCorrect": "Tras anastomosis ileorrectal o reservorio ileal se sugiere endoscopia baja anual, con intervalos menores según tamaño, histología o número.",
 "pearl": "El reservorio también desarrolla adenomas.",
 "trap": "Creer que la cirugía termina la vigilancia.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Concepto clave 13",
   "texto": "who have undergone IPAA or IRA annual lower endoscopy is suggested."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la frecuencia sugerida.",
  "No: deja demasiado tiempo al recto remanente.",
  "No: es insuficiente.",
  "No: persiste el riesgo de cáncer."
 ]
},
{
 "id": "cir-c263",
 "tipo": "conducta",
 "topic": "Colon · Poliposis adenomatosa: riesgo tiroideo",
 "difficulty": "dificil",
 "src": "acg_polip26",
 "vignette": "Adolescente de 17 años con poliposis adenomatosa familiar, sin nódulos palpables. ¿Qué estudio <span class='hy'>basal</span> adicional debe considerarse antes de los 18 años?",
 "options": [
  "Ecografía testicular",
  "Tomografía abdominal de rutina",
  "Resonancia magnética cerebral",
  "Ecografía de tiroides"
 ],
 "correct": 3,
 "whyCorrect": "Por el riesgo de cáncer de tiroides se considera una ecografía tiroidea basal a los 18 años; si es normal, repetir en 5 años.",
 "pearl": "No se recomienda tamizaje imagenológico rutinario de desmoides ni adrenales.",
 "trap": "Pedir tomografías de rutina en vez de la ecografía.",
 "cita": [
  {
   "donde": "Poliposis adenomatosa colorrectal (ACG, 2026), Concepto clave 26",
   "texto": "a baseline thyroid ultrasound should be considered by age 18 yr"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es parte de la vigilancia.",
  "No: no se usa como tamizaje.",
  "No: no está indicada sin síntomas.",
  "Correcta: busca el cáncer tiroideo asociado."
 ]
},
{
 "id": "cir-c264",
 "tipo": "conducta",
 "topic": "Perioperatorio · Sonda nasogástrica: obstrucción por bridas",
 "difficulty": "basica",
 "src": "jamasurg_sng26",
 "vignette": "Mujer con laparotomía previa, vómito y distensión. La tomografía muestra obstrucción de intestino delgado por bridas <span class='hy'>sin isquemia</span> ni peritonitis. ¿Cuál es el manejo inicial?",
 "options": [
  "Colonoscopia descompresiva",
  "Laparotomía de urgencia sin ensayo previo",
  "Procinéticos y reinicio de la vía oral",
  "Sonda, líquidos y vigilancia seriada"
 ],
 "correct": 3,
 "whyCorrect": "Sin estrangulación, isquemia ni peritonitis, el manejo no operatorio con descompresión resuelve cerca del 75% de las obstrucciones por adherencias.",
 "pearl": "Se acompaña de líquidos intravenosos, reposo intestinal y examen seriado.",
 "trap": "Operar toda obstrucción por bridas de entrada.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Obstrucción adherencial",
   "texto": "In general, nonoperative management with NG tube decompression resolves about 75% of adhesive small-bowel obstructionswithoutischemia,strangulationorperitonitis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no descomprime el intestino delgado.",
  "No: se reserva para compromiso intestinal o fracaso.",
  "No: la vía oral empeora la distensión.",
  "Correcta: resuelve la mayoría de los casos."
 ]
},
{
 "id": "cir-c265",
 "tipo": "datos",
 "topic": "Perioperatorio · Sonda nasogástrica: duración del manejo no operatorio",
 "difficulty": "residencia",
 "src": "jamasurg_sng26",
 "vignette": "En una obstrucción adherencial sin signos de alarma manejada con sonda, ¿cuánto suele durar el <span class='hy'>ensayo no operatorio</span> antes de decidir cirugía?",
 "options": [
  "De 6 a 12 horas",
  "De 48 a 72 horas",
  "De 5 a 7 días",
  "De 10 a 14 días"
 ],
 "correct": 1,
 "whyCorrect": "Suele darse un ensayo de 48 a 72 horas para ver signos claros de resolución.",
 "pearl": "Cualquier signo de isquemia cambia la conducta de inmediato.",
 "trap": "Prolongar la observación sin un plazo.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Obstrucción adherencial",
   "texto": "Patients are generally given a trial of nonoperative management of 48 to 72 hours to show clear signs of resolution of the obstruction"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es muy poco para juzgar.",
  "Correcta: es el plazo habitual.",
  "No: retrasa una cirugía necesaria.",
  "No: excede ampliamente lo seguro."
 ]
},
{
 "id": "cir-c266",
 "tipo": "conducta",
 "topic": "Perioperatorio · Sonda nasogástrica: contraste hidrosoluble",
 "difficulty": "dificil",
 "src": "jamasurg_sng26",
 "vignette": "Paciente con obstrucción adherencial descomprimido por sonda; se instila contraste hidrosoluble y se pinza. ¿Cuándo tomas la <span class='hy'>radiografía</span> para ver si llegó al colon?",
 "options": [
  "A los 30 minutos",
  "A las 2 a 4 horas",
  "A las 12 a 24 horas",
  "A las 72 horas"
 ],
 "correct": 2,
 "whyCorrect": "Tras la descompresión se administra el contraste, se pinza 2 horas y la radiografía se toma de 12 a 24 horas después.",
 "pearl": "Su valor principal es diagnóstico y acortar la estancia.",
 "trap": "Declarar obstrucción completa antes de tiempo.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Contraste",
   "texto": "Plain radiographic imaging is performed 12 to 24 hours after contrast ad- ministration to see if contrast reaches the colon"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el contraste no ha tenido tiempo.",
  "No: aún es precoz.",
  "Correcta: es la ventana descrita.",
  "No: demora la decisión."
 ]
},
{
 "id": "cir-c267",
 "tipo": "conducta",
 "topic": "Perioperatorio · Sonda nasogástrica: uso rutinario tras cirugía electiva",
 "difficulty": "residencia",
 "src": "jamasurg_sng26",
 "vignette": "Hombre sometido a colectomía electiva sin complicaciones, sin vómito. El residente propone dejar la sonda hasta el primer flato. ¿Qué conducta es mejor?",
 "options": [
  "Mantener la sonda hasta que canalice gases",
  "Retirarla y no usarla de forma rutinaria",
  "Dejarla 72 horas y luego pinzarla",
  "Conectarla a succión continua por un día"
 ],
 "correct": 1,
 "whyCorrect": "El uso rutinario tras cirugía gastrointestinal electiva es innecesario y puede asociarse a más complicaciones; se reserva para quien la necesite.",
 "pearl": "Encaja con los protocolos de recuperación acelerada (ERAS).",
 "trap": "Creer que la sonda protege la anastomosis.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Posoperatorio",
   "texto": "routine use of an NG tube following elec- tive gastrointestinal surgery may not only be unnecessary, but may also be associated with increased complications"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: retrasa la recuperación intestinal.",
  "Correcta: la sonda queda para rescate.",
  "No: prolonga sin beneficio.",
  "No: aumenta molestias y pérdidas."
 ]
},
{
 "id": "cir-c268",
 "tipo": "conducta",
 "topic": "Perioperatorio · Sonda nasogástrica: confirmación antes de alimentar",
 "difficulty": "basica",
 "src": "jamasurg_sng26",
 "vignette": "Se colocó una sonda nasogástrica a un paciente obnubilado y se va a iniciar <span class='hy'>nutrición enteral</span>. ¿Cómo confirmas su posición?",
 "options": [
  "Auscultando mientras se insufla aire",
  "Observando el color de lo aspirado",
  "Con radiografía de tórax y abdomen",
  "Revisando la longitud introducida"
 ],
 "correct": 2,
 "whyCorrect": "Si la sonda se usará para alimentar o instilar, se confirma con radiografía, con la punta visible bajo el diafragma; la auscultación no es confiable.",
 "pearl": "Para descompresión, el contenido gástrico claro puede bastar.",
 "trap": "Confiar en el ruido al insuflar aire.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Verificación",
   "texto": "if tubes are being used for enteric feeding or instillation of anything, chest and abdominal radiography should be obtained to confirm the tube’s position"
  },
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Verificación",
   "texto": "Auscultationwithairinsufflationisunreliableand can often be misleading."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: puede engañar aun con la sonda en la vía aérea.",
  "No: no basta para alimentar.",
  "Correcta: es obligatoria antes de instilar.",
  "No: no excluye una vía errónea."
 ]
},
{
 "id": "cir-c269",
 "tipo": "conducta",
 "topic": "Perioperatorio · Sonda nasogástrica: sospecha de perforación",
 "difficulty": "dificil",
 "src": "jamasurg_sng26",
 "vignette": "Tras colocar una sonda con resistencia, aparece dolor torácico y enfisema subcutáneo en el cuello. Se sospecha <span class='hy'>perforación</span>. ¿Qué haces con la sonda?",
 "options": [
  "Retirarla de inmediato y repetir el intento",
  "Conectarla a succión de alta presión",
  "Avanzarla para sellar la perforación",
  "Dejarla, pedir tomografía y avisar a cirugía"
 ],
 "correct": 3,
 "whyCorrect": "Ante sospecha de perforación la sonda se deja en su lugar, se obtiene tomografía y se pide valoración quirúrgica inmediata.",
 "pearl": "La clave preventiva es no forzar.",
 "trap": "Retirarla por reflejo y volver a intentar.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Complicaciones",
   "texto": "If suspected, the tube should be left inplaceandcomputedtomographyimagingshouldbeobtained,and immediate surgical consultation is necessary"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: puede agravar la lesión.",
  "No: aumentaría el daño.",
  "No: extendería la perforación.",
  "Correcta: estudia sin movilizarla."
 ]
},
{
 "id": "cir-c270",
 "tipo": "conducta",
 "topic": "Perioperatorio · Sonda nasogástrica: trauma facial",
 "difficulty": "residencia",
 "src": "jamasurg_sng26",
 "vignette": "Motociclista con fractura <span class='hy'>Le Fort III</span> inestable, intubado, que requiere descompresión gástrica. ¿Qué vía eliges?",
 "options": [
  "Sonda nasogástrica por la narina menos lesionada",
  "Sonda orogástrica",
  "Sonda nasoyeyunal a ciegas",
  "Gastrostomía quirúrgica de urgencia"
 ],
 "correct": 1,
 "whyCorrect": "En trauma facial inestable existe riesgo de paso intracraneal por la lámina cribosa; se usa la vía orogástrica.",
 "pearl": "Lo mismo ante fractura de base de cráneo o cirugía transesfenoidal previa.",
 "trap": "Usar la narina «sana» sin pensar en la base del cráneo.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Contraindicaciones",
   "texto": "Risk of intracranial tube passage through disrupted cribriform plate; use orogastric route or defer until cleared"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el riesgo está en el trayecto nasal.",
  "Correcta: evita la base del cráneo.",
  "No: tiene el mismo riesgo.",
  "No: es desproporcionada para descomprimir."
 ]
},
{
 "id": "cir-c271",
 "tipo": "datos",
 "topic": "Perioperatorio · Sonda nasogástrica: longitud a introducir",
 "difficulty": "basica",
 "src": "jamasurg_sng26",
 "vignette": "¿Qué <span class='hy'>referencias anatómicas</span> se miden para estimar la longitud de una sonda nasogástrica antes de insertarla?",
 "options": [
  "Nariz, lóbulo de la oreja y apéndice xifoides",
  "Nariz, comisura labial y ombligo",
  "Boca, ángulo mandibular y horquilla esternal",
  "Nariz, mentón y ángulo de Louis"
 ],
 "correct": 0,
 "whyCorrect": "Se mide de la punta de la nariz al lóbulo de la oreja y de allí al apéndice xifoides.",
 "pearl": "Sentado a 60 a 90 grados facilita el paso y reduce la aspiración.",
 "trap": "Introducirla sin medir.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Inserción",
   "texto": "the tip of the nose to the earlobe, then down to the xiphoid pro- cess"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: estima la llegada al estómago.",
  "No: sobra longitud y las referencias no corresponden.",
  "No: quedaría en el esófago.",
  "No: quedaría demasiado corta."
 ]
},
{
 "id": "cir-c272",
 "tipo": "diagnostico",
 "topic": "Perioperatorio · Sonda nasogástrica: trastorno metabólico por succión",
 "difficulty": "residencia",
 "src": "jamasurg_sng26",
 "vignette": "Paciente con sonda a succión y <span class='hy'>2 litros diarios</span> de drenaje, sin reposición de pérdidas. ¿Qué alteración esperas?",
 "options": [
  "Alcalosis respiratoria con hipocalcemia",
  "Acidosis metabólica con hiperpotasemia",
  "Alcalosis metabólica con hipopotasemia",
  "Acidosis láctica con hipernatriuria"
 ],
 "correct": 2,
 "whyCorrect": "La succión del contenido gástrico produce hipopotasemia, alcalosis metabólica y depleción de volumen.",
 "pearl": "Las pérdidas se reponen además de los líquidos de mantenimiento, con atención al potasio.",
 "trap": "Reponer solo mantenimiento.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Complicaciones",
   "texto": "Suctionofgastriccontentscan lead to hypokalemia, metabolic alkalosis, and volume depletion"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el efecto de la succión.",
  "No: es el patrón contrario.",
  "Correcta: se pierden ácido y volumen.",
  "No: no se explica por el drenaje gástrico."
 ]
},
{
 "id": "cir-c273",
 "tipo": "datos",
 "topic": "Perioperatorio · Sonda nasogástrica: presión de succión",
 "difficulty": "residencia",
 "src": "jamasurg_sng26",
 "vignette": "¿Qué <span class='hy'>presión de succión</span> suele emplearse para descomprimir con una sonda nasogástrica?",
 "options": [
  "5 a 15 mmHg",
  "40 a 80 mmHg",
  "150 a 200 mmHg",
  "250 a 300 mmHg"
 ],
 "correct": 1,
 "whyCorrect": "Se usa habitualmente entre 40 y 80 mmHg, suficiente para descomprimir con menor riesgo de lesión mucosa.",
 "pearl": "La succión intermitente descomprime igual y puede lesionar menos.",
 "trap": "Usar la máxima presión de la pared.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Manejo",
   "texto": "the pressure typically is set between 40 and 80 mm Hg or 50 to 110 cm H2O"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no drenaría bien.",
  "Correcta: rango habitual.",
  "No: lesiona la mucosa.",
  "No: es excesiva."
 ]
},
{
 "id": "cir-c274",
 "tipo": "conducta",
 "topic": "Perioperatorio · Sonda nasogástrica: alimentación sin intubación",
 "difficulty": "dificil",
 "src": "jamasurg_sng26",
 "vignette": "Anciano <span class='hy'>no intubado</span>, con alto riesgo de broncoaspiración, necesita soporte enteral por semanas. ¿Qué estrategia es preferible?",
 "options": [
  "Alimentar por sonda nasogástrica en bolos",
  "Alimentar por la sonda de descompresión",
  "Nutrición parenteral como primera opción",
  "Alimentar con sonda pospilórica"
 ],
 "correct": 3,
 "whyCorrect": "La alimentación prepilórica se asocia a más complicaciones pulmonares y debe evitarse en no intubados; la ubicación ideal es pospilórica.",
 "pearl": "En intubados la vía nasogástrica permite empezar antes.",
 "trap": "Usar la sonda gástrica por ser más fácil.",
 "cita": [
  {
   "donde": "Sonda nasogástrica (JAMA Surgery, 2026), Alimentación",
   "texto": "suggest that prepyloric feeding is associated with an increased rate of pulmonary complications and pneumonia; thus this strategy should generally be avoided in nonintubated patients."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aumenta el riesgo de neumonía.",
  "No: está diseñada para drenar y queda en el estómago.",
  "No: el intestino funcional se prefiere.",
  "Correcta: disminuye la aspiración."
 ]
},
{
 "id": "cir-c275",
 "tipo": "diagnostico",
 "topic": "Tórax · Catéter pigtail: qué líquido drena mal",
 "difficulty": "residencia",
 "src": "jamasurg_pig26",
 "vignette": "Paciente con derrame pleural <span class='hy'>espeso y turbio</span> tiene un catéter de 8,5 French que casi no drena, sin acodaduras. ¿Qué explica mejor la falla?",
 "options": [
  "El calibre pequeño limita el flujo de líquidos viscosos",
  "La succión colapsa la luz de los catéteres delgados",
  "El catéter curvo impide drenar líquidos pleurales",
  "El derrame se resolvió y ya no queda líquido"
 ],
 "correct": 0,
 "whyCorrect": "Por la ley de Poiseuille el flujo depende mucho del radio; los catéteres delgados se obstruyen y rinden menos con líquidos viscosos.",
 "pearl": "Un calibre mayor de pigtail mitiga el problema.",
 "trap": "Suponer que la falta de drenaje significa resolución.",
 "cita": [
  {
   "donde": "Catéter pigtail (JAMA Surgery, 2026), Flujo",
   "texto": "pigtail catheters may become clogged and function less effectively when used with higher-viscosity fluids."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la limitación física descrita.",
  "No: la succión no causa ese efecto.",
  "No: la forma curva no impide drenar.",
  "No: el líquido espeso sigue presente."
 ]
},
{
 "id": "cir-c276",
 "tipo": "conducta",
 "topic": "Tórax · Catéter pigtail: hemotórax traumático",
 "difficulty": "dificil",
 "src": "jamasurg_pig26",
 "vignette": "Hombre estable con <span class='hy'>hemotórax traumático</span>. ¿Qué se sabe del catéter de 14 French frente a un tubo de gran calibre?",
 "options": [
  "Falla tres veces más que el tubo grueso",
  "Falla de forma similar y duele menos al insertarlo",
  "Está contraindicado en sangre de origen traumático",
  "Duele más y drena menos que el tubo grueso"
 ],
 "correct": 1,
 "whyCorrect": "Un ensayo aleatorizado encontró tasas de falla sin diferencia significativa y menos dolor de inserción con el catéter de 14 French.",
 "pearl": "La inestabilidad o el hemotórax masivo sí inclinan al tubo grueso.",
 "trap": "Exigir un tubo grueso para toda sangre pleural.",
 "cita": [
  {
   "donde": "Catéter pigtail (JAMA Surgery, 2026), Ensayo en trauma",
   "texto": "found that pigtail catheters were as effective as large-bore chest tubes with no significant dif- ference in failure rates"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hubo diferencia significativa.",
  "Correcta: resume el hallazgo del ensayo.",
  "No: no está contraindicado en el paciente estable.",
  "No: dolió menos."
 ]
},
{
 "id": "cir-c277",
 "tipo": "conducta",
 "topic": "Tórax · Catéter pigtail: cuándo preferir tubo grueso",
 "difficulty": "residencia",
 "src": "jamasurg_pig26",
 "vignette": "Cuatro pacientes necesitan drenaje pleural. ¿En cuál conviene más un <span class='hy'>tubo de gran calibre</span>?",
 "options": [
  "Neumotórax espontáneo primario estable",
  "Derrame trasudativo en paciente estable",
  "Hemotórax masivo con inestabilidad hemodinámica",
  "Derrame exudativo simple de baja viscosidad"
 ],
 "correct": 2,
 "whyCorrect": "La inestabilidad que exige drenaje, el hemotórax masivo y a veces los derrames gruesos organizados favorecen el tubo de gran calibre.",
 "pearl": "La viscosidad y la velocidad de drenaje guían la elección.",
 "trap": "Poner un catéter delgado cuando urge evacuar mucho volumen.",
 "cita": [
  {
   "donde": "Catéter pigtail (JAMA Surgery, 2026), Elección del calibre",
   "texto": "large-bore chest tube drainage, including hemodynamic instability requiring drainage, massive hemothorax"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se prefiere el calibre pequeño.",
  "No: el pigtail es de primera línea.",
  "Correcta: requiere evacuación rápida.",
  "No: el pigtail drena bien."
 ]
},
{
 "id": "cir-c278",
 "tipo": "conducta",
 "topic": "Tórax · Catéter pigtail: sitio de punción en el borde costal",
 "difficulty": "basica",
 "src": "jamasurg_pig26",
 "vignette": "Vas a insertar un pigtail con técnica de Seldinger. ¿Por dónde debe pasar la <span class='hy'>aguja respecto a la costilla</span>?",
 "options": [
  "Entre la costilla y el esternón",
  "Por el borde inferior de la costilla",
  "Por el centro del cartílago costal",
  "Por el borde superior de la costilla"
 ],
 "correct": 3,
 "whyCorrect": "La aguja se introduce sobre el borde superior para evitar el paquete neurovascular que corre por el borde inferior.",
 "pearl": "Colocarlo mal puede lesionar vasos y nervio intercostal.",
 "trap": "Rozar el borde inferior de la costilla.",
 "cita": [
  {
   "donde": "Catéter pigtail (JAMA Surgery, 2026), Técnica",
   "texto": "is inserted at the superior edge of the rib to avoid injury to the neurovascular bundle"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el acceso descrito.",
  "No: allí corre el paquete neurovascular.",
  "No: no es el acceso descrito.",
  "Correcta: evita el paquete intercostal."
 ]
},
{
 "id": "cir-c279",
 "tipo": "datos",
 "topic": "Tórax · Catéter pigtail: triángulo de seguridad",
 "difficulty": "residencia",
 "src": "jamasurg_pig26",
 "vignette": "El sitio más usado es el <span class='hy'>triángulo de seguridad</span>. ¿Qué estructuras lo delimitan?",
 "options": [
  "Pectoral mayor, dorsal ancho y línea inframamaria",
  "Trapecio, escápula y columna vertebral",
  "Recto abdominal, esternón y clavícula",
  "Serrato posterior, diafragma y axila"
 ],
 "correct": 0,
 "whyCorrect": "Lo forman el borde lateral del pectoral mayor, el borde anterior del dorsal ancho y por abajo la línea inframamaria.",
 "pearl": "Para neumotórax se usa a menudo el quinto espacio en línea axilar anterior.",
 "trap": "Confundirlo con el triángulo de auscultación posterior.",
 "cita": [
  {
   "donde": "Catéter pigtail (JAMA Surgery, 2026), Sitio de inserción",
   "texto": "The triangle of safety is com- posed of the lateral edge of the pectoralis major, anterior border of the latissimus dorsi, and horizontally by the inframammary line."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: son sus tres límites.",
  "No: es una región posterior.",
  "No: no corresponde al tórax lateral.",
  "No: no define el triángulo."
 ]
},
{
 "id": "cir-c280",
 "tipo": "conducta",
 "topic": "Tórax · Catéter pigtail: guía ecográfica",
 "difficulty": "basica",
 "src": "jamasurg_pig26",
 "vignette": "Paciente estable con derrame pleural que requiere catéter. ¿Qué recomendación reduce <span class='hy'>eventos adversos</span>?",
 "options": [
  "Usar solo referencias anatómicas",
  "Insertarlo guiado por ecografía",
  "Colocarlo sin anestesia local",
  "Pinzar el catéter al insertarlo"
 ],
 "correct": 1,
 "whyCorrect": "Fuera de las urgencias se recomienda en general la guía ecográfica porque reduce eventos adversos.",
 "pearl": "Las referencias anatómicas sirven en colecciones grandes ya localizadas.",
 "trap": "Puncionar a ciegas un derrame pequeño.",
 "cita": [
  {
   "donde": "Catéter pigtail (JAMA Surgery, 2026), Imagen",
   "texto": "ultrasound-guided placement is generally recommended for all pigtail catheter placements outside of emergent scenarios"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aceptable solo en casos seleccionados.",
  "Correcta: es la recomendación.",
  "No: la analgesia es esencial.",
  "No: no tiene sentido al insertar."
 ]
},
{
 "id": "cir-c281",
 "tipo": "diagnostico",
 "topic": "Tórax · Catéter pigtail: catéter que no funciona tras ponerlo",
 "difficulty": "dificil",
 "src": "jamasurg_pig26",
 "vignette": "Recién colocado, el pigtail <span class='hy'>no drena</span> y la radiografía no muestra la punta enrollada. ¿Qué complicación propia de este dispositivo sospechas?",
 "options": [
  "Edema pulmonar por reexpansión del pulmón",
  "Neumotórax por fuga a través de la pared",
  "Retención del obturador dentro del catéter",
  "Lesión del conducto torácico con quilotórax"
 ],
 "correct": 2,
 "whyCorrect": "El obturador que endereza el catéter puede quedar retenido e impedir su funcionamiento; la punta enrollada visible demuestra que se retiró.",
 "pearl": "Hay que confirmar su retiro antes de conectar el drenaje.",
 "trap": "Cambiar la succión sin revisar el dispositivo.",
 "cita": [
  {
   "donde": "Catéter pigtail (JAMA Surgery, 2026), Complicaciones",
   "texto": "A unique complication specific to pigtail catheters is the reten- tion of the obturator"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: cursa con hipoxemia, no con esto.",
  "No: no explica la punta sin enrollar.",
  "Correcta: explica la punta recta y la falta de drenaje.",
  "No: daría drenaje lechoso."
 ]
},
{
 "id": "cir-c282",
 "tipo": "conducta",
 "topic": "Tórax · Catéter pigtail: retiro del catéter",
 "difficulty": "residencia",
 "src": "jamasurg_pig26",
 "vignette": "Un pigtail ya puede retirarse tras resolverse el neumotórax. ¿Qué <span class='hy'>paso lo distingue</span> del retiro de un tubo grueso?",
 "options": [
  "Pinzarlo y dejarlo puesto una semana",
  "Retirarlo con la succión conectada",
  "Traccionar durante la inspiración profunda",
  "Desenrollar la punta antes de traccionar"
 ],
 "correct": 3,
 "whyCorrect": "Puede requerir desenrollarse antes del retiro, a menudo cortando el hilo que mantiene la espiral, para no lesionar tejido.",
 "pearl": "Se retira al final de la espiración con Valsalva o en apnea, sin succión.",
 "trap": "Halar la espiral aún fijada.",
 "cita": [
  {
   "donde": "Catéter pigtail (JAMA Surgery, 2026), Retiro",
   "texto": "pigtail catheters may need to be uncoiled before removal to avoid tissue injury."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es parte del retiro.",
  "No: debe desconectarse la succión.",
  "No: se hace en espiración o apnea.",
  "Correcta: es la diferencia descrita."
 ]
},
{
 "id": "cir-c283",
 "tipo": "datos",
 "topic": "Tórax · Catéter pigtail: criterios de retiro",
 "difficulty": "residencia",
 "src": "jamasurg_pig26",
 "vignette": "Para decidir el retiro de un pigtail, ¿qué combinación de factores es la <span class='hy'>determinante</span>?",
 "options": [
  "Número de días desde la inserción del catéter",
  "Cantidad y calidad del líquido y resolución de la causa",
  "Desaparición completa del dolor en el sitio",
  "Normalización de la temperatura corporal"
 ],
 "correct": 1,
 "whyCorrect": "Se decide según cantidad y calidad del líquido y resolución de la patología, como la reexpansión sin fuga aérea en el neumotórax.",
 "pearl": "Antes de retirar se desconecta la succión.",
 "trap": "Retirar por calendario.",
 "cita": [
  {
   "donde": "Catéter pigtail (JAMA Surgery, 2026), Retiro",
   "texto": "The determining factors for removing a pigtail catheter include the quantity and quality of the fluid and resolution of the underlying pathology."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay un plazo fijo.",
  "Correcta: son los factores clave.",
  "No: el dolor no define el retiro.",
  "No: es insuficiente por sí sola."
 ]
},
{
 "id": "cir-c284",
 "tipo": "datos",
 "topic": "Tórax · Catéter pigtail: contraindicaciones",
 "difficulty": "dificil",
 "src": "jamasurg_pig26",
 "vignette": "Sobre las <span class='hy'>contraindicaciones</span> para colocar un catéter pigtail, ¿cuál afirmación es correcta?",
 "options": [
  "No hay absolutas; la coagulopatía grave es relativa",
  "La coagulopatía grave es una contraindicación absoluta",
  "La infección de la piel suprayacente es absoluta",
  "La pleurodesis previa impide el procedimiento"
 ],
 "correct": 0,
 "whyCorrect": "Se considera un procedimiento salvavidas sin contraindicaciones absolutas; coagulopatía grave, adherencias, infección cutánea o falta de ventana segura son relativas.",
 "pearl": "Se pondera riesgo y urgencia.",
 "trap": "Negar el drenaje urgente por una contraindicación relativa.",
 "cita": [
  {
   "donde": "Catéter pigtail (JAMA Surgery, 2026), Contraindicaciones",
   "texto": "Pigtail catheter placement is considered a lifesaving procedure with no absolute contraindications."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: todas son relativas.",
  "No: es relativa.",
  "No: es relativa.",
  "No: es relativa."
 ]
},
{
 "id": "cir-c285",
 "tipo": "datos",
 "topic": "Trauma · Transfusión de sangre total: qué producto es",
 "difficulty": "basica",
 "src": "jamasurg_wb26",
 "vignette": "En la sala de reanimación de un trauma se pide el producto <span class='hy'>almacenado en frío, de liberación urgente sin pruebas cruzadas</span>. ¿A qué corresponde?",
 "options": [
  "Sangre total O con títulos bajos de anticuerpos",
  "Sangre total fresca de banco ambulante",
  "Glóbulos rojos O negativos leucorreducidos",
  "Plasma AB fresco congelado descongelado"
 ],
 "correct": 0,
 "whyCorrect": "La sangre total del grupo O con títulos bajos es el producto frío, sin cruzar, de uso civil; la fresca se usa sobre todo en entornos militares.",
 "pearl": "Aporta glóbulos rojos, plasma y plaquetas en una sola unidad.",
 "trap": "Confundirla con la sangre total fresca.",
 "cita": [
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Definiciones",
   "texto": "Low-titer group O whole blood (LTOWB) refers to the cold-stored,"
  },
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Definiciones",
   "texto": "uncrossmatched emergency-release product used in civilian"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la definición.",
  "No: se transfunde casi sin almacenamiento.",
  "No: es un solo componente.",
  "No: no contiene glóbulos ni plaquetas."
 ]
},
{
 "id": "cir-c286",
 "tipo": "conducta",
 "topic": "Trauma · Transfusión de sangre total: qué hacer después de las primeras unidades",
 "difficulty": "residencia",
 "src": "jamasurg_wb26",
 "vignette": "Paciente en choque hemorrágico recibió unidades iniciales de sangre total. Ya hay resultados de <span class='hy'>pruebas viscoelásticas</span>. ¿Cómo continúa la reanimación?",
 "options": [
  "Más sangre total sin medir la coagulación",
  "Componentes guiados por metas",
  "Cristaloides hasta normalizar la presión",
  "Solo glóbulos rojos hasta controlar el sangrado"
 ],
 "correct": 1,
 "whyCorrect": "La sangre total funciona como puente hemostático inicial antes de pasar a componentes guiados por protocolo de transfusión masiva, viscoelasticidad o laboratorio.",
 "pearl": "La corrección de déficits específicos se individualiza.",
 "trap": "Usarla como único producto indefinidamente.",
 "cita": [
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Práctica actual",
   "texto": "before transitioning to goal-"
  },
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Práctica actual",
   "texto": "directedcomponenttherapyguidedbyactivationofamassivetrans-"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: ignora los déficits medidos.",
  "Correcta: es la estrategia descrita.",
  "No: diluye los factores de coagulación.",
  "No: genera coagulopatía."
 ]
},
{
 "id": "cir-c287",
 "tipo": "datos",
 "topic": "Trauma · Transfusión de sangre total: quién se beneficia más",
 "difficulty": "dificil",
 "src": "jamasurg_wb26",
 "vignette": "¿En qué pacientes de trauma se <span class='hy'>concentra</span> la ventaja de supervivencia de la sangre total frente a componentes?",
 "options": [
  "Los de trauma craneal aislado sin sangrado",
  "Los estables con transfusión programada",
  "Los que llegan con hipotensión",
  "Todos los transfundidos por igual"
 ],
 "correct": 2,
 "whyCorrect": "La ventaja se concentró en pacientes hipotensos y creció con la gravedad del choque.",
 "pearl": "Aplicarla indiscriminadamente puede diluir el beneficio.",
 "trap": "Suponer un efecto uniforme.",
 "cita": [
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Selección",
   "texto": "was concentrated among patients with hypotension"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es un área aún por aclarar.",
  "No: no hay choque que revertir.",
  "Correcta: es el subgrupo con beneficio.",
  "No: el efecto depende del estado fisiológico."
 ]
},
{
 "id": "cir-c288",
 "tipo": "conducta",
 "topic": "Trauma · Transfusión de sangre total: mujer en edad fértil Rh negativa",
 "difficulty": "dificil",
 "src": "jamasurg_wb26",
 "vignette": "Mujer de 24 años, <span class='hy'>Rh negativa</span>, en choque hemorrágico; solo hay sangre total Rh positiva. ¿Cuál es el criterio más defendible?",
 "options": [
  "Transfundir solo plasma y diferir los glóbulos",
  "Negar la transfusión hasta tener Rh negativo",
  "Reanimar solo con cristaloides mientras tanto",
  "Transfundir sopesando el riesgo inmediato de muerte"
 ],
 "correct": 3,
 "whyCorrect": "La evidencia no establece daño ni seguridad claros; se sopesa la limitada información de seguridad contra el riesgo inmediato de morir por hemorragia.",
 "pearl": "El riesgo fetal futuro estimado es muy bajo.",
 "trap": "Retrasar la sangre por el riesgo de aloinmunización.",
 "cita": [
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Seguridad",
   "texto": "decisions must therefore balance"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no corrige la pérdida de oxígeno.",
  "No: el retraso mata más.",
  "No: agrava la coagulopatía.",
  "Correcta: el riesgo vital pesa más."
 ]
},
{
 "id": "cir-c289",
 "tipo": "datos",
 "topic": "Trauma · Transfusión de sangre total: riesgo futuro de Rh",
 "difficulty": "dificil",
 "src": "jamasurg_wb26",
 "vignette": "Tras una transfusión urgente Rh positiva en una mujer Rh negativa, la <span class='hy'>muerte fetal futura</span> atribuible a aloinmunización se estima:",
 "options": [
  "Menor de 0,3 %",
  "Alrededor de 5 %",
  "Alrededor de 15 %",
  "Mayor de 30 %"
 ],
 "correct": 0,
 "whyCorrect": "Se estima excepcionalmente baja, menor de 0,3 %, frente a la mortalidad mucho mayor de retrasar la transfusión.",
 "pearl": "Deben ocurrir varios eventos en secuencia para que haya enfermedad hemolítica.",
 "trap": "Sobrestimar el riesgo y negar la sangre.",
 "cita": [
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Riesgo Rh",
   "texto": "is exceedingly low (<0.3%)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la estimación.",
  "No: es muy superior.",
  "No: es muy superior.",
  "No: es muy superior."
 ]
},
{
 "id": "cir-c290",
 "tipo": "datos",
 "topic": "Trauma · Transfusión de sangre total: ensayo prehospitalario aleatorizado",
 "difficulty": "dificil",
 "src": "jamasurg_wb26",
 "vignette": "Un ensayo aleatorizado en ambulancias aéreas comparó hasta dos unidades de sangre total frente a glóbulos rojos más plasma. ¿Cuál fue el <span class='hy'>desenlace principal</span>?",
 "options": [
  "Menor mortalidad a 24 horas con sangre total",
  "Sin diferencia en muerte o transfusión masiva a 24 h",
  "Mayor hemólisis y suspensión temprana del ensayo",
  "Menor mortalidad a 90 días con componentes"
 ],
 "correct": 1,
 "whyCorrect": "El desenlace compuesto de muerte o transfusión masiva a 24 horas no difirió; no hubo problemas de seguridad.",
 "pearl": "El traslado largo y el perfil del sistema limitan la extrapolación.",
 "trap": "Concluir que la sangre total es superior en todo contexto.",
 "cita": [
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Ensayo SWiFT",
   "texto": "The primary composite out-"
  },
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Ensayo SWiFT",
   "texto": "between groups (48.7% vs 47.7%; RR, 1.02; 95% CI, 0.80-1.31)."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se demostró.",
  "Correcta: resultado neutro.",
  "No: no hubo señal de daño.",
  "No: no hubo diferencia demostrada."
 ]
},
{
 "id": "cir-c291",
 "tipo": "datos",
 "topic": "Trauma · Transfusión de sangre total: hemólisis por anticuerpos del donante",
 "difficulty": "residencia",
 "src": "jamasurg_wb26",
 "vignette": "Preocupa que la sangre total O sin cruzar cause <span class='hy'>hemólisis</span> por anti-A y anti-B. ¿Qué muestra la experiencia civil?",
 "options": [
  "Obliga a tipificar antes de transfundir",
  "Es varias veces más frecuente que con componentes",
  "No hay exceso claro frente a componentes",
  "Aparece en la mayoría de receptores A y B"
 ],
 "correct": 2,
 "whyCorrect": "La experiencia civil no ha mostrado un exceso claro de hemólisis ni de reacciones agudas frente a componentes.",
 "pearl": "Por eso se usan unidades con títulos bajos.",
 "trap": "Rechazarla por un riesgo teórico no confirmado.",
 "cita": [
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Seguridad",
   "texto": "With respect to hemolysis, contemporary"
  },
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Seguridad",
   "texto": "civilian LTOWB experience has not demonstrated a clear excess in"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se usa precisamente sin cruzar.",
  "No: no se ha visto ese exceso.",
  "Correcta: es lo observado.",
  "No: no hay tal frecuencia."
 ]
},
{
 "id": "cir-c292",
 "tipo": "datos",
 "topic": "Trauma · Transfusión de sangre total: limitación del almacenamiento en frío",
 "difficulty": "dificil",
 "src": "jamasurg_wb26",
 "vignette": "¿Qué elemento de la sangre total se <span class='hy'>deteriora</span> de forma medible a los 7 días de almacenamiento en frío?",
 "options": [
  "El contenido de glóbulos rojos",
  "El inicio de la formación del coágulo",
  "La generación de trombina",
  "El número y la función plaquetaria"
 ],
 "correct": 3,
 "whyCorrect": "El recuento y la función de las plaquetas disminuyen, con deterioro medible a los 7 y 14 días; el inicio del coágulo se mantiene relativamente estable.",
 "pearl": "No invalida su utilidad, pero es un área incierta.",
 "trap": "Creer que todo el potencial hemostático se pierde.",
 "cita": [
  {
   "donde": "Sangre total (JAMA Surgery, 2026), Almacenamiento",
   "texto": "Platelet count and function decline during cold storage"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el cambio descrito.",
  "No: se mantiene relativamente estable.",
  "No: puede conservarse.",
  "Correcta: es lo que cae."
 ]
},
{
 "id": "cir-c293",
 "tipo": "diagnostico",
 "topic": "Obstrucción intestinal · Vólvulo de sigmoide: primer estudio de imagen",
 "difficulty": "basica",
 "src": "wses_volvulo23",
 "vignette": "Hombre de 80 años institucionalizado, con estreñimiento crónico y uso de psicofármacos, con <span class='hy'>distensión abdominal asimétrica</span> y ausencia de deposiciones. No hay signos peritoneales. ¿Qué hallazgo se busca en la radiografía simple?",
 "options": [
  "Imagen en grano de café que asciende al abdomen alto",
  "Niveles hidroaéreos en escalera sin gas en el colon",
  "Aire libre subdiafragmático como signo habitual",
  "Dilatación aislada del ciego en la fosa ilíaca"
 ],
 "correct": 0,
 "whyCorrect": "La radiografía simple suele ser diagnóstica: muestra el signo del grano de café, dirigido hacia el abdomen superior.",
 "pearl": "Anciano estreñido y distendido: buscar el grano de café.",
 "trap": "Confundirlo con una obstrucción de intestino delgado.",
 "cita": [
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, radiografía",
   "texto": "Plain abdominal radiographs are often diagnostic of sigmoid volvulus."
  },
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, signo",
   "texto": "The classic finding is that of a coffee bean, projecting toward the upper abdomen"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el signo clásico del vólvulo de sigmoide.",
  "No: sugiere obstrucción de intestino delgado.",
  "No: indicaría perforación, no el cuadro típico.",
  "No: orienta hacia vólvulo cecal u otra causa."
 ]
},
{
 "id": "cir-c294",
 "tipo": "diagnostico",
 "topic": "Obstrucción intestinal · Vólvulo de sigmoide: lactato normal",
 "difficulty": "dificil",
 "src": "wses_volvulo23",
 "vignette": "Mujer de 76 años con vólvulo de sigmoide en la radiografía, dolor leve, sin defensa y con <span class='hy'>lactato normal</span>. El interno afirma que esto descarta isquemia. ¿Cuál es la interpretación correcta?",
 "options": [
  "La isquemia puede existir aun sin lactato elevado",
  "Un lactato normal excluye necrosis de la pared",
  "Sin defensa abdominal el colon está viable",
  "El lactato solo sirve cuando hay perforación"
 ],
 "correct": 0,
 "whyCorrect": "La ausencia de peritonitis no descarta isquemia, y esta puede estar presente sin hiperlactatemia.",
 "pearl": "Lactato y examen normales no garantizan un asa viable.",
 "trap": "Retrasar la descompresión por falsa tranquilidad.",
 "cita": [
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, lactato",
   "texto": "bowel ischemia may be present in the absence of hyperlactatemia."
  },
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, peritonitis",
   "texto": "the absence of peritonitis does not indicate the absence of bowel ischemia."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: ningún dato aislado la descarta.",
  "No: hay isquemia con lactato en rango normal.",
  "No: la falta de irritación no asegura viabilidad.",
  "No: se mide para orientar sobre isquemia."
 ]
},
{
 "id": "cir-c295",
 "tipo": "conducta",
 "topic": "Obstrucción intestinal · Vólvulo de sigmoide: conducta inicial sin complicación",
 "difficulty": "basica",
 "src": "wses_volvulo23",
 "vignette": "Hombre de 72 años con vólvulo de sigmoide confirmado, <span class='hy'>estable, sin peritonitis</span> ni signos tomográficos de isquemia o perforación. ¿Cuál es el manejo inicial?",
 "options": [
  "Destorsión con endoscopio flexible de urgencia",
  "Sigmoidectomía abierta inmediata con colostomía",
  "Enema con bario y observación durante 48 horas",
  "Sonda nasogástrica y manejo expectante en sala"
 ],
 "correct": 0,
 "whyCorrect": "Sin isquemia ni perforación, la descompresión con endoscopia flexible es la primera línea; permite además ver la viabilidad de la mucosa.",
 "pearl": "Vólvulo no complicado: primero endoscopio flexible.",
 "trap": "Operar de entrada a un paciente estable sin complicación.",
 "cita": [
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, primera línea",
   "texto": "flexible endoscopy should be performed as a first line to decompress the sigmoid colon."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es eficaz y evita una cirugía de urgencia.",
  "No: se reserva para isquemia, perforación o fracaso.",
  "No: el bario puede causar peritonitis si hay perforación.",
  "No: no corrige la torsión y permite la isquemia."
 ]
},
{
 "id": "cir-c296",
 "tipo": "conducta",
 "topic": "Obstrucción intestinal · Vólvulo de sigmoide: después de destorcer",
 "difficulty": "residencia",
 "src": "wses_volvulo23",
 "vignette": "Paciente de 68 años, buen candidato quirúrgico, con <span class='hy'>destorsión endoscópica exitosa</span> del primer episodio. ¿Qué plan es el apropiado?",
 "options": [
  "Sigmoidectomía en la misma hospitalización",
  "Alta y cirugía solo si hay un tercer episodio",
  "Sigmoidopexia para fijar el colon a la pared",
  "Laxantes de por vida y control ambulatorio"
 ],
 "correct": 0,
 "whyCorrect": "La recurrencia tras tratar solo con destorsión es muy alta; la colectomía sigmoidea debe ofrecerse lo antes posible, incluso en el mismo ingreso.",
 "pearl": "Destorcer es un puente: falta resecar.",
 "trap": "Dar de alta como si la destorsión fuera el tratamiento definitivo.",
 "cita": [
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, momento",
   "texto": "The colectomy should be performed as early as possible, even during the index admission."
  },
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, indicación",
   "texto": "sigmoid colectomy should be offered to prevent recurrent volvulus."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: previene la recurrencia con baja morbilidad electiva.",
  "No: cada episodio conlleva isquemia y perforación.",
  "No: las técnicas sin resección recurren más.",
  "No: no evitan una nueva torsión."
 ]
},
{
 "id": "cir-c297",
 "tipo": "conducta",
 "topic": "Obstrucción intestinal · Vólvulo de sigmoide: mucosa isquémica en la endoscopia",
 "difficulty": "residencia",
 "src": "wses_volvulo23",
 "vignette": "Durante una destorsión endoscópica se observa <span class='hy'>mucosa con isquemia avanzada</span> del sigmoide. El paciente sigue hemodinámicamente estable. ¿Qué se debe hacer?",
 "options": [
  "Suspender el procedimiento y operar de urgencia",
  "Completar la destorsión y dejar una sonda rectal",
  "Iniciar antibiótico y repetir la endoscopia mañana",
  "Fijar el colon con una colostomía percutánea"
 ],
 "correct": 0,
 "whyCorrect": "Si durante la endoscopia se encuentra isquemia avanzada, perforación o perforación inminente, se aborta y se hace colectomía de urgencia.",
 "pearl": "Mucosa no viable: se detiene el endoscopio y se opera.",
 "trap": "Persistir en la destorsión porque el paciente está estable.",
 "cita": [
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, hallazgo endoscópico",
   "texto": "are discovered during endoscopy, the procedure should be aborted. Emergency colectomy is warranted in these cases."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: el segmento no viable debe resecarse.",
  "No: destorcer intestino necrótico libera toxinas.",
  "No: demora una resección que es urgente.",
  "No: es para pacientes sin opción quirúrgica y colon viable."
 ]
},
{
 "id": "cir-c298",
 "tipo": "conducta",
 "topic": "Obstrucción intestinal · Vólvulo de sigmoide: asa gangrenada en cirugía",
 "difficulty": "dificil",
 "src": "wses_volvulo23",
 "vignette": "En la laparotomía por vólvulo se encuentra el <span class='hy'>sigmoide infartado y aún torcido</span>. ¿Cuál es la maniobra adecuada?",
 "options": [
  "Resecar sin destorcer y manipulando lo mínimo",
  "Destorcer primero para valorar si recupera color",
  "Descomprimir por punción y fijar el asa a la pared",
  "Destorcer, lavar y reoperar a las 48 horas"
 ],
 "correct": 0,
 "whyCorrect": "El intestino infartado se reseca sin destorcer y con mínima manipulación, para evitar la liberación de endotoxinas, potasio y bacterias y la perforación.",
 "pearl": "Asa muerta: no se destuerce, se reseca.",
 "trap": "Destorcer para ver si recupera antes de resecar.",
 "cita": [
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, intraoperatorio",
   "texto": "resection of infarcted bowel should be performed without detorsion and with minimal manipulation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: evita la descarga sistémica y la perforación.",
  "No: reperfunde toxinas hacia la circulación.",
  "No: conserva tejido necrótico dentro del abdomen.",
  "No: deja un foco de sepsis sin controlar."
 ]
},
{
 "id": "cir-c299",
 "tipo": "conducta",
 "topic": "Obstrucción intestinal · Vólvulo de sigmoide: reconstrucción en el inestable",
 "difficulty": "dificil",
 "src": "wses_volvulo23",
 "vignette": "Anciano operado de urgencia por vólvulo perforado, con <span class='hy'>inestabilidad hemodinámica, acidosis, hipotermia y coagulopatía</span>. Tras resecar el sigmoide, ¿qué reconstrucción es más apropiada?",
 "options": [
  "Colostomía terminal (procedimiento de Hartmann)",
  "Anastomosis colorrectal primaria sin derivación",
  "Sigmoidoplastia conservando el segmento afectado",
  "Anastomosis primaria con ileostomía de protección"
 ],
 "correct": 0,
 "whyCorrect": "No hay superioridad clara de una técnica, pero en el paciente inestable o con acidosis, coagulopatía o hipotermia la colostomía terminal suele ser lo más apropiado.",
 "pearl": "Inestable y ácido: no anastomosar.",
 "trap": "Buscar restablecer el tránsito en un paciente en condiciones extremas.",
 "cita": [
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, elección",
   "texto": "end colostomy creation is often the most appropriate choice for hemodynamically unstable patients"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: evita el riesgo de fuga anastomótica.",
  "No: el riesgo de dehiscencia es prohibitivo.",
  "No: el colon perforado debe resecarse.",
  "No: sigue exigiendo una anastomosis en mal terreno."
 ]
},
{
 "id": "cir-c300",
 "tipo": "conducta",
 "topic": "Obstrucción intestinal · Vólvulo de sigmoide: paciente que no tolera cirugía",
 "difficulty": "residencia",
 "src": "wses_volvulo23",
 "vignette": "Mujer de 92 años con comorbilidad grave y <span class='hy'>tercer episodio</span> de vólvulo de sigmoide ya destorcido. Anestesia considera prohibitivo el riesgo operatorio. ¿Qué opción puede considerarse?",
 "options": [
  "Colostomía endoscópica percutánea de fijación",
  "Sigmoidectomía de urgencia por laparotomía",
  "Destorsión quirúrgica abierta sin resección",
  "Enema baritado programado cada tres meses"
 ],
 "correct": 0,
 "whyCorrect": "En pacientes con riesgo operatorio prohibitivo puede considerarse la fijación endoscópica del sigmoide (colostomía endoscópica percutánea), con recomendación débil.",
 "pearl": "Inoperable con recurrencia: fijación endoscópica.",
 "trap": "Forzar una colectomía en quien no la va a tolerar.",
 "cita": [
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, fijación endoscópica",
   "texto": "Endoscopic fixation of the sigmoid colon may be considered in select patients in whom operative interventions present a prohibitive risk."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la alternativa menos invasiva contra la recurrencia.",
  "No: el riesgo operatorio es inaceptable.",
  "No: exige cirugía y además recurre mucho.",
  "No: no previene la torsión y añade riesgos."
 ]
},
{
 "id": "cir-c301",
 "tipo": "conducta",
 "topic": "Obstrucción intestinal · Vólvulo de sigmoide: megacolon asociado",
 "difficulty": "dificil",
 "src": "wses_volvulo23",
 "vignette": "Hombre de 45 años con vólvulo recurrente. El tacto muestra un recto capaz y la tomografía una <span class='hy'>dilatación de todo el colon proximal</span> por megacolon. ¿Qué resección es la indicada?",
 "options": [
  "Colectomía subtotal",
  "Sigmoidectomía limitada",
  "Mesosigmoidoplastia",
  "Hemicolectomía derecha"
 ],
 "correct": 0,
 "whyCorrect": "Con megacolon la sigmoidectomía es insuficiente porque el vólvulo recurre en el colon remanente; se requiere colectomía subtotal.",
 "pearl": "Vólvulo más megacolon: colectomía subtotal.",
 "trap": "Resecar solo el asa torcida.",
 "cita": [
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, megacolon",
   "texto": "should undergo subtotal colectomy. Sigmoid colectomy alone is insufficient"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: retira el colon atónico que recurriría.",
  "No: el segmento remanente vuelve a torcerse.",
  "No: es una técnica sin resección, inferior.",
  "No: deja el segmento distal dilatado."
 ]
},
{
 "id": "cir-c302",
 "tipo": "conducta",
 "topic": "Obstrucción intestinal · Vólvulo de sigmoide: gestante",
 "difficulty": "avanzada",
 "src": "wses_volvulo23",
 "vignette": "Gestante de 22 semanas con vólvulo de sigmoide <span class='hy'>no complicado</span>. ¿Cuál es el primer paso terapéutico recomendado?",
 "options": [
  "Destorsión endoscópica con manejo multidisciplinario",
  "Sigmoidectomía inmediata antes de cualquier intento",
  "Interrupción del embarazo para luego operar",
  "Observación con enemas hasta el parto"
 ],
 "correct": 0,
 "whyCorrect": "En el vólvulo no complicado del embarazo se recomienda la destorsión endoscópica; el plan posterior depende de la edad gestacional y el pronóstico fetal.",
 "pearl": "Embarazo sin complicación: también endoscopio primero.",
 "trap": "Evitar toda intervención por el embarazo.",
 "cita": [
  {
   "donde": "Consenso WSES de vólvulo de sigmoide, embarazo",
   "texto": "For uncomplicated sigmoid volvulus, endoscopic detorsion is recommended"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: alivia la obstrucción con menor agresión.",
  "No: no es el primer paso sin complicación.",
  "No: no está indicada para tratar el vólvulo.",
  "No: la demora aumenta necrosis y mortalidad."
 ]
},
{
 "id": "cir-c303",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Quemaduras · Volumen inicial de reanimación",
 "difficulty": "residencia",
 "src": "aba_reanim24",
 "vignette": "Hombre de 70 kg con quemaduras de espesor parcial y total en el <span class='hy'>30 % de la superficie corporal</span>. ¿Con qué volumen de cristaloide calculado para 24 horas conviene iniciar la reanimación?",
 "options": [
  "2100 mL",
  "4200 mL",
  "6300 mL",
  "8400 mL"
 ],
 "correct": 1,
 "whyCorrect": "Se recomienda iniciar con 2 mL por kilo por porcentaje de superficie quemada: 2 × 70 × 30 = 4200 mL, que luego se ajusta según la respuesta.",
 "pearl": "Inicio: 2 mL/kg/% quemado, y titular.",
 "trap": "Usar 4 mL/kg/% como punto de partida y sobrehidratar.",
 "cita": [
  {
   "donde": "Guía ABA de reanimación del choque por quemaduras, volumen inicial",
   "texto": "We recommend initiating resuscitation based on providing 2 mL/kg/% TBSA burn in order to reduce resuscitation fluid volumes."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: corresponde a 1 mL/kg/%, por debajo de lo recomendado.",
  "Correcta: es 2 mL/kg/% de superficie quemada.",
  "No: corresponde a 3 mL/kg/%, más de lo recomendado al inicio.",
  "No: es la estimación de 4 mL/kg/%, que aumenta el volumen."
 ]
},
{
 "id": "cir-c304",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Quemaduras · Coloide en quemaduras extensas",
 "difficulty": "residencia",
 "src": "aba_reanim24",
 "vignette": "Adulta con quemaduras del 55 % de la superficie corporal: a las 10 horas <span class='hy'>requiere cada vez más cristaloide</span> y orina poco. ¿Qué medida conviene considerar?",
 "options": [
  "Añadir albúmina humana",
  "Agregar furosemida en infusión",
  "Iniciar vitamina C en dosis altas",
  "Cambiar a plasma como primera medida"
 ],
 "correct": 0,
 "whyCorrect": "Se recomienda considerar albúmina humana, en especial en quemaduras grandes, para reducir los volúmenes y mejorar la diuresis.",
 "pearl": "Quemadura extensa que pide cada vez más líquido: considerar albúmina.",
 "trap": "Forzar la diuresis con diurético en un paciente hipovolémico.",
 "cita": [
  {
   "donde": "Guía ABA de reanimación del choque por quemaduras, albúmina",
   "texto": "consider the use of human albumin solution, especially in patients with larger burns, to lower resuscitation volumes and improve urine output."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: reduce volumen y mejora la diuresis.",
  "No: agrava el choque.",
  "No: no hay recomendación a favor ni en contra.",
  "No: no hay recomendación para usarlo como coadyuvante."
 ]
},
{
 "id": "cir-c305",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Quemaduras · Vigilancia durante la reanimación",
 "difficulty": "dificil",
 "src": "aba_reanim24",
 "vignette": "Gran quemado en reanimación con volúmenes muy altos presenta <span class='hy'>abdomen tenso, oliguria y presiones ventilatorias en ascenso</span>. ¿Qué se debe medir para aclarar la causa?",
 "options": [
  "Presión intraabdominal",
  "Termodilución transpulmonar",
  "Presión venosa central",
  "Procalcitonina sérica"
 ],
 "correct": 0,
 "whyCorrect": "Se recomienda vigilar de forma selectiva la presión intraabdominal (y la intraocular) durante la reanimación; la termodilución transpulmonar no se recomienda para guiarla.",
 "pearl": "Reanimación masiva con abdomen tenso: medir presión intraabdominal.",
 "trap": "Dar más líquido ante la oliguria sin descartar síndrome compartimental.",
 "cita": [
  {
   "donde": "Guía ABA de reanimación del choque por quemaduras, vigilancia",
   "texto": "We recommend selective monitoring of intra-abdominal and intraocular pressure during burn shock resuscitation."
  },
  {
   "donde": "Guía ABA de reanimación del choque por quemaduras, termodilución",
   "texto": "We do not recommend the use of transpulmonary thermodilution-derived variables to guide burn shock resuscitation."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: detecta hipertensión abdominal por exceso de líquidos.",
  "No: no se recomienda para guiar esta reanimación.",
  "No: no identifica el compromiso abdominal.",
  "No: el cuadro es mecánico, no sugiere infección."
 ]
},
{
 "id": "cir-c306",
 "tipo": "datos",
 "topic": "Quemaduras · Prendas de presión",
 "difficulty": "dificil",
 "src": "aba_cicatriz25",
 "vignette": "Paciente con quemadura profunda cicatrizada y edema estable recibe una prenda de presión a la medida. ¿Qué <span class='hy'>tiempo de uso diario</span> se debe superar?",
 "options": [
  "8 horas",
  "12 horas",
  "16 horas",
  "20 horas"
 ],
 "correct": 2,
 "whyCorrect": "La prenda debe mantener presión mayor de 15 mm Hg y usarse más de 16 horas al día.",
 "pearl": "Prenda de presión: >15 mm Hg y >16 horas diarias.",
 "trap": "Usarla solo en las noches.",
 "cita": [
  {
   "donde": "Revisión sobre cicatriz posquemadura (J Burn Care Res), tiempo de uso",
   "texto": "The wearing time should be >16 hours/day"
  },
  {
   "donde": "ABA 2025, rehabilitación de la cicatriz por quemadura, Abstract",
   "texto": "Garments should be monitored on a regular basis to ensure that optional pressure, >15 mm Hg, is maintained"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el umbral aconsejado es mayor.",
  "No: el umbral aconsejado es mayor.",
  "Correcta: se aconsejan más de 16 horas.",
  "No: el umbral descrito es 16 horas."
 ]
},
{
 "id": "cir-c307",
 "tipo": "conducta",
 "topic": "Quemaduras · Contractura que limita la función",
 "difficulty": "residencia",
 "src": "aba_cicatriz25",
 "vignette": "Seis semanas después de una quemadura del codo, el paciente tiene una <span class='hy'>contractura que le impide alimentarse</span>. ¿Qué intervención conservadora se indica?",
 "options": [
  "Aplicar yesos seriados de forma progresiva",
  "Colocar una prenda de presión a la medida",
  "Intensificar el estiramiento pasivo repetido",
  "Cubrir la cicatriz con láminas de gel"
 ],
 "correct": 0,
 "whyCorrect": "Los yesos seriados se aplican cuando las contracturas interfieren con la función; se prioriza una carga baja y prolongada.",
 "pearl": "Contractura que limita función: yesos seriados.",
 "trap": "Confiar solo en el estiramiento pasivo.",
 "cita": [
  {
   "donde": "Revisión sobre cicatriz posquemadura (J Burn Care Res), yesos seriados",
   "texto": "Serial casting should be applied when contractures interfere with function"
  },
  {
   "donde": "ABA 2025, rehabilitación de la cicatriz por quemadura, PRESSURE THERAPY",
   "texto": "As mentioned earlier, pressure therapy is a conservative rehabilitation treatment that has been described in the literature for the management of HSc."
  },
  {
   "donde": "ABA 2025, rehabilitación de la cicatriz por quemadura, GELS",
   "texto": "Similar to pressure therapy, gels have been used as a conservative rehabilitation treatment for the management of HSc."
  },
  {
   "donde": "ABA 2025, rehabilitación de la cicatriz por quemadura, estiramiento",
   "texto": "the application of a low load for a long duration to reduce joint contractures when present should be prioritized"
  },
  {
   "donde": "ABA 2025, rehabilitación de la cicatriz por quemadura, yesos seriados",
   "texto": "This allows the tissue to be maintained in gentle tension for an extended period of time, increasing tissue length and passive ROM"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: gana rango de movimiento de forma sostenida.",
  "No: la prenda trata la cicatriz; la contractura pide yesos seriados.",
  "No: se prioriza la carga baja y prolongada, como el yeso seriado.",
  "No: el gel trata la cicatriz; la contractura pide yesos seriados."
 ]
},
{
 "id": "cir-c308",
 "tipo": "conducta",
 "topic": "Quemaduras · Masaje de la cicatriz",
 "difficulty": "residencia",
 "src": "aba_cicatriz25",
 "vignette": "Una cicatriz de quemadura reciente está <span class='hy'>eritematosa, inflamada y con una pequeña dehiscencia</span>. La familia quiere masajearla con fuerza para que no engrose. ¿Qué se aconseja?",
 "options": [
  "Diferir el masaje vigoroso",
  "Masaje profundo una vez al día",
  "Reemplazar el masaje por estiramiento pasivo",
  "Colocar una prenda de presión a la medida"
 ],
 "correct": 0,
 "whyCorrect": "Se debe evitar el masaje vigoroso al inicio de la cicatrización o cuando la cicatriz está inflamada o se abre.",
 "pearl": "Cicatriz inflamada o abierta: sin masaje fuerte.",
 "trap": "Pensar que más fuerza previene la hipertrofia.",
 "cita": [
  {
   "donde": "Revisión sobre cicatriz posquemadura (J Burn Care Res), masaje",
   "texto": "Forceful scar massage should be avoided early in the wound healing process or when the scar is inflamed or breaks down"
  },
  {
   "donde": "Revisión sobre cicatriz posquemadura (J Burn Care Res), masaje",
   "texto": "Custom-fabricated pressure garments should be applied once the edema is stabilized and adequate healing has occurred"
  },
  {
   "donde": "ABA 2025, rehabilitación de la cicatriz por quemadura, Abstract",
   "texto": "Other treatment modalities should be prioritized over passive stretching for scar management."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: protege la piel en fase inflamatoria.",
  "No: se evita el masaje vigoroso con la cicatriz inflamada o abierta.",
  "No: el estiramiento pasivo no se debe priorizar.",
  "No: la prenda se pone cuando ya hay cicatrización."
 ]
},
{
 "id": "cir-c309",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Hirschsprung: recién nacido que no evacúa meconio",
 "difficulty": "basica",
 "src": "ernica_hd26",
 "vignette": "Recién nacido a término que a las <span class='hy'>40 horas no ha expulsado meconio</span>, con abdomen distendido y vómito bilioso. ¿Qué estudio confirma la enfermedad que sospechas?",
 "options": [
  "Manometría anorrectal como prueba definitiva",
  "Colon por enema con medio de contraste",
  "Biopsia rectal con submucosa suficiente",
  "Ecografía abdominal con Doppler"
 ],
 "correct": 2,
 "whyCorrect": "La tríada de paso tardío de meconio, distensión y vómito bilioso indica biopsia rectal, y el diagnóstico debe basarse en la histología.",
 "pearl": "Hirschsprung se confirma con histología rectal.",
 "trap": "Dar el diagnóstico por hecho con el colon por enema.",
 "cita": [
  {
   "donde": "ERNICA, guía de Hirschsprung, indicación",
   "texto": "The classic triad of symptoms is delayed passage of meconium (>24 h in a term infant), abdominal distension, and bilious vomiting."
  },
  {
   "donde": "ERNICA, guía de Hirschsprung, confirmación",
   "texto": "The diagnosis of HSCR should be based on representative rectal histology and should be confirmed before pull‐through surgery."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: orienta, pero no reemplaza la histología.",
  "No: sugiere el nivel, no confirma.",
  "Correcta: es la base del diagnóstico.",
  "No: no evalúa las células ganglionares."
 ]
},
{
 "id": "cir-c310",
 "tipo": "datos",
 "topic": "Cirugía pediátrica · Hirschsprung: de dónde tomar la biopsia",
 "difficulty": "dificil",
 "src": "ernica_hd26",
 "vignette": "Vas a tomar una biopsia rectal por succión en un lactante con sospecha de Hirschsprung. ¿A qué <span class='hy'>distancia mínima por encima de la línea dentada</span> debe tomarse en la pared posterior o lateral?",
 "options": [
  "0,5 cm",
  "2 cm",
  "6 cm",
  "10 cm"
 ],
 "correct": 1,
 "whyCorrect": "Las biopsias se toman de la pared posterior o lateral, al menos 2 cm por encima de la línea dentada o a 3 cm del orificio anal, con submucosa representativa.",
 "pearl": "Biopsia: 2 cm sobre la línea dentada.",
 "trap": "Tomarla muy baja, donde la escasez de ganglios es normal.",
 "cita": [
  {
   "donde": "ERNICA, guía de Hirschsprung, sitio de biopsia",
   "texto": "Biopsies should be taken from the posterior and/or lateral rectal wall at least 2 cm proximal to the dentate line or 3 cm from the anal orifice, and must contain a representative amount of submucosa."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: a esa altura hay hipoganglionosis fisiológica.",
  "Correcta: es la distancia mínima indicada.",
  "No: es más alta de lo requerido.",
  "No: ya no evalúa el segmento distal."
 ]
},
{
 "id": "cir-c311",
 "tipo": "diagnostico",
 "topic": "Cirugía pediátrica · Hirschsprung: lectura de la histología",
 "difficulty": "avanzada",
 "src": "ernica_hd26",
 "vignette": "En la biopsia rectal de un prematuro no se ven células ganglionares con hematoxilina-eosina. Se agregan tinciones. ¿Qué patrón <span class='hy'>apoya Hirschsprung</span>?",
 "options": [
  "Calretinina positiva y acetilcolinesterasa baja",
  "Calretinina positiva y acetilcolinesterasa alta",
  "Calretinina negativa y acetilcolinesterasa baja",
  "Calretinina negativa y acetilcolinesterasa alta"
 ],
 "correct": 3,
 "whyCorrect": "En la enfermedad de Hirschsprung la actividad de acetilcolinesterasa está aumentada y la inmunotinción de calretinina es negativa.",
 "pearl": "Sin calretinina y con acetilcolinesterasa alta: Hirschsprung.",
 "trap": "Invertir el sentido de la calretinina.",
 "cita": [
  {
   "donde": "ERNICA, guía de Hirschsprung, tinciones",
   "texto": "In HSCR, acetylcholinesterase activity is increased, and calretinin immunohistochemistry is negative."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es el patrón de un intestino con inervación.",
  "No: la calretinina positiva va en contra.",
  "No: falta el aumento de la enzima.",
  "Correcta: es el patrón descrito."
 ]
},
{
 "id": "cir-c312",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Hirschsprung: manejo mientras llega la cirugía",
 "difficulty": "residencia",
 "src": "ernica_hd26",
 "vignette": "Neonato con Hirschsprung rectosigmoideo confirmado, estable, con descenso programado en unas semanas. ¿Cómo mantienes <span class='hy'>descomprimido el colon</span> mientras tanto?",
 "options": [
  "Irrigaciones rectales con solución salina cada día",
  "Dilataciones anales con bujías cada semana",
  "Ileostomía de entrada antes del alta",
  "Laxantes osmóticos orales a dosis altas"
 ],
 "correct": 0,
 "whyCorrect": "Antes del descenso definitivo se hacen irrigaciones rectales con salina de una a tres veces al día.",
 "pearl": "Puente a la cirugía: irrigaciones con salina.",
 "trap": "Operar una derivación sin haber intentado irrigar.",
 "cita": [
  {
   "donde": "ERNICA, guía de Hirschsprung, preoperatorio",
   "texto": "Patients should receive saline rectal irrigations 1–3 times per day to decompress the bowel until the definitive pull‐through operation."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la medida recomendada.",
  "No: no descomprime el segmento sin ganglios.",
  "No: se reserva para fallo de las irrigaciones.",
  "No: empujan contra un segmento que no se relaja."
 ]
},
{
 "id": "cir-c313",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Hirschsprung: cuándo hacer un estoma",
 "difficulty": "residencia",
 "src": "ernica_hd26",
 "vignette": "Lactante con Hirschsprung en espera de cirugía. Pese a irrigaciones bien hechas sigue muy distendido y la <span class='hy'>enterocolitis no responde</span> al tratamiento médico. ¿Qué sigue?",
 "options": [
  "Descenso transanal de urgencia ese mismo día",
  "Confeccionar un estoma, en principio ileostomía",
  "Aumentar las irrigaciones y esperar dos semanas",
  "Inyectar toxina botulínica en el esfínter anal"
 ],
 "correct": 1,
 "whyCorrect": "El estoma está indicado si las irrigaciones no descomprimen, si la enterocolitis no responde o si hay perforación; el nivel empírico más seguro es la ileostomía.",
 "pearl": "Fallo de irrigaciones o enterocolitis refractaria: estoma.",
 "trap": "Forzar el descenso en un niño séptico.",
 "cita": [
  {
   "donde": "ERNICA, guía de Hirschsprung, estoma",
   "texto": "A stoma is indicated if rectal irrigations do not sufficiently decompress the bowel, or there are complications such as enterocolitis unresponsive to non‐operative treatment, or bowel perforation."
  },
  {
   "donde": "ERNICA, guía de Hirschsprung, nivel",
   "texto": "The safest empiric level is an ileostomy."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es momento de la reconstrucción.",
  "Correcta: es la indicación y el nivel seguro.",
  "No: ya fracasó el manejo conservador.",
  "No: no resuelve la urgencia."
 ]
},
{
 "id": "cir-c314",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Hirschsprung: enterocolitis leve",
 "difficulty": "dificil",
 "src": "ernica_hd26",
 "vignette": "Niño de 3 años operado de Hirschsprung, con diarrea y leve distensión, <span class='hy'>bien hidratado, electrolitos y reactantes normales</span>. ¿Qué manejo puede ser apropiado?",
 "options": [
  "Laparotomía exploradora de urgencia",
  "Loperamida y control en una semana",
  "Ambulatorio: hidratación oral, metronidazol e irrigaciones",
  "Ingreso a cuidados intensivos con triple antibiótico intravenoso"
 ],
 "correct": 2,
 "whyCorrect": "Con síntomas leves, sin alteración hidroelectrolítica y con marcadores normales, puede manejarse ambulatoriamente con hidratación oral, con o sin metronidazol oral, e irrigaciones, con ingreso si no mejora.",
 "pearl": "Enterocolitis leve: puede ser ambulatoria, con control estrecho.",
 "trap": "Frenar la diarrea con antidiarreicos.",
 "cita": [
  {
   "donde": "ERNICA, guía de Hirschsprung, enterocolitis leve",
   "texto": "In mild symptoms with no fluid or electrolyte balance disturbance and normal inflammatory markers, outpatient treatment with oral hydration +/− oral metronidazole and rectal irrigations may be appropriate, but prompt admission is indicated if symptoms do not improve."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay signos quirúrgicos.",
  "No: el antidiarreico favorece la estasis.",
  "Correcta: cumple los criterios de levedad.",
  "No: excede la gravedad actual."
 ]
},
{
 "id": "cir-c315",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Hirschsprung: obstrucción persistente tras el descenso",
 "difficulty": "avanzada",
 "src": "ernica_hd26",
 "vignette": "Niña operada de Hirschsprung con <span class='hy'>episodios repetidos de enterocolitis</span> y obstrucción distal. El examen rectal y el colon por enema descartan causa mecánica. ¿Qué opción está recomendada?",
 "options": [
  "Repetir de inmediato el descenso por vía abdominal",
  "Dilataciones preventivas diarias en casa",
  "Toxina botulínica en el espacio interesfinteriano",
  "Antibiótico oral continuo de por vida"
 ],
 "correct": 2,
 "whyCorrect": "La toxina botulínica interesfinteriana se recomienda en síntomas recurrentes o persistentes de obstrucción de salida o de enterocolitis; puede requerir repetirse cada tres a seis meses.",
 "pearl": "Obstrucción funcional de salida: toxina botulínica.",
 "trap": "Reoperar antes de descartar causas tratables.",
 "cita": [
  {
   "donde": "ERNICA, guía de Hirschsprung, toxina botulínica",
   "texto": "Intersphincteric botulinum toxin injections are recommended for patients with recurrent or persistent symptoms of outlet obstruction and/or HAEC."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: antes van medidas menos agresivas.",
  "No: las preventivas ya no se recomiendan.",
  "Correcta: es la recomendación para este cuadro.",
  "No: no trata la falta de relajación."
 ]
},
{
 "id": "cir-c316",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Hirschsprung: dilataciones de rutina",
 "difficulty": "dificil",
 "src": "ernica_hd26",
 "vignette": "Lactante de 2 meses con descenso sin complicaciones y anastomosis de calibre adecuado. Los padres preguntan si deben <span class='hy'>dilatar el ano en casa para prevenir estenosis</span>. ¿Qué respondes?",
 "options": [
  "Sí, a diario durante seis meses",
  "No se recomiendan las dilataciones preventivas",
  "Sí, semanales hasta el control de esfínteres",
  "Solo si el niño recibe leche de fórmula"
 ],
 "correct": 1,
 "whyCorrect": "Las dilataciones preventivas de rutina tras el descenso no se recomiendan: no han demostrado prevenir estenosis, enterocolitis ni estreñimiento y pueden causar daño.",
 "pearl": "Sin estenosis, no se dilata.",
 "trap": "Mantener el viejo protocolo de dilataciones.",
 "cita": [
  {
   "donde": "ERNICA, guía de Hirschsprung, posoperatorio",
   "texto": "Routine preventive dilatations after pull‐through surgery in HSCR patients are not recommended, as current evidence does not support their effectiveness in preventing stenosis, HAEC, or constipation."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: carece de beneficio demostrado.",
  "Correcta: es la recomendación actual.",
  "No: prolonga un procedimiento doloroso sin beneficio.",
  "No: la alimentación no define la indicación."
 ]
},
{
 "id": "cir-c317",
 "tipo": "datos",
 "topic": "Gástrico · Cáncer gástrico: principal factor etiológico",
 "difficulty": "basica",
 "src": "ca_gc26",
 "vignette": "En una charla sobre prevención de <span class='hy'>cáncer gástrico no cardial</span>, ¿cuál es el principal factor etiológico sobre el que se debe actuar?",
 "options": [
  "Infección por Helicobacter pylori",
  "Infección por virus de Epstein-Barr",
  "Reflujo gastroesofágico crónico",
  "Consumo habitual de antiinflamatorios"
 ],
 "correct": 0,
 "whyCorrect": "Helicobacter pylori es el principal factor etiológico del cáncer gástrico, en particular del no cardial.",
 "pearl": "Cáncer gástrico no cardial: Helicobacter pylori es la causa principal.",
 "trap": "Atribuirlo al reflujo, que se relaciona con otros tumores.",
 "cita": [
  {
   "donde": "Wang F, et al. CA Cancer J Clin 2026: etiología",
   "texto": "Helicobacter pylori infection is the primary etiologic factor for gastric cancer, particularly noncardia gastric cancer"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la causa principal y es tratable.",
  "No: define un subtipo molecular minoritario.",
  "No: se asocia a la unión esofagogástrica y al esófago.",
  "No: causa úlcera, no es el principal factor de cáncer."
 ]
},
{
 "id": "cir-c318",
 "tipo": "diagnostico",
 "topic": "Gástrico · Cáncer gástrico: profundidad del tumor",
 "difficulty": "residencia",
 "src": "ca_gc26",
 "vignette": "Hombre de 62 años con <span class='hy'>adenocarcinoma gástrico</span> confirmado por biopsia. Se quiere definir la profundidad de invasión para saber si es candidato a resección endoscópica. ¿Qué estudio pides?",
 "options": [
  "Ultrasonido endoscópico",
  "Tomografía de abdomen y pelvis",
  "Serie de vías digestivas altas",
  "Tomografía por emisión de positrones"
 ],
 "correct": 0,
 "whyCorrect": "El ultrasonido endoscópico es importante para estadificar la profundidad (T) y detectar candidatos a resección endoscópica; la tomografía lo complementa para metástasis a distancia.",
 "pearl": "La T del cáncer gástrico temprano se define con ultrasonido endoscópico.",
 "trap": "Pedir tomografía para decidir una resección endoscópica.",
 "cita": [
  {
   "donde": "Wang F, et al. CA Cancer J Clin 2026: ultrasonido",
   "texto": "Endoscopic ultrasound (EUS) is important for tumor staging, namely, tumor (T) staging, enabling differentiation between T1/T2 and T3/T4 gastric cancers and identifying candidates for endoscopic resection"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: distingue las capas de la pared.",
  "No: sirve para buscar diseminación a distancia.",
  "No: no evalúa la profundidad en la pared.",
  "No: no define las capas invadidas."
 ]
},
{
 "id": "cir-c319",
 "tipo": "conducta",
 "topic": "Gástrico · Cáncer gástrico: extensión de la linfadenectomía",
 "difficulty": "residencia",
 "src": "ca_gc26",
 "vignette": "Hombre de 58 años con adenocarcinoma del antro, resecable y sin metástasis, que va a <span class='hy'>gastrectomía con intención curativa</span>. ¿Qué linfadenectomía es el estándar?",
 "options": [
  "Linfadenectomía D2",
  "Linfadenectomía D1 perigástrica",
  "Disección paraaórtica extendida",
  "Biopsia de ganglio centinela sola"
 ],
 "correct": 0,
 "whyCorrect": "La linfadenectomía D2 es el estándar de la gastrectomía curativa, de preferencia en centros con experiencia.",
 "pearl": "Gastrectomía curativa: D2.",
 "trap": "Limitarse a los ganglios perigástricos.",
 "cita": [
  {
   "donde": "Wang F, et al. CA Cancer J Clin 2026: D2",
   "texto": "these studies established D2 lymphadenectomy as the standard for curative gastrectomy"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el estándar oncológico.",
  "No: es una disección insuficiente.",
  "No: no forma parte del estándar.",
  "No: es una estrategia en investigación para tumor temprano."
 ]
},
{
 "id": "cir-c320",
 "tipo": "conducta",
 "topic": "Coloproctología · Fisura anal: crónica, primera línea",
 "difficulty": "residencia",
 "src": "siucp_fis23",
 "vignette": "Hombre de 40 años con <span class='hy'>dolor anal al defecar hace 4 meses</span>, fisura posterior con bordes indurados e hipertonía del esfínter. Ya probó fibra y baños. ¿Qué indicas?",
 "options": [
  "Corticoide tópico de alta potencia",
  "Esfinterotomía lateral interna inmediata",
  "Dilatación anal digital en consultorio",
  "Bloqueador de calcio o nitrato tópico"
 ],
 "correct": 3,
 "whyCorrect": "En la fisura crónica típica la primera línea es un bloqueador de los canales de calcio o un nitrato tópicos, junto con las medidas dietarias.",
 "pearl": "Fisura crónica: primero relajante tópico del esfínter.",
 "trap": "Operar sin haber intentado el tratamiento médico.",
 "cita": [
  {
   "donde": "Sociedad Italiana de Coloproctología, guía de fisura anal (2023): primera línea",
   "texto": "the first-line treatment may be represented by topical application of calcium channel blockers or nitrates"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no relaja el esfínter.",
  "No: se reserva para la falta de respuesta.",
  "No: tiene riesgo de incontinencia.",
  "Correcta: reduce la hipertonía sin daño esfinteriano."
 ]
},
{
 "id": "cir-c321",
 "tipo": "conducta",
 "topic": "Coloproctología · Fisura anal: presentación atípica",
 "difficulty": "dificil",
 "src": "siucp_fis23",
 "vignette": "Mujer de 24 años con diarrea y pérdida de peso, con una <span class='hy'>fisura anal lateral, múltiple y poco dolorosa</span>. ¿Cuál es el siguiente paso más adecuado?",
 "options": [
  "Formular fibra y baños de asiento únicamente",
  "Iniciar nifedipino tópico y citar en 3 meses",
  "Programar esfinterotomía lateral interna",
  "Estudiar enfermedad asociada con endoscopia"
 ],
 "correct": 3,
 "whyCorrect": "En las fisuras atípicas, sobre todo si se sospecha enfermedad inflamatoria intestinal o cáncer, los estudios como colonoscopia, anoscopia o ecografía endoanal son útiles.",
 "pearl": "Fisura atípica: busca enfermedad inflamatoria, cáncer u otra causa.",
 "trap": "Tratar una fisura lateral como si fuera idiopática.",
 "cita": [
  {
   "donde": "Sociedad Italiana de Coloproctología, guía de fisura anal (2023): atípica",
   "texto": "In patients with atypical anal fissures, especially when an associated pathology including inflammatory bowel diseases or colorectal and anal cancer is suspected, imaging investigations"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: insuficiente ante signos de alarma.",
  "No: trata el síntoma y retrasa el diagnóstico.",
  "No: está mal indicada sin diagnóstico.",
  "Correcta: hay que descartar enfermedad de base."
 ]
},
{
 "id": "cir-c322",
 "tipo": "conducta",
 "topic": "Coloproctología · Fisura anal: refractaria con hipertonía",
 "difficulty": "residencia",
 "src": "siucp_fis23",
 "vignette": "Hombre de 35 años, continente, con fisura crónica que <span class='hy'>no cicatrizó con tratamiento médico</span> y con hipertonía esfinteriana. ¿Qué cirugía es de elección?",
 "options": [
  "Fisurectomía aislada",
  "Esfinterotomía posterior media",
  "Dilatación anal forzada",
  "Esfinterotomía lateral interna"
 ],
 "correct": 3,
 "whyCorrect": "En la fisura crónica refractaria con hipertonía y sin incontinencia, la esfinterotomía lateral interna es el tratamiento de elección.",
 "pearl": "Refractaria + hipertonía + continente: esfinterotomía lateral interna.",
 "trap": "Elegir la dilatación manual, con alto riesgo de incontinencia.",
 "cita": [
  {
   "donde": "Sociedad Italiana de Coloproctología, guía de fisura anal (2023): elección",
   "texto": "lateral internal sphincterotomy should be considered as the treatment of choice in the subjects with no clinical complain of fecal inc"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: cicatriza menos que la esfinterotomía.",
  "No: deja deformidad y manchado.",
  "No: menos eficaz y con incontinencia.",
  "Correcta: mayor tasa de cicatrización."
 ]
},
{
 "id": "cir-c323",
 "tipo": "conducta",
 "topic": "Coloproctología · Fisura anal: riesgo de incontinencia",
 "difficulty": "avanzada",
 "src": "siucp_fis23",
 "vignette": "Mujer multípara con <span class='hy'>lesión obstétrica previa del esfínter</span> y fisura crónica que no respondió al manejo médico; la presión de reposo anal es baja. ¿Qué alternativa quirúrgica eliges?",
 "options": [
  "Dilatación anal digital bajo anestesia",
  "Esfinterotomía lateral interna abierta",
  "Esfinterotomía lateral interna cerrada",
  "Colgajo anocutáneo de avance"
 ],
 "correct": 3,
 "whyCorrect": "Con alto riesgo de incontinencia (presión de reposo baja, cirugía o trauma previo, lesión obstétrica) el colgajo anocutáneo es una alternativa; la esfinterotomía no debe ofrecerse si hay lesión esfinteriana documentada.",
 "pearl": "Esfínter dañado: preservar y usar colgajo.",
 "trap": "Hacer esfinterotomía como a cualquier otro paciente.",
 "cita": [
  {
   "donde": "Sociedad Italiana de Coloproctología, guía de fisura anal (2023): colgajo",
   "texto": "anocutaneous flap may be considered as an alternative surgical option in patients with chronic anal fissure and high risk of incontinence after sphincterotomy"
  },
  {
   "donde": "Sociedad Italiana de Coloproctología, guía de fisura anal (2023): contraindicación",
   "texto": "terotomy should not be offered to patients with baseline fecal incontinence or with a documented anal sphincter injury or obstetrical trauma"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: riesgo alto de incontinencia.",
  "No: agrava el riesgo de incontinencia.",
  "No: la técnica cerrada tiene igual riesgo.",
  "Correcta: cicatriza sin cortar el esfínter."
 ]
},
{
 "id": "cir-c324",
 "tipo": "conducta",
 "topic": "Coloproctología · Hemorroides: trombosis externa reciente",
 "difficulty": "residencia",
 "src": "tscrs_hemo25",
 "vignette": "Hombre de 34 años con un nódulo perianal violáceo y <span class='hy'>dolor intenso y persistente desde hace 24 horas</span>. Se confirma trombosis hemorroidal externa. ¿Qué conducta propones?",
 "options": [
  "Baños de asiento y analgésico oral",
  "Incisión simple y extracción del coágulo",
  "Ligadura con banda elástica del nódulo externo",
  "Escisión completa de la hemorroide trombosada"
 ],
 "correct": 3,
 "whyCorrect": "Con dolor persistente en las primeras 72 horas, la escisión alivia de inmediato y recurre menos que la incisión con evacuación del trombo.",
 "pearl": "Trombosis externa temprana: escindir, no solo incidir.",
 "trap": "Sacar el coágulo por una incisión pequeña, que recurre más.",
 "cita": [
  {
   "donde": "Chang TK, et al. Int J Colorectal Dis 2025: momento",
   "texto": "present with persistent pain (typically within 72 h of onset), hemorrhoidal excision provides immediate relief"
  },
  {
   "donde": "Chang TK, et al. Int J Colorectal Dis 2025: recurrencia",
   "texto": "Complete excision of thrombosed hemorrhoids is associated with a lower recurrence rate of 5% to 19% compared to 30% for simple incision and thrombus evacuation"
  },
  {
   "donde": "TSCRS 2025, enfermedad hemorroidal, Result",
   "texto": "The common outpatient procedures performed for internal hemorrhoids are RBL, bipolar diathermy (Bicap, HET bipolar system), laser photocoagulation, infrared coagulation, sclerotherapy, and cryosurgery."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: con dolor persistente y temprano la escisión alivia ya.",
  "No: recurre con más frecuencia.",
  "No: la ligadura es un procedimiento para hemorroides internas.",
  "Correcta: alivia y recurre menos."
 ]
},
{
 "id": "cir-c325",
 "tipo": "conducta",
 "topic": "Coloproctología · Hemorroides: trombosis externa en resolución",
 "difficulty": "basica",
 "src": "tscrs_hemo25",
 "vignette": "Mujer con trombosis hemorroidal externa que comenzó <span class='hy'>hace seis días</span>; el dolor es leve y el nódulo persiste. ¿Cuál es la conducta?",
 "options": [
  "Incisión y drenaje en el consultorio",
  "Escisión bajo anestesia local",
  "Manejo conservador y seguimiento",
  "Ligadura con banda elástica del nódulo"
 ],
 "correct": 2,
 "whyCorrect": "Pasadas 48 a 72 horas el trombo suele retraerse y los síntomas mejoran, así que ya no se requiere cirugía.",
 "pearl": "Trombosis externa de más de 72 horas: manejo conservador.",
 "trap": "Operar por el aspecto del nódulo y no por los síntomas.",
 "cita": [
  {
   "donde": "Chang TK, et al. Int J Colorectal Dis 2025: evolución",
   "texto": "After 48 to 72 h, the thrombus typically contracts, ameliorating the patient’s symptoms and eliminating the need for surgical treatment."
  },
  {
   "donde": "TSCRS 2025, enfermedad hemorroidal, Result",
   "texto": "present with persistent pain (typically within 72 h of onset), hemorrhoidal excision provides immediate relief"
  },
  {
   "donde": "TSCRS 2025, enfermedad hemorroidal, Result",
   "texto": "Complete excision of thrombosed hemorrhoids is associated with a lower recurrence rate of 5% to 19% compared to 30% for simple incision and thrombus evacuation"
  },
  {
   "donde": "TSCRS 2025, enfermedad hemorroidal, Result",
   "texto": "The common outpatient procedures performed for internal hemorrhoids are RBL, bipolar diathermy (Bicap, HET bipolar system), laser photocoagulation, infrared coagulation, sclerotherapy, and cryosurgery."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: ya no se necesita y la incisión recurre más.",
  "No: el beneficio se da en la fase temprana.",
  "Correcta: pasadas 72 horas suele ceder sin cirugía.",
  "No: la ligadura es un procedimiento para hemorroides internas."
 ]
},
{
 "id": "cir-c326",
 "tipo": "conducta",
 "topic": "Coloproctología · Hemorroides: grado IV",
 "difficulty": "residencia",
 "src": "tscrs_hemo25",
 "vignette": "Hombre de 58 años con hemorroides internas grado IV, <span class='hy'>permanentemente prolapsadas e irreductibles de forma manual</span>, con sangrado frecuente a pesar de medidas conservadoras. ¿Qué le propones?",
 "options": [
  "Ligadura arterial guiada por Doppler",
  "Ligadura con banda elástica en consultorio",
  "Coagulación infrarroja en varias sesiones",
  "Hemorroidectomía"
 ],
 "correct": 3,
 "whyCorrect": "En el grado IV los procedimientos de consultorio no se consideran y está indicada la cirugía.",
 "pearl": "Grado IV: al quirófano, no al consultorio.",
 "trap": "Intentar ligadura en un prolapso irreductible.",
 "cita": [
  {
   "donde": "Chang TK, et al. Int J Colorectal Dis 2025: consultorio",
   "texto": "Outpatient procedures would not be considered for patients with grade IV internal hemorrhoids"
  },
  {
   "donde": "Chang TK, et al. Int J Colorectal Dis 2025: cirugía",
   "texto": "surgery should be considered for grade III or IV internal HD"
  },
  {
   "donde": "TSCRS 2025, enfermedad hemorroidal, Result",
   "texto": "The common outpatient procedures performed for internal hemorrhoids are RBL, bipolar diathermy (Bicap, HET bipolar system), laser photocoagulation, infrared coagulation, sclerotherapy, and cryosurgery."
  },
  {
   "donde": "TSCRS 2025, enfermedad hemorroidal, Result",
   "texto": "Doppler-guided hemorrhoidal artery ligation (DGHAL) and transanal hemorrhoidal dearterialization can be performed with or without mucopexy [54–56]. These techniques can be used in patients with grade II or III HD and are effective and safe."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: se describe para los grados II y III.",
  "No: no se consideran procedimientos de consultorio en grado IV.",
  "No: es un procedimiento de consultorio, que no se considera en grado IV.",
  "Correcta: es la indicación de cirugía."
 ]
},
{
 "id": "cir-c327",
 "tipo": "conducta",
 "topic": "Coloproctología · Hemorroides: paciente anticoagulado",
 "difficulty": "avanzada",
 "src": "tscrs_hemo25",
 "vignette": "Hombre con válvula mecánica, <span class='hy'>anticoagulado y sin posibilidad de suspender</span>, con sangrado por hemorroides internas grado II que no cede con medidas conservadoras. ¿Qué procedimiento es preferible?",
 "options": [
  "Desarterialización guiada por Doppler",
  "Ligadura con banda elástica estándar",
  "Escleroterapia con espuma de polidocanol",
  "Hemorroidectomía convencional programada"
 ],
 "correct": 2,
 "whyCorrect": "En sangrado refractario sin poder suspender el anticoagulante, la escleroterapia puede ser segura y eficaz, aunque falta evidencia de alta calidad. La ligadura está relativamente contraindicada por el riesgo de hemorragia grave al caer la escara.",
 "pearl": "Anticoagulado: esclerosar antes que ligar.",
 "trap": "Elegir la ligadura porque es la primera opción en el paciente común.",
 "cita": [
  {
   "donde": "Chang TK, et al. Int J Colorectal Dis 2025: ligadura",
   "texto": "unable to stop anticoagulant or antiplatelet drugs, injection sclerotherapy with polidocanol foam"
  },
  {
   "donde": "Chang TK, et al. Int J Colorectal Dis 2025: anticoagulados",
   "texto": "may be safe and effective treatment options, although further high-quality evidence is needed"
  },
  {
   "donde": "TSCRS 2025, enfermedad hemorroidal, Result",
   "texto": "Rubber band ligation (RBL) is relatively contraindicated in patients on anticoagulant or antiplatelet drugs because of the risk of catastrophic rectal bleeding after the eschar is cast off."
  },
  {
   "donde": "TSCRS 2025, enfermedad hemorroidal, Result",
   "texto": "Transanal hemorrhoidal dearterialization [78] has been proven safe in a cohort of patients mainly taking acetylsalicylic acid (ASA), so it cannot be recommended for patients taking other anticoagulants."
  },
  {
   "donde": "TSCRS 2025, enfermedad hemorroidal, Result",
   "texto": "If RBL or hemorrhoidectomy is required for high-grade or complicated HD, anticoagulant or antiplatelet medications should be reviewed and preferably discontinued in the perioperative period"
  },
  {
   "donde": "Chang TK, Result",
   "texto": "For patients with grade I, II, or III internal hemorrhoids, RBL is recommended because it is more effective and involves fewer treatments than sclerotherapy and infrared coagulation"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: su seguridad se ha visto sobre todo con aspirina.",
  "No: riesgo de sangrado grave al caer la escara.",
  "Correcta: puede ser segura y eficaz sin suspender el anticoagulante.",
  "No: obliga a revisar el anticoagulante y, de preferencia, suspenderlo."
 ]
},
{
 "id": "cir-c328",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Gastrosquisis: momento y vía del parto",
 "difficulty": "residencia",
 "src": "ernica_gq24",
 "vignette": "Gestante cuyo feto tiene gastrosquisis <span class='hy'>no complicada</span>, sin otras indicaciones obstétricas. ¿Qué plan de parto propones?",
 "options": [
  "Cesárea programada en la semana 39",
  "Cesárea electiva en la semana 34",
  "Inducción rutinaria en la semana 32",
  "Parto vaginal entre las semanas 37 y 39"
 ],
 "correct": 3,
 "whyCorrect": "En gastrosquisis no complicada se sugiere parto vaginal entre 37+0 y 39+0 semanas; adelantar el nacimiento no mostró ventajas.",
 "pearl": "Gastrosquisis simple: vaginal y a término.",
 "trap": "Creer que las asas expuestas obligan a cesárea pretérmino.",
 "cita": [
  {
   "donde": "ERNICA, gastrosquisis 2024: recomendación 1.1",
   "texto": "The panel suggests vaginal birth between 37^+0^ and 39^+0^ in children with uncomplicated gastroschisis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la cesárea no es necesaria por el defecto.",
  "No: la prematurez no aporta beneficio.",
  "No: expone a prematurez sin motivo.",
  "Correcta: es lo sugerido."
 ]
},
{
 "id": "cir-c329",
 "tipo": "datos",
 "topic": "Cirugía pediátrica · Gastrosquisis: inicio de la vía enteral",
 "difficulty": "dificil",
 "src": "ernica_gq24",
 "vignette": "Neonato ya reparado de una gastrosquisis simple. ¿Dentro de qué plazo tras la reparación se sugiere <span class='hy'>iniciar la alimentación enteral</span>?",
 "options": [
  "A partir de la sexta semana",
  "Entre los días 21 y 28",
  "En los primeros 14 días",
  "Al completar el peso de 3 kg"
 ],
 "correct": 2,
 "whyCorrect": "Se sugiere iniciar la alimentación enteral en los primeros 14 días tras la reparación; si los residuos son escasos puede considerarse antes del día 7.",
 "pearl": "Alimentar antes de 14 días.",
 "trap": "Mantener ayuno prolongado por miedo al íleo.",
 "cita": [
  {
   "donde": "ERNICA, gastrosquisis 2024: recomendación 3.1",
   "texto": "The panel suggests starting enteral feeding within the first 14 days post repair"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es excesivo.",
  "No: retrasa de forma innecesaria.",
  "Correcta: es el plazo sugerido.",
  "No: el peso no define el inicio."
 ]
},
{
 "id": "cir-c330",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Gastrosquisis: cierre sin anestesia general",
 "difficulty": "avanzada",
 "src": "ernica_gq24",
 "vignette": "Neonato con gastrosquisis simple cuyas asas se reducen y cuyo defecto se cerrará <span class='hy'>sin anestesia general</span>. ¿Qué tipo de cierre se sugiere?",
 "options": [
  "Dejar el defecto abierto un año",
  "Cierre primario de fascia con puntos",
  "Malla sintética de entrada",
  "Cierre sin suturas"
 ],
 "correct": 3,
 "whyCorrect": "Cuando la reparación se hace sin anestesia general se sugiere el cierre sin suturas; bajo anestesia general se prefiere suturar para evitar hernia.",
 "pearl": "Sin anestesia: sin suturas.",
 "trap": "Exigir anestesia general para suturar en todos.",
 "cita": [
  {
   "donde": "ERNICA, gastrosquisis 2024: recomendación 2.2",
   "texto": "The panel suggests sutureless closure in neonates with gastroschisis and who undergo repair without general anesthesia"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no corresponde en gastrosquisis.",
  "No: se prefiere cuando hay anestesia general.",
  "No: se reserva para cuando no se logra cerrar la fascia.",
  "Correcta: es lo sugerido en este escenario."
 ]
},
{
 "id": "cir-c331",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Onfalocele: urgencia de la cirugía",
 "difficulty": "residencia",
 "src": "ernica_onf26",
 "vignette": "Recién nacido estable con onfalocele <span class='hy'>no gigante y con el saco íntegro</span>. ¿Cómo programas la cirugía?",
 "options": [
  "De urgencia en las primeras dos horas",
  "Según su estado y el equipo disponible, sin urgencia",
  "Solo después del primer año de vida",
  "Antes del traslado, en cualquier quirófano"
 ],
 "correct": 1,
 "whyCorrect": "En el onfalocele no gigante y no roto, el momento de la cirugía se elige según la condición del paciente y la disponibilidad de un equipo experto; no es una emergencia.",
 "pearl": "Onfalocele íntegro no es emergencia.",
 "trap": "Tratarlo con la urgencia de una gastrosquisis expuesta.",
 "cita": [
  {
   "donde": "ERNICA, onfalocele 2026: recomendación de momento quirúrgico",
   "texto": "the procedure should not be considered an emergency"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el saco protege las vísceras.",
  "Correcta: es lo recomendado.",
  "No: el diferimiento es para el manejo no operatorio del gigante.",
  "No: requiere equipo con experiencia."
 ]
},
{
 "id": "cir-c332",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Onfalocele: gigante con compromiso respiratorio",
 "difficulty": "avanzada",
 "src": "ernica_onf26",
 "vignette": "Neonato con onfalocele <span class='hy'>gigante</span>, hipoplasia pulmonar e hipertensión pulmonar. ¿Qué estrategia se sugiere?",
 "options": [
  "Reducción forzada bajo relajación",
  "Cierre primario inmediato a tensión",
  "Manejo no operatorio y cierre diferido",
  "Resección del hígado herniado"
 ],
 "correct": 2,
 "whyCorrect": "Con dificultad respiratoria, hipertensión o hipoplasia pulmonar se sugiere manejo no operatorio con cierre diferido.",
 "pearl": "Pulmón enfermo: epitelizar y cerrar después.",
 "trap": "Cerrar a presión y empeorar la ventilación.",
 "cita": [
  {
   "donde": "ERNICA, onfalocele 2026: recomendación en onfalocele gigante",
   "texto": "The panel suggests non-operative management with delayed closure for patients with respiratory distress, pulmonary hypertension or lung hypoplasia"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: tiene el mismo riesgo respiratorio.",
  "No: eleva la presión abdominal y empeora la ventilación.",
  "Correcta: evita comprometer más el pulmón.",
  "No: no es parte del tratamiento."
 ]
},
{
 "id": "cir-c333",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Onfalocele: qué no aplicar sobre el saco",
 "difficulty": "dificil",
 "src": "ernica_onf26",
 "vignette": "En un onfalocele gigante que se manejará sin cirugía inicial, ¿qué sustancia debes <span class='hy'>evitar</span> sobre el saco?",
 "options": [
  "Cobertura no adherente",
  "Miel",
  "Solución salina",
  "Yodopovidona"
 ],
 "correct": 3,
 "whyCorrect": "Se recomienda no usar mercurocromo, soluciones de plata ni yodopovidona, y preferir sustancias no tóxicas como miel o solución salina.",
 "pearl": "Sobre el saco: nada tóxico.",
 "trap": "Usar antisépticos yodados por costumbre.",
 "cita": [
  {
   "donde": "ERNICA, onfalocele 2026: recomendación tópica",
   "texto": "The panel recommends refraining from using mercurochrome, silver solutions and povidone iodine"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: protege sin ser tóxica.",
  "No: es una de las opciones sugeridas.",
  "No: es una de las opciones sugeridas.",
  "Correcta: se debe evitar."
 ]
},
{
 "id": "cir-c334",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Onfalocele: estudio genético",
 "difficulty": "avanzada",
 "src": "ernica_onf26",
 "vignette": "Recién nacido con onfalocele y sin un diagnóstico sindrómico claro. ¿Qué estudio genético se sugiere <span class='hy'>ofrecer</span>?",
 "options": [
  "Cariotipo como único estudio",
  "Secuenciación del exoma completo",
  "Prueba de una sola mutación puntual",
  "Ningún estudio si el examen es normal"
 ],
 "correct": 1,
 "whyCorrect": "Se sugiere ofrecer secuenciación del exoma completo a los pacientes con onfalocele, y del genoma cuando esté disponible.",
 "pearl": "Onfalocele: pensar en síndrome.",
 "trap": "Descartar un síndrome solo por el examen físico.",
 "cita": [
  {
   "donde": "ERNICA, onfalocele 2026: recomendación genética",
   "texto": "The panel suggests offering Whole Exome Sequencing"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: deja sin detectar muchas causas.",
  "Correcta: es lo sugerido.",
  "No: no hay una mutación única.",
  "No: el rendimiento del estudio justifica ofrecerlo."
 ]
},
{
 "id": "cir-c335",
 "tipo": "datos",
 "topic": "Cirugía pediátrica · Onfalocele: momento del cierre diferido",
 "difficulty": "dificil",
 "src": "ernica_onf26",
 "vignette": "Los padres de un niño cuyo saco gigante ya se cubrió de piel preguntan <span class='hy'>cuándo podrán operarle la hernia ventral</span>. ¿Qué edad mínima les indicas?",
 "options": [
  "Seis meses de edad",
  "Tres meses de edad",
  "Un año de edad",
  "Cinco años de edad"
 ],
 "correct": 2,
 "whyCorrect": "Tras el manejo no operatorio se sugiere planear el cierre diferido no antes del año de edad.",
 "pearl": "Cierre diferido: desde el año.",
 "trap": "Cerrar pronto y provocar síndrome compartimental.",
 "cita": [
  {
   "donde": "ERNICA, onfalocele 2026: recomendación de cierre diferido",
   "texto": "not before the patient reaches the age of 1 year old"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es demasiado pronto.",
  "No: es demasiado pronto.",
  "Correcta: es la edad sugerida.",
  "No: no se sugiere esperar tanto."
 ]
},
{
 "id": "cir-c336",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Cirugía · Divertículo de Meckel: gammagrafía negativa en adulto",
 "difficulty": "dificil",
 "src": "meckel_cog25",
 "vignette": "Hombre de 28 años con sangrado digestivo de origen oscuro. Endoscopias normales y <span class='hy'>gammagrafía de Meckel negativa</span>. ¿Cómo interpretas el resultado?",
 "options": [
  "Obliga a repetir solo la misma prueba",
  "Lo descarta: la prueba detecta casi todos",
  "Lo descarta porque en adultos no sangra",
  "No lo descarta: rinde menos en adultos"
 ],
 "correct": 3,
 "whyCorrect": "La gammagrafía tiene sensibilidad de 80 a 92 % en niños pero de 62 a 88 % en adultos; suele requerirse combinar cápsula endoscópica, tomografía y enteroscopia asistida.",
 "pearl": "En el adulto, una gammagrafía negativa no descarta el Meckel.",
 "trap": "Trasladar el rendimiento pediátrico al adulto.",
 "cita": [
  {
   "donde": "Guía para gastroenterólogos (Butler, 2025), resumen: resumen",
   "texto": "Meckel's scan has a sensitivity of 80-92% in children but 62-88% in adults"
  },
  {
   "donde": "Guía para gastroenterólogos (Butler, 2025), resumen: resumen",
   "texto": "A high index of suspicion and a multimodality combination of SBCE, Meckel's scan, CT and DAE is often required to diagnose MD"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se necesita un enfoque multimodal.",
  "No: su sensibilidad en adultos es limitada.",
  "No: el sangrado también ocurre en adultos.",
  "Correcta: la sospecha se mantiene y se usan otros estudios."
 ]
},
{
 "id": "cir-c337",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Cirugía · Divertículo de Meckel: complicación según la edad",
 "difficulty": "residencia",
 "src": "meckel_rg26",
 "vignette": "Residente pregunta cuál es la complicación <span class='hy'>más característica del adulto</span> frente a la del niño en el divertículo de Meckel. ¿Cuál respondes?",
 "options": [
  "Sangrado, frente a diverticulitis en el niño",
  "Diverticulitis, frente a sangrado en el niño",
  "Perforación por cáncer, frente a hernia en el niño",
  "Fístula umbilical, frente a sangrado en el niño"
 ],
 "correct": 1,
 "whyCorrect": "Los niños se presentan más a menudo con sangrado digestivo y en los adultos es más común la diverticulitis; la obstrucción intestinal puede ocurrir a cualquier edad.",
 "pearl": "Niño: sangra. Adulto: se inflama. Obstrucción: cualquier edad.",
 "trap": "Invertir la presentación por edades.",
 "cita": [
  {
   "donde": "Imagen del Meckel (Panda, 2026), resumen: resumen",
   "texto": "Children more commonly present with gastrointestinal bleeding, while diverticulitis is more common in adults"
  },
  {
   "donde": "Imagen del Meckel (Panda, 2026), resumen: resumen",
   "texto": "Small-bowel obstruction can occur at any age"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: está invertido.",
  "Correcta: es el patrón por edad.",
  "No: el cáncer no es la forma habitual.",
  "No: no es la presentación característica del adulto."
 ]
},
{
 "id": "cir-c338",
 "tipo": "conducta",
 "topic": "Cirugía · Divertículo de Meckel: hallazgo incidental con factores de riesgo",
 "difficulty": "dificil",
 "src": "meckel_sr24",
 "vignette": "Hombre de 24 años operado por otra causa, sin peritonitis, en quien se halla un <span class='hy'>Meckel de 3 cm</span> asintomático. ¿Cuál es la conducta más razonable?",
 "options": [
  "Resecar todo el íleon terminal y el ciego",
  "Dejarlo, porque no produce síntomas",
  "Resecarlo, por sus factores de riesgo",
  "Programar gammagrafía anual de control"
 ],
 "correct": 2,
 "whyCorrect": "La evidencia favorece la resección individualizada del Meckel incidental; sexo masculino, edad menor de 50 años, longitud mayor de 2 cm o aspecto anormal se asocian con enfermedad sintomática.",
 "pearl": "Varón joven con Meckel largo: favorece resecar.",
 "trap": "Tratar todo hallazgo incidental de la misma forma.",
 "cita": [
  {
   "donde": "Revisión sistemática (Yagnik, 2024), Discussion",
   "texto": "These include male gender, age below 50 years, MD longer than 2 cm or with obvious abnormality"
  },
  {
   "donde": "Revisión sistemática (Yagnik, 2024), Conclusion",
   "texto": "an individualized patient-centric decision weighted towards resection"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es una cirugía desproporcionada.",
  "No: la decisión es individual, y aquí favorece resecar.",
  "Correcta: reúne sexo, edad y longitud.",
  "No: no hay vigilancia que sustituya la decisión."
 ]
},
{
 "id": "cir-c339",
 "tipo": "conducta",
 "topic": "Cirugía · Divertículo de Meckel: hallazgo incidental con peritonitis",
 "difficulty": "dificil",
 "src": "meckel_sr24",
 "vignette": "Paciente en laparotomía por úlcera perforada, con <span class='hy'>contaminación difusa de la cavidad</span>. En el íleon hay un divertículo de aspecto sano. ¿Qué decides sobre él?",
 "options": [
  "Exteriorizarlo como ileostomía",
  "Resecarlo con anastomosis primaria",
  "Invaginarlo y fijarlo a la pared",
  "No resecarlo en este contexto"
 ],
 "correct": 3,
 "whyCorrect": "Se ha recomendado no resecar el Meckel asintomático cuando hay peritonitis generalizada, implante de prótesis programado, asas distendidas o carcinomatosis; a lo sumo se secciona una banda vitelina.",
 "pearl": "Peritonitis generalizada: no resecar el Meckel incidental.",
 "trap": "Aplicar los criterios de resección sin mirar el campo quirúrgico.",
 "cita": [
  {
   "donde": "Revisión sistemática (Yagnik, 2024), Discussion",
   "texto": "they also recommended against resection in cases with generalized peritonitis, planned implantation of prostheses, distended bowel or carcinomatosis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay motivo para derivar el intestino.",
  "No: añade riesgo de fuga en campo contaminado.",
  "No: no es una técnica indicada.",
  "Correcta: el contexto lo contraindica."
 ]
},
{
 "id": "cir-c340",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Criptorquidia: bilateral no palpable",
 "difficulty": "dificil",
 "src": "afp_cripto23",
 "vignette": "Recién nacido a término en quien <span class='hy'>no se palpa ninguno de los dos testículos</span>. ¿Qué evaluación es prioritaria?",
 "options": [
  "Ecografía escrotal de control al año de vida",
  "Estudio endocrino por desarrollo sexual diferente",
  "Orquidopexia bilateral en la primera semana",
  "Observación hasta la pubertad sin estudios"
 ],
 "correct": 1,
 "whyCorrect": "Ante testículos bilaterales no palpables se requiere evaluación endocrinológica para descartar trastornos del desarrollo sexual.",
 "pearl": "Ninguno palpable: pensar en desarrollo sexual diferente.",
 "trap": "Tratarlo como una criptorquidia corriente.",
 "cita": [
  {
   "donde": "Revisión de criptorquidia (Am Fam Physician 2023), evaluación",
   "texto": "Patients with bilateral undescended testicles that are nonpalpable should undergo endocrinologic evaluation for sexual development disorders"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: retrasa un diagnóstico urgente.",
  "Correcta: es lo primero a descartar.",
  "No: se opera sin conocer la causa.",
  "No: omite un estudio necesario."
 ]
},
{
 "id": "cir-c341",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Criptorquidia: testículo retráctil",
 "difficulty": "residencia",
 "src": "afp_cripto23",
 "vignette": "Niño de 4 años con un testículo que sube al canal y <span class='hy'>se deja descender y permanece en la bolsa</span>. ¿Cuál es la conducta?",
 "options": [
  "Tratamiento con gonadotropina coriónica",
  "Orquidopexia en los próximos meses",
  "Control anual hasta la pubertad",
  "Alta definitiva sin más controles"
 ],
 "correct": 2,
 "whyCorrect": "El testículo retráctil es una variante que se vigila cada año hasta la pubertad, porque puede volverse ascendido; después ese riesgo es improbable.",
 "pearl": "Retráctil: vigilar cada año.",
 "trap": "Darle de alta o llevarlo de una vez a cirugía.",
 "cita": [
  {
   "donde": "Revisión de criptorquidia (Am Fam Physician 2023), testículo retráctil",
   "texto": "Retractile testicles are a variant of cryptorchidism and should be monitored annually until puberty"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el manejo indicado.",
  "No: no requiere cirugía si permanece abajo.",
  "Correcta: vigila un posible ascenso.",
  "No: puede ascender más adelante."
 ]
},
{
 "id": "cir-c342",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Cabeza y cuello · Glándulas salivales: sitio de los cálculos",
 "difficulty": "basica",
 "src": "afp_saliv24",
 "vignette": "¿En qué glándula se forma la <span class='hy'>mayoría de los cálculos salivales</span>?",
 "options": [
  "Salivales menores",
  "Parótida",
  "Sublingual",
  "Submandibular"
 ],
 "correct": 3,
 "whyCorrect": "Las submandibulares producen saliva mucinosa rica en calcio y fosfato que drena por un conducto largo contra la gravedad: concentran más del 80% de los cálculos.",
 "pearl": "Cálculo salival: submandibular.",
 "trap": "Responder parótida por ser la más grande.",
 "cita": [
  {
   "donde": "Revisión de glándulas salivales (Am Fam Physician 2024), epidemiología",
   "texto": "The submandibular glands are responsible for more than 80% of salivary stones"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es la localización habitual.",
  "No: es más propensa a infección y tumores.",
  "No: rara vez forma cálculos.",
  "Correcta: saliva espesa y conducto ascendente."
 ]
},
{
 "id": "cir-c343",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Cabeza y cuello · Glándulas salivales: germen de la sialoadenitis",
 "difficulty": "residencia",
 "src": "afp_saliv24",
 "vignette": "Adulto mayor deshidratado con parotiditis supurativa aguda. ¿Cuál es la <span class='hy'>bacteria más frecuente</span>?",
 "options": [
  "Streptococcus pyogenes",
  "Staphylococcus aureus",
  "Pseudomonas aeruginosa",
  "Haemophilus influenzae"
 ],
 "correct": 1,
 "whyCorrect": "La sialoadenitis puede ser bacteriana, viral u obstructiva; la bacteria más común es Staphylococcus aureus.",
 "pearl": "Sialoadenitis bacteriana: cubrir S. aureus.",
 "trap": "Elegir un antibiótico sin actividad antiestafilocócica.",
 "cita": [
  {
   "donde": "Revisión de glándulas salivales (Am Fam Physician 2024), sialoadenitis",
   "texto": "the most common bacteria is Staphylococcus aureus"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el principal.",
  "Correcta: es el germen más frecuente.",
  "No: no es lo habitual.",
  "No: no es el principal."
 ]
},
{
 "id": "cir-c344",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Cabeza y cuello · Glándulas salivales: parotiditis recurrente en vacunados",
 "difficulty": "dificil",
 "src": "afp_saliv24",
 "vignette": "Niño con <span class='hy'>vacunas completas</span> que presenta episodios repetidos de inflamación parotídea. ¿Cuál es la causa más probable en ese contexto?",
 "options": [
  "Adenoma pleomorfo de parótida",
  "Parotiditis por virus de paperas",
  "Parotiditis recurrente juvenil",
  "Sialolitiasis de la sublingual"
 ],
 "correct": 2,
 "whyCorrect": "En niños, las paperas son la causa viral más común a nivel global, pero en poblaciones vacunadas predomina la parotiditis recurrente juvenil.",
 "pearl": "Vacunado y con recurrencias: parotiditis juvenil.",
 "trap": "Diagnosticar paperas en cada episodio.",
 "cita": [
  {
   "donde": "Revisión de glándulas salivales (Am Fam Physician 2024), etiología",
   "texto": "mumps (globally) and juvenile recurrent parotitis (in vaccinated populations)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es una masa firme de crecimiento lento.",
  "No: es raro que repita y menos en vacunados.",
  "Correcta: es lo típico en vacunados.",
  "No: no produce inflamación parotídea."
 ]
},
{
 "id": "cir-c345",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Cabeza y cuello · Trastornos temporomandibulares: diagnóstico",
 "difficulty": "residencia",
 "src": "afp_tmd23",
 "vignette": "Mujer de 29 años con dolor preauricular, <span class='hy'>chasquido al abrir la boca</span> y dolor a la palpación de los músculos de la masticación. ¿Cómo se establece el diagnóstico?",
 "options": [
  "Con radiografía panorámica y laboratorios",
  "Con resonancia magnética de ambas articulaciones",
  "Con tomografía y electromiografía facial",
  "Con la historia clínica y el examen físico"
 ],
 "correct": 3,
 "whyCorrect": "El diagnóstico es clínico; la tomografía o la resonancia se reservan para cuando hay duda diagnóstica.",
 "pearl": "Trastorno temporomandibular: diagnóstico clínico.",
 "trap": "Pedir imágenes de entrada.",
 "cita": [
  {
   "donde": "Revisión de trastornos temporomandibulares (Am Fam Physician 2023), diagnóstico",
   "texto": "The diagnosis is based on history and physical examination"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no confirman este trastorno.",
  "No: se reserva para los casos dudosos.",
  "No: no son el primer paso.",
  "Correcta: basta la clínica en el cuadro típico."
 ]
},
{
 "id": "cir-c346",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Cabeza y cuello · Trastornos temporomandibulares: manejo inicial",
 "difficulty": "residencia",
 "src": "afp_tmd23",
 "vignette": "Paciente con diagnóstico reciente de trastorno temporomandibular y dolor moderado. ¿Cuál es el <span class='hy'>manejo inicial</span> más adecuado?",
 "options": [
  "Educación, dieta blanda, terapia física y AINE",
  "Cirugía artroscópica de la articulación afectada",
  "Infiltración con plasma rico en plaquetas",
  "Antibiótico y férula rígida permanente"
 ],
 "correct": 0,
 "whyCorrect": "El manejo incluye educación (higiene del sueño, dieta blanda), terapia cognitivo-conductual y física, y fármacos como los AINE; la cirugía se reserva para casos refractarios.",
 "pearl": "Empezar conservador; cirugía solo si es refractario.",
 "trap": "Saltar a procedimientos con beneficio débil.",
 "cita": [
  {
   "donde": "Revisión de trastornos temporomandibulares (Am Fam Physician 2023), tratamiento",
   "texto": "Nonpharmacologic therapy includes patient education"
  },
  {
   "donde": "Revisión de trastornos temporomandibulares (Am Fam Physician 2023), tratamiento",
   "texto": "A referral to oral and maxillofacial surgery is indicated for refractory cases"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el manejo conservador de inicio.",
  "No: se reserva para el dolor refractario.",
  "No: la evidencia de beneficio es débil.",
  "No: no es una infección."
 ]
},
{
 "id": "cir-c347",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Cuerpo extraño ingerido: estudio inicial",
 "difficulty": "basica",
 "src": "afp_cext26",
 "vignette": "Niño de 4 años asintomático; la madre cree que <span class='hy'>se tragó un juguete metálico</span>. ¿Con qué estudio empieza?",
 "options": [
  "Tomografía con contraste",
  "Radiografía simple",
  "Ecografía de abdomen",
  "Endoscopia diagnóstica"
 ],
 "correct": 1,
 "whyCorrect": "El diagnóstico empieza con radiografía simple, que es la más sensible para objetos metálicos.",
 "pearl": "Sospecha de cuerpo extraño metálico: radiografía simple primero.",
 "trap": "Llevar a endoscopia sin localizar el objeto.",
 "cita": [
  {
   "donde": "Revisión de ingestión de cuerpos extraños en niños (Am Fam Physician 2026), diagnóstico",
   "texto": "Diagnosis should begin with plain radiography because it is most sensitive for metallic objects"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: irradia más y no es el primer paso.",
  "Correcta: localiza el objeto metálico.",
  "No: no es la prueba para metales.",
  "No: se decide después de localizarlo."
 ]
},
{
 "id": "cir-c348",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Cuerpo extraño ingerido: pila de botón, medida puente",
 "difficulty": "dificil",
 "src": "afp_cext26",
 "vignette": "Niña de 3 años que tragó una <span class='hy'>pila de botón</span> hace una hora, alojada en el esófago. Mientras se organiza la endoscopia urgente, ¿qué puede darse?",
 "options": [
  "Carbón activado",
  "Jarabe para inducir vómito",
  "Miel por vía oral",
  "Un vaso de leche con antiácido"
 ],
 "correct": 2,
 "whyCorrect": "La pila de botón es una emergencia por el daño tisular rápido; la miel o el sucralfato pueden usarse como tratamiento puente, sin retrasar la endoscopia.",
 "pearl": "Pila en esófago: miel (mayor de un año) mientras llega la endoscopia.",
 "trap": "Inducir el vómito o esperar a que la pila pase sola.",
 "cita": [
  {
   "donde": "Revisión de ingestión de cuerpos extraños en niños (Am Fam Physician 2026), pila de botón",
   "texto": "honey or sucralfate can be used as interim treatment before emergent EGD"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no neutraliza la lesión y dificulta la visión.",
  "No: expone de nuevo la mucosa y arriesga aspiración.",
  "Correcta: es la medida puente descrita.",
  "No: no hay respaldo y no frena el daño."
 ]
},
{
 "id": "cir-c349",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Cuerpo extraño ingerido: moneda en esófago proximal",
 "difficulty": "residencia",
 "src": "afp_cext26",
 "vignette": "Preescolar que rechaza los sólidos tras jugar con dinero. Se confirma una <span class='hy'>moneda alojada en la parte alta del esófago</span>. ¿Qué plan es el indicado?",
 "options": [
  "Cirugía abierta de entrada",
  "Observación en casa una semana",
  "Laxante y control de las heces",
  "Extracción por endoscopia"
 ],
 "correct": 3,
 "whyCorrect": "Las monedas a menudo pasan solas, pero las grandes o alojadas proximalmente en niños pequeños pueden requerir endoscopia.",
 "pearl": "Moneda alta y con síntomas en un niño pequeño: endoscopia.",
 "trap": "Aplicar la observación de una moneda gástrica a una esofágica sintomática.",
 "cita": [
  {
   "donde": "Revisión de ingestión de cuerpos extraños en niños (Am Fam Physician 2026), monedas",
   "texto": "large or proximally lodged coins in young children may require EGD"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la endoscopia la resuelve antes.",
  "No: eso vale para la que ya llegó al estómago.",
  "No: no moviliza una moneda impactada.",
  "Correcta: está alta y produce síntomas."
 ]
},
{
 "id": "cir-c350",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Cirugía pediátrica · Cuerpo extraño ingerido: impactación de alimento",
 "difficulty": "residencia",
 "src": "afp_cext26",
 "vignette": "Adolescente que desde una comida <span class='hy'>no puede tragar ni la saliva</span>; se sospecha impactación de carne en el esófago. ¿Qué conducta corresponde?",
 "options": [
  "Endoscopia de emergencia",
  "Radiografía de control en 24 horas",
  "Dieta líquida y cita ambulatoria",
  "Inhibidor de bomba y observación"
 ],
 "correct": 0,
 "whyCorrect": "Las impactaciones de alimento y los objetos absorbentes requieren endoscopia de emergencia porque tienden a obstruir el esófago.",
 "pearl": "Bolo impactado con sialorrea: endoscopia ya.",
 "trap": "Esperar el paso espontáneo con el paciente sin manejar su saliva.",
 "cita": [
  {
   "donde": "Revisión de ingestión de cuerpos extraños en niños (Am Fam Physician 2026), impactación",
   "texto": "Food impactions and absorptive objects also require emergent EGD because of their propensity to obstruct the esophagus"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: hay obstrucción y riesgo de aspiración.",
  "No: el retraso aumenta el daño.",
  "No: no puede tragar líquidos.",
  "No: no desimpacta el bolo."
 ]
},
{
 "id": "cir-c351",
 "tipo": "conducta",
 "lote": "2027-01-02",
 "topic": "Trauma · TEC grave: deterioro pupilar antes del traslado",
 "difficulty": "residencia",
 "src": "wses_tbi23",
 "vignette": "Hombre de 27 años, motociclista sin casco, atendido en un hospital sin neurocirugía. Ingresó con Glasgow de 7, fue intubado y la tomografía mostró un hematoma subdural agudo derecho con desviación de la línea media de 8 mm, sin otras lesiones. El centro de referencia ya lo aceptó y la ambulancia llega en 40 minutos. En la espera presenta pupila derecha de 5 mm sin reactividad, antes de 3 mm y reactiva. PA 150/90 mmHg, FC 54 lpm, SpO2 97 %, PaCO2 38 mmHg, glucemia 118 mg/dL y sodio 139 mEq/L. Además de sostener oxigenación y presión, ¿cuál es la conducta más adecuada?",
 "options": [
  "Osmoterapia, hiperventilación sostenida y más sedación",
  "Osmoterapia, hiperventilación breve y suspender sedación",
  "Osmoterapia, hiperventilación breve y más sedación",
  "Osmoterapia, hiperventilación sostenida y suspender sedación"
 ],
 "correct": 2,
 "whyCorrect": "Una pupila que se dilata y deja de reaccionar en un trauma grave indica alta probabilidad de hipertensión intracraneal o de herniación mientras espera la neurocirugía. Corresponde osmoterapia, hiperventilación de corta duración y más sedación, manteniendo una presión arterial aceptable. La hiperventilación es solo un puente: la meta habitual de PaCO2 es de 35 a 38 mmHg.",
 "pearl": "Signos de herniación en espera de neurocirugía: osmoterapia, hiperventilación corta y más sedación.",
 "trap": "Sostener la hiperventilación como si fuera una meta, o retirar la sedación para volver a examinar.",
 "cita": [
  {
   "donde": "WSES, recomendación 26",
   "texto": "We recommend osmotherapy as a therapeutic maneuver to be utilized in patients with signs of intracranial hypertension/brain herniation awaiting emergent neurosurgery"
  },
  {
   "donde": "WSES, recomendación 27",
   "texto": "We recommend short-term hyperventilation as a therapeutic maneuver that should be utilized only in patients with signs of brain herniation awaiting emergent neurosurgery"
  },
  {
   "donde": "WSES, recomendación 28",
   "texto": "We recommend an increase in sedation, while maintaining an acceptable ABP"
  },
  {
   "donde": "WSES, recomendación 15",
   "texto": "We recommend against discontinuation of sedation to obtain a reliable neurological evaluation in patients with radiological signs of intracranial hypertension (i.e., midline shift, compression of the basal cisterns, sulcal effacement, etc.)"
  },
  {
   "donde": "WSES, metas ventilatorias",
   "texto": "maintaining SpO2 > 94% and a PaCO2 of 35–38 mmHg"
  },
  {
   "donde": "Hossain 2023, pupilas",
   "texto": "Patients presenting with low GCS scores, including extensor posturing and/or dilated pupil(s), have a high likelihood of increased ICP and/or cerebral herniation, requiring temporary ICP-reducing measures.",
   "fuente": "hossain_tbi23"
  }
 ],
 "porOpcion": [
  "No: la hiperventilación ante herniación es de corta duración.",
  "No: con signos radiológicos de hipertensión intracraneal no se suspende la sedación.",
  "Correcta: son las tres medidas puente ante signos de herniación.",
  "No: prolonga la hiperventilación y además retira la sedación."
 ],
 "verificado": "2027-01-02"
},
{
 "id": "cir-c352",
 "tipo": "conducta",
 "lote": "2027-01-02",
 "topic": "Obstrucción intestinal · Radiografía de abdomen no concluyente ante sospecha de vólvulo",
 "difficulty": "residencia",
 "src": "wses_volvulo23",
 "vignette": "Mujer de 78 años institucionalizada, con estreñimiento crónico, consulta por dos días de distensión abdominal progresiva y ausencia de deposiciones y flatos. Presión arterial 122/70 mmHg, frecuencia cardíaca 92 por minuto, temperatura 36,8 °C. El abdomen está distendido y timpánico, sin signos de irritación peritoneal. El lactato y el hemograma son normales. La radiografía simple muestra gran dilatación del colon, sin imagen en grano de café ni aire libre. ¿Cuál es el paso a seguir?",
 "options": [
  "Enema de colon con bario",
  "Destorsión inicial con endoscopio flexible",
  "Resección urgente del colon sigmoide",
  "Tomografía de abdomen con contraste intravenoso"
 ],
 "correct": 3,
 "whyCorrect": "Cuando la clínica y la radiografía simple no bastan para confirmar el vólvulo, corresponde una tomografía urgente, que además evalúa isquemia y otras causas de obstrucción del colon, como una neoplasia o una seudoobstrucción.",
 "pearl": "Radiografía que no define: tomografía urgente antes de actuar.",
 "trap": "Pasar a la endoscopia terapéutica sin haber confirmado el diagnóstico.",
 "cita": [
  {
   "donde": "WSES, recomendación 3",
   "texto": "CT imaging can be used in cases where the diagnosis is in doubt, or if ischemia or perforation is suspected."
  },
  {
   "donde": "WSES, cuándo es urgente",
   "texto": "In cases in which clinical assessment and plain abdominal radiographs are insufficient to confirm the diagnosis of sigmoid volvulus, or if a complication is suspected (e.g., impending ischemia), urgent CT imaging is indicated."
  },
  {
   "donde": "WSES, contraste intravenoso",
   "texto": "When performing CT imaging, the use of intravenous contrast can facilitate the diagnosis of colonic ischemia"
  },
  {
   "donde": "WSES, otros diagnósticos",
   "texto": "Other diagnoses that can mimic the presentation of colonic volvulus, such as obstruction due to a neoplasm or pseudo-obstruction, can also be evaluated"
  },
  {
   "donde": "WSES, enema con contraste",
   "texto": "a water-soluble contrast is much preferred over barium contrast"
  },
  {
   "donde": "WSES, recomendación 5",
   "texto": "Urgent sigmoid resection is indicated when endoscopic detorsion of the sigmoid colon is not successful and in cases of non-viable or perforated colon."
  }
 ],
 "porOpcion": [
  "No: si se usa enema se prefiere contraste hidrosoluble, no bario.",
  "No: primero hay que confirmar el diagnóstico con tomografía.",
  "No: la resección urgente es para destorsión fallida o colon no viable o perforado.",
  "Correcta: confirma el diagnóstico y busca isquemia u otra causa."
 ],
 "verificado": "2027-01-02"
}
],
  "fichas": [
    {
      "id": "hy6",
      "title": "Neumotórax a tensión",
      "badge": "NICE NG39",
      "src": "nice_tr",
      "accent": "#f43f5e",
      "thresholds": [
        {
          "label": "Descomprimir antes de imagen",
          "val": "Solo con inestabilidad o compromiso respiratorio grave"
        },
        {
          "label": "Técnica",
          "val": "Toracostomía abierta + tubo de tórax"
        },
        {
          "label": "Con aguja",
          "val": "Solo si no hay experiencia en toracostomía abierta"
        },
        {
          "label": "Después",
          "val": "Vigilar la recurrencia"
        }
      ],
      "redFlag": "Neumotórax a tensión con inestabilidad hemodinámica: descomprimir sin esperar imagen.",
      "trap": "Descomprimir antes de la imagen a un paciente estable: NICE lo reserva para inestabilidad o compromiso respiratorio grave.",
      "cita": [
        {
          "donde": "Recomendación 1.4.1",
          "texto": "In patients with tension pneumothorax, perform chest decompression before imaging only if they have either haemodynamic instability or severe respiratory compromise."
        },
        {
          "donde": "Recomendación 1.4.2",
          "texto": "Perform chest decompression using open thoracostomy followed by a chest drain in patients with tension pneumothorax."
        },
        {
          "donde": "Recomendaciones 1.3.5 y 1.3.6 (prehospitalario)",
          "texto": "Use open thoracostomy instead of needle decompression if the expertise is available, followed by a chest drain via the thoracostomy in patients who are breathing spontaneously. · Observe patients after chest decompression for signs of recurrence of the tension pneumothorax."
        }
      ],
      "verificado": "2026-11-15",
      "estado": "pendiente"
    },
    {
      "id": "cir-f01",
      "title": "Colangitis aguda (TG18)",
      "badge": "Tokio 2018",
      "src": "tg18",
      "thresholds": [
        {
          "label": "Sospecha",
          "val": "A (fiebre o inflamación) + B o C"
        },
        {
          "label": "Definitiva",
          "val": "A + B (ictericia o PFH alteradas) + C (dilatación o causa en imagen)"
        },
        {
          "label": "Grado III",
          "val": "Falla de un órgano: vasopresor, alteración de conciencia, PaO₂/FiO₂ < 300…"
        },
        {
          "label": "Tratamiento",
          "val": "Antibiótico + drenaje biliar temprano"
        },
        {
          "label": "Antibiótico",
          "val": "4–7 días tras controlar el foco"
        }
      ],
      "redFlag": "Alteración de la conciencia o hipotensión que requiere vasopresor: colangitis grave (grado III).",
      "trap": "Diagnosticar colangitis solo con la tríada de Charcot: es poco sensible.",
      "cita": [
        {
          "donde": "TG18, criterios diagnósticos de colangitis aguda (tabla 2)",
          "texto": "A. Systemic inflammation A-1. Fever and/or shaking chills A-2. Laboratory data: evidence of inflammatory response B. Cholestasis B-1. Jaundice B-2. Laboratory data: abnormal liver function tests C. Imaging C-1. Biliary dilatation C-2. Evidence of the etiology on imaging (stricture, stone, stent etc.) Suspected diagnosis: one item in A + one item in either B or C Definite diagnosis: one item in A, one item in B and one item in C"
        },
        {
          "donde": "TG18, gravedad de la colangitis (tabla 4)",
          "texto": "“Grade III” acute cholangitis is defined as acute cholangitis that is associated with the onset of dysfunction at least in any one of the following organs/systems: 1. Cardiovascular dysfunction: hypotension requiring dopamine ≥5 µg/kg per min, or any dose of norepinephrine 2. Neurological dysfunction: disturbance of consciousness 3. Respiratory dysfunction: PaO2/FiO2 ratio <300 …"
        },
        {
          "donde": "TG18, gravedad de la colangitis",
          "texto": "Early diagnosis, early biliary drainage and/or treatment for etiology, and antimicrobial administration are fundamental treatment for acute cholangitis classified not only “Grade III (severe)” and “Grade II (moderate)” but also “Grade I (mild)”."
        },
        {
          "donde": "TG18, terapia antimicrobiana (recomendación 1, nivel C)",
          "texto": "Once the source of infection is controlled, antimicrobial therapy for patients with acute cholangitis is recommended for the duration of 4 to 7 days."
        },
        {
          "donde": "TG18, criterios diagnósticos de colangitis",
          "texto": "Although Charcot’s triad provides highly specific diagnostic criteria, studies have reported its sensitivity to be on the order of 50 to 70%. … due to the low sensitivity, it is not applicable in using as diagnosis criteria for acute cholangitis."
        }
      ],
      "verificado": "2026-11-15",
      "estado": "pendiente"
    },
    {
      "id": "cir-f02",
      "title": "Apendicitis aguda (WSES 2025)",
      "badge": "WSES 2025",
      "src": "wses_app",
      "thresholds": [
        {
          "label": "Escalas",
          "val": "AIR, AAS y PAS (pediátrica)"
        },
        {
          "label": "Imagen preferida (adulto)",
          "val": "TC de baja dosis (< 2–3 mSv)"
        },
        {
          "label": "No complicada operada",
          "val": "Laparoscopia < 24 h; profilaxis única, sin antibiótico posoperatorio"
        },
        {
          "label": "Complicada operada",
          "val": "Antibiótico 2–3 días tras controlar el foco"
        },
        {
          "label": "Absceso, < 35 años",
          "val": "Apendicectomía laparoscópica temprana"
        },
        {
          "label": "Absceso, ≥ 35 años",
          "val": "Manejo no operatorio + apendicectomía de intervalo a las 6–12 semanas"
        }
      ],
      "redFlag": "Absceso apendicular en mayores de 35 años: no operar de entrada; riesgo de neoplasia apendicular de hasta 14,3 %.",
      "trap": "Dar antibiótico después de operar una apendicitis no complicada: la WSES 2025 lo desaconseja.",
      "cita": [
        {
          "donde": "Recomendación 2 (condicional, certeza baja)",
          "texto": "We suggest using risk stratification scores based on clinical and laboratory findings (AIR score, AAS, and PAS) to identify patients at low probability for acute appendicitis and to guide the need for further imaging or observation."
        },
        {
          "donde": "Recomendación 3.1",
          "texto": "Where available, low-dose CT (protocol <2-3 mSv) should be considered the preferred imaging modality."
        },
        {
          "donde": "Recomendación 9.1 (fuerte, certeza moderada)",
          "texto": "We recommend performing laparoscopic appendectomy within 24 hours of hospital admission in adult patients with uncomplicated acute appendicitis who have been selected for surgical management."
        },
        {
          "donde": "Recomendación 15.1 (fuerte, certeza moderada)",
          "texto": "We recommend administering a single dose of preoperative prophylactic antibiotics to adult patients with uncomplicated acute appendicitis undergoing laparoscopic appendectomy to reduce the risk of surgical site infections and postoperative intra-abdominal abscess."
        },
        {
          "donde": "Recomendación 17.1 (condicional, certeza baja)",
          "texto": "In adult patients with uncomplicated acute appendicitis undergoing laparoscopic appendectomy, we suggest against administering postoperative antibiotics."
        },
        {
          "donde": "Recomendación 19.1 (condicional, certeza moderada)",
          "texto": "We suggest using a short course of postoperative antibiotics (2-3 days) instead of a longer course (5-7 days) after adequate source control in adult patients with complicated acute appendicitis submitted to laparoscopic appendectomy."
        },
        {
          "donde": "Recomendación 13.1 (condicional, certeza moderada)",
          "texto": "We suggest early laparoscopic appendectomy in adult patients younger than 35 years with complicated acute appendicitis and periappendicular abscess. … Conversely, in patients aged 35 years or older, we suggest against early appendectomy because of the increased risk of underlying appendiceal neoplasm (up to 14.3%)."
        },
        {
          "donde": "Recomendación 14.1 (fuerte, certeza moderada)",
          "texto": "We recommend performing interval appendectomy between 6 and 12 weeks after initial nonoperative management in adult patients 35 years or older with complicated acute appendicitis and periappendicular abscess to reduce the risk of missed appendiceal neoplasm."
        }
      ],
      "verificado": "2026-11-15"
    }
  ],
  "tarjetas": [
    {
      "id": 22,
      "src": "nice_tce",
      "front": "Trauma craneoencefálico: Glasgow que obliga a intubar (NICE)",
      "back": "≤ 8 (coma): intubar y ventilar de inmediato",
      "cita": [
        {
          "donde": "Recomendación 1.8.8 [2003, modificada 2007]",
          "texto": "Intubate and ventilate the person immediately when there is: coma, that is, they are not obeying commands, not speaking and not eye opening (a GCS score of 8 or less) · loss of protective laryngeal reflexes · ventilatory insufficiency, as judged by blood gases: hypoxaemia (PaO2 less than 13 kPa on oxygen) or hypercarbia (PaCO2 more than 6 kPa) · irregular respirations."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 23,
      "src": "atls11",
      "front": "Regla de los 9 (adulto): tronco anterior",
      "back": "18 %",
      "estado": "pendiente"
    },
    {
      "id": 24,
      "src": "atls11",
      "front": "Fórmula de Parkland",
      "back": "4 mL × kg × % SCQ (2° y 3°): la mitad en las primeras 8 h",
      "estado": "pendiente"
    },
    {
      "id": 25,
      "src": "tg18",
      "front": "Tríada de Charcot: ¿sirve para diagnosticar colangitis? (TG18)",
      "back": "Es muy específica, pero su sensibilidad es baja (50–70 %); TG18 no la usa como criterio diagnóstico",
      "cita": [
        {
          "donde": "TG18, criterios diagnósticos de colangitis",
          "texto": "Although Charcot’s triad provides highly specific diagnostic criteria, studies have reported its sensitivity to be on the order of 50 to 70%. … due to the low sensitivity, it is not applicable in using as diagnosis criteria for acute cholangitis."
        }
      ],
      "verificado": "2026-11-15",
      "estado": "pendiente"
    },
    {
      "id": 26,
      "src": "tg18",
      "front": "Péntada de Reynolds",
      "back": "Charcot + hipotensión + alteración de conciencia",
      "estado": "pendiente"
    },
    {
      "id": 27,
      "src": "wses_app",
      "front": "Signo de Rovsing",
      "back": "Dolor en FID al presionar la FII (apendicitis)",
      "estado": "pendiente"
    },
    {
      "id": 28,
      "src": "wses_app",
      "front": "Escalas de riesgo para apendicitis recomendadas por la WSES 2025",
      "back": "AIR, AAS y PAS (pediátrica): identifican baja probabilidad y guían la necesidad de imagen",
      "cita": [
        {
          "donde": "Recomendación 2 (condicional, certeza baja)",
          "texto": "We suggest using risk stratification scores based on clinical and laboratory findings (AIR score, AAS, and PAS) to identify patients at low probability for acute appendicitis and to guide the need for further imaging or observation."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 50,
      "src": "nice_tr",
      "front": "Trauma mayor: orden de la evaluación (NICE)",
      "back": "<C>ABCDE: primero la hemorragia catastrófica; luego vía aérea con inmovilización espinal, respiración, circulación, déficit neurológico y exposición",
      "cita": [
        {
          "donde": "Recomendación 1.8.1",
          "texto": "Record the following in patients with major trauma in pre‑hospital settings: catastrophic haemorrhage · airway with in‑line spinal immobilisation · breathing · circulation · disability (neurological) · exposure and environment (<C>ABCDE)"
        }
      ],
      "verificado": "2026-11-15",
      "estado": "pendiente"
    },
    {
      "id": 52,
      "src": "wses_app",
      "front": "Antibiótico tras apendicectomía por apendicitis complicada con buen control del foco (WSES 2025)",
      "back": "2–3 días",
      "cita": [
        {
          "donde": "Recomendación 19.1 (condicional, certeza moderada)",
          "texto": "We suggest using a short course of postoperative antibiotics (2-3 days) instead of a longer course (5-7 days) after adequate source control in adult patients with complicated acute appendicitis submitted to laparoscopic appendectomy."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "cir-t01",
      "src": "nice_tr",
      "front": "Ácido tranexámico en trauma mayor (NICE)",
      "back": "IV lo antes posible si hay sangrado activo o sospechado",
      "cita": [
        {
          "donde": "Recomendación 1.5.4",
          "texto": "Use intravenous tranexamic acid as soon as possible in patients with major trauma and active or suspected active bleeding."
        }
      ],
      "verificado": "2026-11-15",
      "estado": "pendiente"
    },
    {
      "id": "cir-t02",
      "src": "nice_pan",
      "front": "Pancreatitis aguda grave: ¿antibiótico profiláctico? (NICE)",
      "back": "No. Nutrición enteral dentro de las 72 h; parenteral solo si la enteral falla o está contraindicada",
      "cita": [
        {
          "donde": "Recomendación 1.2.3",
          "texto": "Do not offer prophylactic antimicrobials to people with acute pancreatitis."
        },
        {
          "donde": "Recomendaciones 1.2.6 y 1.2.7",
          "texto": "Offer enteral nutrition to anyone with severe or moderately severe acute pancreatitis. Start within 72 hours of presentation and aim to meet their nutritional requirements as soon as possible. · Offer anyone with severe or moderately severe acute pancreatitis parenteral nutrition only if enteral nutrition has failed or is contraindicated."
        }
      ],
      "verificado": "2026-11-15",
      "estado": "pendiente"
    }
  ],
  "revision": "verificada"
});
