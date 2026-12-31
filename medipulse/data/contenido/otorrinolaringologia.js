// Otorrinolaringología: contenido incluido en la app · módulo aparte (separado de Cirugía).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los ids cir-c* se conservan (vienen de Cirugía, ver tests/contenido.spec.js: IDS_MOVIDOS); los nuevos usan orl-c01, orl-f01, orl-t01.
MP_CONTENIDO.agregar({
  "especialidad": "Otorrinolaringología",
  "prefijo": "orl",
  "paquete": "otorrinolaringologia",
  "actualizado": "2026-12-31",
  "casos": [
    {
      "id": "cir-c79",
      "tipo": "conducta",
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
      ],
      "estado": "pendiente"
    },
    {
      "id": "cir-c80",
      "tipo": "conducta",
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
      ],
      "estado": "pendiente"
    },
    {
      "id": "orl-c01",
      "tipo": "diagnostico",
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
      ],
      "estado": "pendiente"
    },
    {
      "id": "orl-c02",
      "tipo": "conducta",
      "topic": "Otorrinolaringología · Vértigo posicional paroxístico benigno: tras la maniobra de reposición",
      "difficulty": "basica",
      "src": "aaohns_bppv17",
      "vignette": "Hombre de 55 años con vértigo posicional paroxístico benigno del canal posterior confirmado por Dix-Hallpike. Se realiza la maniobra de reposición canalicular con resolución del nistagmo. Al terminar, pregunta si debe <span class='hy'>evitar acostarse del lado afectado</span> y dormir con la cabeza elevada los próximos días. ¿Qué le respondes según la evidencia?",
      "options": [
        "Debe evitar el lado afectado y dormir con la cabeza elevada al menos una semana",
        "Debe repetir la maniobra de reposición tres veces al día durante una semana",
        "Debe hacerse una radiografía de columna cervical antes de retomar su actividad física",
        "No hay indicación de restricciones posturales después del procedimiento"
      ],
      "correct": 3,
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
        "No: la guía recomienda en contra de estas restricciones postprocedimiento.",
        "No: no se recomienda repetir la maniobra de rutina si ya se resolvió el nistagmo.",
        "No: no hay indicación de imagen de columna cervical en este contexto.",
        "Correcta: no hay beneficio demostrado de las restricciones posturales tras el procedimiento exitoso."
      ],
      "estado": "pendiente"
    },
    {
      "id": "orl-c03",
      "tipo": "conducta",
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
      ],
      "estado": "pendiente"
    },
    {
      "id": "orl-c04",
      "tipo": "conducta",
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
      ],
      "estado": "pendiente"
    },
    {
      "id": "orl-c05",
      "tipo": "diagnostico",
      "topic": "Otorrinolaringología · Rinosinusitis bacteriana aguda: criterios clínicos de diagnóstico",
      "difficulty": "residencia",
      "src": "aaohnsf_sinusitis25",
      "vignette": "Mujer de 29 años con un cuadro catarral típico que mejoraba de forma franca hacia el quinto día. En ese momento <span class='hy'>reaparece la fiebre, aparece cefalea y aumenta la secreción nasal, que se vuelve purulenta</span>. ¿Cuál es el patrón clínico que identifica un origen bacteriano según la guía?",
      "options": [
        "Congestión nasal clara y tos leve, sin fiebre, que ya lleva 4 días",
        "Persistencia sin mejoría durante 6 días consecutivos desde el inicio del cuadro",
        "Empeoramiento (nueva fiebre o más secreción) tras la mejoría franca de un catarro viral que duró 5 a 6 días",
        "Fiebre de 39 °C y secreción purulenta durante 3 a 4 días consecutivos al inicio del cuadro"
      ],
      "correct": 2,
      "whyCorrect": "La guía define la rinosinusitis bacteriana aguda (ABRS) con solo 2 patrones clínicos: (a) síntomas persistentes sin mejoría durante al menos 10 días desde el inicio, o (b) empeoramiento de los síntomas dentro de los 10 días tras una mejoría inicial («doble empeoramiento»), como en este caso. La actualización ya no incluye la fiebre alta con secreción purulenta durante 3 a 4 días consecutivos al inicio («inicio grave») como un patrón diagnóstico formal: la evidencia mostró que la fiebre, aislada, tiene solo cerca del 50 % de sensibilidad y especificidad para distinguir origen bacteriano de viral.",
      "pearl": "ABRS: solo 2 patrones diagnósticos (≥10 días sin mejoría, o «doble empeoramiento» dentro de los 10 días). La fiebre alta aislada ya no es un criterio formal.",
      "trap": "Tomar la fiebre alta con secreción purulenta de pocos días («inicio grave») como un patrón diagnóstico formal: la actualización ya no la incluye como tal.",
      "cita": [
        {
          "donde": "Payne SC, McKenna M, Buckley J, et al. Clinical Practice Guideline: Adult Sinusitis Update. Otolaryngol Head Neck Surg. 2025;173(Suppl 1):S1-S56.",
          "texto": "A clinician should diagnose ABRS when (a) symptoms or signs of acute rhinosinusitis (purulent nasal drainage accompanied by nasal obstruction, facial pain-pressure-fullness, or both) persist without evidence of improvement for at least 10 days beyond the onset of upper respiratory symptoms, or (b) symptoms or signs of acute rhinosinusitis worsen within 10 days after an initial improvement (double worsening)."
        },
        {
          "donde": "Payne SC, McKenna M, Buckley J, et al. Clinical Practice Guideline: Adult Sinusitis Update. Otolaryngol Head Neck Surg. 2025;173(Suppl 1):S1-S56.",
          "texto": "Fever has a sensitivity and specificity of only about 50% for ABRS ... For this reason, we did not include fever as a cardinal sign/symptom in diagnosing ABRS."
        }
      ],
      "verificado": "2026-12-21",
      "porOpcion": [
        "No: congestión clara y tos leve sin fiebre, de pocos días, son rasgos típicamente virales.",
        "No: la persistencia debe durar al menos 10 días sin mejoría; a los 6 días aún no se cumple ese criterio.",
        "Correcta: el empeoramiento tras la mejoría de un catarro de 5 a 6 días («doble empeoramiento») es uno de los 2 patrones que definen la ABRS.",
        "No: la actualización ya no reconoce la fiebre alta de inicio, aislada, como un patrón diagnóstico formal de ABRS."
      ],
      "estado": "pendiente"
    },
    {
      "id": "orl-c06",
      "tipo": "conducta",
      "topic": "Otorrinolaringología · Rinosinusitis bacteriana aguda: antibiótico empírico en el adulto sano sin factores de riesgo",
      "difficulty": "dificil",
      "src": "aaohnsf_sinusitis25",
      "vignette": "Hombre de 40 años, previamente sano, cumple los criterios clínicos de rinosinusitis bacteriana aguda no complicada y opta por tratamiento antibiótico. No ha tomado antibióticos en el último mes, no tiene contacto con guardería ni con ambientes de salud, no fuma y no vive en una zona de alta prevalencia de resistencia bacteriana. ¿Cuál es el <span class='hy'>antibiótico empírico de primera línea</span> recomendado para él?",
      "options": [
        "Amoxicilina-clavulanato a dosis estándar",
        "Amoxicilina sola",
        "Un macrólido (claritromicina o azitromicina)",
        "Trimetoprim-sulfametoxazol"
      ],
      "correct": 1,
      "whyCorrect": "Para adultos previamente sanos con ABRS no complicada y sin factores de riesgo de resistencia, se recomienda amoxicilina sola en vez de amoxicilina-clavulanato, porque los estudios comparativos no muestran mayor eficacia con amoxicilina-clavulanato, pero sí más eventos adversos. La amoxicilina-clavulanato se reserva para quienes tienen factores de riesgo de un organismo resistente (antibiótico en el último mes, contacto con ambiente de salud, fracaso de tratamiento previo, contacto con guardería, tabaquismo o alta prevalencia comunitaria de resistencia), que este paciente no tiene. Los macrólidos y el trimetoprim-sulfametoxazol no se recomiendan para la terapia inicial por la alta tasa de resistencia de S. pneumoniae.",
      "pearl": "ABRS en adulto sano sin factores de riesgo de resistencia: amoxicilina sola, no amoxicilina-clavulanato.",
      "trap": "Dar amoxicilina-clavulanato de entrada a un adulto sin factores de riesgo de resistencia: la actualización prefiere amoxicilina sola en ese caso.",
      "cita": [
        {
          "donde": "Payne SC, McKenna M, Buckley J, et al. Clinical Practice Guideline: Adult Sinusitis Update. Otolaryngol Head Neck Surg. 2025;173(Suppl 1):S1-S56.",
          "texto": "For adults with uncomplicated ABRS who are previously healthy and present with mild to moderate symptoms, we recommend amoxicillin ... rather than amoxicillin-clavulanate ..., since comparative studies have not demonstrated superior efficacy but more frequent adverse events with amoxicillin-clavulanate."
        },
        {
          "donde": "Payne SC, McKenna M, Buckley J, et al. Clinical Practice Guideline: Adult Sinusitis Update. Otolaryngol Head Neck Surg. 2025;173(Suppl 1):S1-S56.",
          "texto": "Macrolide antibiotics (including azithromycin and clarithromycin) and trimethoprim-sulfamethoxazole are not recommended for initial therapy of ABRS."
        }
      ],
      "verificado": "2026-12-21",
      "porOpcion": [
        "No: la amoxicilina-clavulanato se reserva para quienes tienen factores de riesgo de resistencia, que este paciente no tiene.",
        "Correcta: en el adulto sano sin factores de riesgo de resistencia, se prefiere amoxicilina sola.",
        "No: los macrólidos no se recomiendan para la terapia inicial de la ABRS.",
        "No: el trimetoprim-sulfametoxazol tampoco se recomienda para la terapia inicial de la ABRS."
      ],
      "estado": "pendiente"
    },
    {
      "id": "orl-c07",
      "tipo": "datos",
      "topic": "Otorrinolaringología · Faringoamigdalitis: sistema de puntuación clínica para decidir a quién hacer la prueba",
      "difficulty": "residencia",
      "src": "idsa_gasfar25",
      "vignette": "Adulto con dolor de garganta. Aplicas un modelo clínico de 4 criterios (exudado amigdalino, adenopatía cervical anterior dolorosa, temperatura oral mayor de 38,3 °C y exudado faríngeo) y cumple <span class='hy'>1 de los 4</span>. Según ese modelo, ¿qué probabilidad de estreptococo del grupo A tiene?",
      "options": [
        "2,5 %",
        "6,5 %",
        "15 %",
        "32 %"
      ],
      "correct": 1,
      "whyCorrect": "En el estudio en adultos que cita la guía, la probabilidad fue 2,5 % sin criterios, 6,5 % con uno, 15 % con dos, 32 % con tres y 55,7 % con los cuatro.",
      "pearl": "El puntaje clínico sirve sobre todo para reconocer a quien tiene baja probabilidad y no se beneficia de la prueba.",
      "trap": "Tomar el puntaje como diagnóstico y dar antibiótico sin confirmar.",
      "cita": [
        {
          "donde": "Linder JA, Watson ME, Wessels MR, et al. 2025 Clinical Practice Guideline Update by the Infectious Diseases Society of America on Group A Streptococcal Pharyngitis: Risk Assessment Using Clinical Scoring Systems in Children and Adults. Clin Infect Dis. 2026;82(Suppl 3):i97-i104.",
          "texto": "In children and adults with sore throat, we suggest using a clinical scoring system to determine who should be tested for GAS (conditional recommendation, very low certainty of evidence)."
        },
        {
          "donde": "Linder JA, Watson ME, Wessels MR, et al. 2025 Clinical Practice Guideline Update by the Infectious Diseases Society of America on Group A Streptococcal Pharyngitis: Risk Assessment Using Clinical Scoring Systems in Children and Adults. Clin Infect Dis. 2026;82(Suppl 3):i97-i104.",
          "texto": "The probability of GAS was 2.5% with no criteria present, 6.5% with 1 criterion, 15% with 2 criteria, 32% with 3 criteria, and 55.7% with 4 criteria."
        },
        {
          "donde": "IDSA 2025, guideline on group A streptococcal pharyngitis, clinical scoring systems",
          "texto": "using a predictive model based on 4 clinical criteria: tonsillar exudates, swollen tender anterior cervical nodes, oral temperature >101°F (>38.3°C), and pharyngeal exudates"
        },
        {
          "donde": "IDSA 2025, guideline on group A streptococcal pharyngitis, clinical scoring systems",
          "texto": "Clinical scoring systems are most helpful in identifying patients with low probability of GAS pharyngitis, in whom further evaluation by diagnostic testing is unlikely to be helpful"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: corresponde a no cumplir ningún criterio.",
        "Correcta: es la cifra reportada con 1 criterio.",
        "No: corresponde a 2 criterios.",
        "No: corresponde a 3 criterios."
      ]
    },
    {
      "id": "orl-c08",
      "tipo": "conducta",
      "topic": "Otorrinolaringología · Faringoamigdalitis: cuándo igual probar aunque el puntaje clínico sea bajo",
      "difficulty": "basica",
      "src": "idsa_gasfar25",
      "vignette": "Adolescente con dolor de garganta y un puntaje clínico bajo (1 de 4 criterios). Convive con una persona a la que <span class='hy'>le diagnosticaron infección por estreptococo del grupo A esta semana</span>. ¿Qué haces?",
      "options": [
        "Manejarlo como viral sin hacer la prueba",
        "Esperar a que tenga fiebre para probar",
        "Dar antibiótico sin hacer la prueba",
        "Hacer la prueba de estreptococo ahora"
      ],
      "correct": 3,
      "whyCorrect": "Los pacientes de alto riesgo deben considerarse para la prueba aunque su puntaje sea bajo: exposición en casa al estreptococo del grupo A, fiebre reumática previa o signos de una complicación local o sistémica.",
      "pearl": "Puntaje clínico bajo no es excusa para no testear en pacientes de alto riesgo: exposición domiciliaria reciente, fiebre reumática previa, o signos de complicación.",
      "trap": "Aplicar la regla del puntaje bajo de forma rígida, sin considerar la exposición domiciliaria reciente como motivo para igual hacer la prueba.",
      "cita": [
        {
          "donde": "Linder JA, Watson ME, Wessels MR, et al. 2025 Clinical Practice Guideline Update by the Infectious Diseases Society of America on Group A Streptococcal Pharyngitis: Risk Assessment Using Clinical Scoring Systems in Children and Adults. Clin Infect Dis. 2026;82(Suppl 3):i97-i104.",
          "texto": "High-risk individuals should be strongly considered for testing even if their clinical scores are low. Examples of high-risk individuals include those presenting with sore throat who have had household exposure to GAS (eg, living or sleeping in the same indoor shared space as a person diagnosed with GAS infection), a history of a previous rheumatic fever diagnosis, or symptoms or signs suggestive of complicated local or systemic GAS infection (eg, peritonsillar or retropharyngeal abscess, scarlet fever, and/or toxic shock syndrome)."
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: el contacto en casa lo hace de alto riesgo.",
        "No: la exposición ya justifica la prueba, sin esperar otros signos.",
        "No: el contacto es motivo para probar, no para tratar sin confirmar.",
        "Correcta: el contacto en casa lo hace de alto riesgo aunque el puntaje sea bajo."
      ]
    },
{
 "id": "orl-c09",
 "topic": "Alergología · Rinitis alérgica: síntomas persistentes con corticoide nasal",
 "difficulty": "residencia",
 "src": "aria26n",
 "vignette": "Mujer de 29 años con rinitis alérgica usa correctamente <span class='hy'>mometasona nasal sola</span> hace un mes y persiste con obstrucción y rinorrea que afectan el sueño. ¿Qué cambio es preferible?",
 "options": [
  "Cambiar a antihistamínico nasal en monoterapia",
  "Añadir un descongestionante nasal de uso diario",
  "Combinar antihistamínico y corticoide nasales",
  "Cambiar a montelukast oral en monoterapia"
 ],
 "correct": 2,
 "whyCorrect": "La guía sugiere la combinación fija de antihistamínico y corticoide intranasales por encima del corticoide solo, y también por encima del antihistamínico solo.",
 "pearl": "Escalón: combinación fija antihistamínico + corticoide nasal.",
 "trap": "Cambiar a un fármaco menos eficaz en vez de combinar.",
 "cita": [
  {
   "donde": "Guía ARIA-EAACI, revisión 2024-2025, parte I, tratamientos intranasales",
   "texto": "In patients with AR, we suggest using a fixed combination of an INAH and INCS over an INCS alone."
  },
  {
   "donde": "Guía ARIA-EAACI, revisión 2024-2025, parte I, tratamientos intranasales",
   "texto": "In patients with AR, we suggest using INCS over INAH"
  },
  {
   "donde": "ARIA-EAACI 2024-2025, parte I (tratamientos intranasales)",
   "texto": "we suggest using a fixed combination of an INAH+INCS over an INAH alone"
  },
  {
   "donde": "ARIA-EAACI 2024-2025, parte I (tratamientos intranasales)",
   "texto": "Adding an intranasal decongestant to an INCS does not result in an increase in efficacy but is associated with a higher risk of adverse events"
  },
  {
   "donde": "ARIA-EAACI 2024-2025, parte II (tratamientos orales y oculares)",
   "texto": "we suggest using INCS over second‐generation OAH, and second‐generation OAH over LTRA or OcAH",
   "fuente": "aria26o"
  }
 ],
 "verificado": "2026-12-31",
 "tipo": "conducta",
 "porOpcion": [
  "No: el corticoide es preferible al antihistamínico nasal solo.",
  "No: sumarlo no aumenta la eficacia y eleva el riesgo.",
  "Correcta: combinación fija.",
  "No: el antileucotrieno es inferior al corticoide intranasal que ya usa."
 ]
},
{
 "id": "orl-c10",
 "topic": "Alergología · Rinitis alérgica: descongestionante nasal prolongado",
 "difficulty": "basica",
 "src": "aria26n",
 "vignette": "Hombre de 40 años con rinitis alérgica usa <span class='hy'>oximetazolina nasal todos los días hace 3 semanas</span> y refiere que cada vez se le tapa más la nariz. ¿Cuál es la conducta?",
 "options": [
  "Mantenerla y añadir un antihistamínico",
  "Aumentar la frecuencia de aplicación",
  "Cambiarla por un descongestionante oral",
  "Retirarla y usar un corticoide nasal"
 ],
 "correct": 3,
 "whyCorrect": "Se sugiere no usar descongestionantes nasales a largo plazo (más de 5 días) por su efecto trivial y mayor riesgo de eventos adversos; el corticoide intranasal es el tratamiento de base.",
 "pearl": "Descongestionante nasal: no más de 5 días.",
 "trap": "Seguir escalando el descongestionante porque alivia de momento.",
 "cita": [
  {
   "donde": "Guía ARIA-EAACI, revisión 2024-2025, parte I, tratamientos intranasales",
   "texto": "In patients with AR, we suggest against using intranasal decongestants in the long term (longer than 5 days) over no treatment."
  },
  {
   "donde": "Guía ARIA-EAACI, revisión 2024-2025, parte I, tratamientos intranasales",
   "texto": "In patients with AR, we recommend using INCS over no treatment"
  },
  {
   "donde": "ARIA-EAACI 2024-2025, parte I (tratamientos intranasales)",
   "texto": "Decongestants display a trivial effect on nasal and ocular symptoms and are associated with an increased risk of adverse events"
  },
  {
   "donde": "ARIA-EAACI 2024-2025, parte II (tratamientos orales y oculares)",
   "texto": "we suggest that clinicians do not administer and patients do not use oral decongestants regularly",
   "fuente": "aria26o"
  }
 ],
 "verificado": "2026-12-31",
 "tipo": "conducta",
 "porOpcion": [
  "No: mantiene el descongestionante más allá de los 5 días.",
  "No: aumenta la exposición a un fármaco que no debe usarse a largo plazo.",
  "No: los descongestionantes orales tampoco se recomiendan de forma regular.",
  "Correcta: suspender y tratar la inflamación."
 ]
},
{
 "id": "orl-c11",
 "topic": "Alergología · Rinitis alérgica: antihistamínico oral en un conductor",
 "difficulty": "basica",
 "src": "aria26o",
 "vignette": "Conductor de transporte público de 45 años con rinitis alérgica <span class='hy'>prefiere una tableta</span> y le preocupa la somnolencia. ¿Cuál es la mejor elección?",
 "options": [
  "Loratadina",
  "Cetirizina",
  "Difenhidramina",
  "Hidroxicina"
 ],
 "correct": 0,
 "whyCorrect": "La guía recomienda los antihistamínicos orales de segunda generación por encima de los de primera. Entre los de segunda, describe la loratadina y la fexofenadina como no sedantes y la cetirizina como sedante. La difenhidramina y la hidroxicina son de primera generación.",
 "pearl": "Si preocupa la somnolencia: un antihistamínico de segunda generación no sedante, como loratadina o fexofenadina.",
 "trap": "Creer que todos los de segunda generación sedan igual: la cetirizina puede sedar.",
 "cita": [
  {
   "donde": "Guía ARIA-EAACI, revisión 2024-2025, parte II, tratamientos orales y oculares",
   "texto": "In patients with AR, we recommend using second‐generation OAH over first‐generation OAH"
  },
  {
   "donde": "ARIA-EAACI 2024-2025, parte II (tratamientos orales y oculares)",
   "texto": "Loratadine and fexofenadine are non‐sedating"
  },
  {
   "donde": "ARIA-EAACI 2024-2025, parte II (tratamientos orales y oculares)",
   "texto": "Bilastine, ebastine, rupatadine and cetirizine are effective OAHs, with rupatadine acting rapidly and cetirizine being affordable yet sedating"
  },
  {
   "donde": "West J Emerg Med 2025, métodos (antihistamínicos de primera generación)",
   "texto": "We developed a data abstraction form to collect the following parameters: patient age; sex; history of cognitive impairment (defined as dementia or traumatic brain injury without return to baseline documented within the EHR); a notation of which first-generation antihistamines the patient received (diphenhydramine or hydroxyzine); any adverse drug effects observed within 48 hours post-administration; and indication for use.",
   "fuente": "wjem_fgah25"
  }
 ],
 "verificado": "2026-12-31",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: es de segunda generación y no sedante.",
  "No: es de segunda generación, pero la guía la describe como sedante.",
  "No: es de primera generación.",
  "No: es de primera generación."
 ]
},
{
 "id": "orl-c12",
 "topic": "Alergología · Rinitis alérgica: añadir un antileucotrieno",
 "difficulty": "residencia",
 "src": "aria26o",
 "vignette": "Mujer de 33 años con rinitis alérgica <span class='hy'>sin asma</span> toma cetirizina con alivio parcial y pide añadir montelukast. No ha probado tratamientos nasales. ¿Qué es lo más apropiado?",
 "options": [
  "Añadir montelukast a la cetirizina",
  "Indicar un corticoide intranasal",
  "Cambiar cetirizina por montelukast",
  "Añadir un descongestionante oral"
 ],
 "correct": 1,
 "whyCorrect": "Se sugiere el antihistamínico oral solo por encima de su combinación con antileucotrieno, y se recomienda el corticoide intranasal por encima del antihistamínico oral.",
 "pearl": "Antes que sumar montelukast: corticoide nasal.",
 "trap": "Acumular tabletas en lugar de usar la vía nasal, que es más eficaz.",
 "cita": [
  {
   "donde": "Guía ARIA-EAACI, revisión 2024-2025, parte II, tratamientos orales y oculares",
   "texto": "In patients with AR, we suggest using OAH alone over combinations of OAH and LTRA"
  },
  {
   "donde": "Guía ARIA-EAACI, revisión 2024-2025, parte II, tratamientos orales y oculares",
   "texto": "In patients with AR, we recommend using INCS over OAH"
  },
  {
   "donde": "ARIA-EAACI 2024-2025, parte II (tratamientos orales y oculares)",
   "texto": "we recommend using OAH over LTRA"
  },
  {
   "donde": "ARIA-EAACI 2024-2025, parte II (tratamientos orales y oculares)",
   "texto": "we suggest that clinicians do not administer and patients do not use oral decongestants regularly"
  }
 ],
 "verificado": "2026-12-31",
 "tipo": "conducta",
 "porOpcion": [
  "No: la combinación no se sugiere.",
  "Correcta: opción más eficaz.",
  "No: es inferior al antihistamínico.",
  "No: no se recomienda su uso regular."
 ]
},
{
 "id": "orl-c13",
 "tipo": "datos",
 "topic": "Otorrinolaringología · Hipoacusia súbita neurosensorial: definición",
 "difficulty": "residencia",
 "src": "jao_shl24",
 "vignette": "Cuatro pacientes consultan por disminución de la audición de un oído, con otoscopia normal y vía ósea igual a la aérea. ¿Cuál cumple la <span class='hy'>definición de hipoacusia súbita neurosensorial</span>?",
 "options": [
  "Caída de 25 dB en tres frecuencias seguidas, en 1 día",
  "Caída de 35 dB en tres frecuencias seguidas, en 3 días",
  "Caída de 50 dB en una sola frecuencia, en 2 días",
  "Caída de 45 dB en tres frecuencias seguidas, en 2 semanas"
 ],
 "correct": 1,
 "whyCorrect": "La definición exige una pérdida neurosensorial de 30 dB o más, en tres frecuencias consecutivas, instaurada en 3 días o menos.",
 "pearl": "Suele acompañarse de tinnitus, plenitud ótica o vértigo. El vértigo empeora el pronóstico.",
 "trap": "Fijarse solo en los decibeles y olvidar las frecuencias y el tiempo.",
 "cita": [
  {
   "donde": "Idiopathic Sudden Sensorineural Hearing Loss, J Audiol Otol 2024, Introducción",
   "texto": "It is defined by the occurrence of sensorineural hearing loss of 30 dB or more in three consecutive frequencies within three days"
  },
  {
   "donde": "Contemporary Review of Idiopathic SSNHL (J Audiol Otol 2024), Introduction",
   "texto": "Often, it is accompanied by tinnitus, vertigo, aural fullness"
  },
  {
   "donde": "Contemporary Review of Idiopathic SSNHL (J Audiol Otol 2024), Abstract",
   "texto": "including delayed treatment, vertigo, and other health conditions, which indicate poor prognosis"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la caída es menor de 30 dB.",
  "Correcta: cumple intensidad, frecuencias consecutivas y tiempo.",
  "No: se necesitan tres frecuencias consecutivas.",
  "No: se instauró en más de 3 días."
 ]
},
{
 "id": "orl-c14",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Hipoacusia súbita neurosensorial: tratamiento inicial",
 "difficulty": "residencia",
 "src": "jao_shl24",
 "vignette": "Hombre de 47 años con hipoacusia neurosensorial súbita izquierda <span class='hy'>de 5 días, confirmada por audiometría</span>. No tiene signos neurológicos, diabetes ni contraindicación para corticoides. Quiere recibir tratamiento. ¿Qué le ofreces?",
 "options": [
  "Aciclovir oral por 10 días",
  "Pentoxifilina intravenosa por 10 días",
  "Prednisona 20 mg al día y descenso gradual",
  "Prednisona 60 mg al día y descenso gradual"
 ],
 "correct": 3,
 "whyCorrect": "El corticoide sistémico es el tratamiento inicial más usado: prednisona 1 mg/kg/día, máximo 60 mg, con descenso gradual en 10 a 14 días. El mayor efecto se logra si se inicia en las primeras 2 semanas.",
 "pearl": "Es una opción que se ofrece, no una obligación: entre un 32 y un 65 % se recupera sin tratamiento y la evidencia es discutida.",
 "trap": "Agregar antivirales o vasodilatadores: no se recomiendan.",
 "cita": [
  {
   "donde": "Idiopathic Sudden Sensorineural Hearing Loss, J Audiol Otol 2024, Corticosteroides sistémicos",
   "texto": "a commonly recommended protocol involves initiating treatment with a single dose of up to 60 mg per day (1 mg/kg/day)"
  },
  {
   "donde": "Idiopathic Sudden Sensorineural Hearing Loss, J Audiol Otol 2024, Otros tratamientos",
   "texto": "does not recommend the use of pharmacological treatments other than steroids, including antiviral agents, thrombolytics, vasodilators, or vasoactive substances"
  },
  {
   "donde": "Contemporary Review of Idiopathic SSNHL (J Audiol Otol 2024), Systemic corticosteroids",
   "texto": "This starting dose is then gradually tapered over a period of 10 to 14 days"
  },
  {
   "donde": "Contemporary Review of Idiopathic SSNHL (J Audiol Otol 2024), Systemic corticosteroids",
   "texto": "suggest an early treatment with steroids within 2 weeks"
  },
  {
   "donde": "Contemporary Review of Idiopathic SSNHL (J Audiol Otol 2024), Introduction",
   "texto": "a natural recovery rate of approximately 32% to 65% has been documented even without specific treatment"
  },
  {
   "donde": "Contemporary Review of Idiopathic SSNHL (J Audiol Otol 2024), Systemic corticosteroids",
   "texto": "the recommendation for steroid use is presented as optional"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: los antivirales no se recomiendan.",
  "No: los vasoactivos no se recomiendan.",
  "No: la dosis es insuficiente.",
  "Correcta: dosis plena, dentro de las primeras 2 semanas."
 ]
},
{
 "id": "orl-c15",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Hipoacusia súbita neurosensorial: falla al corticoide oral",
 "difficulty": "dificil",
 "src": "jao_shl24",
 "vignette": "Mujer de 52 años con hipoacusia súbita neurosensorial idiopática. Completó <span class='hy'>14 días de corticoide oral en dosis plena sin mejoría</span> en la audiometría. Han pasado 3 semanas desde el inicio. ¿Qué tratamiento le ofreces como rescate?",
 "options": [
  "Otro ciclo igual de corticoide oral",
  "Valaciclovir más vitamina C",
  "Dexametasona intratimpánica",
  "Trombólisis sistémica"
 ],
 "correct": 2,
 "whyCorrect": "Si no hay mejoría con el corticoide sistémico, se ofrece corticoide intratimpánico como rescate. Logra una concentración local alta con menos efectos sistémicos.",
 "pearl": "Para el rescate se prefiere dexametasona sobre metilprednisolona. El oxígeno hiperbárico puede sumarse al corticoide en las primeras 2 semanas o hacerse dentro del primer mes.",
 "trap": "Repetir el mismo corticoide oral que ya falló.",
 "cita": [
  {
   "donde": "Idiopathic Sudden Sensorineural Hearing Loss, J Audiol Otol 2024, Corticosteroides intratimpánicos",
   "texto": "It can be utilized when there is no improvement following systemic steroid use (salvage therapy)"
  },
  {
   "donde": "Idiopathic Sudden Sensorineural Hearing Loss, J Audiol Otol 2024, Tabla 1",
   "texto": "dexamethasone is recommended over methylprednisolone as salvage therapy"
  },
  {
   "donde": "Contemporary Review of Idiopathic SSNHL (J Audiol Otol 2024), Intratympanic steroids",
   "texto": "To minimize systemic side effects of steroids and maintain higher concentrations locally within the inner ear"
  },
  {
   "donde": "Contemporary Review of Idiopathic SSNHL (J Audiol Otol 2024), Hyperbaric oxygen therapy",
   "texto": "The guidelines recommend considering HBOT alongside steroid treatment within 2 weeks of SSNHL onset, or performing HBOT within 1 month of onset"
  },
  {
   "donde": "Contemporary Review of Idiopathic SSNHL (J Audiol Otol 2024), Other treatment modalities",
   "texto": "does not recommend the use of pharmacological treatments other than steroids, including antiviral agents, thrombolytics"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: ya falló y suma toxicidad sistémica.",
  "No: los antivirales no se recomiendan.",
  "Correcta: es el rescate tras falla del corticoide sistémico.",
  "No: los trombolíticos no se recomiendan."
 ]
},
{
 "id": "orl-c16",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Otitis externa: tratamiento inicial",
 "difficulty": "residencia",
 "src": "cfp_otex24",
 "vignette": "Mujer de 24 años, nadadora, sin enfermedades. Dolor de oído derecho de 2 días que <span class='hy'>aumenta al mover el pabellón</span>. El conducto está eritematoso, con edema leve. Tímpano íntegro, sin fiebre. ¿Qué indicas?",
 "options": [
  "Amoxicilina oral",
  "Ciprofloxacina oral",
  "Gotas óticas con antibiótico",
  "Lavado ótico y control"
 ],
 "correct": 2,
 "whyCorrect": "La otitis externa no complicada se trata con gotas. Llevan una concentración alta del fármaco al sitio de la infección.",
 "pearl": "Los síntomas suelen mejorar en 72 horas.",
 "trap": "Formular un antibiótico oral en un caso sin factores de riesgo.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2024, Approach to otitis externa, sección Topical therapy",
   "texto": "recommend topical antimicrobial or antiseptic therapies as first-line treatment"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Topical therapy",
   "texto": "they deliver concentrated medication directly to affected tissue"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Topical therapy",
   "texto": "Patients typically note substantial improvement in 72 hours"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Systemic antibiotics",
   "texto": "Indications for systemic therapy alongside topical treatment include diabetes, immunosuppression, symptoms of NOE, infection spread beyond the EAC, symptoms refractory to topical treatment, or substantial challenges with topical delivery"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la otitis externa no complicada se trata primero con gotas.",
  "No: la vía sistémica se reserva para casos complicados.",
  "Correcta: es la primera línea.",
  "No: no trata la infección."
 ]
},
{
 "id": "orl-c17",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Otitis externa: tímpano perforado",
 "difficulty": "dificil",
 "src": "cfp_otex24",
 "vignette": "Niño de 7 años con otitis externa aguda. En la otoscopia ves un <span class='hy'>tubo de timpanostomía en su sitio</span>. ¿Qué gotas formulas?",
 "options": [
  "Neomicina, polimixina B e hidrocortisona",
  "Ofloxacina",
  "Polimixina B con lidocaína",
  "Ácido acético con hidrocortisona"
 ],
 "correct": 1,
 "whyCorrect": "Las quinolonas tópicas no son ototóxicas. Son las recomendadas si hay perforación o tubo de timpanostomía.",
 "pearl": "Los tubos pueden permanecer en su sitio 3 años o más.",
 "trap": "Formular aminoglucósidos sin ver el tímpano.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2024, Approach to otitis externa, sección Topical therapy",
   "texto": "Quinolone drops are non-ototoxic and recommended for patients with suspected or perforated tympanic membrane"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Topical therapy",
   "texto": "Topical aminoglycosides should be avoided in patients with tympanic membrane perforation, suspected perforation, or in situ tympanostomy tubes"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Topical therapy",
   "texto": "tubes can remain in situ for 3 years or longer"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Table 1",
   "texto": "10,000 IU of polymyxin B and 50 mg of lidocaine hydrochloride per mL 35 ≥6 y Instill 3-4 drops 4 times a day for 5-7 days Yes Over the counter"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Table 1",
   "texto": "Neomycin sulfate 0.35%, 10,000 IU of polymyxin B sulfate, and hydrocortisone 1% 39 ≥2 y 4 drops 3 or 4 times a day for a maximum of 10 days Yes Prescription"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Table 1",
   "texto": "Acetic acid 2% and hydrocortisone 1% 38 ≥3 y 3-5 drops 3 or 4 times a day Yes Prescription"
  },
  {
   "donde": "Canadian Family Physician 2024, Approach to otitis externa, sección Topical therapy",
   "texto": "* Contraindicated in patients with perforated tympanic membrane"
  },
  {
   "donde": "Can Fam Physician 2024, tabla 1 (encabezado de columnas)",
   "texto": "TREATMENT CLASS ACTIVE AGENTS POPULATION DOSAGE OTOTOXIC * NOTES"
  },
  {
   "donde": "Can Fam Physician 2024, tabla 1",
   "texto": "Ofloxacin 0.3% 33 ≥6 mo Ages 6 mo to 13 y: 5 drops daily for 7 days Older than 13 y: 10 drops once daily for 7 days No Prescription"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: figura como ototóxica y no se usa con el tímpano abierto.",
  "Correcta: no es ototóxica.",
  "No: figura como ototóxica y no se usa con el tímpano abierto.",
  "No: figura como ototóxica y no se usa con el tímpano abierto."
 ]
},
{
 "id": "orl-c18",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Otitis externa: conducto cerrado por edema",
 "difficulty": "dificil",
 "src": "cfp_otex24",
 "vignette": "Hombre de 33 años con otitis externa, sin comorbilidades. El <span class='hy'>edema cierra el conducto y las gotas se devuelven</span>. La infección no pasa del conducto. ¿Qué haces?",
 "options": [
  "Colocar una mecha y seguir con gotas",
  "Hospitalizar para antibiótico intravenoso",
  "Colocar una mota de algodón con gotas",
  "Cambiar las gotas por ungüento con corticoide"
 ],
 "correct": 0,
 "whyCorrect": "La mecha de celulosa o gasa lleva el antibiótico a través del conducto cerrado. Se revisa a las 24 a 48 horas.",
 "pearl": "El algodón se deshace y es difícil de retirar.",
 "trap": "Hospitalizar por un conducto cerrado sin intentar antes la mecha.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2024, Approach to otitis externa, sección Medicated wick therapy",
   "texto": "Patients with severely edematous ear canals that preclude use of ototopical drops may benefit from medicated wick therapy"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Medicated wick therapy",
   "texto": "After 24 to 48 hours, replace the wick if the tympanic membrane cannot be seen"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Medicated wick therapy",
   "texto": "Refrain from using cotton balls as they can disintegrate and be challenging to remove"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Topical therapy",
   "texto": "There is limited evidence to support use of topical steroid treatment alone"
  },
  {
   "donde": "Canadian Family Physician 2024, Approach to otitis externa, sección Medicated wick therapy",
   "texto": "Indications for systemic therapy alongside topical treatment include diabetes, immunosuppression, symptoms of NOE, infection spread beyond the EAC, symptoms refractory to topical treatment, or substantial challenges with topical delivery"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: permite que el fármaco llegue.",
  "No: no hace falta hospitalizar ni vía IV; la mecha resuelve la aplicación, y si aun así no llegan las gotas se añade antibiótico sistémico.",
  "No: se deshace dentro del conducto.",
  "No: el corticoide solo tiene poca evidencia."
 ]
},
{
 "id": "orl-c19",
 "tipo": "diagnostico",
 "topic": "Otorrinolaringología · Otitis externa: otalgia en paciente con diabetes",
 "difficulty": "dificil",
 "src": "cfp_otex24",
 "vignette": "Hombre de 72 años con diabetes. Otalgia intensa de 4 semanas pese a gotas de ciprofloxacina. Hay <span class='hy'>tejido de granulación en el conducto y parálisis facial</span> del mismo lado. ¿Qué diagnóstico sospechas?",
 "options": [
  "Otomicosis",
  "Síndrome de Ramsay Hunt",
  "Otitis externa crónica",
  "Otitis externa necrotizante"
 ],
 "correct": 3,
 "whyCorrect": "La diabetes, la edad, el tejido de granulación y la parálisis facial indican una infección invasiva con osteomielitis de la base del cráneo.",
 "pearl": "Pseudomonas aeruginosa causa más del 90 % de los casos.",
 "trap": "Cambiar de gotas y no buscar compromiso óseo.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2024, Approach to otitis externa, sección Red flags",
   "texto": "granulation tissue may be observed in the EAC. Patients with advanced infections may exhibit facial nerve palsy"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Red flags",
   "texto": "Necrotizing otitis externa (NOE) is an invasive infection more commonly seen in patients who have diabetes, are older than 65"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Red flags",
   "texto": "it progresses to osteomyelitis of the skull base"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Red flags",
   "texto": "Pseudomonas aeruginosa is responsible for more than 90% of cases"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Diagnosis",
   "texto": "Chronic otitis externa is characterized by painless, mild discomfort and itching"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Otomycosis",
   "texto": "cottonlike fungal growth"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: se reconoce por un crecimiento algodonoso, que aquí no se describe.",
  "No: no explica la granulación en un diabético que no respondió a las gotas.",
  "No: es poco dolorosa y con descamación.",
  "Correcta: es la forma invasiva."
 ]
},
{
 "id": "orl-c20",
 "tipo": "diagnostico",
 "topic": "Otorrinolaringología · Otitis externa: síntomas tras el antibiótico",
 "difficulty": "residencia",
 "src": "cfp_otex24",
 "vignette": "Mujer de 41 años que terminó gotas de antibiótico hace 5 días. Sigue con <span class='hy'>prurito intenso y secreción</span>. En el conducto ves un material blanco, como algodón, con puntos negros. ¿Cuál es el diagnóstico?",
 "options": [
  "Otomicosis",
  "Colesteatoma",
  "Dermatitis de contacto",
  "Otitis externa necrotizante"
 ],
 "correct": 0,
 "whyCorrect": "La infección por hongos se sospecha si los síntomas siguen después del antibiótico. El aspecto algodonoso es característico.",
 "pearl": "Candida albicans y Aspergillus son los agentes más comunes.",
 "trap": "Repetir otro ciclo de antibiótico tópico.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2024, Approach to otitis externa, sección Otomycosis",
   "texto": "Fungal infections may be noted in patients who continue to have symptoms despite completion of antibiotic therapy"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Otomycosis",
   "texto": "Fungal pathogens Candida albicans and Aspergillus species are most often responsible for otomycosis"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Otomycosis",
   "texto": "Physical examination will classically show findings of otorrhea, edematous or erythematous EAC, and cottonlike fungal growth"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Topical therapy",
   "texto": "Contact dermatitis is rare after a single course of treatment for AOE"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: explica el aspecto y la evolución.",
  "No: no explica el material algodonoso que aparece tras el antibiótico.",
  "No: es rara tras un solo ciclo de tratamiento.",
  "No: no hay granulación ni factores de riesgo de invasión."
 ]
},
{
 "id": "orl-c21",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Otitis externa: antibiótico sistémico",
 "difficulty": "dificil",
 "src": "cfp_otex24",
 "vignette": "Cuatro pacientes tienen otitis externa aguda limitada al conducto y tímpano íntegro. ¿En cuál <span class='hy'>agregas antibiótico sistémico a las gotas</span> desde el inicio?",
 "options": [
  "Nadador de 19 años con otorrea",
  "Mujer de 30 años con psoriasis",
  "Hombre de 45 años con audífono",
  "Mujer de 58 años con diabetes"
 ],
 "correct": 3,
 "whyCorrect": "La diabetes y la inmunosupresión son indicaciones de tratamiento sistémico junto con el tópico.",
 "pearl": "También lo son la extensión fuera del conducto y la falla del tratamiento tópico.",
 "trap": "Dar antibiótico oral a todo paciente con otorrea.",
 "cita": [
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Systemic antibiotics",
   "texto": "Indications for systemic therapy alongside topical treatment include diabetes, immunosuppression, symptoms of NOE, infection spread beyond the EAC, symptoms refractory to topical treatment, or substantial challenges with topical delivery"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Symptoms and causes",
   "texto": "Dermatologic diseases including lupus erythematosus, psoriasis, atopic dermatitis, acne, and seborrheic dermatitis can predispose patients to AOE"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Symptoms and causes",
   "texto": "Disruption of the cerumen barrier or altering the pH in the EAC through water exposure, trauma (eg, from cotton-tipped swabs, hearing aids, earplugs, excoriation), soap deposits, or alkaline drops can increase the risk of otitis externa"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la otorrea no figura entre las indicaciones.",
  "No: predispone, pero no exige vía sistémica.",
  "No: predispone, pero no exige vía sistémica.",
  "Correcta: la diabetes aumenta el riesgo de invasión."
 ]
},
{
 "id": "orl-c22",
 "tipo": "diagnostico",
 "topic": "Otorrinolaringología · Otitis externa: extensión ósea temprana",
 "difficulty": "avanzada",
 "src": "cfp_otex24",
 "vignette": "Hombre de 69 años con diabetes y sospecha de otitis externa necrotizante de pocos días. La tomografía inicial <span class='hy'>no muestra erosión ósea</span>. Quieres saber hasta dónde llega la inflamación alrededor del conducto. ¿Qué pides?",
 "options": [
  "Gammagrafía con tecnecio 99",
  "Resonancia magnética",
  "Repetir la tomografía en 48 horas",
  "Gammagrafía con galio 67"
 ],
 "correct": 1,
 "whyCorrect": "La resonancia detecta mejor los cambios tempranos de tejidos blandos. La tomografía sirve para ver la erosión ósea, que es más tardía.",
 "pearl": "La gammagrafía con tecnecio 99 es la más sensible para el compromiso óseo.",
 "trap": "Descartar la enfermedad por una tomografía temprana normal.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2024, Approach to otitis externa, sección Diagnosis",
   "texto": "magnetic resonance imaging is best for detecting early head and neck soft tissue changes"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Diagnosis",
   "texto": "computed tomography is ideal for identifying later bony erosion"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Diagnosis",
   "texto": "Technetium 99 scanning is the most sensitive imaging modality for NOE and identifies early bony disease"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Diagnosis",
   "texto": "Gallium 67 scintigraphy and indium 111–labelled leukocyte scans detect early stages of NOE bony involvement and are helpful to monitor for disease resolution"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: es la más sensible para el compromiso óseo, no para el tejido blando.",
  "Correcta: detecta los cambios tempranos de tejidos blandos.",
  "No: la tomografía muestra mejor la erosión ósea, que es más tardía.",
  "No: se usa para el compromiso óseo temprano y para seguir la resolución."
 ]
},
{
 "id": "orl-c23",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Otitis externa: prevención de recurrencias",
 "difficulty": "residencia",
 "src": "cfp_otex24",
 "vignette": "Mujer de 38 años que nada a diario. Es su <span class='hy'>cuarto episodio de otitis externa</span> en un año. Ya está curada. ¿Qué le recomiendas para evitar otro?",
 "options": [
  "Limpiar el conducto con copitos",
  "Usar gotas de antibiótico cada semana",
  "Secar el oído con aire frío tras nadar",
  "Tomar ciprofloxacina antes de nadar"
 ],
 "correct": 2,
 "whyCorrect": "Se busca un conducto seco y sin trauma. Sirve el secador en aire frío y luego gotas acidificantes.",
 "pearl": "El cerumen protege porque es ácido y frena los gérmenes.",
 "trap": "Recomendar una limpieza que daña la barrera de cerumen.",
 "cita": [
  {
   "donde": "Canadian Family Physician 2024, Approach to otitis externa, sección Prevention",
   "texto": "drying ears after water exposure with a hair dryer on the cool setting"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Prevention",
   "texto": "Patients should avoid precipitating factors such as ear scratching, cotton-tipped swabs, or other ear canal trauma"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Prevention",
   "texto": "using acidifying drops (acetic acid) after ears are dry"
  },
  {
   "donde": "Ellis J, Can Fam Physician 2024 (Approach to otitis externa), Symptoms and causes",
   "texto": "Cerumen is mildly acidic and produces lysosomes that inhibit microbial growth"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: causa trauma y es un factor desencadenante.",
  "No: no figura entre las medidas de prevención.",
  "Correcta: reduce la humedad.",
  "No: la prevención no usa antibiótico oral."
 ]
},
{
 "id": "orl-c24",
 "tipo": "datos",
 "topic": "Otorrinolaringología · Reflujo laringofaríngeo: duración de los síntomas",
 "difficulty": "residencia",
 "src": "ajg_lpr26",
 "vignette": "Mujer de 39 años con carraspeo y flema en la garganta tres veces por semana. Quieres saber si son <span class='hy'>síntomas laringofaríngeos crónicos</span>. ¿Desde qué duración lo son?",
 "options": [
  "2 semanas",
  "4 semanas",
  "8 semanas",
  "24 semanas"
 ],
 "correct": 2,
 "whyCorrect": "Se consideran crónicos si llevan 8 semanas o más. También deben ser frecuentes: al menos dos veces por semana.",
 "pearl": "Tos, cambio de voz, carraspeo, flema y dolor de garganta forman el grupo de síntomas.",
 "trap": "Estudiar reflujo en un cuadro de pocos días.",
 "cita": [
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "Chronic refers to symptoms present for 8 weeks or more"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Definition and terminology",
   "texto": "symptoms must be frequent, occurring at least twice weekly, and present for more than 8 weeks"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Definition and terminology",
   "texto": "Laryngopharyngeal symptoms include cough, voice hoarseness/change, throat clearing, excess phlegm in the throat, throat pain/sore throat"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: todavía no cumple la duración.",
  "No: todavía no cumple la duración.",
  "Correcta: es el umbral del consenso.",
  "No: exige más tiempo del necesario."
 ]
},
{
 "id": "orl-c25",
 "tipo": "diagnostico",
 "topic": "Otorrinolaringología · Reflujo laringofaríngeo: hallazgos en la laringoscopia",
 "difficulty": "dificil",
 "src": "ajg_lpr26",
 "vignette": "Hombre de 44 años con carraspeo de 4 meses, sin pirosis. La laringoscopia muestra <span class='hy'>eritema y engrosamiento interaritenoideo</span>, sin masas. ¿Cómo interpretas el hallazgo?",
 "options": [
  "Apoya con fuerza el diagnóstico de reflujo",
  "No basta para confirmar el reflujo",
  "Hace improbable un origen por reflujo",
  "Sugiere una lesión premaligna temprana"
 ],
 "correct": 1,
 "whyCorrect": "Estos cambios aparecen con otras causas de inflamación y también en personas sanas. Falta una prueba objetiva de reflujo.",
 "pearl": "La laringoscopia sirve sobre todo para descartar otras causas, como el cáncer.",
 "trap": "Diagnosticar reflujo porque la laringe está roja.",
 "cita": [
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "LPRD cannot be diagnosed based on laryngoscopy findings alone"
  },
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "Laryngoscopic findings on white light examination such as infraglottic edema, interarytenoid mucosal hypertrophy, erythematous changes and post-cricoid mucosal edema are non-specific for LPRD and may result from other causes of laryngeal inflammation or be found in healthy, asymptomatic individuals"
  },
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "Laryngoscopy was agreed by the expert panel to be a necessary step in evaluating LPS, primarily to rule out alternate laryngeal pathologies including neoplasia"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el hallazgo no es específico.",
  "Correcta: exige evidencia objetiva de reflujo.",
  "No: el reflujo se confirma o se descarta con pruebas objetivas, no con este hallazgo.",
  "No: se describe como un cambio inespecífico."
 ]
},
{
 "id": "orl-c26",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Reflujo laringofaríngeo: ronquera sin lesión visible",
 "difficulty": "dificil",
 "src": "ajg_lpr26",
 "vignette": "Profesora de 36 años con ronquera de 3 meses. La <span class='hy'>laringoscopia con luz blanca es normal</span>. No tiene pirosis. ¿Qué haces antes de atribuirla al reflujo?",
 "options": [
  "Omeprazol por 3 meses",
  "Tomografía de cuello",
  "pH-metría orofaríngea",
  "Videoestroboscopia"
 ],
 "correct": 3,
 "whyCorrect": "Si la luz blanca no explica la ronquera, la videoestroboscopia busca otras causas del cambio de voz.",
 "pearl": "Evalúa la onda mucosa, la simetría y el cierre glótico.",
 "trap": "Formular un inhibidor de bomba de protones sin buscar una lesión de la cuerda.",
 "cita": [
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "When white-light laryngoscopy is unrevealing in patients with hoarseness, videostroboscopy should be performed"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Role of laryngoscopy",
   "texto": "symmetry, amplitude, mucosal wave, and glottic closure, visualized by stroboscopy"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Symptom characterization and medical trials",
   "texto": "In patients with isolated LPS, esophageal evaluation is recommended instead of empiric medical trials"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Ambulatory reflux monitoring",
   "texto": "Oropharyngeal pH monitoring alone has poor specificity for LPRD in patients with laryngopharyngeal symptoms"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: trata sin haber buscado otra causa.",
  "No: no valora la vibración de las cuerdas vocales.",
  "No: tiene poca especificidad.",
  "Correcta: es el siguiente estudio."
 ]
},
{
 "id": "orl-c27",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Reflujo laringofaríngeo: con pirosis",
 "difficulty": "residencia",
 "src": "ajg_lpr26",
 "vignette": "Mujer de 47 años con tos y carraspeo de 5 meses, además de <span class='hy'>pirosis y regurgitación</span>. La laringoscopia no muestra otra causa. ¿Qué indicas?",
 "options": [
  "Omeprazol dos veces al día por 3 meses",
  "Omeprazol una vez al día por 2 semanas",
  "Funduplicatura laparoscópica",
  "Gabapentina por 3 meses"
 ],
 "correct": 0,
 "whyCorrect": "Con síntomas esofágicos típicos se acepta una prueba terapéutica: inhibidor dos veces al día por 3 meses, más cambios de estilo de vida.",
 "pearl": "Se puede agregar un alginato después de las comidas y al acostarse.",
 "trap": "Usar una dosis o un tiempo insuficientes y declarar que no hubo respuesta.",
 "cita": [
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "twice daily therapy for 3 months is sufficient to determine if there is a symptomatic response"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Symptom characterization and medical trials",
   "texto": "a trial of medical anti-reflux management, along with dietary and lifestyle modification, is appropriate"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Symptom characterization and medical trials",
   "texto": "LPS have been shown to decrease with alginate therapy taken four times daily (after meals and before bedtime)"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Ambulatory reflux monitoring",
   "texto": "LPRD diagnosis is required prior to invasive anti-reflux management"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Neuromodulation",
   "texto": "may be considered in LPRD patients with suboptimal response to anti-secretory therapy or SLP intervention and in isolated LPS with negative esophageal testing"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: es la prueba considerada suficiente.",
  "No: es corta y con dosis baja para estos síntomas.",
  "No: exige antes un diagnóstico objetivo.",
  "No: los neuromoduladores se consideran ante mala respuesta o con estudio esofágico negativo."
 ]
},
{
 "id": "orl-c28",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Reflujo laringofaríngeo: síntomas aislados",
 "difficulty": "dificil",
 "src": "ajg_lpr26",
 "vignette": "Hombre de 52 años con carraspeo y flema de 6 meses. <span class='hy'>No tiene pirosis, regurgitación ni dolor torácico</span>. La laringoscopia no muestra otra causa. ¿Qué sigue?",
 "options": [
  "Esomeprazol dos veces al día",
  "Alginato cuatro veces al día",
  "Estudio objetivo de reflujo",
  "Repetir la laringoscopia"
 ],
 "correct": 2,
 "whyCorrect": "En síntomas aislados la probabilidad de reflujo es baja. Se prefiere medirlo antes de dar tratamiento empírico.",
 "pearl": "Las opciones son la pH-impedanciometría de 24 horas y el pH inalámbrico de 96 horas.",
 "trap": "Dar meses de supresión ácida sin haber demostrado reflujo.",
 "cita": [
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, sección Symptom Characterization",
   "texto": "In patients with isolated LPS, esophageal evaluation is recommended instead of empiric medical trials"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Abstract",
   "texto": "The two recommended ambulatory reflux monitoring modalities, 24h pH-impedance and 96h wireless pH monitoring"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no es la primera línea sin evidencia de reflujo.",
  "No: también sería tratar sin diagnóstico.",
  "Correcta: permite personalizar el manejo.",
  "No: no demuestra reflujo."
 ]
},
{
 "id": "orl-c29",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Reflujo laringofaríngeo: preparación del estudio",
 "difficulty": "dificil",
 "src": "ajg_lpr26",
 "vignette": "Mujer de 50 años que toma omeprazol por carraspeo. Nunca se le ha demostrado reflujo. Le pides pH inalámbrico de <span class='hy'>96 horas</span>. ¿Qué haces con el omeprazol?",
 "options": [
  "Doblar la dosis durante el estudio",
  "Mantener la misma dosis",
  "Cambiarlo por famotidina",
  "Suspenderlo para el estudio"
 ],
 "correct": 3,
 "whyCorrect": "Si la enfermedad por reflujo no está demostrada, el monitoreo se hace sin supresión ácida.",
 "pearl": "Así se mide la exposición ácida real del esófago.",
 "trap": "Medir con el tratamiento puesto y dar por normal un resultado alterado por el fármaco.",
 "cita": [
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Discussion",
   "texto": "in order to measure baseline levels of esophageal acid exposure and the nature of reflux episodes"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Discussion",
   "texto": "Ambulatory reflux monitoring for evaluation of LPRD in patients with unproven GERD should be performed off acid suppression therapy"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: ocultaría la exposición ácida.",
  "No: el fármaco altera el resultado.",
  "No: también suprime el ácido.",
  "Correcta: es la condición del estudio."
 ]
},
{
 "id": "orl-c30",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Reflujo laringofaríngeo: monitoreo normal",
 "difficulty": "avanzada",
 "src": "ajg_lpr26",
 "vignette": "Hombre de 41 años con carraspeo de un año, sin mejoría con supresión ácida. El pH inalámbrico muestra <span class='hy'>exposición ácida menor de 4 % en los 4 días</span>. No hay otra enfermedad laríngea. ¿Qué propones?",
 "options": [
  "Terapia de recalibración laríngea",
  "Cambiar a otro inhibidor de bomba",
  "Funduplicatura endoscópica",
  "Agregar famotidina nocturna"
 ],
 "correct": 0,
 "whyCorrect": "Ese resultado predice poca respuesta a la supresión ácida. Se considera un trastorno de la interacción cerebro-laringe y se trata con terapia de voz especializada.",
 "pearl": "Si la respuesta a la terapia es insuficiente, pueden considerarse neuromoduladores.",
 "trap": "Escalar el tratamiento antirreflujo cuando el estudio es normal.",
 "cita": [
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "Acid exposure time less than 4.0% on all four days of 96-hour wireless pH monitoring predicts low likelihood of symptom response"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Laryngeal behavioral therapy",
   "texto": "Individuals with LPS can undergo initial laryngeal recalibration therapy (LRT) provided by a voice-specialized speech-language pathologist"
  },
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "Pharmacologic neuromodulation may attenuate laryngeal hypersensitivity and may be considered in LPRD patients with suboptimal response to anti-secretory therapy or SLP intervention and in isolated LPS with negative esophageal testing"
  },
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "Patients with LPS being evaluated for LPRD who have negative reflux monitoring studies and have had non-response to a trial of acid reducing therapy should be considered for a disorder of brain-larynx interaction, hypervigilance and/or a non-gastrointestinal process"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: actúa sobre la hipersensibilidad laríngea.",
  "No: la exposición ácida es normal.",
  "No: exige reflujo demostrado.",
  "No: agrega otra supresión ácida sin beneficio esperado."
 ]
},
{
 "id": "orl-c31",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Reflujo laringofaríngeo: antes de la cirugía",
 "difficulty": "avanzada",
 "src": "ajg_lpr26",
 "vignette": "Mujer de 45 años con tos y pirosis que mejoran a medias con omeprazol. <span class='hy'>Pide una funduplicatura</span>. La endoscopia muestra una hernia hiatal pequeña, sin esofagitis. ¿Qué requisito falta?",
 "options": [
  "Una laringoscopia con eritema",
  "Un puntaje de síntomas alto",
  "Una prueba de reflujo anormal",
  "Una pH-metría orofaríngea"
 ],
 "correct": 2,
 "whyCorrect": "Antes de un tratamiento invasivo hay que demostrar el reflujo. La hernia hiatal apoya el diagnóstico, pero no lo prueba.",
 "pearl": "Una exposición ácida mayor de 6 % demuestra la enfermedad por reflujo.",
 "trap": "Operar con base en los síntomas y en una hernia pequeña.",
 "cita": [
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "LPRD diagnosis is required prior to invasive anti-reflux management"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Upper GI endoscopy",
   "texto": "may serve as adjunctive evidence for LPRD"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Ambulatory reflux monitoring",
   "texto": "Distal esophageal acid exposure time (AET) greater than 6.0% on ambulatory reflux monitoring meets criteria for proven GERD"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, PRO instruments",
   "texto": "currently available LPRD-specific PRO instruments should not be used to diagnose LPRD due to insufficient specificity"
  },
  {
   "donde": "San Diego Consensus for Laryngopharyngeal Symptoms and LPRD, Ambulatory reflux monitoring",
   "texto": "Oropharyngeal pH monitoring alone has poor specificity for LPRD in patients with laryngopharyngeal symptoms"
  },
  {
   "donde": "San Diego Consensus, Am J Gastroenterol 2026, Tabla 1",
   "texto": "Laryngoscopic findings on white light examination such as infraglottic edema, interarytenoid mucosal hypertrophy, erythematous changes and post-cricoid mucosal edema are non-specific for LPRD and may result from other causes of laryngeal inflammation or be found in healthy, asymptomatic individuals"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: ese hallazgo es inespecífico.",
  "No: los cuestionarios no son diagnósticos.",
  "Correcta: confirma la exposición patológica.",
  "No: tiene poca especificidad."
 ]
},
{
 "id": "orl-c32",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Vértigo posicional paroxístico benigno: caídas sin vértigo",
 "difficulty": "dificil",
 "src": "aa_vppb25",
 "vignette": "Mujer de 78 años con <span class='hy'>tres caídas en 6 meses e inestabilidad</span>. Niega vértigo. El examen neurológico, la presión arterial de pie y la glucemia son normales. ¿Qué haces ahora?",
 "options": [
  "Indicar betahistina a prueba",
  "Hacer pruebas posicionales diagnósticas",
  "Indicar ejercicios de Brandt-Daroff",
  "Pedir resonancia magnética cerebral"
 ],
 "correct": 1,
 "whyCorrect": "En adultos mayores el vértigo posicional puede verse solo como inestabilidad o caídas. Se recomienda buscarlo aunque no haya mareo.",
 "pearl": "En clínicas de caídas se encontró en 39 %, y una cuarta parte no refería mareo.",
 "trap": "Descartarlo porque la paciente no siente que todo gira.",
 "cita": [
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 1",
   "texto": "expert recommendation is BPPV assessment should occur for all older adults with history of falls"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 1: atypical presentation",
   "texto": "Consider testing for BPPV in patients presenting with unsteadiness, balance dysfunction or falls for BPPV regardless of presence of dizziness or vertigo"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 1: atypical presentation",
   "texto": "increasing to 39% in those referred to falls clinics [6], with a quarter of these not reporting dizziness in history taking"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Multi-canal",
   "texto": "guidelines recommended completing tests for horizontal and posterior canal each time you assess for BPPV"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 8: medication",
   "texto": "There are no effective medications to treat BPPV"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 9",
   "texto": "Brandt–Daroff Exercises should not be used; these exercises have limited effect on symptoms"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no mejora los síntomas y deja la causa sin buscar.",
  "Correcta: el vértigo posicional puede ser la causa aunque no haya vértigo.",
  "No: tienen efecto limitado y no se aconsejan.",
  "No: el examen neurológico es normal y primero se busca el vértigo posicional."
 ]
},
{
 "id": "orl-c33",
 "tipo": "datos",
 "topic": "Otorrinolaringología · Vértigo posicional paroxístico benigno: canal afectado",
 "difficulty": "residencia",
 "src": "aa_vppb25",
 "vignette": "Hombre de 55 años con vértigo de segundos al acostarse, por <span class='hy'>vértigo posicional paroxístico benigno</span>. ¿Qué canal semicircular se afecta con más frecuencia en esta enfermedad?",
 "options": [
  "Horizontal",
  "Anterior",
  "Varios a la vez",
  "Posterior"
 ],
 "correct": 3,
 "whyCorrect": "El canal posterior explica entre 80 y 90 % de los casos.",
 "pearl": "El canal horizontal se busca con la prueba de giro en supino.",
 "trap": "Buscar solo el canal posterior y perder los demás.",
 "cita": [
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 2",
   "texto": "This is the most common form of BPPV, accounting for 80%–90% of cases"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Horizontal canal",
   "texto": "The prevalence of horizontal canal varies in literature from 8% to 46% and is typically assessed using the supine roll test"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Anterior canal",
   "texto": "The prevalence of anterior canal BPPV is 1%–2% of all BPPV cases"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Multi-canal",
   "texto": "Multi-canal involvement is present in 5%–20% of BPPV cases"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: es menos frecuente; se busca con la prueba de giro en supino.",
  "No: es 1 a 2 % de los casos.",
  "No: es 5 a 20 % de los casos.",
  "Correcta: es el más frecuente."
 ]
},
{
 "id": "orl-c34",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Vértigo posicional paroxístico benigno: Dix-Hallpike negativo",
 "difficulty": "dificil",
 "src": "aa_vppb25",
 "vignette": "Mujer de 61 años con vértigo de segundos al <span class='hy'>girarse en la cama hacia ambos lados</span>. Dix-Hallpike negativo a derecha e izquierda. No tiene signos neurológicos. ¿Qué prueba haces?",
 "options": [
  "Prueba de giro en supino",
  "Prueba de decúbito lateral",
  "Prueba de cabeza colgante profunda",
  "Dix-Hallpike sobre una almohada"
 ],
 "correct": 0,
 "whyCorrect": "La prueba de giro en supino evalúa el canal horizontal. Se recomienda probar los dos canales en cada evaluación.",
 "pearl": "El nistagmo horizontal puede ser geotrópico o apogeotrópico.",
 "trap": "Descartar la enfermedad con un solo Dix-Hallpike negativo.",
 "cita": [
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 2",
   "texto": "is typically assessed using the supine roll test"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Horizontal canal",
   "texto": "horizontal canal BPPV results in apogeotropic (away from the ground) and geotropic (towards the ground) horizontal nystagmus"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Multi-canal",
   "texto": "guidelines recommended completing tests for horizontal and posterior canal each time you assess for BPPV"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 6",
   "texto": "has been found to be a sensitive test for anterior and posterior canals"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Anterior canal",
   "texto": "Typical tests used are the Dix–Hallpike or the Deep Head Hang"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Table 1",
   "texto": "Place a pillow under the thoracic spine. Neck extension is achieved using combined cervical and thoracic extension"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: busca compromiso del canal horizontal.",
  "No: evalúa los canales posterior y anterior.",
  "No: es una prueba para el canal anterior.",
  "No: es una variante para el canal posterior, que ya se evaluó."
 ]
},
{
 "id": "orl-c35",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Vértigo posicional paroxístico benigno: medicamentos",
 "difficulty": "residencia",
 "src": "aa_vppb25",
 "vignette": "Hombre de 70 años con vértigo posicional del canal posterior, con Dix-Hallpike positivo. Le <span class='hy'>formularon betahistina y sigue igual</span> a las 3 semanas. No tiene limitación del cuello. ¿Qué haces?",
 "options": [
  "Cambiar a cinarizina",
  "Hacer la maniobra de Gufoni",
  "Hacer la maniobra de Epley",
  "Indicar ejercicios de Brandt-Daroff"
 ],
 "correct": 2,
 "whyCorrect": "Ningún medicamento es eficaz para el vértigo posicional. El tratamiento es la maniobra de reposición, que en el canal posterior es la de Epley.",
 "pearl": "Los fármacos además aumentan el riesgo de efectos adversos.",
 "trap": "Rotar supresores vestibulares sin hacer la maniobra.",
 "cita": [
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 8",
   "texto": "There are no effective medications to treat BPPV"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Abstract",
   "texto": "Particle repositioning manoeuvres are the treatment of choice"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 9",
   "texto": "Brandt–Daroff Exercises should not be used; these exercises have limited effect on symptoms"
  },
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 8",
   "texto": "Although betahistine, cinnarizine and prochlorperazine are frequently prescribed to people with BPPV, they do not improve symptoms, are less effective than repositing manoeuvres and risk side effects and adverse reactions"
  },
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 8",
   "texto": "The treatment of BPPV is through particle repositioning manoeuvres, such as the Epley manoeuvre"
  },
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 8",
   "texto": "Solutions for horizontal canal: 1. The BBQ roll involves rotation of the head in both directions in the supine position, followed by rolling into the prone position. The use of a wide examination bed and additional staff can make this easier. 2. Where the prone position is not possible, the Gufoni manoeuvre is an alternative to the BBQ roll"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: tampoco mejora los síntomas.",
  "No: es una maniobra para el canal horizontal.",
  "Correcta: es la maniobra de reposición para el canal posterior.",
  "No: tienen efecto limitado y no se aconsejan."
 ]
},
{
 "id": "orl-c36",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Vértigo posicional paroxístico benigno: después de la maniobra",
 "difficulty": "dificil",
 "src": "aa_vppb25",
 "vignette": "Mujer de 74 años a quien <span class='hy'>acabas de hacer una maniobra de reposición</span> por vértigo posicional. ¿Qué medida aplicas?",
 "options": [
  "Indicar betahistina durante dos semanas",
  "Sostenerla sentada durante 60 segundos",
  "Indicar ejercicios de Brandt-Daroff en casa",
  "Evitar giros del cuello durante siete días"
 ],
 "correct": 1,
 "whyCorrect": "Hasta en 10 % de las maniobras del canal posterior aparece una sensación súbita de caída. Sostener a la paciente en el borde de la camilla evita que se caiga.",
 "pearl": "Restringir los movimientos no mejora el resultado ni evita recurrencias.",
 "trap": "Dejarla levantarse sola apenas termina la maniobra.",
 "cita": [
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 7",
   "texto": "the clinician(s) should support the patient on the bedside for 60 seconds following the manoeuvre"
  },
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 7",
   "texto": "Head movement restrictions post-manoeuvre are not indicated as they do not improve treatment success"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 7: complications",
   "texto": "nor do they impact recurrence rates"
  },
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 7",
   "texto": "There are no effective medications to treat BPPV"
  },
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 7",
   "texto": "Brandt–Daroff Exercises should not be used; these exercises have limited effect on symptoms"
  },
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 7",
   "texto": "An otolithic (or postural) crisis is a sudden and severe sensation of imbalance at the end of a repositioning manoeuvre. It occurs in up to 10% of manoeuvres to treat posterior canal BPPV"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: ningún medicamento es eficaz para el vértigo posicional.",
  "Correcta: previene la caída por la crisis otolítica.",
  "No: tienen efecto limitado y no se aconsejan.",
  "No: la restricción no mejora el resultado."
 ]
},
{
 "id": "orl-c37",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Vértigo posicional paroxístico benigno: falla repetida",
 "difficulty": "avanzada",
 "src": "aa_vppb25",
 "vignette": "Hombre de 68 años con vértigo posicional. Ya recibió <span class='hy'>tres maniobras de reposición bien hechas</span> en varias semanas y sigue con síntomas. ¿Qué haces?",
 "options": [
  "Remitir a un especialista en vértigo",
  "Ordenar ejercicios de Brandt-Daroff",
  "Dar cinarizina por 3 meses",
  "Repetir la misma maniobra cada mes"
 ],
 "correct": 0,
 "whyCorrect": "Si la tercera maniobra no funciona, hay que buscar variantes raras o una causa central.",
 "pearl": "La reevaluación se hace dentro de las 4 semanas del tratamiento.",
 "trap": "Repetir la misma maniobra sin dudar del diagnóstico.",
 "cita": [
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 10",
   "texto": "If a third repeat repositioning manoeuvre is not effective, refer to a specialist in BPPV management"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 10",
   "texto": "consideration of complex and less common variants of BPPV or establish alternative causes for dizziness such as central neuro-vestibular causes"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 10",
   "texto": "Reassess the patient within 4 weeks of treatment"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 9",
   "texto": "Brandt–Daroff Exercises should not be used; these exercises have limited effect on symptoms"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 8: medication",
   "texto": "There are no effective medications to treat BPPV"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: permite buscar otra variante u otra causa.",
  "No: tienen efecto limitado y no se aconsejan.",
  "No: no hay fármacos eficaces.",
  "No: tras una tercera maniobra sin respuesta se recomienda remitir."
 ]
},
{
 "id": "orl-c38",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Vértigo posicional paroxístico benigno: paciente con cifosis",
 "difficulty": "avanzada",
 "src": "aa_vppb25",
 "vignette": "Mujer de 82 años con vértigo posicional. Tiene <span class='hy'>cifosis marcada y se ahoga al acostarse boca arriba</span>. ¿Qué prueba prefieres para el canal posterior?",
 "options": [
  "Dix-Hallpike habitual",
  "Prueba de giro en supino",
  "Prueba de cabeza colgante profunda",
  "Prueba de decúbito lateral"
 ],
 "correct": 3,
 "whyCorrect": "La prueba de decúbito lateral no exige extender el cuello ni la espalda y es sensible para el canal posterior.",
 "pearl": "Si es positiva, la maniobra de Semont es una alternativa a la de Epley.",
 "trap": "Renunciar al diagnóstico porque no tolera el Dix-Hallpike.",
 "cita": [
  {
   "donde": "Age and Ageing 2025, Best practice assessment and management of BPPV, sección Barrier 6",
   "texto": "The side lying test avoids these difficulties and has been found to be a sensitive test for anterior and posterior canals"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Posterior canal",
   "texto": "This requires 45° rotation and 30° extension of cervical spine and the ability to lie supine from a seated position"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 5",
   "texto": "The supine roll test (which involves rotating the head and neck to the side whilst lying in the supine position)"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Anterior canal",
   "texto": "both of which require neck extension to position the head below the horizontal plane"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 6",
   "texto": "It avoids extension of the back and neck and uses lateral flexion with rotation instead"
  },
  {
   "donde": "Age and Ageing 2025 (benign paroxysmal positional vertigo, best practice), Barrier 6",
   "texto": "If the side lying test is positive, the Semont manoeuvre can be used as an alternative treatment to the Epley"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: exige extensión del cuello y posición supina.",
  "No: evalúa el canal horizontal y es en supino.",
  "No: exige más extensión del cuello.",
  "Correcta: evita la extensión y el decúbito supino."
 ]
},
{
 "id": "orl-c39",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Epiglotitis: cómo confirmarla en el adulto",
 "difficulty": "dificil",
 "src": "jmcr_epiglotis25",
 "vignette": "Hombre de 48 años con diabetes. Hace 1 día tiene dolor de garganta intenso, sialorrea y voz apagada. <span class='hy'>La orofaringe se ve casi normal</span>. Saturación 97%, sin estridor. ¿Cómo confirmas el diagnóstico?",
 "options": [
  "Laringoscopia flexible",
  "Cultivo de la supraglotis",
  "Radiografía lateral de cuello",
  "Tomografía computarizada de cuello"
 ],
 "correct": 0,
 "whyCorrect": "Dolor de garganta, sialorrea y voz apagada obligan a pensar en epiglotitis aunque la orofaringe se vea poco alterada. La laringoscopia flexible la confirma.",
 "pearl": "En adultos suele empezar con disfagia y pocos signos de alarma.",
 "trap": "Diagnosticar faringitis porque la garganta se ve bien.",
 "cita": [
  {
   "donde": "Journal of Medical Case Reports 2025, epiglotitis en el adulto (revisión), Discusión",
   "texto": "Flexible laryngoscopy, if available, can be used to confirm the diagnosis with certainty"
  },
  {
   "donde": "J Med Case Reports 2025 (acute epiglottitis in adults), Discussion",
   "texto": "The condition may present with symptoms including sore throat, dysphagia, drooling, a muffled voice, and dyspnea"
  },
  {
   "donde": "J Med Case Reports 2025 (acute epiglottitis in adults), Case report",
   "texto": "The oropharyngeal examination revealed a persistence of erythema, as observed the previous day. However, flexible laryngoscopy revealed an erythematous, tense, and swollen epiglottis"
  },
  {
   "donde": "J Med Case Reports 2025 (acute epiglottitis in adults), Discussion",
   "texto": "manipulation of the zone can lead to a rapid onset of airway obstruction"
  },
  {
   "donde": "J Med Case Reports 2025 (acute epiglottitis in adults), Discussion",
   "texto": "Whilst complementary imaging procedures are described (lateral neck radiograph or computed tomography (CT) scan) [5], it is our position that, given the progressive nature of the airway obstruction, immediate therapeutic measures should be implemented if suspected"
  },
  {
   "donde": "J Med Case Reports 2025 (acute epiglottitis in adults), Discussion",
   "texto": "Adults frequently present with dysphagia symptoms"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: muestra la epiglotis inflamada.",
  "No: manipular la zona puede cerrar la vía aérea.",
  "No: es un complemento; la certeza la da ver la epiglotis.",
  "No: es un complemento y no debe retrasar el manejo."
 ]
},
{
 "id": "orl-c40",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Epiglotitis: tratamiento inicial",
 "difficulty": "dificil",
 "src": "jmcr_epiglotis25",
 "vignette": "Mujer de 60 años con epiglotitis confirmada. Saturación 96%, <span class='hy'>sin estridor ni dificultad respiratoria</span>. ¿Qué manejo inicias?",
 "options": [
  "Amoxicilina oral con corticoide y control",
  "Ceftriaxona con corticoide y alta precoz",
  "Ceftriaxona con corticoide y vigilancia",
  "Ceftriaxona con corticoide y traqueostomía"
 ],
 "correct": 2,
 "whyCorrect": "Se hospitaliza con antibiótico y corticoide intravenosos y vigilancia estrecha. La vía aérea puede cerrarse con poco aviso.",
 "pearl": "Disnea, estridor, edad avanzada, diabetes e índice de masa corporal mayor de 25 señalan mayor riesgo.",
 "trap": "Dar manejo ambulatorio porque la saturación es normal.",
 "cita": [
  {
   "donde": "Journal of Medical Case Reports 2025, epiglotitis en el adulto (revisión), Discusión",
   "texto": "Combined intravenous corticosteroids and antibiotics are mandatory"
  },
  {
   "donde": "Journal of Medical Case Reports 2025, epiglotitis en el adulto (revisión), Discusión",
   "texto": "significant airway obstruction with minimal warning"
  },
  {
   "donde": "J Med Case Reports 2025 (acute epiglottitis in adults), Discussion",
   "texto": "Securing ventilation may necessitate aggressive procedures, such as orotracheal intubation or tracheostomy"
  },
  {
   "donde": "J Med Case Reports 2025 (acute epiglottitis in adults), Discussion",
   "texto": "These include subjective dyspnea and/or objective respiratory effort, respiratory distress, stridor, elevated C-reactive protein, older age, body mass index greater than 25 kg/m^2^, and a history of diabetes mellitus"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: necesita hospitalización y tratamiento intravenoso.",
  "No: la vía aérea puede cerrarse con poco aviso.",
  "Correcta: trata la infección y vigila la vía aérea.",
  "No: sin obstrucción no se justifica un procedimiento invasivo."
 ]
},
{
 "id": "orl-c41",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Epiglotitis: técnica de intubación",
 "difficulty": "avanzada",
 "src": "bjao_epiglotis24",
 "vignette": "Hombre de 55 años con epiglotitis y disnea que progresa. Está alerta, satura 95% y hay equipo experto en el quirófano. <span class='hy'>Deciden intubarlo</span>. ¿Qué técnica es la más razonable de entrada?",
 "options": [
  "Laringoscopia directa despierto",
  "Fibroscopio flexible despierto",
  "Inducción inhalatoria y laringoscopia",
  "Inducción con relajante y laringoscopia"
 ],
 "correct": 1,
 "whyCorrect": "La intubación despierto con fibroscopio tuvo el mejor resultado en los casos publicados, aunque se usó en casos menos graves.",
 "pearl": "El equipo debe estar listo para una vía aérea quirúrgica: falla cerca de 1 de cada 25 intubaciones.",
 "trap": "Intubar sin tener preparado el rescate por el cuello.",
 "cita": [
  {
   "donde": "BJA Open 2024, vía aérea en epiglotitis del adulto, Discusión",
   "texto": "Awake fibreoptic intubation reported the best success rate (100%) and appears to be a logical first-line technique"
  },
  {
   "donde": "BJA Open 2024 (airway management in adult epiglottitis), Discussion",
   "texto": "awake fibreoptic intubation was only performed in the less severe cases"
  },
  {
   "donde": "BJA Open 2024 (airway management in adult epiglottitis), Discussion",
   "texto": "Inhalation induction of general anaesthesia was the most common technique in our summary"
  },
  {
   "donde": "BJA Open 2024 (airway management in adult epiglottitis), Abstract",
   "texto": "Tracheal intubation is a high-risk scenario with a 1 in 25 failure rate"
  },
  {
   "donde": "BJA Open 2024, vía aérea en epiglotitis del adulto, Discusión",
   "texto": "Although we reported a primary failure rate of 25%, all cases were successfully rescued and the patients survived. This highlights the importance of a back-up plan and immediate surgical availability for inhalation induction success"
  },
  {
   "donde": "BJA Open 2024, vía aérea en epiglotitis del adulto, Discusión",
   "texto": "In contrast, awake laryngoscopy had the worst success rate (52%) but was mainly performed in the severely obstructed patients in the emergency department or in unfavourable environments"
  },
  {
   "donde": "BJA Open 2024, vía aérea en epiglotitis del adulto, Discusión",
   "texto": "The use of neuromuscular blocking agents in adult epiglottitis is contentious. Traditional dogma states they should be avoided because of the risk of complete airway obstruction from reduced airway tone"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: tuvo el peor resultado publicado, cerca de 52 % de éxito, aunque se usó sobre todo en los casos graves.",
  "Correcta: tuvo el mejor resultado publicado en casos menos graves.",
  "No: fue la más usada, pero falló de entrada en 25 %.",
  "No: es discutida, por el riesgo de obstrucción completa al perder el tono."
 ]
},
{
 "id": "orl-c42",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Otorrinolaringología · Absceso periamigdalino: reconocimiento",
 "difficulty": "residencia",
 "src": "rms_periamig25",
 "vignette": "Hombre de 24 años con dolor de garganta <span class='hy'>del lado derecho</span> hace 4 días, fiebre, trismo y voz de «papa caliente». La úvula está desviada a la izquierda. ¿Cuál es el diagnóstico?",
 "options": [
  "Mononucleosis infecciosa",
  "Amigdalitis estreptocócica",
  "Epiglotitis aguda",
  "Absceso periamigdalino"
 ],
 "correct": 3,
 "whyCorrect": "Dolor de un solo lado, trismo, voz apagada y desviación de la úvula apuntan a un absceso periamigdalino.",
 "pearl": "Es una infección frecuente en adultos jóvenes.",
 "trap": "Tratarlo como amigdalitis simple sin revisar la úvula.",
 "cita": [
  {
   "donde": "Revue Médicale Suisse 2025, absceso periamigdalino, Resumen",
   "texto": "unilateral swelling with uvular deviation, asymmetric palatal contraction, and trismus"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: suele ser bilateral y sin desviar la úvula.",
  "No: no explica el trismo ni la desviación.",
  "No: no desvía la úvula.",
  "Correcta: reúne los signos típicos."
 ]
},
{
 "id": "orl-c43",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Absceso periamigdalino: signos de extensión",
 "difficulty": "avanzada",
 "src": "rms_periamig25",
 "vignette": "Mujer de 30 años con absceso periamigdalino drenado hace 2 días y antibiótico. Ahora tiene <span class='hy'>fiebre, dolor cervical y dolor torácico</span>. Satura 95%. ¿Qué haces?",
 "options": [
  "Tomografía de cuello y tórax",
  "Cambiar a otro antibiótico oral",
  "Repetir la punción y dar de alta",
  "Amigdalectomía programada"
 ],
 "correct": 0,
 "whyCorrect": "El cuadro sugiere extensión a los espacios profundos del cuello o al mediastino. Hay que reconocerla rápido.",
 "pearl": "La tomografía tiene excelente especificidad y define la extensión.",
 "trap": "Atribuir el dolor torácico al procedimiento.",
 "cita": [
  {
   "donde": "Revue Médicale Suisse 2025, absceso periamigdalino, Resumen",
   "texto": "Complications include infections of the deep neck spaces and mediastinitis, which require prompt recognition due to their severity"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: busca absceso profundo y mediastinitis.",
  "No: retrasa el estudio de una complicación grave.",
  "No: no evalúa la extensión.",
  "No: no resuelve la urgencia actual."
 ]
},
{
 "id": "orl-c44",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Hipoacusia súbita neurosensorial: tomografía en la evaluación inicial",
 "difficulty": "basica",
 "src": "bsh_hsub26",
 "vignette": "Mujer de 48 años con hipoacusia unilateral de <span class='hy'>instalación súbita</span>, otoscopia normal y examen neurológico sin alteraciones. ¿Cuál es el papel de la tomografía de cráneo?",
 "options": [
  "Reservarla para trauma o signos focales",
  "Pedirla antes de iniciar el corticoide",
  "Pedirla con contraste para ver schwannoma",
  "Descartarla aun si aparecen signos focales"
 ],
 "correct": 0,
 "whyCorrect": "En la hipoacusia súbita presumiblemente idiopática no se debe pedir tomografía de cráneo de rutina: aporta poco y añade radiación y costos.",
 "pearl": "Hipoacusia súbita sin signos neurológicos: sin tomografía de rutina.",
 "trap": "Usar la tomografía como tamizaje retrococlear.",
 "cita": [
  {
   "donde": "Guía brasileña de hipoacusia súbita (ABORL/SBO 2026), tomografía",
   "texto": "Clinicians should not routinely obtain computed tomography of the head in the initial evaluation of presumed idiopathic SSNHL"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 3",
   "texto": "CT has limited diagnostic yield in uncomplicated idiopathic SSNHL"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 3",
   "texto": "CT should be reserved for selected scenarios such as head trauma, suspected temporal bone fracture, intracranial infection, congenital malformations, prior otologic surgery, focal neurological deficits, MRI contraindication, or MRI unavailability"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 3, Policy level",
   "texto": "CT should not delay corticosteroid treatment"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 5",
   "texto": "MRI of the internal auditory canals and brain is the preferred method to investigate vestibular schwannoma"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: la tomografía se reserva para casos seleccionados.",
  "No: no debe retrasar el corticoide.",
  "No: el estudio preferido para el schwannoma es la resonancia.",
  "No: los signos focales sí la justifican."
 ]
},
{
 "id": "orl-c45",
 "tipo": "diagnostico",
 "topic": "Otorrinolaringología · Hipoacusia súbita neurosensorial: estudio retrococlear sin resonancia",
 "difficulty": "residencia",
 "src": "bsh_hsub26",
 "vignette": "Paciente con hipoacusia súbita idiopática y <span class='hy'>marcapasos incompatible con resonancia</span>. Pides potenciales evocados auditivos del tronco y salen normales. ¿Qué concluyes?",
 "options": [
  "No excluyen una lesión retrococlear",
  "Hacen muy improbable un schwannoma",
  "No orientan cuando falta la resonancia",
  "Permiten retirar antes el corticoide"
 ],
 "correct": 0,
 "whyCorrect": "La resonancia es el método preferido. Los potenciales se consideran si no está disponible o está contraindicada, pero un resultado normal no excluye del todo una enfermedad retrococlear.",
 "pearl": "Potenciales normales no excluyen un schwannoma.",
 "trap": "Dar por descartado el tumor con potenciales normales.",
 "cita": [
  {
   "donde": "Guía brasileña de hipoacusia súbita (ABORL/SBO 2026), alternativa",
   "texto": "Auditory brainstem response may be considered only when MRI is unavailable or contraindicated, but a negative ABR does not fully exclude retrocochlear disease"
  },
  {
   "donde": "Guía brasileña de hipoacusia súbita (ABORL/SBO 2026), resonancia",
   "texto": "MRI of the internal auditory canals and brain is the preferred method to investigate vestibular schwannoma"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 8",
   "texto": "Clinicians should offer corticosteroid therapy as initial treatment for SSNHL"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: un resultado normal no la excluye del todo.",
  "No: un resultado normal no lo excluye del todo.",
  "No: se consideran cuando la resonancia no está disponible o está contraindicada.",
  "No: el corticoide es el tratamiento inicial y este resultado no lo cambia."
 ]
},
{
 "id": "orl-c46",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Hipoacusia súbita neurosensorial: presentación bilateral",
 "difficulty": "residencia",
 "src": "bsh_hsub26",
 "vignette": "Hombre de 40 años con pérdida auditiva neurosensorial <span class='hy'>bilateral</span> de instalación súbita. ¿Cuál es la conducta ante esta presentación?",
 "options": [
  "Estudiar causas secundarias y valorar remisión urgente",
  "Tratar como idiopática y estudiar si recurre",
  "Dar corticoide y diferir el estudio 3 meses",
  "Pedir tomografía de cráneo antes de decidir si remitir"
 ],
 "correct": 0,
 "whyCorrect": "La hipoacusia súbita bilateral, recurrente o con signos neurológicos es una bandera roja: obliga a buscar causas infecciosas, autoinmunes, vasculares o neurológicas y, cuando corresponda, a remitir con urgencia.",
 "pearl": "Súbita bilateral, recurrente o con signos neurológicos: bandera roja.",
 "trap": "Tratarla como la forma idiopática unilateral.",
 "cita": [
  {
   "donde": "Guía brasileña de hipoacusia súbita (ABORL/SBO 2026), banderas rojas",
   "texto": "Bilateral, recurrent, or neurologically associated sudden hearing loss should be considered clinical red flags"
  },
  {
   "donde": "Guía brasileña de hipoacusia súbita (ABORL/SBO 2026), separación",
   "texto": "Clinicians should distinguish idiopathic unilateral SSNHL from bilateral, recurrent, and neurologically associated presentations"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 2",
   "texto": "These presentations are more likely to be associated with infectious, autoimmune, vascular, neoplastic, or central nervous system disorders and require individualized diagnostic investigation and, when appropriate, urgent multidisciplinary referral"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 2, Benefits",
   "texto": "Appropriate evaluation may reduce delays in the diagnosis of potentially serious conditions"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 5",
   "texto": "MRI of the internal auditory canals and brain is the preferred method to investigate vestibular schwannoma"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: la forma bilateral es una bandera roja.",
  "No: ser bilateral ya obliga a estudiar, sin esperar a que recurra.",
  "No: retrasa el diagnóstico de una causa que puede ser grave.",
  "No: la bandera roja pide un estudio individualizado de la causa, sin condicionar la remisión a una imagen."
 ]
},
{
 "id": "orl-c47",
 "tipo": "conducta",
 "topic": "Otorrinolaringología · Hipoacusia súbita neurosensorial: antivirales y vasodilatadores",
 "difficulty": "basica",
 "src": "bsh_hsub26",
 "vignette": "Paciente con hipoacusia súbita idiopática <span class='hy'>profunda</span> inicia corticoide y pregunta qué se le puede añadir desde el comienzo. No tiene contraindicaciones. ¿Qué puedes considerar?",
 "options": [
  "Oxígeno hiperbárico",
  "Un antiviral oral",
  "Un vasodilatador oral",
  "Aféresis terapéutica"
 ],
 "correct": 0,
 "whyCorrect": "En la pérdida profunda puede considerarse oxígeno hiperbárico junto al corticoide, con evidencia de baja certeza. Antivirales y vasodilatadores no se usan de rutina, y la aféresis no tiene evidencia suficiente para recomendarla de rutina.",
 "pearl": "Idiopática: corticoide sí; antivirales y vasodilatadores no de rutina.",
 "trap": "Sumar fármacos por las teorías viral o vascular.",
 "cita": [
  {
   "donde": "Guía brasileña de hipoacusia súbita (ABORL/SBO 2026), no rutinarios",
   "texto": "Clinicians should not routinely prescribe antivirals, thrombolytics, vasodilators, vasoactive substances, or related agents for idiopathic SSNHL"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 9",
   "texto": "Clinicians may consider hyperbaric oxygen therapy combined with corticosteroids as initial therapy in selected patients with profound SSNHL"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 9",
   "texto": "Its use should be individualized because of low-certainty evidence"
  },
  {
   "donde": "Guía brasileña de hipoacusia súbita (ABORL/SBO 2026), no rutinarios",
   "texto": "despite promising results, current evidence remains insufficient to recommend routine therapeutic apheresis for all patients with ISSNHL"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: puede considerarse junto al corticoide en la pérdida profunda.",
  "No: los antivirales no se prescriben de rutina.",
  "No: los vasodilatadores no se prescriben de rutina.",
  "No: la evidencia es insuficiente para recomendarla de rutina."
 ]
},
{
 "id": "orl-c48",
 "tipo": "datos",
 "topic": "Otorrinolaringología · Hipoacusia súbita neurosensorial: audiometrías de seguimiento",
 "difficulty": "residencia",
 "src": "bsh_hsub26",
 "vignette": "Un paciente completa el tratamiento de una hipoacusia súbita y tiene la audiometría de fin de tratamiento. Contando desde el inicio del cuadro, ¿en qué otros <span class='hy'>momentos</span> debes repetirla?",
 "options": [
  "A las 2 semanas y al mes",
  "A los 2 o 3 meses y a los 6 meses",
  "A los 6 meses y a los 2 años",
  "Al año y a los 3 años"
 ],
 "correct": 1,
 "whyCorrect": "Se recomienda audiometría al terminar el tratamiento, a los 2 a 3 meses y dentro de los 6 meses, para documentar la recuperación y detectar cambios tardíos.",
 "pearl": "Seguimiento: al terminar, a los 2-3 meses y a los 6 meses.",
 "trap": "Dar de alta tras la primera audiometría de control.",
 "cita": [
  {
   "donde": "Guía brasileña de hipoacusia súbita (ABORL/SBO 2026), seguimiento",
   "texto": "Clinicians should obtain follow-up audiometric evaluation after treatment completion, within 2- to 3-months, and within 6-months after SSNHL onset"
  },
  {
   "donde": "ABORL-CCF / SBO, guideline on sudden hearing loss (2026), statement 15",
   "texto": "Follow-up audiometry documents hearing recovery, identifies delayed improvement or deterioration"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: es demasiado pronto y corto.",
  "Correcta: son los momentos recomendados.",
  "No: pierde el control de los 2 a 3 meses.",
  "No: llega tarde para actuar."
 ]
}
],
  "fichas": [],
  "tarjetas": [],
  "revision": "verificada"
});
