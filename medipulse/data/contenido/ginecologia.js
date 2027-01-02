// Ginecología: contenido incluido en la app · paquete "starter" (versión gratuita, una de las 4 básicas).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los "id" nunca se cambian ni se reutilizan: el progreso de cada usuario se guarda con ellos.
// Los nuevos usan el prefijo de la especialidad: gin-c01 (casos), gin-f01 (fichas), gin-t01 (tarjetas).
MP_CONTENIDO.agregar({
  "especialidad": "Ginecología",
  "prefijo": "gin",
  "paquete": "starter",
  "actualizado": "2027-01-02",
  "casos": [
    {
      "id": 4,
      "tipo": "conducta",
      "topic": "Obstetricia · Trastornos Hipertensivos",
      "difficulty": "dificil",
      "src": "nice_hta",
      "vignette": "Gestante de 34 semanas consulta por <span class='hy'>cefalea frontal intensa, fosfenos y epigastralgia</span>. PA 168/112 mmHg en dos tomas, proteinuria en tira +++, plaquetas 88.000/mm³, AST 145 U/L. ¿Cuál es el manejo farmacológico prioritario para prevención de eclampsia y control tensional?",
      "options": [
        "Sulfato de magnesio IV (4 g en 5–15 min, luego 1 g/h) + labetalol o nifedipino oral",
        "Alfamelildopa oral 500 mg cada 8 horas y control ambulatorio en 48 horas",
        "Nifedipino oral y control en 24 horas; sulfato de magnesio solo si convulsiona",
        "Labetalol IV y manejo expectante hasta las 37 semanas"
      ],
      "correct": 0,
      "whyCorrect": "Es una preeclampsia con hipertensión grave (más de 160/110 mmHg) y signos de gravedad: cefalea, escotomas, epigastralgia, plaquetas en descenso y transaminasas elevadas. NICE indica considerar el sulfato de magnesio (4 g IV en 5–15 minutos y luego 1 g/h por 24 horas) y tratar de inmediato la hipertensión grave con labetalol (oral o IV), nifedipino oral o hidralazina IV.",
      "pearl": "Con tratamiento antihipertensivo, la meta es una PA de 135/85 mmHg o menos (NICE).",
      "trap": "Usar diazepam o fenitoína en lugar del sulfato de magnesio. Los IECA y ARA-II (losartán) se suspenden en el embarazo.",
      "cita": [
        {
          "donde": "Términos usados en la guía",
          "texto": "Severe hypertension Blood pressure over 160 mmHg systolic or over 110 mmHg diastolic."
        },
        {
          "donde": "Recomendación 1.8.3 [2010, modificada 2019]",
          "texto": "Consider the need for magnesium sulfate treatment, if 1 or more of the following features of severe pre-eclampsia is present: ongoing or recurring severe headaches · visual scotomata · nausea or vomiting · epigastric pain · oliguria and severe hypertension · progressive deterioration in laboratory blood tests (such as rising creatinine or liver transaminases, or falling platelet count)."
        },
        {
          "donde": "Recomendación 1.8.4 [2010, modificada 2019]",
          "texto": "Use the Collaborative Eclampsia Trial regimen for administration of magnesium sulfate: A loading dose of 4 g should be given intravenously over 5 to 15 minutes, followed by an infusion of 1 g/hour maintained for 24 hours."
        },
        {
          "donde": "Recomendación 1.8.6 [2010, modificada 2019]",
          "texto": "Treat women with severe hypertension who are in critical care during pregnancy or after birth immediately with 1 of the following: labetalol (oral or intravenous) · oral nifedipine · intravenous hydralazine."
        },
        {
          "donde": "Recomendación 1.8.5 [2010, modificada 2019]",
          "texto": "Do not use diazepam, phenytoin or other anticonvulsants as an alternative to magnesium sulfate in women with eclampsia."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: con hipertensión grave y signos de severidad: sulfato de magnesio (4 g IV en 5–15 min y 1 g/h) más labetalol, nifedipino o hidralazina.",
        "No: es una preeclampsia con signos de gravedad e hipertensión grave: no es de manejo ambulatorio, y NICE indica tratarla de inmediato con labetalol, nifedipino oral o hidralazina IV.",
        "No: con cefalea, fosfenos y epigastralgia (signos de gravedad) el magnesio se da como profilaxis, sin esperar la convulsión.",
        "No: con signos de gravedad y alteración de plaquetas y transaminasas se estabiliza y se interrumpe el embarazo; no se espera."
      ]
    },
    {
      "id": 12,
      "tipo": "diagnostico",
      "topic": "Hemorragia posparto · Atonía uterina",
      "difficulty": "dificil",
      "src": "nice_ip",
      "vignette": "Puérpera inmediata tras parto vaginal prolongado presenta <span class='hy'>sangrado vaginal abundante (&gt; 1000 mL), PA 82/50 mmHg, FC 122 lpm y útero blando por encima del ombligo</span>. ¿Causa más probable y primera medida farmacológica?",
      "options": [
        "Retención de restos placentarios · Revisión de la cavidad con legrado antes de dar uterotónicos",
        "Desgarro cervical · Sutura inmediata, dejando los uterotónicos para después",
        "Atonía uterina · Masaje uterino bimanual + oxitocina IV + ácido tranexámico",
        "Coagulopatía por consumo · Plasma fresco congelado y esperar la respuesta del útero"
      ],
      "correct": 2,
      "whyCorrect": "Útero blando por encima del ombligo tras un parto prolongado: atonía uterina. NICE indica pedir ayuda, vaciar la vejiga, masaje uterino, uterotónicos y líquidos IV; además de los uterotónicos, ácido tranexámico 1 g IV en 10 minutos, que se repite a los 30 minutos o más si sigue sangrando.",
      "pearl": "El trabajo de parto prolongado, la oxitocina durante el parto, el parto instrumentado, la cesárea y la demora en la salida de la placenta son factores de riesgo de hemorragia posparto.",
      "trap": "Dejar el ácido tranexámico para después: NICE lo indica junto con los uterotónicos.",
      "cita": [
        {
          "donde": "Recomendación 1.10.33 [2014, modificada 2023]",
          "texto": "If a woman has a postpartum haemorrhage: call for help · give immediate clinical treatment: emptying of the bladder and uterine massage and uterotonic drugs and intravenous fluids and controlled cord traction if the placenta has not yet been delivered · continuously assess blood loss and the woman's condition, and identify the source of the bleeding · consider giving supplementary oxygen (starting at 15 L/minute to obtain a target oxygen saturation of 94% to 98%, using a non-rebreathing mask with a reservoir bag)"
        },
        {
          "donde": "Recomendación 1.10.35 [2023]",
          "texto": "In addition to uterotonic drugs, give tranexamic acid (1 g by intravenous injection over 10 minutes). Repeat if necessary after at least 30 minutes for managing continuing postpartum haemorrhage."
        },
        {
          "donde": "Recomendación 1.10.30 [2007, modificada 2023]",
          "texto": "Continue to assess risk factors for postpartum haemorrhage during labour … These can include: induction or augmentation of labour with oxytocin or prostaglandins · prolonged first or second stage of labour · sepsis · oxytocin use during labour · precipitate labour · birth with forceps or ventouse · caesarean birth · shoulder dystocia · delay in delivery of the placenta."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: con útero blando por encima del ombligo lo más probable es atonía; masaje y uterotónicos van primero.",
        "No: el útero blando indica atonía y los uterotónicos no se difieren.",
        "Correcta: atonía uterina: masaje, uterotónicos y ácido tranexámico 1 g IV junto con ellos.",
        "No: es una causa menos frecuente; con útero blando lo primero es tratar la atonía y reanimar."
      ]
    },
    {
      "id": 18,
      "tipo": "conducta",
      "topic": "Ginecología · Embarazo Ectópico",
      "difficulty": "dificil",
      "src": "nice_ect",
      "vignette": "Mujer de 27 años con amenorrea de 6 semanas, <span class='hy'>dolor en fosa ilíaca izquierda, sangrado vaginal escaso y PA 84/52 mmHg, FC 120 lpm</span>. β-hCG positiva, ecografía transvaginal: útero vacío y líquido libre abundante en fondo de saco de Douglas. ¿Conducta?",
      "options": [
        "Reanimación y cirugía urgente (laparoscopia o laparotomía)",
        "Metotrexato 50 mg/m² IM en dosis única y control de β-hCG",
        "Legrado uterino obstétrico por aborto incompleto con sangrado activo",
        "Repetir β-hCG en 48 horas para verificar si se duplica antes de decidir"
      ],
      "correct": 0,
      "whyCorrect": "Es un embarazo ectópico con dolor importante, inestabilidad hemodinámica y hemoperitoneo: se reanima y se opera de urgencia. NICE indica cirugía como primera línea cuando hay dolor significativo, masa anexial de 35 mm o más, latido fetal visible o hCG de 5.000 UI/L o más; el metotrexato es solo para el ectópico no roto, sin dolor importante.",
      "pearl": "Metotrexato (NICE): sin dolor importante, ectópico no roto, masa < 35 mm, sin latido, hCG < 1.500 UI/L, sin embarazo intrauterino y con seguimiento posible. Con hCG entre 1.500 y 4.999 UI/L se puede elegir metotrexato o cirugía.",
      "trap": "Indicar metotrexato o esperar 48 horas en una paciente hipotensa con hemoperitoneo.",
      "cita": [
        {
          "donde": "Recomendación 1.15.2 [2012]",
          "texto": "Offer surgery as a first-line treatment to women who are unable to return for follow-up after methotrexate treatment or who have any of the following: an ectopic pregnancy and significant pain · an ectopic pregnancy with an adnexal mass of 35 mm or larger · an ectopic pregnancy with a fetal heartbeat visible on an ultrasound scan · an ectopic pregnancy and a serum hCG level of 5,000 IU/litre or more."
        },
        {
          "donde": "Recomendación 1.15.1",
          "texto": "Offer systemic methotrexate to women who: have no significant pain and have an unruptured tubal ectopic pregnancy with an adnexal mass smaller than 35 mm with no visible heartbeat and have a serum hCG level less than 1,500 IU/litre and do not have an intrauterine pregnancy (as confirmed on an ultrasound scan) and are able to return for follow-up."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: ectópico con dolor, inestabilidad y hemoperitoneo: reanimar y operar de urgencia.",
        "No: el metotrexato es solo para el ectópico no roto, sin dolor importante; ella está hipotensa con hemoperitoneo.",
        "No: el útero vacío con hemoperitoneo y β-hCG positiva indican un ectópico roto, no un aborto incompleto.",
        "No: esperar 48 horas en una paciente hipotensa con hemoperitoneo es la trampa; se opera de urgencia."
      ]
    },
    {
      "id": 25,
      "tipo": "conducta",
      "topic": "Hemorragia del 3er trimestre",
      "difficulty": "residencia",
      "src": "sp_previa",
      "vignette": "Gestante de 32 semanas con <span class='hy'>sangrado vaginal rojo rutilante, indoloro</span>, que empezó en reposo. Útero blando, sin contracciones, FCF 145 lpm. Signos vitales normales. ¿Qué NO debe hacerse hasta tener el diagnóstico por imagen?",
      "options": [
        "Tacto vaginal",
        "Ecografía transabdominal",
        "Monitoreo fetal continuo",
        "Canalizar una vía venosa y pedir hemograma"
      ],
      "correct": 0,
      "whyCorrect": "Un sangrado indoloro, rojo brillante y con útero relajado sugiere placenta previa. El tacto vaginal puede desencadenar una hemorragia masiva y está contraindicado hasta descartarla por ecografía.",
      "pearl": "Placenta previa: indolora, útero blando. DPPNI: dolorosa, útero hipertónico, sufrimiento fetal, a menudo con HTA o trauma.",
      "trap": "Hacer tacto vaginal de rutina ante cualquier sangrado del tercer trimestre.",
      "cita": [
        {
          "donde": "StatPearls, Placenta Previa (NBK539818)",
          "texto": "Digital cervical examination should be avoided until placenta previa has been excluded by ultrasonography because cervical manipulation may precipitate severe hemorrhage."
        },
        {
          "donde": "StatPearls, Placenta Previa (NBK539818)",
          "texto": "Transvaginal ultrasonography is the diagnostic gold standard and is safe in patients with suspected placenta previa."
        },
        {
          "donde": "StatPearls, Placenta Previa (NBK539818), History and Physical",
          "texto": "The classic presentation is a sudden episode of bright red vaginal bleeding, often referred to as a \"sentinel bleed\", occurring without preceding pain or contractions."
        }
      ],
      "porOpcion": [
        "Correcta: la manipulación del cérvix puede desencadenar una hemorragia grave si hay placenta previa.",
        "No: la ecografía es justamente lo que permite ubicar la placenta y no está contraindicada.",
        "No: vigilar la frecuencia fetal es parte del manejo de cualquier sangrado del tercer trimestre.",
        "No: asegurar un acceso venoso y medir el hemograma prepara ante una hemorragia mayor."
      ],
      "verificado": "2026-12-23"
    },
    {
      "id": "gin-c01",
      "tipo": "conducta",
      "topic": "Obstetricia · Hemorragia de la segunda mitad",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 31 años, G3P2 con dos cesáreas previas, con 31 semanas de gestación. Consulta por <span class='hy'>sangrado vaginal rojo brillante, abundante e indoloro</span> que empezó en reposo. Está hemodinámicamente estable, el útero está blando y no tiene ecografías del tercer trimestre. ¿Cuál es la conducta inicial?",
      "options": [
        "Estabilizar y ecografía para ubicar la placenta, sin tacto vaginal",
        "Tacto vaginal para evaluar la dilatación cervical y el origen del sangrado",
        "Amniotomía para acelerar el parto y disminuir el sangrado",
        "Uterotónicos y observación ambulatoria con signos de alarma"
      ],
      "correct": 0,
      "whyCorrect": "El sangrado rojo, abundante e indoloro en la segunda mitad del embarazo es típico de placenta previa. Nunca se hace tacto vaginal sin haberla descartado, porque puede desencadenar una hemorragia masiva. La prioridad es estabilizar a la madre y luego la ecografía (transabdominal y, si se sospecha placenta o vasa previa, transvaginal, que es segura).",
      "pearl": "Placenta previa: sangrado rojo, indoloro, recurrente, útero blando. DPPNI: sangrado oscuro y escaso o ausente, con dolor, útero hipertónico y compromiso fetal.",
      "trap": "Hacer el tacto vaginal «para saber cuánto ha dilatado» antes de saber dónde está la placenta.",
      "cita": [
        {
          "donde": "Hemorragias de la segunda mitad del embarazo",
          "texto": "En ninguna circunstancia debe realizarse tacto vaginal sin haber excluido previamente la presencia de placenta previa, debido al riesgo significativo de desencadenar una hemorragia masiva"
        },
        {
          "donde": "Hemorragias de la segunda mitad del embarazo",
          "texto": "La manifestación clínica característica de la placenta previa es el sangrado vaginal de inicio súbito, con sangre roja brillante, generalmente abundante e indoloro"
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "Correcta: estabilizar y ubicar la placenta con ecografía, nunca tacto vaginal antes.",
        "No: el tacto vaginal sin descartar placenta previa puede desencadenar una hemorragia masiva.",
        "No: antes de cualquier maniobra hay que estabilizar y ubicar la placenta con ecografía.",
        "No: el sangrado abundante en la segunda mitad exige estabilizar y ubicar la placenta, no manejo ambulatorio."
      ]
    },
    {
      "id": "gin-c02",
      "topic": "Obstetricia · Oligohidramnios",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "tipo": "datos",
      "vignette": "Mujer de 27 años, primigestante, con 36 semanas de embarazo. En la ecografía de control el <span class='hy'>bolsillo vertical máximo mide 1,5 cm</span>; el crecimiento fetal es normal, no hay malformaciones, las membranas están íntegras y la monitoría es reactiva. Según la ACOG, ¿en qué momento se considera terminar este embarazo?",
      "options": [
        "Entre las 36 y las 37 + 6 semanas, por la vía que corresponda",
        "A las 41 semanas si persiste el hallazgo en la ecografía",
        "Solo si aparece restricción del crecimiento fetal en el seguimiento",
        "Inmediatamente, por cesárea, por el riesgo de compresión del cordón"
      ],
      "correct": 0,
      "whyCorrect": "Es un oligohidramnios aislado (idiopático): BVM menor de 2 cm sin malformaciones, restricción del crecimiento ni ruptura de membranas. Por recomendación de la ACOG se considera terminar el embarazo entre las 36 y las 37 + 6 semanas. El oligohidramnios no contraindica el parto vaginal, y en el trabajo de parto se necesita monitoreo fetal continuo por el riesgo de compresión del cordón.",
      "pearl": "Oligohidramnios: BVM < 2 cm o ILA < 5 cm. Se prefiere el BVM porque reduce intervenciones innecesarias sin aumentar los riesgos perinatales.",
      "trap": "Indicar cesárea por el oligohidramnios: la vía la definen las condiciones obstétricas habituales.",
      "cita": [
        {
          "donde": "Oligohidramnios en embarazo único, ¿cómo abordar este hallazgo?",
          "texto": "por recomendación ACOG se considera la terminación entre las 36 y las 37 + 6 semanas de embarazo"
        },
        {
          "donde": "Oligohidramnios en embarazo único, ¿cómo abordar este hallazgo?",
          "texto": "El oligohidramnios no contraindica el parto vaginal, y la vía de finalización del embarazo va a estar determinada por las condiciones obstétricas habituales."
        },
        {
          "donde": "Oligohidramnios en embarazo único, ¿cómo abordar este hallazgo?",
          "texto": "se diagnostica cuando el índice de líquido amniótico (ILA) es <5 cm o cuando el bolsillo vertical máximo (BVM) mide menos de 2 cm"
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "Correcta: oligohidramnios aislado: terminar entre las 36 y las 37 + 6 semanas (ACOG).",
        "No: la ACOG considera terminar entre las 36 y las 37 + 6 semanas, no esperar a las 41.",
        "No: con oligohidramnios aislado se considera terminar entre las 36 y las 37 + 6 semanas, sin esperar otro hallazgo.",
        "No: el oligohidramnios no contraindica el parto vaginal; la vía la definen las condiciones obstétricas."
      ]
    },
    {
      "id": "gin-c03",
      "tipo": "diagnostico",
      "topic": "Ginecología · Hiperprolactinemia",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 30 años con esquizofrenia en tratamiento con risperidona desde hace 8 meses. Consulta por <span class='hy'>amenorrea de 4 meses y galactorrea</span>. Prueba de embarazo negativa, TSH y creatinina normales. Prolactina: <span class='hy'>85 µg/L</span>. ¿Cuál es la causa más probable de la hiperprolactinemia?",
      "options": [
        "Hiperprolactinemia por el antipsicótico",
        "Macroprolactinoma",
        "Síndrome de ovario poliquístico",
        "Efecto de tallo por un tumor no funcionante"
      ],
      "correct": 0,
      "whyCorrect": "Los antipsicóticos y los antidepresivos son las causas farmacológicas más comunes de hiperprolactinemia. Con valores menores de 200 µg/L se deben considerar causas distintas al prolactinoma (medicamentos, falla renal, enfermedad hepática, hipotiroidismo); la resonancia de silla turca se pide si esas causas se descartaron o si la prolactina supera 200 µg/L.",
      "pearl": "Prolactina > 200 µg/L o causas secundarias descartadas → resonancia de silla turca con contraste. Tratamiento del prolactinoma: agonistas dopaminérgicos (cabergolina).",
      "trap": "Pedir de entrada la resonancia por una prolactina de 85 en una paciente con antipsicótico: primero se buscan las causas secundarias.",
      "cita": [
        {
          "donde": "Hiperprolactinemia: diagnóstico y tratamiento actual",
          "texto": "Los más comunes son los antipsicóticos y los antidepresivos, y su mecanismo principal se debe a la reducción en la transmisión de la dopamina y el aumento de la transmisión de la serotonina"
        },
        {
          "donde": "Hiperprolactinemia: diagnóstico y tratamiento actual",
          "texto": "En aquellos pacientes con valores menores a 200 µg/L deberían considerarse otras causas diferentes a los prolactinomas, incluidos los medicamentos, falla renal, enfermedad hepática, hipotiroidismo, entre otros."
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "Correcta: los antipsicóticos son de las causas farmacológicas más comunes, y la prolactina es menor de 200 µg/L.",
        "No: con prolactina menor de 200 µg/L se consideran primero causas distintas al prolactinoma, como los medicamentos.",
        "No: la paciente toma risperidona; los antipsicóticos son la causa farmacológica más común de hiperprolactinemia.",
        "No: con prolactina menor de 200 µg/L y un antipsicótico, primero se piensa en la causa farmacológica."
      ]
    },
    {
      "id": "gin-c04",
      "tipo": "conducta",
      "topic": "Obstetricia · Pérdida gestacional recurrente",
      "difficulty": "dificil",
      "src": "udea_gin26",
      "vignette": "Mujer de 33 años con <span class='hy'>tres pérdidas gestacionales</span> antes de la semana 10. El estudio muestra <span class='hy'>anticoagulante lúpico positivo en dos determinaciones separadas por 12 semanas</span>; útero, TSH y anticuerpos antiperoxidasa normales. Desea un nuevo embarazo. ¿Qué tratamiento le ofreces?",
      "options": [
        "Aspirina antes de la concepción y heparina profiláctica con embarazo viable",
        "Solo progesterona vaginal desde la concepción hasta la semana 12",
        "Prednisona más inmunoglobulina intravenosa durante el primer trimestre",
        "Heparina a dosis plenas durante todo el embarazo, sin aspirina"
      ],
      "correct": 0,
      "whyCorrect": "Con síndrome antifosfolípido el tratamiento estándar es aspirina en dosis bajas (81 a 100 mg al día), idealmente desde antes de la concepción, más heparina (de bajo peso molecular o no fraccionada) en dosis profilácticas desde que se confirma un embarazo viable.",
      "pearl": "La pérdida gestacional recurrente se define desde 2 pérdidas. Aspirina y heparina NO mejoran los nacidos vivos en la pérdida recurrente inexplicada; sí se usan en el síndrome antifosfolípido.",
      "trap": "Extender la conclusión de los ensayos en pérdida inexplicada (ALIFE2) a la paciente con síndrome antifosfolípido, que sí se beneficia.",
      "cita": [
        {
          "donde": "Pérdida gestacional recurrente: un enfoque basado en la evidencia",
          "texto": "el tratamiento estándar consiste en la combinación de aspirina a dosis bajas (ej. 81 - 100 mg/día), iniciada idealmente antes de la concepción, y heparina (heparina de bajo peso molecular o no fraccionada) a dosis profilácticas, iniciada al confirmar un embarazo viable"
        },
        {
          "donde": "Pérdida gestacional recurrente: un enfoque basado en la evidencia",
          "texto": "ha demostrado de manera concluyente que el uso de aspirina, heparina o su combinación no mejora las tasas de nacidos vivos en mujeres con PGR inexplicada"
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "Correcta: síndrome antifosfolípido: aspirina desde antes de concebir y heparina profiláctica con embarazo viable.",
        "No: el tratamiento estándar en el síndrome antifosfolípido es aspirina más heparina.",
        "No: el tratamiento estándar en el síndrome antifosfolípido es aspirina en dosis bajas más heparina profiláctica.",
        "No: en el síndrome antifosfolípido obstétrico se combina aspirina con heparina profiláctica; la dosis plena es para el antecedente trombótico."
      ]
    },
    {
      "id": "gin-c05",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Hipertensión posparto",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 25 años en el <span class='hy'>día 6 posparto</span> de un parto vaginal sin complicaciones; sus presiones fueron normales durante todo el embarazo. Consulta por cefalea intensa y visión borrosa. PA <span class='hy'>166/108 mmHg</span>, repetida 164/110 mmHg. Plaquetas 168.000, creatinina 0,7. ¿Cuál es el diagnóstico?",
      "options": [
        "Preeclampsia posparto con criterios de severidad",
        "Migraña desencadenada por la falta de sueño",
        "Hipertensión crónica no diagnosticada",
        "Cefalea pospunción dural"
      ],
      "correct": 0,
      "whyCorrect": "La preeclampsia posparto aparece entre las 48 horas y las 6 semanas después del parto, aun sin hipertensión en el embarazo (de novo). Una PA de 160/110 o más con síntomas neurológicos es de severidad: antihipertensivo de acción rápida en 30 a 60 minutos (labetalol IV, hidralazina IV o nifedipino oral) y sulfato de magnesio, obligatorio con síntomas neurológicos.",
      "pearl": "Hasta el 78 % de las eclampsias del posparto ocurren en mujeres sin hipertensión diagnosticada en el embarazo: toma la presión a toda puérpera que consulte, sea por lo que sea.",
      "trap": "Pensar que el riesgo terminó con el parto, o atribuir la cefalea a la anestesia o a la falta de sueño sin tomar la presión.",
      "cita": [
        {
          "donde": "Trastorno hipertensivo de aparición en el posparto",
          "texto": "una cifra de ≥160/110 mmHg, de aparición entre las 48 horas a 6 semanas posparto"
        },
        {
          "donde": "Trastorno hipertensivo de aparición en el posparto",
          "texto": "Sulfato de magnesio: su uso es obligatorio en preeclampsia grave con síntomas neurológicos."
        },
        {
          "donde": "Trastorno hipertensivo de aparición en el posparto",
          "texto": "hasta el 78 % de las mujeres que desarrollan eclampsia en este periodo no presentaron hipertensión diagnosticada durante la gestación"
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "Correcta: PA de 160/110 o más entre las 48 horas y las 6 semanas posparto, con síntomas neurológicos: preeclampsia posparto severa.",
        "No: atribuir la cefalea al sueño sin mirar la presión es la trampa; aquí hay 166/108 y 164/110 mmHg.",
        "No: tuvo presiones normales en todo el embarazo; la preeclampsia posparto puede aparecer de novo.",
        "No: fue un parto vaginal y no se menciona anestesia; atribuir la cefalea a la anestesia sin mirar la presión es la trampa."
      ]
    },
    {
      "id": "gin-c06",
      "tipo": "conducta",
      "topic": "Obstetricia · Infección intraamniótica",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 24 años, 39 semanas, en trabajo de parto con 6 cm de dilatación y membranas rotas hace 14 horas. Temperatura oral de <span class='hy'>38,4 °C, que persiste a los 30 minutos</span>, y <span class='hy'>frecuencia cardiaca fetal basal de 168 lpm</span>, sin desaceleraciones. ¿Cuál es la conducta?",
      "options": [
        "Cesárea inmediata por la infección intraamniótica",
        "Acetaminofén y vigilar; antibiótico solo si la fiebre llega a 39 °C",
        "Esperar el parto y dar antibiótico solo al recién nacido si nace con fiebre o taquicardia",
        "Antibiótico IV y seguir el trabajo de parto; cesárea solo si hay otra indicación"
      ],
      "correct": 3,
      "whyCorrect": "Hay fiebre materna (38 a 38,9 °C que persiste a los 30 minutos) con taquicardia fetal: infección intraamniótica sospechada. Se inicia antibiótico intraparto (un esquema es ampicilina con gentamicina). La infección intraamniótica aislada no justifica la cesárea: la vía se individualiza.",
      "pearl": "Infección intraamniótica sospechada: fiebre intraparto + leucocitosis, drenaje cervical purulento o taquicardia fetal. Confirmada: líquido amniótico positivo o histología placentaria.",
      "trap": "Hacer cesárea «para sacar al bebé del ambiente infectado»: no mejora los desenlaces y suma morbilidad materna.",
      "cita": [
        {
          "donde": "Infección e inflamación intraamniótica: enfoque diagnóstico y terapéutico",
          "texto": "La infección intraamniótica sospechada se basa en criterios clínicos e incluye fiebre materna intraparto asociada a uno o más de los siguientes hallazgos: leucocitosis materna, drenaje cervical purulento o taquicardia fetal."
        },
        {
          "donde": "Infección e inflamación intraamniótica: enfoque diagnóstico y terapéutico",
          "texto": "La infección intraamniótica (IAI) aislada no suele justificar la realización de una cesárea, por lo que la vía del parto debe individualizarse según el contexto clínico."
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "No: la infección intraamniótica aislada no justifica la cesárea; la vía se individualiza.",
        "No: hay fiebre de 38 a 38,9 °C persistente con taquicardia fetal: se inicia antibiótico intraparto ya.",
        "No: con infección intraamniótica sospechada se inicia antibiótico intraparto a la madre.",
        "Correcta: antibiótico intraparto y seguir el trabajo de parto; cesárea solo por otra indicación."
      ]
    },
    {
      "id": "gin-c07",
      "tipo": "conducta",
      "topic": "Ginecología · Endometriosis",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 26 años con dismenorrea progresiva y dispareunia profunda de 3 años de evolución. No desea embarazo por ahora. La <span class='hy'>ecografía de mapeo para endometriosis</span> muestra un nódulo en el ligamento uterosacro izquierdo, sin endometriomas. ¿Cuál es el tratamiento de primera línea?",
      "options": [
        "Laparoscopia diagnóstica para confirmar la enfermedad antes de tratar",
        "Análogos de GnRH por 6 meses como tratamiento inicial",
        "Anticonceptivos combinados continuos o progestinas, más analgésicos",
        "Histerectomía con salpingooforectomía bilateral para resolver el dolor"
      ],
      "correct": 2,
      "whyCorrect": "Hoy el diagnóstico se hace con la ecografía de mapeo (sensibilidad 93 %, especificidad 96 %) o con resonancia; no hace falta laparoscopia para empezar a tratar. En la paciente con dolor que no busca embarazo, la primera línea es la supresión hormonal continua con anticonceptivos combinados o solo progestinas; los análogos o antagonistas de GnRH son de segunda línea.",
      "pearl": "Endometriosis con dolor y deseo de embarazo o falla del manejo médico: considerar cirugía con preservación de la fertilidad y asesoría (criopreservación).",
      "trap": "Exigir una laparoscopia diagnóstica antes de tratar: retrasa el tratamiento, y la imagen de mapeo tiene alto rendimiento.",
      "cita": [
        {
          "donde": "Qué hay de nuevo en endometriosis",
          "texto": "Con ecografía de mapeo para endometriosis (sensibilidad de 93 % y especificidad del 96 %) o con resonancia magnética"
        },
        {
          "donde": "Qué hay de nuevo en endometriosis",
          "texto": "para las pacientes con endometriosis y dolor pélvico que no buscan un embarazo, la terapia de primera línea es la supresión hormonal con anticonceptivos combinados de estrógeno y progestina o solo progestinas, de forma continua. También está como segunda línea los análogos o antagonistas de la GnRH."
        }
      ],
      "verificado": "2026-11-17",
      "porOpcion": [
        "No: la ecografía de mapeo o la resonancia bastan; exigir laparoscopia retrasa el tratamiento.",
        "No: los análogos o antagonistas de GnRH son de segunda línea.",
        "Correcta: supresión hormonal continua con anticonceptivos combinados o progestinas, de primera línea.",
        "No: la primera línea en quien tiene dolor y no busca embarazo es la supresión hormonal."
      ]
    },
    {
      "id": "gin-c08",
      "tipo": "conducta",
      "topic": "Salud mental perinatal · Depresión posparto",
      "difficulty": "residencia",
      "src": "udea_psiq26",
      "vignette": "Mujer de 27 años, 5 semanas después del parto. En el control dice que llora a diario, no disfruta nada y no puede cuidar a su bebé; la escala de Edimburgo sale alta y refiere <span class='hy'>pensamientos de hacerse daño</span>. ¿Qué haces?",
      "options": [
        "Tranquilizarla: es tristeza posparto y se resuelve sola",
        "Suspender la lactancia y empezar un antidepresivo sin control",
        "Repetir la escala de Edimburgo en el próximo control",
        "Remitir a salud mental con enfoque perinatal"
      ],
      "correct": 3,
      "whyCorrect": "Hay depresión con deterioro funcional e ideación autolesiva: se remite a salud mental o psiquiatría con enfoque perinatal. El tamizaje con el test de Whooley y la escala de Edimburgo hace parte de la ruta materno perinatal.",
      "pearl": "Remitir con enfoque perinatal: depresión o ansiedad moderada a grave, deterioro funcional, ideación autolesiva o suicida, antecedente psiquiátrico, sustancias o trauma reciente.",
      "trap": "Llamarlo «tristeza posparto» y esperar: con ideación autolesiva hay que actuar hoy.",
      "cita": [
        {
          "donde": "Comenzar bien la vida: salud mental perinatal y prevención de trastornos del neurodesarrollo",
          "texto": "Remitir a salud mental o psiquiatra con enfoque perinatal cuando la mujer presente depresión o ansiedad moderada grave o con deterioro funcional, ideación autolesiva o suicida, antecedente psiquiátrico relevante, uso de sustancias psicoactivas, trauma reciente."
        },
        {
          "donde": "Comenzar bien la vida: salud mental perinatal y prevención de trastornos del neurodesarrollo",
          "texto": "a partir del uso de herramientas como el test de Whooley y la escala de depresión de Edimburgo"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: con deterioro funcional e ideación autolesiva no es tristeza posparto; hay que actuar hoy.",
        "No: lo indicado es remitir a salud mental con enfoque perinatal.",
        "No: con ideación autolesiva no se espera al próximo control.",
        "Correcta: depresión con deterioro funcional e ideación autolesiva: remitir con enfoque perinatal."
      ]
    },
    {
      "id": "gin-c09",
      "tipo": "conducta",
      "topic": "Obstetricia · Chagas en el embarazo",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 24 años, 22 semanas de gestación, de un municipio priorizado para Chagas. La tamización con prueba rápida y la confirmación son positivas. Está <span class='hy'>asintomática, con ECG normal</span>: es una infección en fase crónica. ¿Qué haces con el tratamiento antiparasitario?",
      "options": [
        "Benznidazol desde ya, para evitar la transmisión congénita",
        "Nifurtimox en el tercer trimestre, cuando ya terminó la organogénesis",
        "No tratar en el embarazo; tratar al terminar la lactancia",
        "No tratarla, porque la fase crónica no tiene tratamiento"
      ],
      "correct": 2,
      "whyCorrect": "La infección crónica no justifica tratamiento durante el embarazo, por riesgos de teratogenicidad inciertos y efectos adversos. Se trata después de la lactancia exclusiva, y el recién nacido expuesto se sigue para confirmar o descartar la transmisión congénita, cuyo tratamiento precoz es altamente efectivo.",
      "pearl": "Chagas en la gestante: tratar en el embarazo solo la fase aguda o la reactivación con compromiso del SNC o miocarditis. Benznidazol 5 a 8 mg/kg/día cada 12 horas por 60 días.",
      "trap": "Tratarla en el embarazo «para proteger al bebé»: en la fase crónica no está indicado.",
      "cita": [
        {
          "donde": "Enfermedad de Chagas: ¿qué hacer?",
          "texto": "No justifica el tratamiento en infección en fase crónica durante el embarazo dado riesgos de teratogenicidad inciertos y efectos adversos."
        },
        {
          "donde": "Enfermedad de Chagas: ¿qué hacer?",
          "texto": "La tamización durante el embarazo en municipios priorizados es una oportunidad para la detección de esta infección y el tratamiento posterior a la lactancia exclusiva."
        },
        {
          "donde": "Enfermedad de Chagas: ¿qué hacer?",
          "texto": "En los recién nacidos expuestos a la enfermedad el seguimiento descartará o confirmará la transmisión congénita para la cual el tratamiento precoz es altamente efectivo."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: la infección crónica no justifica tratamiento durante el embarazo.",
        "No: en fase crónica no se trata en ningún trimestre del embarazo, por riesgos de teratogenicidad inciertos.",
        "Correcta: no tratar en el embarazo; tratar después de la lactancia y seguir al recién nacido.",
        "No: la fase crónica sí se trata, pero después de la lactancia exclusiva."
      ]
    },
    {
      "id": "gin-c10",
      "tipo": "conducta",
      "topic": "Ginecología · Preservación de la fertilidad",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 29 años, sin hijos, a quien acaban de diagnosticar cáncer de mama. La quimioterapia empezará <span class='hy'>en dos semanas</span> y ella quiere tener hijos en el futuro. ¿Qué es lo indicado?",
      "options": [
        "Esperar a terminar la quimioterapia y valorar la reserva ovárica",
        "Solo análogos de la GnRH durante la quimioterapia para proteger los ovarios",
        "Aplazar la quimioterapia hasta completar dos ciclos de estimulación",
        "Remitir ya a reproducción: estimulación y vitrificar ovocitos"
      ],
      "correct": 3,
      "whyCorrect": "La preservación de la fertilidad se discute al momento del diagnóstico, y la ventana hasta el tratamiento oncológico define la estrategia. Con dos semanas, la estimulación en cualquier fase del ciclo (random-start) permite vitrificar ovocitos sin retrasar la quimioterapia. Los análogos de la GnRH son complementarios, no sustitutivos.",
      "pearl": "Ovocitos, embriones y tejido ovárico: métodos bien establecidos. Remitir no obliga a preservar; no preservar es válido si es informado y documentado.",
      "trap": "Confiar solo en los análogos de la GnRH, o retrasar la quimioterapia para preservar.",
      "cita": [
        {
          "donde": "Preservación de la fertilidad en mujeres con cáncer",
          "texto": "La preservación de la fertilidad se debe discutir temprano, idealmente al momento de hacer el diagnóstico de cáncer"
        },
        {
          "donde": "Preservación de la fertilidad en mujeres con cáncer",
          "texto": "La supresión ovárica con análogos de la GnRH puede ser complementaria, no sustitutiva"
        },
        {
          "donde": "Preservación de la fertilidad en mujeres con cáncer",
          "texto": "Dado que el inicio de quimioterapia estaba programado en dos semanas, se inició estimulación ovárica en esquema random-start"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: la preservación se discute al diagnóstico; después de la quimioterapia ya no protege la fertilidad.",
        "No: los análogos de la GnRH son complementarios, no sustitutivos.",
        "No: con estimulación random-start se vitrifican ovocitos sin retrasar la quimioterapia.",
        "Correcta: remitir ya; con dos semanas, estimulación random-start y vitrificación de ovocitos."
      ]
    },
    {
      "id": "gin-c11",
      "tipo": "conducta",
      "topic": "Cardio-obstetricia · Vía del parto",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 30 años con una cardiopatía congénita corregida, en clase funcional I, con 36 semanas de un embarazo normal. Feto cefálico, sin indicaciones obstétricas de cesárea. ¿Cómo y cuándo planeas el parto?",
      "options": [
        "Parto vaginal a término; cesárea solo por indicación obstétrica",
        "Cesárea programada a las 37 semanas por la cardiopatía",
        "Inducir ya a las 36 semanas para evitar la sobrecarga del tercer trimestre",
        "Cesárea con anestesia general para evitar el pujo"
      ],
      "correct": 0,
      "whyCorrect": "Programar una cesárea solo porque hay cardiopatía es un error común. Se favorece el parto vaginal a término: menos pérdida de sangre y menos sepsis posquirúrgica. La cesárea se reserva para indicaciones obstétricas o situaciones cardíacas específicas, como una aorta de más de 45 mm en Marfan o una falla cardíaca aguda intratable.",
      "pearl": "La mayoría de las cardiópatas pueden tener un embarazo exitoso con estratificación del riesgo (mWHO, CARPREG II).",
      "trap": "Creer que la cardiopatía obliga a un parto prematuro y por cesárea.",
      "cita": [
        {
          "donde": "Desmintiendo mitos en obstetricia: algunos aspectos que se deben saber sobre cardiopatía y embarazo",
          "texto": "La recomendación actual es favorecer el parto vaginal a término, ya que se asocia con menores pérdidas hemáticas y un menor riesgo de sepsis posquirúrgica."
        },
        {
          "donde": "Desmintiendo mitos en obstetricia: algunos aspectos que se deben saber sobre cardiopatía y embarazo",
          "texto": "La cesárea queda reservada para indicaciones estrictamente obstétricas o situaciones cardíacas específicas (ej. diámetro aórtico >45 mm en Marfan o falla cardíaca aguda intratable)."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: parto vaginal a término; la cesárea se reserva para indicaciones obstétricas o cardíacas específicas.",
        "No: programar una cesárea solo porque hay cardiopatía es un error común.",
        "No: se favorece el parto vaginal a término; la cardiopatía no obliga a un parto prematuro.",
        "No: la cesárea se reserva para indicaciones obstétricas o cardíacas específicas, y aquí no las hay."
      ]
    },
    {
      "id": "gin-c12",
      "tipo": "conducta",
      "topic": "Cardio-obstetricia · Válvula mecánica",
      "difficulty": "dificil",
      "src": "udea_gin26",
      "vignette": "Mujer de 33 años con válvula mitral mecánica, anticoagulada con <span class='hy'>warfarina 3 mg al día</span> con INR en meta, que tiene 7 semanas de embarazo. En su hospital no miden anti-Xa. ¿Qué haces con la anticoagulación?",
      "options": [
        "Cambiar a enoxaparina en dosis fijas sin control de niveles",
        "Suspender toda anticoagulación en el primer trimestre",
        "Cambiar a aspirina sola hasta la semana 13",
        "Seguir con warfarina, por su dosis menor de 5 mg al día"
      ],
      "correct": 3,
      "whyCorrect": "Los antagonistas de la vitamina K son los más eficaces para prevenir la trombosis valvular, cuya mortalidad supera el 80 %. Con una dosis de warfarina menor de 5 mg al día, el riesgo de embriopatía es bajo (menor de 3 %). La heparina de bajo peso molecular solo es alternativa con niveles de anti-Xa (0,8 a 1,2) y ajuste semanal; sin ese control está contraindicada.",
      "pearl": "Válvula mecánica en el embarazo: la decisión es individualizada y compartida, priorizando la seguridad valvular materna.",
      "trap": "Pasar a heparina en dosis fijas sin anti-Xa: se asocia a altas tasas de trombosis valvular.",
      "cita": [
        {
          "donde": "Desmintiendo mitos en obstetricia: algunos aspectos que se deben saber sobre cardiopatía y embarazo",
          "texto": "si la dosis de warfarina necesaria para mantener la meta de anticoagulación en estas pacientes es <5 mg/ día, el riesgo de embriopatía es bajo (<3 %)."
        },
        {
          "donde": "Desmintiendo mitos en obstetricia: algunos aspectos que se deben saber sobre cardiopatía y embarazo",
          "texto": "se contraindica el uso de HBPM si no se dispone de dichos niveles."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: sin niveles de anti-Xa la heparina de bajo peso molecular está contraindicada.",
        "No: la trombosis de la válvula mecánica tiene una mortalidad mayor de 80 %; no se suspende la anticoagulación.",
        "No: la anticoagulación más eficaz para prevenir la trombosis valvular es el antagonista de la vitamina K.",
        "Correcta: con warfarina menor de 5 mg al día el riesgo de embriopatía es bajo (menor de 3 %)."
      ]
    },
    {
      "id": "gin-c13",
      "tipo": "conducta",
      "topic": "Cardio-obstetricia · Anticoncepción",
      "difficulty": "basica",
      "src": "udea_gin26",
      "vignette": "Mujer de 27 años con una cardiopatía con riesgo trombótico, en el posparto inmediato de un parto vaginal. No desea otro embarazo por ahora y pide un método. ¿Qué le ofreces?",
      "options": [
        "Anticonceptivo oral combinado desde la semana 3",
        "Parche combinado de estrógeno y progestina",
        "Anillo vaginal combinado mensual",
        "DIU de levonorgestrel desde el posparto"
      ],
      "correct": 3,
      "whyCorrect": "En cardio-obstetricia la planificación familiar es una intervención de seguridad. Se ofrecen métodos de larga duración, como el DIU de levonorgestrel, que evitan el riesgo trombótico de los estrógenos. La asesoría empieza desde el control prenatal e incluye la vasectomía de la pareja.",
      "pearl": "Cardiópata: LARC sin estrógenos (DIU de levonorgestrel, implante).",
      "trap": "Pensar que la anticoncepción es insegura o ineficaz en cardiópatas y no ofrecer nada.",
      "cita": [
        {
          "donde": "Desmintiendo mitos en obstetricia: algunos aspectos que se deben saber sobre cardiopatía y embarazo",
          "texto": "Se deben ofrecer métodos de larga duración (LARC), como el dispositivo intrauterino (DIU) de levonorgestrel, que evitan los riesgos trombóticos de los estrógenos."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: los estrógenos tienen riesgo trombótico; se ofrecen métodos de larga duración sin estrógenos.",
        "No: es un método combinado con estrógenos, que tienen riesgo trombótico.",
        "No: es un método combinado con estrógenos, que tienen riesgo trombótico.",
        "Correcta: DIU de levonorgestrel, de larga duración y sin el riesgo trombótico de los estrógenos."
      ]
    },
    {
      "id": "gin-c14",
      "tipo": "conducta",
      "topic": "Cardio-obstetricia · Lactancia",
      "difficulty": "basica",
      "src": "udea_gin26",
      "vignette": "Puérpera de 31 años con cardiopatía, en tratamiento con metoprolol y warfarina. Quiere amamantar y pregunta si puede. ¿Qué le dices?",
      "options": [
        "Que suspenda la lactancia mientras tome warfarina",
        "Que amamante solo si suspende el metoprolol",
        "Que cambie la warfarina por heparina para poder amamantar",
        "Que puede amamantar sin cambiar los fármacos"
      ],
      "correct": 3,
      "whyCorrect": "La lactancia es posible y debe fomentarse por sus beneficios metabólicos. La mayoría de los betabloqueadores, antihipertensivos y anticoagulantes, incluidas la warfarina y la heparina, pasan muy poco a la leche y son seguros para el lactante.",
      "pearl": "El puerperio es el periodo de mayor inestabilidad hemodinámica en la cardiópata: la vigilancia no termina a las 6 semanas.",
      "trap": "Suspender la lactancia por los medicamentos cardíacos.",
      "cita": [
        {
          "donde": "Desmintiendo mitos en obstetricia: algunos aspectos que se deben saber sobre cardiopatía y embarazo",
          "texto": "La mayoría de los betabloqueadores, antihipertensivos y anticoagulantes (incluyendo la warfarina y la heparina) tienen un paso mínimo a la leche materna y son seguros para el lactante."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: la warfarina pasa muy poco a la leche y es segura para el lactante.",
        "No: la mayoría de los betabloqueadores pasan muy poco a la leche y son seguros.",
        "No: tanto la warfarina como la heparina son seguras en la lactancia; no hace falta cambiar.",
        "Correcta: puede amamantar; estos fármacos pasan muy poco a la leche y son seguros."
      ]
    },
    {
      "id": "gin-c15",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Ecografía intraparto",
      "difficulty": "dificil",
      "src": "udea_gin26",
      "vignette": "Primigestante en el segundo periodo del parto, con 2 horas de pujo sin descenso claro. La ecografía transperineal muestra un <span class='hy'>ángulo de progresión de 98°</span>. ¿Cómo lo interpretas?",
      "options": [
        "Alto riesgo de fracaso del parto vaginal",
        "Cabeza encajada: aplicar fórceps sin más estudios",
        "Progreso normal: darle una hora más de pujo",
        "El ángulo de progresión no sirve en el segundo periodo"
      ],
      "correct": 0,
      "whyCorrect": "El ángulo de progresión (entre el eje del pubis y la tangente al cráneo fetal) predice el resultado del parto. Un ángulo de 120° a 140° o más suele predecir un parto vaginal exitoso; uno menor de 105° se asocia a alto riesgo de fracaso y necesidad de cesárea. La estación 0 corresponde a unos 116°.",
      "pearl": "Ecografía intraparto: más objetiva que el tacto para la posición y la estación de la cabeza fetal.",
      "trap": "Instrumentar con una cabeza alta: con menos de 105° el riesgo de fracaso es alto.",
      "cita": [
        {
          "donde": "Ecografía intraparto: ¿nueva herramienta para evaluar el progreso del parto?",
          "texto": "Un AoP mayor a 120° - 140° suele predecir un parto vaginal exitoso, mientras que un Un AoP menor a 105° se asocia a un alto riesgo de fracaso en el parto y la necesidad de cesárea"
        },
        {
          "donde": "Ecografía intraparto: ¿nueva herramienta para evaluar el progreso del parto?",
          "texto": "la estación fetal de 0 corresponde a una AoP de 116°"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: un ángulo de progresión menor de 105° se asocia a alto riesgo de fracaso del parto vaginal.",
        "No: con un ángulo menor de 105° la cabeza está alta; instrumentar es la trampa.",
        "No: un ángulo de 98° está por debajo de 105°: alto riesgo de fracaso, no progreso normal.",
        "No: el ángulo de progresión predice el resultado del parto."
      ]
    },
    {
      "id": "gin-c16",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Cardiopatías fetales",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Gestante de 28 años, sin antecedentes. En la ecografía de las 12 semanas la <span class='hy'>translucencia nucal mide 3,8 mm</span>; el cariotipo resulta normal. ¿Qué estudio cardíaco del feto indicas?",
      "options": [
        "Ninguno, porque el cariotipo es normal",
        "Solo la ecografía de detalle de las 20 semanas",
        "Ecocardiografía fetal especializada",
        "Ecocardiograma al recién nacido"
      ],
      "correct": 2,
      "whyCorrect": "Una translucencia nucal por encima del percentil 99 o de 3,5 mm siempre es indicación de ecocardiografía fetal: se asocia a trisomías 21 y 18 y a cardiopatías, aunque no haya anomalías cromosómicas.",
      "pearl": "Otras indicaciones de ecocardiografía fetal: anomalía en la vista de cuatro cámaras o en los tractos de salida, arritmias fetales, fiebre o ciertas infecciones maternas en el primer trimestre.",
      "trap": "Descartar el riesgo cardíaco porque el cariotipo salió normal.",
      "cita": [
        {
          "donde": "Cardiopatías fetales ¿cuándo sospecharlas?",
          "texto": "Translucencia nucal aumentada: en percentil > 99 o 3.5mm siempre se debe realizar ecocardiografía fetal ya que se asocia a trisomía 21, 18 y alteraciones cardíacas, aunque no presenten anomalías cromosómicas."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: una translucencia nucal de 3,5 mm o más se asocia a cardiopatías aunque el cariotipo sea normal.",
        "No: con translucencia nucal de 3,5 mm o más siempre se indica ecocardiografía fetal.",
        "Correcta: translucencia nucal de 3,5 mm o más: ecocardiografía fetal siempre.",
        "No: la ecocardiografía se indica en el feto, no se espera al nacimiento."
      ]
    },
    {
      "id": "gin-c17",
      "tipo": "conducta",
      "topic": "Ginecología · Mola hidatiforme",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 24 años con sangrado en el primer trimestre. La ecografía muestra un patrón en <span class='hy'>«tormenta de nieve» sin embrión</span> y la β-hCG está muy por encima de lo esperado para la edad gestacional. Desea tener hijos. ¿Cómo se evacúa el útero?",
      "options": [
        "Inducción con misoprostol y luego legrado",
        "Metotrexato antes de cualquier evacuación",
        "Histerectomía abdominal total",
        "Aspiración por succión"
      ],
      "correct": 3,
      "whyCorrect": "Es una mola completa. Se evacúa preferiblemente por aspiración por succión. Las prostaglandinas se desaconsejan porque aumentan la hemorragia y, al parecer, la neoplasia trofoblástica posmolar. La histerectomía se reserva para mayores de 40 años o sin deseo reproductivo.",
      "pearl": "Después de evacuar: β-hCG cada 1 a 2 semanas hasta que sea indetectable, y anticoncepción confiable (no DIU) durante la vigilancia.",
      "trap": "Usar misoprostol para «ablandar el cuello» antes de evacuar una mola.",
      "cita": [
        {
          "donde": "Enfermedad Trofoblástica Gestacional",
          "texto": "El tratamiento de la mola hidatiforme se basa en la evacuación uterina, preferiblemente mediante aspiración por succión (legrado por aspiración) (1, 5)."
        },
        {
          "donde": "Enfermedad Trofoblástica Gestacional",
          "texto": "El uso de prostaglandinas está desaconsejado, ya que se asocia con mayor riesgo de hemorragia y parece haber mayor incidencia de neoplasia trofoblástica gestacional (NTG) pos molar (2, 5)."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: las prostaglandinas se desaconsejan en la mola: más hemorragia y, al parecer, más neoplasia posmolar.",
        "No: el tratamiento de la mola es la evacuación uterina, preferiblemente por aspiración.",
        "No: la histerectomía se reserva para mayores de 40 años o sin deseo reproductivo; ella desea hijos.",
        "Correcta: evacuación por aspiración por succión."
      ]
    },
    {
      "id": "gin-c18",
      "tipo": "diagnostico",
      "topic": "Ginecología · Neoplasia trofoblástica posmolar",
      "difficulty": "dificil",
      "src": "udea_gin26",
      "vignette": "Mujer de 30 años a quien se evacuó una mola completa hace 5 semanas. Controles de β-hCG en los días 1, 7, 14 y 21: <span class='hy'>1.850, 1.820, 1.870 y 1.840 UI/L</span>. Radiografía de tórax normal. ¿Qué tiene?",
      "options": [
        "Evolución normal: seguir midiendo cada mes",
        "Un nuevo embarazo intrauterino",
        "Neoplasia trofoblástica por meseta de β-hCG",
        "Restos molares: repetir el legrado de rutina"
      ],
      "correct": 2,
      "whyCorrect": "Cuatro valores consecutivos (días 1, 7, 14 y 21) que varían 10 % o menos cumplen el criterio FIGO de meseta: es una neoplasia trofoblástica gestacional posmolar.",
      "pearl": "Criterios FIGO: meseta (4 valores, variación ≤10 %), aumento ≥10 % en 3 valores (días 1, 7 y 14), β-hCG detectable más de 6 meses después, o histología de coriocarcinoma.",
      "trap": "Esperar a que «baje sola»: una β-hCG que no desciende tras la evacuación ya es neoplasia.",
      "cita": [
        {
          "donde": "Enfermedad Trofoblástica Gestacional",
          "texto": "Meseta de β-hCG Al menos cuatro valores consecutivos medidos en los días 1, 7, 14 y 21, con una variación ≤10%. Aumento de β-hCG Incremento ≥10% en tres valores consecutivos medidos en los días 1, 7 y 14."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: cuatro valores consecutivos que varían 10 % o menos son una meseta: ya es neoplasia.",
        "No: tras la evacuación de una mola, una β-hCG que no desciende cumple el criterio de neoplasia trofoblástica.",
        "Correcta: meseta de β-hCG en los días 1, 7, 14 y 21 (criterio FIGO): neoplasia trofoblástica posmolar.",
        "No: la meseta de β-hCG cumple el criterio FIGO de neoplasia trofoblástica."
      ]
    },
    {
      "id": "gin-c19",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Hemorragia posparto: definición",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Puérpera de 2 horas tras parto vaginal. En la bolsa colectora calibrada se han medido <span class='hy'>350 mL</span>. FC 108 lpm, PA 98/58 mmHg. ¿Cómo la clasificas?",
      "options": [
        "No es hemorragia porque no llega a 500 mL medidos",
        "Sangrado normal del puerperio: revalorar a las 6 horas",
        "Solo cuenta como hemorragia si supera los 1.000 mL",
        "Hemorragia posparto, por 300 mL o más con signos anormales"
      ],
      "correct": 3,
      "whyCorrect": "La OMS define hemorragia posparto como 300 mL o más medidos con cualquier signo hemodinámico anormal (pulso >100, índice de choque >1, PAS <100 o PAD <60), o 500 mL o más, lo que ocurra primero en las primeras 24 horas.",
      "pearl": "La vigilancia es especialmente estrecha en las 2 primeras horas tras el parto.",
      "trap": "Esperar a los 500 mL cuando ya hay taquicardia o hipotensión.",
      "cita": [
        {
          "donde": "Puntos clave en el manejo de la hemorragia obstétrica grave",
          "texto": "pérdida de sanguínea medida objetivamente de ≥300 mL sumado a cualquier signo hemodinámico anormal (pulso >100 lpm, índice de choque >1, presión arterial sistólica <100 mmHg o presión arterial diastólica <60 mmHg), o sangrado medido objetivamente de ≥500 mL, lo que ocurra primero en las 24 horas posteriores al nacimiento"
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: 300 mL o más con un signo hemodinámico anormal ya es hemorragia posparto.",
        "No: tiene 350 mL medidos con pulso mayor de 100 y PAD menor de 60: es hemorragia posparto.",
        "No: la OMS la define desde 300 mL con signos anormales o 500 mL.",
        "Correcta: 300 mL o más medidos con un signo hemodinámico anormal: hemorragia posparto."
      ]
    },
    {
      "id": "gin-c20",
      "tipo": "conducta",
      "topic": "Obstetricia · Hemorragia grave: fibrinógeno",
      "difficulty": "dificil",
      "src": "udea_gin26",
      "vignette": "Puérpera con hemorragia posparto grave en reanimación. Recibió oxitocina y ácido tranexámico. El laboratorio reporta <span class='hy'>fibrinógeno de 140 mg/dL</span>. ¿Qué es lo más adecuado para corregirlo con menos volumen?",
      "options": [
        "Más cristaloides hasta normalizar la presión",
        "Plasma fresco congelado como única fuente de fibrinógeno",
        "Crioprecipitado o concentrado de fibrinógeno",
        "Esperar el control de 6 horas"
      ],
      "correct": 2,
      "whyCorrect": "El fibrinógeno por debajo de 200 mg/dL es el punto crítico para transfundir. El crioprecipitado (15 g/L) y el concentrado (20 g/L) lo reponen con mucho menos volumen que el plasma (2,5 g/L). Además, más líquidos diluyen el fibrinógeno.",
      "pearl": "Ácido tranexámico: 1 g en 10 minutos; si sigue sangrando a los 30 minutos, una segunda dosis de 1 g.",
      "trap": "Reanimar con grandes volúmenes de cristaloides: entre más volumen, menor fibrinógeno.",
      "cita": [
        {
          "donde": "Puntos clave en el manejo de la hemorragia obstétrica grave",
          "texto": "En todos estos casos, el punto de corte crítico indicativo de transfusión es 200 mg/dl. El fibrinógeno puede ser corregido de tres formas que tienen concentraciones distintas: con plasma, que tiene 2,5 g/l; crioprecipitado, que tiene 15 g/l; o también con concentrado de fibrinógeno, que trae 20 g/l."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: más volumen diluye el fibrinógeno.",
        "No: el plasma tiene solo 2,5 g/L de fibrinógeno; requiere mucho más volumen.",
        "Correcta: el crioprecipitado (15 g/L) y el concentrado (20 g/L) lo reponen con menos volumen.",
        "No: el fibrinógeno está por debajo de 200 mg/dL, el punto crítico para transfundir."
      ]
    },
    {
      "id": "gin-c21",
      "tipo": "conducta",
      "topic": "Ginecología · Masa anexial",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 63 años, posmenopáusica, con distensión abdominal. La ecografía muestra una <span class='hy'>masa anexial multilocular sólida irregular de 12 cm, con ascitis</span>. ¿Qué haces?",
      "options": [
        "Repetir ecografía en 3 meses",
        "Laparoscopia de quistectomía en su hospital",
        "Remitir a ginecología oncológica",
        "CA-125 y repetir la ecografía en 6 semanas antes de remitir"
      ],
      "correct": 2,
      "whyCorrect": "Cumple reglas M de IOTA (tumor multilocular sólido irregular de 100 mm o más y ascitis): alto riesgo de malignidad. Las lesiones de alto riesgo, O-RADS 4 o 5, deben operarse por ginecología oncológica para una citorreducción correcta.",
      "pearl": "Índice de riesgo de malignidad (IRM) de 200 o más: punto de corte para remitir.",
      "trap": "Operarla en un centro sin ginecología oncológica o hacer seguimiento expectante.",
      "cita": [
        {
          "donde": "Abordaje de la masa anexial: ¿cuándo observar, cuándo operar?",
          "texto": "M1 Tumor sólido irregular M2 Presencia de ascitis M3 Al menos 4 estructuras papilares M4 Tumor multilocular sólido irregular (diámetro mayor ≥100 mm)"
        },
        {
          "donde": "Abordaje de la masa anexial: ¿cuándo observar, cuándo operar?",
          "texto": "Deben ser operadas específicamente por ginecología oncológica todas las pacientes con lesiones de alto riesgo o quienes tengan evidencia clínica de enfermedad avanzada"
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: cumple reglas M de IOTA con ascitis: alto riesgo de malignidad; no se espera.",
        "No: las lesiones de alto riesgo deben operarse por ginecología oncológica.",
        "Correcta: alto riesgo de malignidad: remitir a ginecología oncológica.",
        "No: una masa sólida irregular con ascitis es sospechosa de malignidad y se remite a ginecología oncológica sin esperar."
      ]
    },
    {
      "id": "gin-c22",
      "tipo": "datos",
      "topic": "Anticoncepción · Lactancia y acetato de medroxiprogesterona",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 26 años, lactancia exclusiva, a las <span class='hy'>3 semanas posparto</span>. Pide la inyección trimestral de acetato de medroxiprogesterona. Según los criterios médicos de elegibilidad de la OMS, ¿qué categoría tiene?",
      "options": [
        "Categoría 4: contraindicada",
        "Categoría 3: solo si no hay otra opción",
        "Categoría 2: se puede usar",
        "Categoría 1 desde el primer día"
      ],
      "correct": 2,
      "whyCorrect": "La OMS 2025 pasó el acetato de medroxiprogesterona de depósito en lactantes del posparto de categoría 3 a 2: la evidencia no confirmó que afecte la lactogénesis ni al recién nacido.",
      "pearl": "En ese mismo periodo, los métodos combinados con estrógeno siguen en categoría 4; después de las 6 semanas, los de solo progestágeno son categoría 1.",
      "trap": "Aplicar la clasificación anterior (categoría 3) de la OMS.",
      "cita": [
        {
          "donde": "Criterios médicos de elegibilidad OMS 2025, ¿qué cambió?",
          "texto": "el cambio en la clasificación del acetato de medroxiprogesterona de depósito (inyección trimestral) de categoría 3 a categoría 2."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: la OMS 2025 la clasifica en categoría 2 en las lactantes del posparto.",
        "No: esa era la clasificación anterior; la OMS 2025 la pasó a categoría 2.",
        "Correcta: la OMS 2025 la pasó de categoría 3 a 2 en las lactantes del posparto.",
        "No: en este periodo es categoría 2; los de solo progestágeno son categoría 1 después de las 6 semanas."
      ]
    },
    {
      "id": "gin-c23",
      "tipo": "conducta",
      "topic": "Anticoncepción · Migraña con aura",
      "difficulty": "basica",
      "src": "udea_gin26",
      "vignette": "Mujer de 29 años con <span class='hy'>migraña con aura</span>, en manejo por neurología, que usa anticonceptivos orales combinados. ¿Qué le recomiendas?",
      "options": [
        "Seguir con la píldora si el aura dura menos de una hora",
        "Pasar a un anillo vaginal combinado, que tiene menos estrógeno",
        "Cambiar a DIU de cobre o solo progestágeno",
        "Bajar la dosis de etinilestradiol"
      ],
      "correct": 2,
      "whyCorrect": "En migraña con aura, todos los métodos hormonales combinados (píldora, anillo, parche) son categoría 4 por el riesgo de ataque cerebrovascular del estrógeno. Se cambia a un método sin estrógeno.",
      "pearl": "Con trombosis venosa previa en anticoagulación: los de solo progestágeno son categoría 2 y los combinados, categoría 4.",
      "trap": "Creer que el anillo o el parche evitan el riesgo: también llevan estrógeno.",
      "cita": [
        {
          "donde": "Criterios médicos de elegibilidad OMS 2025, ¿qué cambió?",
          "texto": "En mujeres con migraña con aura, los métodos hormonales combinados se clasifican como categoría 4 debido al aumento significativo del riesgo de accidente cerebrovascular asociado al estrógeno."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: en la migraña con aura todos los métodos combinados son categoría 4.",
        "No: el anillo también lleva estrógeno y es categoría 4 en la migraña con aura.",
        "Correcta: método sin estrógeno, como el DIU de cobre o uno de solo progestágeno.",
        "No: cualquier método combinado con estrógeno es categoría 4 en la migraña con aura."
      ]
    },
    {
      "id": "gin-c24",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Lesiones ocultas del suelo pélvico",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Primípara de 32 años, 8 semanas después de un <span class='hy'>parto con fórceps</span>, siente «bulto y peso en la vagina». La episiotomía cicatrizó bien. Al tacto, el puborrectal no se ancla en el pubis derecho y el <span class='hy'>hiato mide 5 cm</span>. ¿Qué sigue?",
      "options": [
        "Tranquilizar: el periné está íntegro",
        "Pesario y control en un año",
        "Colporrafia posterior inmediata",
        "Ecografía 3D/4D transperineal"
      ],
      "correct": 3,
      "whyCorrect": "Sospecha de avulsión del elevador del ano, una lesión oculta bajo un periné que se ve sano. Con hiato mayor de 4 cm o falta de contracción, se hace ecografía 3D/4D transperineal, el patrón de oro, y luego fisioterapia de suelo pélvico.",
      "pearl": "Las lesiones ocultas afectan a 1 de cada 3 mujeres tras su primer parto vaginal; fórceps, segunda fase prolongada y feto de más de 4.000 g aumentan el riesgo.",
      "trap": "Descartar lesión porque la episiotomía y el esfínter se ven bien.",
      "cita": [
        {
          "donde": "Lesiones ocultas del suelo pélvico en el posparto: el trauma invisible",
          "texto": "Ecografía 3D/4D transperineal se considera en la actualidad, el \"Gold Standard\" para el tamizaje de lesiones ocultas postparto."
        },
        {
          "donde": "Lesiones ocultas del suelo pélvico en el posparto: el trauma invisible",
          "texto": "¿se observa un hiato >4 cm o falta de contracción voluntaria? - SÍ: realizar Ecografía 3D/4D de suelo pélvico."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: la avulsión del elevador es una lesión oculta bajo un periné que se ve sano.",
        "No: primero se confirma la lesión con ecografía 3D/4D transperineal.",
        "No: primero se confirma la lesión con ecografía 3D/4D transperineal, el patrón de oro.",
        "Correcta: hiato mayor de 4 cm: ecografía 3D/4D transperineal, el patrón de oro."
      ]
    },
    {
      "id": "gin-c25",
      "tipo": "datos",
      "topic": "Ginecología · Tamización de mama en alto riesgo",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 32 años cuya <span class='hy'>hermana tuvo cáncer de mama a los 39 años</span>. Sin estudio genético. ¿Desde cuándo inicia la mamografía?",
      "options": [
        "A los 50 años, igual que la población general sin riesgo",
        "A los 40 años, cuando haya pasado la edad del caso índice",
        "Ya: 10 años antes del caso índice, no antes de los 30",
        "Solo con ecografía si aparece un nódulo palpable o dolor"
      ],
      "correct": 2,
      "whyCorrect": "En parientes en primer grado se inicia la mamografía 10 años antes de la edad del caso índice (aquí 29), pero no antes de los 30: le corresponde ya. En alto riesgo se complementa con resonancia contrastada anual.",
      "pearl": "También es alto riesgo la radiación a la pared torácica entre los 10 y 30 años (p. ej., linfoma de Hodgkin).",
      "trap": "Esperar a los 40 o 50 años por no tener mutación demostrada.",
      "cita": [
        {
          "donde": "Tamización para cáncer de mama en grupos especiales",
          "texto": "Tradicionalmente se ha recomendado que las parientes inicien tamización mamográfica 10 años antes de la edad de presentación en el caso índice, pero no antes de los 30 años."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: con una pariente en primer grado se inicia 10 años antes de la edad del caso índice.",
        "No: se inicia 10 años antes de la edad del caso índice (aquí 29), pero no antes de los 30: le corresponde ya.",
        "Correcta: 10 años antes del caso índice y no antes de los 30: le corresponde ya.",
        "No: la tamización en alto riesgo es con mamografía (y resonancia), no solo ante síntomas."
      ]
    },
    {
      "id": "gin-c26",
      "tipo": "datos",
      "topic": "Obstetricia · Anticoagulación periparto",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Gestante con trombosis venosa profunda en este embarazo, con <span class='hy'>enoxaparina en dosis terapéutica</span>. Tiene cesárea programada a las 39 semanas. ¿Cuándo aplica la última dosis?",
      "options": [
        "La mañana de la cesárea",
        "24 horas antes",
        "12 horas antes",
        "Una semana antes, sin puente"
      ],
      "correct": 1,
      "whyCorrect": "Con HBPM en dosis intermedias o terapéuticas, la última dosis es 24 horas antes del procedimiento; con dosis bajas (profilácticas), 12 horas antes.",
      "pearl": "Válvula mecánica con warfarina: pasar a heparina al menos 2 semanas antes del parto y a HNF IV 36 horas antes; suspenderla 4 a 6 horas antes.",
      "trap": "Usar el intervalo de la dosis profiláctica (12 horas) con dosis terapéuticas.",
      "cita": [
        {
          "donde": "Anticoagulación periparto: ¿cuándo suspender, ¿cuándo actuar?",
          "texto": "las pacientes con HBPM en dosis bajas toman su última dosis 12 horas antes del procedimiento; las pacientes con HBPM en dosis intermedias o terapéuticas toman su última dosis 24 horas antes del procedimiento."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: con dosis terapéuticas la última dosis es 24 horas antes.",
        "Correcta: con HBPM en dosis terapéuticas, la última dosis es 24 horas antes.",
        "No: 12 horas antes es para dosis profilácticas.",
        "No: la última dosis terapéutica es 24 horas antes del procedimiento."
      ]
    },
    {
      "id": "gin-c27",
      "tipo": "diagnostico",
      "topic": "Ginecología · Terapia hormonal masculinizante",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Hombre transgénero de 27 años, con testosterona hace 2 años. En el control, <span class='hy'>hematocrito de 54 %</span>. ¿Qué efecto adverso es y qué riesgo implica?",
      "options": [
        "Anemia dilucional sin importancia clínica en este momento",
        "Eritrocitosis con riesgo trombótico",
        "Déficit de hierro por menstruación",
        "Hepatotoxicidad por testosterona que obliga a suspenderla"
      ],
      "correct": 1,
      "whyCorrect": "La eritrocitosis (hematocrito mayor de 50 %) es quizá el efecto adverso más frecuente de la testosterona en hombres transgénero y aumenta el riesgo de eventos trombóticos y cardiovasculares.",
      "pearl": "En la terapia feminizante el principal riesgo es tromboembólico; se prefiere estradiol (oral o transdérmico) en lugar del etinilestradiol.",
      "trap": "Ignorar el hematocrito por creer que un valor «masculino» es normal.",
      "cita": [
        {
          "donde": "Terapia Hormonal en la Población Transgénero",
          "texto": "La eritrocitosis (hematocrito >50 %) es tal vez el efecto secundario más frecuente en los hombres transgénero y confieren un mayor riesgo de eventos trombóticos o cardiovasculares."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: un hematocrito de 54 % es eritrocitosis, no anemia.",
        "Correcta: eritrocitosis (hematocrito mayor de 50 %), con riesgo trombótico y cardiovascular.",
        "No: un hematocrito de 54 % es eritrocitosis, no déficit de hierro.",
        "No: el efecto adverso es la eritrocitosis (hematocrito mayor de 50 %)."
      ]
    },
    {
      "id": "gin-c28",
      "tipo": "diagnostico",
      "topic": "Control prenatal · Diabetes gestacional",
      "difficulty": "basica",
      "src": "res3280",
      "vignette": "Gestante de 26 años, sin factores de riesgo, con glucemia en ayunas normal en el primer trimestre. Está en la <span class='hy'>semana 25</span>. ¿Qué prueba le corresponde ahora según la ruta materno perinatal?",
      "options": [
        "Ninguna: su glucemia inicial del primer trimestre fue normal",
        "Hemoglobina glicosilada",
        "Curva de tolerancia oral con 75 g",
        "Glucemia en ayunas cada mes"
      ],
      "correct": 2,
      "whyCorrect": "La ruta materno perinatal indica la prueba de tolerancia oral a la glucosa con 75 g entre las semanas 24 y 28, aunque la glucemia inicial haya sido normal.",
      "pearl": "Otras pruebas por semana: ecografía de detalle 18–23 + 6; hemograma en la 28; cultivo rectovaginal para estreptococo del grupo B entre la 35 y la 37.",
      "trap": "Omitir la curva porque la glucemia del primer trimestre fue normal.",
      "cita": [
        {
          "donde": "Resolución 3280 de 2018 · Ruta materno perinatal, control prenatal",
          "texto": "Prueba de tolerancia oral a la glucosa (PTOG) con 75 gramos (g) de glucosa. Realizar entre la semana 24 y 28 de gestación."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la curva se hace entre las semanas 24 y 28 aunque la glucemia inicial haya sido normal.",
        "No: la ruta materno perinatal indica la curva de tolerancia oral con 75 g.",
        "Correcta: curva de tolerancia oral con 75 g entre las semanas 24 y 28.",
        "No: la prueba indicada entre las semanas 24 y 28 es la curva de tolerancia oral con 75 g."
      ]
    },
    {
      "id": "gin-c29",
      "tipo": "datos",
      "topic": "Control prenatal · Aspirina para preeclampsia",
      "difficulty": "residencia",
      "src": "res3280",
      "vignette": "Gestante de 41 años, <span class='hy'>primigestante</span>, sana, en la semana 11. Sin hipertensión, diabetes ni enfermedad renal. ¿Le indicas ácido acetilsalicílico?",
      "options": [
        "No: no tiene ningún criterio de alto riesgo para preeclampsia",
        "Sí: 75 a 100 mg desde la semana 12 hasta el parto",
        "Sí, pero solo desde la semana 20, cuando aparece la hipertensión",
        "No: la aspirina se evita en mayores de 40"
      ],
      "correct": 1,
      "whyCorrect": "Tiene dos factores de riesgo moderado (primer embarazo y 40 años o más). Con un criterio de alto riesgo o con dos o más moderados, se indica ácido acetilsalicílico de 75 a 100 mg desde la semana 12 hasta el día del parto.",
      "pearl": "Alto riesgo (basta uno): trastorno hipertensivo en un embarazo previo, enfermedad renal crónica, lupus o síndrome antifosfolípido, diabetes 1 o 2, hipertensión crónica.",
      "trap": "Exigir un criterio de alto riesgo y olvidar que dos moderados también lo indican.",
      "cita": [
        {
          "donde": "Resolución 3280 de 2018 · Ruta materno perinatal",
          "texto": "Prescripción de ácido acetil salicílico de 75 a 100 mg, a partir de la semana 12 de gestación y hasta el día del parto en mujeres con un criterio de alto riesgo"
        },
        {
          "donde": "Resolución 3280 de 2018 · Nota 125",
          "texto": "Criterios de riesgo moderado para Preeclampsia: • Primer embarazo. • Edad de 40 años o más. • Intervalo intergenésico mayor a 10 años. • Índice de masa corporal mayor o igual a 35 kg/m² en la primera visita. • Antecedentes familiares de preeclampsia. • Embarazo múltiple."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: no tiene criterios de alto riesgo, pero sí dos moderados (primer embarazo y 40 años o más), y eso también indica aspirina.",
        "Correcta: con dos o más criterios moderados, ácido acetilsalicílico de 75 a 100 mg desde la semana 12 hasta el parto.",
        "No: la aspirina se inicia a partir de la semana 12, para prevenir; no se espera a la hipertensión.",
        "No: tener 40 años o más es un criterio de riesgo para preeclampsia, no una contraindicación."
      ]
    },
    {
      "id": "gin-c30",
      "tipo": "datos",
      "topic": "Control prenatal · Ácido fólico",
      "difficulty": "basica",
      "src": "res3280",
      "vignette": "Mujer de 29 años que planea un embarazo. Su primer hijo nació con <span class='hy'>espina bífida</span>. ¿Qué dosis de ácido fólico le indicas?",
      "options": [
        "0,4 mg al día, como a toda gestante",
        "4 mg al día",
        "1 mg al día solo desde la semana 12",
        "No requiere: el riesgo no se repite"
      ],
      "correct": 1,
      "whyCorrect": "El ácido fólico previene los defectos del tubo neural: 0,4 mg al día en general, y 4 mg al día en alto riesgo, como el antecedente de un hijo con espina bífida.",
      "pearl": "Calcio 1.200 mg al día desde la semana 14 para reducir el riesgo de preeclampsia.",
      "trap": "Dar la dosis estándar a quien tiene un hijo previo con defecto del tubo neural.",
      "cita": [
        {
          "donde": "Resolución 3280 de 2018 · Ruta materno perinatal, suplementación",
          "texto": "0.4 mg día, en alto riesgo de defectos del tubo neural, la dosis es de 4 mg."
        },
        {
          "donde": "Resolución 3280 de 2018 · Ruta materno perinatal, suplementación",
          "texto": "Calcio: suplencia con calcio 1.200 mg/día a partir de la semana 14 para disminuir el riesgo de preeclampsia."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: 0,4 mg es la dosis general; con un hijo previo con espina bífida es de 4 mg.",
        "Correcta: alto riesgo de defectos del tubo neural: 4 mg al día.",
        "No: en alto riesgo la dosis es de 4 mg al día.",
        "No: el antecedente de un hijo con espina bífida es de alto riesgo: 4 mg al día."
      ]
    },
    {
      "id": "gin-c31",
      "tipo": "conducta",
      "topic": "Tamizaje · Cáncer de cuello uterino",
      "difficulty": "basica",
      "src": "res3280",
      "vignette": "Mujer de 34 años, en una ciudad, que nunca se ha hecho tamizaje de cuello uterino. ¿Qué prueba y qué esquema le corresponden?",
      "options": [
        "Citología cada año hasta tener tres normales seguidas",
        "Citología cada 3 años (esquema 1-3-3)",
        "Inspección visual con ácido acético y lugol cada 3 años",
        "Prueba de ADN-VPH; si es negativa, cada 5 años"
      ],
      "correct": 3,
      "whyCorrect": "Entre los 30 y 65 años el tamizaje es con prueba de ADN del VPH de alto riesgo, en esquema 1-5-5 ante resultados negativos. La citología (1-3-3) es para las de 25 a 29 años. La inspección visual es solo para mujeres de 30 a 50 años en zonas dispersas.",
      "pearl": "Si la prueba de ADN-VPH es positiva, se hace citología de triaje.",
      "trap": "Seguir con citología anual por costumbre en una mujer mayor de 30.",
      "cita": [
        {
          "donde": "Resolución 3280 de 2018 · Tamización de cáncer de cuello uterino",
          "texto": "Citología: La tamización con citología se debe realizar en las mujeres de 25 a 29 años de edad en esquema 1 – 3 - 3 (cada 3 años) ante resultados negativos."
        },
        {
          "donde": "Resolución 3280 de 2018 · Tamización de cáncer de cuello uterino",
          "texto": "Pruebas de ADN del Virus de Papiloma Humano: La tamización con las pruebas que detectan el ADN de los virus del papiloma humano (VPH) de alto riesgo, se deben realizar a todas las mujeres entre 30 y 65 años de edad, con un esquema 1-5- 5 (cada 5 años) ante resultados negativos."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la citología anual con tres normales no es el esquema de la Resolución 3280; además, a los 34 años no se tamiza con citología.",
        "No: la citología 1-3-3 es para las mujeres de 25 a 29 años.",
        "No: la inspección visual es solo para mujeres de 30 a 50 años en zonas dispersas; ella vive en una ciudad.",
        "Correcta: de 30 a 65 años, prueba de ADN-VPH de alto riesgo, cada 5 años si es negativa (1-5-5)."
      ]
    },
    {
      "id": "gin-c32",
      "tipo": "conducta",
      "topic": "Obstetricia · Estreptococo del grupo B",
      "difficulty": "basica",
      "src": "nejm_gbs26",
      "vignette": "Gestante de 38 semanas en trabajo de parto, con <span class='hy'>cultivo rectovaginal positivo para estreptococo del grupo B</span> a las 36 semanas. Sin alergias. ¿Qué profilaxis intraparto le das?",
      "options": [
        "Ninguna si no tiene fiebre ni ruptura prolongada de membranas",
        "Penicilina G IV (ampicilina como alternativa)",
        "Clindamicina oral desde la semana 36 hasta el parto",
        "Antibiótico solo al recién nacido"
      ],
      "correct": 1,
      "whyCorrect": "La profilaxis antibiótica intraparto previene la enfermedad temprana por estreptococo del grupo B. El tratamiento de elección es la penicilina G, y la ampicilina es una alternativa aceptable. Sin profilaxis, cerca de la mitad de los hijos de madres colonizadas se colonizan y el 1 a 2 % hace enfermedad invasiva.",
      "pearl": "Ruta materno perinatal (Res. 3280): cultivo rectal y vaginal entre las semanas 35 y 37.",
      "trap": "Omitir la profilaxis porque la madre está afebril.",
      "cita": [
        {
          "donde": "NEJM 2026, estreptococo del grupo B",
          "texto": "The best available treatment for infections is penicillin G, with ampicillin an acceptable alternative."
        },
        {
          "donde": "NEJM 2026, estreptococo del grupo B",
          "texto": "In the absence of intrapartum antibiotic prophylaxis, approximately half the infants born to colonized parturient persons are colonized at surface sites, and invasive disease develops in 1 to 2%."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: con cultivo positivo se da profilaxis intraparto aunque esté afebril.",
        "Correcta: penicilina G IV intraparto; ampicilina como alternativa aceptable.",
        "No: la profilaxis es intraparto, con penicilina G o ampicilina.",
        "No: la profilaxis intraparto a la madre previene la enfermedad temprana del recién nacido."
      ]
    },
    {
      "id": "gin-c33",
      "tipo": "datos",
      "topic": "Obstetricia · Sífilis en el embarazo",
      "difficulty": "residencia",
      "src": "jama_sifilis25",
      "vignette": "Una gestante tuvo la prueba de sífilis negativa en su primer control prenatal. ¿Cuándo más debe tamizarse según la revisión de JAMA 2025?",
      "options": [
        "No más: una prueba negativa basta",
        "En el tercer trimestre y en el parto",
        "Solo si aparece una úlcera genital",
        "Al mes del parto, en el control posparto"
      ],
      "correct": 1,
      "whyCorrect": "La revisión recomienda, como estrategia para prevenir la sífilis, tamizar a la gestante tres veces: en el primer control prenatal, en el tercer trimestre y en el parto. Así se detectan las infecciones adquiridas durante el embarazo y se previene la sífilis congénita.",
      "pearl": "El tratamiento en la gestante es la penicilina benzatínica: no hay alternativa equivalente.",
      "trap": "Confiarse de una prueba negativa al inicio del embarazo.",
      "cita": [
        {
          "donde": "JAMA 2025, sífilis",
          "texto": "(2) screening 3 times in pregnant individuals (at the first prenatal visit, during the third trimester, and at delivery)"
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: una prueba negativa al inicio no detecta la sífilis adquirida durante el embarazo.",
        "Correcta: tamizar también en el tercer trimestre y en el parto.",
        "No: el tamizaje se repite en el tercer trimestre y en el parto, sin esperar síntomas.",
        "No: el tamizaje recomendado es en el primer control, el tercer trimestre y el parto."
      ]
    },
    {
      "id": "gin-c34",
      "tipo": "conducta",
      "topic": "Obstetricia · Ruptura prematura de membranas pretérmino",
      "difficulty": "residencia",
      "src": "cto_gc",
      "vignette": "Gestante de <span class='hy'>30 semanas</span> con salida de líquido claro por vagina desde hace 3 horas, confirmada. Afebril, sin dolor, monitoría normal, sin contracciones. ¿Qué haces?",
      "options": [
        "Tacto vaginal para valorar el cuello y decidir la vía del parto ya",
        "Conducta expectante con antibiótico y sin tacto vaginal",
        "Inducir el parto de inmediato por el alto riesgo de infección materna",
        "Alta con reposo absoluto en casa y control en una semana"
      ],
      "correct": 1,
      "whyCorrect": "En la ruptura prematura de membranas pretérmino sin corioamnionitis, desprendimiento ni compromiso fetal, se opta por conducta expectante con antibiótico sistemático (7 a 10 días, que cubra ureaplasma y estreptococo del grupo B). El tacto vaginal aumenta el riesgo de infección: solo si está en trabajo de parto o se decidió terminar la gestación.",
      "pearl": "Al ingreso: cultivo vaginorrectal para estreptococo del grupo B y monitoría para detectar taquicardia fetal.",
      "trap": "Hacer tacto vaginal «para ver cómo está el cuello».",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Ginecología y Obstetricia",
          "texto": "Dado que el tacto vaginal incrementa el riesgo de infección, únicamente debe realizarse si la paciente se halla en trabajo de parto o si se ha decidido finalizar la gestación."
        },
        {
          "donde": "Manual CTO 14.ª ed., Ginecología y Obstetricia",
          "texto": "Se recomienda el tratamiento antibiótico sistemático en el manejo expectante de la RPM pretérmino por sus beneficios a corto plazo en la morbilidad materno neonatal."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: el tacto vaginal aumenta el riesgo de infección; solo se hace en trabajo de parto o si se decidió terminar la gestación.",
        "Correcta: sin corioamnionitis, desprendimiento ni compromiso fetal: conducta expectante con antibiótico sistemático y sin tacto.",
        "No: sin signos de infección ni compromiso fetal a las 30 semanas, se opta por conducta expectante.",
        "No: el manejo expectante empieza al ingreso con antibiótico sistemático, cultivo para estreptococo del grupo B y monitoría; no es reposo en casa."
      ]
    },
    {
      "id": "gin-c35",
      "tipo": "conducta",
      "topic": "Obstetricia · Neuroprotección fetal",
      "difficulty": "residencia",
      "src": "cto_gc",
      "vignette": "Gestante de <span class='hy'>29 semanas</span> en trabajo de parto pretérmino que no se detuvo; el parto parece inminente. Además de los corticoides, ¿qué le das para proteger al feto?",
      "options": [
        "Sulfato de magnesio como neuroprotector",
        "Progesterona vaginal diaria hasta la semana 36",
        "Indometacina en dosis alta para frenar las contracciones",
        "Sulfato de magnesio solo si desarrolla preeclampsia"
      ],
      "correct": 0,
      "whyCorrect": "Cuando se prevé un parto inminente antes de las 32 semanas, se recomienda sulfato de magnesio como neuroprotector: los prematuros cuyas madres lo recibieron tienen menos parálisis cerebral.",
      "pearl": "El magnesio aquí no es tocolítico ni anticonvulsivante: es neuroprotección fetal.",
      "trap": "Omitir el magnesio por no tener preeclampsia.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Ginecología y Obstetricia",
          "texto": "Se recomienda utilizar el sulfato de magnesio como neuroprotector, cuando se prevea un parto inminente antes de las 32 semanas de gestación."
        },
        {
          "donde": "Manual CTO 14.ª ed., Ginecología y Obstetricia",
          "texto": "Sulfato de magnesio: los recién nacidos prematuros nacidos de madres que han recibido sulfato de magnesio antes del parto tienen menos probabilidad de presentar parálisis cerebral, gracias a su efecto neuroprotector."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "Correcta: parto inminente antes de las 32 semanas: sulfato de magnesio como neuroprotector (menos parálisis cerebral).",
        "No: ante un parto inminente antes de las 32 semanas, lo que se recomienda para proteger al feto es el sulfato de magnesio.",
        "No: el trabajo de parto no se detuvo y el parto es inminente: lo que falta es la neuroprotección, no otro tocolítico.",
        "No: como neuroprotector se indica en parto pretérmino inminente aunque no haya preeclampsia."
      ]
    },
    {
      "id": "gin-c36",
      "tipo": "conducta",
      "topic": "Ginecología · Trichomonas vaginalis",
      "difficulty": "basica",
      "src": "cto_gc",
      "vignette": "Mujer de 26 años con <span class='hy'>leucorrea amarillo-verdosa espumosa</span>, prurito y disuria. Se confirma Trichomonas vaginalis. ¿Qué parte del tratamiento es básica para evitar la reinfección?",
      "options": [
        "Óvulos de clotrimazol por 7 días y crema vulvar",
        "Tratar también a la pareja sexual",
        "Duchas vaginales diarias con antiséptico por un mes",
        "Repetir la citología y el frotis en un mes para confirmar"
      ],
      "correct": 1,
      "whyCorrect": "La leucorrea espumosa es característica de Trichomonas vaginalis. Se trata con metronidazol, y el tratamiento de las parejas sexuales es básico para evitar síntomas y prevenir reinfecciones.",
      "pearl": "Tricomoniasis: es una infección de transmisión sexual; vaginosis bacteriana: no lo es.",
      "trap": "Tratar solo a la paciente y que vuelva a infectarse.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Ginecología y Obstetricia",
          "texto": "La leucorrea claramente espumosa es un signo característico de Trichomonas vaginalis. El tratamiento de las parejas sexuales es básico para evitar síntomas y prevenir reinfecciones."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la tricomoniasis se trata con metronidazol, no con antimicóticos.",
        "Correcta: tratar a la pareja sexual es básico para prevenir la reinfección.",
        "No: lo básico para evitar la reinfección es tratar a la pareja sexual.",
        "No: lo básico para evitar la reinfección es tratar a la pareja sexual."
      ]
    },
    {
      "id": "gin-c37",
      "tipo": "conducta",
      "topic": "Ginecología · Vaginosis bacteriana asintomática",
      "difficulty": "residencia",
      "src": "cto_gc",
      "vignette": "Mujer de 32 años, no gestante, asintomática, en cuya citología de rutina se informa <span class='hy'>flora sugestiva de vaginosis bacteriana</span>. ¿Qué haces?",
      "options": [
        "Metronidazol oral a ella y a su pareja por 7 días",
        "No tratar: solo se tratan las sintomáticas",
        "Clindamicina vaginal por 7 días aunque no tenga síntomas",
        "Repetir la citología con cultivo de flujo vaginal en 1 mes"
      ],
      "correct": 1,
      "whyCorrect": "La vaginosis bacteriana es un síndrome polimicrobiano por descenso de lactobacilos, a menudo asintomático; no es una infección de transmisión sexual. Solo deben tratarse las sintomáticas, y no se trata a la pareja.",
      "pearl": "Vaginosis: flujo grisáceo con olor a pescado, sin inflamación.",
      "trap": "Tratar a la pareja o a la mujer asintomática.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Ginecología y Obstetricia",
          "texto": "La Trichomonas vaginalis es responsable de un 80% de vaginosis bacteriana (VB) asintomática, pero solo deben tratarse las VB sintomáticas."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: no se trata a la pareja (no es una infección de transmisión sexual) ni a la mujer asintomática.",
        "Correcta: la vaginosis bacteriana solo se trata si da síntomas.",
        "No: cambiar de fármaco o de vía no cambia la regla: sin síntomas no se trata.",
        "No: sin síntomas la conducta no cambia (solo se tratan las sintomáticas), así que repetir estudios no aporta."
      ]
    },
    {
      "id": "gin-c38",
      "tipo": "conducta",
      "topic": "Ginecología · Sangrado posmenopáusico con tamoxifeno",
      "difficulty": "dificil",
      "src": "cto_gc",
      "vignette": "Mujer de 61 años con cáncer de mama en <span class='hy'>tratamiento con tamoxifeno</span>, con metrorragia posmenopáusica. La ecografía transvaginal muestra un endometrio de 3 mm. ¿Qué haces?",
      "options": [
        "Tranquilizar: con 3 mm el endometrio es fino y no se estudia",
        "Histeroscopia con biopsia de endometrio",
        "Repetir la ecografía transvaginal en 6 meses",
        "Suspender el tamoxifeno y observar si el sangrado cede"
      ],
      "correct": 1,
      "whyCorrect": "En la mujer con tamoxifeno y metrorragia posmenopáusica se hace histeroscopia con biopsia endometrial sin importar lo que muestre la ecografía, porque en ella la ecografía tiene baja sensibilidad y especificidad. El tamoxifeno aumenta el riesgo de cáncer de endometrio.",
      "pearl": "Los cortes ecográficos del grosor endometrial tampoco aplican a quien sangra durante la terapia hormonal.",
      "trap": "Confiarse de un endometrio fino en la ecografía de una paciente con tamoxifeno.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Ginecología y Obstetricia",
          "texto": "Está indicada una HSC con biopsia endometrial en mujeres en tratamiento con tamoxifeno que presenten una metrorragia posmenopáusica, independientemente de los hallazgos de la ecografía vaginal por la baja sensibilidad y especificidad de la misma."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: con tamoxifeno la ecografía tiene baja sensibilidad y especificidad; un endometrio fino no la descarta.",
        "Correcta: con tamoxifeno y metrorragia, histeroscopia con biopsia sin importar la ecografía.",
        "No: se indica histeroscopia con biopsia sin importar la ecografía.",
        "No: el sangrado con tamoxifeno exige histeroscopia con biopsia."
      ]
    },
    {
      "id": "gin-c39",
      "tipo": "diagnostico",
      "topic": "Ginecología · Sangrado uterino anormal en la perimenopausia",
      "difficulty": "basica",
      "src": "maturitas_sua24",
      "vignette": "Mujer de 48 años con <span class='hy'>sangrado menstrual abundante e irregular</span> desde hace 6 meses. Prueba de embarazo negativa; el especuloscopio no muestra lesiones del cuello ni de la vagina. ¿Cuál es el primer estudio?",
      "options": [
        "Histerectomía diagnóstica y terapéutica",
        "Ecografía transvaginal",
        "Resonancia de pelvis como primera imagen",
        "Tratar con anticonceptivos sin estudiar"
      ],
      "correct": 1,
      "whyCorrect": "En el sangrado uterino anormal de la perimenopausia, primero se descartan causas cervicales y vaginales con especuloscopia, y el embarazo y las ITS. La ecografía transvaginal es el primer paso ideal; según sus hallazgos se planea la biopsia endometrial o la histeroscopia.",
      "pearl": "La histerosonografía con solución salina mejora la precisión para pólipos y miomas submucosos.",
      "trap": "Dar tratamiento hormonal sin descartar lesiones premalignas o malignas.",
      "cita": [
        {
          "donde": "Maturitas 2024, resumen en PubMed",
          "texto": "Cervical and vaginal causes of abnormal uterine bleeding should be excluded by speculum examination. Sexually transmitted diseases or pregnancy should be ruled out."
        },
        {
          "donde": "Maturitas 2024, resumen en PubMed",
          "texto": "Transvaginal ultrasound is an ideal first step for the evaluation of perimenopausal abnormal uterine bleeding."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: primero se estudia; la ecografía transvaginal es el primer paso.",
        "Correcta: la ecografía transvaginal es el primer paso ideal.",
        "No: el primer paso ideal es la ecografía transvaginal.",
        "No: dar hormonas sin estudiar puede pasar por alto lesiones premalignas o malignas."
      ]
    },
    {
      "id": "gin-c40",
      "tipo": "conducta",
      "topic": "Obstetricia · VIH en el embarazo: inicio del tratamiento",
      "difficulty": "basica",
      "src": "via_vih24",
      "vignette": "Gestante de 22 años, de <span class='hy'>10 semanas</span>, con <span class='hy'>dos pruebas de VIH reactivas</span> en el control prenatal. ¿Cuándo inicias la terapia antirretroviral?",
      "options": [
        "De inmediato, tras tomar la muestra de carga viral",
        "Al terminar el primer trimestre de gestación",
        "Cuando la carga viral confirme el diagnóstico de VIH",
        "En la semana 28 de gestación"
      ],
      "correct": 0,
      "whyCorrect": "Con dos pruebas reactivas se toma de inmediato la muestra para carga viral y se inicia la profilaxis de la transmisión materno infantil: el inicio de la terapia no se retrasa en la gestante.",
      "pearl": "En la gestante con dos pruebas reactivas, el tratamiento no espera al resultado de la carga viral.",
      "trap": "Esperar la carga viral que confirma el diagnóstico antes de iniciar.",
      "cita": [
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Tabla 9, escenario B",
          "texto": "Tomar muestra inmediatamente para carga viral y genotipo. Remitir a atención integral de VIH. Iniciar profilaxis para TMI de inmediato. En ningún momento se debe retardar el inicio de la TAR en la gestante."
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "Correcta: se toma la muestra y se inicia de inmediato.",
        "No: el inicio no se retrasa en la gestante, en ningún momento.",
        "No: se toma la muestra, pero no se espera su resultado para iniciar.",
        "No: el inicio no se retrasa en la gestante, en ningún momento."
      ]
    },
    {
      "id": "gin-c41",
      "tipo": "conducta",
      "topic": "Obstetricia · VIH en el embarazo: esquema",
      "difficulty": "residencia",
      "src": "via_vih24",
      "vignette": "Gestante de 26 años, de 18 semanas, <span class='hy'>sin tratamiento previo</span> para VIH y sin comorbilidades, con carga viral de <span class='hy'>250.000 copias/mL</span>. ¿Qué esquema inicias?",
      "options": [
        "Dolutegravir + abacavir/lamivudina",
        "Atazanavir/ritonavir + abacavir/lamivudina",
        "Darunavir/ritonavir + tenofovir/emtricitabina",
        "Dolutegravir + tenofovir/lamivudina"
      ],
      "correct": 3,
      "whyCorrect": "En la gestante sin experiencia previa el régimen preferido es dolutegravir/tenofovir/lamivudina; las otras opciones quedan para cuando ese régimen está contraindicado. Además, el atazanavir/ritonavir con abacavir/lamivudina se recomienda con carga viral no mayor de 100.000, y en la gestante el darunavir/ritonavir va 600/100 mg cada 12 horas.",
      "pearl": "En la gestante, el darunavir/ritonavir se da 600/100 mg cada 12 horas.",
      "trap": "Elegir un esquema de reserva cuando el preferido no está contraindicado.",
      "cita": [
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Tabla 12 (gestantes sin experiencia previa)",
          "texto": "Régimen preferido: Dolutegravir (DTG) / tenofovir disoproxil fumarato (TDF) / lamivudina (3TC) En los casos en que el régimen anterior esté contraindicado se podrán utilizar las siguientes opciones: Otros regímenes preferidos Regímenes alternativos ● Dolutegravir (DTG) + tenofovir disoproxil fumarato (TDF)* / emtricitabina (FTC) ● Dolutegravir (DTG) + abacavir (ABC) / lamivudina (3TC)"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Tabla 12, notas",
          "texto": "**La dosis recomendada de DRV /r en gestantes es 600/100 mg cada 12 horas. ***Recomendado en pacientes con carga viral no mayor a 100,000 copias/mL"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Tabla 12, regímenes alternativos",
          "texto": "● Atazanavir/ritonavir (ATZ/r) + abacavir (ABC) / lamivudina (3TC) *** ● Darunavir/ritonavir (DRV/r) + tenofovir disoproxil fumarato (TDF) / emtricitabina (FTC) *"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: es para cuando el régimen preferido está contraindicado, y aquí no lo está.",
        "No: es alternativo, y se recomienda con carga viral no mayor de 100.000.",
        "No: es alternativo; queda para cuando el régimen preferido está contraindicado.",
        "Correcta: es el régimen preferido en la gestante."
      ]
    },
    {
      "id": "gin-c42",
      "tipo": "datos",
      "topic": "Control prenatal · Vacuna contra el VSR",
      "difficulty": "basica",
      "src": "pai_esquema26",
      "vignette": "Gestante de <span class='hy'>24 semanas</span> en control prenatal, con influenza y Tdap ya aplicadas en este embarazo. Pregunta por la vacuna contra el virus sincitial respiratorio. ¿Cuándo se aplica?",
      "options": [
        "Hoy mismo, porque ya pasó la semana 20",
        "Entre las semanas 28 y 36",
        "Solo en el posparto, para no afectar al feto",
        "Al recién nacido, no a la madre"
      ],
      "correct": 1,
      "whyCorrect": "La vacuna contra el VSR se aplica una vez por embarazo, entre las semanas 28 y 36, para proteger al bebé desde el nacimiento hasta los 6 meses.",
      "pearl": "En el embarazo: influenza desde la semana 14, Tdap desde la 20 y VSR entre la 28 y la 36.",
      "trap": "Confundir la ventana del VSR con la de la Tdap.",
      "cita": [
        {
          "donde": "Esquema de vacunación de Colombia (memoficha MinSalud, julio 2026)",
          "texto": "Virus Sincitial Respiratorio Única por cada embarazo Entre semana 28 y 36 Enfermedades respiratorias causadas por el Virus Sincitial Respiratorio desde el nacimiento hasta los 6 meses."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la ventana del VSR es entre las semanas 28 y 36; la semana 20 es la de la Tdap.",
        "Correcta: una dosis entre las semanas 28 y 36.",
        "No: se aplica a la madre entre las semanas 28 y 36 para proteger al bebé desde el nacimiento.",
        "No: se aplica a la madre en el embarazo, entre las semanas 28 y 36."
      ]
    },
    {
      "id": "gin-c43",
      "tipo": "conducta",
      "topic": "Control prenatal · Tdap en cada embarazo",
      "difficulty": "residencia",
      "src": "pai_jornada26",
      "vignette": "Gestante de <span class='hy'>21 semanas</span>. En su embarazo anterior, hace 2 años, <span class='hy'>recibió Tdap</span>. ¿Qué haces con la Tdap en este embarazo?",
      "options": [
        "Nada: la dosis anterior la protege 10 años",
        "Aplicar solo Td, porque ya tuvo la Tdap",
        "Aplicarla ahora: una dosis por embarazo",
        "Esperar a la semana 36 para aplicarla"
      ],
      "correct": 2,
      "whyCorrect": "La Tdap va una vez en cada embarazo, a partir de la semana 20, para proteger al recién nacido contra la tosferina en sus primeros dos meses de vida.",
      "pearl": "La Tdap se repite en cada embarazo: el objetivo son los anticuerpos que pasan al bebé.",
      "trap": "Omitirla porque se aplicó en un embarazo anterior.",
      "cita": [
        {
          "donde": "Lineamiento de la Primera Jornada Nacional de Vacunación 2026 (MinSalud), consideración técnica 1",
          "texto": "administrar una dosis de vacuna Tdap (Difteria, Tétanos, Tosferina acelular) durante el embarazo, a partir de la semana 20 de gestación, independientemente del área de residencia, con el fin de proteger a los recién nacidos durante sus primeros dos meses de vida, especialmente contra la Tosferina."
        },
        {
          "donde": "Esquema de vacunación de Colombia (memoficha MinSalud, julio 2026)",
          "texto": "TdaP (Tétanos, Difteria Tosferina acelular) Única por cada embarazo Desde semana 20"
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la Tdap se aplica en cada embarazo.",
        "No: la indicada es la Tdap, una dosis por embarazo.",
        "Correcta: una dosis de Tdap en cada embarazo, desde la semana 20.",
        "No: se aplica desde la semana 20; no hay razón para esperar a la 36."
      ]
    },
    {
      "id": "gin-c44",
      "tipo": "conducta",
      "topic": "Ginecología · Terapia hormonal de la menopausia",
      "difficulty": "residencia",
      "src": "nrc_menop24",
      "vignette": "Mujer de 52 años, <span class='hy'>con útero</span>, con última menstruación hace 2 años y <span class='hy'>bochornos intensos</span> que no la dejan dormir. Sin contraindicaciones. ¿Qué le ofreces?",
      "options": [
        "Estrógeno más progestágeno para los síntomas",
        "Estrógeno solo, porque protege el corazón",
        "Solo isoflavonas de soya, porque la terapia hormonal no trata los bochornos",
        "Estrógeno solo, iniciado a los 65 años"
      ],
      "correct": 0,
      "whyCorrect": "La terapia hormonal es lo más eficaz para los bochornos moderados a graves; con útero se combina estrógeno y progestágeno. Puede tener beneficio cardiovascular antes de los 60 años o en los primeros 10 años tras la menopausia, pero no se indica para prevenir enfermedad cardiovascular.",
      "pearl": "Sin útero, basta el estrógeno solo.",
      "trap": "Dar estrógeno solo a una mujer con útero.",
      "cita": [
        {
          "donde": "Nat Rev Cardiol 2024, transición menopáusica y riesgo cardiovascular, terapia hormonal",
          "texto": "Menopausal hormone therapy (MHT) is the most effective strategy to manage moderate-to-severe hot flushes and night sweats that can adversely affect sleep, daytime functioning and quality of life"
        },
        {
          "donde": "Nat Rev Cardiol 2024, transición menopáusica y riesgo cardiovascular, terapia hormonal",
          "texto": "Women with an intact uterus require combined progestogen and oestrogen therapy, whereas those without a uterus can use oestrogen alone. MHT might have cardioprotective benefits for women aged <60 years who are within 10 years of menopause, but should not be used for the express purpose of cardiovascul"
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "Correcta: con útero, estrógeno más progestágeno para los bochornos.",
        "No: con útero se necesita progestágeno, y la terapia hormonal no se indica para proteger el corazón.",
        "No: la terapia hormonal es el tratamiento más eficaz de los síntomas vasomotores.",
        "No: tiene útero y bochornos ahora; necesita estrógeno más progestágeno."
      ]
    },
    {
      "id": "gin-c45",
      "tipo": "conducta",
      "topic": "Obstetricia · Dermatitis atópica en el embarazo",
      "difficulty": "dificil",
      "src": "euroguiderm_ae25",
      "vignette": "Gestante de 20 semanas con <span class='hy'>brote de dermatitis atópica</span> en los brazos y el tronco. Ya usa emolientes. Pide «una inyección de corticoide cada mes» para estar tranquila. ¿Qué le indicas?",
      "options": [
        "Prednisolona diaria hasta el parto",
        "Corticoide de depósito mensual hasta el parto",
        "Suspender emolientes y aplicar antisépticos a diario",
        "Emolientes y corticoide tópico clase II o III"
      ],
      "correct": 3,
      "whyCorrect": "En la gestante, los emolientes son la base y se recomiendan corticoides tópicos de clase II o III, de forma reactiva o proactiva. Los corticoides sistémicos no se usan a largo plazo; la prednisolona solo como rescate corto.",
      "pearl": "Los antisépticos no se recomiendan como medida de rutina.",
      "trap": "Dar corticoide sistémico prolongado durante el embarazo.",
      "cita": [
        {
          "donde": "EuroGuiDerm dermatitis atópica, actualización 2025, embarazo",
          "texto": "In pregnant women with AE, we recommend against long term use of systemic corticosteroids - as we do in all AE patients. In pregnant women with AE, we suggest prednisolone only as short term rescue therapy for acute flares."
        },
        {
          "donde": "EuroGuiDerm dermatitis atópica, actualización 2025, embarazo",
          "texto": "Basic emollient therapy is key in the treatment of AE also during pregnancy and must be proposed to pregnant women with AE as a basic daily therapy."
        },
        {
          "donde": "EuroGuiDerm dermatitis atópica, actualización 2025, embarazo",
          "texto": "TCS Reactive or proactive use of TCS class II or III is recommended."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: la prednisolona solo se usa como rescate corto, no a largo plazo.",
        "No: los corticoides sistémicos no se usan a largo plazo.",
        "No: los emolientes son la base, y los antisépticos no son de rutina.",
        "Correcta: emolientes y corticoide tópico de clase II o III."
      ]
    },
    {
      "id": "gin-c46",
      "tipo": "conducta",
      "topic": "Infecciones en el embarazo · Dengue en la gestante",
      "difficulty": "residencia",
      "src": "ops_dengue24",
      "vignette": "Gestante de <span class='hy'>28 semanas</span> con dengue en el día 3, sin signos de alarma. Tolera la vía oral, orina bien y está estable. ¿Qué haces?",
      "options": [
        "Hospitalizar",
        "Manejo en casa con control en 48 h",
        "Iniciar líquidos IV a 10 mL/kg en 1 h",
        "Terminar el embarazo"
      ],
      "correct": 0,
      "whyCorrect": "El embarazo es criterio de hospitalización en dengue, aunque no haya signos de alarma: la gestante está en el grupo B1, con valoración del binomio madre e hijo. Los líquidos IV se dan si no tolera la vía oral o si aparecen signos de alarma.",
      "pearl": "Otros criterios de hospitalización: signos de alarma, dengue grave, intolerancia oral, dificultad respiratoria, presión de pulso estrecha, llenado capilar mayor de 2 s, hipotensión, falla renal y coagulopatía.",
      "trap": "Manejar a la gestante como cualquier dengue sin signos de alarma en casa.",
      "cita": [
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Criterios de hospitalización",
          "texto": "Se sugiere hospitalizar aquellos pacientes que presenten dengue más cualquiera de lo siguiente: • Dengue con signos de alarma • Dengue grave • Intolerancia a la vía oral • Dificultad respiratoria • Acortamiento de la presión de pulso • Prolongación de llenado capilar (mayor de 2 segundos) • Hipotensión arterial • Insuficiencia renal aguda • Embarazo • Coagulopatía"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "Correcta: el embarazo es criterio de hospitalización en dengue, aunque no haya signos de alarma.",
        "No: la gestante con dengue se hospitaliza aunque esté estable.",
        "No: los líquidos IV se dan si no tolera la vía oral o si aparecen signos de alarma.",
        "No: lo indicado es hospitalizar y valorar el binomio madre e hijo."
      ]
    },
    {
      "id": "gin-c47",
      "tipo": "conducta",
      "topic": "Obstetricia · Atragantamiento en el embarazo avanzado",
      "difficulty": "residencia",
      "src": "aha_rcp",
      "vignette": "Gestante de 36 semanas se atraganta en la sala de espera: <span class='hy'>no puede hablar ni toser</span> y está consciente. ¿Qué maniobras haces?",
      "options": [
        "Golpes en la espalda y compresiones abdominales, como en cualquier adulto",
        "Solo golpes en la espalda: en el embarazo no se hace ninguna compresión",
        "Golpes en la espalda alternados con 5 compresiones torácicas",
        "Acostarla en decúbito lateral izquierdo y esperar que tosa"
      ],
      "correct": 2,
      "whyCorrect": "En el adulto con obstrucción grave se alternan 5 golpes en la espalda con 5 compresiones abdominales. En el embarazo avanzado, o si no se le puede rodear el abdomen, se usan 5 compresiones torácicas en lugar de las abdominales.",
      "pearl": "Embarazo avanzado u obesidad que impide rodear el abdomen: compresiones torácicas en vez de abdominales.",
      "trap": "Hacer compresiones abdominales sobre un útero de 36 semanas.",
      "cita": [
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult FBAO Algorithm (Figura 6)",
          "texto": "For patients in the late stages of pregnancy, or when the rescuer is unable to encircle the patient’s abdomen, 5 chest thrusts should be used instead."
        },
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Adult BLS · Foreign-Body Airway Obstruction",
          "texto": "2025 (Updated): For adults with severe FBAO, repeated cycles of 5 back blows (slaps) followed by 5 abdominal thrusts should be performed until the object is expelled or the person becomes unresponsive."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "No: en el embarazo avanzado se cambian las compresiones abdominales por torácicas.",
        "No: sí se hacen compresiones, pero torácicas en lugar de abdominales.",
        "Correcta: golpes en la espalda alternados con 5 compresiones torácicas.",
        "No: no puede toser ni hablar; es una obstrucción grave y hay que actuar de inmediato."
      ]
    },
    {
      "id": "gin-c48",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Restricción del crecimiento intrauterino: PEG vs. CIR",
      "difficulty": "residencia",
      "src": "cto_gc",
      "vignette": "Gestante con feto cuyo peso fetal estimado está en el <span class='hy'>percentil 6, con evaluación hemodinámica Doppler normal</span>, sin otras alteraciones. ¿Cómo se clasifica este feto?",
      "options": [
        "Pequeño para la edad gestacional (PEG) constitucional, dado que el percentil está entre 3 y 10 con Doppler normal",
        "Crecimiento intrauterino restringido (CIR), porque todo percentil menor de 10 define esta entidad clínica independientemente del Doppler",
        "Macrosomía fetal, ya que el percentil de peso descrito corresponde a esta categoría",
        "Oligohidramnios, dado que el hallazgo principal descrito es la disminución del líquido amniótico"
      ],
      "correct": 0,
      "whyCorrect": "El feto pequeño para la edad gestacional (PEG) se define como aquel con peso fetal estimado entre el percentil 3 y 10, con evaluación hemodinámica Doppler normal; la mayoría de estos fetos (hasta el 85%) tienen un origen constitucional y una curva de crecimiento normal, sin alteraciones asociadas.",
      "pearl": "PEG constitucional: percentil 3-10 + Doppler normal (hasta 85% de los fetos pequeños); CIR: percentil menor de 10 con Doppler anómalo, o menor de percentil 3.",
      "trap": "Clasificar como CIR a todo feto con percentil menor de 10, sin verificar si el estudio Doppler es normal o anómalo.",
      "cita": [
        {
          "donde": "Manual CTO de Medicina y Cirugía, Ginecología y Obstetricia, capítulo 15.4",
          "texto": "Feto pequeño para edad gestacional (PEG). Peso fetal estimado por ecografía entre el percentil 3 y 10, con evaluación hemodinámica doppler normal. La mayoría de los fetos pequeños (hasta el 85%) tienen un origen constitucional, tendrán una curva de crecimiento normal, sin alteraciones asociadas."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: un percentil entre 3 y 10 con Doppler normal corresponde a un PEG constitucional.",
        "No: el CIR requiere, además del percentil bajo, una alteración del Doppler (o un percentil menor de 3).",
        "No: el percentil descrito corresponde a un feto pequeño, no a macrosomía.",
        "No: el oligohidramnios no es el hallazgo descrito en esta viñeta."
      ]
    },
    {
      "id": "gin-c49",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Restricción del crecimiento intrauterino: secuencia hemodinámica",
      "difficulty": "residencia",
      "src": "cto_gc",
      "vignette": "Feto con CIR en seguimiento presenta progresivamente: primero alteración del Doppler de la arteria umbilical, y después <span class='hy'>disminución del índice de pulsatilidad de la arteria cerebral media</span>. ¿Qué representa este segundo hallazgo?",
      "options": [
        "Una falla primaria de la perfusión cerebral, que ocurre antes que la alteración de la arteria umbilical",
        "Una redistribución del flujo sanguíneo fetal, con vasodilatación cerebral para proteger el cerebro",
        "Un signo de normalización hemodinámica, que indica mejoría de la insuficiencia placentaria",
        "Un hallazgo sin relación con la secuencia de deterioro hemodinámico típica del CIR"
      ],
      "correct": 1,
      "whyCorrect": "En segundo lugar, tras la alteración de la arteria umbilical, se produce una alteración del Doppler de la arteria cerebral media o del índice cerebroplacentario, lo que refleja una redistribución del flujo sanguíneo fetal con vasodilatación cerebral para proteger el cerebro.",
      "pearl": "Secuencia de deterioro en CIR: 1) Doppler de arteria umbilical, 2) ACM/ICP (redistribución cerebral), 3) Doppler venoso (ductus venoso).",
      "trap": "Asumir que la alteración cerebral precede a la de la arteria umbilical, invirtiendo la secuencia real del deterioro hemodinámico del CIR.",
      "cita": [
        {
          "donde": "Manual CTO de Medicina y Cirugía, Ginecología y Obstetricia, capítulo 15.4",
          "texto": "En primer lugar se produce una alteración del doppler de la AU, lo que refleja el aumento de las resistencias placentarias. En segundo lugar se produce una alteración del doppler de la ACM o del ICP, lo que refleja una redistribución del flujo sanguíneo fetal con vasodilatación cerebral para proteger el cerebro."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la alteración de la arteria umbilical es la primera en presentarse, no la cerebral.",
        "Correcta: la disminución del IP de la ACM refleja la redistribución del flujo con vasodilatación cerebral protectora.",
        "No: este hallazgo indica progresión del deterioro hemodinámico, no mejoría.",
        "No: este hallazgo es el segundo paso esperado en la secuencia de deterioro del CIR."
      ]
    },
    {
      "id": "gin-c50",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Restricción del crecimiento intrauterino: estadio I",
      "difficulty": "residencia",
      "src": "cto_gc",
      "vignette": "Feto con peso fetal estimado en <span class='hy'>percentil 10, índice cerebroplacentario menor del percentil 5</span>, sin otras alteraciones Doppler. ¿Qué estadio de CIR corresponde y cuál es la conducta de seguimiento?",
      "options": [
        "CIR tipo III, con seguimiento cada 24 a 48 horas y finalización de la gestación a partir de la semana 30 por cesárea electiva",
        "CIR tipo IV, con seguimiento cada 12 a 48 horas y finalización de la gestación a partir de la semana 26",
        "CIR tipo I, con seguimiento ecográfico cada 1 a 2 semanas y finalización de la gestación a partir de la semana 37",
        "CIR tipo II, con seguimiento cada 2 a 4 días y finalización de la gestación a partir de la semana 34"
      ],
      "correct": 2,
      "whyCorrect": "El CIR tipo I se diagnostica con peso fetal estimado menor del percentil 10 y un índice cerebroplacentario menor del percentil 5 (o hallazgos equivalentes); su seguimiento ecográfico es cada 1 a 2 semanas, no contraindica el parto vaginal, y permite continuar la gestación hasta la finalización a partir de la semana 37.",
      "pearl": "CIR tipo I: PFE<p10 + ICP<p5 (o equivalentes); control cada 1-2 semanas; finalización desde la semana 37, parto vaginal no contraindicado.",
      "trap": "Confundir el estadio I, el menos grave, con un estadio más avanzado (II, III o IV), que requiere un seguimiento mucho más estrecho y una finalización más temprana.",
      "cita": [
        {
          "donde": "Manual CTO de Medicina y Cirugía, Ginecología y Obstetricia, Tabla 15.3",
          "texto": "Tipo I: PFE < p10 + ICP < p5 o IP ACM < p5 o IP medio AAUU > p95... Seguimiento ecográfico: Cada 1-2 semanas... Finalización de la gestación: A partir de la semana 37. No contraindicado el parto vaginal"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el seguimiento cada 24-48 horas y la finalización desde la semana 30 corresponden al CIR tipo III, no al tipo I descrito.",
        "No: el seguimiento cada 12-48 horas y la finalización desde la semana 26 corresponden al CIR tipo IV, el más grave.",
        "Correcta: el CIR tipo I se sigue cada 1 a 2 semanas y permite continuar la gestación hasta la semana 37.",
        "No: el seguimiento cada 2-4 días y la finalización desde la semana 34 corresponden al CIR tipo II."
      ]
    },
    {
      "id": "gin-c51",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Restricción del crecimiento intrauterino: flujo reverso umbilical",
      "difficulty": "residencia",
      "src": "cto_gc",
      "vignette": "Feto con CIR presenta en el Doppler de la arteria umbilical <span class='hy'>flujo diastólico reverso</span> (presión negativa en el vaso). ¿Qué implica este hallazgo?",
      "options": [
        "Una fase inicial y leve de la insuficiencia placentaria, sin mayor riesgo de muerte fetal",
        "Un hallazgo técnico sin relevancia clínica, que no modifica el seguimiento ni la conducta obstétrica",
        "Una mejoría progresiva del flujo placentario tras la fase de ausencia de flujo diastólico",
        "Una insuficiencia placentaria extrema, asociada a muerte fetal hasta en el 50% de los casos"
      ],
      "correct": 3,
      "whyCorrect": "El flujo diastólico reverso en la arteria umbilical indica que el vaso no solo se colapsa, sino que llega a tener una presión negativa, lo que representa una insuficiencia placentaria extrema asociada a muerte fetal en el 50% de los casos.",
      "pearl": "Flujo diastólico reverso en la arteria umbilical: insuficiencia placentaria extrema, con hasta 50% de muerte fetal.",
      "trap": "Subestimar el flujo reverso diastólico como una variante leve, cuando en realidad representa el extremo más grave de la alteración del Doppler umbilical.",
      "cita": [
        {
          "donde": "Manual CTO de Medicina y Cirugía, Ginecología y Obstetricia, capítulo 15.4",
          "texto": "También puede llegar a producirse flujo reverso diastólico, es decir, el vaso no solo se colapsa, sino que llega a tener una presión negativa. Esto indica una insuficiencia placentaria extrema y se asocia a muerte fetal en el 50% de los casos."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el flujo diastólico reverso representa la fase más grave, no una fase inicial y leve.",
        "No: este hallazgo sí modifica de forma importante el seguimiento y la conducta obstétrica.",
        "No: el flujo reverso diastólico es una progresión del deterioro, no una mejoría del flujo placentario.",
        "Correcta: el flujo diastólico reverso en la arteria umbilical indica insuficiencia placentaria extrema, con riesgo de muerte fetal hasta en el 50% de los casos."
      ]
    },
    {
      "id": "gin-c52",
      "tipo": "conducta",
      "topic": "Obstetricia · Restricción del crecimiento intrauterino: corticoides",
      "difficulty": "residencia",
      "src": "cto_gc",
      "vignette": "Gestante con CIR en quien se prevé un parto pretérmino <span class='hy'>antes de la semana 35</span>. ¿Cuál es la única intervención que ha demostrado disminuir la morbimortalidad fetal en este contexto?",
      "options": [
        "La administración de sulfato de magnesio para neuroprotección fetal, independientemente de la edad gestacional",
        "La administración de corticoides, cuando se prevé un parto pretérmino antes de la semana 35",
        "La restricción estricta de la actividad física materna durante el resto de la gestación",
        "El uso profiláctico de antibióticos de amplio espectro para prevenir una posible infección placentaria"
      ],
      "correct": 1,
      "whyCorrect": "La única intervención que ha demostrado ser efectiva en la disminución de la morbimortalidad fetal en casos de CIR ha sido la administración de corticoides cuando se prevé un parto pretérmino por debajo de la semana 35.",
      "pearl": "En CIR: la única intervención con eficacia demostrada en morbimortalidad fetal es la maduración pulmonar con corticoides, si se prevé parto pretérmino antes de la semana 35.",
      "trap": "Asumir que el sulfato de magnesio, el reposo materno estricto o los antibióticos profilácticos tienen el mismo respaldo de evidencia que los corticoides en el manejo del CIR.",
      "cita": [
        {
          "donde": "Manual CTO de Medicina y Cirugía, Ginecología y Obstetricia, capítulo 15.4",
          "texto": "La única intervención que ha demostrado ser efectiva en la disminución de la morbimortalidad fetal en casos de CIR, ha sido la administración de corticoides cuando se prevé un parto pretérmino por debajo de la semana 35."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el sulfato de magnesio no es la intervención con eficacia demostrada descrita para el CIR en este contexto.",
        "Correcta: los corticoides, ante un parto pretérmino previsto antes de la semana 35, son la única intervención con eficacia demostrada en el CIR.",
        "No: la restricción de la actividad física materna no es la intervención con eficacia demostrada en el CIR.",
        "No: los antibióticos profilácticos no son la intervención con eficacia demostrada en el CIR."
      ]
    },
    {
      "id": "gin-c53",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Restricción del crecimiento intrauterino: estadio IV",
      "difficulty": "residencia",
      "src": "cto_gc",
      "vignette": "Feto con CIR presenta <span class='hy'>flujo diastólico reverso en el ductus venoso</span> y un registro cardiotocográfico patológico. ¿Qué estadio de CIR corresponde y cuál es la conducta?",
      "options": [
        "CIR tipo I, con seguimiento ecográfico cada 1 a 2 semanas sin contraindicación para el parto vaginal",
        "CIR tipo II, con cesárea electiva a partir de la semana 34 y seguimiento cada 2 a 4 días",
        "CIR tipo IV, con seguimiento cada 12 a 48 horas y finalización de la gestación mediante cesárea electiva a partir de la semana 26",
        "CIR tipo III, con seguimiento cada 24 a 48 horas y finalización de la gestación a partir de la semana 30 mediante cesárea electiva programada"
      ],
      "correct": 2,
      "whyCorrect": "El CIR tipo IV se define por peso fetal estimado menor del percentil 10 con flujo diastólico reverso en el ductus venoso o un registro cardiotocográfico patológico; requiere seguimiento cada 12 a 48 horas y finalización de la gestación mediante cesárea electiva a partir de la semana 26, el estadio más grave y de manejo más urgente.",
      "pearl": "CIR tipo IV: flujo reverso en ductus venoso o RCTG patológico; el estadio más grave, con finalización desde la semana 26 por cesárea electiva.",
      "trap": "Clasificar este hallazgo como un estadio menos grave (I, II o III), subestimando la urgencia de un CIR tipo IV.",
      "cita": [
        {
          "donde": "Manual CTO de Medicina y Cirugía, Ginecología y Obstetricia, Tabla 15.3",
          "texto": "Tipo IV: PFE < p10 +: Flujo diastólico reverso en el DV o RCTG patológico... Seguimiento: Cada 12-48 horas... Finalización de la gestación: A partir de la semana 26. Cesárea electiva"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el CIR tipo I es el estadio menos grave, con seguimiento cada 1-2 semanas, no compatible con este hallazgo.",
        "No: el CIR tipo II no incluye flujo reverso en el ductus venoso ni RCTG patológico como criterio diagnóstico.",
        "Correcta: el CIR tipo IV se define por flujo reverso en el ductus venoso o RCTG patológico, con finalización desde la semana 26 por cesárea electiva.",
        "No: el CIR tipo III no alcanza la gravedad descrita por el RCTG patológico asociado al flujo reverso venoso."
      ]
    },
    {
      "id": "gin-c54",
      "tipo": "datos",
      "topic": "Obstetricia · Hipotiroidismo gestacional: rango de referencia de TSH",
      "difficulty": "residencia",
      "src": "ata_tiroides26",
      "vignette": "Gestante de 10 semanas en un centro de salud que no cuenta con un rango de referencia local de TSH específico para el embarazo. El laboratorio reporta TSH de <span class='hy'>4.6 mUI/L</span>. ¿Qué rango de referencia corresponde usar para interpretar este resultado en el primer y segundo trimestre?",
      "options": [
        "0.1 a 4.0 mUI/L, por lo que este resultado queda por encima del límite superior",
        "0.3 a 3.0 mUI/L, el rango recomendado para quienes buscan el embarazo",
        "0.4 a 4.5 mUI/L, el mismo rango usado en la población no gestante",
        "2.5 a 10 mUI/L, un rango ampliado por el aumento fisiológico de TSH en el embarazo"
      ],
      "correct": 0,
      "whyCorrect": "Cuando no se dispone de un rango de referencia local específico por trimestre, se puede usar un rango de TSH de 0.1 a 4.0 mUI/L para el primer y segundo trimestre; un valor de 4.6 mUI/L queda por encima de ese límite superior y orienta a continuar la evaluación.",
      "pearl": "Sin rango local trimestre-específico: TSH de referencia 0.1-4.0 mUI/L en el primer y segundo trimestre.",
      "trap": "Usar el rango de referencia de la población no gestante (p. ej. 0.4-4.5 mUI/L) para interpretar la TSH en el embarazo, sin ajustar por la falta de un rango local.",
      "cita": [
        {
          "donde": "American Thyroid Association Guidelines for Thyroid Disease in Preconception, Pregnancy, and Postpartum",
          "texto": "If a lab and trimester-specific reference interval for TSH is unavailable, a TSH reference interval of 0.1-4.0 mU/L can be used during the first and second trimesters."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: sin rango local trimestre-específico, se usa 0.1-4.0 mUI/L para el primer y segundo trimestre; 4.6 mUI/L está por encima de ese límite.",
        "No: ese rango se usa como objetivo de tratamiento en quienes ya reciben levotiroxina y buscan el embarazo, no como referencia diagnóstica general.",
        "No: ese es el rango de referencia de TSH para la población no gestante, no el recomendado para el embarazo sin rango local.",
        "No: ese rango no corresponde al recomendado cuando falta un rango local; sobrestimaría el límite superior normal."
      ]
    },
    {
      "id": "gin-c55",
      "tipo": "conducta",
      "topic": "Obstetricia · Hipotiroidismo subclínico diagnosticado después del primer trimestre",
      "difficulty": "residencia",
      "src": "ata_tiroides26",
      "vignette": "Gestante de 20 semanas, sin hipotiroidismo conocido. TSH 5.8 mUI/L con T4 libre normal, <span class='hy'>diagnosticada por primera vez después del primer trimestre</span>, asintomática. ¿Cuál es la conducta recomendada?",
      "options": [
        "Iniciar levotiroxina de inmediato, igual que si el diagnóstico se hubiera hecho en el primer trimestre",
        "No ofrecer tratamiento con levotiroxina; repetir la TSH en 4 a 6 semanas",
        "Remitir para interrupción del embarazo por el riesgo fetal del hipotiroidismo no tratado",
        "Iniciar levotiroxina solo si aparecen síntomas clínicos de hipotiroidismo"
      ],
      "correct": 1,
      "whyCorrect": "En el hipotiroidismo subclínico leve diagnosticado después del primer trimestre no se debe ofrecer tratamiento con levotiroxina, y el seguimiento consiste en repetir la TSH en 4 a 6 semanas; esto difiere de un diagnóstico en el primer trimestre, donde el tratamiento puede considerarse.",
      "pearl": "Hipotiroidismo subclínico leve diagnosticado después del primer trimestre: no se ofrece levotiroxina, se repite la TSH en 4-6 semanas.",
      "trap": "Tratar todo hipotiroidismo subclínico con levotiroxina sin considerar en qué trimestre se hizo el diagnóstico.",
      "cita": [
        {
          "donde": "American Thyroid Association Guidelines for Thyroid Disease in Preconception, Pregnancy, and Postpartum, Recommendations Table 10",
          "texto": "For mild maternal subclinical hypothyroidism diagnosed after the first trimester, levothyroxine treatment should not be offered and follow-up TSH testing can be performed after 4-6 weeks."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la recomendación de no tratar aplica cuando el diagnóstico se hace después del primer trimestre; no es igual que un diagnóstico más temprano.",
        "Correcta: diagnosticado después del primer trimestre, no se ofrece levotiroxina; se repite la TSH en 4 a 6 semanas.",
        "No: el hipotiroidismo subclínico leve no es indicación de interrupción del embarazo.",
        "No: la conducta de seguimiento (repetir la TSH) no depende de la aparición de síntomas."
      ]
    },
    {
      "id": "gin-c56",
      "tipo": "conducta",
      "topic": "Obstetricia · Hipotiroidismo franco de novo en el embarazo: umbral de TSH para tratar",
      "difficulty": "residencia",
      "src": "ata_tiroides26",
      "vignette": "Gestante con hipotiroidismo franco de novo (TSH elevada, T4 libre baja) detectado en control prenatal, con TSH de <span class='hy'>6.4 mUI/L</span>. ¿Cuál es la conducta indicada según este valor?",
      "options": [
        "Iniciar tratamiento con levotiroxina, ya que la TSH es igual o mayor a 6 mUI/L",
        "Repetir la prueba de confirmación en 3 semanas antes de decidir, como corresponde a toda TSH elevada",
        "Esperar hasta el tercer trimestre para reevaluar, dado que es un hallazgo incidental",
        "Suspender el seguimiento, ya que un valor menor de 10 mUI/L no amerita tratamiento"
      ],
      "correct": 0,
      "whyCorrect": "El hipotiroidismo franco de novo en el embarazo con TSH igual o mayor a 6 mUI/L, o que persiste tras repetir la prueba, debe tratarse con levotiroxina; solo con TSH menor de 6 mUI/L se puede optar por una prueba de confirmación antes de decidir el tratamiento.",
      "pearl": "Hipotiroidismo franco de novo en el embarazo: TSH ≥6 mUI/L (o que persiste tras retest) → tratar con levotiroxina.",
      "trap": "Aplicar la conducta de confirmación en 3 semanas, reservada para TSH menor de 6 mUI/L, a un valor que ya alcanza o supera ese umbral.",
      "cita": [
        {
          "donde": "American Thyroid Association Guidelines for Thyroid Disease in Preconception, Pregnancy, and Postpartum, Recommendations Table 9",
          "texto": "New onset maternal overt hypothyroidism during pregnancy with a TSH equal or above 6 mU/L, or overt hypothyroidism that persists after retesting should be treated with levothyroxine."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: con TSH igual o mayor a 6 mUI/L, el hipotiroidismo franco de novo en el embarazo se trata con levotiroxina.",
        "No: la confirmación en 3 semanas antes de decidir se reserva para TSH menor de 6 mUI/L, no para este valor.",
        "No: el hipotiroidismo franco con TSH en este rango no se deja sin tratar hasta el tercer trimestre.",
        "No: el umbral de 10 mUI/L corresponde al hipotiroidismo subclínico profundo, no al franco; aquí ya hay indicación de tratar."
      ]
    },
    {
      "id": "gin-c57",
      "tipo": "conducta",
      "topic": "Obstetricia · Hipotiroidismo en el embarazo: elección del fármaco",
      "difficulty": "residencia",
      "src": "ata_tiroides26",
      "vignette": "Gestante con hipotiroidismo de reciente diagnóstico que pregunta si puede usar la misma combinación de T3 y T4 que usaba antes del embarazo, o un extracto de tiroides desecado que le recomendaron. <span class='hy'>¿Cuál es el tratamiento farmacológico indicado</span> durante el embarazo?",
      "options": [
        "Liotironina (T3) sola, por su acción más rápida sobre los síntomas",
        "La combinación de T3 y T4 que usaba antes del embarazo, ajustando solo la dosis total diaria",
        "Extracto de tiroides desecado, ajustando la dosis según la TSH",
        "Levotiroxina en monoterapia; no se deben usar T3 ni extracto de tiroides desecado"
      ],
      "correct": 3,
      "whyCorrect": "El hipotiroidismo materno durante el embarazo debe tratarse con levotiroxina en monoterapia; otras preparaciones tiroideas como la liotironina (T3) o el extracto de tiroides desecado no deben usarse en el embarazo.",
      "pearl": "Hipotiroidismo en el embarazo: levotiroxina en monoterapia; la T3 y el extracto de tiroides desecado quedan excluidos.",
      "trap": "Continuar una combinación de T3 y T4, o un extracto de tiroides desecado, que la paciente ya usaba antes del embarazo.",
      "cita": [
        {
          "donde": "American Thyroid Association Guidelines for Thyroid Disease in Preconception, Pregnancy, and Postpartum, Recommendations Table 9",
          "texto": "Maternal hypothyroidism during pregnancy should be treated with levothyroxine monotherapy. Other thyroid preparations such as LT3 or desiccated thyroid should not be used in pregnancy."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la liotironina (T3) sola no es el tratamiento indicado en el embarazo.",
        "No: la combinación de T3 y T4 no debe mantenerse durante el embarazo; se recomienda monoterapia con levotiroxina.",
        "No: el extracto de tiroides desecado no debe usarse en el embarazo, independientemente del ajuste de dosis.",
        "Correcta: el tratamiento indicado es levotiroxina en monoterapia; ni la T3 ni el extracto de tiroides desecado deben usarse."
      ]
    },
    {
      "id": "gin-c58",
      "tipo": "datos",
      "topic": "Obstetricia · Hipotiroidismo en el embarazo: ajuste de dosis y seguimiento",
      "difficulty": "residencia",
      "src": "ata_tiroides26",
      "vignette": "Gestante con hipotiroidismo franco preexistente, en tratamiento con levotiroxina desde antes del embarazo, ahora en <span class='hy'>semana 20 de gestación</span>, con buen control previo. ¿Qué cambio de dosis y frecuencia de control de TSH corresponde esperar en este punto del embarazo?",
      "options": [
        "Ningún cambio de dosis; continuar los controles con la misma frecuencia previa al embarazo",
        "Reducir la dosis en 25%, por la mayor depuración de T4 en el embarazo, con control mensual",
        "Incrementar la dosis en aproximadamente 50% frente a la dosis previa, con TSH cada 4 semanas hasta la mitad del embarazo",
        "Incrementar la dosis en aproximadamente 50%, con un único control de TSH al final del embarazo, sin controles intermedios"
      ],
      "correct": 2,
      "whyCorrect": "La mayoría de las mujeres con hipotiroidismo tratado requieren un incremento de la dosis de levotiroxina de aproximadamente 25% hacia la semana 12 y de 50% hacia la semana 20; el seguimiento habitual incluye TSH cada 4 semanas hasta la mitad del embarazo y al menos una vez cerca de la semana 30.",
      "pearl": "Hipotiroidismo tratado en el embarazo: incremento esperado de dosis cercano a 25% en la semana 12 y 50% en la semana 20; TSH cada 4 semanas hasta la mitad del embarazo y al menos una vez cerca de la semana 30.",
      "trap": "Asumir que la dosis de levotiroxina no cambia durante el embarazo, o que el control de TSH se reduce a una sola medición.",
      "cita": [
        {
          "donde": "American Thyroid Association Guidelines for Thyroid Disease in Preconception, Pregnancy, and Postpartum, Box 3 (consideraciones gestacionales)",
          "texto": "Most women will require a levothyroxine dose increase of approximately 25% by week 12 and 50% by week 20... A typical monitoring strategy in women with treated hypothyroidism would include thyroid function testing every 4 weeks until midgestation and at least once near 30 weeks gestation."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la mayoría de las mujeres con hipotiroidismo tratado requieren un incremento de dosis durante el embarazo, no mantenerla sin cambios.",
        "No: el ajuste esperado es un incremento de dosis, no una reducción.",
        "Correcta: hacia la semana 20 se espera un incremento de aproximadamente 50% frente a la dosis previa, con TSH cada 4 semanas hasta la mitad del embarazo.",
        "No: aunque el incremento de dosis es correcto, el seguimiento no se reduce a un único control al final del embarazo."
      ]
    },
    {
      "id": "gin-c59",
      "tipo": "conducta",
      "topic": "Obstetricia · Hipotiroidismo subclínico profundo en el embarazo",
      "difficulty": "residencia",
      "src": "ata_tiroides26",
      "vignette": "Gestante de 28 semanas, sin tratamiento previo, con TSH de <span class='hy'>11.2 mUI/L</span> y T4 libre normal. ¿Cuál es la conducta indicada, a pesar del trimestre avanzado del embarazo?",
      "options": [
        "No ofrecer levotiroxina y repetir la TSH en 4 a 6 semanas, como en el subclínico leve tardío",
        "Tratar con levotiroxina, dado que se trata de un hipotiroidismo subclínico profundo",
        "Observar sin tratamiento hasta el parto, ya que la T4 libre es normal",
        "Indicar únicamente suplementación con yodo, sin levotiroxina"
      ],
      "correct": 1,
      "whyCorrect": "El hipotiroidismo subclínico profundo (TSH mayor de 10 mUI/L) durante el embarazo debe tratarse con levotiroxina, incluso cuando el diagnóstico se hace después del primer trimestre; esta es la excepción a la recomendación de no tratar el hipotiroidismo subclínico leve diagnosticado tardíamente.",
      "pearl": "TSH mayor de 10 mUI/L en el embarazo (hipotiroidismo subclínico profundo): tratar con levotiroxina, sin importar el trimestre del diagnóstico.",
      "trap": "Aplicar la conducta de no tratar, reservada para el hipotiroidismo subclínico leve diagnosticado después del primer trimestre, a un hipotiroidismo subclínico profundo con TSH mayor de 10 mUI/L.",
      "cita": [
        {
          "donde": "American Thyroid Association Guidelines for Thyroid Disease in Preconception, Pregnancy, and Postpartum, Recommendations Table 10",
          "texto": "Profound maternal subclinical hypothyroidism (i.e. a TSH >10 mU/L) during pregnancy should be treated with levothyroxine."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: esa conducta aplica al hipotiroidismo subclínico leve, no al profundo (TSH mayor de 10 mUI/L), que sí se trata.",
        "Correcta: el hipotiroidismo subclínico profundo (TSH mayor de 10 mUI/L) se trata con levotiroxina, sin importar el trimestre.",
        "No: una T4 libre normal no descarta la indicación de tratar cuando la TSH supera 10 mUI/L.",
        "No: la suplementación con yodo no sustituye el tratamiento con levotiroxina indicado aquí."
      ]
    },
    {
      "id": "gin-c60",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Enfermedad trofoblástica gestacional",
      "difficulty": "residencia",
      "src": "udea_gtd_garcia",
      "vignette": "Mujer de 26 años con atraso menstrual que hasta ahora cursaba como un embarazo normal. A las 14 semanas presenta <span class='hy'>sangrado vaginal, altura uterina mayor que la esperada para la edad gestacional y ausencia de frecuencia cardíaca fetal</span>, junto con hiperémesis gravídica y una β-hCG muy por encima de lo esperado. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Amenaza de aborto incompleto con feto viable",
        "Embarazo gemelar bicorial no diagnosticado antes de esta consulta",
        "Enfermedad trofoblástica gestacional (mola hidatidiforme)",
        "Placenta previa oclusiva total con sangrado activo"
      ],
      "correct": 2,
      "whyCorrect": "La combinación de sangrado vaginal, altura uterina mayor que la esperada, ausencia de frecuencia cardíaca fetal, hiperémesis gravídica y β-hCG anormalmente alta corresponde a las manifestaciones clínicas típicas de la enfermedad trofoblástica gestacional (mola hidatidiforme), no a una amenaza de aborto ni a un embarazo gemelar.",
      "pearl": "Altura uterina mayor que la esperada + ausencia de FCF + β-hCG muy alta: pensar en enfermedad trofoblástica gestacional antes que en aborto o gemelar.",
      "trap": "Atribuir la ausencia de frecuencia cardíaca fetal y la altura uterina aumentada solo a un aborto en curso, sin considerar la mola hidatidiforme.",
      "cita": [
        {
          "donde": "Enfermedad Trofoblástica Gestacional, Manifestaciones clínicas",
          "texto": "Las pacientes con enfermedad del trofoblasto refieren atraso menstrual y cursaban con un embarazo normal."
        },
        {
          "donde": "Enfermedad Trofoblástica Gestacional, Manifestaciones clínicas",
          "texto": "Sangrado vaginal, altura uterina mayor que la esperada para la edad gestacional, ausencia de frecuencia cardíaca fetal, hiperémesis gravídica, crecimiento quístico de los ovarios, niveles anormalmente alto de Beta HCG, preeclampsia de inicio precoz."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: una amenaza de aborto no explica la altura uterina mayor que la esperada ni la β-hCG anormalmente alta.",
        "No: un embarazo gemelar no explica la ausencia de frecuencia cardíaca fetal ni la β-hCG tan elevada.",
        "Correcta: sangrado, altura uterina mayor que la esperada, ausencia de FCF, hiperémesis y β-hCG muy alta son las manifestaciones típicas de la enfermedad trofoblástica gestacional.",
        "No: la placenta previa oclusiva no se diagnostica a las 14 semanas por este cuadro clínico."
      ],
      "estado": "pendiente"
    },
    {
      "id": "gin-c61",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Insuficiencia cervical",
      "difficulty": "residencia",
      "src": "acog_cerclaje142",
      "vignette": "Mujer de 29 años cuyo embarazo anterior terminó a las 20 semanas con <span class='hy'>dilatación cervical indolora y expulsión del embarazo, sin contracciones, sangrado ni ruptura de membranas</span>. En el embarazo actual, a las 20 semanas, la ecografía transvaginal muestra una longitud cervical de 22 mm, sin otros hallazgos. ¿Cuál enunciado es correcto respecto al diagnóstico de insuficiencia cervical?",
      "options": [
        "El hallazgo ecográfico aislado de cuello corto en el segundo trimestre es suficiente por sí mismo para diagnosticar la insuficiencia cervical, sin ningún antecedente obstétrico adicional",
        "El diagnóstico se basa en el antecedente de dilatación cervical indolora con expulsión del embarazo en el segundo trimestre, sin contracciones ni trabajo de parto",
        "El diagnóstico requiere confirmar la ruptura prematura de membranas ocurrida durante el episodio índice de pérdida del embarazo",
        "El diagnóstico exige documentar contracciones uterinas regulares y progresivas antes de la expulsión fetal ocurrida en el episodio previo"
      ],
      "correct": 1,
      "whyCorrect": "La insuficiencia cervical se define por la incapacidad del cuello para retener el embarazo en el segundo trimestre, en ausencia de contracciones o trabajo de parto. Su diagnóstico es clínico y se basa en el antecedente de dilatación cervical indolora con expulsión del embarazo en el segundo trimestre (típicamente antes de las 24 semanas), sin contracciones ni trabajo de parto y sin otra causa evidente; el cuello corto por ecografía en el segundo trimestre no es, por sí solo, suficiente para el diagnóstico.",
      "pearl": "Cuello corto por ecografía en el segundo trimestre: se asocia a mayor riesgo de parto pretérmino, pero no basta por sí solo para diagnosticar insuficiencia cervical.",
      "trap": "Diagnosticar insuficiencia cervical solo por el hallazgo ecográfico de cuello corto, sin el antecedente clínico de dilatación indolora con expulsión del embarazo.",
      "cita": [
        {
          "donde": "Background, Definition",
          "texto": "The term cervical insufficiency is used to describe the inability of the uterine cervix to retain a pregnancy in the absence of the signs and symptoms of clinical contractions, or labor, or both in the second trimester."
        },
        {
          "donde": "Background, Diagnosis",
          "texto": "Diagnosis is based on a history of painless cervical dilation after the first trimester with subsequent expulsion of the pregnancy in the second trimester, typically before 24 weeks of gestation, without contractions or labor and in the absence of other clear pathology (eg, bleeding, infection, ruptured membranes)."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el cuello corto aislado por ecografía no es suficiente para el diagnóstico de insuficiencia cervical.",
        "Correcta: el diagnóstico es clínico, con el antecedente de dilatación indolora y expulsión del embarazo en el segundo trimestre, sin contracciones ni trabajo de parto y sin otra causa evidente.",
        "No: la definición exige, al contrario, la ausencia de otra causa clara como la ruptura de membranas.",
        "No: la insuficiencia cervical se define precisamente por la ausencia de contracciones o trabajo de parto."
      ],
      "estado": "pendiente"
    },
    {
      "id": "gin-c62",
      "tipo": "diagnostico",
      "topic": "Obstetricia · Espectro de acretismo placentario",
      "difficulty": "residencia",
      "src": "rcog_pp",
      "vignette": "Gestante de 24 semanas con antecedente de una cesárea previa. En la ecografía morfológica de rutina del segundo trimestre se encuentra <span class='hy'>placenta de localización anterior baja</span>. ¿Cuál es la conducta indicada según el RCOG?",
      "options": [
        "Repetir la ecografía solo si en adelante aparece sangrado vaginal",
        "Realizar tamizaje específico para espectro de acretismo placentario, dado el antecedente de cesárea y el hallazgo placentario",
        "Diferir cualquier estudio adicional hasta el tercer trimestre tardío",
        "Indicar resonancia magnética de rutina en lugar de la ecografía para toda paciente con antecedente de cesárea, por ser más sensible para el diagnóstico"
      ],
      "correct": 1,
      "whyCorrect": "Toda mujer con antecedente de cesárea previa en quien la ecografía morfológica del segundo trimestre muestra una placenta de localización anterior baja o placenta previa debe ser específicamente tamizada para espectro de acretismo placentario, sin esperar a que aparezcan síntomas ni diferir el estudio al tercer trimestre.",
      "pearl": "Cesárea previa + placenta anterior baja o previa en la ecografía del segundo trimestre: tamizaje específico para acretismo placentario, no una conducta expectante.",
      "trap": "Posponer el tamizaje de acretismo placentario hasta que aparezca sangrado o hasta el tercer trimestre, en vez de iniciarlo desde el hallazgo en la ecografía morfológica.",
      "cita": [
        {
          "donde": "RCOG Green-top Guideline 27a, 5.ª edición: resumen sobre acretismo",
          "texto": "Women at high risk of placenta accreta spectrum (PAS) at birth (previous history of caesarean birth presenting with an anterior low-lying placenta or placenta praevia) should be identified at the first antenatal appointment and provided with a care plan including screening for ultrasound signs associated with PAS at the 18+0–20+6 weeks FAS ultrasound examination."
        },
        {
          "donde": "RCOG Green-top Guideline 27a, 5.ª edición: resumen sobre acretismo",
          "texto": "Where ultrasound imaging expertise, including transvaginal scan, is available, routine MRI is not recommended in the evaluation of women with a high probability of PAS at birth."
        }
      ],
      "verificado": "2026-12-23",
      "porOpcion": [
        "No: el tamizaje se inicia con el hallazgo ecográfico y el antecedente de cesárea, sin esperar al sangrado.",
        "Correcta: cesárea previa con placenta anterior baja o previa obliga a buscar signos de acretismo en la ecografía morfológica.",
        "No: el tamizaje no se difiere al tercer trimestre tardío.",
        "No: con ecografía experta disponible no se recomienda la resonancia de rutina."
      ]
    },
    {
      "id": "gin-c63",
      "tipo": "conducta",
      "topic": "Ginecología · Masa anexial",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 28 años, asintomática, con hallazgo incidental en ecografía transvaginal de rutina: <span class='hy'>quiste anexial unilateral de 4 cm, de pared delgada, contenido anecoico, sin septos ni componente sólido</span>. ¿Cuál es la conducta más apropiada?",
      "options": [
        "CA-125 sérico único y alta sin seguimiento",
        "Control ecográfico cada 4 a 8 semanas buscando una tendencia regresiva de la lesión",
        "Biopsia percutánea guiada por ecografía para descartar malignidad",
        "Laparoscopia para resección inmediata del quiste"
      ],
      "correct": 1,
      "whyCorrect": "Un quiste simple pequeño, de paredes delgadas, sin componente sólido ni septos, indica casi invariablemente benignidad. Estas pacientes se pueden dejar en observación con controles ecográficos cada 4 a 8 semanas buscando una tendencia regresiva; si no ocurre, se indicaría cirugía.",
      "pearl": "Un quiste anexial puramente líquido, de pared delgada, sin septos ni componente sólido, indica casi invariablemente benignidad, incluso en mujeres posmenopáusicas.",
      "trap": "Biopsiar percutáneamente la lesión o llevarla a cirugía de inmediato sin dar tiempo a la observación ecográfica seriada.",
      "cita": [
        {
          "donde": "Toma de decisiones",
          "texto": "Aquellas pacientes con quistes simples pequeños de menos de 10 cm o masas con imágenes sugestivas de benignidad como quistes hemorrágicos o hidrosalpinx asintomáticos o poco sintomáticos, se pueden dejar en observación con controles ecográficos cada 4 – 8 semanas, en las cuales se debe observar una tendencia regresiva de la lesión; que en caso de no ocurrir indicaría cirugía."
        },
        {
          "donde": "Toma de decisiones",
          "texto": "Es importante tener en cuenta que en pacientes con tumores de ovarios NO están indicadas biopsias percutáneas para estudio histológico de la lesión; cuando se requiere descartar malignidad, la muestra para estudio debe ser tomada a través de cirugía."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: un único CA-125 sin seguimiento no basta; la conducta en un quiste simple pequeño es la observación ecográfica seriada.",
        "Correcta: un quiste simple pequeño, de pared delgada y sin componente sólido, se observa con ecografía cada 4 a 8 semanas.",
        "No: en tumores de ovario no están indicadas las biopsias percutáneas; la muestra se toma por cirugía solo si hay sospecha de malignidad.",
        "No: una imagen sugestiva de benignidad no requiere cirugía inmediata; primero se observa su evolución."
      ]
    },
    {
      "id": "gin-c64",
      "tipo": "conducta",
      "topic": "Ginecología · Masa anexial",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 32 años con masa anexial y <span class='hy'>CA-125 de 230 U/ml</span>, sin ascitis, sin evidencia de metástasis y sin historia familiar de cáncer de mama u ovario. ¿Qué conducta indican los criterios de referencia a ginecología oncológica?",
      "options": [
        "Observación con ecografía en 4 a 8 semanas, dado que no hay ascitis ni historia familiar",
        "Repetir el CA-125 en 6 semanas antes de decidir la conducta",
        "Remitir a ginecología oncológica para manejo en un nivel terciario",
        "Manejo quirúrgico por ginecología general, sin necesidad de remisión"
      ],
      "correct": 2,
      "whyCorrect": "En mujeres premenopáusicas, un CA-125 mayor de 200 U/ml es, por sí solo, criterio de referencia a ginecología oncológica, sin necesidad de que coexistan ascitis, metástasis o historia familiar.",
      "pearl": "En premenopáusicas el punto de corte de CA-125 para remitir es mayor de 200 U/ml; en posmenopáusicas, basta cualquier elevación mayor de 35 U/ml.",
      "trap": "Suponer que en premenopáusicas aplica el mismo punto de corte que en posmenopáusicas, o exigir que se cumplan varios criterios a la vez para remitir.",
      "cita": [
        {
          "donde": "¿Cuándo debería remitirse para cirugía por ginecología oncológica?",
          "texto": "La sociedad americana de ginecología oncológica sugiere referir a un nivel terciario de atención a pacientes con masas anexiales si son: • Premenopáusicas con: - CA-125 >200 U/ml. - Ascitis. - Evidencia de metástasis abdominales o a distancia. - Historia familiar de primer grado de cáncer de mama u ovario."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: el CA-125 mayor de 200 U/ml en premenopáusica ya es criterio suficiente de referencia, sin necesitar ascitis ni historia familiar.",
        "No: el criterio de referencia no exige repetir el CA-125 antes de remitir.",
        "Correcta: CA-125 mayor de 200 U/ml en una mujer premenopáusica es, por sí solo, criterio de referencia a ginecología oncológica.",
        "No: al cumplir criterio de referencia, el manejo corresponde a ginecología oncológica, no a ginecología general."
      ]
    },
    {
      "id": "gin-c65",
      "tipo": "conducta",
      "topic": "Ginecología · Masa anexial",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 24 años consulta por <span class='hy'>dolor pélvico intenso de inicio súbito, con náuseas y vómitos</span>, y se palpa una masa anexial al examen físico. ¿Cuál es la conducta inicial más apropiada?",
      "options": [
        "Observación con ecografía de control en 4 a 8 semanas",
        "Biopsia percutánea para definir el diagnóstico antes de decidir",
        "Analgesia ambulatoria y control en consulta externa en una semana",
        "Manejo quirúrgico urgente por sospecha de torsión ovárica"
      ],
      "correct": 3,
      "whyCorrect": "El dolor pélvico súbito e intenso asociado a náuseas y vómitos en una paciente con masa anexial es sugestivo de torsión ovárica con isquemia o ruptura con hemorragia: un abdomen agudo de origen ginecológico que es indicación de cirugía urgente.",
      "pearl": "Dolor súbito e intenso con náuseas y vómitos en una masa anexial sugiere torsión ovárica: un abdomen agudo ginecológico que no se maneja con observación.",
      "trap": "Dejar en observación o pedir estudios adicionales (biopsia, ecografía diferida) en vez de llevar a cirugía de urgencia ante un cuadro de abdomen agudo.",
      "cita": [
        {
          "donde": "Hallazgos clínicos",
          "texto": "La aparición repentina de dolor severo, asociado con náuseas y vómitos, es sugestiva de torsión ovárica con isquemia secundaria o ruptura con hemorragia que podría indicar una cirugía urgente por abdomen agudo de origen ginecológico."
        },
        {
          "donde": "Toma de decisiones",
          "texto": "Por ello se consideran como indicaciones de cirugía: ... Paciente con masa anexial con sospecha de ruptura o torsión (abdomen agudo)."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: un cuadro de abdomen agudo por sospecha de torsión no se maneja con observación diferida.",
        "No: en tumores de ovario no están indicadas las biopsias percutáneas.",
        "No: un abdomen agudo ginecológico no se maneja ambulatoriamente ni se difiere el control a una semana.",
        "Correcta: dolor súbito intenso con náuseas y vómitos en una masa anexial es sugestivo de torsión ovárica; indica cirugía urgente."
      ]
    },
    {
      "id": "gin-c66",
      "tipo": "conducta",
      "topic": "Ginecología · Masa anexial y embarazo",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Gestante de 14 semanas, asintomática, con hallazgo ecográfico incidental de <span class='hy'>masa anexial de 5 cm, sin ascitis ni características sugestivas de malignidad</span>. ¿Cuál es la conducta más apropiada?",
      "options": [
        "Observación, por tratarse de masas generalmente benignas y de resolución espontánea",
        "Cirugía inmediata para evitar complicaciones del embarazo",
        "Tomografía abdominal para caracterizar mejor la lesión",
        "Interrumpir el seguimiento obstétrico hasta definir el origen de la masa"
      ],
      "correct": 0,
      "whyCorrect": "La mayoría de las masas anexiales incidentales en gestantes asintomáticas son benignas y se deben observar; solo las masas altamente sospechosas de malignidad, mayores de 10 cm, con ascitis asociada o con abdomen agudo por torsión o ruptura se llevan a cirugía de inmediato.",
      "pearl": "Si se requiere cirugía electiva por una masa anexial del embarazo, se posterga hasta el segundo trimestre para reducir el riesgo de pérdida del embarazo.",
      "trap": "Pedir tomografía de rutina (radiación) o llevar a cirugía inmediata una masa pequeña, asintomática y sin signos de malignidad.",
      "cita": [
        {
          "donde": "Masas anexiales y embarazo",
          "texto": "Debido a que la mayoría de estas masas son encontradas incidentalmente en mujeres embarazadas asintomáticas, estas se deben observar; sin embargo, en pacientes con masas anexiales altamente sospechosas de malignidad, >10 cm, con ascitis asociada o con abdomen agudo por torsión o ruptura deben ser llevadas a cirugía de inmediato."
        },
        {
          "donde": "Masas anexiales y embarazo",
          "texto": "La evaluación inicial de estas mujeres es con ultrasonido o en su defecto resonancia, dado el riesgo asociado a la radiación de la tomografía."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "Correcta: masa incidental, asintomática y sin signos de malignidad en el embarazo se observa.",
        "No: sin ascitis, sin más de 10 cm ni signos de malignidad no hay indicación de cirugía inmediata.",
        "No: en el embarazo se prefiere el ultrasonido o la resonancia; la tomografía se evita por la radiación.",
        "No: este hallazgo no justifica interrumpir el seguimiento obstétrico."
      ]
    },
    {
      "id": "gin-c67",
      "tipo": "conducta",
      "topic": "Ginecología · Quiste anexial simple en posmenopausia",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer sin menstruación desde hace 10 años, estudio ecográfico pélvico de rutina sin síntomas: <span class='hy'>lesión anexial unilocular de 6 cm, contenido anecoico homogéneo, sin tabiques gruesos ni componente sólido</span>. ¿Cuál es el siguiente paso?",
      "options": [
        "Referencia inmediata a un centro de oncología ginecológica, dada la edad y el tiempo sin menstruar",
        "Vigilancia con estudios ecográficos repetidos, porque el hallazgo corresponde a una lesión líquida simple",
        "Programar quistectomía por vía laparoscópica sin más estudios",
        "Solicitar únicamente un marcador sérico y dar de alta sin más controles"
      ],
      "correct": 1,
      "whyCorrect": "Una imagen puramente líquida, de paredes finas y sin componente sólido corresponde a una lesión quística simple, que casi siempre resulta benigna aun después de la menopausia. Una cohorte de más de 2.700 mujeres sin menstruación con este tipo de hallazgo, vigiladas por años con estudios ecográficos repetidos, mostró regresión espontánea en tres de cada cuatro casos y ningún diagnóstico final de cáncer.",
      "pearl": "Una lesión anexial puramente líquida y de paredes finas casi siempre corresponde a benignidad, aun en mujeres sin menstruación desde hace años.",
      "trap": "Suponer que llevar años sin menstruar obliga por sí solo a cirugía o a remisión especializada, ignorando que la morfología líquida simple orienta a vigilancia.",
      "cita": [
        {
          "donde": "Hallazgos imagenológicos",
          "texto": "La identificación por ecografía de una lesión quística simple, definida como una masa cuyo contenido es puramente líquido, de paredes delgadas, sin componente sólido en su interior, sin septos ni tabiques, e incluso con un septo que la divida en 2 lóculos, indica casi invariablemente benignidad. Esto aplica de manera similar aún en mujeres postmenopáusicas; Modesitt y cols publicaron una serie de 2.763 mujeres postmenopáusicas con quistes simples de ovarios menores de 10 cm, las cuales se fueron seguidas con ecografía TV cada 6 meses por un promedio de 6,3 años, y se encontró resolución espontánea en el 75 % de los casos y en ninguno de los casos el diagnóstico final fue cáncer (11)."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: llevar años sin menstruar no obliga por sí solo a remisión oncológica cuando la imagen corresponde a una lesión líquida simple.",
        "Correcta: una lesión líquida simple casi siempre es benigna, incluso años después de la menopausia, y se puede vigilar con estudios repetidos.",
        "No: no toda lesión anexial requiere cirugía; una morfología líquida simple se vigila antes de operar.",
        "No: lo indicado es la vigilancia con imágenes repetidas, no solo un marcador sérico aislado sin más seguimiento."
      ]
    },
    {
      "id": "gin-c68",
      "tipo": "conducta",
      "topic": "Ginecología · Umbral de CA-125 en posmenopausia",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer sin menstruación desde hace 3 años, con masa anexial y <span class='hy'>marcador CA-125 en 42 U/ml</span>, sin líquido libre en cavidad, sin masa fija ni irregular, sin hallazgos a distancia y sin antecedentes familiares oncológicos. ¿Qué indica el protocolo de referencia especializada?",
      "options": [
        "Descartar el envío, pues la cifra no alcanza el límite descrito para mujeres aún menstruantes",
        "Solicitar un nuevo marcador en 6 semanas antes de definir el siguiente paso",
        "Enviar a un centro especializado en oncología ginecológica",
        "Continuar el seguimiento por el servicio de ginecología general, al faltar otros hallazgos de alarma"
      ],
      "correct": 2,
      "whyCorrect": "Para quienes ya no menstrúan, un marcador sérico por encima de 35 U/ml basta, por sí solo, como criterio de envío a un centro especializado en oncología ginecológica, sin requerir que se sumen otros hallazgos como líquido libre en cavidad, masas fijas, compromiso a distancia o antecedentes familiares.",
      "pearl": "El límite del marcador sérico para enviar a especialista cambia según el estado menstrual: 35 U/ml tras la menopausia, 200 U/ml mientras aún hay ciclos.",
      "trap": "Usar el límite más alto, reservado para quienes aún menstrúan, en una paciente sin ciclos desde hace años, subestimando el riesgo real.",
      "cita": [
        {
          "donde": "¿Cuándo debería remitirse para cirugía por ginecología oncológica?",
          "texto": "• Posmenopáusicas con: - CA-125 >35 U/ml. - Ascitis. - Masas irregulares o fijas a la pelvis. - Evidencia de metástasis abdominales o a distancia. - Historia familiar de primer grado de cáncer de mama u ovario."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: el límite de 200 U/ml corresponde a quienes aún menstrúan; para quienes no, basta un valor mayor de 35 U/ml.",
        "No: el protocolo de envío no exige repetir el marcador antes de decidir.",
        "Correcta: para quienes ya no menstrúan, un marcador sérico mayor de 35 U/ml es, por sí solo, criterio de envío especializado.",
        "No: al cumplir el criterio del marcador, corresponde manejo por un centro especializado, no por el servicio general."
      ]
    },
    {
      "id": "gin-c69",
      "tipo": "conducta",
      "topic": "Ginecología · Masa anexial",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 25 años, no gestante, asintomática, con hallazgo ecográfico de masa anexial de 5 cm con <span class='hy'>nódulo marcadamente hiperecogénico, sombra acústica y ecos de líneas intensas en su interior</span>, sin ascitis. ¿Cuál es la conducta más apropiada?",
      "options": [
        "Observación con ecografía seriada, por tratarse de un patrón sugestivo de benignidad (teratoma)",
        "Manejo quirúrgico, por tratarse de una lesión quística compleja de ovario",
        "CA-125 único y alta si es normal",
        "Repetir la ecografía en 6 meses antes de decidir la conducta"
      ],
      "correct": 1,
      "whyCorrect": "El nódulo hiperecogénico con sombra acústica es fuertemente sugestivo de teratoma, pero este hallazgo implica un componente que no corresponde a un quiste simple: se trata de una lesión quística compleja, y toda lesión quística compleja de ovario es indicación de cirugía, independientemente de que el patrón sugiera benignidad.",
      "pearl": "Un patrón ecográfico que sugiere un diagnóstico benigno específico (teratoma) no exime de la indicación quirúrgica reservada para toda lesión quística compleja de ovario.",
      "trap": "Asumir que un patrón ecográfico clásicamente benigno permite la observación, en vez de la conducta quirúrgica reservada para toda lesión quística compleja.",
      "cita": [
        {
          "donde": "Hallazgos imagenológicos",
          "texto": "Imágenes de nódulo marcadamente hiperecogénico con sombras acústicas y ecos de líneas intensas en su interior son un fuerte indicador de un teratoma (quistes dermoides), esto por la presencia de componente sebáceo, óseo, calcificaciones y pelos en su interior."
        },
        {
          "donde": "Toma de decisiones",
          "texto": "Por ello se consideran como indicaciones de cirugía: • Toda lesión sólida de ovario. • Toda lesión quística compleja de ovario. • Toda lesión aún quística simple mayor de 10 cm."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: aunque el patrón sugiere teratoma, se trata de una lesión quística compleja (no simple) y es indicación quirúrgica.",
        "Correcta: toda lesión quística compleja de ovario es indicación de cirugía, independientemente de que la imagen sugiera benignidad.",
        "No: un CA-125 aislado no sustituye la indicación quirúrgica de una lesión compleja.",
        "No: no se difiere la conducta con una ecografía de control cuando ya hay indicación quirúrgica por ser lesión compleja."
      ]
    },
    {
      "id": "gin-c70",
      "tipo": "conducta",
      "topic": "Ginecología · Masa anexial",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 45 años con quiste simple de ovario de 5 cm, inicialmente dejado en observación, con <span class='hy'>controles ecográficos mensuales durante 4 meses sin cambio en su tamaño ni características</span>. ¿Cuál es la conducta más apropiada en este momento?",
      "options": [
        "Continuar la observación ecográfica indefinidamente, dado que sigue siendo un quiste simple",
        "Manejo quirúrgico, por ausencia de regresión tras 4 meses de vigilancia",
        "Biopsia percutánea guiada por ecografía antes de decidir cirugía",
        "CA-125 seriado cada mes, sin cambiar la conducta expectante"
      ],
      "correct": 1,
      "whyCorrect": "Las lesiones quísticas simples del ovario dejadas en observación que no presentan regresión luego de 4 meses de vigilancia se consideran indicación de cirugía.",
      "pearl": "La ausencia de regresión de un quiste simple tras 4 meses de vigilancia ecográfica es, por sí misma, indicación de cirugía.",
      "trap": "Continuar observando indefinidamente un quiste simple que ya cumplió el plazo de vigilancia sin mostrar regresión.",
      "cita": [
        {
          "donde": "Toma de decisiones",
          "texto": "Por ello se consideran como indicaciones de cirugía: ... Lesiones quísticas simples del ovario que han sido dejadas en observación, pero no presentan regresión luego de 4 meses de vigilancia."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: la falta de regresión a los 4 meses de vigilancia es, por sí sola, indicación de cirugía; no se continúa observando indefinidamente.",
        "Correcta: un quiste simple sin regresión tras 4 meses de vigilancia es indicación quirúrgica.",
        "No: en tumores de ovario no están indicadas las biopsias percutáneas.",
        "No: seguir el CA-125 sin cambiar la conducta no corresponde cuando ya se cumplió el plazo de vigilancia sin regresión."
      ]
    },
    {
      "id": "gin-c71",
      "tipo": "datos",
      "topic": "Ginecología · Masa anexial",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer posmenopáusica con masa anexial; la ecografía muestra <span class='hy'>quiste multilocular con áreas sólidas</span> (sin metástasis, ascitis ni lesión bilateral), y CA-125 de 90 U/ml. Según el Índice de Riesgo de Malignidad (IRM = U x M x CA-125), ¿cuál es la interpretación correcta?",
      "options": [
        "IRM = 3 (U) × 3 (M) × 90 = 810; al ser mayor de 200, se debe remitir a ginecología oncológica",
        "IRM = 1 (U) × 3 (M) × 90 = 270; al ser mayor de 200, se debe remitir a ginecología oncológica",
        "IRM = 3 (U) × 1 (M) × 90 = 270; al ser mayor de 200, se debe remitir a ginecología oncológica",
        "IRM = 3 (U) × 3 (M) × 90 = 810; al ser menor de 1000, puede operarse por ginecología general"
      ],
      "correct": 0,
      "whyCorrect": "El puntaje U es 3 porque hay dos o más hallazgos ecográficos de riesgo presentes (quiste multilocular y áreas sólidas); el puntaje M es 3 por tratarse de una paciente posmenopáusica. El IRM resultante (3 × 3 × 90 = 810) supera el punto de corte de 200, con el cual se predice malignidad, por lo que corresponde remitir a ginecología oncológica.",
      "pearl": "Con un punto de corte de IRM mayor de 200 se predice malignidad; por debajo de 200, la paciente puede operarse con bastante seguridad por ginecólogos generales.",
      "trap": "Calcular mal el puntaje ecográfico U (debe ser 3 cuando hay dos o más hallazgos, no 1) o el puntaje M (3 en posmenopáusicas, no 1), o aplicar un punto de corte distinto al de 200.",
      "cita": [
        {
          "donde": "¿Cuándo debería remitirse para cirugía por ginecología oncológica?",
          "texto": "IRM = U x M x CA 125. Donde U es el puntaje ecográfico y M es el estado menopáusico. El puntaje U es 0 cuando ninguna imagen de las descritas en la tabla se encontraba presente, 1 si se observaba una y 3 cuando se encontraron dos o más. El puntaje M se valora como 1 o 3 según las pacientes fueran pre o posmenopáusicas respectivamente."
        },
        {
          "donde": "¿Cuándo debería remitirse para cirugía por ginecología oncológica?",
          "texto": "Con un punto de corte de >200 se puede predecir malignidad con una sensibilidad, especificidad, valor predictivo positivo y negativo de 80, 86, 52 y 95 %, respectivamente; y una precisión diagnóstica de 85 %. ... aquellas pacientes con un índice de riesgo de malignidad por debajo de 200 pueden ser llevadas a cirugía con bastante seguridad por ginecólogos generales."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "Correcta: U=3 (dos o más hallazgos), M=3 (posmenopáusica), IRM=810, mayor de 200: se remite a ginecología oncológica.",
        "No: el puntaje U debe ser 3, no 1, porque hay dos hallazgos ecográficos presentes (quiste multilocular y áreas sólidas).",
        "No: el puntaje M debe ser 3 por tratarse de una paciente posmenopáusica, no 1.",
        "No: el punto de corte del IRM es 200, no 1000; con 810 corresponde remitir a ginecología oncológica."
      ]
    },
    {
      "id": "gin-c72",
      "tipo": "diagnostico",
      "topic": "Ginecología · Marcadores de células germinales",
      "difficulty": "residencia",
      "src": "udea_gin26",
      "vignette": "Mujer de 19 años con <span class='hy'>masa anexial compleja</span>. ¿Qué panel de marcadores tumorales corresponde solicitar en este grupo etario?",
      "options": [
        "Solo CA-125 y antígeno carcinoembrionario (ACE)",
        "AFP, BHCG y LDH, sumados a CA-125 y ACE",
        "Solo BHCG, para descartar un coriocarcinoma gestacional",
        "Ninguno: el diagnóstico se define solo con el estudio de patología tras la cirugía"
      ],
      "correct": 1,
      "whyCorrect": "En mujeres premenárquicas, adolescentes o menores de 30 años con masa anexial compleja se deben solicitar los cinco marcadores (AFP, BHCG, LDH, CA-125 y ACE), porque este es el grupo etario donde son más comunes los tumores de células germinales, a diferencia de las mayores de 30 años, en quienes regularmente solo se requieren los marcadores de tumores epiteliales (CA-125 y ACE).",
      "pearl": "En mujeres menores de 30 años con masa anexial compleja se solicitan los cinco marcadores (AFP, BHCG, LDH, CA-125, ACE); en mayores de 30 años, habitualmente solo CA-125 y ACE.",
      "trap": "Pedir solo los marcadores de tumores epiteliales (CA-125, ACE) en una paciente joven con alto riesgo de tumor de células germinales.",
      "cita": [
        {
          "donde": "Marcadores tumorales",
          "texto": "En aquellas pacientes en quienes hay sospecha de tumores de células germinales (premenárquicas, adolescentes o mujeres menores de 30 años con masa anexial compleja) se deben solicitar los cinco marcadores arriba descritos, CA-125 y ACE porque los tumores epiteliales son los más comunes de todos los tumores de ovario y los marcadores para células germinales, por ser este el grupo etario donde son más comunes."
        },
        {
          "donde": "Marcadores tumorales",
          "texto": "Mujeres de más de 30 años regularmente solo requieren marcadores para tumores epiteliales CA-125 y ACE."
        }
      ],
      "verificado": "2026-12-18",
      "porOpcion": [
        "No: ese es el panel usado en mayores de 30 años; en menores de 30 con masa compleja se agregan los marcadores de células germinales.",
        "Correcta: en mujeres menores de 30 años con masa anexial compleja se piden los cinco marcadores (AFP, BHCG, LDH, CA-125, ACE).",
        "No: la BHCG sola no basta; se requieren los cinco marcadores en este grupo etario.",
        "No: los marcadores tumorales sí orientan el diagnóstico antes de la cirugía en este grupo etario."
      ]
    },
    {
      "id": "gin-c73",
      "topic": "Endocrinología ginecológica · SOP: cuándo no se necesita ecografía ni AMH",
      "difficulty": "residencia",
      "src": "sop_int23",
      "vignette": "Mujer de 26 años con ciclos cada 45 a 60 días desde hace 3 años e <span class='hy'>hirsutismo</span> (Ferriman-Gallwey modificado de 9). Se descartaron otras causas. ¿Qué se necesita para confirmar el síndrome de ovario poliquístico?",
      "options": [
        "Ninguna prueba adicional para cumplir los criterios",
        "Ecografía transvaginal con recuento folicular",
        "Hormona antimülleriana sérica",
        "Testosterona total y libre"
      ],
      "correct": 0,
      "whyCorrect": "Tiene ciclos irregulares y hiperandrogenismo clínico. Con esas dos características el diagnóstico está hecho: no se requieren ecografía ni hormona antimülleriana.",
      "pearl": "Ciclos irregulares + hiperandrogenismo, excluidas otras causas, bastan.",
      "trap": "Pedir ecografía o AMH por rutina cuando ya hay dos criterios.",
      "cita": [
        {
          "donde": "Guía internacional de SOP 2023, recomendación 1.5.2",
          "texto": "in patients with irregular menstrual cycles and hyperandrogenism, an AMH level is not necessary for PCOS diagnosis"
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "diagnostico",
      "porOpcion": [
        "Correcta: ciclos irregulares y hirsutismo ya cumplen el diagnóstico.",
        "No: la morfología ovárica no hace falta si ya hay los otros dos criterios.",
        "No: con ciclos irregulares e hiperandrogenismo no es necesaria.",
        "No: el hiperandrogenismo ya es evidente en la clínica."
      ]
    },
    {
      "id": "gin-c74",
      "topic": "Endocrinología ginecológica · SOP: adolescente que no completa criterios",
      "difficulty": "dificil",
      "src": "sop_int23",
      "vignette": "Adolescente de 16 años, con menarquia hace 3 años, consulta por ciclos cada 50 días. No tiene hirsutismo, acné grave ni androgenos elevados. Trae una ecografía con <span class='hy'>25 folículos en un ovario</span>. ¿Cuál es la conducta diagnóstica correcta?",
      "options": [
        "Diagnosticar síndrome de ovario poliquístico",
        "Pedir hormona antimülleriana para confirmar",
        "Repetir la ecografía por vía transvaginal",
        "No diagnosticar aún y reevaluar más adelante"
      ],
      "correct": 3,
      "whyCorrect": "En adolescentes no se recomienda la ecografía ni la hormona antimülleriana para el diagnóstico. Solo tiene ciclos irregulares, así que no cumple criterios; se puede considerar de riesgo aumentado y reevaluar.",
      "pearl": "En adolescentes el diagnóstico descansa en ciclos irregulares más hiperandrogenismo.",
      "trap": "Aplicar el umbral de folículos de la adulta a una adolescente.",
      "cita": [
        {
          "donde": "Guía internacional de SOP 2023, recomendación 1.4.6",
          "texto": "There are no definitive criteria to define polycystic ovary morphology (PCOM) on ultrasound in adolescents; hence, it is not recommended in adolescents."
        },
        {
          "donde": "Guía internacional de SOP 2023, recomendación 1.1.4",
          "texto": "For adolescents who have features of PCOS, but do not meet diagnostic criteria, an “increased risk” could be considered and reassessment is advised at or before full reproductive maturity, 8 years post menarche."
        },
        {
          "donde": "Guía internacional de SOP 2023, recomendación 1.5.4",
          "texto": "Serum AMH should not yet be used in adolescents."
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "diagnostico",
      "porOpcion": [
        "No: sin hiperandrogenismo no cumple, y la ecografía no cuenta a esta edad.",
        "No: la AMH aún no se usa en adolescentes.",
        "No: en adolescentes no se define morfología poliquística por ecografía.",
        "Correcta: se considera riesgo aumentado y se reevalúa hacia los 8 años posmenarquia."
      ]
    },
    {
      "id": "gin-c75",
      "topic": "Endocrinología ginecológica · SOP: andrógenos con anticonceptivo oral",
      "difficulty": "dificil",
      "src": "sop_int23",
      "vignette": "Mujer de 24 años que toma <span class='hy'>anticonceptivo oral combinado</span> desde hace 4 años. No tiene hirsutismo evidente y es indispensable medir andrógenos para aclarar si tiene ovario poliquístico. ¿Cuál es el paso correcto?",
      "options": [
        "Medir testosterona libre calculada sin suspenderlo",
        "Suspenderlo mínimo 3 meses con otra anticoncepción y medir",
        "Suspenderlo 2 semanas y medir en la fase folicular",
        "Medir DHEAS y androstenediona sin suspenderlo"
      ],
      "correct": 1,
      "whyCorrect": "La píldora sube la globulina transportadora de hormonas sexuales y baja la producción de andrógenos, por lo que la medición no es confiable. Si es imprescindible, se suspende al menos 3 meses y se usa otra anticoncepción.",
      "pearl": "Con anticonceptivo oral combinado no se puede valorar bien el hiperandrogenismo bioquímico.",
      "trap": "Confiar en la testosterona libre calculada mientras toma la píldora.",
      "cita": [
        {
          "donde": "Guía internacional de SOP 2023, recomendación 1.2.6",
          "texto": "It is very difficult to reliably assess for biochemical hyperandrogenism in women on the combined oral contraceptive pill (COCP) as the pill increases sex hormone-binding globulin and reduces gonadotrophin-dependent androgen production. If already on the COCP and assessment of biochemical androgens is imperative, the pill should be withdrawn for a minimum of 3 months and contraception should be managed otherwise during this time."
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "diagnostico",
      "porOpcion": [
        "No: la píldora altera la globulina y la producción de andrógenos.",
        "Correcta: es el plazo mínimo, cubriendo la anticoncepción por otro medio.",
        "No: 2 semanas no alcanzan; el mínimo son 3 meses.",
        "No: la píldora reduce la producción de andrógenos dependiente de gonadotropinas."
      ]
    },
    {
      "id": "gin-c76",
      "topic": "Endocrinología ginecológica · SOP: umbral de folículos en la ecografía",
      "difficulty": "basica",
      "src": "sop_int23",
      "vignette": "Mujer adulta con hirsutismo y ciclos regulares. Se le hace ecografía transvaginal con un equipo moderno para definir morfología de ovario poliquístico. ¿Cuál es el <span class='hy'>umbral de folículos por ovario</span> en al menos un ovario?",
      "options": [
        "≥ 10",
        "≥ 12",
        "≥ 20",
        "≥ 25"
      ],
      "correct": 2,
      "whyCorrect": "El umbral en adultas es de 20 o más folículos por ovario. El de 10 es para folículos por corte cuando el equipo o la imagen no permiten contar todo el ovario.",
      "pearl": "FNPO ≥ 20; si la imagen no basta, volumen ≥ 10 mL o ≥ 10 folículos por corte.",
      "trap": "Usar el corte por sección (10) como si fuera el del ovario completo.",
      "cita": [
        {
          "donde": "Guía internacional de SOP 2023, recomendación 1.4.4",
          "texto": "Follicle number per ovary (FNPO) ≥ 20 in at least 1 ovary should be considered the threshold for PCOM in adults."
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "datos",
      "porOpcion": [
        "No: 10 es el corte por sección, no por ovario completo.",
        "No: el umbral vigente es mayor.",
        "Correcta: 20 o más en al menos un ovario.",
        "No: el umbral es 20."
      ]
    },
    {
      "id": "gin-c77",
      "topic": "Endocrinología ginecológica · SOP: criterio ecográfico con imagen limitada",
      "difficulty": "residencia",
      "src": "sop_int23",
      "vignette": "Mujer adulta en estudio por ovario poliquístico. La ecografía transabdominal tiene <span class='hy'>mala calidad y no permite contar los folículos</span> de todo el ovario. ¿Qué medida sirve para definir morfología poliquística?",
      "options": [
        "Volumen ovárico ≥ 7 mL",
        "Volumen ovárico ≥ 10 mL",
        "Volumen ovárico ≥ 15 mL",
        "Relación entre estroma y área ovárica"
      ],
      "correct": 1,
      "whyCorrect": "Cuando el equipo o la imagen no permiten un recuento confiable, se usa volumen ovárico de 10 mL o más, o 10 o más folículos por corte, en al menos un ovario.",
      "pearl": "El volumen ovárico es el respaldo cuando no se pueden contar folículos.",
      "trap": "Usar un corte de volumen distinto de 10 mL.",
      "cita": [
        {
          "donde": "Guía internacional de SOP 2023, recomendación 1.4.5",
          "texto": "Ovarian volume (OV) ≥ 10 mL or follicle number per section (FNPS) ≥ 10 in at least 1 ovary in adults should be considered the threshold for PCOM if using older technology or image quality is insufficient"
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "datos",
      "porOpcion": [
        "No: el corte es mayor.",
        "Correcta: 10 mL o más en al menos un ovario.",
        "No: el corte es 10 mL.",
        "No: el criterio se basa en volumen o número de folículos."
      ]
    },
    {
      "id": "gin-c78",
      "topic": "Endocrinología ginecológica · SOP: definición de ciclo irregular",
      "difficulty": "residencia",
      "src": "sop_int23",
      "vignette": "Mujer de 28 años, con menarquia a los 12, consulta por sus ciclos. ¿Cuál de estos patrones cumple la definición de <span class='hy'>ciclo irregular</span> para su etapa?",
      "options": [
        "Ciclos cada 34 días, unas 10 menstruaciones al año",
        "Ciclos cada 22 días, sin cambios desde hace años",
        "Ciclos cada 33 días con sangrado de 7 días",
        "Ciclos cada 38 días, unas 9 menstruaciones al año"
      ],
      "correct": 3,
      "whyCorrect": "Desde 3 años después de la menarquia hasta la perimenopausia, es irregular un ciclo menor de 21 o mayor de 35 días, o menos de 8 ciclos al año. Ciclos de 38 días superan los 35.",
      "pearl": "Adulta: menos de 21 días, más de 35 o menos de 8 ciclos al año.",
      "trap": "Usar el límite de 45 días, que es el de 1 a menos de 3 años posmenarquia.",
      "cita": [
        {
          "donde": "Guía internacional de SOP 2023, recomendación 1.1.1",
          "texto": "3 years post menarche to perimenopause: <21 or >35 days or <8 cycles per year."
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "datos",
      "porOpcion": [
        "No: 34 días está dentro del límite y supera 8 ciclos.",
        "No: 22 días no es menor de 21.",
        "No: 33 días está dentro del rango.",
        "Correcta: 38 días supera el límite de 35."
      ]
    },
    {
      "id": "gin-c79",
      "topic": "Ginecología · Enfermedad pélvica inflamatoria: inicio del tratamiento",
      "difficulty": "residencia",
      "src": "cdc_its21",
      "vignette": "Mujer de 22 años, sexualmente activa, con dolor en hemiabdomen inferior de 3 días. Afebril. Tiene <span class='hy'>dolor a la movilización del cuello uterino</span>, sin masas anexiales. Prueba de embarazo negativa y no se halla otra causa. Las pruebas de gonococo y clamidia tardan 3 días. ¿Cuál es la conducta?",
      "options": [
        "Iniciar antibiótico empírico para infección pélvica hoy",
        "Esperar las pruebas de gonococo y clamidia para tratar",
        "Pedir ecografía transvaginal y tratar si muestra cambios",
        "Programar laparoscopia para confirmar salpingitis"
      ],
      "correct": 0,
      "whyCorrect": "En una mujer joven sexualmente activa con dolor pélvico y sin otra causa, basta uno de los tres criterios mínimos (movilización cervical, útero o anexos dolorosos) para tratar de inmediato.",
      "pearl": "Umbral bajo: un solo criterio mínimo basta para tratar la enfermedad pélvica inflamatoria.",
      "trap": "Esperar fiebre, ecografía o resultados microbiológicos: el retraso aumenta las secuelas.",
      "cita": [
        {
          "donde": "STI Treatment Guidelines, Pelvic Inflammatory Disease, Diagnostic Considerations",
          "texto": "Presumptive treatment for PID should be initiated for sexually active young women and other women at risk for STIs if they are experiencing pelvic or lower abdominal pain, if no cause for the illness other than PID can be identified, and if one or more of the following three minimum clinical criteria are present on pelvic examination: cervical motion tenderness, uterine tenderness, or adnexal tenderness."
        }
      ],
      "verificado": "2026-12-26",
      "tipo": "conducta",
      "porOpcion": [
        "Correcta: tratamiento presuntivo con un criterio mínimo.",
        "No: las pruebas se toman, pero el tratamiento no espera el resultado.",
        "No: una ecografía normal no descarta la enfermedad.",
        "No: es invasiva y no detecta endometritis."
      ],
      "estado": "pendiente"
    },
    {
      "id": "gin-c80",
      "topic": "Ginecología · Enfermedad pélvica inflamatoria: esquema ambulatorio",
      "difficulty": "residencia",
      "src": "cdc_its21",
      "vignette": "Mujer de 27 años con enfermedad pélvica inflamatoria <span class='hy'>leve a moderada</span>, sin embarazo, absceso ni alergias. Tolera la vía oral y puede volver a control. ¿Cuál es el esquema de elección?",
      "options": [
        "Ceftriaxona 500 mg IM única más doxiciclina por 14 días",
        "Ceftriaxona 500 mg IM única, doxiciclina y metronidazol 14 días",
        "Ceftriaxona 500 mg IM única, azitromicina y metronidazol",
        "Levofloxacino 500 mg al día y metronidazol por 14 días"
      ],
      "correct": 1,
      "whyCorrect": "El esquema ambulatorio recomendado es ceftriaxona 500 mg IM en dosis única, doxiciclina 100 mg cada 12 horas por 14 días y metronidazol 500 mg cada 12 horas por 14 días.",
      "pearl": "El metronidazol hace parte del esquema de base: cubre anaerobios y vaginosis.",
      "trap": "Dejar solo ceftriaxona y doxiciclina, o usar quinolona de entrada pese a la resistencia del gonococo.",
      "cita": [
        {
          "donde": "STI Treatment Guidelines, Pelvic Inflammatory Disease, Recommended Intramuscular or Oral Regimens",
          "texto": "Ceftriaxone 500 mg IM in a single dose*\nPLUS\nDoxycycline 100 mg orally 2 times/day for 14 days\nWITH\nMetronidazole 500 mg orally 2 times/day for 14 days"
        }
      ],
      "verificado": "2026-12-26",
      "tipo": "conducta",
      "porOpcion": [
        "No: falta la cobertura de anaerobios con metronidazol.",
        "Correcta: es el esquema intramuscular u oral recomendado.",
        "No: la azitromicina no reemplaza a la doxiciclina en el esquema recomendado.",
        "No: la quinolona queda para alergia a cefalosporinas con bajo riesgo de gonorrea."
      ],
      "estado": "pendiente"
    },
    {
      "id": "gin-c81",
      "topic": "Ginecología · Enfermedad pélvica inflamatoria: manejo de contactos",
      "difficulty": "dificil",
      "src": "cdc_its21",
      "vignette": "Mujer con enfermedad pélvica inflamatoria aguda y pruebas de gonococo y clamidia <span class='hy'>negativas</span>. Se va a notificar a sus parejas. ¿Las parejas de qué periodo previo al inicio de los síntomas deben evaluarse y recibir tratamiento presuntivo?",
      "options": [
        "Últimos 30 días",
        "Últimos 60 días",
        "Últimos 90 días",
        "Últimos 180 días"
      ],
      "correct": 1,
      "whyCorrect": "Se evalúan y tratan de forma presuntiva para gonococo y clamidia los contactos de los 60 días previos al inicio de síntomas, sin importar el germen aislado.",
      "pearl": "En enfermedad pélvica inflamatoria los contactos se tratan aunque las pruebas de la paciente sean negativas.",
      "trap": "Creer que unas pruebas negativas eximen a la pareja, o usar la ventana de 90 días de la sífilis primaria.",
      "cita": [
        {
          "donde": "STI Treatment Guidelines, Pelvic Inflammatory Disease, Management of Sex Partners",
          "texto": "Persons who have had sexual contact with a partner with PID during the 60 days preceding symptom onset should be evaluated, tested, and presumptively treated for chlamydia and gonorrhea, regardless of the PID etiology or pathogens isolated."
        }
      ],
      "verificado": "2026-12-26",
      "tipo": "datos",
      "porOpcion": [
        "No: la ventana es más amplia.",
        "Correcta: 60 días.",
        "No: 90 días se usa en otras infecciones, como la sífilis primaria.",
        "No: excede la ventana definida."
      ],
      "estado": "pendiente"
    },
{
 "id": "gin-c82",
 "topic": "Control prenatal · Diabetes gestacional: fármaco cuando no bastan dieta y ejercicio",
 "difficulty": "residencia",
 "src": "ada_soc27",
 "vignette": "Gestante de 31 años, semana 29, con diabetes gestacional. Tras terapia nutricional y actividad física bien cumplidas, mantiene <span class='hy'>glucemias en ayunas entre 104 y 112 mg/dL</span>. Ecografía con feto en percentil 88. ¿Cuál es el paso siguiente?",
 "options": [
  "Agregar insulina",
  "Agregar metformina como primera línea",
  "Agregar gliburida como primera línea",
  "Mantener dieta y repetir en un mes"
 ],
 "correct": 0,
 "whyCorrect": "La terapia nutricional y de estilo de vida es el manejo inicial; si no alcanza las metas se agrega insulina, que es el fármaco preferido. Metformina y gliburida no se usan como primera línea porque cruzan la placenta.",
 "pearl": "Diabetes gestacional: dieta y ejercicio; si no alcanza, insulina.",
 "trap": "Elegir metformina por comodidad de la vía oral.",
 "cita": [
  {
   "donde": "ADA Standards of Care in Diabetes—2027, sección 15, recomendación 15.14",
   "texto": "Insulin should be added if needed to achieve glycemic goals."
  },
  {
   "donde": "ADA Standards of Care in Diabetes—2027, sección 15, recomendación 15.19",
   "texto": "Metformin and glyburide, individually or in combination, should not be used as first-line agents for the management of diabetes in pregnancy because both cross the placenta to the fetus"
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: insulina.",
  "No: cruza la placenta y no es de primera línea.",
  "No: cruza la placenta y no es de primera línea.",
  "No: las glucemias están por encima de la meta."
 ]
},
{
 "id": "gin-c83",
 "topic": "Control prenatal · Diabetes gestacional: metas de glucemia",
 "difficulty": "basica",
 "src": "ada_soc27",
 "vignette": "Gestante con diabetes gestacional, semana 30, en manejo nutricional. Trae su automonitoreo: <span class='hy'>ayunas 91 mg/dL</span> y glucemia una hora después de las comidas entre 150 y 165 mg/dL. ¿Cómo se interpreta?",
 "options": [
  "Ayunas en meta y posprandial fuera de meta",
  "Ayunas y posprandial dentro de meta",
  "Ayunas fuera de meta y posprandial en meta",
  "Ayunas y posprandial fuera de meta"
 ],
 "correct": 0,
 "whyCorrect": "Los límites superiores son: ayunas menor de 95 mg/dL, y posprandial de 1 hora menor de 140 mg/dL o de 2 horas menor de 120 mg/dL. La cifra en ayunas cumple y la de 1 hora no.",
 "pearl": "Metas: menos de 95 en ayunas, menos de 140 a la hora, menos de 120 a las dos horas.",
 "trap": "Aplicar las metas de la población no embarazada.",
 "cita": [
  {
   "donde": "ADA Standards of Care in Diabetes—2027, sección 15, recomendación 15.8",
   "texto": "Upper limits of glucose goals are fasting plasma glucose <95 mg/dL (<5.3 mmol/L) and either 1-h postprandial glucose <140 mg/dL (<7.8 mmol/L) or 2-h postprandial glucose <120 mg/dL (<6.7 mmol/L)."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "datos",
 "porOpcion": [
  "Correcta: solo la posprandial está alta.",
  "No: la posprandial supera 140 mg/dL.",
  "No: 91 es menor de 95 y la posprandial está alta.",
  "No: la de ayunas está en meta."
 ]
},
{
 "id": "gin-c84",
 "topic": "Puerperio · Diabetes gestacional: tamizaje posparto",
 "difficulty": "residencia",
 "src": "ada_soc27",
 "vignette": "Mujer de 33 años que tuvo diabetes gestacional tratada con dieta. Consulta a las <span class='hy'>6 semanas posparto</span>, lactando y asintomática. Sus glucemias en el hospital fueron normales. ¿Cuál es la conducta?",
 "options": [
  "Prueba de tolerancia oral con 75 g",
  "Hemoglobina glicosilada ahora",
  "Ningún estudio si la glucemia fue normal",
  "Glucemia en ayunas dentro de tres años"
 ],
 "correct": 0,
 "whyCorrect": "Con diabetes gestacional reciente se hace prueba de tolerancia oral a la glucosa con 75 g entre las 4 y 12 semanas posparto, interpretada con criterios de no embarazo; luego tamizaje cada 1 a 3 años de por vida.",
 "pearl": "Posparto: curva de 75 g a las 4–12 semanas y luego cada 1–3 años.",
 "trap": "Dar por resuelta la diabetes porque la glucemia se normalizó al nacer el bebé.",
 "cita": [
  {
   "donde": "ADA Standards of Care in Diabetes—2027, sección 15, recomendación 15.28",
   "texto": "Among individuals with a recent history of GDM, perform a 75-g oral glucose tolerance test at 4–12 weeks postpartum and interpret using nonpregnancy diagnostic criteria."
  },
  {
   "donde": "ADA Standards of Care in Diabetes—2027, sección 15, recomendación 15.29",
   "texto": "Individuals with a history of GDM should have lifelong screening for the development of type 2 diabetes or prediabetes every 1–3 years."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: curva de 75 g ahora.",
  "No: la recomendación posparto temprana es la curva.",
  "No: el riesgo persiste de por vida.",
  "No: se omite la evaluación posparto."
 ]
},
{
 "id": "gin-c85",
 "tipo": "diagnostico",
 "topic": "Endocrinología ginecológica · SOP: tamizaje de la glucemia",
 "difficulty": "residencia",
 "src": "sop_int23",
 "vignette": "Mujer de 25 años con diagnóstico reciente de síndrome de ovario poliquístico. <span class='hy'>IMC de 22 kg/m²</span>, sin diabetes conocida. ¿Cuál es la prueba más exacta para evaluar su estado glucémico?",
 "options": [
  "Hemoglobina glucosilada",
  "Glucemia en ayunas",
  "Curva de tolerancia con 75 g de glucosa",
  "Insulina en ayunas con índice HOMA"
 ],
 "correct": 2,
 "whyCorrect": "La prueba de tolerancia oral con 75 g es la más exacta para evaluar la glucemia en SOP, sin importar el IMC. La glucemia en ayunas o la HbA1c se consideran si no puede hacerse, con una exactitud bastante menor.",
 "pearl": "SOP: curva con 75 g aunque la paciente sea delgada.",
 "trap": "Omitir la curva porque el IMC es normal.",
 "cita": [
  {
   "donde": "Guía internacional de SOP 2023, recomendación 1.9.9",
   "texto": "Healthcare professionals and women with PCOS should recommend the 75-g oral glucose tolerance test (OGTT) as the most accurate test to assess glycaemic status in PCOS, regardless of BMI."
  },
  {
   "donde": "Guía internacional de SOP 2023, recomendación 1.9.10",
   "texto": "If an OGTT cannot be performed, fasting plasma glucose and/or glycated haemoglobin (HbA1c) could be considered, noting significantly reduced accuracy."
  },
  {
   "donde": "Guía internacional de SOP 2023, recomendación 1.9.12",
   "texto": "Insulin resistance is a pathophysiological factor in PCOS; however, clinically available insulin assays are of limited clinical relevance and are not recommended in routine care"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es alternativa si no se puede hacer la curva, con menor exactitud.",
  "No: es alternativa si no se puede hacer la curva, con menor exactitud.",
  "Correcta: la más exacta, con cualquier IMC.",
  "No: las pruebas de insulina no se recomiendan en la atención habitual."
 ]
},
{
 "id": "gin-c86",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · SOP: hirsutismo y ciclos irregulares",
 "difficulty": "basica",
 "src": "sop_int23",
 "vignette": "Mujer de 23 años con síndrome de ovario poliquístico, IMC de 24 kg/m² y glucemia normal. Le molestan el <span class='hy'>hirsutismo y los ciclos irregulares</span>. No desea embarazo y no tiene contraindicaciones farmacológicas. ¿Qué fármaco es preferible para empezar?",
 "options": [
  "Metformina en dosis progresiva",
  "Espironolactona en dosis baja",
  "Letrozol en ciclos",
  "Anticonceptivo oral combinado"
 ],
 "correct": 3,
 "whyCorrect": "Para el hirsutismo y los ciclos irregulares se prefiere el anticonceptivo oral combinado sobre la metformina. La metformina se prefiere cuando la indicación es metabólica.",
 "pearl": "SOP: anticonceptivo para vello y ciclos; metformina para lo metabólico.",
 "trap": "Dar metformina a toda paciente con SOP sin mirar el motivo de consulta.",
 "cita": [
  {
   "donde": "Guía internacional de SOP 2023, recomendación 4.4.1",
   "texto": "COCP could be used over metformin for management of hirsutism in irregular menstrual cycles in PCOS."
  },
  {
   "donde": "Guía internacional de SOP 2023, recomendación 4.4.2",
   "texto": "Metformin could be used over COCP for metabolic indications in PCOS."
  },
  {
   "donde": "Guía internacional de SOP 2023, recomendación sobre antiandrógenos",
   "texto": "In combination with effective contraception, anti-androgens could be considered to treat hirsutism in women with PCOS, if there is a suboptimal response after a minimum of 6 months of COCP and/or cosmetic therapy."
  },
  {
   "donde": "Guía internacional de SOP 2023, recomendación 5.3.1",
   "texto": "Letrozole should be the first-line pharmacological treatment for ovulation induction in infertile anovulatory women with PCOS, with no other infertility factors."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: se prefiere para indicaciones metabólicas.",
  "No: el antiandrógeno se reserva para la respuesta insuficiente y exige anticoncepción eficaz.",
  "No: es para inducir la ovulación cuando se busca embarazo.",
  "Correcta: cubre el hirsutismo y los ciclos irregulares."
 ]
},
{
 "id": "gin-c87",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · SOP: infertilidad anovulatoria",
 "difficulty": "residencia",
 "src": "sop_int23",
 "vignette": "Mujer de 29 años con síndrome de ovario poliquístico, <span class='hy'>anovulatoria</span>, con deseo de embarazo desde hace 14 meses. Las trompas son permeables y el espermograma es normal. Prueba de embarazo negativa. ¿Cuál es el tratamiento farmacológico de primera línea?",
 "options": [
  "Citrato de clomifeno",
  "Metformina",
  "Gonadotropinas",
  "Letrozol"
 ],
 "correct": 3,
 "whyCorrect": "El letrozol es la primera línea para inducir la ovulación en mujeres infértiles anovulatorias con SOP y sin otro factor de infertilidad. En muchos países su uso está fuera de indicación, lo que se debe informar a la paciente.",
 "pearl": "SOP con infertilidad anovulatoria: letrozol primero.",
 "trap": "Seguir usando clomifeno como primera opción por costumbre.",
 "cita": [
  {
   "donde": "Guía internacional de SOP 2023, recomendación 5.3.1",
   "texto": "Letrozole should be the first-line pharmacological treatment for ovulation induction in infertile anovulatory women with PCOS, with no other infertility factors."
  },
  {
   "donde": "Guía internacional de SOP 2023, recomendación 5.3.2",
   "texto": "The use of letrozole is still off-label in many countries."
  },
  {
   "donde": "Guía internacional de SOP 2023, recomendación 5.4.1.1",
   "texto": "Metformin could be used alone, in women with PCOS with anovulatory infertility and no other infertility factors, to improve clinical pregnancy and live birth rates, whilst informing women that there are more effective ovulation agents."
  },
  {
   "donde": "Guía internacional de SOP 2023, uso fuera de indicación",
   "texto": "Where off-label use of ovulation induction agents is allowed, healthcare professionals need to inform women and discuss the evidence, possible concerns, and side effects."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: es una alternativa; la primera línea es el letrozol.",
  "No: puede usarse, pero hay inductores más eficaces.",
  "No: no son la primera línea.",
  "Correcta: primera línea si no hay otro factor de infertilidad."
 ]
},
{
 "id": "gin-c88",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · SOP: antiandrógeno e hirsutismo persistente",
 "difficulty": "dificil",
 "src": "sop_int23",
 "vignette": "Mujer de 26 años con síndrome de ovario poliquístico. Tras <span class='hy'>8 meses de anticonceptivo oral combinado</span> y depilación, el hirsutismo sigue siendo importante. Tolera bien el anticonceptivo y es sexualmente activa. ¿Qué ajuste es el más adecuado?",
 "options": [
  "Cambiar el anticonceptivo por espironolactona",
  "Cambiar el anticonceptivo por metformina",
  "Añadir espironolactona sin suspenderlo",
  "Mantener igual hasta los 12 meses"
 ],
 "correct": 2,
 "whyCorrect": "Si la respuesta es insuficiente tras al menos 6 meses de anticonceptivo o medidas cosméticas, puede añadirse un antiandrógeno junto con anticoncepción eficaz, por el riesgo de subvirilización de un feto masculino.",
 "pearl": "Antiandrógeno: tras 6 meses sin respuesta y con anticoncepción eficaz.",
 "trap": "Reemplazar el anticonceptivo por el antiandrógeno y dejarla sin protección.",
 "cita": [
  {
   "donde": "Guía internacional de SOP 2023, recomendación 4.6.1",
   "texto": "In combination with effective contraception, anti-androgens could be considered to treat hirsutism in women with PCOS, if there is a suboptimal response after a minimum of 6 months of COCP and/or cosmetic therapy."
  },
  {
   "donde": "Guía internacional de SOP 2023, recomendación 4.6.3",
   "texto": "the risks of incomplete development of external genital structures of male foetuses (undervirilization) when anti-androgens are used"
  },
  {
   "donde": "Guía internacional de SOP 2023, anticonceptivos y metformina",
   "texto": "COCP could be used over metformin for management of hirsutism in irregular menstrual cycles in PCOS."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: quedaría expuesta al antiandrógeno sin anticoncepción eficaz.",
  "No: para el hirsutismo se prefiere el anticonceptivo sobre la metformina.",
  "Correcta: antiandrógeno añadido, con anticoncepción eficaz.",
  "No: con 6 meses sin respuesta suficiente ya se puede añadir."
 ]
},
{
 "id": "gin-c89",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · SOP: riesgo de cáncer de endometrio",
 "difficulty": "residencia",
 "src": "sop_int23",
 "vignette": "Mujer de 31 años con síndrome de ovario poliquístico, <span class='hy'>ciclos regulares con tratamiento</span> y sin sangrado anormal. Leyó que tiene más riesgo de cáncer de endometrio y pide tamizaje. ¿Qué le indicas?",
 "options": [
  "Ecografía transvaginal anual para medir endometrio",
  "Biopsia de endometrio al diagnóstico y cada 3 años",
  "Informar del riesgo, sin tamizaje de rutina",
  "Explicar que ese riesgo comienza con la menopausia"
 ],
 "correct": 2,
 "whyCorrect": "El SOP aumenta de forma marcada el riesgo de hiperplasia y cáncer de endometrio antes de la menopausia, pero la probabilidad absoluta es baja. Se informa a la paciente y no se recomienda el tamizaje de rutina.",
 "pearl": "SOP: riesgo relativo alto, riesgo absoluto bajo; sin tamizaje endometrial de rutina.",
 "trap": "Convertir un riesgo relativo alto en indicación de tamizaje para todas.",
 "cita": [
  {
   "donde": "Guía internacional de SOP 2023, recomendación 1.11.2",
   "texto": "Women with PCOS should be informed about the increased risk of endometrial hyperplasia and endometrial cancer, acknowledging that the overall chance of developing endometrial cancer is low; therefore, routine screening is not recommended."
  },
  {
   "donde": "Guía internacional de SOP 2023, recomendación 1.11.5",
   "texto": "When excessive endometrial thickness is detected, consideration of a biopsy with histological analysis and withdrawal bleed is indicated."
  },
  {
   "donde": "Guía internacional de SOP 2023, recomendación 1.11.1",
   "texto": "premenopausal women with PCOS have markedly higher risk of developing endometrial hyperplasia and endometrial cancer."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: no se recomienda tamizaje de rutina.",
  "No: la biopsia se considera ante un endometrio engrosado en exceso.",
  "Correcta: informar, sin tamizaje de rutina.",
  "No: antes de la menopausia el riesgo es marcadamente mayor."
 ]
},
{
 "id": "gin-c90",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · Amenorrea: cuándo estudiar la primaria",
 "difficulty": "residencia",
 "src": "asrm_ameno24",
 "vignette": "Niña de 13 años y 6 meses, sana. La madre consulta porque <span class='hy'>no ha empezado el desarrollo mamario</span> ni ha tenido menarquia. Peso y talla en percentil 40. ¿Qué haces?",
 "options": [
  "Tranquilizar y citar a los 15 años si no hay menarquia",
  "Iniciar el estudio ahora por ausencia de telarquia",
  "Tranquilizar y citar a los 14 años si no hay telarquia",
  "Dar estrógeno en dosis baja y revisar en 6 meses"
 ],
 "correct": 1,
 "whyCorrect": "La ausencia de telarquia a los 13 años ya obliga a estudiar. La edad de 15 años aplica cuando los caracteres sexuales secundarios son normales y solo falta la menarquia.",
 "pearl": "Si la telarquia ocurrió antes de los 10 años, se estudia cuando pasan 5 años sin menarquia.",
 "trap": "Aplicar el límite de los 15 años a una niña sin desarrollo mamario.",
 "cita": [
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, introducción",
   "texto": "Failure to initiate breast development by the age of 13 (2 standard deviations above the mean of 10 years) also requires investigation"
  },
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, introducción",
   "texto": "when there has been a failure to menstruate by the age of 15 in the presence of normal secondary sexual development"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: los 15 años aplican si el desarrollo sexual es normal.",
  "Correcta: sin telarquia a los 13 años se estudia.",
  "No: el límite para la telarquia es 13 años y ya se cumplió.",
  "No: primero se define la causa del hipogonadismo."
 ]
},
{
 "id": "gin-c91",
 "tipo": "diagnostico",
 "topic": "Endocrinología ginecológica · Amenorrea: ausencia de útero",
 "difficulty": "dificil",
 "src": "asrm_ameno24",
 "vignette": "Joven de 17 años sin menarquia. Mamas y <span class='hy'>vello púbico en Tanner 5</span>. La vagina es corta y la ecografía <span class='hy'>no muestra útero, pero sí ovarios</span>. La <span class='hy'>testosterona está en rango femenino</span>. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Agenesia mülleriana",
  "Insensibilidad completa a andrógenos",
  "Tabique vaginal transverso",
  "Disgenesia gonadal XY"
 ],
 "correct": 0,
 "whyCorrect": "Ausencia de útero con caracteres femeninos normales sugiere agenesia mülleriana. La testosterona en rango femenino la separa de la insensibilidad completa a andrógenos, que cursa con testosterona en rango masculino.",
 "pearl": "Se asocia con malformaciones urinarias, como agenesia renal unilateral o riñón pélvico: conviene buscarlas.",
 "trap": "Diagnosticar insensibilidad a andrógenos solo por la vagina corta y la ausencia de útero.",
 "cita": [
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Defectos anatómicos",
   "texto": "When all or part of the uterus and vagina are absent in the presence of otherwise normal female sexual characteristics, the diagnosis is usually Müllerian agenesis"
  },
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Defectos anatómicos",
   "texto": "The simplest means of distinguishing between Müllerian agenesis and complete androgen insensitivity is by measuring serum testosterone, which is in the normal male range or higher in the latter condition"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: sin útero, con vello normal y testosterona femenina.",
  "No: tendría testosterona en rango masculino y poco vello púbico.",
  "No: en el tabique vaginal el útero está presente y suele haber dolor cíclico.",
  "No: en la disgenesia XY hay útero y falta el desarrollo mamario."
 ]
},
{
 "id": "gin-c92",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · Amenorrea: insensibilidad completa a andrógenos",
 "difficulty": "avanzada",
 "src": "asrm_ameno24",
 "vignette": "Joven de 16 años con amenorrea primaria. Mamas en Tanner 4, <span class='hy'>casi sin vello púbico</span> y sin útero. La <span class='hy'>testosterona está en rango masculino</span> y el cariotipo es 46,XY. Aún está creciendo. ¿Qué propones sobre las gónadas?",
 "options": [
  "Extirparlas de inmediato por el riesgo de tumor",
  "Extirparlas ahora e iniciar estrógeno en dosis plena",
  "Dejarlas y ofrecer su extirpación al completar mamas y talla",
  "Dejarlas, porque el riesgo de tumor es nulo"
 ],
 "correct": 2,
 "whyCorrect": "En la insensibilidad completa a andrógenos la extirpación de las gónadas se ofrece después de completar el desarrollo mamario y la talla adulta. El cáncer es raro antes de los 20 años.",
 "pearl": "En la disgenesia gonadal con cromosoma Y las gónadas no producen hormonas y se extirpan al diagnóstico.",
 "trap": "Aplicar a la insensibilidad a andrógenos la conducta de la disgenesia gonadal XY.",
 "cita": [
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Defectos anatómicos",
   "texto": "Removal of the gonads should be offered through a patient-centered process after breast development and the attainment of adult stature."
  },
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Disgenesia gonadal",
   "texto": "Unlike complete androgen insensitivity, these gonads do not secrete hormones and should be removed at the time of diagnosis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: esa es la conducta en la disgenesia gonadal XY.",
  "No: sus gónadas aún sostienen el desarrollo mamario y el crecimiento.",
  "Correcta: se ofrece tras completar mamas y talla.",
  "No: la incidencia de tumor gonadal es de 14 a 22 %."
 ]
},
{
 "id": "gin-c93",
 "tipo": "diagnostico",
 "topic": "Endocrinología ginecológica · Amenorrea: anosmia y gonadotropinas bajas",
 "difficulty": "residencia",
 "src": "asrm_ameno24",
 "vignette": "Mujer de 18 años sin menarquia ni desarrollo mamario. Refiere que <span class='hy'>nunca ha percibido los olores</span>. La ecografía muestra útero pequeño. <span class='hy'>FSH y LH bajas</span>, estradiol bajo, prolactina y TSH normales. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Síndrome de Turner",
  "Insuficiencia ovárica primaria",
  "Agenesia mülleriana",
  "Síndrome de Kallmann"
 ],
 "correct": 3,
 "whyCorrect": "Hipogonadismo hipogonadotrópico con anosmia es el síndrome de Kallmann: falta GnRH por un defecto ligado al desarrollo del bulbo olfatorio.",
 "pearl": "El retraso constitucional de la pubertad también cursa con gonadotropinas bajas, pero es un diagnóstico de exclusión.",
 "trap": "No preguntar por el olfato en una adolescente con gonadotropinas bajas.",
 "cita": [
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Hipogonadismo hipogonadotrópico",
   "texto": "This is most often because of Kallmann syndrome, which is associated with defects in olfactory bulb development"
  },
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Hipogonadismo hipogonadotrópico",
   "texto": "these women may have anosmia as well as amenorrhea and low gonadotropins because of GnRH deficiency"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el Turner cursa con FSH alta.",
  "No: la insuficiencia ovárica cursa con FSH alta.",
  "No: en la agenesia mülleriana falta el útero y las mamas se desarrollan.",
  "Correcta: gonadotropinas bajas más anosmia."
 ]
},
{
 "id": "gin-c94",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · Amenorrea: pruebas iniciales",
 "difficulty": "basica",
 "src": "afp_ameno26",
 "vignette": "Mujer de 26 años con ciclos antes regulares. Lleva <span class='hy'>4 meses sin menstruar</span>, sin medicamentos, hirsutismo ni galactorrea. El examen físico es normal. ¿Cuál es el estudio inicial?",
 "options": [
  "Prueba de embarazo, FSH, LH, estradiol, prolactina y TSH",
  "Prueba de embarazo, cariotipo, andrógenos y resonancia de hipófisis",
  "Prueba de progestina y, si no sangra, FSH, LH y estradiol",
  "Ecografía pélvica, hormona antimülleriana y testosterona libre"
 ],
 "correct": 0,
 "whyCorrect": "A todas se les pide prueba de embarazo, estradiol, FSH, LH, prolactina y TSH. Los andrógenos, el cariotipo y las imágenes se individualizan según la clínica.",
 "pearl": "Hay que estudiar tras 3 meses sin menstruar si los ciclos eran regulares, o 6 meses si eran irregulares.",
 "trap": "Empezar por la prueba de progestina: su resultado es inespecífico y no se indica de rutina.",
 "cita": [
  {
   "donde": "Klein, Am Fam Physician 2026;114:72-85, resumen",
   "texto": "Routine laboratory testing includes pregnancy testing and serum estradiol, follicle-stimulating hormone, luteinizing hormone, prolactin, and thyroid-stimulating hormone (thyrotropin) levels."
  },
  {
   "donde": "Klein, Am Fam Physician 2026;114:72-85, Prueba de progestina",
   "texto": "the result is nonspecific, a progestin withdrawal test is not routinely indicated."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es el panel básico para toda amenorrea.",
  "No: el cariotipo y la resonancia dependen de los primeros resultados.",
  "No: la prueba de progestina es inespecífica y no es de rutina.",
  "No: omite la prueba de embarazo, la prolactina y la TSH."
 ]
},
{
 "id": "gin-c95",
 "tipo": "diagnostico",
 "topic": "Endocrinología ginecológica · Amenorrea: causa hipotalámica funcional",
 "difficulty": "residencia",
 "src": "asrm_ameno24",
 "vignette": "Corredora de 23 años que lleva 7 meses sin menstruar desde que <span class='hy'>duplicó el entrenamiento y restringió la dieta</span>. IMC 18,4. Embarazo descartado. <span class='hy'>FSH 3 y LH 1 mUI/mL, estradiol 18 pg/mL</span>, prolactina y TSH normales. ¿Cuál es la causa más probable?",
 "options": [
  "Síndrome de ovario poliquístico",
  "Insuficiencia ovárica prematura",
  "Adherencias intrauterinas",
  "Amenorrea hipotalámica funcional"
 ],
 "correct": 3,
 "whyCorrect": "Baja disponibilidad de energía con estradiol bajo y gonadotropinas bajas indica amenorrea hipotalámica funcional. La LH suele bajar más que la FSH.",
 "pearl": "Es un diagnóstico de exclusión. En el ovario poliquístico es frecuente lo contrario: LH alta en relación con la FSH.",
 "trap": "Atribuir la amenorrea al ovario poliquístico por ser la causa más frecuente.",
 "cita": [
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, FSH, LH y estradiol",
   "texto": "This contrasts with FHA, where circulating E2 is more in the menopausal range (<30 pg/mL), whereas levels of gonadotropins are in the normal to low normal range; LH levels are often disproportionately lower than FSH in cases of FHA."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el estradiol no estaría tan bajo y la LH suele estar alta respecto a la FSH.",
  "No: la FSH estaría alta.",
  "No: el estradiol y las gonadotropinas serían normales.",
  "Correcta: déficit de energía con LH, FSH y estradiol bajos."
 ]
},
{
 "id": "gin-c96",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · Amenorrea: tratamiento de la causa hipotalámica",
 "difficulty": "avanzada",
 "src": "afp_ameno26",
 "vignette": "Mujer de 24 años con <span class='hy'>amenorrea hipotalámica funcional</span>. Tras un año de recuperación nutricional, menos ejercicio y psicoterapia <span class='hy'>sigue sin menstruar</span>. La densidad mineral ósea está baja. No tiene vida sexual activa. ¿Qué tratamiento agregas para el hueso?",
 "options": [
  "Anticonceptivo oral combinado continuo",
  "Estradiol transdérmico más progestina cíclica",
  "Alendronato semanal más calcio",
  "Progestina oral cíclica sola"
 ],
 "correct": 1,
 "whyCorrect": "Si la amenorrea persiste a pesar del tratamiento no farmacológico, se puede dar por corto plazo estradiol transdérmico con progestina oral cíclica. El anticonceptivo combinado no ha demostrado mejorar la densidad ósea.",
 "pearl": "El anticonceptivo produce sangrado y oculta si el eje se recuperó. Aun así, se ofrece anticoncepción si hay riesgo de embarazo, porque puede ovular.",
 "trap": "Formular el anticonceptivo oral para proteger el hueso.",
 "cita": [
  {
   "donde": "Klein, Am Fam Physician 2026;114:72-85, Amenorrea hipotalámica funcional",
   "texto": "Combined hormonal contraceptives have not been shown to improve bone density but may induce menses, masking resolution of underlying pathology."
  },
  {
   "donde": "Klein, Am Fam Physician 2026;114:72-85, Amenorrea hipotalámica funcional",
   "texto": "clinicians may recommend short-term transdermal 17-beta estradiol (eg, 100 mcg patch, if postpubertal) and cyclic oral progestin"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no ha demostrado mejorar la densidad ósea y oculta la recuperación.",
  "Correcta: es la opción hormonal que puede mejorar el hueso.",
  "No: los bisfosfonatos no se recomiendan de rutina, por falta de datos y posible teratogenicidad.",
  "No: no corrige el déficit de estrógeno."
 ]
},
{
 "id": "gin-c97",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · Amenorrea: insuficiencia ovárica prematura, estudio",
 "difficulty": "dificil",
 "src": "afp_ameno26",
 "vignette": "Mujer de 33 años con 6 meses de amenorrea y sofocos. No ha recibido quimioterapia ni cirugía ovárica. <span class='hy'>FSH de 52 mUI/mL y estradiol bajo</span>, embarazo descartado. ¿Qué estudio etiológico ofreces?",
 "options": [
  "Resonancia de hipófisis y prolactina seriada",
  "Laparoscopia con biopsia de ovario",
  "Andrógenos, 17-hidroxiprogesterona y cortisol",
  "Cariotipo, FMR1 y anticuerpos anti-21-hidroxilasa"
 ],
 "correct": 3,
 "whyCorrect": "En la insuficiencia ovárica prematura no iatrogénica se ofrecen cariotipo, estudio de la premutación de FMR1, anticuerpos contra 21-hidroxilasa y TSH.",
 "pearl": "La premutación de FMR1 importa también para la descendencia, por el riesgo de síndrome de X frágil.",
 "trap": "Pedir resonancia de hipófisis: la FSH alta indica que la falla está en el ovario.",
 "cita": [
  {
   "donde": "Klein, Am Fam Physician 2026;114:72-85, Insuficiencia ovárica prematura",
   "texto": "If noniatrogenic, patients should be offered karyotyping and testing for thyroid-stimulating hormone, 21-hydroxylase autoantibodies, and FMR1 gene premutation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: con FSH alta la falla es ovárica, no hipofisaria.",
  "No: la biopsia de ovario no forma parte del estudio recomendado.",
  "No: esas pruebas estudian el hiperandrogenismo, que ella no tiene.",
  "Correcta: busca causa cromosómica, genética y autoinmune."
 ]
},
{
 "id": "gin-c98",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · Amenorrea: insuficiencia ovárica prematura, tratamiento",
 "difficulty": "dificil",
 "src": "afp_ameno26",
 "vignette": "Mujer de 36 años con <span class='hy'>insuficiencia ovárica prematura idiopática</span>, sofocos y útero presente. No tiene contraindicación para hormonas y pregunta <span class='hy'>hasta cuándo debe tomarlas</span>. ¿Qué le recomiendas?",
 "options": [
  "Hasta que desaparezcan los sofocos",
  "Durante un máximo de 5 años",
  "Hasta los 50 o 51 años, por lo menos",
  "Hasta los 60 años, por lo menos"
 ],
 "correct": 2,
 "whyCorrect": "La terapia hormonal se mantiene al menos hasta la edad promedio de la menopausia natural. Además de aliviar los sofocos, reduce la osteoporosis y las fracturas y favorece la salud cardiovascular.",
 "pearl": "El límite corto que se discute en la menopausia natural no aplica aquí: se repone una hormona que debería estar presente.",
 "trap": "Suspender la terapia cuando ceden los sofocos.",
 "cita": [
  {
   "donde": "Klein, Am Fam Physician 2026;114:72-85, Terapia de reemplazo hormonal",
   "texto": "it should be continued until at least the average age of natural menopause (eg, 50-51 years)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el objetivo también es proteger el hueso y el sistema cardiovascular.",
  "No: ese límite la dejaría sin estrógeno desde los 41 años.",
  "Correcta: hasta la edad promedio de la menopausia natural.",
  "No: supera la edad de referencia recomendada como mínimo."
 ]
},
{
 "id": "gin-c99",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · Amenorrea: prolactina levemente alta",
 "difficulty": "dificil",
 "src": "asrm_ameno24",
 "vignette": "Mujer de 29 años con ciclos cada 50 días, sin medicamentos, galactorrea, cefalea ni alteración visual. TSH normal. La <span class='hy'>primera prolactina es de 31 ng/mL</span> (normal hasta 20). ¿Cuál es el siguiente paso?",
 "options": [
  "Repetir la prolactina para confirmarla",
  "Pedir resonancia de hipófisis de inmediato",
  "Iniciar cabergolina y controlar en 3 meses",
  "Descartar prolactinoma, porque no hay galactorrea"
 ],
 "correct": 0,
 "whyCorrect": "Una prolactina levemente elevada, de 20 a 40 ng/mL, se repite antes de diagnosticar hiperprolactinemia. El sueño, el ejercicio, la comida y la estimulación mamaria la suben de forma transitoria.",
 "pearl": "Si persiste leve y no hay síntomas, se busca macroprolactina antes de la resonancia. Si la elevación es persistente, se pide resonancia.",
 "trap": "Descartar hiperprolactinemia por falta de galactorrea: solo un tercio la presenta.",
 "cita": [
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Prolactina elevada",
   "texto": "Prolactin levels that are mildly elevated (20–40 ng/mL) should be repeated and confirmed before the diagnosis of hyperprolactinemia is made."
  },
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Prolactina elevada",
   "texto": "only approximately 1/3 of women with hyperprolactinemia will have galactorrhea."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: primero se confirma con una segunda medición.",
  "No: la resonancia se pide si la elevación es persistente.",
  "No: no se trata un valor leve sin confirmar.",
  "No: la ausencia de galactorrea no la descarta."
 ]
},
{
 "id": "gin-c100",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · Amenorrea: después de un legrado",
 "difficulty": "residencia",
 "src": "asrm_ameno24",
 "vignette": "Mujer de 31 años con 5 meses de amenorrea <span class='hy'>desde un legrado por restos placentarios</span>. Embarazo descartado. <span class='hy'>FSH, estradiol, prolactina y TSH normales</span>. La ecografía muestra un endometrio delgado e hiperecogénico. ¿Qué estudio sigue?",
 "options": [
  "Resonancia de hipófisis",
  "Cariotipo y premutación de FMR1",
  "Histeroscopia diagnóstica",
  "Biopsia de endometrio a ciegas"
 ],
 "correct": 2,
 "whyCorrect": "Amenorrea tras un procedimiento uterino con hormonas normales sugiere adherencias intrauterinas (síndrome de Asherman). Se confirma con histeroscopia diagnóstica o sonohisterografía.",
 "pearl": "La histeroscopia es el estándar de referencia para evaluar la cavidad endometrial.",
 "trap": "Seguir pidiendo hormonas cuando la historia apunta al útero.",
 "cita": [
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Historia clínica",
   "texto": "Anatomical causes for secondary amenorrhea must be considered when cessation of menses follows instrumentation of the uterine cavity"
  },
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Ecografía pélvica",
   "texto": "this impression must prompt further investigation either by saline infusion sonography or diagnostic hysteroscopy."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la prolactina y las gonadotropinas son normales.",
  "No: la FSH normal no sugiere insuficiencia ovárica.",
  "Correcta: confirma las adherencias intrauterinas.",
  "No: no permite ver ni delimitar las adherencias."
 ]
},
{
 "id": "gin-c101",
 "tipo": "conducta",
 "topic": "Endocrinología ginecológica · Amenorrea: virilización rápida",
 "difficulty": "dificil",
 "src": "asrm_ameno24",
 "vignette": "Mujer de 37 años con ciclos antes regulares. En <span class='hy'>4 meses</span> presenta amenorrea, <span class='hy'>voz grave, clitoromegalia</span> y caída del cabello en las sienes. No usa andrógenos. ¿Qué debes descartar primero?",
 "options": [
  "Ovario poliquístico de inicio tardío",
  "Tumor de ovario o suprarrenal productor de andrógenos",
  "Hiperplasia suprarrenal congénita de inicio tardío",
  "Hiperprolactinemia por prolactinoma"
 ],
 "correct": 1,
 "whyCorrect": "El hiperandrogenismo de pocos meses, con progresión rápida y virilización, obliga a descartar un tumor productor de andrógenos de ovario o suprarrenal.",
 "pearl": "La testosterona orienta al ovario y la DHEAS a la suprarrenal. El ovario poliquístico evoluciona en años y no suele virilizar.",
 "trap": "Rotular como ovario poliquístico toda amenorrea con andrógenos altos.",
 "cita": [
  {
   "donde": "ASRM, Fertil Steril 2024;122:52-61, Historia clínica",
   "texto": "When the duration of symptoms and signs of hyperandrogenism is short (a few months) and the pace of symptomatic deterioration rapid (months), androgen-secreting tumors (ovarian or adrenal) must be ruled out."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: su evolución es lenta y no explica la virilización.",
  "Correcta: inicio corto, progresión rápida y virilización.",
  "No: suele evolucionar lento, con hirsutismo y ciclos irregulares desde joven.",
  "No: la prolactina alta no produce virilización."
 ]
},
{
 "id": "gin-c102",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Hemorragia de la segunda mitad: dolor con ecografía normal",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 34 años con 33 semanas e hipertensión gestacional. Tiene dolor abdominal súbito y persistente con sangrado <span class='hy'>oscuro y escaso</span>. El <span class='hy'>útero está rígido</span> y hay desaceleraciones fetales. La ecografía muestra placenta fúndica, sin hematoma. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Trabajo de parto pretérmino con sangrado",
  "Vasa previa",
  "Rotura uterina",
  "Desprendimiento prematuro de placenta"
 ],
 "correct": 3,
 "whyCorrect": "Dolor persistente, útero hipertónico, sangrado oscuro y compromiso fetal indican desprendimiento de placenta. El diagnóstico es clínico: la ecografía es poco sensible en la fase aguda.",
 "pearl": "El sangrado puede ser escaso o faltar hasta en el 20 % de los casos, porque queda atrapado detrás de la placenta.",
 "trap": "Descartar el desprendimiento porque la ecografía no muestra un hematoma.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "El diagnóstico es fundamentalmente clínico. La ecografía presenta una sensibilidad limitada, especialmente en la fase aguda, por lo que un resultado negativo no excluye el diagnóstico"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "El sangrado suele ser oscuro y puede ser escaso o ausente en hasta el 20 % de los casos debido a la formación de un hematoma retro placentario"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "El dolor abdominal suele ser persistente y se asocia a aumento del tono uterino, que en los cuadros graves progresa a un útero rígido o “leñoso”"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no explica el útero rígido de forma sostenida ni el sangrado oscuro.",
  "No: el sangrado es indoloro y coincide con la rotura de membranas.",
  "No: el útero pierde el tono y las contracciones, no se pone rígido.",
  "Correcta: dolor, hipertonía y sangrado oscuro, aun con ecografía normal."
 ]
},
{
 "id": "gin-c103",
 "tipo": "conducta",
 "topic": "Obstetricia · Hemorragia de la segunda mitad: desprendimiento con muerte fetal",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 29 años con 35 semanas y desprendimiento de placenta. La ecografía confirma <span class='hy'>muerte fetal</span>. PA 118/74 mmHg, FC 88 lpm, sangrado escaso, fibrinógeno y plaquetas normales, cuello en 5 cm. ¿Cuál es la conducta?",
 "options": [
  "Cesárea inmediata",
  "Cesárea tras reservar hemoderivados",
  "Parto vaginal con vigilancia materna",
  "Manejo expectante hasta las 37 semanas"
 ],
 "correct": 2,
 "whyCorrect": "Con el feto muerto, la vía del parto busca reducir la morbilidad de la madre. Si está estable, se prefiere el parto vaginal.",
 "pearl": "La cesárea se reserva para el deterioro materno que exige controlar rápido la hemorragia.",
 "trap": "Indicar cesárea a todo desprendimiento, sin mirar la vitalidad fetal ni la estabilidad de la madre.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "El parto vaginal es preferible cuando la paciente se encuentra estable, reservándose la cesárea para situaciones en las que existe deterioro materno"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "considerando el riesgo de coagulopatía, especialmente en los casos de desprendimientos extensos o asociados a muerte fetal"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: expone a la madre a una cirugía sin beneficio fetal.",
  "No: reservar hemoderivados es prudente, pero no cambia la vía preferida.",
  "Correcta: madre estable y feto muerto.",
  "No: con muerte fetal se planea el parto, no la espera."
 ]
},
{
 "id": "gin-c104",
 "tipo": "conducta",
 "topic": "Obstetricia · Hemorragia de la segunda mitad: sospecha de desprendimiento a las 36 semanas",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 27 años con <span class='hy'>36 semanas y 3 días</span>. Tiene dolor abdominal y sangrado leve de 2 horas, con útero hipertónico. Está estable y la monitoría fetal es reactiva. Sospechas desprendimiento de placenta. ¿Cuál es la conducta?",
 "options": [
  "Finalizar el embarazo según las condiciones obstétricas",
  "Corticosteroides y finalizar a las 37 semanas",
  "Tocólisis por 48 horas y luego inducir",
  "Finalizar con cesárea de urgencia"
 ],
 "correct": 0,
 "whyCorrect": "Desde las 36 semanas, la sospecha de desprendimiento basta para terminar el embarazo. El riesgo de que progrese supera el de la prematuridad.",
 "pearl": "El manejo expectante se reserva sobre todo para menos de 34 semanas, con sangrado limitado y madre y feto estables.",
 "trap": "Esperar porque la monitoría es normal: el desprendimiento puede progresar de forma súbita.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "A partir de las 36 semanas de gestación, se recomienda la finalización del embarazo ante la sospecha de desprendimiento"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "En gestaciones menores de 34 semanas, cuando la madre se encuentra hemodinámicamente estable, el sangrado es limitado y el estado fetal es tranquilizador, puede considerarse un manejo expectante con hospitalización, vigilancia materno-fetal estrecha y administración de corticosteroides antenatales"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, texto completo",
   "texto": "La presencia de inestabilidad hemodinámica materna, coagulopatía, o un estado fetal no tranquilizador obliga a una finalización inmediata del embarazo. En estos escenarios, la cesárea constituye la vía de elección"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: a esta edad gestacional ya no se justifica esperar.",
  "No: la espera con corticosteroides aplica antes de las 34 semanas.",
  "No: retrasa el parto sin beneficio a esta edad gestacional.",
  "No: la cesárea urgente se reserva para el compromiso materno o fetal."
 ]
},
{
 "id": "gin-c105",
 "tipo": "conducta",
 "topic": "Obstetricia · Hemorragia de la segunda mitad: desprendimiento estable a las 31 semanas",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 30 años con <span class='hy'>31 semanas</span> y desprendimiento de placenta. El <span class='hy'>sangrado es escaso y no aumenta</span>, está hemodinámicamente estable, la coagulación es normal y el estado fetal es tranquilizador. ¿Cuál es la conducta?",
 "options": [
  "Cesárea de urgencia tras estabilizar",
  "Inducir el parto en las próximas 24 horas",
  "Hospitalizar y planear el parto a las 40 semanas",
  "Hospitalizar, vigilar y dar corticosteroides"
 ],
 "correct": 3,
 "whyCorrect": "Antes de las 34 semanas, con madre estable, sangrado limitado y feto tranquilizador, se puede esperar en el hospital y madurar el pulmón fetal.",
 "pearl": "Si no hay recurrencia ni deterioro, el parto se planea entre las 37 y 38 semanas.",
 "trap": "Creer que todo desprendimiento exige parto inmediato, o manejarlo en casa.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "puede considerarse un manejo expectante con hospitalización, vigilancia materno-fetal estrecha y administración de corticosteroides antenatales"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "se recomienda planificar la finalización del embarazo entre las 37 y 38 semanas"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "En gestaciones menores de 34 semanas, cuando la madre se encuentra hemodinámicamente estable, el sangrado es limitado y el estado fetal es tranquilizador"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: se reserva para compromiso materno o fetal.",
  "No: agrega prematuridad sin una indicación actual.",
  "No: el parto se planea entre las 37 y 38 semanas.",
  "Correcta: menos de 34 semanas y estabilidad materna y fetal."
 ]
},
{
 "id": "gin-c106",
 "tipo": "conducta",
 "topic": "Obstetricia · Hemorragia de la segunda mitad: placenta a 7 mm del orificio",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 32 años con 36 semanas, asintomática. La ecografía transvaginal muestra el borde de la placenta <span class='hy'>a 7 mm del orificio cervical interno, sin cubrirlo</span>. No hay signos de acretismo. ¿Qué plan de parto propones?",
 "options": [
  "Cesárea electiva a las 41 semanas si no hay sangrado",
  "Cesárea electiva alrededor de las 39 semanas",
  "Prueba de parto vaginal al iniciar contracciones",
  "Inducción del parto a las 37 semanas"
 ],
 "correct": 1,
 "whyCorrect": "Con 10 mm o menos, el riesgo de hemorragia intraparto supera el 50 %. Se recomienda considerar cesárea electiva cerca de las 39 semanas.",
 "pearl": "Entre 11 y 20 mm se puede intentar el parto vaginal donde haya cesárea urgente disponible. La fecha de 36 a 37 + 6 semanas es para la placenta que cubre el orificio.",
 "trap": "Usar para la placenta de inserción baja la misma fecha de cesárea de la placenta previa.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "una distancia igual o menor a 10 mm se asocia con un riesgo elevado de hemorragia intraparto, superior al 50 %"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "considerar la programación de una cesárea electiva alrededor de las 39 semanas de gestación"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "se recomienda la programación de una cesárea electiva entre las 36 y 37+6 semanas"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "cuando la distancia es de 11 a 20 mm, puede considerarse un intento de parto vaginal"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: se recomienda alrededor de las 39 semanas.",
  "Correcta: borde a 10 mm o menos, sin cubrir el orificio.",
  "No: se considera cuando la distancia es de 11 a 20 mm.",
  "No: el riesgo de hemorragia intraparto es alto con esta distancia."
 ]
},
{
 "id": "gin-c107",
 "tipo": "datos",
 "topic": "Obstetricia · Hemorragia de la segunda mitad: clasificación de la placenta",
 "difficulty": "basica",
 "src": "udea_gin26",
 "vignette": "Gestante de 33 semanas, asintomática. En la ecografía transvaginal el borde de la placenta está <span class='hy'>a 14 mm del orificio cervical interno, sin cubrirlo</span>. ¿Cómo se clasifica con la terminología actual?",
 "options": [
  "Placenta previa marginal",
  "Placenta previa parcial",
  "Placenta de inserción baja",
  "Placenta de localización normal"
 ],
 "correct": 2,
 "whyCorrect": "La inserción es baja si el borde queda a menos de 20 mm del orificio sin cubrirlo. El término previa se reserva para la placenta que lo cubre.",
 "pearl": "Con más de 20 mm la localización es normal. Los términos parcial y marginal se abandonaron.",
 "trap": "Seguir usando la clasificación antigua, que confunde la vía del parto.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "Placenta Previa: El término debe utilizarse exclusivamente cuando la placenta cubre directamente el OCI."
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "Placenta Normal: Cuando el borde placentario se localiza a más de 20 mm del OCI."
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "Anteriormente se utilizaban términos como placenta previa \"parcial\" o \"marginal\"; Recientemente, las clasificaciones se han simplificado para mejorar el manejo obstétrico y evitar confusiones"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es un término en desuso.",
  "No: es un término en desuso y aquí la placenta no cubre el orificio.",
  "Correcta: a menos de 20 mm, sin cubrirlo.",
  "No: exige más de 20 mm de distancia."
 ]
},
{
 "id": "gin-c108",
 "tipo": "conducta",
 "topic": "Obstetricia · Hemorragia de la segunda mitad: seguimiento de la placenta previa",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 28 años con 20 semanas. En la ecografía de detalle la <span class='hy'>placenta cubre el orificio cervical interno</span>. Nunca ha sangrado ni tiene cesáreas previas. ¿Cuál es el seguimiento?",
 "options": [
  "Reposo absoluto en cama hasta el parto",
  "Hospitalización desde la semana 28",
  "Programar la cesárea en la semana 36",
  "Repetir la ecografía a las 32 semanas"
 ],
 "correct": 3,
 "whyCorrect": "Cuando se diagnostica cerca de la semana 20 y no hay síntomas, se reevalúa a las 32 semanas. Si persiste, se repite a las 36.",
 "pearl": "Más del 90 % de las inserciones bajas o previas del segundo trimestre se resuelven antes del parto.",
 "trap": "Tratar como definitivo un hallazgo del segundo trimestre.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "se aconseja una ecografía de reevaluación a las 32 semanas y, si la condición persiste, un nuevo control a las 36 semanas"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "más del 90 % de estos casos se resuelven espontáneamente antes del parto"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el reposo absoluto no ha demostrado beneficio.",
  "No: la hospitalización es para quien sangra.",
  "No: la mayoría se resuelve; se decide si persiste al final.",
  "Correcta: es el control recomendado en la paciente asintomática."
 ]
},
{
 "id": "gin-c109",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Hemorragia de la segunda mitad: sangrado al romper membranas",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Primigestante con 38 semanas en trabajo de parto, embarazo por fecundación in vitro. Al <span class='hy'>romperse las membranas</span> sale líquido con sangre y la frecuencia fetal cae de inmediato a 70 lpm. No tiene dolor continuo, el útero está blando y la <span class='hy'>madre está estable</span>. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Desprendimiento prematuro de placenta",
  "Vasa previa",
  "Rotura uterina",
  "Placenta previa"
 ],
 "correct": 1,
 "whyCorrect": "Sangrado indoloro que coincide con la rotura de membranas, bradicardia fetal súbita y madre poco afectada: es vasa previa. La sangre es del feto.",
 "pearl": "La reproducción asistida, la inserción velamentosa del cordón, los lóbulos accesorios y la placenta baja aumentan el riesgo.",
 "trap": "Calcular la gravedad por el volumen del sangrado: el feto se desangra con poca pérdida visible.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad, vasa previa",
   "texto": "La importancia clínica de esta condición radica en el riesgo elevado de exanguinación fetal aguda ante la rotura de membranas"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "Entre los principales factores de riesgo se incluyen la placenta previa o de inserción baja, la inserción velamentosa del cordón, la presencia de lóbulos placentarios accesorios, la gestación múltiple y los embarazos obtenidos mediante técnicas de reproducción asistida"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: causa dolor persistente y útero hipertónico.",
  "Correcta: rotura de membranas, sangrado indoloro y bradicardia fetal.",
  "No: cursa con dolor intenso y compromiso de la madre.",
  "No: el sangrado es rojo brillante y al inicio no compromete al feto."
 ]
},
{
 "id": "gin-c110",
 "tipo": "conducta",
 "topic": "Obstetricia · Hemorragia de la segunda mitad: vasa previa diagnosticada en el control",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 33 años con 30 semanas y <span class='hy'>vasa previa confirmada con Doppler</span>. Está asintomática, con cuello de longitud normal y sin partos pretérmino. ¿Qué plan de parto le propones?",
 "options": [
  "Cesárea programada entre las 34 y 37 semanas",
  "Cesárea a las 39 semanas, si no hay sangrado antes",
  "Parto vaginal con monitoría fetal continua",
  "Inducción a las 37 semanas con amniotomía controlada"
 ],
 "correct": 0,
 "whyCorrect": "El objetivo es que el parto ocurra antes de que se rompan las membranas. Las guías recomiendan cesárea planeada antes del trabajo de parto, con fechas que van de las 34 a las 37 semanas.",
 "pearl": "Con sangrado, rotura de membranas o trabajo de parto, la cesárea es de emergencia a cualquier edad gestacional.",
 "trap": "Esperar al término completo: el riesgo aparece con el inicio espontáneo del parto.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad, vasa previa",
   "texto": "recomendar la cesárea planificada antes del inicio del trabajo de parto, aunque difieren ligeramente en la edad gestacional óptima"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "En presencia de sangrado vaginal, rotura de membranas o inicio del trabajo de parto, está indicada la cesárea de emergencia independientemente de la edad gestacional"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: evita la rotura espontánea de las membranas.",
  "No: deja semanas de riesgo de rotura espontánea.",
  "No: la rotura de membranas puede desangrar al feto.",
  "No: la amniotomía puede romper los vasos fetales."
 ]
},
{
 "id": "gin-c111",
 "tipo": "conducta",
 "topic": "Obstetricia · Hemorragia de la segunda mitad: parto vaginal después de cesárea",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 36 años con una cesárea previa, en trabajo de parto a término con oxitocina. De repente tiene <span class='hy'>dolor abdominal intenso y continuo</span>, la frecuencia fetal cae a 75 lpm y no se recupera, y la <span class='hy'>presentación, antes en +1, ya no se palpa en la pelvis</span>. PA 88/50 mmHg. Además de reanimarla, ¿qué haces?",
 "options": [
  "Ecografía para confirmar el diagnóstico",
  "Suspender la oxitocina y observar 30 minutos",
  "Parto instrumentado con espátulas",
  "Cesárea de emergencia"
 ],
 "correct": 3,
 "whyCorrect": "Dolor súbito, bradicardia fetal y pérdida de la estación indican rotura uterina. El diagnóstico es clínico y no se retrasa la cirugía.",
 "pearl": "La alteración de la frecuencia cardíaca fetal es el signo más frecuente y temprano.",
 "trap": "Perder tiempo en imágenes: la demora aumenta el riesgo de muerte fetal o de secuelas neurológicas graves del recién nacido.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad, rotura uterina",
   "texto": "El diagnóstico es fundamentalmente clínico y debe establecerse ante la sospecha, sin retrasar la intervención quirúrgica"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad",
   "texto": "La alteración de la frecuencia cardíaca fetal constituye el signo más frecuente y temprano"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hemorragias de la segunda mitad, texto completo",
   "texto": "la demora en la finalización del embarazo se asocia a un riesgo elevado de muerte fetal o de secuelas neurológicas graves en el recién nacido"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: retrasa la cirugía y no suele usarse en la fase aguda.",
  "No: hay choque y bradicardia sostenida; observar es peligroso.",
  "No: la presentación salió de la pelvis.",
  "Correcta: rescata al feto y controla la hemorragia."
 ]
},
{
 "id": "gin-c112",
 "tipo": "conducta",
 "topic": "Obstetricia · Pérdida gestacional recurrente: estudio inicial",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 31 años con <span class='hy'>dos pérdidas</span> confirmadas a las 7 y 8 semanas. No tiene antecedentes personales ni familiares de trombosis, y sus ciclos son regulares, sin galactorrea. ¿Qué estudios pides?",
 "options": [
  "Factor V Leiden, gen de protrombina y proteínas C y S",
  "Células NK, citoquinas y tipificación HLA",
  "Antifosfolípidos, TSH con anti-TPO y ecografía 3D",
  "Insulina, andrógenos, LH y reserva ovárica"
 ],
 "correct": 2,
 "whyCorrect": "El estudio se inicia desde dos pérdidas y se centra en las tres causas tratables: síndrome antifosfolipídico, trastorno tiroideo y anomalía uterina.",
 "pearl": "La prolactina solo se mide si hay oligomenorrea, amenorrea o galactorrea.",
 "trap": "Pedir trombofilias hereditarias de rutina: su asociación con las pérdidas es débil o nula.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, pérdida gestacional recurrente",
   "texto": "La evaluación inicial debe centrarse en las tres causas con tratamiento demostrado: Síndrome Antifosfolipídico, trastornos tiroideos y anomalías uterinas."
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, pérdida gestacional recurrente",
   "texto": "La medición de prolactina solo está indicada en pacientes con síntomas clínicos como oligo/amenorrea o galactorrea"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: sin otros factores de riesgo de trombosis no se recomiendan.",
  "No: no predicen el desenlace ni llevan a un tratamiento eficaz.",
  "Correcta: busca las tres causas con tratamiento.",
  "No: no se recomiendan como estudio de rutina."
 ]
},
{
 "id": "gin-c113",
 "tipo": "conducta",
 "topic": "Obstetricia · Pérdida gestacional recurrente: causa no identificada",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 33 años con cuatro pérdidas tempranas. Antifosfolípidos, tiroides, cavidad uterina y cariotipos son <span class='hy'>normales</span>. No tiene antecedente de trombosis ni está embarazada, y pregunta qué se puede hacer para evitar otra pérdida. ¿Qué ofreces?",
 "options": [
  "Aspirina en dosis baja desde ahora",
  "Biopsia endometrial en busca de endometritis",
  "Aspirina y heparina al confirmar el embarazo",
  "Acompañamiento estructurado y ecografía temprana"
 ],
 "correct": 3,
 "whyCorrect": "En la pérdida recurrente sin causa, la aspirina, la heparina o su combinación no aumentan los nacidos vivos y no deben ofrecerse. El acompañamiento estructurado es el centro del manejo.",
 "pearl": "El pronóstico suele ser favorable, incluso sin causa identificada: hay que decírselo a la pareja.",
 "trap": "Extender a todas las pacientes el tratamiento del síndrome antifosfolipídico.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, pérdida gestacional recurrente",
   "texto": "el uso de aspirina, heparina o su combinación no mejora las tasas de nacidos vivos en mujeres con PGR inexplicada y no debe ser ofrecido"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, pérdida gestacional recurrente",
   "texto": "la probabilidad de lograr un nacido vivo en el futuro suele ser favorable"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, texto completo",
   "texto": "Pruebas no recomendadas como estudios de rutina • Trombofilias Hereditarias: Factor V Leiden, mutación del gen de protrombina, deficiencias de Proteína C/S/Antitrombina • Otras Pruebas Inmunológicas: Tipificación de HLA, recuento de células NK, citoquinas, anticuerpos anti-HLA. • Pruebas Metabólicas/Hormonales: Insulina en ayunas, glucosa, prueba de reserva ovárica, hormona luteinizante (LH), andrógenos, homocisteína. • Prueba de Insuficiencia Lútea. • Pruebas Inmunológicas Selectas: Anticuerpos antinucleares (ANA). • Cribado de Endometritis Crónica: Biopsia endometrial para identificar células plasmáticas (CD138+)"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, texto completo",
   "texto": "El acompañamiento clínico constituye una de las intervenciones más relevantes y con mayor impacto"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, texto completo",
   "texto": "facilita un seguimiento estructurado (como ecografías de viabilidad tempranas para reducir la ansiedad)"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, texto completo",
   "texto": "Síndrome Antifosfolipídico (SAF): el tratamiento estándar consiste en la combinación de aspirina a dosis bajas (ej. 81 \\- 100 mg/día), iniciada idealmente antes de la concepción, y heparina (heparina de bajo peso molecular o no fraccionada) a dosis profilácticas"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no mejora los nacidos vivos en este grupo.",
  "No: no se recomienda como estudio de rutina.",
  "No: esa combinación es para el síndrome antifosfolipídico.",
  "Correcta: es lo que tiene respaldo cuando no hay causa."
 ]
},
{
 "id": "gin-c114",
 "tipo": "conducta",
 "topic": "Obstetricia · Pérdida gestacional recurrente: sangrado en un nuevo embarazo",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 35 años con <span class='hy'>tres pérdidas previas sin causa identificada</span>. Está en la semana 7, con embrión vivo en la ecografía, y consulta por <span class='hy'>sangrado vaginal escaso</span>. ¿Qué intervención puede aumentar la probabilidad de un nacido vivo?",
 "options": [
  "Progesterona vaginal",
  "Heparina de bajo peso molecular",
  "Prednisolona oral",
  "Inmunoglobulina intravenosa"
 ],
 "correct": 0,
 "whyCorrect": "La progesterona vaginal aumentó los nacidos vivos en mujeres con pérdidas recurrentes que sangran en el embarazo actual.",
 "pearl": "Sin sangrado, dar progesterona de forma profiláctica no ha mostrado un beneficio claro.",
 "trap": "Formularla a toda mujer con pérdidas recurrentes, sangre o no.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, pérdida gestacional recurrente",
   "texto": "mujeres con historia de pérdidas recurrentes que presentan sangrado en el embarazo actual"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, pérdida gestacional recurrente",
   "texto": "La suplementación profiláctica con progesterona vaginal desde la fase lútea o al inicio del embarazo no ha demostrado un beneficio claro en la población general con PGR inexplicada"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: es el subgrupo que se benefició.",
  "No: no aumenta los nacidos vivos en la pérdida inexplicada.",
  "No: no se recomienda, por falta de eficacia y efectos adversos.",
  "No: no se recomienda, por falta de eficacia y alto costo."
 ]
},
{
 "id": "gin-c115",
 "tipo": "datos",
 "topic": "Obstetricia · Pérdida gestacional recurrente: translocación balanceada",
 "difficulty": "avanzada",
 "src": "udea_gin26",
 "vignette": "Pareja con tres pérdidas gestacionales. El cariotipo muestra una <span class='hy'>translocación balanceada</span> en uno de los dos. Preguntan qué lograrían con fecundación in vitro y diagnóstico genético preimplantacional frente a la concepción natural. ¿Qué respondes?",
 "options": [
  "Menos abortos y más nacidos vivos acumulados",
  "Abortos similares y más nacidos vivos acumulados",
  "Menos abortos y nacidos vivos acumulados similares",
  "Abortos similares y nacidos vivos acumulados similares"
 ],
 "correct": 2,
 "whyCorrect": "El diagnóstico preimplantacional puede reducir los abortos y el tiempo hasta un nacido vivo. No necesariamente aumenta la tasa acumulada de nacidos vivos.",
 "pearl": "Aun con una anomalía cromosómica en los padres, el pronóstico acumulado de nacido vivo suele ser favorable.",
 "trap": "Presentarlo como la única forma de tener un hijo sano.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, pérdida gestacional recurrente",
   "texto": "El PGT-SR puede reducir el tiempo hasta lograr un nacido vivo y disminuir la tasa de abortos, pero no necesariamente aumenta la tasa acumulada de nacidos vivos en comparación con la concepción natural"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, pérdida gestacional recurrente",
   "texto": "incluso en presencia de una anomalía cromosómica, las tasas acumuladas de nacidos vivos en embarazos futuros suelen ser favorables"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no necesariamente aumenta la tasa acumulada.",
  "No: reduce los abortos y no necesariamente aumenta los nacidos vivos.",
  "Correcta: menos abortos y menos tiempo, con un total similar de nacidos vivos.",
  "No: puede reducir los abortos."
 ]
},
{
 "id": "gin-c116",
 "tipo": "conducta",
 "topic": "Obstetricia · Hipertensión posparto: cifra en rango severo",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 31 años en el día 5 después de una cesárea. En un control de la herida su PA es <span class='hy'>168/112 mmHg y se repite igual a los 15 minutos</span>. No tiene síntomas. ¿Cuál es el tratamiento inicial?",
 "options": [
  "Nifedipino oral de liberación prolongada",
  "Alfametildopa oral",
  "Furosemida oral",
  "Nifedipino oral de acción rápida"
 ],
 "correct": 3,
 "whyCorrect": "Una PA de 160/110 mmHg o más es una emergencia aunque no haya síntomas. Se trata en 30 a 60 minutos con labetalol IV, hidralazina IV o nifedipino oral de acción rápida.",
 "pearl": "Hasta el 70 % de las muertes maternas por hipertensión ocurren en el posparto.",
 "trap": "Esperar síntomas o dar el alta con un fármaco de acción lenta.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "hasta el 70 % de las muertes relacionadas con la hipertensión ocurren en este periodo"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "Cifras >160/110 mmHg o síntomas premonitorios, requieren tratamiento en 30-60 minutos con labetalol IV, hidralazina IV o nifedipino oral de acción rápida"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "hipertensión no severa (≥140/90 mmHg y <160/110 mmHg)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: sirve para el control posterior, no para la urgencia.",
  "No: es lenta y se desaconseja en el posparto.",
  "No: ayuda con el volumen, pero no controla la urgencia.",
  "Correcta: es una de las tres opciones de acción rápida."
 ]
},
{
 "id": "gin-c117",
 "tipo": "conducta",
 "topic": "Obstetricia · Hipertensión posparto: metildopa después del parto",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 28 años, día 3 posparto, con hipertensión gestacional. Viene tomando <span class='hy'>alfametildopa desde el embarazo</span>. PA 148/94 mmHg, sin síntomas y con exámenes normales. Está decaída y somnolienta. ¿Qué haces con el antihipertensivo?",
 "options": [
  "Cambiarla por nifedipino de liberación prolongada",
  "Aumentar la dosis de alfametildopa",
  "Agregar furosemida y mantener la alfametildopa",
  "Suspenderla y vigilar la presión"
 ],
 "correct": 0,
 "whyCorrect": "La metildopa es segura en el embarazo, pero se desaconseja después del parto porque causa sedación y debilidad y aumenta el riesgo de depresión. El nifedipino de liberación prolongada es una buena alternativa.",
 "pearl": "Si la presión se mantiene por debajo de 110/80 mmHg, se reduce o se suspende el tratamiento.",
 "trap": "Mantener por inercia el medicamento del embarazo.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "su uso en el posparto se desaconseja debido a efectos secundarios maternos como sedación, debilidad y un riesgo incrementado de depresión"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "se prefiere el nifedipino de liberación prolongada por respaldo en estudios de seguridad"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "cuando las cifras tensionales se mantienen de forma persistente por debajo de 110/80 mmHg, se aconseja disminuir la dosis del tratamiento"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: controla la presión y evita la sedación y el riesgo de depresión.",
  "No: empeora la sedación.",
  "No: deja el medicamento que se desaconseja.",
  "No: la presión sigue alta y puede subir más en los próximos días."
 ]
},
{
 "id": "gin-c118",
 "tipo": "conducta",
 "topic": "Obstetricia · Hipertensión posparto: seguimiento ambulatorio",
 "difficulty": "basica",
 "src": "udea_gin26",
 "vignette": "Vas a dar de alta a una mujer con <span class='hy'>hipertensión posparto</span>, con antihipertensivo y manejo ambulatorio. ¿Qué seguimiento de la presión arterial le indicas?",
 "options": [
  "Medición en casa una vez por semana y control a las 6 semanas",
  "Medición en casa dos veces al día y control semanal hasta la semana 6",
  "Medición en casa solo si hay cefalea y control a las 2 semanas",
  "Medición en consulta cada 2 semanas durante las primeras 12 semanas"
 ],
 "correct": 1,
 "whyCorrect": "En el manejo ambulatorio se recomienda automonitoreo dos veces al día, con registro, y un control médico cada semana hasta completar las 6 semanas.",
 "pearl": "Conviene un seguimiento temprano para detectar la hipertensión que aparece en el posparto.",
 "trap": "Citarla solo a las 6 semanas, cuando ya pasaron los días de mayor riesgo.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "el pico hipertensivo ocurre entre el 5º y 10º día, por la redistribución del flujo"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "se recomienda que la paciente realice automonitoreo dos veces al día y lleve registro para la próxima visita médica, que debería realizarse cada semana hasta completar las 6 semanas"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, texto completo",
   "texto": "se aconseja el seguimiento temprano para diagnosticar de manera temprana la aparición de hipertensión en el posparto"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la medición semanal y un solo control dejan sin vigilar los primeros días.",
  "Correcta: es el seguimiento recomendado en el manejo ambulatorio.",
  "No: se mide a diario aunque no haya síntomas.",
  "No: el control es semanal y el automonitoreo, diario."
 ]
},
{
 "id": "gin-c119",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Hipertensión posparto: presión alta que persiste",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 35 años que tuvo hipertensión gestacional. En el control de las <span class='hy'>14 semanas posparto</span>, la PA es 146/92 mmHg y se confirma con mediciones en casa. Asintomática, exámenes normales. ¿Cuál es el diagnóstico?",
 "options": [
  "Hipertensión gestacional persistente",
  "Preeclampsia posparto tardía",
  "Hipertensión de novo posparto",
  "Hipertensión arterial crónica"
 ],
 "correct": 3,
 "whyCorrect": "Si la presión sigue alta después de las 12 semanas, el cuadro se reclasifica como hipertensión crónica.",
 "pearl": "Estas mujeres tienen de 2 a 5 veces más riesgo cardiovascular y necesitan una evaluación anual.",
 "trap": "Seguir atribuyéndola al embarazo y no iniciar el estudio de una hipertensión crónica.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "Si las cifras tensionales persisten elevadas después de las 12 semanas, la condición se reclasifica como hipertensión crónica"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "debido a que estas pacientes tienen un riesgo de 2 a 5 veces mayor de desarrollar enfermedad cardiovascular, se recomienda realizar una evaluación anual sobre su riesgo cardiovascular"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, trastorno hipertensivo del posparto",
   "texto": "Hipertensión de novo posparto: inicio de hipertensión entre las 48 horas y 6 semanas postparto en pacientes previamente normotensas"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la hipertensión gestacional se resuelve antes de las 12 semanas.",
  "No: aparece hasta las 6 semanas y con compromiso sistémico.",
  "No: aparece entre las 48 horas y las 6 semanas, sin hipertensión previa.",
  "Correcta: persiste más de 12 semanas después del parto."
 ]
},
{
 "id": "gin-c120",
 "tipo": "diagnostico",
 "topic": "Ginecología · Hiperprolactinemia: tumor grande con prolactina poco elevada",
 "difficulty": "avanzada",
 "src": "udea_gin26",
 "vignette": "Mujer de 44 años con amenorrea y cefalea. La resonancia muestra una <span class='hy'>masa selar de 3,2 cm</span> que comprime el tallo. <span class='hy'>Prolactina 62 µg/L</span>, sin cambio al medirla en la muestra diluida. TSH y creatinina normales; no toma medicamentos. ¿Cuál es la explicación más probable?",
 "options": [
  "Macroprolactinoma con efecto gancho",
  "Tumor no productor con efecto de tallo",
  "Prolactinoma gigante",
  "Macroprolactinemia"
 ],
 "correct": 1,
 "whyCorrect": "La prolactina de un prolactinoma sube con el tamaño del tumor. Una masa grande con menos de 100 µg/L indica que la compresión del tallo bloquea la dopamina: es el efecto de tallo.",
 "pearl": "También lo causan el quiste de Rathke, el craneofaringioma, el meningioma y las metástasis.",
 "trap": "Tratarlo como prolactinoma solo porque la prolactina está alta.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "valores de prolactina ligeramente elevados, pero típicamente por debajo de 100 µg/L en el contexto de un macroadenoma indican efecto de tallo"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "El efecto gancho es una dificultad analítica que se presenta en la presencia de niveles muy elevados de prolactina, los cuales saturan los anticuerpos utilizados en los ensayos de laboratorio, lo cual puede llevar a que haya resultados artificialmente bajos de prolactina en la presencia de un macroadenoma o un adenoma gigante"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "tumores para-selares (quiste de Rathke, craneofaringioma, meningioma), metástasis"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "adenomas gigantes cuando sus medidas superan los 4 cm"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la muestra diluida no mostró niveles muy altos.",
  "Correcta: hay discordancia entre el tamaño y la prolactina.",
  "No: mide más de 4 cm y la prolactina sería mucho mayor.",
  "No: suele ser asintomática y no explica la masa ni la amenorrea."
 ]
},
{
 "id": "gin-c121",
 "tipo": "conducta",
 "topic": "Ginecología · Hiperprolactinemia: hallazgo sin síntomas",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 32 años a quien le midieron la prolactina en un chequeo: 74 µg/L, confirmada en 71. Tiene <span class='hy'>ciclos regulares, sin galactorrea ni cefalea</span>. No toma medicamentos; TSH, creatinina y prueba de embarazo son normales. ¿Qué estudio sigue?",
 "options": [
  "Resonancia de silla turca",
  "Nueva medición diluyendo la muestra",
  "Precipitación con polietilenglicol",
  "Campos visuales"
 ],
 "correct": 2,
 "whyCorrect": "Una prolactina alta sin síntomas sugiere macroprolactina: agregados grandes que alteran la prueba pero no tienen actividad biológica. Se confirma precipitándolos con polietilenglicol.",
 "pearl": "La prolactina solo debería medirse si hay síntomas o signos que la justifiquen.",
 "trap": "Pedir primero la resonancia: los incidentalomas hipofisarios son frecuentes y llevan a tratamientos innecesarios.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "la mayoría de pacientes con macroprolactinemia son asintomáticos, y esto debe confirmarse mediante una prueba de precipitación con polietilenglicol"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "La medición de prolactina debe estar basada en síntomas o signos clínicos sugestivos (hipogonadismo hipogonadotrópico, disminución de la libido, infertilidad, alteraciones del ciclo menstrual, galactorrea, incidentaloma hipofisario) y en general debería evitarse en pacientes asintomáticos"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "antes de pasar a los estudios imagenológicos ya que la alta frecuencia de incidentalomas hipofisarios de pequeño tamaño pueden llevar a errores terapéuticos"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "El efecto gancho es una dificultad analítica que se presenta en la presencia de niveles muy elevados de prolactina, los cuales saturan los anticuerpos utilizados en los ensayos de laboratorio, lo cual puede llevar a que haya resultados artificialmente bajos de prolactina en la presencia de un macroadenoma o un adenoma gigante"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: primero se descarta una causa no tumoral.",
  "No: el efecto gancho aplica a niveles muy altos en tumores grandes.",
  "Correcta: separa la macroprolactina, que es inactiva.",
  "No: no hay tumor conocido ni síntomas visuales."
 ]
},
{
 "id": "gin-c122",
 "tipo": "conducta",
 "topic": "Ginecología · Hiperprolactinemia: tratamiento del macroprolactinoma",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 30 años con amenorrea y galactorrea. Prolactina 640 µg/L y <span class='hy'>adenoma hipofisario de 1,8 cm</span>. Los campos visuales son normales y desea embarazo más adelante. ¿Cuál es el tratamiento inicial?",
 "options": [
  "Cabergolina",
  "Resección transesfenoidal",
  "Radioterapia hipofisaria",
  "Anticonceptivo combinado y resonancia anual"
 ],
 "correct": 0,
 "whyCorrect": "Los agonistas dopaminérgicos son la primera línea, incluso en tumores grandes. La cabergolina normaliza la prolactina en el 83 % de los macroprolactinomas y también reduce el tumor.",
 "pearl": "La cirugía se reserva para intolerancia o resistencia, apoplejía sintomática o fístula de líquido cefalorraquídeo.",
 "trap": "Operar por el tamaño, como en otros adenomas hipofisarios.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "La cabergolina logra normalización de la prolactina en 90 % de los microadenomas y en 83 % de los macroprolactinomas"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "La resección transesfenoidal está indicada en pacientes con intolerancia o resistencia a los agonistas dopaminérgicos y en aquellos pacientes con apoplejía hipofisaria sintomática o fístulas de líquido cefalorraquídeo (LCR)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: normaliza la prolactina, reduce el tumor y recupera la fertilidad.",
  "No: se indica si falla o no se tolera el agonista, o si hay apoplejía o fístula.",
  "No: se reserva para tumores resistentes o recurrentes.",
  "No: no trata el tumor ni recupera la ovulación."
 ]
},
{
 "id": "gin-c123",
 "tipo": "conducta",
 "topic": "Ginecología · Hiperprolactinemia: embarazo con microprolactinoma",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 29 años con <span class='hy'>microprolactinoma de 6 mm</span> en tratamiento con cabergolina. Consulta con 5 semanas de embarazo. No tiene cefalea ni síntomas visuales. ¿Qué haces?",
 "options": [
  "Mantener la cabergolina en la misma dosis",
  "Reducir la cabergolina a la mitad",
  "Programar cirugía en el segundo trimestre",
  "Suspender la cabergolina y vigilar síntomas"
 ],
 "correct": 3,
 "whyCorrect": "Al confirmar el embarazo se suspende la cabergolina en el microadenoma: el riesgo de que crezca es de solo 2 a 4 %.",
 "pearl": "En los macroadenomas el riesgo llega al 21 %, así que el tratamiento se puede mantener.",
 "trap": "Aplicar la misma conducta al micro y al macroadenoma.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "para los microadenomas se suele suspender el tratamiento durante la gestación, pero en los macroadenomas este se puede mantener para disminuir el riesgo de progresión tumoral"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, hiperprolactinemia",
   "texto": "Este riesgo de progresión es de 2-4 % para microadenomas pero de hasta 21 % para macroadneomas"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: se puede mantener en el macroadenoma, no en el microadenoma.",
  "No: en el microadenoma se suspende, no se reduce.",
  "No: el tumor es pequeño y no da síntomas.",
  "Correcta: el riesgo de crecimiento es bajo."
 ]
},
{
 "id": "gin-c124",
 "tipo": "conducta",
 "topic": "Obstetricia · Oligohidramnios: índice y bolsillo discordantes",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Remiten a una gestante sana de 38 semanas para inducción por líquido disminuido. El informe suma <span class='hy'>4,6 cm en los cuatro cuadrantes</span>. Tú mides la <span class='hy'>columna vertical más profunda: 2,8 cm</span>. No hay salida de líquido, el feto creció bien y su frecuencia cardíaca es normal. ¿Qué haces?",
 "options": [
  "Inducir el parto por el índice de líquido amniótico",
  "Programar cesárea por líquido disminuido",
  "Continuar el control sin inducir todavía",
  "Amnioinfusión y repetir el índice en 24 horas"
 ],
 "correct": 2,
 "whyCorrect": "El bolsillo vertical máximo es la medida de elección. El índice sobrediagnostica el oligohidramnios y aumenta inducciones y cesáreas sin mejorar los resultados del recién nacido. Con 2,8 cm, el líquido es normal.",
 "pearl": "Los cortes de oligohidramnios son menos de 2 cm para el bolsillo y menos de 5 cm para el índice.",
 "trap": "Intervenir por un índice bajo aislado.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, oligohidramnios en embarazo único",
   "texto": "el uso del BVM es la estrategia de elección porque reduce las intervenciones innecesarias sin aumentar los riesgos perinatales"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, oligohidramnios en embarazo único",
   "texto": "el empleo del ILA conlleva una probabilidad significativamente mayor de diagnosticar oligohidramnios, lo que deriva en un incremento de las inducciones del parto y de cesáreas por sospecha de pérdida del bienestar fetal"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, oligohidramnios en embarazo único",
   "texto": "Clásicamente, se diagnostica cuando el índice de líquido amniótico (ILA) es <5 cm o cuando el bolsillo vertical máximo (BVM) mide menos de 2 cm"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: por el bolsillo vertical no hay oligohidramnios.",
  "No: ni siquiera el oligohidramnios confirmado indica cesárea por sí solo.",
  "Correcta: el bolsillo es más específico que el índice y está normal.",
  "No: no hay falta de líquido que corregir."
 ]
},
{
 "id": "gin-c125",
 "tipo": "conducta",
 "topic": "Obstetricia · Oligohidramnios: causa farmacológica",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 31 años con 29 semanas que toma <span class='hy'>ibuprofeno a diario desde hace 2 semanas</span> por lumbalgia. El bolsillo vertical máximo mide 1,6 cm. Los riñones y el crecimiento fetal son normales y no hay salida de líquido. ¿Cuál es la conducta?",
 "options": [
  "Suspender el ibuprofeno y hacer seguimiento ecográfico",
  "Cambiar el ibuprofeno por naproxeno",
  "Finalizar el embarazo tras corticosteroides",
  "Hidratar y seguir el ibuprofeno con controles"
 ],
 "correct": 0,
 "whyCorrect": "Los antiinflamatorios no esteroideos causan oligohidramnios. Se suspenden de inmediato y se sigue de cerca con ecografía y pruebas de bienestar fetal.",
 "pearl": "Los inhibidores de la enzima convertidora de angiotensina también lo causan: pregunta siempre por medicamentos.",
 "trap": "Buscar causas complejas sin revisar lo que toma la paciente.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, oligohidramnios en embarazo único",
   "texto": "ante el uso de AINES o IECAs, se debe proceder a la suspensión inmediata del medicamento, e iniciar un seguimiento estricto mediante ecografía y pruebas de bienestar fetal"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: retira la causa y vigila la respuesta.",
  "No: es de la misma clase y mantiene el problema.",
  "No: la causa se puede corregir y el feto es muy prematuro.",
  "No: hidratar no retira la causa."
 ]
},
{
 "id": "gin-c126",
 "tipo": "conducta",
 "topic": "Obstetricia · Oligohidramnios: forma grave después de las 34 semanas",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 30 años con <span class='hy'>36 semanas y 2 días</span>. El bolsillo vertical máximo mide <span class='hy'>0,7 cm</span>, confirmado en una segunda medición. Las membranas están íntegras y el crecimiento fetal es normal. ¿Cuál es la conducta?",
 "options": [
  "Hidratar a la madre y repetir la ecografía en una semana",
  "Hacer pruebas de bienestar semanales e inducir a las 39 semanas",
  "Hacer amnioinfusiones seriadas e inducir al llegar al término",
  "Vigilar de forma intensiva y planear el parto de inmediato"
 ],
 "correct": 3,
 "whyCorrect": "Un bolsillo menor de 1 cm es oligohidramnios grave. Después de las 34 semanas, por el riesgo de asfixia o muerte fetal, se considera la monitoría intensiva y planear el parto de inmediato.",
 "pearl": "El oligohidramnios no contraindica el parto vaginal, pero exige monitoría continua por la compresión del cordón.",
 "trap": "Manejar igual una forma leve y una grave.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, oligohidramnios en embarazo único",
   "texto": "oligohidramnios grave cuando el BVM es < 1 cm o un ILA ≤2"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, oligohidramnios en embarazo único",
   "texto": "El oligohidramnios no contraindica el parto vaginal, y la vía de finalización del embarazo va a estar determinada por las condiciones obstétricas habituales"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, oligohidramnios en embarazo único",
   "texto": "Es indispensable realizar un monitoreo fetal continúo intraparto debido al riesgo elevado de compresión del cordón umbilical durante el trabajo de parto"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, oligohidramnios en embarazo único",
   "texto": "Oligohidramnios grave (>34 semanas): Se debe considerar el monitoreo fetal intensivo y la planificación inmediata del parto debido al elevado riesgo de asfixia o muerte fetal"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la hidratación ayuda en formas leves y aisladas.",
  "No: la forma es grave y esperar aumenta el riesgo fetal.",
  "No: siguen en investigación, para la falta de líquido por falla renal fetal.",
  "Correcta: forma grave después de las 34 semanas."
 ]
},
{
 "id": "gin-c127",
 "tipo": "conducta",
 "topic": "Obstetricia · Chagas en el embarazo: pruebas discordantes",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Gestante de 14 semanas que nació en una zona endémica de Santander. La ELISA de antígenos totales es <span class='hy'>positiva</span> y la ELISA recombinante es <span class='hy'>negativa</span>. Está asintomática. ¿Cuál es el paso a seguir?",
 "options": [
  "Confirmar Chagas crónico con la primera prueba",
  "Hacer una tercera prueba",
  "Descartar la infección y seguir el control usual",
  "Pedir gota gruesa para definir el diagnóstico"
 ],
 "correct": 1,
 "whyCorrect": "El diagnóstico exige que la prueba de tamizaje y la complementaria sean positivas. Si no coinciden, una tercera prueba define el caso.",
 "pearl": "El caso se notifica al Sivigila desde que la prueba de tamizaje es positiva, como probable.",
 "trap": "Confirmar o descartar la enfermedad con una sola prueba.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, enfermedad de Chagas",
   "texto": "Cuando hay discordancia entre los resultados se requiere una tercera prueba."
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, enfermedad de Chagas",
   "texto": "Para el diagnóstico se requiere que ambas, la prueba de tamizaje y la prueba complementaria, sean positivas"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, enfermedad de Chagas",
   "texto": "La notificación al SIVIGILA se hace en los casos probables (síntomas o prueba tamiz positiva) o en los casos confirmados (dos pruebas positivas)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: se necesitan dos pruebas positivas.",
  "Correcta: resuelve la discordancia.",
  "No: una prueba negativa no anula la primera.",
  "No: los métodos directos sirven en la fase aguda y en la infección congénita."
 ]
},
{
 "id": "gin-c128",
 "tipo": "conducta",
 "topic": "Obstetricia · Chagas en el embarazo: recién nacido expuesto",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Lactante de 2 meses, hijo de una mujer con Chagas crónico. El examen parasitológico al nacer fue negativo, pero <span class='hy'>al repetirlo hoy es positivo</span>. Está asintomático y crece bien. ¿Cuál es la conducta?",
 "options": [
  "Esperar la serología a los 10 meses",
  "Diferir el tratamiento hasta que haya síntomas",
  "Iniciar tratamiento con benznidazol",
  "Suspender la lactancia y repetir el examen"
 ],
 "correct": 2,
 "whyCorrect": "El parásito confirma Chagas congénito, que se comporta como infección aguda y se trata aunque no haya síntomas. El tratamiento temprano es seguro y muy efectivo.",
 "pearl": "Después se sigue con serología hasta tener al menos dos resultados negativos consecutivos.",
 "trap": "Tranquilizarse porque el niño está asintomático o porque el primer examen fue negativo.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, enfermedad de Chagas",
   "texto": "La ausencia de síntomas al nacer no implica ausencia de enfermedad"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, enfermedad de Chagas",
   "texto": "ese tratamiento cuando es precoz es seguro y 100 % efectivo"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, enfermedad de Chagas",
   "texto": "La enfermedad de Chagas congénita se considera como infección en fase aguda"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, enfermedad de Chagas",
   "texto": "El tratamiento está indicado en los siguientes casos (3): • Todos los casos de infección aguda • Infección congénita temprana"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, enfermedad de Chagas",
   "texto": "tratamiento antiparasitario con benznidazol y seguimiento cada 6 meses hasta tener dos pruebas negativas"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el parásito ya confirma la infección.",
  "No: la mayoría no tiene síntomas al inicio y puede enfermar años después.",
  "Correcta: toda infección congénita temprana se trata.",
  "No: la leche materna no transmite el parásito, salvo grietas con sangre."
 ]
},
{
 "id": "gin-c129",
 "tipo": "conducta",
 "topic": "Ginecología · Menopausia: resequedad vaginal",
 "difficulty": "residencia",
 "src": "udea_gin24",
 "vignette": "Mujer de 63 años, <span class='hy'>con útero</span>, sin bochornos. Tiene resequedad, ardor y dolor con las relaciones, sin mejoría tras 3 meses de lubricantes e hidratantes. La mucosa vaginal está pálida y delgada. No tiene contraindicación para hormonas. ¿Qué le ofreces?",
 "options": [
  "Estrógeno oral con progestágeno continuo",
  "Estrógeno vaginal con progestágeno oral",
  "Testosterona transdérmica en dosis baja",
  "Estrógeno vaginal en dosis baja"
 ],
 "correct": 3,
 "whyCorrect": "Es el síndrome urogenital de la menopausia. El estrógeno vaginal en dosis baja no tiene absorción sistémica significativa, así que no necesita progestágeno, aunque la mujer tenga útero.",
 "pearl": "En los casos leves se empieza con lubricantes e hidratantes vaginales.",
 "trap": "Agregar progestágeno por reflejo a toda mujer con útero que recibe estrógeno.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "la dosis es baja, no ocurre absorción hormonal sistémica significativa y por tanto no se requiere el uso concomitante de progestágenos en mujeres con útero"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "En mujeres con síntomas leves se recomiendan los lubricantes vaginales"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "puede hacerse una prueba con testosterona transdérmica"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "terapia hormonal es apropiada para el tratamiento de los síntomas vasomotores"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la vía sistémica se usa para los síntomas vasomotores.",
  "No: con dosis vaginal baja no se requiere el progestágeno.",
  "No: se considera para el deseo sexual hipoactivo.",
  "Correcta: trata la atrofia sin absorción sistémica significativa."
 ]
},
{
 "id": "gin-c130",
 "tipo": "conducta",
 "topic": "Ginecología · Menopausia: bochornos y riesgo cardiovascular intermedio",
 "difficulty": "dificil",
 "src": "udea_gin24",
 "vignette": "Mujer de 54 años con útero, última menstruación hace 3 años y bochornos que no la dejan dormir. Es hipertensa controlada. No ha tenido trombosis, cáncer ni eventos cardiovasculares. Su <span class='hy'>riesgo cardiovascular a 10 años es del 7 %</span>. ¿Qué opción es la más adecuada?",
 "options": [
  "Terapia hormonal por vía oral",
  "Terapia hormonal por vía transdérmica",
  "Un antidepresivo en dosis baja",
  "Estrógeno vaginal para los bochornos"
 ],
 "correct": 1,
 "whyCorrect": "Tiene menos de 60 años y menos de 10 de menopausia. Con riesgo de 5 a 10 % se puede considerar terapia hormonal por vía transdérmica.",
 "pearl": "No se recomienda si el riesgo supera el 10 %, si tiene 60 años o más, o si pasaron más de 10 años desde la menopausia.",
 "trap": "Negar la terapia por cualquier factor de riesgo, o dar la vía oral sin calcularlo.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia, figura 1",
   "texto": "Puede considerar terapia hormonal vía transdérmica"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "La terapia hormonal es apropiada para el tratamiento de los síntomas vasomotores en mujeres sanas al momento de la menopausia, dentro de 10 años de ésta y que sean menores de 60 años"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia, figura 1",
   "texto": "Riesgo ECVA 5-10% o <5% pero ≥2 factores de riesgo"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "aquellas con contraindicaciones o que no deseen recibirla pueden tener beneficio con medicamentos no hormonales"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "no ocurre absorción hormonal sistémica significativa"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia, texto completo",
   "texto": "No se recomienda usar terapia hormonal Edad ≥60 años o >10 años de iniciar menopausia o riesgo ECVA >10%"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia, texto completo",
   "texto": "Puede considerar terapia hormonal Riesgo ECVA <5% (bajo riesgo) y ≤1 factor de riesgo ECVA"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: se reserva para riesgo menor de 5 % y máximo un factor de riesgo.",
  "Correcta: es la vía sugerida con riesgo de 5 a 10 %.",
  "No: los no hormonales son para quien no puede o no desea usar hormonas.",
  "No: no tiene absorción sistémica significativa."
 ]
},
{
 "id": "gin-c131",
 "tipo": "datos",
 "topic": "Ginecología · Menopausia: etapas del envejecimiento reproductivo",
 "difficulty": "dificil",
 "src": "udea_gin24",
 "vignette": "Mujer de 49 años. En el último año sus <span class='hy'>menstruaciones se separaron hasta 70 días</span>; la última fue hace 2 meses. La FSH, tomada en fase folicular temprana, es de 32 UI/L. No usa hormonas. ¿En qué etapa está?",
 "options": [
  "Etapa reproductiva tardía",
  "Transición menopáusica temprana",
  "Transición menopáusica tardía",
  "Posmenopausia temprana"
 ],
 "correct": 2,
 "whyCorrect": "Los intervalos de 60 días o más, con FSH mayor de 25 UI/L, corresponden a la transición menopáusica tardía.",
 "pearl": "La menopausia se define en retrospectiva, tras 12 meses seguidos sin menstruar.",
 "trap": "Diagnosticar menopausia solo por una FSH alta, sin esperar 12 meses sin menstruar.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "Durante la transición menopáusica tardía hay mayor variabilidad de los ciclos, siendo infrecuentes (≥60 días)"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "La ocurrencia de la menopausia natural se determina retrospectivamente después de 12 meses consecutivos de amenorrea"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "siendo infrecuentes (≥60 días), y la FSH en fase folicular temprana es >25 IU/L"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "En la etapa reproductiva tardía, cerca al inicio de la transición menopaúsica, los ciclos menstruales empiezan a ser más cortos (frecuentes)"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2024, pautas de salud en menopausia",
   "texto": "Durante la transición menopáusica temprana aumenta la variabilidad en la duración de los ciclos menstruales con diferencias de 7 días o más entre ciclos consecutivos"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: los ciclos se acortan y no hay pausas largas.",
  "No: los ciclos varían 7 días o más, sin llegar a 60 de separación.",
  "Correcta: intervalos de 60 días o más y FSH mayor de 25 UI/L.",
  "No: exige 12 meses sin menstruar."
 ]
},
{
 "id": "gin-c132",
 "tipo": "conducta",
 "topic": "Cardio-obstetricia · Consulta preconcepcional",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 28 años con miocardiopatía dilatada que desea embarazarse. Está en tratamiento completo y su <span class='hy'>fracción de eyección es del 26 %</span>. ¿Qué le recomiendas?",
 "options": [
  "Evitar el embarazo y usar un método de larga duración",
  "Evitar el embarazo y usar la píldora combinada",
  "Embarazarse con control cardiológico cada trimestre",
  "Embarazarse y programar cesárea a las 34 semanas"
 ],
 "correct": 0,
 "whyCorrect": "Una fracción de eyección menor de 30 % es categoría IV de la OMS modificada. El riesgo de muerte materna es muy alto y se aconseja con firmeza evitar el embarazo.",
 "pearl": "La mayoría de las mujeres con cardiopatía sí pueden tener un embarazo exitoso, si antes se estratifica el riesgo. La hipertensión pulmonar grave también es categoría IV.",
 "trap": "Prohibir el embarazo a todas las mujeres con cardiopatía, o autorizarlo sin clasificar el riesgo.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, cardiopatía y embarazo",
   "texto": "deben recibir un consejo firme para evitar el embarazo debido al riesgo prohibitivamente alto de muerte materna"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, cardiopatía y embarazo",
   "texto": "Se deben ofrecer métodos de larga duración (LARC), como el dispositivo intrauterino (DIU) de levonorgestrel, que evitan los riesgos trombóticos de los estrógenos"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, cardiopatía y embarazo",
   "texto": "la mayoría de las pacientes pueden llevar un embarazo exitoso si se realiza una estratificación de riesgo rigurosa"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, cardiopatía y embarazo",
   "texto": "Solo las pacientes en categoría mWHO IV (ej. hipertensión pulmonar severa o disfunción ventricular izquierda con fracción de eyección del ventrículo izquierdo (FEVI) <30 %"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: categoría IV y método sin estrógenos de larga duración.",
  "No: el estrógeno agrega riesgo trombótico.",
  "No: el riesgo es prohibitivo aun con seguimiento.",
  "No: la cesárea temprana no quita el riesgo materno."
 ]
},
{
 "id": "gin-c133",
 "tipo": "conducta",
 "topic": "Cardio-obstetricia · Válvula mecánica y heparina",
 "difficulty": "avanzada",
 "src": "udea_gin26",
 "vignette": "Mujer de 30 años con válvula mitral mecánica y 7 semanas de embarazo. Necesita <span class='hy'>8 mg diarios de warfarina</span> y prefiere cambiarla por enoxaparina durante el primer trimestre. ¿Cuál es la condición para hacerlo de forma segura?",
 "options": [
  "Usar una dosis fija según el peso inicial",
  "Usar dosis profiláctica más aspirina",
  "Ajustar la dosis cada semana según anti-Xa",
  "Controlar la dosis con TTPa cada mes"
 ],
 "correct": 2,
 "whyCorrect": "La enoxaparina exige medir anti-Xa y ajustar la dosis cada semana. Sin esos niveles está contraindicada, porque la dosis fija se asocia con trombosis de la válvula.",
 "pearl": "Con menos de 5 mg diarios de warfarina, el riesgo de embriopatía es bajo y se puede continuar.",
 "trap": "Pasar a enoxaparina por peso y no volver a controlarla.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, cardiopatía y embarazo",
   "texto": "requieren un monitoreo estricto de niveles de anti-Xa (0,8 a 1,2 U/ml) y dosis ajustadas semanalmente"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, cardiopatía y embarazo",
   "texto": "se contraindica el uso de HBPM si no se dispone de dichos niveles"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, cardiopatía y embarazo",
   "texto": "si la dosis de warfarina necesaria para mantener la meta de anticoagulación en estas pacientes es <5 mg/ día, el riesgo de embriopatía es bajo"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la dosis fija sin control se asocia con trombosis valvular.",
  "No: la dosis profiláctica no protege una válvula mecánica.",
  "Correcta: anti-Xa y ajuste semanal.",
  "No: el control que se exige es con niveles anti-Xa."
 ]
},
{
 "id": "gin-c134",
 "tipo": "conducta",
 "topic": "Ginecología · Endometriosis: confirmación diagnóstica",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 30 años con dismenorrea incapacitante desde la adolescencia, dolor profundo con las relaciones y dolor al defecar durante la menstruación. Al examen hay un <span class='hy'>nódulo doloroso en el ligamento uterosacro</span>. ¿Qué estudio pides para confirmar la sospecha?",
 "options": [
  "CA-125 sérico",
  "Ecografía de mapeo para endometriosis",
  "Laparoscopia diagnóstica como primer paso",
  "Medición de microARN en sangre"
 ],
 "correct": 1,
 "whyCorrect": "Hoy el diagnóstico se hace con imágenes: ecografía de mapeo (sensibilidad 93 % y especificidad 96 %) o resonancia magnética.",
 "pearl": "El tratamiento hormonal continuo es la primera línea si hay dolor y no busca embarazo. La cirugía queda para fallas, contraindicaciones o daño de órganos.",
 "trap": "Exigir una laparoscopia para el diagnóstico y retrasar el tratamiento.",
 "cita": [
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, qué hay de nuevo en endometriosis",
   "texto": "Con ecografía de mapeo para endometriosis (sensibilidad de 93 % y especificidad del 96 %) o con resonancia magnética"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, qué hay de nuevo en endometriosis",
   "texto": "Si bien aún no tienen aplicación clínica definitiva"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, qué hay de nuevo en endometriosis",
   "texto": "la terapia de primera línea es la supresión hormonal con anticonceptivos combinados de estrógeno y progestina o solo progestinas, de forma continua"
  },
  {
   "donde": "Memorias UdeA de Ginecología y Obstetricia 2026, qué hay de nuevo en endometriosis",
   "texto": "La cirugía es una opción para el dolor asociado a la endometriosis si el tratamiento médico está contraindicado, es ineficaz, presenta efectos adversos inaceptables o tiene alteraciones anatómicas que comprometen la función de órganos"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no es el estudio con que hoy se hace el diagnóstico.",
  "Correcta: es muy precisa y no invasiva.",
  "No: hoy el diagnóstico se hace con imágenes.",
  "No: los biomarcadores aún no tienen aplicación clínica definitiva."
 ]
},
{
 "id": "gin-c135",
 "tipo": "datos",
 "topic": "Obstetricia · Sepsis materna: señales de alto riesgo",
 "difficulty": "residencia",
 "src": "rcog_sepsis25",
 "vignette": "Mujer de 26 años, día 4 después de un parto vaginal, con loquios fétidos. T 38,6 °C, FC 118 lpm, <span class='hy'>FR 26 rpm</span>, PA 104/66 mmHg, SpO₂ 96 %, alerta. Sospechas sepsis. ¿Cuál de sus hallazgos basta para clasificarla como de alto riesgo?",
 "options": [
  "La temperatura",
  "La frecuencia cardíaca",
  "Los loquios fétidos",
  "La frecuencia respiratoria"
 ],
 "correct": 3,
 "whyCorrect": "Una frecuencia respiratoria de 25 o más es una bandera roja. Los otros tres hallazgos indican riesgo moderado.",
 "pearl": "Otras banderas rojas: alteración de la conciencia, saturación menor de 94 % al aire, frecuencia cardíaca mayor de 130 y presión sistólica menor de 90 mmHg.",
 "trap": "Calcular la gravedad por la fiebre: puede faltar y no refleja qué tan grave es la sepsis.",
 "cita": [
  {
   "donde": "RCOG, guía 64 de sepsis materna, tabla 5",
   "texto": "Respiratory rate ≥ 25 breaths/min"
  },
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 6.1",
   "texto": "may not always be present in maternal sepsis and is not necessarily related to the severity of illness"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: una temperatura mayor de 38 °C es de riesgo moderado.",
  "No: entre 100 y 130 lpm es de riesgo moderado.",
  "No: el flujo fétido es de riesgo moderado.",
  "Correcta: 25 rpm o más es de alto riesgo."
 ]
},
{
 "id": "gin-c136",
 "tipo": "conducta",
 "topic": "Obstetricia · Sepsis materna: primera hora",
 "difficulty": "residencia",
 "src": "rcog_sepsis25",
 "vignette": "Mujer de 33 años, día 6 después de una cesárea. Está confusa, FR 28 rpm, FC 134 lpm, <span class='hy'>PA 82/46 mmHg</span>, <span class='hy'>lactato 4,8 mmol/L</span> y dolor pélvico. No tiene preeclampsia. Ya le tomaron hemocultivos. ¿Qué haces ahora?",
 "options": [
  "Antibiótico de amplio espectro y bolo de cristaloide, ya",
  "Tomografía de pelvis y antibiótico según el foco",
  "Bolo de cristaloide y antibiótico si no mejora en 3 horas",
  "Vasopresor y antibiótico cuando salga el Gram"
 ],
 "correct": 0,
 "whyCorrect": "Con alto riesgo de sepsis, el antibiótico IV de amplio espectro se da en la primera hora. La hipotensión o un lactato mayor de 4 exigen además un bolo inmediato de 500 mL de cristaloide.",
 "pearl": "Un lactato de 4 mmol/L o más obliga a escalar de inmediato y a considerar la unidad de cuidado crítico.",
 "trap": "Retrasar el antibiótico por esperar una imagen o un cultivo.",
 "cita": [
  {
   "donde": "RCOG, guía 64 de sepsis materna, recomendaciones clave",
   "texto": "Administration of intravenous broad- spectrum antibiotics is recommended within one hour in women at high risk of sepsis, with or without septic shock."
  },
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 6.1",
   "texto": "starting with a fluid bolus of 500ml in women with hypotension or elevated lactate of more than 4mmol/L"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: ambas medidas son de la primera hora.",
  "No: la imagen busca el foco, pero no retrasa el antibiótico.",
  "No: tres horas exceden el límite de una hora.",
  "No: el tratamiento empírico no espera la microbiología."
 ]
},
{
 "id": "gin-c137",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Sepsis materna: fascitis necrosante",
 "difficulty": "dificil",
 "src": "rcog_sepsis25",
 "vignette": "Mujer de 30 años, día 5 después de una cesárea. Tiene un dolor en la herida que <span class='hy'>ya no cede con opioides</span>. T 37,4 °C, FC 122 lpm. La herida está cerrada, con leve enrojecimiento y una <span class='hy'>zona equimótica nueva</span>, sin pus. ¿Qué diagnóstico debes descartar primero?",
 "options": [
  "Infección superficial de la herida",
  "Hematoma de la pared abdominal",
  "Fascitis necrosante",
  "Endometritis posparto"
 ],
 "correct": 2,
 "whyCorrect": "El dolor intenso, desproporcionado a lo que se ve, es el signo cardinal de la fascitis necrosante. Un morado nuevo en una paciente con posible sepsis sugiere necrosis profunda.",
 "pearl": "Las ampollas y la necrosis franca son tardías. Necesitar analgésicos cada vez más fuertes es una señal de alarma.",
 "trap": "Tranquilizarse porque la piel se ve casi normal y no hay fiebre.",
 "cita": [
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 6.1.2",
   "texto": "namely very severe pain out of propor- tion to what can be seen"
  },
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 6.1.2",
   "texto": "Bruising in the context of sepsis should raise suspicions of a deeper necrotising process"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no explica un dolor que supera a los opioides.",
  "No: es posible, pero primero se descarta lo que amenaza la vida.",
  "Correcta: dolor desproporcionado, equimosis y taquicardia.",
  "No: causa dolor uterino y loquios anormales, no equimosis en la herida."
 ]
},
{
 "id": "gin-c138",
 "tipo": "conducta",
 "topic": "Obstetricia · Sepsis materna: falta de respuesta al antibiótico",
 "difficulty": "avanzada",
 "src": "rcog_sepsis25",
 "vignette": "Mujer de 27 años, día 7 después de una cesárea, con fiebre persistente pese a 48 horas de piperacilina-tazobactam. Cultivos negativos, tomografía sin colecciones. <span class='hy'>ALT 1.480 U/L con bilirrubina normal</span>, PA normal, sin hemólisis. ¿Qué agregas mientras confirmas la causa?",
 "options": [
  "Vancomicina IV",
  "Aciclovir IV",
  "Fluconazol IV",
  "Dexametasona IV"
 ],
 "correct": 1,
 "whyCorrect": "Una ALT muy elevada con bilirrubina normal y sin respuesta al antibiótico sugiere herpes simple diseminado. Se inicia aciclovir IV de inmediato y se pide PCR en sangre.",
 "pearl": "Puede no haber lesiones en la piel. Se confunde con síndrome HELLP y con hígado graso agudo.",
 "trap": "Cambiar un antibiótico por otro sin pensar en una causa viral.",
 "cita": [
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 5.4",
   "texto": "If LFTs show an anicteric pattern (i.e. markedly raised ALT with normal bilirubin) consider a diagnosis of herpetic hepatitis and treat appropriately"
  },
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 5.1",
   "texto": "HSV should be considered as a causative agent in women where there is a failure of first- line antibacterial medica- tion"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: cubre S. aureus resistente a meticilina, que no explica esta hepatitis.",
  "Correcta: trata una hepatitis herpética potencialmente mortal.",
  "No: no hay datos de infección por hongos.",
  "No: no trata la causa y no está indicada aquí."
 ]
},
{
 "id": "gin-c139",
 "tipo": "conducta",
 "topic": "Obstetricia · Sepsis materna: restos ovulares infectados",
 "difficulty": "residencia",
 "src": "rcog_sepsis25",
 "vignette": "Mujer de 24 años, 5 días después de un aborto espontáneo. T 39 °C, FC 124 lpm, FR 25 rpm, útero doloroso y sangrado fétido. La ecografía muestra <span class='hy'>restos ovulares</span>. Ya recibió líquidos y antibiótico IV. ¿Cuál es el paso a seguir?",
 "options": [
  "Evacuación uterina pronta",
  "Evacuación tras 48 horas sin fiebre",
  "Misoprostol y control ambulatorio",
  "Antibiótico IV por 7 días y nueva ecografía"
 ],
 "correct": 0,
 "whyCorrect": "Controlar el foco es prioritario. Con restos infectados se da antibiótico y se evacúa el útero sin demora.",
 "pearl": "El mismo principio aplica al pus: hay que drenarlo.",
 "trap": "Esperar a que ceda la fiebre: mientras el foco siga ahí, la sepsis puede progresar.",
 "cita": [
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 6.1",
   "texto": "Women suspected of having infected retained products of conception should be given antibi- otics and surgery to remove the infected products of conception should be performed promptly"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: elimina el foco.",
  "No: el foco mantiene la infección.",
  "No: tiene datos de sepsis y no puede manejarse en casa.",
  "No: el antibiótico solo no controla el foco."
 ]
},
{
 "id": "gin-c140",
 "tipo": "conducta",
 "topic": "Obstetricia · Sepsis materna: momento del parto",
 "difficulty": "avanzada",
 "src": "rcog_sepsis25",
 "vignette": "Gestante de 31 semanas con choque séptico por <span class='hy'>pielonefritis</span>. Tras 1 litro de cristaloide sigue con PA 78/40 mmHg. Las membranas están íntegras, no hay signos de infección intrauterina ni trabajo de parto y la frecuencia fetal es de 165 lpm. ¿Cuál es la prioridad?",
 "options": [
  "Cesárea de urgencia para mejorar a la madre",
  "Inducir el parto de inmediato",
  "Estabilizar a la madre antes de decidir el parto",
  "Muestra de sangre fetal para decidir la vía"
 ],
 "correct": 2,
 "whyCorrect": "Intentar el parto con la madre inestable aumenta la mortalidad de ambos, salvo que el foco esté dentro del útero. Aquí el foco es urinario: primero reanimación, antibiótico y vasopresor si lo requiere.",
 "pearl": "Si el foco es intrauterino, el parto sí forma parte del control de la infección.",
 "trap": "Operar por la taquicardia fetal, que puede reflejar la enfermedad de la madre.",
 "cita": [
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 6.2",
   "texto": "Attempting birth in the setting of maternal instability increases maternal and fetal mortality rates, unless the source of infection is intrauterine"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el foco no es intrauterino y la cirugía agrega riesgo.",
  "No: el parto con inestabilidad materna aumenta la mortalidad.",
  "Correcta: el foco está fuera del útero.",
  "No: en sepsis el resultado puede dar una falsa tranquilidad."
 ]
},
{
 "id": "gin-c141",
 "tipo": "conducta",
 "topic": "Obstetricia · Sepsis materna: estreptococo del grupo A y recién nacido",
 "difficulty": "dificil",
 "src": "rcog_sepsis25",
 "vignette": "Mujer de 29 años, día 2 posparto, con sepsis. El hemocultivo es positivo para <span class='hy'>estreptococo del grupo A</span>. Su hijo, nacido a término, está asintomático y alojado con ella. Además de tratar a la madre, ¿qué haces con el recién nacido?",
 "options": [
  "Observarlo y tratar si aparece fiebre",
  "Darle antibiótico aunque esté asintomático",
  "Tomar cultivo de piel y esperar el resultado",
  "Suspender la lactancia como única medida"
 ],
 "correct": 1,
 "whyCorrect": "El estreptococo del grupo A pone al bebé en alto riesgo de sepsis. Si la madre o el hijo tienen infección invasiva en el posparto, ambos reciben antibiótico.",
 "pearl": "La madre se aísla con precauciones de contacto y mascarilla. A los convivientes se les advierte que consulten si tienen síntomas.",
 "trap": "Aplicar la regla de solo observar porque el bebé se ve bien.",
 "cita": [
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 6.3",
   "texto": "If either the woman or the baby is infected with iGAS disease in the postpartum period, both should be treated with antibiotics."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el riesgo es alto y no se espera a los síntomas.",
  "Correcta: se tratan los dos.",
  "No: esperar el cultivo retrasa la protección.",
  "No: no lo protege de una infección ya transmitida."
 ]
},
{
 "id": "gin-c142",
 "tipo": "datos",
 "topic": "Obstetricia · Sepsis materna: inmunoglobulina en el choque tóxico",
 "difficulty": "avanzada",
 "src": "rcog_sepsis25",
 "vignette": "Mujer de 35 años con choque tóxico estreptocócico posparto que empeora pese a cirugía, antibióticos y vasopresores. El equipo considera <span class='hy'>inmunoglobulina intravenosa</span>. ¿Qué antecedente es su principal contraindicación?",
 "options": [
  "Alergia grave a la penicilina",
  "Lactancia materna",
  "Preeclampsia en este embarazo",
  "Deficiencia congénita de IgA"
 ],
 "correct": 3,
 "whyCorrect": "La inmunoglobulina neutraliza las exotoxinas y se reserva para las infecciones graves por grampositivos que no responden. Su principal contraindicación es la deficiencia congénita de inmunoglobulina A.",
 "pearl": "No sirve en la sepsis por gramnegativos ni en la sepsis en general.",
 "trap": "Usarla como tratamiento de rutina en toda sepsis materna.",
 "cita": [
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 6.1.4",
   "texto": "The main contraindication to IVIG use is congenital immuno- globulin A deficiency"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: limita los betalactámicos, no la inmunoglobulina.",
  "No: no figura como su contraindicación principal.",
  "No: obliga a cuidar los líquidos, no es la contraindicación principal.",
  "Correcta: es la contraindicación principal."
 ]
},
{
 "id": "gin-c143",
 "tipo": "conducta",
 "topic": "Obstetricia · Sepsis materna: fiebre intraparto y alergia grave",
 "difficulty": "dificil",
 "src": "rcog_sepsis25",
 "vignette": "Gestante de 39 semanas en trabajo de parto, <span class='hy'>colonizada por estreptococo del grupo B</span>. Tuvo <span class='hy'>anafilaxia con penicilina</span> y no se conoce la sensibilidad del aislamiento a clindamicina. ¿Qué antibiótico eliges para la profilaxis?",
 "options": [
  "Clindamicina",
  "Cefazolina",
  "Vancomicina",
  "Gentamicina"
 ],
 "correct": 2,
 "whyCorrect": "Cerca de un tercio de estos estreptococos es resistente a la clindamicina, así que solo se usa si se sabe que es sensible. Con alergia grave a la penicilina, la vancomicina es la opción recomendada.",
 "pearl": "Con una alergia leve a la penicilina sí se puede usar una cefalosporina.",
 "trap": "Dar clindamicina por costumbre, sin conocer la sensibilidad.",
 "cita": [
  {
   "donde": "RCOG, guía 64 de sepsis materna, sección 6.1",
   "texto": "Do not use clindamycin for prophylaxis or treatment of GBS infection unless it is known to be sensitive."
  },
  {
   "donde": "RCOG, guía 64 de sepsis materna, tabla 9",
   "texto": "Recommended option in severe penicillin allergy for GBS prophylaxis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: solo si se confirma que el germen es sensible.",
  "No: se evita si hubo anafilaxia con penicilina.",
  "Correcta: es la opción con alergia grave.",
  "No: no cubre estreptococos."
 ]
},
{
 "id": "gin-c144",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección poscesárea: endometritis",
 "difficulty": "basica",
 "src": "ajog_iso26",
 "vignette": "Mujer de 25 años, día 6 después de una cesárea en trabajo de parto. Tiene fiebre de 38,8 °C, <span class='hy'>útero doloroso y loquios purulentos</span>. La herida está sana. PA 112/70 mmHg, función renal normal, sin colonización conocida por estreptococo del grupo B. ¿Cuál es el tratamiento inicial?",
 "options": [
  "Clindamicina y gentamicina IV",
  "Cefalexina y metronidazol orales",
  "Ceftriaxona IV sola",
  "Vancomicina y meropenem IV"
 ],
 "correct": 0,
 "whyCorrect": "La endometritis posparto suele ser polimicrobiana. La combinación de clindamicina y gentamicina IV es la primera línea.",
 "pearl": "Con estreptococo del grupo B confirmado se agrega ampicilina, por la resistencia a la clindamicina.",
 "trap": "Usar un esquema que no cubre anaerobios.",
 "cita": [
  {
   "donde": "Surgical site infections after cesarean delivery, tabla 6",
   "texto": "First-line empiric treatment Clindamycin 900 mg every 8 h+gentamicin"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: cubre aerobios y anaerobios del tracto genital.",
  "No: el tratamiento inicial es intravenoso.",
  "No: sola no cubre bien los anaerobios.",
  "No: un espectro tan amplio se deja para la paciente crítica."
 ]
},
{
 "id": "gin-c145",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección poscesárea: endometritis que no responde",
 "difficulty": "dificil",
 "src": "ajog_iso26",
 "vignette": "Mujer de 32 años con endometritis poscesárea. Lleva <span class='hy'>76 horas</span> con clindamicina, gentamicina y ampicilina IV en dosis correctas, y sigue con fiebre de 38,9 °C. Está estable y la herida está sana. ¿Cuál es el paso a seguir?",
 "options": [
  "Seguir el mismo esquema hasta completar 7 días",
  "Pasar a antibiótico oral y dar de alta",
  "Agregar un antifúngico empírico",
  "Buscar absceso o tromboflebitis con imágenes"
 ],
 "correct": 3,
 "whyCorrect": "Si no hay respuesta a las 72 horas, se busca otro diagnóstico: absceso pélvico, tromboflebitis pélvica séptica, hematoma infectado, neumonía o pielonefritis.",
 "pearl": "La ecografía o la tomografía ayudan a encontrar abscesos, restos placentarios y tromboflebitis.",
 "trap": "Prolongar el mismo antibiótico sin preguntarse por qué falla.",
 "cita": [
  {
   "donde": "Surgical site infections after cesarean delivery, manejo de la infección de órgano-espacio",
   "texto": "If the patient fails to respond within 72 hours, clinicians should consider alternative diagnoses such as pneu-monia, pyelonephritis, pelvic septic thrombophlebitis, infected hematomas, or pelvic abscesses"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: a las 72 horas sin respuesta hay que replantear el diagnóstico.",
  "No: sigue con fiebre y sin foco aclarado.",
  "No: no hay datos que sugieran una infección por hongos.",
  "Correcta: son causas frecuentes de falla del tratamiento."
 ]
},
{
 "id": "gin-c146",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección poscesárea: duración del antibiótico en endometritis",
 "difficulty": "residencia",
 "src": "ajog_iso26",
 "vignette": "Mujer de 28 años con endometritis poscesárea no complicada, tratada con clindamicina y gentamicina IV. Lleva <span class='hy'>30 horas sin fiebre</span>, ya no tiene dolor uterino y tolera la vía oral. Los hemocultivos son negativos. ¿Qué haces con el antibiótico?",
 "options": [
  "Seguir IV hasta completar 7 días",
  "Suspenderlo, sin antibiótico oral",
  "Pasar a vía oral hasta completar 7 días",
  "Pasar a vía oral hasta completar 14 días"
 ],
 "correct": 1,
 "whyCorrect": "El antibiótico IV se mantiene hasta completar al menos 24 horas sin fiebre. Continuar por vía oral no mejora los resultados.",
 "pearl": "Esta conducta aplica al cuadro no complicado, con mejoría clínica.",
 "trap": "Formular antibiótico oral al alta por costumbre.",
 "cita": [
  {
   "donde": "Surgical site infections after cesarean delivery, manejo de la infección de órgano-espacio",
   "texto": "otics should be continued until the pa-tient has been afebrile for at least 24 hours"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ya cumplió 24 horas sin fiebre y mejoró.",
  "Correcta: ya cumplió el criterio para suspenderlo.",
  "No: la vía oral posterior no aporta beneficio.",
  "No: la vía oral posterior no aporta beneficio."
 ]
},
{
 "id": "gin-c147",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección poscesárea: infección superficial localizada",
 "difficulty": "residencia",
 "src": "ajog_iso26",
 "vignette": "Mujer de 30 años, día 7 después de una cesárea. Sale pus por un extremo de la herida, con <span class='hy'>eritema de 2 cm</span>. T 37,2 °C, FC 84 lpm, leucocitos 9.800/mm³. Al explorarla, la fascia está íntegra. ¿Cuál es el tratamiento?",
 "options": [
  "Cefalexina oral sin abrir la herida",
  "Drenaje más antibiótico IV por 48 horas",
  "Abrir, drenar y curar, sin antibiótico",
  "Drenaje percutáneo guiado por ecografía"
 ],
 "correct": 2,
 "whyCorrect": "Lo principal es abrir y drenar. Con eritema menor de 5 cm y sin compromiso sistémico, el antibiótico no está indicado.",
 "pearl": "Se agrega antibiótico si hay fiebre mayor de 38,5 °C, frecuencia cardíaca mayor de 110 lpm o eritema que se extiende más de 5 cm.",
 "trap": "Tratar con antibiótico y dejar el pus adentro.",
 "cita": [
  {
   "donde": "Surgical site infections after cesarean delivery, manejo de la infección superficial y profunda",
   "texto": "indicated when the infection is localized (area of erythema and induration <5 cm and minimal systemic involvement"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: sin drenar, el antibiótico no controla el foco.",
  "No: no tiene signos sistémicos ni eritema extenso.",
  "Correcta: la infección es localizada y la fascia está íntegra.",
  "No: la herida se abre y explora directamente."
 ]
},
{
 "id": "gin-c148",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección poscesárea: profilaxis en cesárea intraparto",
 "difficulty": "dificil",
 "src": "ajog_iso26",
 "vignette": "Mujer de 27 años, 72 kg, sin alergias. Va a cesárea por falta de progresión, <span class='hy'>tras 9 horas de trabajo de parto y membranas rotas hace 6 horas</span>. No tiene fiebre. ¿Cuál es la mejor profilaxis antibiótica?",
 "options": [
  "Cefazolina IV después de pinzar el cordón",
  "Cefazolina IV y oral por 48 horas después",
  "Clindamicina y gentamicina IV antes de la incisión",
  "Cefazolina y azitromicina IV antes de la incisión"
 ],
 "correct": 3,
 "whyCorrect": "En la cesárea no electiva, agregar 500 mg de azitromicina IV a la profilaxis habitual reduce la infección de la herida. La cefazolina se da en los 60 minutos previos a la incisión.",
 "pearl": "Esperar a pinzar el cordón aumenta la infección de la herida y la endometritis.",
 "trap": "Retrasar el antibiótico para no exponer al recién nacido.",
 "cita": [
  {
   "donde": "Surgical site infections after cesarean delivery, profilaxis de espectro extendido",
   "texto": "Adjunctive intravenous azithromycin (500 mg) is strongly recommended for patients undergoing nonelective"
  },
  {
   "donde": "Surgical site infections after cesarean delivery, dosis y momento de la cefazolina",
   "texto": "prior to skin incision is crucial"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: antes de la incisión protege más.",
  "No: prolongarla de rutina no se recomienda.",
  "No: es la alternativa si hay alergia grave a betalactámicos.",
  "Correcta: es una cesárea con trabajo de parto y membranas rotas."
 ]
},
{
 "id": "gin-c149",
 "tipo": "datos",
 "topic": "Obstetricia · Infección poscesárea: dosis intraoperatoria adicional",
 "difficulty": "dificil",
 "src": "ajog_iso26",
 "vignette": "Mujer de 34 años, 68 kg, en cesárea. Recibió 1 g de cefazolina 20 minutos antes de la incisión. A los 70 minutos de cirugía el <span class='hy'>sangrado llega a 1.800 mL</span> por atonía, ya controlada. ¿Qué haces con la profilaxis?",
 "options": [
  "Repetir la cefazolina durante la cirugía",
  "Repetirla solo si la cirugía pasa de 4 horas",
  "Cambiar a piperacilina-tazobactam",
  "Continuar cefazolina por 24 horas"
 ],
 "correct": 0,
 "whyCorrect": "Se aconseja otra dosis intraoperatoria si la pérdida supera 1.500 mL o si la cirugía dura más de dos vidas medias del fármaco, unas 4 horas para la cefazolina.",
 "pearl": "Cualquiera de los dos criterios basta por sí solo.",
 "trap": "Recordar el criterio del tiempo y olvidar el del sangrado.",
 "cita": [
  {
   "donde": "Surgical site infections after cesarean delivery, dosis y momento de la cefazolina",
   "texto": "hours for cefazolin) or blood loss ex-ceeds 1500 mL"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: perdió más de 1.500 mL.",
  "No: el sangrado abundante también es criterio.",
  "No: no hay infección establecida que tratar.",
  "No: prolongarla de rutina no se recomienda."
 ]
},
{
 "id": "gin-c150",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección poscesárea: antecedente de alergia a penicilina",
 "difficulty": "residencia",
 "src": "ajog_iso26",
 "vignette": "Mujer de 31 años programada para cesárea. Refiere que de niña tuvo un <span class='hy'>brote leve con amoxicilina</span>, sin dificultad respiratoria, angioedema ni hospitalización. Pesa 70 kg. ¿Qué profilaxis antibiótica eliges?",
 "options": [
  "Clindamicina y gentamicina",
  "Cefazolina",
  "Vancomicina y gentamicina",
  "Azitromicina sola"
 ],
 "correct": 1,
 "whyCorrect": "La mayoría de las personas que refieren alergia a la penicilina puede recibir cefazolina sin problema. La alergia a ambas ocurre en el 0,7 %.",
 "pearl": "Clindamicina con gentamicina se reserva para antecedentes graves, como anafilaxia o angioedema, y se asocia con más infección de la herida que la cefazolina.",
 "trap": "Evitar la cefazolina por cualquier antecedente de alergia.",
 "cita": [
  {
   "donde": "Surgical site infections after cesarean delivery, manejo de la alergia a betalactámicos",
   "texto": "gesting most patients with reported"
  },
  {
   "donde": "Surgical site infections after cesarean delivery, manejo de la alergia a betalactámicos",
   "texto": "penicillin allergy may still safely receive cefazolin"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se reserva para alergia grave y protege menos.",
  "Correcta: el antecedente fue leve.",
  "No: no hay una indicación para vancomicina.",
  "No: es un complemento de la cefazolina, no un reemplazo."
 ]
},
{
 "id": "gin-c151",
 "tipo": "datos",
 "topic": "Obstetricia · Infección poscesárea: infección en las primeras 48 horas",
 "difficulty": "dificil",
 "src": "ajog_iso26",
 "vignette": "Mujer de 29 años con fiebre de 39,2 °C y dolor intenso en la herida, <span class='hy'>30 horas después de una cesárea</span>. La piel está indurada y sale un líquido turbio, sin pus. ¿Qué microorganismos explican una infección de la herida tan temprana?",
 "options": [
  "Staphylococcus epidermidis o Enterococcus",
  "Escherichia coli o Proteus mirabilis",
  "Estreptococo del grupo A o Clostridium",
  "Ureaplasma o Mycoplasma"
 ],
 "correct": 2,
 "whyCorrect": "La infección de la herida en las primeras 48 horas casi siempre se debe a estreptococo del grupo A o a clostridios. Exige intervención urgente.",
 "pearl": "Las demás infecciones de la herida suelen aparecer entre los días 4 y 7.",
 "trap": "Atribuir a la cirugía la fiebre y el dolor del primer día sin revisar la herida.",
 "cita": [
  {
   "donde": "Surgical site infections after cesarean delivery, presentación clínica",
   "texto": "SSIs occurring within 48 hours after"
  },
  {
   "donde": "Surgical site infections after cesarean delivery, presentación clínica",
   "texto": "cesarean delivery are almost invariably caused by GAS or clostridium species and require prompt recognition and urgent intervention"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: causan infecciones más tardías.",
  "No: suelen manifestarse después del cuarto día.",
  "Correcta: producen infección muy temprana y agresiva.",
  "No: no causan un cuadro tan rápido en la herida."
 ]
},
{
 "id": "gin-c152",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección poscesárea: fascitis por estreptococo del grupo A",
 "difficulty": "avanzada",
 "src": "ajog_iso26",
 "vignette": "Mujer de 33 años con fascitis necrosante poscesárea. Ya tuvo el primer desbridamiento y sigue con vasopresor. El cultivo de tejido confirma <span class='hy'>estreptococo del grupo A</span>. No tiene alergias. ¿Cuál es el antibiótico dirigido?",
 "options": [
  "Penicilina G sola",
  "Clindamicina sola",
  "Vancomicina y metronidazol",
  "Penicilina G y clindamicina"
 ],
 "correct": 3,
 "whyCorrect": "Se combinan los dos: la clindamicina frena la producción de toxinas y la penicilina protege si el germen es resistente a la clindamicina.",
 "pearl": "La herida se reexplora a las 24 a 36 horas y se desbrida hasta que no quede tejido necrótico.",
 "trap": "Dejar solo la penicilina porque el germen es sensible: no frena la toxina.",
 "cita": [
  {
   "donde": "Surgical site infections after cesarean delivery, tabla 6",
   "texto": "Clindamycin 600—900 mg every 8 h+penicillin G 2—4 million units IV every 4—6 h"
  },
  {
   "donde": "Surgical site infections after cesarean delivery, tratamiento de la infección necrosante",
   "texto": "inhibits toxin and cytokine production"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no frena la producción de toxinas.",
  "No: el germen puede ser resistente a la clindamicina.",
  "No: no es el esquema dirigido para este germen.",
  "Correcta: cubre el germen y frena la toxina."
 ]
},
{
 "id": "gin-c153",
 "tipo": "conducta",
 "topic": "Obstetricia · Preeclampsia: antihipertensivo en asma",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Gestante de 35 semanas con preeclampsia grave y <span class='hy'>asma persistente</span>. PA 172/114 mmHg confirmada a los 15 minutos, FC 88 lpm. Tolera la vía oral. Ya recibe sulfato de magnesio. ¿Qué antihipertensivo eliges para la crisis?",
 "options": [
  "Labetalol IV",
  "Alfametildopa oral",
  "Nifedipino oral",
  "Nitroprusiato IV"
 ],
 "correct": 2,
 "whyCorrect": "Labetalol, hidralazina y nifedipino son la primera línea en la crisis hipertensiva del embarazo. El asma contraindica el labetalol, por lo que el nifedipino oral es una buena opción.",
 "pearl": "El nifedipino no se da por vía sublingual: puede causar hipotensión grave.",
 "trap": "Usar labetalol por costumbre sin preguntar por asma, bradicardia o falla cardíaca.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 12",
   "texto": "Los antihipertensivos que más se usan como primera línea de atención son el labetalol, la hidralazina y la nifedipina"
  },
  {
   "donde": "Memorias UdeA 2025, p. 13",
   "texto": "Fármaco alfabetabloqueante. • Dosis máxima diaria: 300 mg/24 horas • Efectos secundarios: bradicardia fetal. En prematuros se ha de alejar el máximo posible del nacimiento. • Contraindicaciones: insuﬁciencia cardíaca congestiva, bradicardia materna <60 latidos/minuto y asma"
  },
  {
   "donde": "Memorias UdeA 2025, p. 14",
   "texto": "Sólo indicado si han fracasado los otros tratamientos ya que es fetotóxico"
  },
  {
   "donde": "Memorias UdeA 2025, p. 13",
   "texto": "Contraindicada la vía sublingual por el riesgo de hipotensión severa"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: está contraindicado en asma.",
  "No: no es de primera línea para la crisis aguda.",
  "Correcta: es de primera línea y no tiene ese riesgo.",
  "No: es el último recurso, porque puede ser tóxico para el feto."
 ]
},
{
 "id": "gin-c154",
 "tipo": "conducta",
 "topic": "Obstetricia · Preeclampsia: convulsión durante la infusión de magnesio",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Gestante de 32 semanas con eclampsia. Recibió 4 g de sulfato de magnesio y sigue con 1 g/hora. A los 40 minutos <span class='hy'>convulsiona otra vez</span>. Ya está en decúbito lateral y con oxígeno. Reflejos presentes, creatinina normal. ¿Qué administras?",
 "options": [
  "Sulfato de magnesio, 2 g IV en 5 minutos",
  "Sulfato de magnesio, 6 g IV en 20 minutos",
  "Fenitoína IV en dosis de carga",
  "Diazepam IV"
 ],
 "correct": 0,
 "whyCorrect": "Si la convulsión reaparece en una paciente que ya recibe magnesio, se da un bolo adicional de 2 g en 5 minutos.",
 "pearl": "Si convulsiona después de un segundo bolo de 2 g, se maneja como estado convulsivo.",
 "trap": "Cambiar a una benzodiacepina o a fenitoína: son menos eficaces en la eclampsia.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, figura 3",
   "texto": "Si ya recibe sulfato de magnesio, administre bolo: 2 g IV (pasar en 5 minutos)"
  },
  {
   "donde": "Memorias UdeA 2025, figura 3, p. 16",
   "texto": "Si no recibe sulfato de magnesio, administre bolo: 4 a 6 gramos IV (pasar en 15 a 20 minutos)"
  },
  {
   "donde": "Memorias UdeA 2025, figura 3, p. 12",
   "texto": "Durante la convulsión eclámptica se contraindican medicamentos como las benzodiacepinas, la fenitoína y otros sedantes, pues estos aumentan la mortalidad y son menos eficaces en tratamiento y prevención de la recurrencia"
  },
  {
   "donde": "Memorias UdeA 2025, figura 3, p. 16",
   "texto": "Si convulsiona nuevamente después del segundo bolo de sulfato de magnesio, considere manejo de estatus convulsivo"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: es la dosis para la recurrencia.",
  "No: es la carga de quien aún no ha recibido magnesio.",
  "No: está contraindicada: es menos eficaz y aumenta la mortalidad.",
  "No: está contraindicado: es menos eficaz y aumenta la mortalidad."
 ]
},
{
 "id": "gin-c155",
 "tipo": "conducta",
 "topic": "Obstetricia · Preeclampsia: intoxicación por magnesio",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Puérpera de 12 horas con preeclampsia grave e infusión de sulfato de magnesio a 2 g/hora. Está somnolienta, <span class='hy'>sin reflejo patelar, FR 9 rpm</span> y con diuresis escasa. Ya le das soporte con oxígeno. ¿Qué haces?",
 "options": [
  "Medir magnesio y esperar el resultado",
  "Suspender la infusión y dar gluconato de calcio IV",
  "Bajar la infusión a 1 g/hora y dar furosemida",
  "Suspender la infusión y dar naloxona IV"
 ],
 "correct": 1,
 "whyCorrect": "La pérdida del reflejo patelar, la depresión respiratoria y la oliguria indican toxicidad. Se suspende el magnesio y se da una ampolla de gluconato de calcio al 10 % en 3 a 10 minutos.",
 "pearl": "El orden habitual es: arreflexia, depresión respiratoria y paro cardíaco.",
 "trap": "Esperar el nivel de magnesio cuando la clínica ya es clara.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 12",
   "texto": "además de suspender la infusión se debe aplicar una ampolla de gluconato de calcio al 10 % en 3-10 minutos"
  },
  {
   "donde": "Memorias UdeA 2025, p. 12",
   "texto": "Se deben monitorizar los signos de toxicidad, la hiporreflexia o arreflexia patelar, la depresión respiratoria (frecuencia respiratoria <12) y la presencia de oligo o anuria (50). No es necesario medir de rutina los niveles plasmáticos de magnesio"
  },
  {
   "donde": "Memorias UdeA 2025, p. 12",
   "texto": "La arreflexia aparece con niveles >10 mEq/L, la depresión respiratoria con niveles >13 mEq/L; el paro cardíaco aparece con niveles cercanos a 25 mEq/L"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: esos signos ya indican toxicidad y no se piden niveles de rutina.",
  "Correcta: retira el magnesio y antagoniza su efecto.",
  "No: hay que suspender la infusión.",
  "No: ante toxicidad por magnesio se suspende y se da gluconato de calcio."
 ]
},
{
 "id": "gin-c156",
 "tipo": "conducta",
 "topic": "Obstetricia · Preeclampsia: magnesio con creatinina elevada",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Gestante de 33 semanas con preeclampsia grave. <span class='hy'>Creatinina 1,7 mg/dL</span>, diuresis de 40 mL/hora y reflejos normales. No ha recibido magnesio. La dosis habitual de tu hospital es 4 g de carga y 2 g/hora de mantenimiento. ¿Cómo la ajustas?",
 "options": [
  "Carga de 2 g y mantenimiento de 2 g/hora",
  "Carga de 2 g y mantenimiento de 1 g/hora",
  "Carga de 4 g y mantenimiento de 1 g/hora",
  "Carga de 4 g y mantenimiento de 2 g/hora"
 ],
 "correct": 2,
 "whyCorrect": "La falla renal no contraindica la carga completa. Si la creatinina pasa de 1,3 mg/dL, la infusión se reduce a la mitad.",
 "pearl": "Si hay anuria, no se continúa la infusión.",
 "trap": "Reducir la carga, cuando lo que se ajusta es la infusión.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 12",
   "texto": "Si la creatinina se encuentra por encima de 1,3 mg/dL, la dosis de infusión se debe disminuir a la mitad"
  },
  {
   "donde": "Memorias UdeA 2025, p. 12",
   "texto": "En gestantes con falla renal conocida o establecida, no se contraindica aplicar el bolo inicial de carga, más si, tener precaución con la dosis de infusión."
  },
  {
   "donde": "Memorias UdeA 2025, p. 12",
   "texto": "Si la paciente está en anuria, no se debe continuar la infusión"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: reduce la carga y deja alta la infusión.",
  "No: la carga no se reduce.",
  "Correcta: carga completa y mitad de la infusión.",
  "No: con esa creatinina el magnesio se acumula."
 ]
},
{
 "id": "gin-c157",
 "tipo": "datos",
 "topic": "Obstetricia · Preeclampsia: aporte de líquidos",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Gestante de 36 semanas y <span class='hy'>70 kg</span> con preeclampsia grave, en infusión de sulfato de magnesio. Está estable y sin hemorragia. ¿Qué aporte de cristaloides le indicas?",
 "options": [
  "70 mL/hora, sumando aparte el magnesio",
  "70 mL/hora, incluido el del magnesio",
  "140 mL/hora, incluido el del magnesio",
  "140 mL/hora, sumando aparte el magnesio"
 ],
 "correct": 1,
 "whyCorrect": "Se indican cristaloides a 1 mL/kg/hora, y ese total incluye el líquido con el que va el sulfato de magnesio. No se dan bolos de rutina.",
 "pearl": "El objetivo es un volumen que mantenga la perfusión de los órganos.",
 "trap": "Sumar el magnesio por fuera y dar más líquido del indicado.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 11",
   "texto": "Garantizar un estado volémico óptimo para mantener la perfusión de órganos y tratar así, la acidemia (41). Se recomienda una infusión de cristaloides de 1 mL/kg/hora, incluido el líquido que se proporciona con el sulfato de magnesio. Se desaconsejan los bolos de volumen de rutina"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el volumen del magnesio cuenta dentro del total.",
  "Correcta: es 1 mL/kg/hora contando el magnesio.",
  "No: duplica el aporte recomendado.",
  "No: duplica el aporte y deja el magnesio por fuera."
 ]
},
{
 "id": "gin-c158",
 "tipo": "conducta",
 "topic": "Obstetricia · Preeclampsia: crisis con edema pulmonar",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "Gestante de 34 semanas con PA 186/118 mmHg, <span class='hy'>disnea súbita, estertores en ambos campos y SpO₂ 86 %</span>. Está alerta, sin cefalea ni alteraciones visuales. Ya recibe oxígeno y magnesio. ¿Qué vasodilatador IV se ajusta mejor a este cuadro?",
 "options": [
  "Labetalol",
  "Hidralazina",
  "Nitroprusiato",
  "Nitroglicerina"
 ],
 "correct": 3,
 "whyCorrect": "La nitroglicerina es una buena opción cuando la hipertensión se acompaña de edema pulmonar. Se inicia a 5 mcg/min y se titula.",
 "pearl": "Está contraindicada en la encefalopatía hipertensiva, porque puede aumentar la presión intracraneal.",
 "trap": "Usar labetalol cuando puede haber falla cardíaca.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, tabla 3, p. 13",
   "texto": "Nitroglicerina •! Dosis: 5 mcg/min y aumento gradual doblando la dosis cada 5 minutos si precisa (dosis máxima de 100 mcg/min) •! Contraindicada en encefalopatía hipertensiva ya que puede aumentar el ﬂujo sanguíneo cerebral y la presión intracraneal. •! Es una buena opción de tratamiento para la hipertensión asociada a edema pulmonar."
  },
  {
   "donde": "Memorias UdeA 2025, tabla 3, p. 13",
   "texto": "Fármaco alfabetabloqueante. • Dosis máxima diaria: 300 mg/24 horas • Efectos secundarios: bradicardia fetal. En prematuros se ha de alejar el máximo posible del nacimiento. • Contraindicaciones: insuﬁciencia cardíaca congestiva, bradicardia materna <60 latidos/minuto y asma"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 3, p. 13",
   "texto": "Hidralazina • Efectos secundarios: taquicardia materna y cefalea. • Contraindicaciones: taquicardia, enfermedad coronaria y cardiopatía."
  },
  {
   "donde": "Memorias UdeA 2025, tabla 3, p. 14",
   "texto": "Sólo indicado si han fracasado los otros tratamientos ya que es fetotóxico por acúmulo de cianida si se utiliza más de 4 horas. Por lo tanto, se trata de un agente de último recurso"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: está contraindicado en la falla cardíaca congestiva.",
  "No: causa taquicardia y se evita en la cardiopatía.",
  "No: se reserva para cuando fracasan los demás.",
  "Correcta: es una buena opción cuando hay edema pulmonar."
 ]
},
{
 "id": "gin-c159",
 "tipo": "conducta",
 "topic": "Obstetricia · Preeclampsia: finalización a término",
 "difficulty": "basica",
 "src": "udea_gin25",
 "vignette": "Gestante de <span class='hy'>37 semanas y 2 días</span> con preeclampsia sin criterios de gravedad. PA 146/92 mmHg, asintomática, exámenes normales y monitoreo fetal tranquilizador. El feto está en cefálica. ¿Qué conducta tomas?",
 "options": [
  "Control en 1 semana y parto a las 39 semanas",
  "Terminar el embarazo ahora",
  "Labetalol oral y parto a las 40 semanas",
  "Corticosteroide y parto en 48 horas"
 ],
 "correct": 1,
 "whyCorrect": "Desde las 37 semanas se termina el embarazo, aunque no haya complicaciones. Así baja el riesgo materno sin aumentar el del recién nacido.",
 "pearl": "La preeclampsia por sí sola no obliga a hacer cesárea: la vía depende de las condiciones obstétricas.",
 "trap": "Seguir esperando porque la paciente está asintomática.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 17",
   "texto": "a término (≥37 semanas), incluso en ausencia de complicaciones, para minimizar el riesgo de madre sin aumentar el riesgo para el recién nacido"
  },
  {
   "donde": "Memorias UdeA 2025, p. 17",
   "texto": "La vía del parto debe estar determinado por la edad gestacional, presentación fetal, condiciones del cérvix y condiciones maternas y fetales"
  },
  {
   "donde": "Memorias UdeA 2025, p. 17",
   "texto": "En pacientes con menos de 34 semanas sin condiciones que indiquen la finalización del embarazo de manera inmediata, se recomienda alcanzar el tiempo de los inductores de madurez fetal"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: a término se finaliza para bajar el riesgo materno.",
  "Correcta: ya está a término.",
  "No: desde las 37 semanas se recomienda finalizar.",
  "No: completar corticoides se plantea antes de las 34 semanas."
 ]
},
{
 "id": "gin-c160",
 "tipo": "conducta",
 "topic": "Obstetricia · Abdomen agudo en la gestante: apendicitis con ecografía no concluyente",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Gestante de 24 semanas con dolor en el flanco derecho, vómito y fiebre de 20 horas. Sospechas apendicitis. La <span class='hy'>ecografía no logra ver el apéndice</span> y el hospital no tiene resonancia; conseguirla tarda 2 días. Está estable y el feto tiene buena vitalidad. ¿Qué sigue?",
 "options": [
  "Repetir la ecografía abdominal",
  "Antibiótico IV y observación",
  "Tomografía de abdomen y pelvis",
  "Remitirla para resonancia"
 ],
 "correct": 2,
 "whyCorrect": "La ecografía es el primer estudio y la resonancia, el segundo. Si no hay resonancia, la tomografía es segura y suficiente. Retrasar el diagnóstico es más peligroso que la radiación.",
 "pearl": "La apendicitis perforada aumenta el riesgo de parto prematuro, infección intraamniótica y muerte fetal.",
 "trap": "Negar la tomografía solo porque está embarazada.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 25",
   "texto": "La ecografía abdominal es la imagen inicial recomendada dada su seguridad y amplia disponibilidad (11). En lugares donde se cuenta con el recurso, la resonancia magnética (RNM) sería la segunda opción por elegir dada la ausencia de radiación ionizante. No obstante, la TAC es una opción segura, ampliamente disponible, no operador dependiente, que nos brindaría información relevante y suficiente para el diagnóstico de esta entidad."
  },
  {
   "donde": "Memorias UdeA 2025, p. 25",
   "texto": "Pasar por alto este diagnóstico conlleva a un mayor riesgo de complicaciones como sepsis, shock séptico, neumonía, obstrucción intestinal y tromboembolismo venoso (13,14). Además, la apendicitis perforada se asocia con un mayor riesgo de parto prematuro, infección intraamniótica y muerte intrauterina"
  },
  {
   "donde": "Memorias UdeA 2025, p. 25",
   "texto": "La apendicectomía sigue siendo el tratamiento de elección para la apendicitis aguda en el embarazo, ya que el manejo conservador con antibióticos se asocia con mayores tasas de complicaciones como peritonitis, sepsis y pérdida fetal (16)"
  },
  {
   "donde": "Memorias UdeA 2025, p. 24",
   "texto": "lo que demuestra que la correcta utilización de estas imágenes diagnósticas tiene mejores desenlaces sobre el bienestar del binomio que las complicaciones quirúrgicas que podrían darse en caso de omisión o retraso en el diagnóstico"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: aplaza el diagnóstico, y pasarlo por alto aumenta las complicaciones.",
  "No: el manejo solo con antibiótico tiene más complicaciones.",
  "Correcta: aclara el diagnóstico sin demora.",
  "No: hay un estudio adecuado disponible ahora."
 ]
},
{
 "id": "gin-c161",
 "tipo": "datos",
 "topic": "Obstetricia · Abdomen agudo en la gestante: radiación de una tomografía",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "A una gestante de 12 semanas le hicieron una <span class='hy'>tomografía de abdomen y pelvis</span> por trauma. La dosis fetal estimada fue de 25 mGy. Pregunta por el riesgo de daño para su bebé. ¿Qué le explicas?",
 "options": [
  "25 mGy no llega al umbral descrito a su edad",
  "A su edad gestacional no se describen efectos",
  "25 mGy basta para causar discapacidad intelectual",
  "25 mGy basta para un efecto de todo o nada"
 ],
 "correct": 0,
 "whyCorrect": "Los efectos sobre el sistema nervioso entre las semanas 8 y 15 se describen con dosis estimadas desde 60 mGy. Una tomografía de abdomen y pelvis aporta cerca de 25 mGy.",
 "pearl": "Una tomografía de tórax aporta al feto solo unos 0,2 mGy.",
 "trap": "Pensar que cualquier exposición a radiación daña al feto.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 24",
   "texto": "debajo de las dosis estimadas para producir efectos nocivos en el feto"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 2",
   "texto": "Abdomen 4 Abdomen y pelvis 25"
  },
  {
   "donde": "Memorias UdeA 2025, p. 24",
   "texto": "Antes de la implantación (1 - 2 semanas luego de la fecundación) 50 - 100 Todo o nada (muerte embrionaria o no hay consecuencias) Organogénesis (2 - 8 semanas luego de la fecundación) 200 Anormalidades congénitas 200 - 250 Restricción del crecimiento Semana 8 - 15 60 - 310 Discapacidad intelectual severa 200 Microcefalia"
  },
  {
   "donde": "Memorias UdeA 2025, p. 24",
   "texto": "Tórax (rutina), tórax (angiografía para sospecha de tromboembolismo pulmonar) 0,2"
  },
  {
   "donde": "Memorias UdeA 2025, p. 24",
   "texto": "Semana 16 - 25 250 - 280 Discapacidad intelectual severa"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: a su edad se describen desde 60 mGy.",
  "No: entre las semanas 8 y 15 se describen efectos desde 60 mGy.",
  "No: se describe desde 60 mGy entre las semanas 8 y 15.",
  "No: ese efecto es de antes de la implantación y desde 50 mGy."
 ]
},
{
 "id": "gin-c162",
 "tipo": "conducta",
 "topic": "Obstetricia · Abdomen agudo en la gestante: colecistitis aguda",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Gestante de 20 semanas con dolor en hipocondrio derecho, fiebre y Murphy positivo. La ecografía muestra <span class='hy'>cálculos y pared vesicular engrosada</span>, con vía biliar normal. Es su segundo episodio. Ya recibe líquidos, analgesia y antibiótico. ¿Qué tratamiento propones?",
 "options": [
  "Colecistectomía laparoscópica temprana",
  "Colecistectomía abierta en el tercer trimestre",
  "Antibiótico y colecistectomía después del parto",
  "Colecistostomía percutánea hasta el parto"
 ],
 "correct": 0,
 "whyCorrect": "Se prefiere la colecistectomía laparoscópica temprana, porque con el manejo conservador hay más recurrencias y complicaciones. Es segura en todos los trimestres.",
 "pearl": "La progesterona reduce el vaciamiento de la vesícula y favorece los cálculos.",
 "trap": "Aplazar la cirugía hasta después del parto por el solo hecho del embarazo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 23",
   "texto": "Por otro lado, la motilidad de la vesícula biliar disminuye, con lo que aumenta el riesgo de colelitiasis y colecistitis, principalmente por el aumento de los niveles de progesterona."
  },
  {
   "donde": "Memorias UdeA 2025, p. 26",
   "texto": "Sin embargo, la evidencia actual favorece la intervención quirúrgica temprana, específicamente la colecistectomía laparoscópica, debido a los altos índices de recurrencia y complicaciones asociadas al manejo conservador (19). La colecistectomía laparoscópica es segura durante todos los trimestres del embarazo y está asociada con menor incidencia de complicaciones como sepsis, tromboembolismo venoso y obstrucción intestinal."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: evita recurrencias y complicaciones.",
  "No: retrasa el tratamiento y usa una vía menos favorable.",
  "No: deja a la paciente expuesta a nuevas crisis.",
  "No: se prefiere operar temprano por laparoscopia."
 ]
},
{
 "id": "gin-c163",
 "tipo": "conducta",
 "topic": "Obstetricia · Abdomen agudo en la gestante: cálculo ureteral con infección",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Gestante de 27 semanas con cólico renal izquierdo, <span class='hy'>T 39 °C y piuria</span>. La ecografía muestra hidronefrosis por un <span class='hy'>cálculo ureteral obstructivo</span>. Ya recibe líquidos y antibiótico IV. ¿Qué más necesita?",
 "options": [
  "Analgesia y esperar la expulsión",
  "Derivación de la vía urinaria",
  "Litotricia extracorpórea",
  "Nefrolitotomía percutánea"
 ],
 "correct": 1,
 "whyCorrect": "La infección con obstrucción urinaria exige derivar la vía urinaria. El manejo conservador se reserva para pacientes sin infección ni enfermedad grave.",
 "pearl": "La ecografía es el primer estudio; si no concluye, la resonancia puede ayudar.",
 "trap": "Confiar solo en el antibiótico con la vía urinaria obstruida.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 26",
   "texto": "la litotricia extracorpórea por ondas de choque y la nefrolitotomía percutánea están contraindicados durante el embarazo"
  },
  {
   "donde": "Memorias UdeA 2025, p. 26",
   "texto": "Se propone un manejo conservador inicialmente (hidratación, analgesia e intento de expulsión espontánea del cálculo), sobre todo para pacientes sin signos de infección o enfermedad grave (21). Cuando ya nos encontramos ante una infección urinaria asociada a la obstrucción, se requerirá una intervención derivativa (22)."
  },
  {
   "donde": "Memorias UdeA 2025, p. 26",
   "texto": "Como en los casos anteriores, la ecografía es la modalidad diagnóstica de primera línea debido a su seguridad y ausencia de radiación ionizante (20). En esos casos donde la ecografía no es concluyente, la resonancia magnética puede ser una alternativa útil."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: ese manejo conservador es para pacientes sin infección.",
  "Correcta: drena la orina infectada.",
  "No: está contraindicada en el embarazo.",
  "No: está contraindicada en el embarazo."
 ]
},
{
 "id": "gin-c164",
 "tipo": "conducta",
 "topic": "Obstetricia · Abdomen agudo en la gestante: torsión anexial",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Gestante de 9 semanas con dolor súbito e intenso en la fosa ilíaca derecha y vómito. La ecografía muestra embrión vivo intrauterino y <span class='hy'>ovario derecho de 8 cm con un quiste y flujo disminuido</span>. Está estable. ¿Qué haces?",
 "options": [
  "Analgesia y ecografía en 48 horas",
  "Laparoscopia para destorcer el anexo",
  "Punción del quiste guiada por ecografía",
  "Ooforectomía por laparotomía"
 ],
 "correct": 1,
 "whyCorrect": "La torsión se opera de urgencia para destorcer el anexo y conservar el ovario. La laparoscopia es la vía preferida.",
 "pearl": "La torsión puede ocurrir en cualquier trimestre, pero es más frecuente en el primero.",
 "trap": "Retirar el ovario de entrada en lugar de destorcerlo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 27",
   "texto": "La torsión anexial durante el embarazo es una emergencia ginecológica, dado que puede comprometer el flujo sanguíneo y llevar a la necrosis del tejido. Esta condición es relativamente rara, pero puede ocurrir en cualquier trimestre del embarazo, más frecuente en el primero (23)."
  },
  {
   "donde": "Memorias UdeA 2025, p. 27",
   "texto": "requiere intervención quirúrgica urgente para destorcer el anexo y preservar la función ovárica. La laparoscopia es el método preferido. En casos donde la necrosis ovárica ya ha ocurrido, puede ser necesario realizar una ooforectomía unilateral (24)."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: la demora lleva a necrosis.",
  "Correcta: restablece el flujo y conserva el ovario.",
  "No: no destuerce el anexo.",
  "No: primero se intenta conservar el ovario."
 ]
},
{
 "id": "gin-c165",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Anemia en el embarazo: ferritina baja con hemoglobina normal",
 "difficulty": "basica",
 "src": "udea_gin25",
 "vignette": "Gestante de 10 semanas, asintomática. Hb 12,1 g/dL, VCM 86 fL y <span class='hy'>ferritina 14 ng/mL</span>. Proteína C reactiva normal. ¿Cuál es el diagnóstico?",
 "options": [
  "Anemia ferropénica leve",
  "Hemodilución normal del embarazo",
  "Rasgo talasémico",
  "Deficiencia de hierro sin anemia"
 ],
 "correct": 3,
 "whyCorrect": "La hemoglobina es normal, pero una ferritina menor de 30 ng/mL indica que faltan reservas de hierro.",
 "pearl": "La deficiencia de hierro aparece antes que la anemia.",
 "trap": "Tranquilizarse con la hemoglobina normal y pasar por alto la ferritina.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 40",
   "texto": "La deficiencia de hierro sin anemia se define como una Hb en limites normales, con ferritina <30 ng/mL"
  },
  {
   "donde": "Memorias UdeA 2025, p. 40",
   "texto": "de tal manera que a medida que las demandas de hierro se incrementan, la DH precede a la aparición de la anemia."
  },
  {
   "donde": "Memorias UdeA 2025, p. 44",
   "texto": "El VCM con microcitosis <80 femtolitros puede estar presente en pacientes con talasemia menor, anemia de células falciformes y betatalasemia"
  },
  {
   "donde": "Memorias UdeA 2025, p. 40",
   "texto": "El CDC (por sus siglas en inglés, Centers for Disease Control and Prevention) y la ACOG (por sus siglas en inglés, The American College of Obstetricians and Gynecologists), definen la anemia como una Hb / hematocrito (Hto) <11 g/ dL / 33 % durante el primero y el tercer trimestre, y <10,5 g/dL / 32,5 % en el segundo trimestre"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: la hemoglobina no está por debajo de 11 g/dL.",
  "No: una ferritina menor de 30 ng/mL indica que falta hierro.",
  "No: se asocia a microcitosis, y aquí el VCM es de 86 fL.",
  "Correcta: hay reservas bajas con hemoglobina normal."
 ]
},
{
 "id": "gin-c166",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Anemia en el embarazo: ferritina con inflamación",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "Gestante de 22 semanas con <span class='hy'>artritis reumatoide activa</span>. Hb 9,2 g/dL, <span class='hy'>ferritina 64 ng/mL, saturación de transferrina 11 %</span> y proteína C reactiva muy alta. Vitamina B12, folato y creatinina normales. ¿Cómo está el hierro de esta paciente?",
 "options": [
  "Deficiencia absoluta de hierro",
  "Deficiencia funcional de hierro",
  "Hierro suficiente, con anemia dilucional",
  "Hierro no valorable por ahora"
 ],
 "correct": 0,
 "whyCorrect": "La ferritina sube con la inflamación. En ese contexto, un valor menor de 100 ng/mL ya indica deficiencia absoluta de hierro, y la saturación baja lo apoya.",
 "pearl": "Sin inflamación, el corte de ferritina es 30 ng/mL.",
 "trap": "Aplicar el corte de 30 ng/mL a una paciente con inflamación activa.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 42",
   "texto": "crucial para su almacenamiento), y es también un reactante de fase aguda que se puede aumentar en procesos infecciosos, inflamatorios, con enfermedades hepática y neoplásicas."
  },
  {
   "donde": "Memorias UdeA 2025, p. 43",
   "texto": "La ADH se diagnostica con una ferritina sérica <30 ug/L (<30 ng/mL) en ausencia de inflamación, y <100 ug/L en presencia de inflamación (indican una deficiencia absoluta de hierro)"
  },
  {
   "donde": "Memorias UdeA 2025, p. 43",
   "texto": "Los puntos de corte para el diagnóstico son <16 % en ausencia de inflamación y <20 % con inflamación."
  },
  {
   "donde": "Memorias UdeA 2025, p. 40",
   "texto": "La deficiencia funcional ocurre debido a la inadecuada entrega del hierro a la medula ósea a pesar de reservas suficientes (ferritina normal o elevada)"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: con inflamación, una ferritina menor de 100 ng/mL lo indica.",
  "No: esa forma cursa con reservas suficientes, y aquí la ferritina menor de 100 indica que faltan.",
  "No: la saturación menor de 20 % con inflamación indica falta de hierro.",
  "No: con inflamación hay un corte de ferritina propio, de 100 ng/mL."
 ]
},
{
 "id": "gin-c167",
 "tipo": "conducta",
 "topic": "Obstetricia · Anemia en el embarazo: tratamiento en el primer trimestre",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Gestante de <span class='hy'>9 semanas</span> con Hb 9,6 g/dL y ferritina 8 ng/mL. Asintomática, sin enfermedad intestinal ni sangrado. ¿Qué tratamiento inicias?",
 "options": [
  "Carboximaltosa férrica IV",
  "Sulfato ferroso oral",
  "Eritropoyetina y hierro IV",
  "Transfusión de glóbulos rojos"
 ],
 "correct": 1,
 "whyCorrect": "El hierro oral es la primera línea en la anemia leve a moderada y la única vía aprobada en el primer trimestre.",
 "pearl": "Darlo una vez al día o en días alternos mejora la absorción: las dosis altas o repetidas elevan la hepcidina.",
 "trap": "Usar hierro IV en el primer trimestre para acelerar la respuesta.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 44",
   "texto": "El hierro oral representa la única opción aprobada para la suplementación durante el primer trimestre del embarazo. La administración de hierro intravenoso sigue estando restringida al segundo y tercer trimestre debido a la falta de datos de seguridad en el embarazo temprano."
  },
  {
   "donde": "Memorias UdeA 2025, p. 44",
   "texto": "El hierro oral es el estándar de referencia para el tratamiento de la ADH leve a moderada."
  },
  {
   "donde": "Memorias UdeA 2025, p. 44",
   "texto": "Las dosis más altas, ya sea en términos de dosis individual o frecuencia, tienden a elevar los niveles circulantes de hepcidina que disminuye después de 48 horas, para reducir así la fracción de hierro absorbida en el duodeno y el yeyuno proximal al día siguiente. Esto ha llevado al respaldo de la dosificación de día alterno, de tal manera que el hierro se absorba más eficientemente. Por lo tanto, para maximizar la absorción del hierro y reducir los efectos secundarios, se recomienda administrarlo cada dos días"
  },
  {
   "donde": "Memorias UdeA 2025, p. 41",
   "texto": "Limitar el uso de las transfusiones de glóbulos rojos"
  },
  {
   "donde": "Memorias UdeA 2025, p. 44",
   "texto": "La eficacia del hierro oral aumenta cuando se toma por la mañana después de un ayuno nocturno, con una dosis única diaria, o cada dos días"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: el hierro IV se restringe al segundo y tercer trimestre.",
  "Correcta: es eficaz y adecuado para esta edad gestacional.",
  "No: el hierro IV no se usa en el primer trimestre.",
  "No: está asintomática y las transfusiones se limitan."
 ]
},
{
 "id": "gin-c168",
 "tipo": "conducta",
 "topic": "Obstetricia · Anemia en el embarazo: falta de respuesta al hierro oral",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Gestante de <span class='hy'>34 semanas</span> con anemia ferropénica. Ha tomado bien el hierro oral durante 4 semanas, pero la <span class='hy'>Hb pasó de 8,3 a 8,5 g/dL</span>. Ferritina 9 ng/mL, B12 y folato normales. Está estable y sin sangrado. ¿Qué haces?",
 "options": [
  "Duplicar la dosis de hierro oral",
  "Cambiar a otra sal de hierro oral",
  "Dar hierro IV",
  "Transfundir 2 unidades de glóbulos rojos"
 ],
 "correct": 2,
 "whyCorrect": "La falta de respuesta al hierro oral y el embarazo avanzado son indicaciones de hierro IV, que recupera más rápido la hemoglobina y las reservas.",
 "pearl": "Se considera falta de respuesta un aumento menor de 10 g/L en 14 días.",
 "trap": "Insistir con hierro oral cuando el parto está cerca.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 44",
   "texto": "Las dosis más altas, ya sea en términos de dosis individual o frecuencia, tienden a elevar los niveles circulantes de hepcidina que disminuye después de 48 horas, para reducir así la fracción de hierro absorbida en el duodeno"
  },
  {
   "donde": "Memorias UdeA 2025, p. 45",
   "texto": "incluida la recuperación rápida de la Hb y las reservas de hierro en la medula ósea, además de ser un complemento o una alternativa a la terapia con hierro oral y la transfusión de sangre alogénica"
  },
  {
   "donde": "Memorias UdeA 2025, p. 45",
   "texto": "Las indicaciones para la terapia con hierro intravenoso incluyen: gestación >14 semanas, la ADH grave (Hb <7 g/ dL), intolerancia o falta de respuesta al hierro vía oral (niveles de Hb que aumentan a menos de 10 g/L en 14 días), la necesidad clínica de un tratamiento rápido y eficiente de la anemia (por ejemplo, embarazo avanzado: segundo y tercer trimestres), situaciones de malabsorción, o el uso simultáneo de proteínas estimulantes de la eritropoyesis (por ejemplo, eritropoyetina humana recombinante)."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: más dosis eleva la hepcidina y no mejora la absorción.",
  "No: retrasa la corrección a pocas semanas del parto.",
  "Correcta: es la opción rápida y eficaz.",
  "No: está estable y el hierro IV es una alternativa a la transfusión."
 ]
},
{
 "id": "gin-c169",
 "tipo": "datos",
 "topic": "Obstetricia · Anemia en el embarazo: cálculo del déficit de hierro",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "Gestante de 28 semanas con anemia ferropénica e intolerancia al hierro oral. <span class='hy'>Peso ideal pregestacional 60 kg, Hb 8 g/dL y Hb objetivo 11 g/dL</span>. Para las reservas usarás 500 mg. Según la fórmula de Ganzoni, ¿cuál es el déficit total?",
 "options": [
  "432 mg",
  "680 mg",
  "932 mg",
  "1432 mg"
 ],
 "correct": 2,
 "whyCorrect": "Déficit = peso × (Hb objetivo − Hb real) × 2,4 + reservas. Con 60 kg, de 8 a 11 g/dL y 500 mg de reservas, da 932 mg.",
 "pearl": "La carboximaltosa férrica no debe pasar de 20 mg/kg ni de 1.000 mg por infusión.",
 "trap": "Olvidar sumar el hierro de las reservas.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 47",
   "texto": "La dosis más alta se determina por el peso de la paciente en 20 mg/kg, y no debe ser mayor. Adicionalmente cada dosis no debe exceder 1,000 mg"
  },
  {
   "donde": "Memorias UdeA 2025, p. 46",
   "texto": "Las prácticas actuales utilizan la fórmula de Ganzoni: Déficit de hierro (mg) = peso corporal * (kg) x (Hb objetivo – Hb real en g/dL) x 2,4 + hierro reservas (500 a 1.000 mg ó 10-15 mg/kg). *Peso ideal pregestacional"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: falta sumar las reservas.",
  "No: omite el factor 2,4.",
  "Correcta: suma el déficit de hemoglobina y las reservas.",
  "No: suma 1.000 mg de reservas en vez de 500."
 ]
},
{
 "id": "gin-c170",
 "tipo": "conducta",
 "topic": "Obstetricia · Anemia en el embarazo: duración del hierro oral",
 "difficulty": "basica",
 "src": "udea_gin25",
 "vignette": "Mujer tratada con hierro oral por anemia ferropénica del embarazo. Tuvo su parto hace 2 meses. En el control, la <span class='hy'>Hb ya es normal</span>, pero la ferritina es de 18 ng/mL. Tolera bien el tratamiento y pregunta si ya puede suspenderlo. ¿Qué le indicas?",
 "options": [
  "Suspenderlo y reiniciar si baja la Hb",
  "Suspenderlo y seguir solo con la dieta",
  "Mantenerlo y controlar la ferritina",
  "Cambiarlo por hierro intravenoso"
 ],
 "correct": 2,
 "whyCorrect": "Al normalizarse la hemoglobina, el hierro oral se mantiene hasta llenar las reservas: con ferritina de 18 ng/mL todavía falta.",
 "pearl": "La meta aproximada es una ferritina de 50 ng/mL y una saturación de transferrina de 30 %.",
 "trap": "Suspender el hierro apenas se corrige la hemoglobina.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 45",
   "texto": "Después de la normalización de los niveles de Hb, el hierro oral debe continuarse"
  },
  {
   "donde": "Memorias UdeA 2025, p. 45",
   "texto": "hasta que se alcance un nivel objetivo de ferritina de aproximadamente 50 μg/L y una saturación de transferrina de al menos 30 %"
  },
  {
   "donde": "Memorias UdeA 2025, p. 45",
   "texto": "Las indicaciones para la terapia con hierro intravenoso incluyen: gestación >14 semanas, la ADH grave (Hb <7 g/ dL), intolerancia o falta de respuesta al hierro vía oral"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: la hemoglobina normal no indica que las reservas estén llenas.",
  "No: las reservas siguen bajas y el tratamiento no ha terminado.",
  "Correcta: además de corregir la anemia hay que llenar las reservas.",
  "No: tolera el hierro oral y ya no tiene anemia."
 ]
},
{
 "id": "gin-c171",
 "tipo": "conducta",
 "topic": "Obstetricia · Hemorragia del primer trimestre: embarazo de localización desconocida",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer con 5 semanas de amenorrea y sangrado escaso. Está estable y sin dolor. <span class='hy'>β-hCG 940 mUI/mL</span>. La ecografía transvaginal no muestra embarazo dentro ni fuera del útero, ni líquido libre. ¿Qué haces?",
 "options": [
  "Metotrexato IM en dosis única",
  "Repetir la β-hCG en 48 horas",
  "Misoprostol vaginal",
  "Repetir la β-hCG en 2 semanas"
 ],
 "correct": 1,
 "whyCorrect": "Es un embarazo de localización desconocida. Con una β-hCG por debajo de la zona discriminatoria, el útero vacío no descarta un embarazo viable. Se repite la hormona a las 48 horas.",
 "pearl": "La zona discriminatoria está entre 1.500 y 3.500 mUI/mL.",
 "trap": "Tratar como ectópico sin haber descartado un embarazo intrauterino temprano.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 55",
   "texto": "Es necesario medir los niveles de β-hCG al inicio y a las 48 horas"
  },
  {
   "donde": "Memorias UdeA 2025, p. 55",
   "texto": "Se deben considerar tres diagnósticos: embarazo ectópico, embarazo viable o pérdida gestacional."
  },
  {
   "donde": "Memorias UdeA 2025, p. 54",
   "texto": "El rango discriminatorio (posibilidad de ver el saco gestacional usando la ecografía con un nivel determinado de la hormona) se encuentra entre 1.500 – 3.500 mUI/mL"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 3: contraindicación absoluta del metotrexato, p. 56",
   "texto": "Embarazo intrauterino"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: podría dañar un embarazo viable.",
  "Correcta: la tendencia orienta el diagnóstico.",
  "No: no se ha demostrado que el embarazo sea inviable.",
  "No: el control se hace a las 48 horas."
 ]
},
{
 "id": "gin-c172",
 "tipo": "datos",
 "topic": "Obstetricia · Hemorragia del primer trimestre: ascenso lento de la β-hCG",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer con 6 semanas de amenorrea, estable, con dolor pélvico leve. La β-hCG pasó de <span class='hy'>1.100 a 1.310 mUI/mL en 48 horas</span>. En la ecografía transvaginal todavía no se ve saco gestacional. ¿Qué indica este cambio?",
 "options": [
  "Ascenso esperado en un embarazo viable",
  "Ascenso bajo, que confirma un ectópico",
  "Ascenso bajo, sin precisar dónde está",
  "Ascenso propio de enfermedad trofoblástica"
 ],
 "correct": 2,
 "whyCorrect": "Con un valor inicial menor de 1.500 se espera un ascenso de al menos 49 % en 48 horas. Pasar de 1.100 a 1.310 no llega a eso, lo que sugiere ectópico o pérdida, sin decir dónde está el embarazo.",
 "pearl": "El ascenso mínimo esperado baja a medida que el valor inicial es más alto.",
 "trap": "Tomar la curva de β-hCG como prueba de la localización.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 54",
   "texto": "Un aumento menor al esperado de la β-hCG sugiere embarazo ectópico o pérdida gestacional, aunque no indica la localización"
  },
  {
   "donde": "Memorias UdeA 2025, p. 54",
   "texto": "En pacientes con niveles iniciales de β-hCG <1.500 mUI/mL, se espera un aumento de 49 % en 48 horas; para niveles entre 1.500 – 3.000 mUI/ mL de 40 %; y para niveles >3.000 mUI/mL de 33 %"
  },
  {
   "donde": "Memorias UdeA 2025, p. 60",
   "texto": "El diagnóstico se basa en ecografía, mostrando una masa heterogénea con un patrón característico de \"tormenta de nieve\", y niveles elevados de β-hCG."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: el ascenso es menor del esperado.",
  "No: la curva no demuestra la localización.",
  "Correcta: no alcanza lo esperado y hay que seguir el estudio.",
  "No: se diagnostica con ecografía y niveles elevados de β-hCG."
 ]
},
{
 "id": "gin-c173",
 "tipo": "conducta",
 "topic": "Obstetricia · Hemorragia del primer trimestre: saco gestacional sin embrión",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer con 6 semanas de amenorrea y manchado escaso. La ecografía transvaginal muestra un <span class='hy'>saco intrauterino de 17 mm sin vesícula vitelina ni embrión</span>. Es su primera ecografía. Está estable. ¿Qué conducta tomas?",
 "options": [
  "Repetir la ecografía en 2 semanas",
  "Aspiración manual endouterina",
  "Mifepristona y misoprostol",
  "Repetir la β-hCG en 48 horas"
 ],
 "correct": 0,
 "whyCorrect": "Un saco menor de 25 mm sin embrión no confirma la pérdida: es un embarazo de viabilidad incierta. Se confirma si dos semanas después sigue sin haber embrión con actividad cardíaca.",
 "pearl": "Con vesícula vitelina en la primera ecografía, el plazo es de 11 días.",
 "trap": "Diagnosticar embarazo anembrionado con un saco de menos de 25 mm.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, tabla 2, p. 54",
   "texto": "Diámetro medio de saco gestacional 25 mm sin presencia de embrión Ausencia de embrión con actividad cardiaca después de 2 semanas de haber realizado ecografía que evidenció saco gestacional sin vesicula vitelina (saco de yolk) Ausencia de embrión con actividad cardiaca después de 11 días de haber realizado ecografía que evidenció saco gestacional con vesicula vitelina (saco de yolk)"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 2, p. 53",
   "texto": "Embarazo intrauterino de viabilidad incierta Saco gestacional presente, sin presencia de embrión con actividad cardiaca y sin cumplimiento de criterios para pérdida gestacional."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: todavía no hay criterios de pérdida.",
  "No: podría interrumpir un embarazo viable.",
  "No: podría interrumpir un embarazo viable.",
  "No: con un saco dentro del útero, la viabilidad se define por ecografía."
 ]
},
{
 "id": "gin-c174",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Hemorragia del primer trimestre: embrión sin actividad cardíaca",
 "difficulty": "basica",
 "src": "udea_gin25",
 "vignette": "Mujer con 9 semanas de amenorrea y sangrado escaso. Cérvix cerrado. La ecografía transvaginal muestra un <span class='hy'>embrión de 11 mm sin actividad cardíaca</span>. ¿Cuál es el diagnóstico?",
 "options": [
  "Amenaza de aborto",
  "Viabilidad incierta",
  "Muerte embrionaria",
  "Aborto incompleto"
 ],
 "correct": 2,
 "whyCorrect": "Un embrión de 7 mm o más sin actividad cardíaca cumple el criterio de pérdida gestacional.",
 "pearl": "En la amenaza de aborto hay actividad cardíaca y el cérvix está cerrado.",
 "trap": "Aplazar el diagnóstico cuando ya se cumple el criterio ecográfico.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, tabla 2",
   "texto": "Longitud cráneo caudal 7 mm sin actividad cardiaca"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 2, p. 53",
   "texto": "Amenaza de aborto Sangrado antes de las 20 semanas de embarazo en presencia de embrión / feto con actividad cardiaca presente y sin cambios cervicales."
  },
  {
   "donde": "Memorias UdeA 2025, tabla 2, p. 53",
   "texto": "Muerte embrionaria Embrión con LCC* 7 mm sin actividad cardiaca presente Aborto incompleto Expulsión parcial del producto de la concepción."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: exige actividad cardíaca presente.",
  "No: el tamaño del embrión ya define el diagnóstico.",
  "Correcta: supera el corte de 7 mm.",
  "No: no ha expulsado tejido."
 ]
},
{
 "id": "gin-c175",
 "tipo": "conducta",
 "topic": "Obstetricia · Hemorragia del primer trimestre: amenaza de aborto",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Primigestante de 8 semanas con sangrado escaso. Embrión con <span class='hy'>actividad cardíaca y pequeño hematoma subcoriónico</span>. Cérvix cerrado, grupo O positivo, sin pérdidas previas. ¿Qué recomiendas?",
 "options": [
  "Progesterona vaginal hasta la semana 16",
  "Reposo absoluto en cama por 2 semanas",
  "Ácido tranexámico y reposo en casa",
  "Manejo expectante y signos de alarma"
 ],
 "correct": 3,
 "whyCorrect": "La amenaza de aborto se maneja de forma expectante. La progesterona no mostró diferencias significativas frente al placebo, y el reposo absoluto no ha demostrado beneficio.",
 "pearl": "El hematoma subcoriónico con sangrado activo aumenta el riesgo de pérdida.",
 "trap": "Ordenar reposo absoluto: no ayuda y puede afectar el ánimo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 59",
   "texto": "La tasa de pérdida gestacional tras detectar un feto vivo por ecografía es del 11 %, el riesgo se aumenta cuando se observa un hematoma subcoriónico y sangrado vaginal activo."
  },
  {
   "donde": "Memorias UdeA 2025, p. 59",
   "texto": "El manejo es expectante; la progesterona no muestra diferencias significativas frente al placebo, y el reposo absoluto carece de evidencia de efectividad y puede tener efectos psicológicos negativos"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: no mostró beneficio frente al placebo en este contexto.",
  "No: carece de evidencia de efectividad.",
  "No: no es el manejo recomendado.",
  "Correcta: es la conducta indicada."
 ]
},
{
 "id": "gin-c176",
 "tipo": "conducta",
 "topic": "Obstetricia · Pérdida temprana: manejo médico",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 31 años con <span class='hy'>muerte embrionaria a las 9 semanas</span>. Está estable, elige el manejo médico y el hospital tiene mifepristona. ¿Qué esquema indicas?",
 "options": [
  "Mifepristona 200 mg y misoprostol 400 µg",
  "Mifepristona 200 mg y misoprostol 800 µg",
  "Mifepristona 600 mg y misoprostol 400 µg",
  "Mifepristona 600 mg y misoprostol 800 µg"
 ],
 "correct": 1,
 "whyCorrect": "Para el manejo médico se recomienda mifepristona 200 mg por vía oral, seguida de misoprostol 800 µg. Sin mifepristona se usa misoprostol 800 µg.",
 "pearl": "Si se opta por cirugía, la aspiración manual endouterina se prefiere al legrado.",
 "trap": "Subir la dosis de mifepristona o bajar la de misoprostol.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 59",
   "texto": "Para el manejo médico, la Organización Mundial de la Salud (OMS) recomienda mifepristona 200 mg por via oral, seguida de misoprostol 800 ug por vía oral, sublingual o vaginal. Como alternativa, sugiere el uso exclusivo de misoprostol 800 ug por cualquiera de estas vías, con dosis repetidas si es necesario hasta lograr la expulsión completa. En casos de aborto incompleto, la OMS recomienda misoprostol 600 ug por via oral o sublingual, aunque el manejo expectante puede ser igualmente efectivo (15)."
  },
  {
   "donde": "Memorias UdeA 2025, p. 59",
   "texto": "Para el manejo quirúrgico, la aspiración manual endouterina (AMEU) es preferida sobre el curetaje por causar menos dolor, menor sangrado y ser más breve (1)."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: se recomiendan 800 µg de misoprostol.",
  "Correcta: es el esquema que recomienda la OMS.",
  "No: se recomiendan 200 mg de mifepristona y 800 µg de misoprostol.",
  "No: se recomiendan 200 mg de mifepristona."
 ]
},
{
 "id": "gin-c177",
 "tipo": "conducta",
 "topic": "Obstetricia · Embarazo ectópico: control tras el metotrexato",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer con embarazo tubárico tratada con <span class='hy'>metotrexato en dosis única</span>. La β-hCG fue de 2.650 mUI/mL el día 4 y de <span class='hy'>2.480 mUI/mL el día 7</span>. Está estable, con dolor leve y sin líquido libre. ¿Qué haces?",
 "options": [
  "Control semanal de la β-hCG",
  "Segunda dosis de metotrexato",
  "Ácido folínico y alta",
  "Salpingectomía laparoscópica"
 ],
 "correct": 1,
 "whyCorrect": "Entre los días 4 y 7 la β-hCG debe bajar más de 15 %. De 2.650 a 2.480 el descenso no alcanza, así que se aplica una segunda dosis.",
 "pearl": "Si después de 2 dosis no baja más de 15 %, es una falla del tratamiento.",
 "trap": "Pasar a cirugía con el primer descenso insuficiente en una paciente estable.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, tabla 4",
   "texto": "Descenso <15 % aplicar segunda dosis MTX. β-hCG control"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 4, p. 58",
   "texto": "Día 7 β-hCG control -Descenso >15 % continuar medición semanal."
  },
  {
   "donde": "Memorias UdeA 2025, tabla 4, p. 58",
   "texto": "Falla terapéutica - Signos o síntomas de rotura. - No descenso >15 % de β-hCG después de 2 dosis."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: solo si el descenso supera 15 %.",
  "Correcta: el descenso fue insuficiente y está estable.",
  "No: el descenso insuficiente pide otra dosis de metotrexato.",
  "No: aún no hay falla ni signos de rotura."
 ]
},
{
 "id": "gin-c178",
 "tipo": "conducta",
 "topic": "Obstetricia · Embarazo ectópico: actividad cardíaca en la trompa",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 30 años, estable, con dolor pélvico leve. La ecografía muestra un embarazo tubárico de <span class='hy'>4,6 cm con actividad cardíaca</span>. β-hCG 9.800 mUI/mL. Hemograma, función renal y hepática normales. ¿Qué tratamiento prefieres?",
 "options": [
  "Laparoscopia",
  "Metotrexato en dosis única",
  "Manejo expectante",
  "Laparotomía"
 ],
 "correct": 0,
 "whyCorrect": "La actividad cardíaca, una masa mayor de 4 cm y una β-hCG mayor de 5.000 son contraindicaciones relativas del metotrexato. Con las tres presentes se prefiere la cirugía, por laparoscopia si está estable.",
 "pearl": "La salpingostomía conserva la trompa, pero puede dejar trofoblasto residual.",
 "trap": "Dar metotrexato solo porque la paciente está estable.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 56",
   "texto": "La laparoscopia es la aproximación quirúrgica preferida en pacientes estables hemodinámicamente"
  },
  {
   "donde": "Memorias UdeA 2025, p. 59",
   "texto": "El manejo expectante se considera en pacientes con niveles de β-hCG <1.000 mUI/mL y en descenso, masa anexial menor a 3 cm o no detectada, asintomáticas, sin actividad cardiaca fetal, sin rotura tubárica, y con acceso adecuado al seguimiento y cuidado médicos (1)."
  },
  {
   "donde": "Memorias UdeA 2025, p. 55",
   "texto": "La salpingostomía antimesial es la opción preferida para las pacientes que deseen preservar la fertilidad, con advertencia de que esta intervención puede llevar a una evacuación"
  },
  {
   "donde": "Memorias UdeA 2025, p. 56",
   "texto": "incompleta del producto de la concepción con persistencia del trofoblasto y recurrencia de los síntomas."
  },
  {
   "donde": "Memorias UdeA 2025, tabla 3: contraindicaciones relativas del metotrexato, p. 56",
   "texto": "Actividad cardiaca presente"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 3: contraindicaciones relativas del metotrexato, p. 56",
   "texto": "β-hCG inicial >5.000 mUI/mL"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 3: contraindicaciones relativas del metotrexato, p. 56",
   "texto": "Tamaño del embarazo >4 cm en imagen ecográﬁca"
  },
  {
   "donde": "Memorias UdeA 2025, p. 55",
   "texto": "Las cirugías como salpingectomía o salpingostomía (tratamiento para los ectópicos ubicados en la trompa de Falopio), se realizan en pacientes inestables o con contraindicaciones o fallas del tratamiento médico."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: está estable y el metotrexato tiene tres contraindicaciones relativas.",
  "No: tiene tres contraindicaciones relativas.",
  "No: la β-hCG es alta y hay actividad cardíaca.",
  "No: está estable y puede operarse por laparoscopia."
 ]
},
{
 "id": "gin-c179",
 "tipo": "conducta",
 "topic": "Obstetricia · Embarazo ectópico: candidata a manejo expectante",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer asintomática y estable con masa anexial de 1,8 cm, sin actividad cardíaca ni líquido libre. La β-hCG <span class='hy'>bajó de 720 a 510 mUI/mL en 48 horas</span>. Vive cerca del hospital y puede asistir a controles. ¿Qué conducta tomas?",
 "options": [
  "Metotrexato en dosis única",
  "Salpingostomía laparoscópica",
  "Una β-hCG de control en 4 semanas",
  "Vigilancia con β-hCG seriada"
 ],
 "correct": 3,
 "whyCorrect": "Cumple los criterios de manejo expectante: asintomática, β-hCG menor de 1.000 y en descenso, masa menor de 3 cm, sin actividad cardíaca y con acceso a control.",
 "pearl": "Este manejo exige acceso al seguimiento y al cuidado médico.",
 "trap": "Tratar todo embarazo ectópico con metotrexato o cirugía.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 59",
   "texto": "El manejo expectante se considera en pacientes con niveles de β-hCG <1.000 mUI/mL y en descenso, masa anexial menor a 3 cm o no detectada, asintomáticas, sin actividad cardiaca fetal, sin rotura tubárica, y con acceso adecuado al seguimiento y cuidado médicos (1)."
  },
  {
   "donde": "Memorias UdeA 2025, p. 55",
   "texto": "Las cirugías como salpingectomía o salpingostomía (tratamiento para los ectópicos ubicados en la trompa de Falopio), se realizan en pacientes inestables o con contraindicaciones o fallas del tratamiento médico."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: cumple los criterios para no tratar.",
  "No: no hay rotura ni progresión.",
  "No: un solo control tardío no vigila el descenso.",
  "Correcta: cumple los criterios y puede asistir a controles."
 ]
},
{
 "id": "gin-c180",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Colestasis del embarazo: diagnóstico clínico",
 "difficulty": "basica",
 "src": "udea_gin24",
 "vignette": "Gestante de 31 semanas con <span class='hy'>prurito en palmas y plantas</span> que empeora de noche y no la deja dormir. Solo tiene marcas de rascado, sin otras lesiones en la piel. PA 112/70 mmHg. ALT 96 U/L, plaquetas normales. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Erupción polimorfa del embarazo",
  "Penfigoide gestacional",
  "Hepatitis por herpes",
  "Colestasis intrahepática gestacional"
 ],
 "correct": 3,
 "whyCorrect": "El prurito nocturno que empieza en palmas y plantas, sin brote, orienta a colestasis intrahepática. Se confirma con ácidos biliares elevados.",
 "pearl": "Las transaminasas pueden subir, pero no son necesarias para el diagnóstico.",
 "trap": "Confundir las marcas de rascado con una dermatosis primaria.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "una de las características más relevantes es que es un prurito sin exantema, aunque pueden presentarse escoriaciones por rascado"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "este comienza en las plantas y palmas"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "su elevación no es necesaria para el diagnóstico"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "Una concentración elevada de ácidos biliares de 19 micromol/L o más durante el embarazo"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 10",
   "texto": "Se presenta con fiebre, aparición de vesículas características, dolor abdominal"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "Son pápulas, en ocasiones vesículas o lesiones en diana, muy pruriginosas, localizadas especialmente sobre las estrías"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "Inicia con un prurito muy intenso asociado a placas urticariformes o ampollosas tensas"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: produce pápulas, sobre todo encima de las estrías.",
  "No: produce placas y ampollas tensas.",
  "No: cursa con fiebre, vesículas y dolor abdominal.",
  "Correcta: hay prurito palmoplantar sin brote."
 ]
},
{
 "id": "gin-c181",
 "tipo": "conducta",
 "topic": "Obstetricia · Colestasis del embarazo: examen que confirma",
 "difficulty": "residencia",
 "src": "udea_gin24",
 "vignette": "Gestante de 33 semanas con prurito intenso en palmas y plantas, sin brote. ALT, bilirrubina y ecografía hepatobiliar son <span class='hy'>normales</span>. No toma medicamentos. ¿Qué examen pides para confirmar la sospecha?",
 "options": [
  "Ácidos biliares totales",
  "Transaminasas en dos semanas",
  "Biopsia de piel",
  "Serología para hepatitis C"
 ],
 "correct": 0,
 "whyCorrect": "El diagnóstico se apoya en los ácidos biliares totales. Unas transaminasas normales no lo descartan.",
 "pearl": "Un valor de 19 micromol/L o más apoya el diagnóstico.",
 "trap": "Descartar colestasis porque la ALT es normal.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "El aumento en los niveles de transaminasas se puede observar en la CIG, sin embargo, su elevación no es necesaria para el diagnóstico"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "Una concentración elevada de ácidos biliares de 19 micromol/L o más durante el embarazo"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "La histopatología de la piel es inespecífica"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "Es importante tener en cuenta que la CIG es un diagnóstico de exclusión"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: son la prueba que apoya el diagnóstico.",
  "No: unas transaminasas normales no descartan la colestasis.",
  "No: la histología es inespecífica en esta enfermedad.",
  "No: ayuda a excluir otras causas, pero no confirma la colestasis."
 ]
},
{
 "id": "gin-c182",
 "tipo": "conducta",
 "topic": "Obstetricia · Colestasis del embarazo: parto con ácidos biliares muy altos",
 "difficulty": "dificil",
 "src": "udea_gin24",
 "vignette": "Gestante de 34 semanas con colestasis intrahepática. <span class='hy'>Ácidos biliares 128 µmol/L</span>. El prurito mejoró con ácido ursodesoxicólico, la función hepática está estable y el monitoreo fetal es normal. No tiene antecedente de muerte fetal. ¿Cuándo programas el parto?",
 "options": [
  "Ahora, a las 34 semanas",
  "A las 36 semanas",
  "A las 38 semanas",
  "A las 39 semanas"
 ],
 "correct": 1,
 "whyCorrect": "Con ácidos biliares de 100 µmol/L o más, el parto se programa a las 36 semanas, porque alrededor de esa edad el riesgo de muerte fetal aumenta de forma importante.",
 "pearl": "Con 100 o más, antes de las 36 semanas solo se considera con prurito intratable, muerte fetal previa por colestasis o enfermedad hepática que empeora.",
 "trap": "Confiar en el monitoreo normal: la muerte fetal suele ser súbita.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "Se recomienda la finalización de la gestación a las 36 semanas si los niveles totales de ácidos biliares son de 100"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "Se puede considerar la finalización de la gestación entre las semanas 34 y 36 en mujeres que presenten niveles de ácidos biliares totales de 100 mmol/L asociado a prurito materno insoportable e incesante que no mejora con farmacoterapia, antecedentes de muerte fetal antes de las 36 semanas de gestación debido a CIG con CIG recurrente en el embarazo actual y/o enfermedad hepática preexistente o aguda con evidencia clínica o de laboratorio de empeoramiento de la función hepática"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "ya que se cree que el mecanismo de la muerte fetal es un evento repentino y no un proceso vascular placentario crónico"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no tiene criterios para adelantarlo tanto.",
  "Correcta: es la edad indicada para ese valor.",
  "No: prolonga el riesgo de muerte fetal.",
  "No: prolonga el riesgo de muerte fetal."
 ]
},
{
 "id": "gin-c183",
 "tipo": "conducta",
 "topic": "Obstetricia · Colestasis del embarazo: sospecha sin confirmación",
 "difficulty": "avanzada",
 "src": "udea_gin24",
 "vignette": "Gestante de 35 semanas con prurito palmoplantar y ALT normal. Los <span class='hy'>ácidos biliares están pendientes</span>. El prurito cede en parte con emolientes y el bienestar fetal es normal. ¿Qué haces?",
 "options": [
  "Inducir el parto a las 36 semanas",
  "Esperar nuevas transaminasas y fijar la fecha",
  "Esperar el resultado antes de fijar la fecha",
  "Dar corticosteroide e inducir en 48 horas"
 ],
 "correct": 2,
 "whyCorrect": "Si el diagnóstico es solo clínico, no se termina el embarazo antes de las 37 semanas. La fecha depende del valor de los ácidos biliares.",
 "pearl": "El resultado puede tardar de 4 a 14 días: hay que pedirlo temprano.",
 "trap": "Causar un parto prematuro por una sospecha sin confirmar.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "su elevación no es necesaria para el diagnóstico"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "los resultados suelen estar disponibles en un plazo de 4 a 14 días"
  },
  {
   "donde": "Memorias UdeA 2024, texto completo",
   "texto": "No se recomienda la terminación del embarazo antes de las 37 semanas de gestación en pacientes con diagnóstico clínico de CIG sin confirmación por laboratorio de niveles elevados de ácidos biliares"
  },
  {
   "donde": "Memorias UdeA 2024, texto completo",
   "texto": "Se recomienda la finalización de la gestación a las 36 semanas si los niveles totales de ácidos biliares son de 100"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: añade prematuridad sin un diagnóstico confirmado.",
  "No: la fecha depende de los ácidos biliares, no de las transaminasas.",
  "Correcta: el nivel define el momento del parto.",
  "No: no hay indicación de parto inmediato."
 ]
},
{
 "id": "gin-c184",
 "tipo": "datos",
 "topic": "Obstetricia · Colestasis del embarazo: qué ofrece el ácido ursodesoxicólico",
 "difficulty": "residencia",
 "src": "udea_gin24",
 "vignette": "Le formulas ácido ursodesoxicólico a una gestante de 32 semanas con colestasis y <span class='hy'>ácidos biliares de 46 µmol/L</span>. Ella pregunta qué puede esperar del tratamiento. ¿Qué le respondes?",
 "options": [
  "Una leve reducción del riesgo de muerte fetal",
  "Un leve descenso de sus ácidos biliares",
  "Algo menos de complicaciones perinatales",
  "Una leve disminución del prurito"
 ],
 "correct": 3,
 "whyCorrect": "Puede aliviar un poco el prurito. En los ensayos no redujo los desenlaces perinatales adversos frente al placebo.",
 "pearl": "La dosis es de 10 a 15 mg/kg al día, que se puede repartir en 2 o 3 tomas.",
 "trap": "Aplazar el parto indicado porque la paciente ya recibe tratamiento.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "Puede que el ácido ursodesoxicólico genere una leve disminución del prurito"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "no existe evidencia que respalde el uso rutinario de tratamientos médicos para mejorar los niveles elevados de ácidos biliares maternos"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "10-15 mg/kg día, se puede dividir en 2 o 3 dosis diarias"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "La evidencia de ensayos controlados aleatorizados indica que no se observa reducción en resultados perinatales adversos en mujeres que reciben prescripción de ácido ursodesoxicólico (AUDC) en comparación con aquellas que reciben placebo"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no se ha demostrado ese efecto.",
  "No: no hay evidencia de que el tratamiento mejore esos niveles.",
  "No: no se observa reducción de los desenlaces perinatales adversos.",
  "Correcta: su objetivo es el síntoma materno."
 ]
},
{
 "id": "gin-c185",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Dermatosis del embarazo: brote sobre las estrías",
 "difficulty": "basica",
 "src": "udea_gin24",
 "vignette": "Primigestante de 37 semanas con brote muy pruriginoso. Tiene <span class='hy'>pápulas y placas urticariformes sobre las estrías del abdomen</span>, que respetan el ombligo. No hay ampollas. ALT y ácidos biliares normales. ¿Cuál es el diagnóstico?",
 "options": [
  "Erupción polimorfa del embarazo",
  "Penfigoide gestacional",
  "Colestasis intrahepática",
  "Impétigo herpetiforme"
 ],
 "correct": 0,
 "whyCorrect": "Las pápulas pruriginosas sobre las estrías, en una primigestante del último trimestre, son típicas de la erupción polimorfa. No afecta el pronóstico materno ni fetal.",
 "pearl": "Se trata con corticosteroide tópico, emolientes y antihistamínico.",
 "trap": "Alarmarse por el bienestar fetal o adelantar el parto.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "Son pápulas, en ocasiones vesículas o lesiones en diana, muy pruriginosas, localizadas especialmente sobre las estrías"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "No hay afectación del pronóstico de la madre o el feto"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "El tratamiento es sintomático, con corticosteroides tópicos, emolientes y antihistamínicos"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 15",
   "texto": "prurito sin lesiones dermatológicas asociadas"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "Afecta a primigestantes en el último trimestre de la gestación"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "que inicia en la zona periumbilical y posteriormente se extiende a todo el cuerpo"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "placas urticariformes o ampollosas tensas"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "placas eritematosas con borde pustuloso localizadas especialmente en zonas flexoras"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: coincide la distribución y el momento.",
  "No: suele empezar alrededor del ombligo y forma ampollas.",
  "No: no produce lesiones primarias en la piel.",
  "No: forma placas con borde pustuloso en los pliegues."
 ]
},
{
 "id": "gin-c186",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Dermatosis del embarazo: ampollas periumbilicales",
 "difficulty": "residencia",
 "src": "udea_gin24",
 "vignette": "Gestante de 28 semanas con <span class='hy'>placas urticariformes y ampollas tensas que empezaron alrededor del ombligo</span>. La cara está respetada. La inmunofluorescencia directa muestra depósito lineal de C3 en la membrana basal. ¿Cuál es el diagnóstico?",
 "options": [
  "Erupción polimorfa del embarazo",
  "Erupción atópica del embarazo",
  "Penfigoide gestacional",
  "Impétigo herpetiforme"
 ],
 "correct": 2,
 "whyCorrect": "Es una enfermedad ampollosa autoinmune. El inicio periumbilical y el depósito de C3 en la membrana basal la identifican.",
 "pearl": "Se asocia a enfermedad de Graves y reaparece en casi todos los embarazos siguientes.",
 "trap": "Llamarla erupción polimorfa sin pedir inmunofluorescencia cuando hay ampollas.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "que inicia en la zona periumbilical y posteriormente se extiende a todo el cuerpo, casi nunca afecta la cara"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "depósitos de C3 solos o en compañía de IgG en la zona de la membrana basal"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "recurre en el 95% de los embarazos siguientes"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "Hay una asociación clara con enfermedad de Graves"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "La inmunofluorescencia es negativa"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "pápulas escoriadas muy pruriginosas localizadas en las superficies extensoras"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "con signos histológicos de rascado y la inmunofluorescencia es negativa"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "placas eritematosas con borde pustuloso localizadas especialmente en zonas flexoras"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: su inmunofluorescencia es negativa.",
  "No: da pápulas escoriadas y su inmunofluorescencia es negativa.",
  "Correcta: coinciden la clínica y la inmunofluorescencia.",
  "No: produce pústulas, no ampollas tensas."
 ]
},
{
 "id": "gin-c187",
 "tipo": "conducta",
 "topic": "Obstetricia · Dermatosis del embarazo: tratamiento del penfigoide gestacional",
 "difficulty": "dificil",
 "src": "udea_gin24",
 "vignette": "Gestante de 27 semanas con <span class='hy'>penfigoide gestacional extenso</span> en tronco y extremidades, con ampollas nuevas cada día. No hay infección ni signos de enfermedad trofoblástica. ¿Qué tratamiento inicias?",
 "options": [
  "Azatioprina oral",
  "Prednisolona oral",
  "Inducir el parto",
  "Corticosteroide tópico y emoliente"
 ],
 "correct": 1,
 "whyCorrect": "El corticosteroide oral es el tratamiento de elección. Se inicia con 0,5 mg/kg al día y luego se reduce a la dosis mínima eficaz.",
 "pearl": "Puede empeorar en el parto o en el posparto inmediato.",
 "trap": "Tratar una enfermedad ampollosa extensa solo como alergia.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "El tratamiento de elección son los corticosteroides orales inicialmente 0,5 mg/kg/día"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 14",
   "texto": "se exacerba en el momento del parto o en el postparto inmediato"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el tratamiento de elección son los corticosteroides orales.",
  "Correcta: controla la enfermedad extensa.",
  "No: el penfigoide se exacerba en el parto y el posparto inmediato.",
  "No: en el penfigoide la elección es el corticosteroide oral."
 ]
},
{
 "id": "gin-c188",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Citomegalovirus en el embarazo: avidez alta en el primer trimestre",
 "difficulty": "dificil",
 "src": "udea_gin24",
 "vignette": "Gestante de 10 semanas, asintomática. Le pidieron serología para citomegalovirus: <span class='hy'>IgG e IgM positivas, con avidez de IgG alta</span>. La ecografía es normal. ¿Cómo interpretas el resultado?",
 "options": [
  "Infección primaria en este embarazo",
  "Infección anterior al embarazo",
  "Infección del feto por el virus",
  "Reactivación durante este embarazo"
 ],
 "correct": 1,
 "whyCorrect": "La avidez alta indica una infección de más de 12 semanas. A las 10 semanas de gestación, eso la ubica antes del embarazo.",
 "pearl": "La IgM puede seguir positiva por más de 12 meses.",
 "trap": "Diagnosticar una infección reciente solo por la IgM positiva.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "ya que una avidez elevada permite descartar una infección durante el embarazo"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "Avidez elevada: infección de > 12 semanas"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "recordar que la IgM tiene un patrón de descenso rápido, pero ocasionalmente puede persistir positiva durante más por 12 meses"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "Avidez baja: infección de < 12 semanas"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "La amniocentesis con amplificación del ADN viral en líquido amniótico, mediante técnicas de reacción en cadena de la polimerasa (PCR), es el método de elección"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "Debemos tener en cuenta para el diagnóstico de infección materna secundaria, que la Ig M se positiviza en menos del 10 % de los casos, y la viremia suele ser transitoria, por tanto, el diagnóstico de reinfección o reactivación es muy difícil"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: se esperaría una avidez baja.",
  "Correcta: la avidez alta la descarta en este embarazo.",
  "No: la serología materna no diagnostica infección fetal.",
  "No: con estos resultados no se puede diagnosticar una reactivación."
 ]
},
{
 "id": "gin-c189",
 "tipo": "conducta",
 "topic": "Obstetricia · Citomegalovirus en el embarazo: momento de la amniocentesis",
 "difficulty": "avanzada",
 "src": "udea_gin24",
 "vignette": "Gestante con <span class='hy'>infección primaria por citomegalovirus a las 13 semanas</span>, confirmada por seroconversión. Hoy tiene 16 semanas y la ecografía es normal. Quiere saber si el feto está infectado. ¿Cuándo haces la amniocentesis para PCR?",
 "options": [
  "Hoy, a las 16 semanas",
  "A las 18 semanas",
  "Después de las 21 semanas",
  "Después de las 30 semanas"
 ],
 "correct": 2,
 "whyCorrect": "Se hace después de las 21 semanas y al menos 6 a 7 semanas después de la infección materna. Antes, el feto elimina poco virus por la orina y la PCR puede ser falsamente negativa.",
 "pearl": "Un resultado negativo no es perfecto: hay hasta 8 % de falsos negativos y se mantiene el control ecográfico.",
 "trap": "Hacer el examen apenas se confirma la infección materna.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "La amniocentesis debe realizarse como mínimo 6-7 semanas después de la infección materna y siempre después de las 21 semanas de gestación"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "momento a partir del cual el feto excreta una elevada cantidad de virus por la orina"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "hay posibilidad de un resultado falso negativo hasta de un (8 %), por lo cual se recomienda que se realice control ecográfico adicional a las 28 y 36 semanas"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no han pasado 6 a 7 semanas desde la infección.",
  "No: aún no se llega a las 21 semanas de gestación.",
  "Correcta: cumple el intervalo y la edad gestacional.",
  "No: retrasa el diagnóstico sin necesidad."
 ]
},
{
 "id": "gin-c190",
 "tipo": "conducta",
 "topic": "Obstetricia · Citomegalovirus en el embarazo: infección fetal con lesiones leves",
 "difficulty": "avanzada",
 "src": "udea_gin24",
 "vignette": "Gestante de 24 semanas con PCR para citomegalovirus <span class='hy'>positiva en líquido amniótico</span>. La neurosonografía muestra lesiones leves: calcificaciones aisladas, sin microcefalia. Función renal normal. ¿Qué conducta propones?",
 "options": [
  "Ganciclovir intravenoso",
  "Amniocentesis nueva para medir carga",
  "Vigilancia ecográfica cada dos semanas",
  "Valaciclovir oral en dosis alta"
 ],
 "correct": 3,
 "whyCorrect": "Con infección fetal confirmada y lesiones ausentes o leves se propone valaciclovir, 8 g al día hasta el final del embarazo. Los estudios muestran menos recién nacidos sintomáticos.",
 "pearl": "Se controlan hemograma, función renal y hepática cada 1 a 2 semanas.",
 "trap": "Usar en el embarazo los antivirales que se dan al recién nacido.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "En ausencia de lesiones ecográficas o en presencia de lesiones leves proponer tratamiento con valaciclovir 8 g / 24 h hasta el final de la gestación"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "De los tratamientos antivirales que se administran en vida posnatal (ganciclovir, val ganciclovir) están contraindicados durante la gestación por su potencial toxicidad"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "con una reducción de más del 50% en el número de recién nacidos sintomáticos"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "Se recomienda que se realice hemograma y perfil hepático y renal cada 1-2 semanas en gestantes tratadas"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: está contraindicado en el embarazo.",
  "No: la infección fetal ya está confirmada.",
  "No: con lesiones leves se propone tratar, además de vigilar.",
  "Correcta: es la opción con respaldo en este caso."
 ]
},
{
 "id": "gin-c191",
 "tipo": "conducta",
 "topic": "Obstetricia · Citomegalovirus en el embarazo: prevención en casa",
 "difficulty": "basica",
 "src": "udea_gin24",
 "vignette": "Gestante de 8 semanas, <span class='hy'>IgG negativa para citomegalovirus</span>. Trabaja en un jardín infantil y tiene un hijo de 2 años. ¿Qué medida le recomiendas para evitar la infección?",
 "options": [
  "Usar tapabocas al atender a los niños",
  "Aislarse de quienes tengan fiebre o gripa",
  "Lavarse las manos tras cambiar pañales",
  "Pedir traslado a un cargo sin niños"
 ],
 "correct": 2,
 "whyCorrect": "Los niños pequeños eliminan el virus por la saliva y la orina durante mucho tiempo. Lavarse las manos y no compartir cubiertos ni besos en la boca son las medidas más efectivas.",
 "pearl": "Estas medidas también sirven para la gestante con IgG positiva, porque puede reinfectarse.",
 "trap": "Pensar que solo se contagia por contacto con personas enfermas.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "Recomendar a las mamás el lavado frecuente de las manos con agua y jabón después del contacto con saliva y orina"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "En la gestante, la primera causa de infección es el contacto con niños menores de 3 años, ya que cuando se infectan, eliminan el virus por la saliva y la orina durante largos periodos de tiempo"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "evitar el contacto íntimo con la saliva de los niños pequeños, es decir desaconsejarles los besos en la boca, compartir cubiertos y vasos y otros objetos, que son las medidas más efectivas"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 12",
   "texto": "En todas las gestantes especialmente las seronegativas conocidas, pero también en las gestantes inmunes por el riesgo de infección recurrente"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el contagio es por contacto con saliva y orina.",
  "No: la principal fuente son los niños pequeños.",
  "Correcta: corta la principal vía de contagio.",
  "No: tiene un hijo de 2 años en casa y la exposición sigue."
 ]
},
{
 "id": "gin-c192",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección urinaria en el embarazo: antibiótico cerca del término",
 "difficulty": "residencia",
 "src": "udea_gin24",
 "vignette": "Gestante de <span class='hy'>38 semanas</span> con disuria y polaquiuria. Sin fiebre ni dolor lumbar. Uroanálisis con piuria y nitritos. No tiene alergias. ¿Cuál es la conducta?",
 "options": [
  "Nitrofurantoína oral por 5 días",
  "Cefalexina oral por 5 días",
  "Fosfomicina oral al llegar el urocultivo",
  "Cefalexina oral al llegar el urocultivo"
 ],
 "correct": 1,
 "whyCorrect": "La cefalexina es una opción segura. La nitrofurantoína se evita desde las 37 semanas porque puede causar anemia hemolítica en el recién nacido.",
 "pearl": "La fosfomicina, 3 g en dosis única, también es una alternativa.",
 "trap": "Formular nitrofurantoína sin revisar la edad gestacional.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "no lo podemos utilizar después de empezar la semana 37 debido a que puede producirse anemia hemolítica en el recién nacido"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "El cultivo de orina puede acompañar el diagnóstico de esta patología, pero no siempre existirá el recurso para realizarlo, y el tratamiento está autorizado sin que exista esta prueba"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 16, tratamiento empírico de síntomas urinarios sin urocultivo",
   "texto": "cefalosporinas de primera generación cómo la cefalexina 500 miligramos cada 6 horas por 5 días"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "fosfomicina 3 gramos dosis única"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "Pielonefritis aguda: La aparición de síntomas urinarios como disuria, polaquiuria, tenesmo vesical, hematuria microscópica y macroscópica más la aparición de dolor en el flanco o en el área lumbar con sensibilidad aumentada a la puño percusión de estas mismas áreas, nos hace pensar en este diagnóstico"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "Cistitis aguda: la aparición de disuria, tenesmo vesical, polaquiuria, hematuria macro y microscópica hace sospechar una cistitis, … la cual exige para su confirmación la presencia de piuria o de nitritos positivos en una muestra única de orina"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: se evita desde las 37 semanas.",
  "Correcta: es cistitis y la cefalexina sirve a esta edad.",
  "No: el tratamiento se puede iniciar sin el urocultivo.",
  "No: el tratamiento se puede iniciar sin el urocultivo."
 ]
},
{
 "id": "gin-c193",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección urinaria en el embarazo: dolor lumbar con orina normal",
 "difficulty": "dificil",
 "src": "udea_gin24",
 "vignette": "Gestante de 26 semanas con dolor lumbar derecho de 3 días. Sin fiebre ni síntomas urinarios. Puño percusión dudosa. El uroanálisis y el Gram de orina son <span class='hy'>normales</span>. ¿Qué haces?",
 "options": [
  "Hospitalizar e iniciar ceftriaxona intravenosa",
  "Buscar una causa no urinaria, sin antibiótico",
  "Cefalexina oral y control en 48 horas",
  "Hospitalizar y vigilar, sin antibiótico"
 ],
 "correct": 1,
 "whyCorrect": "Un uroanálisis normal hace muy poco probable la pielonefritis. Hay que buscar una causa osteomuscular o digestiva y no dar antibiótico empírico.",
 "pearl": "La pielonefritis suele cursar con síntomas urinarios, malestar general y alteraciones en la orina.",
 "trap": "Diagnosticar pielonefritis en toda gestante con dolor lumbar.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "Las ausencias de anormalidades en el citoquímico de orina hacen dudar con gran certeza, el diagnóstico de pielonefritis y muy probablemente la orientación diagnóstica debe estar derivada al sistema osteo muscular o al sistema gastrointestinal, por lo tanto, en estos casos no es aconsejable empezar antibióticos empíricos"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "Sepsis de origen urinario: La presencia de fiebre, taquipnea, taquicardia materna, taquicardia fetal, adinamia, anorexia, malestar general, más los síntomas urinarios descritos en la pielonefritis nos obligan a descartar sepsis"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "sin embargo, lo más frecuente es que se presente con los síntomas descritos más malestar general y anorexia"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el cuadro no apoya una pielonefritis.",
  "Correcta: la clínica y la orina apuntan a otra causa.",
  "No: con la orina normal no se recomienda antibiótico empírico.",
  "No: no hay signos de pielonefritis ni de sepsis."
 ]
},
{
 "id": "gin-c194",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección urinaria en el embarazo: pielonefritis con parto pretérmino",
 "difficulty": "avanzada",
 "src": "udea_gin24",
 "vignette": "Gestante de 30 semanas con <span class='hy'>pielonefritis y trabajo de parto pretérmino</span>. FC 118 lpm, PA 108/66 mmHg, cérvix de 3 cm y monitoría fetal normal. Ya recibe ceftriaxona, líquidos y corticosteroide. ¿Cuál es la conducta obstétrica?",
 "options": [
  "Uteroinhibir con nifedipino",
  "Uteroinhibir con terbutalina",
  "Madurar al feto y dejar avanzar el parto",
  "Conducir el trabajo de parto vaginal"
 ],
 "correct": 0,
 "whyCorrect": "Antes de las 34 semanas se puede frenar el parto y madurar al feto. Se prefiere la nifedipina: los betamiméticos causan más taquicardia y no ayudan a seguir la evolución de la infección.",
 "pearl": "La tocólisis busca dar tiempo a la maduración fetal antes de las 34 semanas.",
 "trap": "Usar un betamimético en una paciente infectada y taquicárdica.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "La úteroinhibición se puede realizar con calcio antagonistas tipo nifedipina, los betamiméticos no son una buena alternativa"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "Finalizar la gestación no es parte del tratamiento de la sepsis urinaria, aunque es frecuente que estas pacientes, sobre todo las que están en el tercer trimestre, lleguen a las instituciones con trabajo de parto activo y más de 4 cm de dilatación cervical lo cual conlleva a conducir el trabajo de parto y parto vaginal a menos que este esté contraindicado"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "Si la paciente se presenta con un síndrome de parto pretérmino se puede realizar el tratamiento útero inhibitorio más la maduración fetal en caso que este cuadro clínico se esté presentando antes de las 34 semanas"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 16",
   "texto": "los betamiméticos no son una buena alternativa en este tipo de pacientes, debido a que el evento adverso de taquicardia es más frecuente si hay un proceso inflamatorio de base y, adicional tampoco nos sirve para controlar parámetros clínicos de mejoría o empeoramiento en procesos inflamatorios o infecciosos"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: antes de las 34 semanas se frena sin sumar taquicardia.",
  "No: aumenta la taquicardia en una paciente con inflamación.",
  "No: antes de las 34 semanas se puede uteroinhibir.",
  "No: con 3 cm y 30 semanas se intenta frenar el parto."
 ]
},
{
 "id": "gin-c195",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Monitoreo fetal intraparto: tipo de desaceleración",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer en trabajo de parto, 7 cm. El trazado muestra descensos de la frecuencia fetal de <span class='hy'>caída y recuperación abruptas</span>; unos empiezan antes y otros después de la contracción. ¿Cómo se clasifican?",
 "options": [
  "Desaceleraciones tempranas",
  "Desaceleraciones variables",
  "Desaceleraciones tardías",
  "Patrón sinusoidal"
 ],
 "correct": 1,
 "whyCorrect": "Las variables caen y se recuperan de forma abrupta, sin una relación fija con la contracción.",
 "pearl": "Las tempranas son un espejo de la contracción y rara vez indican hipoxia.",
 "trap": "Llamar tardía a toda caída que aparece después de la contracción.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 129",
   "texto": "Las tempranas son aquellas disminuciones de la frecuencia cardíaca fetal que están en concordancia o en espejo con la contracción caen en una forma lenta y se recuperan también lentamente. Las tardías son aquellas que se presentan un poco después del descenso de la contracción, disminuyen lentamente y aumentan a la línea de base en forma lenta."
  },
  {
   "donde": "Memorias UdeA 2025, p. 129",
   "texto": "Las variables son aquellas que se presentan en cualquier momento del trazado, algunas pueden estar acorde con la contracción o un poco después o un poco antes, su inicio tiene una caída abrupta y el ascenso a la línea de base también lo hace rápidamente"
  },
  {
   "donde": "Memorias UdeA 2025, p. 129",
   "texto": "en cambio la desaceleraciones en espejo o las tempranas rara vez tienen asociación a patologías metabólicas"
  },
  {
   "donde": "Memorias UdeA 2025, p. 130",
   "texto": "también existe un patrón característico del monitoreo fetal categoría 3 que se llama el patrón sinusoidal."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: son graduales y coinciden con la contracción.",
  "Correcta: son abruptas y de relación cambiante.",
  "No: son graduales y empiezan después de la contracción.",
  "No: es un patrón de categoría 3, no desaceleraciones abruptas."
 ]
},
{
 "id": "gin-c196",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Monitoreo fetal intraparto: categoría III",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 39 semanas en trabajo de parto. El trazado muestra línea de base de 150 lpm, <span class='hy'>variabilidad ausente y desaceleraciones tardías recurrentes</span>. ¿Cómo lo clasificas?",
 "options": [
  "Categoría I",
  "Categoría II",
  "Categoría III",
  "No clasificable"
 ],
 "correct": 2,
 "whyCorrect": "La variabilidad ausente con desaceleraciones tardías o variables recurrentes corresponde a la categoría III. Indica alto riesgo de acidemia.",
 "pearl": "El patrón sinusoidal también es categoría III.",
 "trap": "Tranquilizarse porque la línea de base es normal.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 130",
   "texto": "Categoría uno es el que demuestra que hay bienestar fetal; se caracteriza por tener una variabilidad normal sin desaceleraciones u ocasionales, hay ascensos de la frecuencia cardíaca fetal esporádicos o con el estímulo."
  },
  {
   "donde": "Memorias UdeA 2025, p. 128",
   "texto": "en cambio la variabilidad disminuida y ausente son de un valor predictivo positivo elevado para los estados metabólicos alterados que tienen que ver con el consumo de oxígeno y la acidemia fetal."
  },
  {
   "donde": "Memorias UdeA 2025, p. 130",
   "texto": "El monitoreo fetal categoría 3 habitualmente posee una variabilidad disminuida o ausente y puede tener desaceleraciones variables o tardías recurrentes, también existe un patrón característico del monitoreo fetal categoría 3 que se llama el patrón sinusoidal."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: exige variabilidad normal y sin desaceleraciones recurrentes.",
  "No: la variabilidad ausente con tardías recurrentes la supera.",
  "Correcta: combina los dos hallazgos.",
  "No: el trazado cumple criterios definidos."
 ]
},
{
 "id": "gin-c197",
 "tipo": "conducta",
 "topic": "Obstetricia · Monitoreo fetal intraparto: reanimación intrauterina",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer sana de 40 semanas, 6 cm, con infusión de oxitocina. Aparecen <span class='hy'>desaceleraciones tardías recurrentes</span> con variabilidad normal. Está en decúbito supino. PA 116/72 mmHg, SpO₂ 98 %. ¿Qué haces primero?",
 "options": [
  "Cesárea",
  "Reducir la oxitocina a la mitad y dar oxígeno",
  "Amniotomía y electrodo fetal",
  "Suspender oxitocina y decúbito lateral"
 ],
 "correct": 3,
 "whyCorrect": "Es un trazado categoría II. La reanimación intrauterina incluye suspender la oxitocina y ponerla en decúbito lateral.",
 "pearl": "El oxígeno de rutina es discutido: se reserva para la hipoxemia materna o por pocos minutos.",
 "trap": "Pasar a cesárea sin corregir antes las causas reversibles.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 130",
   "texto": "El monitoreo fetal categoría 2 se caracteriza por tener desaceleraciones frecuentes o perseverantes, acompañados en algunas ocasiones de taquicardia fetal sostenida o bradicardia fetal sostenida, las desaceleraciones que habitualmente se presentan en este tipo de categorías son las variables recurrentes o las tardías recurrentes."
  },
  {
   "donde": "Memorias UdeA 2025, p. 132",
   "texto": "Ante un monitoreo fetal categoría 2 o 3 habitualmente lo aconsejado es hacer reanimación intrauterina qué habitualmente tiene como sus puntos principales la suspensión del goteo de oxitocina, en caso de que se esté usando, más la ubicación en decúbito lateral izquierdo o derecho de la paciente junto con una buena hidratación, que se hace en las pacientes que no tienen hipertensión arterial con 1 L de solución salina normal o lactato Ringer y en las pacientes con hipertensión arterial solamente con 500 cm³."
  },
  {
   "donde": "Memorias UdeA 2025, p. 132",
   "texto": "El uso de oxígeno en la reanimación intrauterina es muy controvertido"
  },
  {
   "donde": "Memorias UdeA 2025, p. 132",
   "texto": "por lo tanto en la evidencia científica actual se aconseja la utilización de oxígeno en patologías que hagan sospechar realmente una disminución del oxígeno materno o utilizarlo solamente por algunos minutos hasta cuando el feto recupere a categoría 1 el monitoreo fetal."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: primero se intenta la reanimación.",
  "No: el oxígeno no es de rutina y no incluye el cambio de posición.",
  "No: no corrige la causa.",
  "Correcta: corrige lo reversible."
 ]
},
{
 "id": "gin-c198",
 "tipo": "conducta",
 "topic": "Obstetricia · Monitoreo fetal intraparto: falta de recuperación",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Trazado categoría III a 7 cm de dilatación. Suspendiste la oxitocina, la ubicaste en decúbito lateral y diste líquidos. Han pasado <span class='hy'>9 minutos sin recuperación</span>. ¿Qué haces?",
 "options": [
  "Cesárea",
  "Medir el pH del cuero cabelludo",
  "Oxígeno materno y esperar 9 minutos más",
  "Parto instrumentado con ventosa"
 ],
 "correct": 0,
 "whyCorrect": "Si no hay recuperación a los 9 minutos, el nacimiento debe ocurrir entre los minutos 12 y 15, por cesárea o instrumentado según las condiciones. Con 7 cm de dilatación corresponde cesárea.",
 "pearl": "La regla de los 3 minutos reparte el tiempo: reanimar, avisar al equipo y decidir.",
 "trap": "Repetir medidas que ya fallaron.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 132",
   "texto": "Esta regla de los 3 minutos son tiempos de a 3 minutos en los que se espera que ocurran algunos acontecimientos favorables o desfavorables del accionar del equipo médico para definir una conducta definitiva cerca del minuto número 12."
  },
  {
   "donde": "Memorias UdeA 2025, p. 132",
   "texto": "los primeros 3 minutos son dedicados a el análisis del caso, a la ubicación en decúbito lateral izquierdo de la paciente, a la suspensión de la oxitocina y al inicio de los líquidos intravenosos; los segundos 3 minutos son la primera parte de la finalización de la terapia en la que si no hay recuperación del feto debemos informar a todo el equipo, quienes mientras se organizan, se sigue con la terapia establecida para poder tomar desiciones a partir del minuto número 9."
  },
  {
   "donde": "Memorias UdeA 2025, p. 132",
   "texto": "Esto quiere decir que el nacimiento de un bebé expuesto a un estado fetal no tranquilizador que no mejora en los primeros 9 minutos debe estar ocurriendo al minuto número 12 (en general en la literatura se describe que el nacimiento debe ser entre el minuto 12 al 15). El nacimiento puede ser vía cesárea o con parto instrumentado según las condiciones de la paciente, la experiencia del equipo de trabajo y el recurso del momento."
  },
  {
   "donde": "Memorias UdeA 2025, p. 132",
   "texto": "Hay otras tecnologías y alternativas para evaluar el bienestar fetal en el periodo intraparto como el electrocardiograma fetal intrauterino y el ph del cuero cabelludo. En esta revisión no describimos esas tecnologías porque en nuestro medio no son utilizadas, adicional la evidencia científica sigue siendo controversial alrededor de su uso."
  },
  {
   "donde": "Memorias UdeA 2025, p. 214",
   "texto": "Primera etapa: esta inicia, clínicamente, con las contracciones uterinas que conllevan a modificaciones del cérvix y termina cuando se alcanza la dilatación cervical completa"
  },
  {
   "donde": "Memorias UdeA 2025, p. 217",
   "texto": "Evaluar posibilidad de realizar parto instrumentado: estación +2 o mayor"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: es la vía disponible con esa dilatación.",
  "No: retrasa el nacimiento y su evidencia es controvertida.",
  "No: el nacimiento debe ocurrir entre los minutos 12 y 15.",
  "No: se plantea en el expulsivo y con 7 cm la primera etapa no ha terminado."
 ]
},
{
 "id": "gin-c199",
 "tipo": "datos",
 "topic": "Obstetricia · Monitoreo fetal: variabilidad",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "Gestante de 38 semanas en trabajo de parto. La línea de base es normal y la frecuencia <span class='hy'>oscila entre 138 y 141 lpm</span>. ¿Cómo describes la variabilidad?",
 "options": [
  "Variabilidad ausente",
  "Variabilidad disminuida",
  "Variabilidad normal",
  "Variabilidad aumentada"
 ],
 "correct": 1,
 "whyCorrect": "La frecuencia oscila entre 138 y 141 lpm: la amplitud queda entre 2 y 5 lpm, que es variabilidad disminuida. La normal va de 5 a 25 lpm y la ausente está por debajo de 2.",
 "pearl": "La variabilidad disminuida o ausente predice alteraciones metabólicas y acidemia fetal.",
 "trap": "Dar por bueno el trazado solo porque la línea de base es normal.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, p. 128",
   "texto": "La variabilidad de la frecuencia cardiaca fetal se clasifica en normal cuando sus mínimos y máximos están diferenciados desde 5 a 25 latidos por minuto, aumentada cuando estos límites son mayores a 25 latidos por minuto, disminuida cuando están entre 2 y 5 latidos por minuto y ausente cuando los límites son menores de 2 latidos por minuto. Cuando la variabilidad está de 5 a 25 latidos por minuto rara vez hay asociación a estados hipóxicos, en cambio la variabilidad disminuida y ausente son de un valor predictivo positivo elevado para los estados metabólicos alterados que tienen que ver con el consumo de oxígeno y la acidemia fetal."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: exige una amplitud menor de 2 lpm.",
  "Correcta: la amplitud está entre 2 y 5 lpm.",
  "No: exige una amplitud de 5 a 25 lpm.",
  "No: exige una amplitud mayor de 25 lpm."
 ]
},
{
 "id": "gin-c200",
 "tipo": "conducta",
 "topic": "Obstetricia · Trabajo de parto: consulta en fase latente",
 "difficulty": "basica",
 "src": "res3280",
 "vignette": "Primigestante sana de 39 semanas con contracciones irregulares desde hace 5 horas. <span class='hy'>Cérvix de 3 cm</span>, membranas íntegras, feto en cefálica y monitoreo normal. Vive a 10 minutos del hospital. ¿Qué haces?",
 "options": [
  "Hospitalizar e iniciar oxitocina",
  "Romper las membranas y observar",
  "Hospitalizar y vigilar hasta la fase activa",
  "Volver a casa con signos de alarma"
 ],
 "correct": 3,
 "whyCorrect": "La admisión se considera con dinámica regular, borramiento mayor de 50 % y 4 cm. Con 3 cm y contracciones irregulares no los cumple: con monitoreo normal y fácil acceso, vuelve a casa con signos de alarma.",
 "pearl": "Sin criterios de admisión, el riesgo obstétrico y las condiciones de acceso deciden si se observa, se alberga o se hospitaliza.",
 "trap": "Hospitalizar por contracciones sin cumplir los criterios de ingreso.",
 "cita": [
  {
   "donde": "Resolución 3280 de 2018 · Ruta materno perinatal, p. 282",
   "texto": "Se debe considerar la admisión de la gestante a la IPS para la atención del parto cuando se cumplan los siguientes criterios: Dinámica uterina regular. Borramiento cervical >50% Dilatación de 4 cm."
  },
  {
   "donde": "Resolución 3280 de 2018 · Ruta materno perinatal, p. 282",
   "texto": "Valorar el riesgo obstétrico y las condiciones de acceso (distancia al domicilio, condiciones y disponibilidad de transporte, etc.), socioeconómicas, cognitivas y de aseguramiento de la gestante para la toma de decisiones sobre la observación, albergue o la hospitalización de las pacientes que no cumplan con los criterios de admisión en el trabajo de parto."
  },
  {
   "donde": "Resolución 3280 de 2018 · Ruta materno perinatal, p. 283",
   "texto": "Quienes no estén en condiciones para la admisión, deberán recibir información sobre signos para observar, cambios para analizar e indicaciones muy precisas de regresar al hospital cuando ocurran estos cambios"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: no cumple los criterios de ingreso.",
  "No: no hay razón para intervenir el parto.",
  "No: sin riesgo y viviendo cerca, no necesita quedarse hospitalizada.",
  "Correcta: es de bajo riesgo y tiene fácil acceso."
 ]
},
{
 "id": "gin-c201",
 "tipo": "conducta",
 "topic": "Obstetricia · Trabajo de parto: dilatación detenida con contracciones irregulares",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Segundigestante con bolsa rota espontáneamente al ingreso. En dos tactos separados por <span class='hy'>4 horas</span> el cuello sigue en 7 cm. La actividad uterina es de <span class='hy'>2 contracciones débiles cada 10 minutos</span>. Trazado fetal categoría I. ¿Qué haces?",
 "options": [
  "Oxitocina IV",
  "Cesárea",
  "Parto con espátulas",
  "Observar 4 horas más"
 ],
 "correct": 0,
 "whyCorrect": "No avanzó al menos 1 cm en 4 horas y la actividad uterina es insuficiente. Se inicia oxitocina y se reevalúa en 2 horas.",
 "pearl": "Si las membranas están íntegras, también se rompen.",
 "trap": "Llevar a cesárea sin corregir antes la actividad uterina.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 216",
   "texto": "Evaluar dinámica uterina si es irregular iniciar uso de oxitocina. En casos de membranas íntegras, realizar ruptura artiﬁcial. Si requiere alguna de las dos intervenciones anteriores reevaluar en 2 horas."
  },
  {
   "donde": "Memorias UdeA 2025, parámetros del trabajo de parto, p. 217",
   "texto": "quienes se benefician del intervencionismo farmacológico son, principalmente, las dinámicas"
  },
  {
   "donde": "Memorias UdeA 2025, etapas del trabajo de parto, p. 214",
   "texto": "Primera etapa: esta inicia, clínicamente, con las contracciones uterinas que conllevan a modificaciones del cérvix y termina cuando se alcanza la dilatación cervical completa"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 217",
   "texto": "Evaluar posibilidad de realizar parto instrumentado: estación +2 o mayor"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 216",
   "texto": "No progresión al menos de 1 cm de dilatación en un periodo de 4 horas"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: corrige la causa dinámica.",
  "No: aún se puede corregir la dinámica.",
  "No: se considera en el expulsivo y aún está en la primera etapa.",
  "No: ya cumple criterios para intervenir."
 ]
},
{
 "id": "gin-c202",
 "tipo": "conducta",
 "topic": "Obstetricia · Trabajo de parto: dilatación detenida pese a la oxitocina",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Gestante de 41 semanas en parto activo. A las 8:00 tenía 7 cm y le rompieron la bolsa. Desde entonces recibe oxitocina con aumentos progresivos, sin lograr una dinámica regular. <span class='hy'>A las 14:00 sigue en 7 cm</span>. La frecuencia fetal es tranquilizadora. ¿Qué le propones?",
 "options": [
  "Otras 2 horas de oxitocina y reevaluar",
  "Parto instrumentado con vacuum",
  "Cesárea en este momento",
  "Pausa de oxitocina y deambulación"
 ],
 "correct": 2,
 "whyCorrect": "Sin progreso de 1 cm en 6 horas, con dinámica irregular pese a la oxitocina y con membranas rotas, hay detención de la fase activa y se propone cesárea.",
 "pearl": "Con dinámica regular y membranas rotas, el plazo sin progreso es de 4 horas.",
 "trap": "Aplicar este criterio durante la fase latente.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, tabla 1",
   "texto": "No progresión al menos de 1 cm de dilatación en un periodo de 6 horas con dinámica uterina irregular, uso de oxitocina y membranas ovulares rotas"
  },
  {
   "donde": "Memorias UdeA 2025, etapas del trabajo de parto, p. 214",
   "texto": "Primera etapa: esta inicia, clínicamente, con las contracciones uterinas que conllevan a modificaciones del cérvix y termina cuando se alcanza la dilatación cervical completa"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 217",
   "texto": "Evaluar posibilidad de realizar parto instrumentado: estación +2 o mayor"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 216",
   "texto": "Detención de la fase activa No progresión al menos de 1 cm de dilatación en un periodo de 4 horas"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 216",
   "texto": "En caso de tener dinámica regular y membranas rotas se debe plantear a la materna una cesárea."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: ya van 6 horas sin progreso con oxitocina y membranas rotas.",
  "No: se considera en el expulsivo.",
  "Correcta: cumple el criterio de detención de la fase activa.",
  "No: ya cumple criterio para cesárea."
 ]
},
{
 "id": "gin-c203",
 "tipo": "conducta",
 "topic": "Obstetricia · Trabajo de parto: expulsivo con analgesia epidural",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "Primípara que lleva <span class='hy'>1 hora y 30 minutos en expulsivo</span>. El feto desciende lentamente, está en estación +1 y el monitoreo es categoría I. La madre está bien. ¿Qué haces?",
 "options": [
  "Cesárea",
  "Continuar el pujo y reevaluar",
  "Fórceps en este momento",
  "Episiotomía mediolateral"
 ],
 "correct": 1,
 "whyCorrect": "En la primípara el límite del expulsivo es de 3 horas. Lleva mucho menos, el feto desciende y el monitoreo es normal: se continúa el pujo y se reevalúa.",
 "pearl": "En la multípara el límite es de 2 horas.",
 "trap": "Indicar cesárea antes de cumplir el tiempo cuando hay descenso y bienestar fetal.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 217",
   "texto": "Evaluar posibilidad de realizar parto instrumentado: estación +2 o mayor"
  },
  {
   "donde": "Memorias UdeA 2025, lesiones obstétricas del esfínter anal: episiotomía, p. 201",
   "texto": "la recomendación actual apoyada por la FIGO es su restricción para casos seleccionados en lugar de la episiotomía rutinaria"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 217",
   "texto": "Primíparas: 3 horas. -! Multíparas: 2 horas."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: todavía no cumple el tiempo.",
  "Correcta: hay descenso, bienestar y tiempo disponible.",
  "No: se necesita estación +2 o mayor.",
  "No: se restringe a casos seleccionados."
 ]
},
{
 "id": "gin-c204",
 "tipo": "conducta",
 "topic": "Anticoncepción · Diabetes con retinopatía",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 30 años con diabetes tipo 1 desde los 7 años y <span class='hy'>retinopatía</span>. PA 118/74 mmHg. No quiere embarazo por ahora y pide revisar las opciones contigo. ¿Cuál de estos métodos descartas?",
 "options": [
  "Implante subdérmico",
  "Dispositivo intrauterino de cobre",
  "Píldora de solo progestágeno",
  "Inyectable mensual"
 ],
 "correct": 3,
 "whyCorrect": "El inyectable mensual contiene estrógeno. Los métodos combinados se contraindican si la diabetes lleva más de 20 años o tiene complicaciones vasculares, renales o retinianas.",
 "pearl": "La mayoría de las mujeres con diabetes puede usar la mayoría de los métodos; la duración y las complicaciones cambian la elección.",
 "trap": "Confundir el inyectable mensual, que lleva estrógeno, con un método de solo progestágeno.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "los métodos hormonales combinados están contraindicados, particularmente cuando la enfermedad tiene una duración mayor de 20 años o cuando se asocia a complicaciones vasculares, nefropatía o retinopatía"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "las mujeres con diabetes mellitus pueden utilizar la mayoría de los métodos anticonceptivos"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: no tiene estrógeno y no está contraindicado.",
  "No: no contiene hormonas y puede usarlo.",
  "No: no contiene estrógeno y no está contraindicada.",
  "Correcta: es un método combinado y aquí está contraindicado."
 ]
},
{
 "id": "gin-c205",
 "tipo": "conducta",
 "topic": "Anticoncepción · Trombosis en anticoagulación",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 34 años con <span class='hy'>trombosis venosa profunda hace 3 meses</span>, mientras tomaba anticonceptivos orales combinados. Recibe apixabán. Quiere un método eficaz. ¿Cuál le ofreces?",
 "options": [
  "Inyectable trimestral",
  "Anillo vaginal",
  "Parche transdérmico",
  "Inyectable mensual"
 ],
 "correct": 0,
 "whyCorrect": "Con antecedente de trombosis y anticoagulación, los métodos de solo progestágeno son categoría 2. Los combinados son categoría 4 por cualquier vía.",
 "pearl": "El inyectable trimestral suprime la ovulación y puede disminuir los quistes hemorrágicos en la mujer anticoagulada.",
 "trap": "Creer que el anillo o el parche evitan el riesgo de trombosis por no ser orales.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "los métodos anticonceptivos de solo progestágeno se clasifican como categoría 2, dado que sus beneficios superan generalmente los riesgos"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "los métodos hormonales combinados están contraindicados (categoría 4) debido al incremento del riesgo trombótico asociado al estrógeno"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "la supresión de la ovulación puede disminuir el riesgo de formación de quistes ováricos hemorrágicos"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: es de solo progestágeno, categoría 2.",
  "No: contiene estrógeno, categoría 4.",
  "No: contiene estrógeno, categoría 4.",
  "No: contiene estrógeno, categoría 4."
 ]
},
{
 "id": "gin-c206",
 "tipo": "conducta",
 "topic": "Anticoncepción · Hipertensión no controlada",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 43 años con hipertensión crónica que usa <span class='hy'>medroxiprogesterona trimestral</span> desde hace 4 años, sin molestias. Toma el losartán de forma irregular. Hoy tiene PA 166/104 mmHg, sin síntomas. Además de ajustar el antihipertensivo, ¿qué haces con el método?",
 "options": [
  "Continuarlo sin cambios",
  "Continuarlo con control mensual de la presión",
  "Pasar a un dispositivo de cobre",
  "Pasar al inyectable mensual"
 ],
 "correct": 2,
 "whyCorrect": "Con PA de 160/100 mmHg o más, la medroxiprogesterona de depósito es categoría 3. Conviene un método con mejor perfil cardiovascular, como el dispositivo de cobre.",
 "pearl": "El cambio va junto con educación para mejorar la adherencia al antihipertensivo.",
 "trap": "Mantener el método porque lo ha tolerado bien durante años.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "definida por cifras iguales o superiores a 160/100 mmHg, el acetato de medroxiprogesterona de depósito se clasifica como categoría 3"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "lo más prudente sería considerar el cambio a un método con mejor perfil de seguridad cardiovascular"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS (caso de migraña con aura)",
   "texto": "al no contener hormonas y no asociarse con incremento del riesgo vascular"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "esta decisión debe ir acompañada de una intervención educativa dirigida a reforzar la adherencia al tratamiento antihipertensivo"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: con esas cifras los riesgos superan los beneficios.",
  "No: controlar más seguido no cambia la categoría.",
  "Correcta: no tiene hormonas ni efecto cardiovascular.",
  "No: el estrógeno aumenta el riesgo cardiovascular."
 ]
},
{
 "id": "gin-c207",
 "tipo": "conducta",
 "topic": "Anticoncepción · Dispositivo intrauterino en el puerperio",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer de 25 años, <span class='hy'>12 días después</span> de un parto vaginal sin complicaciones. Lacta y pide el dispositivo intrauterino de cobre. El útero involuciona bien y no hay signos de infección. Según los criterios de la OMS, ¿cuándo se lo insertas?",
 "options": [
  "Hoy mismo, en esta consulta",
  "Desde las 4 semanas del parto",
  "Desde los 6 meses del parto",
  "Al terminar la lactancia"
 ],
 "correct": 1,
 "whyCorrect": "Entre las 48 horas y las 4 semanas del parto, los dispositivos intrauterinos son categoría 3, sobre todo por el riesgo de expulsión. Después de las 4 semanas son categoría 1.",
 "pearl": "En las primeras 48 horas, en quien lacta, el de cobre es categoría 1 y el de levonorgestrel, categoría 2.",
 "trap": "Aplicar el criterio de los CDC, que ponen este intervalo en categoría 2.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "Entre las 48 horas y las 4 semanas posparto, ambos dispositivos permanecen clasificados como categoría 3"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "en las primeras 48 horas posparto el dispositivo intrauterino de cobre se clasifica como categoría 1 y el sistema intrauterino liberador de levonorgestrel como categoría 2"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "Esta recomendación difiere de la actualización realizada por el Centers for Disease Control and Prevention (CDC), que reclasificó este intervalo a categoría 2"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "Después de las 4 semanas, ambos dispositivos pueden usarse sin restricción (categoría 1)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: está en el intervalo con más riesgo de expulsión.",
  "Correcta: desde entonces no hay restricción.",
  "No: retrasa el método sin beneficio.",
  "No: la lactancia no impide usarlo."
 ]
},
{
 "id": "gin-c208",
 "tipo": "conducta",
 "topic": "Anticoncepción · Emergencia repetida en el mismo ciclo",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer de 22 años que tomó <span class='hy'>levonorgestrel de emergencia hace 8 días</span>. Anoche se rompió el preservativo y consulta a las 14 horas. No quiere un dispositivo intrauterino. La prueba de embarazo es negativa. ¿Qué haces?",
 "options": [
  "Esperar la próxima menstruación",
  "No repetirla en este mismo ciclo",
  "Formular media dosis esta vez",
  "Dar de nuevo la dosis habitual"
 ],
 "correct": 3,
 "whyCorrect": "La anticoncepción oral de emergencia puede repetirse en el mismo ciclo sin restricción: es categoría 1.",
 "pearl": "Aprovecha la consulta para ofrecer un método regular.",
 "trap": "Negar la segunda dosis porque se usó en el mismo ciclo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "el uso repetido de la anticoncepción oral de emergencia dentro de un mismo ciclo menstrual"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "las recomendaciones actuales establecen que puede utilizarse sin restricciones (categoría 1)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: pierde la ventana para evitar el embarazo.",
  "No: repetirla no está restringido.",
  "No: no hay indicación de reducirla.",
  "Correcta: puede usarse otra vez en el mismo ciclo."
 ]
},
{
 "id": "gin-c209",
 "tipo": "conducta",
 "topic": "Anticoncepción · VIH avanzado",
 "difficulty": "avanzada",
 "src": "udea_gin26",
 "vignette": "Mujer de 29 años con <span class='hy'>VIH en estadio 4 de la OMS</span> que inició tenofovir, lamivudina y dolutegravir hace 3 semanas. No ha usado anticoncepción. Quiere un método de larga duración, además del preservativo. ¿Cuál puede iniciar sin restricción?",
 "options": [
  "Implante subdérmico",
  "Dispositivo de cobre",
  "Dispositivo de levonorgestrel",
  "Diafragma con espermicida"
 ],
 "correct": 0,
 "whyCorrect": "Con este esquema antirretroviral, el implante es categoría 1. En los estadios 3 y 4 no se recomienda iniciar dispositivos intrauterinos (categoría 3).",
 "pearl": "Si ya tenía el dispositivo cuando la enfermedad avanzó, puede continuarlo: es categoría 2.",
 "trap": "Aplicar al VIH avanzado la recomendación de la infección asintomática.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "Las mujeres en tratamiento con TAR pueden utilizar métodos hormonales combinados, píldora de solo progestágeno e implante subdérmico sin restricciones (categoría 1)"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "no se recomienda iniciar el sistema intrauterino liberador de levonorgestrel (categoría 3)"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "Recordemos que estas recomendaciones son las mismas que para dispositivo T de cobre"
  },
  {
   "donde": "Memorias UdeA 2026, Criterios de elegibilidad OMS",
   "texto": "Para la continuación es considerado categoría 2"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: es categoría 1 con este esquema.",
  "No: iniciarlo en estadio 4 es categoría 3.",
  "No: iniciarlo en estadio 4 es categoría 3.",
  "No: no es un método de larga duración."
 ]
},
{
 "id": "gin-c210",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Disnea en el embarazo: gases arteriales normales",
 "difficulty": "residencia",
 "src": "udea_gin24",
 "vignette": "Gestante de 32 semanas, sin síntomas respiratorios. Antes de una cirugía menor le toman gases arteriales: <span class='hy'>pH 7,44, PaCO₂ 30 mmHg, HCO₃ 20 mmol/L y PaO₂ 104 mmHg</span>. ¿Cómo los interpretas?",
 "options": [
  "Acidosis metabólica compensada",
  "Alcalosis respiratoria compensada",
  "Acidosis respiratoria compensada",
  "Alcalosis metabólica compensada"
 ],
 "correct": 1,
 "whyCorrect": "La progesterona estimula la ventilación. Baja la PaCO₂ y el riñón compensa eliminando bicarbonato.",
 "pearl": "En el embarazo son normales una PaCO₂ de 28 a 32 mmHg y un bicarbonato de 18 a 21 mmol/L.",
 "trap": "Tomar el bicarbonato bajo como una acidosis metabólica sin mirar el pH.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "la hiperventilación fisiológica que se produce, y que se ha sugerido resulta principalmente de la actuación de la progesterona como un estimulante respiratorio, lleva a una alcalosis respiratoria, que es compensada por la excreción renal de bicarbonato"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "La presión parcial de dióxido de carbono en la sangre arterial (PaCO2) alcanza niveles plasmáticos de 28-32 mmHg, y el bicarbonato disminuye a 18-21 mmol/L, manteniendo así un pH arterial en el rango de 7,40 – 7,47"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el pH está en el límite alto, no bajo.",
  "Correcta: son los valores esperados en la gestación.",
  "No: la PaCO₂ está baja, no alta.",
  "No: el bicarbonato está bajo, no alto."
 ]
},
{
 "id": "gin-c211",
 "tipo": "datos",
 "topic": "Obstetricia · Disnea en el embarazo: PaCO₂ en la crisis asmática",
 "difficulty": "avanzada",
 "src": "udea_gin24",
 "vignette": "Gestante de 29 semanas con crisis asmática. Tras una hora de tratamiento está somnolienta y tiene FR 32/min y SpO₂ 92 % con oxígeno. Los gases muestran <span class='hy'>PaCO₂ 41 mmHg</span>. ¿Cómo interpretas ese valor?",
 "options": [
  "Es alto: compensa la alcalosis del embarazo",
  "Es bajo: indica hiperventilación",
  "Es alto: muestra una ventilación insuficiente",
  "Es normal: refleja respuesta al tratamiento"
 ],
 "correct": 2,
 "whyCorrect": "En la gestante la PaCO₂ normal es de 28 a 32 mmHg. Un valor de 41 es alto para ella e indica dificultad para eliminar el CO₂.",
 "pearl": "El valor «normal» de la mujer no gestante es una alarma en el embarazo.",
 "trap": "Leer los gases con los rangos de la mujer no gestante.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "La presión parcial de dióxido de carbono en la sangre arterial (PaCO2) alcanza niveles plasmáticos de 28-32 mmHg, y el bicarbonato disminuye a 18-21 mmol/L"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11, PaCO2",
   "texto": "ventilación, de manera que niveles elevados implican dificultad … para la eliminación y, por tanto, de alteración de la ventilación"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el embarazo baja la PaCO₂, no la sube.",
  "No: el valor está por encima del normal del embarazo.",
  "Correcta: no logra eliminar bien el CO₂.",
  "No: lo esperable en la gestante es de 28 a 32 mmHg."
 ]
},
{
 "id": "gin-c212",
 "tipo": "conducta",
 "topic": "Obstetricia · Disnea en el embarazo: síntomas nocturnos en el puerperio",
 "difficulty": "dificil",
 "src": "udea_gin24",
 "vignette": "Mujer de 36 años, <span class='hy'>3 semanas después del parto</span>. Desde hace 5 días se despierta ahogada y duerme con tres almohadas. PA 118/76 mmHg, FC 112/min, SpO₂ 94 %, edema de piernas y estertores en las bases. ¿Qué estudio orienta mejor la causa?",
 "options": [
  "Espirometría con broncodilatador",
  "Gases arteriales",
  "Ecografía Doppler de piernas",
  "Ecocardiograma transtorácico"
 ],
 "correct": 3,
 "whyCorrect": "La ortopnea y la disnea paroxística nocturna obligan a buscar con urgencia edema pulmonar y causa cardíaca, como la cardiomiopatía periparto.",
 "pearl": "Un NT-proBNP menor de 300 pg/mL hace improbable la insuficiencia cardíaca aguda.",
 "trap": "Atribuir los síntomas al cansancio normal del puerperio.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "despertarse en la noche con disnea o necesitar dormir apoyada en almohadas. Estos síntomas ameritan una investigación urgente para el edema pulmonar y las causas cardíacas"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "La presencia de ortopnea, esto es, la disnea que se acentúa en decúbito supino suele sugerir el diagnóstico de patología cardiaca"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "Origen cardíaco Edema agudo de pulmón, insuficiencia cardiaca, cardiomiopatía"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "la Sociedad Europea de Cardiología recomienda valores umbrales de ≥ 100 pg/mL para el BNP y ≥ 300 pg/mL para el NT-proBNP, ya que valores más bajos excluyen la insuficiencia cardíaca aguda como causa de la disnea"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "Gasometría arterial: … Es la prueba que sirve tanto para la confirmación diagnóstica … Informa de los niveles de PaO2, pCO2, pH, bicarbonato, el exceso de bases y los iones"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: busca broncoespasmo y el cuadro es de congestión.",
  "No: miden el intercambio de gases, no la función del corazón.",
  "No: la ortopnea sugiere una causa cardíaca, no una embolia.",
  "Correcta: evalúa la función del ventrículo izquierdo."
 ]
},
{
 "id": "gin-c213",
 "tipo": "conducta",
 "topic": "Obstetricia · Disnea en el embarazo: radiografía de tórax",
 "difficulty": "residencia",
 "src": "udea_gin24",
 "vignette": "Gestante de 14 semanas con fiebre, tos y dolor pleurítico de 3 días. SpO₂ 93 % y crepitantes en la base derecha. <span class='hy'>Teme que los rayos X dañen al bebé</span>. ¿Qué haces?",
 "options": [
  "Radiografía de tórax ahora",
  "Radiografía después de la semana 20",
  "Tomografía de tórax con contraste",
  "Antibiótico empírico y control en 48 horas"
 ],
 "correct": 0,
 "whyCorrect": "Con protección abdominal, la dosis fetal de una radiografía de tórax es mínima, cercana a 0,002 mGy. El beneficio de encontrar la causa supera ese riesgo.",
 "pearl": "La radiografía de tórax debe hacerse en la valoración inicial de toda gestante con disnea.",
 "trap": "Retrasar el diagnóstico de la madre por un riesgo fetal insignificante.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "la exposición a la radiación fetal de una radiografía de tórax simple con protección abdominal es mínima (aproximadamente 0.002 mGy), y se ve superada por la posibilidad de diagnosticar la causa de la disnea materna"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "Se considera la prueba estándar para diagnosticar neumonía"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "debe realizarse en todas las pacientes en la valoración inicial"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: la dosis fetal es mínima y el beneficio es claro.",
  "No: retrasa el diagnóstico de una neumonía.",
  "No: la prueba estándar para diagnosticar neumonía es la radiografía.",
  "No: la radiografía va en la valoración inicial."
 ]
},
{
 "id": "gin-c214",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Disnea en el embarazo: cuándo es fisiológica",
 "difficulty": "basica",
 "src": "udea_gin24",
 "vignette": "Gestante de 17 semanas con <span class='hy'>falta de aire leve y gradual</span> desde hace un mes. Sube las escaleras de su casa sin detenerse y duerme acostada. FC 86/min, FR 18/min, SpO₂ 98 %. Hemoglobina 12,3 g/dL y auscultación normal. ¿Cuál es la causa más probable?",
 "options": [
  "Elevación normal del diafragma por el útero",
  "Embolia pulmonar pequeña",
  "Aumento normal de la ventilación",
  "Cardiomiopatía del embarazo"
 ],
 "correct": 2,
 "whyCorrect": "Es fisiológica: apareció temprano y poco a poco, no la limita y el examen es normal. Se debe a la mayor ventilación, no al tamaño del útero.",
 "pearl": "Una gestante debería poder subir una escalera sin parar. Si no puede, hay que estudiarla.",
 "trap": "Culpar al útero, que a las 20 semanas apenas llega al ombligo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "La dificultad respiratoria debida a cambios fisiológicos generalmente ocurre de manera gradual y puede presentarse temprano en el embarazo"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "muchos casos se presentan antes de un crecimiento uterino significativo. Conviene recordar aquí, que el fondo del útero solo llega hasta el ombligo a las 20 semanas y, en muchas mujeres, nunca interfiere con la mecánica de la respiración"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "Las mujeres embarazadas deberían poder subir una escalera sin detenerse debido a problemas en su respiración, incluso si sienten que necesitan recuperar el aliento en la parte superior. Cualquier mujer que no pueda hacer esto debería ser estudiada mediante el protocolo de disnea"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "Sin embargo, la disnea no debe atribuirse a este mecanismo solo sin considerar otros posibles factores de riesgo y causas, particularmente si se presenta con un inicio repentino o tardío en el embarazo."
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "La presencia de ortopnea, esto es, la disnea que se acentúa en decúbito supino suele sugerir el diagnóstico de patología cardiaca"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "la presencia de sincope o dolor torácico orientan hacia un origen cardiogénico o una tromboembolia"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "Algunas mujeres son sensibles al cambio fisiológico de aumento de la ventilación durante el embarazo y experimentan esta sensación como falta de aire."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: a esta edad el útero no llega al ombligo.",
  "No: no tiene inicio súbito, dolor torácico ni hipoxemia.",
  "Correcta: es gradual, temprana y sin signos de alarma.",
  "No: daría ortopnea o signos de congestión."
 ]
},
{
 "id": "gin-c215",
 "tipo": "datos",
 "topic": "Obstetricia · Disnea en el embarazo: desaturación rápida en la apnea",
 "difficulty": "dificil",
 "src": "udea_gin24",
 "vignette": "Gestante de 38 semanas que requiere anestesia general urgente. Durante la intubación, la SpO₂ <span class='hy'>cae mucho más rápido</span> que en una paciente no gestante. Además del mayor consumo de oxígeno, ¿qué cambio pulmonar lo explica?",
 "options": [
  "Menor volumen corriente en reposo",
  "Menor capacidad vital pulmonar",
  "Menor ventilación total por minuto",
  "Menor capacidad residual funcional"
 ],
 "correct": 3,
 "whyCorrect": "La capacidad residual funcional baja cerca de 20 % al término. Queda menos reserva de oxígeno para tolerar la apnea.",
 "pearl": "La capacidad vital casi no cambia y el volumen corriente aumenta de 30 a 35 %.",
 "trap": "Pensar que todos los volúmenes pulmonares bajan en el embarazo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "las mujeres tienden a estar más cerca del límite de su reserva respiratoria en el embarazo tardío y pueden desaturarse rápidamente si se vuelven apnéicas"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "En cuanto a la función pulmonar, la capacidad vital (volumen máximo de gas que puede ser espirado después de una inspiración máxima: la combinación del volumen corriente, el volumen de reserva inspiratorio y el volumen de reserva espiratorio) no cambia en el embarazo"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "La ventilación por minuto (cantidad total de aire que se inhala y exhala en un minuto) aumenta significativamente desde el primer trimestre, llegando a ser un 20-40% superior a la línea de base al término del embarazo (de aproximadamente 7.5 a 10.5 L/min)."
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "un aumento del volumen corriente (cantidad de aire que se mueve durante cada respiración) en un 30-35%"
  },
  {
   "donde": "Memorias UdeA 2024, cap. 11",
   "texto": "hay una reducción importante en la capacidad residual funcional de hasta 500 mL (aproximadamente un 20%) a término"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: aumenta durante el embarazo.",
  "No: se mantiene casi igual.",
  "No: aumenta de 20 a 40 %.",
  "Correcta: es la reserva de oxígeno durante la apnea."
 ]
},
{
 "id": "gin-c216",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Desgarro del esfínter anal: clasificación",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Tras un parto con fórceps hay un desgarro perineal. Al explorarlo ves roto cerca del <span class='hy'>70 % del grosor del esfínter anal externo</span>. El esfínter interno y la mucosa anal están íntegros. ¿Qué grado es?",
 "options": [
  "Segundo grado",
  "Tercer grado 3A",
  "Tercer grado 3B",
  "Tercer grado 3C"
 ],
 "correct": 2,
 "whyCorrect": "Es 3B porque compromete más del 50 % del esfínter externo sin lesionar el interno.",
 "pearl": "Si dudas entre dos subtipos, clasifícalo en el grado mayor.",
 "trap": "Llamarlo 3C sin que el esfínter interno esté lesionado.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 197",
   "texto": "ante un desgarro de tercer grado, donde exista alguna duda sobre el subtipo, la RCOG aconseja clasificarlo como el grado superior en lugar"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 198",
   "texto": "Segundo grado Lesión del periné que afecta músculos perineales, pero no el esfínter anal"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 1, p. 198",
   "texto": "3A Menos del 50 % del grosor del esfínter anal externo 3B Más del 50 % del grosor del esfínter anal externo 3C Lesión que compromete tanto el esfínter anal externo como el esfínter anal interno"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el segundo grado respeta el esfínter anal.",
  "No: es menos del 50 % del esfínter externo.",
  "Correcta: más del 50 % con el interno íntegro.",
  "No: exige lesión del esfínter interno."
 ]
},
{
 "id": "gin-c217",
 "tipo": "conducta",
 "topic": "Obstetricia · Desgarro del esfínter anal: periné íntegro",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Primípara que acaba de tener un parto con vacuum. El <span class='hy'>periné se ve íntegro</span> y hay un desgarro vaginal posterior pequeño que no sangra. ¿Qué haces antes de dar por terminada la revisión?",
 "options": [
  "Ecografía transanal",
  "Tacto rectal",
  "Repetir la inspección visual",
  "Manometría anal"
 ],
 "correct": 1,
 "whyCorrect": "El tacto rectal se hace en todas, aunque el periné esté íntegro. Es la forma de detectar en ese momento un ojal rectovaginal o una lesión oculta del esfínter.",
 "pearl": "En el ojal se rompen la vagina y la mucosa anal, con los esfínteres íntegros.",
 "trap": "Dar por sano el esfínter porque la piel perineal está intacta.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, OASIS",
   "texto": "es de vital importancia que el examen sistemático siempre incluya la maniobra de pill-rolling o el tacto rectal, ya que es la única manera de realizar el diagnóstico"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 201",
   "texto": "se debe examinar el periné de todas las mujeres tras un parto vaginal en busca de evidencia de rotura del complejo del esfínter anal"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 201",
   "texto": "Incluso ante un periné intacto, es importante la inspección para detectar perforaciones recto- vaginales obstétricas también conocidas como en ojal o buttom hole (aquellas que comprometen el epitelio vaginal y la mucosa anal sin compromiso de los esfínteres anales)"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 201",
   "texto": "Se debería combinar inspección visual con palpación"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 210",
   "texto": "En las pacientes que se haya reconocido trauma obstétrico, es importante la valoración de la integridad del esfínter anal durante el periodo posparto. Lo anterior se realiza puede realizar mediante diversas técnicas de imagen"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 202",
   "texto": "La realización del examen rectal digital ha sido un punto de controversia a lo largo de los años, ya que algunos autores consideraban que puede tener como consecuencia angustia en las puérperas, especialmente en aquellas con antecedente de agresión sexual, lo cual puede no encontrarse documentado. Sin embargo, la recomendación actual apoyada por diferentes guías y sociedades es su realización sistemática ya que es la única herramienta para diagnóstico temprano de OASIS oculta o con periné intacto"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: la imagen se describe para el seguimiento posparto.",
  "Correcta: detecta lesiones ocultas y ojales rectovaginales.",
  "No: la inspección se combina con palpación.",
  "No: no hace parte del examen inmediato que se describe."
 ]
},
{
 "id": "gin-c218",
 "tipo": "datos",
 "topic": "Obstetricia · Desgarro del esfínter anal: reparación diferida",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "Son las 2 a. m. y una puérpera tiene un desgarro que compromete ambos esfínteres. <span class='hy'>No sangra y está estable</span>. El ginecólogo con experiencia y el quirófano no están disponibles por ahora. ¿Hasta cuánto se puede diferir la reparación sin efectos negativos?",
 "options": [
  "Hasta 6 horas",
  "Hasta 12 horas",
  "Hasta 24 horas",
  "Hasta 48 horas"
 ],
 "correct": 1,
 "whyCorrect": "Si no hay recursos, la reparación puede retrasarse hasta 12 horas sin peores resultados. Es mejor hacerla en quirófano y con personal capacitado.",
 "pearl": "En un ensayo, reparar a las 8 a 12 horas dio la misma continencia al año.",
 "trap": "Reparar de prisa, con mala luz y sin relajación muscular.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 202",
   "texto": "Su tratamiento es la reparación quirúrgica inmediata con el fin de restaurar la continuidad de los esfínteres anales que se encuentren comprometidos"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 202",
   "texto": "En ocasiones puede que los recursos para su reparación inmediata como servicios de anestesia, quirófanos o de personal capacitado, no se encuentren disponibles; ante esta situación se puede retrasar su reparación hasta 12 horas sin efectos negativos (1), en un ECA no se encontraron diferencias en la incontinencia anal o síntomas del piso pélvico entre los grupos (reparación inmediata vs reparación 8 a 12 horas después) a un año de seguimiento"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 202",
   "texto": "Se debe transferir a la paciente a salas de cirugía cuando se identificó una laceración III o IV. Esto asegura una óptima exposición e iluminación, un apropiado equipo y condiciones asépticas."
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 202",
   "texto": "Debemos asegurar la comodidad de la paciente y si es necesario se debe brindar anestesia, la cual puede ser local, regional o general, esto con el fin de asegurar analgesia y relajación muscular."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: el margen descrito es mayor, de hasta 12 horas.",
  "Correcta: es el plazo descrito sin efectos negativos.",
  "No: supera las 12 horas descritas.",
  "No: queda muy por fuera del plazo de 12 horas."
 ]
},
{
 "id": "gin-c219",
 "tipo": "conducta",
 "topic": "Obstetricia · Desgarro del esfínter anal: profilaxis antibiótica",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Vas a reparar en quirófano un desgarro perineal de <span class='hy'>cuarto grado</span>. La paciente no tiene alergias y no recibió antibióticos durante el parto. ¿Qué profilaxis eliges?",
 "options": [
  "Cefazolina más metronidazol",
  "Ampicilina más gentamicina",
  "Metronidazol",
  "Clindamicina en dosis única"
 ],
 "correct": 0,
 "whyCorrect": "Los desgarros de tercer y cuarto grado se tratan como heridas contaminadas y llevan profilaxis: una cefalosporina de segunda generación o cefazolina más metronidazol.",
 "pearl": "Otra opción es una cefalosporina de segunda generación, como la cefoxitina.",
 "trap": "Usar clindamicina sin que haya alergia a la penicilina.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, OASIS",
   "texto": "tratar los desgarros grado III y IV como lesiones contaminadas por lo que se deberían administrar profilaxis antibiótica"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 202",
   "texto": "Cefalosporina de segunda generación cefotetan o cefoxitin. ii. Cefazolina 3gr IV + Metronidazol 500 mg IV."
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 202",
   "texto": "Alergia a penicilina: 1. Clindamicina 900 mg dosis única"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: es uno de los esquemas recomendados.",
  "No: no figura entre los esquemas recomendados.",
  "No: se indica junto con cefazolina, no solo.",
  "No: se reserva para la alergia a penicilina."
 ]
},
{
 "id": "gin-c220",
 "tipo": "datos",
 "topic": "Obstetricia · Desgarro del esfínter anal: ángulo de la episiotomía",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Vas a atender un parto con vacuum en una primípara y decides hacer una <span class='hy'>episiotomía mediolateral</span>. ¿Qué ángulo desde la línea media ayuda a proteger el esfínter anal?",
 "options": [
  "15°",
  "30°",
  "60°",
  "90°"
 ],
 "correct": 2,
 "whyCorrect": "La episiotomía mediolateral se hace a 60° de la línea media, desde la horquilla posterior. Se asocia con menos lesiones del esfínter que la medial.",
 "pearl": "La episiotomía se reserva para casos seleccionados: no se hace de rutina.",
 "trap": "Confundir la técnica mediolateral con la medial, que se asocia con más lesiones del esfínter.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, OASIS",
   "texto": "son realizadas en un ángulo lateral de 60° desde la línea media de la horquilla posterior"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 201",
   "texto": "Episiotomía: la técnica de la episiotomía tiene un papel importante en la incidencia de OASIS, y es menor en las episiotomías medio laterales en comparación con las mediales, por lo que esta debe ser la técnica de elección."
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 201",
   "texto": "la recomendación actual apoyada por la FIGO es su restricción para casos seleccionados en lugar de la episiotomía rutinaria"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: el ángulo descrito es de 60°.",
  "No: el ángulo descrito es de 60°.",
  "Correcta: aleja el corte del esfínter anal.",
  "No: el ángulo descrito es de 60°."
 ]
},
{
 "id": "gin-c221",
 "tipo": "datos",
 "topic": "Obstetricia · Desgarro del esfínter anal: prevención en el expulsivo",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Una gestante de 33 semanas pregunta qué medida tiene <span class='hy'>evidencia para prevenir los desgarros del esfínter</span> en un parto vaginal. ¿Cuál le recomiendas para su parto?",
 "options": [
  "Masaje perineal desde la semana 35",
  "Compresas calientes en el expulsivo",
  "Episiotomía medial",
  "Entrenamiento del piso pélvico"
 ],
 "correct": 1,
 "whyCorrect": "Las compresas calientes en el periné durante la segunda etapa redujeron las lesiones del esfínter a cerca de la mitad (RR 0,48).",
 "pearl": "En nulíparas, el masaje prenatal reduce los desgarros que necesitan sutura, pero no las lesiones del esfínter.",
 "trap": "Atribuir al masaje perineal una protección del esfínter que no se demostró.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, OASIS",
   "texto": "los masajes perineales no logran la prevención de las lesiones obstétricas del esfínter anal"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 199",
   "texto": "En una revisión de Cochrane (16), encontraron reducción de la tasa de laceraciones que requerían sutura en nulíparas con un número necesario a tratar de 15"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 200",
   "texto": "Se ha encontrado una disminución significativa con un RR = 0,48 (IC = 0,28-0,84), con la aplicación de compresas caliente en el periné durante la segunda etapa del trabajo de parto"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 200",
   "texto": "Entrenamiento en los músculos del piso pélvico: Se ha encontrado en un metaanálisis de estudios aleatorizados, que mujeres con continencia que recibieron entrenamiento en los músculos del piso pélvico tuvieron reducción en un 30 % del reporte de incontinencia urinaria en los 6 meses"
  },
  {
   "donde": "Memorias UdeA 2025, OASIS, p. 201",
   "texto": "Episiotomía: la técnica de la episiotomía tiene un papel importante en la incidencia de OASIS, y es menor en las episiotomías medio laterales en comparación con las mediales, por lo que esta debe ser la técnica de elección"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: no redujo las lesiones del esfínter.",
  "Correcta: redujeron las lesiones del esfínter.",
  "No: se asocia con más lesiones del esfínter que la mediolateral.",
  "No: se describe para reducir la incontinencia urinaria, no las lesiones del esfínter."
 ]
},
{
 "id": "gin-c222",
 "tipo": "conducta",
 "topic": "Ginecología · Incontinencia de urgencia: elección del fármaco",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 66 años con incontinencia de urgencia. No mejoró tras 4 meses de entrenamiento vesical y ejercicios del piso pélvico. Tiene <span class='hy'>glaucoma de ángulo cerrado y estreñimiento</span>. PA 122/76 mmHg y residuo posmiccional normal. ¿Qué fármaco eliges?",
 "options": [
  "Oxibutinina",
  "Solifenacina",
  "Estrógeno oral",
  "Mirabegrón"
 ],
 "correct": 3,
 "whyCorrect": "El mirabegrón relaja el detrusor por los receptores beta-3, con eficacia similar y menos sequedad y estreñimiento. Los antimuscarínicos están contraindicados en su glaucoma.",
 "pearl": "El mirabegrón puede subir la presión arterial: hay que controlarla.",
 "trap": "Creer que un antimuscarínico selectivo M3 es seguro en el glaucoma.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia",
   "texto": "Los metaanálisis han demostrado que el mirabegrón tiene una eficacia comparable a la de los anticolinérgicos disponibles, pero con una incidencia significativamente menor de sequedad bucal y estreñimiento"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 139",
   "texto": "Oxibutina Bloquea los receptores muscarínicos del músculo detrusor, reduciendo la contracción involuntaria. 5-10 mg 1-2 veces al día (tabletas) Sequedad bucal, estreñimiento , visión borrosa. Glaucoma, retención urinaria, miastenia gravis."
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 139",
   "texto": "Solifenacina Bloquea los receptores muscarínicos, disminuyendo la contracción del músculo detrusor. 5 mg una vez al día, puede aumentarse a 10 mg. Sequedad bucal, constipación, mareos. Glaucoma, retención urinaria, obstrucción urinaria."
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 138",
   "texto": "Agonistas Beta-3 Adrenérgicos: Estos medicamentos actúan relajando el músculo detrusor mediante la estimulación de los receptores beta-3, lo que permite almacenar un mayor volumen de orina sin un aumento asociado de la presión intradetrusor y ayuda a reducir la urgencia miccional."
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 138",
   "texto": "la terapia hormonal sistémica ha demostrado un efecto adverso sobre la incontinencia"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: es antimuscarínico y el glaucoma lo contraindica.",
  "No: es antimuscarínico y el glaucoma la contraindica.",
  "No: la terapia sistémica empeora la incontinencia.",
  "Correcta: actúa en receptores beta-3, no en los muscarínicos."
 ]
},
{
 "id": "gin-c223",
 "tipo": "conducta",
 "topic": "Ginecología · Incontinencia de urgencia: presión arterial sin control",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 59 años que pierde orina antes de alcanzar el baño, pese a 3 meses de terapia conductual. No tiene glaucoma ni retención. Su PA sigue en <span class='hy'>186/114 mmHg</span> y están ajustando el tratamiento. ¿Qué medicamento para la vejiga puede empezar?",
 "options": [
  "Solifenacina",
  "Mirabegrón",
  "Solifenacina más mirabegrón",
  "Estrógeno oral"
 ],
 "correct": 0,
 "whyCorrect": "La hipertensión no controlada contraindica el mirabegrón. Sin glaucoma ni retención, un antimuscarínico es adecuado.",
 "pearl": "Se prefieren las formulaciones de liberación prolongada o los antimuscarínicos selectivos, por su mejor tolerancia.",
 "trap": "Formular mirabegrón a todas por sus menos efectos anticolinérgicos.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, incontinencia urinaria",
   "texto": "Hipersensibilidad a mirabegron, retención urinaria signiﬁcativa, hipertensión no controlada"
  },
  {
   "donde": "Memorias UdeA 2025, incontinencia urinaria, p. 139",
   "texto": "Solifenacina Bloquea los receptores muscarínicos, disminuyendo la contracción del músculo detrusor. 5 mg una vez al día, puede aumentarse a 10 mg. Sequedad bucal, constipación, mareos. Glaucoma, retención urinaria, obstrucción urinaria."
  },
  {
   "donde": "Memorias UdeA 2025, incontinencia urinaria, p. 138",
   "texto": "la terapia hormonal sistémica ha demostrado un efecto adverso sobre la incontinencia"
  },
  {
   "donde": "Memorias UdeA 2025, incontinencia urinaria, p. 138",
   "texto": "La EUA y la AUA/SUFU recomienda preferir formulaciones de liberación prolongada por su menor tasa de efectos adversos"
  },
  {
   "donde": "Memorias UdeA 2025, incontinencia urinaria, p. 138",
   "texto": "Solifenacina: Selectiva para receptores M3, lo que mejora el perfil de efectos adversos."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: no tiene contraindicaciones para usarla.",
  "No: está contraindicado si la hipertensión no está controlada.",
  "No: el mirabegrón está contraindicado con la presión sin control.",
  "No: la terapia sistémica empeora la incontinencia."
 ]
},
{
 "id": "gin-c224",
 "tipo": "conducta",
 "topic": "Ginecología · Incontinencia de urgencia: deterioro cognitivo",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 84 años con <span class='hy'>demencia moderada</span> que vive con su hija. Moja el pañal porque avisa tarde cuando siente ganas. El uroanálisis es normal y no tiene retención. ¿Qué medida inicial es la más apropiada?",
 "options": [
  "Oxibutinina oral",
  "Ejercicios de piso pélvico",
  "Micción inducida a intervalos regulares",
  "Entrenamiento vesical con distracción"
 ],
 "correct": 2,
 "whyCorrect": "En pacientes con deterioro cognitivo se recomienda la micción inducida: la cuidadora le propone ir al baño a intervalos regulares.",
 "pearl": "El entrenamiento vesical exige colaborar y aplazar el deseo, algo difícil en la demencia.",
 "trap": "Empezar un anticolinérgico, que puede causarle más confusión.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia",
   "texto": "la micción inducida en pacientes con deterioro cognitivo"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 137",
   "texto": "Entrenamiento Muscular del Suelo Pélvico (PFMT): Esta es una estrategia fundamental para fortalecer y mejorar la coordinación de los músculos perineales. Consiste en la contracción y relajación voluntaria y repetitiva de estos músculos"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 136",
   "texto": "El entrenamiento vesical consiste en establecer un patrón de micción controlado, donde la mujer emplea técnicas de distracción para suprimir la sensación de urgencia entre cada visita al baño."
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 137",
   "texto": "Todos los fármacos disponibles causan efectos adversos colinérgicos típicos, incluida sequedad de boca, estreñimiento, visión borrosa"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 138",
   "texto": "somnolencia y confusión. Debido a los efectos adversos"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: los antimuscarínicos pueden causar confusión.",
  "No: exigen contracciones voluntarias y repetidas.",
  "Correcta: es la terapia conductual para el deterioro cognitivo.",
  "No: exige que ella misma suprima la urgencia."
 ]
},
{
 "id": "gin-c225",
 "tipo": "conducta",
 "topic": "Uroginecología · Incontinencia de urgencia: tercera línea",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 52 años con incontinencia de urgencia que no cedió con terapia física, antimuscarínico y mirabegrón, ni con ambos juntos. <span class='hy'>No quiere un dispositivo implantado ni puede ir cada semana</span> a consulta, y acepta sondearse si hiciera falta. ¿Qué ofreces?",
 "options": [
  "Neuromodulación sacra",
  "Estimulación percutánea del nervio tibial",
  "Toxina botulínica en el detrusor",
  "Estrógeno oral"
 ],
 "correct": 2,
 "whyCorrect": "La toxina onabotulínica se inyecta en el detrusor por cistoscopia y su efecto dura de 6 a 12 meses. La estimulación tibial exige sesiones semanales durante 12 semanas y la neuromodulación sacra implanta un electrodo.",
 "pearl": "La toxina puede causar retención urinaria en 4 a 10 % de los casos, y algunas pacientes requieren cateterismo intermitente.",
 "trap": "Ofrecer una opción sin contar con lo que la paciente puede cumplir.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia",
   "texto": "con tasas de retención del 4 % al 10 %, y requerimiento en algunos casos de cateterismo intermitente"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 140",
   "texto": "Se realiza en consultorio, en sesiones de 30 minutos cada una, semanalmente durante 12 semanas"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 140",
   "texto": "La SNM implica la implantación de un electrodo en el foramen S3 para estimular de forma continua la raíz nerviosa sacra."
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 140",
   "texto": "Se administra por vía cistoscópica, generalmente con anestesia local, en dosis de 100 a 200 unidades distribuidas en aproximadamente 20 sitios del músculo detrusor."
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 138",
   "texto": "la terapia hormonal sistémica ha demostrado un efecto adverso sobre la incontinencia"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 140",
   "texto": "Los estudios han demostrado que la BTX es superior al placebo en la mejora de los síntomas de IUU"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 141",
   "texto": "duración del efecto de 6 a 12 meses y eficacia comparable a la SNM a los 2 años de seguimiento."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: implanta un electrodo y ella rechaza dispositivos.",
  "No: exige sesiones semanales y ella no puede asistir.",
  "Correcta: no deja implante ni exige visitas semanales.",
  "No: la terapia sistémica empeora la incontinencia."
 ]
},
{
 "id": "gin-c226",
 "tipo": "conducta",
 "topic": "Ginecología · Incontinencia de urgencia: estudio inicial",
 "difficulty": "basica",
 "src": "udea_gin25",
 "vignette": "Mujer de 47 años que hace 6 meses siente ganas súbitas de orinar y a veces no alcanza a llegar. <span class='hy'>No tiene síntomas neurológicos</span>, dolor ni hematuria. El examen pélvico es normal. ¿Qué examen pides primero?",
 "options": [
  "Urodinamia multicanal",
  "Cistoscopia ambulatoria",
  "Ecografía de vías urinarias",
  "Uroanálisis"
 ],
 "correct": 3,
 "whyCorrect": "El diagnóstico es clínico. El análisis de orina es parte esencial del estudio inicial y se acompaña de un diario miccional de 2 a 3 días.",
 "pearl": "La urodinamia se reserva para dudas, síntomas mixtos, falla del tratamiento o enfermedad neurológica.",
 "trap": "Pedir urodinamia a toda paciente con incontinencia.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia",
   "texto": "El análisis de orina es una parte esencial del diagnóstico inicial para descartar infecciones del tracto urinario"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia",
   "texto": "Un diario miccional de 2 a 3 días puede proporcionar información valiosa"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 135",
   "texto": "En casos seleccionados, se pueden considerar estudios adicionales como la cistoscopia, ecografía abdominal o de vías urinarias y la urodinamia, esta última, útil para confirmar la hiperactividad del detrusor, característica de la IUU. Sus indicaciones son"
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 135",
   "texto": "1. Incertidumbre diagnóstica: Si después de la evaluación inicial persiste la duda del diagnóstico, la urodinamia puede ser útil para descartar otras patologías del tracto urinario inferior."
  },
  {
   "donde": "Memorias UdeA 2025, Incontinencia de urgencia, p. 136",
   "texto": "2. Síntomas mixtos o atípicos: En pacientes con incontinencia mixta o síntomas de vaciado obstructivo. 3. Respuesta inadecuada al tratamiento: Pacientes con falla a los tratamientos conservadores. 4. Trastornos neurológicos."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: se reserva para casos seleccionados.",
  "No: se reserva para casos seleccionados.",
  "No: se reserva para casos seleccionados.",
  "Correcta: es parte esencial del estudio inicial."
 ]
},
{
 "id": "gin-c227",
 "tipo": "diagnostico",
 "topic": "Ginecología · Menopausia: diagnóstico del síndrome genitourinario",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 56 años, última menstruación a los 51. Consulta por ardor vulvar, dispareunia y disuria. Los urocultivos son negativos. La <span class='hy'>vagina se ve pálida y sin rugosidades</span>, sin flujo ni lesiones. Sospechas síndrome genitourinario: ¿en qué se basa su diagnóstico?",
 "options": [
  "La FSH elevada",
  "El estradiol bajo",
  "El índice de maduración vaginal",
  "Los síntomas y los signos"
 ],
 "correct": 3,
 "whyCorrect": "El diagnóstico se hace con síntomas molestos, signos compatibles y exclusión de otras causas. Las hormonas en sangre no lo confirman ni lo descartan.",
 "pearl": "El pH vaginal mayor de 5 y el índice de maduración se usan en estudios, pero no son esenciales en la consulta.",
 "trap": "Pedir FSH y estradiol antes de tratar a la paciente.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario",
   "texto": "Los exámenes en sangre de los niveles de hormonas sexuales no confirman ni excluyen el diagnóstico"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 224",
   "texto": "El diagnóstico requiere que haya síntomas molestos asociados a signos clínicos, en exclusión de otras causas"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 224",
   "texto": "Algunos hallazgos de laboratorio encontrados en el síndrome urogenital son: un pH vaginal aumentado mayor a 5 en ausencia de infecciones o sangre que se correlaciona con la atrofia urogenital y la disminución de los lactobacilos en la menopausia"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 224",
   "texto": "Frecuentemente en los ensayos clínicos se utilizan el pH y el índice de maduración vaginal, pero no son esenciales para realizar el diagnóstico en la práctica clínica."
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 224",
   "texto": "no se ha establecido un nivel por debajo del cual la mayoría de las mujeres desarrollarán el SGM."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: las hormonas en sangre no lo confirman ni lo descartan.",
  "No: no hay un nivel que defina el síndrome.",
  "No: se usa en ensayos, pero no es esencial.",
  "Correcta: hay síntomas, signos y otras causas descartadas."
 ]
},
{
 "id": "gin-c228",
 "tipo": "conducta",
 "topic": "Ginecología · Menopausia: cáncer de mama y síntomas leves",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 53 años en tratamiento con <span class='hy'>anastrozol por cáncer de mama</span>. Tiene resequedad vaginal leve y molestia ocasional en las relaciones. No ha usado ningún tratamiento. ¿Qué le ofreces primero?",
 "options": [
  "Humectante y lubricante",
  "Estriol en crema vaginal",
  "Terapia hormonal combinada",
  "Láser vaginal fraccionado"
 ],
 "correct": 0,
 "whyCorrect": "Los humectantes y lubricantes son la primera línea en los síntomas leves y la opción más usada cuando los estrógenos están contraindicados.",
 "pearl": "El humectante se usa 2 o 3 veces por semana; el lubricante, durante las relaciones.",
 "trap": "Empezar estrógeno vaginal sin probar antes lo no hormonal ni consultar con oncología.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario",
   "texto": "son la primera línea para aquellas con síntomas leves, y son la opción más escogida por aquellas con contraindicación para estrógenos"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 226",
   "texto": "La terapia con estrógenos orales o terapia sistémica combinada de estrógenos y progestágenos no tiene indicación sólo para los síntomas vulvovaginales"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 226",
   "texto": "se usan 2 o 3 veces por semana, de forma independientemente al coito"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 226",
   "texto": "Los lubricantes vaginales y vulvares son no hormonales y se utilizan durante la actividad sexual, para disminuir la incomodidad causada por la fricción durante el coito"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 227",
   "texto": "Sin embargo, las inquietudes en cuanto a su eficacia y seguridad han llevado al FDA, NAMS, ACOG, entre otras organizaciones, a emitir declaraciones de advertencia contra su uso para el tratamiento del SGM"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 226",
   "texto": "en casos seleccionados con mucha sintomatología donde otras terapias no hayan funcionado, en acuerdo con los oncólogos tratantes, y cuando se considere seguro, estas mujeres pueden recibir"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 227",
   "texto": "la menor dosis efectiva vía vaginal según lo recomienda"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: es la primera línea en síntomas leves.",
  "No: se reserva para fallas y de acuerdo con oncología.",
  "No: la vía sistémica no se indica solo por síntomas vulvovaginales.",
  "No: varias sociedades advierten contra su uso para esto."
 ]
},
{
 "id": "gin-c229",
 "tipo": "conducta",
 "topic": "Ginecología · Menopausia: infecciones urinarias recurrentes",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 67 años con <span class='hy'>4 infecciones urinarias en el último año</span>, todas confirmadas con cultivo. Tiene urgencia, resequedad y mucosa vaginal delgada. La ecografía renal es normal y no ha tenido cáncer. ¿Qué tratamiento actúa sobre la causa de fondo?",
 "options": [
  "Estrógeno oral diario",
  "Humectante con ácido hialurónico",
  "Estrógeno vaginal",
  "Oxibutinina"
 ],
 "correct": 2,
 "whyCorrect": "El estrógeno vaginal recupera el epitelio y los lactobacilos y baja el pH. Así disminuyen las infecciones recurrentes y los síntomas urinarios.",
 "pearl": "Como la dosis es baja, no necesita progestágeno aunque tenga útero.",
 "trap": "Repetir ciclos de antibiótico sin tratar la falta de estrógeno local.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario",
   "texto": "además disminuye las infecciones urinarias recurrentes y los síntomas urinarios bajos (frecuencia, urgencia, disuria)"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 226",
   "texto": "La terapia con estrógenos vaginales tópicos mejora significativamente los síntomas de sequedad vaginal, la dispareunia y los síntomas urogenitales, como también mejora la anatomía en los tejidos vaginales, aumenta los lactobacilos y disminuye el pH vaginal"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 226",
   "texto": "Su uso es seguro, la dosis es baja, y por tanto no se requiere el uso concomitante de progestágenos en mujeres con útero."
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 226",
   "texto": "La terapia con estrógenos orales o terapia sistémica combinada de estrógenos y progestágenos no tiene indicación sólo para los síntomas vulvovaginales"
  },
  {
   "donde": "Memorias UdeA 2025, Síndrome genitourinario, p. 226",
   "texto": "disminuyen los síntomas diarios del SGM como la sequedad, y la irritación y mejoran la dispareunia"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: la vía sistémica no se indica solo por síntomas vulvovaginales.",
  "No: el efecto sobre las infecciones se describe con estrógeno.",
  "Correcta: restaura la mucosa y la flora protectora.",
  "No: actúa sobre el detrusor, no sobre la mucosa vaginal."
 ]
},
{
 "id": "gin-c230",
 "tipo": "conducta",
 "topic": "Ginecología · Infertilidad: cuándo empezar el estudio",
 "difficulty": "basica",
 "src": "udea_gin25",
 "vignette": "Mujer de <span class='hy'>37 años que busca embarazo desde hace 7 meses</span>, con relaciones frecuentes y sin anticoncepción. Sus ciclos son regulares y no tiene antecedentes de importancia. ¿Qué le recomiendas?",
 "options": [
  "Esperar a completar 12 meses",
  "Estudiar a la pareja ahora",
  "Inducir la ovulación con letrozol",
  "Remitir a fertilización in vitro"
 ],
 "correct": 1,
 "whyCorrect": "Desde los 35 años, la infertilidad se define tras 6 meses sin embarazo. Se estudia a los dos a la vez.",
 "pearl": "Antes de los 35 años el plazo es de 12 meses, salvo que haya factores de riesgo.",
 "trap": "Aplicar a todas el plazo de 12 meses.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Infertilidad",
   "texto": "o después de 6 meses si la mujer tiene 35 años o más"
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad, p. 166",
   "texto": "Se debería ofrecer una evaluación enfocada en la fertilidad a cualquier paciente que cumpla con lo anterior o que tenga factores de riesgo para sufrir infertilidad"
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad, p. 172",
   "texto": "siempre se deben evaluar de manera simultánea"
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad, p. 171",
   "texto": "Luego de una evaluación integral de los factores causantes de infertilidad, el clínico tendrá una idea clara de las necesidades de cada familia"
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad, p. 166",
   "texto": "La infertilidad se define como la ausencia de embarazo después de 12 meses de relaciones sexuales sin protección en una pareja en que la mujer tiene menos de 35 años"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: ese plazo es para menores de 35 años.",
  "Correcta: ya cumple el criterio por su edad.",
  "No: primero hay que evaluar las causas.",
  "No: primero hay que buscar la causa."
 ]
},
{
 "id": "gin-c231",
 "tipo": "datos",
 "topic": "Ginecología · Infertilidad: progesterona lútea",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "Mujer de 28 años en estudio por infertilidad. Sus ciclos duran <span class='hy'>35 días, con poca variación</span>. Quieres medir la progesterona para confirmar la ovulación. ¿Qué día del ciclo la programas?",
 "options": [
  "Día 3",
  "Día 14",
  "Día 21",
  "Día 28"
 ],
 "correct": 3,
 "whyCorrect": "Se mide cerca de una semana antes de la menstruación esperada. En un ciclo de 35 días corresponde al día 28.",
 "pearl": "Un valor de 3 ng/mL o más es evidencia de ovulación.",
 "trap": "Pedirla el mismo día del ciclo a todas, sin mirar su duración.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Infertilidad",
   "texto": "la medición de progesterona lútea (aproximadamente 1 semana antes del inicio esperado de la menstruación) se puede utilizar como evidencia de ovulación"
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad, p. 168",
   "texto": "La ovulación ocurre aproximadamente 14 días antes del inicio de la menstruación."
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad, p. 169",
   "texto": "Días 2-5 del ciclo (si ciclos regulares) o aleatoriamente junto con niveles de estradiol"
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad, p. 168",
   "texto": "con punto de corte de ≥3 ng/mL"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: es la fase folicular, útil para la FSH.",
  "No: en este ciclo aún no ha ovulado.",
  "No: en este ciclo coincide con la ovulación.",
  "Correcta: es una semana antes de la menstruación esperada."
 ]
},
{
 "id": "gin-c232",
 "tipo": "conducta",
 "topic": "Ginecología · Infertilidad: espermograma alterado",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Pareja con 14 meses de infertilidad. La evaluación de ella es normal. El espermograma de él, tomado con 3 días de abstinencia, muestra <span class='hy'>9 millones de espermatozoides/mL</span>. Él no tiene antecedentes de importancia. ¿Qué sigue?",
 "options": [
  "Repetir el espermograma",
  "Biopsia testicular",
  "Iniciar inseminación intrauterina",
  "Diagnosticar infertilidad inexplicada"
 ],
 "correct": 0,
 "whyCorrect": "Con 9 millones/mL hay oligozoospermia: se confirma con una segunda muestra antes de decidir.",
 "pearl": "El factor masculino interviene hasta en la mitad de los casos.",
 "trap": "Definir un factor masculino con una sola muestra.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Infertilidad, p. 170",
   "texto": "Además, 20 % de los casos pueden tener causas combinadas con afectación simultánea del factor masculino, por lo que en general se considera que hasta el 50 % de los casos requieren intervención a este nivel"
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad, p. 167",
   "texto": "El otro 15 % de los casos se describe como “infertilidad inexplicada” (8), cuando después de toda esta evaluación no se encuentran resultados anormales."
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad",
   "texto": "En algunos casos, los espermogramas inicialmente alterados van a requerir una segunda evaluación"
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad, tabla 2, p. 171",
   "texto": "Concentración 15 millones de espermatozoides/mL (menos de esto indica oligozoospermia)"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: hay que confirmar la alteración.",
  "No: primero hay que confirmar la alteración.",
  "No: primero hay que confirmar la alteración.",
  "No: este espermograma está alterado, así que no es inexplicada."
 ]
},
{
 "id": "gin-c233",
 "tipo": "conducta",
 "topic": "Ginecología · Infertilidad: histerosalpingografía",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 31 años con infertilidad y sin antecedentes pélvicos. La histerosalpingografía informa <span class='hy'>obstrucción tubárica proximal bilateral</span>. En este contexto, el valor predictivo positivo del examen es 38 % y el negativo, 94 %. ¿Cómo procedes?",
 "options": [
  "Diagnosticar factor tubárico",
  "Remitir a fertilización in vitro",
  "Confirmar con otro estudio",
  "Descartar el factor tubárico"
 ],
 "correct": 2,
 "whyCorrect": "Con un valor predictivo positivo de 38 %, la mayoría de las obstrucciones informadas no son reales. Se confirma con otro estudio antes de tratar.",
 "pearl": "En cambio, un resultado normal es confiable: el valor predictivo negativo es 94 %.",
 "trap": "Tomar como definitiva una obstrucción vista en un solo examen.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Infertilidad",
   "texto": "su valor predictivo positivo de 38 % y negativo de 94 %, obliga a utilizar estudios adicionales cuando se detecta una obstrucción tubárica por este medio"
  },
  {
   "donde": "Memorias UdeA 2025, Infertilidad, p. 169",
   "texto": "En caso de evidenciar obstrucción bilateral, se puede considerar un abordaje quirúrgico para restaurar la permeabilidad tubárica que, según el nivel de la obstrucción, podría ser histeroscópico o laparoscópico, o considerar estimulación ovárica con fertilización in vitro (IVF, por sus siglas en inglés)"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: es más probable que sea un falso positivo.",
  "No: primero se confirma la obstrucción.",
  "Correcta: el resultado positivo es poco confiable.",
  "No: un resultado alterado obliga a seguir el estudio."
 ]
},
{
 "id": "gin-c234",
 "tipo": "conducta",
 "topic": "Ginecología · Sangrado posmenopáusico: endometrio delgado",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 57 años, sin menstruación desde los 51. Tuvo <span class='hy'>un solo sangrado escaso</span> hace una semana, que cedió sin tratamiento. No toma hormonas ni tiene factores de riesgo. El cuello es normal. La ecografía transvaginal muestra todo el endometrio, que mide 3 mm, y ella puede volver a control. ¿Qué haces?",
 "options": [
  "Vigilancia clínica",
  "Biopsia con cureta de Pipelle",
  "Dilatación y curetaje",
  "Histeroscopia diagnóstica"
 ],
 "correct": 0,
 "whyCorrect": "Con un episodio único y escaso, endometrio visto completo de hasta 4 mm y sin factores de riesgo, basta la vigilancia: puede volver a control.",
 "pearl": "Si vuelve a sangrar, esa seguridad se pierde y hay que tomar biopsia.",
 "trap": "Tomar biopsia a todas sin mirar el riesgo ni el grosor endometrial.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 163",
   "texto": "si la paciente ha presentado un episodio único de escaso volumen autolimitado, y adicionalmente en la evaluación ecográfica tiene un grosor endometrial de hasta 4 mm, sólo requiere vigilancia"
  },
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 159",
   "texto": "sólo aplica para mujeres con endometrio de hasta 4 mm y con HUA posmenopáusica en episodios iniciales, no recurrentes ni persistentes"
  },
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 163",
   "texto": "en caso de grosor endometrial mayor de 4 mm o no evaluable, por el riesgo significativo de cáncer de endometrio requiere biopsia de endometrio"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: es de bajo riesgo y el endometrio es delgado.",
  "No: con este perfil no es necesaria.",
  "No: es invasiva y no está indicada aquí.",
  "No: en este perfil basta la vigilancia."
 ]
},
{
 "id": "gin-c235",
 "tipo": "conducta",
 "topic": "Ginecología · Sangrado posmenopáusico: episodios repetidos",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 63 años sin factores de riesgo. Hace 5 meses consultó por manchado, el endometrio medía 4 mm y la dejaron en vigilancia. Desde entonces <span class='hy'>ha vuelto a sangrar tres veces</span>. La ecografía de hoy sigue igual y el cuello es normal. ¿Cuál es el paso siguiente?",
 "options": [
  "Repetir la ecografía en 6 meses",
  "Dar estrógeno vaginal",
  "Tomar biopsia de endometrio",
  "Citología cervical y control"
 ],
 "correct": 2,
 "whyCorrect": "El sangrado recurrente obliga a tomar biopsia, aunque el endometrio mida 4 mm o menos.",
 "pearl": "Aunque es poco frecuente, puede haber cáncer sobre un endometrio atrófico.",
 "trap": "Confiar otra vez en el grosor cuando el sangrado ya es recurrente.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico",
   "texto": "sólo aplica para mujeres con endometrio de hasta 4 mm y con HUA posmenopáusica en episodios iniciales, no recurrentes ni persistentes"
  },
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 163",
   "texto": "En cualquier otro caso, el sangrado abundante, recurrente o persistente, o en caso de grosor endometrial mayor de 4 mm o no evaluable, por el riesgo significativo de cáncer de endometrio requiere biopsia de endometrio para descartarlo o confirmarlo."
  },
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 158",
   "texto": "El objetivo primario de la evaluación inicial de una paciente menopáusica con sangrado es descartar cáncer y luego identificar la causa para poder definir un plan de tratamiento"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: retrasa el estudio de un posible cáncer.",
  "No: asume la causa sin haber descartado cáncer.",
  "Correcta: el sangrado recurrente obliga a tomar tejido.",
  "No: el sangrado recurrente requiere biopsia de endometrio."
 ]
},
{
 "id": "gin-c236",
 "tipo": "conducta",
 "topic": "Ginecología · Sangrado posmenopáusico: biopsia benigna que no explica el cuadro",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "A una mujer de 65 años con diabetes le tomaron una biopsia con Pipelle por sangrado. El informe es de tejido benigno. <span class='hy'>Dos meses después sigue sangrando</span> y la ecografía sugiere una lesión focal en la cavidad. ¿Qué haces?",
 "options": [
  "Pedir una resonancia de pelvis",
  "Dar progestágeno por 3 meses",
  "Repetir el Pipelle ahora",
  "Histeroscopia con curetaje"
 ],
 "correct": 3,
 "whyCorrect": "La biopsia con Pipelle es a ciegas y puede no tomar una lesión focal. Si el sangrado persiste, se estudia con histeroscopia y curetaje.",
 "pearl": "La histeroscopia sirve además para resecar un pólipo o un mioma submucoso.",
 "trap": "Descartar cáncer con una biopsia benigna mientras la paciente sigue sangrando.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 159",
   "texto": "como desventajas se ha descrito que es un procedimiento a ciegas que podría obtener muestras de poco volumen y que podría sólo muestrear una porción del endometrio"
  },
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 163",
   "texto": "por ello regularmente van de la mano con una dilatación y curetaje para mejorar su rendimiento diagnóstico."
  },
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 163",
   "texto": "En cualquier otro caso, el sangrado abundante, recurrente o persistente, o en caso de grosor endometrial mayor de 4 mm o no evaluable, por el riesgo significativo de cáncer de endometrio requiere biopsia de endometrio para descartarlo o confirmarlo."
  },
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 162",
   "texto": "La histeroscopia de otra manera es altamente recomendada en pacientes con HUA posmenopáusica, en especial en quienes se sospechan lesiones focales o en quienes se"
  },
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 163",
   "texto": "desea realizar procedimientos excisionales de patologías focales como pólipos o miomas; permite la visión directa del endometrio y toma de muestra dirigidas"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: el sangrado persistente exige tomar tejido, no otra imagen.",
  "No: retrasa el diagnóstico de la lesión.",
  "No: es a ciegas y puede volver a no tomar la lesión.",
  "Correcta: permite ver la lesión y tomar tejido."
 ]
},
{
 "id": "gin-c237",
 "tipo": "datos",
 "topic": "Ginecología · Sangrado posmenopáusico: causa más frecuente",
 "difficulty": "basica",
 "src": "udea_gin25",
 "vignette": "Estudias a un grupo de mujeres con <span class='hy'>sangrado uterino después de la menopausia</span>. La mayoría tuvo un sangrado leve que no se repitió. ¿Cuál es la causa más frecuente?",
 "options": [
  "Pólipo endometrial",
  "Atrofia endometrial",
  "Hiperplasia endometrial",
  "Cáncer de endometrio"
 ],
 "correct": 1,
 "whyCorrect": "La atrofia explica cerca de 60 % de los casos. Suele dar un sangrado leve, autolimitado y no recurrente.",
 "pearl": "El cáncer de endometrio es cerca de 10 %: por eso todo sangrado se estudia.",
 "trap": "Suponer que es atrofia sin haber estudiado a la paciente.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 157",
   "texto": "La causa la causa más común de sangrado uterino anormal posmenopáusico es la atrofia endometrial (60 %) en estos casos el sangrado suele ser leve, autolimitado y no recurrente; otras causas comunes son los pólipos endometriales (25 - 30 %), efectos de la terapia reemplazo hormonal (15- 25 %), hiperplasia endometrial (5-10 %) y cáncer de endometrio (10 %), y un porcentaje menor pero no menos importante son tumores del cuello uterino, trastornos de la coagulación, cervicitis o vaginitis."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: causa de 25 a 30 % de los casos.",
  "Correcta: causa cerca de 60 % de los casos.",
  "No: causa de 5 a 10 % de los casos.",
  "No: causa cerca de 10 % de los casos."
 ]
},
{
 "id": "gin-c238",
 "tipo": "conducta",
 "topic": "Ginecología · Sangrado posmenopáusico: hallazgo sin sangrado",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 60 años, <span class='hy'>sin sangrado desde la menopausia</span>. Una ecografía pedida por dolor de cadera informa endometrio de 6 mm, homogéneo. No toma hormonas ni tamoxifeno y no tiene factores de riesgo. El examen ginecológico es normal. ¿Qué le recomiendas?",
 "options": [
  "Biopsia de endometrio con Pipelle",
  "Histeroscopia para ver la cavidad",
  "Progestágeno y nueva ecografía",
  "Vigilancia clínica"
 ],
 "correct": 3,
 "whyCorrect": "Sin sangrado, no se ha demostrado un grosor que justifique biopsia indiscriminada.",
 "pearl": "Explícale que debe consultar si presenta cualquier sangrado.",
 "trap": "Biopsiar solo por el grosor a una mujer sin síntomas.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico",
   "texto": "Tampoco se ha demostrado que en pacientes posmenopáusicas sin sangrado exista una medida de endometrio que justifique realizar biopsia indiscriminadamente"
  },
  {
   "donde": "Memorias UdeA 2025, Sangrado posmenopáusico, p. 162",
   "texto": "La histeroscopia de otra manera es altamente recomendada en pacientes con HUA posmenopáusica, en especial en quienes se sospechan lesiones focales"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: sin sangrado no se ha demostrado un grosor que la justifique.",
  "No: no hay sangrado ni una lesión focal.",
  "No: no hay sangrado ni una enfermedad demostrada.",
  "Correcta: sin sangrado, el grosor aislado no obliga a biopsia."
 ]
},
{
 "id": "gin-c239",
 "tipo": "conducta",
 "topic": "Ginecología · Terapia hormonal: hipertrigliceridemia",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 53 años, con útero, última menstruación hace 18 meses y <span class='hy'>sofocos que la despiertan cada noche</span>. Triglicéridos 390 mg/dL, sin eventos vasculares ni cáncer. Quiere terapia hormonal. ¿Qué esquema prefieres?",
 "options": [
  "Estrógeno conjugado y medroxiprogesterona",
  "Estradiol oral y didrogesterona",
  "Estradiol transdérmico y progesterona micronizada",
  "Estradiol transdérmico sin progestágeno"
 ],
 "correct": 2,
 "whyCorrect": "La vía transdérmica evita el primer paso por el hígado y no sube los triglicéridos. Como tiene útero, necesita un progestágeno.",
 "pearl": "La vía transdérmica tampoco se ha asociado con más trombosis venosa.",
 "trap": "Escoger bien la vía y olvidar la protección del endometrio.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal",
   "texto": "por lo cual lo debemos evitar en paciente con hipertrigliceridemia"
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 237",
   "texto": "Por lo tanto, en pacientes con algún riesgo cardiovascular como hipertensión arterial, diabetes o hiperlipidemia, se benefician de las formulaciones transdérmicas e intravaginales que evitan el metabolismo de primer paso hepático."
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 237",
   "texto": "Además, sabemos que los orales se asocian con una reducción del LDL, resistencia a la insulina y un aumento de los niveles de HDL, triglicéridos y proteína C reactiva en comparación con el placebo;"
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 237",
   "texto": "mientras que la terapia transdérmica reduce el colesterol total, la resistencia a la insulina y los niveles de triglicéridos en comparación con el placebo."
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 237",
   "texto": "Sabemos que, con el uso adecuado de progestágenos, el riesgo de neoplasia endometrial no aumenta en mujeres con"
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 238",
   "texto": "Los estudios muestran un riesgo bajo o nulo con progesterona micronizada oral, acetato de noretindrona en dosis bajas y didrogesterona, por lo cual hoy se tienen como las más seguras tanto a nivel cardiovascular y protección mamaria"
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 237",
   "texto": "Dos metaanálisis de estudios principalmente observacionales con algunos ensayos clínicos aleatorizados mostraron que el estradiol transdérmico no está asociado con un mayor riesgo de tromboembolia venosa"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el estrógeno oral sube los triglicéridos.",
  "No: el estrógeno oral sube los triglicéridos.",
  "Correcta: no sube los triglicéridos y protege el endometrio.",
  "No: tiene útero y necesita un progestágeno."
 ]
},
{
 "id": "gin-c240",
 "tipo": "conducta",
 "topic": "Ginecología · Terapia hormonal: insuficiencia ovárica prematura",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 35 años con <span class='hy'>insuficiencia ovárica prematura</span> confirmada. Tiene pocos sofocos y ninguna contraindicación para hormonas. Pregunta si necesita tratamiento y por cuánto tiempo. ¿Qué le recomiendas?",
 "options": [
  "Terapia hormonal hasta la edad habitual de la menopausia",
  "Terapia hormonal hasta que cedan los sofocos",
  "Terapia hormonal durante 5 años",
  "Calcio y vitamina D"
 ],
 "correct": 0,
 "whyCorrect": "La terapia repone lo que el ovario dejó de producir. Se mantiene hasta la edad promedio de la menopausia para proteger el hueso y el corazón, aunque haya pocos síntomas.",
 "pearl": "Suele necesitar dosis de estrógeno más altas que las mujeres cercanas a la edad de la menopausia.",
 "trap": "Tratarla como una menopausia natural y suspender al ceder los sofocos.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal",
   "texto": "debe tratarse hasta la edad promedio de la menopausia"
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 235",
   "texto": "Se necesitan dosis más altas de estrógeno (1,25 - 2 mg) que las que se usarían para tratar los síntomas en mujeres más cercanas a la edad promedio de la menopausia"
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 234",
   "texto": "y pueden obtener beneficios significativos en la calidad de vida del alivio de los síntomas y prevención de deterioro óseo precoz y enfermedad cardiovascular prematura"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: protege el hueso y el sistema cardiovascular.",
  "No: la indicación no depende solo de los sofocos.",
  "No: ese límite la deja sin protección muy joven.",
  "No: no corrige la falta de estrógeno."
 ]
},
{
 "id": "gin-c241",
 "tipo": "conducta",
 "topic": "Ginecología · Terapia hormonal: prevención de enfermedades crónicas",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 69 años, sana y <span class='hy'>sin sofocos ni síntomas vaginales</span>. Su densitometría es normal. Leyó que las hormonas previenen el infarto y la demencia y te pide que se las formules. ¿Qué le respondes?",
 "options": [
  "Sí, si se usa la vía transdérmica",
  "Sí, si su riesgo es bajo",
  "No, debió empezarla antes de los 60",
  "No, no se indica para prevenirlas"
 ],
 "correct": 3,
 "whyCorrect": "La evidencia no apoya la terapia hormonal para prevenir enfermedad coronaria, ataque cerebrovascular o demencia. A su edad, además, los riesgos son mayores.",
 "pearl": "El mejor balance se logra antes de los 60 años o en los primeros 10 años de menopausia.",
 "trap": "Usar la terapia hormonal como tratamiento antienvejecimiento.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal",
   "texto": "no respaldan la terapia hormonal menopáusica para prevenir enfermedades crónicas"
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 233",
   "texto": "El uso de terapia hormonal no debe considerarse una estrategia antienvejecimiento."
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 233",
   "texto": "las mujeres menores de 60 años tuvieron una relación beneficio-riesgo más favorable que las mujeres de 60 a 69 años o de 70 a 79 años."
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 233",
   "texto": "por lo cual hoy se acepta por las diferentes sociedades académicas la “ventana de oportunidad” de tratar a las mujeres menores de 60 años o en los 10 años consiguientes a su último periodo menstrual."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: no se respalda su uso para prevenir enfermedades crónicas.",
  "No: un riesgo bajo no crea una indicación preventiva.",
  "No: empezar antes tampoco se respalda para prevenir esas enfermedades.",
  "Correcta: no tiene síntomas ni otra indicación."
 ]
},
{
 "id": "gin-c242",
 "tipo": "conducta",
 "topic": "Ginecología · Terapia hormonal: mujer sin útero",
 "difficulty": "basica",
 "src": "udea_gin25",
 "vignette": "Mujer de 51 años a quien le hicieron una <span class='hy'>histerectomía por miomas</span> a los 46. Desde hace 8 meses tiene bochornos intensos y duerme mal. No tiene contraindicaciones para hormonas. ¿Qué le formulas?",
 "options": [
  "Estrógeno con progestágeno continuo",
  "Estrógeno con progestágeno cíclico",
  "Progestágeno sin estrógeno",
  "Estrógeno sin progestágeno"
 ],
 "correct": 3,
 "whyCorrect": "El progestágeno se agrega para proteger el endometrio. Sin útero basta el estrógeno.",
 "pearl": "En mujeres sin útero, el estrógeno solo no aumentó de forma relevante el riesgo de cáncer de mama.",
 "trap": "Agregar por costumbre un progestágeno que no necesita.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal",
   "texto": "Las mujeres sin útero que reciben TH sólo con estrógenos no tienen un mayor riesgo clínicamente significativo de cáncer de mama"
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 232",
   "texto": "Los estrógenos se consideran el estándar de referencia para el tratamiento de los síntomas vasomotores y vaginales en pacientes sin contraindicaciones, que están interesadas en tomar terapia hormonal."
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 238",
   "texto": "y esta es la razón por lo cual los adicionamos a la THM desde los años 70s."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: no hay endometrio que proteger.",
  "No: no hay endometrio que proteger.",
  "No: el estrógeno es el tratamiento de elección.",
  "Correcta: controla los bochornos y basta sin útero."
 ]
},
{
 "id": "gin-c243",
 "tipo": "conducta",
 "topic": "Ginecología · Terapia hormonal: necesidad de anticoncepción",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 47 años con ciclos cada 40 a 70 días y bochornos. Empezó <span class='hy'>terapia hormonal hace un mes</span>. Tiene vida sexual activa y pregunta si la terapia le basta para evitar un embarazo. ¿Qué le respondes?",
 "options": [
  "La terapia hormonal ya la protege",
  "Quedará protegida desde el tercer mes",
  "Todavía necesita un anticonceptivo",
  "A su edad ya no necesita anticoncepción"
 ],
 "correct": 2,
 "whyCorrect": "La terapia hormonal rara vez suprime la ovulación. En la perimenopausia puede haber ovulación hasta la última menstruación.",
 "pearl": "El dispositivo de levonorgestrel también da anticoncepción, aunque no en todos los países está autorizado para proteger el endometrio.",
 "trap": "Confundir las dosis de la terapia hormonal con las de un anticonceptivo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal",
   "texto": "La terapia hormonal no debe utilizarse como anticoncepción, ya que rara vez suprime la ovulación o altera sustancialmente el moco cervical"
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 235",
   "texto": "Durante la perimenopausia, las mujeres pueden ovular hasta su última menstruación."
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 236",
   "texto": "Los ACO (Anticonceptivos orales) contienen etinilestradiol, que se asocia con tasas más altas de tromboembolia venosa y accidente cerebrovascular en comparación con el estradiol y los CEE utilizados en la terapia hormonal"
  },
  {
   "donde": "Memorias UdeA 2025, Terapia hormonal, p. 238",
   "texto": "Otra opción para pacientes intolerantes al progestágeno sería un dispositivo intrauterino de levonorgestrel, eficaz además de anticoncepción, aunque no está autorizado para la protección endometrial en todos los países"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: rara vez suprime la ovulación.",
  "No: la terapia no sirve como anticonceptivo.",
  "Correcta: todavía puede ovular y quedar en embarazo.",
  "No: puede ovular hasta la última menstruación."
 ]
},
{
 "id": "gin-c244",
 "tipo": "conducta",
 "topic": "Ginecología · Terapia hormonal: sangrado antes de iniciarla",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 58 años que pide terapia hormonal por sofocos. Al interrogarla cuenta <span class='hy'>dos sangrados vaginales en el último mes</span>, que no consultó. Su última menstruación fue hace 6 años. PA 120/76 mmHg. ¿Qué haces primero?",
 "options": [
  "Iniciar estradiol transdérmico y progesterona",
  "Medir FSH para confirmar la menopausia",
  "Iniciar un progestágeno continuo",
  "Pedir ecografía transvaginal"
 ],
 "correct": 3,
 "whyCorrect": "El sangrado vaginal sin explicación contraindica la terapia. Se empieza por la ecografía transvaginal y, como el sangrado se repitió, también hace falta biopsia de endometrio antes de pensar en hormonas.",
 "pearl": "La terapia hormonal conlleva riesgo de ataque cerebrovascular, enfermedad cardiovascular, cáncer de mama y tromboembolia venosa.",
 "trap": "Atribuir el sangrado a la menopausia y tratarlo con hormonas.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, sangrado uterino y terapia hormonal",
   "texto": "Sangrado vaginal inexplicable"
  },
  {
   "donde": "Memorias UdeA 2025, sangrado uterino y terapia hormonal, p. 158",
   "texto": "Cualquier sangrado anormal en la menopausia debe ser estudiado cuidadosamente debido a que puede ser la manifestación primaria de cánceres ginecológicos como el de endometrio y en Colombia puede ser manifestación común de cáncer de cuello uterino"
  },
  {
   "donde": "Memorias UdeA 2025, sangrado uterino y terapia hormonal, p. 232",
   "texto": "Sin embargo, la THM conlleva riesgos que son bien conocidos, incluido el riesgo de accidente cerebrovascular, enfermedad cardiovascular, cáncer de mama y tromboembolia venosa"
  },
  {
   "donde": "Memorias UdeA 2025, sangrado uterino y terapia hormonal, p. 230",
   "texto": "La menopausia es un proceso fisiológico normal en la mujer que implica la desaparición de las menstruaciones. El término se deriva de las palabras griegas: men (mes) y pausis (cesación), se considera como la fecha del último ciclo menstrual de la mujer, por lo tanto, su diagnóstico se hace en forma retrospectiva, un año posterior a este momento."
  },
  {
   "donde": "Memorias UdeA 2025, sangrado uterino y terapia hormonal, p. 158",
   "texto": "Debido a esto la ACOG ha recomendado utilizar la ecografía transvaginal como evaluación inicial apropiada para pacientes con sangrado uterino posmenopáusico"
  },
  {
   "donde": "Memorias UdeA 2025, sangrado uterino y terapia hormonal, p. 163",
   "texto": "En cualquier otro caso, el sangrado abundante, recurrente o persistente, o en caso de grosor endometrial mayor de 4 mm o no evaluable, por el riesgo significativo de cáncer de endometrio requiere biopsia de endometrio para descartarlo o confirmarlo."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: el sangrado sin explicación la contraindica.",
  "No: ya lleva 6 años sin menstruar.",
  "No: el sangrado sin explicación contraindica la terapia.",
  "Correcta: es el primer paso para estudiar el sangrado."
 ]
},
{
 "id": "gin-c245",
 "tipo": "conducta",
 "topic": "Obstetricia · Tiroides en el embarazo: Graves en el primer trimestre",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer con enfermedad de Graves controlada con <span class='hy'>metimazol</span>. Consulta con prueba de embarazo positiva; tiene 6 semanas. TSH 0,05 mUI/L y T4 libre apenas por encima del rango. ¿Qué haces con el tratamiento?",
 "options": [
  "Cambiar a propiltiouracilo",
  "Continuar con metimazol",
  "Dar yodo radiactivo",
  "Programar una tiroidectomía"
 ],
 "correct": 0,
 "whyCorrect": "En el primer trimestre se evita el metimazol por su riesgo de malformaciones y se prefiere el propiltiouracilo.",
 "pearl": "Más adelante se puede volver al metimazol, porque el propiltiouracilo es más tóxico para el hígado.",
 "trap": "Dejar el metimazol porque ya tenía bien controlada la enfermedad.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea",
   "texto": "se evita el metimazol durante el primer trimestre debido a los posibles efectos teratogénicos, y se prefiere el propiltiouracilo (PTU) al comienzo del embarazo"
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 153",
   "texto": "El yodo radioactivo está contraindicado durante el embarazo debido a sus posibles efectos teratogénicos"
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 152",
   "texto": "La tiroidectomía rara vez es el tratamiento de primera línea para el hipertiroidismo en el embarazo, pero puede estar indicada en situaciones específicas, como cuando hay un bocio grande o sospecha de malignidad."
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 152",
   "texto": "Si se considera necesaria la cirugía, generalmente se realiza en el segundo trimestre para minimizar los riesgos tanto para la madre"
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 152",
   "texto": "A medida que avanza el embarazo, se puede considerar el cambio a metimazol debido a su menor riesgo de toxicidad hepática en comparación con PTU."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: es el antitiroideo preferido en el primer trimestre.",
  "No: tiene riesgo teratogénico en esta etapa.",
  "No: está contraindicado en el embarazo.",
  "No: rara vez es la primera opción; se prefiere el segundo trimestre."
 ]
},
{
 "id": "gin-c246",
 "tipo": "conducta",
 "topic": "Obstetricia · Tiroides en el embarazo: hiperémesis con TSH suprimida",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Gestante de 10 semanas con vómito incoercible, cetonuria y pérdida de 6 % del peso. <span class='hy'>TSH 0,02 mUI/L, T4 libre alta y TrAb negativos</span>. No tiene bocio ni signos oculares. Además de hidratar y dar antieméticos, ¿qué haces con la tiroides?",
 "options": [
  "Iniciar propiltiouracilo",
  "Iniciar metimazol",
  "Dar solución de yodo",
  "Observar sin antitiroideos"
 ],
 "correct": 3,
 "whyCorrect": "La hCG estimula el receptor de TSH y causa una tirotoxicosis pasajera. Los TrAb negativos van en contra de Graves.",
 "pearl": "Suele resolverse sola cerca de la semana 20.",
 "trap": "Diagnosticar Graves solo por la TSH suprimida.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea",
   "texto": "No requiere uso de antitiroideos de forma rutinaria y se resuelve sola cerca de la semana 20"
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 153",
   "texto": "La estimulación sobre el receptor de TSH por la subunidad beta de la β-HCG incrementa los valores de T4 libre que no alcanzan a ser compensados por el incremento de la globulina transportadora de hormonas tiroideas, y sobreviene manifestaciones de tirotoxicosis."
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 153",
   "texto": "Se caracteriza por TSH suprimida con T4 alta, pero anticuerpos contra receptor de TSH (TrAbs) negativos. Se debe dar el soporte de hidratación, nutrición y antieméticos necesario hasta la resolución de los síntomas."
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 152",
   "texto": "se evita el metimazol durante el primer trimestre debido a los posibles efectos teratogénicos"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: no es enfermedad de Graves.",
  "No: no lo necesita y es teratogénico en esta etapa.",
  "No: el manejo es de soporte, sin antitiroideos.",
  "Correcta: es pasajera y se maneja con soporte."
 ]
},
{
 "id": "gin-c247",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Tiroides en el embarazo: confirmar la causa del hipertiroidismo",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Gestante de 22 semanas con temblor, palpitaciones y bocio difuso. TSH indetectable y T4 libre al doble del límite. No ha tenido vómito. ¿Qué examen pides para <span class='hy'>confirmar enfermedad de Graves</span>?",
 "options": [
  "Gammagrafía tiroidea con tecnecio",
  "Anticuerpos contra el receptor de TSH",
  "Captación de yodo radiactivo",
  "Anticuerpos antiperoxidasa"
 ],
 "correct": 1,
 "whyCorrect": "Los TrAb positivos confirman la enfermedad de Graves sin exponer al feto a radiación.",
 "pearl": "En la ecografía Doppler, un aumento difuso y marcado de la vascularización también orienta a Graves.",
 "trap": "Pedir una gammagrafía, como en la mujer que no está en embarazo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea",
   "texto": "se debe medir lo TrAbs (anticuerpos contra el receptor de TSH), si son positivos confirman enfermedad de Graves"
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 152",
   "texto": "No se debe hacer gammagrafía tiroidea en embarazo dados los riesgos asociados con la exposición a la radiación y se puede realizar el diagnóstico con otras herramientas."
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 153",
   "texto": "El yodo radioactivo está contraindicado durante el embarazo debido a sus posibles efectos teratogénicos"
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 150",
   "texto": "anti-tiro peroxidasa (anti-TPO) que son los más frecuentes en tiroiditis de Hashimoto"
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 152",
   "texto": "El patrón de aumento marcado y difuso en la vascularización (infierno tiroideo) es muy característico de la enfermedad de Graves"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: expone al feto a radiación.",
  "Correcta: son específicos y no irradian.",
  "No: el yodo radiactivo está contraindicado.",
  "No: son los anticuerpos propios de la tiroiditis de Hashimoto."
 ]
},
{
 "id": "gin-c248",
 "tipo": "conducta",
 "topic": "Obstetricia · Tiroides en el embarazo: levotiroxina que no hace efecto",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Gestante de 18 semanas que venía bien controlada con levotiroxina. Hace 6 semanas empezó calcio y sulfato ferroso y <span class='hy'>toma todo junto al desayuno</span>. La TSH subió de 2,1 a 6,8 mUI/L. No olvida las dosis. ¿Cómo debe tomar la levotiroxina frente a los suplementos?",
 "options": [
  "Separada 30 minutos de ellos",
  "Separada 1 hora de ellos",
  "Separada 2 horas de ellos",
  "Separada 4 horas de ellos"
 ],
 "correct": 3,
 "whyCorrect": "El calcio y el hierro interfieren con la absorción de la levotiroxina. Debe separarse al menos 3 horas de ellos, así que 4 horas cumple, y tomarse con el estómago vacío.",
 "pearl": "También puede tomarla de noche, 3 horas después de cenar.",
 "trap": "Confundir el margen con el desayuno con el margen con el calcio y el hierro.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea",
   "texto": "Debe separarse al menos 3 horas de los suplementos de calcio y de hierro para evitar interferencias en su absorción"
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 151",
   "texto": "La levotiroxina debe tomarse con estómago vacío, preferiblemente en ayunas, 30 a 60 minutos antes de desayunar, pero también puede consumirse en la noche 3 horas después de cenar."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: 30 a 60 minutos es el margen con el desayuno, no con los suplementos.",
  "No: con calcio y hierro la separación mínima es de 3 horas.",
  "No: no alcanza la separación mínima de 3 horas.",
  "Correcta: cumple la separación mínima de 3 horas con los suplementos."
 ]
},
{
 "id": "gin-c249",
 "tipo": "conducta",
 "topic": "Obstetricia · Tiroides en el embarazo: levotiroxina después del parto",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "En el primer trimestre le hallaron TSH de 5,4 mUI/L persistente, con <span class='hy'>anti-TPO negativos</span>, y recibió levotiroxina 50 µg/día. No tenía enfermedad tiroidea previa. Acaba de tener un parto normal y la TSH es 1,9 mUI/L. ¿Qué haces?",
 "options": [
  "Mantener 50 µg al día",
  "Reducir a 25 µg y medir TSH en 6 semanas",
  "Reducir la dosis en 30 %",
  "Suspenderla y medir la TSH en 6 a 8 semanas"
 ],
 "correct": 3,
 "whyCorrect": "Si la TSH estuvo entre 4 y 10, los anti-TPO son negativos y la dosis es de 50 µg o menos, se suspende y se reevalúa.",
 "pearl": "Si la TSH fue mayor de 10 o los anti-TPO son positivos, se reduce la dosis en 30 %.",
 "trap": "Dejar tratamiento permanente por una alteración que apareció en el embarazo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 151",
   "texto": "Si el diagnóstico del hipotiroidismo fue nuevo durante el embarazo, pero tuvo TSH mayor de 10 o tiene anti TPO positivos, debe reducirse la dosis en 30 % y si el diagnóstico fue por TSH entre 4 y 10 mUI/L, con anticuerpo anti TPO negativos y dosis de levotiroxina de 50 ug/ día o menos debe suspender la levotiroxina y reevaluar TSH en 6 a 8 semanas para definir la necesidad de continuar tratamiento."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: con estos datos se indica suspenderla.",
  "No: con esta dosis y estos datos se suspende.",
  "No: aplica con anti-TPO positivos o TSH mayor de 10.",
  "Correcta: cumple las condiciones para suspenderla."
 ]
},
{
 "id": "gin-c250",
 "tipo": "datos",
 "topic": "Obstetricia · Tiroides en el embarazo: yodo radiactivo y embarazo futuro",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 29 años que recibió <span class='hy'>yodo radiactivo</span> por enfermedad de Graves hace un mes. Quiere quedar en embarazo pronto. ¿Cuánto tiempo mínimo debe esperar desde el tratamiento?",
 "options": [
  "1 mes",
  "3 meses",
  "6 meses",
  "12 meses"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda que hayan pasado 6 meses desde el yodo radiactivo antes de buscar embarazo.",
 "pearl": "Durante el embarazo el yodo radiactivo está contraindicado por sus posibles efectos teratogénicos.",
 "trap": "Autorizar el embarazo apenas se normaliza la T4.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea",
   "texto": "En pacientes que recibieron yodo radioactivo preconcepcional se recomienda haber pasado 6 meses"
  },
  {
   "donde": "Memorias UdeA 2025, Disfunción tiroidea, p. 153",
   "texto": "El yodo radioactivo está contraindicado durante el embarazo debido a sus posibles efectos teratogénicos"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: es menor que el plazo recomendado.",
  "No: es menor que el plazo recomendado.",
  "Correcta: es el plazo recomendado.",
  "No: supera el plazo mínimo recomendado."
 ]
},
{
 "id": "gin-c251",
 "tipo": "conducta",
 "topic": "Anticoncepción · Epilepsia con carbamazepina",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 24 años con epilepsia, sin crisis desde hace 2 años con <span class='hy'>carbamazepina</span>. No quiere cambiarla ni aceptar un dispositivo intrauterino. ¿Qué método conserva su eficacia con ese medicamento?",
 "options": [
  "Píldora combinada",
  "Medroxiprogesterona trimestral",
  "Píldora de solo progestágeno",
  "Anillo vaginal"
 ],
 "correct": 1,
 "whyCorrect": "La carbamazepina induce enzimas hepáticas y reduce la eficacia de estrógenos y progestinas. La medroxiprogesterona de depósito es segura con cualquier anticrisis.",
 "pearl": "Los dispositivos intrauterinos tampoco interactúan y son los métodos de elección.",
 "trap": "Creer que toda opción de solo progestágeno es confiable con inductores enzimáticos.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales",
   "texto": "El DMPA es seguro en mujeres que toman cualquier medicamento antiepiléptico"
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 78",
   "texto": "Los FAE inductores de enzimas hepáticas P450, como la carbamazepina, fenitoína y topiramato, aceleran el metabolismo de los estrógenos y progestinas, reduciendo su eficacia anticonceptiva"
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 78",
   "texto": "Las píldoras de sólo progestina no se aconsejan en mujeres que ingieren FAE inductores enzimáticos, pero son una alternativa adecuada en aquellas que reciben lamotrigina."
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 79",
   "texto": "Los DIU de cobre y de LNG son considerados los métodos anticonceptivos de elección debido a que ofrecen una alta eficacia anticonceptiva y no interactúan con los medicamentos antiepilépticos."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el inductor reduce su eficacia.",
  "Correcta: no pierde eficacia con el inductor.",
  "No: el inductor reduce su eficacia.",
  "No: el inductor reduce su eficacia."
 ]
},
{
 "id": "gin-c252",
 "tipo": "diagnostico",
 "topic": "Anticoncepción · Lamotrigina y píldora combinada",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "Mujer de 27 años con epilepsia bien controlada con <span class='hy'>lamotrigina</span>. Empezó un anticonceptivo oral combinado hace 5 semanas y ha tenido 3 crisis. No ha olvidado dosis ni trasnochado. ¿Cuál es la explicación más probable?",
 "options": [
  "La epilepsia se volvió resistente a la lamotrigina",
  "El progestágeno causa convulsiones",
  "El estrógeno bajó los niveles de lamotrigina",
  "El anticonceptivo elevó los niveles de lamotrigina"
 ],
 "correct": 2,
 "whyCorrect": "Los anticonceptivos con estrógeno bajan la concentración de lamotrigina y pueden desencadenar crisis.",
 "pearl": "Con lamotrigina son buenas opciones la píldora de solo progestágeno o un dispositivo intrauterino.",
 "trap": "Buscar solo si el antiepiléptico daña el anticonceptivo, y no lo contrario.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales",
   "texto": "como la lamotrigina, disminuyen su biodisponibilidad al combinarse con AHC, lo que incrementa el riesgo de convulsiones"
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 78",
   "texto": "Las píldoras de sólo progestina no se aconsejan en mujeres que ingieren FAE inductores enzimáticos, pero son una alternativa adecuada en aquellas que reciben lamotrigina."
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 79",
   "texto": "Los DIU de cobre y de LNG son considerados los métodos anticonceptivos de elección debido a que ofrecen una alta eficacia anticonceptiva y no interactúan con los medicamentos antiepilépticos."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: estaba controlada y las crisis empiezan con el anticonceptivo, que reduce la lamotrigina.",
  "No: la píldora de solo progestágeno es adecuada con lamotrigina.",
  "Correcta: la interacción reduce la lamotrigina.",
  "No: ocurre lo contrario."
 ]
},
{
 "id": "gin-c253",
 "tipo": "conducta",
 "topic": "Anticoncepción · Lupus con antifosfolípidos",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 31 años con lupus inactivo y <span class='hy'>anticuerpos antifosfolípidos positivos</span> en dos mediciones. Nunca ha tenido trombosis. Sus plaquetas son normales y sus menstruaciones, escasas. ¿Qué método tiene menos restricciones para ella?",
 "options": [
  "Dispositivo intrauterino de cobre",
  "Medroxiprogesterona trimestral",
  "Parche anticonceptivo",
  "Píldora combinada en dosis baja"
 ],
 "correct": 0,
 "whyCorrect": "Con antifosfolípidos positivos, el dispositivo de cobre es categoría 1. Los combinados son categoría 4 y la medroxiprogesterona, 3.",
 "pearl": "El implante y el dispositivo de levonorgestrel son categoría 2.",
 "trap": "Formular estrógeno porque el lupus está inactivo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales",
   "texto": "Los métodos LARC, especialmente el DIU-Cu, son los métodos preferidos debido a su nulo impacto sobre la enfermedad"
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 81",
   "texto": "Anticuerpos antifosfolípidos positivos (o desconocidos) 4 2 3 2 2 1"
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 80",
   "texto": "o Los AHC están absolutamente contraindicados."
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 80",
   "texto": "los métodos sólo con progestina (píldoras, implantes, DIU-LNG) son más seguros, aunque el DMPA debe usarse con precaución debido a su posible relación con trombosis"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: no tiene hormonas y es categoría 1.",
  "No: es categoría 3 por su posible relación con trombosis.",
  "No: tiene estrógeno, categoría 4.",
  "No: los combinados con estrógeno son categoría 4."
 ]
},
{
 "id": "gin-c254",
 "tipo": "conducta",
 "topic": "Anticoncepción · Trombocitopenia grave",
 "difficulty": "avanzada",
 "src": "udea_gin25",
 "vignette": "Mujer de 26 años con trombocitopenia inmune y <span class='hy'>plaquetas en 18.000/µL</span>. Sus menstruaciones son muy abundantes y tiene anemia. Los anticuerpos antifosfolípidos son negativos. ¿Qué método la protege del embarazo y ayuda más con el sangrado?",
 "options": [
  "Dispositivo de cobre",
  "Medroxiprogesterona trimestral",
  "Implante de etonogestrel",
  "Dispositivo de levonorgestrel"
 ],
 "correct": 3,
 "whyCorrect": "El dispositivo de levonorgestrel reduce el sangrado menstrual. El de cobre puede aumentarlo y, como la medroxiprogesterona, es categoría 3.",
 "pearl": "Con anticuerpos antifosfolípidos se prefiere el cobre, pero no si hay trombocitopenia grave.",
 "trap": "Elegir el cobre por no tener hormonas, sin pensar en el sangrado.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales",
   "texto": "El DIU-LNG es la opción más favorable en estos casos, ya que reduce significativamente el sangrado menstrual"
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 80",
   "texto": "En trombocitopenia grave, el DIU de cobre puede no ser recomendable debido al riesgo de hemorragia uterina."
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 81",
   "texto": "Trombocitopenia grave 2 2 3 2 2 3"
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 80",
   "texto": "Pacientes con aPL positivos o riesgo trombótico elevado: o Los AHC están absolutamente contraindicados. o Los métodos LARC, especialmente el DIU-Cu, son los métodos preferidos debido a su nulo impacto sobre la enfermedad"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: puede aumentar el sangrado menstrual.",
  "No: es categoría 3 con trombocitopenia grave.",
  "No: la reducción significativa del sangrado se describe con el dispositivo de levonorgestrel.",
  "Correcta: es eficaz y reduce el sangrado."
 ]
},
{
 "id": "gin-c255",
 "tipo": "conducta",
 "topic": "Anticoncepción · Emergencia a los 4 días y obesidad",
 "difficulty": "dificil",
 "src": "udea_gin25",
 "vignette": "Mujer de 28 años con <span class='hy'>IMC de 36 kg/m²</span>. Tuvo una relación sin protección hace 100 horas. La prueba de embarazo es negativa y no tiene signos de infección pélvica. Quiere la opción más eficaz. ¿Cuál le ofreces?",
 "options": [
  "Levonorgestrel 1,5 mg",
  "Dispositivo de cobre",
  "Régimen de Yuzpe",
  "Acetato de ulipristal 30 mg"
 ],
 "correct": 1,
 "whyCorrect": "El dispositivo de cobre es el método más eficaz, sirve hasta las 120 horas y no pierde eficacia con la obesidad.",
 "pearl": "Si no lo acepta, la alternativa es el ulipristal, también hasta las 120 horas.",
 "trap": "Dar levonorgestrel a una mujer con obesidad que pide el método más eficaz.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales",
   "texto": "La obesidad reduce la eficacia de la píldora de LNG, pero no afecta significativamente al AU ni al DIU-Cu"
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 82",
   "texto": "Según una revisión de Cochrane (32), el DIU-Cu es el método más eficaz, con una tasa de prevención de más del 99 %, seguida por el acetato de ulipristal (AU), que es más efectivo que la píldora de LNG y mantiene su efectividad hasta 120 horas."
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 82",
   "texto": "DIU-Cu: Es altamente efectivo hasta 120 horas después de una relación sexual sin protección"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: es menos eficaz que el cobre y la obesidad reduce su efecto.",
  "Correcta: es el más eficaz y está dentro de las 120 horas.",
  "No: es menos eficaz que el dispositivo de cobre.",
  "No: sirve en este plazo, pero es menos eficaz que el cobre."
 ]
},
{
 "id": "gin-c256",
 "tipo": "conducta",
 "topic": "Anticoncepción · Vómito tras la píldora de emergencia",
 "difficulty": "basica",
 "src": "udea_gin25",
 "vignette": "Mujer de 20 años que tomó levonorgestrel 1,5 mg a las 12 horas de una relación sin protección. <span class='hy'>Vomitó 90 minutos después</span>. Ya se siente bien. ¿Qué le indicas?",
 "options": [
  "Repetir la dosis completa",
  "No repetir la dosis",
  "Tomar media dosis adicional",
  "Esperar y hacer una prueba en 3 semanas"
 ],
 "correct": 0,
 "whyCorrect": "El vómito en las primeras 3 horas puede reducir la eficacia. Se repite la dosis completa junto con un antiemético.",
 "pearl": "Ofrécele después un método regular.",
 "trap": "Suponer que en 90 minutos ya se absorbió todo.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales",
   "texto": "El vómito en las primeras 3 horas después de la ingesta del AE puede reducir su eficacia, por lo que se recomienda administrar una nueva dosis junto con un medicamento antiemético"
  },
  {
   "donde": "Memorias UdeA 2025, Anticoncepción en condiciones especiales, p. 83",
   "texto": "se debe advertir a las mujeres que la AE no protege contra infecciones de transmisión sexual (ITS) y fomentar la adopción de métodos anticonceptivos regulares con mejor perfil de seguridad y menores efectos secundarios"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: vomitó antes de las 3 horas.",
  "No: el vómito antes de 3 horas puede reducir la eficacia.",
  "No: se administra una dosis nueva completa.",
  "No: se recomienda una nueva dosis ahora."
 ]
},
{
 "id": "gin-c257",
 "tipo": "diagnostico",
 "topic": "Control prenatal · Diabetes gestacional: un solo valor alterado",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Gestante de 26 semanas. Le hacen la curva de tolerancia con 75 g de glucosa: ayunas 86 mg/dL, 1 hora 171 mg/dL y <span class='hy'>2 horas 159 mg/dL</span>. ¿Cómo la interpretas?",
 "options": [
  "Curva normal",
  "Resultado indeterminado",
  "Intolerancia a la glucosa",
  "Diabetes gestacional"
 ],
 "correct": 3,
 "whyCorrect": "En la prueba de un paso basta un valor alterado. El límite es 92 mg/dL en ayunas, 180 a la hora y 153 a las 2 horas.",
 "pearl": "La prueba de un paso con 75 g usa los criterios de la IADPSG, que recomienda la ADA.",
 "trap": "Pedir dos valores alterados en la curva de 75 g.",
 "cita": [
  {
   "donde": "Memorias UdeA 2025, tabla 2 de diabetes gestacional, p. 112",
   "texto": "Ayunas >92 mg/dl 1 hora postcarga >180 mg/dl 2 horas postcarga >153 mg/dl Glicemia Un solo valor alterado hace diagnóstico"
  },
  {
   "donde": "Memorias UdeA 2025, tabla 2 de diabetes gestacional, p. 112",
   "texto": "La American Diabetes Association (ADA) en su publicación Standards of Medical Care in Diabetes – 2025 recomienda los criterios de diagnóstico del IADPSG para optimizar los resultados gestacionales"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el valor de las 2 horas está alterado.",
  "No: un solo valor alterado ya define el resultado.",
  "No: con un valor alterado se diagnostica diabetes gestacional.",
  "Correcta: el valor de las 2 horas supera 153 mg/dL."
 ]
},
{
 "id": "gin-c258",
 "tipo": "conducta",
 "topic": "Hemorragia posparto · Sangrado por desgarro",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Puérpera de 40 minutos con 900 mL de sangrado medido. <span class='hy'>El útero está firme</span> y hay un desgarro del cuello que sangra activamente. FC 118 lpm, PA 96/60 mmHg. Mientras se prepara la sutura, ¿qué medicamento le das?",
 "options": [
  "Metilergonovina intramuscular",
  "Ácido tranexámico intravenoso",
  "Factor VII recombinante intravenoso",
  "Misoprostol rectal"
 ],
 "correct": 1,
 "whyCorrect": "El ácido tranexámico reduce la mortalidad por hemorragia con cualquier causa, no solo con atonía. Se pasa 1 g en 10 minutos.",
 "pearl": "Su efecto baja 10 % por cada 15 minutos de retraso.",
 "trap": "Reservarlo para la atonía o para cuando fallan los uterotónicos.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto, ácido tranexámico",
   "texto": "es una intervención salvadora de vidas que aplica a cualquier paciente con hemorragia postparto, independientemente de la causa"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "el 80 % de las hemorragias postparto son ocasionadas por atonía uterina"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "En él se demostró que la administración de ácido tranexámico disminuye la mortalidad materna secundaria a hemorragia, sin aumentar el riesgo de eventos trombóticos."
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "la dosis de ácido tranexámico es de 1 gramo para administrar durante 10 minutos"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto, ácido tranexámico",
   "texto": "disminuía un 10 % por cada 15 minutos"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "aún la OMS insiste en que no existe evidencia suficiente que respalde su uso de forma sistemática en las pacientes con hemorragia postparto"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el útero ya está firme.",
  "Correcta: sirve sin importar la causa del sangrado.",
  "No: la OMS no ve evidencia suficiente para usarlo de forma sistemática.",
  "No: el útero ya está firme."
 ]
},
{
 "id": "gin-c259",
 "tipo": "datos",
 "topic": "Hemorragia posparto · Ventana del ácido tranexámico",
 "difficulty": "basica",
 "src": "udea_gin26",
 "vignette": "Remiten a una puérpera con hemorragia activa. El hospital de origen <span class='hy'>no le dio ácido tranexámico</span> y debes decidir si aún sirve. ¿A partir de cuántas horas de retraso en su administración ya no se espera beneficio?",
 "options": [
  "1 hora",
  "2 horas",
  "3 horas",
  "6 horas"
 ],
 "correct": 2,
 "whyCorrect": "La eficacia disminuye 10 % por cada 15 minutos de retraso y desaparece después de 3 horas.",
 "pearl": "Sin coágulo que preservar, un antifibrinolítico no tiene sobre qué actuar.",
 "trap": "Dejarlo como último recurso.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "disminuía un 10 % por cada 15 minutos que se retrasara la administración del medicamento, dejándonos sin ningún beneficio luego de 3 horas"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "se necesita una condición sine qua non: la presencia de coágulo"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: aún hay beneficio.",
  "No: aún hay beneficio, aunque menor.",
  "Correcta: es el límite de la ventana.",
  "No: el beneficio ya se perdió."
 ]
},
{
 "id": "gin-c260",
 "tipo": "conducta",
 "topic": "Hemorragia posparto · Persistencia tras la primera dosis",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Puérpera con hemorragia por atonía. Recibió oxitocina y <span class='hy'>ácido tranexámico 1 g hace 35 minutos</span>, a los 20 minutos del parto. El sangrado sigue. ¿Qué haces con el ácido tranexámico?",
 "options": [
  "Dar otro gramo en 10 minutos",
  "Dejar una infusión de 1 g en 8 horas",
  "No dar una segunda dosis",
  "Esperar una hora y repetirlo"
 ],
 "correct": 0,
 "whyCorrect": "Si el sangrado persiste 30 minutos después de la primera dosis, se da una segunda de 1 g en 10 minutos.",
 "pearl": "El estudio WOMAN no encontró más eventos trombóticos.",
 "trap": "Dejar el ácido tranexámico en infusión continua.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "en caso de persistir la hemorragia luego de 30 minutos de haber sido administrado se recomienda administrar una segunda dosis también de 1 gramo para administrar durante 10 minutos"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "No existe evidencia del uso de ácido tranexámico en infusión continua"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "En él se demostró que la administración de ácido tranexámico disminuye la mortalidad materna secundaria a hemorragia, sin aumentar el riesgo de eventos trombóticos."
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "disminuía un 10 % por cada 15 minutos que se retrasara la administración del medicamento, dejándonos sin ningún beneficio luego de 3 horas"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: pasaron más de 30 minutos y sigue sangrando.",
  "No: no hay evidencia de la infusión en esta hemorragia.",
  "No: sigue sangrando pasados 30 minutos y no se halló más trombosis.",
  "No: con 30 minutos de sangrado persistente ya se repite."
 ]
},
{
 "id": "gin-c261",
 "tipo": "conducta",
 "topic": "Hemorragia posparto · Uterotónico en preeclampsia",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Puérpera con preeclampsia, PA de <span class='hy'>128/80 mmHg con labetalol</span>. Tiene atonía y sigue sangrando pese a masaje, oxitocina en dosis correcta y ácido tranexámico. ¿Qué medicamento agregas?",
 "options": [
  "Metilergonovina intramuscular",
  "Factor VII recombinante",
  "Misoprostol",
  "Gluconato de calcio intravenoso"
 ],
 "correct": 2,
 "whyCorrect": "La metilergonovina está contraindicada en todo trastorno hipertensivo, aunque la presión esté controlada. El misoprostol es la alternativa.",
 "pearl": "También se evita la metilergonovina si hay antecedente de ataque cerebrovascular.",
 "trap": "Guiarse por la presión actual y pasar por alto el diagnóstico.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto, metilergonovina",
   "texto": "está contraindicado en pacientes con diagnóstico de trastorno hipertensivo, independientemente de que tengan las cifras tensionales controladas"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto, metilergonovina",
   "texto": "en pacientes con antecedentes de ataque cerebrovascular"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "Misoprostol Este medicamento es una herramienta muy usada … La OMS y la FIGO recomiendan su uso al igual que la metilergonovina como un medicamento de segunda línea"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "Factor VII Esta es una opción que ha venido ganando adeptos … aún la OMS insiste en que no existe evidencia suficiente que respalde su uso de forma sistemática en las pacientes con hemorragia postparto"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto, calcio",
   "texto": "un nivel de calcio ionizado por debajo de 1,16 es un predictor independiente de hemorragia postparto severa, por tanto, se recomendaría hacer reposición del mismo cuando se encuentre por debajo de este nivel"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: tiene un trastorno hipertensivo.",
  "No: la OMS no ve evidencia suficiente para usarlo de forma sistemática.",
  "Correcta: es de segunda línea y no tiene esa contraindicación.",
  "No: se repone cuando el calcio ionizado está bajo."
 ]
},
{
 "id": "gin-c262",
 "tipo": "conducta",
 "topic": "Hemorragia posparto · Fibrinógeno bajo",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Puérpera con hemorragia no masiva que continúa. Hemoglobina 8,6 g/dL, plaquetas 94.000/µL, <span class='hy'>fibrinógeno 90 mg/dL</span> y tiempos de coagulación normales. ¿Qué hemoderivado le transfundes primero?",
 "options": [
  "Glóbulos rojos",
  "Plaquetas",
  "Plasma fresco",
  "Crioprecipitado"
 ],
 "correct": 3,
 "whyCorrect": "El fibrinógeno por debajo de 200 mg/dL se corrige. El crioprecipitado lo aporta en mayor concentración que el plasma y con menos volumen.",
 "pearl": "El fibrinógeno bajo predice hemorragia grave y transfusión masiva.",
 "trap": "Pedir hemoglobina y plaquetas y olvidar el fibrinógeno.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "el punto de corte crítico indicativo de transfusión es 200 mg/dl"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "cuando esta se encuentra por debajo de 7 g/dl, existe la indicación de transfundir unidades de glóbulos rojos"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "cualquier paciente con hemorragia postparto tenga un recuento de plaquetas mayor a 50.000, por tanto, tenerlas por debajo de este rango constituye una indicación de transfundir plaquetas"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "crioprecipitado, que tiene 15 g/l"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "El plasma tiene como desventaja una baja concentración de fibrinógeno, lo cual implica que se requerirían grandes volúmenes para alcanzar el objetivo"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "el fibrinógeno es un predictor independiente de hemorragia severa, transfusión masiva"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la indicación es una hemoglobina menor de 7 g/dL.",
  "No: la indicación es un recuento menor de 50.000/µL.",
  "No: aporta poco fibrinógeno y exige mucho volumen.",
  "Correcta: corrige el fibrinógeno con poco volumen."
 ]
},
{
 "id": "gin-c263",
 "tipo": "conducta",
 "topic": "Hemorragia posparto · Reanimación con líquidos",
 "difficulty": "residencia",
 "src": "res3280",
 "vignette": "Puérpera en choque por hemorragia: FC 128 lpm, PA 82/50 mmHg. Vas a iniciar cristaloides <span class='hy'>mientras llega la sangre</span>. ¿Cómo los administras?",
 "options": [
  "500 mL a 39 °C, reevaluando cada 5 minutos",
  "500 mL a temperatura ambiente, reevaluando cada 15 minutos",
  "1000 mL a 39 °C, reevaluando cada 15 minutos",
  "1000 mL a temperatura ambiente, reevaluando cada 5 minutos"
 ],
 "correct": 0,
 "whyCorrect": "La norma colombiana pide cristaloides a 39 °C en bolos sucesivos de 500 mL, titulando cada 5 minutos la respuesta según los signos de choque.",
 "pearl": "Evita la hipotermia: mantas precalentadas y líquidos a 39 °C.",
 "trap": "Pasar litros de líquido antes de reevaluar.",
 "cita": [
  {
   "donde": "Resolución 3280 de 2018, hemorragia obstétrica",
   "texto": "Reanimar con líquidos endovenosos cristaloides (SSN 0.9% o Hartman) preferentemente a 39 ºC, con bolos iniciales de 500 mL sucesivos titulando cada 5 minutos la respuesta basada en los signos de choque"
  },
  {
   "donde": "Resolución 3280 de 2018, hemorragia obstétrica",
   "texto": "Evitar la hipotermia con sábanas o mantas precalentadas y la administración de todos los líquidos endovenosos (cristaloides) a 39 ºC"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: bolos de 500 mL titulados cada 5 minutos.",
  "No: el líquido va a 39 °C y la respuesta se mide cada 5 minutos.",
  "No: son bolos de 500 mL titulados cada 5 minutos.",
  "No: el líquido va a 39 °C y en bolos de 500 mL."
 ]
},
{
 "id": "gin-c264",
 "tipo": "conducta",
 "topic": "Hemorragia posparto · Calcio tras la transfusión",
 "difficulty": "avanzada",
 "src": "udea_gin26",
 "vignette": "Puérpera que recibió <span class='hy'>7 unidades de glóbulos rojos</span>, plasma y plaquetas. El útero está firme, pero sangra por los sitios de punción. Fibrinógeno 265 mg/dL, plaquetas 88.000/µL, temperatura 36,5 °C, calcio ionizado 0,92 mmol/L. ¿Qué corriges?",
 "options": [
  "El recuento de plaquetas",
  "El nivel de fibrinógeno",
  "El tono uterino con misoprostol",
  "El calcio ionizado"
 ],
 "correct": 3,
 "whyCorrect": "El citrato de los glóbulos rojos atrapa el calcio, necesario para coagular. Se repone si el calcio ionizado es menor de 1,16.",
 "pearl": "Acidosis, hipotermia, coagulopatía e hipocalcemia forman el «diamante de la muerte».",
 "trap": "Seguir transfundiendo sin medir el calcio.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "un nivel de calcio ionizado por debajo de 1,16 es un predictor independiente de hemorragia postparto severa"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "el citrato de sodio que tiene una propiedad muy importante como quelante del calcio; este termina reduciendo la concentración de calcio ionizado lo que lo convierte en un problema para la cascada de la coagulación"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "se recomendaría hacer reposición del mismo cuando se encuentre por debajo de este nivel"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "cualquier paciente con hemorragia postparto tenga un recuento de plaquetas mayor a 50.000, por tanto, tenerlas por debajo de este rango constituye una indicación de transfundir plaquetas"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "el fibrinógeno es un predictor independiente de hemorragia severa, transfusión masiva y requerimiento de intervenciones o procedimientos adicionales (28-30). En todos estos casos, el punto de corte crítico indicativo de transfusión es 200 mg/dl"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "el diamante de la muerte, compuesto por acidosis, hipotermia, coagulopatía e hipocalcemia"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: es mayor de 50.000/µL.",
  "No: es mayor de 200 mg/dL.",
  "No: el útero está firme.",
  "Correcta: está bajo por el citrato de las transfusiones."
 ]
},
{
 "id": "gin-c265",
 "tipo": "diagnostico",
 "topic": "Hemorragia posparto · Dificultad respiratoria tras la transfusión",
 "difficulty": "avanzada",
 "src": "udea_gin26",
 "vignette": "Puérpera de 25 años que recibió 2 unidades de glóbulos rojos. Tres horas después tiene disnea, <span class='hy'>fiebre de 38,3 °C y PA 88/54 mmHg</span>. SpO₂ 84 % e infiltrados bilaterales. No tiene ingurgitación yugular y la función cardiaca es normal en la ecografía. ¿Qué tiene?",
 "options": [
  "Lesión pulmonar aguda por transfusión",
  "Sobrecarga circulatoria por transfusión",
  "Miocardiopatía periparto",
  "Hipocalcemia por citrato"
 ],
 "correct": 0,
 "whyCorrect": "La lesión pulmonar aguda aparece en las primeras 6 horas de la transfusión. Los neutrófilos activados dañan el endotelio y causan fuga capilar y edema.",
 "pearl": "Con un corazón sano, la sobrecarga suele exigir una transfusión masiva.",
 "trap": "Atribuir a sobrecarga todo edema pulmonar tras una transfusión.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "se define clínicamente como el inicio de una lesión pulmonar aguda dentro de las 6 horas posteriores a una transfusión"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "En el TRALI, una transfusión activa neutrófilos, lo que provoca leucostasis pulmonar, daño endotelial, fugas capilares y edema pulmonar"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "En TACO, un aumento moderado del volumen sanguíneo y presión capilar pulmonar suele ser causado por transfusiones, que empujan a pacientes con disfunción cardíaca a edema pulmonar"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "En corazones sanos, generalmente se requiere una transfusión masiva para que ocurra edema hidrostático"
  },
  {
   "donde": "Memorias UdeA 2026, Hemorragia posparto",
   "texto": "el citrato de sodio que tiene una propiedad muy importante como quelante del calcio; este termina reduciendo la concentración de calcio ionizado lo que lo convierte en un problema para la cascada de la coagulación"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: empezó en las primeras 6 horas, sin signos de sobrecarga.",
  "No: no hay ingurgitación yugular y el corazón es normal.",
  "No: la función cardiaca es normal.",
  "No: su efecto descrito es sobre el calcio y la coagulación."
 ]
},
{
 "id": "gin-c266",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección intraamniótica: fiebre en el trabajo de parto",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Gestante de 39 semanas con 5 cm de dilatación. En el control de ahora marca <span class='hy'>temperatura oral de 38,2 °C</span>. La frecuencia cardiaca fetal es de 138 lpm, el líquido es claro y los leucocitos son 11.000/µL. ¿Qué haces?",
 "options": [
  "Repetir la temperatura en 30 minutos",
  "Controlar los signos vitales en 4 horas",
  "Indicar una cesárea por sospecha de infección",
  "Iniciar ampicilina y gentamicina ahora"
 ],
 "correct": 0,
 "whyCorrect": "Entre 38 y 38,9 °C, la fiebre se confirma con otra toma a los 30 minutos. Con 39 °C o más basta una sola.",
 "pearl": "Fiebre más leucocitosis, drenaje cervical purulento o taquicardia fetal hacen sospechar infección intraamniótica.",
 "trap": "Diagnosticar corioamnionitis con una sola toma de 38,2 °C.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "La infección intraamniótica sospechada se basa en criterios clínicos e incluye fiebre materna intraparto asociada a uno o más de los siguientes hallazgos: leucocitosis materna, drenaje cervical purulento o taquicardia fetal."
  },
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "La infección intraamniótica (IAI) aislada no suele justificar la realización de una cesárea"
  },
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "La administración de antibióticos intraparto está indicada ante la sospecha o confirmación de infección intraamniótica, y debe considerarse también en presencia de fiebre materna aislada sin otra etiología documentada."
  },
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "La fiebre materna aislada se define como una temperatura oral única ≥39 °C, o una temperatura oral entre 38 y 38,9 °C que persiste tras repetirse la medición a los 30 minutos."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: con esta cifra hay que confirmar que la fiebre persiste.",
  "No: la nueva toma se hace a los 30 minutos.",
  "No: la infección intraamniótica aislada no suele justificarla.",
  "No: con una sola toma de 38,2 °C aún no está confirmada la fiebre."
 ]
},
{
 "id": "gin-c267",
 "tipo": "conducta",
 "topic": "Obstetricia · Infección intraamniótica: antibiótico después del parto",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Mujer que recibió ampicilina y gentamicina en el trabajo de parto por infección intraamniótica. Tuvo un <span class='hy'>parto vaginal</span> hace 2 horas. Está sin fiebre, el útero no duele y no tiene otros factores de riesgo. ¿Qué haces con los antibióticos?",
 "options": [
  "Dar una dosis más y suspenderlos",
  "Mantenerlos hasta 48 horas sin fiebre",
  "No dar más dosis en el posparto",
  "Pasarlos a vía oral hasta completar 7 días"
 ],
 "correct": 2,
 "whyCorrect": "Después de un parto vaginal sin complicaciones, el riesgo de endometritis es bajo y no se continúan de rutina.",
 "pearl": "Tras una cesárea se da al menos una dosis más. Con bacteriemia o fiebre persistente se prolongan.",
 "trap": "Completar un ciclo de días como si la infección siguiera activa.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "Los antibióticos administrados durante el intraparto por sospecha o confirmación de infección intraamniótica no deberían continuarse en el posparto"
  },
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "La evidencia sugiere que las mujeres con partos vaginales presentan menor probabilidad de desarrollar endometritis y pueden no requerir antibióticos en el posparto."
  },
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "En las mujeres sometidas a cesárea, se recomienda al menos una dosis adicional de antibióticos luego del nacimiento. Sin embargo, al igual que en partos vaginales, la presencia de otros factores de riesgo maternos, como bacteriemia o fiebre persistente en el período posparto, puede guiar la continuación de la terapia antimicrobiana, la duración del tratamiento, o ambas"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la dosis adicional es para quien nace por cesárea.",
  "No: ya no tiene fiebre y el parto fue vaginal.",
  "Correcta: tras el parto vaginal el riesgo de endometritis es bajo.",
  "No: no tiene factores de riesgo para prolongarlos."
 ]
},
{
 "id": "gin-c268",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Infección intraamniótica: señales en la monitoría fetal",
 "difficulty": "avanzada",
 "src": "udea_gin26",
 "vignette": "Gestante de 40 semanas en trabajo de parto, con temperatura de 37,3 °C. La línea de base fetal <span class='hy'>subió de 130 a 158 lpm sin desaceleraciones previas</span>. Desde hace una hora hay variabilidad reducida y no hay aceleraciones. ¿Qué explica mejor este trazado?",
 "options": [
  "Hipoxia de evolución gradual",
  "Sueño profundo fetal",
  "Inflamación intraamniótica",
  "Taquicardia por temperatura materna"
 ],
 "correct": 2,
 "whyCorrect": "Un aumento mayor de 10 % en la línea de base, no precedido por desaceleraciones, sugiere inflamación fetal aunque no llegue a 160 lpm.",
 "pearl": "Estos cambios del trazado ayudan sobre todo cuando la madre no tiene síntomas.",
 "trap": "Considerar normal toda línea de base menor de 160 lpm.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "La reducción fisiológica de la variabilidad por sueño profundo fetal puede durar hasta 50 min, pero siempre coexiste con una línea basal normal y, por lo tanto, no ocurre junto con taquicardia."
  },
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "Por cada aumento de 1 °C en la temperatura materna, la frecuencia cardiaca fetal se incrementa aproximadamente un 10 % (15)."
  },
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "La CTG puede mejorar la detección temprana de inflamación e infección intraamniótica, especialmente en los casos sin síntomas clínicos maternos (corioamnionitis subclínica)."
  },
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "una línea basal elevada para la edad gestacional, incluso si es <160 lpm … debe suscitar sospecha de inflamación o infección intraamniótica"
  },
  {
   "donde": "Memorias UdeA 2026, Infección intraamniótica",
   "texto": "I. Taquicardia fetal o incremento >10 % de la línea basal durante el trabajo de parto (no precedido por … desaceleraciones)"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el aumento no fue precedido por desaceleraciones.",
  "No: el sueño profundo cursa con línea de base normal.",
  "Correcta: la línea subió sin desaceleraciones previas.",
  "No: cada grado sube la frecuencia cerca de 10 %, y aquí subió mucho más."
 ]
},
{
 "id": "gin-c269",
 "tipo": "conducta",
 "topic": "Obstetricia · Anticoagulación: falla renal grave",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Gestante de 24 semanas con trombosis venosa femoral aguda. Tiene enfermedad renal con <span class='hy'>depuración de creatinina de 20 mL/min</span>. No sangra y las plaquetas son normales. ¿Con qué la anticoagulas?",
 "options": [
  "Heparina no fraccionada",
  "Enoxaparina 1 mg/kg cada 12 horas",
  "Rivaroxabán",
  "Fondaparinux"
 ],
 "correct": 0,
 "whyCorrect": "La heparina de bajo peso se elimina por el riñón y se acumula. La no fraccionada también se elimina por el hígado y no cruza la placenta.",
 "pearl": "Además se revierte con protamina y su efecto termina pronto.",
 "trap": "Usar la dosis habitual de enoxaparina sin revisar la función renal.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "Se prefiere también sobre las HBPM en pacientes con función renal gravemente reducida (depuración de creatinina <30 mL/min) porque la eliminación de las HBPM es exclusivamente por el riñón, mientras que la eliminación de la HNF es por el riñón y el hígado. No cruza la placenta, y la evidencia disponible indica que no hay efectos nocivos en el feto"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "la anticoagulación puede revertirse con sulfato de protamina"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "el efecto anticoagulante probablemente disminuye más rápido después de la suspensión debido a una vida media más corta (1 h)"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "Los AOD no están recomendados durante el embarazo y la lactancia"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "Su uso durante el embarazo se limita a pacientes con reacciones graves a la heparina, por ejemplo, trombocitopenia inducida por heparina (TIP), y alergia"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto, fondaparinux",
   "texto": "Aunque los datos sobre el paso placentario son mixtos, fondaparinux se ha usado con éxito durante el embarazo"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: no depende solo del riñón y es segura para el feto.",
  "No: se acumula con esta función renal.",
  "No: los anticoagulantes orales directos no se recomiendan en el embarazo.",
  "No: su paso por la placenta es incierto y se reserva para reacciones graves."
 ]
},
{
 "id": "gin-c270",
 "tipo": "conducta",
 "topic": "Obstetricia · Anticoagulación: válvula mecánica con dosis baja de warfarina",
 "difficulty": "avanzada",
 "src": "udea_gin26",
 "vignette": "Portadora de <span class='hy'>prótesis mitral mecánica</span> consulta con embarazo de 5 semanas. Su INR está en rango con 4 mg diarios de warfarina. ¿Qué plan es razonable?",
 "options": [
  "Enoxaparina 40 mg cada 24 horas",
  "Apixabán 5 mg cada 12 horas",
  "Antagonista de vitamina K, en la misma dosis",
  "Antagonista de vitamina K, a la mitad de la dosis"
 ],
 "correct": 2,
 "whyCorrect": "Con 5 mg al día o menos es razonable continuar la warfarina. El riesgo de embriopatía es bajo y es el anticoagulante que mejor previene la trombosis valvular.",
 "pearl": "La alternativa es enoxaparina en dosis terapéutica, ajustada por anti-Xa, en el primer trimestre.",
 "trap": "Suspender la warfarina en toda gestante sin mirar la dosis ni la indicación.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "es razonable continuar con warfarina durante los tres trimestres del embarazo si la dosis necesaria para lograr un INR terapéutico es ≤5 mg por día"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "HBPM Profiláctica Peso corporal 50 - 100 kg 4000 UI/días equivalentes a 40 mg/día"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "Los AOD no están recomendados durante el embarazo y la lactancia"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "El riesgo es de 0,45 % – 0,9 % en embarazos con warfarina en dosis bajas."
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "Los AVK, como la warfarina, son conocidos teratógenos, pero demuestran la mayor reducción del riesgo trombótico en pacientes con VPM."
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "2. Iniciar HBPM en dosis ajustada durante el primer trimestre, seguido por Warfarina durante el segundo y tercer trimestres."
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "Se recomienda que las pacientes embarazadas que usan HBPM tengan niveles de anti-Xa controlados semanalmente"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: es una dosis profiláctica y no protege la válvula.",
  "No: no se recomienda en el embarazo.",
  "Correcta: con dosis baja es razonable seguir y protege mejor la válvula.",
  "No: el INR saldría de la meta."
 ]
},
{
 "id": "gin-c271",
 "tipo": "conducta",
 "topic": "Obstetricia · Anticoagulación: válvula mecánica con dosis alta de warfarina",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Paciente con prótesis aórtica mecánica y 5 semanas de gestación. Requiere <span class='hy'>8 mg diarios de warfarina</span> para sostener el INR en meta y la creatinina es normal. ¿Qué esquema usas hasta terminar el primer trimestre?",
 "options": [
  "Continuar warfarina en la misma dosis",
  "Enoxaparina cada 24 horas según anti-Xa",
  "Bajar la warfarina a 5 mg al día",
  "Enoxaparina cada 12 horas según anti-Xa"
 ],
 "correct": 3,
 "whyCorrect": "Con más de 5 mg al día aumenta el riesgo de embriopatía. Se cambia a enoxaparina ajustada por anti-Xa antes de las 6 semanas.",
 "pearl": "Desde el segundo trimestre puede volver a la warfarina.",
 "trap": "Bajar la dosis de warfarina y dejar la válvula sin protección.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "se cambie Warfarina por HBPM ajustada por dosis antes de las 6 semanas de gestación y durante el primer trimestre"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "El riesgo de embriopatía en el primer trimestre depende de la dosis"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "En mujeres con VPM se sugiere la administración dos veces al día con dosis iniciales ligeramente más altas"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "Se recomienda que las pacientes embarazadas que usan HBPM tengan niveles de anti-Xa controlados semanalmente"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "sería razonable cambiar de nuevo a Warfarina o continuar con HBPM ajustada por dosis"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: con más de 5 mg al día aumenta el riesgo de embriopatía.",
  "No: en una válvula mecánica se sugiere dos veces al día.",
  "No: el INR quedaría por debajo de la meta.",
  "Correcta: evita la embriopatía y mantiene la protección."
 ]
},
{
 "id": "gin-c272",
 "tipo": "conducta",
 "topic": "Obstetricia · Anticoagulación: trabajo de parto con warfarina",
 "difficulty": "avanzada",
 "src": "udea_gin26",
 "vignette": "Gestante de 36 semanas con válvula mecánica, <span class='hy'>todavía con warfarina</span>. Llega con 6 cm de dilatación y contracciones regulares. INR 2,9. La monitoría fetal es normal. ¿Cuál es la conducta?",
 "options": [
  "Revertir la anticoagulación y dejar seguir el parto vaginal",
  "Revertir la anticoagulación y hacer cesárea",
  "Cambiar a heparina y dejar seguir el parto vaginal",
  "Cambiar a heparina y hacer cesárea"
 ],
 "correct": 1,
 "whyCorrect": "La warfarina cruza la placenta y el feto tarda más en normalizar el INR. La cesárea disminuye el riesgo de hemorragia intracraneal en el parto.",
 "pearl": "Se cambia a heparina al menos dos semanas antes del parto programado.",
 "trap": "Pensar que al corregir el INR materno queda corregido el del feto.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, tabla 4 de anticoagulación periparto",
   "texto": "en pacientes anticoaguladas con AVK, revertir la anticoagulación y realizar cesárea"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "el INR tarda más en normalizarse en el feto y el recién nacido que en la madre"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "se recomienda la realización de una cesárea para reducir el riesgo de hemorragia intracraneal fetal"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto, antagonistas de la vitamina K",
   "texto": "es imperativo suspender dicha medicación al menos dos semanas antes de la fecha prevista del parto, es decir a las 35 - 36 semanas de gestación"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el feto sigue anticoagulado y puede sangrar.",
  "Correcta: protege a la madre y al feto.",
  "No: el feto sigue anticoagulado y puede sangrar.",
  "No: antes de la cesárea hay que revertir la warfarina."
 ]
},
{
 "id": "gin-c273",
 "tipo": "conducta",
 "topic": "Obstetricia · Anticoagulación: lactancia",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Puérpera de 3 días tras cesárea. Tuvo un embolismo pulmonar en el embarazo y recibe heparina. Debe seguir anticoagulada, <span class='hy'>quiere lactar y no desea inyecciones</span> a largo plazo. ¿Qué anticoagulante oral le ofreces y cuándo?",
 "options": [
  "Warfarina desde hoy",
  "Warfarina entre el día 7 y el 14",
  "Apixabán desde hoy",
  "Apixabán entre el día 7 y el 14"
 ],
 "correct": 1,
 "whyCorrect": "La warfarina es segura durante la lactancia. El paso de heparina a un anticoagulante oral se pospone hasta los días 7 a 14 del posparto.",
 "pearl": "Los anticoagulantes orales directos no se recomiendan en el embarazo ni en la lactancia.",
 "trap": "Pasar a la vía oral antes de que cicatrice la herida.",
 "cita": [
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "Los AOD no están recomendados durante el embarazo y la lactancia"
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "Se recomienda posponer el cambio de la heparina a anticoagulantes orales hasta 7-14 días posparto, cuando el área de la herida quirúrgica haya cicatrizado."
  },
  {
   "donde": "Memorias UdeA 2026, Anticoagulación periparto",
   "texto": "AVK (Warfarina) Impide la formación en el hígado de los factores activos II, VII, IX y X mediante inhibición de la γ-carboxilación de proteínas precursoras mediada por vitamina K N/A 2 – 10 mg PO QD, dosis titulada para INR 2 – 3 Requerida con TP/INR 3 – 7 días (hasta INR <1,7) Segura durante la gestación luego del primer trimestre; segura durante la lactancia"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el paso a un anticoagulante oral se pospone hasta los días 7 a 14.",
  "Correcta: es segura en la lactancia y el cambio se difiere.",
  "No: no se recomienda si va a lactar y además es muy pronto.",
  "No: no se recomienda durante la lactancia."
 ]
},
{
 "id": "gin-c274",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Imitadores de la preeclampsia: ictericia e hipoglucemia",
 "difficulty": "dificil",
 "src": "udea_gin24",
 "vignette": "Gestante de 35 semanas con una semana de náuseas, vómito e ictericia. PA 118/74 mmHg, sin proteinuria. <span class='hy'>Glucosa 46 mg/dL</span>, INR 2,1, fibrinógeno bajo, creatinina 1,7 mg/dL y bilirrubina a expensas de la directa. ¿Qué tiene?",
 "options": [
  "Síndrome HELLP",
  "Hígado graso agudo del embarazo",
  "Púrpura trombocitopénica trombótica",
  "Colestasis del embarazo"
 ],
 "correct": 1,
 "whyCorrect": "La hipoglucemia y la coagulopatía muestran falla en la síntesis hepática, propia del hígado graso agudo.",
 "pearl": "Suele mejorar después del parto; si sigue empeorando puede requerir trasplante de hígado.",
 "trap": "Llamar HELLP a toda alteración hepática del tercer trimestre.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, dermatosis gestacionales, colestasis",
   "texto": "Se presenta con prurito grave en el tercer trimestre"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "vómitos e hipoglicemia asociados a ictericia (principalmente conjugada). En los paraclínicos se encuentra, hipoglicemia, … falla renal de origen prerrenal, … prolongación en los tiempos de coagulación, reducción de factor V, fibrinógeno y antitrombina III; un cuadro similar a la coagulación intravascular diseminada (no por consumo … de factores sino por falta de síntesis hepática) en ausencia de hipertensión, proteinuria o hemolisis"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "Usualmente el cuadro mejora después del parto; en caso de continuar … deterioro puede ser necesario el trasplante hepático"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: la hipoglucemia y la falla de síntesis apuntan a hígado graso.",
  "Correcta: hay falla de la síntesis hepática.",
  "No: no explica la falla de síntesis hepática.",
  "No: cursa con prurito intenso, que no describe."
 ]
},
{
 "id": "gin-c275",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Imitadores de la preeclampsia: trombocitopenia profunda y confusión",
 "difficulty": "dificil",
 "src": "udea_gin24",
 "vignette": "Gestante de 27 semanas con confusión, petequias y orina oscura. PA 116/70 mmHg. <span class='hy'>Plaquetas 9.000/µL</span>, esquistocitos, LDH alta y haptoglobina baja. AST 48 U/L, tiempos de coagulación normales y Coombs directo negativo. ¿Qué examen confirma el diagnóstico más probable?",
 "options": [
  "Actividad de ADAMTS13",
  "Anticuerpos anti-ADN",
  "Relación sFlt-1/PlGF",
  "Amonio y glucemia"
 ],
 "correct": 0,
 "whyCorrect": "Anemia microangiopática, síntomas neurológicos y plaquetas menores de 20.000 sugieren púrpura trombocitopénica trombótica. La actividad de ADAMTS13 está ausente.",
 "pearl": "Sin tratamiento adecuado, la mortalidad llega al 90 %.",
 "trap": "Atribuir el cuadro a un HELLP con transaminasas casi normales.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "Los síntomas neurológicos, cambios visuales, epistaxis, convulsiones, hematuria, esquistositos en extendido de sangre periférica, haptoglobina baja, ictericia (a expensas de bilirrubina indirecta), trombocitopenia profunda (plaquetas < 20.000) y actividad ausente de ADAMTS 13, sugieren PTT"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "muy altos de transaminasas apoyan más el diagnostico de HELLP que PTT-SHU"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora, púrpura trombocitopénica trombótica y síndrome hemolítico urémico",
   "texto": "mortalidad sin tratamiento adecuado alcanza el 90%"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "Lupus Eritematoso Sistémico (LES) exacerbado y Síndrome antifosfolípido (SAF) catastrófico: Puede presentarse con hipertensión, proteinuria, hemolisis autoinmune (Coombs directo positivo)"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "La perfusión uterina disminuida y la isquemia placentaria secundaria tiene como desenlace la secreción de citoquinas y factores angiogénicos (como el aumento en la tirosin quinasa 1 soluble, también conocida como receptor 1 del factor de crecimiento vascular sFLT-1 y el descenso del factor de crecimiento placentario PlGF)"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "vómitos e hipoglicemia asociados a ictericia (principalmente conjugada). … bajos niveles de colesterol y triglicéridos, hiperamonemia, acidosis metabólica, … prolongación en los tiempos de coagulación, reducción de factor V"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: su ausencia confirma la enfermedad.",
  "No: orienta a lupus y el Coombs es negativo.",
  "No: mide el desequilibrio de la preeclampsia y no explica esta hemólisis.",
  "No: orientan a hígado graso y la coagulación es normal."
 ]
},
{
 "id": "gin-c276",
 "tipo": "conducta",
 "topic": "Obstetricia · Imitadores de la preeclampsia: hepatitis febril",
 "difficulty": "avanzada",
 "src": "udea_gin24",
 "vignette": "Gestante de 31 semanas con fiebre de 39 °C, dolor en el hipocondrio derecho y vesículas vulvares. PA 112/70 mmHg, sin proteinuria. <span class='hy'>AST 2.100 U/L</span>, LDH alta, plaquetas 90.000/µL y bilirrubina 1,1 mg/dL. ¿Qué inicias mientras llegan los estudios?",
 "options": [
  "Dexametasona",
  "Sulfato de magnesio",
  "Aciclovir",
  "Ampicilina y gentamicina"
 ],
 "correct": 2,
 "whyCorrect": "Fiebre, vesículas, transaminasas muy altas y bilirrubina casi normal sugieren hepatitis por herpes. Se puede iniciar aciclovir de forma empírica.",
 "pearl": "Piensa en aciclovir empírico ante una disfunción hepática con fiebre.",
 "trap": "Tratarla como HELLP y retrasar el antiviral.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "Puede considerarse el inicio de aciclovir de forma empírica ante una disfunción hepática febril"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "Hepatitis por herpes: Puede ser secundario a infección primaria o reactivación. Se presenta con fiebre, aparición de vesículas características, dolor abdominal, trombocitopenia y elevación de AST y LDH con elevación mínima de bilirrubina, usualmente en ausencia de proteinuria o hipertensión. Aunque es rara, es clave el diagnostico por la alta mortalidad sin inicio de aciclovir"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no trata la infección.",
  "No: no hay preeclampsia.",
  "Correcta: la mortalidad es alta si se retrasa.",
  "No: las vesículas apuntan a herpes, que se trata con antiviral."
 ]
},
{
 "id": "gin-c277",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Imitadores de la preeclampsia: edema materno con hidropesía fetal",
 "difficulty": "avanzada",
 "src": "udea_gin24",
 "vignette": "Gestante de 25 semanas con edema generalizado, cefalea, PA 146/92 mmHg y proteinuria. La ecografía muestra polihidramnios y un <span class='hy'>feto con ascitis, derrame pleural y edema de la piel</span>. ¿Cuál es el diagnóstico materno más probable?",
 "options": [
  "Síndrome nefrótico",
  "Miocardiopatía periparto",
  "Hígado graso agudo del embarazo",
  "Síndrome de Ballantyne"
 ],
 "correct": 3,
 "whyCorrect": "En el síndrome de Ballantyne o en espejo, la madre desarrolla edema y signos parecidos a los de la preeclampsia ante un feto hidrópico.",
 "pearl": "Busca la causa de la hidropesía: isoinmunización, infección viral, anemia o malformación.",
 "trap": "Diagnosticar preeclampsia sin mirar al feto.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "Debe sospecharse ante la presencia de hidrops fetal en la ecografía y polihidramnios"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "Síndrome de espejo o síndrome de Ballantyne: Corresponde al desarrollo de signos y síntomas maternos ante un feto hidrópico. Puede ser secundario a isoinmunización, infecciones virales, alteraciones hematológicas y malformaciones fetales. Las madres pueden presentar edema, proteinuria, cifras tensionales elevadas, alteración de la función renal, transaminitis, cefalea y síntomas visuales"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no explica la hidropesía fetal.",
  "No: no explica la hidropesía fetal ni la proteinuria.",
  "No: no explica la hidropesía fetal.",
  "Correcta: la madre refleja el edema del feto."
 ]
},
{
 "id": "gin-c278",
 "tipo": "conducta",
 "topic": "Obstetricia · Imitadores de la preeclampsia: convulsión con presión normal",
 "difficulty": "residencia",
 "src": "udea_gin24",
 "vignette": "Puérpera de 6 días, con embarazo y parto normales. Tiene cefalea intensa desde ayer y hoy una convulsión tonicoclónica. <span class='hy'>PA 118/72 mmHg y debilidad del brazo derecho</span>. Se inició sulfato de magnesio. ¿Qué haces ahora?",
 "options": [
  "Completar el sulfato y observar 24 horas",
  "Pedir una neuroimagen",
  "Agregar un anticonvulsivante y vigilar",
  "Pedir proteinuria y pruebas hepáticas"
 ],
 "correct": 1,
 "whyCorrect": "El déficit focal y la presión normal obligan a pedir neuroimagen para descartar otra causa, como una trombosis de senos venosos.",
 "pearl": "También se pide si la convulsión se repite, el coma se prolonga o el embarazo tiene menos de 20 semanas.",
 "trap": "Aceptar el diagnóstico de eclampsia en toda puérpera que convulsiona.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "Se recomienda realizar neuroimagen en eclampsia en pacientes con signos neurológicos focales, convulsiones recurrentes, coma prolongado, convulsiones antes de las 20 semanas y convulsiones con cifras tensionales normales"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora, cuadro de imitadores de la preeclampsia",
   "texto": "Trombosis de senos venosos"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: con déficit focal y presión normal falta descartar otra causa.",
  "Correcta: hay déficit focal y presión normal.",
  "No: antes de tratar más hay que buscar la causa del déficit.",
  "No: no explican el déficit del brazo."
 ]
},
{
 "id": "gin-c279",
 "tipo": "conducta",
 "topic": "Obstetricia · Imitadores de la preeclampsia: plaquetas que no se recuperan",
 "difficulty": "avanzada",
 "src": "udea_gin24",
 "vignette": "Mujer con parto hace 6 días por síndrome HELLP. Las plaquetas <span class='hy'>bajaron de 62.000 a 28.000/µL</span> desde el tercer día. La creatinina sube, hay esquistocitos y las transaminasas ya son normales. No sangra. ¿Qué haces?",
 "options": [
  "Esperar y repetir el hemograma en 48 horas",
  "Dar dexametasona hasta que suban",
  "Transfundir plaquetas y observar",
  "Buscar otra microangiopatía trombótica"
 ],
 "correct": 3,
 "whyCorrect": "El HELLP debe mejorar después del parto. Si la trombocitopenia persiste tras el tercer día, hay que buscar otra causa, como púrpura trombótica o síndrome hemolítico urémico.",
 "pearl": "Falla renal con esquistocitos orienta a púrpura trombótica o síndrome hemolítico urémico.",
 "trap": "Esperar varios días a que el HELLP ceda.",
 "cita": [
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "Debe pensarse en otras causas si después del tercer día de finalizar la gestación persiste la trombocitopenia"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "La caída más marcada de plaquetas sucede en las siguientes 24 horas al parto"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "Los síntomas neurológicos, cambios visuales, epistaxis, convulsiones, hematuria, esquistositos en extendido de sangre periférica, haptoglobina baja, ictericia (a expensas de bilirrubina indirecta), trombocitopenia profunda (plaquetas < 20.000) y actividad ausente de ADAMTS 13, sugieren PTT"
  },
  {
   "donde": "Memorias UdeA 2024, Preeclampsia: otra gran imitadora",
   "texto": "El fallo renal con necesidad de hemodiálisis, anemia grave, hematuria, niveles muy altos de LDH … haptoglobina baja, elevación leve de transaminasas y actividad detectable de ADAMTS 13, sugieren SHU"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: ya debía estar mejorando.",
  "No: el curso obliga a buscar otra causa, no a seguir tratando el HELLP.",
  "No: no sangra y no aclara la causa.",
  "Correcta: el curso ya no es el de un HELLP."
 ]
},
{
 "id": "gin-c280",
 "tipo": "datos",
 "topic": "Salud mental perinatal · Depresión posparto: escala de tamizaje",
 "difficulty": "basica",
 "src": "jcm_dpp25",
 "vignette": "En el control posparto quieres <span class='hy'>tamizar depresión</span> con el instrumento considerado de referencia en esta etapa. ¿Cuál aplicas?",
 "options": [
  "Inventario de Beck",
  "Escala DASS-21",
  "Escala de Edimburgo",
  "Inventario PDPI-R"
 ],
 "correct": 2,
 "whyCorrect": "La escala de Edimburgo es la referencia para el tamizaje. Es corta, gratuita y está validada en el embarazo y el posparto.",
 "pearl": "Un puntaje mayor de 10 sugiere depresión y obliga a evaluar más.",
 "trap": "Tomar el puntaje como diagnóstico definitivo.",
 "cita": [
  {
   "donde": "J Clin Med 2025, Postpartum Depression, sección 5",
   "texto": "the Edinburgh Postnatal Depression Scale is considered the gold standard in screening for PPD"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: su exactitud en el posparto es discutida.",
  "No: mide gravedad y es una alternativa.",
  "Correcta: es la referencia.",
  "No: evalúa factores de riesgo."
 ]
},
{
 "id": "gin-c281",
 "tipo": "diagnostico",
 "topic": "Salud mental perinatal · Depresión posparto: cuadro clínico",
 "difficulty": "residencia",
 "src": "jcm_dpp25",
 "vignette": "Mujer de 29 años, 7 semanas después del parto. Lleva <span class='hy'>3 semanas con tristeza, pérdida de interés, culpa y poca concentración</span>. No logra cuidar la casa ni al bebé. No tiene delirios ni antecedentes de manía. ¿Cuál es el diagnóstico?",
 "options": [
  "Tristeza posparto",
  "Psicosis posparto",
  "Trastorno bipolar",
  "Depresión posparto"
 ],
 "correct": 3,
 "whyCorrect": "Cumple más de dos semanas de ánimo bajo y anhedonia, con cambio del funcionamiento previo.",
 "pearl": "La tristeza posparto es pasajera y menos grave.",
 "trap": "Atribuir el cuadro al cansancio normal de la crianza.",
 "cita": [
  {
   "donde": "J Clin Med 2025, Postpartum Depression, sección 5",
   "texto": "which are present during the same two-week period and are a change from previous functioning"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es transitoria y no deteriora así.",
  "No: no hay delirios ni alucinaciones.",
  "No: no hay episodios de manía o hipomanía.",
  "Correcta: cumple tiempo, síntomas y deterioro."
 ]
},
{
 "id": "gin-c282",
 "tipo": "conducta",
 "topic": "Salud mental perinatal · Depresión posparto: cuadro leve",
 "difficulty": "residencia",
 "src": "jcm_dpp25",
 "vignette": "Mujer de 31 años, 2 meses después del parto, con <span class='hy'>depresión posparto leve</span>. Cuida bien a su bebé, tiene apoyo familiar y no hay ideas de muerte. ¿Qué indicas primero?",
 "options": [
  "Terapia cognitivo-conductual",
  "Fluoxetina",
  "Terapia electroconvulsiva",
  "Sertralina más psicoterapia"
 ],
 "correct": 0,
 "whyCorrect": "La psicoterapia es con frecuencia la primera línea en la depresión posparto leve a moderada.",
 "pearl": "La terapia interpersonal es otra opción.",
 "trap": "Formular un antidepresivo de entrada en un cuadro leve.",
 "cita": [
  {
   "donde": "J Clin Med 2025, Postpartum Depression, sección 7",
   "texto": "Psychotherapy is often the first-line treatment, especially for mild to moderate PPD"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es la primera línea en este grado.",
  "No: se usa en cuadros moderados a graves.",
  "No: se reserva para casos graves o refractarios.",
  "No: la combinación es para cuadros más graves."
 ]
},
{
 "id": "gin-c283",
 "tipo": "conducta",
 "topic": "Salud mental perinatal · Depresión posparto: antidepresivo y lactancia",
 "difficulty": "dificil",
 "src": "jcm_dpp25",
 "vignette": "Mujer de 26 años, 10 semanas después del parto, con <span class='hy'>depresión grave sin psicosis</span>. Ya recibe psicoterapia. Da lactancia exclusiva y quiere seguir. ¿Qué propones?",
 "options": [
  "Esperar al destete para dar el fármaco",
  "Sertralina y seguir la lactancia",
  "Sertralina y suspender la lactancia",
  "Seguir solo con la psicoterapia"
 ],
 "correct": 1,
 "whyCorrect": "Los cuadros moderados a graves suelen necesitar fármaco. La mayoría de los inhibidores de la recaptación de serotonina pasan poco a la leche.",
 "pearl": "La mejoría puede tardar de 2 a 4 semanas.",
 "trap": "Quitar la lactancia o retrasar el tratamiento sin necesidad.",
 "cita": [
  {
   "donde": "J Clin Med 2025, Postpartum Depression, sección 7",
   "texto": "they are generally considered safe for breastfeeding mothers, with minimal infant exposure through breast milk"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: deja sin tratar un cuadro grave.",
  "Correcta: trata a la madre y conserva la lactancia.",
  "No: la exposición del bebé es mínima.",
  "No: el cuadro grave suele requerir fármaco."
 ]
},
{
 "id": "gin-c284",
 "tipo": "conducta",
 "topic": "Salud mental perinatal · Depresión posparto: cuadro grave con psicosis",
 "difficulty": "dificil",
 "src": "jcm_dpp25",
 "vignette": "Mujer de 34 años hospitalizada por depresión posparto con <span class='hy'>delirios de culpa</span>. No mejoró con antidepresivo más antipsicótico. Rechaza la comida. ¿Qué tratamiento consideras?",
 "options": [
  "Terapia interpersonal",
  "Zuranolona oral",
  "Terapia electroconvulsiva",
  "Grupo de apoyo entre pares"
 ],
 "correct": 2,
 "whyCorrect": "La terapia electroconvulsiva se considera en casos graves, sobre todo con psicosis o si fallaron otros tratamientos. Alivia con rapidez.",
 "pearl": "La tasa de respuesta es mayor en el posparto que en la depresión de otra época.",
 "trap": "Seguir rotando fármacos en una paciente que no come.",
 "cita": [
  {
   "donde": "J Clin Med 2025, Postpartum Depression, sección 7",
   "texto": "especially those with psychotic features or where other treatments have failed, ECT may be considered"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: sirve en cuadros leves a moderados.",
  "No: la fuente no la propone para psicosis refractaria.",
  "Correcta: hay psicosis y falla del tratamiento.",
  "No: es apoyo para casos leves a moderados."
 ]
},
{
 "id": "gin-c285",
 "tipo": "datos",
 "topic": "Salud mental perinatal · Depresión posparto: fármaco neuroesteroide",
 "difficulty": "avanzada",
 "src": "jcm_dpp25",
 "vignette": "Lees sobre los <span class='hy'>moduladores del receptor GABA</span> para la depresión posparto. ¿Cuál fue el primero por vía oral aprobado por la FDA para esta indicación?",
 "options": [
  "Brexanolona",
  "Zuranolona",
  "Escitalopram",
  "Olanzapina"
 ],
 "correct": 1,
 "whyCorrect": "La zuranolona fue aprobada en agosto de 2023 como primer fármaco oral específico para la depresión posparto.",
 "pearl": "La brexanolona se da en infusión intravenosa de 60 horas en el hospital.",
 "trap": "Confundir los dos neuroesteroides por la vía de administración.",
 "cita": [
  {
   "donde": "J Clin Med 2025, Postpartum Depression, sección 7",
   "texto": "approved zuranolone as the first oral medication specifically for PPD"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es intravenosa.",
  "Correcta: es la opción oral.",
  "No: es un inhibidor de la recaptación de serotonina.",
  "No: es un antipsicótico."
 ]
},
{
 "id": "gin-c286",
 "tipo": "datos",
 "topic": "Salud mental perinatal · Depresión posparto: consejo para otro embarazo",
 "difficulty": "avanzada",
 "src": "jcm_dpp25",
 "vignette": "Mujer de 33 años que se recuperó de una depresión posparto. Desea otro embarazo y pregunta por el <span class='hy'>riesgo de que se repita</span>. ¿Qué cifra aproximada le das?",
 "options": [
  "5 %",
  "10 %",
  "20 %",
  "40 %"
 ],
 "correct": 3,
 "whyCorrect": "El riesgo de recurrencia es de cerca de 40 %, en otro posparto o fuera de él.",
 "pearl": "Conviene planear tamizaje durante el embarazo y el posparto.",
 "trap": "Tranquilizar a la paciente porque el primer episodio ya se resolvió.",
 "cita": [
  {
   "donde": "J Clin Med 2025, Postpartum Depression, sección 3",
   "texto": "the risk of PPD recurrence in the postpartum period of subsequent pregnancies or non-postpartum depression episodes is approximately 40%"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: subestima el riesgo.",
  "No: subestima el riesgo.",
  "No: es la mitad del valor informado.",
  "Correcta: es la cifra informada."
 ]
},
{
 "id": "gin-c287",
 "tipo": "conducta",
 "topic": "Ginecología · Hormonas y trombosis: menopausia y trombosis previa",
 "difficulty": "dificil",
 "src": "nejm_hormonas26",
 "vignette": "Mujer de 53 años con sofocos intensos y útero. Tuvo una <span class='hy'>trombosis venosa hace 8 años</span> y ya no recibe anticoagulante. No quiere alternativas no hormonales. ¿Qué esquema tiene menor riesgo trombótico?",
 "options": [
  "Estradiol oral y noretisterona",
  "Estrógenos equinos y medroxiprogesterona",
  "Estradiol transdérmico y progesterona micronizada",
  "Tibolona y estriol oral"
 ],
 "correct": 2,
 "whyCorrect": "El estradiol transdérmico evita el primer paso hepático y no aumentó la recurrencia. La progesterona micronizada tiene bajo riesgo trombótico.",
 "pearl": "El estrógeno oral multiplicó por 7 la recurrencia en mujeres con trombosis previa.",
 "trap": "Pensar que todas las vías del estrógeno tienen igual riesgo.",
 "cita": [
  {
   "donde": "New England Journal of Medicine 2026, hormonas sexuales y trombosis, Puntos clave",
   "texto": "therapy, transdermal estradiol is preferred. Micronized progesterone is associated with a low thrombotic risk"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la vía oral aumentó la recurrencia.",
  "No: es la combinación con mayor efecto procoagulante.",
  "Correcta: combina la vía y el progestágeno más seguros.",
  "No: usa vía oral y no es la opción preferida."
 ]
},
{
 "id": "gin-c288",
 "tipo": "conducta",
 "topic": "Ginecología · Hormonas y trombosis: trombosis mientras usa anticonceptivo",
 "difficulty": "dificil",
 "src": "nejm_hormonas26",
 "vignette": "Mujer de 28 años con trombosis venosa profunda diagnosticada hoy. Usa <span class='hy'>anticonceptivo oral combinado</span> por sangrado menstrual abundante. Inicias rivaroxabán. ¿Qué haces con el anticonceptivo mientras dura la anticoagulación?",
 "options": [
  "Suspenderlo hoy por riesgo de progresión",
  "Puede continuar durante la anticoagulación",
  "Cambiarlo a medroxiprogesterona oral en dosis alta",
  "Suspender el rivaroxabán e iniciar warfarina"
 ],
 "correct": 1,
 "whyCorrect": "Con anticoagulación bien llevada es seguro continuar la hormona. Evita el sangrado abundante que puede causar el anticoagulante.",
 "pearl": "Debe suspenderse o cambiarse por un método sin riesgo trombótico antes de terminar la anticoagulación.",
 "trap": "Suspenderla de inmediato y provocar un sangrado uterino grave.",
 "cita": [
  {
   "donde": "New England Journal of Medicine 2026, hormonas sexuales y trombosis, Trombosis previa",
   "texto": "Data support the safety of continuing hor- mone therapy after VTE in cisgender women"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la anticoagulación controla ese riesgo.",
  "Correcta: es seguro mientras reciba anticoagulante.",
  "No: la dosis alta de progestágeno aumenta el riesgo trombótico.",
  "No: no aporta beneficio."
 ]
},
{
 "id": "gin-c289",
 "tipo": "conducta",
 "topic": "Ginecología · Hormonas y trombosis: duración de la anticoagulación",
 "difficulty": "dificil",
 "src": "nejm_hormonas26",
 "vignette": "Mujer de 26 años con embolia pulmonar mientras usaba anticonceptivo oral combinado. Completó <span class='hy'>6 meses de apixabán</span> y ahora tiene un dispositivo de levonorgestrel. No tiene otros factores de riesgo. ¿Qué propones?",
 "options": [
  "Anticoagulación indefinida",
  "Continuar 12 meses más",
  "Cambiar a ácido acetilsalicílico de por vida",
  "Suspender la anticoagulación"
 ],
 "correct": 3,
 "whyCorrect": "La recurrencia después de una trombosis asociada a anticonceptivo es baja: 1,2 a 1,6 eventos por 100 personas al año.",
 "pearl": "Lo permite que ya no usa estrógenos.",
 "trap": "Tratarla como trombosis no provocada.",
 "cita": [
  {
   "donde": "New England Journal of Medicine 2026, hormonas sexuales y trombosis, Puntos clave",
   "texto": "can stop anticoagulant therapy after 3 to 6 months, as long as hormone therapy has been stopped"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el riesgo de recurrencia es bajo.",
  "No: no agrega beneficio en este caso.",
  "No: no está indicado con riesgo bajo.",
  "Correcta: ya se retiró el factor desencadenante."
 ]
},
{
 "id": "gin-c290",
 "tipo": "datos",
 "topic": "Ginecología · Hormonas y trombosis: método sin aumento del riesgo",
 "difficulty": "residencia",
 "src": "nejm_hormonas26",
 "vignette": "Mujer de 37 años, con obesidad y madre con embolia pulmonar. Pide anticoncepción hormonal. ¿Qué método <span class='hy'>no aumenta el riesgo de trombosis venosa</span>?",
 "options": [
  "Dispositivo de levonorgestrel",
  "Anillo vaginal combinado",
  "Parche combinado",
  "Acetato de medroxiprogesterona de depósito"
 ],
 "correct": 0,
 "whyCorrect": "El dispositivo de levonorgestrel no aumenta el riesgo de trombosis venosa.",
 "pearl": "Las píldoras de progestágeno en dosis baja tampoco lo aumentan, o lo hacen muy poco.",
 "trap": "Creer que el inyectable trimestral es neutro: duplica el riesgo o más.",
 "cita": [
  {
   "donde": "New England Journal of Medicine 2026, hormonas sexuales y trombosis, Progestágenos solos",
   "texto": "The risk of VTE is not increased with the levo- norgestrel-releasing intrauterine system"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: no mostró aumento del riesgo.",
  "No: su riesgo es similar o mayor que el de la píldora.",
  "No: su riesgo es similar o mayor que el de la píldora.",
  "No: se asocia con 2 a 5,7 veces más riesgo."
 ]
},
{
 "id": "gin-c291",
 "tipo": "datos",
 "topic": "Ginecología · Hormonas y trombosis: obesidad y píldora combinada",
 "difficulty": "dificil",
 "src": "nejm_hormonas26",
 "vignette": "Mujer de 32 años con <span class='hy'>índice de masa corporal de 34</span>. Pregunta por la píldora combinada. Frente a una mujer de peso normal que no la usa, ¿cuánto aumenta su riesgo de trombosis venosa?",
 "options": [
  "Cerca de 2 veces",
  "Cerca de 6 veces",
  "Cerca de 12 veces",
  "Cerca de 24 veces"
 ],
 "correct": 3,
 "whyCorrect": "Con obesidad y píldora combinada el riesgo fue 23,8 veces mayor. Con sobrepeso fue 11,6 veces mayor.",
 "pearl": "Los factores de riesgo se multiplican, no solo se suman.",
 "trap": "Usar el riesgo promedio de la píldora, 3,5 veces, sin mirar el peso.",
 "cita": [
  {
   "donde": "New England Journal of Medicine 2026, hormonas sexuales y trombosis, Factores de riesgo",
   "texto": "(BMI, 25 to <30) who used oral contraceptives and 23.8 times as high among those with obesity"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: subestima el efecto combinado.",
  "No: subestima el efecto combinado.",
  "No: es el valor con sobrepeso.",
  "Correcta: la obesidad multiplica el riesgo."
 ]
},
{
 "id": "gin-c292",
 "tipo": "conducta",
 "topic": "Ginecología · Hormonas y trombosis: cirugía mayor",
 "difficulty": "avanzada",
 "src": "nejm_hormonas26",
 "vignette": "Mujer de 35 años que usa anticonceptivo combinado. Tendrá una <span class='hy'>cirugía mayor en 5 días</span> y necesita anticoncepción. No hay tiempo para que el riesgo hormonal vuelva a la línea de base. ¿Qué conducta es la más adecuada?",
 "options": [
  "Suspenderlo hoy y operar sin profilaxis",
  "Continuarlo y dar tromboprofilaxis",
  "Aplazar la cirugía 6 semanas",
  "Cambiarlo a estrógeno oral solo"
 ],
 "correct": 1,
 "whyCorrect": "El efecto procoagulante tarda 2 a 4 semanas en desaparecer. Suspenderlo días antes no ayuda y expone a embarazo y sangrado.",
 "pearl": "La recomendación tradicional es suspenderlo 4 a 6 semanas antes si se espera inmovilización prolongada.",
 "trap": "Suspenderlo a última hora y creer que el riesgo ya bajó.",
 "cita": [
  {
   "donde": "New England Journal of Medicine 2026, hormonas sexuales y trombosis, Perioperatorio",
   "texto": "stopping therapy) and using throm- boprophylaxis, depending on the clinical sce- nario"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el riesgo no baja en 5 días y queda sin protección.",
  "Correcta: controla el riesgo sin perder la anticoncepción.",
  "No: retrasa la cirugía sin necesidad.",
  "No: el estrógeno mantiene el riesgo."
 ]
},
{
 "id": "gin-c293",
 "tipo": "conducta",
 "topic": "Ginecología · Hormonas y trombosis: trombofilia familiar",
 "difficulty": "avanzada",
 "src": "nejm_hormonas26",
 "vignette": "Mujer de 24 años sin antecedentes. Su hermana tuvo una trombosis y pide un <span class='hy'>examen de trombofilia antes de elegir anticonceptivo</span>. No quiere asumir riesgo de trombosis. ¿Qué le propones?",
 "options": [
  "Estudio completo y píldora si es negativo",
  "Dímero D y píldora si es normal",
  "Píldora de baja dosis con ácido acetilsalicílico",
  "Método sin riesgo trombótico, sin estudio"
 ],
 "correct": 3,
 "whyCorrect": "El antecedente familiar aumenta el riesgo 2 a 4 veces aunque la trombofilia sea negativa. Si no acepta riesgo, el estudio no cambia la elección.",
 "pearl": "El déficit de antitrombina, proteína C o proteína S es de alto riesgo. El factor V Leiden heterocigoto es de bajo riesgo.",
 "trap": "Dar tranquilidad con un estudio de trombofilia negativo.",
 "cita": [
  {
   "donde": "New England Journal of Medicine 2026, hormonas sexuales y trombosis, Factores de riesgo",
   "texto": "Regardless of thrombophilia status, a family history of VTE increases the thrombotic risk by a factor of 2 to 4"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: un resultado negativo no elimina el riesgo familiar.",
  "No: el dímero D no está validado para esto.",
  "No: la aspirina no neutraliza ese riesgo.",
  "Correcta: responde a su preferencia y evita un estudio inútil."
 ]
},
{
 "id": "gin-c294",
 "tipo": "conducta",
 "topic": "Obstetricia · Paro cardiaco: desplazamiento uterino",
 "difficulty": "residencia",
 "src": "aha_esp25",
 "vignette": "Gestante de 32 semanas en paro cardiaco, con fondo uterino <span class='hy'>por encima del ombligo</span>. Inician compresiones. ¿Qué maniobra se añade?",
 "options": [
  "Desplazar el útero a la derecha con las manos",
  "Inclinar a la paciente hacia el lado izquierdo",
  "Inclinar a la paciente hacia el lado derecho",
  "Desplazar el útero a la izquierda con las manos"
 ],
 "correct": 3,
 "whyCorrect": "Con el fondo uterino a la altura del ombligo o por encima se hace desplazamiento manual del útero a la izquierda junto con las compresiones, manteniendo a la paciente en decúbito supino.",
 "pearl": "Alivia la compresión aortocava sin perder calidad de las compresiones.",
 "trap": "Inclinar a la paciente y deteriorar las compresiones.",
 "cita": [
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, recomendaciones",
   "texto": "Manual left lateral uterine displacement should be provided in conjunction with chest compressions for a pregnant patient in cardiac arrest when the fundal height is at or above the umbilicus."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, sustento del desplazamiento uterino",
   "texto": "alleviates aortocaval compression while allowing the patient to remain in a supine position during the resuscitation."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, técnica de compresión",
   "texto": "superior chest compression technique when the manikin was placed in a supine as opposed to a left lateral tilt position"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el desplazamiento recomendado es hacia la izquierda.",
  "No: inclinada, la técnica de compresión es peor que en supino.",
  "No: se recomienda el desplazamiento manual, en supino.",
  "Correcta: alivia la compresión aortocava en decúbito supino."
 ]
},
{
 "id": "gin-c295",
 "tipo": "datos",
 "topic": "Obstetricia · Paro cardiaco: tiempo del parto resucitador",
 "difficulty": "residencia",
 "src": "aha_esp25",
 "vignette": "Mujer con 34 semanas de gestación colapsa sin pulso en la sala de partos. ¿En qué momento se empieza a preparar el <span class='hy'>parto resucitador</span>?",
 "options": [
  "Al confirmar que hay latido fetal",
  "Al reconocer el paro",
  "A los 5 minutos de iniciar compresiones",
  "A los 10 minutos de iniciar compresiones"
 ],
 "correct": 1,
 "whyCorrect": "La preparación empieza al reconocer el paro, con la meta de completar el nacimiento a los 5 minutos.",
 "pearl": "El propósito principal del parto es la reanimación de la madre.",
 "trap": "Pensar en la cesárea solo cuando la reanimación ya ha fracasado.",
 "cita": [
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, recomendaciones",
   "texto": "Preparation for resuscitative delivery for a pregnant patient in cardiac arrest should begin at the recognition of cardiac arrest, with the goal to complete delivery by 5 minutes."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, propósito del parto resucitador",
   "texto": "The primary purpose of delivery is for resuscitation of the pregnant patient by relieving aortocaval compression"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el objetivo principal del parto es reanimar a la madre.",
  "Correcta: la preparación empieza de inmediato.",
  "No: a los 5 minutos se busca tener el parto completo.",
  "No: se busca tener el parto completo mucho antes."
 ]
},
{
 "id": "gin-c296",
 "tipo": "conducta",
 "topic": "Obstetricia · Paro cardiaco: lugar de la cesárea",
 "difficulty": "dificil",
 "src": "aha_esp25",
 "vignette": "Embarazada de 33 semanas hospitalizada en un piso de medicina presenta paro. El equipo decide hacer el parto resucitador y discute <span class='hy'>dónde hacerlo</span>. ¿Qué indicas?",
 "options": [
  "Trasladarla a cirugía sin parar las compresiones",
  "Trasladarla a la sala de partos sin parar las compresiones",
  "Operar en el piso, sin trasladarla",
  "Operar en el piso solo si el feto está vivo"
 ],
 "correct": 2,
 "whyCorrect": "En el paro intrahospitalario el parto resucitador se hace donde ocurrió, sin intentar trasladar a la paciente a cirugía.",
 "pearl": "El traslado retrasa el nacimiento e interrumpe las compresiones.",
 "trap": "Buscar el quirófano ideal a costa del tiempo y de las compresiones.",
 "cita": [
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, recomendaciones",
   "texto": "should be performed at the location of the arrest, without attempts to move the pregnant patient to the operating room."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, simulaciones de traslado",
   "texto": "lower rates of correct chest compressions with higher rates of interruption"
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, simulaciones de traslado",
   "texto": "The teams performing the delivery at the location of the arrest achieved delivery 3.5 minutes faster"
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, propósito del parto resucitador",
   "texto": "The primary purpose of delivery is for resuscitation of the pregnant patient"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no se debe intentar llevarla al quirófano.",
  "No: el parto se hace donde ocurrió el paro.",
  "Correcta: se opera donde ocurrió el paro.",
  "No: el parto busca ante todo reanimar a la madre."
 ]
},
{
 "id": "gin-c297",
 "tipo": "datos",
 "topic": "Obstetricia · Paro cardiaco: acceso vascular",
 "difficulty": "basica",
 "src": "aha_esp25",
 "vignette": "Paro en una <span class='hy'>gestante a término</span> sin acceso vascular. El líder pide canalizar un miembro superior y no la pierna. ¿Cuál es la razón principal?",
 "options": [
  "El útero comprime la cava y frena el paso de los fármacos",
  "La gestación diluye más los fármacos que van por la pierna",
  "Las venas de la pierna se trombosan con más facilidad",
  "El fármaco llega antes a la placenta que a la madre"
 ],
 "correct": 0,
 "whyCorrect": "Es razonable usar las extremidades superiores: el útero puede obstruir el retorno de los fármacos puestos en las inferiores.",
 "pearl": "Aplica tanto al acceso venoso como al intraóseo.",
 "trap": "Canalizar en la pierna por costumbre.",
 "cita": [
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, recomendaciones",
   "texto": "Placing IV or IO access in the upper extremities as opposed to the lower extremities is reasonable for a pregnant patient in cardiac arrest."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, sustento del acceso vascular",
   "texto": "aortocaval compression likely impedes delivery of resuscitation drugs administered in the lower extremities to the central circulation."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: la compresión aortocava impide que lleguen a la circulación central.",
  "No: la razón descrita es la compresión aortocava, no la dilución.",
  "No: la razón descrita es la compresión aortocava, no la trombosis.",
  "No: la razón descrita es la compresión aortocava, no el paso a la placenta."
 ]
},
{
 "id": "gin-c298",
 "tipo": "conducta",
 "topic": "Obstetricia · Paro cardiaco: sulfato de magnesio",
 "difficulty": "dificil",
 "src": "aha_esp25",
 "vignette": "Gestante con preeclampsia grave en infusión de <span class='hy'>sulfato de magnesio</span> sufre paro cardiaco. ¿Qué fármaco es razonable administrar además de la reanimación?",
 "options": [
  "Bicarbonato de sodio",
  "Calcio",
  "Atropina",
  "Insulina con glucosa"
 ],
 "correct": 1,
 "whyCorrect": "Es razonable administrar calcio a la embarazada que entra en paro mientras recibe magnesio intravenoso.",
 "pearl": "El calcio puede mejorar la hemodinamia en la toxicidad por magnesio.",
 "trap": "Pasar por alto la toxicidad por magnesio como posible causa.",
 "cita": [
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, recomendaciones",
   "texto": "Administration of calcium to a pregnant patient who develops cardiac arrest while receiving IV magnesium sulfate is reasonable."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, sustento del calcio",
   "texto": "Calcium administration may improve hemodynamics in the setting of magnesium toxicity"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no es el fármaco indicado para el paro durante la infusión de magnesio.",
  "Correcta: es el fármaco indicado si recibe magnesio.",
  "No: tampoco es el indicado en esta situación.",
  "No: no es el fármaco indicado en esta situación."
 ]
},
{
 "id": "gin-c299",
 "tipo": "conducta",
 "topic": "Obstetricia · Paro cardiaco: monitoreo fetal",
 "difficulty": "dificil",
 "src": "aha_esp25",
 "vignette": "Durante la reanimación de una gestante de 30 semanas que tenía <span class='hy'>monitor fetal</span>, el equipo discute qué hacer con él. ¿Qué indicas?",
 "options": [
  "Retirar el monitor externo y poner uno interno",
  "Mantener el monitor y guiarse por el trazado",
  "Retirar los monitores y no vigilar al feto",
  "Mantener el monitor, pero sin decidir con él"
 ],
 "correct": 2,
 "whyCorrect": "Durante el paro se retiran los monitores fetales, externos e internos, y no se hace monitoreo: la prioridad es la madre.",
 "pearl": "El monitoreo distrae al equipo y puede retrasar la desfibrilación y el parto resucitador.",
 "trap": "Distraer al equipo con el bienestar fetal mientras la madre no tiene pulso.",
 "cita": [
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, recomendaciones",
   "texto": "Fetal monitors should be removed, and fetal monitoring should not be performed for a pregnant patient in cardiac arrest."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, sustento del monitoreo",
   "texto": "Fetal monitoring will not change management and may worsen outcomes by distracting the team and limiting timely defibrillation and resuscitative delivery when indicated."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, sustento del monitoreo",
   "texto": "Removal of external and internal fetal monitors at the diagnosis of cardiac arrest avoids these distractions"
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embarazo, sustento del monitoreo",
   "texto": "the importance of prioritizing resuscitation of the pregnant patient"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: también se retiran los monitores internos.",
  "No: el monitoreo distrae y no cambia el manejo.",
  "Correcta: la prioridad es reanimar a la madre.",
  "No: los monitores se retiran al diagnosticar el paro."
 ]
},
{
 "id": "gin-c300",
 "tipo": "conducta",
 "topic": "Obstetricia · Paro cardiaco: embolia de líquido amniótico",
 "difficulty": "avanzada",
 "src": "aha_esp25",
 "vignette": "En pleno expulsivo aparecen disnea súbita, hipotensión, frecuencia cardiaca de 128 por minuto y sangrado uterino profuso; sospechan <span class='hy'>embolia de líquido amniótico</span>. ¿Cuál de estas medidas no se recomienda?",
 "options": [
  "Transfusión masiva balanceada",
  "Ácido tranexámico",
  "Atropina",
  "Oxigenación extracorpórea venoarterial"
 ],
 "correct": 2,
 "whyCorrect": "No se recomienda la atropina si no hay bradicardia; sí la transfusión masiva balanceada y el ácido tranexámico, y es razonable el soporte venoarterial.",
 "pearl": "La coagulación intravascular diseminada es un sello del cuadro.",
 "trap": "Usar atropina como parte de un esquema fijo aunque no haya bradicardia.",
 "cita": [
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embolia de líquido amniótico, recomendaciones",
   "texto": "Use of atropine in the absence of bradycardia is not recommended"
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embolia de líquido amniótico, sinopsis",
   "texto": "The presence of disseminated intravascular coagulation and resultant hemorrhage is a hallmark feature of the disease."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embolia de líquido amniótico, sustento de la atropina",
   "texto": "Atropine has been included in this pathway regardless of the presenting rhythm"
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embolia de líquido amniótico",
   "texto": "A massive transfusion protocol with a balanced transfusion strategy should be used for peripartum patients with life-threatening suspected amniotic fluid embolism."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embolia de líquido amniótico",
   "texto": "Tranexamic acid should be administered to peripartum patients with life-threatening suspected amniotic fluid embolism."
  },
  {
   "donde": "Guía AHA de reanimación en circunstancias especiales, embolia de líquido amniótico",
   "texto": "It is reasonable to use VA-ECMO for peripartum patients with life-threatening suspected amniotic fluid embolism."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: se recomienda ante sospecha con riesgo vital.",
  "No: se recomienda ante sospecha con riesgo vital.",
  "Correcta: sin bradicardia no se recomienda.",
  "No: es razonable usarla."
 ]
},
{
 "id": "gin-c301",
 "tipo": "conducta",
 "topic": "Tamizaje · Autotoma para VPH: qué muestra se toma",
 "difficulty": "basica",
 "src": "jamaim_vph26",
 "vignette": "Mujer de 36 años de riesgo promedio rechaza el espéculo por una mala experiencia previa. Le ofreces <span class='hy'>recolectar ella misma</span> la muestra para VPH. ¿Qué muestra debe tomar?",
 "options": [
  "Hisopado vaginal, sin espéculo",
  "Raspado del endocérvix con cepillo",
  "Primera orina de la mañana",
  "Hisopado anal y perineal"
 ],
 "correct": 0,
 "whyCorrect": "En la autotoma la paciente recoge su muestra con un hisopo vaginal, no cervical, evitando el examen con espéculo.",
 "pearl": "Ayuda a quienes tienen antecedente de trauma sexual o limitación de movilidad.",
 "trap": "Creer que ella debe llegar al cuello uterino.",
 "cita": [
  {
   "donde": "Autotoma para VPH (JAMA Internal Medicine, 2026), Técnica",
   "texto": "Patients collect their own samples using a vaginal (not cer- vical)swab,avoidingaspeculum-basedpelvicexamination"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la muestra descrita.",
  "No: requiere espéculo y personal.",
  "No: no es la muestra de la autotoma cervical.",
  "No: no evalúa el riesgo de cuello uterino."
 ]
},
{
 "id": "gin-c302",
 "tipo": "conducta",
 "topic": "Tamizaje · Autotoma para VPH: paciente con VIH",
 "difficulty": "dificil",
 "src": "jamaim_vph26",
 "vignette": "Mujer de 40 años que vive con <span class='hy'>VIH</span> pide autotoma para no hacerse el examen pélvico. ¿Cuál es la respuesta adecuada?",
 "options": [
  "Es la prueba preferida en toda paciente con VIH",
  "No es de elección; si rechaza el examen, decidirlo juntas",
  "Está prohibida aun si rechaza el examen pélvico",
  "Reemplaza el seguimiento por un tamizaje cada diez años"
 ],
 "correct": 1,
 "whyCorrect": "La autotoma no es apropiada en riesgo mayor que el promedio; si rechaza el examen pélvico puede considerarse tras decisión compartida, explicando el mayor riesgo de no detectar lesiones.",
 "pearl": "En riesgo alto el seguimiento es más frecuente.",
 "trap": "Extender la indicación de riesgo promedio a la inmunosuprimida.",
 "cita": [
  {
   "donde": "Autotoma para VPH (JAMA Internal Medicine, 2026), Indicaciones",
   "texto": "Primary HPV testing, including self-collected and clinician- collected, is not appropriate for patients at higher than average risk"
  },
  {
   "donde": "Autotoma para VPH (JAMA Internal Medicine, 2026), Excepción",
   "texto": "self- collected primary HPV testing can be considered after shared de- cision-making"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es la prueba preferida.",
  "Correcta: es la excepción prevista.",
  "No: puede considerarse tras informar.",
  "No: el riesgo alto exige mayor frecuencia."
 ]
},
{
 "id": "gin-c303",
 "tipo": "conducta",
 "topic": "Tamizaje · Autotoma para VPH: exposición a dietilestilbestrol",
 "difficulty": "dificil",
 "src": "jamaim_vph26",
 "vignette": "Mujer con antecedente de exposición <span class='hy'>in utero a dietilestilbestrol</span> consulta para tamizaje. ¿Qué corresponde?",
 "options": [
  "Ningún tamizaje si la citología previa fue normal",
  "Autotoma para VPH cada cinco años",
  "Citología anual con inspección y palpación vaginal",
  "Solo ecografía transvaginal cada dos años"
 ],
 "correct": 2,
 "whyCorrect": "En expuestas in utero se hace citología cada año con inspección visual y palpación de la vagina superior y sus paredes.",
 "pearl": "El riesgo es de adenocarcinoma de células claras.",
 "trap": "Tratarla como de riesgo promedio.",
 "cita": [
  {
   "donde": "Autotoma para VPH (JAMA Internal Medicine, 2026), Tabla",
   "texto": "Cytology every year with visual inspection and\n\npalpation of the upper vagina and sidewalls;"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el riesgo persiste.",
  "No: la autotoma no es apropiada en alto riesgo.",
  "Correcta: es el seguimiento descrito.",
  "No: no es método de tamizaje."
 ]
},
{
 "id": "gin-c304",
 "tipo": "conducta",
 "topic": "Tamizaje · Autotoma para VPH: seguimiento tras tratar una lesión",
 "difficulty": "residencia",
 "src": "jamaim_vph26",
 "vignette": "Paciente tratada hace seis meses por una <span class='hy'>lesión de alto grado</span> pregunta si el control puede ser por autotoma. ¿Qué le indicas?",
 "options": [
  "Sí, con tal de repetirla cada cinco años",
  "Sí, la autotoma es la prueba de control preferida",
  "No necesita controles después del tratamiento",
  "No se recomienda; debe tomarla el profesional"
 ],
 "correct": 3,
 "whyCorrect": "La autotoma no se recomienda en vigilancia activa por un resultado anormal ni tras tratar una lesión precancerosa.",
 "pearl": "Solo si rechaza el examen pélvico podría considerarse tras decisión compartida.",
 "trap": "Confundir tamizaje con seguimiento.",
 "cita": [
  {
   "donde": "Autotoma para VPH (JAMA Internal Medicine, 2026), Indicaciones",
   "texto": "Self-collected primary HPV testing is also not recom- mended for patients undergoing active surveillance for an abnor- mal screening test result or after treatment for a precancerous le- sion"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: ni la prueba ni el intervalo corresponden.",
  "No: no es la prueba de control.",
  "No: el seguimiento es prolongado.",
  "Correcta: es vigilancia, no tamizaje."
 ]
},
{
 "id": "gin-c305",
 "tipo": "conducta",
 "topic": "Tamizaje · Autotoma para VPH: positivo para otros genotipos",
 "difficulty": "dificil",
 "src": "jamaim_vph26",
 "vignette": "Autotoma positiva para VPH de alto riesgo <span class='hy'>distinto de 16 y 18</span>. ¿Cuál es el siguiente paso?",
 "options": [
  "Hacer citología sobre la misma muestra vaginal",
  "Citar para citología tomada por el profesional",
  "Repetir la autotoma a los cinco años",
  "Conización diagnóstica inmediata"
 ],
 "correct": 1,
 "whyCorrect": "Los positivos para tipos distintos de 16 y 18 requieren una segunda consulta con citología recolectada por el clínico para definir la conducta.",
 "pearl": "Otros resultados positivos pasan a colposcopia según las guías de manejo.",
 "trap": "Intentar citología en la muestra de autotoma.",
 "cita": [
  {
   "donde": "Autotoma para VPH (JAMA Internal Medicine, 2026), Manejo del positivo",
   "texto": "others (those positive for HPV types other than 16/18) will require a second visit for a clinician-collected cytology to determine the next steps in management."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la muestra vaginal no sirve.",
  "Correcta: se necesita la citología cervical.",
  "No: deja sin seguimiento un positivo.",
  "No: es excesiva sin más estudio."
 ]
},
{
 "id": "gin-c306",
 "tipo": "datos",
 "topic": "Tamizaje · Autotoma para VPH: límite frente a la toma por el profesional",
 "difficulty": "residencia",
 "src": "jamaim_vph26",
 "vignette": "¿Cuál es una <span class='hy'>limitación</span> de la muestra autotomada positiva frente a la tomada por el profesional?",
 "options": [
  "Detecta muchas menos lesiones de alto grado",
  "No permite identificar el genotipo viral",
  "No permite hacer citología con esa muestra",
  "Requiere espéculo para su procesamiento"
 ],
 "correct": 2,
 "whyCorrect": "La muestra cervical positiva puede usarse de inmediato para citología; la vaginal autotomada no es apta.",
 "pearl": "Por eso algunos casos requieren una segunda cita.",
 "trap": "Suponer que ambas muestras son intercambiables.",
 "cita": [
  {
   "donde": "Autotoma para VPH (JAMA Internal Medicine, 2026), Manejo del positivo",
   "texto": "self-collected HPV-positive vaginal samples are not suitable for cy- tologic testing."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la sensibilidad es similar.",
  "No: la concordancia de tipos es buena.",
  "Correcta: es la diferencia práctica.",
  "No: no usa espéculo."
 ]
},
{
 "id": "gin-c307",
 "tipo": "datos",
 "topic": "Tamizaje · Autotoma para VPH: sensibilidad de la autotoma",
 "difficulty": "residencia",
 "src": "jamaim_vph26",
 "vignette": "Comparada con la muestra tomada por el profesional, ¿cómo es la <span class='hy'>sensibilidad</span> de la autotoma para detectar lesión de grado 2 o mayor?",
 "options": [
  "Nula sin citología",
  "Cercana a la mitad",
  "El doble",
  "Similar"
 ],
 "correct": 3,
 "whyCorrect": "La autotoma es aceptable por tener sensibilidad similar para lesiones CIN2 o peores y concordancia de genotipos.",
 "pearl": "Ampliar el acceso solo sirve si los positivos reciben seguimiento.",
 "trap": "Rechazarla por creerla mucho menos sensible.",
 "cita": [
  {
   "donde": "Autotoma para VPH (JAMA Internal Medicine, 2026), Exactitud",
   "texto": "Self-collected primary HPV testing is acceptable given similar sensitivityfordetectingcervicalintraepithelialneoplasia(CIN)grade 2 or worse to clinician-collected samples"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no depende de la citología.",
  "No: no hay tal pérdida.",
  "No: no la supera así.",
  "Correcta: es comparable."
 ]
},
{
 "id": "gin-c308",
 "tipo": "conducta",
 "topic": "Tamizaje · Autotoma para VPH: tras histerectomía total",
 "difficulty": "residencia",
 "src": "jamaim_vph26",
 "vignette": "Mujer de 50 años con <span class='hy'>histerectomía total</span> por miomas, sin lesiones de alto grado ni cáncer previos, pregunta por su tamizaje. ¿Qué indicas?",
 "options": [
  "Autotoma vaginal cada cinco años",
  "No requiere tamizaje cervical",
  "Citología de cúpula cada tres años",
  "Colposcopia anual de control"
 ],
 "correct": 1,
 "whyCorrect": "Tras histerectomía total sin CIN2, CIN3 o adenocarcinoma in situ en los 25 años previos ni cáncer de cuello, no se debe tamizar, incluso si está inmunocomprometida.",
 "pearl": "Con antecedente de lesión de alto grado la conducta cambia.",
 "trap": "Seguir tamizando una cúpula sin antecedentes.",
 "cita": [
  {
   "donde": "Autotoma para VPH (JAMA Internal Medicine, 2026), Tabla",
   "texto": "Screening should not be performed, even in immunocompromised patients"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no está indicada.",
  "Correcta: no hay cuello que tamizar ni riesgo previo.",
  "No: no está indicada sin antecedentes.",
  "No: no tiene indicación."
 ]
},
{
 "id": "gin-c309",
 "tipo": "conducta",
 "topic": "Ginecología · Enfermedad pélvica inflamatoria: usuaria de dispositivo intrauterino",
 "difficulty": "residencia",
 "src": "cdc_its21",
 "vignette": "Mujer de 31 años con <span class='hy'>dispositivo intrauterino de cobre puesto hace dos años</span> y enfermedad pélvica inflamatoria leve. No tiene absceso ni embarazo y puede regresar a control. ¿Qué se hace con el dispositivo?",
 "options": [
  "Retirarlo de inmediato antes de la primera dosis de antibiótico",
  "Dejarlo puesto, iniciar antibióticos y revisar la respuesta en 48 a 72 horas",
  "Retirarlo al terminar los 14 días de antibióticos orales",
  "Dejarlo y aplazar el tratamiento hasta tener los cultivos"
 ],
 "correct": 1,
 "whyCorrect": "No es necesario retirar el dispositivo. Se trata igual, con seguimiento estrecho, y se considera retirarlo si no hay mejoría en 48 a 72 horas.",
 "pearl": "EPI con DIU: se deja puesto; se piensa en retirarlo si no mejora en 2 a 3 días.",
 "trap": "Retirar el dispositivo de entrada como si fuera la causa de la infección.",
 "cita": [
  {
   "donde": "Enfermedad pélvica inflamatoria, dispositivo intrauterino",
   "texto": "If an IUD user receives a diagnosis of PID, the IUD does not need to be removed"
  },
  {
   "donde": "Enfermedad pélvica inflamatoria, seguimiento",
   "texto": "If no clinical improvement occurs within 48–72 hours of initiating treatment, providers should consider removing the IUD."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no mejora el resultado retirarlo antes de tratar.",
  "Correcta: se conserva y se vigila la mejoría clínica temprana.",
  "No: no hay indicación de retiro programado al terminar.",
  "No: el tratamiento empírico no se difiere por los cultivos."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c310",
 "tipo": "conducta",
 "topic": "Ginecología · Enfermedad pélvica inflamatoria: sospecha durante el embarazo",
 "difficulty": "basica",
 "src": "cdc_its21",
 "vignette": "Gestante de <span class='hy'>10 semanas</span> con dolor pélvico, fiebre baja y dolor a la movilización cervical. La ecografía confirma embarazo intrauterino y no muestra otra causa. ¿Cuál es el manejo?",
 "options": [
  "Manejo ambulatorio con ceftriaxona y metronidazol",
  "Control en 72 horas con las pruebas antes de tratar",
  "Hospitalizar y tratar con antibióticos intravenosos",
  "Azitromicina oral ambulatoria y ecografía semanal"
 ],
 "correct": 2,
 "whyCorrect": "La gestante con sospecha de EPI tiene alto riesgo de morbilidad materna y parto pretérmino: se hospitaliza y se trata por vía intravenosa con apoyo de infectología.",
 "pearl": "Embarazo más EPI = hospitalización y antibiótico intravenoso.",
 "trap": "Manejarla como una EPI leve ambulatoria.",
 "cita": [
  {
   "donde": "Enfermedad pélvica inflamatoria, embarazo",
   "texto": "Pregnant women suspected of having PID are at high risk for maternal morbidity and preterm delivery. These women should be hospitalized and treated with IV antimicrobials in consultation with an infectious disease specialist."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el embarazo es criterio de hospitalización.",
  "No: diferir el tratamiento aumenta el riesgo materno y fetal.",
  "Correcta: alto riesgo de morbilidad y parto pretérmino.",
  "No: ni el esquema ni el escenario ambulatorio son adecuados."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c311",
 "tipo": "conducta",
 "topic": "Ginecología · Enfermedad pélvica inflamatoria: esquema parenteral del absceso tubo-ovárico",
 "difficulty": "dificil",
 "src": "cdc_its21",
 "vignette": "Mujer de 29 años con fiebre de 39 °C, dolor pélvico y <span class='hy'>absceso tubo-ovárico de 4 cm</span>, hemodinámicamente estable y sin alergias. ¿Cuál es el plan inicial?",
 "options": [
  "Ceftriaxona IM única y doxiciclina oral en casa por 14 días",
  "Ceftriaxona, doxiciclina y metronidazol, hospitalizada",
  "Gentamicina sola por vía intravenosa hasta quedar afebril",
  "Laparotomía inmediata con salpingooforectomía del lado afectado"
 ],
 "correct": 1,
 "whyCorrect": "Un esquema parenteral recomendado es ceftriaxona 1 g cada 24 horas más doxiciclina y metronidazol, con más de 24 horas de observación hospitalaria en el absceso.",
 "pearl": "Absceso tubo-ovárico: hospitalizar y cubrir gonococo, clamidia y anaerobios.",
 "trap": "Tratarlo con el esquema ambulatorio de la EPI leve.",
 "cita": [
  {
   "donde": "Enfermedad pélvica inflamatoria, esquema parenteral",
   "texto": "Ceftriaxone 1 g IV every 24 hours"
  },
  {
   "donde": "Enfermedad pélvica inflamatoria, componentes",
   "texto": "Doxycycline 100 mg orally or IV every 12 hours"
  },
  {
   "donde": "Enfermedad pélvica inflamatoria, observación",
   "texto": "For women with tubo-ovarian abscesses, >24 hours of inpatient observation is recommended."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el absceso es criterio de hospitalización y vía intravenosa.",
  "Correcta: cubre los patógenos probables con vigilancia hospitalaria.",
  "No: un solo fármaco no cubre clamidia ni anaerobios.",
  "No: estable y sin ruptura se intenta primero el antibiótico."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c312",
 "tipo": "conducta",
 "topic": "Ginecología · Enfermedad pélvica inflamatoria: paso a vía oral con absceso",
 "difficulty": "dificil",
 "src": "cdc_its21",
 "vignette": "Mujer con absceso tubo-ovárico tratada con clindamicina y gentamicina intravenosas. A las 48 horas está <span class='hy'>afebril y con mucho menos dolor</span>. ¿Cómo debe completar el tratamiento?",
 "options": [
  "Doxiciclina oral sola hasta completar siete días",
  "Suspender los antibióticos por la mejoría clínica",
  "Azitromicina semanal durante las dos semanas siguientes",
  "Doxiciclina con clindamicina o metronidazol, 14 días"
 ],
 "correct": 3,
 "whyCorrect": "Con absceso, al pasar a vía oral se añade clindamicina o metronidazol a la doxiciclina para cubrir mejor los anaerobios, hasta completar 14 días.",
 "pearl": "Absceso tubo-ovárico: el oral debe seguir cubriendo anaerobios hasta 14 días.",
 "trap": "Dejar solo doxiciclina y perder la cobertura anaerobia.",
 "cita": [
  {
   "donde": "Enfermedad pélvica inflamatoria, paso a vía oral",
   "texto": "when tubo-ovarian abscess is present, clindamycin (450 mg orally 4 times/day) or metronidazole (500 mg orally 2 times/day) should be used to complete 14 days of therapy with oral doxycycline to provide more effective anaerobic coverage."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: queda corto en duración y sin cobertura anaerobia.",
  "No: la mejoría temprana no autoriza suspender el tratamiento.",
  "No: no es el esquema de continuación del absceso.",
  "Correcta: mantiene cobertura anaerobia hasta los 14 días."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c313",
 "tipo": "conducta",
 "topic": "Ginecología · Enfermedad pélvica inflamatoria: sin mejoría con el esquema ambulatorio",
 "difficulty": "residencia",
 "src": "cdc_its21",
 "vignette": "Mujer de 24 años que recibe ceftriaxona, doxiciclina y metronidazol ambulatorios. A las <span class='hy'>72 horas persisten la fiebre y el dolor anexial</span>, pese a buena adherencia. ¿Qué sigue?",
 "options": [
  "Completar el mismo esquema hasta los 14 días y revalorar",
  "Cambiar a una quinolona oral y citar en una semana",
  "Hospitalizar, revisar el esquema antibiótico y ampliar los estudios",
  "Suspender antibióticos y buscar una causa funcional"
 ],
 "correct": 2,
 "whyCorrect": "Sin mejoría antes de 72 horas con manejo ambulatorio se hospitaliza, se revisa el antibiótico y se estudian otras causas, incluida la laparoscopia diagnóstica.",
 "pearl": "EPI que no mejora en 72 horas: hospitalizar y replantear el diagnóstico.",
 "trap": "Esperar al final del curso oral para revalorar.",
 "cita": [
  {
   "donde": "Enfermedad pélvica inflamatoria, seguimiento",
   "texto": "If no clinical improvement has occurred <72 hours after outpatient IM or oral therapy, then hospitalization, assessment of the antimicrobial regimen, and additional diagnostics, including consideration of diagnostic laparoscopy for alternative diagnoses, are recommended."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: prolongar un esquema que fracasa retrasa el diagnóstico.",
  "No: las quinolonas no se recomiendan de entrada y falta revalorar.",
  "Correcta: fracaso ambulatorio obliga a hospitalizar y estudiar.",
  "No: la fiebre y el dolor persistentes no permiten descartar infección."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c314",
 "tipo": "diagnostico",
 "topic": "Ginecología · Enfermedad pélvica inflamatoria: dato que la hace improbable",
 "difficulty": "residencia",
 "src": "cdc_its21",
 "vignette": "Mujer de 23 años con dolor pélvico bajo. El <span class='hy'>flujo cervical es normal</span> y el examen en fresco del flujo vaginal no muestra leucocitos. ¿Cómo interpretar estos hallazgos?",
 "options": [
  "La enfermedad pélvica es poco probable y deben buscarse otras causas",
  "Se confirma una forma subclínica y debe tratarse igual",
  "Se descarta toda infección y no se requieren pruebas",
  "Indican absceso tubo-ovárico y obligan a tomografía"
 ],
 "correct": 0,
 "whyCorrect": "La mayoría de las mujeres con EPI tiene flujo mucopurulento o leucocitos en el fresco; si ambos faltan, el diagnóstico es improbable y se buscan otras causas.",
 "pearl": "Sin leucocitos en el fresco y con cuello normal, buscar otra causa del dolor.",
 "trap": "Mantener el diagnóstico solo por el dolor pélvico.",
 "cita": [
  {
   "donde": "Enfermedad pélvica inflamatoria, examen en fresco",
   "texto": "If the cervical discharge appears normal and no WBCs are observed on the wet prep of vaginal fluid, a PID diagnosis is unlikely, and alternative causes of pain should be considered."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: obliga a considerar otras causas de dolor.",
  "No: no hay dato que confirme enfermedad subclínica.",
  "No: el fresco no descarta otras infecciones ni evita las pruebas.",
  "No: nada en el caso sugiere un absceso."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c315",
 "tipo": "datos",
 "topic": "Ginecología · Enfermedad pélvica inflamatoria: peso de gonococo y clamidia",
 "difficulty": "basica",
 "src": "cdc_its21",
 "vignette": "Una estudiante afirma que con pruebas de <span class='hy'>gonococo y clamidia negativas</span> se descarta la enfermedad pélvica inflamatoria. ¿En qué proporción aproximada de las pacientes con cuadro agudo resultan positivas?",
 "options": [
  "Cerca del 10 %",
  "Cerca del 25 %",
  "Cerca del 50 %",
  "Cerca del 90 %"
 ],
 "correct": 2,
 "whyCorrect": "Solo alrededor de la mitad de las mujeres con EPI aguda tiene prueba positiva para alguno de los dos; por eso el esquema es de amplio espectro aunque sean negativas.",
 "pearl": "Pruebas negativas no descartan EPI: la mitad no tiene gonococo ni clamidia.",
 "trap": "Suspender o no iniciar tratamiento porque las pruebas salieron negativas.",
 "cita": [
  {
   "donde": "Enfermedad pélvica inflamatoria, etiología",
   "texto": "of women who received a diagnosis of acute PID, approximately 50% have a positive test for either of those organisms"
  },
  {
   "donde": "Enfermedad pélvica inflamatoria, cobertura",
   "texto": "negative endocervical screening for these organisms does not rule out upper genital tract infection."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la frecuencia de positividad es bastante mayor.",
  "No: subestima el peso de estos dos microorganismos.",
  "Correcta: alrededor de la mitad tiene alguna prueba positiva.",
  "No: muchas pacientes tienen otros microorganismos implicados."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c316",
 "tipo": "datos",
 "topic": "Ginecología · Enfermedad pélvica inflamatoria: cuándo repetir las pruebas",
 "difficulty": "residencia",
 "src": "cdc_its21",
 "vignette": "Mujer tratada por enfermedad pélvica inflamatoria <span class='hy'>por clamidia</span>. Su pareja ya recibió tratamiento y ella está asintomática. ¿Cuándo debe repetirse la prueba?",
 "options": [
  "A las 2 semanas",
  "Al mes",
  "A los 3 meses",
  "A los 12 meses"
 ],
 "correct": 2,
 "whyCorrect": "Toda mujer con EPI por clamidia o gonococo se vuelve a probar a los 3 meses, aunque su pareja haya sido tratada, para detectar reinfección.",
 "pearl": "EPI por clamidia o gonococo: repetir la prueba a los 3 meses.",
 "trap": "Omitir el control porque la pareja ya fue tratada.",
 "cita": [
  {
   "donde": "Enfermedad pélvica inflamatoria, retesteo",
   "texto": "All women who have received a diagnosis of chlamydial or gonococcal PID should be retested 3 months after treatment, regardless of whether their sex partners have been treated"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es demasiado pronto y puede detectar restos sin significado.",
  "No: no es el plazo recomendado para buscar reinfección.",
  "Correcta: a los 3 meses, se haya tratado o no la pareja.",
  "No: un año retrasa la detección de una reinfección."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c317",
 "tipo": "conducta",
 "topic": "Ginecología · Enfermedad pélvica inflamatoria: antecedente de alergia a penicilina",
 "difficulty": "dificil",
 "src": "cdc_its21",
 "vignette": "Mujer de 26 años con enfermedad pélvica inflamatoria leve. Refiere <span class='hy'>ronchas con penicilina en la infancia</span>, sin anafilaxia ni reacciones a cefalosporinas. ¿Qué esquema conviene?",
 "options": [
  "Levofloxacino y metronidazol como primera elección",
  "El esquema habitual con ceftriaxona intramuscular",
  "Doxiciclina sola para evitar cualquier betalactámico",
  "Azitromicina en dosis única y control en un mes"
 ],
 "correct": 1,
 "whyCorrect": "La reactividad cruzada es mayor con cefalosporinas de primera generación y mínima con las de tercera, como la ceftriaxona. Las quinolonas no son de elección por la resistencia del gonococo.",
 "pearl": "Alergia a penicilina no descarta la ceftriaxona en la mayoría de los casos.",
 "trap": "Saltar a una quinolona ante cualquier etiqueta de alergia.",
 "cita": [
  {
   "donde": "Enfermedad pélvica inflamatoria, alergia",
   "texto": "is negligible between the majority of second-generation (e.g., cefoxitin) and all third-generation (e.g., ceftriaxone) cephalosporins"
  },
  {
   "donde": "Enfermedad pélvica inflamatoria, quinolonas",
   "texto": "regimens that include a quinolone agent are not recommended for PID treatment."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: las quinolonas quedan como alternativa por la resistencia.",
  "Correcta: la reacción cruzada con ceftriaxona es despreciable.",
  "No: deja sin cubrir gonococo y anaerobios.",
  "No: no es un esquema suficiente para la EPI."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c318",
 "tipo": "conducta",
 "topic": "Ginecología · Enfermedad pélvica inflamatoria: serologías que no deben omitirse",
 "difficulty": "basica",
 "src": "cdc_its21",
 "vignette": "Mujer de 20 años con diagnóstico clínico de enfermedad pélvica inflamatoria, a quien ya se le tomaron <span class='hy'>pruebas de gonococo y clamidia</span>. ¿Qué otras pruebas deben pedirse a toda paciente?",
 "options": [
  "Virus del papiloma humano y citología",
  "Herpes simple tipo 2 y hepatitis C",
  "Virus de inmunodeficiencia y sífilis",
  "Toxoplasma y citomegalovirus séricos"
 ],
 "correct": 2,
 "whyCorrect": "A toda mujer con diagnóstico de EPI se le deben hacer pruebas de gonococo, clamidia, VIH y sífilis.",
 "pearl": "EPI: aprovechar para tamizar VIH y sífilis.",
 "trap": "Limitarse a las pruebas del cuello uterino.",
 "cita": [
  {
   "donde": "Enfermedad pélvica inflamatoria, pruebas",
   "texto": "All women who receive a diagnosis of PID should be tested for gonorrhea, chlamydia, HIV, and syphilis."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: hacen parte del tamizaje de cáncer, no de este estudio.",
  "No: no son las exigidas ante una EPI.",
  "Correcta: acompañan a gonococo y clamidia en toda paciente.",
  "No: no aportan al manejo de la enfermedad pélvica."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c319",
 "tipo": "conducta",
 "topic": "Obstetricia · Cardiopatías congénitas: diabetes pregestacional",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Mujer con diabetes tipo 2 y <span class='hy'>HbA1c de 8,4 %</span> desea embarazarse. ¿Qué HbA1c debe alcanzar antes de concebir para reducir el riesgo de cardiopatía en el hijo?",
 "options": [
  "Menor de 5,5 %",
  "Menor de 6,5 %",
  "Menor de 7,5 %",
  "Menor de 8 %"
 ],
 "correct": 1,
 "whyCorrect": "La diabetes pregestacional aumenta el riesgo de cardiopatía congénita, sobre todo si la HbA1c supera 6,5 % al concebir. Por eso la meta se logra antes del embarazo.",
 "pearl": "El control glucémico disminuye el riesgo de defectos estructurales del corazón.",
 "trap": "Dejar el control glucémico para cuando ya hay embarazo.",
 "cita": [
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, diabetes",
   "texto": "La Diabetes Mellitus pregestacional es la más relevante, aumentando 10 veces el riesgo de CC"
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, hemoglobina glicosilada",
   "texto": "especialmente si la hemoglobina glicosilada (HbA1C) se encuentra superior a 6,5 % al momento de concebir."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, hemoglobina glicosilada",
   "texto": "El nivel de hemoglobina glicada está relacionado con un mayor riesgo de defectos estructurales cardíacos, y su control, disminuye el riesgo"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el corte descrito es 6,5 %, no uno más estricto.",
  "Correcta: por encima de ese corte el riesgo es mayor.",
  "No: sigue por encima del corte de 6,5 %.",
  "No: también queda por encima del corte de 6,5 %."
 ]
},
{
 "id": "gin-c320",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Cardiopatías congénitas: anticuerpos anti-Ro",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Gestante con síndrome de Sjögren y <span class='hy'>anti-Ro positivo</span>. ¿Cuál es la afectación fetal característica que se debe vigilar?",
 "options": [
  "Bloqueo de la conducción cardíaca",
  "Miocardiopatía hipertrófica septal",
  "Taquicardia fetal con cardiomegalia",
  "Anemia fetal grave con hidrops"
 ],
 "correct": 0,
 "whyCorrect": "Los anticuerpos anti-Ro y anti-La cruzan la placenta después de la semana 16 e inflaman y destruyen el sistema de conducción fetal.",
 "pearl": "Anti-Ro: bloqueo cardíaco congénito.",
 "trap": "Buscar un defecto estructural en vez de una arritmia.",
 "cita": [
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, autoanticuerpos",
   "texto": "La presencia de anticuerpos AntiRo (SSA) y Anti-La (SSB) puede causar inflamación del sistema de conducción y bloqueo cardíaco congénito"
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, autoanticuerpos",
   "texto": "Estos anticuerpos en forma de IgG pasan la barrera placentaria después de la semana 16"
  },
  {
   "donde": "Memorias UdeA 2026, capítulo de cardiopatías fetales",
   "texto": "En el tercer trimestre aumenta el riesgo de miocardiopatía hipertrófica."
  },
  {
   "donde": "Memorias UdeA 2026, capítulo de cardiopatías fetales",
   "texto": "El hipertiroidismo materno, por paso de inmunoglobulinas puede presentar afectación fetal, comúnmente con taquicardia, cardiomegalia, falla cardíaca e hidrops fetal."
  },
  {
   "donde": "Memorias UdeA 2026, capítulo de cardiopatías fetales",
   "texto": "en circulación fetal hacen reacción Ag-Ac y causan una respuesta inflamatoria que inicialmente da miocarditis, falla cardíaca y posterior destrucción del sistema de conducción."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, infecciones",
   "texto": "Parvovirus B19: Por anemia fetal severa puede llevar a insuficiencia cardíaca secundaria, así como hidrops fetal no inmune."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: es la lesión inmune típica.",
  "No: se asocia con diabetes materna.",
  "No: se asocia con hipertiroidismo materno.",
  "No: se describe con la infección por parvovirus B19."
 ]
},
{
 "id": "gin-c321",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Cardiopatías congénitas: exposición a litio",
 "difficulty": "basica",
 "src": "udea_gin26",
 "vignette": "Mujer con trastorno bipolar recibió <span class='hy'>litio</span> durante el primer trimestre. ¿Qué cardiopatía se debe buscar en el feto?",
 "options": [
  "Anomalía de Ebstein",
  "Estenosis aórtica supravalvular",
  "Coartación de la aorta",
  "Bloqueo auriculoventricular completo"
 ],
 "correct": 0,
 "whyCorrect": "La exposición al litio se asocia con la anomalía de Ebstein.",
 "pearl": "Litio: anomalía de Ebstein.",
 "trap": "Confundir con las lesiones de origen genético o inmune.",
 "cita": [
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, teratógenos",
   "texto": "El litio (anomalía de Ebstein)"
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, 7q11.23",
   "texto": "Microdeleción en 7q11.23 (síndrome de Williams-Beuren): Se afecta el gen de la elastina. Está asociada casi en un 100 % a estenosis aórtica supravalvular."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, Turner",
   "texto": "A.1.4: Síndrome de Turner (45XO): Alrededor del 20 al 40 % presentan CC, principalmente coartación de aorta y anomalías valvulares aórticas, sobre todo válvula bicúspide."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, autoanticuerpos",
   "texto": "La presencia de anticuerpos AntiRo (SSA) y Anti-La (SSB) puede causar inflamación del sistema de conducción y bloqueo cardíaco congénito"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: es la asociación descrita.",
  "No: es propia del síndrome de Williams-Beuren.",
  "No: es propia del síndrome de Turner.",
  "No: es propia de los anticuerpos anti-Ro."
 ]
},
{
 "id": "gin-c322",
 "tipo": "conducta",
 "topic": "Obstetricia · Cardiopatías congénitas: antiinflamatorios en el tercer trimestre",
 "difficulty": "residencia",
 "src": "udea_gin26",
 "vignette": "Gestante de <span class='hy'>33 semanas</span> pide naproxeno diario por dolor lumbar. ¿Qué efecto en el corazón fetal quieres evitar?",
 "options": [
  "Cierre prematuro del conducto arterioso",
  "Miocardiopatía hipertrófica del feto",
  "Taquicardia fetal con cardiomegalia",
  "Miocarditis fetal con falla cardíaca"
 ],
 "correct": 0,
 "whyCorrect": "Los antiinflamatorios no esteroideos en el tercer trimestre pueden cerrar antes de tiempo el conducto arterioso.",
 "pearl": "AINE en tercer trimestre: cierre del ductus.",
 "trap": "Dar por inocuo un analgésico común al final del embarazo.",
 "cita": [
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, teratógenos",
   "texto": "el uso de AINES en el tercer trimestre (riesgo de cierre prematuro del ductus arterioso)."
  },
  {
   "donde": "Memorias UdeA 2026, capítulo de cardiopatías fetales",
   "texto": "En el tercer trimestre aumenta el riesgo de miocardiopatía hipertrófica."
  },
  {
   "donde": "Memorias UdeA 2026, capítulo de cardiopatías fetales",
   "texto": "El hipertiroidismo materno, por paso de inmunoglobulinas puede presentar afectación fetal, comúnmente con taquicardia, cardiomegalia, falla cardíaca e hidrops fetal."
  },
  {
   "donde": "Memorias UdeA 2026, capítulo de cardiopatías fetales",
   "texto": "Coxsackie A y B: Tienen gran tropismo por el corazón fetal, puede asociarse a miocarditis y falla cardíaca"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: es el efecto descrito en el tercer trimestre.",
  "No: se asocia con diabetes materna.",
  "No: se asocia con hipertiroidismo materno.",
  "No: se asocia con infecciones como la de Coxsackie."
 ]
},
{
 "id": "gin-c323",
 "tipo": "conducta",
 "topic": "Obstetricia · Cardiopatías congénitas: defecto auriculoventricular",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "La ecocardiografía fetal muestra un <span class='hy'>defecto septal auriculoventricular</span>. ¿Qué estudio genético ofreces de entrada?",
 "options": [
  "Cariotipo fetal",
  "Sonda FISH para 22q11.2",
  "Secuenciación del gen TBX5",
  "Genes del síndrome de Noonan"
 ],
 "correct": 0,
 "whyCorrect": "Ante un defecto septal auriculoventricular se debe realizar como mínimo un cariotipo fetal, por su relación con la trisomía 21 y otras aneuploidías.",
 "pearl": "Canal AV: cariotipo como mínimo.",
 "trap": "Pedir una sonda dirigida a otro síndrome.",
 "cita": [
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, trisomía 21",
   "texto": "A.1.1: Trisomía 21 (Síndrome de Down): Es la más frecuente. Entre el 40 % y 55 % de estos niños tienen CC, en quienes destacan los defectos septales auriculoventriculares, ventriculares, auriculares y la Tetralogía de Fallot. Siempre que se encuentre un defecto septal auriculoventricular debemos realizar como mínimo, un cariotipo fetal."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, 22q11.2",
   "texto": "Está presente en el 75 % de los pacientes con anomalías conotruncales (tronco arterioso, interrupción del arco aórtico, tetralogía de Fallot)"
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, Holt-Oram",
   "texto": "Mutaciones en TBX5, gen que regula los factores de transcripción. El 75 % tiene anomalías cardíacas, usualmente defectos septales con bloqueos progresivos AV."
  },
  {
   "donde": "Memorias UdeA 2026, capítulo de cardiopatías fetales",
   "texto": "Síndrome de Noonan: Mutaciones en PTPN11 (50 % de los casos), SOS1 y KRAS. Presentan CC en un 90 % de los casos, y son las más frecuentes la estenosis pulmonar y miocardiopatía hipertrófica."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: es el estudio mínimo indicado.",
  "No: ese síndrome se asocia a lesiones conotruncales.",
  "No: corresponde a un síndrome con defectos y bloqueos.",
  "No: ese síndrome da estenosis pulmonar y miocardiopatía."
 ]
},
{
 "id": "gin-c324",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Cardiopatías congénitas: lesión conotruncal",
 "difficulty": "avanzada",
 "src": "udea_gin26",
 "vignette": "Feto con <span class='hy'>interrupción del arco aórtico</span> en la ecocardiografía. ¿Qué alteración genética se debe sospechar en primer lugar?",
 "options": [
  "Microdeleción 22q11.2",
  "Microdeleción 7q11.23",
  "Mutación de FBN1",
  "Monosomía del cromosoma X"
 ],
 "correct": 0,
 "whyCorrect": "Las anomalías conotruncales (tronco arterioso, interrupción del arco aórtico, tetralogía de Fallot) orientan a la microdeleción 22q11.2, y la cardiopatía es su principal signo prenatal.",
 "pearl": "Conotruncal: pensar en 22q11.2.",
 "trap": "Confundirla con la microdeleción de Williams.",
 "cita": [
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, 22q11.2",
   "texto": "anomalías conotruncales (tronco arterioso, interrupción del arco aórtico, tetralogía de Fallot). La malformación cardíaca es el signo de alarma prenatal más importante para esta deleción"
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, 7q11.23",
   "texto": "Microdeleción en 7q11.23 (síndrome de Williams-Beuren): Se afecta el gen de la elastina. Está asociada casi en un 100 % a estenosis aórtica supravalvular."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, Turner",
   "texto": "A.1.4: Síndrome de Turner (45XO): Alrededor del 20 al 40 % presentan CC, principalmente coartación de aorta y anomalías valvulares aórticas, sobre todo válvula bicúspide."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, Marfan",
   "texto": "Síndrome de Marfán: Mutaciones en FBN1; conlleva riesgo de dilatación de la raíz aórtica desarrollada a lo largo de la vida o prolapso de válvula mitral. No se hace la detección de la CC en la etapa prenatal."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: es la asociación conotruncal clásica.",
  "No: se asocia a estenosis aórtica supravalvular.",
  "No: el síndrome de Marfan no se detecta así antes de nacer.",
  "No: se asocia más a coartación."
 ]
},
{
 "id": "gin-c325",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Cardiopatías congénitas: higroma quístico",
 "difficulty": "dificil",
 "src": "udea_gin26",
 "vignette": "Feto femenino con higroma quístico y cariotipo <span class='hy'>45,X</span>. ¿Qué lesiones cardíacas son las más probables?",
 "options": [
  "Coartación de aorta y válvula aórtica bicúspide",
  "Estenosis pulmonar y miocardiopatía hipertrófica",
  "Defecto auriculoventricular y tronco arterioso",
  "Anomalía de Ebstein y comunicación interventricular"
 ],
 "correct": 0,
 "whyCorrect": "En el síndrome de Turner predominan la coartación de aorta y las anomalías valvulares aórticas, sobre todo la válvula bicúspide.",
 "pearl": "Turner: coartación y aorta bicúspide.",
 "trap": "Confundirlo con Noonan, que también da higroma.",
 "cita": [
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, Turner",
   "texto": "principalmente coartación de aorta y anomalías valvulares aórticas, sobre todo válvula bicúspide."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, higroma",
   "texto": "Higroma quístico: sospecha de síndrome de Turner que se asocia a coartación de aorta y válvula aórtica bicúspide."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, Noonan",
   "texto": "Síndrome de Noonan: Mutaciones en PTPN11 (50 % de los casos), SOS1 y KRAS. Presentan CC en un 90 % de los casos, y son las más frecuentes la estenosis pulmonar y miocardiopatía hipertrófica."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, trisomía 21",
   "texto": "A.1.1: Trisomía 21 (Síndrome de Down): Es la más frecuente. Entre el 40 % y 55 % de estos niños tienen CC, en quienes destacan los defectos septales auriculoventriculares, ventriculares, auriculares y la Tetralogía de Fallot. Siempre que se encuentre un defecto septal auriculoventricular debemos realizar como mínimo, un cariotipo fetal."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, trisomías",
   "texto": "casi todos los fetos con trisomía 18 tienen cardiopatías congénitas (mayor al 75 %), con presentación más frecuente de defecto septal ventricular y troncus arterioso."
  },
  {
   "donde": "Curso de Ginecología y Obstetricia UdeA, capítulo de cardiopatías fetales, teratógenos",
   "texto": "También drogas de abuso como alcohol (síndrome alcohólico fetal, el 50 % presenta CC), tabaco, tetrahidrocanabinoide (anomalía de Ebstein y CIV)"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: son las lesiones típicas.",
  "No: es el patrón del síndrome de Noonan.",
  "No: orienta a trisomías.",
  "No: se asocia a exposición a sustancias."
 ]
},
{
 "id": "gin-c326",
 "tipo": "conducta",
 "topic": "Obstetricia · Estreptococo del grupo B: cesárea programada",
 "difficulty": "residencia",
 "src": "nejm_sgb26",
 "vignette": "Mujer con colonización rectovaginal documentada llega a las 39 semanas para <span class='hy'>cesárea electiva</span> por antecedente de miomectomía. No tiene contracciones ni ha roto membranas. ¿Qué profilaxis antiestreptocócica corresponde?",
 "options": [
  "Penicilina G desde el ingreso",
  "No requiere profilaxis para estreptococo",
  "Ampicilina hasta 48 horas después",
  "Nuevo cultivo antes de la cirugía"
 ],
 "correct": 1,
 "whyCorrect": "Con cesárea programada antes del inicio del trabajo de parto y membranas íntegras no está indicada la profilaxis intraparto contra estreptococo, sin importar la edad gestacional.",
 "pearl": "Sin trabajo de parto y sin ruptura, no hay paso por el canal.",
 "trap": "Dar profilaxis solo porque el cultivo es positivo.",
 "cita": [
  {
   "donde": "N Engl J Med 2026, enfermedad por estreptococo del grupo B, excepción",
   "texto": "cesarean birth before onset of labor and with intact membranes at time of delivery, antibiotic prophylaxis for group B streptococcus is not indicated"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no está indicada en este escenario.",
  "Correcta: es la excepción descrita.",
  "No: no hay indicación posparto.",
  "No: el estado ya se conoce."
 ]
},
{
 "id": "gin-c327",
 "tipo": "conducta",
 "topic": "Obstetricia · Estreptococo del grupo B: estado desconocido en pretérmino",
 "difficulty": "basica",
 "src": "nejm_sgb26",
 "vignette": "Gestante de 33 semanas en <span class='hy'>trabajo de parto pretérmino</span>, sin cultivo para estreptococo del grupo B en este embarazo. ¿Cuál es la conducta frente a este germen?",
 "options": [
  "Tomar cultivo y esperar el resultado",
  "No dar antibiótico porque no hay fiebre",
  "Iniciar profilaxis antibiótica intraparto",
  "Tratar solo al recién nacido si presenta síntomas"
 ],
 "correct": 2,
 "whyCorrect": "Con estado desconocido, el trabajo de parto antes de las 37 semanas indica profilaxis intraparto.",
 "pearl": "Desconocido más pretérmino: profilaxis.",
 "trap": "Esperar el cultivo mientras avanza el parto.",
 "cita": [
  {
   "donde": "N Engl J Med 2026, enfermedad por estreptococo del grupo B, estado desconocido",
   "texto": "Unknown group B streptococcus status in current pregnancy and any"
  },
  {
   "donde": "N Engl J Med 2026, enfermedad por estreptococo del grupo B, pretérmino",
   "texto": "Preterm onset of labor (gestation <37 wk)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el parto no espera el resultado.",
  "No: la prematurez basta para indicarla.",
  "Correcta: es una indicación establecida.",
  "No: la prevención es intraparto."
 ]
},
{
 "id": "gin-c328",
 "tipo": "conducta",
 "topic": "Obstetricia · Estreptococo del grupo B: alergia a penicilina de bajo riesgo",
 "difficulty": "dificil",
 "src": "nejm_sgb26",
 "vignette": "Primigestante portadora de estreptococo B inicia contracciones a las 39 semanas. De niña, la amoxicilina le produjo <span class='hy'>un brote cutáneo sin otras molestias</span>; nunca se estudió. ¿Cuál de estos antibióticos conviene?",
 "options": [
  "Cefazolina IV",
  "Clindamicina IV",
  "Vancomicina IV",
  "Eritromicina IV"
 ],
 "correct": 0,
 "whyCorrect": "La cefazolina es profilaxis adecuada; clindamicina y vancomicina son menos eficaces para prevenir la enfermedad de inicio temprano, y la resistencia a macrólidos y lincosamidas es alta.",
 "pearl": "Alergia no grave: cefazolina antes que clindamicina.",
 "trap": "Saltar a clindamicina ante cualquier etiqueta de alergia.",
 "cita": [
  {
   "donde": "N Engl J Med 2026, enfermedad por estreptococo del grupo B, alternativas",
   "texto": "Although cefazolin can be considered adequate prophylaxis against group B strepto- coccus, clindamycin and vancomycin are not as effective in preventing early-onset disease."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: alternativa adecuada y eficaz.",
  "No: menos eficaz y con mucha resistencia.",
  "No: menos eficaz; se reserva.",
  "No: la resistencia es muy frecuente."
 ]
},
{
 "id": "gin-c329",
 "tipo": "conducta",
 "topic": "Obstetricia · Estreptococo del grupo B: bacteriuria en el embarazo",
 "difficulty": "residencia",
 "src": "nejm_sgb26",
 "vignette": "Gestante a término en trabajo de parto. A las 14 semanas tuvo <span class='hy'>bacteriuria por estreptococo del grupo B</span>, tratada, con urocultivo de control negativo. ¿Qué hace?",
 "options": [
  "Tomar cultivo rectovaginal y decidir",
  "No dar profilaxis porque ya fue tratada",
  "Pedir prueba molecular antes de decidir",
  "Dar profilaxis intraparto"
 ],
 "correct": 3,
 "whyCorrect": "Quien tuvo bacteriuria por estreptococo del grupo B en el embarazo se considera colonizada al parto aunque haya recibido tratamiento.",
 "pearl": "Bacteriuria por estreptococo B equivale a colonización.",
 "trap": "Creer que tratar la bacteriuria elimina la colonización.",
 "cita": [
  {
   "donde": "N Engl J Med 2026, enfermedad por estreptococo del grupo B, bacteriuria",
   "texto": "Even after ap- propriate treatment, pregnant persons with these conditions are considered to be colonized with group B streptococcus at the time of childbirth."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se necesita confirmar.",
  "No: el tratamiento no erradica la colonización.",
  "No: ya se considera colonizada.",
  "Correcta: se asume colonizada."
 ]
},
{
 "id": "gin-c330",
 "tipo": "datos",
 "topic": "Obstetricia · Estreptococo del grupo B: momento del tamizaje",
 "difficulty": "basica",
 "src": "nejm_sgb26",
 "vignette": "Una gestante de 28 semanas pregunta cuándo le tomarán el <span class='hy'>cultivo para estreptococo del grupo B</span>, en un programa de tamizaje universal basado en cultivo. ¿Qué le responde?",
 "options": [
  "Entre las 24 y 28 semanas",
  "A las 36 semanas o después",
  "Entre las 30 y 32 semanas",
  "Solo al iniciar el trabajo de parto"
 ],
 "correct": 1,
 "whyCorrect": "El cultivo tomado a las 36 semanas o después es el que mejor refleja la colonización al momento del parto.",
 "pearl": "Tamizaje desde la semana 36.",
 "trap": "Tamizar temprano, junto con la curva de glucosa.",
 "cita": [
  {
   "donde": "N Engl J Med 2026, enfermedad por estreptococo del grupo B, momento",
   "texto": "vaginal culture for group B streptococcus per- formed at 36 weeks’ gestation or later correlates"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: demasiado temprano para predecir.",
  "Correcta: es el momento que correlaciona.",
  "No: la colonización puede cambiar después.",
  "No: no permitiría planear la profilaxis."
 ]
},
{
 "id": "gin-c331",
 "tipo": "conducta",
 "topic": "Obstetricia · Estreptococo del grupo B: hijo previo afectado",
 "difficulty": "residencia",
 "src": "nejm_sgb26",
 "vignette": "Multípara cuyo primer bebé fue hospitalizado por <span class='hy'>meningitis por Streptococcus agalactiae</span> ingresa a término con contracciones. Su hisopado de este control salió negativo. ¿Cuál es la conducta materna?",
 "options": [
  "Observar sin antibiótico por cultivo negativo",
  "Antibiótico solo si aparece fiebre",
  "Profilaxis intraparto con penicilina",
  "Repetir el cultivo y decidir luego"
 ],
 "correct": 2,
 "whyCorrect": "El antecedente de un hijo con enfermedad por estreptococo del grupo B es por sí mismo indicación de profilaxis intraparto.",
 "pearl": "Hijo previo afectado: profilaxis sin mirar el cultivo.",
 "trap": "Confiar en el cultivo negativo actual.",
 "cita": [
  {
   "donde": "N Engl J Med 2026, enfermedad por estreptococo del grupo B, antecedente",
   "texto": "Group B streptococcal disease in previous infant"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el antecedente pesa más que el cultivo.",
  "No: esperar la fiebre es tarde.",
  "Correcta: indicación independiente del cultivo.",
  "No: no hace falta otro cultivo."
 ]
},
{
 "id": "gin-c332",
 "tipo": "conducta",
 "topic": "Obstetricia · Herpes genital en el embarazo: supresión al final de la gestación",
 "difficulty": "residencia",
 "src": "eu_herpes24",
 "vignette": "Gestante de 30 años, <span class='hy'>semana 34</span>, con antecedente de herpes genital recurrente, sin lesiones hoy y sin riesgo de parto pretérmino. ¿Qué indicas respecto al antiviral?",
 "options": [
  "Aciclovir 400 mg tres veces al día desde la semana 36",
  "Aciclovir 400 mg solo si aparece un brote en el parto",
  "Cesárea electiva sin antiviral por el antecedente",
  "Aciclovir en crema vulvar desde la semana 36"
 ],
 "correct": 0,
 "whyCorrect": "A toda mujer con antecedente de herpes genital se le ofrece aciclovir supresor desde la semana 36, que reduce las lesiones a término y la necesidad de cesárea.",
 "pearl": "Antecedente de herpes: supresión desde la semana 36.",
 "trap": "Indicar cesárea solo por el antecedente.",
 "cita": [
  {
   "donde": "Guía europea de herpes genital (J Eur Acad Dermatol Venereol 2025), supresión",
   "texto": "Daily suppressive aciclovir 400 mg three times a day from 36 weeks gestation should therefore be offered to all women with a history of genital herpes"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la supresión recomendada.",
  "No: la supresión debe ser previa.",
  "No: el antecedente no obliga a cesárea.",
  "No: los tópicos no sirven para esto."
 ]
},
{
 "id": "gin-c333",
 "tipo": "conducta",
 "topic": "Obstetricia · Herpes genital en el embarazo: primer episodio cerca del parto",
 "difficulty": "dificil",
 "src": "eu_herpes24",
 "vignette": "Primigestante de 26 años, semana 37, con <span class='hy'>primer episodio</span> de herpes genital confirmado hace 5 días. Se espera el parto en las próximas semanas. ¿Qué vía del parto se debe considerar?",
 "options": [
  "Parto vaginal con electrodo en el cuero cabelludo",
  "Cesárea por el alto riesgo de excreción viral",
  "Inducción inmediata antes de que avance el brote",
  "Parto vaginal si las lesiones ya no duelen"
 ],
 "correct": 1,
 "whyCorrect": "Cuando el primer episodio ocurre cerca del parto, en especial con síntomas dentro de las 6 semanas previas, debe considerarse la cesárea porque el riesgo de excreción viral en el trabajo de parto es muy alto.",
 "pearl": "Primer episodio en las últimas 6 semanas: pensar en cesárea.",
 "trap": "Tratarlo como una recurrencia, donde el riesgo neonatal es bajo.",
 "cita": [
  {
   "donde": "Guía europea de herpes genital (J Eur Acad Dermatol Venereol 2025), cesárea",
   "texto": "Caesarean section should be considered for all women, particularly those developing symptoms within 6 weeks of delivery"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aumenta el riesgo de inoculación.",
  "Correcta: es lo que se debe considerar.",
  "No: inducir no reduce la excreción viral.",
  "No: el dolor no mide la excreción."
 ]
},
{
 "id": "gin-c334",
 "tipo": "datos",
 "topic": "Obstetricia · Herpes genital en el embarazo: consejería en la recurrencia",
 "difficulty": "basica",
 "src": "eu_herpes24",
 "vignette": "Gestante de 33 años con herpes genital desde hace años pregunta, preocupada, por el <span class='hy'>riesgo para su bebé</span> si tiene brotes recurrentes. ¿Qué le explicas?",
 "options": [
  "El riesgo de herpes neonatal es muy alto",
  "El riesgo de herpes neonatal es bajo",
  "Toda recurrencia obliga a interrumpir la gestación",
  "El virus atraviesa la placenta en cada brote"
 ],
 "correct": 1,
 "whyCorrect": "Las mujeres con herpes genital recurrente deben ser informadas de que el riesgo de herpes neonatal es bajo.",
 "pearl": "Recurrente: riesgo neonatal bajo. Primario tardío: riesgo alto.",
 "trap": "Extrapolar el riesgo del primer episodio a las recurrencias.",
 "cita": [
  {
   "donde": "Guía europea de herpes genital (J Eur Acad Dermatol Venereol 2025), consejería",
   "texto": "Women with recurrent genital herpes should be informed that the risk of neonatal herpes is low"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: eso aplica al primario cercano al parto.",
  "Correcta: es la información que debe darse.",
  "No: no es indicación de interrupción.",
  "No: no es el mecanismo habitual."
 ]
},
{
 "id": "gin-c335",
 "tipo": "datos",
 "topic": "Obstetricia · Herpes genital en el embarazo: coinfección por VIH",
 "difficulty": "avanzada",
 "src": "eu_herpes24",
 "vignette": "Gestante con infección por <span class='hy'>VIH</span> y antecedente de herpes genital que planea parto vaginal. ¿Desde qué semana se le ofrece aciclovir supresor?",
 "options": [
  "Desde la semana 24",
  "Desde la semana 32",
  "Desde la semana 36",
  "Desde la semana 39"
 ],
 "correct": 1,
 "whyCorrect": "En mujeres con VIH y antecedente de herpes genital la supresión empieza antes, desde la semana 32, para reducir la transmisión del VIH, sobre todo si se planea parto vaginal.",
 "pearl": "Con VIH se adelanta de la 36 a la 32.",
 "trap": "Aplicar la misma semana que en la gestante sin VIH.",
 "cita": [
  {
   "donde": "Guía europea de herpes genital (J Eur Acad Dermatol Venereol 2025), VIH",
   "texto": "should be offered daily suppressive aciclovir 400 mg three times a day from 32 weeks gestation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: más temprano de lo indicado.",
  "Correcta: se inicia en la semana 32.",
  "No: es la semana para quien no tiene VIH.",
  "No: demasiado tarde."
 ]
},
{
 "id": "gin-c336",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Embarazo gemelar: determinación de la corionicidad",
 "difficulty": "basica",
 "src": "isuog_twin25",
 "vignette": "Ecografía a las 12 semanas con dos fetos. En la inserción de la membrana que los separa se ve una <span class='hy'>proyección triangular gruesa de tejido (signo lambda)</span>. ¿Qué tipo de gestación es?",
 "options": [
  "Bicorial biamniótica",
  "Monocorial biamniótica",
  "Monocorial monoamniótica",
  "Gemelos unidos o siameses"
 ],
 "correct": 0,
 "whyCorrect": "El signo lambda o pico gemelar indica membranas coriónicas fusionadas entre las amnióticas, propio de la gestación bicorial biamniótica; la monocorial biamniótica muestra el signo en T.",
 "pearl": "Lambda: bicorial. T: monocorial biamniótica.",
 "trap": "Confundir el signo lambda con el signo en T.",
 "cita": [
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: signo lambda",
   "texto": "In dichorionic diamniotic (DCDA) twin pregnancy, the twins are separated by a thick layer of fused chorionic membranes, with two thin amniotic layers, one on each side, giving the appearance of a ‘full lambda’ or ‘twin peak sign’"
  },
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: signo T",
   "texto": "monochorionic diamniotic (MCDA) twin pregnancy (T‐sign or empty lambda sign)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el hallazgo típico.",
  "No: muestra una membrana fina con signo en T.",
  "No: no tiene membrana entre los fetos.",
  "No: comparten partes corporales, sin membrana."
 ]
},
{
 "id": "gin-c337",
 "tipo": "conducta",
 "topic": "Obstetricia · Embarazo gemelar: edad gestacional en el primer trimestre",
 "difficulty": "residencia",
 "src": "isuog_twin25",
 "vignette": "Gestación gemelar espontánea en ecografía de la semana 11. Las <span class='hy'>longitudes cráneo-caudales son de 45 y 49 mm</span>. ¿Cuál usas para calcular la edad gestacional?",
 "options": [
  "La longitud del gemelo mayor",
  "La longitud del gemelo menor",
  "El promedio de las dos longitudes",
  "La fecha de la última menstruación"
 ],
 "correct": 0,
 "whyCorrect": "En gemelos concebidos espontáneamente se usa la mayor de las dos longitudes cráneo-caudales para estimar la edad gestacional.",
 "pearl": "Gemelos: fechar con el feto de mayor longitud.",
 "trap": "Promediar las dos medidas.",
 "cita": [
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: datación",
   "texto": "In twin pregnancies conceived spontaneously, the larger of the two crown–rump lengths (CRLs) should be used to estimate gestational age"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la medida recomendada.",
  "No: subestima la edad y oculta un retraso de crecimiento.",
  "No: no es el método recomendado.",
  "No: es menos precisa que la ecografía temprana."
 ]
},
{
 "id": "gin-c338",
 "tipo": "datos",
 "topic": "Obstetricia · Embarazo gemelar: seguimiento de la gestación monocorial",
 "difficulty": "residencia",
 "src": "isuog_twin25",
 "vignette": "Gestante con embarazo <span class='hy'>monocorial biamniótico no complicado</span>. A partir de la semana 16, ¿cada cuánto debe tener ecografía?",
 "options": [
  "Cada semana",
  "Cada 2 semanas",
  "Cada 4 semanas",
  "Cada 6 semanas"
 ],
 "correct": 1,
 "whyCorrect": "La gestación monocorial no complicada se examina en el primer trimestre y cada 2 semanas después de la semana 16 para detectar a tiempo el síndrome de transfusión feto-fetal.",
 "pearl": "Monocorial: ecografía cada 2 semanas desde la 16.",
 "trap": "Seguirla cada 4 semanas como a la bicorial.",
 "cita": [
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: seguimiento",
   "texto": "Uncomplicated monochorionic twins should have a first‐trimester scan and be scanned every 2 weeks after 16 weeks, in order to detect TTTS in a timely manner"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se reserva para situaciones complicadas.",
  "Correcta: es el intervalo recomendado.",
  "No: es un intervalo propio de la bicorial.",
  "No: el síndrome puede instalarse entre controles."
 ]
},
{
 "id": "gin-c339",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Embarazo gemelar: diagnóstico de transfusión feto-fetal",
 "difficulty": "dificil",
 "src": "isuog_twin25",
 "vignette": "Embarazo monocorial biamniótico de 19 semanas. Un feto tiene bolsillo vertical máximo de <span class='hy'>1,5 cm</span> y el otro de <span class='hy'>9 cm</span>. ¿Cuál es el diagnóstico?",
 "options": [
  "Síndrome de transfusión feto-fetal",
  "Restricción selectiva del crecimiento",
  "Secuencia anemia-policitemia",
  "Rotura de membranas de un saco"
 ],
 "correct": 0,
 "whyCorrect": "El síndrome exige un desequilibrio marcado de líquido: donante con bolsillo máximo de 2 cm o menos y receptor con 8 cm o más en la clasificación de Quintero.",
 "pearl": "Transfusión feto-fetal: un saco con 2 cm o menos y el otro con 8 cm o más.",
 "trap": "Atribuirlo a restricción selectiva sin mirar el líquido del otro feto.",
 "cita": [
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: criterio",
   "texto": "the ‘donor’ twin has a DVP ≤ 2 cm (oligohydramnios) and the ‘recipient’ twin has a DVP ≥ 8 cm (polyhydramnios)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: cumple oligohidramnios y polihidramnios.",
  "No: se define por peso y discordancia, no por polihidramnios.",
  "No: se detecta por velocidad de la arteria cerebral media.",
  "No: no explica el exceso de líquido del otro saco."
 ]
},
{
 "id": "gin-c340",
 "tipo": "conducta",
 "topic": "Obstetricia · Embarazo gemelar: tratamiento de la transfusión feto-fetal",
 "difficulty": "residencia",
 "src": "isuog_twin25",
 "vignette": "Gestante de 20 semanas con síndrome de transfusión feto-fetal en <span class='hy'>estadio III de Quintero</span>, en un centro con medicina fetal. ¿Cuál es el tratamiento de elección?",
 "options": [
  "Ablación con láser de las anastomosis",
  "Amniodrenajes seriados del receptor",
  "Vigilancia ecográfica semanal",
  "Interrupción inmediata por cesárea"
 ],
 "correct": 0,
 "whyCorrect": "La ablación con láser es el tratamiento de elección en los estadios II, III y IV de Quintero; la amniorreducción seriada es alternativa después de la semana 26 cuando no hay láser.",
 "pearl": "Quintero II a IV: láser.",
 "trap": "Elegir amniorreducción antes de la semana 26 habiendo láser.",
 "cita": [
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: láser",
   "texto": "Laser ablation is the treatment of choice for TTTS at Quintero Stages II, III and IV"
  },
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: alternativa",
   "texto": "When laser treatment is not available, serial amnioreduction is an acceptable alternative after 26 weeks' gestation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: actúa sobre la causa.",
  "No: es alternativa tardía si no hay láser.",
  "No: se puede considerar en estadio I asintomático.",
  "No: el feto no es viable para eso."
 ]
},
{
 "id": "gin-c341",
 "tipo": "datos",
 "topic": "Obstetricia · Embarazo gemelar: punto de corte de longitud cervical",
 "difficulty": "avanzada",
 "src": "isuog_twin25",
 "vignette": "Gestante con embarazo gemelar en la ecografía de detalle de la semana 20. ¿Qué <span class='hy'>longitud cervical</span> se usa como punto de corte pragmático para riesgo de parto pretérmino?",
 "options": [
  "15 mm",
  "25 mm",
  "30 mm",
  "35 mm"
 ],
 "correct": 1,
 "whyCorrect": "La longitud cervical transvaginal es el método preferido de tamizaje y 25 mm es un corte pragmático entre las semanas 18 y 24.",
 "pearl": "Gemelar: cérvix de 25 mm o menos entre las semanas 18 y 24 marca riesgo.",
 "trap": "Confundirlo con los 15 mm en que puede considerarse el cerclaje.",
 "cita": [
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: corte",
   "texto": "25 mm is a pragmatic cut‐off between 18 and 24 gestational weeks"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es el umbral en que puede considerarse cerclaje.",
  "Correcta: es el punto de corte de tamizaje.",
  "No: es más alto que el recomendado.",
  "No: es más alto que el recomendado."
 ]
},
{
 "id": "gin-c342",
 "tipo": "conducta",
 "topic": "Obstetricia · Embarazo gemelar: progesterona preventiva",
 "difficulty": "dificil",
 "src": "isuog_twin25",
 "vignette": "Gestante de 18 semanas con embarazo gemelar, sin antecedentes y con <span class='hy'>cérvix de 38 mm</span>. Pide progesterona para prevenir parto pretérmino. ¿Qué indicas?",
 "options": [
  "No formularla de forma rutinaria",
  "Progesterona vaginal hasta la semana 36",
  "Caproato de progesterona semanal",
  "Cerclaje cervical profiláctico"
 ],
 "correct": 0,
 "whyCorrect": "La progesterona profiláctica no se recomienda en el embarazo gemelar no seleccionado; la vaginal puede considerarse si el cérvix mide 25 mm o menos.",
 "pearl": "Gemelar con cérvix normal: sin progesterona de rutina.",
 "trap": "Formularla solo por tratarse de un embarazo gemelar.",
 "cita": [
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: rutina",
   "texto": "Prophylactic use of progesterone is not recommended for the prevention of preterm birth in unselected twin pregnancy"
  },
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: cérvix corto",
   "texto": "Prophylactic use of vaginal progesterone may be considered in twin pregnancy with cervical length ≤ 25 mm"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: no hay indicación con cérvix normal.",
  "No: se considera con cérvix de 25 mm o menos.",
  "No: no previene el parto en gemelar no seleccionado.",
  "No: se considera con cérvix muy corto o dilatado."
 ]
},
{
 "id": "gin-c343",
 "tipo": "datos",
 "topic": "Obstetricia · Embarazo gemelar: restricción selectiva del crecimiento",
 "difficulty": "avanzada",
 "src": "isuog_twin25",
 "vignette": "Para definir de forma convencional la <span class='hy'>restricción selectiva del crecimiento</span> se exige que un feto esté bajo el percentil 10. ¿Qué discordancia mínima de peso estimado entre gemelos se requiere además?",
 "options": [
  "10 %",
  "15 %",
  "25 %",
  "40 %"
 ],
 "correct": 2,
 "whyCorrect": "Se define convencionalmente como un feto con peso estimado bajo el percentil 10 y discordancia entre gemelos de 25 % o más.",
 "pearl": "Restricción selectiva: un feto bajo p10 y discordancia de 25 % o más.",
 "trap": "Usar la discordancia sin mirar el percentil.",
 "cita": [
  {
   "donde": "ISUOG 2025, ecografía en embarazo gemelar: definición",
   "texto": "sFGR is conventionally defined as a condition in which one fetus has EFW < 10^th^ centile and the intertwin EFW discordance is ≥ 25%"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es un margen dentro de lo esperable.",
  "No: es menor que el umbral.",
  "Correcta: es la discordancia de la definición.",
  "No: es muy superior al umbral."
 ]
},
{
 "id": "gin-c344",
 "tipo": "conducta",
 "topic": "Ginecología · Endometriosis: cirugía del endometrioma",
 "difficulty": "residencia",
 "src": "eshre_endo22",
 "vignette": "Mujer de 29 años con <span class='hy'>endometrioma ovárico de 6 cm</span> y dolor que no cede con tratamiento hormonal; se decide operar. ¿Qué técnica reduce más la recurrencia y el dolor?",
 "options": [
  "Quistectomía con extracción de la cápsula",
  "Drenaje y coagulación de la cápsula",
  "Punción y aspiración guiada por ecografía",
  "Ooforectomía del lado comprometido"
 ],
 "correct": 0,
 "whyCorrect": "Al operar un endometrioma se debe hacer quistectomía en lugar de drenaje y coagulación, porque reduce la recurrencia del quiste y del dolor.",
 "pearl": "Endometrioma que se opera: quistectomía, no drenaje.",
 "trap": "Drenar y coagular por parecer más conservador.",
 "cita": [
  {
   "donde": "Guía ESHRE de endometriosis: quistectomía",
   "texto": "clinicians should perform cystectomy instead of drainage and coagulation, as cystectomy reduces recurrence of endometrioma and endometriosis-associated pain"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: menor recurrencia y menos dolor.",
  "No: recidiva con más frecuencia.",
  "No: el quiste se vuelve a llenar.",
  "No: es excesiva en una mujer joven."
 ]
},
{
 "id": "gin-c345",
 "tipo": "conducta",
 "topic": "Ginecología · Endometriosis: infertilidad y supresión ovárica",
 "difficulty": "residencia",
 "src": "eshre_endo22",
 "vignette": "Pareja que busca embarazo hace 18 meses. Ella tiene <span class='hy'>endometriosis</span> y pide un análogo de GnRH durante 6 meses \"para quedar embarazada más fácil\". ¿Qué respondes?",
 "options": [
  "No indicarlo: no mejora la fertilidad",
  "Indicarlo y suspenderlo antes de concebir",
  "Cambiarlo por anticonceptivos continuos",
  "Indicarlo junto con letrozol diario"
 ],
 "correct": 0,
 "whyCorrect": "En mujeres infértiles con endometriosis no se debe prescribir supresión ovárica para mejorar la fertilidad.",
 "pearl": "Infertilidad: la supresión hormonal no ayuda a concebir.",
 "trap": "Retrasar el embarazo con tratamiento hormonal sin beneficio.",
 "cita": [
  {
   "donde": "Guía ESHRE de endometriosis: supresión",
   "texto": "In infertile women with endometriosis, clinicians should not prescribe ovarian suppression treatment to improve fertility"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: solo retrasa la búsqueda.",
  "No: tampoco ofrece beneficio reproductivo.",
  "No: también suprime la ovulación.",
  "No: no mejora la fertilidad en este contexto."
 ]
},
{
 "id": "gin-c346",
 "tipo": "conducta",
 "topic": "Ginecología · Endometriosis: endometrioma antes de reproducción asistida",
 "difficulty": "dificil",
 "src": "eshre_endo22",
 "vignette": "Mujer de 36 años que va a <span class='hy'>fertilización in vitro</span>. Tiene un endometrioma de 3 cm, asintomático, y reserva ovárica limítrofe. ¿Qué haces con el quiste?",
 "options": [
  "No operarlo de rutina antes del procedimiento",
  "Quistectomía antes de iniciar la estimulación",
  "Drenaje y coagulación dos meses antes",
  "Ooforectomía unilateral preventiva"
 ],
 "correct": 0,
 "whyCorrect": "No se recomienda operar de rutina el endometrioma antes de la reproducción asistida para mejorar la tasa de nacido vivo: no hay beneficio y la cirugía probablemente afecta la reserva ovárica.",
 "pearl": "Endometrioma asintomático antes de FIV: no operar de rutina.",
 "trap": "Operar para mejorar el resultado y perder reserva ovárica.",
 "cita": [
  {
   "donde": "Guía ESHRE de endometriosis: reproducción asistida",
   "texto": "surgery for ovarian endometrioma prior to ART to improve live birth rates, as the current evidence shows no benefit and surgery is likely to have a negative impact on ovarian reserve"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: evita dañar la reserva sin beneficio.",
  "No: se reserva para dolor o acceso a los folículos.",
  "No: recidiva y tampoco mejora el resultado.",
  "No: reduce aún más la reserva."
 ]
},
{
 "id": "gin-c347",
 "tipo": "datos",
 "topic": "Ginecología · Endometriosis: prevención de recurrencia del dolor",
 "difficulty": "avanzada",
 "src": "eshre_endo22",
 "vignette": "Mujer operada por endometriosis que no desea embarazo. Para <span class='hy'>prevenir la recurrencia de la dismenorrea</span> se indica un SIU de levonorgestrel o un anticonceptivo combinado. ¿Durante cuánto tiempo como mínimo?",
 "options": [
  "3 a 6 meses",
  "6 a 12 meses",
  "18 a 24 meses",
  "48 a 60 meses"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda considerar el uso posoperatorio del SIU de levonorgestrel o de un anticonceptivo combinado por al menos 18 a 24 meses como prevención secundaria de la dismenorrea.",
 "pearl": "Posoperatorio sin deseo de embarazo: hormonal por 18 a 24 meses o más.",
 "trap": "Suspender la supresión a los pocos meses.",
 "cita": [
  {
   "donde": "Guía ESHRE de endometriosis: posoperatorio",
   "texto": "postoperative use of a LNG-IUS system (52 mg) or a combined hormonal contraceptive for at least 18–24 months for the secondary prevention of endometriosis-associated dysmenorrhoea"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es demasiado corto.",
  "No: sigue siendo insuficiente.",
  "Correcta: es la duración mínima sugerida.",
  "No: excede el mínimo planteado."
 ]
},
{
 "id": "gin-c348",
 "tipo": "conducta",
 "topic": "Ginecología · Endometriosis: dolor refractario",
 "difficulty": "dificil",
 "src": "eshre_endo22",
 "vignette": "Mujer con endometriosis y dolor que <span class='hy'>persiste pese a progestágenos, análogos de GnRH y dos cirugías</span>. ¿Qué grupo farmacológico se recomienda en este escenario?",
 "options": [
  "Inhibidores de la aromatasa",
  "Antifibrinolíticos orales",
  "Moduladores del CA-125",
  "Antibióticos de amplio espectro"
 ],
 "correct": 0,
 "whyCorrect": "En dolor refractario a otros tratamientos médicos o quirúrgicos se recomiendan los inhibidores de la aromatasa, que pueden combinarse con anticonceptivos, progestágenos o análogos de GnRH.",
 "pearl": "Endometriosis refractaria: inhibidor de aromatasa combinado.",
 "trap": "Repetir cirugías sin probar otra línea médica.",
 "cita": [
  {
   "donde": "Guía ESHRE de endometriosis: aromatasa",
   "texto": "In women with endometriosis-associated pain refractory to other medical or surgical treatment, it is recommended to prescribe aromatase inhibitors"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: reducen el dolor refractario.",
  "No: tratan el sangrado, no la endometriosis.",
  "No: no es un grupo terapéutico.",
  "No: la enfermedad no es infecciosa."
 ]
},
{
 "id": "gin-c349",
 "tipo": "conducta",
 "topic": "Ginecología · Endometriosis: terapia hormonal en la menopausia",
 "difficulty": "avanzada",
 "src": "eshre_endo22",
 "vignette": "Mujer de 49 años con <span class='hy'>antecedente de endometriosis</span> e histerectomía con salpingooforectomía bilateral, ahora con oleadas de calor intensas. ¿Qué debes evitar?",
 "options": [
  "Esquema de estrógeno solo",
  "Terapia combinada de estrógeno y progestágeno",
  "Tratamiento no hormonal de las oleadas",
  "Seguimiento periódico de la densidad ósea"
 ],
 "correct": 0,
 "whyCorrect": "En la posmenopausia con antecedente de endometriosis se deben evitar los esquemas de estrógeno solo por un posible mayor riesgo de transformación maligna; puede considerarse terapia combinada.",
 "pearl": "Antecedente de endometriosis: no dar estrógeno solo, aun sin útero.",
 "trap": "Aplicar la regla general de estrógeno solo tras histerectomía.",
 "cita": [
  {
   "donde": "Guía ESHRE de endometriosis: estrógeno solo",
   "texto": "Clinicians should avoid prescribing oestrogen-only regimens for the treatment of vasomotor symptoms in postmenopausal women with a history of endometriosis"
  },
  {
   "donde": "Guía ESHRE de endometriosis: combinada",
   "texto": "Clinicians may consider combined menopausal hormone therapy for the treatment of postmenopausal symptoms in women"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es lo que se debe evitar.",
  "No: es la opción que puede considerarse.",
  "No: es una alternativa válida.",
  "No: es un cuidado razonable."
 ]
},
{
 "id": "gin-c350",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Obstetricia · Aloinmunización eritrocitaria: identificar el feto en riesgo",
 "difficulty": "residencia",
 "src": "jno_allo25",
 "vignette": "Gestante de 11 semanas, <span class='hy'>Rh negativa ya sensibilizada</span> con anticuerpos anti-D; el padre es heterocigoto. ¿Cómo determinas temprano y sin riesgo si el feto está en peligro?",
 "options": [
  "ADN fetal libre en sangre materna",
  "Amniocentesis para genotipo fetal",
  "Cordocentesis para hemograma fetal",
  "Coombs indirecto repetido cada semana"
 ],
 "correct": 0,
 "whyCorrect": "Se recomienda usar ADN fetal libre para identificar de forma temprana al feto en riesgo en el embarazo aloinmunizado.",
 "pearl": "Sensibilizada con padre heterocigoto: genotipo fetal en ADN libre.",
 "trap": "Empezar por un procedimiento invasivo.",
 "cita": [
  {
   "donde": "Moise KJ, et al. JAMA Netw Open 2025 (resumen): ADN fetal",
   "texto": "use of cell-free fetal DNA to identify the at-risk fetus early in pregnancy"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: define el riesgo sin procedimiento invasivo.",
  "No: es invasiva y puede aumentar la sensibilización.",
  "No: tiene riesgo fetal y es muy temprano.",
  "No: el título no dice el antígeno del feto."
 ]
},
{
 "id": "gin-c351",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Aloinmunización eritrocitaria: vigilancia de anemia fetal",
 "difficulty": "basica",
 "src": "jno_allo25",
 "vignette": "Gestante de 20 semanas aloinmunizada, con feto <span class='hy'>positivo para el antígeno</span>. ¿Qué estudio usas para detectar a tiempo la anemia fetal?",
 "options": [
  "Doppler de la arteria cerebral media",
  "Doppler de la arteria umbilical",
  "Perfil biofísico semanal",
  "Medición seriada de la altura uterina"
 ],
 "correct": 0,
 "whyCorrect": "La velocidad sistólica máxima de la arteria cerebral media por Doppler permite detectar antes la anemia fetal.",
 "pearl": "Anemia fetal: velocidad pico de la cerebral media.",
 "trap": "Usar el Doppler umbilical, que valora insuficiencia placentaria.",
 "cita": [
  {
   "donde": "Moise KJ, et al. JAMA Netw Open 2025 (resumen): cerebral media",
   "texto": "implementation of middle cerebral artery peak systolic velocity Doppler measurements to detect fetal anemia earlier in pregnancy"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el método recomendado.",
  "No: valora la resistencia placentaria.",
  "No: detecta compromiso tardío.",
  "No: no informa sobre la hemoglobina fetal."
 ]
},
{
 "id": "gin-c352",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Obstetricia · Aloinmunización eritrocitaria: momento del nacimiento",
 "difficulty": "avanzada",
 "src": "jno_allo25",
 "vignette": "Gestante con <span class='hy'>aloinmunización eritrocitaria</span> y evolución favorable bajo vigilancia. ¿En qué rango de semanas se recomienda programar el nacimiento?",
 "options": [
  "32+0 a 33+6 semanas",
  "34+0 a 35+6 semanas",
  "37+0 a 38+6 semanas",
  "40+0 a 41+6 semanas"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda prolongar la gestación hasta entre 37 semanas y 38 semanas 6 días antes del nacimiento.",
 "pearl": "Aloinmunizada: nacimiento entre las 37 y 38+6 semanas.",
 "trap": "Adelantar el parto a la prematurez por temor a la hemólisis.",
 "cita": [
  {
   "donde": "Moise KJ, et al. JAMA Netw Open 2025 (resumen): parto",
   "texto": "prolonging gestational age to between 37 weeks 0 days and 38 weeks 6 days before proceeding to delivery"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: expone a prematurez innecesaria.",
  "No: sigue siendo pretérmino.",
  "Correcta: es la ventana recomendada.",
  "No: excede la ventana recomendada."
 ]
},
{
 "id": "gin-c353",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Obstetricia · Aloinmunización eritrocitaria: transfusión intrauterina",
 "difficulty": "dificil",
 "src": "jno_allo25",
 "vignette": "Feto con anemia grave por aloinmunización que requiere <span class='hy'>transfusiones intrauterinas repetidas</span>. ¿Hasta cuándo se recomienda continuarlas?",
 "options": [
  "Hasta el final de la semana 28",
  "Hasta el final de la semana 32",
  "Hasta el final de la semana 35",
  "Hasta el final de la semana 39"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda continuar la terapia transfusional intrauterina hasta el final de la semana 35 del embarazo.",
 "pearl": "Transfusión intrauterina: hasta terminar la semana 35.",
 "trap": "Suspenderlas temprano y provocar un parto pretérmino.",
 "cita": [
  {
   "donde": "Moise KJ, et al. JAMA Netw Open 2025 (resumen): transfusión",
   "texto": "the continuation of intrauterine transfusion therapy until the end of the 35th week of pregnancy"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: suspende el tratamiento demasiado pronto.",
  "No: obliga a un nacimiento pretérmino.",
  "Correcta: es el límite recomendado.",
  "No: cerca del término se prefiere el nacimiento."
 ]
},
{
 "id": "gin-c354",
 "tipo": "conducta",
 "topic": "Ginecología · Miomatosis: mioma submucoso",
 "difficulty": "basica",
 "src": "figo_miom26",
 "vignette": "Mujer de 34 años con sangrado menstrual abundante, anemia e <span class='hy'>infertilidad</span>. La histerosonografía muestra un mioma submucoso FIGO 1 de 3 cm. ¿Qué tratamiento quirúrgico indicas?",
 "options": [
  "Miomectomía histeroscópica",
  "Miomectomía por laparotomía",
  "Ablación endometrial",
  "Histerectomía total"
 ],
 "correct": 0,
 "whyCorrect": "La miomectomía histeroscópica es la técnica estándar para los miomas submucosos FIGO 0, 1 y algunos tipo 2: conserva el útero, controla el sangrado y mejora los desenlaces de fertilidad.",
 "pearl": "Submucoso FIGO 0-1: histeroscopia.",
 "trap": "Abrir el útero para un mioma que se reseca por la cavidad.",
 "cita": [
  {
   "donde": "Lewis JM, et al. (FIGO) 2026: histeroscópica",
   "texto": "Hysteroscopic myomectomy is the standard surgical technique for the removal of submucosal fibroids (FIGO Type 0, 1, and selected Type 2)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el estándar y conserva la fertilidad.",
  "No: es más invasiva y deja cicatriz uterina.",
  "No: impide un embarazo posterior seguro.",
  "No: elimina la fertilidad que desea conservar."
 ]
},
{
 "id": "gin-c355",
 "tipo": "diagnostico",
 "topic": "Ginecología · Miomatosis: crecimiento en una mujer mayor",
 "difficulty": "residencia",
 "src": "figo_miom26",
 "vignette": "Mujer de 56 años, posmenopáusica sin terapia hormonal, con un <span class='hy'>mioma que ha crecido</span> en el último año y dolor pélvico nuevo. ¿Qué debes considerar primero?",
 "options": [
  "Posible sarcoma uterino",
  "Degeneración benigna por hipoestrogenismo",
  "Crecimiento esperado de un mioma antiguo",
  "Adenomiosis asociada no diagnosticada"
 ],
 "correct": 0,
 "whyCorrect": "La mediana de edad del leiomiosarcoma es 54 años, por lo que un mioma que crece en este grupo debe despertar la preocupación por un proceso maligno.",
 "pearl": "Mioma que crece tras la menopausia: descartar sarcoma.",
 "trap": "Atribuir el crecimiento a la evolución normal del mioma.",
 "cita": [
  {
   "donde": "Lewis JM, et al. (FIGO) 2026: sarcoma",
   "texto": "The median age at diagnosis of leiomyosarcoma is 54 years, thus a growing fibroid in this age group should raise concern for a malignant process"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: obliga a estudiar malignidad.",
  "No: sin estrógenos se espera reducción.",
  "No: los miomas no suelen crecer en esta etapa.",
  "No: no explica el crecimiento del nódulo."
 ]
},
{
 "id": "gin-c356",
 "tipo": "conducta",
 "topic": "Ginecología · Miomatosis: biopsia endometrial antes de tratar",
 "difficulty": "residencia",
 "src": "figo_miom26",
 "vignette": "Mujer de <span class='hy'>47 años</span> con miomas y sangrado menstrual abundante. Se planea tratamiento. Además de la ecografía y la hemoglobina, ¿qué debes hacer antes?",
 "options": [
  "Muestreo endometrial",
  "Medir el CA-125 sérico",
  "Tomografía de abdomen y pelvis",
  "Iniciar el tratamiento sin más estudios"
 ],
 "correct": 0,
 "whyCorrect": "Las mayores de 45 años, y las menores con falla del manejo médico o exposición estrogénica sin oposición, deben someterse a muestreo endometrial.",
 "pearl": "Sangrado anormal después de los 45: biopsia de endometrio.",
 "trap": "Atribuir todo el sangrado a los miomas.",
 "cita": [
  {
   "donde": "Lewis JM, et al. (FIGO) 2026: muestreo",
   "texto": "those who are older than 45 years should undergo endometrial sampling"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: descarta lesiones premalignas y malignas.",
  "No: no sirve para tamizar el endometrio.",
  "No: no evalúa la histología endometrial.",
  "No: puede pasarse por alto una neoplasia."
 ]
},
{
 "id": "gin-c357",
 "tipo": "conducta",
 "topic": "Ginecología · Miomatosis: radiofrecuencia y deseo de embarazo",
 "difficulty": "dificil",
 "src": "figo_miom26",
 "vignette": "Mujer de 31 años con mioma intramural sintomático que <span class='hy'>está buscando embarazo</span>. Pide ablación por radiofrecuencia porque \"no corta el útero\". ¿Qué respondes?",
 "options": [
  "No recomendarla si busca concebir",
  "Indicarla y permitir embarazo inmediato",
  "Indicarla solo por vía transcervical",
  "Indicarla junto con análogo de GnRH"
 ],
 "correct": 0,
 "whyCorrect": "La seguridad y efectividad sobre la fertilidad no están establecidas para todas las vías, y no puede recomendarse a quienes intentan concebir o desean embarazo futuro por falta de evidencia de alto nivel.",
 "pearl": "Radiofrecuencia: no se recomienda a quien busca embarazo.",
 "trap": "Asumir que no cortar el útero la hace segura para el embarazo.",
 "cita": [
  {
   "donde": "Lewis JM, et al. (FIGO) 2026: fertilidad",
   "texto": "it cannot be recommended for patients actively attempting conception or having a desire for future conception due to the lack of high‐level evidence"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: falta evidencia sobre el embarazo posterior.",
  "No: no hay datos que garanticen seguridad.",
  "No: la limitación aplica a todas las vías.",
  "No: el fármaco no resuelve la incertidumbre."
 ]
},
{
 "id": "gin-c358",
 "tipo": "conducta",
 "topic": "Ginecología · Miomatosis: límite de la radiofrecuencia",
 "difficulty": "avanzada",
 "src": "figo_miom26",
 "vignette": "Se evalúa ablación por radiofrecuencia en una mujer con varios miomas. ¿Cuál de ellos <span class='hy'>no debe tratarse</span> porque puede necrosar su pedículo y desprenderse?",
 "options": [
  "FIGO 7, subseroso pediculado",
  "FIGO 3, intramural que toca el endometrio",
  "FIGO 4, totalmente intramural",
  "FIGO 5, subseroso con parte intramural"
 ],
 "correct": 0,
 "whyCorrect": "Los miomas FIGO 7 no se han incluido en estudios de radiofrecuencia porque ablacionarlos puede necrosar el pedículo y avulsionar el mioma.",
 "pearl": "Mioma pediculado subseroso: no hacer radiofrecuencia.",
 "trap": "Tratar cualquier mioma accesible sin mirar su tipo FIGO.",
 "cita": [
  {
   "donde": "Lewis JM, et al. (FIGO) 2026: pedículo",
   "texto": "ablation of these fibroids can lead to necrosis of the stalk and avulsion of the fibroid"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: riesgo de necrosis y desprendimiento.",
  "No: es un tipo tratable con radiofrecuencia.",
  "No: es un tipo tratable con radiofrecuencia.",
  "No: es un tipo tratable con radiofrecuencia."
 ]
},
{
 "id": "gin-c359",
 "tipo": "conducta",
 "topic": "Ginecología · Miomatosis: reducir la intravasación en histeroscopia",
 "difficulty": "avanzada",
 "src": "figo_miom26",
 "vignette": "Se programa miomectomía histeroscópica de un mioma submucoso grande. Antes de iniciar quieres <span class='hy'>reducir el sangrado y la intravasación</span> de líquido. ¿Qué medida usas?",
 "options": [
  "Inyección cervical de vasopresina diluida",
  "Aumentar la presión de la solución de distensión",
  "Infusión de oxitocina en bolo intravenoso",
  "Usar solución hipotónica sin electrolitos"
 ],
 "correct": 0,
 "whyCorrect": "La inyección cervical o intralesional de vasopresina diluida antes del procedimiento reduce el volumen de líquido, la intravasación y el sangrado, y mejora la visión.",
 "pearl": "Histeroscopia: vasopresina diluida antes de resecar.",
 "trap": "Subir la presión de distensión y aumentar la intravasación.",
 "cita": [
  {
   "donde": "Lewis JM, et al. (FIGO) 2026: vasopresina",
   "texto": "cervical injection and intralesional injection of dilute vasopressin before the start of the case significantly reduces the volume of inflow fluid, fluid intravasation, intraoperative blood loss"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: reduce intravasación y sangrado.",
  "No: aumenta la absorción de líquido.",
  "No: no es la medida con este efecto demostrado.",
  "No: eleva el riesgo de alteraciones electrolíticas."
 ]
},
{
 "id": "gin-c360",
 "tipo": "diagnostico",
 "topic": "Ginecología · Miomatosis: imagen inicial",
 "difficulty": "basica",
 "src": "figo_miodx25",
 "vignette": "Mujer de 39 años con sangrado menstrual abundante y útero aumentado de tamaño al examen. Sospechas miomas. ¿Qué <span class='hy'>estudio de imagen pides primero</span>?",
 "options": [
  "Ecografía transvaginal",
  "Resonancia magnética pélvica",
  "Histeroscopia diagnóstica",
  "Tomografía de abdomen y pelvis"
 ],
 "correct": 0,
 "whyCorrect": "La ecografía es la modalidad de primera línea por disponibilidad, facilidad, ausencia de radiación y bajo costo; la resonancia se reserva para casos complejos o planeación quirúrgica.",
 "pearl": "Miomas: primero ecografía; resonancia para mapear.",
 "trap": "Pedir resonancia de entrada en todos los casos.",
 "cita": [
  {
   "donde": "FIGO, Int J Gynaecol Obstet 2025 (miomas): primera línea",
   "texto": "ultrasonography is the first‐line modality due to its availability, ease of use, absence of radiation exposure, and relatively low cost"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la primera línea.",
  "No: es para casos complejos o planeación.",
  "No: es invasiva y no ve miomas externos.",
  "No: no es el estudio para caracterizar miomas."
 ]
},
{
 "id": "gin-c361",
 "tipo": "diagnostico",
 "topic": "Ginecología · Miomatosis: sospecha de componente submucoso",
 "difficulty": "residencia",
 "src": "figo_miodx25",
 "vignette": "Mujer de 36 años con sangrado abundante. La ecografía transvaginal deja dudas sobre si un mioma <span class='hy'>deforma la cavidad endometrial</span>. ¿Qué examen aclara mejor el componente submucoso?",
 "options": [
  "Histerosonografía con infusión salina",
  "Ecografía transabdominal de control",
  "Tomografía pélvica con contraste",
  "Histerosalpingografía convencional"
 ],
 "correct": 0,
 "whyCorrect": "La histerosonografía con solución salina o gel aumenta la precisión y tiene sensibilidad y especificidad casi perfectas para miomas submucosos.",
 "pearl": "Duda de submucoso: histerosonografía.",
 "trap": "Repetir la misma ecografía sin distender la cavidad.",
 "cita": [
  {
   "donde": "FIGO, Int J Gynaecol Obstet 2025 (miomas): histerosonografía",
   "texto": "sonohysterography achieve near‐perfect sensitivity and specificity (98%–100%) for diagnosing submucosal fibroids"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: delinea el componente submucoso.",
  "No: tiene menos resolución de la cavidad.",
  "No: no caracteriza bien los miomas.",
  "No: evalúa sobre todo las trompas."
 ]
},
{
 "id": "gin-c362",
 "tipo": "datos",
 "topic": "Ginecología · Miomatosis: clasificación tipo 0",
 "difficulty": "residencia",
 "src": "figo_miodx25",
 "vignette": "En una histeroscopia se ve un mioma <span class='hy'>completamente dentro de la cavidad</span>, unido al endometrio por un pedículo delgado. ¿Qué tipo FIGO es?",
 "options": [
  "Tipo 0",
  "Tipo 1",
  "Tipo 2",
  "Tipo 4"
 ],
 "correct": 0,
 "whyCorrect": "El mioma totalmente intracavitario y pediculado, sin compromiso del miometrio, es tipo 0.",
 "pearl": "FIGO 0: intracavitario pediculado.",
 "trap": "Confundir con el tipo 1, que ya penetra el miometrio.",
 "cita": [
  {
   "donde": "FIGO, Int J Gynaecol Obstet 2025 (miomas): tipo 0",
   "texto": "without any myometrial involvement, is designated as a “Type 0”"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es intracavitario y pediculado.",
  "No: tiene menos del 50% intramural.",
  "No: tiene 50% o más intramural.",
  "No: es totalmente intramural."
 ]
},
{
 "id": "gin-c363",
 "tipo": "datos",
 "topic": "Ginecología · Miomatosis: clasificación tipo 2",
 "difficulty": "dificil",
 "src": "figo_miodx25",
 "vignette": "La histerosonografía muestra un mioma que deforma la cavidad y tiene <span class='hy'>alrededor del 70% de su diámetro en el miometrio</span>. ¿Qué tipo FIGO es?",
 "options": [
  "Tipo 1",
  "Tipo 2",
  "Tipo 3",
  "Tipo 4"
 ],
 "correct": 1,
 "whyCorrect": "El mioma tipo 2 deforma la cavidad con 50% o más (y menos del 100%) de su diámetro medio dentro del miometrio.",
 "pearl": "Submucoso: tipo 1 menos de 50% intramural; tipo 2, 50% o más.",
 "trap": "Invertir el corte entre tipo 1 y tipo 2.",
 "cita": [
  {
   "donde": "FIGO, Int J Gynaecol Obstet 2025 (miomas): tipo 2",
   "texto": "A Type 2 fibroid focally distorts the endometrial cavity but with ≥50% (and <100%) of its mean diameter located within the myometrium"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el tipo 1 tiene menos del 50% intramural.",
  "Correcta: submucoso con mayoría intramural.",
  "No: toca el endometrio sin deformar la cavidad.",
  "No: no contacta el endometrio."
 ]
},
{
 "id": "gin-c364",
 "tipo": "conducta",
 "topic": "Ginecología · Miomatosis: mejor técnica para mapear",
 "difficulty": "dificil",
 "src": "figo_miodx25",
 "vignette": "Mujer de 33 años con <span class='hy'>múltiples miomas en un útero grande</span> que planea miomectomía. La ecografía está limitada por las sombras. ¿Qué solicitas?",
 "options": [
  "Resonancia magnética pélvica",
  "Histeroscopia diagnóstica",
  "Ecografía transabdominal",
  "Tomografía con contraste"
 ],
 "correct": 0,
 "whyCorrect": "La resonancia es la modalidad más exacta, con sensibilidad de 99%, y es especialmente valiosa para mapear los miomas antes de cirugía o tratamientos mínimamente invasivos.",
 "pearl": "Útero grande y multimiomatoso preoperatorio: resonancia.",
 "trap": "Operar con un mapa ecográfico incompleto.",
 "cita": [
  {
   "donde": "FIGO, Int J Gynaecol Obstet 2025 (miomas): mapeo",
   "texto": "It is especially valuable for fibroid mapping in preparation for surgery or minimally invasive treatments"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: mapea número, sitio y tipo.",
  "No: no evalúa miomas intramurales grandes.",
  "No: tiene las mismas limitaciones acústicas.",
  "No: aporta poco contraste de tejidos blandos."
 ]
},
{
 "id": "gin-c365",
 "tipo": "diagnostico",
 "topic": "Ginecología · Miomatosis: descartar sarcoma",
 "difficulty": "avanzada",
 "src": "figo_miodx25",
 "vignette": "Mujer de 58 años, posmenopáusica, con una masa uterina que creció. Pregunta si una imagen puede <span class='hy'>confirmar que no es un sarcoma</span>. ¿Qué le respondes?",
 "options": [
  "El diagnóstico definitivo es histológico",
  "La ecografía Doppler basta para excluirlo",
  "La resonancia normal lo descarta por completo",
  "Un marcador sérico permite descartarlo"
 ],
 "correct": 0,
 "whyCorrect": "Ninguna modalidad de imagen ni marcador tumoral distingue con seguridad mioma de leiomiosarcoma; solo la pieza quirúrgica da el diagnóstico final.",
 "pearl": "Masa uterina que crece en posmenopausia: alta sospecha.",
 "trap": "Tranquilizar con una imagen de aspecto benigno.",
 "cita": [
  {
   "donde": "FIGO, Int J Gynaecol Obstet 2025 (miomas): histología",
   "texto": "only a surgical specimen can provide a final diagnosis, as none of the imaging modalities, nor any tumor markers, can safely distinguish them"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: solo la pieza quirúrgica lo define.",
  "No: comparten aspecto ecográfico.",
  "No: es sensible pero no excluye con certeza.",
  "No: no hay marcador que los distinga."
 ]
},
{
 "id": "gin-c366",
 "tipo": "diagnostico",
 "topic": "Ginecología · Vaginosis bacteriana: completar el diagnóstico clínico",
 "difficulty": "residencia",
 "src": "cdc_its21",
 "vignette": "Mujer de 27 años con <span class='hy'>flujo homogéneo, delgado y lechoso</span> y pH vaginal de 4,8; la prueba de aminas es negativa. ¿Qué hallazgo adicional permite el diagnóstico clínico?",
 "options": [
  "Seudohifas en la preparación con hidróxido de potasio",
  "Cultivo positivo para Gardnerella vaginalis",
  "Cocobacilos informados en la citología cervical",
  "Células guía en el examen microscópico"
 ],
 "correct": 3,
 "whyCorrect": "El diagnóstico clínico exige al menos tres de cuatro criterios: flujo homogéneo, células guía, pH mayor de 4,5 y olor a pescado. Ya hay dos, así que las células guía completan el tercero.",
 "pearl": "Amsel: tres de cuatro criterios.",
 "trap": "Diagnosticar con un cultivo de Gardnerella, que no es específico.",
 "cita": [
  {
   "donde": "CDC. STI Treatment Guidelines. MMWR 2021: criterios",
   "texto": "Clinical diagnosis of BV by Amsel criteria requires at least three of the following four symptoms or signs"
  },
  {
   "donde": "CDC. STI Treatment Guidelines. MMWR 2021: células guía",
   "texto": "Clue cells (e.g., vaginal epithelial cells studded with adherent bacteria) on microscopic examination"
  },
  {
   "donde": "CDC. STI Treatment Guidelines. MMWR 2021: cultivo",
   "texto": "Culture of G. vaginalis is not recommended as a diagnostic tool because it is not specific."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: orientan a candidiasis.",
  "No: el cultivo no es específico.",
  "No: la citología no sirve para diagnosticarla.",
  "Correcta: es el tercer criterio."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c367",
 "tipo": "conducta",
 "topic": "Ginecología · Vaginosis bacteriana: gestante sintomática",
 "difficulty": "residencia",
 "src": "cdc_its21",
 "vignette": "Gestante de 16 semanas con <span class='hy'>flujo de mal olor y molestias</span>; se confirma vaginosis bacteriana. ¿Qué indicas?",
 "options": [
  "Indicar solo probióticos intravaginales",
  "Diferir cualquier tratamiento al posparto",
  "Tratar con tinidazol en dosis única diaria",
  "Tratar con metronidazol oral o vaginal"
 ],
 "correct": 3,
 "whyCorrect": "Toda gestante sintomática debe tratarse, porque la vaginosis sintomática se asocia a ruptura de membranas, parto pretérmino e infección intraamniótica. El tinidazol se evita en el embarazo.",
 "pearl": "Gestante con síntomas: trata.",
 "trap": "Negar el metronidazol por miedo a teratogenicidad.",
 "cita": [
  {
   "donde": "CDC. STI Treatment Guidelines. MMWR 2021: embarazo",
   "texto": "BV treatment is recommended for all symptomatic pregnant women because symptomatic BV has been associated with adverse pregnancy outcomes"
  },
  {
   "donde": "CDC. STI Treatment Guidelines. MMWR 2021: tinidazol",
   "texto": "tinidazole should be avoided during pregnancy"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no reemplazan al antibiótico.",
  "No: hay riesgo obstétrico al esperar.",
  "No: el tinidazol se evita en la gestación.",
  "Correcta: reduce síntomas y es seguro."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c368",
 "tipo": "conducta",
 "topic": "Ginecología · Vaginosis bacteriana: alergia al metronidazol",
 "difficulty": "basica",
 "src": "cdc_its21",
 "vignette": "Mujer de 33 años con vaginosis bacteriana sintomática y <span class='hy'>alergia documentada al metronidazol</span>. ¿Qué tratamiento prefieres?",
 "options": [
  "Fluconazol oral en dosis única",
  "Gel vaginal de metronidazol",
  "Tinidazol oral por dos días",
  "Clindamicina en crema intravaginal"
 ],
 "correct": 3,
 "whyCorrect": "En alergia o intolerancia a metronidazol o tinidazol se prefiere la clindamicina intravaginal. El gel de metronidazol solo se considera si no hay alergia sino intolerancia oral.",
 "pearl": "Alergia a nitroimidazol: clindamicina.",
 "trap": "Creer que cambiar a vía vaginal evita la alergia.",
 "cita": [
  {
   "donde": "CDC. STI Treatment Guidelines. MMWR 2021: alergia",
   "texto": "Intravaginal clindamycin cream is preferred in case of allergy or intolerance to metronidazole or tinidazole."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es un antimicótico.",
  "No: es el mismo fármaco.",
  "No: es otro nitroimidazol.",
  "Correcta: es otra familia."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c369",
 "tipo": "conducta",
 "topic": "Ginecología · Vaginosis bacteriana: recurrencias múltiples",
 "difficulty": "dificil",
 "src": "cdc_its21",
 "vignette": "Mujer con <span class='hy'>cuatro recurrencias</span> de vaginosis bacteriana en el último año, cada una tratada con un esquema completo que la mejoró. ¿Qué estrategia reduce nuevas recurrencias?",
 "options": [
  "Lactobacilos orales como único tratamiento de mantenimiento",
  "Vitamina D en dosis altas de forma indefinida",
  "Duchas vaginales con antiséptico después de cada menstruación",
  "Gel de metronidazol dos veces por semana por más de tres meses"
 ],
 "correct": 3,
 "whyCorrect": "Con recurrencias múltiples, el gel de metronidazol al 0,75 % dos veces por semana por más de tres meses reduce los episodios, aunque el beneficio no persiste al suspenderlo.",
 "pearl": "Recurrencia frecuente: terapia supresora con gel.",
 "trap": "Recomendar duchas, que pueden aumentar la recaída.",
 "cita": [
  {
   "donde": "CDC. STI Treatment Guidelines. MMWR 2021: supresión",
   "texto": "0.75% metronidazole gel or 750 mg metronidazole vaginal suppository twice weekly for >3 months has been reported to reduce recurrences"
  },
  {
   "donde": "CDC. STI Treatment Guidelines. MMWR 2021: vitamina D",
   "texto": "High-dose Vitamin D supplementation has not been determined to decrease BV recurrence in randomized controlled trials"
  },
  {
   "donde": "CDC. STI Treatment Guidelines. MMWR 2021: duchas",
   "texto": "Douching might increase the risk for relapse"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay apoyo para usarlos como reemplazo.",
  "No: no ha mostrado beneficio.",
  "No: pueden aumentar las recaídas.",
  "Correcta: es la terapia supresora."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c370",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Puerperio · Mastitis lactacional: primer manejo",
 "difficulty": "residencia",
 "src": "afp_mast24",
 "vignette": "Mujer en la segunda semana posparto, con un área mamaria dolorosa y eritematosa desde hace <span class='hy'>12 horas</span>, estado general bueno y sin fluctuación. ¿Cuál es el manejo inicial?",
 "options": [
  "Drenaje con aguja guiado por ecografía",
  "Calor local, masaje firme y vaciado con extractor",
  "Antibiótico intravenoso y suspender la lactancia",
  "Antiinflamatorio, hielo y lactancia directa"
 ],
 "correct": 3,
 "whyCorrect": "La mayoría de las mastitis son inflamatorias y no infecciosas: se ensaya 1 a 2 días de antiinflamatorio, hielo, alimentación directa al pecho y mínima extracción.",
 "pearl": "Mastitis temprana: medidas conservadoras 1 a 2 días.",
 "trap": "Vaciar a la fuerza y aplicar calor, que empeoran la inflamación.",
 "cita": [
  {
   "donde": "Morcomb EF, et al. Am Fam Physician 2024 (resumen): tratamiento",
   "texto": "a 1- to 2-day trial of conservative measures (i.e., nonsteroidal anti-inflammatory drugs, ice application, feeding the infant directly from the breast, and minimizing pumping)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay absceso que drenar.",
  "No: aumentan la producción y el trauma.",
  "No: es excesivo y no se suspende la lactancia.",
  "Correcta: son las medidas conservadoras."
 ]
},
{
 "id": "gin-c371",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Puerperio · Mastitis lactacional: cómo se diagnostica",
 "difficulty": "basica",
 "src": "afp_mast24",
 "vignette": "Puérpera con fiebre, malestar y un <span class='hy'>área focal dolorosa y eritematosa</span> en una mama, sin mejoría ni empeoramiento previos ni inmunosupresión. ¿Qué necesitas para el diagnóstico?",
 "options": [
  "Mamografía bilateral",
  "Ecografía mamaria urgente",
  "Hemograma y proteína C reactiva",
  "Basta la evaluación clínica"
 ],
 "correct": 3,
 "whyCorrect": "El diagnóstico es clínico y no requiere laboratorio ni imágenes en el cuadro no complicado.",
 "pearl": "Mastitis no complicada: diagnóstico clínico.",
 "trap": "Pedir imagen de rutina en un cuadro típico.",
 "cita": [
  {
   "donde": "Morcomb EF, et al. Am Fam Physician 2024 (resumen): diagnóstico",
   "texto": "Diagnosis is made clinically based on the presence of symptoms such as fever, malaise, focal breast tenderness"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no tiene papel en este cuadro.",
  "No: se reserva para casos complicados.",
  "No: no son necesarios para diagnosticar.",
  "Correcta: el cuadro es suficiente."
 ]
},
{
 "id": "gin-c372",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Puerperio · Mastitis lactacional: cuándo pedir ecografía",
 "difficulty": "residencia",
 "src": "afp_mast24",
 "vignette": "Mujer tratada por mastitis que presenta un <span class='hy'>nuevo episodio en la misma zona</span> un mes después. ¿Qué estudio está indicado para descartar un absceso?",
 "options": [
  "Biopsia con aguja gruesa",
  "Mamografía diagnóstica",
  "Resonancia de mama",
  "Ecografía mamaria"
 ],
 "correct": 3,
 "whyCorrect": "La ecografía se indica en inmunocomprometidas o cuando los síntomas empeoran o recurren, para identificar abscesos.",
 "pearl": "Recurrencia o empeoramiento: ecografía.",
 "trap": "Repetir antibiótico sin buscar una colección.",
 "cita": [
  {
   "donde": "Morcomb EF, et al. Am Fam Physician 2024 (resumen): imagen",
   "texto": "ultrasonography should be performed to identify abscesses in immuno-compromised patients or those with worsening or recurrent symptoms"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no corresponde como primer paso.",
  "No: no es el estudio para absceso.",
  "No: no es la primera elección.",
  "Correcta: detecta la colección."
 ]
},
{
 "id": "gin-c373",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Puerperio · Mastitis lactacional: falla del manejo conservador",
 "difficulty": "residencia",
 "src": "afp_mast24",
 "vignette": "Puérpera con mastitis que completó <span class='hy'>dos días de medidas conservadoras sin mejoría</span>; está hemodinámicamente estable y tolera la vía oral. ¿Qué haces?",
 "options": [
  "Hospitalizar para antibiótico intravenoso",
  "Antibiótico oral de amplio espectro contra gramnegativos",
  "Probiótico oral y continuar las mismas medidas",
  "Antibiótico oral contra estafilococo y estreptococo"
 ],
 "correct": 3,
 "whyCorrect": "Sin mejoría se prescribe un antibiótico de espectro reducido que cubra la flora cutánea; la mayoría se maneja en forma ambulatoria.",
 "pearl": "Sin respuesta: antibiótico oral de espectro reducido.",
 "trap": "Hospitalizar a una paciente estable que tolera la vía oral.",
 "cita": [
  {
   "donde": "Morcomb EF, et al. Am Fam Physician 2024 (resumen): antibiótico",
   "texto": "If there is no improvement in symptoms, narrow-spectrum antibiotics may be prescribed to cover common skin flora (e.g., Staphylococcus, Streptococcus)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay criterios de ingreso.",
  "No: no es el blanco de la flora cutánea.",
  "No: el probiótico no tiene buena evidencia.",
  "Correcta: cubre la flora habitual."
 ]
},
{
 "id": "gin-c374",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Puerperio · Mastitis lactacional: recomendación para prevenir recurrencia",
 "difficulty": "avanzada",
 "src": "afp_mast24",
 "vignette": "Lactante de 6 semanas; la madre ha tenido mastitis y ahora <span class='hy'>se extrae leche después de cada toma</span> para vaciar por completo la mama. ¿Qué le aconsejas?",
 "options": [
  "Mantener las extracciones hasta vaciar la mama",
  "Lactancia a demanda y reducir las extracciones",
  "Añadir masaje vigoroso antes de cada toma",
  "Suspender la lactancia en la mama afectada"
 ],
 "correct": 1,
 "whyCorrect": "La sobreestimulación de la producción y el masaje agresivo aumentan el riesgo; se favorece la lactancia fisiológica con buen agarre en vez del extractor.",
 "pearl": "Vaciar de más produce más leche y más mastitis.",
 "trap": "Creer que vaciar por completo previene la mastitis.",
 "cita": [
  {
   "donde": "Morcomb EF, et al. Am Fam Physician 2024 (resumen): factores de riesgo",
   "texto": "excessive pumping to empty the breast, heat application, and breast massage are no longer recommended because they may worsen the condition"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: perpetúa el problema.",
  "Correcta: evita la sobreproducción.",
  "No: el trauma tisular aumenta el riesgo.",
  "No: interrumpir favorece la congestión."
 ]
},
{
 "id": "gin-c375",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Puerperio · Mastitis lactacional: indicación de hospitalización",
 "difficulty": "residencia",
 "src": "afp_mast24",
 "vignette": "Mujer con mastitis en antibiótico oral que presenta <span class='hy'>fiebre de 39,5 °C, taquicardia e hipotensión</span>. ¿Cuál es la conducta?",
 "options": [
  "Programar ecografía ambulatoria en una semana",
  "Cambiar a otro antibiótico oral y citar en 48 horas",
  "Añadir hielo y antiinflamatorio en casa",
  "Hospitalizar y dar antibiótico intravenoso"
 ],
 "correct": 3,
 "whyCorrect": "Si el cuadro empeora o hay preocupación por sepsis, se requieren antibióticos intravenosos e ingreso.",
 "pearl": "Signos de sepsis: hospitalizar.",
 "trap": "Manejar ambulatoriamente una paciente que se deteriora.",
 "cita": [
  {
   "donde": "Morcomb EF, et al. Am Fam Physician 2024 (resumen): gravedad",
   "texto": "if the condition worsens or there is a concern for sepsis, intravenous antibiotics and hospital admission may be required"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el plazo es inaceptable.",
  "No: retrasa el manejo de una urgencia.",
  "No: es insuficiente ante sepsis.",
  "Correcta: hay sospecha de sepsis."
 ]
},
{
 "id": "gin-c376",
 "tipo": "conducta",
 "topic": "Parto · Distocia de hombros: qué maniobra no hacer",
 "difficulty": "basica",
 "src": "dggg_hombro25",
 "vignette": "Sale la cabeza fetal, se retrae contra el periné y la <span class='hy'>tracción suave no libera el hombro</span>. ¿Cuál de estas acciones está prohibida?",
 "options": [
  "Presión suprapúbica",
  "Presión sobre el fondo uterino",
  "Hiperflexión de los muslos maternos",
  "Posición materna en cuatro puntos"
 ],
 "correct": 1,
 "whyCorrect": "No debe aplicarse ninguna forma de presión fúndica, porque encaja más el hombro y aumenta las lesiones.",
 "pearl": "Distocia de hombros: nunca presionar el fondo.",
 "trap": "Confundir la presión suprapúbica con la presión fúndica.",
 "cita": [
  {
   "donde": "DGGG/OEGGG/SGGG, distocia de hombros: medidas generales",
   "texto": "No form of fundal pressure must be applied"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es una maniobra de primera línea.",
  "Correcta: está contraindicada.",
  "No: es la maniobra de McRoberts.",
  "No: es la maniobra de Gaskin."
 ]
},
{
 "id": "gin-c377",
 "tipo": "conducta",
 "topic": "Parto · Distocia de hombros: medidas inmediatas con oxitocina",
 "difficulty": "residencia",
 "src": "dggg_hombro25",
 "vignette": "Parto con oxitocina en infusión en el que se diagnostica <span class='hy'>distocia de hombros</span>. Además de pedir ayuda, ¿qué indicas?",
 "options": [
  "Suspender la oxitocina y rotar externamente la cabeza",
  "Aumentar la oxitocina y pedir pujo sostenido",
  "Mantener la oxitocina y traccionar la cabeza",
  "Suspender la oxitocina y pedir que deje de pujar"
 ],
 "correct": 3,
 "whyCorrect": "Se suspende la oxitocina, se pide a la gestante que no puje y se evitan la tracción forzada y la rotación externa adicional.",
 "pearl": "Alto a la oxitocina y al pujo.",
 "trap": "Intentar resolver con más fuerza.",
 "cita": [
  {
   "donde": "DGGG/OEGGG/SGGG, distocia de hombros: medidas generales",
   "texto": "The parturient is asked to stop pushing and to breathe calmly"
  },
  {
   "donde": "DGGG/OEGGG/SGGG, distocia de hombros: medidas generales",
   "texto": "Any ongoing oxytocin infusion must be discontinued"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la rotación de la cabeza debe evitarse.",
  "No: agrava el encajamiento.",
  "No: la tracción lesiona el plexo braquial.",
  "Correcta: evita impactar más el hombro."
 ]
},
{
 "id": "gin-c378",
 "tipo": "conducta",
 "topic": "Parto · Distocia de hombros: McRoberts sin éxito",
 "difficulty": "residencia",
 "src": "dggg_hombro25",
 "vignette": "Se realizó la maniobra de <span class='hy'>McRoberts sola sin liberar el hombro</span>. ¿Qué paso debe añadirse como mínimo en este momento?",
 "options": [
  "Presión fúndica suave",
  "Presión suprapúbica",
  "Maniobra de Zavanelli",
  "Sinfisiotomía"
 ],
 "correct": 1,
 "whyCorrect": "McRoberts combinado con presión suprapúbica tiene más éxito que McRoberts solo, y debe añadirse a más tardar cuando este fracasa.",
 "pearl": "Si McRoberts falla: presión suprapúbica.",
 "trap": "Saltar a maniobras de último recurso.",
 "cita": [
  {
   "donde": "DGGG/OEGGG/SGGG, distocia de hombros: presión suprapúbica",
   "texto": "The addition of suprapubic pressure to the maneuver must be considered, at the latest if the McRoberts maneuver alone has not been successful"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la presión fúndica está prohibida.",
  "Correcta: aumenta la tasa de éxito.",
  "No: es un último recurso.",
  "No: es un último recurso de menor peso."
 ]
},
{
 "id": "gin-c379",
 "tipo": "conducta",
 "topic": "Parto · Distocia de hombros: segunda línea con hombro posterior accesible",
 "difficulty": "avanzada",
 "src": "dggg_hombro25",
 "vignette": "Fallan McRoberts y la presión suprapúbica. Al examen, el <span class='hy'>hombro posterior es accesible</span>. ¿Cuál es el siguiente paso?",
 "options": [
  "Reintroducir la cabeza y hacer cesárea",
  "Intentar maniobras de rotación interna",
  "Extraer el hombro y brazo posteriores",
  "Fracturar la clavícula fetal"
 ],
 "correct": 2,
 "whyCorrect": "Con el hombro posterior accesible, la primera maniobra de segunda línea es extraer el hombro y brazo posteriores, con éxito de 72 a 97% frente a 43 a 77% de la rotación.",
 "pearl": "Hombro posterior accesible: primero el brazo posterior.",
 "trap": "Preferir la rotación, que tiene menor éxito.",
 "cita": [
  {
   "donde": "DGGG/OEGGG/SGGG, distocia de hombros: segunda línea",
   "texto": "If the posterior shoulder is accessible, the first second-line maneuver should consist of attempted delivery of the posterior shoulder and arm"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es un último recurso.",
  "No: se usa si el brazo no es accesible.",
  "Correcta: es la de mayor éxito.",
  "No: es un último recurso y causa lesión."
 ]
},
{
 "id": "gin-c380",
 "tipo": "datos",
 "topic": "Parto · Distocia de hombros: peso estimado para ofrecer cesárea en diabéticas",
 "difficulty": "dificil",
 "src": "dggg_hombro25",
 "vignette": "Gestante con <span class='hy'>diabetes</span> a término con peso fetal estimado elevado. ¿A partir de qué peso estimado debe ofrecérsele cesárea para prevenir la distocia de hombros?",
 "options": [
  "4000 g",
  "4500 g",
  "4750 g",
  "5000 g"
 ],
 "correct": 1,
 "whyCorrect": "La cesárea debe ofrecerse con peso estimado de 4500 g o más si hay diabetes, y de 5000 g o más si no la hay.",
 "pearl": "Cesárea ofrecida: 4500 g en diabéticas, 5000 g sin diabetes.",
 "trap": "Usar el umbral de las no diabéticas.",
 "cita": [
  {
   "donde": "DGGG/OEGGG/SGGG, distocia de hombros: cesárea primaria",
   "texto": "diabetic pregnant women must be offered this option when the estimated fetal weight is 4500 g or above"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es el umbral de consejería tras un episodio previo.",
  "Correcta: es el umbral en diabetes.",
  "No: no es un umbral definido.",
  "No: es el umbral sin diabetes."
 ]
},
{
 "id": "gin-c381",
 "tipo": "datos",
 "topic": "Parto · Distocia de hombros: consejería tras un episodio previo",
 "difficulty": "residencia",
 "src": "dggg_hombro25",
 "vignette": "Mujer que tuvo distocia de hombros en su primer parto pregunta por el <span class='hy'>riesgo de que se repita</span>. ¿Qué cifra le informas?",
 "options": [
  "1 a 2 %",
  "10 a 15 %",
  "30 a 40 %",
  "60 a 70 %"
 ],
 "correct": 1,
 "whyCorrect": "Las mujeres con distocia de hombros previa deben saber que el riesgo de recurrencia es de 10 a 15%.",
 "pearl": "Recurrencia: 10 a 15%.",
 "trap": "Decirle que el riesgo es igual al de la población general.",
 "cita": [
  {
   "donde": "DGGG/OEGGG/SGGG, distocia de hombros: antecedente",
   "texto": "the risk of recurrence is 10 – 15%"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: subestima el riesgo real.",
  "Correcta: es la cifra recomendada.",
  "No: sobreestima el riesgo.",
  "No: sobreestima mucho el riesgo."
 ]
},
{
 "id": "gin-c382",
 "tipo": "diagnostico",
 "topic": "Parto · Distocia de hombros: complicaciones maternas",
 "difficulty": "residencia",
 "src": "dggg_hombro25",
 "vignette": "Parto resuelto tras maniobras por distocia de hombros. En el posparto inmediato, ¿qué dos <span class='hy'>complicaciones maternas</span> debes buscar?",
 "options": [
  "Preeclampsia posparto y trombosis venosa",
  "Rotura uterina y embolia de líquido amniótico",
  "Inversión uterina y retención de placenta",
  "Desgarro perineal grave y hemorragia posparto"
 ],
 "correct": 3,
 "whyCorrect": "La distocia de hombros aumenta el riesgo de desgarros de tercer y cuarto grado y de hemorragia posparto; debe examinarse el esfínter anal.",
 "pearl": "Tras la distocia: revisar esfínter y sangrado.",
 "trap": "Centrarse solo en el neonato.",
 "cita": [
  {
   "donde": "DGGG/OEGGG/SGGG, distocia de hombros: complicaciones maternas",
   "texto": "Shoulder dystocia increases the risk of third and fourth-degree lacerations and postpartum hemorrhage"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no derivan de la distocia.",
  "No: no son las complicaciones características.",
  "No: no se asocian de forma típica.",
  "Correcta: son las descritas."
 ]
},
{
 "id": "gin-c383",
 "tipo": "diagnostico",
 "topic": "Parto · Distocia de hombros: presentación más frecuente del daño neonatal",
 "difficulty": "avanzada",
 "src": "dggg_hombro25",
 "vignette": "Recién nacido tras distocia de hombros que <span class='hy'>no moviliza un brazo</span>. ¿Cuál es la lesión más frecuente en este contexto?",
 "options": [
  "Fractura de húmero",
  "Parálisis braquial de Klumpke",
  "Parálisis braquial de Erb",
  "Encefalopatía hipóxico-isquémica"
 ],
 "correct": 2,
 "whyCorrect": "Entre las complicaciones neonatales, la parálisis de Erb es la más frecuente (60%), seguida de la fractura de clavícula (39%).",
 "pearl": "Lo típico: parálisis de Erb.",
 "trap": "Pensar primero en la parálisis de Klumpke, que es rara.",
 "cita": [
  {
   "donde": "DGGG/OEGGG/SGGG, distocia de hombros: complicaciones del neonato",
   "texto": "Erbʼs palsy, also known as brachial plexus injury (60%)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es poco frecuente.",
  "No: es mucho menos común.",
  "Correcta: es la más frecuente.",
  "No: no explica la parálisis aislada de un brazo."
 ]
},
{
 "id": "gin-c384",
 "tipo": "datos",
 "topic": "Obstetricia · Asma en el embarazo: espirometría en la gestante",
 "difficulty": "residencia",
 "src": "clinmed_asma25",
 "vignette": "Gestante de <span class='hy'>30 semanas</span> con asma conocida refiere más disnea. Antes de vigilarla con pruebas, ¿cuál de estas medidas cambia por el embarazo mismo?",
 "options": [
  "VEF1",
  "Capacidad vital forzada",
  "Flujo espiratorio pico",
  "Ventilación minuto"
 ],
 "correct": 3,
 "whyCorrect": "La ventilación minuto aumenta desde el inicio del embarazo; el VEF1, la capacidad vital forzada y el flujo espiratorio pico no cambian.",
 "pearl": "VEF1 y flujo pico no se alteran por la gestación.",
 "trap": "Atribuir la disnea al embarazo y dejar el asma sin tratar.",
 "cita": [
  {
   "donde": "Jones CE, Jamil Y. Clin Med (Lond) 2025: fisiología",
   "texto": "Notably, forced expiratory volume in 1 second, forced vital capacity and peak expiratory flow rate (PEFR) are unaffected by pregnancy."
  },
  {
   "donde": "Asma en el embarazo (Clin Med 2025), Asthma and pregnancy",
   "texto": "There are well-documented physiological changes that occur within the respiratory system in pregnancy: increased oxygen demand and an increase in minute ventilation from early pregnancy; later, increased elevation of the diaphragm to accommodate the pregnancy, resulting in a reduction in tidal volume."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el embarazo no lo altera.",
  "No: el embarazo no la altera.",
  "No: el embarazo no lo altera.",
  "Correcta: aumenta desde el inicio del embarazo."
 ]
},
{
 "id": "gin-c385",
 "tipo": "diagnostico",
 "topic": "Obstetricia · Asma en el embarazo: gases arteriales en la exacerbación",
 "difficulty": "dificil",
 "src": "clinmed_asma25",
 "vignette": "Gestante de 28 semanas en crisis asmática. Gases: pH 7,38, <span class='hy'>PaCO2 41 mmHg</span>. ¿Qué significa este resultado?",
 "options": [
  "Indica la alcalosis respiratoria propia de la gestación",
  "Es tranquilizador en la gestante",
  "Es preocupante en la gestante",
  "Preocupa a partir de 45 mmHg"
 ],
 "correct": 2,
 "whyCorrect": "La gestante normalmente tiene hipocapnia leve, así que una PaCO2 normal o alta durante la crisis es significativa.",
 "pearl": "En la embarazada, PaCO2 'normal' en crisis asmática es alarma.",
 "trap": "Leer los gases con los valores de la no gestante.",
 "cita": [
  {
   "donde": "Jones CE, Jamil Y. Clin Med (Lond) 2025: gases",
   "texto": "note that mild hypocapnia is normal in pregnancy, so a normal or raised arterial carbon dioxide level (PaCO2) would be significant."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: la PaCO2 no está baja.",
  "No: se espera hipocapnia leve, así que ese valor no tranquiliza.",
  "Correcta: la gestante debería tener hipocapnia leve.",
  "No: en la gestante una PaCO2 normal ya es significativa."
 ]
},
{
 "id": "gin-c386",
 "tipo": "datos",
 "topic": "Obstetricia · Asma en el embarazo: meta de saturación",
 "difficulty": "residencia",
 "src": "clinmed_asma25",
 "vignette": "En una gestante con exacerbación de asma que recibe oxígeno, ¿qué <span class='hy'>rango de saturación</span> se busca mantener?",
 "options": [
  "88% a 92%",
  "92% a 95%",
  "94% a 98%",
  "98% a 100%"
 ],
 "correct": 2,
 "whyCorrect": "Se administra oxígeno para mantener saturaciones de 94 a 98% y evitar la hipoxia materna y fetal.",
 "pearl": "Meta de oxígeno en la gestante asmática: 94-98%.",
 "trap": "Usar en la gestante un rango de saturación más bajo que el indicado.",
 "cita": [
  {
   "donde": "Jones CE, Jamil Y. Clin Med (Lond) 2025: oxígeno",
   "texto": "Oxygen therapy should be given to maintain oxygen saturations of 94–98%."
  },
  {
   "donde": "Asma en el embarazo (Clin Med 2025), Exacerbations in pregnancy",
   "texto": "The priority in management of exacerbations is to treat early and adequately to avoid maternal, and subsequent fetal, hypoxia."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: queda por debajo del rango indicado en la gestante.",
  "No: el límite inferior es 94%.",
  "Correcta: es el rango recomendado en la exacerbación.",
  "No: el rango indicado llega hasta 98%."
 ]
},
{
 "id": "gin-c387",
 "tipo": "conducta",
 "topic": "Obstetricia · Asma en el embarazo: corticoide oral en la crisis",
 "difficulty": "basica",
 "src": "clinmed_asma25",
 "vignette": "Gestante de 10 semanas con <span class='hy'>exacerbación asmática que no mejora con salbutamol inhalado</span>. Teme malformaciones. ¿Qué conducta tomas?",
 "options": [
  "Aumentar la frecuencia del salbutamol",
  "Diferir el corticoide hasta el segundo trimestre",
  "Usar un antileucotrieno oral como rescate",
  "Indicar prednisolona oral"
 ],
 "correct": 3,
 "whyCorrect": "El corticoide oral no debe negarse si se necesita; la prednisolona cruza poco la placenta y el riesgo de una crisis mal tratada es mayor.",
 "pearl": "Crisis en el embarazo: corticoide sí, sin retrasos.",
 "trap": "Subtratar a la gestante por temor al fármaco.",
 "cita": [
  {
   "donde": "Jones CE, Jamil Y. Clin Med (Lond) 2025: corticoide",
   "texto": "They should not be withheld if needed."
  },
  {
   "donde": "Jones CE, Jamil Y. Clin Med (Lond) 2025: corticoide",
   "texto": "typically prednisolone, are used as a rescue therapy for asthma exacerbation"
  },
  {
   "donde": "Asma en el embarazo (Clin Med 2025), Management of asthma in pregnancy",
   "texto": "Prednisolone is not transferred across the placenta in significant amounts (<10%), and it is recommended that the significant benefit outweighs the possible risk."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: si no basta, hace falta el corticoide oral.",
  "No: si se necesita, no debe diferirse.",
  "No: el rescate en la crisis es el corticoide oral.",
  "Correcta: el beneficio supera el riesgo posible."
 ]
},
{
 "id": "gin-c388",
 "tipo": "conducta",
 "topic": "Obstetricia · Asma en el embarazo: estrés esteroideo en el parto",
 "difficulty": "avanzada",
 "src": "clinmed_asma25",
 "vignette": "Asmática en trabajo de parto que recibe <span class='hy'>prednisolona 10 mg diarios desde hace 6 semanas</span>. ¿Qué agregas durante el parto?",
 "options": [
  "Dexametasona 6 mg cada 12 horas",
  "Hidrocortisona 50 mg cada 6 horas",
  "Ningún esteroide adicional al oral",
  "Hidrocortisona 25 mg cada 12 horas"
 ],
 "correct": 1,
 "whyCorrect": "Con 5 mg o más de prednisolona durante las 3 semanas previas, se indica hidrocortisona 50 mg cuatro veces al día en el parto.",
 "pearl": "Esteroide crónico ≥5 mg: hidrocortisona en el parto.",
 "trap": "Confiar en la dosis oral habitual durante el estrés del parto.",
 "cita": [
  {
   "donde": "Asma en el embarazo (Clin Med 2025), Considerations for labour and delivery",
   "texto": "If a patient has been on an OCS dose of more than or equal to prednisolone 5 mg (or equivalent) for the 3 weeks prior to delivery, they should receive hydrocortisone 50 mg four times a day during labour"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: ese no es el esquema indicado para el parto.",
  "Correcta: es la pauta si tomó 5 mg o más las 3 semanas previas.",
  "No: con 10 mg por 6 semanas requiere dosis adicional.",
  "No: dosis y frecuencia menores que las indicadas."
 ]
},
{
 "id": "gin-c389",
 "tipo": "conducta",
 "topic": "Obstetricia · Asma en el embarazo: uterotónico a evitar",
 "difficulty": "residencia",
 "src": "clinmed_asma25",
 "vignette": "Puérpera <span class='hy'>asmática</span> con hemorragia posparto por atonía. ¿Cuál uterotónico evitas?",
 "options": [
  "Dinoprostona",
  "Oxitocina",
  "Misoprostol",
  "Ergometrina"
 ],
 "correct": 3,
 "whyCorrect": "La ergometrina y sus derivados pueden causar broncoespasmo; la oxitocina es segura y de elección.",
 "pearl": "Asma: oxitocina sí, ergometrina no.",
 "trap": "Aplicar el esquema habitual de atonía sin revisar antecedentes.",
 "cita": [
  {
   "donde": "Jones CE, Jamil Y. Clin Med (Lond) 2025: uterotónicos",
   "texto": "Ergometrine and its derivatives can cause bronchospasm and are generally avoided."
  },
  {
   "donde": "Asma en el embarazo (Clin Med 2025), Considerations for labour and delivery",
   "texto": "oxytocin can safely be used for induction of labour and is the drug of choice for management of a postpartum haemorrhage, and prostaglandins E1 and E2 can be used also."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: las prostaglandinas E2 pueden usarse.",
  "No: es la de elección y es segura.",
  "No: las prostaglandinas E1 pueden usarse.",
  "Correcta: puede desencadenar broncoespasmo."
 ]
},
{
 "id": "gin-c390",
 "tipo": "conducta",
 "topic": "Obstetricia · Asma en el embarazo: vía del parto",
 "difficulty": "basica",
 "src": "clinmed_asma25",
 "vignette": "Gestante de 39 semanas con <span class='hy'>asma bien controlada</span> y presentación cefálica pregunta si necesita cesárea por su enfermedad. ¿Qué le respondes?",
 "options": [
  "Conviene programar una cesárea electiva",
  "La vía del parto se decide solo por razones obstétricas",
  "Debe ser cesárea si requirió corticoide oral en la gestación",
  "Parto vaginal, pero sin analgesia epidural"
 ],
 "correct": 1,
 "whyCorrect": "La decisión de cesárea debe basarse solo en consideraciones obstétricas; las crisis durante el parto son poco frecuentes.",
 "pearl": "El asma por sí sola no indica cesárea.",
 "trap": "Programar cesárea por miedo a la broncoconstricción.",
 "cita": [
  {
   "donde": "Jones CE, Jamil Y. Clin Med (Lond) 2025: parto",
   "texto": "the decision for a CS should be based on obstetric considerations only"
  },
  {
   "donde": "Jones CE, Jamil Y. Clin Med (Lond) 2025: analgesia",
   "texto": "an epidural is recommended for this as it reduces minute ventilation and oxygen consumption"
  },
  {
   "donde": "Asma en el embarazo (Clin Med 2025), Considerations for labour and delivery",
   "texto": "Asthma exacerbations in labour and delivery are uncommon, with reported rates of 10% in the peripartum period."
  },
  {
   "donde": "Asma en el embarazo (Clin Med 2025), Considerations for labour and delivery",
   "texto": "If a patient has been on an OCS dose of more than or equal to prednisolone 5 mg (or equivalent) for the 3 weeks prior to delivery, they should receive hydrocortisone 50 mg four times a day during labour"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: las crisis en el parto son poco frecuentes.",
  "Correcta: el asma por sí sola no indica cesárea.",
  "No: el corticoide previo se maneja con hidrocortisona en el parto.",
  "No: se recomienda la epidural para el dolor."
 ]
},
{
 "id": "gin-c391",
 "tipo": "conducta",
 "topic": "Obstetricia · Chagas: seguimiento del niño expuesto",
 "difficulty": "residencia",
 "src": "minsalud_etmi23",
 "vignette": "Hija de madre con Chagas crónico. Los exámenes parasitológicos <span class='hy'>al nacer y a los 3 meses fueron negativos</span>. Está asintomática. ¿Qué sigue?",
 "options": [
  "Serología para anticuerpos a las 6 semanas",
  "Alta definitiva del seguimiento a los 3 meses",
  "Serología para anticuerpos entre los 8 y 10 meses",
  "Benznidazol empírico por ser hija expuesta"
 ],
 "correct": 2,
 "whyCorrect": "Con parasitológicos negativos, el diagnóstico se descarta o confirma con serología entre los 8 y 10 meses, cuando ya no interfieren los anticuerpos maternos.",
 "pearl": "Chagas congénito: parasitología al inicio, serología a los 8–10 meses.",
 "trap": "Dar de alta porque los primeros exámenes fueron negativos.",
 "cita": [
  {
   "donde": "Minsalud, memofichas ETMI 2023: seguimiento",
   "texto": "Si los exámenes parasitológicos al nacimiento o a los 3 meses son negativos, se realizarán"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aún persisten anticuerpos de la madre.",
  "No: los parasitológicos negativos no lo descartan.",
  "Correcta: es el paso que define el diagnóstico.",
  "No: no se trata sin confirmar la infección."
 ]
},
{
 "id": "gin-c392",
 "tipo": "conducta",
 "topic": "Obstetricia · Chagas: lactancia materna",
 "difficulty": "basica",
 "src": "minsalud_etmi23",
 "vignette": "Puérpera con <span class='hy'>enfermedad de Chagas crónica</span> quiere amamantar a su recién nacido. ¿Qué le indicas?",
 "options": [
  "Puede lactar con leche extraída y pasteurizada",
  "Debe suspender la lactancia mientras sea seropositiva",
  "Puede lactar solo si antes completa benznidazol",
  "Puede lactar; la lactancia no está contraindicada"
 ],
 "correct": 3,
 "whyCorrect": "La lactancia materna no está contraindicada en la madre con Chagas; el tratamiento materno se inicia al terminar la lactancia exclusiva.",
 "pearl": "Chagas no contraindica la lactancia.",
 "trap": "Extrapolar la conducta del VIH.",
 "cita": [
  {
   "donde": "Minsalud, memofichas ETMI 2023: lactancia",
   "texto": "La lactancia materna no está contraindicada, incluso cuando la madre o el niño o niña están recibiendo tratamiento para la enfermedad de Chagas."
  },
  {
   "donde": "Minsalud, memofichas ETMI 2023: momento",
   "texto": "Al finalizar la lactancia materna exclusiva se podrá dar inicio al tratamiento de la madre."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se requiere pasteurizar la leche.",
  "No: la seropositividad no impide lactar.",
  "No: no se exige tratar antes de lactar.",
  "Correcta: no hay contraindicación."
 ]
},
{
 "id": "gin-c393",
 "tipo": "conducta",
 "topic": "Obstetricia · Chagas: tratamiento de la madre",
 "difficulty": "residencia",
 "src": "minsalud_etmi23",
 "vignette": "Mujer con Chagas crónico que ya terminó la lactancia exclusiva y va a iniciar <span class='hy'>benznidazol</span>. ¿Qué es indispensable asegurar?",
 "options": [
  "Parasitemia positiva antes de la primera dosis",
  "Un método anticonceptivo durante el tratamiento",
  "Hospitalización durante los primeros diez días",
  "Coadministración de nifurtimox desde el primer día"
 ],
 "correct": 1,
 "whyCorrect": "No debe haber embarazo durante el tratamiento; además se hacen controles a los 10, 30 y 60 días. Benznidazol y nifurtimox son alternativas, no se combinan.",
 "pearl": "Antiparasitario de Chagas: anticoncepción y controles.",
 "trap": "Iniciar el fármaco sin preguntar por anticoncepción.",
 "cita": [
  {
   "donde": "Minsalud, memofichas ETMI 2023: anticoncepción",
   "texto": "Recuerde a la mujer que no debe quedar embarazada durante el tratamiento."
  },
  {
   "donde": "Minsalud, memofichas ETMI 2023: controles",
   "texto": "Realice controles médicos a los 10, 30 y 60 días de iniciado el tratamiento."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: en fase crónica no se exige parasitemia.",
  "Correcta: es requisito explícito.",
  "No: el manejo es ambulatorio con controles.",
  "No: son opciones alternativas, no conjuntas."
 ]
},
{
 "id": "gin-c394",
 "tipo": "conducta",
 "topic": "Obstetricia · Chagas: hijos previos",
 "difficulty": "dificil",
 "src": "minsalud_etmi23",
 "vignette": "Gestante con Chagas <span class='hy'>confirmado por dos serologías</span>. Tiene dos hijos de 3 y 6 años, sanos. ¿Qué haces respecto a ellos?",
 "options": [
  "Tratarlos con benznidazol sin pruebas previas",
  "Observarlos y estudiar solo si aparecen síntomas",
  "Estudiarlos y tratar a los que resulten positivos",
  "Estudiar únicamente al menor, si fue amamantado"
 ],
 "correct": 2,
 "whyCorrect": "Confirmado el diagnóstico materno se estudian los hijos previos, y los positivos reciben tratamiento; la falta de síntomas no descarta la enfermedad.",
 "pearl": "Madre confirmada: tamizar a todos los hijos.",
 "trap": "Creer que un niño sano no necesita estudio.",
 "cita": [
  {
   "donde": "Minsalud, memofichas ETMI 2023: hijos",
   "texto": "En tales casos se debe estudiar a los hijos previos al embarazo actual"
  },
  {
   "donde": "Minsalud, memofichas ETMI 2023: asintomáticos",
   "texto": "la ausencia de síntomas al nacer, no implica ausencia de enfermedad"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: primero se confirma la infección.",
  "No: la infección suele ser asintomática por años.",
  "Correcta: es la conducta indicada.",
  "No: la vía principal es la materna, no la leche."
 ]
},
{
 "id": "gin-c395",
 "tipo": "datos",
 "topic": "Obstetricia · Chagas: control después del tratamiento",
 "difficulty": "dificil",
 "src": "minsalud_etmi23",
 "vignette": "Lactante con Chagas congénito que completó el tratamiento. Además de los controles clínicos, ¿con qué <span class='hy'>criterio serológico</span> termina el seguimiento?",
 "options": [
  "Hasta cumplir un año, sin importar el resultado",
  "Hasta un resultado negativo aislado",
  "Hasta que la parasitemia directa sea negativa",
  "Hasta dos resultados negativos consecutivos"
 ],
 "correct": 3,
 "whyCorrect": "Se hace ELISA a los 6 y 12 meses de terminado el tratamiento, o cada 6 meses, hasta obtener al menos dos negativos consecutivos.",
 "pearl": "Curación serológica: dos negativos seguidos.",
 "trap": "Cerrar el caso con el primer negativo.",
 "cita": [
  {
   "donde": "Minsalud, memofichas ETMI 2023: control",
   "texto": "deberán realizar pruebas serológicas (ELISA) a los"
  },
  {
   "donde": "Minsalud, memofichas ETMI 2023: criterio",
   "texto": "dos resultados negativos consecutivos"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: depende del resultado, no de la edad.",
  "No: se piden al menos dos.",
  "No: el seguimiento es serológico.",
  "Correcta: es el criterio del lineamiento."
 ]
},
{
 "id": "gin-c397",
 "tipo": "conducta",
 "lote": "2027-01-02",
 "topic": "Ginecología · Hemorragia uterina anormal: sangrado posmenopáusico",
 "difficulty": "residencia",
 "src": "udea_gin25",
 "vignette": "Mujer de 66 años, en menopausia hace 14, con diabetes tipo 2 e índice de masa corporal de 37, sin terapia hormonal. Consulta por el <span class='hy'>tercer episodio</span> de sangrado vaginal escaso en dos meses. No usa anticoagulantes ni tamoxifeno y no tiene antecedentes familiares de cáncer ginecológico. El examen con espéculo muestra mucosa atrófica, sin lesiones en vagina ni cuello, y el útero no está aumentado. La ecografía transvaginal informa endometrio homogéneo de 3 mm y ovarios normales. ¿Cuál es la conducta más adecuada?",
 "options": [
  "Controlar clínicamente el sangrado en tres meses",
  "Tomar una biopsia de endometrio",
  "Aplicar estrógeno vaginal y repetir ecografía en seis meses",
  "Repetir la ecografía en tres meses y biopsiar si pasa 4 mm"
 ],
 "correct": 1,
 "whyCorrect": "Un endometrio de hasta 4 mm permite solo vigilar cuando hubo un episodio único, escaso y autolimitado. Aquí el sangrado se repite y además hay edad avanzada, obesidad y diabetes: se requiere biopsia de endometrio.",
 "pearl": "Sangrado posmenopáusico recurrente: biopsia aunque el endometrio sea delgado.",
 "trap": "Quedarse con el endometrio delgado y no estudiar un sangrado que se repite.",
 "cita": [
  {
   "donde": "Curso UdeA de Ginecología, recomendaciones finales",
   "texto": "si la paciente ha presentado un episodio único de escaso volumen autolimitado, y adicionalmente en la evaluación ecográfica tiene un grosor endometrial de hasta 4 mm, sólo requiere vigilancia."
  },
  {
   "donde": "Curso UdeA de Ginecología, cuándo biopsiar",
   "texto": "En cualquier otro caso, el sangrado abundante, recurrente o persistente, o en caso de grosor endometrial mayor de 4 mm o no evaluable, por el riesgo significativo de cáncer de endometrio requiere biopsia de endometrio"
  },
  {
   "donde": "Curso UdeA de Ginecología, factores de riesgo",
   "texto": "sin otros factores de riesgos para cáncer de endometrio como edad avanzada, obesidad, uso de estrógenos sin oposición u otras comorbilidades médicas como diabetes mellitus"
  }
 ],
 "porOpcion": [
  "No: solo vigilar aplica a un episodio único, y este se repite.",
  "Correcta: el sangrado recurrente obliga a tomar la muestra.",
  "No: trata la atrofia sin haber estudiado el endometrio.",
  "No: con sangrado recurrente la biopsia no espera un cambio de grosor."
 ],
 "estado": "pendiente"
},
{
 "id": "gin-c398",
 "tipo": "conducta",
 "topic": "Obstetricia · Sífilis gestacional: prueba rápida positiva en el control prenatal",
 "difficulty": "residencia",
 "src": "res3280",
 "vignette": "Mujer de 24 años, primigestante de 14 semanas, asiste a su primer control prenatal en un puesto de salud rural. No tiene síntomas ni lesiones en piel o genitales. La prueba treponémica rápida, hecha en el consultorio, es positiva. No ha recibido tratamiento para sífilis. No tiene antecedente de alergia a medicamentos. Se toma muestra para VDRL. ¿Cuál es la conducta más adecuada?",
 "options": [
  "Esperar el VDRL para decidir el tratamiento",
  "Hacer prueba de alergia antes de usar penicilina",
  "Aplicar penicilina benzatínica 2.400.000 UI intramuscular",
  "Aplicar penicilina benzatínica 1.200.000 UI intramuscular"
 ],
 "correct": 2,
 "whyCorrect": "Con prueba treponémica rápida positiva y sin antecedente de alergia, la penicilina benzatínica se aplica en el mismo momento de conocer el resultado, sin prueba de alergia.",
 "pearl": "Gestante con prueba rápida positiva: penicilina benzatínica en esa misma consulta.",
 "trap": "Aplazar la primera dosis hasta tener la prueba no treponémica.",
 "cita": [
  {
   "donde": "Resolución 3280, penicilina en el mismo momento",
   "texto": "se debe aplicar una dosis de penicilina benzatínica de 2.400.000 UI IM aplicada en el mismo momento de conocer el resultado de la prueba treponémica rápida"
  },
  {
   "donde": "Resolución 3280, prueba de alergia",
   "texto": "se recomienda NO realizar prueba de alergia a la penicilina"
  }
 ],
 "porOpcion": [
  "No: la primera dosis no espera el VDRL.",
  "No: la norma indica no hacer prueba de alergia.",
  "Correcta: se aplica al conocer la prueba rápida positiva.",
  "No: la dosis que fija la norma es de 2.400.000 UI."
 ],
 "verificado": "2027-01-02",
 "estado": "pendiente"
},
{
 "id": "gin-c399",
 "tipo": "conducta",
 "lote": "2027-01-02",
 "topic": "Obstetricia · Trastornos hipertensivos: hipertensión crónica en la gestante con diabetes",
 "difficulty": "residencia",
 "src": "ada_preg27",
 "vignette": "Mujer de 34 años con diabetes tipo 2 e hipertensión crónica, cursa 14 semanas de embarazo. Suspendió el losartán antes de concebir y hoy recibe insulina. En el control la presión arterial es de 152/100 mmHg, cifra similar a la de las tomas en casa durante la última semana. No tiene cefalea, alteraciones visuales ni dolor abdominal. La proteinuria es negativa y la creatinina, 0,6 mg/dL. La ecografía es acorde con la edad gestacional. Con respecto a la presión arterial, ¿cuál es la conducta más adecuada?",
 "options": [
  "Vigilar y tratar desde 160/110 mmHg",
  "Reiniciar el losartán",
  "Iniciar nifedipino oral",
  "Iniciar atenolol oral"
 ],
 "correct": 2,
 "whyCorrect": "En la gestante con diabetes e hipertensión crónica el tratamiento se inicia y se ajusta desde 140/90 mmHg. El nifedipino está entre los antihipertensivos eficaces y seguros en el embarazo. El losartán está contraindicado a estas semanas y el atenolol no se recomienda.",
 "pearl": "Gestante con diabetes e hipertensión crónica: tratar desde 140/90 mmHg.",
 "trap": "Esperar cifras de 160/110 mmHg, que era el umbral anterior, o volver al antagonista de angiotensina.",
 "cita": [
  {
   "donde": "ADA 2027, embarazo: recomendación 15.22",
   "texto": "In pregnant individuals with diabetes and chronic hypertension, a blood pressure threshold of 140/90 mmHg is recommended for initiation and titration of therapy"
  },
  {
   "donde": "ADA, embarazo: umbral anterior",
   "texto": "ACOG issued a practice advisory recommending a blood pressure of 140/90 mmHg as the threshold for initiation or titration of medical therapy for chronic hypertension in pregnancy (205) rather than its previously recommended threshold of 160/110 mmHg"
  },
  {
   "donde": "ADA, fármacos seguros en el embarazo",
   "texto": "Antihypertensive drugs known to be effective and safe in pregnancy include nifedipine, labetalol, methyldopa, and clonidine."
  },
  {
   "donde": "ADA, atenolol",
   "texto": "Atenolol is not recommended"
  },
  {
   "donde": "ADA, IECA y antagonistas de angiotensina",
   "texto": "During pregnancy, treatment with ACE inhibitors and ARBs is contraindicated in the second and third trimesters"
  },
  {
   "donde": "Resolución 3280, atención preconcepcional: cambio de antihipertensivo",
   "texto": "Sustituir antihipertensivos inhibidores de la enzima convertidora de Angiotensina II, los antagonistas de los receptores de angiotensina II y diuréticos durante la planificación de un embarazo, modificarlos por medicamentos como alfametildopa o nifedipino, entre otros",
   "fuente": "res3280"
  }
 ],
 "porOpcion": [
  "No: 160/110 mmHg era el umbral previo; con diabetes se trata desde 140/90.",
  "No: los antagonistas de angiotensina están contraindicados en el segundo y tercer trimestre.",
  "Correcta: antihipertensivo seguro en el embarazo, con la presión ya por encima del umbral.",
  "No: el atenolol no se recomienda en el embarazo."
 ],
 "verificado": "2027-01-02"
},
{
 "id": "gin-c400",
 "tipo": "conducta",
 "lote": "2027-01-02",
 "topic": "Obstetricia · Ruptura prematura de membranas pretérmino: confirmación cuando las pruebas son dudosas",
 "difficulty": "residencia",
 "src": "sogc_rpm22",
 "vignette": "Primigestante de 27 años con 31 semanas, sin antecedentes de importancia, consulta a urgencias porque desde hace tres horas tiene humedad vaginal persistente que le moja la ropa interior, iniciada poco después de una relación sexual. No refiere contracciones, sangrado ni fiebre. Presión arterial 112/70 mmHg, frecuencia cardíaca 82/min y temperatura 36,8 °C. El útero no duele y la fetocardia es de 142/min. En la especuloscopia estéril no hay líquido en el fondo de saco posterior, tampoco al toser. La prueba de nitrazina es positiva y la de arborización, negativa. La ecografía muestra un índice de líquido amniótico de 11 cm. ¿Cuál es la conducta más adecuada?",
 "options": [
  "Medir prolactina en una muestra de flujo vaginal",
  "Medir alfa-1 microglobulina placentaria vaginal",
  "Solicitar leucograma y proteína C reactiva",
  "Iniciar antibiótico y corticoide antenatal"
 ],
 "correct": 1,
 "whyCorrect": "La clínica es dudosa: no hay líquido visible y las pruebas convencionales se contradicen. En los casos dudosos se debe considerar una prueba comercial, en especial la alfa-1 microglobulina placentaria. La nitrazina puede ser positiva falsa por semen y un volumen de líquido normal no descarta la ruptura.",
 "pearl": "La acumulación de líquido en la vagina solo se observa en cerca del 60 % de las rupturas pretérmino: no verla no las descarta.",
 "trap": "Dar por confirmada la ruptura con una nitrazina positiva después de una relación sexual, o descartarla porque el líquido es normal.",
 "cita": [
  {
   "donde": "SOGC 430, recomendación 4",
   "texto": "Commercial tests, particularly placental alpha microglobulin-1 (PAMG-1), should be considered following conventional tests in equivocal cases"
  },
  {
   "donde": "SOGC 430, pruebas convencionales",
   "texto": "increased false positive results secondary to vaginal contamination with blood, urine, microorganisms, or semen"
  },
  {
   "donde": "SOGC 430, ruptura previable: la ecografía en el diagnóstico",
   "texto": "The diagnosis of PPROM is the same across gestations; however, a normal amniotic fluid volume by ultrasound does not rule out PPROM"
  },
  {
   "donde": "SOGC 430, especuloscopia",
   "texto": "pooling of amniotic fluid in the vaginal vault that is observed in about 60% of PPROM cases"
  },
  {
   "donde": "SOGC 430, antibiótico en la ruptura diagnosticada",
   "texto": "There is clear evidence to support starting antibiotic therapy at admission for PPROM to increase the latency period for delivery from PPROM"
  },
  {
   "donde": "SOGC 430, recomendación 13",
   "texto": "Antenatal corticosteroid therapy should be routinely administered to patients with preterm prelabour rupture of membranes at the time of diagnosis when gestational age criteria are met"
  },
  {
   "donde": "SOGC 430, evaluación una vez hecho el diagnóstico",
   "texto": "Once the diagnosis of PPROM is made, initial investigations should assess maternal and fetal wellbeing"
  },
  {
   "donde": "SOGC 430, tabla 1, prolactina (N, sensibilidad, especificidad, VPP, VPN, exactitud)",
   "texto": "Prolactin (cut-off 20-30 mIU/mL) … 170 76-95 70-78 72-84 75-93 87"
  },
  {
   "donde": "SOGC 430, tabla 1, PAMG-1 (N, sensibilidad, especificidad, VPP, VPN, exactitud)",
   "texto": "PAMG-1 … 598 90-100 93-100 98-100 86-100 94-100"
  }
 ],
 "porOpcion": [
  "No: su especificidad (70-78 %) es menor que la de la alfa-1 microglobulina placentaria (93-100 %), y la guía no la nombra para los casos dudosos.",
  "Correcta: es la prueba que sigue a las convencionales cuando el resultado es dudoso.",
  "No: los exámenes maternos se piden una vez hecho el diagnóstico, que aquí falta.",
  "No: ese manejo es para la ruptura ya diagnosticada, y aquí no está confirmada."
 ],
 "verificado": "2027-01-02"
}
],
  "fichas": [
    {
      "id": "hy3",
      "title": "Preeclampsia grave",
      "badge": "NICE NG133",
      "src": "nice_hta",
      "accent": "#f43f5e",
      "thresholds": [
        {
          "label": "Hipertensión grave",
          "val": "> 160/110 mmHg"
        },
        {
          "label": "Signos de gravedad",
          "val": "Cefalea, escotomas, epigastralgia, vómito, oliguria"
        },
        {
          "label": "Sulfato de Mg: impregnación",
          "val": "4 g IV en 5–15 min"
        },
        {
          "label": "Sulfato de Mg: mantenimiento",
          "val": "1 g/h por 24 h"
        },
        {
          "label": "Antihipertensivo agudo",
          "val": "Labetalol, nifedipino VO o hidralazina IV"
        },
        {
          "label": "Meta con tratamiento",
          "val": "≤ 135/85 mmHg"
        }
      ],
      "redFlag": "Cefalea intensa persistente, escotomas o epigastralgia con hipertensión grave: considerar sulfato de magnesio.",
      "trap": "Usar diazepam o fenitoína en lugar del sulfato de magnesio.",
      "cita": [
        {
          "donde": "Términos usados en la guía",
          "texto": "Severe hypertension Blood pressure over 160 mmHg systolic or over 110 mmHg diastolic."
        },
        {
          "donde": "Recomendación 1.8.3 [2010, modificada 2019]",
          "texto": "Consider the need for magnesium sulfate treatment, if 1 or more of the following features of severe pre-eclampsia is present: ongoing or recurring severe headaches · visual scotomata · nausea or vomiting · epigastric pain · oliguria and severe hypertension · progressive deterioration in laboratory blood tests (such as rising creatinine or liver transaminases, or falling platelet count)."
        },
        {
          "donde": "Recomendación 1.8.4 [2010, modificada 2019]",
          "texto": "Use the Collaborative Eclampsia Trial regimen for administration of magnesium sulfate: A loading dose of 4 g should be given intravenously over 5 to 15 minutes, followed by an infusion of 1 g/hour maintained for 24 hours."
        },
        {
          "donde": "Recomendación 1.8.6 [2010, modificada 2019]",
          "texto": "Treat women with severe hypertension who are in critical care during pregnancy or after birth immediately with 1 of the following: labetalol (oral or intravenous) · oral nifedipine · intravenous hydralazine."
        },
        {
          "donde": "Tabla de manejo de la hipertensión",
          "texto": "Target blood pressure once on antihypertensive treatment Aim for BP of 135/85 mmHg or less"
        },
        {
          "donde": "Recomendación 1.8.5 [2010, modificada 2019]",
          "texto": "Do not use diazepam, phenytoin or other anticonvulsants as an alternative to magnesium sulfate in women with eclampsia."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "gin-f01",
      "title": "Hemorragia posparto (NICE)",
      "badge": "NICE NG235",
      "src": "nice_ip",
      "thresholds": [
        {
          "label": "Medidas inmediatas",
          "val": "Pedir ayuda, vaciar la vejiga, masaje uterino"
        },
        {
          "label": "Fármacos",
          "val": "Uterotónicos + líquidos IV"
        },
        {
          "label": "Ácido tranexámico",
          "val": "1 g IV en 10 min; repetir a los ≥ 30 min si persiste"
        },
        {
          "label": "Oxígeno",
          "val": "15 L/min, meta SatO₂ 94–98 %"
        },
        {
          "label": "Factores de riesgo",
          "val": "Parto prolongado, oxitocina, instrumentado, cesárea, demora de la placenta"
        }
      ],
      "redFlag": "Sangrado que continúa pese a los uterotónicos: repetir el ácido tranexámico y escalar el tratamiento.",
      "trap": "Dejar el ácido tranexámico para después: va junto con los uterotónicos.",
      "cita": [
        {
          "donde": "Recomendación 1.10.33 [2014, modificada 2023]",
          "texto": "If a woman has a postpartum haemorrhage: call for help · give immediate clinical treatment: emptying of the bladder and uterine massage and uterotonic drugs and intravenous fluids and controlled cord traction if the placenta has not yet been delivered · continuously assess blood loss and the woman's condition, and identify the source of the bleeding · consider giving supplementary oxygen (starting at 15 L/minute to obtain a target oxygen saturation of 94% to 98%, using a non-rebreathing mask with a reservoir bag)"
        },
        {
          "donde": "Recomendación 1.10.35 [2023]",
          "texto": "In addition to uterotonic drugs, give tranexamic acid (1 g by intravenous injection over 10 minutes). Repeat if necessary after at least 30 minutes for managing continuing postpartum haemorrhage."
        },
        {
          "donde": "Recomendación 1.10.30 [2007, modificada 2023]",
          "texto": "Continue to assess risk factors for postpartum haemorrhage during labour … These can include: induction or augmentation of labour with oxytocin or prostaglandins · prolonged first or second stage of labour · sepsis · oxytocin use during labour · precipitate labour · birth with forceps or ventouse · caesarean birth · shoulder dystocia · delay in delivery of the placenta."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "gin-f02",
      "title": "Embarazo ectópico: metotrexato o cirugía",
      "badge": "NICE NG126",
      "src": "nice_ect",
      "thresholds": [
        {
          "label": "Metotrexato",
          "val": "hCG < 1.500 UI/L, masa < 35 mm, sin latido, sin dolor importante"
        },
        {
          "label": "Metotrexato o cirugía",
          "val": "hCG 1.500–4.999 UI/L con los mismos criterios"
        },
        {
          "label": "Cirugía de primera línea",
          "val": "Dolor importante, masa ≥ 35 mm, latido visible o hCG ≥ 5.000"
        },
        {
          "label": "Requisito del metotrexato",
          "val": "Poder volver al seguimiento"
        }
      ],
      "redFlag": "Dolor importante con inestabilidad hemodinámica: ectópico roto, cirugía urgente.",
      "trap": "Indicar metotrexato con latido fetal visible o con hCG de 5.000 UI/L o más.",
      "cita": [
        {
          "donde": "Recomendación 1.15.1",
          "texto": "Offer systemic methotrexate to women who: have no significant pain and have an unruptured tubal ectopic pregnancy with an adnexal mass smaller than 35 mm with no visible heartbeat and have a serum hCG level less than 1,500 IU/litre and do not have an intrauterine pregnancy (as confirmed on an ultrasound scan) and are able to return for follow-up."
        },
        {
          "donde": "Recomendación 1.15.3",
          "texto": "Offer the choice of either methotrexate or surgical management to women with an ectopic pregnancy who have a serum hCG level of at least 1,500 IU/litre and less than 5,000 IU/litre, who are able to return for follow‑up and who meet all of the following criteria: no significant pain · an unruptured ectopic pregnancy with an adnexal mass smaller than 35 mm with no visible heartbeat · no intrauterine pregnancy (as confirmed on an ultrasound scan)."
        },
        {
          "donde": "Recomendación 1.15.2 [2012]",
          "texto": "Offer surgery as a first-line treatment to women who are unable to return for follow-up after methotrexate treatment or who have any of the following: an ectopic pregnancy and significant pain · an ectopic pregnancy with an adnexal mass of 35 mm or larger · an ectopic pregnancy with a fetal heartbeat visible on an ultrasound scan · an ectopic pregnancy and a serum hCG level of 5,000 IU/litre or more."
        }
      ],
      "verificado": "2026-11-15"
    }
  ],
  "tarjetas": [
    {
      "id": 36,
      "src": "williams",
      "front": "Regla de Naegele",
      "back": "FUM + 7 días − 3 meses (+ 1 año)",
      "estado": "pendiente"
    },
    {
      "id": 37,
      "src": "nice_hta",
      "front": "Sulfato de magnesio en preeclampsia grave: dosis",
      "back": "4 g IV en 5–15 min, luego 1 g/h por 24 h (régimen del Collaborative Eclampsia Trial)",
      "cita": [
        {
          "donde": "Recomendación 1.8.4 [2010, modificada 2019]",
          "texto": "Use the Collaborative Eclampsia Trial regimen for administration of magnesium sulfate: A loading dose of 4 g should be given intravenously over 5 to 15 minutes, followed by an infusion of 1 g/hour maintained for 24 hours."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 38,
      "src": "acog_htn",
      "front": "Antídoto de la toxicidad por sulfato de Mg",
      "back": "Gluconato de calcio 10 %",
      "estado": "pendiente"
    },
    {
      "id": 39,
      "src": "nice_ppt",
      "front": "Corticoides antenatales para maduración pulmonar: ¿cuándo? (NICE)",
      "back": "Ofrecer entre 24+0 y 33+6 semanas; considerar entre 34+0 y 35+6 semanas (trabajo de parto pretérmino, parto pretérmino planeado o RPM pretérmino)",
      "cita": [
        {
          "donde": "Recomendaciones 1.9.2 y 1.9.3",
          "texto": "Offer maternal corticosteroids to women between 24+0 and 33+6 weeks of pregnancy who are in suspected, diagnosed or established preterm labour, are having a planned preterm birth or have P‑PROM. · Consider maternal corticosteroids for women between 34+0 and 35+6 weeks of pregnancy who are in suspected, diagnosed or established preterm labour, are having a planned preterm birth or have P‑PROM."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 40,
      "src": "sp_previa",
      "front": "Placenta previa vs DPPNI",
      "back": "Previa: indolora, útero blando · DPPNI: dolor + hipertonía",
      "cita": [
        {
          "donde": "StatPearls, Placenta Previa (NBK539818), Differential Diagnosis",
          "texto": "Placenta previa classically presents with painless, bright red vaginal bleeding, whereas placental abruption more commonly presents with vaginal bleeding accompanied by abdominal pain, contractions, uterine tenderness, uterine hypertonicity, and nonreassuring fetal heart rate patterns."
        },
        {
          "donde": "StatPearls, Placental Abruption (NBK482335), Differential Diagnosis",
          "texto": "The uterine tone is firm and board-like in placental abruption and soft and relaxed in placenta previa."
        }
      ],
      "verificado": "2026-12-23"
    },
    {
      "id": 41,
      "src": "who_hpp",
      "front": "Causa más frecuente de hemorragia posparto",
      "back": "Atonía uterina (las 4 T: Tono, Trauma, Tejido, Trombina)",
      "estado": "pendiente"
    },
    {
      "id": 51,
      "src": "who_hpp",
      "front": "Diagnóstico de hemorragia posparto (OMS/FIGO 2025)",
      "back": "Pérdida ≥ 500 mL, o ≥ 300 mL con signos vitales anormales; medir con bolsa colectora calibrada",
      "estado": "pendiente"
    }
  ],
  "revision": "verificada"
});
