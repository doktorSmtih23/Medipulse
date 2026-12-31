// Anestesiología: contenido incluido en la app · módulo aparte (separado de Cirugía).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los ids cir-c* se conservan (vienen de Cirugía, ver tests/contenido.spec.js: IDS_MOVIDOS); los nuevos usan anes-c01, anes-f01, anes-t01.
MP_CONTENIDO.agregar({
  "especialidad": "Anestesiología",
  "prefijo": "anes",
  "paquete": "anestesiologia",
  "actualizado": "2026-12-31",
  "casos": [
    {
      "id": "cir-c71",
      "tipo": "conducta",
      "topic": "Anestesia · Intubación fallida: regla 3+1",
      "difficulty": "residencia",
      "src": "das25",
      "vignette": "En una inducción de secuencia rápida llevas <span class='hy'>tres intentos fallidos de intubación</span>, cambiando la posición, la hoja y usando bougie. La saturación es 94 % con ventilación con máscara. ¿Qué sigue?",
      "options": [
        "Un cuarto intento tuyo con otra hoja de laringoscopio",
        "Seguir intentando mientras la saturación se mantenga",
        "Un último intento solo de un colega más experto; si falla, plan B",
        "Despertar al paciente sin más medidas y suspender el caso"
      ],
      "correct": 2,
      "whyCorrect": "DAS 2025 mantiene el principio 3+1: máximo tres intentos de intubación y un cuarto y último solo por un colega más experto, cada uno con un cambio que aumente la probabilidad de éxito. Si falla, se declara la intubación fallida y se pasa al plan B: oxigenar con un dispositivo supraglótico.",
      "pearl": "Algoritmo DAS: plan A intubación, B dispositivo supraglótico, C máscara facial, D vía aérea quirúrgica de urgencia (eFONA).",
      "trap": "Seguir intentando porque la saturación es aceptable, sin respetar el límite de intentos.",
      "cita": [
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan A",
          "texto": "These guidelines maintain the principle of 3+1 attempts: a maximum of three attempts at intubation, with a fourth and final attempt only being undertaken by a more experienced colleague. Each subsequent attempt should involve a change to increase the likelihood of success."
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan B",
          "texto": "The principle of Plan B is that ongoing oxygenation should be maintained using a SAD as the initial plan for tracheal intu- bation has failed"
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Resumen",
          "texto": "The recommendations maintain the concept of a linear algorithm from tracheal intubation (Plan A), to supraglottic airway device ventilation (Plan B), to facemask ventilation (Plan C), and to emergency front-of-neck airway (Plan D)."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: el cuarto y último intento lo hace solo un colega más experto, no el mismo operador.",
        "No: los intentos se limitan a tres más uno, aunque la saturación se mantenga.",
        "Correcta: regla 3+1; si el último intento falla, plan B con dispositivo supraglótico.",
        "No: tras fallar la intubación, la prioridad es mantener la oxigenación con el plan B."
      ]
    },
    {
      "id": "cir-c72",
      "tipo": "conducta",
      "topic": "Anestesia · Plan B: dispositivo supraglótico",
      "difficulty": "residencia",
      "src": "das25",
      "vignette": "Se declaró la intubación fallida en un adulto y vas a pasar al <span class='hy'>plan B</span>. Tienes disponibles dispositivos supraglóticos de primera y de segunda generación. ¿Cuál usas y cuántos intentos haces?",
      "options": [
        "Segunda generación, con un máximo de tres intentos de inserción",
        "Primera generación, porque se inserta más rápido, con un máximo de tres intentos",
        "Cualquiera de los dos, hasta lograr intubar a través de él",
        "Segunda generación, pero solo un intento antes de la cricotiroidotomía"
      ],
      "correct": 0,
      "whyCorrect": "Los supraglóticos de segunda generación están diseñados para reducir el riesgo de aspiración y deben usarse antes que los de primera generación. Los intentos de inserción se limitan a tres; si no se logra oxigenar, se declara la ventilación supraglótica fallida y se pasa al plan C.",
      "pearl": "Con oxigenación efectiva por el supraglótico: «para, piensa y comunica».",
      "trap": "Usar un supraglótico de primera generación o insistir sin límite de intentos.",
      "cita": [
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan B",
          "texto": "It is clear that second-generation SADs should be used ahead of first-generation devices."
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan B · puntos clave",
          "texto": "The number of supraglottic airway device insertion at- tempts should be limited to a maximum of three."
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan B · puntos clave",
          "texto": "Once effective oxygenation is established with a supra- glottic airway device, stop, think and communicate."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "Correcta: supraglótico de segunda generación, con un máximo de tres intentos de inserción.",
        "No: la segunda generación sella mejor, protege contra la aspiración y permite ventilar a mayor presión.",
        "No: no da igual; los de segunda generación reducen el riesgo de aspiración y van primero.",
        "No: se permiten hasta tres intentos con el supraglótico antes de declararlo fallido."
      ]
    },
    {
      "id": "cir-c73",
      "tipo": "conducta",
      "topic": "Anestesia · No intubo, no oxigeno (CICO)",
      "difficulty": "dificil",
      "src": "das25",
      "vignette": "Paciente con laringoscopia <span class='hy'>Cormack IV</span>: fallaron la intubación y el dispositivo supraglótico, y ahora tampoco logras ventilar con máscara facial. La <span class='hy'>saturación cae a 70 %</span>. ¿Qué haces?",
      "options": [
        "Dar sugammadex y esperar que respire de forma espontánea",
        "Otro intento de intubación con videolaringoscopio",
        "Declarar CICO y hacer vía aérea quirúrgica con bisturí",
        "Puncionar la membrana cricotiroidea con un catéter fino"
      ],
      "correct": 2,
      "whyCorrect": "Si la ventilación con máscara falla después del plan B, se declara un escenario CICO («no puedo intubar, no puedo oxigenar»), se reparten los roles y se pasa de inmediato al plan D: vía aérea quirúrgica de urgencia (eFONA). Las guías favorecen la técnica con bisturí sobre la de cánula.",
      "pearl": "Equipo de eFONA: bisturí con hoja número 10, bougie y tubo endotraqueal 6.0.",
      "trap": "Revertir con sugammadex o insistir con la intubación: no es una estrategia confiable en el CICO.",
      "cita": [
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan C",
          "texto": "If facemask ventilation is unsuccessful, declare a CICO scenario, allocate roles to team members, and immediately proceed to Plan D to perform an eFONA."
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan A · reversión del bloqueo",
          "texto": "Although there are cases in which sugammadex was used to antagonise neuromuscular block during ‘cannot intubate, cannot oxygenate’ (CICO) scenarios, 100 this is not a reliable strategy in failed tracheal intubation."
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan D · introducción",
          "texto": "They also encouraged a significant change in emergency front-of-neck airway (eFONA) techniques from cannula to scalpel ap- proaches."
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan D · equipo",
          "texto": "The required equipment for eFONA are: a scalpel with a number 10 blade, a bougie, and a size 6.0 tracheal tube."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: revertir con sugammadex no es una estrategia confiable en un CICO.",
        "No: fallaron los planes A, B y C; lo que sigue de inmediato es el plan D.",
        "Correcta: se declara CICO y se hace la vía aérea quirúrgica de urgencia con técnica de bisturí.",
        "No: las guías cambiaron de las técnicas con cánula a las de bisturí."
      ]
    },
    {
      "id": "cir-c74",
      "tipo": "conducta",
      "topic": "Anestesia · Videolaringoscopio de primera línea",
      "difficulty": "basica",
      "src": "das25",
      "vignette": "Vas a intubar a un adulto en cirugía programada y en tu quirófano tienes laringoscopio directo y <span class='hy'>videolaringoscopio</span>. ¿Cuál usas de entrada según DAS 2025?",
      "options": [
        "El directo, y el video solo si falla el primer intento",
        "El videolaringoscopio siempre que sea posible",
        "El directo, porque el video aumenta la intubación esofágica",
        "Cualquiera: no cambian el éxito del primer intento"
      ],
      "correct": 1,
      "whyCorrect": "DAS 2025 recomienda usar el videolaringoscopio de primera línea siempre que sea posible: aumenta el éxito del primer intento, reduce la hipoxemia y el riesgo de intubación esofágica frente al laringoscopio directo.",
      "pearl": "Con hoja de videolaringoscopio hiperangulada se usa estilete, bougie o fibrobroncoscopio.",
      "trap": "Reservar el videolaringoscopio para cuando ya falló la laringoscopia directa.",
      "cita": [
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan A · videolaringoscopia",
          "texto": "A videolaryngoscope should be used for tracheal intubation whenever possible."
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan A · videolaringoscopia",
          "texto": "There are a variety of videolaryngoscopes available and evidence suggests they are effective at increasing first-attempt success, reducing hypo- xaemia, and reducing the risk of oesophageal intubation compared with direct laryngoscopes."
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan A · puntos clave",
          "texto": "A stylet, bougie, or flexible bronchoscope should be used with a hyperangulated videolaryngoscope blade."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: DAS 2025 lo recomienda de primera línea, no como rescate.",
        "Correcta: videolaringoscopio de primera línea siempre que sea posible.",
        "No: al contrario, reduce el riesgo de intubación esofágica frente al directo.",
        "No: el videolaringoscopio aumenta el éxito del primer intento."
      ]
    },
    {
      "id": "cir-c75",
      "tipo": "conducta",
      "topic": "Anestesia · Presión cricoidea en la laringoscopia difícil",
      "difficulty": "dificil",
      "src": "das25",
      "vignette": "En una secuencia rápida tu asistente aplica <span class='hy'>presión cricoidea</span>. En la laringoscopia no ves la glotis y el primer intento falla. ¿Qué haces con la presión cricoidea?",
      "options": [
        "Aumentarla para proteger mejor contra la aspiración",
        "Mantenerla igual hasta que el tubo esté en la tráquea",
        "Retirarla, porque hay dificultad con la laringoscopia",
        "Retirarla solo si el paciente vomita activamente"
      ],
      "correct": 2,
      "whyCorrect": "La presión cricoidea busca reducir la aspiración, pero puede empeorar la visión laringoscópica. DAS 2025 indica retirarla si hay dificultad con la laringoscopia o la intubación, si se inserta un supraglótico en el plan B o si hay vómito activo.",
      "pearl": "Entre los cambios para el siguiente intento: posición, hoja, introductor, manipulación laríngea externa, retirar la presión cricoidea y optimizar el bloqueo neuromuscular.",
      "trap": "Mantener o aumentar la presión cricoidea cuando la laringoscopia es difícil.",
      "cita": [
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Presión cricoidea",
          "texto": "If inserting a SAD in Plan B, or dif- ficulty with laryngoscopy or tracheal intubation is encountered, or active vomiting occurs, cricoid force should be removed."
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Presión cricoidea",
          "texto": "In particular, there are concerns that cricoid force might worsen the view at laryngoscopy, reduce successful tracheal intubation, 181 reduce lower oesophageal sphincter tone, 182 and might not reduce the risk of pulmonary aspiration."
        },
        {
          "donde": "Difficult Airway Society 2025 guidelines, Br J Anaesth 2026;136(1):283-307, Plan A · cambios entre intentos",
          "texto": "Optimise head and neck position; optimise blade size and type; consider adjuncts; optimise tube size and type; external laryngeal manipulation; remove cricoid force; optimise neuromuscular block; change operator; suction; and optimise ergonomics"
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: puede empeorar la visión laringoscópica; con dificultad se retira.",
        "No: con dificultad en la laringoscopia o la intubación se retira, no se mantiene.",
        "Correcta: con dificultad en la laringoscopia o la intubación, la presión cricoidea se retira.",
        "No: el vómito activo es una indicación, pero no la única: la dificultad en la laringoscopia también lo es."
      ]
    },
    {
      "id": "cir-c83",
      "tipo": "conducta",
      "topic": "Anestesia · Secuencia de intubación rápida: pasos clásicos",
      "difficulty": "residencia",
      "src": "udea_sri_intox",
      "vignette": "Paciente con indicación de aseguramiento de la vía aérea en urgencias, sin criterios de vía aérea difícil ni de intubación emergente (CRASH). <span class='hy'>Antes de la parálisis e inducción</span>, ¿qué paso de la secuencia de intubación rápida corresponde realizar primero?",
      "options": [
        "Preparación, seguida de la pre-oxigenación",
        "Posicionamiento del tubo en la tráquea, antes de pre-oxigenar",
        "Cuidados posintubación, para anticipar complicaciones",
        "Parálisis e inducción, sin pasos previos"
      ],
      "correct": 0,
      "whyCorrect": "Clásicamente se describen siete pasos para la secuencia de intubación rápida: preparación, pre-oxigenación, optimización previa a la intubación, parálisis e inducción, protección y posicionamiento, posicionamiento del tubo en la tráquea y cuidados posintubación; la preparación es el primer paso, antes de la pre-oxigenación.",
      "pearl": "Siete pasos clásicos de la SRI: preparación, pre-oxigenación, optimización, parálisis e inducción, protección y posicionamiento, paso del tubo, cuidados posintubación.",
      "trap": "Iniciar la parálisis e inducción sin haber completado la preparación y la pre-oxigenación previas.",
      "cita": [
        {
          "donde": "Secuencia de intubación rápida en el paciente intoxicado, Curso de actualización en Medicina de Urgencias (UdeA)",
          "texto": "Clásicamente, se han descrito siete pasos para llevar a cabo con éxito la intubación en la secuencia rápida: Preparación. Pre-oxigenación. Optimización previa a la intubación. Parálisis e inducción. Protección y posicionamiento. Posicionamiento del tubo en la tráquea. Cuidados pos-intubación."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: la preparación es el primer paso de la secuencia de intubación rápida, antes de la pre-oxigenación.",
        "No: el posicionamiento del tubo en la tráquea es uno de los últimos pasos, después de la parálisis e inducción.",
        "No: los cuidados posintubación son el último paso de la secuencia, no el primero.",
        "No: la parálisis e inducción se realiza después de la preparación y la pre-oxigenación, no sin pasos previos."
      ]
    },
    {
      "id": "cir-c84",
      "tipo": "conducta",
      "topic": "Anestesia · Secuencia de intubación rápida: elección de inductor en el paciente hipotenso",
      "difficulty": "residencia",
      "src": "lacy_viaaerea26",
      "vignette": "Paciente con shock hipovolémico e hipotensión que requiere secuencia de intubación rápida. El residente propone usar propofol como inductor porque es el que más se usa en el servicio. <span class='hy'>¿Cuál es la conducta correcta respecto al inductor en este paciente?</span>",
      "options": [
        "Usar propofol, ya que es el inductor más usado en la mayoría de las secuencias de intubación",
        "Usar midazolam como coinductor junto con fentanilo, para disminuir la dosis del inductor principal",
        "Usar fentanilo como inductor único, por su perfil hemodinámico más seguro",
        "Evitar propofol, midazolam y fentanilo como inductor o coinductor; preferir etomidato o ketamina"
      ],
      "correct": 3,
      "whyCorrect": "El Colegio Americano de Médicos de Urgencias recomienda evitar el uso de propofol, midazolam y fentanilo como agente inductor o coinductor en el paciente con hipotensión periintubación, dada su asociación con hipotensión; en el paciente crítico, los inductores más usados son el etomidato y la ketamina.",
      "pearl": "Paciente hipotenso periintubación: evitar propofol, midazolam y fentanilo como inductor o coinductor; preferir etomidato o ketamina.",
      "trap": "Usar propofol como inductor por ser el más usado en el servicio, sin considerar la inestabilidad hemodinámica del paciente.",
      "cita": [
        {
          "donde": "Emergency medicine updates: The physiologically difficult airway",
          "texto": "The American College of Emergency Physicians (ACEP) recommend against the use of propofol, midazolam, and fentanyl as an induction or coinduction agent in this population given the association with hypotension in the peri-intubation setting."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: en el paciente hipotenso se recomienda evitar el propofol como inductor, independientemente de su uso frecuente en otros contextos.",
        "No: el midazolam como coinductor también se recomienda evitar en este contexto, por su asociación con hipotensión.",
        "No: el fentanilo como inductor también se asocia a mayor riesgo de hipotensión periintubación y se recomienda evitar.",
        "Correcta: se recomienda evitar propofol, midazolam y fentanilo como inductor o coinductor en el paciente hipotenso; etomidato o ketamina son preferibles."
      ]
    },
    {
      "id": "cir-c85",
      "tipo": "datos",
      "topic": "Anestesia · Secuencia de intubación rápida: dosis de bloqueadores neuromusculares",
      "difficulty": "residencia",
      "src": "engstrom_rsi23",
      "vignette": "Paciente de 70 kg en quien se decide usar succinilcolina para la parálisis en la secuencia de intubación rápida. <span class='hy'>¿Qué dosis intravenosa corresponde</span>?",
      "options": [
        "0.5 mg/kg IV, calculada con el peso corporal ajustado",
        "1.5 mg/kg IV, calculada con el peso corporal total",
        "1.5 mg/kg IV, calculada con el peso corporal ideal",
        "3 mg/kg IV, calculada con el peso corporal total"
      ],
      "correct": 1,
      "whyCorrect": "La succinilcolina se dosifica a 1.5 mg/kg IV, calculada con el peso corporal total (TBW); esto la diferencia del rocuronio, que se dosifica con el peso corporal ideal.",
      "pearl": "Succinilcolina: 1.5 mg/kg IV con peso corporal total. Rocuronio: 1-1.2 mg/kg IV con peso corporal ideal.",
      "trap": "Calcular la dosis de succinilcolina con el peso corporal ideal o ajustado, en vez del peso corporal total.",
      "cita": [
        {
          "donde": "Pharmacotherapy optimization for rapid sequence intubation in the emergency department, Tabla 1",
          "texto": "Succinylcholine ... Depolarizing neuromuscular junction blockade ... 1.5 mg/kg IV, use TBW ... 30–45 s"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: ni la dosis ni la forma de calcular el peso corresponden a la succinilcolina.",
        "Correcta: la succinilcolina se dosifica a 1.5 mg/kg IV, calculada con el peso corporal total.",
        "No: aunque la dosis de 1.5 mg/kg es correcta, la succinilcolina se calcula con el peso corporal total, no con el peso ideal (ese es el caso del rocuronio).",
        "No: 3 mg/kg IV no corresponde a la dosis recomendada de succinilcolina para la secuencia de intubación rápida."
      ]
    },
    {
      "id": "cir-c86",
      "tipo": "conducta",
      "topic": "Anestesia · Secuencia de intubación rápida: elección de inductor en broncoespasmo",
      "difficulty": "residencia",
      "src": "engstrom_rsi23",
      "vignette": "Paciente con crisis asmática grave que requiere secuencia de intubación rápida por falla respiratoria. <span class='hy'>¿Qué inductor ofrece un beneficio adicional en este contexto</span>?",
      "options": [
        "Propofol, por su efecto broncodilatador directo sobre el músculo liso bronquial",
        "Ketamina, porque estimula la liberación de catecolaminas y produce broncodilatación",
        "Midazolam, por su efecto ansiolítico que reduce el broncoespasmo reactivo",
        "Fentanilo, por su efecto analgésico que disminuye el estímulo broncoconstrictor reflejo"
      ],
      "correct": 1,
      "whyCorrect": "La ketamina puede ser particularmente beneficiosa en pacientes que requieren intubación por enfermedad reactiva de la vía aérea, ya que estimula la liberación de catecolaminas, lo que produce un agonismo beta-2 indirecto con efecto broncodilatador.",
      "pearl": "Ketamina en broncoespasmo/enfermedad reactiva de la vía aérea: estimula catecolaminas → agonismo beta-2 indirecto → broncodilatación.",
      "trap": "Atribuir un efecto broncodilatador directo a otros inductores (propofol, midazolam, fentanilo) que no tienen ese mecanismo descrito.",
      "cita": [
        {
          "donde": "Pharmacotherapy optimization for rapid sequence intubation in the emergency department",
          "texto": "Ketamine may be particularly beneficial in patients requiring intubation due to reactive airway disease, as it stimulates catecholamine release resulting in indirect beta-2 agonism to produce bronchodilatory effects."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el propofol no tiene descrito un efecto broncodilatador directo como el de la ketamina.",
        "Correcta: la ketamina estimula la liberación de catecolaminas, con agonismo beta-2 indirecto y efecto broncodilatador, útil en la enfermedad reactiva de la vía aérea.",
        "No: el efecto ansiolítico del midazolam no corresponde al mecanismo broncodilatador descrito para la ketamina.",
        "No: el efecto analgésico del fentanilo no corresponde al mecanismo broncodilatador descrito para la ketamina."
      ]
    },
    {
      "id": "cir-c87",
      "tipo": "conducta",
      "topic": "Anestesia · Secuencia de intubación rápida: manejo de la hipotensión periintubación",
      "difficulty": "residencia",
      "src": "lacy_viaaerea26",
      "vignette": "Durante una secuencia de intubación rápida, el paciente presenta un episodio inesperado de hipotensión. <span class='hy'>¿Qué se sabe sobre el uso de vasopresores en dosis en bolo (push-dose) en este contexto?</span>",
      "options": [
        "Están contraindicados durante la secuencia de intubación rápida por el riesgo de arritmias, incluso en el episodio agudo",
        "Han demostrado reducir la mortalidad periintubación en estudios aleatorizados",
        "Deben iniciarse de forma rutinaria antes de la inducción en todo paciente, sin excepción",
        "Son seguros y efectivos para el episodio agudo, sin beneficio protector constante sobre el colapso periintubación"
      ],
      "correct": 3,
      "whyCorrect": "La administración de vasopresores en dosis en bolo (push-dose) durante episodios inesperados de hipotensión se ha encontrado segura y efectiva; sin embargo, su efecto protector sobre el colapso cardiovascular periintubación no se demostró en un estudio retrospectivo multicéntrico ni en un metaanálisis de 24 ensayos clínicos.",
      "pearl": "Vasopresores push-dose: seguros y efectivos para el episodio agudo de hipotensión, pero sin beneficio protector constante demostrado sobre el colapso cardiovascular periintubación.",
      "trap": "Asumir que el uso rutinario o profiláctico de vasopresores previene el colapso cardiovascular periintubación, dado un beneficio no demostrado de forma consistente.",
      "cita": [
        {
          "donde": "Emergency medicine updates: The physiologically difficult airway",
          "texto": "While the administration of push-dose pressors during unexpected periods of hypotension has been found to be safe and effective, their protective effect on peri-intubation cardiovascular collapse was not demonstrated in a multicenter retrospective study and a 2025 meta-analysis of 24 RCTs."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: los vasopresores en dosis en bolo no están contraindicados durante la secuencia de intubación rápida; se han encontrado seguros para el episodio agudo.",
        "No: su efecto protector sobre el colapso cardiovascular periintubación no se ha demostrado de forma consistente en los estudios disponibles.",
        "No: la iniciación rutinaria de vasopresores antes de la inducción no ha mostrado un beneficio claro y no se recomienda para todo paciente sin selección.",
        "Correcta: son seguros y efectivos para el episodio agudo de hipotensión, pero su efecto protector sobre el colapso cardiovascular periintubación no se ha demostrado de forma consistente."
      ]
    },
    {
      "id": "cir-c88",
      "tipo": "conducta",
      "topic": "Anestesia · Secuencia de intubación rápida: succinilcolina en el paciente quemado",
      "difficulty": "residencia",
      "src": "engstrom_rsi23",
      "vignette": "Paciente con quemadura de segundo grado ocurrida hace 10 horas que requiere secuencia de intubación rápida. El residente propone evitar la succinilcolina, asumiendo que está contraindicada en todo paciente quemado. <span class='hy'>¿Cuál es la conducta correcta respecto al uso de succinilcolina en este paciente?</span>",
      "options": [
        "Usarla, ya que es segura en la mayoría de los pacientes quemados o con lesión por aplastamiento durante las primeras 24 horas",
        "Evitarla, porque está contraindicada desde el momento de cualquier quemadura, sin importar el tiempo transcurrido ni la extensión",
        "Evitarla, pero solo si la quemadura compromete más del 40% de la superficie corporal",
        "Evitarla, pero solo si la quemadura es de tercer o cuarto grado y afecta más del 20% de la superficie"
      ],
      "correct": 0,
      "whyCorrect": "La succinilcolina es segura de usar durante las primeras 24 horas después de la lesión en la mayoría de los pacientes con quemadura o lesión por aplastamiento; debe evitarse después de ese punto, o antes si se requiere una extracción prolongada, por el riesgo de hiperpotasemia asociado a la regulación al alza de receptores de acetilcolina.",
      "pearl": "Succinilcolina en quemados/aplastamiento: segura las primeras 24 horas; se evita después de ese punto (o antes, si la extracción es prolongada).",
      "trap": "Asumir que toda quemadura contraindica la succinilcolina desde el inicio, sin considerar la ventana de las primeras 24 horas.",
      "cita": [
        {
          "donde": "Pharmacotherapy optimization for rapid sequence intubation in the emergency department",
          "texto": "Succinylcholine is safe to use for the first 24 h after the injury in most burn or crush injury patients, but should be avoided in situations where prolonged extrication is required."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: la succinilcolina es segura en la mayoría de los pacientes quemados o con lesión por aplastamiento durante las primeras 24 horas tras la lesión.",
        "No: la contraindicación no aplica desde el momento de la quemadura; la succinilcolina es segura durante las primeras 24 horas.",
        "No: la ventana de seguridad de la succinilcolina en el paciente quemado se define por el tiempo transcurrido (24 horas), no por el porcentaje de superficie corporal afectada.",
        "No: la ventana de seguridad se define por el tiempo transcurrido desde la lesión, no por el grado de la quemadura."
      ]
    },
    {
      "id": "anes-c01",
      "tipo": "diagnostico",
      "topic": "Anestesia · Hipertermia maligna: espasmo de masetero tras succinilcolina",
      "difficulty": "residencia",
      "src": "aoa_mh20",
      "vignette": "Durante la inducción con succinilcolina en un paciente sin antecedentes conocidos de enfermedad muscular, notas <span class='hy'>rigidez mandibular intensa y prolongada</span> que dificulta la laringoscopia. ¿Qué significa este hallazgo?",
      "options": [
        "Es una respuesta esperada a la succinilcolina en cualquier paciente y no amerita vigilancia adicional",
        "Puede ser un signo temprano de susceptibilidad a hipertermia maligna, con riesgo de rabdomiólisis asociado",
        "Indica anestesia insuficiente y se resuelve profundizando la anestesia, sin otra medida",
        "Es un hallazgo exclusivo de pacientes pediátricos, sin relevancia en la población adulta"
      ],
      "correct": 1,
      "whyCorrect": "En el paciente susceptible a hipertermia maligna, la rigidez de los músculos de la mandíbula puede estar exagerada en grado e intensidad (espasmo de masetero) y también puede aparecer rigidez en otros grupos musculares; la succinilcolina además produce rabdomiólisis en este tipo de paciente, por lo que este hallazgo obliga a vigilancia estrecha, no a continuar sin más.",
      "pearl": "Espasmo de masetero prolongado tras succinilcolina: posible signo temprano de susceptibilidad a hipertermia maligna, con riesgo de rabdomiólisis.",
      "trap": "Atribuir la rigidez mandibular solo a anestesia insuficiente o considerarla una respuesta normal a la succinilcolina, sin pensar en hipertermia maligna.",
      "cita": [
        {
          "donde": "Malignant hyperthermia 2020: Guideline from the Association of Anaesthetists, Anaesthesia 2021;76(5):655-664",
          "texto": "In the MH-susceptible patient, jaw muscle rigidity may be exaggerated in terms of the degree of increased muscle tone and its duration (masseter muscle spasm) and rigidity may also be apparent in other muscle groups, notably the limbs. Suxamethonium also produces rhabdomyolysis in the MH-susceptible patient."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: en el paciente susceptible, la succinilcolina puede producir una rigidez mandibular exagerada, no una respuesta esperada e irrelevante.",
        "Correcta: el espasmo de masetero puede ser un signo temprano de susceptibilidad a hipertermia maligna, con riesgo de rabdomiólisis.",
        "No: profundizar la anestesia no es la conducta descrita ante este hallazgo; lo que corresponde es la vigilancia por hipertermia maligna.",
        "No: el espasmo de masetero como signo de susceptibilidad a hipertermia maligna también es relevante en adultos."
      ],
      "estado": "pendiente"
    },
    {
      "id": "anes-c02",
      "tipo": "conducta",
      "topic": "Anestesia · Hipertermia maligna: las tres medidas iniciales simultáneas",
      "difficulty": "residencia",
      "src": "aoa_mh20",
      "vignette": "Se confirma una reacción de hipertermia maligna durante una cirugía. <span class='hy'>¿Qué medidas se deben iniciar de inmediato y de forma simultánea</span>?",
      "options": [
        "Suspender el agente desencadenante únicamente; el dantroleno y el enfriamiento se consideran después, según la evolución",
        "Iniciar primero el enfriamiento corporal activo, reservando el dantroleno para cuando el enfriamiento por sí solo falle",
        "Eliminar el agente desencadenante, administrar dantroleno intravenoso e iniciar enfriamiento corporal activo, las tres a la vez",
        "Administrar dantroleno intravenoso únicamente, sin suspender el agente desencadenante ni iniciar enfriamiento"
      ],
      "correct": 2,
      "whyCorrect": "Los tres enfoques para revertir el proceso de hipertermia maligna deben aplicarse juntos: eliminar el agente desencadenante, dar dantroleno intravenoso e iniciar enfriamiento corporal activo; no es una secuencia escalonada en la que una medida espera a que fallen las otras.",
      "pearl": "Hipertermia maligna: eliminar el desencadenante + dantroleno IV + enfriamiento activo, las tres medidas juntas, no en secuencia.",
      "trap": "Tratar las tres medidas como una escalera en la que una se reserva para cuando fallan las otras, en vez de aplicarlas simultáneamente.",
      "cita": [
        {
          "donde": "Malignant hyperthermia 2020: Guideline from the Association of Anaesthetists, Anaesthesia 2021;76(5):655-664",
          "texto": "three approaches to reversing the malignant hyperthermia process should be applied together: eliminate the trigger agent; give intravenous (i.v.) dantrolene; and start active body cooling."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: el dantroleno y el enfriamiento no se difieren; se inician junto con la suspensión del desencadenante.",
        "No: el dantroleno no se reserva para cuando falle el enfriamiento; ambos se inician a la vez.",
        "Correcta: las tres medidas (eliminar el desencadenante, dantroleno IV, enfriamiento activo) se aplican juntas desde el inicio.",
        "No: el dantroleno solo, sin suspender el desencadenante ni enfriar, no corresponde al manejo inicial recomendado."
      ],
      "estado": "pendiente"
    },
    {
      "id": "anes-c03",
      "tipo": "datos",
      "topic": "Anestesia · Hipertermia maligna: dosis de dantroleno y punto final del tratamiento",
      "difficulty": "residencia",
      "src": "aoa_mh20",
      "vignette": "En el tratamiento de una hipertermia maligna ya se dio la dosis inicial de dantroleno intravenoso y persisten signos de hipermetabolismo. <span class='hy'>¿Cómo se continúa dosificando el dantroleno y cuál es la meta de tratamiento</span>?",
      "options": [
        "Repetir la dosis inicial completa de 2 a 3 mg/kg cada 5 minutos, hasta un máximo acumulado de 10 mg/kg",
        "Dar 1 mg/kg adicional cada 5 minutos hasta ETCO2 menor a 6 kPa y temperatura central menor a 38,5 °C",
        "Suspender el dantroleno tras la dosis inicial y esperar la resolución espontánea del hipermetabolismo",
        "Dar 1 mg/kg adicional cada 15 minutos, guiándose únicamente por la frecuencia cardiaca del paciente"
      ],
      "correct": 1,
      "whyCorrect": "Tras la dosis inicial de dantroleno (2-3 mg/kg), se continúa con 1 mg/kg adicional cada 5 minutos hasta alcanzar las metas de tratamiento: CO2 espirado menor a 6 kPa con ventilación minuto normal y temperatura central menor a 38,5 °C; no se repite la dosis inicial completa ni se suspende antes de alcanzar esas metas.",
      "pearl": "Dantroleno en hipertermia maligna: dosis inicial 2-3 mg/kg, luego 1 mg/kg cada 5 min hasta ETCO2 <6 kPa (con ventilación minuto normal) y temperatura central <38,5 °C.",
      "trap": "Repetir la dosis inicial completa en vez de la dosis de mantenimiento más baja, o guiar la dosificación solo por la frecuencia cardiaca en vez de las metas de CO2 espirado y temperatura.",
      "cita": [
        {
          "donde": "Malignant hyperthermia 2020: Guideline from the Association of Anaesthetists, Anaesthesia 2021;76(5):655-664",
          "texto": "The initial dose of dantrolene is 2–3 mg.kg−1 with a further 1 mg.kg−1 every 5 min until treatment goals are reached. Dantrolene should be given until the ETCO2 is < 6 kPa with normal minute ventilation and the core temperature is < 38.5°C."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: la dosis de mantenimiento es de 1 mg/kg cada 5 minutos, no la dosis inicial completa repetida.",
        "Correcta: 1 mg/kg adicional cada 5 minutos, hasta ETCO2 <6 kPa con ventilación minuto normal y temperatura central <38,5 °C.",
        "No: el dantroleno se continúa dando hasta alcanzar las metas de tratamiento, no se suspende tras la dosis inicial.",
        "No: la dosificación se guía por el CO2 espirado y la temperatura central, no únicamente por la frecuencia cardiaca."
      ],
      "estado": "pendiente"
    },
    {
      "id": "anes-c04",
      "tipo": "conducta",
      "topic": "Anestesia · Hipertermia maligna: manejo de la hiperpotasemia",
      "difficulty": "residencia",
      "src": "aoa_mh20",
      "vignette": "Durante el manejo de una hipertermia maligna se documenta <span class='hy'>hiperpotasemia significativa</span> con cambios electrocardiográficos. ¿Cuál es el tratamiento de primera línea y cuándo se reserva el calcio intravenoso?",
      "options": [
        "Calcio intravenoso como primera línea en toda hiperpotasemia asociada a hipertermia maligna",
        "Furosemida intravenosa como primera línea, sin necesidad de bicarbonato ni de glucosa con insulina",
        "Diálisis de urgencia como primera medida, antes de cualquier tratamiento médico de la hiperpotasemia",
        "Bicarbonato de sodio y/o glucosa con insulina como primera línea; el calcio intravenoso se reserva para situaciones extremas"
      ],
      "correct": 3,
      "whyCorrect": "El tratamiento de la hiperpotasemia en la hipertermia maligna es con bicarbonato de sodio o glucosa (50 ml al 50%) con insulina (10 unidades); el calcio intravenoso solo debe usarse en situaciones extremas, no como primera línea.",
      "pearl": "Hiperpotasemia en hipertermia maligna: bicarbonato y/o glucosa-insulina de primera línea; calcio intravenoso solo en extremis.",
      "trap": "Usar el calcio intravenoso como primera línea, en vez de reservarlo para las situaciones extremas tras el bicarbonato o la glucosa con insulina.",
      "cita": [
        {
          "donde": "Malignant hyperthermia 2020: Guideline from the Association of Anaesthetists, Anaesthesia 2021;76(5):655-664",
          "texto": "Treatment of hyperkalaemia should be with sodium bicarbonate and/or glucose (50 ml 50%) with insulin (10 units). Intravenous calcium 0.1 mmol.kg−1 should only be used in extremis."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: el calcio intravenoso no es la primera línea; se reserva para situaciones extremas.",
        "No: la furosemida no corresponde al tratamiento de primera línea descrito para esta hiperpotasemia.",
        "No: la diálisis de urgencia no es la primera medida; se inicia con bicarbonato o glucosa con insulina.",
        "Correcta: bicarbonato de sodio y/o glucosa con insulina de primera línea; calcio intravenoso solo en extremis."
      ],
      "estado": "pendiente"
    },
{
 "id": "anes-c05",
 "tipo": "conducta",
 "topic": "Anestesia · Ayuno preoperatorio: líquidos claros en el adulto",
 "difficulty": "basica",
 "src": "esaic_ayuno26",
 "vignette": "Mujer de 36 años, sana, programada para colecistectomía a las 10:00. Pregunta <span class='hy'>hasta qué hora puede tomar agua</span>. ¿Qué respondes?",
 "options": [
  "Hasta las 00:00",
  "Hasta las 04:00",
  "Hasta las 08:00",
  "Hasta las 09:45"
 ],
 "correct": 2,
 "whyCorrect": "El adulto sano puede tomar líquidos claros hasta 2 horas antes de la anestesia en cirugía programada.",
 "pearl": "El agua sale del estómago en unos 45 minutos.",
 "trap": "Ordenar «nada por vía oral desde la medianoche».",
 "cita": [
  {
   "donde": "Eur J Anaesthesiol Intensive Care 2026, Preoperative fasting guidelines, sección Anaesthesiological societies",
   "texto": "Adults are permitted to consume clear fluids up to 2 h before anaesthesia"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: prolonga el ayuno sin beneficio.",
  "No: son 6 horas, el tiempo de los sólidos.",
  "Correcta: son 2 horas.",
  "No: no respeta el intervalo recomendado."
 ]
},
{
 "id": "anes-c06",
 "tipo": "datos",
 "topic": "Anestesia · Ayuno preoperatorio: qué es un líquido claro",
 "difficulty": "residencia",
 "src": "esaic_ayuno26",
 "vignette": "Hombre de 40 años que será operado en 3 horas. ¿Cuál de estas bebidas <span class='hy'>cuenta como líquido claro</span>?",
 "options": [
  "Café negro",
  "Leche descremada",
  "Jugo de naranja con pulpa",
  "Gelatina de sabores"
 ],
 "correct": 0,
 "whyCorrect": "Son líquidos claros el agua, el jugo sin pulpa, el té, el café negro y las bebidas con carbohidratos.",
 "pearl": "La leche, la gelatina y los líquidos con partículas se manejan como sólidos.",
 "trap": "Permitir gelatina porque es transparente.",
 "cita": [
  {
   "donde": "Eur J Anaesthesiol Intensive Care 2026, Preoperative fasting guidelines, sección Historical perspective",
   "texto": "Clear liquids are defined as water, pulp-free juices, black tea, black coffee, and carbohydrate-rich beverages"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es un líquido claro.",
  "No: la leche se maneja como sólido.",
  "No: la pulpa lo excluye.",
  "No: la gelatina se maneja como sólido."
 ]
},
{
 "id": "anes-c07",
 "tipo": "diagnostico",
 "topic": "Anestesia · Ayuno preoperatorio: riesgo del ayuno prolongado",
 "difficulty": "dificil",
 "src": "esaic_ayuno26",
 "vignette": "Lactante de 7 meses programado para herniorrafia. La cirugía se retrasó y <span class='hy'>lleva 13 horas sin recibir nada</span>. Está irritable y sudoroso. ¿Qué buscas primero?",
 "options": [
  "Hiperkalemia",
  "Hipercalcemia",
  "Hiperglucemia",
  "Hipoglucemia"
 ],
 "correct": 3,
 "whyCorrect": "El lactante tiene poca reserva de glucógeno y gluconeogénesis inmadura. El ayuno prolongado puede causar hipoglucemia y deshidratación.",
 "pearl": "La duración real del ayuno suele superar la recomendada.",
 "trap": "Creer que un ayuno más largo es más seguro.",
 "cita": [
  {
   "donde": "Eur J Anaesthesiol Intensive Care 2026, Preoperative fasting guidelines, sección Consequences of non-adherence",
   "texto": "They are at higher risk of dehydration and hypoglycaemia due to their limited glycogen stores"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no es la alteración esperada.",
  "No: no es la alteración esperada.",
  "No: lo esperado es lo contrario.",
  "Correcta: es el riesgo principal."
 ]
},
{
 "id": "anes-c08",
 "tipo": "conducta",
 "topic": "Anestesia · Ayuno preoperatorio: chicle antes de la cirugía",
 "difficulty": "dificil",
 "src": "esaic_ayuno26",
 "vignette": "Mujer de 29 años, sana, con ayuno completo para una cirugía programada. En la sala de espera la encuentras <span class='hy'>mascando chicle</span>. ¿Qué haces?",
 "options": [
  "Aplazar la cirugía 6 horas",
  "Retirar el chicle y seguir",
  "Cancelar la cirugía",
  "Pasar una sonda nasogástrica"
 ],
 "correct": 1,
 "whyCorrect": "El chicle no aumenta el volumen gástrico de forma relevante ni el riesgo de aspiración. Se retira antes de la inducción para no obstruir la vía aérea.",
 "pearl": "Las principales sociedades de anestesia coinciden en este punto.",
 "trap": "Cancelar por tratar el chicle como un alimento.",
 "cita": [
  {
   "donde": "Eur J Anaesthesiol Intensive Care 2026, Preoperative fasting guidelines, sección Additional recommendations",
   "texto": "elective surgery should not be delayed or cancelled due to preoperative gum chewing"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el retraso no aporta seguridad.",
  "Correcta: basta con retirarlo.",
  "No: no es motivo de cancelación.",
  "No: es una medida innecesaria."
 ]
},
{
 "id": "anes-c09",
 "tipo": "conducta",
 "topic": "Anestesia · Ayuno preoperatorio: agonista de GLP-1",
 "difficulty": "avanzada",
 "src": "esaic_ayuno26",
 "vignette": "Hombre de 48 años que inició semaglutida hace 3 semanas. <span class='hy'>Cumplió el ayuno, pero tiene náuseas y distensión</span>. La cirugía es programada. La ecografía gástrica muestra contenido sólido. ¿Qué haces?",
 "options": [
  "Inducir como en ayuno completo",
  "Usar máscara laríngea",
  "Aplazar la cirugía",
  "Dar omeprazol e inducir"
 ],
 "correct": 2,
 "whyCorrect": "Estos fármacos retrasan el vaciamiento gástrico, sobre todo al inicio. Con contenido sólido, la cirugía programada se aplaza.",
 "pearl": "Si fuera urgente, se haría inducción de secuencia rápida.",
 "trap": "Confiar solo en las horas de ayuno.",
 "cita": [
  {
   "donde": "Eur J Anaesthesiol Intensive Care 2026, Preoperative fasting guidelines, sección Gastric ultrasound",
   "texto": "When the stomach contains solids or too much fluid, the procedure should be postponed unless it is urgent"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el estómago está lleno.",
  "No: no protege de la aspiración.",
  "Correcta: no hay urgencia que justifique el riesgo.",
  "No: no vacía el estómago."
 ]
},
{
 "id": "anes-c10",
 "tipo": "diagnostico",
 "topic": "Anestesia · Ayuno preoperatorio: ecografía gástrica",
 "difficulty": "avanzada",
 "src": "esaic_ayuno26",
 "vignette": "Mujer de 60 kg con hora de ayuno dudosa. En la ecografía gástrica hay <span class='hy'>líquido claro, con volumen estimado de 150 mL</span>. ¿Cómo interpretas el riesgo de aspiración?",
 "options": [
  "Alto, supera 1,5 mL/kg",
  "Bajo, no supera 3 mL/kg",
  "Bajo, porque es líquido claro",
  "No se puede estimar sin sonda"
 ],
 "correct": 0,
 "whyCorrect": "El volumen es de 2,5 mL/kg. Por encima de 1,5 mL/kg se considera un estómago no ayunado.",
 "pearl": "La medición se hace en el antro, en decúbito lateral derecho.",
 "trap": "Mirar el tipo de contenido y no el volumen.",
 "cita": [
  {
   "donde": "Eur J Anaesthesiol Intensive Care 2026, Preoperative fasting guidelines, sección Gastric ultrasound",
   "texto": "a non-fasting/high risk state (more than 1.5 ml kg −1 )"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: son 2,5 mL/kg.",
  "No: el corte es de 1,5 mL/kg.",
  "No: el volumen también define el riesgo.",
  "No: la ecografía permite estimarlo."
 ]
},
{
 "id": "anes-c11",
 "tipo": "conducta",
 "topic": "Anestesia · Ayuno preoperatorio: fármacos de rutina",
 "difficulty": "dificil",
 "src": "esaic_ayuno26",
 "vignette": "Hombre de 32 años, sano, con ayuno correcto para cirugía de rodilla. Un colega propone <span class='hy'>ranitidina y metoclopramida a todos</span> antes de la anestesia. ¿Qué recomiendas en este paciente?",
 "options": [
  "Dar solo metoclopramida",
  "Dar ambos fármacos",
  "Dar omeprazol en su lugar",
  "No dar profilaxis"
 ],
 "correct": 3,
 "whyCorrect": "No se recomienda la profilaxis en pacientes sin riesgo aumentado de aspiración. Se puede usar cuando el riesgo es alto.",
 "pearl": "El ondansetrón no acelera el vaciamiento gástrico.",
 "trap": "Aplicar a todos una medida para casos de alto riesgo.",
 "cita": [
  {
   "donde": "Eur J Anaesthesiol Intensive Care 2026, Preoperative fasting guidelines, sección Pharmacological considerations",
   "texto": "is not recommended for patients without an increased aspiration risk"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no hay riesgo aumentado.",
  "No: no hay riesgo aumentado.",
  "No: tampoco está indicado.",
  "Correcta: el riesgo es bajo."
 ]
},
{
 "id": "anes-c12",
 "tipo": "datos",
 "topic": "Anestesia · Relajación residual: criterio para extubar",
 "difficulty": "residencia",
 "src": "apm_rnm26",
 "vignette": "Mujer de 48 años que recibió rocuronio para una colecistectomía. La vigilas con <span class='hy'>electromiografía en el nervio cubital</span>. ¿Desde qué relación del tren de cuatro la puedes extubar?",
 "options": [
  "0,6",
  "0,7",
  "0,8",
  "0,9"
 ],
 "correct": 3,
 "whyCorrect": "Una relación menor de 0,9 indica relajación residual. Se confirma el valor justo antes de extubar.",
 "pearl": "Entre 0,7 y 0,9 todavía puede haber obstrucción de la vía aérea, debilidad y visión doble.",
 "trap": "Aceptar 0,7 porque el volumen corriente ya es normal.",
 "cita": [
  {
   "donde": "Anesthesia and Pain Medicine 2026, Preventing residual neuromuscular blockade, sección rNMB definition",
   "texto": "a quantitative TOF ratio < 0.9 after use of a nondepolarizing NMBA is considered indicative of rNMB"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: hay relajación residual clara.",
  "No: aún hay riesgo de obstrucción.",
  "No: sigue por debajo del umbral.",
  "Correcta: es el valor mínimo aceptado."
 ]
},
{
 "id": "anes-c13",
 "tipo": "conducta",
 "topic": "Anestesia · Relajación residual: pruebas clínicas",
 "difficulty": "dificil",
 "src": "apm_rnm26",
 "vignette": "Hombre de 60 años al final de una hemicolectomía con rocuronio. <span class='hy'>Levanta la cabeza 5 segundos</span> y aprieta la mano. No se ha medido el bloqueo. ¿Qué haces antes de extubar?",
 "options": [
  "Extubar por la fuerza recuperada",
  "Medir la relación del tren de cuatro",
  "Repetir la prueba a los 10 minutos",
  "Palpar el tren de cuatro en la cara"
 ],
 "correct": 1,
 "whyCorrect": "Las pruebas clínicas no descartan la relajación residual. Hace falta una medición cuantitativa.",
 "pearl": "La palpación o la vista no detectan bien el desvanecimiento cuando la relación pasa de 0,4.",
 "trap": "Confiar en que el paciente levanta la cabeza.",
 "cita": [
  {
   "donde": "Anesthesia and Pain Medicine 2026, Preventing residual neuromuscular blockade, sección rNMB assessment",
   "texto": "clinical tests should not be used to assess rNMB"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: esa fuerza no descarta relajación residual.",
  "Correcta: es la forma confiable de comprobar la recuperación.",
  "No: repetirla no la hace más confiable.",
  "No: es subjetivo y la cara se recupera antes."
 ]
},
{
 "id": "anes-c14",
 "tipo": "conducta",
 "topic": "Anestesia · Relajación residual: sitio del monitor",
 "difficulty": "avanzada",
 "src": "apm_rnm26",
 "vignette": "Mujer de 55 años en cirugía con los brazos cubiertos. El monitor está en el <span class='hy'>músculo orbicular del ojo</span> y marca una relación de 0,92. Termina la cirugía. ¿Qué haces?",
 "options": [
  "Extubar con ese valor",
  "Pasar el monitor al nervio cubital",
  "Pasar el monitor al músculo superciliar",
  "Extubar si respira sola"
 ],
 "correct": 1,
 "whyCorrect": "Los músculos de la cara se recuperan antes que los respiratorios. Allí se sobrestima la recuperación.",
 "pearl": "El aductor del pulgar se recupera más tarde que el diafragma, por eso es el sitio más confiable.",
 "trap": "Dar por bueno un valor normal medido en la cara.",
 "cita": [
  {
   "donde": "Anesthesia and Pain Medicine 2026, Preventing residual neuromuscular blockade, sección rNMB assessment",
   "texto": "the monitoring site should be changed to the ulnar nerve at the end of surgery"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: en la cara se sobrestima la recuperación.",
  "Correcta: es el sitio más confiable antes de extubar.",
  "No: también se recupera antes.",
  "No: respirar no descarta relajación residual."
 ]
},
{
 "id": "anes-c15",
 "tipo": "conducta",
 "topic": "Anestesia · Relajación residual: bloqueo profundo",
 "difficulty": "avanzada",
 "src": "apm_rnm26",
 "vignette": "Hombre de 70 kg con rocuronio en laparoscopia. Al cerrar, el <span class='hy'>tren de cuatro no tiene respuestas y el conteo postetánico es 2</span>. Función renal normal. ¿Qué dosis de sugammadex aplicas?",
 "options": [
  "1 mg/kg",
  "2 mg/kg",
  "4 mg/kg",
  "16 mg/kg"
 ],
 "correct": 2,
 "whyCorrect": "Es un bloqueo profundo. Se revierte con 4 mg/kg.",
 "pearl": "Con 2 o más respuestas en el tren de cuatro la dosis baja a 2 mg/kg.",
 "trap": "Dar 2 mg/kg a todos sin medir la profundidad.",
 "cita": [
  {
   "donde": "Anesthesia and Pain Medicine 2026, Preventing residual neuromuscular blockade, sección Reversal agents",
   "texto": "recommends sugammadex 4 mg/kg from PTC 1 to TOF count 1, 2 mg/kg from TOF count 2 to TOF ratio < 0.9"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es menos de la dosis mínima recomendada.",
  "No: es la dosis para un bloqueo menos profundo.",
  "Correcta: es la dosis para bloqueo profundo.",
  "No: es para reversión urgente tras intubar."
 ]
},
{
 "id": "anes-c16",
 "tipo": "conducta",
 "topic": "Anestesia · Relajación residual: reversión de emergencia",
 "difficulty": "avanzada",
 "src": "apm_rnm26",
 "vignette": "Mujer de 38 años que recibe <span class='hy'>rocuronio 1,2 mg/kg</span> para intubación rápida. No logras intubarla y decides revertir el bloqueo de inmediato. ¿Qué aplicas?",
 "options": [
  "Neostigmina 50 µg/kg",
  "Sugammadex 2 mg/kg",
  "Sugammadex 4 mg/kg",
  "Sugammadex 16 mg/kg"
 ],
 "correct": 3,
 "whyCorrect": "La reversión urgente tras esa dosis de rocuronio exige 16 mg/kg de sugammadex.",
 "pearl": "El sugammadex solo sirve para relajantes esteroideos como rocuronio.",
 "trap": "Usar la dosis habitual del final de la cirugía.",
 "cita": [
  {
   "donde": "Anesthesia and Pain Medicine 2026, Preventing residual neuromuscular blockade, sección Reversal agents",
   "texto": "16 mg/kg when emergency reversal is required after an intravenous bolus of rocuronium 1.2 mg/kg for intubation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no revierte un bloqueo completo.",
  "No: es la dosis para bloqueo moderado o superficial.",
  "No: es la dosis para bloqueo profundo.",
  "Correcta: es la dosis de emergencia."
 ]
},
{
 "id": "anes-c17",
 "tipo": "conducta",
 "topic": "Anestesia · Relajación residual: cuándo sirve la neostigmina",
 "difficulty": "avanzada",
 "src": "apm_rnm26",
 "vignette": "Hombre de 45 años que recibió rocuronio. No hay sugammadex. El <span class='hy'>tren de cuatro no tiene respuestas</span>. ¿Qué haces?",
 "options": [
  "Dar neostigmina 40 µg/kg ya",
  "Dar neostigmina 70 µg/kg ya",
  "Esperar recuperación parcial y revertir",
  "Extubar y vigilar en recuperación"
 ],
 "correct": 2,
 "whyCorrect": "La neostigmina funciona poco en bloqueo profundo. Se espera a que haya una relación medible del tren de cuatro.",
 "pearl": "Su efecto máximo tarda unos 10 minutos y su mejor momento es una relación de 0,4 a 0,9.",
 "trap": "Subir la dosis de neostigmina para vencer un bloqueo profundo.",
 "cita": [
  {
   "donde": "Anesthesia and Pain Medicine 2026, Preventing residual neuromuscular blockade, sección Reversal agents",
   "texto": "waiting until a TOF ratio is present before administering an anticholinesterase is a practical way to maximize its effect"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: con este bloqueo rinde poco.",
  "No: el exceso puede causar bloqueo despolarizante.",
  "Correcta: así el fármaco sí es eficaz.",
  "No: extubar sin recuperación es peligroso."
 ]
},
{
 "id": "anes-c18",
 "tipo": "conducta",
 "topic": "Anestesia · Relajación residual: relajante no esteroideo",
 "difficulty": "dificil",
 "src": "apm_rnm26",
 "vignette": "Mujer de 66 años que recibió <span class='hy'>cisatracurio</span>. Al final de la cirugía la relación del tren de cuatro es 0,7. ¿Con qué reviertes?",
 "options": [
  "Neostigmina con atropina",
  "Sugammadex 2 mg/kg",
  "Sugammadex 4 mg/kg",
  "Flumazenil con atropina"
 ],
 "correct": 0,
 "whyCorrect": "El sugammadex solo revierte relajantes esteroideos. Para cisatracurio se usa un anticolinesterásico con un anticolinérgico.",
 "pearl": "El anticolinérgico evita la bradicardia y el broncoespasmo.",
 "trap": "Usar sugammadex con cualquier relajante.",
 "cita": [
  {
   "donde": "Anesthesia and Pain Medicine 2026, Preventing residual neuromuscular blockade, sección Reversal agents",
   "texto": "an anticholinesterase can serve as a reversal agent for both types of nondepolarizing NMBAs"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: sirve para relajantes no esteroideos.",
  "No: no revierte el cisatracurio.",
  "No: más dosis tampoco lo revierte.",
  "No: revierte benzodiacepinas."
 ]
},
{
 "id": "anes-c19",
 "tipo": "conducta",
 "topic": "Anestesia · Relajación residual: consejo tras sugammadex",
 "difficulty": "avanzada",
 "src": "apm_rnm26",
 "vignette": "Mujer de 27 años que toma <span class='hy'>anticonceptivos orales</span>. Recibió sugammadex y tiene salida el mismo día. ¿Qué le indicas?",
 "options": [
  "Suspender la píldora 7 días",
  "Usar otro método por 7 días",
  "Doblar la píldora por 7 días",
  "Seguir la píldora sin cambios"
 ],
 "correct": 1,
 "whyCorrect": "El sugammadex puede reducir la eficacia de los anticonceptivos orales. Se agrega otro método por 7 días.",
 "pearl": "Pregunta por anticonceptivos antes de elegir el reversor.",
 "trap": "Dar salida sin advertir sobre el riesgo de embarazo.",
 "cita": [
  {
   "donde": "Anesthesia and Pain Medicine 2026, Preventing residual neuromuscular blockade, sección Reversal agents",
   "texto": "the FDA recommends additional contraception for 7 days after administration of sugammadex"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: suspenderla quita protección.",
  "Correcta: cubre el periodo de menor eficacia.",
  "No: no es la medida recomendada.",
  "No: la eficacia puede estar reducida."
 ]
},
{
 "id": "anes-c20",
 "tipo": "conducta",
 "topic": "Anestesia · Relajación residual: neostigmina sin respuesta",
 "difficulty": "avanzada",
 "src": "apm_rnm26",
 "vignette": "Hombre de 58 años con rocuronio. Le diste neostigmina en <span class='hy'>dosis máxima hace 10 minutos</span> y la relación del tren de cuatro sigue en 0,7. Hay sugammadex. ¿Qué haces?",
 "options": [
  "Aplicar sugammadex",
  "Repetir la neostigmina",
  "Extubar con oxígeno",
  "Agregar más atropina"
 ],
 "correct": 0,
 "whyCorrect": "Si a los 10 minutos no llega a 0,9, el bloqueo era más profundo de lo adecuado. Se usa sugammadex o se espera más.",
 "pearl": "Pasar de la dosis máxima de neostigmina tiene efecto techo y puede empeorar la debilidad.",
 "trap": "Seguir sumando neostigmina.",
 "cita": [
  {
   "donde": "Anesthesia and Pain Medicine 2026, Preventing residual neuromuscular blockade, sección Reversal agents",
   "texto": "further spontaneous recovery, use of sugammadex, or administration of additional neostigmine up to the maximum dose may be considered"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: revierte el rocuronio residual.",
  "No: ya recibió la dosis máxima.",
  "No: aún tiene relajación residual.",
  "No: no revierte el bloqueo."
 ]
},
{
 "id": "anes-c21",
 "tipo": "conducta",
 "topic": "Anestesia · Relajación residual: tiempo desde la última dosis",
 "difficulty": "dificil",
 "src": "apm_rnm26",
 "vignette": "Mujer de 71 años que recibió <span class='hy'>una sola dosis de rocuronio hace 3 horas</span>. Está despierta y respira sola. No se usó monitor. ¿Qué haces con la reversión?",
 "options": [
  "Omitirla por el tiempo pasado",
  "Dar neostigmina de rutina",
  "Medir el bloqueo y decidir",
  "Dar sugammadex de rutina"
 ],
 "correct": 2,
 "whyCorrect": "La relajación residual puede verse hasta 4 horas después de una sola dosis. La decisión depende de la medición.",
 "pearl": "La edad de 65 años o más y la hipotermia prolongan el efecto.",
 "trap": "Calcular la recuperación solo con el reloj.",
 "cita": [
  {
   "donde": "Anesthesia and Pain Medicine 2026, Preventing residual neuromuscular blockade, sección Reversal agents",
   "texto": "rNMB can occur as long as 4 h after even a single intubating dose of an NMBA"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el tiempo no asegura la recuperación.",
  "No: la dosis depende de la profundidad medida.",
  "Correcta: la medición define si necesita reversor.",
  "No: la dosis depende de la profundidad medida."
 ]
},
{
 "id": "anes-c22",
 "tipo": "conducta",
 "topic": "Anestesia · Vía aérea en obesidad: posición para preoxigenar",
 "difficulty": "residencia",
 "src": "soba_obesidad25",
 "vignette": "Mujer de 39 años con <span class='hy'>índice de masa corporal de 46</span>, programada para colecistectomía. Vas a preoxigenar. ¿En qué posición la pones?",
 "options": [
  "Supina a 0°",
  "Cabeza abajo a 15°",
  "Lateral izquierda a 15°",
  "En rampa, cabeza arriba a 30°"
 ],
 "correct": 3,
 "whyCorrect": "La rampa con al menos 30° mejora la reserva de oxígeno y alarga la apnea segura.",
 "pearl": "La desaturación es rápida porque hay menos capacidad residual funcional y mayor consumo de oxígeno.",
 "trap": "Preoxigenar en posición supina y corregir después.",
 "cita": [
  {
   "donde": "Anaesthesia 2025, vía aérea en obesidad (SOBA), Recomendaciones",
   "texto": "Patients should be pre‐oxygenated in a ramped, ≥ 30° head‐up position"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: reduce la capacidad residual funcional.",
  "No: empuja el diafragma y empeora la reserva.",
  "No: no es la posición recomendada.",
  "Correcta: prolonga el tiempo de apnea segura."
 ]
},
{
 "id": "anes-c23",
 "tipo": "diagnostico",
 "topic": "Anestesia · Vía aérea en obesidad: qué se dificulta más",
 "difficulty": "avanzada",
 "src": "soba_obesidad25",
 "vignette": "Hombre de 50 años con índice de masa corporal de 42. Abre bien la boca, Mallampati II y buena movilidad cervical. <span class='hy'>Según su peso</span>, ¿qué dificultad anticipas primero?",
 "options": [
  "Ventilación con máscara",
  "Laringoscopia directa",
  "Paso del tubo por la glotis",
  "Fijación del tubo"
 ],
 "correct": 0,
 "whyCorrect": "La obesidad se asocia de forma clara con ventilación difícil con máscara. La relación con intubación difícil es discutida.",
 "pearl": "Ayudan las cánulas, la técnica a dos manos y el dispositivo supraglótico.",
 "trap": "Pensar solo en la laringoscopia al evaluar al paciente.",
 "cita": [
  {
   "donde": "Anaesthesia 2025, vía aérea en obesidad (SOBA), Preoxigenación",
   "texto": "A BMI > 30 kg.m^‐2^ is an independent risk factor for difficult facemask ventilation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: el peso es un factor de riesgo independiente.",
  "No: su asociación con el peso es discutida.",
  "No: su asociación con el peso es discutida.",
  "No: no es el problema principal descrito."
 ]
},
{
 "id": "anes-c24",
 "tipo": "conducta",
 "topic": "Anestesia · Vía aérea en obesidad: primera técnica de intubación",
 "difficulty": "dificil",
 "src": "soba_obesidad25",
 "vignette": "Mujer de 44 años con índice de masa corporal de 48. Sin otros predictores de vía aérea difícil. Hay todos los equipos y personal entrenado. ¿Con qué <span class='hy'>intentas primero la intubación</span>?",
 "options": [
  "Laringoscopio directo Macintosh",
  "Fibrobroncoscopio con paciente despierto",
  "Videolaringoscopio",
  "Máscara laríngea de intubación"
 ],
 "correct": 2,
 "whyCorrect": "El videolaringoscopio es la primera técnica recomendada en obesidad.",
 "pearl": "La hoja hiperangulada es preferible si el operador está entrenado.",
 "trap": "Guardar el videolaringoscopio para cuando falle el directo.",
 "cita": [
  {
   "donde": "Anaesthesia 2025, vía aérea en obesidad (SOBA), Intubación",
   "texto": "A videolaryngoscope should be used as a first‐line technique (Grade A, strong recommendation)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: tiene menos ventajas que el video.",
  "No: la obesidad sola rara vez obliga a hacerlo despierto.",
  "Correcta: tiene la mejor evidencia.",
  "No: sirve de rescate o puente."
 ]
},
{
 "id": "anes-c25",
 "tipo": "datos",
 "topic": "Anestesia · Vía aérea en obesidad: dosis del relajante",
 "difficulty": "avanzada",
 "src": "soba_obesidad25",
 "vignette": "Hombre de 47 años con índice de masa corporal de 45. Vas a calcular <span class='hy'>rocuronio</span> para intubarlo. ¿Qué peso usas?",
 "options": [
  "Peso total",
  "Peso magro",
  "Peso ideal más 40%",
  "Peso máximo de la mesa"
 ],
 "correct": 1,
 "whyCorrect": "Los relajantes no despolarizantes se calculan con peso magro. La succinilcolina se calcula con peso total.",
 "pearl": "El monitor cuantitativo confirma que la relajación es suficiente.",
 "trap": "Usar el mismo peso para todos los fármacos.",
 "cita": [
  {
   "donde": "Anaesthesia 2025, vía aérea en obesidad (SOBA), Intubación",
   "texto": "for non‐depolarising muscle relaxants use lean body weight; for depolarising muscle relaxants use total body weight"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es el peso para succinilcolina.",
  "Correcta: es el peso para los no despolarizantes.",
  "No: se ha propuesto para sugammadex.",
  "No: es un límite del equipo, no una dosis."
 ]
},
{
 "id": "anes-c26",
 "tipo": "conducta",
 "topic": "Anestesia · Vía aérea en obesidad: máscara laríngea como plan principal",
 "difficulty": "avanzada",
 "src": "soba_obesidad25",
 "vignette": "Mujer de 35 años con índice de masa corporal de 41, para una cirugía de mano de 20 minutos. Se planea <span class='hy'>dispositivo supraglótico</span>. ¿Cómo lo usas?",
 "options": [
  "Primera generación, supina",
  "Primera generación, ventilación espontánea",
  "Segunda generación, supina",
  "Segunda generación, cabeza arriba"
 ],
 "correct": 3,
 "whyCorrect": "Se usa uno de segunda generación, con la cabeza arriba y un plan listo para intubar.",
 "pearl": "Con índice mayor de 40 la conversión a intubación es cerca de 4 veces más probable.",
 "trap": "Relajar las precauciones porque la cirugía es corta.",
 "cita": [
  {
   "donde": "Anaesthesia 2025, vía aérea en obesidad (SOBA), Dispositivos supraglóticos",
   "texto": "a second‐generation device should be used, ensuring head‐up positioning of the patient throughout and a plan for tracheal intubation should complications arise"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: falla el tipo de dispositivo y la posición.",
  "No: la ventilación espontánea favorece atelectasias.",
  "No: debe mantenerse la cabeza arriba.",
  "Correcta: cumple el tipo y la posición."
 ]
},
{
 "id": "anes-c27",
 "tipo": "conducta",
 "topic": "Anestesia · Vía aérea en obesidad: riesgo de no poder oxigenar",
 "difficulty": "avanzada",
 "src": "soba_obesidad25",
 "vignette": "Hombre de 58 años con índice de masa corporal de 55, cuello corto y radioterapia cervical previa. Prevés que <span class='hy'>podrías terminar en un acceso frontal del cuello</span>. ¿Qué estrategia consideras antes de inducir?",
 "options": [
  "Inducción rápida y dos laringoscopias",
  "Intubación despierto o anestesia regional",
  "Inducción inhalatoria sin otro plan",
  "Máscara facial durante toda la cirugía"
 ],
 "correct": 1,
 "whyCorrect": "Si la estrategia puede terminar en un acceso frontal, se consideran la intubación despierto o la anestesia regional.",
 "pearl": "El acceso frontal es más difícil en obesidad. La ecografía ayuda a marcar la membrana cricotiroidea.",
 "trap": "Confiar en que el rescate por el cuello será fácil.",
 "cita": [
  {
   "donde": "Anaesthesia 2025, vía aérea en obesidad (SOBA), Planeación",
   "texto": "alternative techniques including awake tracheal intubation and regional anaesthesia must be considered"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: quita la respiración antes de asegurar la vía aérea.",
  "Correcta: evita quedar sin forma de oxigenar.",
  "No: falta un plan de rescate.",
  "No: la máscara es difícil en este paciente."
 ]
},
{
 "id": "anes-c28",
 "tipo": "conducta",
 "topic": "Anestesia · Vía aérea en obesidad: extubación",
 "difficulty": "dificil",
 "src": "soba_obesidad25",
 "vignette": "Hombre de 52 años con índice de masa corporal de 47 y apnea del sueño con CPAP en casa. Termina la cirugía, <span class='hy'>está despierto y con relajación revertida</span>. Lo consideras de alto riesgo de desaturar. ¿Cómo lo extubas?",
 "options": [
  "Supino a mascarilla simple",
  "Supino a aire ambiente",
  "Cabeza arriba a cánula de 2 litros",
  "Cabeza arriba directo a CPAP"
 ],
 "correct": 3,
 "whyCorrect": "Extubar directo a CPAP u oxígeno nasal de alto flujo reduce el colapso de las bases.",
 "pearl": "La reversión se confirma con monitor cuantitativo antes de extubar.",
 "trap": "Esperar a que desature para iniciar el soporte.",
 "cita": [
  {
   "donde": "Anaesthesia 2025, vía aérea en obesidad (SOBA), Extubación",
   "texto": "Consider tracheal extubation directly onto HFNO/CPAP in patients who are deemed at increased risk of desaturation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ni la posición ni el soporte son adecuados.",
  "No: queda sin soporte.",
  "No: el soporte es insuficiente para su riesgo.",
  "Correcta: mantiene abiertas las vías aéreas."
 ]
},
{
 "id": "anes-c29",
 "tipo": "conducta",
 "topic": "Anestesia · Ayuno en niños: jugo antes de la cirugía",
 "difficulty": "dificil",
 "src": "pan_ayuno23",
 "vignette": "Niña de 5 años sana, para corrección de hernia. La madre cuenta que <span class='hy'>le dio jugo sin pulpa hace 70 minutos</span>. No come sólidos desde anoche. El hospital sigue la guía europea. ¿Qué haces?",
 "options": [
  "Cancelar y reprogramar",
  "Esperar 6 horas desde el jugo",
  "Seguir con la inducción",
  "Vaciar el estómago con sonda"
 ],
 "correct": 2,
 "whyCorrect": "La guía europea permite líquidos claros hasta 1 hora antes de la inducción en niños sanos. El jugo sin pulpa es un líquido claro.",
 "pearl": "La sociedad americana mantiene 2 horas. Conviene seguir el protocolo del hospital.",
 "trap": "Tratar cualquier bebida como si fuera comida.",
 "cita": [
  {
   "donde": "Pediatric Anesthesia 2023, ayuno en niños, Introducción",
   "texto": "encouragement of clear fluids up to 1 h pre‐induction for healthy children having elective surgery"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: cumple el tiempo de ayuno.",
  "No: es el tiempo de los sólidos.",
  "Correcta: pasó más de 1 hora.",
  "No: no hace falta y es molesto."
 ]
},
{
 "id": "anes-c30",
 "tipo": "datos",
 "topic": "Anestesia · Ayuno en niños: leche materna",
 "difficulty": "dificil",
 "src": "pan_ayuno23",
 "vignette": "Lactante de 4 meses, sano, para cirugía programada. Solo recibe leche materna. En el hospital siguen la <span class='hy'>guía europea</span>. ¿Cuántas horas antes debe ser la última toma?",
 "options": [
  "1 hora",
  "3 horas",
  "6 horas",
  "8 horas"
 ],
 "correct": 1,
 "whyCorrect": "La guía europea pide 3 horas para leche materna y 4 para fórmula en lactantes.",
 "pearl": "Otras sociedades piden 4 horas para leche materna.",
 "trap": "Tratar la leche materna como si fuera un líquido claro.",
 "cita": [
  {
   "donde": "Pediatric Anesthesia 2023, ayuno en niños, Tabla 1, columnas",
   "texto": "Clear fluids\tBreast milk\tNonhuman milk including formula"
  },
  {
   "donde": "Pediatric Anesthesia 2023, ayuno en niños, Tabla 1, fila de la guía europea",
   "texto": "Infants\t1 h\t3 h\t4 h\t–\t–\t2022"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es el tiempo de los líquidos claros.",
  "Correcta: es el tiempo para leche materna.",
  "No: es el tiempo de los sólidos.",
  "No: prolonga el ayuno sin beneficio."
 ]
},
{
 "id": "anes-c31",
 "tipo": "diagnostico",
 "topic": "Anestesia · Ayuno en niños: efectos del ayuno largo",
 "difficulty": "dificil",
 "src": "pan_ayuno23",
 "vignette": "Niña de 2 años para cirugía programada que se atrasó. Lleva <span class='hy'>14 horas sin comer ni beber</span>. Está irritable, glucosa de 72 mg/dl. ¿Qué alteración metabólica esperas?",
 "options": [
  "Alcalosis metabólica",
  "Aumento de cetonas",
  "Hiperpotasemia",
  "Hipernatremia grave"
 ],
 "correct": 1,
 "whyCorrect": "El ayuno prolongado en niños pequeños sube las cetonas y baja el exceso de base, aun sin hipoglucemia.",
 "pearl": "También favorece hipotensión en la inducción.",
 "trap": "Creer que una glucosa normal descarta el daño del ayuno.",
 "cita": [
  {
   "donde": "Pediatric Anesthesia 2023, ayuno en niños, Tabla 3",
   "texto": "resulted in a significant increase in ketone bodies and a lowered base excess"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el exceso de base baja, no sube.",
  "Correcta: puede ocurrir con glucosa normal.",
  "No: no es el efecto descrito.",
  "No: no es el efecto descrito."
 ]
},
{
 "id": "anes-c32",
 "tipo": "diagnostico",
 "topic": "Anestesia · Ayuno en niños: niño con trauma",
 "difficulty": "avanzada",
 "src": "pan_ayuno23",
 "vignette": "Niño de 7 años con fractura de antebrazo. Comió 1 hora antes de caerse y <span class='hy'>lleva 8 horas de ayuno</span>. Va a cirugía. ¿Cómo interpretas su estómago?",
 "options": [
  "Vacío: superó las 6 horas",
  "Vacío: el trauma acelera el vaciado",
  "Vacío solo si no tiene náuseas",
  "Puede seguir con contenido"
 ],
 "correct": 3,
 "whyCorrect": "El trauma retrasa el vaciado. En un estudio, 49% aún tenía contenido después de más de 8 horas de ayuno.",
 "pearl": "Los tiempos usuales de ayuno son para niños sanos y cirugía programada.",
 "trap": "Confiar solo en el reloj en un niño con trauma.",
 "cita": [
  {
   "donde": "Pediatric Anesthesia 2023, ayuno en niños, sección 2",
   "texto": "gastric volume aspirates remained >0.4 mL/kg in 49% of children who had fasted for more than 8 h"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ese tiempo no garantiza vaciado en trauma.",
  "No: el trauma lo retrasa.",
  "No: la ausencia de náuseas no lo confirma.",
  "Correcta: el vaciado es impredecible tras el trauma."
 ]
},
{
 "id": "anes-c33",
 "tipo": "conducta",
 "topic": "Anestesia · Cefalea pospunción: almohada y reposo",
 "difficulty": "dificil",
 "src": "anrp_cefalea26",
 "vignette": "Mujer de 28 años, 2 horas después de una cesárea con <span class='hy'>anestesia raquídea</span>. No tiene dolor de cabeza. Le prohibieron la almohada y levantarse por 24 horas. ¿Qué indicas para prevenir la cefalea?",
 "options": [
  "Mantener reposo plano 24 horas",
  "Mantener reposo plano 8 horas",
  "Permitir almohada y movilizar según tolerancia",
  "Permitir almohada con reposo por 24 horas"
 ],
 "correct": 2,
 "whyCorrect": "Ni el reposo ni quitar la almohada previenen la cefalea. Sí aumentan el dolor cervical y lumbar.",
 "pearl": "Acostarse alivia de forma pasajera una cefalea ya presente, pero no la previene.",
 "trap": "Confundir una medida de alivio con una de prevención.",
 "cita": [
  {
   "donde": "Anesthesiology Research and Practice 2026, cefalea pospunción, sección 6",
   "texto": "bed rest should not be routinely prescribed as a preventive strategy against PDPH"
  },
  {
   "donde": "Anesthesiology Research and Practice 2026, cefalea pospunción, sección 6",
   "texto": "enhances comfort and does not increase the risk of PDPH"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no previene y causa molestias.",
  "No: no previene, aunque sea más corto.",
  "Correcta: es cómodo y no aumenta el riesgo.",
  "No: el reposo prolongado no aporta beneficio."
 ]
},
{
 "id": "anes-c34",
 "tipo": "diagnostico",
 "topic": "Anestesia · Cefalea pospunción: diagnóstico",
 "difficulty": "residencia",
 "src": "anrp_cefalea26",
 "vignette": "Mujer de 30 años, 2 días después de un parto con analgesia epidural. Tiene <span class='hy'>cefalea que empeora al sentarse y mejora al acostarse</span>, rigidez de cuello y tinnitus. Sin fiebre, presión 115/70. ¿Cuál es la causa más probable?",
 "options": [
  "Meningitis bacteriana",
  "Cefalea pospunción dural",
  "Preeclampsia posparto",
  "Trombosis venosa cerebral"
 ],
 "correct": 1,
 "whyCorrect": "La cefalea postural en los primeros 5 días de una punción dural, con rigidez de cuello y síntomas auditivos, es típica.",
 "pearl": "Un cambio en el patrón postural obliga a buscar hematoma subdural o trombosis venosa.",
 "trap": "Pensar en meningitis solo por la rigidez de cuello.",
 "cita": [
  {
   "donde": "Anesthesiology Research and Practice 2026, cefalea pospunción, Introducción",
   "texto": "characteristically worsens within minutes of assuming an upright posture while improving on lying flat"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no hay fiebre y el dolor es postural.",
  "Correcta: tiempo, postura y síntomas coinciden.",
  "No: la presión es normal.",
  "No: no suele mejorar de forma clara al acostarse."
 ]
},
{
 "id": "anes-c35",
 "tipo": "conducta",
 "topic": "Anestesia · Delirium posoperatorio: prevención",
 "difficulty": "dificil",
 "src": "esaic_delirium24",
 "vignette": "Mujer de <span class='hy'>82 años con deterioro cognitivo leve</span>, programada para cirugía de cadera. Quieres reducir el riesgo de delirium. ¿Qué intervención preventiva tiene recomendación fuerte?",
 "options": [
  "Haloperidol profiláctico en dosis baja",
  "Anestesia regional en lugar de general",
  "Medidas no farmacológicas combinadas",
  "Melatonina nocturna desde el ingreso"
 ],
 "correct": 2,
 "whyCorrect": "La guía recomienda con fuerza una intervención no farmacológica de varios componentes en pacientes con riesgo.",
 "pearl": "Incluye orientar, movilizar temprano, cuidar el sueño y devolver gafas y audífonos.",
 "trap": "Buscar un fármaco antes de organizar los cuidados.",
 "cita": [
  {
   "donde": "Guía ESAIC 2024 de delirium posoperatorio, resumen",
   "texto": "Bei allen Patienten, bei denen ein Delirrisiko besteht, sollte eine nichtpharmakologische Multikomponentenintervention durchgeführt werden (Empfehlung 4.3, moderate Evidenz, starke Empfehlung)."
  },
  {
   "donde": "Guía ESAIC 2024 de delirium posoperatorio, resumen",
   "texto": "weder eine medikamentöse Prophylaxe eines POD empfohlen (Empfehlung 3.1, niedrige Evidenz, schwache Empfehlung) noch ein bestimmtes Anästhesie- oder Operationsverfahren"
  },
  {
   "donde": "Guía ESAIC 2024 de delirium posoperatorio, texto completo",
   "texto": "Diese Multikomponentenintervention umfasst beispielsweise Maßnahmen wie Stressabbau, Schlafförderung (z. B. Geräuschminderung/Ohrstöpsel, Augenbinden), reorientierende Maßnahmen (z. B. Bereitstellung von Brillen und Hörgeräten), frühzeitige Entfernung von Kathetern, frühzeitiger Kostaufbau und Mobilisierung."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se recomienda profilaxis con fármacos.",
  "No: no se prefiere una técnica anestésica para esto.",
  "Correcta: es una de las recomendaciones fuertes.",
  "No: no se recomienda profilaxis con fármacos."
 ]
},
{
 "id": "anes-c36",
 "tipo": "conducta",
 "topic": "Anestesia · Delirium posoperatorio: agitación que persiste",
 "difficulty": "avanzada",
 "src": "esaic_delirium24",
 "vignette": "Hombre de 79 años, segundo día tras colectomía, con delirium agitado. Ya trataron dolor, retención e hipoxemia, y <span class='hy'>las medidas no farmacológicas fallaron</span>. No tiene Parkinson ni demencia por cuerpos de Lewy, ni consumo de alcohol. ¿Qué fármaco das?",
 "options": [
  "Lorazepam",
  "Midazolam",
  "Dexmedetomidina",
  "Haloperidol"
 ],
 "correct": 3,
 "whyCorrect": "Si las medidas no farmacológicas fallan, se sugiere haloperidol en dosis baja y por poco tiempo, y se desaconsejan las benzodiacepinas.",
 "pearl": "En bolos de 0,125 a 0,25 mg, sin pasar de 3 mg al día; cautela en Parkinson y cuerpos de Lewy.",
 "trap": "Sedar con una benzodiacepina a un anciano con delirium.",
 "cita": [
  {
   "donde": "Guía ESAIC 2024 de delirium posoperatorio, resumen",
   "texto": "Haloperidol sollte niedrig dosiert, kurzfristig und symptomorientiert verabreicht werden, wenn nichtpharmakologische Maßnahmen versagen"
  },
  {
   "donde": "Guía ESAIC 2024 de delirium posoperatorio, resumen",
   "texto": "Daher wird der Einsatz von Benzodiazepinen zur Behandlung des POD explizit nicht empfohlen"
  },
  {
   "donde": "Guía ESAIC 2024 de delirium posoperatorio, resumen",
   "texto": "Zum therapeutischen Gebrauch von Dexmedetomidin beim Auftreten eines POD konnte insbesondere bei nichtherzchirurgischen Patienten aufgrund unzureichender Evidenz keine Empfehlung ausgesprochen werden."
  },
  {
   "donde": "Guía ESAIC 2024 de delirium posoperatorio, texto completo",
   "texto": "Die Anwendung sollte in Bolusform und mit der niedrigstmöglichen Dosis (0,125–0,25 mg) erfolgen, wobei eine maximale Tagesdosis von 3 mg nicht überschritten werden sollte."
  },
  {
   "donde": "Guía ESAIC 2024 de delirium posoperatorio, texto completo",
   "texto": "Vorsicht ist bei Menschen mit vorbestehenden neurologischen Erkrankungen wie der Parkinson-Krankheit oder Lewy-Körperchen-Demenz geboten."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es una benzodiacepina, no recomendada.",
  "No: es una benzodiacepina, no recomendada.",
  "No: fuera de cirugía cardíaca no hay recomendación.",
  "Correcta: en dosis baja y por poco tiempo."
 ]
},
{
 "id": "anes-c37",
 "tipo": "datos",
 "topic": "Anestesia · Delirium posoperatorio: antecedente de mayor riesgo",
 "difficulty": "dificil",
 "src": "md_delirium26",
 "vignette": "Mujer de 84 años con <span class='hy'>fractura de cadera</span>, demencia e hipertensión, programada para anestesia general. Tuvo delirium en una hospitalización anterior. ¿Qué dato se asocia con más fuerza a un nuevo episodio?",
 "options": [
  "La demencia",
  "La edad mayor de 80 años",
  "La anestesia general",
  "El delirium previo"
 ],
 "correct": 3,
 "whyCorrect": "El delirium previo tuvo la asociación más fuerte, con una razón de probabilidades de 6,44.",
 "pearl": "Cerca de 23% de los adultos mayores con fractura de cadera presentan delirium posoperatorio.",
 "trap": "Fijarse solo en la edad.",
 "cita": [
  {
   "donde": "Medicine 2026, delirium tras fractura de cadera, resumen",
   "texto": "prior history of delirium (OR = 6.44, 95% CI [2.95-14.06])"
  },
  {
   "donde": "Medicine 2026, delirium tras fractura de cadera, resumen",
   "texto": "age > 80 (odds ratios [OR] = 1.14, 95% CI [1.08-1.21])"
  },
  {
   "donde": "Delirium tras fractura de cadera, metaanálisis (Medicine 2026), Results:",
   "texto": "Meta-analysis results suggest that prevalence of POD after hip fracture was (effect size = 23%, 95% confidence intervals [CI] [19–28%])"
  },
  {
   "donde": "Delirium tras fractura de cadera, metaanálisis (Medicine 2026), Results:",
   "texto": "dementia (OR = 3.42, 95% CI [2.32–5.05]); diabetes (OR = 1.66, 95% CI [1.05–2.62]); general anesthesia (OR = 1.53, 95% CI [1.09–2.15])"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se asocia, pero con menor fuerza (OR 3,42).",
  "No: su asociación es menor (OR 1,14).",
  "No: su asociación es menor (OR 1,53).",
  "Correcta: es la asociación más alta (OR 6,44)."
 ]
},
{
 "id": "anes-c38",
 "tipo": "diagnostico",
 "topic": "Anestesia · Toxicidad por anestésicos locales: primeros síntomas",
 "difficulty": "residencia",
 "src": "csm_last22",
 "vignette": "Hombre de 45 años, tres minutos después de un bloqueo de plexo braquial, refiere <span class='hy'>adormecimiento peribucal, tinnitus y mareo</span>. ¿Cuál es la interpretación?",
 "options": [
  "Crisis de ansiedad por el procedimiento",
  "Pródromo de toxicidad sistémica",
  "Alergia al anestésico local",
  "Síncope vasovagal tardío"
 ],
 "correct": 1,
 "whyCorrect": "El mareo, el tinnitus, los trastornos visuales y el entumecimiento peribucal a los pocos minutos de la inyección son el pródromo clásico.",
 "pearl": "Puede progresar rápido a convulsión, arritmia o paro.",
 "trap": "Atribuir los síntomas a ansiedad y seguir inyectando.",
 "cita": [
  {
   "donde": "Revisión de anestésicos locales y su toxicidad sistémica (On'Gele et al., 2022), Presentación",
   "texto": "tinnitus, visual disturbances, and perioral"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es un diagnóstico de exclusión aquí.",
  "Correcta: detén la inyección y pide ayuda.",
  "No: no hay urticaria ni broncoespasmo.",
  "No: no explica el tinnitus."
 ]
},
{
 "id": "anes-c39",
 "tipo": "diagnostico",
 "topic": "Anestesia · Toxicidad por anestésicos locales: presentación tardía",
 "difficulty": "avanzada",
 "src": "csm_last22",
 "vignette": "Paciente con bloqueo del plano transverso del abdomen presenta <span class='hy'>hipotensión y arritmia 45 minutos después</span>, sin síntomas neurológicos previos. ¿Qué afirmación es correcta?",
 "options": [
  "El tiempo transcurrido descarta la toxicidad",
  "Sin convulsión no puede ser toxicidad",
  "La toxicidad puede ser tardía y atípica",
  "Los bloqueos de fascia no la producen"
 ],
 "correct": 2,
 "whyCorrect": "Cerca de un tercio de los casos es atípico: solo cardiovascular o después de cinco minutos. Hay casos entre 11 y 60 minutos y aun después de una hora.",
 "pearl": "La sedación puede ocultar los síntomas neurológicos.",
 "trap": "Descartarla porque ya pasó mucho tiempo.",
 "cita": [
  {
   "donde": "Revisión de anestésicos locales y su toxicidad sistémica (On'Gele et al., 2022), Presentación atípica",
   "texto": "approximately one-third of reported cases present atypically"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: hay presentaciones tardías.",
  "No: puede ser solo cardiovascular.",
  "Correcta: debe sospecharse igual.",
  "No: también se ha descrito con ellos."
 ]
},
{
 "id": "anes-c40",
 "tipo": "conducta",
 "topic": "Anestesia · Toxicidad por anestésicos locales: persistencia de la inestabilidad",
 "difficulty": "dificil",
 "src": "csm_last22",
 "vignette": "Tras el bolo y la infusión de lípidos, el paciente <span class='hy'>sigue inestable</span>. ¿Qué haces con la emulsión?",
 "options": [
  "Suspender la emulsión y pasar a vasopresina",
  "Mantener la misma velocidad y esperar 30 minutos",
  "Repetir el bolo y doblar la infusión",
  "Cambiarla por propofol en infusión"
 ],
 "correct": 2,
 "whyCorrect": "Si persiste la inestabilidad se repite el bolo y se duplica la velocidad de la infusión.",
 "pearl": "El propofol no sirve como fuente de lípidos.",
 "trap": "Sustituir los lípidos por propofol.",
 "cita": [
  {
   "donde": "Revisión de anestésicos locales y su toxicidad sistémica (On'Gele et al., 2022), Escalamiento",
   "texto": "the bolus dose should be repeated and the infusion rate"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la vasopresina no se recomienda.",
  "No: la conducta es intensificar.",
  "Correcta: es el siguiente paso.",
  "No: deprime el miocardio."
 ]
},
{
 "id": "anes-c41",
 "tipo": "conducta",
 "topic": "Anestesia · Toxicidad por anestésicos locales: antiarrítmico",
 "difficulty": "avanzada",
 "src": "csm_last22",
 "vignette": "Paciente con toxicidad por bupivacaína desarrolla <span class='hy'>arritmia ventricular</span>. ¿Cuál antiarrítmico prefieres?",
 "options": [
  "Lidocaína",
  "Amiodarona",
  "Verapamilo",
  "Metoprolol"
 ],
 "correct": 1,
 "whyCorrect": "La amiodarona es la opción preferida. La lidocaína debe evitarse porque es otro anestésico local.",
 "pearl": "Tampoco se recomiendan calcioantagonistas ni betabloqueadores.",
 "trap": "Usar lidocaína como en otras arritmias ventriculares.",
 "cita": [
  {
   "donde": "Revisión de anestésicos locales y su toxicidad sistémica (On'Gele et al., 2022), Arritmias",
   "texto": "Amiodarone is highly preferred"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: suma toxicidad.",
  "Correcta: es el preferido.",
  "No: deprime la contractilidad.",
  "No: agrava la depresión miocárdica."
 ]
},
{
 "id": "anes-c42",
 "tipo": "datos",
 "topic": "Anestesia · Toxicidad por anestésicos locales: vigilancia posterior",
 "difficulty": "dificil",
 "src": "csm_last22",
 "vignette": "Paciente que presentó <span class='hy'>inestabilidad cardiovascular</span> por toxicidad y ya está estable. ¿Cuánto tiempo mínimo debe observarse?",
 "options": [
  "De 1 hora",
  "De 2 horas",
  "De 4 a 6 horas",
  "De 48 horas"
 ],
 "correct": 2,
 "whyCorrect": "Tras inestabilidad cardiovascular se observa de 4 a 6 horas. Con solo síntomas neurológicos, mínimo 2 horas.",
 "pearl": "La infusión lipídica continúa al menos 15 minutos tras la estabilidad.",
 "trap": "Aplicar el tiempo de los casos solo neurológicos.",
 "cita": [
  {
   "donde": "Revisión de anestésicos locales y su toxicidad sistémica (On'Gele et al., 2022), Observación",
   "texto": "4 to 6 hours if cardiovascular instability occurred"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es insuficiente.",
  "No: es para síntomas neurológicos aislados.",
  "Correcta: es el mínimo tras compromiso cardiovascular.",
  "No: excede lo señalado."
 ]
},
{
 "id": "anes-c43",
 "tipo": "conducta",
 "topic": "Anestesia · Toxicidad por anestésicos locales: prevención",
 "difficulty": "residencia",
 "src": "csm_last22",
 "vignette": "Vas a inyectar un volumen alto de anestésico local. ¿Qué práctica reduce el riesgo de toxicidad?",
 "options": [
  "Inyectar toda la dosis en un solo bolo",
  "Aspirar una vez y confiar en el resultado",
  "Fraccionar la dosis y aspirar entre cada parte",
  "Aumentar la concentración para usar menos volumen"
 ],
 "correct": 2,
 "whyCorrect": "La inyección fraccionada con aspiración intermitente permite detectar la migración de la aguja y detenerse antes de administrar toda la dosis.",
 "pearl": "La aspiración puede ser falsamente negativa, y el ultrasonido reduce el riesgo sin eliminarlo.",
 "trap": "Confiar en una sola aspiración negativa.",
 "cita": [
  {
   "donde": "Revisión de anestésicos locales y su toxicidad sistémica (On'Gele et al., 2022), Prevención",
   "texto": "Incremental injection and intermittent aspiration can also reduce the risk"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: impide suspender a tiempo.",
  "No: existen falsos negativos.",
  "Correcta: limita la exposición.",
  "No: la toxicidad depende de la dosis total."
 ]
}
],
  "fichas": [],
  "tarjetas": [],
  "revision": "verificada"
});
