// Otorrinolaringología: contenido incluido en la app · módulo aparte (separado de Cirugía).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los ids cir-c* se conservan (vienen de Cirugía, ver tests/contenido.spec.js: IDS_MOVIDOS); los nuevos usan orl-c01, orl-f01, orl-t01.
MP_CONTENIDO.agregar({
  "especialidad": "Otorrinolaringología",
  "prefijo": "orl",
  "paquete": "otorrinolaringologia",
  "actualizado": "2026-12-15",
  "casos": [
    {
      "id": "cir-c79",
      "topic": "Otorrinolaringología · Epistaxis: primera medida",
      "difficulty": "basica",
      "src": "nejm_epist21",
      "vignette": "Hombre de 45 años con epistaxis anterior izquierda desde hace 20 minutos, estable. ¿Cuál es la primera medida?",
      "options": [
        "Echar la cabeza hacia atrás y poner hielo en la nuca",
        "Compresión nasal 15–20 min, inclinado adelante",
        "Taponamiento posterior con sonda de balón de inmediato",
        "Suspender sus antihipertensivos y esperar"
      ],
      "correct": 1,
      "whyCorrect": "El manejo es escalonado. Primero, compresión digital continua del tercio inferior de la nariz por 15 a 20 minutos, inclinado hacia adelante: hace tamponamiento de los vasos anteriores y evita la aspiración, tragar sangre y el compromiso de la vía aérea. Después se hace rinoscopia anterior y, si sigue sangrando, vasoconstrictor tópico, ácido tranexámico, cauterización o taponamiento anterior.",
      "pearl": "Epistaxis: compresión del tercio inferior 15–20 min inclinado hacia adelante; luego rinoscopia y medidas locales.",
      "trap": "Echar la cabeza hacia atrás: la sangre se traga o se aspira.",
      "cita": [
        {
          "donde": "NEJM 2021, epistaxis",
          "texto": "patients in the medical setting are advised to apply continuous digital compression to the lower third of the nose for 15 to 20 minutes while leaning forward"
        },
        {
          "donde": "NEJM 2021, epistaxis",
          "texto": "This action helps to achieve tamponade of the anterior nasal blood vessels while preventing aspiration, swallowing of blood, and airway compromise."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: se comprime inclinado hacia adelante para evitar tragar o aspirar sangre.",
        "Correcta: compresión continua del tercio inferior 15 a 20 minutos, inclinado hacia adelante.",
        "No: el manejo es escalonado; se empieza por la compresión digital.",
        "No: la primera medida es la compresión digital del tercio inferior de la nariz."
      ]
    },
    {
      "id": "cir-c80",
      "topic": "Otorrinolaringología · Epistaxis: cauterización",
      "difficulty": "residencia",
      "src": "nejm_epist21",
      "vignette": "Mujer de 38 años con epistaxis anterior recurrente; en la rinoscopia se ve el punto sangrante en el septo izquierdo y también vasos prominentes en el derecho. ¿Qué haces al cauterizar?",
      "options": [
        "Cauterizar ambos lados del septo en la misma sesión",
        "No cauterizar: solo taponamiento anterior",
        "Solo el lado que sangra, de preferencia eléctrica",
        "Usar solo nitrato de plata, que falla menos"
      ],
      "correct": 2,
      "whyCorrect": "Se cauteriza el sitio que sangra; evitar cauterizar ambos lados del septo minimiza el riesgo de perforación septal. En una revisión sistemática, la electrocauterización fue más eficaz que la química (falla en 14,5 % frente a 35,1 %), sin más complicaciones ni molestias.",
      "pearl": "Cauterización: un solo lado del septo; la eléctrica falla menos que el nitrato de plata.",
      "trap": "Cauterizar ambos lados del septo a la vez.",
      "cita": [
        {
          "donde": "NEJM 2021, epistaxis",
          "texto": "electrocautery was associated with greater efficacy than chemical cautery (failure in 14.5% of patients vs. 35.1%) without a higher incidence of complications or discomfort."
        },
        {
          "donde": "NEJM 2021, epistaxis",
          "texto": "septal perforation is rare, and the risk is minimized by avoidance of cauterization of both sides of the septum."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: cauterizar ambos lados del septo aumenta el riesgo de perforación septal.",
        "No: si se identifica el sitio, se cauteriza; el taponamiento viene si falla.",
        "Correcta: solo el lado que sangra, y la eléctrica falla menos que la química.",
        "No: la química (nitrato de plata) falló más que la eléctrica: 35,1 % frente a 14,5 %."
      ]
    }
  ],
  "fichas": [],
  "tarjetas": [],
  "revision": "verificada"
});
