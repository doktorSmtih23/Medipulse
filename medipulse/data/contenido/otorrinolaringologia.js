// Otorrinolaringología: contenido incluido en la app · módulo aparte (separado de Cirugía).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los ids cir-c* se conservan (vienen de Cirugía, ver tests/contenido.spec.js: IDS_MOVIDOS); los nuevos usan orl-c01, orl-f01, orl-t01.
MP_CONTENIDO.agregar({
  "especialidad": "Otorrinolaringología",
  "prefijo": "orl",
  "paquete": "otorrinolaringologia",
  "actualizado": "2026-12-20",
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
    },
    {
      "id": "orl-c05",
      "topic": "Otorrinolaringología · Rinosinusitis bacteriana aguda: criterios clínicos de diagnóstico",
      "difficulty": "residencia",
      "src": "idsa_abrs12",
      "vignette": "Mujer de 29 años con un cuadro catarral típico que mejoraba de forma franca hacia el quinto día. En ese momento <span class='hy'>reaparece la fiebre, aparece cefalea y aumenta la secreción nasal, que se vuelve purulenta</span>. ¿Cuál es el patrón clínico que identifica un origen bacteriano según la guía?",
      "options": [
        "Congestión nasal clara y tos leve, sin fiebre, que ya lleva 4 días",
        "Dolor facial y secreción purulenta durante 6 días consecutivos, sin haber mejorado en ningún momento desde el inicio",
        "Empeoramiento (nueva fiebre, cefalea o aumento de la secreción nasal) tras la mejoría franca de una infección viral típica que duró 5 a 6 días",
        "Fiebre de 38 °C durante un solo día, sin otros síntomas acompañantes"
      ],
      "correct": 2,
      "whyCorrect": "La guía reconoce 3 patrones clínicos para distinguir rinosinusitis bacteriana de viral: síntomas persistentes ≥10 días sin mejoría, síntomas graves (fiebre ≥39 °C y secreción purulenta o dolor facial) durante al menos 3 a 4 días consecutivos al inicio, o empeoramiento tras la mejoría de una infección viral típica de 5 a 6 días («doble enfermedad»). Este caso es el tercer patrón.",
      "pearl": "Rinosinusitis bacteriana: «doble enfermedad» (empeora después de mejorar) es uno de los 3 patrones que distinguen origen bacteriano de viral.",
      "trap": "Confundir un catarro viral que aún no cumple 10 días, o una fiebre leve y de un solo día, con rinosinusitis bacteriana.",
      "cita": [
        {
          "donde": "Chow AW, Benninger MS, Brook I, et al. IDSA Clinical Practice Guideline for Acute Bacterial Rhinosinusitis in Children and Adults. Clin Infect Dis. 2012;54(8):e72-e112.",
          "texto": "The following clinical presentations (any of 3) are recommended for identifying patients with acute bacterial vs viral rhinosinusitis"
        },
        {
          "donde": "Chow AW, Benninger MS, Brook I, et al. IDSA Clinical Practice Guideline for Acute Bacterial Rhinosinusitis in Children and Adults. Clin Infect Dis. 2012;54(8):e72-e112.",
          "texto": "Onset with worsening symptoms or signs characterized by the new onset of fever, headache, or increase in nasal discharge following a typical viral upper respiratory infection (URI) that lasted 5–6 days and were initially improving (“double-sickening”)"
        }
      ],
      "verificado": "2026-12-20",
      "porOpcion": [
        "No: congestión clara y tos leve sin fiebre son rasgos típicamente virales, no bacterianos.",
        "No: la persistencia debe durar al menos 10 días sin mejoría; a los 6 días aún no se cumple ese criterio.",
        "Correcta: el empeoramiento tras la mejoría de un catarro de 5 a 6 días («doble enfermedad») es uno de los 3 patrones que identifican origen bacteriano.",
        "No: la fiebre alta debe durar al menos 3 a 4 días consecutivos, no solo un día."
      ]
    },
    {
      "id": "orl-c06",
      "topic": "Otorrinolaringología · Rinosinusitis bacteriana aguda: antibiótico empírico inicial y duración en el adulto",
      "difficulty": "dificil",
      "src": "idsa_abrs12",
      "vignette": "Hombre de 40 años cumple los criterios clínicos de rinosinusitis bacteriana aguda. No tiene alergia a la penicilina, no asiste a guardería ni ha estado hospitalizado, no ha tomado antibióticos en el último mes y no es inmunosuprimido. ¿Cuál es el <span class='hy'>antibiótico empírico y la duración</span> recomendados?",
      "options": [
        "Amoxicilina sola, 10 a 14 días",
        "Un macrólido (claritromicina o azitromicina), 5 días",
        "Amoxicilina-clavulanato a «dosis alta», 10 a 14 días",
        "Amoxicilina-clavulanato a dosis estándar, 5 a 7 días"
      ],
      "correct": 3,
      "whyCorrect": "En adultos se recomienda amoxicilina-clavulanato antes que amoxicilina sola, por 5 a 7 días en la rinosinusitis bacteriana no complicada. La dosis alta y la duración de 10 a 14 días se reservan para quienes tienen factores de riesgo de resistencia (zonas de alta prevalencia de neumococo no susceptible, infección grave, guardería, edad <2 o >65 años, hospitalización reciente, antibiótico en el último mes o inmunosupresión) o para niños, factores que este paciente no tiene.",
      "pearl": "Rinosinusitis bacteriana en adulto sin factores de riesgo: amoxicilina-clavulanato a dosis estándar, 5 a 7 días.",
      "trap": "Usar la dosis alta o la duración de 10 a 14 días (reservadas para factores de riesgo de resistencia o para niños) en un adulto que no los tiene.",
      "cita": [
        {
          "donde": "Chow AW, Benninger MS, Brook I, et al. IDSA Clinical Practice Guideline for Acute Bacterial Rhinosinusitis in Children and Adults. Clin Infect Dis. 2012;54(8):e72-e112.",
          "texto": "Amoxicillin-clavulanate rather than amoxicillin alone is recommended as empiric antimicrobial therapy for ABRS in adults (weak, low)."
        },
        {
          "donde": "Chow AW, Benninger MS, Brook I, et al. IDSA Clinical Practice Guideline for Acute Bacterial Rhinosinusitis in Children and Adults. Clin Infect Dis. 2012;54(8):e72-e112.",
          "texto": "The recommended duration of therapy for uncomplicated ABRS in adults is 5–7 days (weak, low-moderate)."
        }
      ],
      "verificado": "2026-12-20",
      "porOpcion": [
        "No: se prefiere amoxicilina-clavulanato sobre amoxicilina sola; además 10 a 14 días es la duración recomendada en niños, no en este adulto.",
        "No: los macrólidos no se recomiendan de rutina por la alta resistencia de S. pneumoniae (cerca del 30 %).",
        "No: la dosis alta y los 10 a 14 días se reservan para factores de riesgo de resistencia que este paciente no tiene.",
        "Correcta: amoxicilina-clavulanato a dosis estándar, 5 a 7 días, en el adulto sin factores de riesgo de resistencia."
      ]
    },
    {
      "id": "orl-c07",
      "topic": "Otorrinolaringología · Faringoamigdalitis: cuándo no buscar estreptococo del grupo A",
      "difficulty": "residencia",
      "src": "idsa_gasfar12",
      "vignette": "Adolescente con dolor de garganta de 2 días, acompañado de <span class='hy'>rinorrea, tos y ronquera</span>. ¿Cuál es la conducta recomendada respecto a buscar estreptococo del grupo A?",
      "options": [
        "Hacer la prueba rápida de antígeno (RADT) y, si es negativa, respaldarla con cultivo de garganta",
        "No está indicado buscar estreptococo del grupo A, porque el cuadro sugiere fuertemente un origen viral",
        "Hacer cultivo de garganta directamente, sin RADT, por ser más sensible",
        "Iniciar penicilina de forma empírica, sin ninguna prueba, por el dolor de garganta"
      ],
      "correct": 1,
      "whyCorrect": "La guía no recomienda de rutina buscar estreptococo del grupo A cuando hay rasgos clínicos y epidemiológicos que sugieren fuertemente un origen viral, como tos, rinorrea, ronquera o úlceras orales; este paciente tiene varios de esos rasgos.",
      "pearl": "Tos, rinorrea, ronquera o úlceras orales con dolor de garganta: cuadro viral, no se busca estreptococo del grupo A de rutina.",
      "trap": "Pedir RADT, cultivo o dar antibiótico empírico cuando el cuadro clínico ya sugiere fuertemente un origen viral.",
      "cita": [
        {
          "donde": "Shulman ST, Bisno AL, Clegg HW, et al. Clinical Practice Guideline for the Diagnosis and Management of Group A Streptococcal Pharyngitis: 2012 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2012;55(10):e86-e102.",
          "texto": "Testing for GAS pharyngitis usually is not recommended for children or adults with acute pharyngitis with clinical and epidemiological features that strongly suggest a viral etiology (eg, cough, rhinorrhea, hoarseness, and oral ulcers; strong, high)."
        }
      ],
      "verificado": "2026-12-20",
      "porOpcion": [
        "No: con rasgos virales francos no está indicado buscar estreptococo del grupo A.",
        "Correcta: la tos, la rinorrea y la ronquera sugieren fuertemente un origen viral; no se recomienda la búsqueda de rutina.",
        "No: igual que la RADT, el cultivo tampoco está indicado cuando el cuadro sugiere fuertemente un origen viral.",
        "No: tratar sin prueba y pese a rasgos virales francos no sigue la recomendación de la guía."
      ]
    },
    {
      "id": "orl-c08",
      "topic": "Otorrinolaringología · Faringoamigdalitis estreptocócica: prueba rápida de antígeno negativa",
      "difficulty": "basica",
      "src": "idsa_gasfar12",
      "vignette": "Niño de 7 años con dolor de garganta, sin tos, rinorrea, ronquera ni úlceras orales. Se le realiza una prueba rápida de antígeno (RADT) para estreptococo del grupo A, que resulta <span class='hy'>negativa</span>. ¿Cuál es el siguiente paso?",
      "options": [
        "No hacer nada más: una RADT negativa descarta la infección, igual que en los adultos",
        "Respaldar la RADT negativa con un cultivo de garganta",
        "Repetir la RADT una segunda vez antes de decidir cualquier otra prueba",
        "Medir anticuerpos antiestreptocócicos para confirmar o descartar el diagnóstico"
      ],
      "correct": 1,
      "whyCorrect": "En niños y adolescentes, una RADT negativa debe respaldarse con un cultivo de garganta, porque su sensibilidad es menor que en adultos. Los anticuerpos antiestreptocócicos no sirven para el diagnóstico agudo porque reflejan una infección pasada, no la actual.",
      "pearl": "RADT negativa en niños y adolescentes: respaldar siempre con cultivo de garganta.",
      "trap": "Dar por descartada la infección con una sola RADT negativa en un niño, o confirmarla con anticuerpos antiestreptocócicos, que miden infección pasada, no actual.",
      "cita": [
        {
          "donde": "Shulman ST, Bisno AL, Clegg HW, et al. Clinical Practice Guideline for the Diagnosis and Management of Group A Streptococcal Pharyngitis: 2012 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2012;55(10):e86-e102.",
          "texto": "In children and adolescents, negative RADT tests should be backed up by a throat culture (strong, high)."
        },
        {
          "donde": "Shulman ST, Bisno AL, Clegg HW, et al. Clinical Practice Guideline for the Diagnosis and Management of Group A Streptococcal Pharyngitis: 2012 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2012;55(10):e86-e102.",
          "texto": "Anti-streptococcal antibody titers are not recommended in the routine diagnosis of acute pharyngitis as they reflect past but not current events"
        }
      ],
      "verificado": "2026-12-20",
      "porOpcion": [
        "No: en niños y adolescentes, una RADT negativa debe respaldarse con cultivo de garganta.",
        "Correcta: la RADT negativa en un niño se respalda con cultivo de garganta.",
        "No: la guía indica respaldar con cultivo, no repetir la misma prueba.",
        "No: los anticuerpos antiestreptocócicos reflejan una infección pasada, no la actual; no sirven para el diagnóstico agudo."
      ]
    }
  ],
  "fichas": [],
  "tarjetas": [],
  "revision": "verificada"
});
