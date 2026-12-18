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
    },
    {
      "id": "orl-c01",
      "topic": "Otorrinolaringología · Vértigo posicional paroxístico benigno: diagnóstico y manejo sintomático",
      "difficulty": "residencia",
      "src": "aaohns_bppv17",
      "vignette": "Mujer de 62 años con episodios recurrentes de vértigo rotatorio de pocos segundos al girarse en la cama, sin síntomas auditivos ni hallazgos neurológicos focales. Se realiza la maniobra de Dix-Hallpike: de posición sentada a decúbito supino, con la cabeza girada 45° hacia un lado, cuello en extensión de 20° y el oído afectado hacia abajo. Aparece <span class='hy'>nistagmo torsional ascendente</span> con breve latencia. ¿Cuál es el diagnóstico y la conducta correcta respecto a la medicación?",
      "options": [
        "Vértigo posicional paroxístico benigno del canal posterior; no debe prescribirse de rutina medicación supresora vestibular (antihistamínicos o benzodiacepinas)",
        "Vértigo posicional paroxístico benigno del canal posterior; debe iniciarse de inmediato un antihistamínico vestibular mientras se programa la maniobra de reposición",
        "Neuritis vestibular; debe solicitarse resonancia magnética urgente para descartar una causa central",
        "Vértigo posicional paroxístico benigno del canal lateral; se confirma con la prueba de rotación supina, no con el Dix-Hallpike"
      ],
      "correct": 0,
      "whyCorrect": "El nistagmo torsional ascendente provocado por el Dix-Hallpike, realizado exactamente como se describió, diagnostica el vértigo posicional paroxístico benigno del canal posterior. La guía hace una recomendación fuerte en contra del uso rutinario de medicación supresora vestibular (antihistamínicos o benzodiacepinas) para tratarlo, porque no acelera la resolución y puede enmascarar la respuesta a la maniobra de reposición.",
      "pearl": "VPPB del canal posterior: nistagmo torsional ascendente con el Dix-Hallpike. No usar supresores vestibulares de rutina (antihistamínicos, benzodiacepinas).",
      "trap": "Tratar el vértigo posicional con un antihistamínico vestibular en vez de la maniobra de reposición: la guía lo desaconseja explícitamente.",
      "cita": [
        {
          "donde": "Bhattacharyya N, Gubbels SP, Schwartz SR, et al. Clinical Practice Guideline: Benign Paroxysmal Positional Vertigo (Update). Otolaryngol Head Neck Surg. 2017;156(3_suppl):S1-S47.",
          "texto": "diagnose posterior semicircular canal BPPV when vertigo associated with torsional, upbeating nystagmus is provoked by the Dix-Hallpike maneuver, performed by bringing the patient from an upright to supine position with the head turned 45° to one side and neck extended 20° with the affected ear down"
        },
        {
          "donde": "Bhattacharyya N, Gubbels SP, Schwartz SR, et al. Clinical Practice Guideline: Benign Paroxysmal Positional Vertigo (Update). Otolaryngol Head Neck Surg. 2017;156(3_suppl):S1-S47.",
          "texto": "recommendations against ... routinely treating BPPV with vestibular suppressant medications such as antihistamines and/or benzodiazepines"
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "Correcta: nistagmo torsional ascendente con Dix-Hallpike = VPPB del canal posterior; sin supresores vestibulares de rutina.",
        "No: la guía desaconseja explícitamente tratar el VPPB de rutina con antihistamínicos o benzodiacepinas.",
        "No: el nistagmo torsional ascendente con el Dix-Hallpike es diagnóstico de VPPB, no exige descartar causa central con imagen.",
        "No: el canal lateral se sospecha cuando el Dix-Hallpike da nistagmo horizontal o ausente, no torsional ascendente."
      ]
    },
    {
      "id": "orl-c02",
      "topic": "Otorrinolaringología · Vértigo posicional paroxístico benigno: tras la maniobra de reposición",
      "difficulty": "basica",
      "src": "aaohns_bppv17",
      "vignette": "Hombre de 55 años con vértigo posicional paroxístico benigno del canal posterior confirmado por Dix-Hallpike. Se realiza la maniobra de reposición canalicular con resolución del nistagmo. Al terminar, pregunta si debe <span class='hy'>evitar acostarse del lado afectado</span> y dormir con la cabeza elevada los próximos días. ¿Qué le respondes según la evidencia?",
      "options": [
        "No hay indicación de restricciones posturales después del procedimiento",
        "Debe evitar el lado afectado y dormir con la cabeza elevada al menos una semana",
        "Debe repetir la maniobra de reposición tres veces al día durante una semana",
        "Debe hacerse una radiografía de columna cervical antes de retomar su actividad física"
      ],
      "correct": 0,
      "whyCorrect": "Tras una maniobra de reposición canalicular exitosa para el canal posterior, la guía hace una recomendación fuerte en contra de las restricciones posturales postprocedimiento (evitar el lado afectado, dormir con la cabeza elevada): no aportan beneficio demostrado y solo limitan innecesariamente la actividad del paciente.",
      "pearl": "Tras la maniobra de reposición exitosa en VPPB: sin restricciones posturales postprocedimiento.",
      "trap": "Indicar restricciones posturales «por precaución» después de una maniobra de reposición exitosa: la evidencia muestra que no aportan beneficio.",
      "cita": [
        {
          "donde": "Bhattacharyya N, Gubbels SP, Schwartz SR, et al. Clinical Practice Guideline: Benign Paroxysmal Positional Vertigo (Update). Otolaryngol Head Neck Surg. 2017;156(3_suppl):S1-S47.",
          "texto": "The update group made a strong recommendation against postprocedural postural restrictions after canalith repositioning procedure for posterior canal BPPV."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "Correcta: no hay beneficio demostrado de las restricciones posturales tras el procedimiento exitoso.",
        "No: la guía recomienda en contra de estas restricciones postprocedimiento.",
        "No: no se recomienda repetir la maniobra de rutina si ya se resolvió el nistagmo.",
        "No: no hay indicación de imagen de columna cervical en este contexto."
      ]
    },
    {
      "id": "orl-c03",
      "topic": "Otorrinolaringología · Hipoacusia súbita neurosensorial: evaluación inicial",
      "difficulty": "residencia",
      "src": "aaohns_shl19",
      "vignette": "Mujer de 50 años consulta por pérdida auditiva unilateral de inicio hace <span class='hy'>5 días</span>, sin trauma, infección ni vértigo asociado. ¿Cuál es la conducta inicial más apropiada según la evidencia?",
      "options": [
        "Obtener audiometría lo antes posible (≤14 días), sin tomografía craneal ni laboratorios de rutina",
        "Solicitar tomografía computarizada de cráneo de rutina como primer paso, antes de cualquier audiometría",
        "Iniciar de inmediato terapia antiviral oral, independientemente del resultado de la audiometría",
        "Solicitar un panel amplio de laboratorios, incluidas serologías virales, antes de la audiometría"
      ],
      "correct": 0,
      "whyCorrect": "La guía recomienda confirmar el diagnóstico con audiometría lo antes posible, dentro de los 14 días desde el inicio de los síntomas, y hace recomendaciones fuertes en contra de la tomografía craneal de rutina, los laboratorios de rutina y los antivirales, trombolíticos o vasodilatadores de rutina en la evaluación inicial.",
      "pearl": "Hipoacusia súbita: audiometría pronto (≤14 días). Nada de TC craneal, laboratorios ni antivirales/vasodilatadores de rutina.",
      "trap": "Pedir tomografía o un panel amplio de laboratorios como primer paso: la guía los desaconseja de rutina en la evaluación inicial.",
      "cita": [
        {
          "donde": "Chandrasekhar SS, Tsai Do BS, Schwartz SR, et al. Clinical Practice Guideline: Sudden Hearing Loss (Update). Otolaryngol Head Neck Surg. 2019;161(1_suppl):S1-S45.",
          "texto": "clinicians should obtain, or refer to a clinician who can obtain, audiometry as soon as possible (within 14 days of symptom onset) to confirm the diagnosis of sudden sensorineural hearing loss"
        },
        {
          "donde": "Chandrasekhar SS, Tsai Do BS, Schwartz SR, et al. Clinical Practice Guideline: Sudden Hearing Loss (Update). Otolaryngol Head Neck Surg. 2019;161(1_suppl):S1-S45.",
          "texto": "Clinicians should not order routine computed tomography of the head in the initial evaluation of a patient with presumptive sudden sensorineural hearing loss ... Clinicians should not obtain routine laboratory tests ... should not routinely prescribe antivirals, thrombolytics, vasodilators, or vasoactive substances"
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "Correcta: audiometría pronto (≤14 días), sin TC craneal ni laboratorios de rutina.",
        "No: la guía desaconseja la tomografía craneal de rutina como primer paso.",
        "No: la guía desaconseja los antivirales de rutina; además la audiometría debe preceder cualquier tratamiento.",
        "No: la guía desaconseja los laboratorios de rutina en la evaluación inicial."
      ]
    },
    {
      "id": "orl-c04",
      "topic": "Otorrinolaringología · Parálisis de Bell: tratamiento en la ventana temprana",
      "difficulty": "residencia",
      "src": "aaohns_bell13",
      "vignette": "Hombre de 34 años con parálisis facial periférica unilateral de inicio hace <span class='hy'>30 horas</span>, sin otros hallazgos neurológicos ni lesiones cutáneas. Se diagnostica parálisis de Bell. ¿Cuál es la conducta terapéutica recomendada?",
      "options": [
        "Prescribir corticoide oral dentro de las 72 horas desde el inicio, e implementar protección ocular si hay cierre palpebral incompleto",
        "Prescribir terapia antiviral oral en monoterapia, sin corticoide, como tratamiento de elección",
        "Solicitar electrodiagnóstico de rutina antes de decidir cualquier tratamiento, sin importar el grado de parálisis",
        "Indicar descompresión quirúrgica temprana del nervio facial, porque mejora los desenlaces funcionales"
      ],
      "correct": 0,
      "whyCorrect": "La guía hace una recomendación fuerte de prescribir corticoide oral dentro de las 72 horas del inicio en pacientes de 16 años o más con parálisis de Bell, de implementar protección ocular si hay cierre palpebral incompleto, y en contra de la terapia antiviral oral en monoterapia (sin corticoide). Sobre la descompresión quirúrgica, la guía no hace ninguna recomendación por evidencia insuficiente.",
      "pearl": "Parálisis de Bell: corticoide oral ≤72 h + protección ocular si hay cierre incompleto. Nunca antiviral solo, sin corticoide.",
      "trap": "Usar antiviral en monoterapia o dar por sentado que la cirugía descompresiva mejora el pronóstico: la guía no hace esa recomendación.",
      "cita": [
        {
          "donde": "Baugh RF, Basura GJ, Ishii LE, et al. Clinical Practice Guideline: Bell's Palsy. Otolaryngol Head Neck Surg. 2013;149(3_suppl):S1-S27.",
          "texto": "clinicians should prescribe oral steroids within 72 hours of symptom onset for Bell's palsy patients 16 years and older ... clinicians should not prescribe oral antiviral therapy alone for patients with new-onset Bell's palsy, and ... clinicians should implement eye protection for Bell's palsy patients with impaired eye closure"
        },
        {
          "donde": "Baugh RF, Basura GJ, Ishii LE, et al. Clinical Practice Guideline: Bell's Palsy. Otolaryngol Head Neck Surg. 2013;149(3_suppl):S1-S27.",
          "texto": "no recommendation can be made regarding surgical decompression for patients with Bell's palsy"
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "Correcta: corticoide oral ≤72 h + protección ocular si el cierre palpebral es incompleto.",
        "No: la guía recomienda en contra del antiviral oral en monoterapia, sin corticoide.",
        "No: el electrodiagnóstico de rutina no está indicado antes de decidir el tratamiento inicial.",
        "No: la guía no hace ninguna recomendación a favor de la descompresión quirúrgica temprana."
      ]
    }
  ],
  "fichas": [],
  "tarjetas": [],
  "revision": "verificada"
});
