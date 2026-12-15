// Anestesiología: contenido incluido en la app · módulo aparte (separado de Cirugía).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los ids cir-c* se conservan (vienen de Cirugía, ver tests/contenido.spec.js: IDS_MOVIDOS); los nuevos usan anes-c01, anes-f01, anes-t01.
MP_CONTENIDO.agregar({
  "especialidad": "Anestesiología",
  "prefijo": "anes",
  "paquete": "anestesiologia",
  "actualizado": "2026-12-15",
  "casos": [
    {
      "id": "cir-c71",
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
    }
  ],
  "fichas": [],
  "tarjetas": [],
  "revision": "verificada"
});
