// Pediatría: contenido incluido en la app · paquete "starter" (versión gratuita, una de las 4 básicas).
// Cómo agregar o corregir contenido: AGENTS.md → "Contenido médico".
// Los "id" nunca se cambian ni se reutilizan: el progreso de cada usuario se guarda con ellos.
// Los nuevos usan el prefijo de la especialidad: ped-c01 (casos), ped-f01 (fichas), ped-t01 (tarjetas).
MP_CONTENIDO.agregar({
  "especialidad": "Pediatría",
  "prefijo": "ped",
  "paquete": "starter",
  "actualizado": "2027-01-02",
  "casos": [
    {
      "id": 5,
      "tipo": "conducta",
      "topic": "Vía Aérea · Laringotraqueítis",
      "difficulty": "residencia",
      "src": "afp_croup",
      "vignette": "Niño de 2 años con cuadro de 2 días de rinorrea y febrícula, quien presenta esta noche <span class='hy'>tos perruna (metálica), disfonía y estridor inspiratorio en reposo</span> sin babeo ni posición en trípode. ¿Cuál es la terapia inicial más efectiva?",
      "options": [
        "Budesonida nebulizada sola y alta a casa",
        "Intubación endotraqueal inmediata en quirófano bajo sospecha de epiglotitis",
        "Dexametasona dosis única + adrenalina racémica nebulizada",
        "Dexametasona oral y observar 30 minutos sin adrenalina"
      ],
      "correct": 2,
      "whyCorrect": "Es un crup con estridor en reposo, es decir, moderado a grave: se trata con corticoide más adrenalina nebulizada. La dosis estándar es dexametasona oral única de 0.6 mg/kg (máximo 12 mg). Tras la adrenalina se vigila 2 a 4 horas por el riesgo de recaída.",
      "pearl": "Todo crup recibe corticoide, sea cual sea su gravedad. La adrenalina nebulizada se suma en el crup moderado a grave.",
      "trap": "Confundir crup con epiglotitis: la epiglotitis da babeo, dificultad respiratoria grave y posición en trípode, y se sospecha en niños sin vacunación completa contra Hib.",
      "cita": [
        {
          "donde": "Resumen",
          "texto": "A single oral dose of dexamethasone (0.6 mg/kg, maximum 12 mg) is standard. Moderate to severe croup should be treated with nebulized epinephrine and corticosteroids."
        },
        {
          "donde": "Recomendaciones clave (SORT A)",
          "texto": "Corticosteroids are first-line treatment for croup and should be administered regardless of severity."
        },
        {
          "donde": "Recomendaciones clave (SORT A)",
          "texto": "Nebulized epinephrine should be used to treat moderate to severe croup. Children should be monitored for 2 to 4 hours after treatment due to its short half-life and the risk of symptom recurrence."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: con estridor en reposo el tratamiento es dexametasona más adrenalina racémica; la budesonida sola es insuficiente.",
        "No: no hay babeo ni posición en trípode; es un crup, no una epiglotitis.",
        "Correcta: crup con estridor en reposo: dexametasona más adrenalina nebulizada.",
        "No: el estridor en reposo exige además adrenalina racémica nebulizada."
      ]
    },
    {
      "id": 11,
      "tipo": "conducta",
      "topic": "Deshidratación · Gastroenteritis",
      "difficulty": "residencia",
      "src": "who_bolsillo22",
      "vignette": "Lactante de 10 meses (peso 9 kg) con diarrea acuosa abundante. Está <span class='hy'>irritable, con ojos hundidos, boca seca, bebe con avidez</span> y el pliegue cutáneo vuelve lentamente (&lt; 2 s). Tolera vía oral. ¿Cómo se rehidrata?",
      "options": [
        "SRO de baja osmolaridad, 75 mL/kg en 4 horas, y reevaluar",
        "Líquidos caseros a libre demanda, sin sales de rehidratación oral",
        "Bolo rápido de solución salina 0,9 % IV a 20 mL/kg y reevaluar",
        "Suspender la lactancia materna y dar loperamida para frenar la diarrea"
      ],
      "correct": 0,
      "whyCorrect": "Tiene signos de algún grado de deshidratación, sin choque, y tolera la vía oral: corresponde el Plan B. Se dan sales de rehidratación oral de baja osmolaridad durante 4 horas, calculando el volumen como el peso en kilogramos por 75 (en 9 kg, unos 675 mL), y se reevalúa.",
      "pearl": "Plan B: peso en kg × 75 mL de SRO en 4 horas y reevaluar. La lactancia materna se continúa durante todo el episodio.",
      "trap": "Pasar a líquidos IV a un niño que bebe y tolera la vía oral, o suspender la lactancia materna.",
      "cita": [
        {
          "donde": "OMS Europa, Pocket book of primary health care for children, 2022, Chart 1B",
          "texto": "The approximate amount of ORS required (in mL) can also be calculated by multiplying the child’s weight (in kg) by 75."
        },
        {
          "donde": "OMS Europa, Pocket book of primary health care for children, 2022, Chart 1B",
          "texto": "Breastfed children should continue to breastfeed frequently throughout the episode of diarrhoea."
        },
        {
          "donde": "OMS, Guideline on management of pneumonia and diarrhoea, 2024",
          "texto": "WHO recommends the use of low-osmolarity oral rehydration solution"
        },
        {
          "donde": "OMS Europa, Pocket book of primary health care for children, 2022, p. 271",
          "texto": "DO NOT routinely give “antidiarrhoeal” drugs or anti-emetics"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "Correcta: deshidratación sin choque que tolera la vía oral: SRO de baja osmolaridad, 75 mL/kg en 4 horas, y reevaluar.",
        "No: el déficit se repone con sales de rehidratación oral de baja osmolaridad.",
        "No: la vía IV se usa en la deshidratación grave; este niño bebe y tolera la vía oral.",
        "No: la lactancia se continúa y los antidiarreicos no se dan de rutina."
      ]
    },
    {
      "id": 17,
      "tipo": "conducta",
      "topic": "Neumología · Bronquiolitis",
      "difficulty": "residencia",
      "src": "nice_bq",
      "vignette": "Lactante de 4 meses previamente sano con coriza hace 3 días, ahora con <span class='hy'>taquipnea, tirajes subcostales, sibilancias espiratorias difusas y SatO2 89%</span>. Sin fiebre alta ni consolidación. ¿Manejo indicado?",
      "options": [
        "Oxígeno, hidratación y aspirar secreciones solo si estorban",
        "Salbutamol horario programado más nebulización con solución salina hipertónica",
        "Heliox y ventilación no invasiva de entrada",
        "Prednisolona oral 2 mg/kg más amoxicilina-clavulanato por 7 días"
      ],
      "correct": 0,
      "whyCorrect": "Es una bronquiolitis: menor de 2 años con pródromo catarral, tos, tiraje y sibilancias. El manejo es de soporte. Con 4 meses de edad, NICE indica oxígeno si la saturación es persistentemente menor de 90 %; la aspiración de la vía aérea superior no es de rutina, solo si las secreciones causan dificultad respiratoria o para alimentarse.",
      "pearl": "NICE: en la bronquiolitis no se usan antibióticos, solución salina hipertónica, adrenalina nebulizada, salbutamol, montelukast, ipratropio ni corticoides.",
      "trap": "Tratar una bronquiolitis como una crisis de asma con salbutamol y corticoides.",
      "cita": [
        {
          "donde": "Recomendación 1.4.4 [2021]",
          "texto": "Give oxygen supplementation to babies and children with bronchiolitis if their oxygen saturation is: persistently less than 90%, for children aged 6 weeks and over · persistently less than 92%, for babies under 6 weeks or children of any age with underlying health conditions."
        },
        {
          "donde": "Recomendación 1.4.3 [2015]",
          "texto": "Do not use any of the following to treat bronchiolitis in babies or children: antibiotics · hypertonic saline · adrenaline (nebulised) · salbutamol · montelukast · ipratropium bromide · systemic or inhaled corticosteroids · a combination of systemic corticosteroids and nebulised adrenaline."
        },
        {
          "donde": "Recomendaciones 1.4.6 y 1.4.7 [2015]",
          "texto": "Do not routinely perform upper airway suctioning in babies or children with bronchiolitis. · Consider upper airway suctioning in babies and children who have respiratory distress or feeding difficulties because of upper airway secretions."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: bronquiolitis con saturación menor de 90 %: oxígeno y soporte; aspirar solo si las secreciones estorban.",
        "No: en la bronquiolitis no se usan salbutamol ni solución salina hipertónica.",
        "No: primero se da oxígeno y soporte; el apoyo ventilatorio se reserva para la falla respiratoria.",
        "No: en la bronquiolitis no se usan corticoides ni antibióticos."
      ],
      "estado": "pendiente"
    },
    {
      "id": 22,
      "tipo": "conducta",
      "topic": "Vasculitis · Kawasaki",
      "difficulty": "residencia",
      "src": "aha_kaw",
      "vignette": "Niño de 3 años con <span class='hy'>fiebre de 6 días</span> sin respuesta a antipiréticos, conjuntivitis bilateral sin secreción, labios rojos y fisurados, lengua en fresa, exantema polimorfo, edema de manos y adenopatía cervical de 2 cm. ¿Tratamiento indicado?",
      "options": [
        "Inmunoglobulina IV 2 g/kg más ácido acetilsalicílico",
        "Amoxicilina por probable escarlatina y control en 48 horas",
        "Prednisolona oral y observación hospitalaria por 72 horas",
        "Aspirina en dosis baja sola por 6 semanas, sin inmunoglobulina"
      ],
      "correct": 0,
      "whyCorrect": "Con fiebre y 4 o más criterios clínicos principales es una enfermedad de Kawasaki completa; la AHA 2024 permite diagnosticarla desde el día 4 de fiebre. El tratamiento estándar es IGIV 2 g/kg en 8 a 12 horas, más aspirina. Tratar dentro de los 10 días de fiebre reduce la dilatación y los aneurismas coronarios.",
      "pearl": "Kawasaki es la principal causa de cardiopatía adquirida en niños de países desarrollados; sin tratamiento, el 25 % desarrolla dilatación o aneurismas coronarios.",
      "trap": "Confundirlo con escarlatina o con una infección viral y retrasar la IGIV más allá del día 10 de fiebre.",
      "cita": [
        {
          "donde": "Puntos clave, diagnóstico",
          "texto": "In the presence of ≥4 principal clinical features, the diagnosis of complete KD can be made with 4 days of fever."
        },
        {
          "donde": "Tratamiento inicial",
          "texto": "IVIg at 2 g/kg infused over 8 to 12 hours remains the standard of care for patients with acute KD to reduce inflammation."
        },
        {
          "donde": "Diagnóstico",
          "texto": "Treatment within 10 days of fever onset is strongly associated with a lower risk of CA dilation or aneurysms."
        },
        {
          "donde": "Resumen",
          "texto": "Kawasaki disease (KD), an acute self-limited febrile illness that primarily affects children <5 years old, is the leading cause of acquired heart disease in developed countries, with the potential of leading to coronary artery dilation and coronary artery aneurysms in 25% of untreated patients."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: Kawasaki completo: IGIV 2 g/kg más aspirina.",
        "No: con fiebre y 4 o más criterios principales es un Kawasaki completo, no escarlatina.",
        "No: el tratamiento estándar es la IGIV 2 g/kg más aspirina.",
        "No: la inmunoglobulina IV en los primeros 10 días es la que previene los aneurismas coronarios; la aspirina sola no basta."
      ]
    },
    {
      "id": "ped-c01",
      "tipo": "conducta",
      "topic": "Vasculitis · Kawasaki de alto riesgo",
      "difficulty": "dificil",
      "src": "aha_kaw",
      "vignette": "Lactante de <span class='hy'>4 meses</span> con 6 días de fiebre, conjuntivitis bilateral sin secreción, labios rojos y edema de manos y pies. Se diagnostica enfermedad de Kawasaki. El ecocardiograma muestra la descendente anterior con <span class='hy'>Z score 3,1</span>. ¿Tratamiento inicial?",
      "options": [
        "IGIV 2 g/kg sola y ecocardiograma de control al alta",
        "IGIV 2 g/kg y aspirina, reservando el adyuvante si persiste la fiebre",
        "IGIV 2 g/kg y aspirina, más un adyuvante como corticoide",
        "Infliximab en lugar de IGIV por tener ya una dilatación coronaria"
      ],
      "correct": 2,
      "whyCorrect": "Edad < 6 meses y Z score ≥ 2,5 al diagnóstico son rasgos de alto riesgo de aneurismas. A estos pacientes se les debe considerar intensificar el tratamiento primario: IGIV más un antiinflamatorio adyuvante (terapia dual). En el ensayo RAISE, IGIV más prednisolona redujo las anomalías coronarias frente a IGIV sola (3 % vs 23 %).",
      "pearl": "Los menores de 6 meses tienen aneurismas coronarios en el 68 % de los casos: sospecha Kawasaki incompleto en todo lactante con fiebre prolongada.",
      "trap": "Tratar igual que un Kawasaki de riesgo estándar y esperar a la resistencia para intensificar.",
      "cita": [
        {
          "donde": "Puntos clave, diagnóstico (5)",
          "texto": "substantial data indicate that right CA or left anterior descending Z score ≥2.5 at diagnosis and age <6 months are high-risk features in multiple racial and ethnic groups, and these patients should be considered for intensification of primary therapy."
        },
        {
          "donde": "Puntos clave, tratamiento (1)",
          "texto": "Intensification of primary therapy with adjunctive anti-inflammatory therapy (dual therapy) may benefit high-risk patients with KD."
        },
        {
          "donde": "Tratamiento inicial",
          "texto": "IVIg at 2 g/kg infused over 8 to 12 hours remains the standard of care for patients with acute KD to reduce inflammation."
        },
        {
          "donde": "Tratamiento: corticosteroides (RAISE)",
          "texto": "RAISE (Randomized Controlled Trial to Assess Immunoglobulin Plus Steroid Efficacy for Kawasaki Disease; https://www.umin.ac.jp/ctr; unique identifier: UMIN000000940) demonstrated that IVIg plus prednisolone (2 mg/kg per day) for 5 days followed by an oral taper resulted in a lower incidence of CA abnormalities than IVIg alone (4 patients [3%] versus 28 patients [23%]; risk difference, 0.20 [95% CI, 0.12–0.28]; P<0.0001)."
        },
        {
          "donde": "Diagnóstico: riesgo por edad",
          "texto": "Children <1 year of age are at higher risk of developing CAA than older patients, as documented in the prevalence of CAAs in patients between 6 and 12 months of age (40%) and those <6 months of age (68%)."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: con rasgos de alto riesgo se considera intensificar con un adyuvante.",
        "No: con dilatación coronaria ya presente (alto riesgo) el adyuvante se agrega desde el inicio, no después.",
        "Correcta: alto riesgo (menor de 6 meses y Z score de 2,5 o más): IGIV y aspirina más un adyuvante.",
        "No: la IGIV sigue siendo el estándar; en alto riesgo se le suma un adyuvante."
      ]
    },
    {
      "id": "ped-c02",
      "tipo": "diagnostico",
      "topic": "Vasculitis · Kawasaki resistente a IGIV",
      "difficulty": "residencia",
      "src": "aha_kaw",
      "vignette": "Niño de 3 años con Kawasaki tratado con IGIV 2 g/kg y aspirina. <span class='hy'>40 horas después de terminar la infusión</span> sigue con fiebre de 39 °C. ¿Cómo se interpreta y qué haces?",
      "options": [
        "Resistencia a la IGIV: segunda dosis de IGIV o infliximab",
        "Es esperable después de la IGIV: observar 72 horas más sin cambios",
        "Subir la aspirina a dosis alta como único tratamiento adicional",
        "Fiebre por la infusión de IGIV: solo antipiréticos y control"
      ],
      "correct": 0,
      "whyCorrect": "Fiebre persistente o que reaparece ≥ 36 horas después de terminar la IGIV define la resistencia, que aumenta el riesgo de aneurismas. Las opciones incluyen una segunda dosis de IGIV, infliximab o corticoides. En el ensayo KIDCARE, infliximab (10 mg/kg IV) frente a una segunda IGIV acortó la fiebre, redujo la necesidad de más tratamiento y la estancia.",
      "pearl": "Tras la IGIV, la VSG sube por la propia inmunoglobulina: no sirve para seguir la inflamación.",
      "trap": "Esperar más días: cada día de inflamación sin control aumenta el riesgo coronario.",
      "cita": [
        {
          "donde": "Tratamiento inicial: definición de resistencia",
          "texto": "Patients with persistent or recrudescent fever ≥36 hours after the completion of the initial IVIg infusion are defined as IVIg resistant."
        },
        {
          "donde": "Tratamiento de la resistencia",
          "texto": "These patients are at increased risk for developing CAA compared with those who respond to IVIg. Multiple anti-inflammatory therapies have been evaluated to varying degrees for treatment resistance, including corticosteroids, tumor necrosis factor α inhibitors (infliximab and etanercept), interleukin-1 inhibition (anakinra), and cyclosporine"
        },
        {
          "donde": "Tratamiento de la resistencia: infliximab",
          "texto": "The KIDCARE trial (Kawasaki Disease Comparative Effectiveness; https://www.clinicaltrials.gov; unique identifier: NCT03065244) compared infliximab (10 mg/ kg IV), a monoclonal antibody against tumor necrosis factor α, with a second IVIg infusion in IVIg-resistant patients. This study showed shorter duration of fever, reduced need for additional therapy, less severe anemia, and shorter hospitalization in the infliximab group."
        },
        {
          "donde": "Tratamiento inicial: efectos de la IGIV",
          "texto": "The erythrocyte sedimentation rate is increased after IVIg treatment; therefore, erythrocyte sedimentation rate is not a reliable marker of inflammation after IVIg infusion."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: fiebre 36 horas o más tras la IGIV: resistencia; segunda IGIV o infliximab.",
        "No: la resistencia aumenta el riesgo de aneurismas; no se espera.",
        "No: las opciones para la resistencia son segunda IGIV, infliximab o corticoides.",
        "No: fiebre 36 horas o más tras terminar la IGIV define la resistencia."
      ]
    },
    {
      "id": "ped-c03",
      "tipo": "diagnostico",
      "topic": "Vasculitis · Kawasaki vs MIS-C",
      "difficulty": "residencia",
      "src": "aha_kaw",
      "vignette": "Niña de 9 años con 5 días de fiebre, <span class='hy'>dolor abdominal intenso, vómitos y diarrea</span>, cefalea e hipotensión. Plaquetas 98.000, linfopenia y troponina elevada. Ecocardiograma: <span class='hy'>función sistólica del ventrículo izquierdo disminuida y derrame pericárdico</span>, coronarias normales. Sin cambios en la mucosa oral. ¿Diagnóstico más probable?",
      "options": [
        "Enfermedad de Kawasaki completa con afectación miocárdica",
        "Escarlatina con miocarditis estreptocócica",
        "Gastroenteritis con deshidratación y choque hipovolémico",
        "Síndrome inflamatorio multisistémico pediátrico (MIS-C)"
      ],
      "correct": 3,
      "whyCorrect": "Los síntomas gastrointestinales prominentes, la cefalea, la trombocitopenia, la linfopenia, la troponina elevada y la disfunción ventricular con derrame pericárdico son más propios del MIS-C. El exantema, la conjuntivitis, los cambios de la mucosa oral y las alteraciones coronarias son más comunes en Kawasaki.",
      "pearl": "El MIS-C entró al diagnóstico diferencial del Kawasaki desde 2020, aunque su frecuencia bajó mucho desde 2022.",
      "trap": "Diagnosticar Kawasaki por la fiebre y la inflamación sin mirar el compromiso gastrointestinal y miocárdico.",
      "cita": [
        {
          "donde": "Diagnóstico: diferencial con MIS-C",
          "texto": "Certain clinical characteristics (eg, prominent gastrointestinal symptoms [abdominal pain, vomiting, diarrhea], headache), laboratory findings (eg, thrombocytopenia, lymphopenia, elevated troponin or BNP [B-type natriuretic peptide] levels), and cardiac findings (eg, decreased left ventricular systolic function, pericardial effusion) are more prominent in patients with MISC."
        },
        {
          "donde": "Diagnóstico: diferencial con MIS-C",
          "texto": "Rash, conjunctival injection, oral mucosal changes, and CA abnormalities are more common in patients with KD."
        },
        {
          "donde": "Puntos clave, diagnóstico (4)",
          "texto": "MIS-C should be added to the differential diagnosis of KD, although the prevalence of this condition has decreased markedly since 2022."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: no tiene cambios de la mucosa oral y las coronarias son normales; el cuadro es más propio del MIS-C.",
        "No: el compromiso gastrointestinal, la linfopenia y la disfunción ventricular orientan a MIS-C.",
        "No: la troponina elevada y la disfunción ventricular orientan a MIS-C.",
        "Correcta: síntomas gastrointestinales, linfopenia, troponina alta y disfunción ventricular: MIS-C."
      ]
    },
    {
      "id": "ped-c04",
      "tipo": "datos",
      "qtype": "directa",
      "topic": "Vasculitis · Kawasaki: vacunas tras IGIV",
      "difficulty": "basica",
      "src": "aha_kaw",
      "vignette": "Un niño recibió IGIV por enfermedad de Kawasaki. ¿Cuánto tiempo deben diferirse las vacunas vivas (triple viral y varicela)?",
      "options": [
        "1 mes",
        "3 meses",
        "6 meses",
        "11 meses"
      ],
      "correct": 3,
      "whyCorrect": "Todas las vacunas vivas, incluidas sarampión, paperas, rubéola y varicela, se difieren 11 meses después de la IGIV, porque la inmunoglobulina puede reducir su eficacia.",
      "pearl": "La IGIV puede reducir la eficacia de las vacunas vivas: por eso se difieren.",
      "trap": "Aplicar la triple viral en el control de los 12 meses si recibió IGIV pocos meses antes.",
      "cita": [
        {
          "donde": "Tratamiento inicial: efectos de la IGIV",
          "texto": "All live vaccines, including measles, mumps, rubella, and varicella vaccines, should be deferred for 11 months after IVIg administration, as administered IVIg may reduce efficacy of those live vaccines."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: las vacunas vivas se difieren 11 meses tras la IGIV.",
        "No: las vacunas vivas se difieren 11 meses tras la IGIV.",
        "No: las vacunas vivas se difieren 11 meses tras la IGIV.",
        "Correcta: las vacunas vivas se difieren 11 meses tras la IGIV."
      ]
    },
    {
      "id": "ped-c05",
      "tipo": "conducta",
      "topic": "Vasculitis · Kawasaki con aneurisma gigante",
      "difficulty": "dificil",
      "src": "aha_kaw",
      "vignette": "Niño de 5 años con Kawasaki y aneurisma de la descendente anterior con <span class='hy'>Z score 12</span> (diámetro 8,5 mm). ¿Qué tratamiento antitrombótico corresponde?",
      "options": [
        "Aspirina en dosis baja más anticoagulación",
        "Aspirina en dosis baja por 6 semanas y luego suspender",
        "Clopidogrel solo como antiagregante de mantenimiento",
        "Ninguno si está asintomático y sin trombo en el ecocardiograma"
      ],
      "correct": 0,
      "whyCorrect": "Z score ≥ 10 o diámetro ≥ 8 mm es un aneurisma grande o gigante, con alto riesgo de trombosis. Requiere antiagregación (aspirina, o aspirina más clopidogrel) y anticoagulación con warfarina o heparina de bajo peso molecular; los anticoagulantes orales directos pueden ser una alternativa más cómoda y segura.",
      "pearl": "El riesgo de infarto es máximo en los primeros 2 a 3 meses tras el inicio del Kawasaki.",
      "trap": "Tratar un aneurisma gigante como si fuera solo dilatación: aspirina 6 semanas y alta.",
      "cita": [
        {
          "donde": "Tabla 1: clasificación de las arterias coronarias por Z score",
          "texto": "1. No involvement: always Z <2 2. Dilation only: 2 to <2.5 3. Small aneurysm: ≥2.5 to <5 4. Medium aneurysm: ≥5 to <10, and absolute dimension <8 mm 5. Large or giant aneurysm: ≥10 or absolute dimension ≥8 mm"
        },
        {
          "donde": "Puntos clave, tratamiento (2)",
          "texto": "Patients with large CAAs require antiplatelet and anticoagulation therapy."
        },
        {
          "donde": "Tromboprofilaxis",
          "texto": "Patients with large CAAs traditionally receive both antiplatelet medication (typically aspirin 81 mg daily or dual antiplatelet [aspirin and clopidogrel] agents) and anticoagulation with either warfarin or low molecular weight heparin (LMWH)."
        },
        {
          "donde": "Puntos clave, tratamiento (4)",
          "texto": "DOACs may provide a more convenient and safer alternative than warfarin or LMWH."
        },
        {
          "donde": "Manejo del infarto",
          "texto": "The risk of MI in patients with KD with CAA is highest in the first 2 to 3 months after KD onset."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: aneurisma gigante: antiagregación más anticoagulación.",
        "No: tratar un aneurisma gigante como una dilatación es la trampa.",
        "No: el aneurisma gigante requiere antiagregación y anticoagulación.",
        "No: el aneurisma gigante tiene alto riesgo de trombosis; requiere tratamiento."
      ]
    },
    {
      "id": "ped-c06",
      "tipo": "diagnostico",
      "topic": "Neurología · Síndrome de Tourette",
      "difficulty": "basica",
      "src": "nrdp_ts",
      "vignette": "Niño de 9 años con <span class='hy'>parpadeo, muecas y sacudidas del hombro</span>, y <span class='hy'>carraspeo</span> frecuente, varias veces al día, desde hace <span class='hy'>2 años</span>. Dice que antes de cada tic siente una «necesidad» que se alivia al hacerlo, y puede contenerlos un rato. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Trastorno de tics provisional",
        "Trastorno de tics motor crónico",
        "Síndrome de Tourette",
        "Trastorno obsesivo-compulsivo"
      ],
      "correct": 2,
      "whyCorrect": "El síndrome de Tourette requiere varios tics motores y al menos un tic fónico, que empiezan en el periodo del desarrollo (antes de los 18 años según el DSM-5-TR) y duran más de 1 año. La urgencia premonitoria y la supresión voluntaria son típicas de los tics.",
      "pearl": "Ciclo «urgencia → tic → alivio»: romperlo es la base de la terapia conductual (CBIT).",
      "trap": "Llamarlo trastorno de tics motor crónico: ese tiene solo tics motores o solo fónicos, no ambos.",
      "cita": [
        {
          "donde": "Diagnóstico",
          "texto": "Diagnosis of TS requires the presence of multiple motor tics and one or more phonic tics that begin during the developmental period and are present for more than 1 year"
        },
        {
          "donde": "Diagnóstico",
          "texto": "define TS as the presence of multiple motor tics and at least one vocal tic that begin during the developmental period (defined in the DSM-5-TR as prior to the age of 18 years) and occur multiple times a day."
        },
        {
          "donde": "Diagnóstico",
          "texto": "The term provisional tic disorder (PTD) is used in those with tics for less than 1 year, whereas chronic (persistent) tic disorder is used to refer to those with the presence of either motor or vocal tic (but not both) for more than 1 year"
        },
        {
          "donde": "Características de los tics",
          "texto": "The characteristic features of tics include a premonitory urge (like the sensations felt prior to a sneeze or itch) preceding the onset of the tic, voluntary suppression of tics with effort, suggestibility and sensitivity to potential environmental triggers."
        },
        {
          "donde": "Fisiopatología de los tics",
          "texto": "Increasing awareness of the premonitory urge and training aimed at breaking the urge–tic–relief cycle forms the basis of CBIT"
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: el provisional es de menos de 1 año; estos tics llevan 2 años.",
        "No: el crónico tiene solo tics motores o solo fónicos; este tiene ambos.",
        "Correcta: varios tics motores y al menos uno fónico por más de 1 año: Tourette.",
        "No: la urgencia premonitoria y la supresión voluntaria son típicas de los tics."
      ]
    },
    {
      "id": "ped-c07",
      "tipo": "diagnostico",
      "topic": "Neurología · Tics de menos de 1 año",
      "difficulty": "residencia",
      "src": "nrdp_ts",
      "vignette": "Niña de 7 años con <span class='hy'>parpadeo repetido y carraspeo</span> varias veces al día, que empezaron hace <span class='hy'>4 meses</span>. Examen neurológico normal. ¿Cuál es el diagnóstico más probable?",
      "options": [
        "Trastorno de tics provisional",
        "Síndrome de Tourette",
        "Trastorno de tics vocal crónico",
        "Epilepsia de ausencias"
      ],
      "correct": 0,
      "whyCorrect": "Con tics de menos de 1 año se usa el término trastorno de tics provisional. Para Tourette se necesitan más de 1 año de tics motores múltiples y al menos uno fónico; el trastorno de tics crónico (persistente) tiene solo motores o solo fónicos por más de 1 año.",
      "pearl": "Lo que define la categoría es el tiempo (menos o más de 1 año) y el tipo de tics (motores, fónicos o ambos).",
      "trap": "Diagnosticar Tourette antes de que los tics cumplan 1 año.",
      "cita": [
        {
          "donde": "Diagnóstico",
          "texto": "The term provisional tic disorder (PTD) is used in those with tics for less than 1 year, whereas chronic (persistent) tic disorder is used to refer to those with the presence of either motor or vocal tic (but not both) for more than 1 year"
        },
        {
          "donde": "Diagnóstico",
          "texto": "Diagnosis of TS requires the presence of multiple motor tics and one or more phonic tics that begin during the developmental period and are present for more than 1 year"
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "Correcta: tics de menos de 1 año: trastorno de tics provisional.",
        "No: para Tourette los tics deben durar más de 1 año.",
        "No: el crónico dura más de 1 año y tiene solo motores o solo fónicos.",
        "No: el parpadeo y el carraspeo repetidos con examen normal son tics."
      ]
    },
    {
      "id": "ped-c08",
      "tipo": "conducta",
      "topic": "Neurología · Tourette: tratamiento",
      "difficulty": "residencia",
      "src": "nrdp_ts",
      "vignette": "Adolescente de 13 años con síndrome de Tourette cuyos tics le causan burlas en el colegio y afectan su desempeño. Sin comorbilidades graves. ¿Cuál es el tratamiento de primera línea?",
      "options": [
        "Haloperidol en dosis bajas como primera opción",
        "Estimulación cerebral profunda por el impacto escolar",
        "Aripiprazol desde el diagnóstico para reducir los tics",
        "Terapia conductual: CBIT o reversión del hábito"
      ],
      "correct": 3,
      "whyCorrect": "Se recomiendan como primera línea 3 estrategias conductuales: CBIT, entrenamiento en reversión del hábito y exposición con prevención de respuesta, sin que una supere a las otras. Entre los medicamentos del segundo escalón, varios reportes ponen al aripiprazol como primera opción. La estimulación cerebral profunda queda para casos graves refractarios.",
      "pearl": "CBIT entrena a reconocer la urgencia premonitoria y a romper el ciclo urgencia–tic–alivio.",
      "trap": "Empezar con un antipsicótico típico antes de ofrecer terapia conductual.",
      "cita": [
        {
          "donde": "Manejo",
          "texto": "Three major behavioural strategies are recommended as first-line treatment for TS: CBIT, habit reversal training (HRT) and exposure with response prevention (ERP) therapy"
        },
        {
          "donde": "Manejo: medicamentos",
          "texto": "several reports have ranked aripiprazole as the first-line tier 2 treatment for TS"
        },
        {
          "donde": "Manejo",
          "texto": "in individuals with severe refractory TS, deep brain stimulation (DBS)"
        },
        {
          "donde": "Fisiopatología de los tics",
          "texto": "Increasing awareness of the premonitory urge and training aimed at breaking the urge–tic–relief cycle forms the basis of CBIT"
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: los antipsicóticos no son la primera línea; primero la terapia conductual.",
        "No: la estimulación cerebral profunda es para casos graves refractarios.",
        "No: el aripiprazol es del segundo escalón; la primera línea es la terapia conductual.",
        "Correcta: terapia conductual (CBIT o reversión del hábito) como primera línea."
      ]
    },
    {
      "id": "ped-c09",
      "tipo": "conducta",
      "topic": "Dermatología · Tiña de la cabeza",
      "difficulty": "basica",
      "src": "afp_tinea",
      "vignette": "Niño de 6 años con una placa redonda descamativa en el cuero cabelludo, con <span class='hy'>pelos quebrados y puntos negros</span>, de 6 semanas. Ya usó una crema antimicótica sin mejoría. ¿Conducta?",
      "options": [
        "Seguir con la crema antimicótica 4 semanas más",
        "Crema de clotrimazol con betametasona",
        "Terbinafina oral",
        "Champú de ketoconazol como único tratamiento"
      ],
      "correct": 2,
      "whyCorrect": "La tiña de la cabeza compromete el folículo piloso y necesita antimicótico oral: los tópicos no bastan. La terbinafina es la preferida, con cursos más cortos que la griseofulvina. Si el cuadro es típico, a menudo se trata sin pruebas.",
      "pearl": "Kerion: tratarlo pronto para evitar cicatriz y alopecia permanente.",
      "trap": "Usar una crema que combina antimicótico y corticoide: generalmente se deben evitar.",
      "cita": [
        {
          "donde": "Tratamiento",
          "texto": "Tinea corporis, tinea cruris, and tinea pedis generally respond to inexpensive topical antifungal agents, but oral antifungal agents may be indicated for patients with extensive disease, lack of response to topical treatment, immunocompromise, or hair follicle involvement (eg, tinea capitis)."
        },
        {
          "donde": "Recomendaciones clave (A)",
          "texto": "Terbinafine is preferred for the treatment of tinea capitis, with shorter treatment courses than griseofulvin."
        },
        {
          "donde": "Tiña de la cabeza: pruebas",
          "texto": "Tinea capitis is often treated empirically without diagnostic testing when the clinical presentation is typical."
        },
        {
          "donde": "Tiña de la cabeza",
          "texto": "Prompt treatment of kerion is critical to prevent scarring and permanent hair loss."
        },
        {
          "donde": "Tiña de la cabeza",
          "texto": "In the United States, tinea capitis is most common among Black children aged 3 to 9 years."
        },
        {
          "donde": "Recomendaciones clave (C)",
          "texto": "Combination antifungal-corticosteroid products, such as clotrimazole-betamethasone, generally should be avoided."
        }
      ],
      "verificado": "2026-11-15",
      "porOpcion": [
        "No: la tiña de la cabeza compromete el folículo y necesita antimicótico oral.",
        "No: las combinaciones de antimicótico y corticoide generalmente deben evitarse.",
        "Correcta: terbinafina oral, preferida en la tiña de la cabeza.",
        "No: la tiña de la cabeza necesita antimicótico oral; los tópicos no bastan."
      ]
    },
    {
      "id": "ped-c10",
      "tipo": "conducta",
      "topic": "Endocrinología · Hipotiroidismo subclínico",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Niña de 9 años, asintomática, con crecimiento normal. En un chequeo le pidieron pruebas tiroideas: <span class='hy'>TSH de 7,2 mU/L con T4 libre normal</span>. No tiene bocio. ¿Cuál es la conducta?",
      "options": [
        "Iniciar levotiroxina a dosis plena por superficie corporal",
        "Remitir a endocrinología pediátrica como prioritaria",
        "Pedir ecografía tiroidea y gammagrafía de inmediato",
        "Repetir TSH y T4 libre en 2 a 3 meses antes de tratar"
      ],
      "correct": 3,
      "whyCorrect": "Es un hipotiroidismo subclínico (TSH elevada con T4 libre normal). Se repite la medición en 2 a 3 meses para descartar fluctuaciones transitorias o errores de laboratorio. Hay consenso en tratar si la TSH supera 10 mU/L en una segunda medición; entre 4,5 y 10 se individualiza.",
      "pearl": "Hipotiroidismo subclínico: confirmar antes de tratar. TSH > 10 mU/L en dos mediciones → levotiroxina, más aún con anticuerpos antitiroideos positivos.",
      "trap": "Tratar con una sola TSH levemente alta: puede ser transitoria o un error de laboratorio.",
      "cita": [
        {
          "donde": "Patología tiroidea en niños y adolescentes: aspectos esenciales",
          "texto": "Se recomienda repetir la medición en 2 a 3 meses para descartar fluctuaciones transitorias o errores de laboratorio."
        },
        {
          "donde": "Patología tiroidea en niños y adolescentes: aspectos esenciales",
          "texto": "TSH mayor de 10 mU/L confirmado con una segunda medición, más aún en presencia de anticuerpos antitiroperoxidasa o antitiroglobulina."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: con una sola TSH levemente alta no se trata; se repite en 2 a 3 meses.",
        "No: primero se confirma repitiendo la medición en 2 a 3 meses.",
        "No: primero se confirma repitiendo TSH y T4 libre en 2 a 3 meses.",
        "Correcta: repetir TSH y T4 libre en 2 a 3 meses antes de tratar."
      ]
    },
    {
      "id": "ped-c11",
      "tipo": "conducta",
      "topic": "Maltrato infantil · Equimosis en el lactante",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Lactante de 3 meses llevado a urgencias porque «se golpeó con la baranda de la cuna». Al examen tiene una <span class='hy'>equimosis en el pabellón auricular izquierdo</span>, sin otras lesiones visibles. Está alerta y come bien. ¿Qué haces?",
      "options": [
        "Explicar a los padres medidas de seguridad en la cuna y dar de alta",
        "Pedir hemograma y tiempos de coagulación, y dar de alta si son normales",
        "Serie esquelética completa y activar la ruta de protección",
        "Observar en casa y control por consulta externa en 48 horas"
      ],
      "correct": 2,
      "whyCorrect": "Una sola equimosis en un menor de 4 meses, en cualquier lugar, debe generar sospecha inmediata de maltrato físico; además, la oreja es una zona TEN-4 FACESp. En menores de 2 años, la serie esquelética completa es el estudio de elección para buscar fracturas ocultas.",
      "pearl": "TEN-4 FACESp: torso, oreja, cuello; frenillo, ángulo mandibular, mejillas, párpados, subconjuntival; y cualquier equimosis en menores de 4 meses.",
      "trap": "Aceptar el mecanismo contado: un lactante de 3 meses no se moviliza lo suficiente para golpearse así.",
      "cita": [
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "La presencia de una sola equimosis en cualquiera de las áreas descritas en un niño menor de 4 años o en cualquier lugar en un menor de 4 meses debe generar sospecha inmediata de maltrato físico."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "La serie esquelética inicial es el estudio de elección en la evaluación del maltrato físico infantil, especialmente en niños menores de 2 años."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: una sola equimosis en un menor de 4 meses debe generar sospecha inmediata de maltrato.",
        "No: hay sospecha de maltrato físico; se busca con serie esquelética y se activa la ruta.",
        "Correcta: serie esquelética completa y activar la ruta de protección.",
        "No: una sola equimosis en un menor de 4 meses debe generar sospecha inmediata de maltrato."
      ]
    },
    {
      "id": "ped-c12",
      "tipo": "conducta",
      "topic": "Cuidado crítico · Choque séptico",
      "difficulty": "dificil",
      "src": "udea_ped26",
      "vignette": "Niño de 4 años con neumonía y choque séptico. Recibió <span class='hy'>40 mL/kg de cristaloides</span> en bolos de 10 mL/kg. Sigue con llenado capilar de 5 segundos, extremidades frías, pulsos débiles y oliguria. Tiene dos accesos periféricos; el catéter central se colocará en una hora. ¿Qué haces ahora?",
      "options": [
        "Iniciar adrenalina por la vía periférica, con monitorización estricta",
        "Un quinto bolo de 10 mL/kg y esperar el catéter central para vasoactivos",
        "Dopamina por vía periférica como primera línea",
        "Noradrenalina cuando esté el catéter central, por ser choque frío"
      ],
      "correct": 0,
      "whyCorrect": "Si después de 30 a 40 mL/kg persiste la hipoperfusión, se inicia soporte vasoactivo sin esperar un acceso central: puede darse por vía periférica o intraósea con monitorización estricta. En el choque frío se prefiere la adrenalina; la noradrenalina, en el caliente. La dopamina no se recomienda como primera línea.",
      "pearl": "Choque pediátrico: bolos de 10 mL/kg hasta 30 a 40 mL/kg. Frío → adrenalina; caliente → noradrenalina. La hipotensión es tardía: mira perfusión, estado mental y diuresis.",
      "trap": "Retrasar el vasoactivo por no tener catéter central, o seguir dando líquidos sin límite.",
      "cita": [
        {
          "donde": "Vasoactivos en pediatría",
          "texto": "Si después de una reanimación hídrica de 30-40 mL/ kg persiste la hipoperfusión o se evidencian datos de sobrecarga, se debe iniciar soporte vasoactivo de manera oportuna, sin esperar un acceso central."
        },
        {
          "donde": "Vasoactivos en pediatría",
          "texto": "La adrenalina se prefiere en choque frío, mientras que la noradrenalina se prefiere en choque caliente La dopamina no se recomienda como primera línea por mayor riesgo de arritmias y menor beneficio clínico"
        },
        {
          "donde": "Vasoactivos en pediatría",
          "texto": "no se debe demorar el inicio de estos medicamentos por ausencia de un acceso central, ya que se puede utilizar una vía periférica o intraósea, con monitorización estricta."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: hipoperfusión tras 40 mL/kg con choque frío: adrenalina por vía periférica.",
        "No: tras 30 a 40 mL/kg se inicia el vasoactivo, sin esperar el catéter central.",
        "No: la dopamina no se recomienda como primera línea.",
        "No: en el choque frío se prefiere la adrenalina, y no se espera el catéter central."
      ]
    },
    {
      "id": "ped-c13",
      "topic": "Genética · Síndrome de Down: crecimiento",
      "difficulty": "basica",
      "src": "udea_ped26",
      "vignette": "Niño de 2 años con síndrome de Down, activo y sin síntomas. En las curvas de la OMS su peso y talla están por <span class='hy'>debajo del percentil 3</span>; en las curvas específicas para síndrome de Down están en el percentil 40 y siguen su canal. ¿Cuál es la interpretación correcta?",
      "options": [
        "Falla de medro: hay que estudiar malabsorción",
        "Talla baja: hay que pedir hormona de crecimiento",
        "Desnutrición crónica: hay que aumentar las calorías",
        "Crecimiento adecuado según las curvas específicas"
      ],
      "correct": 3,
      "whyCorrect": "Los niños con síndrome de Down deben evaluarse con curvas específicas: usarlas es mandatorio para no diagnosticar por error falla de medro o enmascarar la obesidad. En su curva, este niño crece bien y sigue su canal.",
      "pearl": "Síndrome de Down: curvas específicas para el crecimiento y evaluación del desarrollo longitudinal, comparando al niño consigo mismo.",
      "trap": "Aplicar las curvas de la OMS y pedir estudios innecesarios por una «talla baja» esperada.",
      "cita": [
        {
          "donde": "Seguimiento integral del niño y la niña con síndrome de Down",
          "texto": "El uso de curvas de crecimiento específicas para SD es mandatorio para evitar diagnósticos erróneos de fallo de medro o enmascarar la obesidad."
        }
      ],
      "verificado": "2026-11-21",
      "tipo": "diagnostico",
      "porOpcion": [
        "No: en su curva específica crece bien; no hay falla de medro.",
        "No: en las curvas específicas para síndrome de Down su crecimiento es adecuado.",
        "No: en su curva específica sigue su canal; no hay desnutrición.",
        "Correcta: con las curvas específicas para síndrome de Down crece de forma adecuada."
      ]
    },
    {
      "id": "ped-c14",
      "tipo": "conducta",
      "topic": "Neurología · Síndrome de West",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Lactante de 6 meses con episodios de flexión brusca del tronco y los brazos, de menos de 2 segundos, <span class='hy'>en salvas al despertar</span>. Desde hace 3 semanas dejó de sostener la cabeza. El EEG muestra hipsarritmia. ¿Cuál es la conducta?",
      "options": [
        "Prednisolona o ACTH, o vigabatrina, en los primeros 7 días",
        "Carbamazepina y control por consulta externa en un mes",
        "Esperar la resonancia y los estudios genéticos antes de tratar",
        "Ácido valproico y control del EEG en 3 meses"
      ],
      "correct": 0,
      "whyCorrect": "Espasmos epilépticos más hipsarritmia más regresión del neurodesarrollo es el síndrome de West, una urgencia neurológica: el tratamiento debe iniciarse idealmente en los primeros 7 días, con prednisolona o ACTH y vigabatrina. El pronóstico depende de la etiología, pero no se espera a conocerla para tratar.",
      "pearl": "West: espasmos en salvas + hipsarritmia + regresión. Inicio usual entre 3 y 12 meses. Tratar en 7 días.",
      "trap": "Confundir los espasmos con cólicos o reflujo, o dar un bloqueador de canales de sodio.",
      "cita": [
        {
          "donde": "Epilepsia en pediatría: Aspectos claves para su abordaje y tratamiento",
          "texto": "Síndrome de West: triada de espasmos epilépticos+hipsarritmia en el EEG+ compromiso del neurodesarrollo."
        },
        {
          "donde": "Epilepsia en pediatría: Aspectos claves para su abordaje y tratamiento",
          "texto": "Urgencia neurológica: Inicio de tratamiento idealmente en los primeros 7 días. Prednisolona o ACTH y vigabatrina."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: síndrome de West: prednisolona o ACTH, o vigabatrina, en los primeros 7 días.",
        "No: el tratamiento del West es con prednisolona o ACTH y vigabatrina, en los primeros 7 días.",
        "No: no se espera a conocer la etiología para tratar.",
        "No: es una urgencia neurológica; se trata en los primeros 7 días con prednisolona o ACTH y vigabatrina."
      ]
    },
    {
      "id": "ped-c15",
      "tipo": "diagnostico",
      "topic": "Hematología · Anemia de células falciformes",
      "difficulty": "dificil",
      "src": "udea_ped26",
      "vignette": "Niño de 7 años con anemia de células falciformes, asintomático, en su control anual. La ecografía Doppler transcraneal muestra una <span class='hy'>velocidad de 195 cm/s en la arteria cerebral media</span>. Examen neurológico normal. ¿Qué sigue?",
      "options": [
        "Resonancia o angiorresonancia y repetir el Doppler en una semana",
        "Repetir el Doppler en un año, porque está asintomático y sin déficit",
        "Iniciar ácido acetilsalicílico y control en 3 meses",
        "Hidroxiurea y repetir el Doppler en 6 meses"
      ],
      "correct": 0,
      "whyCorrect": "Un Doppler transcraneal anormal (más de 180 cm/s en carótida interna o cerebral media) obliga a pedir resonancia o angiorresonancia preferente y a repetir el Doppler en una semana. Si se confirma, hematología evalúa el régimen hipertransfusional para prevenir el ictus.",
      "pearl": "Doppler transcraneal anual de los 2 a los 16 años. < 150 cm/s normal; 150 a 180 condicional (repetir en 3 meses); > 180 anormal.",
      "trap": "Tranquilizarse porque el niño está asintomático: el Doppler sirve justamente para prevenir el primer ictus.",
      "cita": [
        {
          "donde": "Enfermedad de células falciforme, más allá de la urgencia",
          "texto": "Se recomienda realizar la ecografía Doppler transcraneal (EcoDTC) anual a todos los pacientes desde los 2 hasta los 16 años"
        },
        {
          "donde": "Enfermedad de células falciforme, más allá de la urgencia",
          "texto": "Anormal: >180 cm/seg en alguna medición en carótida interna o cerebral media. Se debe solicitar RM/Angio RM preferente y repetir DTC en 1 semana."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "Correcta: Doppler mayor de 180 cm/s: resonancia preferente y repetir el Doppler en una semana.",
        "No: un Doppler anormal no espera un año; el Doppler sirve para prevenir el primer ictus.",
        "No: un Doppler anormal obliga a resonancia y a repetir el Doppler en una semana.",
        "No: con Doppler anormal se pide resonancia y se repite el Doppler en una semana."
      ]
    },
    {
      "id": "ped-c16",
      "tipo": "conducta",
      "topic": "Nutrición · Alimentación complementaria",
      "difficulty": "basica",
      "src": "udea_ped26",
      "vignette": "Lactante de 6 meses, sano, que va a iniciar la alimentación complementaria. La madre no quiere darle huevo porque al hijo de una amiga «le produjo un brote». <span class='hy'>No hay antecedentes de alergia</span> en la familia. ¿Qué le recomiendas?",
      "options": [
        "Esperar hasta el año para dar huevo, cuando el intestino ya madura",
        "Pedir pruebas de alergia antes de dar huevo",
        "Dar solo la yema desde los 6 meses y la clara después del año",
        "Incluir huevo cocido desde ya, al menos 2 veces por semana"
      ],
      "correct": 3,
      "whyCorrect": "La introducción temprana y regular de alérgenos es segura y promueve la tolerancia; no debe retrasarse. Huevo cocido, pescado y maní pueden darse desde que se inicia la alimentación complementaria, con exposición frecuente, al menos dos veces por semana.",
      "pearl": "Alérgenos: no retrasar. La exposición frecuente mantiene la tolerancia.",
      "trap": "Retrasar el huevo «por seguridad»: aumenta el riesgo de alergia en lugar de reducirlo.",
      "cita": [
        {
          "donde": "Fundamentos de la alimentación complementaria: estableciendo las bases para una vida saludable",
          "texto": "La introducción temprana y el consumo regular de alérgenos alimentarios se ha demostrado que es seguro y promueve el desarrollo de la tolerancia. La introducción de alimentos potencialmente alergénicos no debe retrasarse."
        },
        {
          "donde": "Fundamentos de la alimentación complementaria: estableciendo las bases para una vida saludable",
          "texto": "La exposición debe ser frecuente, al menos dos veces a la semana"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: la introducción de alérgenos no debe retrasarse.",
        "No: la introducción temprana de alérgenos es segura; no se retrasa.",
        "No: se incluye el huevo cocido completo desde ya, sin separar la clara de la yema.",
        "Correcta: huevo cocido desde el inicio de la alimentación complementaria, al menos 2 veces por semana."
      ]
    },
    {
      "id": "ped-c17",
      "tipo": "diagnostico",
      "topic": "Infecciones perinatales · Citomegalovirus congénito",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Recién nacido de 5 días con microcefalia, ictericia, hepatoesplenomegalia, petequias y trombocitopenia. La ecografía transfontanelar muestra <span class='hy'>calcificaciones periventriculares</span>. ¿Cómo confirmas el diagnóstico y cómo lo tratas?",
      "options": [
        "IgM para CMV a los 2 meses; sin tratamiento antiviral",
        "PCR para CMV en saliva; aciclovir intravenoso por 14 días",
        "PCR para CMV en orina antes de los 21 días; valganciclovir por 6 meses",
        "Serología materna para CMV y ganciclovir intravenoso solo si aparece hipoacusia"
      ],
      "correct": 2,
      "whyCorrect": "El diagnóstico de CMV congénito se hace con PCR antes de los 21 días de vida, para diferenciarlo de la infección postnatal; la PCR en orina es la prueba de elección. Un recién nacido sintomático o con compromiso del sistema nervioso central recibe valganciclovir oral o ganciclovir intravenoso por 6 meses, lo que reduce la progresión de la hipoacusia.",
      "pearl": "CMV congénito: microcefalia, calcificaciones periventriculares, hepatoesplenomegalia y trombocitopenia. La PCR en saliva sirve de tamizaje, pero se confirma en orina.",
      "trap": "Diagnosticar después de los 21 días: ya no se puede distinguir de una infección adquirida después del parto.",
      "cita": [
        {
          "donde": "Claves diagnósticas en infecciones perinatales: enfoque sindromático: SCORTCH",
          "texto": "El diagnóstico definitivo se realiza mediante PCR antes de los 21 días de vida, para diferenciar infección congénita de postnatal. La PCR en orina es la prueba de elección por su alta sensibilidad y especificidad"
        },
        {
          "donde": "Claves diagnósticas en infecciones perinatales: enfoque sindromático: SCORTCH",
          "texto": "El tratamiento antiviral se reserva para recién nacidos sintomáticos o con compromiso del sistema nervioso central, con valganciclovir oral o ganciclovir intravenoso durante seis meses"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: el diagnóstico se hace con PCR antes de los 21 días.",
        "No: el antiviral es valganciclovir o ganciclovir, y la PCR en saliva se confirma en orina.",
        "Correcta: PCR en orina antes de los 21 días y valganciclovir por 6 meses.",
        "No: el diagnóstico es con PCR en el recién nacido, y el sintomático se trata 6 meses."
      ]
    },
    {
      "id": "ped-c18",
      "topic": "Neonatología · Tamizaje neonatal ampliado",
      "difficulty": "basica",
      "src": "res117_26",
      "vignette": "Recién nacido a término, sano, que va a salir de alta a las <span class='hy'>20 horas de vida</span>. La madre pregunta cuándo deben tomarle la muestra de sangre del talón para el tamizaje neonatal ampliado. ¿Qué le respondes?",
      "options": [
        "Ahora mismo, antes de salir, para no perder la oportunidad",
        "De la sangre del cordón, que ya se tomó al nacer",
        "Entre las 48 y 72 horas de vida, cuando ya haya comido",
        "Al mes de vida, en el primer control"
      ],
      "correct": 2,
      "whyCorrect": "La muestra de talón del tamizaje endocrino metabólico se toma idealmente entre las 48 y 72 horas de vida, ya alimentado: una sola muestra en papel filtro para las 7 patologías. Si en un parto vaginal no se puede garantizar ese momento, se puede tomar desde las 24 horas con tres tomas completas de alimentación, registrando el motivo. A las 20 horas aún es muy pronto.",
      "pearl": "Resolución 117 de 2026: talón ideal a las 48–72 h; excepción desde las 24 h con 3 tomas completas; tiempo máximo, 5 días de vida (la fenilalanina acumulada daña el cerebro). La sangre de cordón se usa para la TSH (hipotiroidismo congénito).",
      "trap": "Tomar la muestra antes del alta temprana «por comodidad»: puede no detectar la enfermedad.",
      "cita": [
        {
          "donde": "Resolución 117 de 2026, Anexo Técnico · Toma de muestra",
          "texto": "La toma de la muestra de tamizaje neonatal endocrino metabólico básico debe realizarse mediante punción capilar de talón idealmente entre las 48 y 72 horas de vida (una muestra en papel filtro para procesar las pruebas de las 7 patologías)"
        },
        {
          "donde": "Resolución 117 de 2026, Anexo Técnico · Toma de muestra",
          "texto": "se podrá tomar la muestra de sangre de talón si se cumplen las siguientes condiciones: mínimo 24 horas del nacimiento y tres tomas completas de alimentación"
        }
      ],
      "verificado": "2026-11-23",
      "tipo": "datos",
      "porOpcion": [
        "No: a las 20 horas aún es muy pronto; puede no detectar la enfermedad.",
        "No: la muestra del tamizaje ampliado es de talón; la de cordón es para la TSH.",
        "Correcta: muestra de talón entre las 48 y 72 horas de vida, ya alimentado.",
        "No: el tiempo máximo es de 5 días de vida."
      ]
    },
    {
      "id": "ped-c19",
      "tipo": "conducta",
      "topic": "Cardiología · El atleta pediátrico",
      "difficulty": "basica",
      "src": "udea_ped26",
      "vignette": "Nadador de 12 años que entrena 10 horas por semana. En el club le encuentran <span class='hy'>frecuencia cardiaca en reposo de 59 lpm</span>. No tiene síntomas, el examen físico es normal y el ECG solo muestra bradicardia sinusal. ¿Cuál es la conducta?",
      "options": [
        "Suspender el deporte hasta tener un Holter de 24 horas",
        "Pedir ecocardiograma y prueba de esfuerzo antes de seguir",
        "Dar el aval: es una adaptación al entrenamiento",
        "Remitir a electrofisiología por enfermedad del nodo sinusal"
      ],
      "correct": 2,
      "whyCorrect": "La bradicardia sinusal es un hallazgo frecuente en atletas con alto volumen de entrenamiento. Con interrogatorio y examen físico normales y un ECG sin otras alteraciones, se da el aval para continuar. Impedir el deporte por este hallazgo es un error común.",
      "pearl": "Cambios esperados en el ECG del atleta: bradicardia sinusal, repolarización precoz, bloqueo AV de primer grado, bloqueo incompleto de rama derecha y voltaje de hipertrofia del VI.",
      "trap": "Restringir el deporte por una bradicardia aislada en un niño asintomático y entrenado.",
      "cita": [
        {
          "donde": "Tamizaje cardiovascular en el niño deportista",
          "texto": "Los cambios eléctricos inducidos por el ejercicio que se observan comúnmente en atletas pediátricos incluyen intervalos PR más largos y una mayor prevalencia de bradicardia sinusal, repolarización precoz, bloqueo auriculoventricular de primer grado, bloqueo incompleto de rama derecha y criterios de voltaje de hipertrofia del ventrículo izquierdo"
        },
        {
          "donde": "Tamizaje cardiovascular en el niño deportista",
          "texto": "este paciente tiene una bradicardia sinusal, el cual es uno de los hallazgos que normalmente se encuentran en atletas con alto volumen de entrenamiento"
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: la bradicardia sinusal es frecuente en atletas; no se suspende el deporte.",
        "No: con interrogatorio, examen y ECG normales se da el aval.",
        "Correcta: bradicardia sinusal por adaptación al entrenamiento: se da el aval.",
        "No: la bradicardia sinusal aislada es un hallazgo esperado en el atleta."
      ]
    },
    {
      "id": "ped-c20",
      "tipo": "diagnostico",
      "topic": "Neurología · Convulsión febril simple",
      "difficulty": "basica",
      "src": "udea_neuro26",
      "vignette": "Niña de 18 meses con fiebre de 39 °C por un resfriado. Tuvo una <span class='hy'>crisis tónico-clónica generalizada de 2 minutos</span>, única, y a los 30 minutos está alerta, juega y el examen neurológico es normal. ¿Qué estudios pides?",
      "options": [
        "Electroencefalograma y resonancia cerebral ambulatorios",
        "Punción lumbar de rutina por la edad",
        "Hemograma, electrolitos y glucemia de rutina",
        "Ninguno de rutina: observar y educar a la familia"
      ],
      "correct": 3,
      "whyCorrect": "Es una convulsión febril simple. Con buen estado general y recuperación completa no se indican de rutina análisis de sangre, neuroimagen ni electroencefalograma: no cambian el manejo ni predicen recurrencia o epilepsia. Se observa al menos 6 horas y se educa a la familia.",
      "pearl": "Convulsión febril simple: observar mínimo 6 horas (las complejas, hasta 24). Riesgo de meningitis cerca del 3 %, y del 9 % en las complejas.",
      "trap": "Pedir EEG o neuroimagen «para descartar epilepsia»: no la predicen y generan costos y ansiedad.",
      "cita": [
        {
          "donde": "Convulsiones febriles",
          "texto": "en un niño con convulsión febril simple, buen estado general y recuperación completa, no se indican de rutina análisis de sangre, neuroimagen ni electroencefalograma"
        },
        {
          "donde": "Convulsiones febriles",
          "texto": "Aunque el riesgo de meningitis bacteriana en una convulsión febril simple es bajo (aproximadamente 3%), este riesgo aumenta hasta cerca del 9% en las convulsiones febriles complejas."
        }
      ],
      "verificado": "2026-11-21",
      "porOpcion": [
        "No: en la convulsión febril simple con recuperación completa no se indican de rutina EEG ni neuroimagen: no predicen recurrencia ni epilepsia.",
        "No: la edad sola no la indica; con buen estado general, recuperación completa y examen normal, el riesgo de meningitis es bajo (cerca del 3 %).",
        "No: los análisis de sangre tampoco se indican de rutina en la convulsión febril simple.",
        "Correcta: convulsión febril simple: ningún estudio de rutina; observar al menos 6 horas y educar a la familia."
      ]
    },
    {
      "id": "ped-c21",
      "tipo": "diagnostico",
      "topic": "Neurología · Perímetro cefálico",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Lactante de 5 meses cuyo perímetro cefálico estaba en el percentil 25 y hoy está en el <span class='hy'>percentil 90</span>, con <span class='hy'>fontanela abombada</span>. El desarrollo va bien. ¿Qué haces?",
      "options": [
        "Tranquilizar: el percentil 90 es normal",
        "Medir el perímetro de los padres: si es grande, es macrocefalia familiar",
        "Repetir la medición en 1 mes y decidir si sigue creciendo",
        "Neuroimagen (ecografía transfontanelar o RM)"
      ],
      "correct": 3,
      "whyCorrect": "Lo alarmante es la trayectoria, no el valor aislado: cruzar dos o más líneas de percentil indica que se sobrepasaron los mecanismos de compensación del volumen intracraneal. Con fontanela abombada hay que estudiar con neuroimagen; la ecografía transfontanelar tamiza ventriculomegalia.",
      "pearl": "Un crecimiento estable, aunque sea en percentiles altos o bajos, suele ser tranquilizador; la microcefalia es un perímetro por debajo del percentil 3.",
      "trap": "Quedarse tranquilo porque el valor está dentro del rango normal.",
      "cita": [
        {
          "donde": "El perímetro cefálico en la práctica pediátrica",
          "texto": "Un perímetro cefálico que se desvía de la curva de crecimiento del paciente (p. ej., cruzar dos o más líneas de percentil) es a menudo el signo de alarma más significativo que una medición aislada en un percentil bajo o alto"
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: lo alarmante es la trayectoria: cruzó dos o más líneas de percentil.",
        "No: un cruce de percentiles con fontanela abombada no se atribuye a macrocefalia familiar sin descartar hidrocefalia.",
        "No: la fontanela abombada con cruce de percentiles exige neuroimagen sin esperar un mes.",
        "Correcta: neuroimagen por cruce de percentiles con fontanela abombada."
      ]
    },
    {
      "id": "ped-c22",
      "tipo": "conducta",
      "topic": "Dolor · Analgesia en dolor intenso",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Niño de 7 años con <span class='hy'>fractura desplazada de antebrazo</span>; en la escala numérica califica el dolor en <span class='hy'>9/10</span>. ¿Qué analgesia indicas?",
      "options": [
        "Codeína oral cada 6 horas",
        "Solo acetaminofén y esperar a yesar",
        "Tramadol oral como opioide de elección",
        "Acceso venoso y morfina titulada"
      ],
      "correct": 3,
      "whyCorrect": "En dolor moderado a intenso se canaliza una vena y se titulan opioides potentes: la morfina es la primera elección. Los beneficios de los opioides potentes superan a los «débiles»; la codeína tiene problemas de seguridad por su metabolismo variable y el tramadol tiene poca evidencia en niños.",
      "pearl": "La escala numérica sirve desde los 7 a 8 años; en menores o no verbales, la FLACC o las caras.",
      "trap": "Usar codeína por creerla más segura en niños.",
      "cita": [
        {
          "donde": "Manejo multimodal del dolor agudo en pediatría: De la teoría a la práctica",
          "texto": "La diferencia con la estrategia de tres peldaños radica en que hay estudios demuestran que los beneficios de los opioides potentes superan a los de potencia intermedia o “débiles”, como la codeína o tramadol (7)."
        },
        {
          "donde": "Manejo multimodal del dolor agudo en pediatría: De la teoría a la práctica",
          "texto": "La morfina es el opioide potente recomendado como primera elección en caso de dolor moderado a grave"
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: la codeína tiene problemas de seguridad por su metabolismo variable.",
        "No: con dolor de 9/10 se titulan opioides potentes.",
        "No: el tramadol tiene poca evidencia en niños; la primera elección es la morfina.",
        "Correcta: dolor intenso: acceso venoso y morfina titulada."
      ]
    },
    {
      "id": "ped-c23",
      "tipo": "diagnostico",
      "topic": "Trauma · Choque hipovolémico en niños",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Niño de 6 años tras atropello. <span class='hy'>FC 150, llenado capilar de 4 segundos, pulsos distales débiles</span>; PA 98/60 mmHg (normal para la edad). ¿Cómo lo interpretas?",
      "options": [
        "Choque compensado: la hipotensión es tardía",
        "Estable, porque la presión es normal",
        "Taquicardia solo por dolor y ansiedad",
        "Choque descompensado que ya requiere vasoactivos"
      ],
      "correct": 0,
      "whyCorrect": "En niños la taquicardia y la mala perfusión distal son signos tempranos de hipovolemia; la hipotensión y la oliguria son tardías. Esperar a la hipotensión es llegar tarde.",
      "pearl": "Ácido tranexámico en las primeras 3 horas: 15 mg/kg (máximo 1 g) y luego 2 mg/kg/h por 8 horas.",
      "trap": "Descartar el choque porque la presión es normal.",
      "cita": [
        {
          "donde": "Politrauma en pediatría un abordaje inicial más allá del reconocimiento",
          "texto": "En los niños la taquicardia y la disminución de la perfusión distal son signos tempranos de hipovolemia, otro signo sutil es la disminución progresiva de los pulsos periféricos, entre los signos tardíos se encuentra la hipotensión y la reducción del gasto urinario (Tabla 8)."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "Correcta: taquicardia y mala perfusión distal son signos tempranos; la hipotensión es tardía.",
        "No: la presión normal no descarta el choque; la hipotensión es un signo tardío.",
        "No: la taquicardia con mala perfusión y pulsos débiles son signos de hipovolemia.",
        "No: la presión es normal: es un choque compensado."
      ]
    },
    {
      "id": "ped-c24",
      "tipo": "datos",
      "topic": "Trauma · Ácido tranexámico en niños",
      "difficulty": "dificil",
      "src": "udea_ped26",
      "vignette": "Niña de 8 años, <span class='hy'>25 kg</span>, con trauma abdominal y hemorragia; lleva <span class='hy'>1 hora</span> del evento. ¿Qué dosis de ácido tranexámico?",
      "options": [
        "1 g fijo en bolo, igual que en los adultos",
        "Solo si ya pasaron más de 3 horas del trauma",
        "No se usa en menores de 12 años por riesgo de convulsiones",
        "375 mg y luego 50 mg/h por 8 horas"
      ],
      "correct": 3,
      "whyCorrect": "En las primeras 3 horas: 15 mg/kg (máximo 1 g) → 375 mg, y luego 2 mg/kg/h por 8 horas → 50 mg/h.",
      "pearl": "Glóbulos rojos 10 a 20 mL/kg; en hemorragia masiva, proporción 1:1:1 con plasma y plaquetas.",
      "trap": "Dar la dosis fija de adulto o usarlo después de 3 horas.",
      "cita": [
        {
          "donde": "Politrauma en pediatría un abordaje inicial más allá del reconocimiento",
          "texto": "Otra medida para prevenir la coagulopatía asociada a trauma es el uso de ácido tranexámico en las primeras 3 horas del trauma, a una dosis 15mg/kg (máx. 1 gr) y continuar con 2 mg/kg/h por 8 horas."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: en el niño la dosis es de 15 mg/kg (máximo 1 g).",
        "No: se usa en las primeras 3 horas del trauma.",
        "No: en el niño se usa a 15 mg/kg en las primeras 3 horas.",
        "Correcta: 15 mg/kg (375 mg) y luego 2 mg/kg/h (50 mg/h) por 8 horas."
      ]
    },
    {
      "id": "ped-c25",
      "tipo": "conducta",
      "topic": "Cuidado crítico · Delirium",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Niño de 4 años en UCI, día 5 de ventilación con midazolam, está <span class='hy'>agitado, desconectado y con sueño invertido</span>; la escala CAPD es positiva. ¿Cuál es la medida inicial?",
      "options": [
        "Tratar la causa y medidas no farmacológicas",
        "Aumentar el midazolam para sedarlo más profundamente",
        "Haloperidol IV de entrada a todos los niños con CAPD positiva",
        "Quetiapina como primera línea con eficacia probada en niños"
      ],
      "correct": 0,
      "whyCorrect": "Lo primero es tratar la causa (incluida la revisión de medicamentos como las benzodiacepinas) y aplicar medidas no farmacológicas: más del 80 % de los niños responden a ellas. Los antipsicóticos quedan para casos refractarios; su eficacia en niños no está establecida.",
      "pearl": "Las benzodiacepinas, los opioides, los anticolinérgicos y los corticoides favorecen el delirium.",
      "trap": "Subir la benzodiacepina, que perpetúa el delirium.",
      "cita": [
        {
          "donde": "Delirium en pediatría: Detección temprana y manejo eficaz",
          "texto": "La medida inicial para el manejo del delirium es tratar la etiología de este y la aplicación de medidas no farmacológicas."
        },
        {
          "donde": "Delirium en pediatría: Detección temprana y manejo eficaz",
          "texto": "Más del 80 % de los niños con delirium responden a las intervenciones no farmacológicas."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "Correcta: tratar la causa y medidas no farmacológicas; más del 80 % responde.",
        "No: subir la benzodiacepina perpetúa el delirium.",
        "No: los antipsicóticos quedan para casos refractarios.",
        "No: la eficacia de los antipsicóticos en niños no está establecida."
      ]
    },
    {
      "id": "ped-c26",
      "tipo": "conducta",
      "topic": "Hematología · Anemia ferropénica",
      "difficulty": "basica",
      "src": "udea_ped26",
      "vignette": "Niña de 2 años con palidez. Hb <span class='hy'>9,2 g/dL, VCM 68 fL, RDW aumentado</span>, reticulocitos bajos y <span class='hy'>ferritina 8 ng/mL</span>. Sin pérdidas de sangre. ¿Qué indicas?",
      "options": [
        "Hierro elemental oral 3 mg/kg/día y orientación nutricional",
        "Transfusión de glóbulos rojos a 10 mL/kg hoy mismo",
        "Electroforesis de hemoglobina para descartar talasemia antes de tratar",
        "Hierro IV de entrada para corregir más rápido el déficit"
      ],
      "correct": 0,
      "whyCorrect": "Es anemia microcítica hipocrómica por déficit de hierro (ferritina baja). Se trata con hierro elemental oral a 3 mg/kg/día y orientación nutricional, con control a los 3 meses.",
      "pearl": "Un RDW aumentado apoya la ferropenia: la anisocitosis es típica.",
      "trap": "Transfundir a una niña estable o pedir estudios de talasemia antes de tratar una ferropenia clara.",
      "cita": [
        {
          "donde": "Lectura sistemática del hemograma",
          "texto": "Con estos hallazgos se confirma anemia microcítica hipocrómica compatible con ferropenia. Se solicita ferritina sérica, que resulta disminuida (8 ng/mL), y se descartan pérdidas sanguíneas evidentes."
        },
        {
          "donde": "Lectura sistemática del hemograma",
          "texto": "La paciente inicia tratamiento con suplementación oral de hierro elemental a dosis de 3 mg/kg/día y orientación nutricional."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "Correcta: hierro elemental oral 3 mg/kg/día y orientación nutricional.",
        "No: es una niña estable con ferropenia; no se transfunde.",
        "No: la ferritina baja confirma la ferropenia; se trata.",
        "No: el tratamiento es hierro elemental oral."
      ]
    },
    {
      "id": "ped-c27",
      "tipo": "conducta",
      "topic": "Dermatología · Acné",
      "difficulty": "basica",
      "src": "udea_ped26",
      "vignette": "Adolescente de 15 años con <span class='hy'>acné inflamatorio moderado</span> en la cara. Otro médico le dejó <span class='hy'>clindamicina tópica sola</span> hace 4 meses. ¿Qué cambias?",
      "options": [
        "Nada: seguir con la clindamicina sola otros 6 meses",
        "Isotretinoína oral de inmediato, sin pasar por tópicos",
        "Agregar peróxido de benzoilo o un retinoide",
        "Cambiar a eritromicina tópica sola por resistencia"
      ],
      "correct": 2,
      "whyCorrect": "Los antibióticos tópicos solo se usan combinados con peróxido de benzoilo o un retinoide, para reducir la resistencia bacteriana. El peróxido no genera resistencia. Los retinoides son el pilar del mantenimiento.",
      "pearl": "La terapia sistémica es para acné moderado a severo, noduloquístico o resistente a los tópicos.",
      "trap": "Dejar un antibiótico tópico en monoterapia por meses.",
      "cita": [
        {
          "donde": "Acné en pediatría",
          "texto": "Antibióticos tópicos (clindamicina, eritromicina): indicados solo en combinación con peróxido de benzoilo o algún retinoide para reducir resistencia bacteriana."
        },
        {
          "donde": "Acné en pediatría",
          "texto": "Recomendación clave: evitar el uso prolongado de antibióticos tópicos en monoterapia, y mantener los retinoides como pilar de mantenimiento post-tratamiento activo."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: el antibiótico tópico no se deja en monoterapia por meses.",
        "No: la terapia sistémica es para el acné moderado a severo, noduloquístico o resistente a los tópicos.",
        "Correcta: el antibiótico tópico se combina con peróxido de benzoilo o un retinoide.",
        "No: el antibiótico tópico en monoterapia genera resistencia; se combina con peróxido o retinoide."
      ]
    },
    {
      "id": "ped-c28",
      "tipo": "conducta",
      "topic": "Neumología · Lesión pulmonar por vapeo",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Adolescente de 17 años que <span class='hy'>vapea cartuchos de THC</span>, con tos, dolor torácico, disnea, fiebre y vómito de una semana. Opacidades bilaterales y saturación de 89 %. Sin otra causa. ¿Qué es lo indispensable del manejo?",
      "options": [
        "Azitromicina por neumonía atípica, sin preguntar más",
        "Esperar el cultivo antes de cualquier medida",
        "Broncodilatador y alta ambulatoria",
        "Soporte, oxígeno y suspender ya el vapeo"
      ],
      "correct": 3,
      "whyCorrect": "Es una probable EVALI, ligada sobre todo al acetato de vitamina E de cartuchos de THC. El manejo es de soporte con oxígeno; en los graves, corticoides y ventilación. Suspender de inmediato el vapeo es indispensable.",
      "pearl": "Los síntomas son inespecíficos (respiratorios, fiebre y gastrointestinales), por eso hay que preguntar por el vapeo.",
      "trap": "No preguntar por el vapeo ante una neumonitis en un adolescente.",
      "cita": [
        {
          "donde": "Vapeadores en Pediatría: un fenómeno emergente",
          "texto": "El tratamiento para EVALI es principalmente de soporte, e incluye oxígeno suplementario y en los casos más graves, se ha recurrido al uso de corticosteroides sistémicos y soporte ventilatorio mecánico, además es indispensable, la suspensión inmediata del uso de vapeadores (14)."
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: hay que preguntar por el vapeo; es una probable EVALI.",
        "No: el manejo de soporte con oxígeno no espera el cultivo.",
        "No: tiene saturación de 89 %; requiere oxígeno y soporte.",
        "Correcta: soporte con oxígeno y suspender de inmediato el vapeo."
      ]
    },
    {
      "id": "ped-c29",
      "tipo": "conducta",
      "topic": "Cardiología · Falla cardíaca aguda",
      "difficulty": "dificil",
      "src": "udea_ped26",
      "vignette": "Niña de 5 años con miocarditis probable: <span class='hy'>crépitos bibasales, hepatomegalia e ingurgitación yugular</span>, pero extremidades tibias y buen llenado capilar. ¿Qué terapia requiere primero?",
      "options": [
        "Bolos de cristaloides de 20 mL/kg",
        "Dobutamina de entrada por ser miocarditis",
        "Diurético (furosemida)",
        "Antibiótico empírico por posible sepsis"
      ],
      "correct": 2,
      "whyCorrect": "Perfil «caliente y húmedo»: perfusión conservada con congestión. Requiere diurético. Los perfiles fríos tienen peor pronóstico y pueden necesitar inotrópicos.",
      "pearl": "Toma BNP o proBNP al ingreso para seguir la respuesta; la troponina, si sospechas miocarditis.",
      "trap": "Dar bolos de líquidos a un niño congestivo por confundirlo con sepsis.",
      "cita": [
        {
          "donde": "Del diagnóstico a la estabilización: enfoque inicial de falla cardíaca aguda en el paciente pediátrico",
          "texto": "Los pacientes “calientes y secos” pueden manejarse ambulatoriamente; los “calientes y húmedos” van a requerir terapia diurética"
        }
      ],
      "verificado": "2026-11-22",
      "porOpcion": [
        "No: está congestiva; los bolos de líquidos empeoran la congestión.",
        "No: está caliente y bien perfundida; los inotrópicos pueden necesitarse en los perfiles fríos.",
        "Correcta: perfil caliente y húmedo: diurético.",
        "No: el perfil caliente y húmedo es de congestión; requiere diurético."
      ]
    },
    {
      "id": "ped-c30",
      "tipo": "diagnostico",
      "topic": "Neonatología · Cardiopatía congénita: tamizaje con pulsooximetría",
      "difficulty": "dificil",
      "src": "res117_26",
      "vignette": "Recién nacido de 26 horas, sano, en Bogotá (2.600 m s. n. m.). Pulsooximetría: <span class='hy'>preductal 93 %, postductal 92 %</span>. ¿Cómo se interpreta el tamizaje de cardiopatía congénita compleja?",
      "options": [
        "Positivo: está por debajo de 95 %, el corte que fija la norma",
        "Repetir en una hora: la diferencia de 1 % es dudosa",
        "Negativo: sobre 92 % a esa altitud y diferencia menor de 4 %",
        "Positivo: requiere ecocardiograma antes del alta"
      ],
      "correct": 2,
      "whyCorrect": "Por encima de 1.500 m s. n. m. el punto de corte es 92 % (95 % por debajo). Con 92–93 % y una diferencia pre-postductal menor de 4 %, el tamizaje es negativo. Es positivo si la saturación es menor de 90 % en cualquier momento, o si la diferencia es de 4 % o más en la medición repetida.",
      "pearl": "Un tamizaje negativo no descarta del todo una cardiopatía congénita: si hay signos clínicos, se estudia igual.",
      "trap": "Usar el corte de 95 % del nivel del mar en una ciudad de altura.",
      "cita": [
        {
          "donde": "Resolución 117 de 2026, Anexo Técnico · Tamizaje de cardiopatía congénita compleja",
          "texto": "El niño o la niña presente una saturación mayor o igual al punto de corte según la altitud en la primera o en la segunda medición (95% por debajo de los 1.500 m.s.n.m. y 92% por encima de los 1.500 m.s.n.m.) y no tenga una diferencia de 4% o más entre la pulsooximetría pre y postductal en ninguna de las mediciones"
        },
        {
          "donde": "Resolución 117 de 2026, Anexo Técnico · Tamizaje de cardiopatía congénita compleja",
          "texto": "El resultado del tamizaje será positivo cuando: 1) El niño o la niña presente una saturación menor a 90% en cualquier momento del tamizaje y a cualquier altitud, y 2) Cuando presente una diferencia de 4% o más entre la pulsooximetría pre y postductal (independiente de cuál sea la mayor) en la medición repetida y a cualquier altitud."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: por encima de 1.500 m s. n. m. el corte es de 92 %.",
        "No: la diferencia es de 1 %; el tamizaje es positivo con diferencia de 4 % o más.",
        "Correcta: 92 % o más a esa altitud con diferencia menor de 4 %: negativo.",
        "No: el tamizaje es negativo a esa altitud."
      ]
    },
    {
      "id": "ped-c141",
      "tipo": "diagnostico",
      "topic": "Neonatología · Cardiopatías congénitas: cianóticas vs. acianóticas",
      "difficulty": "residencia",
      "src": "cto_cardio_cong",
      "vignette": "Recién nacido con cianosis generalizada desde las primeras horas de vida. <span class='hy'>La cianosis no mejora con oxígeno suplementario al 100 %</span> y no hay un soplo significativo al examen. ¿Cuál es el mecanismo fisiopatológico que mejor explica esta cianosis?",
      "options": [
        "Hiperaflujo pulmonar por cortocircuito de izquierda a derecha, sin ningún paso de sangre desoxigenada a la circulación sistémica en este momento",
        "Hipertensión pulmonar aguda reactiva al frío ambiental, sin ningún cortocircuito intracardíaco",
        "Cortocircuito de derecha a izquierda, con paso de sangre venosa desoxigenada a la circulación sistémica sin atravesar el lecho capilar pulmonar",
        "Vasoconstricción pulmonar periférica aislada, sin ningún cortocircuito intracardíaco"
      ],
      "correct": 2,
      "whyCorrect": "La cianosis de las cardiopatías congénitas se debe al paso de sangre venosa desoxigenada a la circulación sistémica sin atravesar el lecho capilar pulmonar, es decir, a un cortocircuito de derecha a izquierda; por este mecanismo, a diferencia de la cianosis de causa respiratoria, no responde a la oxigenoterapia.",
      "pearl": "Cianótica = cortocircuito D-I (no responde a oxígeno al 100 %). Acianótica = cortocircuito I-D, con hiperaflujo o plétora pulmonar, sin cianosis (salvo evolución tardía a fisiología de Eisenmenger).",
      "trap": "Atribuir la cianosis que no mejora con oxígeno a una causa pulmonar aislada, sin considerar un cortocircuito cardíaco de derecha a izquierda.",
      "cita": [
        {
          "donde": "Manual CTO, Cardiopatías congénitas (cap. 8)",
          "texto": "La cianosis (coloración azulada de la piel y las mucosas) es secundaria a una hipoxemia mantenida de la sangre arterial que llega a los tejidos. En las cardiopatías congénitas se debe al paso de sangre venosa desoxigenada a la circulación sistémica sin atravesar por el lecho capilar pulmonar, es decir, a un cortocircuito de derecha a izquierda (D-I), por lo que no responde a oxigenoterapia"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el cortocircuito de izquierda a derecha produce hiperaflujo pulmonar, no cianosis, salvo que evolucione tardíamente a fisiología de Eisenmenger.",
        "No: no existe tal entidad como causa de cianosis neonatal persistente que no mejora con oxígeno; hay que buscar un cortocircuito cardíaco.",
        "Correcta: el cortocircuito de derecha a izquierda hace que sangre desoxigenada llegue a la circulación sistémica sin pasar por el pulmón, por lo que la cianosis no responde a oxígeno.",
        "No: una vasoconstricción pulmonar aislada no explica una cianosis que no responde a oxígeno al 100 % sin otro hallazgo respiratorio."
      ]
    },
    {
      "id": "ped-c142",
      "tipo": "conducta",
      "topic": "Neonatología · Cardiopatías congénitas ductus-dependientes",
      "difficulty": "residencia",
      "src": "cto_cardio_cong",
      "vignette": "Recién nacido de 2 días, previamente rosado, que presenta <span class='hy'>cianosis intensa de inicio súbito</span> coincidiendo con el cierre progresivo del conducto arterioso. El ecocardiograma muestra d-transposición de grandes arterias. ¿Cuál es la conducta inicial más apropiada mientras se define el manejo quirúrgico definitivo?",
      "options": [
        "Suspender todo soporte farmacológico y esperar el cierre completo del conducto arterioso",
        "Iniciar diuréticos de asa para disminuir la precarga del ventrículo derecho",
        "Iniciar un betabloqueador para disminuir la frecuencia cardíaca y el consumo de oxígeno",
        "Iniciar prostaglandina E1 para mantener el conducto arterioso permeable"
      ],
      "correct": 3,
      "whyCorrect": "En la transposición de grandes arterias existen dos circulaciones en paralelo que requieren comunicación entre ambas (foramen oval, CIA, ductus o CIV) para que haya mezcla de sangre oxigenada y venosa. La cianosis aumenta al cerrarse el foramen oval y el ductus, por lo que se emplea prostaglandina E1 para mantenerlo permeable mientras se define la corrección definitiva.",
      "pearl": "Lesiones ductus-dependientes clásicas: d-transposición de grandes arterias, coartación aórtica preductal, atresia tricúspide y síndrome de ventrículo izquierdo hipoplásico. Todas requieren prostaglandina E1 para mantener el ductus permeable.",
      "trap": "Dejar que el conducto arterioso se cierre espontáneamente en una cardiopatía ductus-dependiente, lo que agrava la cianosis o el compromiso hemodinámico.",
      "cita": [
        {
          "donde": "Manual CTO, Cardiopatías congénitas (cap. 8)",
          "texto": "Este proceso provoca la existencia de dos circulaciones en paralelo, por lo que es necesaria la existencia de comunicación entre ambas (foramen oval permeable, CIA, DAP y/o CIV) con mezcla de sangre oxigenada y venosa para que sea posible la supervivencia tras el parto. Estos neonatos presentan cianosis intensa desde el nacimiento, que aumenta al cerrarse el foramen oval y el ductus (para conseguir que permanezca permeable se emplea prostaglandina E1)."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: suspender el soporte y permitir el cierre del conducto empeora la cianosis en una cardiopatía ductus-dependiente.",
        "No: el objetivo inmediato es mantener el ductus permeable, no disminuir la precarga con diuréticos.",
        "No: un betabloqueador no mantiene permeable el conducto arterioso ni corrige la mezcla de sangre insuficiente.",
        "Correcta: la prostaglandina E1 mantiene permeable el conducto arterioso mientras se define la corrección quirúrgica definitiva."
      ]
    },
    {
      "id": "ped-c143",
      "tipo": "diagnostico",
      "topic": "Neonatología · Prostaglandina E1: efecto adverso a vigilar",
      "difficulty": "residencia",
      "src": "gordon_pge1_24",
      "vignette": "Recién nacido con cardiopatía congénita ductus-dependiente que recibe infusión de prostaglandina E1 (alprostadil) para mantener el conducto arterioso permeable. <span class='hy'>A las pocas horas presenta episodios de cese de la respiración con desaturación</span>. ¿Cuál es la explicación más probable?",
      "options": [
        "Progresión natural de la cardiopatía congénita, sin relación con el medicamento administrado",
        "Sobrecarga de volumen por la infusión del medicamento, independiente de su efecto farmacológico conocido",
        "Una infección respiratoria intercurrente no relacionada con la infusión de prostaglandina E1",
        "Apnea asociada a la infusión de prostaglandina E1, un efecto adverso reconocido de este medicamento"
      ],
      "correct": 3,
      "whyCorrect": "La apnea es uno de los efectos adversos reconocidos de las dosis estándar de alprostadil (prostaglandina E1), junto con rubicundez, bradicardia, hipotensión, taquicardia, edema, fiebre y convulsiones, entre otros; su frecuencia tiende a aumentar con dosis más altas del medicamento.",
      "pearl": "Prostaglandina E1 (alprostadil): mantiene permeable el ductus en cardiopatías ductus-dependientes; vigilar apnea, fiebre e hipotensión como efectos adversos frecuentes, con mayor riesgo a dosis más altas.",
      "trap": "Atribuir la apnea solo a la cardiopatía de base o a una infección, sin considerar que es un efecto adverso reconocido de la prostaglandina E1 que exige vigilancia respiratoria.",
      "cita": [
        {
          "donde": "Effectiveness of Alprostadil for Ductal Patency (Gordon CM, Tan JT, Carr RR)",
          "texto": "Standard doses of alprostadil have been associated with flushing, bradycardia, hypotension, tachycardia, edema, cardiac arrest, pyrexia, seizures, apnea, diarrhea, intravascular coagulation, and hypokalemia."
        },
        {
          "donde": "Effectiveness of Alprostadil for Ductal Patency (Gordon CM, Tan JT, Carr RR)",
          "texto": "Adverse drug events were common, and apnea and pyrexia occurred more frequently as doses increased"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la cardiopatía de base no explica por sí sola episodios de apnea que coinciden con el inicio de la infusión de un medicamento con ese efecto adverso reconocido.",
        "No: la apnea asociada a la prostaglandina E1 no se describe como un efecto de sobrecarga de volumen, sino como un efecto adverso reconocido del medicamento.",
        "No: no hay datos de infección en este caso; la apnea que acompaña el inicio de la infusión de prostaglandina E1 es, ante todo, un efecto adverso conocido del medicamento.",
        "Correcta: la apnea es un efecto adverso reconocido de las dosis estándar de prostaglandina E1, y su frecuencia aumenta con dosis más altas."
      ]
    },
    {
      "id": "ped-c144",
      "tipo": "datos",
      "topic": "Gastroenterología · EDA: rehidratación IV según edad (Plan C)",
      "difficulty": "residencia",
      "src": "who_bolsillo22",
      "vignette": "Lactante de 7 meses con deshidratación grave por enfermedad diarreica aguda, sin signos de choque, requiere hidratación intravenosa rápida (Plan C). <span class='hy'>Tiene 7 meses de edad</span>. ¿En cuántas horas se completa este esquema de rehidratación IV rápida?",
      "options": [
        "En 3 horas, igual que en los niños mayores",
        "En 12 horas, de forma estándar",
        "En 6 horas, por ser menor de 1 año",
        "En 24 horas, de forma estándar"
      ],
      "correct": 2,
      "whyCorrect": "En el Plan C se administran 100 mL/kg de lactato de Ringer (o solución salina): en los menores de 12 meses, 30 mL/kg en 1 hora y 70 mL/kg en 5 horas, para un total de 6 horas. Desde los 12 meses el total es de 3 horas.",
      "pearl": "Plan C: menores de 12 meses, 6 horas; de 12 meses a 5 años, 3 horas.",
      "trap": "Aplicar a un lactante el esquema de 3 horas reservado para niños mayores, o usar esquemas de 12-24 horas en lugar del esquema rápido recomendado.",
      "cita": [
        {
          "donde": "OMS Europa, Pocket book of primary health care for children, 2022, Chart 1C",
          "texto": "Give 100 ml/kg Ringer’s lactate solution (or, if not available, normal saline), divided as follows"
        },
        {
          "donde": "OMS Europa, Pocket book of primary health care for children, 2022, Chart 1C",
          "texto": "Reassess an infant after 6 h and a child after 3 h."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: el esquema de 3 horas es para niños mayores de 1 año, no para lactantes.",
        "No: 12 horas no corresponde al esquema de rehidratación rápida indicado para Plan C.",
        "Correcta: en lactantes menores de 1 año, la rehidratación IV rápida (Plan C) se completa en 6 horas.",
        "No: 24 horas corresponde a un esquema estándar/lento, no al esquema rápido recomendado para Plan C."
      ]
    },
      {
        "id": "ped-c145",
        "tipo": "diagnostico",
        "topic": "Gastroenterología · EDA: laboratorios de rutina",
        "difficulty": "residencia",
        "src": "jordan_age22",
        "vignette": "Niño de 3 años, previamente sano, con diarrea acuosa de 24 horas, alerta, sin signos de deshidratación y tolerando la vía oral. Los padres piden exámenes de sangre y de materia fecal «para estar seguros». <span class='hy'>Cuadro corto, sin gravedad ni factores de riesgo</span>. ¿Cuál de estos datos, si apareciera, justificaría pedir estudios?",
        "options": [
          "Que la diarrea complete 8 días de evolución",
          "Que la diarrea complete 4 días de evolución",
          "Que haya vomitado durante el primer día",
          "Que tenga completa la vacuna contra rotavirus"
        ],
        "correct": 0,
        "whyCorrect": "La mayoría de los niños con gastroenteritis aguda no necesita estudios. Las excepciones incluyen síntomas por más de 7 días, un cuadro muy grave como la sepsis, viaje a zonas de alto riesgo o brotes y enfermedades crónicas de base; además se consideran en menores de 6 meses.",
        "pearl": "Gastroenteritis aguda: estudios si dura más de 7 días, hay gravedad extrema, viaje o brote, enfermedad crónica de base o edad de 6 meses o menos.",
        "trap": "Pedir exámenes para tranquilizar a la familia en un cuadro corto y sin gravedad.",
        "cita": [
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Diagnostic Workup",
            "texto": "symptoms persisting for more than 7 days, extremely severe clinical presentation (e.g., sepsis), travel to high-risk areas or during disease outbreaks"
          },
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Diagnostic Workup",
            "texto": "Diagnostic investigations should therefore be strongly considered in children aged 6 months or younger"
          }
        ],
        "verificado": "2026-12-24",
        "porOpcion": [
          "Correcta: los síntomas por más de 7 días son una de las excepciones que justifican estudios.",
          "No: 4 días no alcanza el plazo de más de 7 días.",
          "No: el vómito inicial no figura entre las excepciones.",
          "No: la vacunación contra rotavirus no es una indicación de estudios."
        ]
      },
      {
        "id": "ped-c146",
        "tipo": "conducta",
        "topic": "Gastroenterología · EDA: antibióticos empíricos y riesgo de SUH",
        "difficulty": "residencia",
        "src": "who_bolsillo22",
        "vignette": "Niño de 4 años con diarrea acuosa de 2 días, alerta y sin sangre en las heces ni datos de sepsis. El padre pide «un antibiótico para cortarla rápido». <span class='hy'>Diarrea acuosa, sin disentería ni sepsis</span>. ¿Cuál es la conducta respecto al antibiótico?",
        "options": [
          "No dar antibiótico y manejar con hidratación y alimentación",
          "Dar azitromicina por 3 días, por la posibilidad de una causa bacteriana",
          "Dar metronidazol, por la posibilidad de una causa parasitaria del cuadro",
          "Dar antibiótico solo si el cuadro cumple 72 horas sin mejorar en casa"
        ],
        "correct": 0,
        "whyCorrect": "La diarrea acuosa no se trata con antibiótico. Lo esencial es la rehidratación y mantener la alimentación; el antibiótico empírico se reserva para situaciones específicas, como sospecha bacteriana en lactantes muy pequeños, enfermedad de base o signos de sepsis.",
        "pearl": "Diarrea acuosa: sin antibiótico. Con sangre o con signos de sepsis, la conducta cambia.",
        "trap": "Recetar un antibiótico para acortar una diarrea acuosa sin ninguna señal de alarma.",
        "cita": [
          {
            "donde": "OMS Europa, Pocket book of primary health care for children, 2022, p. 271",
            "texto": "DO NOT give antibiotics to children with watery diarrhoea."
          },
          {
            "donde": "OMS Europa, Pocket book of primary health care for children, 2022, p. 271",
            "texto": "Rehydration therapy and counselling for continued feeding are essential"
          },
          {
            "donde": "Consenso SEIP/AEPap/SEPEAP/SEGHNP/SEUP, An Pediatr 2025 (resumen)",
            "texto": "empirical antibiotherapy should not be initiated for management of AGE except in specific situations: infants aged less than 3-6 months with suspected bacterial AGE, patients with underlying disease, signs of sepsis"
          }
        ],
        "verificado": "2026-12-24",
        "porOpcion": [
          "Correcta: en la diarrea acuosa no se dan antibióticos.",
          "No: la posibilidad de una bacteria no basta para dar antibiótico empírico.",
          "No: no hay datos de parásitos que justifiquen metronidazol.",
          "No: el número de horas no convierte una diarrea acuosa en indicación de antibiótico."
        ]
      },
      {
        "id": "ped-c147",
        "tipo": "conducta",
        "topic": "Gastroenterología · EDA: antibiótico en Salmonella no tifoidea",
        "difficulty": "residencia",
        "src": "jordan_age22",
        "vignette": "Niño de 2 años, previamente sano e inmunocompetente, con gastroenteritis por Salmonella no tifoidea confirmada por coprocultivo. Está afebril y en buen estado general. <span class='hy'>Tiene 2 años, es inmunocompetente y está en buen estado general</span>. ¿Cuál es la conducta respecto al antibiótico?",
        "options": [
          "Dar antibiótico de rutina a todo niño con Salmonella no tifoidea aislada en coprocultivo",
          "Dar antibiótico solo si la diarrea lleva menos de 24 horas de evolución",
          "No dar antibiótico de rutina; reservarlo para menores de 3 meses o niños inmunocomprometidos",
          "Dar antibiótico únicamente si el niño presenta fiebre, sin importar la edad o el estado inmune"
        ],
        "correct": 2,
        "whyCorrect": "En la infección por Salmonella no tifoidea el antibiótico se indica solo en niños de alto riesgo, como los menores de 3 meses o quienes tienen una enfermedad crónica o grave de base, para reducir bacteriemia y focos fuera del intestino. Este niño de 2 años, sano, no lo necesita.",
        "pearl": "Salmonella no tifoidea: antibiótico solo en alto riesgo (menor de 3 meses, enfermedad de base o inmunocompromiso) o con infección sistémica.",
        "trap": "Tratar con antibiótico solo por tener un coprocultivo positivo para Salmonella, sin considerar la edad ni el estado inmune del paciente.",
        "cita": [
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Table 2",
            "texto": "Antibiotic therapy is indicated only in high-risk children to reduce the risk of bacteraemia and extraintestinal focal infections"
          },
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Table 3",
            "texto": "Age below 3 months (ii) Chronic/serious underlying conditions"
          },
          {
            "donde": "Consenso SEIP/AEPap/SEPEAP/SEGHNP/SEUP, An Pediatr 2025 (resumen)",
            "texto": "targeted antibiotherapy is restricted to patients at risk of systemic infection or with prolonged diarrhea"
          }
        ],
        "verificado": "2026-12-24",
        "porOpcion": [
          "No: el antibiótico no se da de rutina a todo niño con Salmonella no tifoidea aislada.",
          "No: la indicación no depende del tiempo de evolución de la diarrea.",
          "Correcta: en Salmonella no tifoidea, el antibiótico se reserva para menores de 3 meses o niños inmunocomprometidos.",
          "No: la fiebre aislada no es el criterio que define la indicación de antibiótico en este escenario."
        ]
      },
      {
        "id": "ped-c148",
        "tipo": "conducta",
        "topic": "Gastroenterología · EDA: loperamida en menores de 2 años",
        "difficulty": "residencia",
        "src": "jordan_age22",
        "vignette": "Lactante de 14 meses con diarrea aguda. Un familiar solicita loperamida «para cortar la diarrea». <span class='hy'>Tiene 14 meses de edad</span>. ¿Qué le responde?",
        "options": [
          "No usarla: los antimotílicos no se recomiendan y pueden causar daño grave",
          "Usarla en dosis baja si las heces no tienen sangre y no hay fiebre asociada",
          "Usarla por máximo 48 horas, junto con las sales de rehidratación oral",
          "Usarla solo si hubo más de seis deposiciones en las últimas 24 horas"
        ],
        "correct": 0,
        "whyCorrect": "La loperamida no está aprobada en niños de 12 años o menos y los inhibidores de la motilidad no se recomiendan en la gastroenteritis aguda: los antidiarreicos no previenen la deshidratación y algunos tienen efectos adversos peligrosos y a veces mortales.",
        "pearl": "En la diarrea aguda del niño no se usan antidiarreicos: el tratamiento es la hidratación.",
        "trap": "Aceptar una dosis baja o por pocos días como si eso la volviera segura.",
        "cita": [
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Motility Inhibitors",
            "texto": "Loperamide is not approved for use in children aged 12 years or below."
          },
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Motility Inhibitors",
            "texto": "motility inhibitors are not recommended for active AGE treatment"
          },
          {
            "donde": "OMS Europa, Pocket book of primary health care for children, 2022, p. 271",
            "texto": "they do not prevent dehydration or improve nutritional status, and some have dangerous and occasionally fatal side-effects."
          }
        ],
        "verificado": "2026-12-24",
        "porOpcion": [
          "Correcta: los antimotílicos no se recomiendan y algunos antidiarreicos causan daño grave.",
          "No: la dosis baja no la autoriza; no está aprobada a esta edad.",
          "No: limitar los días no cambia que no esté recomendada.",
          "No: el número de deposiciones no es una indicación."
        ]
      },
      {
        "id": "ped-c149",
        "tipo": "conducta",
        "topic": "Gastroenterología · EDA: fórmula sin lactosa no rutinaria",
        "difficulty": "residencia",
        "src": "jordan_age22",
        "vignette": "Lactante de 8 meses con diarrea aguda viral de 3 días, sin deshidratación, alimentado con fórmula láctea habitual. La madre pregunta si debe cambiar a fórmula sin lactosa «para que mejore más rápido». <span class='hy'>La diarrea lleva 3 días, sin criterios de persistencia</span>. ¿Cuál es la indicación respecto a la alimentación láctea?",
        "options": [
          "Mantener la fórmula habitual; la fórmula sin lactosa no es de rutina en la diarrea aguda",
          "Cambiar de rutina a fórmula sin lactosa en todo lactante con diarrea aguda viral",
          "Diluir la fórmula habitual a la mitad mientras persista la diarrea del lactante",
          "Suspender toda alimentación láctea y ofrecer únicamente líquidos claros al lactante"
        ],
        "correct": 0,
        "whyCorrect": "En general no se recomienda pasar a una dieta sin lactosa en la gastroenteritis aguda; se reserva para la diarrea persistente y para lactantes de fórmula hospitalizados. Tampoco se debe diluir la fórmula. Se mantiene la alimentación habitual.",
        "pearl": "Diarrea aguda: no cambiar de rutina a fórmula sin lactosa ni diluir la leche.",
        "trap": "Cambiar a fórmula sin lactosa o diluir la leche «para ayudar».",
        "cita": [
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Nutritional Management",
            "texto": "Switching to a lactose-free diet is generally not recommended"
          },
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Nutritional Management",
            "texto": "lactose-free diets should be reserved for persistent AGE and hospitalised formula-fed children."
          },
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Nutritional Management",
            "texto": "should be warned against the use of traditional home remedies such as liquids with high sugar content (i.e., juices), diluted formulas, and carbonated drinks."
          }
        ],
        "verificado": "2026-12-24",
        "porOpcion": [
          "Correcta: se mantiene la fórmula habitual; la dieta sin lactosa no es de rutina.",
          "No: en general no se recomienda pasar a fórmula sin lactosa en la diarrea aguda.",
          "No: las fórmulas diluidas se deben evitar.",
          "No: no se recomienda suspender la alimentación."
        ]
      },
    {
      "id": "ped-c150",
      "tipo": "datos",
      "topic": "Gastroenterología · EDA: ondansetrón oral, dosis por peso",
      "difficulty": "residencia",
      "src": "who_bolsillo22",
      "vignette": "Lactante de 11 meses y 10 kg con vómito persistente por enfermedad diarreica aguda que impide completar la rehidratación oral. Se decide dar una dosis única de ondansetrón. <span class='hy'>Pesa 10 kg</span>. ¿Qué dosis corresponde?",
      "options": [
        "0,5 mg",
        "1,5 mg",
        "4 mg",
        "8 mg"
      ],
      "correct": 1,
      "whyCorrect": "En mayores de 6 meses con vómito persistente que interrumpe la rehidratación oral se puede dar una dosis única de ondansetrón de 0,15 mg/kg, oral o IV. Para 10 kg son 1,5 mg.",
      "pearl": "Ondansetrón en gastroenteritis: mayor de 6 meses, 0,15 mg/kg en dosis única. Cuidado con el QT y los trastornos electrolíticos graves.",
      "trap": "Dar una dosis fija alta sin calcularla por peso.",
      "cita": [
        {
          "donde": "OMS Europa, Pocket book of primary health care for children, 2022, p. 282",
          "texto": "In children > 6 months with persistent vomiting that disrupts the oral rehydration plan and feeding, consider giving a single dose oral or IV ondansetron 0.15 mg/kg."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: 0,5 mg es menor que 0,15 mg/kg.",
        "Correcta: 0,15 mg/kg en 10 kg son 1,5 mg.",
        "No: 4 mg supera la dosis calculada por peso.",
        "No: 8 mg supera la dosis calculada por peso."
      ]
    },
      {
        "id": "ped-c151",
        "tipo": "conducta",
        "topic": "Gastroenterología · EDA: diarrea sanguinolenta afebril y riesgo de SUH (STEC)",
        "difficulty": "residencia",
        "src": "jordan_age22",
        "vignette": "Niño de 5 años con diarrea sanguinolenta afebril de 2 días de evolución, tras consumir carne de hamburguesa poco cocida en una reunión familiar. Está hemodinámicamente estable. <span class='hy'>Afebril, con antecedente de ingesta de carne poco cocida</span>. ¿Cuál es la conducta respecto a antibióticos y antidiarreicos mientras se confirma la etiología?",
        "options": [
          "Iniciar antibiótico empírico de amplio espectro de inmediato, sin esperar cultivos",
          "Dar loperamida para control sintomático mientras se esperan los cultivos",
          "Evitar antibióticos y antimotílicos; vigilar la función renal y la hidratación",
          "Indicar un antiparasitario empírico dirigido a Entamoeba histolytica de entrada"
        ],
        "correct": 2,
        "whyCorrect": "Diarrea con sangre sin fiebre tras carne poco cocida obliga a sospechar E. coli productora de toxina Shiga. En ese caso no se recomienda antibiótico, se evitan de forma especial los antimotílicos y se vigila la aparición de compromiso renal. La OMS sí recomienda antibiótico en la diarrea con sangre en general, pensando en la disentería por Shigella: la sospecha de este germen es lo que cambia la conducta.",
        "pearl": "Diarrea con sangre, afebril y con carne mal cocida: sospechar E. coli productora de toxina Shiga; sin antibiótico ni antimotílicos y vigilar el riñón.",
        "trap": "Tratar toda diarrea con sangre como disentería por Shigella.",
        "cita": [
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Table 2",
            "texto": "Shiga toxin-producing Escherichia coli Antibiotic therapy is not recommended"
          },
          {
            "donde": "Consenso de la Sociedad Jordana de Pediatría, 2022, Motility Inhibitors",
            "texto": "Loperamide should be especially avoided for serious cases of AGE (i.e., associated with infection and/or bloody diarrhoea)"
          },
          {
            "donde": "Liu Y et al., Toxins 2022",
            "texto": "fecal stx screening and hemoglobinuria monitoring in patients with bloody diarrhea can be used for the early detection of renal complications"
          }
        ],
        "verificado": "2026-12-24",
        "porOpcion": [
          "No: ante la sospecha de este germen no se recomienda antibiótico.",
          "No: los antimotílicos se evitan sobre todo en la diarrea con sangre.",
          "Correcta: sin antibióticos ni antimotílicos, con vigilancia de la función renal y la hidratación.",
          "No: el antecedente orienta a E. coli productora de toxina Shiga, no a amebiasis."
        ]
      },
      {
        "id": "ped-c152",
        "tipo": "conducta",
        "topic": "Nefrología pediátrica · Hiponatremia sintomática grave: corrección inicial",
        "difficulty": "residencia",
        "src": "crit_hypona91",
        "vignette": "Niña de 3 años con enfermedad diarreica aguda que presenta una convulsión secundaria a hiponatremia grave (sodio sérico de 119 mEq/L). <span class='hy'>Presenta convulsión activa por hiponatremia</span>. ¿Cuál es el manejo inicial de la natremia?",
        "options": [
          "Bolo de solución salina hipertónica al 3%, 4 a 6 mL/kg IV",
          "Restricción hídrica estricta, sin aporte adicional de sodio",
          "Solución salina al 0,9% solo a dosis de mantenimiento, sin bolo",
          "Corrección completa hasta sodio normal durante la primera hora"
        ],
        "correct": 0,
        "whyCorrect": "En la hiponatremia sintomática grave con convulsión, se administra un bolo de solución salina hipertónica al 3% de 4 a 6 mL/kg, que eleva la natremia de forma rápida, segura y eficaz para yugular el síntoma agudo.",
        "pearl": "Hiponatremia sintomática (convulsión): bolo de NaCl al 3%, 4-6 mL/kg IV.",
        "trap": "Restringir agua sin tratar activamente la hiponatremia sintomática aguda, o intentar corregir todo el déficit de una sola vez.",
        "cita": [
          {
            "donde": "Sarnaik AP, Meert K, Hackbarth R, Fleischmann L.",
            "texto": "Twenty-five of 41 seizure patients received an iv bolus of 4 to 6 mL/kg body weight of 3% saline... A rapid increase in the serum sodium concentration by 3 to 5 mmol/L with the use of hypertonic saline is safe and efficacious in managing acute symptomatic hyponatremia."
          }
        ],
        "verificado": "2026-12-15",
        "porOpcion": [
          "Correcta: el bolo de NaCl al 3% de 4-6 mL/kg es seguro y eficaz para la hiponatremia sintomática grave.",
          "No: la sola restricción hídrica no trata la emergencia de una convulsión por hiponatremia.",
          "No: una solución a dosis de mantenimiento, sin bolo hipertónico, no corrige la emergencia aguda.",
          "No: corregir todo el déficit en una hora expone a riesgo de complicaciones por corrección demasiado rápida."
        ],
        "estado": "pendiente"
      },
      {
        "id": "ped-c153",
        "tipo": "datos",
        "topic": "Nefrología pediátrica · Hipernatremia: velocidad máxima de corrección",
        "difficulty": "residencia",
        "src": "cjasn_hyperna23",
        "vignette": "Lactante de 6 meses con enfermedad diarreica aguda y deshidratación hipernatrémica (sodio sérico de 162 mEq/L). <span class='hy'>Natremia de 162 mEq/L</span>. ¿Cuál es la velocidad máxima recomendada para corregir el sodio sérico?",
        "options": [
          "Corregir todo el déficit de sodio en las primeras 4 horas",
          "Reducir el sodio sérico en 2 mmol/L por hora",
          "No hay límite de velocidad si el paciente está asintomático",
          "Reducir el sodio sérico en no más de 0,5 mmol/L por hora"
        ],
        "correct": 3,
        "whyCorrect": "Las guías clínicas vigentes recomiendan corregir la hipernatremia de forma lenta, a una velocidad de 0,5 mmol/L por hora o menos, para evitar el edema cerebral asociado a una corrección demasiado rápida.",
        "pearl": "Hipernatremia: corregir ≤0,5 mmol/L/hora (≈10-12 mEq/L/24h) para evitar edema cerebral.",
        "trap": "Corregir rápido pensando que así mejora antes al paciente, sin considerar el riesgo de edema cerebral por un descenso brusco del sodio.",
        "cita": [
          {
            "donde": "Correcting Hypernatremia in Children.",
            "texto": "current clinical guidelines recommend a reduction in serum sodium of 0.5 mmol/L per hour or less to avoid complications of cerebral edema."
          }
        ],
        "verificado": "2026-12-15",
        "porOpcion": [
          "No: corregir todo el déficit en 4 horas es una velocidad excesiva para la hipernatremia.",
          "No: 2 mmol/L por hora supera ampliamente la velocidad máxima recomendada.",
          "No: incluso asintomático, el paciente está en riesgo de edema cerebral si se corrige demasiado rápido.",
          "Correcta: la velocidad máxima recomendada es de 0,5 mmol/L por hora o menos."
        ]
      },
      {
        "id": "ped-c154",
        "tipo": "diagnostico",
        "topic": "Cirugía pediátrica · Invaginación intestinal: diagnóstico y manejo",
        "difficulty": "residencia",
        "src": "smj_intus02",
        "vignette": "Lactante de 10 meses con llanto paroxístico, letargia entre episodios y deposiciones descritas como «jalea de grosella». <span class='hy'>Deposiciones en jalea de grosella</span>. ¿Cuál es el estudio inicial y el manejo de elección?",
        "options": [
          "Radiografía simple de abdomen únicamente, sin otro estudio adicional",
          "Ecografía abdominal (signo de la diana) y enema de reducción",
          "Tomografía abdominal contrastada como estudio inicial de elección",
          "Laparotomía exploratoria inmediata, sin estudio de imagen previo"
        ],
        "correct": 1,
        "whyCorrect": "El diagnóstico de invaginación intestinal se confirma con ecografía abdominal (signo de la diana), y el manejo de elección es la reducción no quirúrgica con enema de aire, un procedimiento seguro, rápido y con alta tasa de éxito.",
        "pearl": "Invaginación intestinal: ecografía (signo de la diana) + enema de aire como manejo de primera línea, antes de cirugía.",
        "trap": "Ir directo a cirugía o a tomografía sin intentar primero la ecografía diagnóstica y la reducción con enema.",
        "cita": [
          {
            "donde": "Kim MC, et al.",
            "texto": "diagnosed to have the target sign on ultrasonography... For treatment, air enema is usually preferred to barium enema. Air enema is a safe, rapid, and clean procedure that has been shown to achieve a high reduction rate."
          }
        ],
        "verificado": "2026-12-15",
        "porOpcion": [
          "No: la radiografía simple no confirma el diagnóstico con la precisión de la ecografía.",
          "Correcta: la ecografía (signo de la diana) y el enema de reducción son el estudio y manejo de elección.",
          "No: la tomografía no es el estudio inicial de elección frente a la ecografía.",
          "No: la cirugía inmediata sin intentar primero el enema no es el manejo de primera línea."
        ],
        "estado": "pendiente"
      },
      {
        "id": "ped-c155",
        "tipo": "conducta",
        "topic": "Vacunación · Rotavirus: invaginación intestinal previa como contraindicación",
        "difficulty": "residencia",
        "src": "mmwr_rotaintus11",
        "vignette": "Lactante de 4 meses con antecedente de invaginación intestinal resuelta con enema hace 1 mes, programado para la segunda dosis de vacuna de rotavirus. <span class='hy'>Tiene antecedente de invaginación intestinal</span>. ¿Cuál es la conducta respecto a la vacuna de rotavirus?",
        "options": [
          "Aplicarla sin restricción, ya que la invaginación se resolvió por completo",
          "Aplicarla solo si se repite la ecografía abdominal antes de vacunar",
          "No aplicarla: el antecedente de invaginación intestinal es una contraindicación",
          "Aplicarla con una dosis reducida a la mitad"
        ],
        "correct": 2,
        "whyCorrect": "El antecedente de invaginación intestinal es una contraindicación para la vacuna de rotavirus, independientemente de que el episodio se haya resuelto.",
        "pearl": "Rotavirus: antecedente de invaginación intestinal = contraindicación absoluta para la vacuna.",
        "trap": "Pensar que, como la invaginación ya se resolvió, se puede vacunar sin ningún problema.",
        "cita": [
          {
            "donde": "CDC.",
            "texto": "FDA has approved revised prescribing information... to include history of intussusception as a contraindication."
          }
        ],
        "verificado": "2026-12-15",
        "porOpcion": [
          "No: la resolución del episodio no elimina la contraindicación para la vacuna.",
          "No: la contraindicación no depende de repetir la ecografía, sino del antecedente mismo.",
          "Correcta: el antecedente de invaginación intestinal es una contraindicación para la vacuna de rotavirus.",
          "No: no existe un esquema de dosis reducida para sortear esta contraindicación."
        ],
        "estado": "pendiente"
      },
    {
        "id": "ped-c156",
        "tipo": "datos",
        "topic": "Gastroenterología · EDA: Plan A, líquido tras cada deposición por edad",
        "difficulty": "basica",
        "src": "aiepi_libro",
        "vignette": "Niño de 4 años con diarrea acuosa sin signos de deshidratación, que se maneja en casa con Plan A. <span class='hy'>Tiene 4 años de edad</span>. ¿Cuánto líquido adicional se recomienda dar tras cada deposición?",
        "options": [
          "50-100 mL",
          "100-200 mL",
          "200-400 mL",
          "Sin límite definido, cualquier cantidad"
        ],
        "correct": 1,
        "whyCorrect": "Según el Plan A, en niños de dos a diez años se da de 100 a 200 mL de líquido adicional tras cada deposición; en los menores de dos años la cantidad es de 50 a 100 mL.",
        "pearl": "Plan A, tras cada deposición: menores de 2 años, 50-100 mL; de 2 a 10 años, 100-200 mL.",
        "trap": "Aplicar a un niño de 4 años la cantidad indicada para menores de 2 años, o asumir que no hay una cantidad orientadora definida.",
        "cita": [
          {
            "donde": "AIEPI - Libro Clínico (OMS/OPS).",
            "texto": "Como una guía, después de cada deposición, dar: A los menores de dos años: 50-100 ml. (un cuarto a media taza) de líquido. A los niños de dos a diez años: 100-200 ml (de media a una taza)."
          }
        ],
        "verificado": "2026-12-16",
        "porOpcion": [
          "No: 50-100 mL corresponde a los menores de 2 años, no a este niño de 4 años.",
          "Correcta: para niños de 2 a 10 años, el Plan A indica 100-200 mL tras cada deposición.",
          "No: 200-400 mL excede la cantidad orientadora del Plan A para este grupo de edad.",
          "No: el Plan A sí da una cantidad orientadora según la edad, no es libre."
        ]
      },
      {
        "id": "ped-c157",
        "tipo": "datos",
        "topic": "Gastroenterología · EDA: zinc, dosis exacta por edad",
        "difficulty": "residencia",
        "src": "who_diar24",
        "vignette": "Lactante de 4 meses con enfermedad diarreica aguda sin deshidratación, en quien se inicia Plan A con suplementación de zinc. <span class='hy'>Tiene 4 meses de edad</span>. Según la recomendación vigente de la OMS, ¿cuál es la dosis diaria de zinc elemental y por cuántos días se administra?",
        "options": [
          "5 mg/día, por 10 a 14 días",
          "5 mg/día, por 30 días",
          "10 mg/día, por 10 a 14 días",
          "20 mg/día, por 10 a 14 días"
        ],
        "correct": 0,
        "whyCorrect": "La OMS sugiere 5 mg de zinc al día en los niños de hasta 10 años con diarrea acuosa aguda o persistente, durante 10 a 14 días; la dosis más baja provoca menos vómito sin perder eficacia. AIEPI dice: 10 mg en menores de 6 meses y 20 mg en los mayores.",
        "pearl": "Zinc en diarrea: OMS, 5 mg al día por 10 a 14 días. AIEPI: 10 mg en menores de 6 meses y 20 mg en mayores.",
        "trap": "Responder con las dosis de AIEPI cuando se pregunta por la recomendación vigente de la OMS.",
        "cita": [
          {
            "donde": "OMS, Guideline on management of pneumonia and diarrhoea, 2024",
            "texto": "WHO suggests a 5 mg daily dose of oral zinc for up to 14 days"
          },
          {
            "donde": "OMS, Guideline on management of pneumonia and diarrhoea, 2024",
            "texto": "For the duration of treatment, refer to existing recommendations (10–14 days)."
          },
          {
            "donde": "AIEPI - Libro Clínico (OMS/OPS), referencia anterior",
            "texto": "Los niños menores de seis meses deben recibir 10 mg. de zinc elemental y los mayores de seis meses, 20 mg."
          }
        ],
        "verificado": "2026-12-25",
        "porOpcion": [
          "Correcta: la OMS sugiere 5 mg al día, por 10 a 14 días.",
          "No: la duración es de 10 a 14 días, no de 30.",
          "No: 10 mg es la dosis de AIEPI para menores de 6 meses, no la de la OMS.",
          "No: 20 mg es la dosis de AIEPI para mayores de 6 meses."
        ]
      },
      {
        "id": "ped-c158",
        "tipo": "datos",
        "topic": "Gastroenterología · EDA: Plan C, distribución del volumen IV por edad",
        "difficulty": "dificil",
        "src": "aiepi_libro",
        "vignette": "Lactante de 8 meses con deshidratación grave por enfermedad diarreica aguda, en quien se inicia Plan C con lactato de Ringer a 100 mL/kg. <span class='hy'>Tiene 8 meses de edad</span>. ¿Cómo se distribuye ese volumen total en este paciente?",
        "options": [
          "30 mL/kg en 30 minutos + 70 mL/kg en 2 horas",
          "30 mL/kg en 1 hora + 70 mL/kg en 5 horas",
          "50 mL/kg en 1 hora + 50 mL/kg en 5 horas",
          "100 mL/kg en una sola hora"
        ],
        "correct": 1,
        "whyCorrect": "En lactantes menores de 12 meses, el Plan C indica administrar primero 30 mL/kg en 1 hora y luego 70 mL/kg en las siguientes 5 horas (total 6 horas); en mayores de 12 meses el esquema es 30 mL/kg en 30 minutos y 70 mL/kg en 2 horas (total 3 horas).",
        "pearl": "Plan C: <12 meses, 30 mL/kg en 1h + 70 mL/kg en 5h; ≥12 meses, 30 mL/kg en 30min + 70 mL/kg en 2h.",
        "trap": "Aplicar a un lactante menor de 12 meses el esquema más rápido (30 min + 2 horas) reservado para los niños mayores.",
        "cita": [
          {
            "donde": "AIEPI - Libro Clínico (OMS/OPS).",
            "texto": "Administrar 100 ml/Kg. de lactato de Ringer repartidos de la siguiente manera: Lactantes menor de 12 meses: PRIMERO ADMINISTRAR 30 ml/kg en 1 hora, LUEGO ADMINISTRAR 70 ml/kg en 5 horas. Niños de más de 12 meses: 30 minutos, luego 2 horas."
          }
        ],
        "verificado": "2026-12-16",
        "porOpcion": [
          "No: ese esquema más rápido corresponde a los mayores de 12 meses, no a este lactante de 8 meses.",
          "Correcta: en menores de 12 meses, el esquema es 30 mL/kg en 1 hora más 70 mL/kg en 5 horas.",
          "No: la distribución correcta es 30/70 mL/kg, no 50/50.",
          "No: administrar todo el volumen en una hora no corresponde al esquema de Plan C para lactantes."
        ]
      },
    {
      "id": "ped-c31",
      "tipo": "diagnostico",
      "topic": "Neonatología · Hipotiroidismo congénito",
      "difficulty": "residencia",
      "src": "res117_26",
      "vignette": "Recién nacido a término de 60 horas. El tamizaje de talón reporta <span class='hy'>TSH de 14 µUI/mL</span>. Está asintomático. ¿Qué sigue?",
      "options": [
        "Nada: el corte en el talón es 20 µUI/mL",
        "Repetir el talón al mes de vida",
        "Levotiroxina sin más pruebas por el riesgo",
        "TSH y T4 libre en suero para confirmar"
      ],
      "correct": 3,
      "whyCorrect": "En el recién nacido a término, una TSH de talón mayor de 10 µUI/mL (mayor de 6 en el prematuro) es un caso probable de hipotiroidismo congénito. El diagnóstico se confirma con TSH y T4 libre en suero (sangre venosa o arterial).",
      "pearl": "Cortes del tamizaje: cordón ≥ 15 µUI/mL; talón > 10 en el término y > 6 en el prematuro.",
      "trap": "Tranquilizarse porque el bebé está asintomático: el hipotiroidismo congénito casi nunca da síntomas al nacer.",
      "cita": [
        {
          "donde": "Resolución 117 de 2026, Anexo Técnico · Definiciones",
          "texto": "o 6 uUI/ml en muestra de sangre de talón en RN prematuros y > 10 uUI/ml en muestra de sangre de talón en RN a término), los cuales son considerados casos probables de hipotiroidismo congénito."
        },
        {
          "donde": "Resolución 117 de 2026, Anexo Técnico · Definiciones",
          "texto": "Diagnóstico de hipotiroidismo congénito: evaluación de los niveles de TSH y de T4L en muestra de suero (de sangre venosa o arterial)."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: en el recién nacido a término el corte en el talón es de 10 µUI/mL.",
        "No: es un caso probable; se confirma con TSH y T4 libre en suero.",
        "No: el diagnóstico se confirma con TSH y T4 libre en suero.",
        "Correcta: TSH de talón mayor de 10: confirmar con TSH y T4 libre en suero."
      ]
    },
    {
      "id": "ped-c32",
      "tipo": "datos",
      "topic": "Neonatología · Fenilcetonuria: plazo del tamizaje de talón",
      "difficulty": "basica",
      "src": "res117_26",
      "vignette": "Una madre llega con su bebé de 4 días: salieron del hospital antes de tomar la muestra de talón. ¿Qué le dices sobre el plazo?",
      "options": [
        "Ya no sirve: pasaron las 72 horas que fija la norma",
        "Basta con la TSH del cordón que se tomó al nacer",
        "Esperar al control del mes para tomarla con las vacunas",
        "Tomarla hoy: el máximo son 5 días de vida"
      ],
      "correct": 3,
      "whyCorrect": "El tamizaje básico se toma idealmente entre las 48 y 72 horas, pero el tiempo máximo es de 5 días de vida: la fenilalanina acumulada en la fenilcetonuria puede causar daño neurológico irreversible desde muy temprano. Con una sola muestra se tamizan 7 patologías.",
      "pearl": "Las 7 del tamizaje básico: hipotiroidismo congénito, fenilcetonuria, galactosemia, fibrosis quística, hiperplasia suprarrenal congénita, déficit de biotinidasa y defectos de la hemoglobina.",
      "trap": "Creer que la TSH del cordón cubre el tamizaje: solo mira el hipotiroidismo.",
      "cita": [
        {
          "donde": "Resolución 117 de 2026, Anexo Técnico · Fenilcetonuria",
          "texto": "El tiempo máximo para la toma de la muestra debe ser de 5 días de vida, dado que el acumulo de fenilalanina por deficiencia enzimática puede generar daño neurológico irreversible desde etapas muy tempranas."
        },
        {
          "donde": "Resolución 117 de 2026, Anexo Técnico · Tamizaje endocrino metabólico básico",
          "texto": "hipotiroidismo congénito, fenilcetonuria, galactosemia, fibrosis quística, hiperplasia suprarrenal congénita, déficit de biotinidasa o defectos de la hemoglobina"
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: el tiempo máximo es de 5 días de vida.",
        "No: la TSH del cordón solo mira el hipotiroidismo.",
        "No: el tiempo máximo es de 5 días de vida.",
        "Correcta: tomarla hoy; el máximo son 5 días de vida."
      ]
    },
    {
      "id": "ped-c33",
      "tipo": "conducta",
      "topic": "Neumología · Neumonía: tratamiento ambulatorio",
      "difficulty": "residencia",
      "src": "pir_nac26",
      "vignette": "Niña de 3 años, vacunada, con 3 días de fiebre, tos y taquipnea; crépitos en la base derecha. SatO₂ 95 %, sin tirajes, come bien. Se maneja en casa. ¿Qué antibiótico y por cuánto tiempo?",
      "options": [
        "Amoxicilina 40 mg/kg/día en 3 dosis por 10 días completos",
        "Amoxicilina 90 mg/kg/día en 2 dosis, 3 a 5 días si mejora",
        "Azitromicina 5 días como primera línea a esta edad",
        "Ceftriaxona IM diaria por 3 días en casa y luego oral"
      ],
      "correct": 1,
      "whyCorrect": "La amoxicilina en dosis alta (90 mg/kg/día) es el estándar para la neumonía adquirida en la comunidad, para superar la resistencia del neumococo. En mayores de 6 meses que mejoran, un curso corto de 3 a 5 días no es inferior a 10 días y reduce la exposición a antibióticos.",
      "pearl": "En menores de 2 años más del 80 % de las neumonías son virales; el VSR es el germen más común en menores de 5.",
      "trap": "Elegir azitromicina en una preescolar: los atípicos se consideran en mayores de 5 años.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Tratamiento",
          "texto": "High-dose amoxicillin (90 mg/kg/d) has been the standard treatment dose for CAP with the intention to overcome S. pneumoniae resistance."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Tratamiento",
          "texto": "In patients older than age 6 months who are improving with amoxicillin, a shorter course of 3 to 5 days is noninferior to a 10-day regimen for clinical response, treatment failure, or readmissions, and reduces antibiotic exposure and, possibly, resistance."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: el estándar es la amoxicilina en dosis alta (90 mg/kg/día).",
        "Correcta: amoxicilina 90 mg/kg/día; si mejora, curso corto de 3 a 5 días.",
        "No: los atípicos se consideran en mayores de 5 años.",
        "No: el estándar es la amoxicilina oral en dosis alta."
      ]
    },
    {
      "id": "ped-c34",
      "tipo": "conducta",
      "topic": "Neumología · Neumonía atípica",
      "difficulty": "residencia",
      "src": "pir_nac26",
      "vignette": "Niño de 9 años con 10 días de tos seca, cefalea, malestar y febrícula; crépitos difusos bilaterales. Está estable y se maneja en casa. Se sospecha <span class='hy'>Mycoplasma pneumoniae</span>. ¿Qué indicas?",
      "options": [
        "Amoxicilina en dosis alta y control en 48 horas",
        "Amoxicilina más azitromicina juntas para cubrir todo",
        "Azitromicina sola, con prueba confirmatoria si hay",
        "Levofloxacino oral por 7 días por ser la mejor cobertura"
      ],
      "correct": 2,
      "whyCorrect": "Si hay sospecha clínica de atípicos en mayores de 5 años, se considera cubrirlos: la azitromicina se da como agente único, con prueba confirmatoria cuando esté disponible.",
      "pearl": "Atípicos: Mycoplasma pneumoniae, Chlamydia pneumoniae, Legionella.",
      "trap": "Sumar siempre amoxicilina y azitromicina «por si acaso».",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Tratamiento",
          "texto": "recommended to consider coverage for atypical pathogens, such as Mycoplasma pneumoniae, if clinical suspicion is present in children over age 5 years. Azithromycin should be prescribed as a single agent in these cases with conﬁrmatory testing when available (Table 6)."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: con sospecha de atípicos en mayores de 5 años se considera cubrirlos con azitromicina.",
        "No: la azitromicina se da como agente único.",
        "Correcta: azitromicina como agente único, con prueba confirmatoria si hay.",
        "No: en los atípicos de mayores de 5 años se da azitromicina como agente único."
      ]
    },
    {
      "id": "ped-c35",
      "tipo": "conducta",
      "topic": "Neumología · Neumonía: estudios",
      "difficulty": "basica",
      "src": "pir_nac26",
      "vignette": "Niño de 4 años, con vacunas completas, con neumonía clínica no grave que se tratará en casa. La madre pide radiografía y exámenes de sangre «para estar seguros». ¿Qué le explicas?",
      "options": [
        "Que la radiografía es obligatoria para diagnosticar",
        "Que no se necesitan de rutina en el manejo en casa",
        "Que se necesita procalcitonina para decidir el antibiótico",
        "Que hay que hacer hemograma y PCR en todos"
      ],
      "correct": 1,
      "whyCorrect": "En el niño que se maneja ambulatoriamente, la radiografía de tórax no es necesaria para confirmar la neumonía, y el hemograma, la PCR y la procalcitonina no se recomiendan de rutina en el niño vacunado. El diagnóstico es clínico.",
      "pearl": "La radiografía de control tampoco se pide de rutina: solo si la neumonía es recurrente o persistente, o se sospecha una anomalía anatómica.",
      "trap": "Pedir radiografía y laboratorios a todo niño con neumonía no complicada.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Diagnóstico",
          "texto": "routine chest radiographs (CXR) are not necessary for the conﬁrmation of pneumonia in patients treated in the outpatient setting."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Diagnóstico",
          "texto": "Routine measurement of complete blood cell count (CBC) and acute-phase reactants such as C-reactive protein (CRP) and procalcitonin (PCT) are not recommended in fully immunized children with suspected CAP who are candidates for outpatient management."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: en el manejo ambulatorio la radiografía no es necesaria para confirmar la neumonía.",
        "Correcta: en el niño vacunado que se maneja en casa no se piden de rutina.",
        "No: la procalcitonina no se recomienda de rutina en el niño vacunado de manejo ambulatorio.",
        "No: el hemograma y la PCR no se recomiendan de rutina en el niño vacunado."
      ]
    },
    {
      "id": "ped-c36",
      "tipo": "conducta",
      "topic": "Neumología · Asma: salbutamol solo",
      "difficulty": "residencia",
      "src": "gina26",
      "vignette": "Niño de 8 años con asma: síntomas 2 a 3 veces al mes, que alivia solo con salbutamol inhalado; nunca ha usado corticoide inhalado. ¿Qué cambias?",
      "options": [
        "Nada: con síntomas leves basta el salbutamol cuando lo necesite",
        "Agregar corticoide inhalado: el salbutamol solo no se recomienda",
        "Montelukast diario en lugar del salbutamol a demanda",
        "Prednisolona oral en cada crisis, sin corticoide inhalado diario"
      ],
      "correct": 1,
      "whyCorrect": "GINA no recomienda tratar el asma solo con SABA en adultos, adolescentes ni niños de 6 a 11 años: frente a cualquier corticoide inhalado, el SABA solo aumenta el riesgo de muerte por asma y de atención urgente. En niños de 5 a 15 años, budesonida-formoterol a demanda redujo casi a la mitad las crisis frente al SABA solo (estudio CARE).",
      "pearl": "Todo asmático necesita corticoide inhalado, aunque los síntomas sean leves.",
      "trap": "Considerar el asma «leve» como asma que no necesita antiinflamatorio.",
      "cita": [
        {
          "donde": "GINA 2026 · Tratamiento",
          "texto": "SABA-only treatment is not recommended by GINA for adults, adolescents or children 6–11 years with asthma."
        },
        {
          "donde": "GINA 2026 · Novedades",
          "texto": "Results from the CARE study, in children 5–15 years who were using SABA alone, demonstrated that low-dose budesonide-formoterol, used as-needed for symptom relief, reduced the risk of moderate-severe exacerbations by nearly half, compared with SABA alone."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: GINA no recomienda el salbutamol solo en niños de 6 a 11 años.",
        "Correcta: GINA no recomienda el SABA solo; todo asmático necesita corticoide inhalado.",
        "No: el problema es el SABA solo; lo que se agrega es corticoide inhalado.",
        "No: todo asmático necesita corticoide inhalado, aunque los síntomas sean leves."
      ]
    },
    {
      "id": "ped-c37",
      "tipo": "conducta",
      "topic": "Neonatología · Sepsis neonatal temprana",
      "difficulty": "residencia",
      "src": "nrdp_sepsisneo26",
      "vignette": "Recién nacido de 30 horas, hijo de madre con <span class='hy'>ruptura de membranas de 26 horas y fiebre intraparto</span>. Está hipoactivo, succiona mal y tiene 38,4 °C. ¿Cómo la clasificas y qué empiezas?",
      "options": [
        "Tardía: cefalexina oral ambulatoria y control en 48 horas",
        "Temprana: hemocultivo y ampicilina más gentamicina",
        "Temprana: solo observación clínica por 48 horas sin antibiótico",
        "Tardía: ceftriaxona sola sin tomar antes el hemocultivo"
      ],
      "correct": 1,
      "whyCorrect": "La sepsis neonatal temprana aparece en las primeras 72 horas por transmisión vertical (de la madre); la tardía, después de las 72 horas, por transmisión horizontal. El hemocultivo sigue siendo el patrón de oro, y el esquema empírico clásico es ampicilina (o penicilina) más gentamicina.",
      "pearl": "En el mundo, tanto en la temprana como en la tardía predominan los gramnegativos resistentes: el esquema se ajusta a la epidemiología local.",
      "trap": "Esperar a que el hemocultivo salga positivo para iniciar el antibiótico en un neonato sintomático.",
      "cita": [
        {
          "donde": "Nature Reviews Disease Primers 2026, Neonatal sepsis",
          "texto": "EONS occurs with vertical pathogen transfer (mother to infant) within 72 h of birth and LONS arises from horizontal pathogen transfer from the environment or caregivers after 72 h."
        },
        {
          "donde": "Nature Reviews Disease Primers 2026, Neonatal sepsis",
          "texto": "Traditional empirical antibiotic regimens are based on the most likely causative pathogens (namely, ampicillin (or penicillin) plus gentamicin, a third-generation cephalosporin (for example, cefotaxime), or cloxacillin plus amikacin)."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: aparece en las primeras 72 horas, así que es temprana, y el esquema empírico es ampicilina más gentamicina, no cefalexina oral.",
        "Correcta: temprana (antes de 72 horas, transmisión vertical): hemocultivo y ampicilina más gentamicina.",
        "No: es temprana, pero está sintomático: no se espera sin antibiótico.",
        "No: es temprana, no tardía, y el hemocultivo, que es el patrón de oro, se toma antes del antibiótico."
      ]
    },
    {
      "id": "ped-c38",
      "tipo": "conducta",
      "topic": "Neonatología · Sepsis: punción lumbar",
      "difficulty": "dificil",
      "src": "nrdp_sepsisneo26",
      "vignette": "Neonato de 5 días con sospecha de sepsis, en <span class='hy'>choque y con apneas</span> que requieren ventilación. Ya se tomaron hemocultivos. ¿Qué haces con la punción lumbar?",
      "options": [
        "Hacerla ya, antes de iniciar cualquier antibiótico",
        "Diferirla hasta estabilizarlo; antibiótico ya",
        "No hacerla en neonatos por el riesgo de herniación",
        "Hacerla solo si el hemocultivo sale negativo"
      ],
      "correct": 1,
      "whyCorrect": "La punción lumbar se hace cuando hay fuerte sospecha de infección o signos de meningitis, pero se pospone en el neonato inestable (apneas, dificultad respiratoria grave, choque) hasta estabilizarlo. El antibiótico no se retrasa.",
      "pearl": "También se considera la punción si no mejora con el antibiótico o si el germen del hemocultivo se asocia a meningitis.",
      "trap": "Retrasar el antibiótico para hacer la punción en un neonato en choque.",
      "cita": [
        {
          "donde": "Nature Reviews Disease Primers 2026, Neonatal sepsis",
          "texto": "However, lumbar puncture should be postponed in clinically unstable infants, such as those experiencing ongoing apnoea, severe respiratory distress, shock or cardiovascular instability, until their condition is adequately stabilized."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la punción se pospone en el neonato inestable hasta estabilizarlo.",
        "Correcta: diferir la punción hasta estabilizarlo y no retrasar el antibiótico.",
        "No: la punción se hace, pero cuando esté estable.",
        "No: la punción se indica por sospecha de infección o meningitis, una vez estable."
      ]
    },
    {
      "id": "ped-c39",
      "tipo": "conducta",
      "topic": "Nefrología · Infección urinaria febril",
      "difficulty": "residencia",
      "src": "aap_ivu26",
      "vignette": "Niña de 14 meses con fiebre de 39 °C e infección urinaria confirmada. Tolera la vía oral, está hidratada y en buen estado general. ¿Qué tratamiento indicas?",
      "options": [
        "Ceftriaxona IV hospitalizada por 3 días y luego oral",
        "Antibiótico oral ambulatorio por 7 días o menos",
        "Antibiótico oral por 14 días",
        "Hospitalizar y esperar el urocultivo para iniciar"
      ],
      "correct": 1,
      "whyCorrect": "La AAP 2026 recomienda en mayores de 28 días y menores de 5 años el antibiótico oral, en lugar del parenteral o secuencial con hospitalización, y sugiere un curso corto de 7 días o menos.",
      "pearl": "Entre 8 y 28 días de vida: parenteral con paso temprano a oral cuando mejore.",
      "trap": "Hospitalizar para antibiótico IV a un lactante estable que tolera la vía oral.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "Key Action Statement 3B: In children older than 28 days and younger than 5 years with UTI, the AAP Guideline Panel recommends oral antibiotics rather than parenteral or sequential antibiotics requiring hospitalization (strong recommendation, very low certainty of evidence)."
        },
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "Key Action Statement 2: In children with UTI, the AAP Guideline Panel suggests a shorter course of antibiotic therapy (≤7 days) rather than a longer (>7 days) course of antibiotic therapy (conditional recommendation, low certainty of evidence)."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: en mayores de 28 días se recomienda antibiótico oral en lugar del parenteral.",
        "Correcta: antibiótico oral ambulatorio, curso de 7 días o menos.",
        "No: se sugiere un curso de 7 días o menos.",
        "No: se recomienda antibiótico oral, sin hospitalización."
      ]
    },
    {
      "id": "ped-c40",
      "tipo": "conducta",
      "topic": "Nefrología · IVU: imágenes",
      "difficulty": "residencia",
      "src": "aap_ivu26",
      "vignette": "Niño de 2 años, no circuncidado, con su <span class='hy'>primera infección urinaria febril</span> por E. coli, que respondió bien. La ecografía renal y de vías urinarias es normal. ¿Pides cistouretrografía miccional?",
      "options": [
        "Sí: es parte del estudio de la primera IVU febril",
        "No de rutina con ecografía normal",
        "Sí, y además gammagrafía DMSA",
        "Solo si la fiebre duró más de 24 horas"
      ],
      "correct": 1,
      "whyCorrect": "La AAP 2026 sugiere no hacer cistouretrografía de rutina tras una primera IVU febril en menores de 5 años con ecografía normal. Es una opción en grupos específicos: menores de 1 mes, germen distinto de E. coli, varones circuncidados, curso complicado o seguimiento poco confiable.",
      "pearl": "La ecografía renal y de vías urinarias es el estándar para buscar anomalías estructurales.",
      "trap": "Pedir cistouretrografía a todo niño con su primera IVU febril.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "Key Action Statement 5A: The AAP Guideline Panel suggests against routine VCUG after a ﬁrst febrile UTI in children younger than 5 years who have normal RBUS (conditional recommendation, high certainty of evidence of test accuracy, low certainty of evidence of overall effect)."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: con ecografía normal no se hace de rutina tras la primera IVU febril.",
        "Correcta: no de rutina en menores de 5 años con ecografía normal.",
        "No: con ecografía normal no se hacen estudios adicionales de rutina.",
        "No: las indicaciones son grupos específicos, no la duración de la fiebre."
      ]
    },
    {
      "id": "ped-c41",
      "tipo": "conducta",
      "topic": "Nefrología · IVU en el neonato",
      "difficulty": "dificil",
      "src": "aap_ivu26",
      "vignette": "Recién nacido de <span class='hy'>20 días</span> con infección urinaria confirmada, hospitalizado con antibiótico IV. A las 48 horas está afebril y come bien. ¿Qué haces?",
      "options": [
        "Completar 14 días de antibiótico IV hospitalizado",
        "Pasar a antibiótico oral ya que mejoró",
        "Suspender todo antibiótico porque ya está afebril",
        "Cambiar a profilaxis antibiótica sola por un año"
      ],
      "correct": 1,
      "whyCorrect": "Entre los 8 y 28 días de vida, la AAP 2026 sugiere antibiótico parenteral con paso temprano a la vía oral tras la mejoría clínica, en lugar de solo parenteral.",
      "pearl": "Mayores de 28 días y menores de 5 años: oral desde el inicio.",
      "trap": "Prolongar el antibiótico IV en un neonato que ya mejoró.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "Key Action Statement 3A: In children 8 to 28 days of age in whom a UTI has been diagnosed, the AAP Guideline Panel suggests parenteral antibiotics with early transition to oral following clinical improvement rather than parenteral antibiotics alone (conditional recommendation, very low certainty of evidence)."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: entre 8 y 28 días se pasa a la vía oral tras la mejoría.",
        "Correcta: antibiótico parenteral con paso temprano a la vía oral tras la mejoría.",
        "No: se completa el tratamiento por vía oral.",
        "No: se completa el tratamiento por vía oral."
      ]
    },
    {
      "id": "ped-c117",
      "tipo": "diagnostico",
      "topic": "Nefrología · IVU: cuándo evaluar",
      "difficulty": "residencia",
      "src": "aap_ivu26",
      "vignette": "Niña de 14 meses, sin foco infeccioso evidente, con fiebre de 38.5 °C que inició hace 30 horas. Está activa, hidratada y en buen estado general. La madre pregunta si deben esperar más días antes de hacerle un examen de orina.",
      "options": [
        "Esperar 5 días de observación antes de evaluar",
        "Evaluar para infección urinaria dentro de las 72 horas del inicio de la fiebre",
        "Evaluar solo si la fiebre persiste más de una semana",
        "No es necesario evaluar salvo que aparezcan síntomas urinarios"
      ],
      "correct": 1,
      "whyCorrect": "La AAP 2026 sugiere evaluar para infección urinaria dentro de las 72 horas del inicio de los síntomas, en lugar de un período más largo de observación, en niños médicamente no complejos de 2 a 24 meses con fiebre sin foco y en los de 2 a 5 años con síntomas sugestivos de IVU.",
      "pearl": "La evaluación debe adelantarse en niños de mayor riesgo: anomalía estructural urinaria conocida, IVU febril previa o síntomas de pielonefritis como dolor en flanco.",
      "trap": "Prolongar la observación más de 72 horas asumiendo que es solo un cuadro viral.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "Key Action Statement 1: In medically noncomplex children ages 2 months to 24 months with fever without an identified source, and in children ages 2 to 5 years with symptoms suggestive of urinary tract infection (UTI [eg, dysuria, new-onset urinary urgency or frequency]), the AAP Guideline Panel suggests medical evaluation for UTI within 72 hours of symptom onset rather than a longer period of observation (conditional recommendation, low certainty of evidence)."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: una observación tan larga retrasa el diagnóstico y tratamiento de una IVU.",
        "Correcta: evaluar dentro de las 72 horas del inicio de la fiebre o los síntomas.",
        "No: no se recomienda esperar tanto tiempo antes de evaluar.",
        "No: la evaluación se basa en el tiempo de síntomas, no en que aparezcan síntomas urinarios adicionales."
      ]
    },
    {
      "id": "ped-c118",
      "tipo": "diagnostico",
      "topic": "Nefrología · IVU: ecografía renal y de vías urinarias",
      "difficulty": "residencia",
      "src": "aap_ivu26",
      "vignette": "Niño de 3 años con su <span class='hy'>primera infección urinaria febril</span>, ya resuelta con antibiótico oral. Los padres preguntan si necesita algún estudio de imagen.",
      "options": [
        "No se necesita ningún estudio de imagen",
        "Ecografía renal y de vías urinarias",
        "Gammagrafía renal con DMSA, como estudio inicial",
        "Cistouretrografía miccional, como estudio inicial"
      ],
      "correct": 1,
      "whyCorrect": "La AAP 2026 recomienda realizar ecografía renal y de vías urinarias, en lugar de no realizarla, en menores de 5 años con una primera IVU febril, para detectar anomalías estructurales o hallazgos asociados a reflujo vesicoureteral, no para detectar el reflujo en sí.",
      "pearl": "La cistouretrografía miccional no es de rutina si la ecografía es normal (ver estudio escalonado tras la primera IVU febril).",
      "trap": "Omitir todo estudio de imagen, o saltar directo a cistouretrografía o gammagrafía sin pasar primero por la ecografía.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "Key Action Statement 4: In children younger than 5 years in whom a first febrile UTI is diagnosed, the AAP Guideline Panel recommends performing renal and bladder ultrasound (RBUS), rather than not performing RBUS, to detect structural abnormalities or findings associated with VUR, not to detect VUR itself (strong recommendation, low certainty of evidence of the clinical impact of the detected abnormalities on RBUS, low certainty of evidence for ultrasound detection of VUR)."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: se recomienda ecografía renal y de vías urinarias tras la primera IVU febril.",
        "Correcta: ecografía renal y de vías urinarias, para detectar anomalías estructurales.",
        "No: no es el estudio inicial indicado.",
        "No: no es el estudio inicial indicado."
      ]
    },
    {
      "id": "ped-c119",
      "tipo": "conducta",
      "topic": "Nefrología · IVU: reflujo vesicoureteral",
      "difficulty": "dificil",
      "src": "aap_ivu26",
      "vignette": "Niña de 2 años con IVU febril recurrente. La cistouretrografía miccional muestra <span class='hy'>reflujo vesicoureteral grado II, sin disfunción intestinal ni vesical</span>. Los padres preguntan por la profilaxis antibiótica continua.",
      "options": [
        "Profilaxis antibiótica continua de rutina, porque todo reflujo la requiere",
        "Profilaxis antibiótica continua, por tratarse de reflujo de bajo riesgo",
        "No usar profilaxis antibiótica continua de rutina, por ser reflujo de bajo riesgo",
        "Reimplante ureteral quirúrgico de entrada"
      ],
      "correct": 2,
      "whyCorrect": "La AAP 2026 sugiere no usar profilaxis antibiótica continua de rutina en el reflujo vesicoureteral de bajo riesgo (grado I-II sin disfunción intestinal o vesical). En reflujo de alto riesgo (grado IV-V, reflujo intrarrenal, cicatriz renal demostrada, anomalías estructurales, pielonefritis recurrente, bacteriemia con ingreso a UCI o disfunción intestinal/vesical) la profilaxis sí es una opción, según decisión compartida con la familia.",
      "pearl": "El grado III de reflujo es una categoría de riesgo poco clara, donde la profilaxis es razonable según decisión compartida.",
      "trap": "Asumir que todo reflujo vesicoureteral, sin importar el grado, requiere profilaxis antibiótica continua de rutina.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "Key Action Statement 6: In children with low-risk VUR, the AAP Guideline Panel suggests against using routine CAP (conditional recommendation, low certainty of evidence)."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: en el reflujo de bajo riesgo se sugiere no usar profilaxis de rutina.",
        "No: el grado II sin disfunción intestinal/vesical es bajo riesgo, no indicación de profilaxis.",
        "Correcta: no usar profilaxis antibiótica continua de rutina en reflujo de bajo riesgo.",
        "No: no es el manejo inicial de un reflujo grado II."
      ]
    },
    {
      "id": "ped-c120",
      "tipo": "conducta",
      "topic": "Infectología · NAC pediátrica: tratamiento ambulatorio",
      "difficulty": "residencia",
      "src": "pir_nac26",
      "vignette": "Niña de 4 años previamente sana con neumonía adquirida en la comunidad no complicada, diagnosticada por clínica, sin signos de dificultad respiratoria ni criterios de hospitalización. Se decide manejo ambulatorio.",
      "options": [
        "Amoxicilina oral en altas dosis (80-90 mg/kg/día) por 3 a 5 días",
        "Amoxicilina-clavulanato oral por 10 días",
        "Azitromicina oral, sin tener en cuenta la sospecha de germen atípico",
        "Cefuroxima oral por 14 días"
      ],
      "correct": 0,
      "whyCorrect": "La amoxicilina oral en monoterapia es el antibiótico empírico de primera línea para la neumonía no complicada en manejo ambulatorio, con buena actividad contra S. pneumoniae a dosis altas. En pacientes que mejoran clínicamente, un curso de 3 a 5 días no es inferior a un esquema de 10 días en respuesta clínica, falla terapéutica o reingresos, y reduce la exposición a antibióticos.",
      "pearl": "La azitromicina se reserva para sospecha de atípicos (Mycoplasma), según sospecha clínica, en niños en edad escolar o en falla terapéutica.",
      "trap": "Usar un antibiótico de amplio espectro o un curso prolongado por defecto en una neumonía ambulatoria no complicada.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Tabla 6, Terapia empírica ambulatoria",
          "texto": "Outpatient. Presumed bacterial first line: Amoxicillin, oral. Dose: 80-90 mg/kg/day divided twice daily or 35-50 mg/kg/day divided 3 times daily if S pneumoniae resistance rate is low. Duration: 3 to 5 d."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Summary",
          "texto": "Narrow-spectrum oral therapy with amoxicillin is favored as the first line empirical outpatient treatment of mild CAP; similarly, ampicillin is recommended as first line inpatient treatment of presumed bacterial pneumonia. Treatment for suspected atypical pneumonia should be considered based on clinical suspicion, in school-aged children, and treatment failures (Level of evidence: strong)."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: amoxicilina oral en altas dosis, curso corto de 3 a 5 días.",
        "No: no es el antibiótico de primera línea ni el curso recomendado para una neumonía ambulatoria no complicada.",
        "No: se reserva para sospecha de atípicos según el cuadro clínico, no como primera línea de entrada.",
        "No: no es primera línea ni se recomienda ese curso prolongado."
      ]
    },
    {
      "id": "ped-c121",
      "tipo": "conducta",
      "topic": "Infectología · NAC pediátrica: tratamiento hospitalario",
      "difficulty": "residencia",
      "src": "pir_nac26",
      "vignette": "Niño de 5 años, con esquema de vacunación completo, hospitalizado por neumonía con <span class='hy'>consolidación en lóbulo medio derecho y un pequeño derrame paraneumónico</span>, sin criterios de sepsis. Se decide iniciar antibiótico parenteral empírico en altas dosis.",
      "options": [
        "Ampicilina parenteral en altas dosis",
        "Ceftriaxona a dosis estándar para neumonía",
        "Vancomicina sola, sin ampicilina",
        "Clindamicina sola, sin ampicilina"
      ],
      "correct": 0,
      "whyCorrect": "La ampicilina parenteral en altas dosis (300-400 mg/kg/día) es el antibiótico de primera línea para la neumonía bacteriana presunta en el paciente hospitalizado, porque alcanza niveles séricos suficientes para superar la resistencia neumocócica. Las cefalosporinas de tercera generación como la ceftriaxona se reservan para pacientes con sepsis, inmunización parcial o ausente, o menores de 6 meses.",
      "pearl": "Vancomicina o clindamicina se añaden solo si se busca cobertura para Staphylococcus aureus (incluido SARM).",
      "trap": "Elegir ceftriaxona de entrada en un paciente completamente inmunizado y sin sepsis, en lugar de ampicilina.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Tabla 6, Terapia empírica hospitalaria",
          "texto": "Inpatient. Presumed bacterial first line: Ampicillin, parenteral. Dose: 300-400 mg/kg/day divided 4 times daily. Duration: 1 to 3 d followed by 3 d of oral therapy."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Management",
          "texto": "Parenteral high-dose ampicillin (300-400mg/kg/d) monotherapy has been the agent of choice for most patients as ampicillin can reach higher serum levels and overcome pneumococcal resistance, although clinical studies with lower doses of ampicillin are lacking. [...] Additionally, third-generation cephalosporins should be considered empirical treatment in patients who present with sepsis, are partially immunized, unvaccinated, or children younger than 6 months of age."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: ampicilina parenteral en altas dosis es la primera línea hospitalaria en este paciente.",
        "No: se reserva para sepsis, inmunización parcial/ausente o menores de 6 meses.",
        "No: se añade cuando se busca cobertura para S. aureus, no como primera línea.",
        "No: se añade cuando se busca cobertura para S. aureus, no como primera línea."
      ]
    },
    {
      "id": "ped-c122",
      "tipo": "diagnostico",
      "topic": "Infectología · NAC pediátrica: falla terapéutica y complicaciones",
      "difficulty": "dificil",
      "src": "pir_nac26",
      "vignette": "Niño de 6 años hospitalizado por neumonía, en antibiótico parenteral apropiado. Al <span class='hy'>tercer día sigue febril</span>, con dolor torácico derecho y disminución del murmullo vesicular en la base derecha.",
      "options": [
        "Cambiar empíricamente a un antibiótico de mayor espectro, sin estudios adicionales",
        "Solicitar radiografía de tórax o ecografía torácica para descartar una complicación",
        "Repetir hemocultivo, PCR y procalcitonina seriados antes de cualquier imagen",
        "Esperar 48 horas más, porque la falla terapéutica se define a las 72 horas"
      ],
      "correct": 1,
      "whyCorrect": "La falla terapéutica se define por falta de mejoría clínica o de laboratorio, o empeoramiento de síntomas, tras 48 horas de antibiótico apropiado (no 72). Ante falla terapéutica debe sospecharse una complicación en todo niño con neumonía, y la radiografía de tórax o la ecografía torácica son los pasos iniciales recomendados en la evaluación.",
      "pearl": "Hemograma, PCR, procalcitonina y hemocultivo no aportan beneficio adicional para identificar complicaciones, aunque pueden servir para monitorizar la evolución.",
      "trap": "Escalar el antibiótico a ciegas sin imágenes, o esperar más de 48 horas pensando que la falla terapéutica se define a las 72 horas.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Management",
          "texto": "Treatment failure is considered when there is a lack of clinical or laboratory improvement, or when symptoms worsen despite receiving 48 hours of appropriate antibiotic administration."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Complications and Sequelae",
          "texto": "However, it is paramount to suspect complications in all children with CAP presenting with treatment failure. In such instances, CXRs or ultrasonography are recommended as initial steps in evaluation. Laboratory testing with CBC, CRP, PCT, and blood culture do not provide additional benefit in identifying complications, but may be useful for monitoring disease progression."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: antes de escalar el antibiótico se debe descartar una complicación con imágenes.",
        "Correcta: ante falla terapéutica, la radiografía de tórax o la ecografía son los pasos iniciales.",
        "No: los estudios de laboratorio no aportan beneficio adicional para identificar complicaciones.",
        "No: la falla terapéutica se define a las 48 horas, no a las 72."
      ]
    },
    {
      "id": "ped-c42",
      "tipo": "conducta",
      "topic": "Ortopedia · Fracturas fisarias (Salter-Harris)",
      "difficulty": "residencia",
      "src": "cto_tm",
      "vignette": "Niño de 11 años con fractura del tobillo que atraviesa la <span class='hy'>fisis y la epífisis (Salter-Harris III)</span>, con 3 mm de desplazamiento. ¿Qué tratamiento?",
      "options": [
        "Yeso cerrado y control radiográfico en 6 semanas",
        "Reducción quirúrgica y fijación",
        "Reducción cerrada bajo sedación e inmovilización con yeso",
        "Aparato ortopédico removible con movilización temprana"
      ],
      "correct": 1,
      "whyCorrect": "Las fracturas que comprometen el cartílago de crecimiento (epifisiólisis) son quirúrgicas en los tipos III y IV con desplazamiento mayor de 2 mm, para evitar la epifisiodesis (cierre prematuro de la fisis), su complicación más frecuente.",
      "pearl": "Salter-Harris tipos I a V; los III y IV son intraarticulares y atraviesan la fisis.",
      "trap": "Tratar con yeso una fractura fisaria intraarticular desplazada.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología",
          "texto": "Las epifisiólisis son las fracturas que interesan al cartílago de crecimiento del niño o fisis; son quirúrgicas las de tipo III y IV con desplazamientos de más de 2 mm, para evitar su complicación más frecuente, la epifisiodesis."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: los tipos III y IV desplazados más de 2 mm son quirúrgicos.",
        "Correcta: Salter-Harris III con más de 2 mm de desplazamiento: reducción quirúrgica y fijación.",
        "No: una fractura desplazada que compromete la superficie articular (Salter-Harris III) requiere reducción anatómica con fijación.",
        "No: con desplazamiento hay que reducir y fijar; moverla sin hacerlo arriesga el cierre prematuro de la fisis."
      ]
    },
    {
      "id": "ped-c43",
      "tipo": "diagnostico",
      "topic": "Ortopedia · Displasia de cadera",
      "difficulty": "basica",
      "src": "cto_tm",
      "vignette": "Recién nacida de 3 semanas, podálica, con <span class='hy'>maniobra de Ortolani positiva</span> en la cadera izquierda. ¿Qué estudio confirma el diagnóstico?",
      "options": [
        "Radiografía de pelvis",
        "Ecografía de caderas",
        "Resonancia de cadera",
        "Tomografía de pelvis"
      ],
      "correct": 1,
      "whyCorrect": "La ecografía es el método de elección para valorar la cadera del recién nacido, aun cuando no se han osificado los elementos articulares. La sospecha clínica surge con limitación de la abducción o maniobras de Ortolani o Barlow positivas.",
      "pearl": "En el lactante mayor, cuando la cabeza femoral ya se osificó, la radiografía gana valor.",
      "trap": "Pedir radiografía en un neonato: la cabeza femoral aún no se ve.",
      "cita": [
        {
          "donde": "Manual CTO 14.ª ed., Traumatología",
          "texto": "La ecografía es el método de elección para valorar la patología de la cadera neonatal, aun cuando todavía no se han osificado los elementos articulares, así como para detectar colecciones de líquido."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: en el neonato la cabeza femoral aún no se ha osificado; se usa ecografía.",
        "Correcta: la ecografía es el método de elección en la cadera neonatal.",
        "No: el método de elección es la ecografía.",
        "No: el método de elección es la ecografía."
      ]
    },
    {
      "id": "ped-c44",
      "tipo": "conducta",
      "topic": "Infectología · Malaria grave en niños",
      "difficulty": "dificil",
      "src": "malj_malaria22",
      "vignette": "Niño de 4 años, 15 kg, de zona endémica, con fiebre alta, postración y <span class='hy'>convulsiones</span>; prueba rápida positiva para P. falciparum. No se puede descartar sepsis. ¿Qué inicias de inmediato?",
      "options": [
        "Solo artesunato IV y esperar el hemocultivo antes de cubrir sepsis",
        "Artesunato IV 3 mg/kg más antibiótico de amplio espectro",
        "Solo antibiótico hasta confirmar con gota gruesa",
        "Quinina oral y antipiréticos con control estricto de la temperatura"
      ],
      "correct": 1,
      "whyCorrect": "En el niño es difícil distinguir la malaria grave de la sepsis, por eso se dan juntos el antimalárico parenteral (artesunato 3 mg/kg en menores de 20 kg; 2,4 mg/kg en los mayores) y un antibiótico de amplio espectro, apenas se sospecha.",
      "pearl": "Cerca de un tercio de los niños diagnosticados con malaria grave tienen en realidad otra causa, sobre todo sepsis.",
      "trap": "Dar solo el antimalárico y no cubrir la sepsis.",
      "cita": [
        {
          "donde": "Malaria Journal 2022, Severe malaria",
          "texto": "the difficulty in distinguishing malaria from sepsis in children means that both parenteral anti-malarials (i.e. artesunate 3 mg/kg stat for children < 20 kg and 2.4 mg/kg for larger patients) and broad-spectrum antibiotics should be given together as soon as the diagnosis is suspected [2, 73]."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: en el niño no se puede distinguir bien la malaria grave de la sepsis; el antibiótico no se difiere.",
        "Correcta: artesunato parenteral (3 mg/kg en menores de 20 kg) y antibiótico de amplio espectro juntos, apenas se sospecha.",
        "No: la prueba rápida ya es positiva para P. falciparum y hay signos de malaria grave: el antimalárico va de inmediato.",
        "No: con postración y convulsiones es malaria grave: el antimalárico debe ser parenteral, no oral."
      ]
    },
    {
      "id": "ped-c45",
      "tipo": "conducta",
      "topic": "Infectología · Contacto de tuberculosis",
      "difficulty": "residencia",
      "src": "lancet_tbninos20",
      "vignette": "Niño de 3 años que vive con su abuelo, recién diagnosticado de tuberculosis pulmonar bacilífera. El niño está sano, con radiografía normal y <span class='hy'>prueba de infección positiva</span>. ¿Qué haces?",
      "options": [
        "Nada: está sano y la radiografía es normal",
        "Terapia preventiva para tuberculosis",
        "Tratamiento completo con 4 fármacos",
        "Repetir la prueba en un año"
      ],
      "correct": 1,
      "whyCorrect": "Los niños menores de 5 años expuestos e infectados tienen el mayor riesgo: sin terapia preventiva, cerca del 19 % desarrolla tuberculosis en 2 años. La terapia preventiva tuvo una efectividad del 91 % en los niños con infección.",
      "pearl": "En los niños expuestos, la mayoría de los casos aparecen en las primeras semanas: buscar enfermedad activa antes de iniciar la preventiva.",
      "trap": "Dejar sin tratamiento a un niño pequeño infectado porque está asintomático.",
      "cita": [
        {
          "donde": "Lancet 2020, resumen en PubMed",
          "texto": "Children not receiving preventive therapy with a positive result for tuberculosis infection had significantly higher 2-year cumulative tuberculosis incidence than children with a negative result for tuberculosis infection, and this incidence was greatest among children below 5 years of age (19·0% [95% CI 8·4-37·4])."
        },
        {
          "donde": "Lancet 2020, resumen en PubMed",
          "texto": "The effectiveness of preventive therapy was 63% (adjusted HR 0·37 [95% CI 0·30-0·47]) among all exposed children, and 91% (adjusted HR 0·09 [0·05-0·15]) among those with a positive result for tuberculosis infection."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: sin terapia preventiva, cerca del 19 % de los menores de 5 años infectados enferma en 2 años.",
        "Correcta: terapia preventiva, con efectividad del 91 % en los niños con infección.",
        "No: está sano con radiografía normal; lo indicado es la terapia preventiva.",
        "No: el riesgo es mayor en los primeros años; se da terapia preventiva ya."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ped-c46",
      "tipo": "conducta",
      "topic": "Infectología · Profilaxis neonatal del VIH: alto riesgo",
      "difficulty": "dificil",
      "src": "via_vih24",
      "vignette": "Una gestante sin controles llega en trabajo de parto y su <span class='hy'>prueba de VIH sale positiva</span>. Nace una niña de <span class='hy'>39 semanas</span> y 3.100 g. ¿Qué antirretrovirales ordenas a la neonata?",
      "options": [
        "Zidovudina",
        "Zidovudina, lamivudina y nevirapina",
        "Zidovudina y lamivudina",
        "Ninguno hasta tener su carga viral ARN"
      ],
      "correct": 1,
      "whyCorrect": "Una prueba positiva intraparto define alto riesgo. Desde las 37 semanas se usan 3 medicamentos: zidovudina y lamivudina por 6 semanas, con nevirapina por 4 semanas o con raltegravir. Se inician en las primeras 6 a 12 horas.",
      "pearl": "Entre los criterios de alto riesgo: madre sin TAR o solo intraparto, carga viral detectable cerca del parto, infección aguda en la gestación, serología desconocida o prueba positiva intraparto.",
      "trap": "Dar zidovudina sola, que es el esquema del bajo riesgo.",
      "cita": [
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 10 (figura)",
          "texto": "Iniciar la profilaxis antirretroviral en las primeras 6 a 12 horas de nacido"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 15 (figura)",
          "texto": "Definición de alto riesgo para TMI de VIH. Se deben cumplir uno o más de los siguientes criterios: 1. Madres que no recibieron TAR anteparto durante la gestación. 2. Madres que solo recibieron TAR intraparto. 3. Madres que recibieron TAR anteparto e intraparto, pero con CV detectable cerca al parto (2 – 4 semanas antes del parto). 4. Madres con infección retroviral aguda durante la gestación. 5. Madres con estado serológico desconocido o con prueba positiva intraparto. 6. Recién nacido en situación de restablecimiento de derechos con primeras pruebas positivas para VIH."
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 10 (figura), rama de alto riesgo",
          "texto": ">=37 semanas … 3TC/AZT+NVP … 3TC/AZT+RAL"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 10 (figura), rama de alto riesgo",
          "texto": ">= 32 semanas y <34 semanas … AZT+3TC"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 10 (figura)",
          "texto": "Suministrar profilaxis con AZT de acuerdo con las semanas de gestación al nacimiento"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 10 (figura), rama de bajo riesgo",
          "texto": ">= 35 semanas … 4 mg/kg/dosis VO cada 12 horas por 4 semanas"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Tabla 18, esquema con nevirapina",
          "texto": "Zidovudina ● 4 mg/kg/dosis VO cada 12 horas por 6 semanas Lamivudina ● 2 mg/kg/dosis VO cada 12 horas por 6 semanas Nevirapina** ● 6 mg/kg/dosis VO cada 12 horas por 4 semanas"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: la zidovudina sin más fármacos es el esquema del bajo riesgo.",
        "Correcta: alto riesgo desde las 37 semanas: 3 medicamentos.",
        "No: en alto riesgo es el esquema de 32 a menos de 34 semanas.",
        "No: la profilaxis se inicia en las primeras 6 a 12 horas de nacido."
      ]
    },
    {
      "id": "ped-c47",
      "tipo": "conducta",
      "topic": "Infectología · Profilaxis neonatal del VIH: bajo riesgo",
      "difficulty": "residencia",
      "src": "via_vih24",
      "vignette": "Recién nacido de 39 semanas, hijo de madre con VIH que recibió terapia antirretroviral todo el embarazo, con <span class='hy'>carga viral indetectable a las 37 semanas</span>. ¿Qué profilaxis indicas?",
      "options": [
        "Zidovudina y lamivudina",
        "Zidovudina, lamivudina y raltegravir",
        "Zidovudina",
        "Ninguna; hacer seguimiento con carga viral"
      ],
      "correct": 2,
      "whyCorrect": "Es de bajo riesgo (terapia en la gestación y carga viral no detectable cerca del parto): la guía colombiana indica zidovudina oral 4 mg/kg cada 12 horas durante 4 semanas.",
      "pearl": "Bajo riesgo: madre con terapia anteparto o intraparto y carga viral no detectable 2 a 4 semanas antes del parto.",
      "trap": "Sumar fármacos del alto riesgo o no dar profilaxis.",
      "cita": [
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 14 (figura)",
          "texto": "Criterio para definir bajo riesgo para TMI de VIH: Madres que recibieron TAR anteparto o intraparto y cuya carga viral sea no detectable cerca al parto (2 - 4 semanas antes del parto)"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 10 (figura)",
          "texto": "Suministrar profilaxis con AZT de acuerdo con las semanas de gestación al nacimiento"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 10 (figura), rama de bajo riesgo",
          "texto": ">= 35 semanas … 4 mg/kg/dosis VO cada 12 horas por 4 semanas"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 10 (figura), rama de alto riesgo",
          "texto": ">=37 semanas … 3TC/AZT+NVP … 3TC/AZT+RAL"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: en el bajo riesgo se da zidovudina, sin otros fármacos.",
        "No: los 3 medicamentos son para el alto riesgo.",
        "Correcta: bajo riesgo: zidovudina.",
        "No: con bajo riesgo también se suministra profilaxis."
      ]
    },
    {
      "id": "ped-c48",
      "tipo": "diagnostico",
      "topic": "Infectología · Diagnóstico del VIH en el lactante expuesto",
      "difficulty": "dificil",
      "src": "via_vih24",
      "vignette": "Lactante menor de 3 meses, hijo de madre con VIH en tratamiento y carga viral indetectable al final del embarazo. <span class='hy'>Terminó la profilaxis antirretroviral hace 2 semanas</span>. En otra institución le hicieron una <span class='hy'>ELISA para VIH que salió reactiva</span>. ¿Qué haces?",
      "options": [
        "Confirmar con Western blot",
        "Repetir la ELISA a los 6 meses de vida",
        "Pedir carga viral ARN para VIH",
        "Iniciar tratamiento antirretroviral"
      ],
      "correct": 2,
      "whyCorrect": "Es de bajo riesgo: corresponde pedir carga viral ARN dos semanas después de terminar la profilaxis. El algoritmo diagnóstico de este grupo se guía por cargas virales, no por ELISA.",
      "pearl": "En el recién nacido de alto riesgo, la carga viral ARN o el ADN proviral también se toman en las primeras 72 horas.",
      "trap": "Tomar la ELISA reactiva como diagnóstico de infección.",
      "cita": [
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 14 (figura)",
          "texto": "Criterio para definir bajo riesgo para TMI de VIH: Madres que recibieron TAR anteparto o intraparto y cuya carga viral sea no detectable cerca al parto (2 - 4 semanas antes del parto)"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 14 (figura)",
          "texto": "Recién nacido de bajo riesgo … Tomar CV de ARN dos semanas después de terminar la profilaxis"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 14 (figura)",
          "texto": "Tomar CV ARN a los 4 meses de edad"
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 15 (figura)",
          "texto": "Recién nacido de alto riesgo … Tomar CV de ARN o ADN proviral en las primeras 72 horas de vida"
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: en este grupo se pide carga viral ARN, no Western blot.",
        "No: lo que sigue es la carga viral ARN, no otra ELISA.",
        "Correcta: carga viral ARN, 2 semanas después de la profilaxis.",
        "No: el diagnóstico de este grupo no se define con ELISA."
      ]
    },
    {
      "id": "ped-c49",
      "tipo": "conducta",
      "topic": "Infectología · Alimentación del hijo de madre con VIH",
      "difficulty": "basica",
      "src": "via_vih24",
      "vignette": "Puérpera en Colombia, con VIH, en terapia antirretroviral y con <span class='hy'>carga viral indetectable</span>, quiere amamantar a su hijo. ¿Qué le recomiendas?",
      "options": [
        "Leche materna exclusiva durante los primeros 6 meses",
        "Leche de fórmula desde el nacimiento hasta los 12 meses",
        "Leche de fórmula hasta los 6 meses y luego suspenderla",
        "Leche materna mientras el niño reciba profilaxis"
      ],
      "correct": 1,
      "whyCorrect": "La guía colombiana recomienda no dar leche materna, aunque la madre reciba tratamiento o el niño esté en profilaxis: leche de fórmula desde el nacimiento hasta los 12 meses.",
      "pearl": "El hijo de madre con VIH recibe fórmula los primeros 12 meses, sin leche materna.",
      "trap": "Permitir la lactancia porque la carga viral es indetectable.",
      "cita": [
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Algoritmo 10 (figura)",
          "texto": "Independientemente de si la madre recibe tratamiento antirretroviral o si la niña o el niño se encuentra en profilaxis antirretroviral, se recomienda no dar leche materna. Dar leche de fórmula desde el nacimiento hasta los 12 meses de edad."
        },
        {
          "donde": "Vía clínica VIH (MinSalud e IETS), Prevención en pediatría",
          "texto": "Administración exclusiva de fórmula láctea al recién nacido, desde el momento de su nacimiento hasta los 6 meses de edad y complementaria hasta los 12 meses de vida."
        }
      ],
      "verificado": "2026-12-31",
      "porOpcion": [
        "No: no se da leche materna aunque la madre esté en tratamiento.",
        "Correcta: fórmula desde el nacimiento hasta los 12 meses.",
        "No: la fórmula va hasta los 12 meses de edad.",
        "No: no se da leche materna aunque el niño reciba profilaxis."
      ]
    },
    {
      "id": "ped-c50",
      "tipo": "diagnostico",
      "topic": "Neonatología · Ictericia antes de las 24 horas",
      "difficulty": "basica",
      "src": "aap_bili",
      "vignette": "Recién nacido de 39 semanas, con lactancia materna. A las <span class='hy'>18 horas de vida</span> la enfermera nota que está ictérico. ¿Qué haces?",
      "options": [
        "Agua con dextrosa para bajar la bilirrubina",
        "Observar: es ictericia fisiológica",
        "Exponerlo al sol y revisarlo al alta",
        "Medir la bilirrubina lo antes posible"
      ],
      "correct": 3,
      "whyCorrect": "La ictericia en las primeras 24 horas obliga a medir la bilirrubina (sérica o transcutánea) cuanto antes. No se dan agua ni dextrosa para prevenir o bajar la bilirrubina.",
      "pearl": "Todo recién nacido se valora por ictericia al menos cada 12 horas hasta el alta.",
      "trap": "Llamar fisiológica a una ictericia de menos de 24 horas.",
      "cita": [
        {
          "donde": "AAP 2022, KAS 4",
          "texto": "TSB or TcB should be measured as soon as possible for infants noted to be jaundiced <24 hours after birth."
        },
        {
          "donde": "AAP 2022, KAS 2",
          "texto": "Oral supplementation with water or dextrose water should not be provided to prevent hyperbilirubinemia or decrease bilirubin concentrations."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: no se dan agua ni dextrosa para bajar la bilirrubina.",
        "No: la ictericia antes de las 24 horas no se llama fisiológica; se mide la bilirrubina.",
        "No: la ictericia antes de las 24 horas obliga a medir la bilirrubina cuanto antes.",
        "Correcta: ictericia antes de las 24 horas: medir la bilirrubina lo antes posible."
      ]
    },
    {
      "id": "ped-c51",
      "tipo": "diagnostico",
      "topic": "Neonatología · Bilirrubina transcutánea cerca del umbral",
      "difficulty": "residencia",
      "src": "aap_bili",
      "vignette": "Recién nacido de 38 semanas, sin factores de riesgo de neurotoxicidad. A las 36 horas, la <span class='hy'>bilirrubina transcutánea está 2 mg/dL por debajo</span> del umbral de fototerapia para su edad en horas. ¿Qué haces?",
      "options": [
        "Medir la bilirrubina sérica total",
        "Iniciar fototerapia con ese valor transcutáneo",
        "Dar de alta con control al mes",
        "Repetir la transcutánea en 3 días"
      ],
      "correct": 0,
      "whyCorrect": "Si la transcutánea supera el umbral o está a 3 mg/dL o menos de él (o es de 15 mg/dL o más), se mide la bilirrubina sérica total, que es la prueba que define la fototerapia.",
      "pearl": "La transcutánea tamiza; la sérica total decide el tratamiento.",
      "trap": "Tratar o dar de alta con base solo en la transcutánea.",
      "cita": [
        {
          "donde": "AAP 2022, KAS 6",
          "texto": "TSB should be measured if the TcB exceeds or is within 3 mg/dL of the phototherapy treatment threshold or if the TcB is ≥15 mg/dL."
        },
        {
          "donde": "AAP 2022, KAS 3",
          "texto": "Use TSB as the definitive diagnostic test to guide phototherapy and escalation-of-care decisions, including exchange transfusion."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "Correcta: transcutánea a 3 mg/dL o menos del umbral: medir la bilirrubina sérica total.",
        "No: la sérica total es la que define la fototerapia.",
        "No: está a 2 mg/dL del umbral; se mide la bilirrubina sérica total.",
        "No: a 3 mg/dL o menos del umbral se mide la sérica total ya."
      ]
    },
    {
      "id": "ped-c52",
      "tipo": "diagnostico",
      "topic": "Neonatología · Colestasis: ictericia prolongada",
      "difficulty": "residencia",
      "src": "aap_bili",
      "vignette": "Lactante de <span class='hy'>3 semanas y media</span>, alimentado solo con leche materna, que <span class='hy'>sigue ictérico</span>. Gana peso bien. ¿Qué pides?",
      "options": [
        "Bilirrubina total y directa",
        "Suspender la lactancia 48 horas y ver si mejora",
        "Nada: es ictericia por leche materna",
        "Iniciar fototerapia en casa"
      ],
      "correct": 0,
      "whyCorrect": "El amamantado que sigue ictérico a las 3 a 4 semanas (o el alimentado con fórmula a las 2 semanas) necesita bilirrubina total y directa para buscar colestasis patológica, como la atresia de vías biliares.",
      "pearl": "Ictericia prolongada: medir la fracción directa antes de atribuirla a la leche materna.",
      "trap": "Suspender la lactancia o tranquilizar sin medir la bilirrubina directa.",
      "cita": [
        {
          "donde": "AAP 2022, KAS 9",
          "texto": "For breastfed infants who are still jaundiced at 3 to 4 weeks of age, and for formula-fed infants who are still jaundiced at 2 weeks of age, the total and direct-reacting (or conjugated) bilirubin concentrations should be measured to identify possible pathologic cholestasis."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "Correcta: amamantado ictérico a las 3 a 4 semanas: bilirrubina total y directa.",
        "No: no se suspende la lactancia; se mide la bilirrubina directa.",
        "No: antes de atribuirla a la leche materna se mide la fracción directa.",
        "No: primero se mide la bilirrubina total y directa para buscar colestasis."
      ]
    },
    {
      "id": "ped-c53",
      "tipo": "conducta",
      "topic": "Neonatología · Encefalopatía bilirrubínica aguda",
      "difficulty": "dificil",
      "src": "aap_bili",
      "vignette": "Recién nacido de 5 días que reingresa por ictericia intensa. Está con <span class='hy'>hipertonía, arqueamiento del tronco y llanto agudo</span>. Ya está en fototerapia intensiva. ¿Qué sigue?",
      "options": [
        "Medir la bilirrubina en 12 horas para ver la tendencia",
        "Inmunoglobulina intravenosa como único tratamiento",
        "Suspender la lactancia y dar fórmula",
        "Exsanguinotransfusión urgente"
      ],
      "correct": 3,
      "whyCorrect": "Los signos de encefalopatía bilirrubínica aguda intermedia o avanzada (hipertonía, arqueamiento, retrocolis, opistótonos, llanto agudo o apneas) indican exsanguinotransfusión urgente.",
      "pearl": "Con signos neurológicos, la exsanguinotransfusión no espera al siguiente valor de bilirrubina.",
      "trap": "Seguir solo con fototerapia y controles espaciados.",
      "cita": [
        {
          "donde": "AAP 2022, KAS 22",
          "texto": "An urgent exchange transfusion should be performed for infants with signs of intermediate or advanced stages of intermediate or advanced stages of acute bilirubin encephalopathy (eg, hypertonia, arching, retrocollis, opisthotonos, high-pitched cry, or recurrent apnea)."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: con signos neurológicos no se espera al siguiente valor.",
        "No: los signos de encefalopatía indican exsanguinotransfusión urgente.",
        "No: los signos de encefalopatía indican exsanguinotransfusión urgente.",
        "Correcta: signos de encefalopatía bilirrubínica: exsanguinotransfusión urgente."
      ]
    },
    {
      "id": "ped-c54",
      "tipo": "datos",
      "topic": "Vacunación · Rotavirus: edad máxima",
      "difficulty": "residencia",
      "src": "pai_esquema26",
      "vignette": "Lactante de <span class='hy'>4 meses</span>, sano, que nunca ha sido vacunado. La madre pregunta por la vacuna contra el rotavirus. ¿Qué le dices?",
      "options": [
        "Primera dosis hoy y segunda dentro de 2 meses",
        "Una sola dosis hoy, por la edad que tiene",
        "No: ya pasó la edad de la primera dosis",
        "Solo si ha tenido diarrea en el último mes"
      ],
      "correct": 2,
      "whyCorrect": "La primera dosis de rotavirus se aplica como máximo hasta los 3 meses y 21 días; sin primera dosis no hay segunda. A los 4 meses ya no se inicia.",
      "pearl": "Rotavirus: primera dosis hasta 3 meses 21 días; segunda hasta 11 meses 29 días.",
      "trap": "Iniciar el rotavirus tarde para «ponerse al día», como con las demás vacunas.",
      "cita": [
        {
          "donde": "Esquema de vacunación de Colombia (memoficha MinSalud, julio 2026), nota 2",
          "texto": "Rotavirus: Primera dosis entre 2 meses y máximo hasta 3 meses 21 dias y segunda dosis hasta 11 meses 29 dias. Sin primera no hay segunda dosis."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la primera dosis se aplica como máximo hasta los 3 meses y 21 días.",
        "No: la primera dosis se aplica como máximo hasta los 3 meses y 21 días.",
        "Correcta: ya pasó la edad máxima de la primera dosis.",
        "No: la limitante es la edad máxima de la primera dosis."
      ]
    },
    {
      "id": "ped-c55",
      "tipo": "datos",
      "topic": "Vacunación · Influenza: primovacunación",
      "difficulty": "residencia",
      "src": "pai_esquema26",
      "vignette": "Niño de <span class='hy'>2 años</span> que <span class='hy'>nunca ha recibido vacuna contra la influenza</span>. ¿Qué esquema le aplicas?",
      "options": [
        "2 dosis con 4 semanas de intervalo",
        "Una dosis y refuerzo dentro de un año",
        "Una sola dosis, por ser mayor de 1 año",
        "Ninguna: la vacuna es solo hasta los 12 meses"
      ],
      "correct": 0,
      "whyCorrect": "Sin primovacunación previa, entre los 6 y los 35 meses se garantizan 2 dosis con 4 semanas de intervalo. Con primovacunación, basta una dosis anual hasta los 5 años.",
      "pearl": "Primovacunación contra influenza = 2 dosis de la misma cepa.",
      "trap": "Dar una sola dosis a un niño de 6 a 35 meses nunca vacunado.",
      "cita": [
        {
          "donde": "Esquema de vacunación de Colombia (memoficha MinSalud, julio 2026), nota 3",
          "texto": "Influenza: Se considera primovacunación a la aplicación de 2 dosis de la misma cepa. Sin antecedente de primovacunación, entre los 6 a 35 meses se deben garantizar 2 dosis en intervalo de 4 semanas."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "Correcta: sin primovacunación, de 6 a 35 meses: 2 dosis con 4 semanas de intervalo.",
        "No: la primovacunación son 2 dosis con 4 semanas de intervalo.",
        "No: sin primovacunación, de 6 a 35 meses se dan 2 dosis.",
        "No: entre los 6 y los 35 meses se vacuna; sin primovacunación, 2 dosis."
      ]
    },
    {
      "id": "ped-c56",
      "tipo": "conducta",
      "topic": "Vacunación · Triple viral: esquema atrasado",
      "difficulty": "basica",
      "src": "pai_jornada26",
      "vignette": "Niña de <span class='hy'>3 años</span> con carné que muestra <span class='hy'>solo una dosis de triple viral</span>, aplicada a los 12 meses. No recibió la de los 18 meses. ¿Qué haces?",
      "options": [
        "Reiniciar el esquema con dos dosis nuevas",
        "Nada: una dosis basta después de los 2 años",
        "Esperar a los 5 años para la segunda dosis",
        "Aplicar hoy la segunda dosis"
      ],
      "correct": 3,
      "whyCorrect": "Todos los niños de 1 a 10 años deben tener 2 dosis de triple viral. No se reinician esquemas: se cuenta la dosis previa y se aplica la que falta.",
      "pearl": "La segunda dosis de triple viral va a los 18 meses; si falta, se aplica en el primer contacto.",
      "trap": "Reiniciar el esquema en lugar de completarlo.",
      "cita": [
        {
          "donde": "Lineamiento de la Primera Jornada Nacional de Vacunación 2026 (MinSalud), consideración técnica 8",
          "texto": "Todos los niños de 1 a 10 años deben tener 2 dosis de triple viral"
        },
        {
          "donde": "Esquema de vacunación de Colombia (memoficha MinSalud, julio 2026)",
          "texto": "No está indicado reiniciar esquemas de vacunación, se debe revisar el antecedente vacunal."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: no se reinician esquemas; se aplica la dosis que falta.",
        "No: de 1 a 10 años se necesitan 2 dosis de triple viral.",
        "No: la dosis que falta se aplica en el primer contacto.",
        "Correcta: se aplica hoy la segunda dosis, sin reiniciar."
      ]
    },
    {
      "id": "ped-c57",
      "tipo": "datos",
      "topic": "Vacunación · VPH en inmunosuprimidos",
      "difficulty": "dificil",
      "src": "pai_jornada26",
      "vignette": "Niña de 11 años con <span class='hy'>lupus en tratamiento inmunosupresor</span>. Sus padres preguntan por la vacuna contra el VPH. ¿Qué esquema corresponde?",
      "options": [
        "Una sola dosis, por su edad",
        "Dos dosis, a los 0 y 6 meses",
        "Tres dosis, a los 0, 2 y 6 meses",
        "No se aplica mientras esté inmunosuprimida"
      ],
      "correct": 1,
      "whyCorrect": "Las niñas, niños y adolescentes sanos de 9 a 17 años reciben una sola dosis; los inmunosuprimidos de la misma edad reciben 2 dosis, a los 0 y 6 meses.",
      "pearl": "VPH en Colombia: dosis única de 9 a 17 años; 2 dosis si hay inmunosupresión.",
      "trap": "Aplicar la dosis única también a la paciente inmunosuprimida.",
      "cita": [
        {
          "donde": "Lineamiento de la Primera Jornada Nacional de Vacunación 2026 (MinSalud), consideración técnica 7",
          "texto": "se define esquema de una única dosis en niñas niños y adolescentes sanos de 9 a 17 años y 2 dosis en población inmunosuprimida de la misma edad"
        },
        {
          "donde": "Esquema de vacunación de Colombia (memoficha MinSalud, julio 2026), nota 6",
          "texto": "VPH: Personas Inmunocomprometidas deben recibir 2 dosis a los 0 y 6 meses."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: la dosis única es para los sanos de 9 a 17 años; con inmunosupresión son 2 dosis.",
        "Correcta: en inmunosuprimidos de la misma edad, 2 dosis a los 0 y 6 meses.",
        "No: MinSalud indica para los inmunocomprometidos 2 dosis (0 y 6 meses), no 3.",
        "No: la inmunosupresión no la excluye; cambia el esquema a 2 dosis."
      ]
    },
    {
      "id": "ped-c58",
      "tipo": "conducta",
      "topic": "Vacunación · Pentavalente: esquema acortado por tosferina",
      "difficulty": "residencia",
      "src": "pai_jornada26",
      "vignette": "Lactante sano de <span class='hy'>6 semanas de vida</span>, sin vacunas después de las del recién nacido. Hay brote de tosferina en el país y rige el esquema acortado. ¿Qué haces con la pentavalente?",
      "options": [
        "Aplicar hoy la primera dosis",
        "Esperar a los 2 meses para la primera dosis",
        "Aplicar solo la Tdap a la madre y esperar",
        "Esperar a los 3 meses y aplicar dos dosis juntas"
      ],
      "correct": 0,
      "whyCorrect": "En el esquema acortado la pentavalente (o hexavalente) se inicia desde las 6 semanas de vida (1,5 meses), con 6 semanas entre dosis.",
      "pearl": "Esquema acortado: 1,5, 3 y 4,5 meses; los refuerzos siguen a los 18 meses y a los 5 años. Es transitorio, mientras dure el brote.",
      "trap": "Esperar a los 2 meses como en el esquema habitual durante el brote.",
      "cita": [
        {
          "donde": "Lineamiento de la Primera Jornada Nacional de Vacunación 2026 (MinSalud), consideración técnica 1",
          "texto": "El esquema acortado consiste en administrar las dosis de la vacuna pentavalente o hexavalente (según corresponda) con un intervalo de 6 semanas entre cada aplicación, iniciando a partir de los 1.5 meses de edad, es decir, desde las 6 semanas de vida."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "Correcta: en el esquema acortado se inicia desde las 6 semanas de vida.",
        "No: en el esquema acortado no se espera a los 2 meses.",
        "No: en el esquema acortado se vacuna al lactante desde las 6 semanas.",
        "No: el esquema acortado se inicia a las 6 semanas, con 6 semanas entre dosis."
      ]
    },
    {
      "id": "ped-c59",
      "tipo": "datos",
      "topic": "Vacunación · Pentavalente: refuerzos en el esquema acortado",
      "difficulty": "dificil",
      "src": "pai_jornada26",
      "vignette": "Lactante que recibió la pentavalente a la <span class='hy'>1,5 meses, 3 meses y 4,5 meses</span> por el esquema acortado. La madre pregunta si los refuerzos también se adelantan. ¿Qué le dices?",
      "options": [
        "Sí: el primer refuerzo va a los 12 meses",
        "Sí: ambos refuerzos se adelantan 6 semanas",
        "No: siguen a los 18 meses y a los 5 años",
        "No necesita refuerzos con tres dosis tempranas"
      ],
      "correct": 2,
      "whyCorrect": "El acortamiento solo cambia las tres primeras dosis; el primer y segundo refuerzo se mantienen a los 18 meses y a los 5 años.",
      "pearl": "Lo que se acorta es el intervalo entre las tres primeras dosis (6 semanas), no los refuerzos.",
      "trap": "Adelantar también los refuerzos.",
      "cita": [
        {
          "donde": "Lineamiento de la Primera Jornada Nacional de Vacunación 2026 (MinSalud), consideración técnica 1",
          "texto": "Se mantienen las edades de aplicación del primer y segundo refuerzo a los 18 meses y cinco años con pentavalente y DPT"
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: los refuerzos se mantienen a los 18 meses y a los 5 años.",
        "No: el acortamiento solo cambia las tres primeras dosis.",
        "Correcta: los refuerzos siguen a los 18 meses y a los 5 años.",
        "No: los refuerzos se mantienen a los 18 meses y a los 5 años."
      ]
    },
    {
      "id": "ped-c60",
      "tipo": "conducta",
      "topic": "Vacunación · Hexavalente en menores de 1.500 g",
      "difficulty": "dificil",
      "src": "pai_jornada26",
      "vignette": "Prematuro de 30 semanas que nació en marzo de 2025 con <span class='hy'>1.200 g</span>. Va a iniciar el esquema y no ha recibido pentavalente ni hexavalente. ¿Qué vacuna le corresponde por el PAI?",
      "options": [
        "Pentavalente, igual que los nacidos a término",
        "Ninguna hasta que pese más de 2.500 g",
        "Hexavalente solo si paga por fuera del PAI",
        "Hexavalente acelular del PAI"
      ],
      "correct": 3,
      "whyCorrect": "Desde 2025 el PAI incluye la hexavalente acelular para niños con peso al nacer menor de 1.500 g, nacidos desde el 1 de enero de 2025 y sin vacunación previa con hexavalente o pentavalente.",
      "pearl": "Peso al nacer < 1.500 g → hexavalente acelular del PAI, prematuro o a término.",
      "trap": "Diferir la vacunación del prematuro hasta que gane peso.",
      "cita": [
        {
          "donde": "Lineamiento de la Primera Jornada Nacional de Vacunación 2026 (MinSalud), consideración técnica 3",
          "texto": "Población infantil con peso al nacer menor a 1.500 gramos, que sean prematuros o a término, nacidos a partir del 1 de enero de 2025 sin antecedente de vacunación con hexavalente o pentavalente."
        }
      ],
      "verificado": "2026-11-23",
      "porOpcion": [
        "No: con peso al nacer menor de 1.500 g le corresponde la hexavalente acelular.",
        "No: no se difiere; le corresponde la hexavalente acelular del PAI.",
        "No: la hexavalente acelular está incluida en el PAI para su caso.",
        "Correcta: peso al nacer menor de 1.500 g desde 2025: hexavalente acelular del PAI."
      ]
    },
    {
      "id": "ped-c65",
      "tipo": "datos",
      "topic": "Dermatología · Acné: antibiótico oral",
      "difficulty": "residencia",
      "src": "euroguiderm_acne26",
      "vignette": "Adolescente de 16 años con <span class='hy'>acné papulopustuloso</span> que recibe <span class='hy'>doxiciclina oral desde hace 3 meses</span> con buena respuesta. La madre pregunta si la sigue «un año más para que no vuelva». ¿Qué le dices?",
      "options": [
        "Seguirla un año más: así no vuelve el acné",
        "No pasar de 3 meses de antibiótico",
        "Cambiarla a minociclina, que es más segura",
        "Mantenerla 12 meses solo durante los meses de mayor actividad del acné"
      ],
      "correct": 1,
      "whyCorrect": "Se recomienda limitar el antibiótico sistémico para el acné a 3 meses; prolongarlo debe ser excepcional por el riesgo de resistencia. Doxiciclina y limeciclina se prefieren sobre minociclina y tetraciclina.",
      "pearl": "Los ensayos de antibiótico oral en acné duran sobre todo 12 semanas.",
      "trap": "Mantener el antibiótico oral meses o años.",
      "cita": [
        {
          "donde": "EuroGuiDerm acné, actualización 2026, duración del antibiótico",
          "texto": "It is emphasized that systemic antibiotic treatment beyond 3 months should remain exceptional and should be carefully weighed against the risk of resistance."
        },
        {
          "donde": "EuroGuiDerm acné, actualización 2026, elección del antibiótico",
          "texto": "Doxycycline and lymecycline can be recommended in preference to minocycline and tetracycline."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el antibiótico sistémico para el acné se limita a 3 meses.",
        "Correcta: limitar el antibiótico sistémico a 3 meses.",
        "No: la doxiciclina se prefiere sobre la minociclina.",
        "No: los antibióticos orales se limitan a unos 3 meses por el riesgo de resistencia."
      ]
    },
    {
      "id": "ped-c66",
      "tipo": "conducta",
      "topic": "Dermatología · Dermatitis atópica: corticoide sistémico",
      "difficulty": "residencia",
      "src": "euroguiderm_ae25",
      "vignette": "Niño de 8 años con <span class='hy'>dermatitis atópica moderada a grave</span>. Mejoró mucho con un ciclo corto de prednisolona y los padres piden <span class='hy'>dejarla de forma continua</span>. ¿Qué les dices?",
      "options": [
        "Seguirla meses para mantener la remisión",
        "No: no da remisión y el rebote es común",
        "Seguirla, pero solo en días alternos",
        "Cambiarla por un corticoide de depósito"
      ],
      "correct": 1,
      "whyCorrect": "La guía recomienda no usar corticoides sistémicos a largo plazo en la dermatitis atópica: en niños y adultos no inducen remisión duradera y el rebote rápido es frecuente.",
      "pearl": "Todo tratamiento sistémico se combina con emolientes y, cuando haga falta, antiinflamatorio tópico.",
      "trap": "Mantener el corticoide oral porque mejoró rápido.",
      "cita": [
        {
          "donde": "EuroGuiDerm dermatitis atópica, actualización 2025, glucocorticoides sistémicos",
          "texto": "We recommend against the long-term use of systemic glucocorticosteroids in AE patients."
        },
        {
          "donde": "EuroGuiDerm dermatitis atópica, actualización 2025, glucocorticoides sistémicos",
          "texto": "In studies conducted on children and adults, systemic glucocorticosteroids do not induce long-term remission and swift rebound is common."
        }
      ],
      "verificado": "2026-11-25",
      "porOpcion": [
        "No: el corticoide sistémico no induce remisión duradera y el rebote rápido es frecuente.",
        "Correcta: la guía recomienda no usarlo a largo plazo: no da remisión y el rebote es común.",
        "No: en días alternos sigue siendo uso a largo plazo, que la guía desaconseja.",
        "No: el de depósito también es corticoide sistémico a largo plazo."
      ]
    },
    {
      "id": "ped-c67",
      "tipo": "diagnostico",
      "topic": "Infectología · Dengue: caso sospechoso en niños",
      "difficulty": "basica",
      "src": "ops_dengue24",
      "vignette": "Niño de 3 años que vive en Villavicencio, con <span class='hy'>fiebre de 3 días sin foco aparente</span>. No tiene exantema, vómito ni dolor retroorbitario. El examen físico es normal. ¿Cómo lo clasificas?",
      "options": [
        "Fiebre sin foco: hemocultivo y antibiótico",
        "No es dengue: le faltan dos manifestaciones",
        "Caso sospechoso de dengue",
        "Hay que esperar el exantema para sospecharlo"
      ],
      "correct": 2,
      "whyCorrect": "En general, el caso sospechoso exige fiebre aguda, habitualmente de 2 a 7 días, y dos o más manifestaciones (náusea o vómito, exantema, cefalea o dolor retroorbitario, mialgia o artralgia, petequias o torniquete positivo, leucopenia). En el menor de 5 años que vive o viajó a zona de transmisión basta la fiebre aguda sin foco aparente.",
      "pearl": "Ser caso sospechoso obliga a clasificar la gravedad y el grupo de manejo, aunque todavía no haya confirmación por laboratorio.",
      "trap": "Aplicar al menor de 5 años la definición general y descartar el dengue por falta de síntomas.",
      "cita": [
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Definición de caso sospechoso",
          "texto": "También se considera caso sospechoso a todo niño menor de 5 años que reside o haya viajado en los últimos 14 días a una zona con transmisión de dengue que presenta cuadro febril agudo o historia de fiebre, por lo general, de 2 a 7 días de evolución, sin foco aparente."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: en zona de dengue, la fiebre aguda sin foco en un menor de 5 años ya es caso sospechoso.",
        "No: a los 3 años no se exigen las dos manifestaciones; basta la fiebre sin foco.",
        "Correcta: menor de 5 años de zona de transmisión con fiebre aguda sin foco aparente: caso sospechoso.",
        "No: no hace falta exantema; basta la fiebre aguda sin foco."
      ]
    },
    {
      "id": "ped-c68",
      "tipo": "diagnostico",
      "topic": "Infectología · Dengue en el lactante",
      "difficulty": "residencia",
      "src": "ops_dengue24",
      "vignette": "Lactante de <span class='hy'>9 meses</span> con dengue en el día 3, sin signos de alarma. Recibe bien el seno y orina cada 4 horas. La madre puede volver al hospital. ¿En qué grupo de manejo está?",
      "options": [
        "Grupo A: manejo en casa con control diario",
        "Grupo B1: remisión para observación",
        "Grupo B2: líquidos intravenosos",
        "Grupo C: cuidado intensivo"
      ],
      "correct": 1,
      "whyCorrect": "Aunque tolera la vía oral y orina, tener 1 año o menos es una condición asociada que lo saca del grupo A. Pasa al grupo B1: posible remisión a un hospital o unidad de dengue. Las otras condiciones de B1 incluyen embarazo, 65 años o más, comorbilidades y riesgo social.",
      "pearl": "B2 es para el dengue con signos de alarma (líquidos IV) y C para el dengue grave.",
      "trap": "Mandarlo a casa porque está hidratado: la edad sola lo hace de riesgo.",
      "cita": [
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Grupo B1",
          "texto": "Clasificados como dengue sin signos de alarma, pero presentan una enfermedad o condición asociada: • Embarazo • ≤ 1 año • ≥ 65 años"
        },
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Grupo B1",
          "texto": "Posible remisión a hospital (o unidades de dengue) para manejo del dengue y de la afección asociada."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: tener 1 año o menos es una condición asociada que lo saca del grupo A.",
        "Correcta: tener 1 año o menos lo pasa al grupo B1: remisión para observación.",
        "No: B2 es para el dengue con signos de alarma, y no los tiene.",
        "No: C es para el dengue grave."
      ]
    },
    {
      "id": "ped-c69",
      "tipo": "conducta",
      "topic": "Infectología · Dengue: fiebre en casa",
      "difficulty": "basica",
      "src": "ops_dengue24",
      "vignette": "Niña de 8 años, 25 kg, con dengue sin signos de alarma en manejo en casa (grupo A). La madre pregunta qué le da para la fiebre. ¿Qué indicas?",
      "options": [
        "Ibuprofeno 10 mg/kg cada 8 h",
        "Ácido acetilsalicílico cada 6 h",
        "Naproxeno 5 mg/kg cada 12 h",
        "Acetaminofén 10 mg/kg cada 6 h"
      ],
      "correct": 3,
      "whyCorrect": "En el grupo A la OPS indica acetaminofén por vía oral, 10 mg/kg cada 6 horas en niños, con medios físicos y abundantes líquidos orales. La aspirina y los antiinflamatorios no esteroideos no se recomiendan por el riesgo de sangrado y la trombocitopenia.",
      "pearl": "La OPS acepta también metamizol 10 mg/kg cada 6 h como alternativa en niños.",
      "trap": "Dar ibuprofeno porque «baja mejor la fiebre».",
      "cita": [
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Grupo A",
          "texto": "Niños: acetaminofén V.O 10mg/kg cada 6 h."
        },
        {
          "donde": "Dengue: A Growing Problem With New Interventions, Pediatrics 2022;149(6):e2021055522, Case Management",
          "texto": "because of the risk of bleeding and thrombocytopenia, aspirin and nonsteroidal anti-inflammatory drugs are not recommended."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: los antiinflamatorios no esteroideos no se recomiendan por el riesgo de sangrado.",
        "No: la aspirina no se recomienda por el riesgo de sangrado y la trombocitopenia.",
        "No: el naproxeno es un antiinflamatorio no esteroideo; no se recomienda.",
        "Correcta: acetaminofén 10 mg/kg cada 6 horas, con medios físicos y líquidos."
      ]
    },
    {
      "id": "ped-c70",
      "tipo": "conducta",
      "topic": "Infectología · Dengue con signos de alarma en niños",
      "difficulty": "residencia",
      "src": "ops_dengue24",
      "vignette": "Niño de 10 años, 30 kg, previamente sano, en el día 5 de dengue. La fiebre cedió ayer y ahora tiene <span class='hy'>dolor abdominal intenso y vómito persistente</span>. PA 100/65 mmHg, llenado capilar de 2 s. ¿Cómo inicias los líquidos según la OPS?",
      "options": [
        "Cristaloide 10 mL/kg en 1 hora y reevaluar",
        "Bolo de 20 mL/kg en 15 minutos",
        "Suero oral a libre demanda y control en 24 horas",
        "Coloide 10 mL/kg de entrada por la hemoconcentración"
      ],
      "correct": 0,
      "whyCorrect": "Tiene signos de alarma sin choque y sin comorbilidad: grupo B2. La OPS inicia con cristaloide (Hartmann o solución salina 0,9 %) a 10 mL/kg en 1 hora y reevalúa. Si mejora, baja a 5–7 mL/kg/h; si no, repite la carga de 10 mL/kg hasta 3 veces antes de manejarlo como dengue grave.",
      "pearl": "Otras fuentes (seminario del Lancet 2024) empiezan con 5–7 mL/kg/h. Para el examen en Colombia, la referencia habitual es la OPS.",
      "trap": "Pasar 20 mL/kg en 15 minutos a un paciente sin choque: ese bolo es para el grupo C.",
      "cita": [
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Líquidos en dengue con signos de alarma (grupo B2)",
          "texto": "Administrar una carga de solución cristaloide (Hartman o solución salina normal 0.9%) 10ml/kg en 1 h."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "Correcta: grupo B2: cristaloide 10 mL/kg en 1 hora y reevaluar.",
        "No: el bolo de 20 mL/kg en 15 minutos es para el choque (grupo C).",
        "No: con signos de alarma va al grupo B2, con líquidos intravenosos.",
        "No: la OPS inicia con cristaloide (Hartmann o solución salina 0,9 %)."
      ]
    },
    {
      "id": "ped-c71",
      "tipo": "conducta",
      "topic": "Infectología · Dengue: después de la primera carga",
      "difficulty": "residencia",
      "src": "ops_dengue24",
      "vignette": "Niña de 12 años con dengue con signos de alarma recibió cristaloide 10 mL/kg en 1 hora. <span class='hy'>El dolor abdominal cedió, orina bien y los signos vitales se estabilizaron</span>. ¿Qué sigue?",
      "options": [
        "Repetir la carga de 10 mL/kg",
        "Suspender los líquidos y dar la vía oral",
        "Bajar a 5–7 mL/kg/h por 2–4 h",
        "Pasar un bolo de 20 mL/kg"
      ],
      "correct": 2,
      "whyCorrect": "Con mejoría clínica después de la primera carga se reduce el goteo a 5–7 mL/kg/h por 2–4 horas, con monitoreo horario. Si sigue mejorando, se baja a 3–5 y luego a 2–4 mL/kg/h por 24–48 horas (la OPS indica 2). La carga se repite solo si no mejora.",
      "pearl": "La mejoría se ve en la desaparición de los signos de alarma, signos vitales estables, diuresis normal o aumentada y hematocrito que baja en un paciente estable.",
      "trap": "Cortar los líquidos de golpe en plena fase crítica.",
      "cita": [
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Líquidos en dengue con signos de alarma (grupo B2)",
          "texto": "Reducir goteo a 5 a 7 ml/kg/h y continúe por 2-4 h."
        },
        {
          "donde": "Abordaje inicial del paciente con dengue en el servicio de urgencias, Iatreia 2025;38(4):717-728, Figura 1",
          "texto": "Goteo a 5-7 ml/kg/h por 2-4 horas; después a 3-5 ml/kg/h por 2-4 horas; después 2-4 ml/kg/h por 24-48 horas."
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: la carga se repite solo si no mejora.",
        "No: no se cortan los líquidos de golpe en plena fase crítica.",
        "Correcta: con mejoría se baja a 5–7 mL/kg/h por 2–4 horas.",
        "No: con mejoría se reduce el goteo; el bolo de 20 mL/kg es para el choque."
      ]
    },
    {
      "id": "ped-c72",
      "tipo": "conducta",
      "topic": "Infectología · Choque por dengue en niños",
      "difficulty": "residencia",
      "src": "ops_dengue24",
      "vignette": "Niño de 7 años, 22 kg, en el día 5 de dengue. Está frío, con <span class='hy'>PA 90/74 mmHg, FC 140 y llenado capilar de 4 s</span>. ¿Qué haces primero?",
      "options": [
        "Cristaloide 10 mL/kg en 1 hora",
        "Transfundir plaquetas",
        "Cristaloide 20 mL/kg en 15–30 minutos",
        "Furosemida por el riesgo de sobrecarga"
      ],
      "correct": 2,
      "whyCorrect": "Tiene choque por extravasación de plasma: presión de pulso de 16 mmHg (menor de 20), taquicardia y llenado capilar lento. Es grupo C: ABC, oxígeno y cristaloide 20 mL/kg en 15–30 minutos; se reevalúa y, si persiste el choque, se repite el bolo.",
      "pearl": "En el choque por dengue la presión arterial sistólica puede ser normal al principio: lo que baja primero es la presión de pulso.",
      "trap": "Esperar la hipotensión para tratar el choque.",
      "cita": [
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Líquidos en choque por dengue grave (grupo C)",
          "texto": "Administrar solución cristaloide (Hartman o solución salina normal 0.9%) 20ml/kg en 15-30 min."
        },
        {
          "donde": "Severe dengue in the intensive care unit, J Intensive Med 2024;4:16-33, Clinical manifestations",
          "texto": "shock – defined as tachycardia, narrowing of the pulse pressure (a difference in systolic and diastolic pressure less than 20 mmHg), delayed capillary filling, and hypotension"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: tiene choque; 10 mL/kg en 1 hora es para el dengue con signos de alarma sin choque.",
        "No: el choque es por extravasación de plasma; se trata con cristaloide.",
        "Correcta: grupo C: cristaloide 20 mL/kg en 15–30 minutos y reevaluar.",
        "No: está en choque y necesita líquidos: cristaloide 20 mL/kg."
      ]
    },
    {
      "id": "ped-c73",
      "tipo": "datos",
      "topic": "Infectología · Signos de alarma del dengue",
      "difficulty": "basica",
      "src": "ops_dengue24",
      "vignette": "Niña de 9 años en el día 4 de dengue. ¿Cuál de estos hallazgos <span class='hy'>NO</span> es un signo de alarma?",
      "options": [
        "Hepatomegalia de 3 cm bajo el reborde costal",
        "Prueba del torniquete positiva",
        "Sangrado de encías",
        "Letargo"
      ],
      "correct": 1,
      "whyCorrect": "Las petequias o la prueba del torniquete positiva son parte de la definición del dengue sin signos de alarma. Los signos de alarma son: dolor abdominal intenso o a la palpación, vómitos persistentes, acumulación de líquidos, sangrado de mucosas, letargo o irritabilidad, hipotensión postural, hepatomegalia mayor de 2 cm y hematocrito en ascenso progresivo.",
      "pearl": "Los signos de alarma suelen aparecer cerca de la caída de la fiebre: es el inicio de la fase crítica.",
      "trap": "Tomar las petequias como signo de alarma y hospitalizar por eso solo.",
      "cita": [
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Clasificación de gravedad",
          "texto": "Petequias o prueba del torniquete (+)"
        },
        {
          "donde": "OPS, Algoritmos para el manejo clínico de los casos de dengue, 2024, Clasificación de gravedad (signos de alarma)",
          "texto": "7.Hepatomegalia >2 cm 8.Aumento progresivo del hematocrito"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: la hepatomegalia mayor de 2 cm es signo de alarma.",
        "Correcta: no es signo de alarma; es parte del dengue sin signos de alarma.",
        "No: el sangrado de mucosas es signo de alarma.",
        "No: el letargo es signo de alarma."
      ]
    },
    {
      "id": "ped-c74",
      "tipo": "conducta",
      "topic": "Infectología · Dengue: criterios de alta",
      "difficulty": "residencia",
      "src": "cdc_dengue24",
      "vignette": "Niño de 11 años hospitalizado por dengue con signos de alarma, en el día 7. <span class='hy'>Lleva 24 horas sin fiebre, pero con acetaminofén</span>; come bien y orina normal. Plaquetas de 60.000 a 85.000 en 24 h; ya no recibe líquidos IV y el hematocrito está estable. ¿Le das el alta?",
      "options": [
        "Sí: plaquetas en ascenso y hematocrito estable sin LEV",
        "Sí: ya come y orina bien",
        "No: debe estar 48 h sin fiebre ni antipiréticos",
        "No: debe tener más de 100.000 plaquetas"
      ],
      "correct": 2,
      "whyCorrect": "Para el alta se necesitan las dos cosas: criterios clínicos (48 horas sin fiebre sin antipiréticos y mejoría del estado general) y de laboratorio (plaquetas en ascenso y hematocrito estable sin líquidos IV). Cumple los de laboratorio, pero su fiebre controlada con acetaminofén no cuenta.",
      "pearl": "No hay un número de plaquetas para el alta: importa la tendencia ascendente.",
      "trap": "Contar como «sin fiebre» la que está controlada con antipiréticos.",
      "cita": [
        {
          "donde": "CDC, Manejo de casos de dengue (guía de bolsillo), 2024, Criterios para el alta de grupos B1, B2 y C",
          "texto": "Ausencia de fiebre por 48 horas sin administrar antipiréticos"
        },
        {
          "donde": "CDC, Manejo de casos de dengue (guía de bolsillo), 2024, Criterios para el alta de grupos B1, B2 y C",
          "texto": "Tendencia al aumento en el recuento de plaquetas"
        },
        {
          "donde": "CDC, Manejo de casos de dengue (guía de bolsillo), 2024, Criterios para el alta de grupos B1, B2 y C",
          "texto": "Hematocrito estable sin administrar líquidos intravenosos"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "No: cumple el laboratorio, pero faltan 48 horas sin fiebre y sin antipiréticos.",
        "No: comer y orinar bien no basta; faltan 48 horas sin fiebre y sin antipiréticos.",
        "Correcta: la fiebre controlada con acetaminofén no cuenta: faltan 48 h sin fiebre ni antipiréticos.",
        "No: no hay un número de plaquetas para el alta; importa la tendencia ascendente."
      ]
    },
    {
      "id": "ped-c75",
      "tipo": "conducta",
      "topic": "Urgencias pediátricas · Atragantamiento en el lactante (AHA 2025)",
      "difficulty": "dificil",
      "src": "aha_rcp",
      "vignette": "Una madre llega con su bebé de 8 meses que se ahoga con un trozo de banano: <span class='hy'>no emite sonidos y tiene los labios morados</span>, pero está despierto. Ya lo tienes boca abajo sobre tu antebrazo y le diste 5 golpes en la espalda. ¿Qué alternas con los golpes?",
      "options": [
        "5 compresiones torácicas con el talón de una mano",
        "5 compresiones abdominales suaves con dos dedos juntos",
        "Dos respiraciones boca a boca y nariz, y repetir golpes",
        "Nada más: solo golpes en la espalda hasta que llore"
      ],
      "correct": 0,
      "whyCorrect": "En el lactante con obstrucción grave se alternan ciclos de 5 golpes en la espalda con 5 compresiones torácicas hasta que salga el objeto o pierda la conciencia. Las compresiones abdominales no se recomiendan en lactantes por el riesgo de lesionar órganos abdominales. Las compresiones torácicas se hacen con el talón de una mano.",
      "pearl": "Lactante con obstrucción grave: compresiones torácicas con el talón de una mano (técnica nueva de 2025).",
      "trap": "Hacer compresiones abdominales en un lactante.",
      "cita": [
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Pediatric BLS · Foreign-Body Airway Obstruction",
          "texto": "2025 (Updated): For infants with severe FBAO, repeated cycles of 5 back blows alternating with 5 chest thrusts should be performed until the object is expelled or the infant becomes unresponsive."
        },
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Pediatric BLS · Foreign-Body Airway Obstruction",
          "texto": "Why: Abdominal thrusts are not recom- mended for infants, given the potential to cause abdominal organ injury."
        },
        {
          "donde": "Highlights of the 2025 AHA Guidelines for CPR and ECC, Pediatric BLS · Foreign-Body Airway Obstruction",
          "texto": "The heel-of-1-hand technique for chest thrusts is now recommended for infants with severe FBAO."
        }
      ],
      "verificado": "2026-11-26",
      "porOpcion": [
        "Correcta: en el lactante se alternan con 5 compresiones torácicas, con el talón de una mano.",
        "No: las compresiones abdominales no se recomiendan en lactantes por el riesgo de lesión abdominal.",
        "No: mientras está consciente se alternan golpes en la espalda y compresiones torácicas hasta que salga el objeto.",
        "No: los golpes se alternan con 5 compresiones torácicas, en ciclos repetidos."
      ]
    },
    {
      "id": "ped-c76",
      "tipo": "datos",
      "topic": "Reanimación pediátrica · Compresiones en el lactante (ILCOR 2026)",
      "difficulty": "basica",
      "src": "ilcor26",
      "vignette": "Lactante de 5 meses en paro cardiaco. Estás capacitando al personal de enfermería del servicio de pediatría. ¿Qué profundidad de compresión les enseñas?",
      "options": [
        "Al menos un tercio del diámetro, unos 4 cm",
        "Unos 5 a 6 cm, igual que en el adulto",
        "Al menos la mitad del diámetro, unos 6 cm",
        "Al menos 2 cm, para no lesionar el hígado"
      ],
      "correct": 0,
      "whyCorrect": "ILCOR sugiere comprimir el tórax del lactante al menos un tercio de su diámetro anteroposterior, unos 4 cm; en el niño, al menos un tercio, unos 5 cm. La frecuencia puede ser de 100 a 120 por minuto, como en el adulto.",
      "pearl": "Profundidad: lactante, un tercio del tórax (unos 4 cm); niño, un tercio (unos 5 cm). Frecuencia: 100 a 120 por minuto.",
      "trap": "Comprimir con miedo y quedarse corto en la profundidad.",
      "cita": [
        {
          "donde": "ILCOR 2026 CoSTR, BLS/PLS: compresiones en lactantes y niños",
          "texto": "We suggest that rescuers compress the chests of infants by at least one third the anteroposterior dimension, or approximately 1½ inches (4 cm)."
        },
        {
          "donde": "ILCOR 2026 CoSTR, BLS/PLS: compresiones en lactantes y niños",
          "texto": "approximately 2 inches (5 cm) (weak recommen-dation, very low–quality evidence). 2026 Good Practice Statement (New) The target for manual chest compression rate may be 100 to 120/ min for infants and children in cardiac arrest (good practice statement)."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: al menos un tercio del diámetro anteroposterior, unos 4 cm.",
        "No: unos 5 cm es en el niño; en el lactante, unos 4 cm.",
        "No: la profundidad recomendada es de al menos un tercio del diámetro, unos 4 cm; comprimir la mitad aumenta el riesgo de lesión.",
        "No: 2 cm es insuficiente; se comprime al menos un tercio del diámetro, unos 4 cm."
      ]
    },
    {
      "id": "ped-c77",
      "tipo": "datos",
      "topic": "Reanimación pediátrica · Temperatura tras el retorno de la circulación (ILCOR 2026)",
      "difficulty": "residencia",
      "src": "ilcor26",
      "vignette": "Niño de 6 años que recuperó la circulación tras un paro extrahospitalario y sigue <span class='hy'>en coma</span> en la UCI pediátrica. Temperatura central de 38,2 °C. ¿Qué indica ILCOR 2026?",
      "options": [
        "Dejar la fiebre: ayuda a la recuperación neurológica",
        "Hipotermia a 30 °C por 72 horas, que es superior",
        "Solo acetaminofén si la temperatura pasa de 39 °C",
        "Control activo para no pasar de 37,5 °C"
      ],
      "correct": 3,
      "whyCorrect": "ILCOR recomienda el control activo de la temperatura en lactantes y niños comatosos tras el retorno de la circulación y evitar temperaturas centrales mayores de 37,5 °C. No hay evidencia concluyente de que la hipotermia inducida a 32–34 °C sea mejor que mantener la normotermia (36–37,5 °C). Los protocolos sugeridos son los del ensayo THAPCA.",
      "pearl": "Niño en coma tras el paro: control activo de la temperatura y nada de fiebre (no más de 37,5 °C).",
      "trap": "Tolerar la fiebre o creer que la hipotermia profunda es superior.",
      "cita": [
        {
          "donde": "ILCOR 2026 CoSTR, PLS: temperatura tras el paro en niños",
          "texto": "We recommend using ATM to prevent central temperatures >37.5 °C (strong recommendation, low-certainty evidence)."
        },
        {
          "donde": "ILCOR 2026 CoSTR, PLS: temperatura tras el paro en niños",
          "texto": "There is inconclusive evidence to support or refute the use of induced hypothermia (32–34 °C) compared with active control of temperature at normothermia (36–37.5 °C) (or an alternative temperature) for children who achieve ROSC but remain comatose after OHCA or IHCA."
        },
        {
          "donde": "ILCOR 2026 CoSTR, PLS: temperatura tras el paro en niños",
          "texto": "We suggest that ATM protocols follow one of the published THAPCA trial interventions—(1) ATM at 32 to 34 °C for 48 hours, followed by gradual rewarming and maintenance at 36 to 37.5 °C until a total of 120 hours or (2) ATM at 36 to 37.5 °C for 120 hours total"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: ILCOR recomienda evitar temperaturas centrales mayores de 37,5 °C.",
        "No: no hay evidencia concluyente de que la hipotermia sea mejor, y los protocolos usan 32–34 °C o 36–37,5 °C.",
        "No: se usa control activo de la temperatura para no pasar de 37,5 °C.",
        "Correcta: control activo de la temperatura para evitar más de 37,5 °C."
      ]
    },
    {
      "id": "ped-c78",
      "tipo": "conducta",
      "topic": "Neonatología · Acceso vascular en la sala de partos (ILCOR 2026)",
      "difficulty": "residencia",
      "src": "ilcor26",
      "vignette": "Recién nacido a término en la sala de partos que, pese a ventilación efectiva y compresiones, sigue con frecuencia cardiaca menor de 60. Necesitas un acceso para la adrenalina. ¿Cuál es el de primera elección?",
      "options": [
        "Vena periférica del dorso de la mano",
        "Catéter venoso umbilical",
        "Vía intraósea en la tibia como primera opción",
        "Vía intramuscular en el muslo"
      ],
      "correct": 1,
      "whyCorrect": "En la reanimación del recién nacido en la sala de partos, ILCOR sugiere el catéter venoso umbilical como acceso vascular principal. Si no es factible, la vía intraósea es una alternativa razonable. Fuera de la sala de partos se puede usar cualquiera de las dos.",
      "pearl": "Sala de partos: catéter umbilical primero; intraósea si no se logra.",
      "trap": "Perder tiempo buscando una vena periférica en un neonato en paro.",
      "cita": [
        {
          "donde": "ILCOR 2026 CoSTR, NLS: acceso vascular en la reanimación neonatal",
          "texto": "We suggest UVC as the primary method of vascular access during newborn infant resuscitation in the DR. If umbilical venous access is not feasible, the IO route is a reasonable alternative for vascular access during new-born resuscitation"
        },
        {
          "donde": "ILCOR 2026 CoSTR, NLS: acceso vascular en la reanimación neonatal",
          "texto": "Outside the DR setting, we suggest that either umbilical venous access or the IO route may be used to administer fluids and medications during newborn resuscitation"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: en la sala de partos el acceso principal es el catéter venoso umbilical.",
        "Correcta: en la sala de partos, el catéter venoso umbilical es el acceso principal.",
        "No: la intraósea es la alternativa si el umbilical no es factible, no la primera.",
        "No: en la sala de partos el acceso principal es el catéter venoso umbilical."
      ]
    },
    {
      "id": "ped-c79",
      "tipo": "conducta",
      "topic": "Neumología pediátrica · Derrame paraneumónico pequeño (IDSA 2026)",
      "difficulty": "residencia",
      "src": "idsa_nacped26",
      "vignette": "Niña de 4 años hospitalizada por neumonía, estable, con ampicilina. La radiografía en decúbito lateral muestra un <span class='hy'>derrame con un borde de 6 mm</span>, sin dificultad respiratoria. ¿Qué haces con el derrame?",
      "options": [
        "Toracentesis diagnóstica hoy para cultivo",
        "Tubo de tórax con fibrinolíticos de entrada",
        "Toracoscopia temprana para evitar el empiema",
        "Observarlo y seguir con el antibiótico"
      ],
      "correct": 3,
      "whyCorrect": "Un borde de líquido menor de 10 mm en la radiografía en decúbito lateral (o que ocupa menos de un cuarto del hemitórax) es un derrame pequeño. En los derrames pequeños no complicados, IDSA 2026 sugiere observar en lugar de drenar. El drenaje se reserva para los moderados con dificultad respiratoria, los grandes o los purulentos.",
      "pearl": "Derrame en niños: pequeño < 10 mm (o < ¼ del hemitórax); moderado ≥ 10 mm y < ½; grande > ½. Pequeño no complicado: observar.",
      "trap": "Puncionar o drenar todo derrame, sin importar su tamaño.",
      "cita": [
        {
          "donde": "IDSA/PIDS 2026, NAC en niños: derrame y empiema, definiciones",
          "texto": "An effusion is classified as small if it contains a rim of fluid <10 mm on a lateral decubitus radiograph or opacifies less than ¼ of the hemithorax, moderate if it contains a rim of fluid ≥10 mm but opacifies less than half of the hemithorax, and large if it opacifies more than half of the hemithorax"
        },
        {
          "donde": "IDSA/PIDS 2026, NAC en niños: derrame y empiema, pregunta 1",
          "texto": "In children with small, uncomplicated parapneumonic effusions, the IDSA panel suggests observation over pleural drainage (conditional recommendation, very low certainty of the evidence)."
        },
        {
          "donde": "IDSA/PIDS 2026, NAC en niños: derrame y empiema, pregunta 1",
          "texto": "In children with moderate parapneumonic effusions associated with respiratory distress, large parapneumonic effusions, or documented purulent effusions, the panel recommends pleural drainage"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: un derrame pequeño y no complicado se observa; no se drena.",
        "No: el drenaje es para los derrames moderados con dificultad respiratoria, los grandes o los purulentos.",
        "No: un derrame pequeño no complicado se observa.",
        "Correcta: derrame pequeño (< 10 mm) no complicado: observar y seguir el antibiótico."
      ]
    },
    {
      "id": "ped-c80",
      "tipo": "conducta",
      "topic": "Neumología pediátrica · Empiema: tubo o toracoscopia (IDSA 2026)",
      "difficulty": "dificil",
      "src": "idsa_nacped26",
      "vignette": "Niño de 7 años con neumonía y <span class='hy'>empiema</span> que necesita drenaje. No tiene loculaciones extensas. El cirujano pregunta si hace una toracoscopia de entrada. ¿Qué sugiere IDSA 2026 como primera línea?",
      "options": [
        "Tubo de tórax con fibrinolíticos intrapleurales",
        "Toracoscopia (VATS) de entrada",
        "Solo antibiótico intravenoso, sin drenar el líquido",
        "Toracotomía abierta con decorticación inmediata"
      ],
      "correct": 0,
      "whyCorrect": "En el empiema que requiere drenaje, IDSA 2026 sugiere como primera línea el tubo de tórax con fibrinolíticos intrapleurales en lugar del desbridamiento quirúrgico. Los resultados son parecidos a los de la toracoscopia, pero es menos invasivo, más barato y muchas veces no necesita anestesia general. La toracoscopia se reserva para las loculaciones extensas o la enfermedad refractaria.",
      "pearl": "Empiema en niños: tubo más fibrinolítico primero; toracoscopia si hay loculaciones extensas o no responde.",
      "trap": "Llevar a todo niño con empiema directo a toracoscopia.",
      "cita": [
        {
          "donde": "IDSA/PIDS 2026, NAC en niños: derrame y empiema, pregunta 2",
          "texto": "In children and adolescents (3 months to 18 years) with pneumonia-associated empyema in whom pleural drainage is indicated, the panel suggests using chest tube drainage and intrapleural fibrinolytics rather than surgical debridement as first-line therapy in most cases"
        },
        {
          "donde": "IDSA/PIDS 2026, NAC en niños: derrame y empiema, pregunta 2, comentarios",
          "texto": "chest tube placement with fibrinolytics is less invasive, less costly, and can often be performed without general anesthesia. VATS may be reserved for a subset of patients, such as those with extensive loculation and those with refractory disease after chest tube placement with fibrinolysis."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: tubo de tórax con fibrinolíticos intrapleurales como primera línea en la mayoría.",
        "No: la toracoscopia se reserva para loculaciones extensas o enfermedad refractaria.",
        "No: el empiema que requiere drenaje se drena; el antibiótico solo no basta.",
        "No: la primera línea es el tubo con fibrinolíticos, no el desbridamiento quirúrgico."
      ]
    },
    {
      "id": "ped-c81",
      "tipo": "diagnostico",
      "topic": "Neumología pediátrica · Imagen del derrame (IDSA 2026)",
      "difficulty": "residencia",
      "src": "idsa_nacped26",
      "vignette": "Niña de 5 años con neumonía; la radiografía muestra un derrame que <span class='hy'>ocupa un tercio del hemitórax</span>. Quieres saber su tamaño real y si está tabicado antes de decidir. ¿Qué estudio pides?",
      "options": [
        "Tomografía de tórax con contraste",
        "Resonancia magnética de tórax",
        "Ecografía de tórax",
        "Otra radiografía en 24 horas"
      ],
      "correct": 2,
      "whyCorrect": "Ocupa más de un cuarto y menos de la mitad del hemitórax: es un derrame moderado. Para caracterizar el tamaño y la complejidad de un derrame moderado o grande, IDSA 2026 sugiere la ecografía de tórax en lugar de la tomografía o la resonancia.",
      "pearl": "Derrame moderado o grande en niños: ecografía para ver tamaño y tabiques; evita la radiación de la tomografía.",
      "trap": "Pedir tomografía de rutina para caracterizar el derrame.",
      "cita": [
        {
          "donde": "IDSA/PIDS 2026, NAC en niños: derrame y empiema, definiciones",
          "texto": "An effusion is classified as small if it contains a rim of fluid <10 mm on a lateral decubitus radiograph or opacifies less than ¼ of the hemithorax, moderate if it contains a rim of fluid ≥10 mm but opacifies less than half of the hemithorax, and large if it opacifies more than half of the hemithorax"
        },
        {
          "donde": "IDSA/PIDS 2026, NAC en niños: derrame y empiema, pregunta 3",
          "texto": "In children with radiographic evidence of a moderate to large parapneumonic effusion, the panel suggests obtaining a chest ultrasound over CT or MRI to characterize the size and complexity of the effusion"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: para caracterizar el derrame se sugiere la ecografía en lugar de la tomografía.",
        "No: se sugiere la ecografía en lugar de la resonancia.",
        "Correcta: derrame moderado: ecografía de tórax para ver tamaño y complejidad.",
        "No: para caracterizar el derrame se sugiere la ecografía de tórax."
      ]
    },
    {
      "id": "ped-c82",
      "tipo": "conducta",
      "topic": "Neumología pediátrica · Tubo y fibrinolítico en el empiema (IDSA 2026)",
      "difficulty": "dificil",
      "src": "idsa_nacped26",
      "vignette": "Adolescente de 12 años con empiema paraneumónico en quien ya se decidió drenaje con tubo y fibrinolisis. El residente pregunta qué calibre de tubo y qué fibrinolítico usar. ¿Qué sugiere IDSA 2026?",
      "options": [
        "Tubo de más de 14 Fr con tPA y DNasa",
        "Tubo de menos de 12 Fr y tPA solo",
        "Tubo de más de 20 Fr sin fibrinolítico",
        "Tubo de menos de 12 Fr con DNasa sola"
      ],
      "correct": 1,
      "whyCorrect": "IDSA 2026 sugiere tubos de calibre pequeño (menos de 12 Fr) en lugar de grandes (más de 14 Fr): drenan bien y permiten la fibrinolisis; todos los protocolos publicados desde la guía anterior usaron 12 Fr o menos. Para la fibrinolisis, sugiere tPA solo en lugar de tPA con DNasa.",
      "pearl": "Empiema en niños: tubo < 12 Fr y tPA solo.",
      "trap": "Creer que el pus necesita un tubo grueso.",
      "cita": [
        {
          "donde": "IDSA/PIDS 2026, NAC en niños: derrame y empiema, pregunta 4",
          "texto": "In children (3 months to 18 years) with parapneumonic effusion or empyema that necessitates drainage, the panel members suggest the use of small-bore (<12Fr) chest tubes over large-bore (>14FR) tubes"
        },
        {
          "donde": "IDSA/PIDS 2026, NAC en niños: derrame y empiema, pregunta 4, comentarios",
          "texto": "Smaller tubes are effective at allowing for adequate drainage and subsequent fibrinolysis. Since the last IDSA update, all published protocols have used 12 Fr or smaller chest tubes."
        },
        {
          "donde": "IDSA/PIDS 2026, NAC en niños: derrame y empiema, pregunta 5",
          "texto": "In children (3 months to 18 years of age) with pneumonia-associated empyema, the panel suggests administering tPA alone over tPA and DNase"
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: se sugieren tubos de menos de 12 Fr y tPA solo, sin DNasa.",
        "Correcta: tubo de calibre pequeño (< 12 Fr) y tPA solo.",
        "No: se sugiere un tubo pequeño y fibrinolisis con tPA.",
        "No: el fibrinolítico sugerido es el tPA solo, no la DNasa."
      ]
    },
    {
      "id": "ped-c83",
      "tipo": "conducta",
      "topic": "Neumología pediátrica · NAC ambulatoria: radiografía y antibiótico",
      "difficulty": "basica",
      "src": "afp_nacped21",
      "vignette": "Niño de 7 años con 2 días de fiebre, tos y taquipnea leve, con crépitos en la base derecha. Saturación de 96 % al aire ambiente, sin tirajes, tolera la vía oral. ¿Qué haces?",
      "options": [
        "Amoxicilina en casa, sin radiografía",
        "Radiografía de tórax antes de tratarlo",
        "Hospitalizar para antibiótico intravenoso",
        "Azitromicina como primera elección oral"
      ],
      "correct": 0,
      "whyCorrect": "La radiografía de tórax no es necesaria para confirmar la neumonía sospechada en el niño ambulatorio. Se pide si el diagnóstico es dudoso, si hay hipoxemia (saturación menor de 90 %) o dificultad respiratoria importante, o si no mejora en 48 a 72 horas de antibiótico. En el niño en edad escolar que se trata en casa, la amoxicilina es el tratamiento de elección.",
      "pearl": "Radiografía en la NAC del niño: diagnóstico dudoso, saturación < 90 %, dificultad respiratoria importante o sin mejoría en 48–72 h.",
      "trap": "Pedir radiografía de rutina a todo niño con neumonía leve.",
      "cita": [
        {
          "donde": "AFP 2021, NAC en niños, pruebas diagnósticas",
          "texto": "Chest radiography is not necessary to confirm suspected pneumonia in children in the outpatient setting. It should be obtained for patients with hypoxemia (oxygen saturation less than 90%) or significant respiratory distress or for those without clinical improvement within 48 to 72 hours after initiation of antibiotic therapy."
        },
        {
          "donde": "AFP 2021, NAC en niños, recomendaciones clave (SORT)",
          "texto": "Amoxicillin is the treatment of choice for communityacquired pneumonia in school-aged children in the outpatient setting."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "Correcta: sin hipoxemia ni dificultad importante, amoxicilina en casa y sin radiografía.",
        "No: la radiografía no es necesaria para confirmar la neumonía en el niño ambulatorio.",
        "No: está estable, con saturación de 96 % y tolera la vía oral: se trata en casa.",
        "No: en el niño escolar ambulatorio, la amoxicilina es el tratamiento de elección."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ped-c84",
      "tipo": "diagnostico",
      "topic": "Infectología pediátrica · Muestras en el niño con sospecha de TB",
      "difficulty": "dificil",
      "src": "who_tbdx",
      "vignette": "Escolar de 6 años, VIH negativo, que lleva 3 semanas con tos, febrícula y adelgazamiento; convive con su abuelo bacilífero y <span class='hy'>no logra expectorar</span>. ¿Qué muestras pides para confirmar según la OMS?",
      "options": [
        "Solo baciloscopia seriada del jugo gástrico, en ayunas",
        "Molecular en muestra respiratoria y en heces",
        "Solo radiografía de tórax",
        "Tuberculina y esperar el resultado"
      ],
      "correct": 1,
      "whyCorrect": "En niños VIH negativos o con estado desconocido con signos o síntomas de tuberculosis pulmonar, la OMS recomienda hacer al mismo tiempo la prueba molecular en una muestra respiratoria y en heces, en lugar de solo una de las dos.",
      "pearl": "Tuberculosis en el niño: prueba molecular en muestra respiratoria y en heces, a la vez.",
      "trap": "Depender solo de la baciloscopia en un niño que no expectora.",
      "cita": [
        {
          "donde": "OMS, guías consolidadas de tuberculosis, módulo 3: diagnóstico, recomendación 8",
          "texto": "For children who are HIV-negative or have an unknown HIV status, who have signs or symptoms or screen positive for pulmonary TB, concurrent testing using low-complexity automated NAATs on respiratory and stool samples should be used as the initial diagnostic strategy for diagnosing TB, rather than low-complexity automated NAATs on respiratory or stool samples alone."
        }
      ],
      "verificado": "2026-11-27",
      "porOpcion": [
        "No: la estrategia inicial es la prueba molecular en muestra respiratoria y en heces.",
        "Correcta: prueba molecular en muestra respiratoria y en heces, al mismo tiempo.",
        "No: la confirmación es con prueba molecular en muestra respiratoria y heces.",
        "No: la tuberculina no diagnostica enfermedad activa; se usa la prueba molecular."
      ]
    },
    {
      "id": "ped-c85",
      "tipo": "diagnostico",
      "topic": "Maltrato infantil · Fracturas costales posteriores",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Lactante de 6 meses consulta por tos. En la radiografía de tórax solicitada por el cuadro respiratorio se hallan de manera incidental <span class='hy'>múltiples fracturas costales posteriores bilaterales</span>, unas con callo óseo denso y otras con línea de fractura nítida, sin callo. Los cuidadores refieren que el parto fue instrumentado con fórceps y que «desde el nacimiento ya sabían que tenía unas costillas rotas», sin haber consultado antes. ¿Cuál es la interpretación correcta?",
      "options": [
        "Las fracturas corresponden a secuelas del parto instrumentado hace 6 meses; no amerita estudio adicional",
        "Patognomónico de maltrato hasta demostrar lo contrario, por su localización posterior y los distintos estadios de curación",
        "Sugiere osteogénesis imperfecta tipo I; se solicita colágeno tipo I antes de sospechar maltrato",
        "Secuela esperada de compresiones torácicas por una reanimación cardiopulmonar reciente"
      ],
      "correct": 1,
      "whyCorrect": "Una fractura costal del parto, ocurrida hace 6 meses, ya estaría remodelada (restauración de la continuidad cortical y desaparición de la línea de fractura en más de 21 días); la fractura con línea nítida y sin callo que se describe corresponde a fase aguda (0 a 7 días), lo que descarta el origen obstétrico referido. Junto con la localización posterior y los distintos estadios de curación, el hallazgo debe interpretarse como patognomónico de maltrato hasta demostrar lo contrario. La osteogénesis imperfecta es un diferencial real, pero no cambia la conducta inicial: se activa la ruta de protección mientras el equipo interdisciplinario la descarta.",
      "pearl": "Fractura costal posterior en distintos estadios de curación, con al menos una en fase aguda meses después de un parto: el relato obstétrico no explica la cronología. Patognomónica de maltrato hasta demostrar lo contrario.",
      "trap": "Aceptar el relato obstétrico sin aplicar la cronología radiográfica (una fractura de hace 6 meses ya estaría remodelada), o dejarse desviar por un diferencial real (osteogénesis imperfecta) o por un mecanismo que no aplica (RCP no explica fracturas posteriores), para no activar la ruta de protección.",
      "cita": [
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "Las fracturas anteriores o anterolaterales pueden observarse en etapas avanzadas del proceso de abuso o en lesiones por reanimación cardiopulmonar (RCP) en niños mayores, pero las fracturas costales posteriores, múltiples o en diferentes estadios de evolución deben interpretarse como patognomónicas de maltrato hasta demostrar lo contrario."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Tabla 5, Hallazgos radiográficos según tiempo de evolución",
          "texto": "Fase aguda: línea de fractura nítida, sin evidencia de callo óseo, 0-7 días. (…) Remodelación: restauración de la continuidad cortical y desaparición progresiva de la línea de fractura, >21 días."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "Osteogénesis imperfecta: fragilidad ósea con fracturas múltiples."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: una fractura del parto, hace 6 meses, ya estaría remodelada; la fractura en fase aguda no encaja con ese relato.",
        "Correcta: patognomónica de maltrato por localización posterior y estadios de curación distintos; se activa la ruta de protección.",
        "No: la osteogénesis imperfecta es un diferencial real, pero no reemplaza la sospecha inicial ni la ruta de protección.",
        "No: la RCP explica fracturas costales anteriores o anterolaterales, no las posteriores."
      ]
    },
    {
      "id": "ped-c86",
      "tipo": "diagnostico",
      "topic": "Maltrato infantil · Trauma abdominal oculto",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Niña de 20 meses con equimosis en el torso y el pabellón auricular (hallazgos TEN-4 positivos), traída porque «se tropezó con la mesa». Está irritable, pero el abdomen es blando, depresible, sin dolor a la palpación ni distensión. El equipo quiere decidir qué marcador bioquímico pedir primero para descartar una lesión visceral oculta.",
      "options": [
        "El examen abdominal normal excluye lesión visceral; no se requieren estudios adicionales del abdomen",
        "Solicitar amilasa y lipasa como tamizaje inicial, porque el páncreas es el órgano sólido más lesionado en el maltrato",
        "Solicitar AST y ALT como tamizaje inicial; valores >80 UI/L justifican ampliar con TC de abdomen y pelvis con contraste",
        "Diferir cualquier estudio abdominal hasta que aparezcan signos clínicos de peritonismo"
      ],
      "correct": 2,
      "whyCorrect": "Hasta el 80 % de los niños con lesión abdominal por maltrato no presenta signos abdominales visibles, por lo que un abdomen blando no la descarta. La AAP recomienda las transaminasas hepáticas, no la amilasa ni la lipasa, como marcador bioquímico inicial: valores de AST o ALT >80 UI/L justifican una TC de abdomen con contraste, y umbrales más altos (AST >200 UI/L o ALT >125 UI/L) aumentan la especificidad para detectar trauma oculto.",
      "pearl": "Transaminasas (AST/ALT), no amilasa/lipasa, como tamizaje bioquímico inicial de trauma abdominal oculto en sospecha de maltrato; >80 UI/L amerita TC de abdomen con contraste.",
      "trap": "Confiar en un abdomen normal, o pedir amilasa/lipasa pensando en el páncreas en vez de las transaminasas que recomienda la AAP.",
      "cita": [
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "Aunque la presencia de hematomas o dolor a la palpación aumenta la probabilidad de lesión interna, hasta el 80 % de los niños afectados no presentan signos abdominales visibles."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "La Academia Americana de Pediatría recomienda el uso de transaminasas hepáticas como marcador inicial en la evaluación de maltrato físico. Valores de ALT o AST >80 UI/L justifican una TC abdominal con contraste, mientras que umbrales más altos (AST >200 UI/L o ALT >125 UI/L) aumentan su especificidad para detectar trauma oculto."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: hasta el 80 % de las lesiones viscerales por maltrato no dan signos abdominales visibles.",
        "No: la AAP recomienda transaminasas, no amilasa/lipasa, como marcador bioquímico inicial.",
        "Correcta: transaminasas como tamizaje inicial; si AST o ALT >80 UI/L, TC de abdomen y pelvis con contraste.",
        "No: hasta el 80 % no da signos clínicos; no se debe esperar a que aparezcan."
      ]
    },
    {
      "id": "ped-c87",
      "tipo": "diagnostico",
      "topic": "Maltrato infantil · Serie esquelética de control",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Lactante de 4 meses con sospecha de maltrato por una equimosis retroauricular sin trauma referido. La serie esquelética inicial no muestra fracturas. El equipo de protección considera cerrar el caso con ese resultado negativo. ¿Qué recomiendas?",
      "options": [
        "Aceptar el resultado: una serie esquelética inicial normal descarta trauma óseo no accidental",
        "Repetir la serie esquelética de control a los 10-14 días, porque fracturas sutiles pueden no verse en fase aguda",
        "Solicitar gammagrafía ósea de inmediato en lugar de repetir las radiografías",
        "Esperar 3 meses para evaluar consolidación antes de repetir cualquier estudio óseo"
      ],
      "correct": 1,
      "whyCorrect": "La serie esquelética de seguimiento es parte esencial de la evaluación del niño con sospecha de maltrato y debe repetirse entre 10 y 14 días después del estudio inicial cuando la primera serie fue normal; omitirla puede llevar a subdiagnóstico, en especial en lactantes pequeños con fracturas costales o metafisarias sutiles o invisibles en fase aguda.",
      "pearl": "Serie esquelética inicial normal no descarta maltrato: repetir a los 10-14 días detecta fracturas costales o metafisarias sutiles, invisibles en fase aguda.",
      "trap": "Cerrar el caso con una sola serie esquelética inicial normal, o reemplazar el control por otro estudio no recomendado para este fin.",
      "cita": [
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "La serie esquelética de seguimiento constituye una parte esencial de la evaluación del niño con sospecha de maltrato. Debe realizarse aproximadamente entre 10 y 14 días después del estudio inicial cuando la primera serie haya sido normal. La omisión de este estudio puede llevar a subdiagnóstico, especialmente en lactantes pequeños, donde las fracturas metafisarias y costales pueden ser sutiles o no visibles en la fase aguda."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: una serie esquelética inicial normal no descarta trauma óseo no accidental.",
        "Correcta: repetir la serie esquelética a los 10-14 días, porque fracturas sutiles pueden no verse en fase aguda.",
        "No: el estudio de control recomendado es repetir la serie esquelética, no la gammagrafía de inmediato.",
        "No: el control se hace a los 10-14 días, no a los 3 meses."
      ]
    },
    {
      "id": "ped-c88",
      "tipo": "diagnostico",
      "topic": "Maltrato infantil · Trauma craneal abusivo",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Lactante de 4 meses consulta por un episodio de hipotonía seguido de una convulsión, sin antecedente de trauma referido por los cuidadores. Al examen físico no se palpan hematomas ni lesiones en piel. La TC de cráneo simple muestra colecciones subdurales bilaterales de diferentes densidades, sin fractura craneal. El equipo discute si el examen cutáneo normal permite excluir el maltrato antes de ampliar el estudio.",
      "options": [
        "El examen cutáneo sin hematomas en piel descarta el trauma craneal abusivo; no se requieren más estudios",
        "El hallazgo sugiere coagulopatía (hemofilia, púrpura trombocitopénica); se difiere la sospecha de maltrato hasta descartarla",
        "Con hematomas subdurales ya documentados, no se requiere serie esquelética si no hay fracturas visibles al examen físico",
        "Sugestivo de trauma craneal abusivo aun sin lesiones cutáneas, infrecuentes en este mecanismo; se amplía con fondo de ojo y RM"
      ],
      "correct": 3,
      "whyCorrect": "Las colecciones subdurales de diferentes densidades son un hallazgo altamente sugestivo de trauma craneal abusivo, y la ausencia de lesiones cutáneas no lo descarta: las marcas por presión en tórax o extremidades son infrecuentes en este mecanismo. Ante sospecha de lesión del SNC en un lactante ≤24 meses, la tabla ACR 2023 indica serie esquelética completa además de la TC de cráneo, independientemente de los hallazgos del examen físico cutáneo, y puede ser apropiado ampliar con RM simple cerebral y de columna (que valora trombosis de venas puente, hematomas crónicos y lesiones ligamentarias cervicales) y fondo de ojo. Los diferenciales hematológicos se evalúan en paralelo, no en lugar de la sospecha de maltrato.",
      "pearl": "Hematomas subdurales de distintas densidades + ausencia de lesiones cutáneas no descarta trauma craneal abusivo: las marcas por presión son infrecuentes en este mecanismo. Sospecha de lesión de SNC en ≤24 meses: serie esquelética completa + TC de cráneo, aunque el examen cutáneo sea normal.",
      "trap": "Asumir que un examen cutáneo normal excluye el maltrato, diferir la sospecha hasta descartar coagulopatía, u omitir la serie esquelética por no haber fracturas visibles al examen físico.",
      "cita": [
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "Las fracturas de cráneo múltiples, bilaterales o que cruzan suturas, así como los hematomas subdurales de diferentes densidades, son hallazgos altamente sugestivos."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "Ausencia o escasas lesiones cutáneas externas, dado que las marcas por presión en tórax o extremidades son infrecuentes."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Tabla 3, Recomendaciones de estudios imagenológicos según ACR 2023",
          "texto": "Sospecha de lesión del sistema nervioso central (SNC): ≤24 meses, serie esquelética completa + TC de cráneo simple. Puede ser apropiado realizar RM simple cerebral y de columna completa."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "Trastornos hematológicos: hemofilia, púrpura trombocitopénica idiopática."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: las marcas por presión en tórax o extremidades son infrecuentes en el trauma craneal abusivo; su ausencia no lo descarta.",
        "No: los diferenciales hematológicos se evalúan en paralelo, no en lugar de la sospecha de maltrato.",
        "No: ante sospecha de lesión de SNC en ≤24 meses, la tabla ACR indica serie esquelética aunque no haya fracturas visibles al examen físico.",
        "Correcta: sugestivo de maltrato aun sin lesiones cutáneas; se amplía el estudio con fondo de ojo y RM."
      ]
    },
    {
      "id": "ped-c89",
      "tipo": "diagnostico",
      "topic": "Maltrato infantil · Quemadura con patrón",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Niña de 18 meses es traída por una quemadura en ambos pies y el tercio distal de las piernas, bilateral y simétrica, con un límite horizontal nítido que respeta la rodilla, sin salpicaduras ni quemaduras en el tronco. La madre refiere que «se metió sola a la tina mientras la bañaba, se distrajo un momento». Al examen también se palpa una equimosis aislada en el pabellón auricular izquierdo.",
      "options": [
        "Quemadura en calcetín con bordes netos y equimosis auricular (TEN-4+): sugestivo de inmersión forzada; se amplía con serie esquelética",
        "Aceptar el relato: es un mecanismo esperable de exploración en una niña de esta edad al meter los pies en agua caliente",
        "Quemadura de bajo grado que no amerita ningún estudio adicional distinto al manejo local de la piel",
        "La equimosis auricular aislada en una niña que ya camina no amerita evaluación adicional"
      ],
      "correct": 0,
      "whyCorrect": "El patrón de quemadura bilateral, simétrico, en 'calcetín' y con bordes definidos es característico de inmersión forzada. Sumado a la equimosis auricular (hallazgo siempre considerado altamente sospechoso en la escala TEN-4 FACESp, independiente de la edad o el desarrollo motor del niño), el cuadro es sugestivo de maltrato. Ante sospecha de abuso sin lesiones neurológicas, óseas o viscerales aparentes en un paciente ≤24 meses, la tabla ACR 2023 indica serie esquelética completa además de la TC de cráneo simple.",
      "pearl": "Quemadura simétrica, bilateral, en 'calcetín' o 'guante', con bordes netos: patrón de inmersión forzada. Una sola equimosis auricular siempre es sospechosa (TEN-4). Sospecha de abuso sin hallazgos neuro/óseos/viscerales evidentes ≤24 meses: serie esquelética + TC de cráneo.",
      "trap": "Aceptar un mecanismo exploratorio espontáneo para un patrón característico de inmersión forzada, restar importancia a una equimosis auricular aislada por la edad, o limitarse al manejo local de la quemadura sin ampliar el estudio.",
      "cita": [
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos",
          "texto": "Quemaduras distribuidas simétricamente, zonas perineales/nalgas, patrón de «guante» o «calcetín» (inmersión forzada), bordes definidos que reproducen objeto caliente como cigarrillo."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Tabla 2, Escala TEN-4 FACESp",
          "texto": "Ear (oreja): Hematomas o lesiones auriculares son altamente sospechosos."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Tabla 3, Recomendaciones de estudios imagenológicos según ACR 2023",
          "texto": "Sospecha de abuso sin lesiones neurológicas, óseas o viscerales aparentes: ≤24 meses, serie esquelética completa + TC de cráneo simple."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "Correcta: patrón en calcetín + equimosis auricular (TEN-4+) sugieren inmersión forzada; se amplía con serie esquelética.",
        "No: el patrón bilateral, simétrico y de bordes netos en calcetín es característico de inmersión forzada, no de exploración espontánea.",
        "No: el hallazgo sugiere maltrato y amerita estudio de imagen (serie esquelética), no solo manejo local de la piel.",
        "No: una equimosis auricular siempre es sospechosa (TEN-4), sin importar la edad o el desarrollo motor del niño."
      ]
    },
    {
      "id": "ped-c90",
      "tipo": "diagnostico",
      "topic": "Maltrato infantil · Mordedura humana",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Niño de 3 años es traído a consulta por otro motivo y, al examen físico, se encuentra incidentalmente en el hombro una lesión ovalada en fase de resolución, compatible con mordedura humana. El padre refiere que «se la hizo jugando con su hermano de 5 años»; la madre, interrogada por separado, dice que no sabe cómo se la hizo y que la notó hace más de una semana, sin haber consultado antes.",
      "options": [
        "Aceptar la explicación del padre: una mordedura entre hermanos de esta edad es un hallazgo esperado del juego habitual",
        "El retraso en la consulta no es relevante si la lesión ya está en resolución y sin signos de infección",
        "El relato cambiante, el retraso en la consulta y la mordedura humana son indicadores de maltrato; se documenta y se activa la ruta de protección",
        "Basta el relato de un cuidador; no es necesario contrastar la versión de los demás antes de decidir la conducta"
      ],
      "correct": 2,
      "whyCorrect": "Una explicación incongruente con el tipo de lesión o que cambia entre cuidadores, y el retraso en la consulta sin motivo claro, son indicadores históricos de sospecha de maltrato. Sumados al hallazgo físico de una mordedura humana, el cuadro amerita documentar la lesión y activar la ruta de protección, independientemente de que la lesión ya esté en resolución o de que un solo cuidador ofrezca una explicación tranquilizadora.",
      "pearl": "Relato que cambia entre cuidadores + retraso en la consulta + mordedura humana: indicadores históricos y físicos de maltrato que se suman, no se descartan entre sí.",
      "trap": "Aceptar la explicación de un solo cuidador sin contrastarla con la del otro, restar importancia al retraso en la consulta porque la lesión ya sanó, o no reconocer el relato cambiante como señal de alarma.",
      "cita": [
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Indicadores históricos",
          "texto": "Explicación incongruente con el tipo de lesión o cambiante entre cuidadores."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Indicadores históricos",
          "texto": "Retraso en la consulta o presencia de lesiones previas inexplicadas."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Hallazgos físicos",
          "texto": "Lesiones con patrón reconocible, como marcas de cinturón, cordón o manos. Mordeduras humanas."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: el relato de juego entre hermanos no explica por qué la madre, por separado, dice no saber cómo ocurrió la lesión.",
        "No: el retraso en la consulta es en sí un indicador histórico de sospecha, sin importar el estado de resolución de la lesión.",
        "Correcta: relato cambiante + retraso en la consulta + mordedura humana son indicadores de maltrato; se documenta y se activa la ruta de protección.",
        "No: un relato cambiante o incongruente entre cuidadores es precisamente lo que debe hacer sospechar maltrato."
      ]
    },
    {
      "id": "ped-c91",
      "tipo": "conducta",
      "topic": "Neumología · NAC hospitalizada: antibiótico de primera línea",
      "difficulty": "residencia",
      "src": "pir_nac26",
      "vignette": "Niño de 6 años, sano y con esquema de vacunación completo, es hospitalizado por neumonía adquirida en la comunidad con un derrame paraneumónico pequeño, sin signos de sepsis. El equipo discute el antibiótico parenteral de primera línea.",
      "options": [
        "Ceftriaxona parenteral, por su amplio espectro y mejor cobertura de S. pneumoniae resistente a penicilina",
        "Vancomicina parenteral de entrada por el riesgo de S. aureus resistente a meticilina",
        "Azitromicina parenteral como monoterapia, cubriendo también los atípicos desde el inicio",
        "Ampicilina parenteral en dosis alta (300-400 mg/kg/día); la ceftriaxona se reserva para el no vacunado por completo"
      ],
      "correct": 3,
      "whyCorrect": "La ampicilina parenteral en dosis alta (300-400 mg/kg/día) es el agente de elección en la mayoría de los pacientes hospitalizados, porque alcanza niveles séricos más altos y supera la resistencia neumocócica; S. pneumoniae sigue siendo el patógeno bacteriano más frecuente en este grupo. Las cefalosporinas de tercera generación se reservan para el niño con sepsis, vacunación parcial o nula, o menor de 6 meses. La vancomicina o la clindamicina se agregan solo cuando se busca cobertura de SARM, y la azitromicina sola no cubre al neumococo.",
      "pearl": "Niño hospitalizado, bien vacunado, sin sepsis: ampicilina parenteral en dosis alta es la primera línea. Ceftriaxona: sepsis, vacunación incompleta o <6 meses. Vancomicina/clindamicina: solo si se busca SARM.",
      "trap": "Elegir ceftriaxona por costumbre en todo niño hospitalizado, agregar vancomicina sin sospecha de SARM, o cubrir atípicos en monoterapia sin cubrir al neumococo.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Inpatient Management",
          "texto": "Parenteral high-dose ampicillin (300-400mg/kg/d) monotherapy has been the agent of choice for most patients as ampicillin can reach higher serum levels and overcome pneumococcal resistance."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Inpatient Management",
          "texto": "Additionally, third-generation cephalosporins should be considered empirical treatment in patients who present with sepsis, are partially immunized, unvaccinated, or children younger than 6 months of age."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Inpatient Management",
          "texto": "Clindamycin and vancomycin are used when MRSA coverage is desired, though local resistance patterns should be considered."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Inpatient Management",
          "texto": "S. pneumoniae remains the leading bacterial pathogen in this population, although other pathogens such as Mycoplasma pneumoniae, Staphylococcus aureus, Streptococcus pyogenes, non-typeable H. influenzae and M. catarrhalis should be included in the differential in specific clinical settings."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: la ceftriaxona se reserva para el niño con sepsis, parcialmente vacunado, no vacunado o menor de 6 meses.",
        "No: la vancomicina se agrega solo si se busca cobertura de SARM, no de entrada en este caso.",
        "No: la azitromicina sola no cubre al neumococo, que sigue siendo el patógeno bacteriano más frecuente.",
        "Correcta: ampicilina parenteral en dosis alta es la primera línea en el niño hospitalizado y bien vacunado."
      ]
    },
    {
      "id": "ped-c92",
      "tipo": "diagnostico",
      "topic": "Neumología · Neumonía necrotizante vs. absceso",
      "difficulty": "residencia",
      "src": "pir_nac26",
      "vignette": "Niño de 5 años con neumonía complicada por S. aureus, con antibiótico apropiado durante 4 días, en quien persiste la fiebre y empeora el patrón radiográfico. La TC de tórax (indicada por la sospecha de complicación) muestra múltiples cavidades de pared mal definida con pérdida de la arquitectura pulmonar normal, sin una cavidad única de pared gruesa. El cirujano de tórax pregunta si programa resección quirúrgica de entrada.",
      "options": [
        "Neumonía necrotizante, no absceso; se continúa el antibiótico de amplio espectro, sin cirugía de entrada",
        "Es un absceso pulmonar típico; se programa drenaje quirúrgico inmediato, como en todo absceso pulmonar",
        "El empeoramiento radiográfico obliga a una resección quirúrgica temprana para evitar más destrucción del pulmón",
        "Ante cualquier complicación cavitaria del pulmón se indica toracotomía con decorticación de entrada"
      ],
      "correct": 0,
      "whyCorrect": "La neumonía necrotizante es destrucción y licuefacción del parénquima pulmonar, con posible progresión a neumatoceles o fístula broncopleural, vista sobre todo con S. aureus; el absceso es, en cambio, una cavidad de pared gruesa, hallazgo raro y más típico de malformación pulmonar previa, aspiración o inmunodeficiencia. La TC diferencia ambas entidades cuando la radiografía simple no puede. No existen guías para el tratamiento de la neumonía necrotizante ni del absceso, pero la mayoría parece tratarse adecuadamente solo con al menos 2 semanas de antibiótico con actividad contra S. pneumoniae, S. pyogenes y S. aureus, sin cirugía de entrada.",
      "pearl": "Neumonía necrotizante: destrucción/licuefacción difusa, sin cavidad única de pared gruesa (eso es absceso, raro). La TC distingue ambas cuando la radiografía no puede. Ambas se tratan casi siempre solo con antibiótico ≥2 semanas, sin cirugía de entrada.",
      "trap": "Confundir la neumonía necrotizante con un absceso solo por ver cavidades en la imagen, o asumir que toda complicación cavitaria necesita cirugía temprana en vez de antibiótico prolongado.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Tabla 7, Complications of Pediatric CAP",
          "texto": "Necrotizing pneumonia: Lung parenchymal destruction and liquefaction of unclear pathophysiology, possibly from ischemic events related to vascular compromise. Progression to pneumatoceles and bronchopleural fistula may occur. Mostly seen in S. aureus infection, but can occur with S. pneumoniae and Klebsiella spp and Pseudomonas spp."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Tabla 7, Complications of Pediatric CAP",
          "texto": "Abscess: Thickly walled cavity containing purulent material secondary to suppuration and parenchymal necrosis. Rare. More common in pre-existing lung malformation, aspiration or immunodeficiency."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Imaging",
          "texto": "Chest CT is most useful when complications are suspected based on clinical findings, yet CXR is nondiagnostic or inconclusive; for example, CT can differentiate between necrotizing pneumonia and lung abscess when CXR often cannot."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Complications and Sequelae",
          "texto": "Currently, there are no guidelines for the treatment of lung abscesses and necrotizing pneumonias, although most seem to be adequately treated with at least 2 weeks of antibiotics alone."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Complications and Sequelae",
          "texto": "Antibiotic therapy with activity against S. pneumoniae, S. pyogenes, and S. aureus is indicated in complicated CAP, based on local antibiotic resistance patterns."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "Correcta: destrucción y licuefacción del parénquima sin cavidad de pared gruesa es neumonía necrotizante; se trata con antibiótico, sin cirugía de entrada.",
        "No: el absceso es una cavidad de pared gruesa, hallazgo raro y distinto a lo descrito en la TC de este paciente.",
        "No: la mayoría de las neumonías necrotizantes se tratan adecuadamente solo con antibiótico, sin cirugía temprana.",
        "No: la cirugía no es la conducta inicial; la mayoría responde a al menos 2 semanas de antibiótico."
      ]
    },
    {
      "id": "ped-c93",
      "tipo": "conducta",
      "topic": "Neonatología · Reanimación neonatal: manejo del cordón en el pretérmino",
      "difficulty": "residencia",
      "src": "aha_nrp25",
      "vignette": "Mujer de 29 años, G2P1, con 26 semanas de gestación, ingresa en trabajo de parto pretérmino; recibió betametasona y sulfato de magnesio. No tiene hipertensión ni diabetes, la ecografía previa mostró placenta de inserción fúndica y no hay sangrado vaginal. Nace por vía vaginal una niña de 860 g que llora de inmediato, mueve las cuatro extremidades y tiene una frecuencia cardíaca de 146 lpm por auscultación. El equipo neonatal tiene lista la cuna de calor radiante y una bolsa de polietileno junto a la mesa de partos. ¿Cuál es el manejo del cordón umbilical más adecuado?",
      "options": [
        "Pinzarlo antes de cumplir 15 segundos de vida",
        "Pinzarlo cuando cumpla 30 segundos de vida",
        "Pinzarlo después de 60 segundos de vida",
        "Ordeñarlo intacto y pinzarlo enseguida"
      ],
      "correct": 2,
      "whyCorrect": "La niña llora, se mueve y tiene 146 lpm, así que no cumple criterio para ventilación ni requiere reanimación inmediata. En el nacido antes de las 37 semanas en esa situación se recomienda diferir el pinzamiento al menos 60 segundos en lugar de pinzar de inmediato. El ordeño del cordón intacto no debe hacerse con menos de 28 semanas.",
      "pearl": "Pretérmino que no requiere reanimación: pinzamiento diferido al menos 60 segundos. El ordeño intacto puede ser razonable entre las 28+0 y las 36+6 semanas cuando no se puede diferir.",
      "trap": "Pinzar pronto para pasar cuanto antes al prematuro extremo a la cuna, u ordeñar el cordón para ganar tiempo.",
      "cita": [
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, cordón en el pretérmino: recomendación 1",
          "texto": "For newborn infants born at <37 weeks of gestation who do not require immediate resuscitation, deferred cord clamping for at least 60 seconds is recommended when compared to immediate cord clamping."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, cordón en el pretérmino: recomendación 2",
          "texto": "For newborn infants born at 28+0 to 36+6 weeks of gestation who do not require immediate resuscitation and in whom deferred cord clamping cannot be performed, intact cord milking may be reasonable."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, cordón en el pretérmino: recomendación 3",
          "texto": "For newborn infants born at less than 28+0 weeks of gestation, intact cord milking should not be performed."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, ventilación: recomendaciones",
          "texto": "Ventilation should be provided within 60 seconds after birth in newborn infants who are gasping or apneic or who are persistently bradycardic (heart rate less than 100/min) despite appropriate initial steps."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, cordón en el pretérmino: texto de apoyo",
          "texto": "demonstrated that newborn infants who received deferred cord clamping for 60 seconds or more (n=1316) had a reduction in mortality compared to those who had immediate cord clamping (<15 seconds)"
        }
      ],
      "verificado": "2027-01-02",
      "porOpcion": [
        "No: es un pinzamiento inmediato; en menores de 37 semanas que no requieren reanimación se recomienda diferirlo al menos 60 segundos.",
        "No: no alcanza los 60 segundos recomendados para el pretérmino que no requiere reanimación.",
        "Correcta: nació antes de las 37 semanas y no requiere reanimación inmediata.",
        "No: con menos de 28 semanas no se debe ordeñar el cordón intacto."
      ]
    },
    {
      "id": "ped-c94",
      "tipo": "datos",
      "topic": "Neonatología · Reanimación neonatal: hipotermia terapéutica",
      "difficulty": "residencia",
      "src": "aha_nrp25",
      "vignette": "Recién nacido de 39 semanas, extraído por cesárea de urgencia por prolapso de cordón, que necesitó ventilación y compresiones torácicas. Los gases de arteria umbilical mostraron un pH de 6,95. A los 90 minutos de vida está estable y el examen neurológico revela una encefalopatía hipóxico-isquémica moderada. La institución cuenta con unidad neonatal y equipo de enfriamiento. ¿Cuál es el esquema de manejo térmico que corresponde?",
      "options": [
        "30-32 °C, iniciando antes de 6 horas, por 48 horas",
        "30-32 °C, iniciando antes de 12 horas, por 72 horas",
        "33,5-34,5 °C, iniciando antes de 12 horas, por 48 horas",
        "33,5-34,5 °C, iniciando antes de 6 horas, por 72 horas"
      ],
      "correct": 3,
      "whyCorrect": "Nació con 36 semanas o más, recibió reanimación avanzada y tiene encefalopatía hipóxico-isquémica moderada: se le debe ofrecer hipotermia terapéutica con un protocolo definido. La temperatura central se lleva a 33,5-34,5 °C dentro de las primeras 6 horas y se mantiene durante 72 horas.",
      "pearl": "Desde las 36 semanas, con encefalopatía moderada o grave: 33,5-34,5 °C antes de las 6 horas y durante 72 horas.",
      "trap": "Esperar la evolución y dejar pasar la ventana de las 6 horas.",
      "cita": [
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, posreanimación: recomendación 1",
          "texto": "Newborn infants born at ≥36 weeks’ gestational age with moderate to severe HIE should be offered therapeutic hypothermia under clearly defined protocols."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, posreanimación: sinopsis",
          "texto": "Therapeutic hypothermia, lowering the newborn infant’s core temperature to a target temperature of 33.5 °C to 34.5 °C within 6 hours of birth for a duration of 72 hours"
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, posreanimación: texto de apoyo",
          "texto": "Infants 36 weeks’ or greater gestational age who receive advanced resuscitation should be examined for evidence of HIE to determine if they meet criteria for therapeutic hypothermia."
        }
      ],
      "verificado": "2027-01-02",
      "porOpcion": [
        "No: la temperatura objetivo es de 33,5 a 34,5 °C y la duración de 72 horas.",
        "No: la temperatura objetivo es de 33,5 a 34,5 °C y se logra dentro de las 6 horas.",
        "No: el enfriamiento se logra dentro de las 6 horas y dura 72 horas.",
        "Correcta: nació con 36 semanas o más y tiene encefalopatía moderada."
      ]
    },
    {
      "id": "ped-c95",
      "tipo": "conducta",
      "topic": "Neonatología · Reanimación neonatal: ventilación que no es efectiva",
      "difficulty": "residencia",
      "src": "aha_nrp25",
      "vignette": "Recién nacida de 38 semanas, hija de madre sin controles prenatales, que nace flácida y apneica después de un expulsivo prolongado. Se seca, se posiciona y se estimula sin respuesta, y antes del minuto de vida se inicia ventilación con presión positiva con mascarilla facial, con FiO2 de 21 % y 40 insuflaciones por minuto. Tras 30 segundos la frecuencia cardíaca pasa de 74 a 76 lpm y el tórax casi no se mueve con las insuflaciones. No salen secreciones ni sangre por la boca y los ruidos cardíacos son rítmicos. ¿Cuál es el paso siguiente más adecuado?",
      "options": [
        "Iniciar compresiones torácicas coordinadas con la ventilación",
        "Subir la FiO2 a 60 % y ventilar otros 30 segundos",
        "Aumentar a 90 insuflaciones por minuto",
        "Reposicionar cabeza y máscara y subir la presión"
      ],
      "correct": 3,
      "whyCorrect": "La efectividad de la ventilación se juzga por el aumento de la frecuencia cardíaca y, en menor grado, por el movimiento del tórax; aquí no ocurre ninguno. Cuando las primeras insuflaciones no son efectivas corresponden las maniobras correctivas: reposicionar la vía aérea, ajustar la máscara o sostenerla a dos manos, aspirar, subir la presión inspiratoria o pasar a una vía aérea alternativa.",
      "pearl": "Si la frecuencia cardíaca no sube con las insuflaciones, se corrige la ventilación antes de escalar.",
      "trap": "Pasar a compresiones porque la frecuencia sigue baja, cuando todavía no se ha logrado ventilar.",
      "cita": [
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, ventilación: sinopsis",
          "texto": "The effectiveness of ventilation is assessed by increase in heart rate and, to a lesser extent, by chest movement."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, maniobras correctivas: recomendación 1",
          "texto": "Ventilation corrective maneuvers can be useful when initial positive pressure inflations are not effective for newborn infants who require ventilation."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, maniobras correctivas: sinopsis",
          "texto": "Ventilation corrective maneuvers to overcome common challenges to effective ventilation include airway repositioning, mask adjustment or use of the 2-handed mask hold, suctioning, increasing peak inflation pressure, and placement of an alternative airway."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, frecuencia de ventilación: recomendación 1",
          "texto": "It is reasonable to provide ventilation at a rate of 30 to 60 inflations per minute in newborn infants."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, compresiones: recomendación 1",
          "texto": "In newborn infants, chest compressions are recommended if the heart rate remains less than 60/min despite 30 seconds of ventilation that inflates the lungs, as evidenced by chest movement."
        }
      ],
      "verificado": "2027-01-02",
      "porOpcion": [
        "No: las compresiones se indican con menos de 60 lpm tras una ventilación que insufle los pulmones.",
        "No: ni la frecuencia cardíaca ni el tórax muestran ventilación efectiva, y eso se corrige con maniobras sobre la ventilación.",
        "No: la frecuencia recomendada es de 30 a 60 insuflaciones por minuto.",
        "Correcta: son maniobras correctivas, indicadas cuando las primeras insuflaciones no son efectivas."
      ]
    },
    {
      "id": "ped-c96",
      "tipo": "conducta",
      "topic": "Neonatología · Reanimación neonatal: bradicardia grave antes de las compresiones",
      "difficulty": "residencia",
      "src": "aha_nrp25",
      "vignette": "Recién nacido de sexo masculino, de 40 semanas, extraído por cesárea de urgencia por bradicardia fetal, flácido y sin esfuerzo respiratorio. Después de los pasos iniciales recibe ventilación con mascarilla facial y FiO2 de 21 % durante 90 segundos, con dos intentos de mejorarla; el tórax apenas se expande y el monitor cardíaco muestra 50 lpm. El equipo de reanimación avanzada está completo en la sala. No hubo sangrado materno ni del cordón, y los ruidos respiratorios son débiles pero simétricos. ¿Cuál es el paso siguiente más adecuado?",
      "options": [
        "Intubar y ventilar 30 segundos antes de reevaluar",
        "Iniciar compresiones manteniendo la máscara facial",
        "Canalizar la vena umbilical y pasar adrenalina",
        "Subir la FiO2 a 100 % y ventilar 30 segundos más"
      ],
      "correct": 0,
      "whyCorrect": "La frecuencia cardíaca está por debajo de 60 lpm, pero las compresiones se recomiendan cuando sigue así a pesar de 30 segundos de ventilación que insufle los pulmones, y aquí el tórax apenas se expande. Antes de comprimir se optimiza la ventilación, incluida una vía aérea alternativa como el tubo endotraqueal, porque las compresiones compiten con una ventilación efectiva.",
      "pearl": "Menos de 60 lpm no basta para empezar a comprimir: primero 30 segundos de ventilación que expanda el tórax.",
      "trap": "Comprimir por la cifra de frecuencia cardíaca sin haber logrado insuflar los pulmones.",
      "cita": [
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, compresiones: recomendación 1",
          "texto": "In newborn infants, chest compressions are recommended if the heart rate remains less than 60/min despite 30 seconds of ventilation that inflates the lungs, as evidenced by chest movement."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, compresiones: sinopsis",
          "texto": "Ventilation must be optimized before starting chest compressions, including placement of an alternative airway, if possible (intubation or laryngeal mask), as chest compressions compete with delivery of effective ventilation."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, adrenalina: recomendación 1",
          "texto": "In newborn infants whose heart rate has not increased to 60/min or more after optimizing ventilation and chest compressions, it is recommended to administer intravascular epinephrine (0.01–0.03 mg/kg)."
        }
      ],
      "verificado": "2027-01-02",
      "porOpcion": [
        "Correcta: la ventilación no está insuflando bien los pulmones; se asegura la vía aérea antes de decidir las compresiones.",
        "No: antes de comprimir hay que optimizar la ventilación, con una vía aérea alternativa si es posible.",
        "No: la adrenalina es para quien no llega a 60 lpm después de optimizar la ventilación y dar compresiones.",
        "No: el tórax apenas se expande con la máscara; antes de comprimir corresponde una vía aérea alternativa."
      ]
    },
    {
      "id": "ped-c97",
      "tipo": "conducta",
      "topic": "Neonatología · Reanimación neonatal: bradicardia que persiste tras la adrenalina",
      "difficulty": "residencia",
      "src": "aha_nrp25",
      "vignette": "Recién nacida de 37 semanas, extraída por cesárea de urgencia por sangrado vaginal abundante y dolor uterino intenso. Está intubada, recibe compresiones torácicas coordinadas con la ventilación con FiO2 de 100 % y tiene un catéter venoso umbilical, por el que recibió adrenalina hace 2 minutos. El tórax se expande bien y los ruidos respiratorios son simétricos. La piel está muy pálida, los pulsos son débiles y la frecuencia cardíaca es de 45 lpm. ¿Cuál es la conducta más adecuada ahora?",
      "options": [
        "Descomprimir el tórax con aguja",
        "Repetir la adrenalina cada minuto",
        "Pasar 10 mL/kg de solución salina",
        "Cambiar las compresiones a una relación 15 a 2"
      ],
      "correct": 2,
      "whyCorrect": "El sangrado, la palidez, los pulsos débiles y la bradicardia persistente sugieren pérdida de sangre. Con hipovolemia y frecuencia por debajo de 60 lpm pese a ventilación, compresiones y adrenalina, es razonable expandir volumen con solución salina o sangre a 10 a 20 mL/kg; si la pérdida es grande se prefiere sangre O Rh negativo.",
      "pearl": "Bradicardia que no responde, palidez y pulsos débiles: pensar en pérdida de sangre y expandir 10 a 20 mL/kg.",
      "trap": "Insistir con más adrenalina sin reconocer que el recién nacido perdió volumen.",
      "cita": [
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, volumen: sinopsis",
          "texto": "History and physical exam findings suggestive of blood loss include a pale appearance, weak pulses, and persistent bradycardia (heart rate less than 60/min)."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, volumen: recomendación 1",
          "texto": "It may be reasonable to administer a volume expander to newborn infants with evidence of hypovolemia, based on history and physical examination, who remain bradycardic (heart rate less than 60/min) despite ventilation, chest compressions, and epinephrine."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, volumen: recomendación 2",
          "texto": "It may be reasonable to use normal saline (0.9% sodium chloride) or blood at 10 to 20 mL/kg for volume expansion."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, volumen: sinopsis",
          "texto": "Uncrossmatched type O, Rh negative blood (or crossmatched, if immediately available) is preferred when blood loss is substantial."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, volumen: sinopsis",
          "texto": "Tension pneumothorax requiring thoracentesis or acute blood loss that necessitates volume infusion can be considered."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, adrenalina: recomendación 4",
          "texto": "In newborn infants receiving epinephrine, it may be reasonable to administer additional doses of epinephrine every 3 to 5 minutes, preferably intravascularly, if the heart rate remains less than 60/min."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, compresiones: relación",
          "texto": "It may be reasonable to repeatedly deliver 3 compressions followed by a ventilation breath (3:1 ratio) when providing chest compressions to newborn infants."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, volumen: sinopsis",
          "texto": "Blood may be lost from the placenta into the mother’s circulation, from the cord, or from the infant."
        }
      ],
      "verificado": "2027-01-02",
      "porOpcion": [
        "No: el neumotórax a tensión se considera, pero los ruidos son simétricos y los signos apuntan a pérdida de sangre.",
        "No: las dosis adicionales de adrenalina son cada 3 a 5 minutos.",
        "Correcta: hay antecedente y signos de hipovolemia y sigue con menos de 60 lpm pese a ventilación, compresiones y adrenalina.",
        "No: en las compresiones del recién nacido se usa la relación 3 a 1."
      ]
    },
    {
      "id": "ped-c98",
      "tipo": "datos",
      "topic": "Neonatología · Reanimación neonatal: oxígeno según la saturación objetivo",
      "difficulty": "residencia",
      "src": "aha_nrp25",
      "vignette": "Niño de 36 semanas, nacido por cesárea, que no inició la respiración y recibe ventilación con mascarilla facial con FiO2 de 21 % desde los 50 segundos de vida. El tórax se expande con cada insuflación. A los 3 minutos la frecuencia cardíaca es de 138 lpm y el pulsioxímetro en la mano derecha marca 72 %. ¿Qué FiO2 corresponde en este momento?",
      "options": [
        "21 %",
        "30 %",
        "60 %",
        "100 %"
      ],
      "correct": 0,
      "whyCorrect": "La meta de saturación preductal sube en los primeros minutos y a los 3 minutos es de 70 % a 75 %. El oxígeno se titula para alcanzarla y 72 % ya la cumple; en el recién nacido de 35 semanas o más se comienza con 21 %.",
      "pearl": "Metas preductales: 2 min 65-70 %, 3 min 70-75 %, 4 min 75-80 %, 5 min 80-85 % y 10 min 85-95 %.",
      "trap": "Juzgar 72 % con la meta de los 10 minutos y subir el oxígeno.",
      "cita": [
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, Figura 2, tabla de saturación objetivo",
          "texto": "Target Oxygen Saturation Table 2 min 65%-70% 3 min 70%-75% 4min 75%-80% 5 min 80%-85% 10 min 85%-95%"
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, oxígeno: recomendación 1",
          "texto": "Oxygen supplementation should be titrated to target oxygen saturation goals in newborn infants receiving respiratory support."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, oxígeno: recomendación 3",
          "texto": "In term and late preterm newborn infants born at 35 weeks’ or more gestational age receiving respiratory support at birth, it may be reasonable to begin with 21% oxygen."
        },
        {
          "donde": "Guía AHA/AAP 2025 de reanimación neonatal, oxígeno: sinopsis",
          "texto": "Appropriate sensor placement is preductal, on the infant’s right hand or wrist"
        }
      ],
      "verificado": "2027-01-02",
      "porOpcion": [
        "Correcta: 72 % está dentro de la meta del minuto 3, de 70 % a 75 %.",
        "No: el oxígeno se titula a la meta de saturación y 72 % ya la cumple a los 3 minutos.",
        "No: la saturación está en meta; la cifra parece baja, pero es la esperada a esta edad.",
        "No: en este grupo se comienza con 21 % y se titula a la meta; a los 3 minutos no hay déficit que corregir."
      ]
    },
    {
      "id": "ped-c99",
      "tipo": "diagnostico",
      "topic": "Maltrato infantil · Fracturas de clavícula, manos y pies",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Lactante de 3 meses, no deambulador, es traído a control de rutina. Al examen se palpa crepitación en el tercio medio de la clavícula derecha. El parto fue vaginal, sin distocia de hombros ni otra complicación registrada, y los cuidadores no refieren ningún evento traumático. La radiografía confirma una fractura de clavícula. ¿Cómo se interpreta este hallazgo según su grado de especificidad para maltrato?",
      "options": [
        "Es un hallazgo de alta especificidad, porque ocurre en un lactante no deambulador sin antecedente de parto traumático",
        "Es de baja especificidad porque toda fractura de clavícula ocurre durante el parto, sea o no traumático",
        "Solo las fracturas de falanges o metatarsos tienen valor diagnóstico; la clavícula debe excluirse del análisis",
        "Es indistinguible de una fractura de parto y no amerita estudio adicional, sin importar la edad ni la movilidad"
      ],
      "correct": 0,
      "whyCorrect": "Las fracturas de clavícula en lactantes no deambuladores son de alta especificidad para maltrato. La ausencia de parto traumático, sumada a la falta de mecanismo accidental plausible en quien aún no camina, eleva la sospecha en lugar de descartarla.",
      "pearl": "Fractura de clavícula en lactante no deambulador sin parto traumático: alta especificidad para maltrato.",
      "trap": "Asumir que toda fractura de clavícula en un lactante es secuela de parto, o descartar las fracturas de manos/pies/clavícula como poco informativas.",
      "cita": [
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Patrones de fractura en trauma no accidental",
          "texto": "Fracturas de clavícula (en lactantes no deambuladores)."
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Fracturas de manos, pies y clavícula",
          "texto": "Las fracturas de metacarpos, falanges, metatarsos o clavícula pueden observarse en casos de abuso, especialmente en niños no ambulantes, donde estos mecanismos accidentales son poco probables."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "Correcta: en un lactante no deambulador sin antecedente de parto traumático, la fractura de clavícula es de alta especificidad para maltrato.",
        "No: la ausencia de distocia de hombros o de otro antecedente de parto traumático es justo lo que eleva la sospecha, no la descarta.",
        "No: las fracturas de falanges, metatarsos y clavícula sí aportan valor diagnóstico cuando ocurren en niños no ambulantes.",
        "No: la especificidad depende de la edad, la movilidad y el antecedente de parto; no es indistinguible en todos los casos."
      ]
    },
    {
      "id": "ped-c100",
      "tipo": "diagnostico",
      "topic": "Maltrato infantil · Diagnósticos diferenciales",
      "difficulty": "residencia",
      "src": "udea_ped26",
      "vignette": "Niño de 2 años es remitido por sospecha de maltrato tras presentar su segunda fractura de fémur en 8 meses, ambas tras caídas desde su propia altura. Al examen tiene escleras azuladas, y los padres refieren que dos tíos paternos tuvieron «fracturas frecuentes» en la infancia. No hay equimosis en zonas de alto riesgo ni lesiones en distintos estadios de curación. ¿Cuál es la conducta más adecuada?",
      "options": [
        "Activar de inmediato la ruta de protección por maltrato, dado que ya son dos fracturas en el mismo niño",
        "Considerar osteogénesis imperfecta como diferencial, por las escleras azuladas, el mecanismo de baja energía y el antecedente familiar",
        "Descartar cualquier causa médica no traumática, porque esos diagnósticos diferenciales solo aplican en adultos",
        "Solicitar únicamente la serie esquelética, sin valorar antecedentes familiares ni hallazgos cutáneos asociados"
      ],
      "correct": 1,
      "whyCorrect": "Hay que descartar condiciones médicas que simulan maltrato antes de concluirlo. La osteogénesis imperfecta (fragilidad ósea con fracturas múltiples) es clave ante escleras azuladas, baja energía y antecedente familiar de fracturas.",
      "pearl": "Dos fracturas de baja energía no bastan para concluir maltrato: escleras azuladas y antecedente familiar obligan a descartar primero la osteogénesis imperfecta.",
      "trap": "Concluir maltrato solo por el número de fracturas, sin descartar condiciones médicas que lo simulan (osteogénesis imperfecta, trastornos hematológicos, deficiencias nutricionales).",
      "cita": [
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Diagnósticos diferenciales",
          "texto": "La distinción entre lesiones accidentales y abusivas requiere descartar condiciones médicas o traumáticas que puedan simular maltrato"
        },
        {
          "donde": "Maltrato físico infantil: aspectos clínicos, epidemiológicos e imagenológicos · Diagnósticos diferenciales",
          "texto": "Osteogénesis imperfecta: fragilidad ósea con fracturas múltiples."
        }
      ],
      "verificado": "2026-12-06",
      "porOpcion": [
        "No: dos fracturas de baja energía con escleras azuladas y antecedente familiar exigen descartar primero una causa médica, no activar la ruta de inmediato.",
        "Correcta: las escleras azuladas, el mecanismo de baja energía y el antecedente familiar de fracturas orientan a osteogénesis imperfecta como diferencial.",
        "No: los diagnósticos diferenciales del maltrato (hematológicos, osteogénesis imperfecta, deficiencias nutricionales) aplican igual en la infancia.",
        "No: los antecedentes familiares y los hallazgos cutáneos son parte esencial de la evaluación, no un dato prescindible."
      ]
    },
    {
      "id": "ped-c101",
      "topic": "Nefrología · IVU: profilaxis antibiótica en reflujo vesicoureteral",
      "difficulty": "dificil",
      "src": "aap_ivu26",
      "tipo": "conducta",
      "vignette": "Niña de 18 meses con <span class='hy'>reflujo vesicoureteral grado II</span> confirmado tras una pielonefritis febril. Está asintomática y sin nuevos episodios. La familia pregunta si debe recibir profilaxis antibiótica continua. ¿Qué le explicas?",
      "options": [
        "Indicarla de rutina en todo reflujo vesicoureteral grado II: reduce la IVU febril recurrente y la cicatriz renal",
        "No indicarla de rutina: la recurrencia y la cicatriz renal son similares con o sin profilaxis, y puede subir la resistencia",
        "Indicarla solo cuando ya hubo dos o más pielonefritis febriles documentadas en el mismo niño",
        "Indicarla de forma continua únicamente en niñas, por su mayor riesgo de recurrencia de IVU"
      ],
      "correct": 1,
      "whyCorrect": "La revisión que sustenta la guía AAP 2026 halló tasas similares de IVU recurrente ('breakthrough') y de cicatriz renal con o sin profilaxis antibiótica continua (CAP), mientras que la resistencia antibiótica puede aumentar con su uso; por eso no se indica de rutina en el reflujo vesicoureteral.",
      "pearl": "La decisión de profilaxis se individualiza; no se basa solo en el grado de reflujo ni en el sexo.",
      "trap": "Asumir que más profilaxis siempre protege más: la evidencia no muestra menos cicatriz renal con CAP, y sí más resistencia.",
      "cita": [
        {
          "donde": "AAP 2026, revisión técnica sobre profilaxis antibiótica continua (CAP) en reflujo vesicoureteral y disfunción vesicointestinal",
          "texto": "Rates of breakthrough UTI and renal scarring may be similar among children who receive CAP compared with those who do not, but rates of antibiotic-resistant UTI may increase with administration of CAP."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: los estudios muestran tasas similares de IVU recurrente y de cicatriz renal con o sin profilaxis.",
        "Correcta: tasas similares de recurrencia y cicatriz renal, con posible aumento de resistencia bajo profilaxis.",
        "No: el número de pielonefritis previas no cambia la conclusión de la revisión sobre la eficacia de la profilaxis.",
        "No: el sexo no es el criterio que determina la indicación de profilaxis según la evidencia revisada."
      ]
    },
    {
      "id": "ped-c102",
      "topic": "Nefrología · IVU: precisión de la ecografía para reflujo vesicoureteral",
      "difficulty": "avanzada",
      "src": "aap_ivu26",
      "tipo": "datos",
      "vignette": "Niño de 10 meses con su primera infección urinaria febril. La ecografía renal y de vías urinarias es normal. El residente concluye que esto <span class='hy'>descarta un reflujo vesicoureteral de alto grado</span>. ¿Qué le explicas sobre el valor de esta prueba?",
      "options": [
        "La ecografía normal descarta con seguridad cualquier grado de reflujo vesicoureteral",
        "La ecografía tiene baja precisión para detectar reflujo: una normal no lo descarta, ni siquiera de alto grado",
        "La ecografía solo pierde precisión en el reflujo de bajo grado; para el de alto grado es un estándar confiable",
        "La ecografía solo pierde precisión en la IVU recurrente; tras la primera IVU febril es muy confiable"
      ],
      "correct": 1,
      "whyCorrect": "La revisión técnica que sustenta la guía AAP 2026 halló que la sensibilidad y especificidad combinadas de la ecografía renal y vesical para detectar reflujo vesicoureteral tras la primera IVU febril son bajas (~50 % y ~71 %), y la precisión no mejora de forma relevante para el reflujo de alto grado ni se mantiene en la IVU recurrente. Una ecografía normal no descarta reflujo.",
      "pearl": "Una ecografía renal y vesical normal no excluye un reflujo vesicoureteral, ni siquiera de alto grado.",
      "trap": "Interpretar una ecografía normal como 'no tiene reflujo', cuando la prueba por sí sola es poco confiable para esa pregunta.",
      "cita": [
        {
          "donde": "AAP 2026, revisión técnica sobre la precisión diagnóstica de la ecografía (RBUS) para reflujo vesicoureteral",
          "texto": "The pooled sensitivity and specificity for children with their first UTI are 50% (95% confidence interval [CI], 42% to 58%) and 71% (95% CI, 62% to 78%), respectively. Accuracy does not substantially improve when restricted to the detection of high-grade (III-V) VUR (sensitivity: 66% [95% CI, 60% to 72%], specificity: 77% [95% CI, 71% to 82%]) or to children with recurrent UTI (sensitivity: 26% [95% CI, 23% to 28%], specificity: 79% [95% CI 76% to 81%])."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: la sensibilidad combinada es de solo ~50 %, por lo que una ecografía normal no descarta reflujo.",
        "Correcta: sensibilidad y especificidad bajas (~50 %/71 %), que no mejoran de forma relevante para el reflujo de alto grado.",
        "No: para el reflujo de alto grado la sensibilidad sube solo a ~66 %, lejos de ser un estándar confiable.",
        "No: en la IVU recurrente la sensibilidad cae aún más (~26 %), no mejora."
      ]
    },
    {
      "id": "ped-c103",
      "topic": "Neumología · NAC hospitalizada: duración y paso a vía oral",
      "difficulty": "dificil",
      "src": "pir_nac26",
      "tipo": "conducta",
      "vignette": "Niño de 5 años hospitalizado por neumonía adquirida en la comunidad no complicada, con ampicilina parenteral. A las 48 horas está <span class='hy'>afebril, con buena tolerancia oral y mejoría clínica franca</span>. El equipo discute cuánto debe durar el tratamiento total. ¿Qué conducta sigue la evidencia?",
      "options": [
        "Completar un curso parenteral de 7 a 10 días en el hospital, sin pasar a la vía oral",
        "Mantener la vía parenteral hasta completar 10 días antes de siquiera considerar el paso a vía oral",
        "Pasar a un oral tras la mejoría clínica: un curso corto total tiene cura clínica similar a uno parenteral más largo",
        "Suspender el antibiótico en cuanto esté afebril, sin completar más días de tratamiento"
      ],
      "correct": 2,
      "whyCorrect": "Según la revisión de Pediatrics in Review 2026, los niños hospitalizados con NAC no complicada que mejoran clínicamente con antibiótico parenteral dentro de 1 a 3 días y pasan a un curso oral corto tienen tasas de cura clínica y de fracaso de tratamiento similares a quienes reciben cursos parenterales más prolongados.",
      "pearl": "La mejoría clínica y la tolerancia oral, no un número fijo de días IV, son las que guían el paso a vía oral.",
      "trap": "Prolongar la vía parenteral por costumbre, sin que eso mejore los desenlaces frente a un paso oportuno a oral.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Inpatient Management",
          "texto": "Hospitalized children with uncomplicated pneumonia who are improving clinically with parenteral antibiotics within 1 to 3 days of therapy and who were transitioned to a 3-day course of oral antibiotic therapy had similar clinical cure rates and treatment failure rates as those receiving longer parenteral antibiotic courses."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: un curso parenteral prolongado no mostró mejores desenlaces que el paso oportuno a oral.",
        "No: el paso a oral se decide por la mejoría clínica, no por completar un número fijo de días IV.",
        "Correcta: pasar a oral tras la mejoría clínica, con un curso corto total, tiene cura clínica y fracaso similares a un curso parenteral más largo.",
        "No: la mejoría clínica no exime de completar el curso de antibiótico recomendado."
      ]
    },
    {
      "id": "ped-c104",
      "topic": "Neumología · NAC: criterios de hospitalización",
      "difficulty": "residencia",
      "src": "pir_nac26",
      "tipo": "conducta",
      "vignette": "Niña de 2 años, con esquema de vacunación incompleto, con neumonía clínica no complicada. Está alerta, tolera bien la vía oral y <span class='hy'>sin tirajes ni otros signos de dificultad respiratoria grave</span>. Su frecuencia respiratoria es de 42/min (bajo el percentil 90 para la edad) y su saturación de oxígeno es 97 % en aire ambiente, a nivel del mar. ¿Amerita hospitalización por este cuadro?",
      "options": [
        "No: sin hipoxemia, dificultad respiratoria grave ni signos de alarma, se maneja de forma ambulatoria",
        "Sí, toda neumonía en un niño menor de 2 años debe hospitalizarse sin más evaluación",
        "Sí, porque su frecuencia respiratoria está elevada para la edad",
        "Sí, porque tiene el esquema de vacunación incompleto"
      ],
      "correct": 0,
      "whyCorrect": "Los criterios propuestos para hospitalizar por NAC incluyen hipoxemia (SatO₂ <90 % a nivel del mar) o cianosis, dificultad respiratoria grave (taquipnea mayor al percentil 90 para la edad, apnea, quejido, aleteo nasal), neumonía complicada, sepsis o bacteriemia, signos de alarma (letargia o alteración del estado de conciencia, desnutrición grave, convulsiones), mala tolerancia oral o vómito persistente, infección confirmada o sospechada por SARM o S. pyogenes, y comorbilidades que aumentan el riesgo de desenlaces graves. Ni la edad ni el esquema de vacunación incompleto son, por sí mismos, criterio de hospitalización.",
      "pearl": "Los criterios de hospitalización se basan en la gravedad clínica, no en la edad ni en el esquema de vacunación por sí solos.",
      "trap": "Hospitalizar solo por la edad o por el esquema de vacunación incompleto, sin evaluar signos de gravedad.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Inpatient Management (Tabla 5)",
          "texto": "Hypoxemia (pulse oximetry <90% on room air at sea level) or cyanosis; Severe respiratory distress: Tachypnea >90th percentile maximum respiratory rate for age, Apnea, Grunting, Nasal Flaring; Complicated pneumonia; Sepsis or bacteremia; Presence of danger signs: Lethargy or altered mentation, Severe malnutrition, Seizures; Poor oral intake or persistent vomiting; Confirmed or suspected infection by MRSA or Streptococcus pyogenes; Comorbid conditions that increase the risk for severe outcomes."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Summary",
          "texto": "Patients with increased risk for severe disease and unfavorable outcomes are candidates for inpatient management of pneumonia (Level of evidence: strong)."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "Correcta: sin hipoxemia, dificultad respiratoria grave ni signos de alarma, puede manejarse ambulatoriamente.",
        "No: la edad por sí sola no es un criterio de hospitalización en los criterios propuestos.",
        "No: su frecuencia respiratoria está bajo el percentil 90 para la edad, por lo que no cumple el criterio de taquipnea grave.",
        "No: el esquema de vacunación incompleto influye en la elección del antibiótico, no es un criterio de hospitalización por sí mismo."
      ]
    },
    {
      "id": "ped-c105",
      "topic": "Nefrología · IVU: cuándo ofrecer cistouretrografía miccional",
      "difficulty": "dificil",
      "src": "aap_ivu26",
      "tipo": "conducta",
      "vignette": "Niño de 18 meses con <span class='hy'>su segunda IVU febril</span>, con ecografía renal y vesical normal en ambos episodios. ¿Le ofreces cistouretrografía miccional (CUMS)?",
      "options": [
        "Sí: en menores de 2 años, la segunda IVU febril es indicación para ofrecer CUMS",
        "No: con ecografía normal en ambos episodios, la CUMS ya no aporta nada",
        "Sí, pero solo si el segundo episodio fue por un germen distinto de E. coli",
        "No: la CUMS tras la primera IVU febril ya descartó un reflujo relevante"
      ],
      "correct": 0,
      "whyCorrect": "La guía AAP 2026 sugiere ofrecer CUMS en menores de 2 años con una segunda IVU febril, en niños de 2 años o más con una segunda IVU febril sin otro factor de riesgo explicativo, y en quienes tienen anomalías relevantes en la ecografía. La ecografía normal en ambos episodios no descarta un reflujo clínicamente relevante.",
      "pearl": "La indicación de CUMS tras la primera IVU febril (solo con ecografía anormal) es distinta de la indicación tras una segunda IVU febril, ya indicada en menores de 2 años incluso con ecografía normal.",
      "trap": "Asumir que, si ya se decidió no hacer CUMS tras la primera IVU febril, tampoco se ofrece tras una segunda.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "Key Action Statement 5B: The AAP Guideline Panel suggests offering VCUG in: children with clinically relevant abnormalities detected on RBUS after a first febrile UTI, all children younger than 2 years with a second febrile UTI, and children 2 years or older with a second febrile UTI and no alternative explanatory risk factors (conditional recommendation, high certainty of evidence of test accuracy, low certainty of evidence of overall effect)."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "Correcta: en menores de 2 años, la segunda IVU febril es indicación para ofrecer CUMS, aunque la ecografía sea normal.",
        "No: la ecografía normal no descarta un reflujo clínicamente relevante; la segunda IVU febril sigue siendo indicación.",
        "No: el germen distinto de E. coli es un factor adicional, pero aquí ya hace indicación la segunda IVU febril en sí.",
        "No: la decisión tras la primera IVU febril no determina la conducta tras una segunda."
      ]
    },
    {
      "id": "ped-c106",
      "topic": "Nefrología · IVU: profilaxis en reflujo vesicoureteral de alto riesgo",
      "difficulty": "avanzada",
      "src": "aap_ivu26",
      "tipo": "conducta",
      "vignette": "Niño de 3 años con <span class='hy'>reflujo vesicoureteral grado IV y cicatriz renal demostrada</span> tras una pielonefritis febril recurrente. La familia pregunta por la profilaxis antibiótica continua.",
      "options": [
        "No ofrecerla bajo ninguna circunstancia: la evidencia global no muestra beneficio neto de la profilaxis en el reflujo vesicoureteral",
        "Solo si además tiene disfunción intestinal y vesical, sin otro criterio de alto riesgo presente",
        "Indicarla de rutina a todo grado de reflujo, igual que en el grado I-II de bajo riesgo",
        "Es una opción razonable: a diferencia del bajo riesgo, en el reflujo de alto riesgo la profilaxis sí es válida"
      ],
      "correct": 3,
      "whyCorrect": "La guía AAP 2026 sugiere no usar profilaxis de rutina en el reflujo de bajo riesgo (grado I-II sin disfunción intestinal y vesical), pero reconoce que en el reflujo de alto riesgo (grado IV o V, reflujo intrarrenal, cicatriz renal demostrada, anomalías estructurales, pielonefritis recurrente, bacteriemia con ingreso a UCI, o disfunción intestinal y vesical) la profilaxis es una opción, no una recomendación de rutina.",
      "pearl": "El reflujo grado III queda en una categoría de riesgo poco clara; ahí la profilaxis puede considerarse para familias que valoran más la posible reducción de infecciones que la exposición a antibióticos.",
      "trap": "Tratar 'profilaxis no es de rutina' como 'profilaxis nunca se ofrece', sin distinguir el reflujo de bajo riesgo del de alto riesgo.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "The panel recognized, through comprehensive evidence review, that grade III VUR spans an unclear risk category... For children with high-risk VUR, CAP is an option. The panel defined high-risk VUR as the presence of any of the following: Grade IV or grade V VUR; Intrarenal reflux; Demonstrated renal scarring/nephropathy; Renal/ureteral structural or cortical abnormalities; Recurrent pyelonephritis; Bacteremia resulting in intensive care unit admission; BBD (excluding functional constipation)."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: en el reflujo de alto riesgo la guía sí reconoce la profilaxis como una opción válida.",
        "No: la disfunción intestinal y vesical es uno de los criterios de alto riesgo, pero este caso ya cumple otro (grado IV con cicatriz renal).",
        "No: en el reflujo grado I-II de bajo riesgo la guía sugiere no usarla de rutina.",
        "Correcta: la profilaxis es una opción razonable en el reflujo de alto riesgo, a diferencia del de bajo riesgo."
      ]
    },
    {
      "id": "ped-c107",
      "topic": "Nefrología · IVU: tratamiento corto en la cistitis sin fiebre",
      "difficulty": "residencia",
      "src": "aap_ivu26",
      "tipo": "datos",
      "vignette": "Niña de 4 años, previamente sana, con ardor miccional y necesidad urgente de orinar desde ayer, <span class='hy'>sin fiebre</span>. El laboratorio confirma la infección. La familia pregunta cuántos días necesita de antibiótico.",
      "options": [
        "3 a 5 días",
        "5 a 7 días",
        "10 a 14 días",
        "Un solo día, en dosis única"
      ],
      "correct": 0,
      "whyCorrect": "En niños de 2 años o más, sin anomalía anatómica conocida, con síntomas urinarios bajos (cistitis) sin fiebre, la guía AAP 2026 sugiere un curso de 3 a 5 días. El curso de 5 a 7 días se reserva para la IVU febril (pielonefritis) en este mismo grupo, o para el lactante de 2 a 24 meses.",
      "pearl": "La duración depende del cuadro, no de una regla única: la cistitis afebril en mayores de 2 años, la IVU febril en el mismo grupo, y el lactante pequeño tienen duraciones distintas.",
      "trap": "Usar el mismo curso de 5 a 7 días para toda IVU, sin distinguir la cistitis afebril del cuadro febril.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "The panel suggests a 3- to 5-d course of antibiotics for children 2 y and older with no known underlying anatomic abnormalities of the urinary tract presenting with nonfebrile UTI with referred urinary symptoms suggestive of cystitis (specifically urinary urgency and incontinence, dysuria, or urinary frequency)."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "Correcta: cistitis afebril en mayores de 2 años sin anomalía conocida, 3 a 5 días.",
        "No: 5 a 7 días se reserva para la IVU febril o para el lactante de 2 a 24 meses.",
        "No: un curso tan prolongado no está indicado para este cuadro sin complicaciones.",
        "No: la dosis única no es el esquema recomendado en este grupo."
      ]
    },
    {
      "id": "ped-c108",
      "topic": "Nefrología · IVU: duración en el lactante de 2 a 24 meses",
      "difficulty": "residencia",
      "src": "aap_ivu26",
      "tipo": "datos",
      "vignette": "Lactante de 10 meses, con buen estado general y buena tolerancia oral, que tiene <span class='hy'>fiebre y una infección urinaria confirmada</span>. El equipo pediátrico decide la duración total del antibiótico.",
      "options": [
        "3 a 5 días, igual que en el niño mayor con cistitis",
        "10 a 14 días, por ser menor de 1 año",
        "Depende solo de si el urocultivo se negativiza a las 48 horas",
        "5 a 7 días"
      ],
      "correct": 3,
      "whyCorrect": "La guía AAP 2026 sugiere un curso de 5 a 7 días para los lactantes de 2 a 24 meses con IVU. El curso de 3 a 5 días es para la cistitis afebril en mayores de 2 años; un curso más prolongado (>7 días) se reserva para grupos de mayor riesgo (8 días a 2 meses, anomalía anatómica, bacteriemia asociada o falta de respuesta inicial).",
      "pearl": "La edad (2 a 24 meses) por sí sola ya define una duración distinta de la del niño mayor, con o sin fiebre.",
      "trap": "Prolongar el tratamiento a 10-14 días solo por la edad, sin que haya otro factor de riesgo.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "The Panel suggests a 5- to 7-d course of antibiotics for children ages 2 mo to 24 mos with UTI."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: el curso de 3 a 5 días es para la cistitis afebril en mayores de 2 años, no para este grupo de edad.",
        "No: un curso tan prolongado no está indicado solo por la edad, sin otro factor de riesgo.",
        "No: la duración se define por el cuadro y la edad, no por repetir el urocultivo a las 48 horas.",
        "Correcta: 5 a 7 días para los lactantes de 2 a 24 meses con IVU."
      ]
    },
    {
      "id": "ped-c109",
      "topic": "Nefrología · IVU: tratamiento de la pielonefritis febril en el preescolar",
      "difficulty": "dificil",
      "src": "aap_ivu26",
      "tipo": "datos",
      "vignette": "Niño de 4 años con malestar, dolor lumbar y <span class='hy'>temperatura de 39,5 °C</span>; el laboratorio confirma la infección urinaria. El equipo decide cuánto debe durar el antibiótico.",
      "options": [
        "5 a 7 días",
        "3 a 5 días, igual que cualquier IVU en un niño de esta edad",
        "Un único día de antibiótico parenteral y luego observación",
        "14 días, por tratarse de pielonefritis"
      ],
      "correct": 0,
      "whyCorrect": "En niños de 2 años o más sin anomalía anatómica conocida, la guía AAP 2026 sugiere 5 a 7 días cuando hay signos y síntomas de pielonefritis (como fiebre ≥39 °C); el curso de 3 a 5 días es para la cistitis afebril en este mismo grupo de edad.",
      "pearl": "Misma edad, distinta duración: lo que cambia el curso es si hay fiebre/pielonefritis o solo cistitis.",
      "trap": "Usar siempre el mismo curso corto (3-5 días) en el niño mayor, sin distinguir cistitis de pielonefritis febril.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "The panel suggests a 5- to 7-d course of antibiotics for children 2 y and older with no known underlying anatomic abnormalities of the urinary tract presenting with signs and symptoms concerning for pyelonephritis (eg, fever ≥102.2°F)."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "Correcta: 5 a 7 días cuando hay signos de pielonefritis, como la fiebre ≥39 °C, en el niño de 2 años o más.",
        "No: 3 a 5 días es el curso para la cistitis afebril, no para la pielonefritis febril.",
        "No: un solo día de antibiótico no es el esquema recomendado para este cuadro.",
        "No: 14 días no corresponde a este grupo sin otro factor de alto riesgo."
      ]
    },
    {
      "id": "ped-c110",
      "topic": "Nefrología · IVU: cuándo prolongar el tratamiento más de 7 días",
      "difficulty": "avanzada",
      "src": "aap_ivu26",
      "tipo": "conducta",
      "vignette": "Lactante de 5 meses con IVU febril y <span class='hy'>hemocultivo positivo para el mismo germen</span> (bacteriemia asociada). Tras la mejoría clínica inicial, el equipo decide la duración total del tratamiento. ¿Qué curso sigue la evidencia?",
      "options": [
        "El mismo curso de 5 a 7 días que cualquier lactante de 2 a 24 meses con IVU febril",
        "3 a 5 días, porque ya mejoró clínicamente",
        "Suspender el antibiótico apenas el hemocultivo se negativice, sin importar los días",
        "Un curso más prolongado (más de 7 días), por la bacteriemia asociada"
      ],
      "correct": 3,
      "whyCorrect": "La guía AAP 2026 reconoce que un curso antimicrobiano más prolongado (>7 días) puede ofrecerse a lactantes de 8 días a 2 meses, niños con anomalía anatómica genitourinaria, niños con bacteriemia asociada, o niños que no responden al curso inicial. La bacteriemia asociada es, por sí sola, uno de esos criterios de alto riesgo.",
      "pearl": "La bacteriemia asociada a la IVU es uno de los criterios que justifican prolongar el tratamiento más allá de 7 días, aunque haya mejoría clínica.",
      "trap": "Aplicar el curso estándar de 5 a 7 días a un lactante con bacteriemia asociada, sin reconocer el criterio de alto riesgo.",
      "cita": [
        {
          "donde": "AAP 2026, guía de infección urinaria (8 días a 5 años)",
          "texto": "A more prolonged antimicrobial course (>7 days) may be provided for infants age 8 d to 2 mos; children with underlying anatomic genitourinary abnormalities; children who have associated bacteremia; or children who do not respond (with resolved or resolving signs and symptoms) to their initial antimicrobial course."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: la bacteriemia asociada es un criterio de alto riesgo que justifica un curso más prolongado, no el estándar de 5 a 7 días.",
        "No: la mejoría clínica no descarta el criterio de alto riesgo que supone la bacteriemia asociada.",
        "No: la duración se decide por los criterios de riesgo, no solo por la negativización del hemocultivo.",
        "Correcta: la bacteriemia asociada justifica un curso más prolongado (>7 días), pese a la mejoría clínica."
      ]
    },
    {
      "id": "ped-c111",
      "topic": "Neumología · NAC ambulatoria: frecuencia de la dosis de amoxicilina",
      "difficulty": "residencia",
      "src": "pir_nac26",
      "tipo": "datos",
      "vignette": "Niño de 3 años con NAC no complicada que se tratará con amoxicilina en dosis alta (90 mg/kg/día) de forma ambulatoria. La madre pregunta si es mejor dividirla en <span class='hy'>2 o en 3 tomas al día</span>.",
      "options": [
        "Dividida en 2 tomas al día: tan eficaz como en 3 tomas, con mejor adherencia",
        "Dividida en 3 tomas al día: la única forma de alcanzar niveles adecuados contra el neumococo",
        "En una sola toma al día, para mejorar aún más la adherencia",
        "La frecuencia no importa, solo importa completar los días de tratamiento"
      ],
      "correct": 0,
      "whyCorrect": "Al comparar la misma dosis diaria de amoxicilina en alta dosis, dividirla en 2 tomas al día parece ser tan eficaz como en 3 tomas, con el beneficio de mejor adherencia; por eso se considera de primera línea en contextos con alta resistencia del neumococo a los betalactámicos.",
      "pearl": "La dosis diaria total (90 mg/kg/día) es lo que importa para superar la resistencia; dividirla en 2 tomas no reduce la eficacia.",
      "trap": "Asumir que más tomas al día siempre significa mejor cobertura antibiótica.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Tratamiento",
          "texto": "When comparing the same daily dose, dividing the amoxicillin dose in twice daily doses seems to be as efficacious as 3 times daily doses, with the benefit of better compliance, and thus should be considered as a first-line treatment in settings where high S. pneumoniae B-lactam resistance is common."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "Correcta: dividida en 2 tomas, la misma dosis diaria es tan eficaz como en 3 tomas, con mejor adherencia.",
        "No: la evidencia muestra eficacia similar entre 2 y 3 tomas al día con la misma dosis diaria.",
        "No: la evidencia compara 2 y 3 tomas al día, no una sola toma diaria.",
        "No: la frecuencia de la dosis sí se discute porque afecta la adherencia, aunque la dosis diaria total sea la misma."
      ]
    },
    {
      "id": "ped-c112",
      "topic": "Neumología · NAC ambulatoria: fracaso del tratamiento inicial",
      "difficulty": "dificil",
      "src": "pir_nac26",
      "tipo": "conducta",
      "vignette": "Niño de 5 años con NAC no complicada en tratamiento ambulatorio con amoxicilina. A las 72 horas <span class='hy'>sigue con fiebre y sin mejoría clínica</span>, pero no cumple criterios de hospitalización. ¿Qué haces?",
      "options": [
        "Repetir amoxicilina por otro curso completo, sin cambiar de antibiótico",
        "Hospitalizar solo porque no respondió a las 72 horas, aunque no cumpla otros criterios",
        "Cambiar a un agente oral de segunda línea (p. ej., amoxicilina-clavulánico o cefuroxima)",
        "Suspender el antibiótico y esperar, porque la mayoría de las NAC en niños son virales"
      ],
      "correct": 2,
      "whyCorrect": "El fracaso del tratamiento se considera cuando no hay mejoría clínica o de laboratorio pese a 48 horas de antibiótico apropiado. En quienes fracasan el tratamiento ambulatorio y no cumplen criterios de hospitalización, se puede usar un agente oral de segunda línea como amoxicilina-clavulánico, cefprozilo, cefuroxima, cefpodoxima, levofloxacina o linezolid.",
      "pearl": "El fracaso del tratamiento se define por la falta de mejoría a las 48 horas, no solo por persistir la fiebre un día más.",
      "trap": "Hospitalizar automáticamente ante cualquier fracaso ambulatorio, sin evaluar si cumple los criterios de ingreso.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Tratamiento",
          "texto": "Treatment failure is considered when there is a lack of clinical or laboratory improvement despite receiving 48 hours of appropriate antibiotic administration."
        },
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Tratamiento",
          "texto": "Patients who present with uncomplicated pneumonia with failed outpatient treatment and who do not meet inpatient criteria may benefit from an oral second-line agent, such as amoxicillin-clavulanate, cefprozil, cefuroxime, cefpodoxime, levofloxacin, or linezolid."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: ante el fracaso del tratamiento se cambia a un agente de segunda línea, no se repite el mismo antibiótico.",
        "No: el fracaso del tratamiento ambulatorio no es, por sí solo, un criterio de hospitalización si no cumple los demás criterios.",
        "Correcta: un agente oral de segunda línea es la opción cuando falla el tratamiento ambulatorio y no hay criterios de hospitalización.",
        "No: la falta de mejoría a las 48-72 horas, con un diagnóstico clínico de NAC, no es momento de suspender el tratamiento."
      ]
    },
    {
      "id": "ped-c113",
      "topic": "Neumología · NAC hospitalizada: sospecha de Staphylococcus aureus",
      "difficulty": "avanzada",
      "src": "pir_nac26",
      "tipo": "conducta",
      "vignette": "Niño de 7 años hospitalizado por NAC con <span class='hy'>neumonía necrotizante y derrame pleural grande</span>; se sospecha Staphylococcus aureus sensible a meticilina. El equipo discute el antibiótico.",
      "options": [
        "Ceftriaxona sola: amplio espectro y primera opción para toda NAC hospitalizada, sin excepción",
        "Evitar la ceftriaxona sola: tiene más fracasos frente a S. aureus que otras cefalosporinas anti-estafilocócicas",
        "Azitromicina sola, porque cubre bien tanto al neumococo como al estafilococo en este contexto",
        "Ampicilina sola en dosis estándar para neumococo, sin ninguna cobertura adicional para estafilococo"
      ],
      "correct": 1,
      "whyCorrect": "La ceftriaxona tiene tasas de fracaso del tratamiento más altas frente a S. aureus sensible a meticilina, comparada con otras cefalosporinas anti-estafilocócicas, y no debe usarse cuando se sospecha neumonía por S. aureus. La clindamicina o la vancomicina se usan cuando se busca cobertura de SARM, considerando los patrones locales de resistencia.",
      "pearl": "Un cuadro necrotizante o con derrame grande debe hacer sospechar S. aureus y replantear la cobertura habitual para neumococo.",
      "trap": "Asumir que la ceftriaxona, por ser de amplio espectro, cubre bien cualquier neumonía bacteriana, incluida la estafilocócica.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Inpatient Management",
          "texto": "Ceftriaxone has higher treatment failure rates when treating methicillin-sensitive Staphylococcus aureus pneumonia, when compared to other anti-staphylococcal cephalosporins, and should not be used when S. aureus pneumonia is suspected. Clindamycin and vancomycin are used when MRSA coverage is desired, though local resistance patterns should be considered."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: la ceftriaxona tiene más fracasos frente a S. aureus sensible a meticilina y no debe usarse sola si se sospecha este germen.",
        "Correcta: la ceftriaxona debe evitarse sola cuando se sospecha S. aureus, por sus mayores tasas de fracaso frente a este germen.",
        "No: la azitromicina sola no cubre adecuadamente ni al neumococo ni al estafilococo en este contexto.",
        "No: ante la sospecha de S. aureus se necesita cobertura adicional, no solo la cobertura habitual para neumococo."
      ]
    },
    {
      "id": "ped-c114",
      "topic": "Neumología · NAC hospitalizada: fracaso del tratamiento y complicaciones",
      "difficulty": "dificil",
      "src": "pir_nac26",
      "tipo": "conducta",
      "vignette": "Niño de 6 años hospitalizado por NAC, con antibiótico apropiado para su peso. A las 72 horas <span class='hy'>persiste febril y sin mejoría clínica ni de laboratorio</span>. ¿Qué debe hacerse primero?",
      "options": [
        "Cambiar empíricamente a un antibiótico de más amplio espectro, sin más estudios",
        "Esperar una semana más, porque la fiebre puede persistir varios días incluso con buena respuesta",
        "Repetir solo el hemograma y la PCR, que son suficientes para identificar la complicación",
        "Investigar complicaciones (p. ej., con ecografía o radiografía de tórax), dado que hay fracaso del tratamiento"
      ],
      "correct": 3,
      "whyCorrect": "El fracaso del tratamiento (falta de mejoría clínica o de laboratorio pese a 48 horas de antibiótico apropiado) obliga a sospechar e investigar complicaciones, con radiografía o ecografía según el caso; el hemograma, la PCR y la procalcitonina no aportan beneficio adicional para identificar complicaciones.",
      "pearl": "Ante el fracaso del tratamiento, se buscan complicaciones con imágenes, no solo con más exámenes de sangre.",
      "trap": "Cambiar de antibiótico a ciegas ante el fracaso, sin antes buscar una complicación que lo explique.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Complications and Sequelae",
          "texto": "However, it is paramount to suspect complications in all children with CAP presenting with treatment failure. In such instances, CXRs or ultrasonography are recommended as initial steps in evaluation. Laboratory testing with CBC, CRP, PCT, and blood culture do not provide additional benefit identifying complications."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: antes de cambiar el antibiótico a ciegas, se debe investigar una posible complicación.",
        "No: el fracaso del tratamiento (sin mejoría a las 48 horas) ya amerita investigar, no solo esperar más días.",
        "No: el hemograma, la PCR y la procalcitonina no aportan beneficio adicional para identificar complicaciones.",
        "Correcta: el fracaso del tratamiento obliga a sospechar e investigar complicaciones, con imágenes como paso inicial."
      ]
    },
    {
      "id": "ped-c115",
      "topic": "Neumología · NAC: desnutrición como factor de gravedad",
      "difficulty": "residencia",
      "src": "pir_nac26",
      "tipo": "conducta",
      "vignette": "Niño de 2 años con NAC clínica y <span class='hy'>desnutrición grave</span> (peso muy bajo para la edad). No tiene hipoxemia ni dificultad respiratoria grave en este momento. ¿Cómo influye la desnutrición en la decisión de manejo?",
      "options": [
        "No influye: la decisión depende solo de la saturación de oxígeno y la dificultad respiratoria",
        "Aumenta el riesgo de desenlaces graves y de muerte, y debe pesar en la decisión de manejo",
        "Solo importa si además tiene bajo peso al nacer, no la desnutrición actual",
        "La desnutrición únicamente cambia la elección del antibiótico, no el riesgo de muerte"
      ],
      "correct": 1,
      "whyCorrect": "Los niños con desnutrición moderada admitidos por neumonía tuvieron el doble de riesgo de morir comparados con niños con peso normal para la edad, y los hospitalizados con desnutrición grave tuvieron un riesgo 4,5 veces mayor. La desnutrición es, por tanto, un indicador de peor pronóstico que debe considerarse más allá de los signos vitales en el momento de la evaluación.",
      "pearl": "La desnutrición, no solo la hipoxemia o la dificultad respiratoria, es un predictor independiente de mortalidad en la NAC pediátrica.",
      "trap": "Evaluar la gravedad de la NAC solo por los signos vitales del momento, sin considerar comorbilidades como la desnutrición.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Risk Factors",
          "texto": "Children with moderate malnutrition who were admitted with pneumonia were twice as likely to die when compared with children with a normal weight for age. Furthermore, children hospitalized with severe malnutrition were 4.5 times as likely to die."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: la desnutrición es, por sí misma, un factor que aumenta el riesgo de desenlaces graves.",
        "Correcta: la desnutrición aumenta el riesgo de muerte y debe pesar en la decisión de manejo, más allá de los signos vitales actuales.",
        "No: la desnutrición actual, no solo el antecedente de bajo peso al nacer, es la que se asocia a mayor mortalidad.",
        "No: la desnutrición se asocia a mayor riesgo de muerte, no solo a un cambio en el antibiótico."
      ]
    },
    {
      "id": "ped-c116",
      "topic": "Neumología · NAC: valor de la procalcitonina",
      "difficulty": "dificil",
      "src": "pir_nac26",
      "tipo": "critica",
      "vignette": "Niño de 4 años hospitalizado por NAC con procalcitonina elevada. El residente concluye que esto <span class='hy'>confirma una etiología bacteriana</span> y que amerita vigilancia más estrecha. ¿Qué le corriges?",
      "options": [
        "Nada: la procalcitonina elevada por sí sola ya confirma una etiología bacteriana",
        "Descarta causa bacteriana, porque es un marcador exclusivamente viral",
        "No confirma causa bacteriana, pero sí se asocia a peores desenlaces y mayor estancia hospitalaria",
        "No aporta ninguna información útil en la NAC pediátrica"
      ],
      "correct": 2,
      "whyCorrect": "Una procalcitonina (PCT) más alta se asoció con peores desenlaces de la neumonía y mayor estancia hospitalaria, por lo que puede usarse para estratificar el riesgo; sin embargo, una PCT alta no aumentó la probabilidad de neumonía bacteriana ni fue diferente entre quienes recibieron antibiótico y quienes no, por lo que no confirma por sí sola una etiología bacteriana.",
      "pearl": "La procalcitonina es útil para pronóstico (gravedad, estancia), no para distinguir etiología bacteriana de viral.",
      "trap": "Usar una procalcitonina elevada como 'prueba' de que la neumonía es bacteriana.",
      "cita": [
        {
          "donde": "Pediatrics in Review 2026, Pneumonia · Laboratory and Microbiologic Testing",
          "texto": "Increased PCT was seen with both worse pneumonia outcomes and increased hospital length of stay. However, high PCT did not increase the odds of bacterial pneumonia, nor did it differ between those who received antibiotics and those who had not received antibiotics beforehand."
        }
      ],
      "verificado": "2026-12-07",
      "porOpcion": [
        "No: una PCT alta no aumentó la probabilidad de neumonía bacteriana en los estudios revisados.",
        "No: la PCT no es un marcador exclusivamente viral; una PCT alta tampoco descarta causa bacteriana.",
        "Correcta: la PCT alta se asocia a peores desenlaces y mayor estancia, pero no confirma por sí sola una causa bacteriana.",
        "No: la PCT sí aporta información pronóstica (desenlaces, estancia), aunque no diagnostique la etiología."
      ]
    },
    {
      "id": "ped-c123",
      "tipo": "diagnostico",
      "topic": "Infectología · Fiebre reumática aguda: criterio mayor de carditis",
      "difficulty": "residencia",
      "src": "nrdp_fr26",
      "vignette": "Un niño con sospecha de fiebre reumática aguda tiene una regurgitación mitral nueva, confirmada por ecocardiografía Doppler, <span class='hy'>sin hallazgos claros al examen físico que la hicieran sospechar</span>. ¿Este hallazgo cuenta como criterio mayor de Jones?",
      "options": [
        "Sí: la carditis cuenta como criterio mayor tanto si es clínica como si solo se detecta por ecocardiografía Doppler",
        "No: la carditis solo cuenta como criterio mayor si hay hallazgos clínicos claramente evidentes al examen físico directo",
        "No: un hallazgo ecocardiográfico aislado, sin soplo audible, no se considera manifestación de fiebre reumática",
        "Sí, pero solo en la población de bajo riesgo; en riesgo moderado-alto se requiere en todo caso un hallazgo clínico"
      ],
      "correct": 0,
      "whyCorrect": "Los criterios de Jones de 2015 aceptan la carditis como criterio mayor tanto si es clínica como si se detecta solo por ecocardiografía Doppler, en ambas poblaciones de riesgo; la enfermedad temprana suele detectarse así, antes de ser audible.",
      "pearl": "Carditis = criterio mayor, sea clínica o solo ecocardiográfica (Doppler); no se exige hallazgo clínico.",
      "trap": "Descartar la carditis como criterio mayor por no haber soplo audible, ignorando que el hallazgo ecocardiográfico aislado también cuenta.",
      "cita": [
        {
          "donde": "Acute rheumatic fever and rheumatic heart disease, Nature Reviews Disease Primers 2026, Table 1",
          "texto": "Carditis (clinical or on Doppler echocardiography)... early disease commonly detectable via echocardiography"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: la carditis cuenta como criterio mayor sea clínica o detectada solo por ecocardiografía Doppler.",
        "No: no se exige un hallazgo clínico evidente; el hallazgo ecocardiográfico aislado también es criterio mayor.",
        "No: un hallazgo ecocardiográfico aislado sí cuenta como carditis, criterio mayor de Jones.",
        "No: esta aceptación del hallazgo ecocardiográfico aplica a ambas poblaciones de riesgo, no solo a la de bajo riesgo."
      ]
    },
    {
      "id": "ped-c124",
      "tipo": "diagnostico",
      "topic": "Infectología · Fiebre reumática aguda: artritis según el riesgo poblacional",
      "difficulty": "residencia",
      "src": "nrdp_fr26",
      "vignette": "Un paciente de una zona de riesgo moderado a alto para fiebre reumática presenta <span class='hy'>monoartritis migratoria de rodilla</span>, sin compromiso de otras articulaciones. ¿Esto cuenta como criterio mayor de Jones en su población de riesgo?",
      "options": [
        "Sí: en población de riesgo moderado-alto, la monoartritis cuenta como criterio mayor, a diferencia del bajo riesgo",
        "No: la monoartritis no cuenta como criterio mayor, solo la poliartritis franca lo hace en cualquier población de riesgo",
        "No: en riesgo moderado-alto se exige en todo caso poliartritis migratoria clásica para contar como criterio mayor",
        "Sí, pero solo si además hay fiebre documentada por encima de 38.5°C registrada en el mismo episodio agudo"
      ],
      "correct": 0,
      "whyCorrect": "A diferencia de la población de bajo riesgo, donde el criterio mayor articular exige poliartritis, en la población de riesgo moderado-alto la poliartritis, la poliartralgia y la monoartritis cuentan como criterio mayor, pues estas formas son más frecuentes en zonas de alto riesgo.",
      "pearl": "Riesgo moderado-alto: poliartritis, poliartralgia o monoartritis cuentan como criterio mayor; bajo riesgo: solo poliartritis.",
      "trap": "Aplicar el criterio articular estricto de la población de bajo riesgo (solo poliartritis) a un paciente de riesgo moderado-alto, donde la monoartritis también es criterio mayor.",
      "cita": [
        {
          "donde": "Acute rheumatic fever and rheumatic heart disease, Nature Reviews Disease Primers 2026, Table 1",
          "texto": "Polyarthritis only [low risk]... Polyarthritis, polyarthralgia, monoarthritis [moderate and high risk]"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: en riesgo moderado-alto, la monoartritis cuenta como criterio mayor, a diferencia del bajo riesgo.",
        "No: la monoartritis sí cuenta como criterio mayor en la población de riesgo moderado-alto.",
        "No: en riesgo moderado-alto no se exige poliartritis clásica; la monoartritis también cuenta como criterio mayor.",
        "No: la monoartritis cuenta como criterio mayor por sí sola, sin que se exija fiebre documentada adicional."
      ]
    },
    {
      "id": "ped-c125",
      "tipo": "datos",
      "topic": "Infectología · Fiebre reumática aguda: umbrales de fiebre y reactantes según el riesgo",
      "difficulty": "residencia",
      "src": "nrdp_fr26",
      "vignette": "Un paciente de bajo riesgo para fiebre reumática tiene fiebre de <span class='hy'>38.2°C</span> y una VSG de 45 mm/h. ¿Estos valores cumplen los criterios menores de fiebre y de reactantes de fase aguda para su población de riesgo?",
      "options": [
        "Sí: en bajo riesgo, el umbral de fiebre es ≥38.0°C y el de VSG es ≥30 mm/h, ambos cumplidos en este caso",
        "No: en bajo riesgo, el umbral de fiebre es el mismo que en riesgo moderado-alto, ≥38.5°C, no alcanzado aquí",
        "No: el umbral de VSG en bajo riesgo es ≥60 mm/h, igual que en riesgo moderado-alto, no alcanzado en este caso",
        "Sí, pero solo cuenta como un único criterio menor combinado, no como fiebre y reactantes por separado"
      ],
      "correct": 0,
      "whyCorrect": "En la población de bajo riesgo, los umbrales menores de fiebre (≥38.0°C) y de VSG (≥30 mm/h) son más bajos que en riesgo moderado-alto (≥38.5°C y ≥60 mm/h, respectivamente); ambos umbrales se cumplen en este paciente y se cuentan como criterios menores independientes.",
      "pearl": "Bajo riesgo: fiebre ≥38.0°C, VSG ≥30 mm/h; riesgo moderado-alto: fiebre ≥38.5°C, VSG ≥60 mm/h. Son criterios menores distintos.",
      "trap": "Aplicar los umbrales más altos de la población de riesgo moderado-alto a un paciente de bajo riesgo, subestimando así los criterios menores que sí se cumplen.",
      "cita": [
        {
          "donde": "Acute rheumatic fever and rheumatic heart disease, Nature Reviews Disease Primers 2026, Table 1",
          "texto": "Fever (≥38.5°C) [moderate and high risk], Fever (≥38.0°C) [low risk]... ESR ≥60 mm/h and/or CRP ≥30 mg/l [moderate and high risk], ESR ≥30 mm/h and/or CRP ≥30 mg/l [low risk]"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: en bajo riesgo, los umbrales de fiebre (≥38.0°C) y VSG (≥30 mm/h) sí se cumplen en este caso.",
        "No: el umbral de fiebre en bajo riesgo es ≥38.0°C, menor que en riesgo moderado-alto, y sí se cumple aquí.",
        "No: el umbral de VSG en bajo riesgo es ≥30 mm/h, menor que en riesgo moderado-alto, y sí se cumple aquí.",
        "No: la fiebre y los reactantes de fase aguda se cuentan como criterios menores independientes, no combinados."
      ]
    },
    {
      "id": "ped-c126",
      "tipo": "conducta",
      "topic": "Infectología · Fiebre reumática aguda: erradicación del estreptococo",
      "difficulty": "residencia",
      "src": "nrdp_fr26",
      "vignette": "Un paciente con fiebre reumática aguda confirmada requiere erradicar la infección estreptocócica subyacente. <span class='hy'>Aún no se ha iniciado ningún antibiótico</span>. ¿Cuál es la conducta recomendada?",
      "options": [
        "Penicilina V oral por 10 días, o una dosis única de penicilina benzatínica intramuscular, que es la preferida",
        "Un curso corto de penicilina oral de solo 3 días es suficiente para erradicar la infección estreptocócica",
        "Los antiinflamatorios no esteroideos son el tratamiento de elección para erradicar la infección estreptocócica",
        "La erradicación de la infección estreptocócica no es necesaria una vez establecido el diagnóstico de fiebre reumática"
      ],
      "correct": 0,
      "whyCorrect": "Para erradicar el estreptococo del grupo A, se recomienda penicilina V oral por 10 días, o una dosis única de penicilina benzatínica intramuscular, siendo esta última la opción preferida por su mejor adherencia.",
      "pearl": "Erradicación del estreptococo: penicilina V oral 10 días, o dosis única de penicilina benzatínica IM (preferida).",
      "trap": "Creer que, una vez hecho el diagnóstico de fiebre reumática, ya no es necesario erradicar el estreptococo con antibiótico.",
      "cita": [
        {
          "donde": "Acute rheumatic fever and rheumatic heart disease, Nature Reviews Disease Primers 2026, Box 3 (Management of ARF)",
          "texto": "Eradication of group A Streptococcus. Oral penicillin V potassium (penicillin VK) for 10 days or single dose of intramuscular benzathine penicillin G (preferred)."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: penicilina V oral 10 días, o dosis única de penicilina benzatínica IM, que es la opción preferida.",
        "No: el curso recomendado de penicilina oral es de 10 días, no de 3 días.",
        "No: los AINE se usan para el tratamiento sintomático de la artritis, no para erradicar el estreptococo.",
        "No: la erradicación del estreptococo sigue siendo necesaria aun con el diagnóstico ya establecido."
      ]
    },
    {
      "id": "ped-c127",
      "tipo": "conducta",
      "topic": "Infectología · Fiebre reumática aguda: cirugía en la insuficiencia cardiaca intratable",
      "difficulty": "residencia",
      "src": "nrdp_fr26",
      "vignette": "Un paciente con carditis reumática aguda y regurgitación mitral severa recibe reposo, restricción de líquidos y medicamentos para la insuficiencia cardiaca. <span class='hy'>La insuficiencia cardiaca se vuelve intratable con el manejo médico</span>. ¿Cuál es la conducta recomendada respecto a la cirugía?",
      "options": [
        "Está indicada la cirugía para la insuficiencia cardiaca intratable, aunque se prefiere diferirla hasta que resuelva la actividad reumática aguda",
        "La cirugía está contraindicada mientras persista cualquier grado de actividad reumática aguda, sin ninguna excepción posible en ningún escenario clínico",
        "Debe realizarse cirugía de reemplazo valvular de inmediato en toda carditis reumática aguda, sin esperar la respuesta al tratamiento médico",
        "El único tratamiento posible en la insuficiencia cardiaca intratable por carditis aguda es el trasplante cardiaco urgente"
      ],
      "correct": 0,
      "whyCorrect": "La cirugía está indicada para la insuficiencia cardiaca intratable asociada a regurgitación mitral o aórtica severa por carditis reumática aguda, pero en general se prefiere diferirla hasta que la actividad reumática aguda haya resuelto, salvo que la intratabilidad lo impida.",
      "pearl": "Insuficiencia cardiaca intratable por carditis aguda = indicación de cirugía, pero preferiblemente diferida hasta resolver la actividad aguda.",
      "trap": "Asumir que toda actividad reumática aguda contraindica la cirugía de forma absoluta, incluso cuando la insuficiencia cardiaca se vuelve intratable con el tratamiento médico.",
      "cita": [
        {
          "donde": "Acute rheumatic fever and rheumatic heart disease, Nature Reviews Disease Primers 2026, Box 3 (Management of ARF)",
          "texto": "surgery for intractable heart failure associated with severe mitral or aortic regurgitation; preferable to defer surgery until acute rheumatic activity has resolved."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: la cirugía está indicada en la insuficiencia cardiaca intratable, aunque se prefiere diferirla si es posible.",
        "No: la cirugía sí está indicada cuando la insuficiencia cardiaca se vuelve intratable, pese a la actividad aguda.",
        "No: se prefiere diferir la cirugía hasta resolver la actividad aguda, no realizarla de inmediato en todos los casos.",
        "No: el trasplante cardiaco no es el único tratamiento posible; la cirugía valvular está indicada en este contexto."
      ]
    },
    {
      "id": "ped-c128",
      "tipo": "diagnostico",
      "topic": "Infectología · Fiebre reumática aguda: corea aislada",
      "difficulty": "residencia",
      "src": "nrdp_fr26",
      "vignette": "Una paciente presenta movimientos involuntarios coreicos de inicio reciente, <span class='hy'>sin fiebre, artritis ni otros hallazgos</span> de fiebre reumática. ¿Esta ausencia de otras manifestaciones descarta el diagnóstico de fiebre reumática aguda?",
      "options": [
        "No: la corea de Sydenham puede presentarse sola, sin otras manifestaciones de la enfermedad",
        "Sí: todo paciente con fiebre reumática aguda debe tener al menos dos criterios mayores presentes de forma simultánea",
        "Sí: la corea aislada corresponde en todo caso a otra causa y no se asocia con la fiebre reumática aguda",
        "No, pero solo se acepta como manifestación aislada en la población de bajo riesgo para fiebre reumática"
      ],
      "correct": 0,
      "whyCorrect": "La corea de Sydenham es una excepción entre los criterios mayores de Jones: puede presentarse sola, sin que se cumplan otros criterios mayores o menores, y sigue siendo diagnóstica de fiebre reumática aguda por sí misma.",
      "pearl": "Corea de Sydenham: única manifestación mayor que puede presentarse sola y seguir siendo diagnóstica de fiebre reumática.",
      "trap": "Descartar fiebre reumática aguda por falta de otros criterios, sin considerar que la corea aislada es una excepción reconocida.",
      "cita": [
        {
          "donde": "Acute rheumatic fever and rheumatic heart disease, Nature Reviews Disease Primers 2026, Table 1",
          "texto": "Chorea (Sydenham's)... Involuntary movements, neuropsychiatric signs; can occur alone without other criteria"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: la corea de Sydenham puede presentarse sola, sin otras manifestaciones, y sigue siendo diagnóstica.",
        "No: la corea aislada es precisamente la excepción a la necesidad de otros criterios mayores simultáneos.",
        "No: la corea aislada sí puede corresponder a fiebre reumática aguda, sin que otra causa deba asumirse primero.",
        "No: esta excepción de la corea aislada no está limitada a la población de bajo riesgo."
      ]
    },
    {
      "id": "ped-c129",
      "tipo": "diagnostico",
      "topic": "Infectología · Exantemáticas: enantema del sarampión",
      "difficulty": "residencia",
      "src": "detc_morbiliforme22",
      "vignette": "Niño de 4 años, no vacunado, con fiebre alta, tos, rinorrea y conjuntivitis de 3 días, que además presenta en la mucosa bucal <span class='hy'>pápulas gris-blanquecinas agrupadas</span>, dos días antes de que aparezca el exantema cutáneo. ¿Qué hallazgo describe?",
      "options": [
        "Manchas de Koplik, enantema patognomónico del sarampión que precede al exantema cutáneo",
        "Herpangina, hallazgo típico de la infección por enterovirus Coxsackie con vesículas en el paladar blando",
        "Candidiasis oral, hallazgo esperable solo si hay inmunosupresión concomitante",
        "Estomatitis aftosa recurrente, sin relación con el cuadro febril descrito"
      ],
      "correct": 0,
      "whyCorrect": "Las manchas de Koplik son el enantema patognomónico del sarampión: pápulas gris-blanquecinas agrupadas en la mucosa bucal cuyo inicio precede al exantema cutáneo por 48 horas y que duran solo 12 a 72 horas, por lo que pueden haber desaparecido ya al momento de la evaluación.",
      "pearl": "Manchas de Koplik: enantema patognomónico de sarampión, aparece 48 h antes del exantema y dura 12-72 h.",
      "trap": "Esperar a que aparezca el exantema cutáneo para sospechar sarampión, perdiendo la ventana del enantema de Koplik, más específico y que precede al exantema.",
      "cita": [
        {
          "donde": "Morbilliform Eruptions in the Hospitalized Child, Dermatologic Clinics 2022",
          "texto": "The pathognomonic enanthem, Koplik spots, consists of clustered gray-white to pink papules located on the buccal mucosa... Koplik spots may be absent at the time of dermatologic evaluation because their onset precedes the exanthem by 48 hours and only lasts 12 to 72 hours."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: las manchas de Koplik son el enantema patognomónico del sarampión y preceden al exantema cutáneo.",
        "No: la herpangina es típica de enterovirus Coxsackie, con vesículas en paladar blando y pilares, no pápulas gris-blanquecinas bucales.",
        "No: la candidiasis oral no es un hallazgo esperado sin otro dato de inmunosupresión en este paciente.",
        "No: la estomatitis aftosa recurrente no se relaciona con el cuadro febril exantemático descrito."
      ]
    },
    {
      "id": "ped-c130",
      "tipo": "diagnostico",
      "topic": "Infectología · Exantemáticas: fiebre manchada de las Montañas Rocosas",
      "difficulty": "residencia",
      "src": "detc_morbiliforme22",
      "vignette": "Niño de 7 años en zona con garrapatas, con fiebre y cefalea de 2 días, y un exantema macular que <span class='hy'>comenzó en muñecas y tobillos</span>, sin petequias ni púrpura visibles. ¿La ausencia de petequias descarta la fiebre manchada de las Montañas Rocosas (FMMR)?",
      "options": [
        "Sí: la FMMR requiere la presencia de petequias o púrpura para poder diagnosticarla clínicamente",
        "No: hasta un tercio de los niños con FMMR no desarrolla el componente petequial en todo el curso de la enfermedad",
        "Sí: sin petequias, el exantema de inicio acral corresponde en todo caso a otra entidad infecciosa distinta y no a FMMR",
        "No, pero solo se acepta la ausencia de petequias en los primeros 2 días de evolución del exantema"
      ],
      "correct": 1,
      "whyCorrect": "No se debe anclar el diagnóstico de FMMR al hallazgo de petequias: en una serie de 92 niños, un tercio nunca desarrolló componente petequial, por lo que un exantema macular de inicio acral sin petequias sigue siendo compatible con el diagnóstico.",
      "pearl": "FMMR: hasta un tercio de los niños no presenta petequias; no esperar este hallazgo para sospechar el diagnóstico.",
      "trap": "Descartar FMMR por ausencia de petequias, ignorando que hasta un tercio de los casos pediátricos no las desarrolla.",
      "cita": [
        {
          "donde": "Morbilliform Eruptions in the Hospitalized Child, Dermatologic Clinics 2022",
          "texto": "it is crucial not to anchor the diagnosis on the finding of petechiae. In a case series of 92 children, 32% never developed a petechial component."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el diagnóstico clínico de FMMR no exige la presencia de petequias o púrpura.",
        "Correcta: hasta un tercio de los niños con FMMR no desarrolla petequias, por lo que su ausencia no descarta el diagnóstico.",
        "No: el exantema de inicio acral sin petequias sigue siendo compatible con FMMR.",
        "No: esta excepción no está limitada a los primeros días de evolución del exantema."
      ]
    },
    {
      "id": "ped-c131",
      "tipo": "diagnostico",
      "topic": "Infectología · Exantemáticas: DRESS vs. exantema simple por fármacos",
      "difficulty": "residencia",
      "src": "detc_morbiliforme22",
      "vignette": "Niño con exantema morbiliforme confluente, fiebre y edema facial, que inició <span class='hy'>3 semanas después de empezar un anticonvulsivante</span>, con eosinofilia periférica de 1200/µL. ¿Qué diagnóstico es más probable frente a un simple exantema por fármacos?",
      "options": [
        "Exantema simple por fármacos, porque este inicia típicamente entre 4 y 14 días tras la exposición",
        "Urticaria por hipersensibilidad inmediata, dado que la eosinofilia periférica es un hallazgo constante en ella",
        "DRESS, por el intervalo de 2 a 6 semanas tras la exposición, el edema facial y la eosinofilia marcada",
        "Reacción fototóxica por el anticonvulsivante, ya que el edema facial es su manifestación característica"
      ],
      "correct": 2,
      "whyCorrect": "El DRESS se desarrolla más tarde tras la exposición al fármaco causante, típicamente 2 a 6 semanas (frente a 4-14 días del exantema simple por fármacos); el edema facial, presente en cerca de la mitad de los pacientes, y la eosinofilia periférica mayor a 700/µL son datos que orientan a DRESS.",
      "pearl": "DRESS: inicio 2-6 semanas tras el fármaco (vs. 4-14 días en el exantema simple), edema facial y eosinofilia >700/µL.",
      "trap": "Confundir DRESS con un exantema simple por fármacos por la morfología similar, sin atender al intervalo de exposición más largo, el edema facial y la eosinofilia marcada.",
      "cita": [
        {
          "donde": "Morbilliform Eruptions in the Hospitalized Child, Dermatologic Clinics 2022, Table 3",
          "texto": "DRESS syndrome usually develops later after exposure to culprit medication, typically 2 to 6 weeks... Facial edema serves as an important clue to the diagnosis, seen in around half of patients... peripheral eosinophilia (>700/μL) is the hallmark laboratory abnormality in DRESS"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el exantema simple por fármacos inicia entre 4 y 14 días, no 3 semanas, tras la exposición.",
        "No: la eosinofilia marcada no es un hallazgo típico de la urticaria por hipersensibilidad inmediata.",
        "Correcta: el intervalo de 2 a 6 semanas, el edema facial y la eosinofilia marcada orientan a DRESS.",
        "No: el edema facial descrito en este cuadro corresponde a DRESS, no a una reacción fototóxica."
      ]
    },
    {
      "id": "ped-c132",
      "tipo": "conducta",
      "topic": "Infectología · Exantemáticas: tratamiento de la fiebre manchada de las Montañas Rocosas",
      "difficulty": "residencia",
      "src": "detc_morbiliforme22",
      "vignette": "Niño de 3 años con fiebre, cefalea y exantema petequial sugestivo de fiebre manchada de las Montañas Rocosas. Los resultados serológicos confirmatorios <span class='hy'>aún no están disponibles</span>. ¿Cuál es la conducta terapéutica indicada en este momento?",
      "options": [
        "Esperar el resultado de la prueba de inmunofluorescencia indirecta antes de iniciar cualquier antibiótico empírico",
        "Evitar la doxiciclina en este paciente por su edad y usar cloranfenicol como primera línea de tratamiento",
        "Iniciar doxiciclina de inmediato, sin esperar la confirmación serológica ni limitarla por la edad del paciente",
        "Iniciar un betalactámico de amplio espectro mientras se descarta una causa bacteriana diferente al cuadro"
      ],
      "correct": 2,
      "whyCorrect": "Como la FMMR puede ser mortal si el tratamiento se retrasa más allá de los primeros 5 días de enfermedad, debe iniciarse en cuanto se considere el diagnóstico; la doxiciclina es de primera línea independientemente de la edad del paciente.",
      "pearl": "FMMR: doxiciclina de primera línea sin importar la edad, iniciada ante la sola sospecha clínica, sin esperar confirmación serológica.",
      "trap": "Retrasar el inicio de doxiciclina en un niño pequeño por temor relacionado con la edad, o esperar la confirmación serológica antes de tratar.",
      "cita": [
        {
          "donde": "Morbilliform Eruptions in the Hospitalized Child, Dermatologic Clinics 2022",
          "texto": "Because RMSF can be fatal if treatment is delayed beyond the first 5 days of illness, treatment should be started as soon as the diagnosis is entertained... Doxycycline is the first-line treatment irrespective of a child's age, as advised by both the Centers for Disease Control and Prevention and the American Academy of Pediatrics."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: esperar la confirmación serológica retrasa un tratamiento que puede ser mortal si se demora más de 5 días.",
        "No: la edad no es una razón para evitar la doxiciclina en la FMMR; no se recomienda el cloranfenicol como primera línea.",
        "Correcta: la doxiciclina es de primera línea en cualquier edad y debe iniciarse ante la sola sospecha clínica, sin esperar confirmación.",
        "No: un betalactámico de amplio espectro no cubre Rickettsia rickettsii, el agente causal de la FMMR."
      ]
    },
    {
      "id": "ped-c133",
      "tipo": "conducta",
      "topic": "Infectología · Exantemáticas: manejo escalonado del DRESS",
      "difficulty": "residencia",
      "src": "detc_morbiliforme22",
      "vignette": "Niño con DRESS confirmado por exposición a un anticonvulsivante aromático presenta <span class='hy'>compromiso hepático progresivo</span> a pesar de la suspensión del medicamento. ¿Cuál es el siguiente paso en el manejo de un caso grave como este?",
      "options": [
        "Reiniciar el anticonvulsivante aromático a dosis más baja para evaluar tolerancia real",
        "Indicar plasmaféresis como tratamiento de primera línea para todo caso grave de DRESS",
        "Suspender el seguimiento clínico una vez retirado el medicamento causante, sin tratamiento adicional",
        "Iniciar esteroides sistémicos, con reducción gradual de la dosis durante 2 a 6 meses"
      ],
      "correct": 3,
      "whyCorrect": "La retirada del medicamento causante es el pilar del manejo del DRESS, pero en los casos graves se recomienda además iniciar esteroides sistémicos, con una reducción gradual de la dosis durante 2 a 6 meses.",
      "pearl": "DRESS grave: además de retirar el fármaco causante, esteroides sistémicos con reducción gradual durante 2-6 meses.",
      "trap": "Asumir que basta con retirar el medicamento causante en un caso grave con compromiso de órgano, sin escalar a esteroides sistémicos prolongados.",
      "cita": [
        {
          "donde": "Morbilliform Eruptions in the Hospitalized Child, Dermatologic Clinics 2022",
          "texto": "The prompt removal of the offending medication is the gold-standard management of DRESS, and systemic steroids typically tapered over 2 to 6 months are recommended for severe cases."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: reintroducir el fármaco causante expone al paciente a una reacción grave recurrente.",
        "No: la plasmaféresis no es el tratamiento de primera línea recomendado para el DRESS grave.",
        "No: el compromiso hepático progresivo en un caso grave requiere tratamiento adicional, no solo retirar el fármaco.",
        "Correcta: en casos graves de DRESS, se recomiendan esteroides sistémicos con reducción gradual durante 2 a 6 meses."
      ]
    },
    {
      "id": "ped-c134",
      "tipo": "diagnostico",
      "topic": "Infectología · Exantemáticas: MIS-C vs. enfermedad de Kawasaki",
      "difficulty": "residencia",
      "src": "detc_morbiliforme22",
      "vignette": "Niña de 9 años con fiebre de 4 días, dolor abdominal intenso, vómito, labios fisurados y lengua en fresa, que además presenta <span class='hy'>disfunción miocárdica con troponina elevada y choque</span> que requiere soporte vasoactivo. ¿Qué hallazgo orienta más a síndrome inflamatorio multisistémico (MIS-C) frente a la enfermedad de Kawasaki típica?",
      "options": [
        "La presencia de labios fisurados y lengua en fresa, hallazgos exclusivos del MIS-C",
        "La fiebre de más de 3 días de duración, criterio que distingue al MIS-C de Kawasaki",
        "La edad de la paciente, ya que la enfermedad de Kawasaki solo se presenta en menores de 5 años",
        "La combinación de síntomas gastrointestinales prominentes, disfunción miocárdica y choque"
      ],
      "correct": 3,
      "whyCorrect": "Frente a Kawasaki típica, los niños con MIS-C tienden a ser mayores y a presentar con más frecuencia compromiso gastrointestinal, disfunción miocárdica, choque y citopenias; los hallazgos mucocutáneos (labios fisurados, lengua en fresa) se superponen entre ambas entidades.",
      "pearl": "MIS-C vs. Kawasaki: MIS-C → niños mayores, más síntomas GI, disfunción miocárdica, choque y citopenias; los hallazgos mucocutáneos se superponen.",
      "trap": "Atribuir los hallazgos mucocutáneos exclusivamente a una de las dos entidades, cuando en realidad se superponen, y la clave diferencial está en el compromiso sistémico.",
      "cita": [
        {
          "donde": "Morbilliform Eruptions in the Hospitalized Child, Dermatologic Clinics 2022",
          "texto": "children with MIS-C tend to be older, more likely to have gastrointestinal involvement, myocardial dysfunction, shock, higher inflammatory markers (D-dimer, ferritin, CRP), and tendency toward cytopenia (lymphopenia and thrombocytopenia)."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: los labios fisurados y la lengua en fresa también se observan en la enfermedad de Kawasaki, no son exclusivos del MIS-C.",
        "No: la duración de la fiebre por sí sola no es el criterio diferencial principal entre ambas entidades.",
        "No: la enfermedad de Kawasaki también puede presentarse en niños mayores de 5 años.",
        "Correcta: la combinación de síntomas gastrointestinales prominentes, disfunción miocárdica y choque orienta más a MIS-C que a Kawasaki típica."
      ]
    },
    {
      "id": "ped-c135",
      "tipo": "diagnostico",
      "topic": "Nutrición · Desnutrición aguda: clasificación por peso para la talla",
      "difficulty": "residencia",
      "src": "minsalud_dnt",
      "vignette": "Niña de 14 meses con peso para la talla de <span class='hy'>-3.4 desviaciones estándar</span>, sin edema. ¿Cómo se clasifica su estado nutricional según el indicador peso para la talla?",
      "options": [
        "Desnutrición aguda severa, por un puntaje Z de peso para la talla menor de -3 DE",
        "Desnutrición aguda moderada, por un puntaje Z de peso para la talla entre -2 y -3 DE",
        "Riesgo de desnutrición aguda, por un puntaje Z de peso para la talla entre -1 y -2 DE",
        "Peso adecuado para la talla, dado que el puntaje Z no corresponde a ninguna categoría de desnutrición"
      ],
      "correct": 0,
      "whyCorrect": "Según la clasificación de desnutrición aguda por peso para la talla, un puntaje Z menor de -3 desviaciones estándar corresponde a desnutrición aguda severa, mientras que entre -2 y -3 DE se clasifica como moderada y entre -1 y -2 DE como riesgo de desnutrición aguda.",
      "pearl": "P/T menor de -3 DE = desnutrición aguda severa; entre -2 y -3 DE = moderada; entre -1 y -2 DE = riesgo.",
      "trap": "Confundir el punto de corte de -3 DE (severa) con el de -2 DE (moderada), subestimando la gravedad de la desnutrición.",
      "cita": [
        {
          "donde": "Lineamiento para el manejo integrado de la desnutrición aguda moderada y severa en niños y niñas de 0 a 59 meses de edad, Tabla 5",
          "texto": "Peso para la Talla (P/T-L)... < -3... Desnutrición Aguda Severa"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "Correcta: un puntaje Z de peso para la talla menor de -3 DE clasifica como desnutrición aguda severa.",
        "No: la desnutrición aguda moderada corresponde a un puntaje Z entre -2 y -3 DE, no menor de -3 DE.",
        "No: el riesgo de desnutrición aguda corresponde a un puntaje Z entre -1 y -2 DE.",
        "No: un puntaje Z de -3.4 DE sí corresponde a una categoría de desnutrición, la más severa."
      ]
    },
    {
      "id": "ped-c136",
      "tipo": "diagnostico",
      "topic": "Nutrición · Desnutrición aguda: marasmo vs. kwashiorkor",
      "difficulty": "residencia",
      "src": "minsalud_dnt",
      "vignette": "Niño de 20 meses con pérdida marcada de peso, atrofia del panículo adiposo y <span class='hy'>edema bilateral en pies y manos</span>, sin alteraciones del cabello ni de la piel. ¿Qué fenotipo de desnutrición aguda severa corresponde?",
      "options": [
        "Marasmo, ya que la pérdida de peso marcada es el hallazgo que define este fenotipo",
        "Kwashiorkor, porque la presencia de edema nutricional, leve, moderado o severo, es constante en este fenotipo",
        "Marasmo-kwashiorkor mixto, que exige además la presencia de alteraciones del cabello y la piel para su diagnóstico",
        "Ninguno de los dos, porque el edema bilateral descarta cualquier fenotipo de desnutrición aguda severa"
      ],
      "correct": 1,
      "whyCorrect": "El kwashiorkor se caracteriza por la presencia constante de edema nutricional, leve, moderado o severo, incluso sin otros hallazgos como alteraciones del cabello o la piel; además, en este fenotipo el peso no es un indicador confiable por la presencia del edema.",
      "pearl": "Kwashiorkor: edema nutricional (leve, moderado o severo) siempre presente; marasmo: sin edema.",
      "trap": "Centrarse solo en la pérdida de peso marcada, típica del marasmo, sin reconocer que el edema bilateral define el fenotipo kwashiorkor incluso sin otros hallazgos cutáneos o del cabello.",
      "cita": [
        {
          "donde": "Lineamiento para el manejo integrado de la desnutrición aguda moderada y severa..., Tabla 6",
          "texto": "Edema... Sin edema [Marasmo]... Siempre hay presencia de edema nutricional, sea leve, moderado o severo [Kwashiorkor]"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la pérdida de peso marcada sin edema es el patrón típico del marasmo, no del cuadro descrito.",
        "Correcta: el edema nutricional, leve, moderado o severo, está presente en el kwashiorkor, incluso sin otros hallazgos.",
        "No: el diagnóstico de kwashiorkor no exige alteraciones del cabello o la piel; el edema basta para definirlo.",
        "No: el edema bilateral es precisamente el hallazgo que define el fenotipo kwashiorkor."
      ]
    },
    {
      "id": "ped-c137",
      "tipo": "datos",
      "topic": "Nutrición · Desnutrición aguda: perímetro braquial como predictor de muerte",
      "difficulty": "residencia",
      "src": "minsalud_dnt",
      "vignette": "Niño de 18 meses con perímetro braquial (PB) de <span class='hy'>10.8 cm</span>, sin otras mediciones antropométricas disponibles en este momento. ¿Qué implica este hallazgo?",
      "options": [
        "El PB no tiene valor pronóstico independiente; solo sirve como medida complementaria sin relación con la mortalidad",
        "El PB reemplaza la toma de peso y talla para la clasificación antropométrica nutricional completa",
        "Un PB menor de 11.5 cm es un predictor de riesgo de muerte por desnutrición en niños de 6 a 59 meses",
        "El PB solo es válido en niños menores de 6 meses de edad, por lo que este resultado no aplica aquí"
      ],
      "correct": 2,
      "whyCorrect": "El perímetro braquial es un indicador complementario a los indicadores antropométricos; en niños de 6 a 59 meses de edad, un valor menor de 11.5 cm se considera predictor de riesgo de muerte por desnutrición, aunque no reemplaza la toma de peso y talla.",
      "pearl": "PB menor de 11.5 cm en niños de 6-59 meses: predictor de riesgo de muerte por desnutrición.",
      "trap": "Subestimar el valor pronóstico del PB o asumir que puede reemplazar el peso y la talla, cuando en realidad es una medida complementaria con valor predictivo propio.",
      "cita": [
        {
          "donde": "Lineamiento para el manejo integrado de la desnutrición aguda moderada y severa...",
          "texto": "El perímetro del brazo es un indicador complementario a los indicadores antropométricos, utilizado en niños de 6 a 59 meses de edad, si el valor obtenido es menor de 11,5 centímetros, se considera predictor de riesgo de muerte por desnutrición... la medición del perímetro del brazo no reemplaza la toma de peso y talla"
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el PB menor de 11.5 cm sí es predictor de riesgo de muerte por desnutrición en este grupo de edad.",
        "No: el PB es un indicador complementario; no reemplaza la toma de peso y talla.",
        "Correcta: un PB menor de 11.5 cm predice riesgo de muerte por desnutrición en niños de 6 a 59 meses.",
        "No: el PB se usa en niños de 6 a 59 meses de edad, rango que incluye a este paciente de 18 meses."
      ]
    },
    {
      "id": "ped-c138",
      "tipo": "datos",
      "topic": "Nutrición · Desnutrición aguda: fórmula terapéutica F-75",
      "difficulty": "residencia",
      "src": "minsalud_dnt",
      "vignette": "Niño con desnutrición aguda severa inicia fase de estabilización con fórmula terapéutica F-75 por vía oral. Un familiar pregunta por qué <span class='hy'>no se usa una fórmula más concentrada en calorías</span> desde el inicio. ¿Qué característica de la F-75 responde a esta pregunta?",
      "options": [
        "La F-75 aporta 130 kcal en 100 ml, una concentración calórica similar a la de las fórmulas de recuperación",
        "La F-75 no tiene una concentración energética estandarizada; varía según el grado de desnutrición del niño",
        "La F-75 aporta 75 kcal en 100 ml, una concentración menor pensada para la fase de estabilización inicial",
        "La F-75 se reserva únicamente para niños mayores de 6 meses con desnutrición aguda moderada"
      ],
      "correct": 2,
      "whyCorrect": "La fórmula terapéutica F-75 aporta 75 kcal en 100 ml, una concentración calórica menor diseñada para la fase de estabilización inicial, antes de escalar a fórmulas más concentradas una vez superado el riesgo de síndrome de realimentación.",
      "pearl": "F-75: 75 kcal/100 mL, fórmula de la fase de estabilización, antes de escalar a una fórmula más concentrada.",
      "trap": "Asumir que se debe iniciar con una fórmula de mayor densidad calórica para acelerar la recuperación, sin considerar el riesgo de síndrome de realimentación en la fase inicial.",
      "cita": [
        {
          "donde": "Lineamiento para el manejo integrado de la desnutrición aguda moderada y severa..., Tabla 4",
          "texto": "La fórmula terapéutica F-75 está indicada para el manejo hospitalario de niños entre 0 y 59 meses de edad con desnutrición aguda, cumple con los estándares establecidos por la OMS para el manejo de la desnutrición aguda y aporta 75 kcal en 100 ml."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la F-75 aporta 75 kcal en 100 ml, no 130 kcal; esa concentración mayor corresponde a fórmulas posteriores.",
        "No: la F-75 tiene una composición estandarizada fija, con 75 kcal en 100 ml.",
        "Correcta: la F-75 aporta 75 kcal en 100 ml, una concentración menor adecuada para la fase de estabilización.",
        "No: la F-75 está indicada entre 0 y 59 meses de edad, no solo en mayores de 6 meses."
      ]
    },
    {
      "id": "ped-c139",
      "tipo": "conducta",
      "topic": "Nutrición · Desnutrición aguda: antibiótico empírico",
      "difficulty": "residencia",
      "src": "minsalud_dnt",
      "vignette": "Niño de 10 meses con desnutrición aguda severa, afebril, sin signos evidentes de infección al examen físico, pero con <span class='hy'>anorexia marcada</span>. ¿Cuál es la conducta recomendada respecto al uso de antibióticos?",
      "options": [
        "Esperar la aparición de fiebre u otros signos clásicos de infección antes de iniciar cualquier esquema antibiótico de tipo empírico",
        "Reservar los antibióticos para cuando se confirme un foco infeccioso específico por cultivos",
        "No iniciar antibióticos, ya que la anorexia aislada no se considera un signo relevante de infección en este contexto clínico",
        "Iniciar antibioticoterapia empírica, porque se considera que los niños con desnutrición aguda moderada o severa están infectados"
      ],
      "correct": 3,
      "whyCorrect": "Se considera que los niños con desnutrición aguda moderada y severa están infectados, por lo que deben recibir antibioticoterapia empírica; la anorexia es el signo más sensible de infección en ellos, ya que la fiebre y otros signos clásicos aparecen de forma tardía o están ausentes.",
      "pearl": "En desnutrición aguda moderada o severa: antibiótico empírico para todos, sin esperar fiebre; la anorexia es el signo más sensible de infección.",
      "trap": "Esperar fiebre u otros signos clásicos de infección antes de tratar, sin saber que estos aparecen tarde o están ausentes en la desnutrición aguda severa.",
      "cita": [
        {
          "donde": "Lineamiento para el manejo integrado de la desnutrición aguda moderada y severa...",
          "texto": "los niños con desnutrición aguda moderada y severa se encuentran infectados, en consecuencia, deberán recibir antibiótico terapia empírica... La anorexia es el signo más sensible de infección, los signos clínicos observados tempranamente en niños eutróficos, como fiebre o inflamación, aparecen de forma tardía o se encuentran ausentes en niños con desnutrición aguda severa."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: la fiebre y otros signos clásicos de infección aparecen tarde o están ausentes en la desnutrición aguda severa.",
        "No: no se debe esperar la confirmación de un foco específico para iniciar el antibiótico empírico.",
        "No: la anorexia es el signo más sensible de infección en estos niños, no un hallazgo irrelevante.",
        "Correcta: todo niño con desnutrición aguda moderada o severa debe recibir antibiótico empírico, sin esperar fiebre."
      ]
    },
    {
      "id": "ped-c140",
      "tipo": "diagnostico",
      "topic": "Nutrición · Desnutrición aguda: síndrome de realimentación",
      "difficulty": "residencia",
      "src": "minsalud_dnt",
      "vignette": "Niño con desnutrición aguda severa inicia soporte nutricional y al cuarto día presenta <span class='hy'>debilidad muscular, arritmia y alteración del estado de conciencia</span>, con hipofosfatemia e hipocalemia en los laboratorios. ¿Qué complicación se debe sospechar?",
      "options": [
        "Sepsis de origen nosocomial, sin relación alguna con el momento de inicio del soporte nutricional que recibe el paciente",
        "Toxicidad por sobredosis de micronutrientes contenidos en la fórmula terapéutica administrada por vía oral",
        "Deshidratación hipernatrémica secundaria a un aporte insuficiente de líquidos durante la hospitalización",
        "Síndrome de realimentación, que debe contemplarse dentro de los primeros 5 a 7 días del inicio del manejo nutricional"
      ],
      "correct": 3,
      "whyCorrect": "El síndrome de realimentación debe contemplarse dentro de los primeros 5 a 7 días del inicio del manejo nutricional en la desnutrición aguda severa; se caracteriza por hipofosfatemia, hipocalemia y agotamiento rápido de tiamina, que puede llevar a encefalopatía o miocardiopatía.",
      "pearl": "Síndrome de realimentación: sospecharlo en los primeros 5-7 días de iniciado el soporte nutricional; hipofosfatemia, hipocalemia y déficit de tiamina son claves.",
      "trap": "Atribuir los hallazgos a sepsis, deshidratación o toxicidad por micronutrientes, sin reconocer el patrón característico del síndrome de realimentación en los primeros días del soporte nutricional.",
      "cita": [
        {
          "donde": "Lineamiento para el manejo integrado de la desnutrición aguda moderada y severa..., Tabla 2 e Ilustración 2",
          "texto": "La presencia del síndrome de realimentación debe contemplarse dentro de los primeros 5 a 7 días del inicio del manejo del niño con desnutrición aguda severa... Entre los hallazgos del síndrome de realimentación se incluyen (55): Retención de sodio y agua... Hipocalemia... Hipofosfatemia... Agotamiento rápido de tiamina, cofactor de la glucólisis, que lleva a encefalopatía o miocardiopatía."
        }
      ],
      "verificado": "2026-12-08",
      "porOpcion": [
        "No: el cuadro descrito con hipofosfatemia e hipocalemia no corresponde al patrón esperado de una sepsis nosocomial aislada.",
        "No: no se trata de toxicidad por micronutrientes, sino de depleción electrolítica por reactivación súbita del anabolismo.",
        "No: los hallazgos descritos no corresponden al patrón de una deshidratación hipernatrémica.",
        "Correcta: el síndrome de realimentación debe sospecharse en los primeros 5 a 7 días del soporte nutricional, con hipofosfatemia e hipocalemia."
      ]
    },
    {
      "id": "ped-c159",
      "tipo": "datos",
      "topic": "Neumología · Neumonía: corte de hipoxemia según altitud",
      "difficulty": "residencia",
      "src": "minsalud_gpc42",
      "vignette": "Lactante de 10 meses es evaluado en un municipio situado a <span class='hy'>2300 msnm</span>, con tos, taquipnea y tiraje subcostal compatibles con neumonía. La saturación de oxígeno al aire ambiente es de 91%. ¿Cómo interpretas esta cifra?",
      "options": [
        "Es hipoxemia para esa altitud: el corte en ese rango es ≤90%",
        "No es hipoxemia, porque el corte universal es ≤94% sin importar la altitud",
        "No es hipoxemia: a esa altitud el corte es ≤85%",
        "Es hipoxemia solo si además hay cianosis visible"
      ],
      "correct": 0,
      "whyCorrect": "La guía ajusta el punto de corte de hipoxemia según la altitud sobre el nivel del mar: entre 2001 y 2500 msnm se considera hipoxemia una SaO2 ≤90%. Una saturación de 91% en ese rango cae por debajo de lo normal, aunque no cumpliría el corte plano de 94% que se usa a nivel del mar.",
      "pearl": "El corte de hipoxemia baja a medida que aumenta la altitud: ≤94% (0-1500 msnm), ≤92% (1501-2000), ≤90% (2001-2500), ≤88% (2501-3000), ≤85% (3000-3500), ≤83% (3500-4000).",
      "trap": "Aplicar el corte de ≤94% de nivel del mar sin ajustar por la altitud del lugar de atención.",
      "cita": [
        {
          "donde": "Guía 42, recomendación 4 (Oximetría)",
          "texto": "Se recomienda que todo niño o niña con diagnóstico de bronquiolitis o neumonía con cualquiera de los signos que definen un caso de neumonía más una saturación de oxígeno ≤94% (de 0 a 1500 msnm) debe hospitalizarse o remitirse para hospitalizar. La cifra de SaO2 podrá variar de acuerdo a la altitud sobre el nivel del mar en la que se atiende al menor, en sitios 1501-2000 msnm considerar hipoxemia una cifra de SaO2 ≤92%, de 2001-2500 msnm ≤90%, 2501-3000 mnsm ≤88%, 3000-3500 msnm ≤85%, 3500-4000 msnm ≤83."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "Correcta: entre 2001-2500 msnm el corte de hipoxemia es ≤90%, y 91% cae por debajo de lo esperado para esa altitud.",
        "No: el corte de 94% solo aplica entre 0 y 1500 msnm; a mayor altitud el corte es más bajo.",
        "No: ≤85% corresponde al rango de 3000-3500 msnm, no al de 2001-2500 msnm.",
        "No: la definición de hipoxemia por oximetría no exige cianosis visible asociada."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ped-c160",
      "tipo": "diagnostico",
      "topic": "Gastroenterología · EDA: clasificar el estado de hidratación por signos",
      "difficulty": "residencia",
      "src": "aiepi_libro",
      "vignette": "Niño de 20 meses con diarrea de 24 horas de evolución. Al examinarlo está letárgico, bebe con dificultad y <span class='hy'>el pliegue cutáneo se recupera muy lentamente (≥2 segundos)</span>; los ojos no están hundidos. ¿Cómo clasifica su estado de hidratación?",
      "options": [
        "Diarrea sin deshidratación",
        "Diarrea con algún grado de deshidratación",
        "Diarrea con deshidratación grave",
        "Diarrea con alto riesgo de deshidratación"
      ],
      "correct": 2,
      "whyCorrect": "La clasificación de deshidratación grave exige dos de los siguientes signos: letárgico o inconsciente, ojos hundidos, no puede beber o bebe con dificultad, y pliegue cutáneo que se recupera muy lentamente. Este niño tiene letargia, dificultad para beber y pliegue muy lento: tres signos de esa fila, aunque no tenga ojos hundidos, lo que ya clasifica como deshidratación grave.",
      "pearl": "Deshidratación grave: dos de letárgico/inconsciente, ojos hundidos, no puede beber o bebe con dificultad, pliegue muy lento (≥2 s). No se necesitan los cuatro signos, solo dos.",
      "trap": "Exigir que estén presentes todos los signos (incluyendo ojos hundidos) para clasificar deshidratación grave, cuando basta con dos cualquiera de la fila roja.",
      "cita": [
        {
          "donde": "AIEPI - Libro Clínico (OMS/OPS).",
          "texto": "Dos de los siguientes signos: Letárgico o inconsciente. Ojos hundidos. No puede beber o bebe con dificultad. El pliegue cutáneo se recupera muy lentamente (dos o más segundos): DIARREA CON DESHIDRATACIÓN GRAVE."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "No: tener tres signos de la fila roja (letargia, dificultad para beber, pliegue muy lento) descarta «sin deshidratación».",
        "No: «algún grado» corresponde a signos distintos (intranquilo/irritable, bebe ávidamente, pliegue lento <2 s), no a letargia ni pliegue ≥2 s.",
        "Correcta: con dos o más signos de la fila roja (aquí, tres) se clasifica como deshidratación grave, sin necesitar los cuatro signos.",
        "No: «alto riesgo» se reserva para vómito persistente, diarrea de alto gasto o rechazo a la vía oral sin cumplir los signos de deshidratación establecida."
      ]
    },
    {
      "id": "ped-c161",
      "tipo": "conducta",
      "topic": "Gastroenterología · EDA: disentería con signos de sepsis, antibiótico empírico",
      "difficulty": "residencia",
      "src": "who_diar24",
      "vignette": "Niño de 3 años con diarrea con sangre y moco de 2 días de evolución y fiebre de 39.5 °C, que ahora está <span class='hy'>letárgico, con llenado capilar de 4 segundos y taquicardia marcada</span>, compatible con sepsis, y no tolera la vía oral. ¿Cuál es el tratamiento antibiótico empírico más apropiado?",
      "options": [
        "Ceftriaxona parenteral, por la sospecha de bacteriemia o sepsis asociada a la disentería",
        "Metronidazol oral, cubriendo una posible amebiasis como causa de la disentería",
        "Ciprofloxacina oral de manejo ambulatorio, sin necesidad de ingreso hospitalario",
        "Loperamida más hidratación oral, sin iniciar ningún antibiótico en este momento"
      ],
      "correct": 0,
      "whyCorrect": "La diarrea con sangre se trata con antibiótico. Este niño además está grave (letargo, fiebre alta, mala perfusión) y no tolera la vía oral: requiere hospitalización y antibiótico parenteral, y la ceftriaxona es la opción.",
      "pearl": "Disentería en un niño grave: hospitalizar y ceftriaxona parenteral (50 a 80 mg/kg al día). Ajustar según la resistencia local.",
      "trap": "Tratar un cuadro con signos de sepsis como una disentería ambulatoria no complicada, usando antibiótico oral o ningún antibiótico.",
      "cita": [
        {
          "donde": "OMS, Guideline on management of pneumonia and diarrhoea, 2024",
          "texto": "WHO recommends treatment with antibiotics rather than no antibiotics"
        },
        {
          "donde": "OMS, Guideline on management of pneumonia and diarrhoea, 2024",
          "texto": "second line: Ceftriaxone: 50–80 mg/kg daily for three days"
        },
        {
          "donde": "OMS Europa, Pocket book of primary health care for children, 2022, p. 286",
          "texto": "Severely ill children: high fever (> 39 °C), lethargic, abdominal distension"
        }
      ],
      "verificado": "2026-12-24",
      "porOpcion": [
        "Correcta: niño grave con disentería y sin vía oral: ceftriaxona parenteral.",
        "No: el metronidazol se reserva para amebiasis diagnosticada.",
        "No: está grave y debe hospitalizarse; no es candidato a manejo ambulatorio oral.",
        "No: la diarrea con sangre requiere antibiótico y la loperamida no se usa."
      ]
    },
    {
      "id": "ped-c162",
      "tipo": "datos",
      "topic": "Gastroenterología · EDA: Plan A, zinc y SRO combinados según edad",
      "difficulty": "residencia",
      "src": "who_diar24",
      "vignette": "Antes del alta de urgencias, la madre de una niña de <span class='hy'>3 años</span> pide que le anoten las indicaciones para la casa: la niña tiene gastroenteritis, está hidratada y come bien. Con el manejo que sugiere hoy la OMS, ¿qué debe quedar escrito sobre el suplemento y el suero?",
      "options": [
        "Zinc 20 mg al día y 100-200 mL de suero tras cada evacuación",
        "Zinc 20 mg al día y 50-100 mL de suero tras cada evacuación",
        "Zinc 5 mg al día y 100-200 mL de suero tras cada evacuación",
        "Zinc 5 mg al día y 50-100 mL de suero tras cada evacuación"
      ],
      "correct": 2,
      "whyCorrect": "La OMS sugiere 5 mg de zinc al día en los niños de hasta 10 años, y en el Plan A desde los 2 años se dan 100 a 200 mL de SRO después de cada deposición. AIEPI dice: 10 mg de zinc en menores de 6 meses y 20 mg en los mayores.",
      "pearl": "Plan A: zinc 5 mg al día (OMS) y SRO tras cada deposición, 50-100 mL en menores de 2 años y 100-200 mL desde los 2 años. AIEPI: zinc 10 o 20 mg según la edad.",
      "trap": "Anotar la dosis alta de zinc o el volumen de suero de los menores de 2 años.",
      "cita": [
        {
          "donde": "OMS, Guideline on management of pneumonia and diarrhoea, 2024",
          "texto": "WHO suggests a 5 mg daily dose of oral zinc for up to 14 days"
        },
        {
          "donde": "OMS Europa, Pocket book of primary health care for children, 2022, Chart 1A",
          "texto": "50–100 mL if the child is < 2 years"
        },
        {
          "donde": "OMS Europa, Pocket book of primary health care for children, 2022, Chart 1A",
          "texto": "100–200 mL if the child is 2 years or older."
        },
        {
          "donde": "AIEPI - Libro Clínico (OMS/OPS), referencia anterior",
          "texto": "Los niños menores de seis meses deben recibir 10 mg. de zinc elemental y los mayores de seis meses, 20 mg."
        }
      ],
      "verificado": "2026-12-25",
      "porOpcion": [
        "No: el volumen es correcto, pero la OMS sugiere 5 mg de zinc, no 20.",
        "No: 20 mg supera lo que sugiere la OMS y 50-100 mL es el volumen de los menores de 2 años.",
        "Correcta: 5 mg de zinc al día y 100-200 mL de suero por deposición a partir de los 2 años.",
        "No: 50-100 mL es el volumen para menores de 2 años."
      ]
    },
    {
      "id": "ped-c163",
      "tipo": "conducta",
      "topic": "Neumología · Neumonía pediátrica: por qué no sumar clavulanato de rutina",
      "difficulty": "residencia",
      "src": "pir_nac26",
      "vignette": "Niño de 4 años con NAC no complicada por neumococo recibe ampicilina parenteral en el hospital. Un familiar insiste en pasar a amoxicilina-clavulanato en lugar de amoxicilina sola «para cubrir mejor la resistencia». <span class='hy'>La resistencia neumocócica a la penicilina no se produce por betalactamasa</span>. ¿Por qué, en principio, no hace falta agregar el clavulanato?",
      "options": [
        "Porque el clavulanato está formalmente contraindicado en todo niño menor de 5 años de edad",
        "Porque la resistencia neumocócica no es por betalactamasa; el clavulanato solo cubre otros gérmenes",
        "Porque la amoxicilina sola no alcanza niveles séricos terapéuticos adecuados para este fin",
        "Porque el clavulanato solo existe en presentación intravenosa, sin forma oral disponible"
      ],
      "correct": 1,
      "whyCorrect": "La amoxicilina/ampicilina en dosis alta ha sido el agente de elección porque alcanza niveles séricos suficientes para superar la resistencia neumocócica (mediada por cambios en las proteínas fijadoras de penicilina, no por betalactamasa); el amoxicilina-clavulanato (o ampicilina-sulbactam) solo aporta cobertura adicional para productores de betalactamasa como H. influenzae o M. catarrhalis, sin beneficio adicional demostrado frente a la amoxicilina sola contra el neumococo.",
      "pearl": "La resistencia neumocócica a la penicilina no es por betalactamasa: agregar clavulanato/sulbactam no aporta beneficio adicional comprobado contra el neumococo, solo cubre productores de betalactamasa.",
      "trap": "Asumir que «cubrir mejor la resistencia» siempre significa agregar un inhibidor de betalactamasa, sin considerar el mecanismo real de la resistencia neumocócica.",
      "cita": [
        {
          "donde": "Sanguineti GG, San Martin S, Behnam-Terneus M, Cunill-De Sautu B.",
          "texto": "Parenteral high-dose ampicillin (300–400mg/kg/d) monotherapy has been the agent of choice for most patients as ampicillin can reach higher serum levels and overcome pneumococcal resistance... Ampicillin-sulbactam is an option to cover β-lactamase-producing bacteria; however, large observational studies do not show additional benefit when compared to ampicillin alone."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "No: el clavulanato no está contraindicado por edad en niños de 4 años.",
        "Correcta: la resistencia neumocócica no es por betalactamasa, y el clavulanato solo cubre otros gérmenes (H. influenzae, M. catarrhalis), sin beneficio adicional contra el neumococo.",
        "No: la amoxicilina/ampicilina en dosis alta sí alcanza niveles séricos suficientes para superar la resistencia neumocócica.",
        "No: la amoxicilina-clavulanato sí existe en presentación oral, no solo intravenosa."
      ]
    },
    {
      "id": "ped-c164",
      "tipo": "conducta",
      "topic": "Neumología · Neumonía complicada: manejo del derrame pleural loculado",
      "difficulty": "dificil",
      "src": "lancet_ccap20",
      "vignette": "Niño de 6 años con NAC complicada con derrame pleural loculado de tamaño moderado, con empeoramiento clínico pese a antibiótico adecuado por 72 horas. Una ecografía de tórax confirma loculaciones. <span class='hy'>Empeora pese a 72 horas de antibiótico adecuado</span>. ¿Cuál es la conducta más apropiada respecto al espacio pleural?",
      "options": [
        "Tomar la decisión sobre drenaje y posible fibrinólisis intrapleural guiada por la imagen y el drenaje del espacio pleural",
        "Continuar solo con antibiótico intravenoso, sin ninguna intervención sobre el derrame, sin importar la evolución",
        "Indicar toracotomía con decorticación de entrada, sin intentar antes un drenaje menos invasivo",
        "Suspender los antibióticos, porque la presencia de derrame descarta causa bacteriana"
      ],
      "correct": 0,
      "whyCorrect": "Ante una neumonía complicada con derrame no resuelto por antibiótico, la información de la imagen y el drenaje del espacio pleural debe guiar la decisión sobre fibrinólisis intrapleural; la mayoría de los pacientes se tratan con drenaje y rara vez se necesita cirugía más extensa, por lo que ir directo a toracotomía, no intervenir el derrame, o suspender antibióticos no son conductas respaldadas.",
      "pearl": "En el derrame paraneumónico complicado, la imagen y el drenaje pleural guían si se usa fibrinólisis intrapleural; la cirugía extensa rara vez es necesaria.",
      "trap": "Saltar directo a cirugía extensa (toracotomía con decorticación) sin antes guiar la decisión con la imagen y el drenaje del espacio pleural.",
      "cita": [
        {
          "donde": "de Benedictis FM, Kerem E, Chang AB, Colin AA, Zar HJ, Bush A.",
          "texto": "Information from pleural space imaging and drainage should guide the decision on whether to administer intrapleural fibrinolytics. Most patients are treated by drainage and more extensive surgery is rarely needed."
        }
      ],
      "verificado": "2026-12-16",
      "porOpcion": [
        "Correcta: la imagen y el drenaje del espacio pleural guían la decisión sobre fibrinólisis intrapleural ante un derrame complicado.",
        "No: no intervenir el derrame no está respaldado cuando hay empeoramiento clínico pese a antibiótico adecuado por 72 horas.",
        "No: la cirugía extensa rara vez es necesaria; la mayoría se tratan con drenaje, no con toracotomía de entrada.",
        "No: la presencia de un derrame paraneumónico complicado no descarta causa bacteriana ni justifica suspender antibióticos."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ped-c165",
      "tipo": "diagnostico",
      "topic": "Síncope pediátrico · Mioclonías breves y bloqueo incompleto de rama derecha: hallazgos normales, no epilepsia",
      "difficulty": "residencia",
      "src": "udea_sincope_ped25",
      "vignette": "Adolescente de 14 años sin antecedentes acude a urgencias tras desmayarse mientras le hacían un tatuaje sentada, con palidez y diaforesis previas. Según su amiga, <span class='hy'>sus brazos y piernas se movieron de forma espasmódica por unos segundos</span> tras caer, recuperando el alerta en medio minuto. El ECG muestra bloqueo incompleto de rama derecha; examen físico y neurológico normales. ¿Cuál es la conducta más adecuada?",
      "options": [
        "Iniciar ácido valproico profiláctico y solicitar resonancia cerebral urgente, porque las sacudidas confirman una crisis generalizada",
        "Hospitalizar en cuidados intermedios pediátricos para ecocardiograma y Holter inmediato por el bloqueo incompleto de rama derecha",
        "Diagnosticar síncope vasovagal, tranquilizar y enseñar maniobras de contrapresión",
        "Solicitar prueba de mesa basculante de forma obligatoria antes del alta, por ser la única prueba validada en pediatría"
      ],
      "correct": 2,
      "whyCorrect": "Es un cuadro típico de síncope vasovagal desencadenado por dolor o estrés emocional, con pródromo autonómico y recuperación inmediata. Aproximadamente en el 10 % de los niños y adolescentes con síncope pueden observarse sacudidas musculares breves sin que ello implique un trastorno convulsivo, y el bloqueo incompleto de rama derecha es un hallazgo normal en jóvenes.",
      "pearl": "Hasta en el 10 % de los síncopes pediátricos pueden verse movimientos musculares breves tras la caída, sin que eso signifique epilepsia.",
      "trap": "Interpretar cualquier sacudida muscular durante la pérdida de consciencia como prueba de una crisis convulsiva.",
      "cita": [
        {
          "donde": "Salamanca Caballero ES et al. Sección «Síncope por mediación neural», p. 10.",
          "texto": "durante la pérdida de conciencia, el niño o adolescente, permanece inmóvil, pero aproximadamente en el 10 % de los casos, se pueden observar movimientos musculares y no significar un trastorno convulsivo."
        },
        {
          "donde": "Salamanca Caballero ES et al. Viñeta clínica (desenlace), p. 14.",
          "texto": "Los hallazgos del ECG para la paciente de un bloqueo incompleto de la rama derecha del haz de His son hallazgos normales en adultos jóvenes y no suelen asociarse con síncope en reposo."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: las mioclonías breves posteriores a la caída, con recuperación inmediata, son típicas de síncope convulsivo benigno, no de epilepsia.",
        "No: el bloqueo incompleto de rama derecha aislado es un hallazgo normal en jóvenes y no exige ecocardiograma ni Holter urgentes.",
        "Correcta: el cuadro es un síncope vasovagal típico; corresponde tranquilizar, educar y enseñar maniobras de contrapresión.",
        "No: el tilt-test no está totalmente validado en pediatría y no es obligatorio cuando la historia ya es típica de vasovagal."
      ]
    },
    {
      "id": "ped-c166",
      "tipo": "diagnostico",
      "topic": "Síncope pediátrico · Mordedura de lengua: punta (síncope) frente a borde lateral (epilepsia)",
      "difficulty": "residencia",
      "src": "udea_sincope_ped25",
      "vignette": "Escolar de 11 años pierde la consciencia brevemente en el colegio; sus padres temen epilepsia porque se mordió la lengua al caer. El docente refiere que el niño palideció, cayó flácido y <span class='hy'>respondió orientado a los 20 segundos</span>. ¿Qué patrón de la lesión lingual y la fase posterior al evento apoya con más precisión el diagnóstico de síncope?",
      "options": [
        "Mordedura en el borde lateral de la lengua, con incontinencia urinaria y confusión de 3 minutos",
        "Mordedura en la punta de la lengua, con caída flácida y recuperación completa en menos de 30 segundos",
        "Ausencia de mordedura lingual, con actividad motora iniciada antes de la caída y caída tónica rígida",
        "Incontinencia urinaria aislada, cuya ausencia descartaría por completo una crisis epiléptica generalizada"
      ],
      "correct": 1,
      "whyCorrect": "La lesión lingual es un buen predictor de crisis epiléptica, pero también puede ocurrir en síncope; en este caso se ubica en la punta de la lengua (por el golpe al caer) y no en el borde lateral, como ocurre típicamente en las crisis epilépticas. La caída flácida y la recuperación completa en menos de 30 segundos también favorecen el síncope.",
      "pearl": "En síncope la mordedura de lengua, si ocurre, suele ser en la punta; en epilepsia suele ser lateral, con recuperación más lenta.",
      "trap": "Asumir que toda mordedura de lengua, o su ausencia, discrimina por sí sola entre síncope y epilepsia sin mirar su ubicación.",
      "cita": [
        {
          "donde": "Salamanca Caballero ES et al. Sección «Perlas para diagnósticos diferenciales», p. 11.",
          "texto": "La lesión en la lengua es un buen predictor de crisis epilépticas, sin embargo, en sincope también se puede presentar, pero es menos frecuente y se ubica en la punta de la lengua y no en la parte lateral como en las crisis convulsivas de origen epiléptico."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: la mordedura lateral y la confusión mayor de 30 segundos orientan a crisis epiléptica, no a síncope.",
        "Correcta: la mordedura en la punta de la lengua, la caída flácida y la recuperación rápida y completa favorecen el síncope.",
        "No: la caída tónica rígida y la actividad motora previa a la caída sugieren origen epiléptico.",
        "No: la incontinencia urinaria puede ocurrir en ambos cuadros e incluso ser más frecuente en síncope, por lo que no diferencia entre ellos."
      ]
    },
    {
      "id": "ped-c167",
      "tipo": "datos",
      "topic": "Síncope pediátrico · Escala EGSYS: ponderación de ítems y punto de corte cardiovascular",
      "difficulty": "dificil",
      "src": "udea_sincope_ped25",
      "vignette": "Adolescente de 15 años sufre un síncope súbito sin pródromos mientras corría en un entrenamiento, precedido de palpitaciones intensas; su ECG muestra <span class='hy'>QTc prolongado</span>. Al aplicar la escala EGSYS adaptada a pediatría (palpitaciones, ECG anormal y síncope de esfuerzo presentes), ¿qué puntuación obtiene y qué implica?",
      "options": [
        "6 puntos (palpitaciones +2, ECG anormal +2, esfuerzo +2), por debajo de un umbral de alto riesgo de 8 puntos",
        "7 puntos (palpitaciones +3, ECG anormal +2, esfuerzo +2), que indica manejo ambulatorio con mesa basculante",
        "8 puntos (palpitaciones +4, ECG anormal +2, esfuerzo +2), sugestivo de origen vasovagal atípico por el ejercicio",
        "10 puntos (palpitaciones +4, ECG anormal +3, esfuerzo +3), por encima del punto de corte de 3, que obliga a remisión a cardiología pediátrica"
      ],
      "correct": 3,
      "whyCorrect": "En la escala EGSYS, palpitaciones suman +4, ECG anormal +3 y síncope de esfuerzo +3 (además de síncope en supino +2, y restas de -1 por pródromos o factores precipitantes). Con estos tres ítems presentes el puntaje es 10, muy por encima del punto de corte de más de 3 puntos, que sugiere origen cardiovascular y obliga a remisión temprana a cardiología pediátrica.",
      "pearl": "EGSYS: palpitaciones +4, ECG anormal +3, síncope de esfuerzo +3, supino +2, pródromos -1, factores precipitantes -1; corte > 3 puntos = origen cardiovascular.",
      "trap": "Usar ponderaciones o un punto de corte distintos a los definidos por la escala (+4/+3/+3 y corte > 3).",
      "cita": [
        {
          "donde": "Salamanca Caballero ES et al. Sección «Puntajes (scores)», p. 13.",
          "texto": "Los ítems evaluados son: palpitaciones (+4), ECG anormal (+3), síncope de esfuerzo (+3), sincope en posición supina (+2), síntomas prodrómicos (-1), y factores precipitantes (-1). El puntaje de corte es más de 3 puntos, lo que sugiere un origen cardiovascular del síncope."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: las ponderaciones (+2/+2/+2) y el punto de corte de 8 no corresponden a la escala EGSYS.",
        "No: ECG anormal y esfuerzo valen +3 cada uno, no +2, y el punto de corte no es 7.",
        "No: ECG anormal y esfuerzo valen +3, no +2, y el síncope durante el esfuerzo sugiere causa cardíaca, no vasovagal.",
        "Correcta: con palpitaciones +4, ECG anormal +3 y esfuerzo +3 el total es 10, muy por encima del corte de 3, que obliga a remisión cardiológica."
      ]
    },
    {
      "id": "ped-c168",
      "tipo": "datos",
      "topic": "Síncope pediátrico · El factor que mejor predice la recurrencia del síncope vasovagal",
      "difficulty": "residencia",
      "src": "udea_sincope_ped25",
      "vignette": "Niña de 10 años ha tenido 4 episodios de síncope vasovagal típico en el último año, con pródromos de calor y visión borrosa, examen físico y ECG normales. Sus padres preguntan qué tan probable es que recurra y si <span class='hy'>la prueba de mesa basculante ayudaría a predecirlo</span>. ¿Cuál es la respuesta basada en la evidencia disponible?",
      "options": [
        "El factor más predictivo de recurrencia es el número de eventos referidos al momento de la consulta, no los resultados de la mesa basculante",
        "El grado de bradicardia documentado en la mesa basculante es el principal predictor de recurrencia, por lo que debería indicarse de rutina en todo niño con síncope vasovagal recurrente",
        "El uso temprano de betabloqueadores orales reduce de forma definitiva la recurrencia en todos los escolares con episodios frecuentes, según los estudios disponibles",
        "Los pródromos prolongados y el sexo femenino predicen por sí solos un mal pronóstico vital, con evolución a arritmia ventricular maligna en la adolescencia"
      ],
      "correct": 0,
      "whyCorrect": "El pronóstico del síncope vasovagal pediátrico es en general bueno, aunque la recurrencia puede llegar hasta el 46 %. Los estudios no muestran relación entre los resultados de la mesa basculante o la farmacoterapia preventiva y la probabilidad de recurrencia; el factor más predictivo demostrado es el número de eventos referidos al momento de la consulta.",
      "pearl": "En síncope vasovagal pediátrico, ni la mesa basculante ni la farmacoterapia preventiva predicen la recurrencia; el mejor predictor es el número de eventos previos referidos.",
      "trap": "Asumir que la mesa basculante o los betabloqueadores permiten predecir o reducir de forma consistente la recurrencia en pediatría.",
      "cita": [
        {
          "donde": "Salamanca Caballero ES et al. Sección «Pronóstico», p. 14.",
          "texto": "En los estudios no se ha demostrado relación entre los resultados de la prueba de mesa basculante o el uso de terapia farmacológica preventiva con la probabilidad de recurrencia del síncope. Se ha demostrado como el factor más predictivo de la recurrencia en pacientes pediátricos, el número de eventos referidos al momento de la consulta."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "Correcta: el número de eventos referidos al momento de la consulta es el factor más predictivo de recurrencia; mesa basculante y farmacoterapia no la predicen.",
        "No: los resultados de la mesa basculante no se han relacionado con la probabilidad de recurrencia.",
        "No: no hay evidencia de que los betabloqueadores reduzcan de forma definitiva la recurrencia en todos los casos.",
        "No: los pródromos y el sexo femenino no predicen evolución a arritmia ventricular maligna."
      ]
    },
    {
      "id": "ped-c169",
      "tipo": "diagnostico",
      "topic": "Síncope pediátrico · Criterios de taquicardia postural ortostática y su manejo inicial",
      "difficulty": "dificil",
      "src": "udea_sincope_ped25",
      "vignette": "Adolescente de 16 años presenta mareo, cefalea, palpitaciones y presíncope a los 5 minutos de estar de pie en clase. ECG y examen físico normales; sin caída tensional en los primeros 15 segundos, pero su frecuencia cardíaca sube de 72 a 110 lpm (<span class='hy'>+38 lpm</span>) en los primeros 10 minutos de pie. ¿Cuál es la interpretación y el manejo inicial correctos?",
      "options": [
        "Es hipotensión ortostática inicial por un desajuste fisiológico transitorio; requiere iniciar midodrina desde la primera consulta",
        "Es hipotensión ortostática retardada por disfunción autonómica avanzada; requiere hospitalización y estudio neuroautonómico invasivo",
        "Cumple criterio de taquicardia postural ortostática; el manejo inicial es educación, líquidos, sal y maniobras de contrapresión",
        "Descarta cualquier trastorno ortostático, porque la frecuencia cardíaca de pie no llegó a superar los 120 latidos por minuto"
      ],
      "correct": 2,
      "whyCorrect": "Los criterios de taquicardia postural ortostática incluyen un aumento de la frecuencia cardíaca mayor de 30 lpm (o una frecuencia mayor de 120 lpm) dentro de los primeros 10 minutos de bipedestación. El criterio es disyuntivo, así que un alza de 38 lpm ya lo cumple. La mayoría de los pacientes no requiere medicación; el manejo inicial es educación, hidratación, sal y maniobras de contrapresión.",
      "pearl": "POTS: aumento de FC > 30 lpm (o FC > 120 lpm) en los primeros 10 minutos de pie; la mayoría no necesita medicación.",
      "trap": "Exigir que la frecuencia cardíaca supere los 120 lpm, ignorando que el criterio también se cumple con un alza mayor de 30 lpm.",
      "cita": [
        {
          "donde": "Salamanca Caballero ES et al. Secciones «Síncope por hipotensión ortostática» y «Tratamiento», p. 10 y 13.",
          "texto": "Los criterios diagnósticos son un aumento de la frecuencia cardíaca de más de 30 lpm durante una prueba de mesa basculante o una frecuencia cardíaca superior a 120 lpm dentro de los 10 minutos posteriores a la rotación de la mesa de la posición horizontal a la vertical... La mayoría no necesita medicación."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: la hipotensión ortostática inicial ocurre en los primeros 15 segundos, y la midodrina no es manejo de primera línea.",
        "No: la hipotensión retardada ocurre después de 3 minutos de pie; aquí el hallazgo es un alza de FC, no una caída tensional tardía.",
        "Correcta: un aumento de FC > 30 lpm en los primeros 10 minutos de pie cumple el criterio de POTS; el manejo inicial es conservador.",
        "No: el criterio es disyuntivo (> 30 lpm o > 120 lpm), por lo que un alza de 38 lpm ya lo cumple."
      ]
    },
    {
      "id": "ped-c170",
      "tipo": "diagnostico",
      "topic": "Síncope pediátrico · Taquicardia postural ortostática en adolescentes: el umbral más exigente de 40 lpm",
      "difficulty": "dificil",
      "src": "udea_sincope_gandara",
      "vignette": "Una adolescente de 16 años consulta por mareo crónico, palpitaciones, «niebla mental» y fatiga marcados al ponerse de pie. En la prueba de ortostatismo activa de 10 minutos, su PA pasa de 112/70 mmHg en supino a 108/68 mmHg de pie, y su frecuencia cardíaca sube de 78 a <span class='hy'>122 lpm de forma sostenida</span>. ¿Cuál interpretación corresponde específicamente a su grupo de edad?",
      "options": [
        "Descarta taquicardia postural ortostática porque su frecuencia cardíaca en bipedestación no alcanzó un valor absoluto de 140 lpm sostenido durante toda la prueba",
        "Cumple criterio de hipotensión ortostática clásica con respuesta refleja, dado el cuadro de mareo crónico y palpitaciones al ponerse de pie que relata la paciente",
        "Cumple criterio de taquicardia postural ortostática en adolescentes (12–19 años): aumento sostenido de la FC ≥ 40 lpm en los primeros 10 minutos de pie, sin hipotensión ortostática concomitante",
        "No cumple criterio de taquicardia postural ortostática porque en el rango de edad de esta adolescente el umbral exigido es un aumento mínimo de ≥ 20 lpm sostenido"
      ],
      "correct": 2,
      "whyCorrect": "La frecuencia cardíaca aumentó 44 lpm (de 78 a 122 lpm) de forma sostenida en los primeros 10 minutos, sin caída tensional ortostática (solo −4/−2 mmHg). Para personas de 12 a 19 años, el corte diagnóstico de taquicardia postural ortostática es un incremento sostenido ≥ 40 lpm, más exigente que el umbral general de otras fuentes que no distinguen por edad.",
      "pearl": "En adolescentes de 12 a 19 años, el corte específico para taquicardia postural ortostática es ≥ 40 lpm sostenido en 10 minutos (no el umbral genérico de ≥ 30 lpm que usan fuentes que no diferencian por edad).",
      "trap": "Aplicar siempre el umbral genérico (≥ 30 lpm o > 120 lpm) sin reconocer que algunas fuentes exigen ≥ 40 lpm específicamente en el rango de 12 a 19 años.",
      "cita": [
        {
          "donde": "Gándara Ricardo JA. Síncope: abordaje diagnóstico. Tabla 1, p. 386.",
          "texto": "Aumento sostenido de la frecuencia cardíaca de 30 lpm, dentro de los 10 minutos posteriores, a pasar de una posición decúbito supino a una posición de pie. (40 lpm en individuos de 12 a 19 años de edad), sin criterio de hipotensión ortostática concomitante."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: el umbral no exige 140 lpm; basta el incremento sostenido ≥ 40 lpm en 12-19 años, sin necesidad de superar esa cifra absoluta.",
        "No: con una variación de solo −4/−2 mmHg no hay hipotensión ortostática clásica, que exige ≥ 20/10 mmHg.",
        "Correcta: en 12-19 años el corte es ≥ 40 lpm sostenido en 10 minutos sin hipotensión ortostática concomitante, y aquí el alza fue de 44 lpm.",
        "No: invierte y reduce el umbral; en adolescentes el criterio es más alto (≥ 40 lpm), no ≥ 20 lpm."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ped-c171",
      "tipo": "diagnostico",
      "topic": "Síncope pediátrico · Síncope durante el esfuerzo frente a posejercicio: una bandera roja cardíaca diferente al mecanismo benigno",
      "difficulty": "residencia",
      "src": "udea_sincope_ped25",
      "vignette": "Durante un partido de fútbol, un adolescente de 15 años pierde súbitamente la conciencia mientras corría a máxima velocidad en pleno segundo tiempo, sin náuseas ni diaforesis previas. Recupera la conciencia en 25 segundos. ¿Cuál es la distinción clínica fundamental entre el síncope <span class='hy'>durante el esfuerzo</span> y el síncope posejercicio?",
      "options": [
        "Ambos son benignos por hiperactividad vagal debida a la pérdida del bombeo muscular venoso; basta con hidratación y retorno al deporte",
        "El síncope a mitad del esfuerzo sugiere fuertemente etiología cardíaca, mientras que el posejercicio comparte el mismo mecanismo que el síncope vasovagal",
        "El síncope posejercicio indica miocardiopatía hipertrófica subyacente, mientras que el intraesfuerzo corresponde más bien a hipotensión ortostática inicial benigna",
        "Debe ordenarse primero una mesa basculante, por estar plenamente validada en pediatría para descartar cardiopatía antes del ECG"
      ],
      "correct": 1,
      "whyCorrect": "La relación temporal con el ejercicio es un discriminador clínico mayor: el síncope durante el esfuerzo pico sugiere fuertemente una etiología cardíaca (incapacidad de aumentar el gasto cardíaco o arritmia), mientras que el síncope inmediatamente posejercicio comparte el mismo mecanismo que el síncope vasovagal, por la pérdida súbita del bombeo muscular con un ventrículo relativamente vacío.",
      "pearl": "Síncope a mitad del esfuerzo = bandera roja cardíaca; síncope posejercicio = comparte mecanismo con el síncope vasovagal.",
      "trap": "Tratar como benigno cualquier síncope relacionado con el ejercicio sin distinguir si ocurrió durante el esfuerzo pico o después de este.",
      "cita": [
        {
          "donde": "Salamanca Caballero ES et al. Abordaje del síncope en el paciente pediátrico. Sección «Perlas para diagnósticos diferenciales», p. 10-11.",
          "texto": "Actividad: El síncope a mitad del esfuerzo o ejercicio sugiere etiología cardíaca. El que sucede postejercicio comparte el mismo mecanismo que el síncope vasovagal."
        },
        {
          "donde": "Salamanca Caballero ES et al. Abordaje del síncope en el paciente pediátrico. Sección «Diagnóstico y evaluación inicial», p. 11.",
          "texto": "no es una prueba totalmente validada en la población pediátrica, por lo que la Asociación Canadiense de Cardiología Pediátrica ha limitado su utilidad."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: ese mecanismo benigno aplica al síncope posejercicio, no al que ocurre a mitad del esfuerzo.",
        "Correcta: el síncope intraesfuerzo es bandera roja cardíaca; el posejercicio comparte mecanismo con el síncope vasovagal.",
        "No: invierte por completo la semiología entre esfuerzo y posesfuerzo.",
        "No: la mesa basculante no está plenamente validada en pediatría y el ECG de 12 derivaciones es obligatorio desde la evaluación inicial."
      ]
    },
    {
      "id": "ped-c172",
      "tipo": "diagnostico",
      "topic": "Síncope pediátrico · EGSYS y desencadenantes inusuales como ruidos fuertes: bandera roja de canalopatía",
      "difficulty": "dificil",
      "src": "udea_sincope_ped25",
      "vignette": "Un niño de 11 años es llevado tras un síncope súbito ocurrido al sonar la alarma de incendios del colegio, sin pródromos autonómicos ni ambiente caluroso. La madre refiere palpitaciones previas (+4 en EGSYS) y ECG anormal (+3). ¿Qué implica este puntaje EGSYS y el tipo de desencadenante?",
      "options": [
        "Su puntaje EGSYS es ≤ 3 puntos, porque el desencadenante de ruidos fuertes resta 1 punto adicional al tratarse de un precipitante vasovagal típico y benigno",
        "El Modified Calgary Syncope Score fue diseñado específicamente para predecir muerte súbita en lactantes con cardiopatía congénita estructural ya conocida",
        "En pediatría, los síncopes provocados por ruidos fuertes o sustos repentinos deben interpretarse como un síncope vasovagal de tipo emocional y benigno, sin que se requiera ningún estudio adicional",
        "Supera el punto de corte (> 3 puntos en EGSYS, con palpitaciones +4 y ECG anormal +3), y los desencadenantes inusuales como ruidos fuertes son una característica de alto riesgo pediátrica que obliga a descartar canalopatías"
      ],
      "correct": 3,
      "whyCorrect": "EGSYS asigna: palpitaciones (+4), ECG anormal (+3), síncope de esfuerzo (+3), posición supina (+2), síntomas prodrómicos (−1) y factores precipitantes (−1); un puntaje mayor de 3 sugiere origen cardiovascular. Además, los desencadenantes inusuales como ruidos fuertes, miedo o estrés emocional intenso figuran explícitamente entre las características de alto riesgo del síncope pediátrico, distintas del Modified Calgary Syncope Score (que diferencia convulsiones de síncope, no predice muerte súbita).",
      "pearl": "EGSYS pediátrico: palpitaciones (+4), ECG anormal (+3), esfuerzo (+3), supino (+2), pródromo (−1), precipitante (−1); corte > 3 = origen cardiovascular. Ruidos fuertes/susto son característica de alto riesgo, no un precipitante reflejo benigno.",
      "trap": "Asumir que un síncope desencadenado por un susto o ruido fuerte en un niño es siempre vasovagal benigno, sin considerar la posibilidad de una canalopatía.",
      "cita": [
        {
          "donde": "Salamanca Caballero ES et al. Abordaje del síncope en el paciente pediátrico. Sección «Puntajes (scores)», p. 13.",
          "texto": "Los ítems evaluados son: palpitaciones (+4), ECG anormal (+3), síncope de esfuerzo (+3), sincope en posición supina (+2), síntomas prodrómicos (-1), y factores precipitantes (-1). El puntaje de corte es más de 3 puntos, lo que sugiere un origen cardiovascular del síncope."
        },
        {
          "donde": "Salamanca Caballero ES et al. Abordaje del síncope en el paciente pediátrico. Tabla 2 (Característica de alto riesgo del síncope), p. 13.",
          "texto": "Desencadenantes inusuales: ruidos fuertes, miedo, estrés emocional"
        },
        {
          "donde": "Salamanca Caballero ES et al. Abordaje del síncope en el paciente pediátrico. Sección «Puntajes (scores)», p. 13.",
          "texto": "Modified Calgary Syncope Score: consiste en un cuestionario de 7 preguntas diagnosticas relacionadas con la historia médica ... Se ha diseñado para diferenciar entre convulsiones y síncope en niños."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "No: el ruido fuerte súbito no resta puntos como precipitante reflejo; es, al contrario, una característica de alto riesgo.",
        "No: el Modified Calgary Syncope Score diferencia convulsiones de síncope en niños, no predice muerte súbita en lactantes.",
        "No: tratarlo como reflejo benigno sin descartar canalopatía es una trampa potencialmente letal en pediatría.",
        "Correcta: EGSYS > 3 sugiere origen cardiovascular, y los desencadenantes inusuales como ruidos fuertes son bandera roja pediátrica."
      ]
    },
    {
      "id": "ped-c173",
      "tipo": "conducta",
      "topic": "Síncope pediátrico · Seguridad al prescribir: detectar una dosis de betabloqueador claramente errónea",
      "difficulty": "avanzada",
      "src": "udea_sincope_ped25",
      "vignette": "Al revisar un capítulo de actualización pediátrica para considerar manejo farmacológico de segunda línea en una adolescente con síncopes vasovagales muy frecuentes refractarios a medidas conservadoras, encuentras literalmente la frase <span class='hy'>«atenolol 12 mg/kg/día»</span> junto a «Metoprolol 1-2 mg/kg/Día». ¿Qué conducta clínica segura corresponde ante este hallazgo?",
      "options": [
        "No prescribir 12 mg/kg/día de atenolol: es una probable errata tipográfica (omisión de guion en «1-2 mg/kg/día», análoga a metoprolol); la 1.ª línea sigue siendo las medidas no farmacológicas y toda dosis pediátrica debe verificarse en fuentes farmacológicas validadas",
        "Administrar atenolol 12 mg/kg/día fraccionado cada 12 horas tal cual figura impreso en el texto, asumiendo que esta adolescente tiene un mayor metabolismo hepático propio de su grupo etario y que por eso tolera dosis más altas",
        "Reemplazarlo de rutina por el agonista alfa-adrenérgico listado en el mismo capítulo, a dosis de 10 mg cada 6 horas, en todo niño que presente un único episodio aislado de síncope vasovagal",
        "Solicitar un tilt test antes y después de iniciar cualquier medicación, porque en población pediátrica su resultado predice de forma fiable la probabilidad de recurrencia del síncope"
      ],
      "correct": 0,
      "whyCorrect": "Una dosis de atenolol de 12 mg/kg/día representa una sobredosis potencialmente grave (bradicardia severa, hipotensión, bloqueo AV). Su cercanía textual a «Metoprolol 1-2 mg/kg/Día» sugiere una omisión de guion (1-2 → 12). Además, el mismo capítulo señala que ni el tilt test ni la terapia farmacológica preventiva se han relacionado con la probabilidad de recurrencia del síncope en estudios pediátricos.",
      "pearl": "Ninguna dosis pediátrica debe memorizarse o prescribirse de un solo texto sin verificarla en una fuente farmacológica validada, sobre todo si luce desproporcionada frente a un fármaco análogo en la misma lista.",
      "trap": "Transcribir ciegamente una dosis de un documento de estudio sin contrastarla, asumiendo que todo lo impreso en una memoria de curso es seguro para prescribir.",
      "cita": [
        {
          "donde": "Salamanca Caballero ES et al. Abordaje del síncope en el paciente pediátrico. Sección «Tratamiento», p. 14.",
          "texto": "Betabloqueadores: atenolol 12 mg/kg/día, Metoprolol 1-2 mg/kg/Día, propanolol 0,4-4 mg/kg/día"
        },
        {
          "donde": "Salamanca Caballero ES et al. Abordaje del síncope en el paciente pediátrico. Sección «Pronóstico», p. 14.",
          "texto": "En los estudios no se ha demostrado relación entre los resultados de la prueba de mesa basculante o el uso de terapia farmacológica preventiva con la probabilidad de recurrencia del síncope."
        }
      ],
      "verificado": "2026-12-17",
      "porOpcion": [
        "Correcta: es una probable errata tipográfica; nunca prescribir 12 mg/kg/día de atenolol sin verificar en fuentes farmacológicas validadas.",
        "No: transcribir ciegamente una dosis potencialmente tóxica es un error crítico de seguridad.",
        "No: el agonista alfa-adrenérgico listado se dosifica cada 12 horas, no cada 6, y no se indica tras un único episodio.",
        "No: el mismo capítulo señala que el resultado del tilt test no se relaciona con la probabilidad de recurrencia."
      ]
    },
    {
      "id": "ped-c174",
      "topic": "Infectología pediátrica · Sepsis: clasificación con el puntaje de Phoenix",
      "difficulty": "residencia",
      "src": "phoenix24",
      "vignette": "Niña de 4 años con neumonía. Su puntaje de Phoenix es de 3: 2 puntos respiratorios y 1 de coagulación, con <span class='hy'>0 puntos cardiovasculares</span>. ¿Cómo se clasifica?",
      "options": [
        "Choque séptico",
        "Sepsis grave",
        "Sepsis",
        "Infección con respuesta inflamatoria sistémica"
      ],
      "correct": 2,
      "whyCorrect": "Con infección sospechada y 2 puntos o más es sepsis. El choque séptico exige al menos 1 punto cardiovascular. El término sepsis grave se considera redundante.",
      "pearl": "Sepsis: Phoenix ≥ 2. Choque: sepsis más ≥ 1 punto cardiovascular.",
      "trap": "Seguir usando SIRS y sepsis grave en pediatría.",
      "cita": [
        {
          "donde": "Schlapbach LJ et al. JAMA 2024;331:665, resumen",
          "texto": "Pediatric sepsis in children (<18 years) with suspected infection was identified by at least 2 points in the novel Phoenix Sepsis Score, including dysfunction of the respiratory, cardiovascular, coagulation, and/or neurological systems; and septic shock as sepsis with at least 1 cardiovascular point in the Phoenix Sepsis Score."
        },
        {
          "donde": "Schlapbach LJ et al. JAMA 2024;331:665, resumen",
          "texto": "prior pediatric sepsis criteria that used systemic inflammatory response syndrome (SIRS) criteria, which have poor predictive properties, and included the redundant term, severe sepsis"
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "diagnostico",
      "porOpcion": [
        "No: no tiene puntos cardiovasculares.",
        "No: ese término se considera redundante.",
        "Correcta: 3 puntos sin componente cardiovascular.",
        "No: los criterios de SIRS predicen mal y fueron reemplazados."
      ]
    },
    {
      "id": "ped-c175",
      "topic": "Infectología pediátrica · Sepsis: puntaje mínimo para definirla",
      "difficulty": "basica",
      "src": "phoenix24",
      "vignette": "Niño de 6 años con infección sospechada en urgencias. ¿Cuál es el <span class='hy'>puntaje mínimo de Phoenix</span> que define sepsis?",
      "options": [
        "1 punto",
        "2 puntos",
        "3 puntos",
        "4 puntos"
      ],
      "correct": 1,
      "whyCorrect": "Sepsis es infección sospechada con 2 puntos o más en el puntaje de Phoenix.",
      "pearl": "Phoenix evalúa respiratorio, cardiovascular, coagulación y neurológico.",
      "trap": "Creer que un solo punto de cualquier sistema basta.",
      "cita": [
        {
          "donde": "Schlapbach LJ et al. JAMA 2024;331:665, resumen",
          "texto": "Pediatric sepsis in children (<18 years) with suspected infection was identified by at least 2 points in the novel Phoenix Sepsis Score, including dysfunction of the respiratory, cardiovascular, coagulation, and/or neurological systems; and septic shock as sepsis with at least 1 cardiovascular point in the Phoenix Sepsis Score."
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "datos",
      "porOpcion": [
        "No: se requieren al menos 2.",
        "Correcta: 2 puntos o más.",
        "No: el umbral es menor.",
        "No: el umbral es menor."
      ]
    },
    {
      "id": "ped-c176",
      "topic": "Infectología pediátrica · Sepsis: lactato que suma punto cardiovascular",
      "difficulty": "dificil",
      "src": "phoenix24",
      "vignette": "Niño con sepsis, sin hipotensión grave para la edad ni vasoactivos. ¿A partir de qué <span class='hy'>lactato</span> hay componente cardiovascular que lo define como choque séptico?",
      "options": [
        "Mayor de 2 mmol/L",
        "Mayor de 3 mmol/L",
        "Mayor de 4 mmol/L",
        "Mayor de 5 mmol/L"
      ],
      "correct": 3,
      "whyCorrect": "El componente cardiovascular incluye hipotensión grave para la edad, lactato mayor de 5 mmol/L o necesidad de vasoactivos.",
      "pearl": "En pediatría, el corte del resumen de Phoenix es lactato > 5 mmol/L.",
      "trap": "Extrapolar el corte de 2 mmol/L de la definición de choque del adulto.",
      "cita": [
        {
          "donde": "Schlapbach LJ et al. JAMA 2024;331:665, resumen",
          "texto": "Septic shock was defined as children with sepsis who had cardiovascular dysfunction, indicated by at least 1 cardiovascular point in the Phoenix Sepsis Score, which included severe hypotension for age, blood lactate exceeding 5 mmol/L, or need for vasoactive medication."
        }
      ],
      "verificado": "2026-12-24",
      "tipo": "datos",
      "porOpcion": [
        "No: es el corte del adulto, no el de esta definición.",
        "No: el corte es mayor de 5.",
        "No: el corte es mayor de 5.",
        "Correcta: más de 5 mmol/L."
      ]
    },
    {
      "id": "ped-c177",
      "topic": "Neonatología · Sífilis congénita: manejo del recién nacido expuesto",
      "difficulty": "dificil",
      "src": "cdc_its21",
      "vignette": "Recién nacido a término con examen normal y título no treponémico igual al materno (1:8). La madre recibió penicilina benzatínica <span class='hy'>3 semanas antes del parto</span>. El líquido cefalorraquídeo salió contaminado con sangre y no es interpretable. ¿Cuál es el tratamiento?",
      "options": [
        "Penicilina G benzatínica 50.000 U/kg en dosis única",
        "Penicilina G cristalina IV durante 10 días",
        "Ampicilina más gentamicina IV durante 7 días",
        "Seguimiento con RPR cada 2 a 3 meses, sin tratar"
      ],
      "correct": 1,
      "whyCorrect": "El tratamiento materno iniciado menos de 30 días antes del parto hace posible la sífilis congénita. La dosis única de benzatínica exige evaluación completa y normal; con un líquido no interpretable se requieren 10 días de penicilina G.",
      "pearl": "Benzatínica en dosis única en el recién nacido solo con evaluación completa normal y seguimiento seguro.",
      "trap": "Dar la dosis única porque el examen físico es normal y el título no está elevado.",
      "cita": [
        {
          "donde": "STI Treatment Guidelines, Congenital Syphilis, Scenario 2",
          "texto": "The mother received the recommended regimen but treatment was initiated <30 days before delivery."
        },
        {
          "donde": "STI Treatment Guidelines, Congenital Syphilis, Scenario 2, Recommended Regimens",
          "texto": "If any part of the neonate’s evaluation is abnormal or not performed, if the CSF analysis is uninterpretable because of contamination with blood, or if follow-up is uncertain, a 10-day course of penicillin G is required."
        }
      ],
      "verificado": "2026-12-26",
      "tipo": "conducta",
      "porOpcion": [
        "No: la evaluación está incompleta.",
        "Correcta: curso de 10 días.",
        "No: la ampicilina no es tratamiento de la sífilis congénita.",
        "No: es un caso de sífilis congénita posible y requiere tratamiento."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ped-c178",
      "topic": "Neonatología · Sífilis congénita: título neonatal diagnóstico",
      "difficulty": "residencia",
      "src": "cdc_its21",
      "vignette": "Madre con RPR de <span class='hy'>1:8</span> en el parto. ¿A partir de qué título de RPR en el recién nacido, con la misma técnica, la serología por sí sola clasifica la sífilis congénita como confirmada o altamente probable?",
      "options": [
        "1:4",
        "1:8",
        "1:16",
        "1:32"
      ],
      "correct": 3,
      "whyCorrect": "Se requiere un título neonatal al menos cuatro veces mayor que el materno: con 1:8 materno, 1:32 o más (dos diluciones).",
      "pearl": "Cuatro veces el título equivale a dos diluciones por encima de la madre.",
      "trap": "Tomar 1:16 como cuádruple: es apenas el doble de 1:8.",
      "cita": [
        {
          "donde": "STI Treatment Guidelines, Congenital Syphilis, Scenario 1",
          "texto": "a serum quantitative nontreponemal serologic titer that is fourfold§ (or greater) higher than the mother’s titer at delivery (e.g., maternal titer = 1:2, neonatal titer ≥1:8 or maternal titer = 1:8, neonatal titer ≥1:32)¶"
        }
      ],
      "verificado": "2026-12-26",
      "tipo": "datos",
      "porOpcion": [
        "No: es menor que el materno.",
        "No: igual al materno puede ser paso de anticuerpos.",
        "No: es solo el doble, una dilución.",
        "Correcta: cuatro veces el materno."
      ],
      "estado": "pendiente"
    },
    {
      "id": "ped-c179",
      "topic": "Neonatología · Sífilis congénita: clasificación del recién nacido",
      "difficulty": "dificil",
      "src": "cdc_its21",
      "vignette": "Recién nacido con examen normal y RPR 1:2; el materno en el parto es 1:4. La madre recibió el esquema de penicilina adecuado a su estadio <span class='hy'>en el segundo trimestre</span>, sin datos de reinfección. ¿Cómo se clasifica?",
      "options": [
        "Sífilis congénita confirmada o altamente probable",
        "Sífilis congénita posible",
        "Sífilis congénita menos probable",
        "Sífilis congénita improbable"
      ],
      "correct": 2,
      "whyCorrect": "Examen normal, título no mayor de cuatro veces el materno y tratamiento adecuado durante el embarazo iniciado 30 días o más antes del parto, sin reinfección: congénita menos probable.",
      "pearl": "Tratada durante el embarazo: menos probable. Tratada antes del embarazo y con título bajo estable: improbable.",
      "trap": "Confundir menos probable con improbable: la diferencia es cuándo se trató la madre.",
      "cita": [
        {
          "donde": "STI Treatment Guidelines, Congenital Syphilis, Scenario 3",
          "texto": "The mother was treated during pregnancy, treatment was appropriate for the infection stage, and the treatment regimen was initiated ≥30 days before delivery."
        },
        {
          "donde": "STI Treatment Guidelines, Congenital Syphilis, Scenario 3",
          "texto": "The mother has no evidence of reinfection or relapse."
        }
      ],
      "verificado": "2026-12-26",
      "tipo": "diagnostico",
      "porOpcion": [
        "No: no hay hallazgos ni título cuatro veces mayor.",
        "No: el tratamiento materno fue adecuado y a tiempo.",
        "Correcta: menos probable.",
        "No: exige tratamiento adecuado antes del embarazo."
      ],
      "estado": "pendiente"
    },
{
 "id": "ped-c180",
 "topic": "Pediatría · Talla baja: retraso constitucional",
 "difficulty": "residencia",
 "src": "pir_tb25",
 "vignette": "Niño de 13 años remitido por talla baja. Ha crecido paralelo a su curva, con velocidad de crecimiento normal. Sin pubertad aún; el padre \"creció tarde\". Proporciones y examen normales. La <span class='hy'>edad ósea está atrasada 2 años</span> y la talla de los padres es promedio. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Talla baja familiar",
  "Retraso constitucional del crecimiento",
  "Déficit de hormona de crecimiento",
  "Hipotiroidismo adquirido"
 ],
 "correct": 1,
 "whyCorrect": "Velocidad de crecimiento normal, edad ósea atrasada, pubertad tardía y antecedente paterno configuran retraso constitucional, una de las dos causas más frecuentes de talla baja.",
 "pearl": "Retraso constitucional: edad ósea atrasada. Talla baja familiar: edad ósea acorde y padres bajos.",
 "trap": "Confundirlo con talla baja familiar sin mirar la edad ósea ni la talla de los padres.",
 "cita": [
  {
   "donde": "Short Stature for the General Pediatrician (Diaz A et al.), resumen",
   "texto": "Familial SS and constitutional delay of growth are the most common causes of short stature."
  },
  {
   "donde": "Short Stature for the General Pediatrician (Diaz A et al.), resumen",
   "texto": "and determining the bone age, will allow the clinician to have a clear understanding of the reason(s) why the child is short."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "diagnostico",
 "porOpcion": [
  "No: cursa con padres bajos y edad ósea acorde con la cronológica.",
  "Correcta: retraso constitucional.",
  "No: cursaría con velocidad de crecimiento disminuida.",
  "No: frenaría la velocidad de crecimiento."
 ]
},
{
 "id": "ped-c181",
 "topic": "Pediatría · Talla baja: pequeño para la edad gestacional sin recuperación",
 "difficulty": "residencia",
 "src": "pir_tb25",
 "vignette": "Niña de 3 años, nacida <span class='hy'>pequeña para la edad gestacional</span>, que no alcanzó una talla normal a los 2 años. Tiene facies con rasgos dismórficos. Come bien y el examen de abdomen y tórax es normal. ¿Cuál es la conducta más adecuada?",
 "options": [
  "Estudiar causas genéticas de talla baja",
  "Controlar la talla de nuevo a los 6 años",
  "Dar suplementos nutricionales hipercalóricos",
  "Clasificarla como retraso constitucional"
 ],
 "correct": 0,
 "whyCorrect": "Los niños pequeños para la edad gestacional que no normalizan la talla a los 2 años y tienen dismorfias o proporciones anormales deben estudiarse por causas genéticas.",
 "pearl": "Pequeño para la edad gestacional sin recuperación a los 2 años más dismorfias: pensar en causa genética.",
 "trap": "Seguir esperando la recuperación del crecimiento después de los 2 años.",
 "cita": [
  {
   "donde": "Short Stature for the General Pediatrician (Diaz A et al.), resumen",
   "texto": "Children who are small for gestational age, whose height are not normal by age 2 years, and have dysmorphic features or abnormal body proportions should have an evaluation for genetic causes of SS."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: evaluación genética.",
  "No: la ventana de recuperación ya pasó y hay dismorfias.",
  "No: no hay datos de desnutrición.",
  "No: el cuadro tiene datos de enfermedad, no de variante normal."
 ]
},
{
 "id": "ped-c182",
 "topic": "Pediatría · Talla baja: velocidad de crecimiento anormal",
 "difficulty": "basica",
 "src": "pir_tb25",
 "vignette": "Niño de 8 años que en los últimos 2 años pasó del percentil 40 al percentil 5 de talla. Refiere cansancio. Los padres tienen talla promedio. El examen físico no muestra dismorfias. ¿Cuál es la conducta?",
 "options": [
  "Tranquilizar y control anual de talla",
  "Iniciar hormona de crecimiento",
  "Estudiar causas endocrinas y sistémicas",
  "Rotularlo como talla baja familiar"
 ],
 "correct": 2,
 "whyCorrect": "Una velocidad de crecimiento anormal obliga a buscar endocrinopatías, enfermedad inflamatoria, malabsorción, factores ambientales o mosaicismo cromosómico.",
 "pearl": "Cruzar percentiles hacia abajo nunca se explica como variante normal sin estudio.",
 "trap": "Mirar solo la talla del día y no la trayectoria en la curva.",
 "cita": [
  {
   "donde": "Short Stature for the General Pediatrician (Diaz A et al.), resumen",
   "texto": "Children with abnormal growth velocity should be evaluated for endocrinopathies, inflammatory conditions, intestinal malabsorption, environmental factors, and/or chromosome mosaicism."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "No: la caída de percentiles exige estudio.",
  "No: no se trata sin identificar la causa.",
  "Correcta: estudio de la causa.",
  "No: los padres tienen talla promedio y hubo desaceleración."
 ]
},
{
 "id": "ped-c183",
 "topic": "Pediatría · Tamizaje neonatal de cardiopatías: repetir la medición",
 "difficulty": "residencia",
 "src": "cdc_cchd26",
 "vignette": "Recién nacido a término de 30 horas, asintomático. Primera pulsoximetría: <span class='hy'>mano derecha 93% y pie 94%</span>. Examen físico normal. ¿Cuál es la conducta?",
 "options": [
  "Repetir la pulsoximetría en una hora",
  "Dar el tamizaje por aprobado y egresar",
  "Pedir ecocardiograma sin repetir",
  "Iniciar prostaglandina y remitir"
 ],
 "correct": 0,
 "whyCorrect": "Con saturación menor de 95% pero no menor de 90%, se repite una vez al cabo de una hora; si persiste por debajo, el tamizaje es positivo.",
 "pearl": "Menor de 90%: positivo de una vez. Entre 90 y 94%: repetir en una hora.",
 "trap": "Aprobar porque el niño está bien, o usar un segundo reintento que el algoritmo actual no contempla.",
 "cita": [
  {
   "donde": "CDC, Clinical Screening and Diagnosis for Critical Congenital Heart Defects, Failed screens",
   "texto": "O2 saturation is <95% in either the right hand or foot on 2 measures*"
  },
  {
   "donde": "CDC, Clinical Screening and Diagnosis for Critical Congenital Heart Defects, Failed screens",
   "texto": "*Each separated by one hour"
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "Correcta: una sola repetición en una hora.",
  "No: ambas mediciones están por debajo de 95%.",
  "No: primero se confirma con la repetición.",
  "No: no hay diagnóstico ni inestabilidad."
 ]
},
{
 "id": "ped-c184",
 "topic": "Pediatría · Tamizaje neonatal de cardiopatías: saturación menor de 90%",
 "difficulty": "basica",
 "src": "cdc_cchd26",
 "vignette": "Recién nacida de 26 horas, sin dificultad respiratoria aparente. Primera pulsoximetría: mano derecha 96% y <span class='hy'>pie 87%</span>, con buena onda de pulso. ¿Cuál es la conducta?",
 "options": [
  "Repetir la medición en una hora",
  "Evaluar la hipoxemia, incluido ecocardiograma",
  "Dar oxígeno y repetir en seis horas",
  "Egresar con control en 48 horas"
 ],
 "correct": 1,
 "whyCorrect": "Cualquier saturación menor de 90% en la mano derecha o el pie es tamizaje positivo sin repetición: se evalúa la causa de la hipoxemia, casi siempre con ecocardiograma.",
 "pearl": "Una sola cifra menor de 90% basta.",
 "trap": "Repetir la medición y perder tiempo ante una posible cardiopatía dependiente del ductus.",
 "cita": [
  {
   "donde": "CDC, Clinical Screening and Diagnosis for Critical Congenital Heart Defects, Failed screens",
   "texto": "Any oxygen (O2) saturation measure is <90% in either the right hand or foot (initial screen/repeat screen)"
  },
  {
   "donde": "CDC, Clinical Screening and Diagnosis for Critical Congenital Heart Defects, Failed screens",
   "texto": "Any infant who fails the screen should have an evaluation for causes of hypoxemia. In most cases this will include an echocardiogram."
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "conducta",
 "porOpcion": [
  "No: por debajo de 90% no se repite.",
  "Correcta: evaluar de inmediato.",
  "No: el oxígeno oculta el hallazgo y retrasa el diagnóstico.",
  "No: es un tamizaje positivo."
 ]
},
{
 "id": "ped-c185",
 "topic": "Pediatría · Tamizaje neonatal de cardiopatías: diferencia entre mano y pie",
 "difficulty": "dificil",
 "src": "cdc_cchd26",
 "vignette": "Recién nacido de 36 horas, asintomático. Pulsoximetría: mano derecha 99% y pie 95%. Una hora después: mano derecha 100% y pie 96%. ¿Cómo se interpreta el resultado?",
 "options": [
  "Aprobado, porque ambas son de 95% o más",
  "Indeterminado, requiere una tercera toma",
  "Positivo por la diferencia entre mano y pie",
  "Aprobado si la auscultación es normal"
 ],
 "correct": 2,
 "whyCorrect": "Para aprobar se necesita 95% o más en mano derecha y pie y además una diferencia de 3% o menos. Una diferencia mayor de 3% en dos mediciones es tamizaje positivo.",
 "pearl": "Revisar siempre dos cosas: el valor y la diferencia entre mano derecha y pie.",
 "trap": "Mirar solo que ambas cifras superen 95%.",
 "cita": [
  {
   "donde": "CDC, Clinical Screening and Diagnosis for Critical Congenital Heart Defects, Failed screens",
   "texto": "A >3% difference in O2 saturation between the right hand and foot on 2 measures*"
  },
  {
   "donde": "CDC, Clinical Screening and Diagnosis for Critical Congenital Heart Defects, Passed screens",
   "texto": "≤3% absolute difference between the right hand and foot"
  }
 ],
 "verificado": "2026-12-26",
 "tipo": "datos",
 "porOpcion": [
  "No: falta cumplir la diferencia de 3% o menos.",
  "No: ya se hicieron las dos mediciones previstas.",
  "Correcta: diferencia de 4% en dos tomas.",
  "No: el examen normal no reemplaza el criterio."
 ]
},
{
 "id": "ped-c186",
 "tipo": "conducta",
 "topic": "Pediatría · Neurodesarrollo: marcha a los 18 meses",
 "difficulty": "residencia",
 "src": "cdc_hitos22",
 "vignette": "Niño de 18 meses, nacido a término, en control de crecimiento. Se para solo y camina agarrado de los muebles, pero <span class='hy'>no camina sin apoyo</span>. El lenguaje y el juego son adecuados. Los padres no están preocupados. ¿Qué haces?",
 "options": [
  "Citar a los 24 meses, porque es una variante normal",
  "Indicar estimulación en casa y revisar en 6 meses",
  "Pedir resonancia cerebral antes de cualquier otra prueba",
  "Evaluarlo ahora con un instrumento validado de tamizaje"
 ],
 "correct": 3,
 "whyCorrect": "Caminar sin apoyo se espera a los 18 meses en la mayoría de los niños (75 % o más). Si no lo logra, se explora y se tamiza ahora, sin esperar.",
 "pearl": "A los 15 meses se espera que dé algunos pasos solo. A los 12 meses, que camine agarrado de los muebles.",
 "trap": "Tranquilizar a la familia con la idea de que cada niño va a su ritmo.",
 "cita": [
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Hitos motores, 18 meses",
   "texto": "Walks without holding onto anyone or anything"
  },
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Discusión",
   "texto": "SMEs agreed that a child not meeting a milestone should be considered for screening similar to children demonstrating warning signs."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la mayoría ya camina sola a esta edad.",
  "No: esperar retrasa la detección y la intervención.",
  "No: la imagen depende de los hallazgos del examen y del tamizaje.",
  "Correcta: un hito ausente justifica el tamizaje."
 ]
},
{
 "id": "ped-c187",
 "tipo": "diagnostico",
 "topic": "Pediatría · Neurodesarrollo: desarrollo esperado a los 6 meses",
 "difficulty": "dificil",
 "src": "cdc_hitos22",
 "vignette": "Lactante de 6 meses. Rueda de boca abajo a boca arriba, <span class='hy'>se sienta apoyándose en las manos</span>, alcanza los juguetes, se ríe y conoce a su familia. <span class='hy'>No pasa objetos de una mano a otra ni se sienta sin apoyo</span>. ¿Cómo interpretas su desarrollo?",
 "options": [
  "Retraso motor grueso",
  "Retraso motor fino",
  "Retraso motor grueso y fino",
  "Desarrollo esperado para la edad"
 ],
 "correct": 3,
 "whyCorrect": "A los 6 meses se espera que se siente apoyado en las manos. Sentarse sin apoyo y pasar objetos de una mano a otra se esperan a los 9 meses.",
 "pearl": "Antes, «empieza a pasar objetos de una mano a otra» estaba en la lista de los 6 meses. La versión revisada lo movió a los 9.",
 "trap": "Exigir a los 6 meses la sedestación sin apoyo o la transferencia de objetos.",
 "cita": [
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Hitos motores, 6 meses",
   "texto": "Leans on hands to support himself when sitting"
  },
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Resultados",
   "texto": "was removed from the list of milestones at age 6 months and was included as “Moves things from one hand to her other hand” at age 9 months."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: sentarse sin apoyo se espera a los 9 meses.",
  "No: la transferencia de objetos se espera a los 9 meses.",
  "No: ambas destrezas se esperan a los 9 meses.",
  "Correcta: cumple los hitos de los 6 meses."
 ]
},
{
 "id": "ped-c188",
 "tipo": "conducta",
 "topic": "Pediatría · Neurodesarrollo: lenguaje a los 24 meses",
 "difficulty": "residencia",
 "src": "cdc_hitos22",
 "vignette": "Niña de 24 meses. Dice unas 20 palabras sueltas, pero <span class='hy'>no une dos palabras</span>. Señala partes del cuerpo, corre y come con cuchara. La audición no se ha evaluado desde el nacimiento. ¿Cuál es la conducta?",
 "options": [
  "Tranquilizar, porque las frases se esperan a los 36 meses",
  "Tamizar el desarrollo y evaluar la audición ahora",
  "Reducir las pantallas y citar en 6 meses",
  "Remitir a psiquiatría infantil por sospecha de autismo"
 ],
 "correct": 1,
 "whyCorrect": "Unir al menos dos palabras se espera a los 24 meses. Su ausencia justifica tamizar el desarrollo ahora. En todo retraso del lenguaje conviene evaluar también la audición.",
 "pearl": "A los 30 meses se esperan unas 50 palabras y frases de dos palabras con un verbo.",
 "trap": "Esperar a los 3 años porque la niña ya dice palabras sueltas.",
 "cita": [
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Hitos de lenguaje, 24 meses",
   "texto": "Says at least 2 words together, like “More milk.”"
  },
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Discusión",
   "texto": "SMEs agreed that a child not meeting a milestone should be considered for screening similar to children demonstrating warning signs."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: dos palabras juntas se esperan a los 24 meses.",
  "Correcta: hito ausente; se tamiza y se revisa la audición.",
  "No: esperar 6 meses retrasa la detección.",
  "No: el juego social y los gestos no sugieren autismo por ahora."
 ]
},
{
 "id": "ped-c189",
 "tipo": "conducta",
 "topic": "Pediatría · Neurodesarrollo: señales sociales a los 18 meses",
 "difficulty": "dificil",
 "src": "cdc_hitos22",
 "vignette": "Niño de 18 meses que camina y dice cuatro palabras. <span class='hy'>No mira cuando lo llaman por su nombre y nunca señala para mostrar algo que le interesa</span>. La audiometría es normal. ¿Qué sigue?",
 "options": [
  "Aplicar ahora un tamizaje de autismo, como el M-CHAT-R",
  "Repetir la audiometría en 3 meses y luego decidir",
  "Iniciar terapia de lenguaje y revisar a los 24 meses",
  "Esperar a los 3 años, cuando el diagnóstico es confiable"
 ],
 "correct": 0,
 "whyCorrect": "Mirar cuando lo llaman se espera a los 9 meses, y señalar para mostrar algo interesante, a los 18. Ambas ausencias afectan la comunicación social y justifican el tamizaje de autismo ahora.",
 "pearl": "Señalar para pedir se espera a los 15 meses. Señalar para compartir el interés se espera a los 18.",
 "trap": "Descartar el autismo porque el niño ya dice algunas palabras.",
 "cita": [
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Hitos socioemocionales, 18 meses",
   "texto": "Points to show you something interesting"
  },
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Hitos socioemocionales, 9 meses",
   "texto": "Looks when you call his name"
  },
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Discusión",
   "texto": "Surveillance of social-emotional and cognitive milestones supports early identification of children with intellectual and social-emotional disorders, including autism spectrum disorder."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: faltan dos hitos de comunicación social.",
  "No: la audición ya se evaluó y es normal.",
  "No: la terapia no reemplaza el tamizaje y se perderían 6 meses.",
  "No: el tamizaje y la intervención no esperan hasta los 3 años."
 ]
},
{
 "id": "ped-c190",
 "tipo": "datos",
 "topic": "Pediatría · Neurodesarrollo: edad según los hitos",
 "difficulty": "dificil",
 "src": "cdc_hitos22",
 "vignette": "En una brigada llega un lactante sin documentos. <span class='hy'>Se para agarrándose, camina sujeto a los muebles, coge migas con pulgar e índice y dice «mamá»</span>. No da pasos solo ni apila bloques. ¿A qué edad corresponde este desarrollo?",
 "options": [
  "6 meses",
  "9 meses",
  "12 meses",
  "18 meses"
 ],
 "correct": 2,
 "whyCorrect": "Pararse agarrado, caminar sujeto a los muebles, hacer pinza y llamar a un padre por su nombre se esperan a los 12 meses.",
 "pearl": "A los 9 meses se sienta sin apoyo y rastrilla la comida con los dedos. A los 15 da algunos pasos y apila dos objetos.",
 "trap": "Confundir el rastrillado con los dedos (9 meses) con la pinza (12 meses).",
 "cita": [
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Hitos motores, 12 meses",
   "texto": "Picks things up between thumb and pointer finger, like small bits of food"
  },
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Hitos motores, 12 meses",
   "texto": "Walks, holding onto furniture"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: a los 6 meses apenas se sienta apoyado en las manos.",
  "No: a los 9 meses rastrilla la comida y aún no camina agarrado.",
  "Correcta: pinza, marcha con apoyo y «mamá».",
  "No: a los 18 meses camina sin apoyo."
 ]
},
{
 "id": "ped-c191",
 "tipo": "datos",
 "topic": "Pediatría · Neurodesarrollo: significado de una lista de hitos",
 "difficulty": "avanzada",
 "src": "cdc_hitos22",
 "vignette": "Una lista de vigilancia ubica cada hito en la edad en que <span class='hy'>lo logra el 75 % o más de los niños</span>. Una madre pregunta qué significa que a su hija le falte un hito de su edad. ¿Qué le respondes?",
 "options": [
  "Que tiene un trastorno del desarrollo confirmado",
  "Que va como la mitad de los niños de su edad",
  "Que conviene tamizarla ahora con una prueba validada",
  "Que solo importa si le faltan hitos de dos áreas"
 ],
 "correct": 2,
 "whyCorrect": "Con el criterio del 75 %, la mayoría ya debería lograr el hito. Si falta, se considera el tamizaje con una prueba validada. La lista orienta: no diagnostica ni reemplaza el tamizaje.",
 "pearl": "Las listas basadas en la edad promedio (percentil 50) favorecían esperar, porque la mitad de los niños aún no lograba el hito.",
 "trap": "Usar la lista de hitos como prueba diagnóstica.",
 "cita": [
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Discusión",
   "texto": "The CDC checklists should not replace universal developmental screening, provide a risk categorization, or diagnose DDs."
  },
  {
   "donde": "Evidence-Informed Milestones, Pediatrics 2022, Discusión",
   "texto": "SMEs agreed that a child not meeting a milestone should be considered for screening similar to children demonstrating warning signs."
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la lista de vigilancia no hace diagnósticos.",
  "No: eso describe una lista basada en el percentil 50.",
  "Correcta: un hito ausente lleva a tamizaje.",
  "No: basta un hito ausente para considerar el tamizaje."
 ]
},
{
 "id": "ped-c192",
 "tipo": "diagnostico",
 "topic": "Endocrinología · Tiroiditis de Hashimoto",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niña de 12 años que bajó su rendimiento escolar, está estreñida y no ha crecido en el último año. Tiene bocio firme no doloroso. <span class='hy'>TSH 42 mUI/L y T4 libre baja</span>. ¿Qué prueba orienta a la causa más frecuente?",
 "options": [
  "Anticuerpos antiperoxidasa",
  "Anticuerpos contra el receptor de TSH",
  "Resonancia de silla turca",
  "Gammagrafía tiroidea"
 ],
 "correct": 0,
 "whyCorrect": "Es un hipotiroidismo primario adquirido. La causa más común es la tiroiditis linfocítica crónica, y los anticuerpos antiperoxidasa son los más sensibles.",
 "pearl": "En niños, la deficiencia crónica de hormona tiroidea retrasa el crecimiento y la maduración ósea.",
 "trap": "Buscar una causa hipofisaria cuando la TSH está elevada.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes",
   "texto": "se solicitan anticuerpos antitiroperoxidasa (anti-TPO), más sensibles"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 9",
   "texto": "siendo la más común la tiroiditis linfocítica crónica o tiroiditis de Hashimoto"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 10",
   "texto": "En el hipotiroidismo primario se encuentran niveles de T4 libre bajos (o normales en el caso del hipotiroidismo subclínico) con elevación de los niveles de TSH."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 11",
   "texto": "Pueden requerirse imágenes como ecografía tiroidea en el estudio de hipotiroidismo primario, o resonancia de silla turca en el estudio de hipotiroidismo central."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 13",
   "texto": "Trastorno autoinmune, los anticuerpos del receptor de TSH estimula síntesis de hormonas TSH suprimida T3 y T4 alta Anticuerpos TSI/TRAB positivos."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "Cuando los anticuerpos contra el receptor de TSH son negativos, cuando hay dudas en el diagnóstico o cuando se evidencia la presencia de uno o varios nódulos en la ecografía se indica realizar gammagrafía con I123 o preferiblemente con Tec99"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 10",
   "texto": "En el paciente pediátrico con deficiencia crónica de hormona tiroidea se presenta retraso en el crecimiento y en la maduración ósea"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: apoyan la tiroiditis linfocítica crónica.",
  "No: orientan a la enfermedad de Graves.",
  "No: se usa en el hipotiroidismo central y aquí la TSH está elevada.",
  "No: se usa en el estudio del hipertiroidismo."
 ]
},
{
 "id": "ped-c193",
 "tipo": "diagnostico",
 "topic": "Endocrinología · Hipotiroidismo central",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niño de 10 años con talla baja, cansancio y cefalea. <span class='hy'>T4 libre de 0,4 ng/dL y TSH de 2,1 mUI/L</span>. ¿Qué estudio sigue?",
 "options": [
  "Ecografía de tiroides",
  "Resonancia de la silla turca",
  "Anticuerpos antitiroideos",
  "Repetir el perfil en 3 meses"
 ],
 "correct": 1,
 "whyCorrect": "La T4 libre está baja y la TSH no se eleva, lo que indica un problema en el hipotálamo o la hipófisis. Se evalúan su forma y su función, y se buscan otras deficiencias hormonales.",
 "pearl": "El tratamiento del hipotiroidismo central se controla con la T4 libre.",
 "trap": "Descartar hipotiroidismo porque la TSH es normal.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes",
   "texto": "En el hipotiroidismo central los niveles de T4 libre están bajos y los niveles de TSH son normales o bajos"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 9",
   "texto": "Causas adquiridas de hipotiroidismo central: se debe realizar una evaluación morfológica y funcional del hipotálamo y la hipófisis"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 11",
   "texto": "Adicionalmente ante la sospecha de hipotiroidismo primario y por la frecuencia de la tiroiditis linfocítica crónica se solicitan anticuerpos antitiroperoxidasa (anti-TPO), más sensibles, y anticuerpos antitiroglobulina (anti-tg)."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 11",
   "texto": "Pueden requerirse imágenes como ecografía tiroidea en el estudio de hipotiroidismo primario, o resonancia de silla turca en el estudio de hipotiroidismo central."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 12",
   "texto": "En hipotiroidismo central se tienen en cuenta los niveles de T4 libre los cuales también deben estar en rango normal."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 12",
   "texto": "El diagnóstico se realiza con niveles de TSH que se encuentran elevados y niveles de T4L en rango de la normalidad. Se recomienda repetir la medición en 2 a 3 meses para descartar fluctuaciones transitorias o errores de laboratorio."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: se usa en el hipotiroidismo primario.",
  "Correcta: busca una lesión hipofisaria o hipotalámica.",
  "No: se piden ante la sospecha de hipotiroidismo primario.",
  "No: se hace cuando la T4 libre es normal y la TSH alta."
 ]
},
{
 "id": "ped-c194",
 "tipo": "conducta",
 "topic": "Endocrinología · Toma de la levotiroxina",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Adolescente con hipotiroidismo que toma levotiroxina en la dosis correcta. La TSH sigue alta. Toma la tableta <span class='hy'>con el desayuno, junto con sulfato ferroso</span>. ¿Qué haces primero?",
 "options": [
  "Aumentar la dosis y medir la TSH en 6 semanas",
  "Tomarla en ayunas y el hierro 1 hora después",
  "Tomarla en ayunas y el hierro 4 horas después",
  "Tomarla con el desayuno y el hierro en la cena"
 ],
 "correct": 2,
 "whyCorrect": "La levotiroxina se toma con el estómago vacío, al menos 30 minutos antes de comer. Debe pasar un mínimo de 4 horas entre ella y el hierro, el calcio o las multivitaminas.",
 "pearl": "Con una dosis estable, la TSH se controla cada 4 a 6 meses hasta completar el crecimiento.",
 "trap": "Subir la dosis sin preguntar cómo la toma.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes",
   "texto": "se recomienda un intervalo mínimo de cuatro horas entre la medicación y estos productos"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 12",
   "texto": "La absorción de la levotiroxina puede verse afectada por los alimentos por lo que se indica su administración con el estómago vacío, al menos 30 minutos antes de ingerir alimentos, con adecuada cantidad de agua."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 12",
   "texto": "Una vez que se alcanza una dosis estable con un control adecuado de los niveles hormonales, los controles deben realizarse cada 4–6 meses hasta completar el crecimiento lineal"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: primero se corrige la causa de la mala absorción.",
  "No: el intervalo es insuficiente.",
  "Correcta: corrige las dos causas de la mala absorción.",
  "No: debe tomarse con el estómago vacío."
 ]
},
{
 "id": "ped-c195",
 "tipo": "datos",
 "topic": "Endocrinología · Control tras iniciar levotiroxina",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Inicias levotiroxina en una niña de 11 años con hipotiroidismo primario. ¿Cuándo mides de nuevo la <span class='hy'>TSH</span>?",
 "options": [
  "Entre 1 y 2 semanas",
  "Entre 6 y 8 semanas",
  "Entre 4 y 6 meses",
  "Entre 9 y 12 meses"
 ],
 "correct": 1,
 "whyCorrect": "La TSH se mide a las 6 a 8 semanas de iniciar la terapia. Con una dosis estable, los controles pasan a cada 4 a 6 meses hasta terminar el crecimiento.",
 "pearl": "La meta es una TSH normal, idealmente en la mitad inferior del rango.",
 "trap": "Usar desde el inicio el intervalo de control de la dosis estable.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes",
   "texto": "requiere la medición de TSH a las 6–8 semanas después del inicio de la terapia"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 12",
   "texto": "Una vez que se alcanza una dosis estable con un control adecuado de los niveles hormonales, los controles deben realizarse cada 4–6 meses hasta completar el crecimiento lineal"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el control se hace entre las 6 y 8 semanas.",
  "Correcta: es el intervalo tras iniciar.",
  "No: es el intervalo con dosis ya estable.",
  "No: supera el intervalo recomendado."
 ]
},
{
 "id": "ped-c196",
 "tipo": "conducta",
 "topic": "Endocrinología · Enfermedad de Graves: tratamiento inicial",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niña de 13 años con pérdida de peso, temblor, bocio y proptosis leve. TSH suprimida, T4 libre alta y <span class='hy'>anticuerpos contra el receptor de TSH positivos</span>. ¿Qué tratamiento inicias?",
 "options": [
  "Propiltiouracilo",
  "Yodo radiactivo",
  "Metimazol",
  "Tiroidectomía total"
 ],
 "correct": 2,
 "whyCorrect": "El metimazol es la primera opción. El propiltiouracilo está contraindicado en niños por el riesgo de hepatotoxicidad grave.",
 "pearl": "Antes de empezar se piden perfil hepático y hemograma. El propranolol controla los síntomas.",
 "trap": "Elegir propiltiouracilo sin tener en cuenta su toxicidad en niños.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes",
   "texto": "El uso de propiltiouracilo está contraindicado en niños por riesgo de hepatotoxicidad grave"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "La terapia farmacológica es la primera opción. El medicamento indicado es el metimazol."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "El tratamiento definitivo con tiroidectomía total o ablación con yodo radiactivo"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "La cirugía se indica en menores de 5 años (en quienes se contraindica el uso de yodo radioactivo), bocio gigante (mayor de 80 gr) o compresivo y en orbitopatía activa y severa."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "Antes de empezar el tratamiento siempre debe realizarse perfil hepático (alanino transferasa, aspartato transferasa, gammaglutamil transpeptidasa y bilirrubinas) y hemograma"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "También se considera el uso de un betabloqueador mientras se logra normalizar los niveles de hormonas tiroideas y para el control de los síntomas adrenérgicos. El medicamento de elección es el propranolol"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: tiene riesgo de hepatotoxicidad grave.",
  "No: es un tratamiento definitivo, no el inicial.",
  "Correcta: es el fármaco de primera línea.",
  "No: se reserva para indicaciones específicas."
 ]
},
{
 "id": "ped-c197",
 "tipo": "conducta",
 "topic": "Endocrinología · Metimazol y neutropenia",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Adolescente con enfermedad de Graves en tratamiento con metimazol hace 2 meses. Está sin fiebre. El hemograma muestra <span class='hy'>420 neutrófilos/mm³</span>. ¿Qué haces?",
 "options": [
  "Suspender el metimazol",
  "Reducir la dosis a la mitad",
  "Mantener la dosis y repetir en un mes",
  "Cambiar a propiltiouracilo"
 ],
 "correct": 0,
 "whyCorrect": "Con menos de 500 neutrófilos/mm³ se contraindica continuar el medicamento.",
 "pearl": "El exantema y las artralgias son más frecuentes, suelen ser transitorios y no obligan a suspenderlo.",
 "trap": "Tratar la neutropenia grave con un simple ajuste de dosis.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes",
   "texto": "En caso de neutropenia grave (recuento de neutrófilos totales menores de 500/mm3), si se contraindica la continuación de la terapia"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "También se presenta exantema y artralgias, las cuales son más frecuentes (25 %), suelen ser transitorias y no contraindican la continuidad del medicamento."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "El uso de propiltiouracilo está contraindicado en niños por riesgo de hepatotoxicidad grave"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: la neutropenia grave contraindica continuarlo.",
  "No: con neutropenia grave hay que suspenderlo, no bajar la dosis.",
  "No: con este recuento se contraindica continuarlo.",
  "No: está contraindicado en niños."
 ]
},
{
 "id": "ped-c198",
 "tipo": "conducta",
 "topic": "Endocrinología · Graves: tratamiento definitivo",
 "difficulty": "avanzada",
 "src": "udea_ped26",
 "vignette": "Niño de 4 años con enfermedad de Graves. Tuvo <span class='hy'>hepatotoxicidad por metimazol</span> y sigue con hipertiroidismo. ¿Qué tratamiento eliges?",
 "options": [
  "Yodo radiactivo",
  "Tiroidectomía total",
  "Propiltiouracilo",
  "Metimazol en dosis menor"
 ],
 "correct": 1,
 "whyCorrect": "A los 4 años el yodo radiactivo está contraindicado, así que la opción definitiva es la cirugía.",
 "pearl": "También se opera con bocio mayor de 80 g, compresión u orbitopatía activa y grave.",
 "trap": "Elegir yodo radiactivo sin tener en cuenta la edad.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "El tratamiento definitivo con tiroidectomía total o ablación con yodo radiactivo se indica cuando hay reacciones adversas al medicamento, frecuentes recaídas, falta de adherencia, por petición del paciente y la familia, o si no se ha logrado remisión"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "El uso de propiltiouracilo está contraindicado en niños por riesgo de hepatotoxicidad grave"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Patología tiroidea en niños y adolescentes, p. 17",
   "texto": "La cirugía se indica en menores de 5 años (en quienes se contraindica el uso de yodo radioactivo), bocio gigante (mayor de 80 gr) o compresivo y en orbitopatía activa y severa."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: está contraindicado a esta edad.",
  "Correcta: es la opción definitiva a esta edad.",
  "No: está contraindicado en niños por hepatotoxicidad.",
  "No: la reacción al medicamento indica tratamiento definitivo."
 ]
},
{
 "id": "ped-c199",
 "tipo": "diagnostico",
 "topic": "Neurología · Epilepsia: cuándo se diagnostica",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niño de 8 años con dos crisis tónico-clónicas no provocadas, <span class='hy'>separadas por 3 semanas</span>. El examen neurológico y el electroencefalograma son normales. ¿Cuál es la conclusión?",
 "options": [
  "Cumple criterios de epilepsia",
  "Requiere una tercera crisis para definirlo",
  "El electroencefalograma normal la descarta",
  "Requiere una resonancia para confirmarlo"
 ],
 "correct": 0,
 "whyCorrect": "Dos crisis no provocadas con más de 24 horas de separación bastan para el diagnóstico. Un electroencefalograma normal no lo descarta.",
 "pearl": "También se diagnostica con una sola crisis si el riesgo de recurrencia es de 60 % o más, o con un síndrome epiléptico definido.",
 "trap": "Descartar epilepsia por un electroencefalograma normal.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría",
   "texto": "Presencia de dos o más crisis epilépticas no provocadas, ocurridas con una separación mínima de 24 horas entre ellas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, p. 20",
   "texto": "2. Aparición de una única crisis no provocada, acompañada de una probabilidad de recurrencia de crisis posterior, igual o superior al 60 %, comparable al riesgo existente tras dos crisis no provocadas. 3. Identificación de un síndrome epiléptico específico."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, p. 26",
   "texto": "Es importante tener en cuenta que un electroencefalograma normal, no descarta el diagnóstico de epilepsia"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, p. 27",
   "texto": "Sin embargo, no debe solicitarse de rutina y no hace parte de los estudios diagnósticos de primera línea en una gran variedad de síndromes epilépticos"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: tiene dos crisis no provocadas separadas por más de 24 horas.",
  "No: dos crisis no provocadas son suficientes.",
  "No: un trazado normal no descarta el diagnóstico.",
  "No: con dos crisis no provocadas ya se cumplen los criterios."
 ]
},
{
 "id": "ped-c200",
 "tipo": "diagnostico",
 "topic": "Neurología · Epilepsia: ausencias infantiles",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niña de 6 años con desconexiones de 10 segundos, muchas veces al día, con parpadeo. <span class='hy'>Retoma de inmediato lo que hacía</span>. ¿Qué maniobra de activación es la más útil para reproducir el episodio?",
 "options": [
  "Fotoestimulación",
  "Hiperventilación",
  "Privación de sueño",
  "Registro durante el sueño"
 ],
 "correct": 1,
 "whyCorrect": "Es una epilepsia de ausencias infantil. Tres minutos de hiperventilación desencadenan la crisis.",
 "pearl": "Puede remitir en 60 % a los 2 años de su inicio o al llegar a la adolescencia.",
 "trap": "Atribuir los episodios a falta de atención.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: epilepsia de ausencias infantil, p. 24",
   "texto": "3 minutos de hiperventilación, siempre desencadenan la crisis"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: epilepsia de ausencias infantil, p. 24",
   "texto": "Ausencia típica: Inicio repentino de pérdida completa de la conciencia, con mirada fija, pérdida de la expresión facial e interrupción de la actividad, frecuentemente con automatismos orales o manuales y pestañeo. Retorno inmediato a la actividad, duración 3-20 segundos."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: epilepsia de ausencias infantil, p. 24",
   "texto": "Remite en el 60 % a los 2 años del inicio de las crisis o al inicio de la adolescencia"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, p. 27",
   "texto": "prueba de hiperventilación en epilepsia de ausencias infantiles o la fotoestimulación en epilepsias fotosensibles"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: epilepsia mioclónica juvenil, p. 25",
   "texto": "Exacerbadas por privación de sueño"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: epilepsia con puntas centrotemporales, p. 23",
   "texto": "70 % ocurren durante el sueño, son prolongadas"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: es útil en las epilepsias fotosensibles.",
  "Correcta: desencadena la ausencia típica.",
  "No: exacerba la epilepsia mioclónica juvenil.",
  "No: el predominio durante el sueño es de la epilepsia centrotemporal."
 ]
},
{
 "id": "ped-c201",
 "tipo": "conducta",
 "topic": "Neurología · Epilepsia: mioclónica juvenil",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Adolescente de 15 años con <span class='hy'>sacudidas de los brazos al despertar</span> y una crisis tónico-clónica tras una noche sin dormir. ¿Qué medicamento puede empeorar las mioclonías?",
 "options": [
  "Ácido valproico",
  "Levetiracetam",
  "Carbamazepina",
  "Fenobarbital"
 ],
 "correct": 2,
 "whyCorrect": "Es una epilepsia mioclónica juvenil. Los bloqueadores de canales de sodio, como la carbamazepina, pueden empeorar las mioclonías y las ausencias.",
 "pearl": "Esta epilepsia requiere tratamiento permanente y se exacerba con la privación de sueño o el alcohol.",
 "trap": "Usar carbamazepina en cualquier crisis tónico-clónica sin buscar mioclonías.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: epilepsia mioclónica juvenil, p. 25",
   "texto": "Los bloqueadores de canales de sodio pueden empeorar las mioclonías y las ausencias"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: epilepsia mioclónica juvenil, p. 25",
   "texto": "Ácido valproico, levetiracetam o lamotrigina"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, p. 28",
   "texto": "Carbamazepina Bloqueador de canales de sodio"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: epilepsia mioclónica juvenil, p. 25",
   "texto": "Exacerbadas por privación de sueño o ingesta de alcohol Requieren tratamiento permanente"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 2: fenobarbital, p. 30",
   "texto": "Agonista gabaérgico, prolonga la apertura de canales de cloro"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 2: ácido valproico, p. 28",
   "texto": "Temblor fino en manos. Trombocitopenia e inhibición de la agregación plaquetaria. Teratogénesis."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: es una opción para este síndrome, aunque es teratógeno.",
  "No: es una de las opciones para este síndrome.",
  "Correcta: bloquea los canales de sodio.",
  "No: actúa sobre el sistema GABA."
 ]
},
{
 "id": "ped-c202",
 "tipo": "conducta",
 "topic": "Neurología · Epilepsia: elección con depresión asociada",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Adolescente con epilepsia focal, <span class='hy'>depresión e ideación suicida reciente</span>. Debes iniciar un medicamento anticrisis. ¿Cuál de estos evitas por ese antecedente?",
 "options": [
  "Levetiracetam",
  "Carbamazepina",
  "Lacosamida",
  "Ácido valproico"
 ],
 "correct": 0,
 "whyCorrect": "El levetiracetam puede empeorar los trastornos de conducta e incluso aumentar el riesgo suicida en pacientes con ansiedad, depresión o TDAH.",
 "pearl": "Sus efectos psiquiátricos suelen aparecer en las primeras 4 semanas.",
 "trap": "Elegir el anticrisis sin preguntar por la salud mental.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría",
   "texto": "el uso del levetiracetam podría empeorar el trastorno del comportamiento e incluso aumentar el riesgo suicida"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 2: levetiracetam, p. 29",
   "texto": "Eventos adversos psiquiátricos: se reportan en las primeras 4 semanas."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 2: carbamazepina, p. 28",
   "texto": "Somnolencia, fatiga, mareos, visión borrosa, erupción cutánea. Diplopia, ataxia, leucopenia, hipertransaminasemia, hiponatremia. Reacciones cutáneas graves. DRESS. StevenJohnson"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 2: lacosamida, p. 29",
   "texto": "Mareo, cefalea, náuseas, diplopía, inestabilidad en la marcha, vómito. Arritmias y bloqueo AV muy raro."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 2: ácido valproico, p. 28",
   "texto": "Elevación de enzimas hepáticas. <2 años mayor riesgo de disfunción hepática fatal principalmente en politerapia. Pancreatitis. Aumento de peso por aumento de la ingesta. Caída del pelo mejora con la administración de biotina. Temblor fino en manos. Trombocitopenia e inhibición de la agregación plaquetaria. Teratogénesis."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: puede agravar el ánimo y aumentar el riesgo suicida.",
  "No: se destacan hiponatremia y reacciones cutáneas graves.",
  "No: se destacan mareo y, muy raro, bloqueo AV.",
  "No: se destacan toxicidad hepática, trombocitopenia y teratogenicidad."
 ]
},
{
 "id": "ped-c203",
 "tipo": "conducta",
 "topic": "Neurología · Epilepsia: farmacorresistencia",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niña de 7 años con crisis semanales a pesar de <span class='hy'>dos medicamentos anticrisis bien indicados y en dosis adecuadas</span>, que toleró bien. ¿Qué es lo prioritario?",
 "options": [
  "Cambiar a un tercer fármaco",
  "Añadir un tercer fármaco",
  "Iniciar dieta cetogénica",
  "Remitirla a neurología pediátrica"
 ],
 "correct": 3,
 "whyCorrect": "La farmacorresistencia se define por la falta de control con dos medicamentos bien indicados y en dosis apropiadas. Neurología pediátrica revisa la causa y evalúa dieta cetogénica, cannabidiol o cirugía.",
 "pearl": "No cuentan los fármacos que se suspendieron por efectos adversos.",
 "trap": "Seguir cambiando medicamentos sin remitir.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, p. 31",
   "texto": "Se considera epilepsia farmacorresistente, si no se logra control de crisis con dos medicamentos bien indicados, a dosis apropiadas y que no hayan requerido suspenderse por efectos adversos."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, p. 31",
   "texto": "Estos casos siempre deben ser evaluados por neurología pediátrica, para hacer una evaluación profunda de la causa de la pobre respuesta al tratamiento y a su vez evaluar la necesidad de fármacos como el cannabidiol, la terapia cetogénica y cirugía de epilepsia, en pacientes que sean candidatos."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: con dos fármacos sin control, lo que sigue es que la evalúe neurología pediátrica.",
  "No: antes de sumar otro, neurología pediátrica debe revisar la causa.",
  "No: esa terapia la valora neurología pediátrica tras estudiar la causa.",
  "Correcta: cumple la definición de farmacorresistencia."
 ]
},
{
 "id": "ped-c204",
 "tipo": "conducta",
 "topic": "Neurología · Epilepsia: cuándo pedir resonancia",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "¿En cuál de estos niños con epilepsia está más indicada la <span class='hy'>resonancia cerebral</span>?",
 "options": [
  "Ausencias típicas de pocos segundos",
  "Crisis focales y retraso del desarrollo",
  "Mioclonías al despertar y tras trasnochar",
  "Puntas centrotemporales y crisis al dormir"
 ],
 "correct": 1,
 "whyCorrect": "La neuroimagen se pide en crisis focales, retraso del neurodesarrollo, examen neurológico anormal o sospecha estructural o metabólica. No es de rutina en las epilepsias generalizadas idiopáticas ni en las autolimitadas.",
 "pearl": "La resonancia es la imagen de elección; la tomografía se reserva para el contexto agudo.",
 "trap": "Pedir imagen a todo niño con epilepsia.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría",
   "texto": "especialmente cuando cursan con crisis focales, retraso en el neurodesarrollo, alteraciones significativas al examen neurológico"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, p. 27",
   "texto": "Sin embargo, no debe solicitarse de rutina y no hace parte de los estudios diagnósticos de primera línea en una gran variedad de síndromes epilépticos, como, por ejemplo: epilepsias generalizadas idiopáticas, epilepsias focales autolimitadas de la infancia"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, p. 27",
   "texto": "En caso de solicitarla, la imagen de elección es la resonancia magnética cerebral, otras imágenes como la tomografía de cráneo generalmente no tiene un papel dentro de la aproximación diagnóstica de la epilepsia, sin embargo, puede ser útil en el contexto agudo, dentro del diagnóstico diferencial de crisis provocadas."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: en las epilepsias generalizadas idiopáticas no es de rutina.",
  "Correcta: sugiere una causa estructural.",
  "No: en las epilepsias generalizadas idiopáticas no es de rutina.",
  "No: en las epilepsias focales autolimitadas no es de rutina."
 ]
},
{
 "id": "ped-c205",
 "tipo": "diagnostico",
 "topic": "Neurología · Epilepsia: síndrome de Lennox-Gastaut",
 "difficulty": "avanzada",
 "src": "udea_ped26",
 "vignette": "Niño de 5 años con discapacidad intelectual, <span class='hy'>crisis tónicas durante el sueño, caídas bruscas y ausencias atípicas</span>. No ha respondido a varios fármacos. ¿Qué diagnóstico es más probable?",
 "options": [
  "Epilepsia de ausencias infantil",
  "Epilepsia mioclónica juvenil",
  "Síndrome de West",
  "Síndrome de Lennox-Gastaut"
 ],
 "correct": 3,
 "whyCorrect": "Inicia antes de los 8 años con varios tipos de crisis; las tónicas son obligatorias. Es una epilepsia refractaria con compromiso cognitivo grave.",
 "pearl": "La callosotomía puede ayudar cuando hay muchas crisis de caída.",
 "trap": "Confundir las ausencias atípicas con la epilepsia de ausencias.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: síndrome de Lennox-Gastaut, p. 26",
   "texto": "Crisis tónicas son obligatorias. Crisis atónicas, ataques de caída"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: síndrome de Lennox-Gastaut, p. 26",
   "texto": "Epilepsia refractaria, con compromiso cognitivo y comportamental grave."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: síndrome de Lennox-Gastaut, p. 26",
   "texto": "Edad de inicio usual: < 8 años."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: síndrome de Lennox-Gastaut, p. 26",
   "texto": "Callosotomía puede ser útil en pacientes con muchas crisis de caída."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: epilepsia de ausencias infantil, p. 24",
   "texto": "Ausencia típica: Inicio repentino de pérdida completa de la conciencia, con mirada fija, pérdida de la expresión facial e interrupción de la actividad, frecuentemente con automatismos orales o manuales y pestañeo. Retorno inmediato a la actividad, duración 3-20 segundos."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: epilepsia mioclónica juvenil, p. 25",
   "texto": "Edad de inicio usual: 10-24 años. Semiología crisis: Crisis mioclónicas, usualmente en la primera hora posterior al despertar."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Epilepsia en pediatría, tabla 1: síndrome de West, p. 25",
   "texto": "Edad de inicio usual: 3-12 meses. Semiología crisis: Espasmos epilépticos"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: cursa con ausencias típicas y retorno inmediato a la actividad.",
  "No: inicia desde los 10 años, con mioclonías al despertar.",
  "No: inicia en el lactante, con espasmos.",
  "Correcta: combina varios tipos de crisis y deterioro."
 ]
},
{
 "id": "ped-c206",
 "tipo": "datos",
 "topic": "Genética · Síndrome de Down: hemograma neonatal",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Recién nacido con <span class='hy'>síndrome de Down</span>, sano a la exploración. Quieres descartar un trastorno mieloproliferativo transitorio. ¿Cuándo pides el hemograma?",
 "options": [
  "Al tercer día de vida",
  "A los 15 días de vida",
  "Al mes de vida",
  "A los 2 meses de vida"
 ],
 "correct": 0,
 "whyCorrect": "Se recomienda un hemograma al tercer día de vida para descartar el trastorno mieloproliferativo transitorio neonatal, presente hasta en el 9 %.",
 "pearl": "En el recién nacido también se verifica la TSH neonatal como tamizaje de hipotiroidismo congénito.",
 "trap": "Omitir el hemograma porque el recién nacido se ve sano.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Seguimiento integral del niño y la niña con síndrome de Down, p. 59",
   "texto": "Asimismo, se verifica la TSH neonatal como tamizaje de hipotiroidismo congénito (2 - 7 %)."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Seguimiento integral del niño y la niña con síndrome de Down, p. 59",
   "texto": "se recomienda un hemograma al tercer día de vida para descartar trastorno mieloproliferativo transitorio neonatal (presente hasta en el 9 %)"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "Correcta: es el momento recomendado.",
  "No: se recomienda al tercer día de vida.",
  "No: se recomienda al tercer día de vida.",
  "No: se recomienda al tercer día de vida."
 ]
},
{
 "id": "ped-c207",
 "tipo": "datos",
 "topic": "Genética · Síndrome de Down: tamizaje tiroideo",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niña de 4 años con síndrome de Down, asintomática. La última TSH fue normal. ¿Con qué <span class='hy'>frecuencia repites la prueba tiroidea</span>?",
 "options": [
  "Cada 6 meses",
  "Cada año",
  "Cada 2 años",
  "Cada 3 años"
 ],
 "correct": 1,
 "whyCorrect": "En la primera infancia, de 1 a 5 años, la TSH se mide cada año.",
 "pearl": "Al pasar de lactante a preescolar, el control pasa de semestral a anual.",
 "trap": "Aplicar a una preescolar el intervalo del lactante.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Seguimiento integral del niño y la niña con síndrome de Down",
   "texto": "Primera infancia (1 – 5 años) TSH anual"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Seguimiento integral del niño y la niña con síndrome de Down, p. 63",
   "texto": "6 - 12 meses: Evaluación fonoaudiológica y perfil tiroideo (TSH y T4​libre). Cada 1 − 2 meses (0 − 6m). Semestral (6 − 12m)."
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: el control semestral es del lactante.",
  "Correcta: es la frecuencia en la primera infancia.",
  "No: a esta edad la TSH es anual.",
  "No: a esta edad la TSH es anual."
 ]
},
{
 "id": "ped-c208",
 "tipo": "conducta",
 "topic": "Genética · Síndrome de Down: pérdida de habilidades",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Adolescente de 15 años con síndrome de Down que en 4 meses <span class='hy'>dejó de vestirse sola, duerme mal y está apática</span>. ¿Qué haces?",
 "options": [
  "Iniciar un antidepresivo",
  "Remitir a terapia ocupacional",
  "Remitir a evaluación por trastorno del espectro autista",
  "Descartar depresión y enfermedades médicas"
 ],
 "correct": 3,
 "whyCorrect": "Perder habilidades ya adquiridas obliga a descartar depresión y causas médicas como hipotiroidismo, apnea del sueño o enfermedad celíaca.",
 "pearl": "Atribuir síntomas nuevos a la discapacidad se llama ensombrecimiento diagnóstico.",
 "trap": "Aceptar los síntomas nuevos como parte de la condición de base.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Seguimiento integral del niño y la niña con síndrome de Down",
   "texto": "cualquier pérdida de habilidades previamente adquiridas, lo que obliga a descartar no sólo una enfermedad psiquiátrica"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Seguimiento integral del niño y la niña con síndrome de Down, p. 61",
   "texto": "Es fundamental evitar el ensombrecimiento diagnóstico, donde los nuevos síntomas, como apatía, ansiedad o conductas disruptivas, se atribuyen erróneamente a la discapacidad intelectual basal en lugar de ser identificados como un trastorno tratable."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Seguimiento integral del niño y la niña con síndrome de Down, p. 61",
   "texto": "En la primera infancia, la principal preocupación es el trastorno del espectro autista"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: primero se descartan las causas psiquiátricas y médicas.",
  "No: la terapia no reemplaza el estudio de la causa.",
  "No: esa preocupación es propia de la primera infancia.",
  "Correcta: la pérdida de habilidades obliga a buscar la causa."
 ]
},
{
 "id": "ped-c209",
 "tipo": "conducta",
 "topic": "Infecciones perinatales · Varicela materna cerca del parto",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Recién nacido a término, sano. La madre inició el <span class='hy'>exantema de varicela 2 días antes del parto</span>. ¿Qué le indicas al bebé?",
 "options": [
  "Vacuna contra la varicela",
  "Inmunoglobulina específica",
  "Aciclovir oral por 7 días",
  "Observar y tratar si hay lesiones"
 ],
 "correct": 1,
 "whyCorrect": "El mayor riesgo es cuando la varicela materna aparece entre 5 días antes y 2 días después del parto: el bebé se expone al virus sin anticuerpos maternos. Se da inmunoglobulina específica lo antes posible, idealmente en 96 horas.",
 "pearl": "Si desarrolla la enfermedad, se inicia aciclovir intravenoso.",
 "trap": "Esperar lesiones: la mortalidad sin profilaxis es de 20 a 30 %.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales",
   "texto": "deben recibir inmunoglobulina específica anti-VZV (VZIG) lo antes posible (idealmente dentro de las 96 h)"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 214",
   "texto": "El mayor riesgo ocurre cuando la madre desarrolla varicela entre 5 días antes y 2 días después del parto, ya que el recién nacido se expone a alta viremia sin recibir anticuerpos protectores maternos"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 215",
   "texto": "La mortalidad alcanza el 20–30 % sin profilaxis."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 215",
   "texto": "Si desarrollan enfermedad, se inicia aciclovir intravenoso."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: en este periodo lo indicado es la inmunoglobulina.",
  "Correcta: aporta los anticuerpos que faltan.",
  "No: el aciclovir se usa intravenoso y si desarrolla la enfermedad.",
  "No: sin profilaxis la mortalidad es alta."
 ]
},
{
 "id": "ped-c210",
 "tipo": "conducta",
 "topic": "Infecciones perinatales · Herpes neonatal",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Recién nacido de 9 días con fiebre, letargia y convulsiones. No tiene lesiones en la piel. El <span class='hy'>líquido cefalorraquídeo tiene pleocitosis y la coloración de Gram no muestra bacterias</span>. Además de los antibióticos, ¿qué agregas?",
 "options": [
  "Ganciclovir intravenoso",
  "Aciclovir intravenoso",
  "Pirimetamina y sulfadiazina",
  "Inmunoglobulina anti-VZV"
 ],
 "correct": 1,
 "whyCorrect": "El herpes neonatal se presenta entre los 5 y 14 días, y puede no tener lesiones cutáneas. Ante sepsis o encefalitis se toma PCR y se inicia aciclovir.",
 "pearl": "La PCR en líquido cefalorraquídeo se toma antes de iniciar el aciclovir.",
 "trap": "Descartar herpes porque la piel está sana.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales",
   "texto": "La ausencia de lesiones cutáneas no descarta la infección, por lo que debe considerarse HSV en toda sepsis o encefalitis neonatal"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 215",
   "texto": "En el recién nacido, la infección suele manifestarse entre los 5 y 14 días de vida con síndrome séptico sin foco, lesiones vesiculares o alteraciones neurológicas."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 215",
   "texto": "La PCR es la prueba diagnóstica de elección (>95 % de sensibilidad) y debe realizarse en LCR, exudado vesicular, sangre o aspirado nasofaríngeo, antes de iniciar aciclovir."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales: citomegalovirus congénito, p. 212",
   "texto": "El tratamiento antiviral se reserva para recién nacidos sintomáticos o con compromiso del sistema nervioso central, con valganciclovir oral o ganciclovir intravenoso durante seis meses"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales: toxoplasmosis, manejo de la gestante, p. 214",
   "texto": "Si la PCR en líquido amniótico es positiva, se recomienda cambiar el manejo a sulfadiazina pirimetamina hasta el final del embarazo."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 215",
   "texto": "Los neonatos expuestos a varicela materna en el período crítico (−5 a +2 días del parto) deben recibir inmunoglobulina específica anti-VZV (VZIG) lo antes posible"
  }
 ],
 "verificado": "2026-12-29",
 "porOpcion": [
  "No: es el tratamiento del citomegalovirus congénito.",
  "Correcta: cubre el herpes simple.",
  "No: está descrito para la toxoplasmosis confirmada en la gestación.",
  "No: se usa tras la exposición a varicela materna."
 ]
},
{
 "id": "ped-c211",
 "tipo": "datos",
 "topic": "Infecciones perinatales · Duración del aciclovir",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Recién nacido con <span class='hy'>encefalitis por herpes simple</span> confirmada por PCR. ¿Cuánto debe durar el aciclovir intravenoso?",
 "options": [
  "7 días",
  "10 días",
  "14 días",
  "21 días"
 ],
 "correct": 3,
 "whyCorrect": "La forma del sistema nervioso central y la diseminada se tratan por 21 días. La forma limitada a piel, ojos y boca se trata por 14 días.",
 "pearl": "La PCR se toma antes de iniciar el aciclovir.",
 "trap": "Usar la duración de la forma cutáneo-mucosa en la encefalitis.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales",
   "texto": "administrado por 14 días en las formas cutáneo-mucosas y por 21 días en las diseminadas o neurológicas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 215",
   "texto": "La PCR es la prueba diagnóstica de elección (>95 % de sensibilidad) y debe realizarse en LCR, exudado vesicular, sangre o aspirado nasofaríngeo, antes de iniciar aciclovir."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: es menor que la duración recomendada.",
  "No: es menor que la duración recomendada.",
  "No: corresponde a la forma cutáneo-mucosa.",
  "Correcta: es la duración de la forma neurológica."
 ]
},
{
 "id": "ped-c212",
 "tipo": "diagnostico",
 "topic": "Infecciones perinatales · Toxoplasmosis congénita",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Recién nacido con <span class='hy'>hidrocefalia, coriorretinitis y calcificaciones intracraneales</span>. La madre no tuvo control prenatal. ¿Qué infección es más probable?",
 "options": [
  "Citomegalovirus",
  "Toxoplasmosis",
  "Sífilis",
  "Rubéola"
 ],
 "correct": 1,
 "whyCorrect": "La tétrada clásica es coriorretinitis, hidrocefalia, calcificaciones intracraneales y convulsiones.",
 "pearl": "En el citomegalovirus son más típicas la microcefalia y las calcificaciones periventriculares.",
 "trap": "Tranquilizarse en un recién nacido asintomático: las secuelas oculares pueden aparecer después.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales",
   "texto": "Las manifestaciones clásicas incluyen la tétrada de coriorretinitis, hidrocefalia, calcificaciones intracraneales y convulsiones"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 212",
   "texto": "Los signos más orientadores incluyen ictericia colestásica, hepatoesplenomegalia, trombocitopenia, púrpura, microcefalia y calcificaciones periventriculares"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 210",
   "texto": "Las manifestaciones más orientadoras incluyen lesiones mucocutáneas, hepatomegalia, rinorrea serosa persistente (“coriza sifilítica”), anemia y alteraciones óseas visibles en radiografías (periostitis, osteocondritis)"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 213",
   "texto": "una gran proporción de recién nacidos será asintomático al nacimiento, pero tendrá el potencial de desarrollar secuelas"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: son más típicas la microcefalia y las calcificaciones periventriculares.",
  "Correcta: es la tétrada clásica.",
  "No: orientan lesiones mucocutáneas, rinorrea y alteraciones óseas.",
  "No: la tétrada descrita es la de la toxoplasmosis."
 ]
},
{
 "id": "ped-c213",
 "tipo": "datos",
 "topic": "Infecciones perinatales · Toxoplasmosis: riesgo según el momento",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Dos gestantes tienen toxoplasmosis aguda: una en la <span class='hy'>semana 8 y otra en la semana 34</span>. ¿Qué diferencia esperas en el riesgo fetal?",
 "options": [
  "En la 8 hay más transmisión y más gravedad",
  "En la 34 hay más transmisión y más gravedad",
  "En la 34 hay más transmisión y menos gravedad",
  "En la 8 hay más transmisión y menos gravedad"
 ],
 "correct": 2,
 "whyCorrect": "El riesgo de transmisión aumenta con la edad gestacional, pero la gravedad disminuye. La infección temprana se transmite menos, aunque puede causar daño neurológico grave o letal.",
 "pearl": "Muchos recién nacidos con toxoplasmosis congénita no tienen síntomas al nacer, pero pueden tener secuelas.",
 "trap": "Suponer que mayor transmisión significa mayor gravedad.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales",
   "texto": "las infecciones tardías representan mayor riesgo de transmisión pero un compromiso clínico menor"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 213",
   "texto": "una infección temprana conlleva un menor riesgo de transmisión pero con riesgo de compromiso grave, potencialmente letal y de lesiones neurológicas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 213",
   "texto": "una gran proporción de recién nacidos será asintomático al nacimiento, pero tendrá el potencial de desarrollar secuelas"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la transmisión temprana es menor.",
  "No: la infección tardía suele ser menos grave.",
  "Correcta: transmisión y gravedad van en sentido opuesto.",
  "No: ocurre al contrario."
 ]
},
{
 "id": "ped-c214",
 "tipo": "conducta",
 "topic": "Infecciones perinatales · Hijo de madre con hepatitis B",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Recién nacido a término de <span class='hy'>madre con HBsAg positivo</span> y carga viral baja. ¿Qué le indicas?",
 "options": [
  "Vacuna al nacer; inmunoglobulina según la viremia materna",
  "Vacuna e inmunoglobulina, ambas al nacer",
  "Inmunoglobulina al nacer; vacuna al mes de vida",
  "Vacuna e inmunoglobulina según la serología del neonato"
 ],
 "correct": 1,
 "whyCorrect": "Todo recién nacido de madre con HBsAg positivo recibe inmunoglobulina y vacuna contra la hepatitis B. Con la inmunoprofilaxis el riesgo de transmisión baja de 90 % a 5-10 %.",
 "pearl": "La cesárea no reduce la transmisión, y con inmunoprofilaxis no se recomienda suspender la lactancia.",
 "trap": "Omitir la inmunoglobulina porque la carga viral materna es baja.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 217",
   "texto": "todo recién nacido de madre con HBsAg positivo (y en según algunos autores, con estado serológico desconocido) deben recibir inmunoglobulina y vacuna contra hepatitis B"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 216",
   "texto": "La vía del nacimiento no modifica el riesgo … la cesárea no ofrece protección adicional"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 217",
   "texto": "no existe recomendación de suspender la misma cuando se ha administrado una inmunoprofilaxis segura"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 217",
   "texto": "logrando así el riesgo de la transmisión vertical de un 90 % a un 5-10 %"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la inmunoglobulina se indica a todo hijo de madre con HBsAg positivo.",
  "Correcta: todo hijo de madre con HBsAg positivo recibe las dos.",
  "No: la vacuna se pone junto con la inmunoglobulina, al nacer.",
  "No: la indicación depende del HBsAg de la madre."
 ]
},
{
 "id": "ped-c215",
 "tipo": "datos",
 "topic": "Infecciones perinatales · Interpretación de hepatitis B",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Gestante con <span class='hy'>HBsAg negativo, anti-HBs positivo y anti-HBc negativo</span>. ¿Cómo interpretas el resultado?",
 "options": [
  "Infección activa",
  "Inmunidad por infección pasada",
  "Inmunidad por vacunación",
  "Infección en fase de ventana"
 ],
 "correct": 2,
 "whyCorrect": "Con HBsAg y anti-HBc negativos, un anti-HBs positivo es el patrón de vacunación. La infección pasada deja además anti-HBc positivo.",
 "pearl": "El anti-HBc aislado es un resultado incierto: infección remota, falso positivo o ventana.",
 "trap": "Confundir la inmunidad por vacuna con la que deja la infección.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales",
   "texto": "Negativo Positivo Negativo Inmune por vacunación"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 217",
   "texto": "Positivo Negativo Positivo Infección por hepatitis B activa (aguda o crónica, según el contexto clínico)."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 217",
   "texto": "Negativo Positivo Positivo Inmune por infección pasada."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 217",
   "texto": "Negativo Negativo Positivo Resultado incierto: puede representar infección pasada remota, falso positivo o fase de ventana."
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: tendría HBsAg positivo.",
  "No: tendría anti-HBc positivo.",
  "Correcta: es el patrón de la vacunación.",
  "No: en la ventana puede aparecer el anti-HBc aislado."
 ]
},
{
 "id": "ped-c216",
 "tipo": "diagnostico",
 "topic": "Infecciones perinatales · Parvovirus B19 en la gestación",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Gestante de 18 semanas, profesora de preescolar, que tuvo exantema y artralgias hace 4 semanas. La ecografía muestra <span class='hy'>hidropesía fetal</span>. No hay incompatibilidad Rh. ¿Qué agente es más probable?",
 "options": [
  "Citomegalovirus",
  "Toxoplasma gondii",
  "Virus del Zika",
  "Parvovirus B19"
 ],
 "correct": 3,
 "whyCorrect": "El parvovirus B19 antes de las 20 semanas puede causar anemia fetal grave, hidropesía y muerte intrauterina.",
 "pearl": "La PCR es más sensible que la serología materna.",
 "trap": "Quedarse en la incompatibilidad Rh y no estudiar una infección.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales",
   "texto": "la infección antes de las 20 semanas puede causar anemia fetal severa, hidrops y muerte intrauterina"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 212",
   "texto": "Los hallazgos ecográficos más sugestivos son microcefalia, calcificaciones intracraneales, ventriculomegalia, hepatoesplenomegalia y restricción del crecimiento intrauterino"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 213",
   "texto": "Las manifestaciones clásicas incluyen la tétrada de coriorretinitis, hidrocefalia, calcificaciones intracraneales y convulsiones"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 212",
   "texto": "puede causar síndrome congénito por Zika, caracterizado por microcefalia, calcificaciones intracraneales, ventriculomegalia y alteraciones oculares"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Claves diagnósticas en infecciones perinatales, p. 212",
   "texto": "El diagnóstico se realiza mediante PCR en sangre fetal o neonatal, siendo más sensible que la serología materna (IgM/IgG)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es más típica la microcefalia con calcificaciones.",
  "No: es más típica la hidrocefalia con coriorretinitis.",
  "No: es más típica la microcefalia.",
  "Correcta: antes de las 20 semanas puede causar anemia fetal grave e hidropesía."
 ]
},
{
 "id": "ped-c217",
 "tipo": "datos",
 "topic": "Gastroenterología · Hepatitis aguda: signo de falla hepática",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niño de 6 años con hepatitis A e ictericia. ALT de 2.800 U/L, que <span class='hy'>baja a 900 U/L en 48 horas, mientras el INR sube de 1,4 a 2,6</span>. ¿Cómo interpretas la evolución?",
 "options": [
  "Mejoría de la hepatitis",
  "Falla hepática en progresión",
  "Paso a un patrón colestásico",
  "Nuevo daño hepatocelular agudo"
 ],
 "correct": 1,
 "whyCorrect": "El INR es un indicador de la función de síntesis y su ascenso señala disfunción hepática. Las transaminasas marcan lesión y pueden bajar en fases terminales.",
 "pearl": "Vigila también la glucemia y el estado de conciencia.",
 "trap": "Tranquilizarse porque bajan las transaminasas.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Hepatitis aguda de origen infeccioso en pediatría",
   "texto": "Elevadas, aunque pueden disminuir en fases terminales. TP e INR: Indicadores clave de disfunción hepática"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Hepatitis aguda de origen infeccioso en pediatría, p. 204",
   "texto": "Transaminasas (ALT, AST): Marcadores de lesión hepatocelular, la elevación de ALT es más específica de daño hepático."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Hepatitis aguda de origen infeccioso en pediatría, p. 204",
   "texto": "Fosfatasa alcalina y GGT: Útiles para diferenciar daño hepatocelular de la colestasis"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Hepatitis aguda de origen infeccioso en pediatría, p. 205",
   "texto": "Puede presentarse con ictericia progresiva, alteraciones del estado de conciencia (encefalopatía hepática), sangrado, hipoglucemia"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Hepatitis aguda de origen infeccioso en pediatría, p. 204",
   "texto": "Tiempo de protrombina (TP), INR y albúmina: Indicadores de función sintética hepática."
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: las transaminasas pueden bajar en fases terminales y aquí el INR sube.",
  "Correcta: el INR indica que la función hepática se deteriora.",
  "No: la colestasis se valora con bilirrubinas, fosfatasa alcalina y GGT.",
  "No: la lesión se refleja en las transaminasas, que aquí bajan."
 ]
},
{
 "id": "ped-c218",
 "tipo": "datos",
 "topic": "Gastroenterología · Hepatitis aguda: hepatitis A según la edad",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "En un jardín infantil hay un brote de hepatitis A. ¿Qué esperas en los <span class='hy'>menores de 5 años</span>?",
 "options": [
  "Ictericia leve en la mayoría",
  "Un cuadro más grave que el de un adolescente",
  "Cuadros asintomáticos o leves",
  "Falla hepática aguda con frecuencia"
 ],
 "correct": 2,
 "whyCorrect": "El daño hepático depende de la respuesta inmune, y los menores de 5 años suelen tener infección sin síntomas o leve.",
 "pearl": "La transmisión es fecal-oral y el virus resiste en el ambiente: puede contaminar aguas y alimentos.",
 "trap": "Buscar solo a los niños con ictericia durante un brote.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Hepatitis aguda de origen infeccioso en pediatría, p. 201",
   "texto": "al ser el daño hepático por esta infección mediado por el sistema inmune, los menores de 5 años suelen tener infecciones asintomáticas o cursar con infecciones leves con síntomas inespecíficos"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Hepatitis aguda de origen infeccioso en pediatría, p. 207",
   "texto": "La falla hepática aguda es una complicación grave e infrecuente de la hepatitis aguda"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Hepatitis aguda de origen infeccioso en pediatría, p. 201",
   "texto": "La transmisión del virus es fecal-oral."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Hepatitis aguda de origen infeccioso en pediatría, p. 201",
   "texto": "Estas propiedades le dan a este virus la capacidad de sobrevivir en el ambiente, además de contaminar aguas y alimentos mal cocidos"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: a esa edad los síntomas suelen faltar o ser inespecíficos.",
  "No: el daño depende de la respuesta inmune y a esa edad suele ser leve.",
  "Correcta: es la forma habitual antes de los 5 años.",
  "No: la falla hepática aguda es una complicación infrecuente."
 ]
},
{
 "id": "ped-c219",
 "tipo": "conducta",
 "topic": "Hematología · Hemograma: plaquetas bajas sin sangrado",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niña de 7 años, <span class='hy'>sin petequias ni sangrado</span>. En un control, su hemograma informa 38.000 plaquetas/µL. ¿Cuál es el paso siguiente?",
 "options": [
  "Repetir el hemograma en 2 a 4 semanas",
  "Verificar la muestra y repetir el recuento en citrato",
  "Verificar la muestra y hospitalizar si se confirma",
  "Iniciar inmunoglobulina intravenosa"
 ],
 "correct": 1,
 "whyCorrect": "La agregación plaquetaria por EDTA puede simular un recuento bajo. La evaluación empieza por validar la muestra, revisar el frotis y, si es necesario, repetir con citrato.",
 "pearl": "Ante cualquier trombocitopenia se descartan primero los artefactos de la muestra.",
 "trap": "Tratar una cifra sin revisar el frotis.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 131",
   "texto": "La evaluación de las plaquetas debe iniciar con la verificación de la validez de la muestra. Es fundamental descartar artefactos como la pseudotrombocitopenia por agregación plaquetaria inducida por EDTA o el satelitismo plaquetaleucocito, los cuales pueden simular recuentos bajos falsos."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 131",
   "texto": "si desciende por debajo de 20.000/μL puede aparecer sangrado espontáneo, requiriendo hospitalización y manejo urgente"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 131",
   "texto": "Ante cualquier duda, se recomienda revisar el frotis periférico y, si es necesario, repetir el hemograma utilizando citrato como anticoagulante"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: antes de dar plazos hay que validar este resultado.",
  "Correcta: descarta una pseudotrombocitopenia.",
  "No: la hospitalización urgente se plantea por debajo de 20.000.",
  "No: no se trata un recuento sin validarlo."
 ]
},
{
 "id": "ped-c220",
 "tipo": "diagnostico",
 "topic": "Hematología · Hemograma: predominio de linfocitos",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Lactante de 14 meses en control de crecimiento. El hemograma muestra 9.800 leucocitos/µL con <span class='hy'>62 % de linfocitos y 28 % de neutrófilos</span>, con hemoglobina y plaquetas normales. ¿Cómo lo interpretas?",
 "options": [
  "Neutropenia benigna del lactante",
  "Sospecha de leucemia",
  "Linfocitosis por tos ferina",
  "Hallazgo normal para la edad"
 ],
 "correct": 3,
 "whyCorrect": "Desde las 3 a 4 semanas de vida y hasta los 5 a 6 años predominan los linfocitos. El recuento absoluto de neutrófilos queda por encima del rango de neutropenia.",
 "pearl": "Se interpretan los recuentos absolutos y no solo los porcentajes.",
 "trap": "Usar valores de referencia de adultos en un lactante.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma",
   "texto": "hacia las 3–4 semanas aumenta la linfocitosis, y alrededor de los 5–6 años se restablece el predominio neutrofílico"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 128",
   "texto": "se analizan los recuentos absolutos, ya que los porcentajes diferenciales aislados pueden inducir error"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 129",
   "texto": "La linfocitosis relativa es un hallazgo fisiológico en lactantes y niños pequeños, pero patológicamente puede observarse en infecciones virales como mononucleosis, citomegalovirus o rubéola, así como en la tos ferina, donde la linfocitosis es marcada y con morfología característica"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 129",
   "texto": "Si persiste o se asocia con otras citopenias, como anemia o trombocitopenia, se deben solicitar estudios complementarios que incluyan frotis periférico, recuento de reticulocitos, LDH, ferritina, serologías virales y aspirado de médula ósea"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma",
   "texto": "La neutropenia tiene especial relevancia en pediatría debido al riesgo de infecciones graves. Se clasifica según el recuento absoluto de neutrófilos en: • • • • Leve (1.000–1.500/μL)."
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el recuento absoluto queda por encima del rango de neutropenia.",
  "No: ese predominio es propio de la edad y no hay otras citopenias.",
  "No: la tos ferina da una linfocitosis marcada.",
  "Correcta: a esa edad predominan los linfocitos."
 ]
},
{
 "id": "ped-c221",
 "tipo": "diagnostico",
 "topic": "Hematología · Hemograma: púrpura trombocitopénica inmune",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niño de 4 años con petequias y equimosis, 2 semanas después de una infección viral. Está activo, sin fiebre ni visceromegalias. <span class='hy'>Plaquetas 14.000/µL, con hemoglobina y leucocitos normales</span>. ¿Qué diagnóstico es más probable?",
 "options": [
  "Leucemia aguda",
  "Púrpura trombocitopénica inmune",
  "Aplasia medular",
  "Síndrome hemolítico urémico"
 ],
 "correct": 1,
 "whyCorrect": "Es la principal causa de trombocitopenia aislada en niños previamente sanos, y suele seguir a una infección viral o a una vacuna. El frotis muestra plaquetas grandes.",
 "pearl": "La mayoría de los casos son autolimitados y se resuelven en semanas.",
 "trap": "Asumir este diagnóstico cuando hay más de una línea celular afectada.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma",
   "texto": "La púrpura trombocitopénica inmune (PTI) es la principal causa de trombocitopenia aislada en niños previamente sanos"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 131",
   "texto": "generalmente posterior a una infección viral o a la vacunación. Se caracteriza por un recuento plaquetario menor de 100.000/μL, con plaquetas grandes en el frotis y función medular normal"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 131",
   "texto": "La mayoría de los casos son autolimitados y se resuelven espontáneamente en semanas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 131",
   "texto": "La disminución en la producción puede deberse a infecciones virales (citomegalovirus, parvovirus B19, VIH), fármacos mielosupresores (quimioterapia, anticonvulsivantes), aplasia medular, infiltración neoplásica o síndromes congénitos de falla medular como la anemia de Fanconi o el síndrome de Wiskott– Aldrich. En estos casos, el frotis periférico muestra plaquetas pequeñas o ausentes, y suele coexistir pancitopenia"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la infiltración de la médula suele acompañarse de pancitopenia.",
  "Correcta: es una trombocitopenia aislada en un niño sano.",
  "No: suele coexistir pancitopenia.",
  "No: aquí la trombocitopenia es aislada, con hemoglobina normal."
 ]
},
{
 "id": "ped-c222",
 "tipo": "conducta",
 "topic": "Hematología · Hemograma: trombocitosis con ferropenia",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niña de 20 meses con anemia ferropénica y <span class='hy'>680.000 plaquetas/µL</span>, sin esplenomegalia ni otros síntomas. ¿Qué haces con las plaquetas?",
 "options": [
  "Dar aspirina mientras se repone el hierro",
  "Pedir mielograma antes de dar hierro",
  "Buscar la mutación JAK2",
  "Tratar la ferropenia y controlar"
 ],
 "correct": 3,
 "whyCorrect": "La trombocitosis en niños suele ser reactiva; la ferropenia, la infección y la inflamación son causas comunes. Rara vez produce trombosis.",
 "pearl": "Se buscan causas primarias si persiste, sobre todo si supera 1.000.000/µL o hay esplenomegalia.",
 "trap": "Iniciar antiagregantes por una trombocitosis reactiva.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma",
   "texto": "es frecuente en pediatría y en la mayoría de los casos tiene carácter reactivo"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 131",
   "texto": "Las causas más comunes incluyen infecciones bacterianas o virales, procesos inflamatorios, deficiencia de hierro y recuperación postquimioterapia o postsangrado. Estas formas secundarias se asocian con plaquetas morfológicamente normales y rara vez generan complicaciones trombóticas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lectura sistemática del hemograma, p. 131",
   "texto": "La trombocitosis persistente, especialmente si es superior a 1.000.000/μL o se acompaña de esplenomegalia, debe motivar la búsqueda de causas primarias, como trombocitemia esencial o síndromes mieloproliferativos, aunque estos son excepcionales en niños"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la trombosis es rara en la forma reactiva.",
  "No: hay una causa reactiva; las primarias se buscan si persiste.",
  "No: las causas primarias son excepcionales en niños.",
  "Correcta: es una forma reactiva; las primarias se buscan si persiste."
 ]
},
{
 "id": "ped-c223",
 "tipo": "conducta",
 "topic": "Hematología · Células falciformes: prevención del ictus",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niña de 4 años con anemia de células falciformes HbSS, sin síntomas neurológicos. ¿Qué <span class='hy'>estudio anual</span> identifica su riesgo de ataque cerebrovascular?",
 "options": [
  "Resonancia magnética cerebral",
  "Angiorresonancia cerebral",
  "Doppler de vasos del cuello",
  "Doppler transcraneal"
 ],
 "correct": 3,
 "whyCorrect": "En las formas HbSS se hace Doppler transcraneal cada año de los 2 a los 16 años para prevenir el ataque cerebrovascular.",
 "pearl": "Si se confirma un Doppler alterado, hematología evalúa iniciar transfusiones crónicas.",
 "trap": "Esperar síntomas neurológicos para estudiar.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme",
   "texto": "Se recomienda realizar la ecografía Doppler transcraneal (EcoDTC) anual a todos los pacientes desde los 2 hasta los 16 años"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 141",
   "texto": "El tamizaje consiste en la realización de RM cerebral entre los 4 y 6 años o antes en caso de los factores de riesgo mencionados"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 140",
   "texto": "Se debe solicitar RM/Angio RM preferente y repetir DTC en 1 semana."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 140",
   "texto": "Si se confirma DTC alterado o RM/Angio RM alterado, deben ser evaluados por hematología para evaluar la necesidad de iniciar régimen hipertransfusional"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: busca infartos silentes desde los 4 a 6 años; no es el control anual.",
  "No: se pide cuando el Doppler transcraneal es anormal.",
  "No: el control anual recomendado es el transcraneal.",
  "Correcta: se hace cada año de los 2 a los 16 años."
 ]
},
{
 "id": "ped-c224",
 "tipo": "datos",
 "topic": "Hematología · Células falciformes: profilaxis antibiótica",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Lactante con diagnóstico de anemia de células falciformes por tamizaje. ¿Entre qué edades recibe la <span class='hy'>profilaxis con penicilina</span>, si no hay complicaciones?",
 "options": [
  "Del nacimiento al año",
  "De los 2 meses a los 5 años",
  "De los 6 meses a los 2 años",
  "De los 2 a los 10 años"
 ],
 "correct": 1,
 "whyCorrect": "La asplenia funcional aumenta el riesgo de infección por gérmenes encapsulados. La profilaxis va de los 2 meses a los 5 años.",
 "pearl": "Se prolonga si hubo esplenectomía, enfermedad neumocócica invasiva o trasplante.",
 "trap": "Suspenderla antes de los 5 años.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 143",
   "texto": "La infección es una causa importante de morbilidad y mortalidad, debido al hipoesplenismo o asplenismo funcional"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 143",
   "texto": "existe mayor riesgo de infección graves, en especial por microorganismos encapsulados"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 143",
   "texto": "Profilaxis antibiótica: Inicia a los 2 meses hasta los 5 años, aunque en caso de esplenectomía quirúrgica, antecedentes de enfermedad neumocócica invasiva o trasplante de progenitores puede continuar de forma indefinida"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 143",
   "texto": "Se recomienda con penicilina V"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: termina demasiado pronto.",
  "Correcta: es el período indicado si no hay esplenectomía ni enfermedad neumocócica previa.",
  "No: inicia tarde y termina pronto.",
  "No: inicia tarde."
 ]
},
{
 "id": "ped-c225",
 "tipo": "conducta",
 "topic": "Hematología · Células falciformes: indicación de hidroxiurea",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niña de 8 años con HbSS. En el último año tuvo <span class='hy'>cuatro hospitalizaciones por crisis de dolor</span>. Está con vacunas al día. ¿Qué tratamiento inicias?",
 "options": [
  "Hidroxiurea",
  "Transfusiones crónicas",
  "Ácido fólico diario",
  "Penicilina V profiláctica"
 ],
 "correct": 0,
 "whyCorrect": "Tres o más ingresos por dolor vasooclusivo al año son indicación de hidroxiurea. Su efecto se ve en el aumento de la hemoglobina, la hemoglobina fetal y el VCM.",
 "pearl": "Desde los 9 meses, aun sin síntomas, también se puede indicar para prevenir complicaciones.",
 "trap": "Limitarse a tratar cada crisis con analgésicos.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 142",
   "texto": "Su acción se evidencia por aumento de Hb, HbF y VCM y la disminución de reticulocitos"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 142",
   "texto": "Dosis: iniciar a 20 mg/Kg/día oral."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 142",
   "texto": "mientras se escala la dosis, se deben realizar controles analíticos con hemograma, función renal y hepática cada 4 semanas y una vez se haya alcanzado la dosis objetivo cada 3 meses"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 143",
   "texto": "Ácido fólico: no es necesaria su administración sistemática"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 143",
   "texto": "Profilaxis antibiótica: Inicia a los 2 meses hasta los 5 años"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 142",
   "texto": "3 o más ingresos por dolor vaso oclusivo al año"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 142",
   "texto": "Las indicaciones relativas son niños desde los 9 meses asintomáticos para prevenir complicaciones"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: tiene cuatro ingresos por dolor en un año.",
  "No: ante tres o más ingresos por dolor la indicación es la hidroxiurea.",
  "No: no es necesario darlo de forma sistemática.",
  "No: la profilaxis va de los 2 meses a los 5 años."
 ]
},
{
 "id": "ped-c226",
 "tipo": "conducta",
 "topic": "Hematología · Células falciformes: toxicidad por hidroxiurea",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niño de 9 años con HbSS que toma hidroxiurea. Está asintomático. Hemograma de control: <span class='hy'>neutrófilos 600/mm³ y plaquetas 70.000/mm³</span>. ¿Qué haces?",
 "options": [
  "Suspenderla y reanudar con 5 mg/kg/día menos",
  "Suspenderla y reanudar con 10 mg/kg/día menos",
  "Reducirla en 5 mg/kg/día y continuarla",
  "Reducirla en 10 mg/kg/día y continuarla"
 ],
 "correct": 0,
 "whyCorrect": "Hay neutropenia y trombocitopenia por mielosupresión: se suspende la hidroxiurea y, corregida la toxicidad, se reanuda con 5 mg/kg/día menos.",
 "pearl": "La mielosupresión es el efecto adverso más frecuente y es reversible.",
 "trap": "Abandonar un tratamiento útil por una toxicidad reversible.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme",
   "texto": "Una vez corregida la toxicidad, se reanuda la HU reduciendo la dosis en 5 mg/ Kg/d"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 142",
   "texto": "El efecto tóxico más frecuente y que obliga a monitorización es la mielosupresión en forma de plaquetopenia y leucopenia reversibles"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Enfermedad de células falciforme, p. 142",
   "texto": "Debe suspenderse si: • • Neutrófilos totales <1.500/mm3 (en niños pequeños puede plantearse el límite 1.250/mm3), plaquetas <80.000/mm3 o reticulocitos <100.000/ mm3"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: se suspende y, corregida la toxicidad, se reanuda con esa reducción.",
  "No: la reducción indicada es de 5 mg/kg/día.",
  "No: con estas cifras hay que suspenderla.",
  "No: con estas cifras hay que suspenderla."
 ]
},
{
 "id": "ped-c227",
 "tipo": "conducta",
 "topic": "Cuidado crítico · Vasoactivos: elección del vasopresor",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Adolescente de 13 años con pielonefritis y sepsis. Tras los bolos de cristaloides persiste hipotenso, con <span class='hy'>piel caliente, pulsos saltones y función cardíaca conservada en la ecocardiografía</span>. ¿Qué vasoactivo prefieres?",
 "options": [
  "Dobutamina",
  "Dopamina",
  "Vasopresina",
  "Noradrenalina"
 ],
 "correct": 3,
 "whyCorrect": "Predomina la vasodilatación y la función cardíaca está conservada: se prefiere noradrenalina, que aumenta el tono vascular.",
 "pearl": "La vasopresina se agrega si la vasoplejía no responde a catecolaminas.",
 "trap": "Elegir un inotrópico cuando el problema es la vasodilatación.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría",
   "texto": "la noradrenalina se prefiere en choque caliente"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 107",
   "texto": "Distributivo: Se caracteriza por vasodilatación y redistribución del volumen intravascular como resultado de la disminución de la RVS y fuga capilar"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 112",
   "texto": "La dopamina no se recomienda como primera línea por mayor riesgo de arritmias y menor beneficio clínico, se utiliza cuando no se dispone de otra alternativa"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 112",
   "texto": "La dobutamina es el agente de primera elección cuando predomina la disfunción miocárdica"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 112",
   "texto": "La vasopresina es útil como adyuvante en casos de vasoplejía refractaria, especialmente cuando se requieren altas dosis de catecolaminas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 109",
   "texto": "la vasopresina se reserva para casos de choque refractario a catecolaminas"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: se usa cuando predomina la disfunción miocárdica.",
  "No: no es de primera línea por sus arritmias y menor beneficio.",
  "No: se reserva para el choque que no responde a las catecolaminas.",
  "Correcta: predomina la vasodilatación."
 ]
},
{
 "id": "ped-c228",
 "tipo": "conducta",
 "topic": "Cuidado crítico · Vasoactivos: poscarga elevada",
 "difficulty": "avanzada",
 "src": "udea_ped26",
 "vignette": "Niño de 5 años en posoperatorio de cirugía cardíaca, con <span class='hy'>disfunción del ventrículo derecho e hipertensión pulmonar</span>. La presión arterial es normal. ¿Qué fármaco eliges?",
 "options": [
  "Dobutamina",
  "Milrinona",
  "Adrenalina",
  "Dopamina"
 ],
 "correct": 1,
 "whyCorrect": "La milrinona inhibe las fosfodiesterasas: tiene efecto inotrópico y lusitrópico positivo y produce vasodilatación pulmonar y sistémica. Está indicada en la disfunción del ventrículo derecho y la hipertensión pulmonar.",
 "pearl": "Puede causar hipotensión y se acumula en la falla renal.",
 "trap": "Elegir el inotrópico sin pensar en la circulación pulmonar.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 112",
   "texto": "La dopamina no se recomienda como primera línea por mayor riesgo de arritmias"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 227",
   "texto": "El milrinone inhibe las fosfodiesterasas miocárdicas y vasculares"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, columnas mecanismo, indicaciones y precauciones",
   "texto": "Milrinone Inhibidor PDE-3 → ↑AMPc → Vasodilatación pulmonar y sistémica, inotropismo y lusitropismo positivo * Disfunción miocárdica postoperatoria. * Falla cardíaca con disfunción del ventrículo derecho. * Hipertensión pulmonar. * Desmonte de ECMO. * Hipotensión. * Arritmias. * Acumulación en falla renal"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría",
   "texto": "La dobutamina es el agente de primera elección cuando predomina la disfunción miocárdica"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 108",
   "texto": "la epinefrina, que a dosis bajas actúa sobre receptores β y produce aumento del GC, mientras que a dosis altas predomina el efecto α con vasoconstricción"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: se elige cuando predomina la disfunción miocárdica; con hipertensión pulmonar se prefiere la milrinona.",
  "Correcta: apoya el ventrículo derecho y dilata la circulación pulmonar.",
  "No: a dosis altas predomina la vasoconstricción.",
  "No: aumenta las arritmias y no es de primera línea."
 ]
},
{
 "id": "ped-c229",
 "tipo": "diagnostico",
 "topic": "Cuidado crítico · Vasoactivos: choque neurogénico",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Adolescente con trauma cervical y cuadriplejía. <span class='hy'>PA 74/38 mmHg, FC 52 lpm</span>, piel caliente y seca. ¿Qué tipo de choque es más probable?",
 "options": [
  "Hemorrágico",
  "Obstructivo",
  "Cardiogénico",
  "Neurogénico"
 ],
 "correct": 3,
 "whyCorrect": "La pérdida del tono simpático causa hipotensión con bradicardia y piel caliente. El choque hipovolémico, en cambio, cursa con taquicardia y piel fría.",
 "pearl": "El choque más frecuente en la infancia es el hipovolémico, que suele deberse a pérdida de volumen intravascular.",
 "trap": "Confundirlo con un choque hipovolémico sin mirar la frecuencia cardíaca.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría",
   "texto": "presenta hipotensión con bradicardia y piel caliente por pérdida del tono simpático"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 107",
   "texto": "Se presenta clínicamente con piel fría y pálida, llenado capilar prolongado, oliguria y taquicardia."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 107",
   "texto": "Se debe sospechar ante manifestaciones que puedan sugerir cualquiera de dichas condiciones (p. ej. ingurgitación yugular, desviación de la tráquea, ruidos respiratorios asimétricos o ruidos cardíacos atenuados"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 107",
   "texto": "Cardiogénico: Se debe a una disfunción del miocardio que impide un bombeo adecuado de sangre"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 107",
   "texto": "Se caracteriza por disminución del GC, aumento de las presiones de llenado y edema pulmonar, con manifestaciones clínicas de bajo gasto y congestión"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Vasoactivos en pediatría, p. 107",
   "texto": "Hipovolémico: Es el tipo de choque más frecuente en la … infancia. Por lo general, se debe a pérdida de volumen intravascular"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: cursa con taquicardia y piel fría y pálida.",
  "No: se sospecha con ingurgitación yugular, tráquea desviada o ruidos asimétricos.",
  "No: daría congestión y edema pulmonar.",
  "Correcta: hay pérdida del tono simpático."
 ]
},
{
 "id": "ped-c230",
 "tipo": "diagnostico",
 "topic": "Trauma · Politrauma en niños: triángulo de evaluación",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niño de 5 años atropellado. Está <span class='hy'>letárgico, pálido y moteado, pero respira sin esfuerzo ni ruidos anormales</span>. Según el triángulo de evaluación pediátrica, ¿qué tiene?",
 "options": [
  "Disfunción del sistema nervioso",
  "Choque compensado",
  "Choque descompensado",
  "Fallo cardiorrespiratorio"
 ],
 "correct": 2,
 "whyCorrect": "La apariencia y la circulación están alteradas y la respiración es normal: esa combinación es choque descompensado.",
 "pearl": "Si solo la circulación está alterada, el choque es compensado.",
 "trap": "Esperar la hipotensión para reconocer el choque.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría",
   "texto": "Anormal Normal Anormal Choque descompensado"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 92",
   "texto": "Anormal Normal Normal Disfunción SNC"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 92",
   "texto": "Normal Normal Anormal Choque compensado"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 92",
   "texto": "Anormal Anormal Anormal Fallo cardiorrespiratorio"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: ahí solo falla la apariencia.",
  "No: en él la apariencia se conserva.",
  "Correcta: fallan la apariencia y la circulación.",
  "No: la respiración también estaría alterada."
 ]
},
{
 "id": "ped-c231",
 "tipo": "diagnostico",
 "topic": "Trauma · Politrauma en niños: estimar la pérdida de sangre",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niña de 6 años letárgica tras un trauma abdominal cerrado, con FC 158 lpm, <span class='hy'>pulsos periféricos ausentes</span> y presión sistólica normal. ¿Qué pérdida de volumen sanguíneo estimas?",
 "options": [
  "Menos del 30 %",
  "Del 30 al 45 %",
  "Más del 45 %",
  "No estimable con presión normal"
 ],
 "correct": 1,
 "whyCorrect": "Taquicardia marcada, pulsos periféricos ausentes, letargo y presión sistólica todavía normal corresponden a una pérdida moderada, de 30 a 45 % del volumen. En los niños la presión sistólica puede ser normal en presencia de choque.",
 "pearl": "La hipotensión caracteriza la pérdida grave, de más de 45 %.",
 "trap": "Descartar un choque porque la presión es normal.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 98",
   "texto": "En los niños la taquicardia y la disminución de la perfusión distal son signos tempranos de hipovolemia"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 98, tabla 8, columna de la pérdida moderada",
   "texto": "Aumento marcado de la frecuencia cardiaca; pulsos centrales débiles; pulsos periféricos ausentes; presión sistólica normal; presión de pulso disminuida"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 98",
   "texto": "Pérdida de volumen sanguíneo moderada (30 - 45 %)"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 91",
   "texto": "Presión sistólica normal en presencia de choque"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 98",
   "texto": "Pérdida de volumen sanguíneo grave (>45 %)"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 98, tabla 8, columna de la pérdida leve",
   "texto": "Aumento de la frecuencia cardiaca; pulsos periféricos débiles; presión sistólica normal; presión de pulso normal"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 98, tabla 8, columna de la pérdida grave",
   "texto": "pulsos periféricos ausentes; hipotensión; presión de pulso disminuida"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 98, tabla 8, columna de la pérdida moderada",
   "texto": "Letárgico; respuesta disminuida al dolor"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: en la pérdida leve los pulsos periféricos son débiles, no ausentes.",
  "Correcta: es el perfil de la pérdida moderada.",
  "No: la pérdida grave cursa con hipotensión.",
  "No: la presión puede ser normal y los demás signos permiten estimarla."
 ]
},
{
 "id": "ped-c232",
 "tipo": "conducta",
 "topic": "Trauma · Politrauma en niños: neumotórax a tensión",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niño de 9 años con trauma de tórax. Tiene disnea súbita, <span class='hy'>tráquea desviada a la izquierda, hiperresonancia y ausencia de murmullo a la derecha</span>, con hipotensión. ¿Qué haces primero?",
 "options": [
  "Hacer descompresión torácica con aguja",
  "Tomar una radiografía de tórax",
  "Intubar y ventilar con presión positiva",
  "Pasar un bolo de cristaloides"
 ],
 "correct": 0,
 "whyCorrect": "Es un neumotórax a tensión, de diagnóstico clínico. Causa un choque obstructivo que se trata con descompresión inmediata.",
 "pearl": "Se descomprime en el 2.º espacio intercostal en la línea medioclavicular o en el 5.º espacio en la línea axilar.",
 "trap": "Retrasar la descompresión por pedir una radiografía.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 97",
   "texto": "entre las lesiones más importantes, se encuentran: 1) Neumotórax a tensión 2) Neumotórax abierto 3) Hemotórax masivo 4) Taponamiento cardiaco y 5) Tórax inestable, cuyo diagnóstico es clínico"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 97",
   "texto": "Disnea súbita, hemitórax abombado e inmóvil, hiperresonante, desviación de la tráquea contra lateral, ausencia de murmullo vesicular"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 97",
   "texto": "Descompresión con aguja gruesa (14-18 según edad) en el 2° espacio intercostal línea medio clavicular o en 5° espacio con línea axilar medial"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 107",
   "texto": "El tratamiento consiste en eliminar la causa subyacente (p. ej. pericardiocentesis en taponamiento cardíaco, descompresión o toracostomía en neumotórax a tensión"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: es la intervención inmediata del neumotórax a tensión.",
  "No: el diagnóstico es clínico.",
  "No: antes hay que descomprimir la lesión que causa el choque.",
  "No: el choque es obstructivo y se trata quitando la causa."
 ]
},
{
 "id": "ped-c233",
 "tipo": "conducta",
 "topic": "Trauma · Politrauma en niños: acceso vascular",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Lactante de 18 meses con choque hemorrágico. Van tres intentos fallidos de acceso venoso periférico. ¿Qué sigue?",
 "options": [
  "Disección venosa en el tobillo",
  "Acceso intraóseo",
  "Catéter yugular guiado por ecografía",
  "Catéter femoral por vía percutánea"
 ],
 "correct": 1,
 "whyCorrect": "Si no se logra un acceso periférico en 3 intentos o en máximo 90 segundos, se debe considerar el acceso intraóseo.",
 "pearl": "En el choque hemorrágico se buscan dos accesos venosos de buen calibre mientras se controla el sangrado.",
 "trap": "Perder tiempo con más punciones.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría",
   "texto": "de no lograr un acceso periférico en 3 intentos o en máximo 90 segundos debe considerarse un acceso intraóseo"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Politrauma en pediatría, p. 100",
   "texto": "se debe controlar el sangrado y recuperar el volumen sanguíneo, para ello se obtienen dos accesos venosos de buen calibre"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: tras tres intentos fallidos la vía indicada es la intraósea.",
  "Correcta: se considera tras 3 intentos o 90 segundos.",
  "No: tras tres intentos fallidos la vía indicada es la intraósea.",
  "No: tras tres intentos fallidos la vía indicada es la intraósea."
 ]
},
{
 "id": "ped-c234",
 "tipo": "conducta",
 "topic": "Dolor · Escalas en niños: elección según el paciente",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niño de 5 años con discapacidad intelectual grave, <span class='hy'>no habla</span>, está irritable en el posoperatorio. ¿Qué escala usas para medir su dolor?",
 "options": [
  "Escala NIPS",
  "Escala FLACC",
  "Escala de caras revisada (FPS-R)",
  "Escala numérica de 0 a 10"
 ],
 "correct": 1,
 "whyCorrect": "FLACC evalúa cara, piernas, actividad, llanto y consuelo. Sirve cuando el niño no puede expresar la intensidad del dolor.",
 "pearl": "La autoevaluación se recomienda desde los 3 a 4 años, y la escala numérica desde los 7 a 8 años.",
 "trap": "Omitir la medición porque el niño no habla.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría",
   "texto": "El observador es quien evalúa el comportamiento del niño ante el dolor, por lo que son especialmente útiles en los pacientes que no pueden expresar la intensidad de este"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 80",
   "texto": "En neonatos una de la más recomendada es la Escala de Evaluación del Dolor en Bebés y Recién Nacidos (NIPS)"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 79",
   "texto": "Para estas es necesario que los niños además de saber contar sepan el significado de los números en la escala, lo que suele darse a partir de los 7 a 8 años"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría",
   "texto": "una de las más usadas es la Escala Cara, Piernas, Actividad, Llanto y Consuelo (FLACC)"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 79",
   "texto": "Métodos de autoevaluación Es el propio paciente el que describe la intensidad del dolor, por lo que se recomienda su uso a partir de los 3 a 4 años"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 79",
   "texto": "la escala de caras donde hay rostros con diferentes expresiones faciales ordenadas desde la ausencia del dolor hasta el máximo dolor posible, como la escala de caras Wong-Baker y la escala revisada del dolor facial (FPS-R, por sus siglas en inglés)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es la recomendada en neonatos.",
  "Correcta: puntúa la conducta que observa el evaluador.",
  "No: es de autoevaluación y él no puede expresar la intensidad.",
  "No: es de autoevaluación y exige entender los números."
 ]
},
{
 "id": "ped-c235",
 "tipo": "datos",
 "topic": "Dolor · Escalas en niños: puntaje FLACC",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niño de 2 años tras una fractura. Tiene <span class='hy'>mandíbula apretada constante, patea, se arquea rígido, llora sin parar y se calma algo al abrazarlo</span>. ¿Cuál es su puntaje FLACC?",
 "options": [
  "7 puntos",
  "8 puntos",
  "9 puntos",
  "10 puntos"
 ],
 "correct": 2,
 "whyCorrect": "Cara, piernas, actividad y llanto suman 2 puntos cada uno. El consuelo suma 1 porque se calma con abrazos. El total es 9, y de 7 a 10 el dolor es intenso.",
 "pearl": "La evaluación del dolor no es un solo momento: se mantiene durante toda la atención.",
 "trap": "Sumar 2 puntos en consuelo cuando el niño aún se calma.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría",
   "texto": "1-3: Dolor leve; 4-6: Dolor moderado; 7-10: Dolor intenso"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 80",
   "texto": "Frunce el ceño frecuente o constante, mandíbula apretada"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 80",
   "texto": "Pateando / retraídas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 80",
   "texto": "Arqueado / rígido / con sacudidas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 80",
   "texto": "Llora de forma continua, grita o solloza, quejas frecuentes"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 80",
   "texto": "Se calma con caricias, abrazos o al hablarle"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 78",
   "texto": "mantenerse a lo largo de la atención médica"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: faltan puntos; cara, piernas, actividad y llanto valen 2 cada uno.",
  "No: faltan puntos; cara, piernas, actividad y llanto valen 2 cada uno.",
  "Correcta: 2 + 2 + 2 + 2 + 1.",
  "No: el consuelo suma 1 porque se calma con abrazos."
 ]
},
{
 "id": "ped-c236",
 "tipo": "conducta",
 "topic": "Neurología · Perímetro cefálico: caída de percentiles",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Lactante de 6 meses. Su perímetro cefálico estaba en el percentil 50 a los 2 meses y <span class='hy'>hoy está en el 10</span>. La medición se repitió y es correcta. ¿Cuál es el paso siguiente?",
 "options": [
  "Resonancia magnética cerebral",
  "Ecografía transfontanelar",
  "Tomografía de cráneo",
  "Estudio genético dirigido"
 ],
 "correct": 0,
 "whyCorrect": "La caída acelerada de percentiles es una microcefalia postnatal progresiva, aunque el valor aún no baje del percentil 3. Se estudia de forma urgente con resonancia cerebral, electroencefalograma y evaluación metabólica básica.",
 "pearl": "La tendencia de la curva pesa más que una medición aislada.",
 "trap": "Esperar a que baje del percentil 3 para estudiar.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica",
   "texto": "El protocolo diagnóstico inicial debe incluir neuroimagen (resonancia magnética cerebral), electroencefalograma y evaluación metabólica básica"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica, p. 42",
   "texto": "un descenso acelerado desde el percentil 50 al 10 entre el segundo y sexto mes de vida constituye un patrón de microcefalia postnatal progresiva"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica, p. 42",
   "texto": "La resonancia magnética (RM) craneal es la técnica de elección"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica, p. 42",
   "texto": "Alternativas como la ecografía transfontanelar son útiles para tamización de ventriculomegalia, mientras que la tomografía computarizada (TC) se reserva para situaciones agudas, ponderando su riesgo de radiación"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica, p. 43",
   "texto": "La tendencia en la gráfica de crecimiento es más importante que una medición aislada"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica, p. 36",
   "texto": "La microcefalia se diagnostica cuando el perímetro cefálico se sitúa por debajo del percentil 3"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: es la técnica de elección y hace parte del estudio de una microcefalia progresiva.",
  "No: es útil para tamizar ventriculomegalia; aquí el cerebro crece menos.",
  "No: se reserva para situaciones agudas, por la radiación.",
  "No: el estudio inicial es neuroimagen, electroencefalograma y evaluación metabólica."
 ]
},
{
 "id": "ped-c237",
 "tipo": "diagnostico",
 "topic": "Neurología · Perímetro cefálico: macrocefalia familiar",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niño de 9 meses con perímetro cefálico en el percentil 98 desde el nacimiento, <span class='hy'>con curva paralela y desarrollo normal</span>. La fontanela es blanda y su padre tiene la cabeza grande. ¿Qué es más probable?",
 "options": [
  "Hidrocefalia",
  "Macrocefalia familiar",
  "Hematoma subdural crónico",
  "Megalencefalia metabólica familiar"
 ],
 "correct": 1,
 "whyCorrect": "La curva estable y paralela en percentiles altos, el desarrollo normal y el antecedente familiar apoyan la macrocefalia familiar benigna, la causa más frecuente de macrocefalia.",
 "pearl": "La fontanela abombada y tensa o el vómito en escopeta son signos de alarma en un niño con cabeza grande.",
 "trap": "Pedir neuroimagen con radiación por un percentil aislado.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica",
   "texto": "Se caracteriza por una curva de crecimiento estable y paralela en percentiles altos, con desarrollo neurológico normal y antecedentes familiares positivos"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica, p. 39",
   "texto": "Es fundamental diferenciar la macrocefalia familiar benigna, una variante no patológica que constituye la causa más frecuente"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica, p. 36",
   "texto": "un ascenso acelerado a través de los percentiles indica que los mecanismos compensatorios clásicos (redistribución de LCR y sangre venosa) han sido sobrepasados por un aumento patológico de volumen en algún componente"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica, p. 40",
   "texto": "fontanela abombada y tensa es un signo de alarma cardinal); signos de hipertensión intracraneal: vómitos en escopeta"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica, p. 42",
   "texto": "se reserva para situaciones agudas, ponderando su riesgo de radiación"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, El perímetro cefálico en la práctica pediátrica, p. 39",
   "texto": "Megalencefalia: aumento real del volumen del parénquima cerebral. Puede ser anatómica (aumento del número o tamaño de las células) o metabólica (trastornos de almacenamiento como leucodistrofias o mucopolisacaridosis, donde se acumulan sustratos en el tejido cerebral)"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: se espera un ascenso acelerado a través de los percentiles.",
  "Correcta: curva paralela, desarrollo normal y antecedente familiar.",
  "No: un aumento patológico de volumen haría cruzar percentiles.",
  "No: es un trastorno de depósito; aquí la curva y el desarrollo son normales."
 ]
},
{
 "id": "ped-c238",
 "tipo": "datos",
 "topic": "Nutrición · Alimentación complementaria: momento de inicio",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Lactante sano, a término, con <span class='hy'>lactancia materna exclusiva</span> y buen crecimiento. ¿A qué edad recomiendas iniciar la alimentación complementaria?",
 "options": [
  "A los 3 meses",
  "A los 4 meses",
  "A los 6 meses",
  "A los 9 meses"
 ],
 "correct": 2,
 "whyCorrect": "En el lactante sano con lactancia materna exclusiva se recomienda iniciar la alimentación complementaria a los 6 meses.",
 "pearl": "Antes de los 4 meses aumentan las infecciones; después de los 9 meses, la deficiencia de hierro.",
 "trap": "Adelantar el inicio por temor a que el niño se desnutra.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria",
   "texto": "Para lactantes sanos alimentados exclusivamente con leche materna, se recomienda el inicio de la alimentación complementaria a los 6 meses de edad"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria, p. 171",
   "texto": "Precoz (antes de 4 meses) Mayor posibilidad de atragantamiento, aumento de gastroenteritis aguda e infecciones respiratorias, riesgo de sobrepeso posterior"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria, p. 171",
   "texto": "Tardía (después de 9 meses) Aumento progresivo del riesgo de deficiencia de hierro y anemia"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: antes de los 4 meses aumentan el atragantamiento y las infecciones.",
  "No: con lactancia materna exclusiva y buen crecimiento se inicia a los 6 meses.",
  "Correcta: es la edad recomendada con lactancia materna exclusiva.",
  "No: la introducción tardía aumenta el riesgo de deficiencia de hierro y anemia."
 ]
},
{
 "id": "ped-c239",
 "tipo": "conducta",
 "topic": "Nutrición · Alimentación complementaria: alimentos permitidos",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Lactante sana de 8 meses que ya come purés. La madre pregunta <span class='hy'>cuál de estos puede incluir en su dieta</span>.",
 "options": [
  "Huevo",
  "Miel de abeja",
  "Jugo natural de fruta",
  "Bebida de almendras"
 ],
 "correct": 0,
 "whyCorrect": "El huevo cocido puede darse desde que se inicia la alimentación complementaria; introducir temprano y de forma regular los alérgenos promueve la tolerancia. La miel, los jugos y las bebidas vegetales no se recomiendan.",
 "pearl": "El alérgeno introducido se ofrece al menos dos veces por semana para mantener la tolerancia.",
 "trap": "Creer que un jugo natural es una buena opción porque no es industrializado.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria, p. 172",
   "texto": "La introducción de alimentos potencialmente alergénicos no debe retrasarse. Alimentos como el huevo cocido, el pescado y el maní (cacahuate), entre otros, pueden introducirse a partir de los 4 meses de edad en lactantes donde se ha considerado el inicio de la AC. La exposición debe ser frecuente, al menos dos veces a la semana, para mantener la tolerancia inmunológica"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria, p. 173",
   "texto": "Jugos (naturales o industrializados) Alto potencial de azúcar y riesgo de desplazamiento de alimentos nutritivos"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria, p. 173",
   "texto": "Miel de abeja Potencial contaminación con esporas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria",
   "texto": "Bebidas vegetales (almendra, avena, arroz, coco) No son sustitutos adecuados de la leche materna ni de la fórmula"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: los alimentos alergénicos no se deben retrasar.",
  "No: puede contener esporas de Clostridium botulinum.",
  "No: los jugos aportan mucho azúcar y desplazan alimentos nutritivos.",
  "No: no sustituye la leche materna ni la fórmula."
 ]
},
{
 "id": "ped-c240",
 "tipo": "datos",
 "topic": "Nutrición · Alimentación complementaria: rechazo de un alimento",
 "difficulty": "basica",
 "src": "udea_ped26",
 "vignette": "Lactante de 8 meses que ha rechazado la ahuyama tres veces. Crece bien y acepta otros alimentos. La madre pregunta <span class='hy'>cuántas exposiciones</span> suelen necesitarse para que la acepte. ¿Qué respondes?",
 "options": [
  "De 3 a 5",
  "De 6 a 15",
  "De 16 a 25",
  "De 26 a 40"
 ],
 "correct": 1,
 "whyCorrect": "El rechazo a lo nuevo es habitual. Se necesitan entre 6 y 15 exposiciones para que el niño acepte un alimento.",
 "pearl": "El cuidador debe responder a las señales de hambre y saciedad.",
 "trap": "Concluir que el alimento no le gusta tras pocos intentos.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria",
   "texto": "se requieren entre 6 y 15 exposiciones al alimento para favorecer la aceptación"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria, p. 172",
   "texto": "La neofobia es un comportamiento habitual de los lactantes"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria, p. 172",
   "texto": "La exposición repetida es la mejor manera para que los niños pequeños acepten diferentes sabores y texturas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Fundamentos de la alimentación complementaria, p. 173",
   "texto": "La alimentación perceptiva implica interpretar las señales de hambre y saciedad"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: suelen necesitarse más exposiciones.",
  "Correcta: es el intervalo descrito para favorecer la aceptación.",
  "No: supera el intervalo descrito.",
  "No: supera con creces el intervalo descrito."
 ]
},
{
 "id": "ped-c241",
 "tipo": "diagnostico",
 "topic": "Neonatología · Tamizaje neonatal: hiperplasia suprarrenal",
 "difficulty": "dificil",
 "src": "res117_26",
 "vignette": "Recién nacido de 12 días con vómito, deshidratación y mala ganancia de peso. <span class='hy'>Sodio 118 mEq/L y potasio 7,1 mEq/L</span>. ¿Qué prueba confirma la sospecha?",
 "options": [
  "Galactosa-1-fosfato en eritrocitos",
  "17-hidroxiprogesterona sérica",
  "Electrolitos en sudor",
  "TSH y T4 libre séricas"
 ],
 "correct": 1,
 "whyCorrect": "Vómito, mala ganancia de peso, hiponatremia e hiperpotasemia orientan a hiperplasia suprarrenal congénita perdedora de sal. La prueba diagnóstica es la 17-alfa-hidroxiprogesterona sérica.",
 "pearl": "El tratamiento no se retrasa esperando los resultados; las muestras se toman antes de iniciarlo.",
 "trap": "Pensar solo en una causa digestiva del vómito y no pedir electrolitos.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "hipocortisolismo con hiponatremia, hiperpotasemia, acidosis metabólica"
  },
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "A todo niño o niña con un resultado positivo en el tamizaje para hiperplasia suprarrenal congénita, debe tomarse la prueba diagnóstica de determinación sérica de 17 alfa hidroxiprogesterona"
  },
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "No se debe retrasar el inicio del tratamiento esperando los resultados de los laboratorios. Pero si deben tomarse de forma previa al inicio del tratamiento."
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: orienta a galactosemia, no a la crisis perdedora de sal.",
  "Correcta: es la prueba diagnóstica de la hiperplasia suprarrenal congénita.",
  "No: confirma fibrosis quística, no explica esta crisis perdedora de sal.",
  "No: estudia el hipotiroidismo, no la crisis perdedora de sal."
 ]
},
{
 "id": "ped-c242",
 "tipo": "diagnostico",
 "topic": "Neonatología · Tamizaje neonatal: galactosemia",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Recién nacida de 7 días, alimentada con leche materna, con vómito, ictericia, hepatomegalia y letargia. Tiene <span class='hy'>cataratas y sepsis por E. coli</span>. ¿Qué enfermedad sospechas?",
 "options": [
  "Galactosemia",
  "Fenilcetonuria",
  "Fibrosis quística",
  "Hipotiroidismo congénito"
 ],
 "correct": 0,
 "whyCorrect": "El déficit de galactosa-1-fosfato uridiltransferasa causa toxicidad hepática, renal y cerebral al iniciar la leche. Se asocia con cataratas y sepsis por E. coli.",
 "pearl": "Se suspenden la leche materna y las fórmulas con lactosa.",
 "trap": "Tratar la sepsis sin buscar la enfermedad de base.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lo que deberíamos saber sobre el tamizaje neonatal ampliado",
   "texto": "ictericia, emesis, letargia, hepatomegalia e insuficiencia hepática, sepsis por E.coli"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lo que deberíamos saber sobre el tamizaje neonatal ampliado, p. 196",
   "texto": "Ictericia, emesis, hepatomegalia, cataratas, falla del medro Dieta sin galactosa/ lactosa (fórmulas de soya o aminoácidos)"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lo que deberíamos saber sobre el tamizaje neonatal ampliado, p. 196",
   "texto": "Emesis, irritabilidad, retraso del desarrollo, convulsiones, hipopigmentación generalizada"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lo que deberíamos saber sobre el tamizaje neonatal ampliado, p. 196",
   "texto": "Tos crónica, esteatorrea, infecciones respiratorias recurrentes, íleo meconial, desnutrición"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lo que deberíamos saber sobre el tamizaje neonatal ampliado, p. 196",
   "texto": "Hipotonía, letargia, ictericia prolongada, estreñimiento, déficit cognitivo"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Lo que deberíamos saber sobre el tamizaje neonatal ampliado, p. 195",
   "texto": "déficit de la enzima galactosa-1-fosfato uridiltransferasa"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: aparece al recibir la lactosa de la leche.",
  "No: sus síntomas no explican la hepatomegalia ni las cataratas.",
  "No: cursa con tos crónica, esteatorrea o íleo meconial.",
  "No: puede dar ictericia y letargia, pero no explica las cataratas ni la sepsis."
 ]
},
{
 "id": "ped-c243",
 "tipo": "conducta",
 "topic": "Neonatología · Tamizaje neonatal: fibrosis quística",
 "difficulty": "residencia",
 "src": "res117_26",
 "vignette": "Lactante de <span class='hy'>18 días</span>, asintomático. El tamizaje de talón reporta el primer <span class='hy'>tripsinógeno inmunorreactivo en 85 ng/mL</span>. ¿Qué sigue?",
 "options": [
  "Medir los electrolitos en sudor",
  "Repetir el tripsinógeno antes de los 28 días",
  "Solicitar el estudio genético del gen CFTR",
  "Repetir el tripsinógeno a los 2 meses de vida"
 ],
 "correct": 1,
 "whyCorrect": "Un primer tripsinógeno inmunorreactivo mayor de 60 ng/mL exige una segunda medición en sangre de talón entre la tercera y la cuarta semana, antes de los 28 días. Si persiste elevado, el tamizaje es positivo y se miden los electrolitos en sudor.",
 "pearl": "Después de la cuarta semana de vida, la segunda medición pierde validez.",
 "trap": "Pasar de un primer resultado elevado a la prueba del sudor.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "el punto de corte para tamizaje positivo es > 60 ng/ml"
  },
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "en los casos en que la TIR-1 salió positiva, realizar una segunda medición (TIR-2) (Descripción CUPS: Tripsinogeno inmunoreactivo) también en sangre de talón, para verificar si entre la tercera y cuarta semana de vida (tomar antes de los 28 días de vida), han descendido los niveles. Si persisten elevados, se confirmaría un tamizaje positivo."
  },
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "Después de la cuarta semana de vida, la TIR-2 pierde validez"
  },
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "A todo niño o niña con dos resultados positivos en TIR para tamizaje de fibrosis quística, debe tomarse las pruebas diagnósticas de iontoforesis"
  },
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "Diagnóstico confirmado de fibrosis quística: condición establecida cuando un recién nacido con tamizaje positivo presenta resultados elevados de electrolitos en sudor por clorimetría directa y/o indirecta, complementado por un estudio molecular que soporte el diagnóstico."
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: se miden cuando hay dos resultados elevados de tripsinógeno.",
  "Correcta: un primer valor elevado exige una segunda medición.",
  "No: el estudio molecular complementa el sudor elevado, no sigue a un solo valor.",
  "No: después de la cuarta semana la segunda medición pierde validez."
 ]
},
{
 "id": "ped-c244",
 "tipo": "conducta",
 "topic": "Neonatología · Tamizaje neonatal: negativa de la familia",
 "difficulty": "dificil",
 "src": "res117_26",
 "vignette": "Los padres de un recién nacido <span class='hy'>no autorizan la muestra de talón</span>, aun después de explicarles sus beneficios. ¿Qué debe hacer el médico según la norma colombiana?",
 "options": [
  "Respetar la negativa y registrar el disentimiento",
  "Registrar el disentimiento y tomar la muestra",
  "Tomar la muestra si hay antecedentes familiares",
  "Aplazar la toma hasta que los padres autoricen"
 ],
 "correct": 1,
 "whyCorrect": "Si los representantes no aceptan el tamizaje, se actúa en garantía del interés superior del niño: el profesional de medicina lo realiza y deja en la historia clínica la información dada, el disentimiento y la decisión.",
 "pearl": "El consentimiento sustituto informado para el tamizaje es escrito.",
 "trap": "Tratar el tamizaje como un examen opcional.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "la persona representante o representantes legales del niño o niña, no acepte la realización del tamizaje, se actuará en garantía al interés superior del niño o niña y en reconocimiento de los límites del consentimiento sustituto; en consecuencia, el profesional"
  },
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "de medicina realizará el tamizaje, tras dejar registro en la historia clínica del proceso de información brindado, la manifestación de disentimiento y, finalmente, la decisión de realización del tamizaje teniendo en cuenta el interés superior del niño o niña."
  },
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "El Programa de Tamizaje Neonatal está dirigido a todos los recién nacidos"
  },
  {
   "donde": "Resolución 117 de 2026, Anexo Técnico 1",
   "texto": "la obligatoriedad del consentimiento informado escrito para el proceso de tamizaje neonatal"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el disentimiento se registra, pero el tamizaje se realiza.",
  "Correcta: prevalece el interés superior del niño.",
  "No: el programa está dirigido a todos los recién nacidos.",
  "No: ante la negativa, el profesional de medicina realiza el tamizaje."
 ]
},
{
 "id": "ped-c245",
 "tipo": "diagnostico",
 "topic": "Cardiología · Falla cardíaca: clase funcional en el lactante",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Lactante de 3 meses con falla cardíaca. Cada vez que se alimenta <span class='hy'>suda profusamente y respira muy rápido</span>, y <span class='hy'>no ha ganado peso</span> en el último mes. ¿En qué clase de Ross está?",
 "options": [
  "Clase I",
  "Clase II",
  "Clase III",
  "Clase IV"
 ],
 "correct": 2,
 "whyCorrect": "En la escala de Ross, los bebés con retraso del crecimiento y taquipnea o diaforesis marcadas con la alimentación están en clase III.",
 "pearl": "La escala NYHA se usa en adultos y en niños mayores de 6 años.",
 "trap": "Llamar clase IV a unos síntomas que aparecen al alimentarse.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Falla cardíaca aguda, tabla 1, columnas NYHA y Ross",
   "texto": "Clase II Ligera limitación de la actividad física. Cómodo en reposo. La actividad física ordinaria produce fatiga, palpitaciones y disnea. Taquipnea leve o diaforesis con la alimentación."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Falla cardíaca aguda, tabla 1, columnas NYHA y Ross",
   "texto": "Clase IV Incapacidad para realizar cualquier actividad física sin molestias. Los síntomas de insuficiencia cardíaca están presentes incluso en reposo. Síntomas en reposo, como taquipnea, retracciones, gruñidos y diaforesis"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Falla cardíaca aguda, tabla 1",
   "texto": "La escala NYHA (1928) se usa tradicionalmente en adultos o en pacientes pediátricos mayores de 6 años"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Falla cardíaca aguda, p. 225, columnas NYHA y Ross",
   "texto": "Clase III Marcada limitación de la actividad física. Cómodo en reposo. Una actividad menor a la habitual causa fatiga, palpitaciones o disnea. Bebés con retraso del crecimiento y taquipnea o diaforesis marcadas con la alimentación"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Falla cardíaca aguda, tabla 1, columnas NYHA y Ross",
   "texto": "Clase I Sin limitación de la actividad física. La actividad física ordinaria no causa fatiga excesiva, palpitaciones y disnea Sin limitaciones ni síntomas."
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: corresponde a no tener limitaciones ni síntomas.",
  "No: la taquipnea o la diaforesis al comer son leves.",
  "Correcta: signos marcados al comer con retraso del crecimiento.",
  "No: los síntomas aparecen en reposo."
 ]
},
{
 "id": "ped-c246",
 "tipo": "conducta",
 "topic": "Cardiología · Falla cardíaca: bajo gasto",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niño de 8 años con miocarditis y FEVI de 25 %. Tiene edema pulmonar, <span class='hy'>extremidades frías, oliguria y lactato elevado</span>. PA en el límite inferior normal. Ya recibe furosemida. ¿Qué agregas?",
 "options": [
  "Dobutamina",
  "Levosimendán",
  "Adrenalina",
  "Nitroprusiato"
 ],
 "correct": 0,
 "whyCorrect": "Está congestivo y mal perfundido, con bajo gasto y compromiso de órganos. La dobutamina y la milrinona son los inotrópicos de primera línea en ese escenario.",
 "pearl": "La ventilación con presión positiva reduce la poscarga del ventrículo izquierdo.",
 "trap": "Pasar a un fármaco de segunda línea antes de usar el de primera.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Del diagnóstico a la estabilización: enfoque inicial de falla cardíaca aguda, p. 227",
   "texto": "Indicados ante bajo gasto con compromiso de órgano blanco o choque cardiogénico"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Del diagnóstico a la estabilización: enfoque inicial de falla cardíaca aguda, p. 227",
   "texto": "el uso concomitante con agentes inotrópicos generalmente es necesario"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Del diagnóstico a la estabilización: enfoque inicial de falla cardíaca aguda, p. 228",
   "texto": "La ventilación con presión positiva adicionalmente reduce la poscarga ventricular izquierda"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Del diagnóstico a la estabilización: enfoque inicial de falla cardíaca aguda, p. 227",
   "texto": "El milrinone inhibe las fosfodiesterasas miocárdicas y vasculares, lo que produce inotropismo, lusitropismo y una disminución de las resistencias arteriales sistémicas y pulmonares y La dobutamina es una catecolamina sintética que actúa principalmente sobre los receptores β1 del miocardio, promoviendo un aumento del inotropismo y el cronotropismo. Ambos son de primera línea ante un paciente con bajo gasto o choque cardiogénico"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Del diagnóstico a la estabilización: enfoque inicial de falla cardíaca aguda",
   "texto": "la epinefrina, sin embargo, se añade ante la presencia de hipotensión e hipoperfusión refractaria"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Del diagnóstico a la estabilización: enfoque inicial de falla cardíaca aguda",
   "texto": "En pacientes con falla cardiaca aguda que no tienen evidencia de hipotensión, especialmente en los que están cursando con edema pulmonar o sobrecarga de volumen. Los vasodilatadores como el nitroprusiato pueden ser usados siempre en combinación con diuréticos"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Del diagnóstico a la estabilización: enfoque inicial de falla cardíaca aguda",
   "texto": "El levosimendán es un agente sensibilizador de calcio que se pega a la troponina cardiaca C causando un cambio en la configuración de la tropomiosina llevando a un incremento en el inotropismo sin aumento en el consumo de oxígeno. La reducción de la poscarga ocurre a través de la vasodilatación periférica. Se debe considerar en pacientes que no responden a la terapia inotrópica de primera línea"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "Correcta: inotrópico de primera línea en el bajo gasto.",
  "No: se considera si no responde a la terapia inotrópica de primera línea.",
  "No: se añade ante hipotensión e hipoperfusión refractarias.",
  "No: es vasodilatador; lo primero que falta es apoyar la contractilidad."
 ]
},
{
 "id": "ped-c247",
 "tipo": "diagnostico",
 "topic": "Cardiología · Deporte en niños: fiebre y competencia",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Futbolista de 14 años que anoche tuvo <span class='hy'>fiebre de 38,6 °C</span> y mialgias. Hoy, tras acetaminofén, está afebril y quiere jugar una final. Le dices que no, y su madre pregunta qué problema del corazón te preocupa. ¿Qué respondes?",
 "options": [
  "Miocardiopatía hipertrófica",
  "Endocarditis infecciosa",
  "Miocarditis",
  "Síndrome de QT largo"
 ],
 "correct": 2,
 "whyCorrect": "La fiebre puede ser manifestación de una miocarditis y aumenta el riesgo de golpe de calor. Se excluye del deporte hasta la recuperación.",
 "pearl": "Las infecciones están entre las causas más frecuentes de restricción temporal del deporte.",
 "trap": "Autorizar el juego porque el antipirético bajó la temperatura.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Tamizaje cardiovascular en el niño deportista, p. 153",
   "texto": "Entre las causas más frecuentes de restricción temporal se encuentran las enfermedades infecciosas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Tamizaje cardiovascular en el niño deportista, p. 153",
   "texto": "la hipertermia asociada a la fiebre eleva el riesgo de golpe de calor"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Tamizaje cardiovascular en el niño deportista",
   "texto": "Los niños y adolescentes con fiebre deben ser excluidos de la participación deportiva hasta su recuperación, ya que la fiebre puede ser manifestación de una miocarditis u otras infecciones que incrementan el riesgo de complicaciones graves durante el ejercicio"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: la fiebre orienta a una infección que puede afectar el miocardio.",
  "No: ante esta fiebre, lo que hay que temer es la miocarditis.",
  "Correcta: la fiebre puede ser su manifestación.",
  "No: lo que la fiebre puede anunciar es una miocarditis."
 ]
},
{
 "id": "ped-c248",
 "tipo": "conducta",
 "topic": "Cardiología · Deporte en niños: patrón de preexcitación",
 "difficulty": "avanzada",
 "src": "aha_deporte25",
 "vignette": "Nadadora de 13 años, <span class='hy'>asintomática</span>. El ECG de tamizaje muestra <span class='hy'>PR corto y onda delta</span>. ¿Cuál es la conducta?",
 "options": [
  "Suspender el deporte y programar ablación",
  "Suspender el deporte hasta definir el riesgo",
  "Definir el riesgo mientras sigue entrenando",
  "Autorizar el deporte y controlar con ECG anual"
 ],
 "correct": 2,
 "whyCorrect": "En el atleta asintomático con patrón de Wolff-Parkinson-White se hace historia, examen físico y ecocardiograma, y con cardiología del deporte y electrofisiología se decide en conjunto cómo estratificar el riesgo. No se restringe la competencia mientras se evalúa.",
 "pearl": "La prueba de esfuerzo puede no excluir una vía de alto riesgo en jóvenes.",
 "trap": "Restringir el deporte por el solo hallazgo del electrocardiograma.",
 "cita": [
  {
   "donde": "AHA/ACC 2025, Wolff-Parkinson-White",
   "texto": "Competitive athletes with WPW pattern on ECG should undergo a cardiac evaluation including physical examination, personal and family history, and echocardiogram."
  },
  {
   "donde": "AHA/ACC 2025, Wolff-Parkinson-White",
   "texto": "Asymptomatic competitive athletes with WPW pattern should be seen in consultation with sports cardiology and electrophysiology to discuss the options of noninvasive (exercise stress testing) or invasive risk stratification (electrophysiology study with or without catheter ablation) with SDM, which includes consideration of the age of the competitive athlete and the risks, benefits, and limitations of each modality."
  },
  {
   "donde": "AHA/ACC 2025, Wolff-Parkinson-White",
   "texto": "Competitive athletes with asymptomatic WPW pattern should not be restricted from competitive sports participation during the clinical evaluation process."
  },
  {
   "donde": "AHA/ACC 2025, Wolff-Parkinson-White",
   "texto": "noninvasive exercise testing lacks sensitivity and may not exclude the risk of rapidly conducted AF or SCA."
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: sin síntomas, primero se estratifica el riesgo y no se restringe mientras tanto.",
  "No: durante la evaluación no se requiere restringir la participación.",
  "Correcta: se evalúa con cardiología del deporte y electrofisiología sin restringirla.",
  "No: necesita ecocardiograma y valoración para estratificar el riesgo."
 ]
},
{
 "id": "ped-c249",
 "tipo": "diagnostico",
 "topic": "Cardiología · Deporte en niños: soplo dinámico",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Basquetbolista de 15 años con un <span class='hy'>síncope durante el ejercicio</span> y un soplo sistólico que <span class='hy'>aumenta con la maniobra de Valsalva</span>. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Anomalía congénita de una arteria coronaria",
  "Miocardiopatía arritmogénica",
  "Síndrome de QT largo",
  "Miocardiopatía hipertrófica"
 ],
 "correct": 3,
 "whyCorrect": "El soplo de la miocardiopatía hipertrófica puede aumentar con la maniobra de Valsalva, y el síncope durante el ejercicio es un síntoma de alarma.",
 "pearl": "Las causas estructurales de muerte súbita suelen ser asintomáticas y cursar con examen físico normal.",
 "trap": "Llamar inocente a un soplo en un joven con síncope de esfuerzo.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Tamizaje cardiovascular en el niño deportista",
   "texto": "La intensidad de los soplos asociados con la miocardiopatía hipertrófica puede aumentar con la maniobra de Valsalva"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Tamizaje cardiovascular en el niño deportista, p. 150",
   "texto": "síncope de esfuerzo, disnea desproporcionada, dolor torácico o palpitaciones, pueden ser los primeros indicios de una enfermedad cardiovascular oculta"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Tamizaje cardiovascular en el niño deportista, p. 149",
   "texto": "las principales causas de muerte súbita de origen cardiovascular estructural en general son asintomáticas y tienen examen físico normal"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Tamizaje cardiovascular en el niño deportista, p. 154",
   "texto": "Las anomalías de las arterias coronarias son una causa común de muerte súbita en atletas, en parte, debido a las importantes limitaciones en la detección mediante la historia clínica, el examen físico y el ECG"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Tamizaje cardiovascular en el niño deportista, p. 154",
   "texto": "El síndrome de QT largo (SQTL) es una canalopatía iónica caracterizada por la prolongación del intervalo QT en un ECG en reposo"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: se detecta mal con la historia y el examen, y no explica este soplo.",
  "No: el dato que orienta es el soplo que aumenta con Valsalva.",
  "No: es una canalopatía que se reconoce por el QT prolongado en el ECG.",
  "Correcta: su soplo puede aumentar con la maniobra de Valsalva."
 ]
},
{
 "id": "ped-c250",
 "tipo": "diagnostico",
 "topic": "Dermatología · Acné: inicio en edad inusual",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niña de <span class='hy'>5 años</span> con comedones y pápulas en la cara, olor axilar y crecimiento acelerado. ¿Qué haces?",
 "options": [
  "Iniciar adapaleno y revisar en tres meses",
  "Pedir testosterona libre y DHEA-S",
  "Tratar con tópicos y estudiar si no responde",
  "Pedir hemograma y enzimas hepáticas"
 ],
 "correct": 1,
 "whyCorrect": "El acné antes de los 7 años sugiere una causa endocrina; se solicitan testosterona libre, DHEA-S, LH/FSH y perfil glucémico.",
 "pearl": "Las pruebas de laboratorio no son de rutina en el acné.",
 "trap": "Tratar la piel y pasar por alto la causa hormonal.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Acné en pediatría",
   "texto": "el acné antes de los 7 años sugiere causas endocrinas"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Acné en pediatría, p. 162",
   "texto": "En tales casos, se solicitan determinaciones de testosterona libre, DHEA-S, LH/FSH y perfil glucémico."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Acné en pediatría, p. 162",
   "texto": "Las pruebas de laboratorio no son de rutina, pero se justifican cuando"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Acné en pediatría, p. 163",
   "texto": "Requiere monitoreo de hemograma, colesterol total, triglicéridos, enzimas hepáticas"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: antes de los 7 años hay que buscar una causa endocrina.",
  "Correcta: estudia la causa endocrina que sugiere la edad.",
  "No: la edad de inicio obliga a estudiarla desde la primera consulta.",
  "No: esos controles son los del tratamiento con isotretinoína."
 ]
},
{
 "id": "ped-c251",
 "tipo": "datos",
 "topic": "Dermatología · Acné: dosis de isotretinoína",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Mujer de 17 años con <span class='hy'>acné noduloquístico</span> y cicatrices que no respondió a doxiciclina con adapaleno y peróxido de benzoilo. Tiene prueba de embarazo negativa y anticoncepción. ¿Con qué <span class='hy'>dosis inicial</span> de isotretinoína comienzas?",
 "options": [
  "0,05 a 0,1 mg/kg/día",
  "0,3 a 0,5 mg/kg/día",
  "0,8 a 1 mg/kg/día",
  "1,5 a 2 mg/kg/día"
 ],
 "correct": 1,
 "whyCorrect": "La isotretinoína se inicia en 0,3 a 0,5 mg/kg/día, ajustable hasta 1 mg/kg/día, con una dosis total acumulada de 120 a 150 mg/kg.",
 "pearl": "Está contraindicada en el embarazo; se vigilan hemograma, lípidos, enzimas hepáticas y pruebas de embarazo.",
 "trap": "Empezar con la dosis máxima.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Acné en pediatría, p. 163",
   "texto": "Dosis inicial: 0,3–0,5 mg/kg/día, ajustable hasta 1 mg/ kg/día. Duración total acumulada: 120–150 mg/kg."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Acné en pediatría, p. 163",
   "texto": "Requiere monitoreo de hemograma, colesterol total, triglicéridos, enzimas hepáticas y pruebas de embarazo antes y durante el tratamiento."
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Acné en pediatría, p. 163",
   "texto": "Está estrictamente contraindicado en embarazo"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: está por debajo de la dosis inicial.",
  "Correcta: es la dosis de inicio, ajustable hasta 1 mg/kg/día.",
  "No: hasta 1 mg/kg/día se llega con ajustes, no se empieza ahí.",
  "No: supera el tope de 1 mg/kg/día."
 ]
},
{
 "id": "ped-c252",
 "tipo": "diagnostico",
 "topic": "Cuidado crítico · Delirium: forma hipoactiva",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niña de 6 años, sexto día en UCI por sepsis. Desde ayer está <span class='hy'>quieta, no mira a sus padres ni toma sus juguetes; por momentos vuelve a responder</span>. Glucemia, electrolitos y tomografía normales. ¿Qué sospechas?",
 "options": [
  "Trastorno depresivo",
  "Delirium hipoactivo",
  "Delirium mixto",
  "Trastorno de ansiedad"
 ],
 "correct": 1,
 "whyCorrect": "El inicio agudo y la fluctuación de la atención y la conciencia definen el delirium. La forma hipoactiva se manifiesta con apatía y poco interés por el entorno.",
 "pearl": "El delirium pediátrico está infradiagnosticado; en el niño crítico mayor de cinco años se puede confirmar con el pCAM-ICU.",
 "trap": "Buscar delirium solo en el niño agitado.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 114",
   "texto": "el delirium se concibe como un estado de curso agudo y reversible, caracterizado por una alteración fluctuante de la atención, la consciencia y la cognición"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 114",
   "texto": "Niño que fluctúa entre un estado hipoactivo e hiperactivo"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 120",
   "texto": "trastornos del ánimo en los que la ansiedad y depresión son los más prevalentes"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 116",
   "texto": "el delirium en pediatría sigue estando infradiagnosticado"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 116",
   "texto": "el pCAM-ICU es el instrumento que ha sido validado para el diagnóstico del delirium pediátrico en niños críticamente enfermos que sean mayores de cinco años"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 114",
   "texto": "Hipoactivo Niño que luce apático y con poco interés por su entorno"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: el delirium es de curso agudo, con alteración fluctuante de la atención y la conciencia.",
  "Correcta: apatía y poco interés por el entorno, de inicio agudo y fluctuante.",
  "No: alterna con períodos hiperactivos, con agitación, que aquí no hay.",
  "No: está entre los diferenciales, pero no explica la fluctuación de la conciencia."
 ]
},
{
 "id": "ped-c253",
 "tipo": "conducta",
 "topic": "Cuidado crítico · Delirium: sedante de elección",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niño de 5 años en ventilación mecánica que tuvo delirium con midazolam. El dolor está controlado, pero <span class='hy'>aún necesita sedación</span>. ¿Qué medicamento prefieres para sedarlo?",
 "options": [
  "Lorazepam en infusión continua",
  "Haloperidol en dosis programada",
  "Dexmedetomidina en infusión",
  "Quetiapina en dosis nocturna"
 ],
 "correct": 2,
 "whyCorrect": "Si el niño necesita sedación, se usa en primer lugar dexmedetomidina, que ayuda a prevenir y manejar el delirium frente a las benzodiacepinas.",
 "pearl": "La medida inicial del delirium es tratar la causa y aplicar medidas no farmacológicas.",
 "trap": "Cambiar una benzodiacepina por otra.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría",
   "texto": "en caso de requerir sedación, se realice en primer lugar con dexmedetomidina"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 118",
   "texto": "ha mostrado que puede ayudar a prevenir e incluso favorecer el manejo del delirium"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 120",
   "texto": "tratando de disminuir el uso de benzodiacepinas, opioides y anticolinérgicos"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 118",
   "texto": "Un medicamento comúnmente descrito es el haloperidol"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 118",
   "texto": "Entre los más estudiado en población pediátrica se encuentran la olanzapina, risperidona y quetiapina"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Delirium en pediatría, p. 120",
   "texto": "La medida inicial para el manejo del delirium es tratar la etiología"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: es una benzodiacepina, cuyo uso conviene disminuir.",
  "No: es un antipsicótico para síntomas del delirium, no para la sedación de primera elección.",
  "Correcta: se asocia con menos delirium que las benzodiacepinas.",
  "No: es un antipsicótico para síntomas del delirium, no para la sedación de primera elección."
 ]
},
{
 "id": "ped-c254",
 "tipo": "datos",
 "topic": "Dolor · Opioides en niños: dosis en el lactante pequeño",
 "difficulty": "avanzada",
 "src": "udea_ped26",
 "vignette": "Lactante de <span class='hy'>3 meses</span> con dolor intenso posoperatorio. Vas a iniciar morfina intravenosa con monitorización. ¿Qué parte de la dosis calculada das al inicio?",
 "options": [
  "Del 10 al 20 %",
  "Del 25 al 50 %",
  "Del 60 al 75 %",
  "Del 80 al 90 %"
 ],
 "correct": 1,
 "whyCorrect": "En menores de 6 meses los opioides tienen mayor vida media. La dosis inicial es de 25 a 50 % de la calculada y luego se titula.",
 "pearl": "Se debe tener naloxona y equipo de reanimación disponibles.",
 "trap": "No tratar el dolor por temor a la depresión respiratoria.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría",
   "texto": "en los menores de 6 meses los opioides tienen mayor vida media por lo que la dosis inicial debe ser del 25 al 50 % de la calculada"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 84",
   "texto": "La dosis de los opioides se debe incrementar gradualmente hasta que sean eficaces, es decir, que proporcionen un alivio adecuado del dolor, con un grado aceptable de efectos colaterales"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Manejo multimodal del dolor agudo en pediatría, p. 85",
   "texto": "La depresión respiratoria es poco probable cuando los opioides intravenosos se titulan cuidadosamente; sin embargo, siempre que se administren, se debe disponer de inmediato de equipo de reanimación y monitorización, así como del antagonista naloxona que es antídoto específico"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: queda por debajo de la dosis inicial recomendada.",
  "Correcta: en menores de 6 meses los opioides tienen mayor vida media.",
  "No: supera la dosis inicial recomendada.",
  "No: supera la dosis inicial recomendada."
 ]
},
{
 "id": "ped-c255",
 "tipo": "conducta",
 "topic": "Bioética · Donación de órganos: consentimiento en menores",
 "difficulty": "dificil",
 "src": "udea_ped26",
 "vignette": "Niño de <span class='hy'>10 años</span> con muerte encefálica confirmada tras un trauma. El equipo de trasplantes lo considera potencial donante. En Colombia, ¿qué se requiere para donar sus órganos?",
 "options": [
  "Aplicar la presunción legal de donación",
  "Obtener el consentimiento de sus padres",
  "Obtener el aval del comité de trasplantes",
  "Pedir la autorización de Bienestar Familiar"
 ],
 "correct": 1,
 "whyCorrect": "La Ley 1805 de 2016 amplió la presunción legal de donación, pero en la población pediátrica exige el consentimiento de los padres o representantes legales.",
 "pearl": "El equipo que diagnostica la muerte encefálica no puede formar parte del programa de trasplantes.",
 "trap": "Aplicar a los niños la presunción legal de los adultos.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Donación y trasplante de órganos en pediatría",
   "texto": "ampliar la presunción legal de donación de componentes anatómicos cuando una persona durante su vida se ha abstenido de ejercer el derecho que tiene a oponerse a que de su cuerpo se extraigan órganos o tejidos luego de su fallecimiento, pero con la postura sobre la población pediátrica de la necesidad de consentimiento por parte de sus padres o representantes legales"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Donación y trasplante de órganos en pediatría",
   "texto": "La valoración debe ser realizada por dos o más médicos interdependientes, que no formen parte del programa de trasplantes"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Donación y trasplante de órganos en pediatría, p. 68",
   "texto": "en el 2016 se sanciona la ley 1805"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: en menores se necesita el consentimiento de padres o representantes.",
  "Correcta: es el requisito en la población pediátrica.",
  "No: la ley exige en menores el consentimiento de padres o representantes.",
  "No: la ley exige en menores el consentimiento de padres o representantes."
 ]
},
{
 "id": "ped-c256",
 "tipo": "conducta",
 "topic": "Neurología · Muerte encefálica: prerrequisitos",
 "difficulty": "avanzada",
 "src": "udea_ped26",
 "vignette": "Adolescente de 14 años en coma y <span class='hy'>sin reflejos del tallo</span> tras un ahogamiento. Está hemodinámicamente estable, con temperatura central de 30,5 °C. El equipo quiere determinar muerte encefálica. ¿Qué debe hacer primero?",
 "options": [
  "Iniciar la prueba de apnea con preoxigenación",
  "Recalentar y después hacer el examen clínico",
  "Hacer el examen mientras se recalienta",
  "Pedir un electroencefalograma como prueba de certeza"
 ],
 "correct": 1,
 "whyCorrect": "La hipotermia es una condición reversible que simula la muerte encefálica. Debe descartarse antes de iniciar la evaluación, junto con intoxicaciones, sedantes, relajantes y trastornos metabólicos.",
 "pearl": "La actividad motora de origen espinal no invalida el diagnóstico de muerte encefálica.",
 "trap": "Examinar el tallo con un factor reversible presente.",
 "cita": [
  {
   "donde": "Memorias de Pediatría UdeA 2026, Donación y trasplante de órganos en pediatría",
   "texto": "Como prerrequisitos antes de iniciar la evaluación de muerte encefálica el paciente debe tener"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Donación y trasplante de órganos en pediatría",
   "texto": "Ausencia de condiciones que la simulan, pero son reversibles: Alteraciones tóxicas exógenas, alteraciones metabólicas, trastornos hidroelectrolíticos, alteración por medicamentos o sustancias depresoras del sistema nervioso central, relajantes musculares o hipotermia"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Donación y trasplante de órganos en pediatría",
   "texto": "En el caso que no sea posible corroborar alguno de los siete signos establecidos debe aplicarse una prueba de certeza"
  },
  {
   "donde": "Memorias de Pediatría UdeA 2026, Donación y trasplante de órganos en pediatría",
   "texto": "La presencia de actividad motora de origen espinal espontáneo o inducida, no invalida el diagnóstico de la muerte encefálica"
  }
 ],
 "verificado": "2026-12-30",
 "porOpcion": [
  "No: antes de evaluar hay que corregir la hipotermia.",
  "Correcta: corrige una condición reversible que la simula.",
  "No: la hipotermia se corrige antes de evaluar.",
  "No: la prueba de certeza se usa si no se puede corroborar algún signo."
 ]
},
{
 "id": "ped-c257",
 "tipo": "conducta",
 "topic": "Nefrología · Síndrome nefrótico: conducta inicial",
 "difficulty": "residencia",
 "src": "kdigo_nefroped25",
 "vignette": "Niño de 4 años con edema palpebral y de piernas desde hace una semana. Presión arterial, creatinina y C3 normales, sin hematuria. Albúmina 1,8 g/dL y <span class='hy'>proteína/creatinina en orina de 3,5 g/g</span>. ¿Qué haces?",
 "options": [
  "Biopsia renal y luego decidir",
  "Tacrolimus como primera línea",
  "Prednisolona oral sin biopsia",
  "Enalapril y control en un mes"
 ],
 "correct": 2,
 "whyCorrect": "Es un síndrome nefrótico sin datos atípicos. La respuesta a los corticoides predice el pronóstico mejor que la biopsia, así que se trata primero.",
 "pearl": "La biopsia al inicio se reserva para hematuria macroscópica, C3 bajo, hipertensión sostenida o falla renal no explicada por hipovolemia.",
 "trap": "Pedir biopsia a todo niño con síndrome nefrótico.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, punto de práctica 1.2.1",
   "texto": "a kidney biopsy is not usually needed at initial presentation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no tiene datos atípicos que la justifiquen.",
  "No: es para la enfermedad resistente a corticoides.",
  "Correcta: es el tratamiento inicial.",
  "No: no induce la remisión y retrasa el tratamiento."
 ]
},
{
 "id": "ped-c258",
 "tipo": "datos",
 "topic": "Nefrología · Síndrome nefrótico: dosis de prednisolona",
 "difficulty": "residencia",
 "src": "kdigo_nefroped25",
 "vignette": "Niña de 3 años con primer episodio de síndrome nefrótico. <span class='hy'>Pesa 15 kg</span>. Vas a iniciar prednisolona diaria. ¿Qué dosis formulas?",
 "options": [
  "7,5 mg al día",
  "15 mg al día",
  "30 mg al día",
  "60 mg al día"
 ],
 "correct": 2,
 "whyCorrect": "La dosis inicial es de 2 mg/kg al día, o 60 mg/m², con un máximo de 60 mg. Para 15 kg son 30 mg.",
 "pearl": "Después de la fase diaria se pasa a 1,5 mg/kg en días alternos.",
 "trap": "Formular el tope de 60 mg sin calcularlo por el peso.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, punto de práctica 1.3.1.1",
   "texto": "prednisone/prednisolone 60 mg/m2 per day or 2 mg/kg per day (maximum 60 mg/d) for 4 weeks"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: equivale a 0,5 mg/kg.",
  "No: equivale a 1 mg/kg.",
  "Correcta: equivale a 2 mg/kg.",
  "No: es el máximo diario, no la dosis para 15 kg."
 ]
},
{
 "id": "ped-c259",
 "tipo": "datos",
 "topic": "Nefrología · Síndrome nefrótico: duración del tratamiento inicial",
 "difficulty": "dificil",
 "src": "kdigo_nefroped25",
 "vignette": "Niño de 5 años con primer episodio de síndrome nefrótico. <span class='hy'>Remitió en la segunda semana</span> de prednisolona diaria. ¿Cuánto debe durar en total el corticoide si eliges el esquema más corto recomendado?",
 "options": [
  "2 semanas",
  "4 semanas",
  "8 semanas",
  "24 semanas"
 ],
 "correct": 2,
 "whyCorrect": "El esquema corto suma 4 semanas diarias y 4 semanas en días alternos. La otra opción es de 12 semanas: 6 diarias y 6 alternas.",
 "pearl": "Lograr la remisión temprano no acorta el esquema.",
 "trap": "Suspender el corticoide apenas se negativiza la proteinuria.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, punto de práctica 1.3.1.1",
   "texto": "followed by alternate-day prednisone/prednisolone 40 mg/m2 or 1.5 mg/kg (maximum 40 mg) for another 4 weeks"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es el momento de la remisión, no el final.",
  "No: solo cubre la fase diaria.",
  "Correcta: son 4 diarias y 4 alternas.",
  "No: es más largo que los esquemas recomendados."
 ]
},
{
 "id": "ped-c260",
 "tipo": "datos",
 "topic": "Nefrología · Síndrome nefrótico: definición de remisión",
 "difficulty": "basica",
 "src": "kdigo_nefroped25",
 "vignette": "Niña de 6 años en la segunda semana de prednisolona por síndrome nefrótico. La madre registra la tirilla de orina cada mañana. ¿Con qué registro <span class='hy'>declaras remisión completa</span>?",
 "options": [
  "Tirilla con trazas o menos por 3 días",
  "Tirilla con 1+ por 7 días seguidos",
  "Una sola tirilla negativa con edema menor",
  "Tirilla con 2+ y albúmina de 3 g/dL"
 ],
 "correct": 0,
 "whyCorrect": "La remisión completa exige proteínas negativas o en trazas en la primera orina de la mañana durante tres días seguidos o más.",
 "pearl": "Equivale a una relación proteína/creatinina de 200 mg/g o menos.",
 "trap": "Guiarse solo por la desaparición del edema.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, figura 1",
   "texto": "negative or trace dipstick"
  },
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, figura 1",
   "texto": "on three or more consecutive days"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: cumple el nivel y el tiempo.",
  "No: 1+ todavía indica proteinuria.",
  "No: faltan dos días consecutivos.",
  "No: eso corresponde como mucho a remisión parcial."
 ]
},
{
 "id": "ped-c261",
 "tipo": "diagnostico",
 "topic": "Nefrología · Síndrome nefrótico: falta de respuesta",
 "difficulty": "residencia",
 "src": "kdigo_nefroped25",
 "vignette": "Niño de 4 años con síndrome nefrótico. Completó <span class='hy'>4 semanas de prednisolona diaria</span> a dosis plena, con buena adherencia. La proteína/creatinina sigue en 3,2 g/g. ¿Cómo lo clasificas?",
 "options": [
  "Dependiente de corticoides",
  "Recaedor frecuente",
  "Resistente a corticoides",
  "Recaedor infrecuente"
 ],
 "correct": 2,
 "whyCorrect": "No lograr la remisión completa en 4 semanas de corticoide diario a dosis estándar define la resistencia.",
 "pearl": "Entre las semanas 4 y 6 se confirma la respuesta en quien solo tuvo remisión parcial.",
 "trap": "Llamarlo dependiente cuando nunca ha remitido.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, figura 1",
   "texto": "Lack of complete remission within 4 weeks of therapy with daily prednisone or prednisolone at standard dose"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: exige haber remitido y recaer al bajar la dosis.",
  "No: exige haber remitido antes.",
  "Correcta: no remitió en 4 semanas.",
  "No: exige haber remitido antes."
 ]
},
{
 "id": "ped-c262",
 "tipo": "conducta",
 "topic": "Nefrología · Síndrome nefrótico: resistencia a corticoides",
 "difficulty": "dificil",
 "src": "kdigo_nefroped25",
 "vignette": "Niña de 5 años con síndrome nefrótico <span class='hy'>resistente a corticoides</span>. La biopsia muestra lesión mínima y el estudio genético es negativo. La filtración es normal. ¿Qué agregas como segunda línea?",
 "options": [
  "Ciclofosfamida",
  "Tacrolimus",
  "Micofenolato",
  "Levamisol"
 ],
 "correct": 1,
 "whyCorrect": "En la enfermedad resistente la segunda línea es un inhibidor de la calcineurina: ciclosporina o tacrolimus.",
 "pearl": "El tratamiento necesita vigilar la función renal, porque estos fármacos son nefrotóxicos.",
 "trap": "Usar los ahorradores de la enfermedad sensible en la enfermedad resistente.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, recomendación 1.4.1.1",
   "texto": "We recommend using cyclosporine or tacrolimus as initial second-line therapy for children with steroid-resistant nephrotic syndrome"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se usa en la enfermedad sensible con recaídas.",
  "Correcta: es la segunda línea recomendada.",
  "No: no es la segunda línea inicial.",
  "No: se usa en la enfermedad sensible con recaídas."
 ]
},
{
 "id": "ped-c263",
 "tipo": "diagnostico",
 "topic": "Nefrología · Síndrome nefrótico: recaídas durante el descenso",
 "difficulty": "residencia",
 "src": "kdigo_nefroped25",
 "vignette": "Niño de 6 años con síndrome nefrótico que remite con prednisolona. Ha recaído dos veces seguidas: una <span class='hy'>durante el descenso</span> y otra a los 10 días de suspenderla. ¿Cómo lo clasificas?",
 "options": [
  "Resistente a corticoides",
  "Dependiente de corticoides",
  "Recaedor infrecuente",
  "Respondedor tardío"
 ],
 "correct": 1,
 "whyCorrect": "Recaer durante el corticoide o en los 14 días siguientes a suspenderlo define la dependencia.",
 "pearl": "Todo niño dependiente tiene indicación de un ahorrador de corticoides.",
 "trap": "Confundir dependencia con resistencia: este niño sí remite.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, figura 1",
   "texto": "within 14 days of prednisone or prednisolone discontinuation"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: sí logra la remisión.",
  "Correcta: recae al bajar o suspender la dosis.",
  "No: recae apenas se reduce el corticoide.",
  "No: ese término describe la primera respuesta entre 4 y 6 semanas."
 ]
},
{
 "id": "ped-c264",
 "tipo": "conducta",
 "topic": "Nefrología · Síndrome nefrótico: dependencia de corticoides",
 "difficulty": "dificil",
 "src": "kdigo_nefroped25",
 "vignette": "Niña de 7 años con síndrome nefrótico <span class='hy'>dependiente de corticoides</span>. Está en remisión con prednisolona en días alternos y aún no tiene efectos adversos graves. ¿Qué propones?",
 "options": [
  "Mantener solo prednisolona",
  "Retirar todo y vigilar",
  "Repetir 12 semanas diarias",
  "Agregar un ahorrador"
 ],
 "correct": 3,
 "whyCorrect": "El ahorrador se recomienda en todos los niños dependientes, aunque no tengan toxicidad. En los recaedores frecuentes se indica cuando hay efectos adversos graves.",
 "pearl": "Las opciones son levamisol, ciclofosfamida, micofenolato, rituximab o un inhibidor de la calcineurina.",
 "trap": "Esperar la toxicidad para proponer el ahorrador.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, recomendación 1.3.3.1",
   "texto": "for all children with steroid-dependent nephrotic syndrome, we recommend that glucocorticoid-sparing agents be prescribed to prevent relapses"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: acumula toxicidad por corticoide.",
  "No: recaerá, porque es dependiente.",
  "No: repite la exposición sin prevenir recaídas.",
  "Correcta: se recomienda en toda dependencia."
 ]
},
{
 "id": "ped-c265",
 "tipo": "conducta",
 "topic": "Nefrología · Síndrome nefrótico: infección respiratoria",
 "difficulty": "avanzada",
 "src": "kdigo_nefroped25",
 "vignette": "Niño de 5 años, recaedor frecuente, en remisión y <span class='hy'>sin corticoides desde hace 3 meses</span>. Consulta por rinorrea y tos de un día. La tirilla de orina es negativa. ¿Qué haces con el corticoide?",
 "options": [
  "Prednisolona diaria por 5 a 7 días",
  "Prednisolona a dosis de recaída",
  "No darlo de rutina y vigilar la orina",
  "Prednisolona en días alternos por un mes"
 ],
 "correct": 2,
 "whyCorrect": "No se recomienda dar corticoide diario de rutina durante las infecciones respiratorias para prevenir recaídas. El ensayo con placebo no mostró beneficio.",
 "pearl": "Un curso corto se puede considerar en quien ya lo toma en días alternos y ha recaído repetidamente con infecciones.",
 "trap": "Aplicar la conducta anterior, que sí daba corticoide diario en cada infección.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, recomendación 1.3.2.1",
   "texto": "daily glucocorticoids not be routinely given during episodes of upper respiratory tract and other infections to reduce the risk of relapse"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: ya no se recomienda de rutina.",
  "No: no hay recaída.",
  "Correcta: basta con vigilar la proteinuria.",
  "No: lo expone sin beneficio demostrado."
 ]
},
{
 "id": "ped-c266",
 "tipo": "conducta",
 "topic": "Nefrología · Síndrome nefrótico: debut en la adolescencia",
 "difficulty": "dificil",
 "src": "kdigo_nefroped25",
 "vignette": "Adolescente de <span class='hy'>14 años</span> con primer episodio de síndrome nefrótico. Presión arterial, creatinina y complemento normales; no hay hematuria. ¿Qué haces en la evaluación inicial?",
 "options": [
  "Biopsia renal",
  "Ecografía Doppler renal",
  "Cistouretrografía miccional",
  "Gammagrafía renal con DMSA"
 ],
 "correct": 0,
 "whyCorrect": "Debutar a los 12 años o más es indicación de biopsia, aunque no haya otros datos atípicos. A esa edad la lesión mínima es menos probable.",
 "pearl": "Las otras indicaciones son la resistencia a corticoides y los signos de una causa secundaria.",
 "trap": "Aplicar al adolescente la conducta del preescolar.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, figura 5",
   "texto": "Children presenting with nephrotic syndrome ≥ 12 years of age"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: la edad la justifica.",
  "No: no define la lesión glomerular.",
  "No: estudia reflujo.",
  "No: estudia cicatrices renales."
 ]
},
{
 "id": "ped-c267",
 "tipo": "conducta",
 "topic": "Nefrología · Síndrome nefrótico: inicio en el lactante",
 "difficulty": "dificil",
 "src": "kdigo_nefroped25",
 "vignette": "Lactante de <span class='hy'>5 meses</span> con edema generalizado, albúmina 1,2 g/dL y proteinuria masiva. Las serologías de infección congénita son negativas. ¿Qué estudio es prioritario?",
 "options": [
  "Prueba con prednisolona",
  "Estudio genético",
  "Anticuerpos anti-PLA2R",
  "Antiestreptolisinas"
 ],
 "correct": 1,
 "whyCorrect": "Las formas congénitas y del lactante suelen tener causa genética y no responden a corticoides. Por eso se pide el estudio genético.",
 "pearl": "Todo menor de un año con síndrome nefrótico debe ir a nefrología pediátrica.",
 "trap": "Iniciar corticoide empírico como en el preescolar.",
 "cita": [
  {
   "donde": "Guía KDIGO de síndrome nefrótico en niños 2025, figura 5",
   "texto": "Congenital and infantile forms of nephrotic syndrome"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la causa genética no responde al corticoide.",
  "Correcta: define la causa y el manejo.",
  "No: orienta a nefropatía membranosa, rara a esta edad.",
  "No: orienta a una causa posestreptocócica."
 ]
},
{
 "id": "ped-c268",
 "tipo": "diagnostico",
 "topic": "Nefrología · Glomerulonefritis posestreptocócica: complemento",
 "difficulty": "residencia",
 "src": "wjn_apsgn22",
 "vignette": "Niño de 7 años con orina oscura, edema palpebral y presión de 135/90 mmHg. Tuvo impétigo hace 3 semanas. <span class='hy'>C3 bajo y C4 normal</span>. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Nefropatía por IgA",
  "Síndrome nefrótico de lesión mínima",
  "Síndrome de Alport",
  "Glomerulonefritis posestreptocócica"
 ],
 "correct": 3,
 "whyCorrect": "El síndrome nefrítico semanas después de una infección estreptocócica, con C3 bajo, es típico. El C3 cae por activación de la vía alterna.",
 "pearl": "El C3 bajo aparece en cerca del 90 % de los niños con esta enfermedad.",
 "trap": "Pensar en nefropatía por IgA por la hematuria, aunque el C3 sea bajo.",
 "cita": [
  {
   "donde": "Ong 2022, pronóstico",
   "texto": "Decreased serum in C3 levels are found in 90% of children with APSGN"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: cursa con complemento normal.",
  "No: no produce hematuria oscura ni hipertensión.",
  "No: cursa con complemento normal.",
  "Correcta: une la infección previa y el C3 bajo."
 ]
},
{
 "id": "ped-c269",
 "tipo": "conducta",
 "topic": "Nefrología · Glomerulonefritis posestreptocócica: edema e hipertensión",
 "difficulty": "dificil",
 "src": "wjn_apsgn22",
 "vignette": "Niña de 8 años con glomerulonefritis posestreptocócica, edema importante y presión de 140/95 mmHg. La <span class='hy'>filtración es de 25 mL/min/1,73 m²</span>. Además de restringir sodio y líquidos, ¿qué medicamento prefieres?",
 "options": [
  "Hidroclorotiazida",
  "Enalapril",
  "Furosemida",
  "Espironolactona"
 ],
 "correct": 2,
 "whyCorrect": "La hipertensión se debe a retención de sodio y agua. Con filtración menor de 30 y edema importante se prefiere un diurético de asa.",
 "pearl": "Si la presión no se controla, se agrega un calcioantagonista.",
 "trap": "Dar enalapril en la fase aguda: puede bajar más la filtración y elevar el potasio.",
 "cita": [
  {
   "donde": "Ong 2022, antihipertensivos",
   "texto": "loop diuretics may be considered in patients with renal impairment"
  },
  {
   "donde": "Ong 2022, antihipertensivos",
   "texto": "ACE inhibitors or angiotensin receptor blockers are usually avoided in the acute phase"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se prefiere con mejor función renal.",
  "No: arriesga hiperkalemia y menor filtración.",
  "Correcta: trata la hipervolemia con filtración baja.",
  "No: arriesga hiperkalemia."
 ]
},
{
 "id": "ped-c270",
 "tipo": "diagnostico",
 "topic": "Nefrología · Glomerulonefritis posestreptocócica: convulsión",
 "difficulty": "residencia",
 "src": "wjn_apsgn22",
 "vignette": "Niño de 9 años con glomerulonefritis posestreptocócica. Presenta cefalea, visión borrosa y una <span class='hy'>convulsión generalizada con presión de 170/115 mmHg</span>. Sodio 137 mEq/L y sin fiebre. ¿Cuál es la causa más probable?",
 "options": [
  "Encefalopatía hipertensiva",
  "Encefalopatía urémica",
  "Meningitis bacteriana",
  "Hiponatremia dilucional"
 ],
 "correct": 0,
 "whyCorrect": "La hipervolemia puede elevar la presión hasta causar encefalopatía. La cefalea, los síntomas visuales y la convulsión la sugieren.",
 "pearl": "Se trata como una emergencia hipertensiva.",
 "trap": "Atribuir la convulsión al sodio sin mirar la presión.",
 "cita": [
  {
   "donde": "Ong 2022, complicaciones",
   "texto": "Children with severe hypertension may present with abnormal neurological symptoms such as generalized seizures"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: hay presión muy alta y síntomas neurológicos.",
  "No: la presión explica mejor un inicio brusco.",
  "No: no hay fiebre ni signos meníngeos.",
  "No: el sodio es normal."
 ]
},
{
 "id": "ped-c271",
 "tipo": "conducta",
 "topic": "Nefrología · Glomerulonefritis posestreptocócica: complemento bajo persistente",
 "difficulty": "dificil",
 "src": "kdigo_glom21",
 "vignette": "Niña de 8 años con diagnóstico de glomerulonefritis posestreptocócica hace 4 meses. Persisten la hematuria y la proteinuria. El <span class='hy'>C3 sigue bajo</span>. ¿Qué haces?",
 "options": [
  "Repetir el curso de penicilina",
  "Dar prednisolona por 8 semanas",
  "Esperar hasta completar un año",
  "Hacer biopsia renal"
 ],
 "correct": 3,
 "whyCorrect": "El C3 suele normalizarse antes de 12 semanas. Si sigue bajo, la biopsia ayuda a descartar una glomerulopatía por C3.",
 "pearl": "Conviene programar el control del C3 desde el diagnóstico.",
 "trap": "Atribuir al estreptococo un complemento que no se recupera.",
 "cita": [
  {
   "donde": "Guía KDIGO de enfermedades glomerulares 2021, capítulo 7, figura 57",
   "texto": "Persistently low C3 beyond 12 weeks may be an indication for kidney biopsy to exclude C3GN"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el antibiótico no cambia el curso renal.",
  "No: falta aclarar el diagnóstico.",
  "No: retrasa el diagnóstico de otra glomerulopatía.",
  "Correcta: busca una glomerulopatía por C3."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c272",
 "tipo": "datos",
 "topic": "Nefrología · Glomerulonefritis posestreptocócica: para qué sirve el antibiótico",
 "difficulty": "residencia",
 "src": "kdigo_glom21",
 "vignette": "Niño de 6 años con glomerulonefritis posestreptocócica. El cultivo de garganta <span class='hy'>aún es positivo para Streptococcus pyogenes</span>. Le formulas penicilina. ¿Qué beneficio principal esperas?",
 "options": [
  "Acortar la hematuria",
  "Evitar la enfermedad renal crónica",
  "Reducir el contagio en la comunidad",
  "Normalizar antes el complemento"
 ],
 "correct": 2,
 "whyCorrect": "El antibiótico no cambia el curso de la glomerulonefritis ya instalada. Se da cuando el germen sigue presente, para que no se propague.",
 "pearl": "Si no hay infección activa, no hace falta profilaxis prolongada.",
 "trap": "Prometer a la familia que el antibiótico curará el riñón.",
 "cita": [
  {
   "donde": "Guía KDIGO de enfermedades glomerulares 2021, capítulo 7, figura 57",
   "texto": "This is primarily done to prevent the spread of infection within community sites"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no modifica el curso renal.",
  "No: no modifica el curso renal.",
  "Correcta: es el objetivo principal.",
  "No: el C3 se recupera con el tiempo."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c273",
 "tipo": "datos",
 "topic": "Nefrología · Glomerulonefritis posestreptocócica: pronóstico",
 "difficulty": "basica",
 "src": "wjn_apsgn22",
 "vignette": "Los padres de una niña de 7 años con glomerulonefritis posestreptocócica sin complicaciones preguntan por el futuro. ¿Qué proporción de los niños <span class='hy'>llega a falla renal terminal</span>?",
 "options": [
  "Menos del 1 %",
  "Cerca del 10 %",
  "Cerca del 25 %",
  "Cerca del 40 %"
 ],
 "correct": 0,
 "whyCorrect": "El pronóstico es favorable: menos del 1 % de los niños progresa a enfermedad renal terminal.",
 "pearl": "Puede quedar hematuria o proteinuria leve por meses, por lo que se hace seguimiento.",
 "trap": "Transmitir el pronóstico del adulto mayor, que es peor.",
 "cita": [
  {
   "donde": "Ong 2022, pronóstico",
   "texto": "APSGN generally has a favorable prognosis with less than 1% of children progressing to end-stage renal failure"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: la evolución suele ser buena.",
  "No: sobrestima el riesgo.",
  "No: sobrestima el riesgo.",
  "No: sobrestima el riesgo."
 ]
},
{
 "id": "ped-c274",
 "tipo": "diagnostico",
 "topic": "Otitis media · signo que define la forma aguda",
 "difficulty": "residencia",
 "src": "nejm_oma25",
 "vignette": "Niña de 14 meses con 4 días de rinorrea y un día de irritabilidad. Está afebril. El tímpano derecho está <span class='hy'>opaco y abombado</span>. ¿Cuál es el diagnóstico?",
 "options": [
  "Otitis media con efusión",
  "Otitis externa aguda",
  "Otitis media aguda",
  "Miringitis viral aislada"
 ],
 "correct": 2,
 "whyCorrect": "Hay líquido en el oído medio y abombamiento del tímpano. Con esos dos hallazgos se diagnostica otitis media aguda, aunque no haya fiebre.",
 "pearl": "La irritabilidad, la fiebre y halarse la oreja también aparecen en un resfriado sin otitis.",
 "trap": "Descartar la otitis aguda porque no hay fiebre.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, sección Diagnosis",
   "texto": "any bulging of the tympanic membrane is observed"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: en ese caso el tímpano no está abombado.",
  "No: afecta el conducto y no abomba el tímpano.",
  "Correcta: hay efusión con abombamiento.",
  "No: el virus solo explica cerca de 6 a 7 % de los casos."
 ]
},
{
 "id": "ped-c275",
 "tipo": "conducta",
 "topic": "Otitis media · líquido sin abombamiento",
 "difficulty": "residencia",
 "src": "nejm_oma25",
 "vignette": "Niño de 20 meses que tuvo un resfriado hace 2 semanas. Está activo y sin dolor. Ves un <span class='hy'>nivel hidroaéreo con tímpano en posición neutra</span>. ¿Qué haces?",
 "options": [
  "Observar y volver a controlar",
  "Amoxicilina por 10 días",
  "Loratadina por 2 semanas",
  "Tubos de timpanostomía"
 ],
 "correct": 0,
 "whyCorrect": "Es una otitis media con efusión. En la mayoría de los niños se resuelve sola en pocos meses.",
 "pearl": "Puede seguir a una otitis aguda o a un resfriado.",
 "trap": "Dar antibiótico por ver líquido detrás del tímpano.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, sección Diagnosis",
   "texto": "otitis media with effusion resolves without intervention within a few months"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: suele resolverse sin tratamiento.",
  "No: no hay abombamiento que indique infección aguda.",
  "No: los antihistamínicos pueden prolongar la efusión.",
  "No: es prematuro en un primer control."
 ]
},
{
 "id": "ped-c276",
 "tipo": "conducta",
 "topic": "Otitis media · primera línea",
 "difficulty": "residencia",
 "src": "nejm_oma25",
 "vignette": "Niño de 11 meses con otitis media aguda y dolor intenso. No es alérgico, <span class='hy'>no ha recibido antibióticos y no tiene conjuntivitis ni otorrea</span>. ¿Qué formulas?",
 "options": [
  "Amoxicilina, 40 a 45 mg/kg/día",
  "Cefalexina, 50 a 100 mg/kg/día",
  "Azitromicina, 10 mg/kg/día",
  "Amoxicilina, 80 a 90 mg/kg/día"
 ],
 "correct": 3,
 "whyCorrect": "La dosis alta supera la resistencia del neumococo, que se debe a cambios en las proteínas fijadoras de penicilina.",
 "pearl": "Se divide en dos tomas al día.",
 "trap": "Usar la dosis baja o una cefalosporina oral de entrada.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, sección Selection of First- and Second-Line Antimicrobial Therapy",
   "texto": "the use of high-dose amoxicillin (80 to 90 mg per kilogram of body weight per day, administered in two divided doses) as first-line therapy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no alcanza para el neumococo menos sensible.",
  "No: las cefalosporinas orales erradican menos ese neumococo.",
  "No: no es la primera línea sin alergia.",
  "Correcta: es la dosis de primera línea."
 ]
},
{
 "id": "ped-c277",
 "tipo": "conducta",
 "topic": "Otitis media · con conjuntivitis",
 "difficulty": "dificil",
 "src": "nejm_oma25",
 "vignette": "Niña de 16 meses con otitis media aguda del oído izquierdo y <span class='hy'>secreción purulenta en ambos ojos</span>. No es alérgica ni ha tomado antibióticos. ¿Qué formulas?",
 "options": [
  "Amoxicilina en dosis alta",
  "Amoxicilina con clavulanato",
  "Cefalexina oral",
  "Gotas óticas de ofloxacina"
 ],
 "correct": 1,
 "whyCorrect": "El síndrome de otitis con conjuntivitis hace pensar en Haemophilus influenzae. Cerca de la mitad de las cepas produce betalactamasa.",
 "pearl": "También se prefiere si hubo antibióticos en los últimos 30 días o ruptura espontánea del tímpano.",
 "trap": "Tratar los ojos aparte y dejar amoxicilina sola.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, Puntos clínicos clave",
   "texto": "have conjunctivitis–otitis syndrome, or have spontaneous rupture of the tympanic membrane"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: falla si el germen produce betalactamasa.",
  "Correcta: el clavulanato inhibe la betalactamasa.",
  "No: las cefalosporinas orales deben evitarse en general.",
  "No: la vía tópica no trata el oído medio con tímpano íntegro."
 ]
},
{
 "id": "ped-c278",
 "tipo": "datos",
 "topic": "Otitis media · duración en menores de 2 años",
 "difficulty": "dificil",
 "src": "nejm_oma25",
 "vignette": "Niño de 15 meses con otitis media aguda que inicia amoxicilina. ¿Por <span class='hy'>cuántos días</span> la formulas?",
 "options": [
  "3 días",
  "5 días",
  "10 días",
  "21 días"
 ],
 "correct": 2,
 "whyCorrect": "En menores de 24 meses la falla fue casi el doble con 5 días que con 10 días: 34 % frente a 16 %.",
 "pearl": "El curso corto tampoco redujo los efectos adversos de forma importante.",
 "trap": "Acortar el tratamiento pensando que así habrá menos diarrea.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, sección Additional Treatment Issues",
   "texto": "a 5-day course of antibiotic treatment does not appear to be effective"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es todavía más corto que el curso que falló.",
  "No: duplicó las fallas en esta edad.",
  "Correcta: tuvo menos fallas.",
  "No: es más largo que el curso estudiado."
 ]
},
{
 "id": "ped-c279",
 "tipo": "conducta",
 "topic": "Otitis media · cuadro leve",
 "difficulty": "dificil",
 "src": "nejm_oma25",
 "vignette": "Niño de 3 años con otitis media aguda. Tiene <span class='hy'>dolor leve que cede con acetaminofén</span>, duerme bien y sus padres pueden volver a control. ¿Qué opción es aceptable?",
 "options": [
  "Ceftriaxona intramuscular por 3 días",
  "Observar sin antibiótico inmediato",
  "Descongestionante oral por 5 días",
  "Timpanocentesis diagnóstica"
 ],
 "correct": 1,
 "whyCorrect": "Si el cuadro no es grave se puede observar. Los síntomas ceden pronto y las complicaciones supurativas son raras.",
 "pearl": "El antibiótico alivia más niños, pero causa diarrea en cerca de 1 de cada 8 con amoxicilina.",
 "trap": "Creer que toda otitis aguda exige antibiótico el mismo día.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, sección Management",
   "texto": "a reasonable strategy in nonsevere cases is expectant observation without immediate antibiotic treatment"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se usa en casos refractarios.",
  "Correcta: es una opción en cuadros leves.",
  "No: no es eficaz y causa efectos adversos.",
  "No: se reserva para fallas repetidas."
 ]
},
{
 "id": "ped-c280",
 "tipo": "conducta",
 "topic": "Otitis media · otorrea con tubo",
 "difficulty": "dificil",
 "src": "nejm_oma25",
 "vignette": "Niña de 2 años con <span class='hy'>tubos de timpanostomía</span>. Hace un día le sale líquido purulento por el oído derecho. No tiene fiebre y se ve bien. ¿Qué indicas?",
 "options": [
  "Amoxicilina en dosis alta",
  "Ceftriaxona intramuscular",
  "Retirar el tubo",
  "Antibiótico tópico"
 ],
 "correct": 3,
 "whyCorrect": "En la otorrea con tubo se prefiere el tratamiento tópico. El tubo permite que las gotas lleguen al oído medio.",
 "pearl": "Si el tímpano se rompió solo y no hay tubo, se prefiere el antibiótico sistémico.",
 "trap": "Formular antibiótico oral como si el tímpano estuviera cerrado.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, sección Additional Treatment Issues",
   "texto": "Topical therapy is preferred for otorrhea in children with tympanostomy tubes"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la vía oral no es la preferida con tubo.",
  "No: se usa en otitis refractaria.",
  "No: el tubo ayuda a drenar y a tratar.",
  "Correcta: llega directo al sitio de la infección."
 ]
},
{
 "id": "ped-c281",
 "tipo": "conducta",
 "topic": "Otitis media · falla de varios antibióticos",
 "difficulty": "avanzada",
 "src": "nejm_oma25",
 "vignette": "Niño de 18 meses con otitis media aguda que sigue con <span class='hy'>dolor y tímpano abombado después de tres antibióticos orales</span> bien tomados. No hay signos de mastoiditis. ¿Qué procedimiento está indicado?",
 "options": [
  "Timpanocentesis",
  "Adenoidectomía",
  "Mastoidectomía",
  "Resonancia de oído"
 ],
 "correct": 0,
 "whyCorrect": "La timpanocentesis alivia la presión e identifica el germen. Está indicada cuando fallan varios ciclos de antibiótico.",
 "pearl": "También se puede tratar con ceftriaxona intramuscular por 3 días.",
 "trap": "Seguir rotando antibióticos orales sin buscar el germen.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, Puntos clínicos clave",
   "texto": "Tympanocentesis is indicated in children with acute otitis media who have had treatment failure with multiple rounds of antibiotic therapy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: drena y permite el cultivo.",
  "No: no resuelve la infección actual.",
  "No: no hay mastoiditis.",
  "No: no identifica el germen."
 ]
},
{
 "id": "ped-c282",
 "tipo": "datos",
 "topic": "Otitis media · definición de recurrente",
 "difficulty": "residencia",
 "src": "nejm_oma25",
 "vignette": "Lactante con varios episodios de otitis media aguda bien documentados. ¿Desde <span class='hy'>cuántos episodios en 6 meses</span> se considera recurrente?",
 "options": [
  "2",
  "3",
  "5",
  "6"
 ],
 "correct": 1,
 "whyCorrect": "Se define como 3 o más episodios en 6 meses, o 4 o más en 12 meses.",
 "pearl": "En un ensayo grande, los tubos no redujeron los episodios a 2 años frente al tratamiento de cada episodio.",
 "trap": "Contar como nuevos episodios los controles de una misma otitis.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, sección Recurrent Acute Otitis Media",
   "texto": "three or more episodes occurring within 6 months or as four or more episodes occurring within 12 months"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: todavía no cumple.",
  "Correcta: es el umbral en 6 meses.",
  "No: supera el umbral.",
  "No: supera el umbral."
 ]
},
{
 "id": "ped-c283",
 "tipo": "diagnostico",
 "topic": "Otitis media · complicación más común",
 "difficulty": "residencia",
 "src": "nejm_oma25",
 "vignette": "Niño de 2 años con otitis media aguda hace 6 días. Ahora tiene fiebre, <span class='hy'>edema y dolor detrás de la oreja, con el pabellón desplazado</span> hacia adelante. ¿Qué complicación tiene?",
 "options": [
  "Laberintitis",
  "Otitis media crónica supurativa",
  "Mastoiditis aguda",
  "Parálisis facial"
 ],
 "correct": 2,
 "whyCorrect": "La infección pasó del oído medio a las celdas mastoideas. Es la complicación supurativa más frecuente.",
 "pearl": "Ocurre en cerca de 2 de cada 10 000 niños tratados y 4 de cada 10 000 sin antibiótico.",
 "trap": "Atribuir el edema a un ganglio y seguir igual.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, sección Complications and Sequelae",
   "texto": "Acute mastoiditis, the most common suppurative complication of acute otitis media"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: daría vértigo e hipoacusia.",
  "No: es otorrea crónica sin dolor.",
  "Correcta: explica los signos retroauriculares.",
  "No: se vería debilidad de la cara."
 ]
},
{
 "id": "ped-c284",
 "tipo": "conducta",
 "topic": "Otitis media · fármacos sin beneficio",
 "difficulty": "residencia",
 "src": "nejm_oma25",
 "vignette": "La madre de un niño de 13 meses con otitis media aguda pide <span class='hy'>algo más, aparte del antibiótico</span>. El niño llora por dolor. ¿Qué agregas?",
 "options": [
  "Acetaminofén",
  "Loratadina",
  "Pseudoefedrina",
  "Prednisolona"
 ],
 "correct": 0,
 "whyCorrect": "El analgésico oral es parte importante del tratamiento. Los antihistamínicos y descongestionantes no son eficaces en la otitis aguda.",
 "pearl": "El antibiótico no cambia los síntomas en las primeras 24 horas.",
 "trap": "Agregar un antigripal que da sueño y prolonga la efusión.",
 "cita": [
  {
   "donde": "NEJM 2025, Otitis Media in Young Children, sección Additional Treatment Issues",
   "texto": "Antihistamines and decongestants are not effective in the treatment of acute otitis media"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: alivia el dolor desde el inicio.",
  "No: no es eficaz y puede prolongar la efusión.",
  "No: no es eficaz y tiene efectos adversos.",
  "No: no figura en el tratamiento de esta fuente."
 ]
},
{
 "id": "ped-c285",
 "tipo": "diagnostico",
 "topic": "Reumatología · Artritis idiopática juvenil: forma más común",
 "difficulty": "residencia",
 "src": "nejm_aij25",
 "vignette": "Niña de 3 años con <span class='hy'>rodilla derecha hinchada desde hace 8 semanas</span>. Cojea en la mañana y mejora durante el día. No tiene fiebre y el estado general es bueno. Anticuerpos antinucleares positivos. ¿Qué diagnóstico es más probable?",
 "options": [
  "Artritis séptica de la rodilla derecha",
  "Fiebre reumática aguda con monoartritis",
  "Artritis idiopática juvenil oligoarticular",
  "Sinovitis transitoria después de una virosis"
 ],
 "correct": 2,
 "whyCorrect": "Es la forma más común. Afecta 4 articulaciones o menos en los primeros 6 meses, sobre todo en niñas de 1 a 5 años y en la rodilla.",
 "pearl": "No hay una prueba que la confirme. Hay que descartar infección y cáncer.",
 "trap": "Tomar los anticuerpos antinucleares positivos como diagnóstico de lupus.",
 "cita": [
  {
   "donde": "NEJM 2025, artritis idiopática juvenil, Forma oligoarticular",
   "texto": "four or fewer joints in the first 6 months of dis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es aguda, con fiebre y dolor intenso.",
  "No: es migratoria, dura poco y es rara a esta edad.",
  "Correcta: la edad, la rodilla y la duración la apoyan.",
  "No: dura menos de 2 semanas y afecta la cadera."
 ]
},
{
 "id": "ped-c286",
 "tipo": "conducta",
 "topic": "Reumatología · Artritis idiopática juvenil: complicación silenciosa",
 "difficulty": "dificil",
 "src": "nejm_aij25",
 "vignette": "Niña de 4 años con artritis idiopática juvenil oligoarticular y anticuerpos antinucleares positivos. <span class='hy'>No tiene síntomas oculares</span>. ¿Qué seguimiento requiere?",
 "options": [
  "Oftalmología cada 3 a 6 meses",
  "Oftalmología solo si hay ojo rojo o dolor",
  "Ecocardiograma cada 6 meses",
  "Tamizaje auditivo anual"
 ],
 "correct": 0,
 "whyCorrect": "La uveítis anterior crónica suele empezar sin síntomas y puede causar ceguera. Requiere examen oftalmológico periódico durante varios años.",
 "pearl": "El mayor riesgo está en niñas menores de 6 años con anticuerpos antinucleares positivos.",
 "trap": "Esperar a que aparezca ojo rojo para remitir.",
 "cita": [
  {
   "donde": "NEJM 2025, artritis idiopática juvenil, Uveítis",
   "texto": "proactive ophthalmo- logic screening every 3 to 6 months is recom- mended"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: detecta la uveítis antes del daño.",
  "No: la forma crónica casi no da síntomas al inicio.",
  "No: no es la complicación típica.",
  "No: no es la complicación típica."
 ]
},
{
 "id": "ped-c287",
 "tipo": "conducta",
 "topic": "Reumatología · Artritis idiopática juvenil: tratamiento de una rodilla",
 "difficulty": "dificil",
 "src": "nejm_aij25",
 "vignette": "Niño de 5 años con artritis idiopática juvenil que afecta <span class='hy'>solo la rodilla izquierda</span>. No tiene uveítis. Sigue con derrame pese a 6 semanas de naproxeno. ¿Qué tratamiento prefieres?",
 "options": [
  "Prednisona oral por 3 meses",
  "Adalimumab subcutáneo",
  "Triamcinolona intraarticular",
  "Sinovectomía por artroscopia"
 ],
 "correct": 2,
 "whyCorrect": "En la forma oligoarticular, el corticoide dentro de la articulación es la primera línea. Controla la inflamación y previene el daño.",
 "pearl": "Si falla o hay uveítis, se usa metotrexato, con o sin un biológico.",
 "trap": "Dar corticoide oral prolongado, que afecta el crecimiento.",
 "cita": [
  {
   "donde": "NEJM 2025, artritis idiopática juvenil, Forma oligoarticular",
   "texto": "First-line treatment of oligoarticular JIA usu"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: causa daño en el crecimiento y el hueso.",
  "No: se reserva para la falla de otros tratamientos.",
  "Correcta: es la primera línea con pocas articulaciones.",
  "No: no es un tratamiento inicial."
 ]
},
{
 "id": "ped-c288",
 "tipo": "diagnostico",
 "topic": "Reumatología · Artritis idiopática juvenil: fiebre y exantema",
 "difficulty": "dificil",
 "src": "nejm_aij25",
 "vignette": "Niño de 4 años con 3 semanas de <span class='hy'>un pico diario de fiebre y manchas asalmonadas que aparecen con ella</span>. Tiene ganglios, bazo grande, leucocitosis y proteína C reactiva muy alta. Aún no hay artritis. Hemocultivos y médula ósea normales. ¿Qué diagnóstico es más probable?",
 "options": [
  "Enfermedad de Kawasaki",
  "Mononucleosis infecciosa",
  "Lupus eritematoso sistémico pediátrico",
  "Artritis idiopática juvenil sistémica"
 ],
 "correct": 3,
 "whyCorrect": "La fiebre diaria con exantema fugaz, los ganglios y el bazo grande la orientan. La artritis puede faltar al inicio.",
 "pearl": "Antes de tratar hay que descartar infección y cáncer.",
 "trap": "Descartarla porque el niño todavía no tiene artritis.",
 "cita": [
  {
   "donde": "NEJM 2025, artritis idiopática juvenil, Forma sistémica",
   "texto": "Arthritis may not be present initially"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la fiebre es continua, con conjuntivitis y cambios en boca.",
  "No: no causa exantema fugaz con cada pico de fiebre.",
  "No: es raro a esta edad y suele bajar los leucocitos.",
  "Correcta: el patrón de fiebre y exantema es típico."
 ]
},
{
 "id": "ped-c289",
 "tipo": "diagnostico",
 "topic": "Reumatología · Artritis idiopática juvenil: deterioro brusco",
 "difficulty": "avanzada",
 "src": "nejm_aij25",
 "vignette": "Niña de 7 años con artritis idiopática juvenil sistémica. Ingresa con fiebre continua, sangrado de encías y somnolencia. <span class='hy'>Ferritina de 18.000 ng/ml, plaquetas que bajaron a 70.000/μl</span> y transaminasas altas. ¿Qué complicación sospechas?",
 "options": [
  "Síndrome de activación macrofágica",
  "Brote habitual de la enfermedad",
  "Púrpura trombocitopénica inmune",
  "Hepatitis por antiinflamatorios"
 ],
 "correct": 0,
 "whyCorrect": "Fiebre, coagulopatía, citopenias, ferritina muy alta, daño hepático y compromiso neurológico definen esta complicación, que puede causar la muerte.",
 "pearl": "En un brote habitual las plaquetas suben. Que bajen es una alarma.",
 "trap": "Atribuir el cuadro a un brote y solo aumentar el antiinflamatorio.",
 "cita": [
  {
   "donde": "NEJM 2025, artritis idiopática juvenil, Síndrome de activación macrofágica",
   "texto": "cytopenias, hyperferritinemia, liver inju- ry, and central nervous system dysfunction"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: reúne los rasgos principales.",
  "No: un brote cursa con plaquetas altas.",
  "No: no explica la ferritina ni el daño hepático.",
  "No: no explica la ferritina ni las plaquetas bajas."
 ]
},
{
 "id": "ped-c290",
 "tipo": "diagnostico",
 "topic": "Reumatología · Artritis idiopática juvenil: dolor en los talones",
 "difficulty": "avanzada",
 "src": "nejm_aij25",
 "vignette": "Niño de 12 años con <span class='hy'>dolor en los talones y rodillas desde hace 4 meses</span>, peor al levantarse. Hay dolor al presionar la inserción del tendón de Aquiles y derrame en la rodilla. HLA-B27 positivo. ¿Qué forma de artritis idiopática juvenil tiene?",
 "options": [
  "Oligoarticular persistente",
  "Relacionada con entesitis",
  "Poliarticular con factor reumatoide",
  "Sistémica"
 ],
 "correct": 1,
 "whyCorrect": "La inflamación donde el tendón se une al hueso define esta forma. Es más común en niños varones y se asocia a HLA-B27.",
 "pearl": "Entre 40 y 60% desarrolla compromiso de la columna o las sacroilíacas, casi siempre en la adolescencia.",
 "trap": "Atribuir el dolor de talones a la actividad física.",
 "cita": [
  {
   "donde": "NEJM 2025, artritis idiopática juvenil, Artritis relacionada con entesitis",
   "texto": "The presence of enthesitis (inflammation at the entheses, where tendons and ligaments attach to bone) defines enthesitis-related arthritis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: predomina en niñas pequeñas y no afecta tendones.",
  "Correcta: hay entesitis, artritis y HLA-B27.",
  "No: afecta muchas articulaciones, sobre todo en niñas.",
  "No: cursa con fiebre diaria y exantema."
 ]
},
{
 "id": "ped-c291",
 "tipo": "conducta",
 "topic": "Vía Aérea · Laringotraqueítis: crup leve",
 "difficulty": "residencia",
 "src": "afp_crup26",
 "vignette": "Preescolar con laringotraqueítis que juega y toma líquidos; <span class='hy'>solo ladra al toser</span>, sin ruidos en calma ni tirajes. ¿Cuál es el manejo?",
 "options": [
  "Solo vaporizaciones en casa",
  "Adrenalina nebulizada y alta inmediata",
  "Dexametasona oral en dosis única",
  "Amoxicilina por siete días"
 ],
 "correct": 2,
 "whyCorrect": "Los corticoides son la primera línea y se deben dar sin importar la gravedad. En el crup leve una dosis de dexametasona reduce las reconsultas.",
 "pearl": "El aire humidificado no mostró beneficio ni daño.",
 "trap": "Reservar el corticoide para los casos graves.",
 "cita": [
  {
   "donde": "Revisión rápida de evidencia sobre crup (AFP, 2026), Corticoide",
   "texto": "Corticosteroids are first-line treatment for croup and should be administered regardless of severity"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la humedad no mostró beneficio.",
  "No: es para crup moderado o grave.",
  "Correcta: reduce el regreso a consulta.",
  "No: la causa es viral."
 ]
},
{
 "id": "ped-c292",
 "tipo": "datos",
 "topic": "Vía Aérea · Laringotraqueítis: dosis de dexametasona",
 "difficulty": "dificil",
 "src": "afp_crup26",
 "vignette": "Niño de 3 años y 24 kg con crup. ¿Cuál es la <span class='hy'>dosis oral estándar de dexametasona</span>?",
 "options": [
  "0,3 mg/kg, con máximo de 6 mg",
  "0,6 mg/kg, con máximo de 12 mg",
  "1 mg/kg, con máximo de 40 mg",
  "2 mg/kg, con máximo de 60 mg"
 ],
 "correct": 1,
 "whyCorrect": "La dosis más estudiada es 0,6 mg/kg oral, máximo 12 mg, en una sola toma; 0,15 mg/kg puede ser una alternativa.",
 "pearl": "La prednisolona 1 mg/kg es otra opción.",
 "trap": "Repetir la dosis como en otras enfermedades.",
 "cita": [
  {
   "donde": "Revisión rápida de evidencia sobre crup (AFP, 2026), Dosis",
   "texto": "0.6-mg/kg (maximum 12 mg) oral dose of dexameth"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: queda por debajo del estándar.",
  "Correcta: es una dosis única.",
  "No: supera la dosis y el tope.",
  "No: es una dosis excesiva."
 ]
},
{
 "id": "ped-c293",
 "tipo": "conducta",
 "topic": "Vía Aérea · Laringotraqueítis: observación tras la adrenalina",
 "difficulty": "dificil",
 "src": "afp_crup26",
 "vignette": "Lactante con crup grave que <span class='hy'>mejora a los 20 minutos</span> de adrenalina nebulizada y dexametasona. La familia pide el alta ya. ¿Qué respondes?",
 "options": [
  "Alta inmediata con control en 48 horas",
  "Alta con adrenalina para la casa",
  "Hospitalizar en observación durante 72 horas",
  "Observar 2 a 4 horas antes del alta"
 ],
 "correct": 3,
 "whyCorrect": "La adrenalina tiene vida media corta y los síntomas pueden reaparecer: se observa de 2 a 4 horas tras administrarla.",
 "pearl": "La mejoría se espera dentro de los 30 minutos.",
 "trap": "Confundir la mejoría inicial con resolución.",
 "cita": [
  {
   "donde": "Revisión rápida de evidencia sobre crup (AFP, 2026), Observación",
   "texto": "Children should be monitored for 2 to 4 hours after treatment with nebulized epinephrine"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el efecto puede desaparecer antes.",
  "No: no es un manejo domiciliario.",
  "No: no es necesario para todos.",
  "Correcta: cubre el riesgo de recaída."
 ]
},
{
 "id": "ped-c294",
 "tipo": "conducta",
 "topic": "Vía Aérea · Laringotraqueítis: radiografía de cuello",
 "difficulty": "residencia",
 "src": "afp_crup26",
 "vignette": "Niño de 18 meses con cuadro típico de crup moderado. El interno solicita <span class='hy'>radiografía de cuello para ver el signo de la aguja</span>. ¿Qué respondes?",
 "options": [
  "Es obligatoria para confirmar el diagnóstico",
  "Debe reemplazarse por tomografía",
  "No se necesita en el cuadro típico",
  "Define la dosis del corticoide"
 ],
 "correct": 2,
 "whyCorrect": "El diagnóstico es clínico. El signo aparece solo en cerca de la mitad y no se correlaciona con la gravedad; manipular el cuello puede comprometer la vía aérea.",
 "pearl": "La imagen se considera si el cuadro es atípico o no responde.",
 "trap": "Retrasar el tratamiento para obtener una imagen.",
 "cita": [
  {
   "donde": "Revisión rápida de evidencia sobre crup (AFP, 2026), Imagen",
   "texto": "Radiography or laboratory testing is typically not required for diagnosis of croup unless the presentation is atypical"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: el diagnóstico es clínico.",
  "No: la tomografía no es de rutina.",
  "Correcta: no cambia la conducta.",
  "No: la dosis depende del peso."
 ]
},
{
 "id": "ped-c295",
 "tipo": "diagnostico",
 "topic": "Vía Aérea · Laringotraqueítis: diferencial con epiglotitis",
 "difficulty": "avanzada",
 "src": "afp_crup26",
 "vignette": "Niño de 4 años sin vacunas, con estridor y fiebre. ¿Qué hallazgo orienta más a <span class='hy'>epiglotitis que a crup</span>?",
 "options": [
  "Tos perruna",
  "Disfonía",
  "Rinorrea previa",
  "Sialorrea"
 ],
 "correct": 3,
 "whyCorrect": "La sialorrea sugiere epiglotitis y la tos sugiere crup en el niño con obstrucción alta. La epiglotitis debe pensarse en quien tiene esquema incompleto.",
 "pearl": "El niño con epiglotitis suele adoptar posición en trípode.",
 "trap": "Tomar la disfonía como dato que discrimina.",
 "cita": [
  {
   "donde": "Revisión rápida de evidencia sobre crup (AFP, 2026), Diferencial",
   "texto": "drooling suggests epiglottitis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: orienta a crup.",
  "No: es propia del crup.",
  "No: es pródromo viral.",
  "Correcta: apunta a epiglotitis."
 ]
},
{
 "id": "ped-c296",
 "tipo": "diagnostico",
 "topic": "Vía Aérea · Laringotraqueítis: falta de respuesta",
 "difficulty": "avanzada",
 "src": "afp_crup26",
 "vignette": "Niño de 5 años tratado como crup, con <span class='hy'>aspecto tóxico y sin respuesta a adrenalina ni corticoide</span>. ¿Cuál es el diagnóstico a considerar?",
 "options": [
  "Traqueítis bacteriana",
  "Crup espasmódico recurrente",
  "Bronquiolitis viral",
  "Rinofaringitis aguda"
 ],
 "correct": 0,
 "whyCorrect": "La traqueítis bacteriana es una infección secundaria más grave que no responde al tratamiento empírico del crup.",
 "pearl": "También se deben considerar absceso retrofaríngeo y cuerpo extraño.",
 "trap": "Repetir nebulizaciones sin replantear el diagnóstico.",
 "cita": [
  {
   "donde": "Revisión rápida de evidencia sobre crup (AFP, 2026), Traqueítis",
   "texto": "Bacterial tracheitis is a secondary, more severe bacterial infection that does not respond to empiric therapy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: explica la toxicidad y la refractariedad.",
  "No: suele ser leve y afebril.",
  "No: afecta la vía aérea baja.",
  "No: no produce obstrucción grave."
 ]
},
{
 "id": "ped-c297",
 "tipo": "conducta",
 "topic": "Vía Aérea · Laringotraqueítis: crup recurrente",
 "difficulty": "dificil",
 "src": "afp_crup26",
 "vignette": "Lactante de 2 años con <span class='hy'>tres episodios de crup en un año</span>. Está asintomático en la consulta. ¿Qué corresponde?",
 "options": [
  "Buscar anomalía anatómica o enfermedad de base",
  "Solo tranquilizar a la familia",
  "Dexametasona profiláctica cada mes durante el año",
  "Antibiótico profiláctico en invierno"
 ],
 "correct": 0,
 "whyCorrect": "Dos o más episodios al año obligan a evaluar anomalías anatómicas o condiciones asociadas, como reflujo o atopia.",
 "pearl": "En menores de 3 años con alta sospecha de anomalía se indica endoscopia.",
 "trap": "Tratar cada episodio sin buscar la causa.",
 "cita": [
  {
   "donde": "Revisión rápida de evidencia sobre crup (AFP, 2026), Recurrencia",
   "texto": "should prompt evaluation for an underlying anatomic abnormality or medical condition"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es lo recomendado.",
  "No: la recurrencia requiere estudio.",
  "No: no hay indicación de corticoide crónico.",
  "No: la causa habitual no es bacteriana."
 ]
},
{
 "id": "ped-c298",
 "tipo": "datos",
 "topic": "Neonatología · Ictericia neonatal: prueba que guía el tratamiento",
 "difficulty": "residencia",
 "src": "aap_bili",
 "vignette": "Neonato de 3 días con bilirrubina transcutánea alta. Antes de decidir fototerapia o escalar el cuidado, ¿qué medida es la <span class='hy'>definitiva</span>?",
 "options": [
  "Bilirrubina transcutánea repetida",
  "Bilirrubina total sérica",
  "Escala visual de Kramer",
  "Bilirrubina directa aislada"
 ],
 "correct": 1,
 "whyCorrect": "La bilirrubina total sérica es la prueba definitiva para guiar la fototerapia y el escalamiento, incluida la exanguinotransfusión.",
 "pearl": "La transcutánea sirve para tamizar.",
 "trap": "Iniciar o escalar tratamiento solo con la medición transcutánea.",
 "cita": [
  {
   "donde": "Guía AAP de hiperbilirrubinemia en recién nacidos de 35 semanas o más, Prueba definitiva",
   "texto": "Use TSB as the definitive test to guide phototherapy"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es de tamizaje.",
  "Correcta: guía las decisiones.",
  "No: es imprecisa.",
  "No: no define los umbrales."
 ]
},
{
 "id": "ped-c299",
 "tipo": "diagnostico",
 "topic": "Neonatología · Ictericia neonatal: factor de neurotoxicidad",
 "difficulty": "dificil",
 "src": "aap_bili",
 "vignette": "Cuatro recién nacidos con la misma cifra de bilirrubina. ¿Cuál tiene un <span class='hy'>factor de riesgo de neurotoxicidad</span> que baja el umbral de tratamiento?",
 "options": [
  "Varón con peso de 3.800 g",
  "Con albúmina de 2,7 g/dL",
  "Alimentado con fórmula",
  "Nacido por cesárea a las 39 semanas"
 ],
 "correct": 1,
 "whyCorrect": "Son factores de neurotoxicidad: edad gestacional menor de 38 semanas, albúmina menor de 3,0 g/dL, hemólisis (incluido el déficit de G6PD), sepsis e inestabilidad clínica en las 24 horas previas.",
 "pearl": "Estos factores bajan tanto el umbral de fototerapia como el de escalamiento.",
 "trap": "Confundir factores para desarrollar ictericia con factores de daño neurológico.",
 "cita": [
  {
   "donde": "Guía AAP de hiperbilirrubinemia en recién nacidos de 35 semanas o más, Factores",
   "texto": "Albumin <3.0 g/dL Isoimmune hemolytic disease"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no es un factor de neurotoxicidad.",
  "Correcta: la albúmina baja deja más bilirrubina libre.",
  "No: no modifica el umbral.",
  "No: no aumenta el riesgo neurológico."
 ]
},
{
 "id": "ped-c300",
 "tipo": "conducta",
 "topic": "Neonatología · Ictericia neonatal: suplemento con agua",
 "difficulty": "residencia",
 "src": "aap_bili",
 "vignette": "Madre de un neonato ictérico que toma pecho pregunta si debe darle <span class='hy'>agua o dextrosa</span> para bajar la bilirrubina. ¿Qué respondes?",
 "options": [
  "Sí, después de cada toma",
  "Solo agua, sin dextrosa",
  "Sí, mientras dure la fototerapia",
  "No se deben ofrecer"
 ],
 "correct": 3,
 "whyCorrect": "No se deben dar agua ni agua con dextrosa para prevenir o disminuir la hiperbilirrubinemia.",
 "pearl": "Si hace falta suplemento, se decide entre leche donada o fórmula junto con los padres.",
 "trap": "Creer que hidratar con agua ayuda a eliminar la bilirrubina.",
 "cita": [
  {
   "donde": "Guía AAP de hiperbilirrubinemia en recién nacidos de 35 semanas o más, Suplementos",
   "texto": "Oral supplementation with water or dextrose water should not be provided"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no reduce la bilirrubina.",
  "No: tampoco el agua sola.",
  "No: no está indicado.",
  "Correcta: desplaza la lactancia sin beneficio."
 ]
},
{
 "id": "ped-c301",
 "tipo": "diagnostico",
 "topic": "Neonatología · Ictericia neonatal: ictericia por aporte insuficiente",
 "difficulty": "dificil",
 "src": "aap_bili",
 "vignette": "Neonato de 4 días alimentado al pecho solo 5 veces al día, con <span class='hy'>pérdida de peso excesiva</span> e ictericia. ¿Cuál es la interpretación más probable?",
 "options": [
  "Ictericia por aporte insuficiente",
  "Ictericia por leche materna tardía",
  "Atresia de vías biliares",
  "Síndrome de Gilbert"
 ],
 "correct": 0,
 "whyCorrect": "El aporte insuficiente causa la llamada ictericia de la lactancia, que suele tener su pico entre los días 3 y 5 con pérdida de peso excesiva.",
 "pearl": "Amamantar menos de 8 veces al día se asocia con cifras más altas.",
 "trap": "Suspender la lactancia en lugar de optimizarla.",
 "cita": [
  {
   "donde": "Guía AAP de hiperbilirrubinemia en recién nacidos de 35 semanas o más, Lactancia",
   "texto": "which typically peaks on days 3 to 5 after birth"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: coinciden el momento y el peso.",
  "No: aparece más tarde y con buen peso.",
  "No: cursa con bilirrubina directa.",
  "No: no explica la pérdida de peso."
 ]
},
{
 "id": "ped-c302",
 "tipo": "conducta",
 "topic": "Neonatología · Ictericia neonatal: déficit de G6PD con resultado normal",
 "difficulty": "avanzada",
 "src": "aap_bili",
 "vignette": "Neonato con hemólisis e ictericia grave; se sospecha mucho un <span class='hy'>déficit de G6PD</span>, pero la actividad medida durante la crisis es normal. ¿Qué haces?",
 "options": [
  "Descartar ya el diagnóstico",
  "Repetirla al menos 3 meses después",
  "Repetirla en las próximas 24 horas",
  "Pedirla solo si vuelve a subir"
 ],
 "correct": 1,
 "whyCorrect": "Durante la hemólisis o tras una exanguinotransfusión el resultado puede ser falsamente normal; se repite al menos 3 meses después.",
 "pearl": "El déficit de G6PD es una causa importante de hiperbilirrubinemia peligrosa y kernícterus.",
 "trap": "Descartar la enfermedad con una medición hecha en plena crisis.",
 "cita": [
  {
   "donde": "Guía AAP de hiperbilirrubinemia en recién nacidos de 35 semanas o más, G6PD",
   "texto": "the G6PD activity should be measured at least 3 months later"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: puede ser un falso negativo.",
  "Correcta: evita el falso normal.",
  "No: persiste la interferencia.",
  "No: el diagnóstico quedaría pendiente."
 ]
},
{
 "id": "ped-c303",
 "tipo": "conducta",
 "topic": "Neonatología · Ictericia neonatal: fototerapia solar",
 "difficulty": "residencia",
 "src": "aap_bili",
 "vignette": "Padres de un neonato con ictericia preguntan si <span class='hy'>ponerlo al sol</span> reemplaza la fototerapia. ¿Qué les explicas?",
 "options": [
  "Sí, 10 minutos cada mañana",
  "Sí, detrás de una ventana",
  "No se recomienda como tratamiento",
  "Sí, si no hay factores de riesgo"
 ],
 "correct": 2,
 "whyCorrect": "Aunque el sol baja la bilirrubina, no es posible usarlo de forma segura y confiable, por lo que no se recomienda.",
 "pearl": "Existe riesgo de quemadura y de exposición insegura.",
 "trap": "Aconsejar baños de sol caseros.",
 "cita": [
  {
   "donde": "Guía AAP de hiperbilirrubinemia en recién nacidos de 35 semanas o más, Luz solar",
   "texto": "preclude the use of sunlight as a reliable therapeutic tool"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no hay dosis segura.",
  "No: tampoco es confiable.",
  "Correcta: no sustituye la fototerapia.",
  "No: el riesgo no depende de eso."
 ]
},
{
 "id": "ped-c304",
 "tipo": "conducta",
 "topic": "Neonatología · Ictericia neonatal: estudio del que requiere fototerapia",
 "difficulty": "dificil",
 "src": "aap_bili",
 "vignette": "Neonato que inicia fototerapia. Además de la bilirrubina, ¿qué examen se pide para <span class='hy'>tener una línea de base</span>?",
 "options": [
  "Hemoglobina o cuadro hemático",
  "Transaminasas y fosfatasa alcalina",
  "Hemocultivo de rutina",
  "Resonancia cerebral"
 ],
 "correct": 0,
 "whyCorrect": "En quien requiere fototerapia se mide hemoglobina, hematocrito o cuadro hemático para buscar anemia y tener referencia.",
 "pearl": "La causa se estudia con Coombs directo si la madre es del grupo O, Rh negativo o tiene tamizaje de anticuerpos positivo.",
 "trap": "Iniciar la luz sin preguntarse por qué subió la bilirrubina.",
 "cita": [
  {
   "donde": "Guía AAP de hiperbilirrubinemia en recién nacidos de 35 semanas o más, Laboratorio",
   "texto": "For infants requiring phototherapy, measure the hemoglobin concentration"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: detecta hemólisis y anemia.",
  "No: no es de rutina.",
  "No: solo si hay sospecha de sepsis.",
  "No: no está indicada."
 ]
},
{
 "id": "ped-c305",
 "tipo": "datos",
 "topic": "Neonatología · Ictericia neonatal: suspensión de la fototerapia",
 "difficulty": "avanzada",
 "src": "aap_bili",
 "vignette": "Neonato que inició fototerapia cuando su umbral era de 17 mg/dL. ¿Desde qué descenso es una opción <span class='hy'>suspenderla</span>?",
 "options": [
  "Al bajar 0,5 mg/dL del umbral inicial",
  "Al menos 2 mg/dL bajo ese umbral",
  "Al llegar a 5 mg/dL",
  "Al completar 72 horas de luz"
 ],
 "correct": 1,
 "whyCorrect": "Se puede suspender cuando la bilirrubina baja al menos 2 mg/dL por debajo del umbral por hora de vida con que se inició.",
 "pearl": "Con riesgo de rebote (menor de 38 semanas, inicio antes de 48 horas, hemólisis) puede prolongarse.",
 "trap": "Esperar la normalización completa.",
 "cita": [
  {
   "donde": "Guía AAP de hiperbilirrubinemia en recién nacidos de 35 semanas o más, Suspensión",
   "texto": "Discontinuing phototherapy is an option when the TSB has decreased by at least 2 mg/dL"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: margen insuficiente.",
  "Correcta: es el criterio descrito.",
  "No: exige más de lo necesario.",
  "No: no se define por tiempo."
 ]
},
{
 "id": "ped-c306",
 "tipo": "datos",
 "topic": "Neonatología · Ictericia neonatal: escalamiento del cuidado",
 "difficulty": "avanzada",
 "src": "aap_bili",
 "vignette": "Un neonato tiene bilirrubina cercana al umbral de exanguinotransfusión. ¿Cómo se define el <span class='hy'>umbral para escalar el cuidado</span>?",
 "options": [
  "2 mg/dL por debajo del de exanguinotransfusión",
  "2 mg/dL por encima del de fototerapia",
  "Igual al umbral de exanguinotransfusión",
  "25 mg/dL en cualquier neonato"
 ],
 "correct": 0,
 "whyCorrect": "El umbral de escalamiento está 2 mg/dL por debajo del de exanguinotransfusión; al alcanzarlo se da hidratación IV y fototerapia intensiva urgente.",
 "pearl": "Se consulta a neonatología para traslado a una unidad capaz de hacer exanguinotransfusión.",
 "trap": "Esperar a cruzar el umbral de exanguinotransfusión para actuar.",
 "cita": [
  {
   "donde": "Guía AAP de hiperbilirrubinemia en recién nacidos de 35 semanas o más, Escalamiento",
   "texto": "defined as 2 mg/dL below the exchange transfusion threshold"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: da margen para actuar.",
  "No: no es la definición.",
  "No: sería demasiado tarde.",
  "No: depende de la edad y los factores."
 ]
},
{
 "id": "ped-c307",
 "tipo": "conducta",
 "topic": "Neonatología · Ictericia neonatal: inmunoglobulina en isoinmunización",
 "difficulty": "avanzada",
 "src": "aap_bili",
 "vignette": "Neonato con <span class='hy'>Coombs directo positivo</span> cuya bilirrubina alcanza el umbral de escalamiento pese a fototerapia. ¿Qué terapia adicional es una opción?",
 "options": [
  "Suplemento oral de albúmina",
  "Eritropoyetina subcutánea",
  "Metilprednisolona intravenosa",
  "Inmunoglobulina intravenosa"
 ],
 "correct": 3,
 "whyCorrect": "En la enfermedad hemolítica isoinmune puede darse inmunoglobulina IV 0,5 a 1 g/kg en 2 horas, repetible a las 12 horas.",
 "pearl": "No reemplaza las medidas de escalamiento ni la preparación de la exanguinotransfusión.",
 "trap": "Creer que la inmunoglobulina permite suspender la vigilancia.",
 "cita": [
  {
   "donde": "Guía AAP de hiperbilirrubinemia en recién nacidos de 35 semanas o más, Inmunoglobulina",
   "texto": "over 2 hours may be provided to infants with isoimmune hemolytic disease"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no está indicada.",
  "No: no actúa sobre la bilirrubina.",
  "No: no tiene papel.",
  "Correcta: frena la hemólisis inmune."
 ]
},
{
 "id": "ped-c308",
 "tipo": "diagnostico",
 "topic": "Vía Aérea · Bronquiolitis: diagnóstico clínico",
 "difficulty": "basica",
 "src": "predict_bron25",
 "vignette": "Lactante de 5 meses con rinorrea y tos hace 3 días; ahora presenta <span class='hy'>taquipnea, retracciones y crépitos difusos</span>. Sin fiebre. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Bronquiolitis viral",
  "Neumonía bacteriana",
  "Crisis de asma",
  "Aspiración de cuerpo extraño"
 ],
 "correct": 0,
 "whyCorrect": "Se considera bronquiolitis ante un cuadro de vía aérea superior seguido de dificultad respiratoria o crépitos o sibilancias difusas, con o sin fiebre.",
 "pearl": "Puede haber rechazo del alimento, vómito, deshidratación y, rara vez, apnea.",
 "trap": "Exigir fiebre para pensar en bronquiolitis.",
 "cita": [
  {
   "donde": "Guía australasiana de bronquiolitis (PREDICT), Diagnóstico",
   "texto": "Consider a diagnosis of bronchiolitis in an infant if they have an upper respiratory tract infection"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: la secuencia y la edad son típicas.",
  "No: los hallazgos son difusos y sin fiebre.",
  "No: es un primer episodio en un menor de un año.",
  "No: no hay inicio súbito."
 ]
},
{
 "id": "ped-c309",
 "tipo": "conducta",
 "topic": "Vía Aérea · Bronquiolitis: radiografía de tórax",
 "difficulty": "residencia",
 "src": "predict_bron25",
 "vignette": "Lactante de 7 meses hospitalizado con bronquiolitis típica y evolución estable. La familia pide una <span class='hy'>radiografía de tórax</span>. ¿Qué corresponde?",
 "options": [
  "Tomarla al ingreso y al alta",
  "No tomarla de rutina",
  "Tomarla si hay crépitos",
  "Tomarla si la fiebre pasa de 38 grados"
 ],
 "correct": 1,
 "whyCorrect": "No se recomienda la radiografía de rutina; se considera ante deterioro inesperado o un curso no compatible.",
 "pearl": "Tampoco se piden de rutina hemograma, cultivos ni pruebas virales.",
 "trap": "Tomar imagen por los crépitos, que son parte del cuadro.",
 "cita": [
  {
   "donde": "Guía australasiana de bronquiolitis (PREDICT), Radiografía",
   "texto": "Do not routinely use CXR in infants presenting or admitted to hospital with bronchiolitis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: no cambia la conducta.",
  "Correcta: el cuadro es clínico.",
  "No: los crépitos son esperables.",
  "No: la fiebre sola no la justifica."
 ]
},
{
 "id": "ped-c310",
 "tipo": "conducta",
 "topic": "Vía Aérea · Bronquiolitis: broncodilatador",
 "difficulty": "residencia",
 "src": "predict_bron25",
 "vignette": "Lactante de 8 meses con bronquiolitis y sibilancias; su madre y un hermano tienen <span class='hy'>asma</span>. ¿Qué indicas sobre el salbutamol?",
 "options": [
  "Probar una dosis y repetir si responde",
  "Darlo solo si satura menos de 92%",
  "Darlo cada 4 horas por la atopia",
  "No administrarlo"
 ],
 "correct": 3,
 "whyCorrect": "No se usan agonistas beta 2 en menores de 12 meses con bronquiolitis, ni siquiera con antecedente personal o familiar de atopia.",
 "pearl": "Tampoco se recomienda adrenalina ni glucocorticoides.",
 "trap": "Hacer una prueba terapéutica por la historia familiar.",
 "cita": [
  {
   "donde": "Guía australasiana de bronquiolitis (PREDICT), Broncodilatador",
   "texto": "Do not use beta2 agonists in infants (< 12 months of age)"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: la prueba no está recomendada.",
  "No: la hipoxemia se trata con oxígeno.",
  "No: la atopia no modifica la recomendación.",
  "Correcta: no cambia los desenlaces."
 ]
},
{
 "id": "ped-c311",
 "tipo": "conducta",
 "topic": "Vía Aérea · Bronquiolitis: corticoide",
 "difficulty": "dificil",
 "src": "predict_bron25",
 "vignette": "Lactante de 6 meses con bronquiolitis moderada en urgencias, sin infección por SARS-CoV-2. Un colega propone <span class='hy'>dexametasona</span> para acortar la estancia. ¿Qué respondes?",
 "options": [
  "Sí, en dosis única",
  "Sí, junto con adrenalina",
  "No usar glucocorticoides",
  "Sí, inhalados por 7 días"
 ],
 "correct": 2,
 "whyCorrect": "No se usan glucocorticoides sistémicos ni locales en la bronquiolitis.",
 "pearl": "La combinación con adrenalina solo se considera en enfermedad grave que requiere cuidado intensivo.",
 "trap": "Extrapolar el manejo del crup o del asma.",
 "cita": [
  {
   "donde": "Guía australasiana de bronquiolitis (PREDICT), Glucocorticoides",
   "texto": "Do not use systemic or local glucocorticoids in infants with bronchiolitis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: sin beneficio.",
  "No: solo se considera en cuidado intensivo.",
  "Correcta: es la recomendación.",
  "No: tampoco los inhalados."
 ]
},
{
 "id": "ped-c312",
 "tipo": "datos",
 "topic": "Vía Aérea · Bronquiolitis: umbral de oxígeno",
 "difficulty": "dificil",
 "src": "predict_bron25",
 "vignette": "Lactante de <span class='hy'>4 semanas de vida</span> con bronquiolitis. ¿Con qué saturación persistente se considera iniciar oxígeno suplementario?",
 "options": [
  "Menor de 88%",
  "Menor de 90%",
  "Menor de 92%",
  "Menor de 95%"
 ],
 "correct": 2,
 "whyCorrect": "En menores de 6 semanas, o menores de 12 meses con enfermedad de base, se considera oxígeno si la saturación es persistentemente menor de 92%.",
 "pearl": "En lactantes de 6 semanas o más, sanos, el corte es menor de 90%.",
 "trap": "Usar el mismo umbral para todas las edades.",
 "cita": [
  {
   "donde": "Guía australasiana de bronquiolitis (PREDICT), Saturación",
   "texto": "Persistently < 92%, for infants aged < 6 weeks"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se tarda demasiado.",
  "No: es el corte del lactante mayor.",
  "Correcta: por la edad.",
  "No: sobretrata."
 ]
},
{
 "id": "ped-c313",
 "tipo": "conducta",
 "topic": "Vía Aérea · Bronquiolitis: cánula de alto flujo",
 "difficulty": "dificil",
 "src": "predict_bron25",
 "vignette": "Lactante de 4 meses con bronquiolitis moderada e hipoxemia. <span class='hy'>Aún no ha recibido oxígeno</span>. ¿Cuál es el soporte inicial?",
 "options": [
  "Cánula de alto flujo",
  "Presión positiva continua",
  "Oxígeno de bajo flujo",
  "Intubación electiva"
 ],
 "correct": 2,
 "whyCorrect": "El alto flujo no es de primera línea en la bronquiolitis moderada hipoxémica; se considera cuando falla el bajo flujo.",
 "pearl": "La presión positiva continua se considera ante falla respiratoria inminente o grave.",
 "trap": "Empezar con alto flujo porque parece más seguro.",
 "cita": [
  {
   "donde": "Guía australasiana de bronquiolitis (PREDICT), Alto flujo",
   "texto": "Do not routinely use HF therapy as a first"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se reserva para falla del bajo flujo.",
  "No: es para enfermedad grave.",
  "Correcta: es el primer paso.",
  "No: no hay indicación."
 ]
},
{
 "id": "ped-c314",
 "tipo": "conducta",
 "topic": "Vía Aérea · Bronquiolitis: hidratación no oral",
 "difficulty": "dificil",
 "src": "predict_bron25",
 "vignette": "Lactante de 6 meses con bronquiolitis moderada que <span class='hy'>no logra alimentarse por boca</span> y necesita hidratación suplementaria. ¿Qué vía se prefiere primero?",
 "options": [
  "Sonda nasogástrica",
  "Vía intravenosa periférica",
  "Vía intraósea",
  "Nutrición parenteral"
 ],
 "correct": 0,
 "whyCorrect": "Sirven la vía nasogástrica o la intravenosa, pero en la enfermedad moderada se sugiere la sonda como primera opción.",
 "pearl": "La hidratación suplementaria es una recomendación fuerte cuando no se sostiene la vía oral.",
 "trap": "Canalizar de entrada por costumbre.",
 "cita": [
  {
   "donde": "Guía australasiana de bronquiolitis (PREDICT), Vía",
   "texto": "Consider NG as the preferred first method of non"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es la vía preferida.",
  "No: es aceptable pero no la primera.",
  "No: es para emergencias.",
  "No: no está indicada."
 ]
},
{
 "id": "ped-c315",
 "tipo": "datos",
 "topic": "Vía Aérea · Bronquiolitis: volumen de líquidos",
 "difficulty": "avanzada",
 "src": "predict_bron25",
 "vignette": "Lactante con bronquiolitis que requiere líquidos de mantenimiento. ¿Qué <span class='hy'>restricción</span> se considera para prevenir sobrecarga e hiponatremia?",
 "options": [
  "25 a 40% del mantenimiento",
  "50 a 75% del mantenimiento",
  "90 a 100% del mantenimiento",
  "120 a 150% del mantenimiento"
 ],
 "correct": 1,
 "whyCorrect": "Se considera restringir al 50 a 75% del mantenimiento por el riesgo de sobrecarga por secreción inadecuada de hormona antidiurética.",
 "pearl": "Se usan líquidos isotónicos con glucosa al 5% y se vigila la sobrehidratación.",
 "trap": "Aportar líquidos de más para fluidificar secreciones.",
 "cita": [
  {
   "donde": "Guía australasiana de bronquiolitis (PREDICT), Líquidos",
   "texto": "Consider fluid restriction at 50%–75% of recommended maintenance"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es insuficiente.",
  "Correcta: es el rango sugerido.",
  "No: favorece la sobrecarga.",
  "No: aumenta el riesgo."
 ]
},
{
 "id": "ped-c316",
 "tipo": "diagnostico",
 "topic": "Vía Aérea · Bronquiolitis: riesgo de gravedad",
 "difficulty": "residencia",
 "src": "predict_bron25",
 "vignette": "Cuatro lactantes consultan con bronquiolitis leve. ¿Cuál tiene un <span class='hy'>factor de riesgo de enfermedad más grave</span>?",
 "options": [
  "Nacido a las 39 semanas",
  "De 10 meses y sin enfermedades",
  "Alimentado con leche materna",
  "Nacido a las 35 semanas"
 ],
 "correct": 3,
 "whyCorrect": "La prematurez menor de 37 semanas es factor de riesgo, igual que la menor edad, el humo de tabaco, la poca lactancia y las comorbilidades.",
 "pearl": "El riesgo sube cuanto menor es la edad gestacional y cronológica.",
 "trap": "Valorar solo la saturación del momento.",
 "cita": [
  {
   "donde": "Guía australasiana de bronquiolitis (PREDICT), Riesgo",
   "texto": "risk factors for more serious illness when assessing and managing infants with bronchiolitis"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es a término.",
  "No: a mayor edad el riesgo es menor.",
  "No: la lactancia protege.",
  "Correcta: es prematuro."
 ]
},
{
 "id": "ped-c317",
 "tipo": "conducta",
 "topic": "Vía Aérea · Bronquiolitis: anticuerpo monoclonal",
 "difficulty": "residencia",
 "src": "predict_bron25",
 "vignette": "Empieza la temporada de virus sincitial y en la consulta hay un lactante que <span class='hy'>nació a las 30 semanas</span>. ¿Qué medida preventiva específica corresponde considerar?",
 "options": [
  "Anticuerpo monoclonal contra el virus",
  "Vacuna activa del virus al lactante",
  "Azitromicina semanal",
  "Corticoide inhalado en la temporada"
 ],
 "correct": 0,
 "whyCorrect": "En quienes tienen riesgo alto (menos de 32 semanas, enfermedad pulmonar crónica o cardiopatía congénita) se considera un anticuerpo monoclonal como nirsevimab o palivizumab.",
 "pearl": "La vacunación materna prenatal es la otra estrategia; la inmunización activa universal del lactante no se recomienda.",
 "trap": "Confundir anticuerpo pasivo con vacuna activa del lactante.",
 "cita": [
  {
   "donde": "Guía australasiana de bronquiolitis (PREDICT), Prevención",
   "texto": "Consider use of monoclonal antibodies (palivizumab or nirsevimab) during RSV season"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: inmunización pasiva.",
  "No: no se recomienda de rutina.",
  "No: no previene la infección viral.",
  "No: no previene la bronquiolitis."
 ]
},
{
 "id": "ped-c318",
 "tipo": "diagnostico",
 "topic": "Neurología · Convulsión febril: simple o compleja",
 "difficulty": "residencia",
 "src": "ijp_febril24",
 "vignette": "Niño de 2 años con fiebre que tuvo una crisis generalizada de 3 minutos y, <span class='hy'>8 horas después, otra igual</span>. Hoy está alerta y sin focalidad. ¿Cómo la clasificas?",
 "options": [
  "Convulsión febril simple",
  "Epilepsia que ya requiere fármaco",
  "Estado epiléptico febril",
  "Convulsión febril compleja"
 ],
 "correct": 3,
 "whyCorrect": "La repetición dentro de 24 horas convierte el episodio en una convulsión febril compleja.",
 "pearl": "También es compleja si es focal o dura más de 15 minutos.",
 "trap": "Llamarla simple porque cada crisis fue corta y generalizada.",
 "cita": [
  {
   "donde": "Revisión de buenas prácticas en convulsión febril, Clasificación",
   "texto": "Repeated episodes within a 24-hour period"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: se repitió el mismo día.",
  "No: fue provocada por fiebre.",
  "No: no hubo actividad prolongada.",
  "Correcta: la recurrencia la define."
 ]
},
{
 "id": "ped-c319",
 "tipo": "conducta",
 "topic": "Neurología · Convulsión febril: crisis que no cede",
 "difficulty": "residencia",
 "src": "ijp_febril24",
 "vignette": "Lactante de 14 meses con fiebre que llega convulsionando; los padres refieren <span class='hy'>7 minutos de crisis</span>. Vía aérea asegurada, sin acceso venoso. ¿Qué haces?",
 "options": [
  "Benzodiacepina de rescate",
  "Antipirético y observar",
  "Fenobarbital intramuscular",
  "Esperar 15 minutos en total"
 ],
 "correct": 0,
 "whyCorrect": "Una crisis de más de 5 minutos difícilmente cede sola y requiere benzodiacepina; sin vía venosa se usa midazolam bucal o diazepam rectal.",
 "pearl": "No se recomienda pasar de dos dosis por el riesgo de depresión respiratoria.",
 "trap": "Esperar el corte de 15 minutos que sirve para clasificar, no para tratar.",
 "cita": [
  {
   "donde": "Revisión de buenas prácticas en convulsión febril, Tratamiento",
   "texto": "seizures lasting longer than five minutes are improbable to cease on their own"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es lo indicado.",
  "No: el antipirético no detiene la crisis.",
  "No: no es de primera línea.",
  "No: retrasar aumenta el riesgo de estado epiléptico."
 ]
},
{
 "id": "ped-c320",
 "tipo": "conducta",
 "topic": "Neurología · Convulsión febril: punción lumbar",
 "difficulty": "dificil",
 "src": "ijp_febril24",
 "vignette": "Lactante de 8 meses con primera crisis febril, ya recuperado. <span class='hy'>No ha recibido vacunas</span> contra Haemophilus tipo b ni neumococo. ¿Qué conducta consideras?",
 "options": [
  "Alta con antipirético",
  "Punción lumbar",
  "Electroencefalograma urgente",
  "Resonancia cerebral"
 ],
 "correct": 1,
 "whyCorrect": "Entre 6 y 12 meses se debe considerar punción lumbar si no está bien vacunado o no se conoce su estado vacunal.",
 "pearl": "También es una opción si ya recibió antibiótico, que puede enmascarar la meningitis.",
 "trap": "Tranquilizarse porque ya recuperó la conciencia.",
 "cita": [
  {
   "donde": "Revisión de buenas prácticas en convulsión febril, Punción lumbar",
   "texto": "a lumbar puncture should be considered if the child is not adequately immunized against Haemophilus influenzae type b"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: falta descartar meningitis.",
  "Correcta: por edad y vacunas.",
  "No: no descarta infección.",
  "No: no es el estudio para meningitis."
 ]
},
{
 "id": "ped-c321",
 "tipo": "conducta",
 "topic": "Neurología · Convulsión febril: electroencefalograma",
 "difficulty": "avanzada",
 "src": "ijp_febril24",
 "vignette": "Niña de 3 años con <span class='hy'>retraso del desarrollo</span> y examen neurológico anormal, que tuvo una crisis febril focal. ¿Qué estudio está indicado por su alto riesgo?",
 "options": [
  "Ninguno",
  "Niveles de electrolitos como único estudio",
  "Tomografía simple de rutina",
  "Electroencefalograma"
 ],
 "correct": 3,
 "whyCorrect": "El electroencefalograma se indica en la crisis febril compleja con estado neurológico y del desarrollo anormal, el grupo con mayor riesgo de epilepsia.",
 "pearl": "En el niño sano con crisis simple no se pide.",
 "trap": "Aplicar la conducta de la crisis simple a una compleja en un niño con alteración previa.",
 "cita": [
  {
   "donde": "Revisión de buenas prácticas en convulsión febril, Electroencefalograma",
   "texto": "An EEG should be performed on a child presenting with a complex FS accompanied by abnormal neurological and developmental status"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es una crisis compleja de alto riesgo.",
  "No: no basta para estudiarla.",
  "No: la tomografía aporta poco si se recupera.",
  "Correcta: estratifica el riesgo de epilepsia."
 ]
},
{
 "id": "ped-c322",
 "tipo": "conducta",
 "topic": "Neurología · Convulsión febril: antipiréticos",
 "difficulty": "basica",
 "src": "ijp_febril24",
 "vignette": "Los padres de un niño que ya tuvo una crisis febril quieren darle acetaminofén <span class='hy'>cada 6 horas ante cualquier resfriado</span> para evitar otra. ¿Qué les explicas?",
 "options": [
  "Que el antipirético no previene las crisis",
  "Que así se evita la recurrencia",
  "Que mejor alternen con ibuprofeno",
  "Que lo den solo de noche"
 ],
 "correct": 0,
 "whyCorrect": "Los antipiréticos alivian al niño con fiebre pero no previenen las convulsiones febriles.",
 "pearl": "Se dan según se necesite para el malestar.",
 "trap": "Prometer prevención con horarios estrictos.",
 "cita": [
  {
   "donde": "Revisión de buenas prácticas en convulsión febril, Antipiréticos",
   "texto": "may provide relief for a feverish child but it does not prevent FS"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: no hay beneficio preventivo.",
  "No: no está demostrado.",
  "No: tampoco alternarlos.",
  "No: el horario no cambia el efecto."
 ]
},
{
 "id": "ped-c323",
 "tipo": "conducta",
 "topic": "Neurología · Convulsión febril: profilaxis anticonvulsivante",
 "difficulty": "residencia",
 "src": "ijp_febril24",
 "vignette": "Niño de 2 años con <span class='hy'>tres crisis febriles simples</span> en un año, con desarrollo normal. La familia pide un anticonvulsivante diario. ¿Qué respondes?",
 "options": [
  "Ácido valproico hasta los 5 años",
  "Carbamazepina diaria",
  "No se recomienda de rutina",
  "Fenitoína durante la fiebre"
 ],
 "correct": 2,
 "whyCorrect": "No se recomienda profilaxis anticonvulsivante de rutina para crisis febriles simples ni complejas: los efectos adversos superan el beneficio.",
 "pearl": "Carbamazepina y fenitoína además no son eficaces.",
 "trap": "Tratar la ansiedad de la familia con un fármaco.",
 "cita": [
  {
   "donde": "Revisión de buenas prácticas en convulsión febril, Profilaxis",
   "texto": "chronic prophylactic ASM for both simple and complex FS is not routinely recommended"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: su toxicidad supera el beneficio.",
  "No: no es eficaz.",
  "Correcta: se educa a la familia.",
  "No: no es eficaz."
 ]
},
{
 "id": "ped-c324",
 "tipo": "conducta",
 "topic": "Neurología · Convulsión febril: vacunación",
 "difficulty": "basica",
 "src": "ijp_febril24",
 "vignette": "Lactante de 18 meses que tuvo una crisis febril simple hace un mes. Le corresponden sus <span class='hy'>vacunas</span>. ¿Qué indicas?",
 "options": [
  "Aplazarlas hasta los 5 años",
  "Vacunar según el esquema",
  "Omitir las que dan fiebre",
  "Vacunar solo con anticonvulsivante"
 ],
 "correct": 1,
 "whyCorrect": "La convulsión febril no es motivo para evitar la vacunación.",
 "pearl": "Las vacunas previenen infecciones que pueden desencadenar crisis.",
 "trap": "Suspender el esquema por temor a otra crisis.",
 "cita": [
  {
   "donde": "Revisión de buenas prácticas en convulsión febril, Vacunas",
   "texto": "FS are not a reason to avoid vaccinations"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: lo deja desprotegido.",
  "Correcta: no es contraindicación.",
  "No: no se justifica.",
  "No: no se requiere."
 ]
},
{
 "id": "ped-c325",
 "tipo": "datos",
 "topic": "Neurología · Convulsión febril: riesgo de recurrencia",
 "difficulty": "avanzada",
 "src": "ijp_febril24",
 "vignette": "Primera crisis febril: inició a corta edad, hay familiar de primer grado con crisis febriles, la fiebre era baja y <span class='hy'>convulsionó al poco de iniciar la fiebre</span>. ¿Qué riesgo aproximado de recurrencia tiene?",
 "options": [
  "5%",
  "20%",
  "70%",
  "95%"
 ],
 "correct": 2,
 "whyCorrect": "Con los cuatro factores (edad temprana, antecedente familiar, fiebre baja y poco tiempo entre fiebre y crisis) el riesgo de recurrencia es cercano al 70%; sin ninguno, 20%.",
 "pearl": "El que la primera crisis sea simple o compleja no cambia el riesgo de recurrencia.",
 "trap": "Creer que la recurrencia depende de que la crisis haya sido compleja.",
 "cita": [
  {
   "donde": "Revisión de buenas prácticas en convulsión febril, Recurrencia",
   "texto": "have a recurrence risk for FS of 70%"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: es mucho mayor.",
  "No: es el riesgo sin factores.",
  "Correcta: suma los cuatro factores.",
  "No: sobrestima."
 ]
},
{
 "id": "ped-c326",
 "tipo": "datos",
 "topic": "Neurología · Convulsión febril: riesgo de epilepsia",
 "difficulty": "dificil",
 "src": "ijp_febril24",
 "vignette": "Los padres de un niño sano con una crisis febril <span class='hy'>simple</span> preguntan la probabilidad de que tenga epilepsia. ¿Qué cifra les das?",
 "options": [
  "Cerca de 1%",
  "Cerca de 10%",
  "Cerca de 25%",
  "Cerca de 50%"
 ],
 "correct": 0,
 "whyCorrect": "Tras una convulsión febril simple el riesgo de epilepsia es de alrededor de 1%, apenas mayor que en la población general.",
 "pearl": "Tras las complejas sube a 4 a 15% según el número de características.",
 "trap": "Transmitir el riesgo de las crisis complejas a una simple.",
 "cita": [
  {
   "donde": "Revisión de buenas prácticas en convulsión febril, Pronóstico",
   "texto": "have a risk of subsequent epilepsy of 1%"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "Correcta: es bajo.",
  "No: corresponde a crisis complejas.",
  "No: es una cifra muy alta.",
  "No: es una cifra muy alta."
 ]
},
{
 "id": "ped-c327",
 "tipo": "diagnostico",
 "topic": "Neurología · Convulsión febril: crisis antes de los 6 meses",
 "difficulty": "avanzada",
 "src": "ijp_febril24",
 "vignette": "Lactante de <span class='hy'>4 meses</span> con crisis durante una fiebre, con líquido cefalorraquídeo normal. ¿Qué debe hacer sospechar la edad?",
 "options": [
  "Convulsión febril típica",
  "Epilepsia de causa genética",
  "Crisis por antipirético",
  "Síncope febril"
 ],
 "correct": 1,
 "whyCorrect": "Las crisis con fiebre antes de los 6 meses deben hacer sospechar el inicio de una epilepsia genética, por ejemplo por variantes en SCN1A.",
 "pearl": "La convulsión febril se da típicamente entre los 6 meses y los 5 años.",
 "trap": "Llamar febril a toda crisis que ocurre con fiebre.",
 "cita": [
  {
   "donde": "Revisión de buenas prácticas en convulsión febril, Edad",
   "texto": "before the age of 6 months should raise suspicion of the onset of epilepsy with a genetic etiology"
  }
 ],
 "verificado": "2026-12-26",
 "porOpcion": [
  "No: está fuera del rango de edad.",
  "Correcta: se debe estudiar.",
  "No: no es una causa.",
  "No: no explica la crisis."
 ]
},
{
 "id": "ped-c328",
 "tipo": "conducta",
 "topic": "Infectología · Conjuntivitis neonatal: estudio inicial",
 "difficulty": "residencia",
 "src": "aao_conj23",
 "vignette": "Recién nacido de 6 días con <span class='hy'>secreción ocular</span> y edema palpebral, con sospecha de conjuntivitis infecciosa. ¿Qué estudio corresponde?",
 "options": [
  "PCR viral de la secreción conjuntival",
  "Frotis con tinciones y cultivo",
  "Antígeno rápido de adenovirus",
  "Cultivo y antígeno de adenovirus"
 ],
 "correct": 1,
 "whyCorrect": "En toda sospecha de conjuntivitis neonatal infecciosa se indican cultivos, y frotis con Gram y Giemsa.",
 "pearl": "La conjuntivitis neonatal obliga a hospitalizar.",
 "trap": "Manejarla como la conjuntivitis de un niño mayor.",
 "cita": [
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Diagnostic Tests, cultivos",
   "texto": "Cultures of the conjunctiva are indicated in all cases of suspected infectious neonatal conjunctivitis."
  },
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Diagnostic Tests, frotis",
   "texto": "Smears for cytology and special stains (e.g., Gram, Giemsa) are recommended in cases of suspected infectious neonatal conjunctivitis"
  },
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Provider and setting, hospitalización",
   "texto": "Hospitalization may be necessary to administer parenteral therapy for severe gonococcal conjunctivitis and is mandatory for neonatal conjunctivitis"
  },
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Diagnostic Tests, pruebas virales",
   "texto": "Polymerase chain reaction (PCR) may be used to detect viral deoxyribonucleic acid"
  },
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Diagnostic Tests, pruebas virales",
   "texto": "A rapid, in-office immunodiagnostic test … using antigen detection is available for adenovirus conjunctivitis"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: detecta virus y deja sin buscar las bacterias.",
  "Correcta: identifica el agente antes de decidir.",
  "No: solo detecta adenovirus.",
  "No: falta el frotis para las tinciones."
 ]
},
{
 "id": "ped-c329",
 "tipo": "conducta",
 "topic": "Infectología · Conjuntivitis neonatal gonocócica",
 "difficulty": "residencia",
 "src": "aao_conj23",
 "vignette": "Neonato de 3 días con <span class='hy'>secreción purulenta abundante</span> y diplococos gramnegativos en el Gram. ¿Qué antibiótico y dosis indica?",
 "options": [
  "Ceftriaxona 25 a 50 mg/kg en dosis única",
  "Ceftriaxona 100 mg/kg al día por siete días",
  "Eritromicina oral 50 mg/kg al día por 14 días",
  "Ungüento de eritromicina al 0,5 % en ambos ojos"
 ],
 "correct": 0,
 "whyCorrect": "La oftalmía neonatal por gonococo se trata con ceftriaxona 25 a 50 mg/kg IV o IM en dosis única, sin pasar de 250 mg.",
 "pearl": "El ungüento es profilaxis al nacer, no tratamiento.",
 "trap": "Confundir el esquema de clamidia con el de gonococo.",
 "cita": [
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Apéndice 4, neonatos",
   "texto": "25–50 mg/kg intravenous or IM, single dose, not to exceed 250 mg"
  },
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Apéndice 4, neonatos",
   "texto": "Erythromycin base or ethylsuccinate … 50 mg/kg body weight/day orally divided into four doses a day for 14 days"
  },
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Prevención",
   "texto": "Single-use tubes of ophthalmic ointment containing 0.5% erythromycin are used as the standard prophylactic agent to prevent ophthalmia neonatorum"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "Correcta: tratamiento sistémico, sin pasar de 250 mg.",
  "No: la dosis es menor y única.",
  "No: es el esquema para clamidia.",
  "No: es la profilaxis al nacer, no el tratamiento."
 ]
},
{
 "id": "ped-c330",
 "tipo": "conducta",
 "topic": "Infectología · Conjuntivitis neonatal con calcio intravenoso",
 "difficulty": "avanzada",
 "src": "aao_conj23",
 "vignette": "Recién nacido hospitalizado con nutrición parenteral que incluye calcio intravenoso. Presenta <span class='hy'>conjuntivitis purulenta</span> y se confirma gonococo. ¿Qué esquema eliges?",
 "options": [
  "Ceftriaxona en dosis única",
  "Ceftriaxona cada día por siete días",
  "Cefotaxima 100 mg/kg al día por siete días",
  "Cefotaxima 100 mg/kg en dosis única"
 ],
 "correct": 3,
 "whyCorrect": "Cuando no puede darse ceftriaxona por la administración simultánea de calcio intravenoso, se usa cefotaxima 100 mg/kg IV o IM en dosis única.",
 "pearl": "La infección por gonococo exige antibiótico sistémico.",
 "trap": "Dar ceftriaxona sin revisar los líquidos que recibe.",
 "cita": [
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Apéndice 4, neonatos",
   "texto": "For neonates unable to receive ceftriaxone due to simultaneous administration of intravenous calcium:"
  },
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Apéndice 4, neonatos",
   "texto": "Cefotaxime 100 mg/kg body weight intravenous or IM, single dose"
  },
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Gonococcal Conjunctivitis",
   "texto": "Systemic antibiotic therapy is necessary to treat gonococcal conjunctivitis"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no debe darse con calcio intravenoso.",
  "No: no debe darse con calcio intravenoso.",
  "No: es en dosis única, no por siete días.",
  "Correcta: es la alternativa indicada."
 ]
},
{
 "id": "ped-c331",
 "tipo": "conducta",
 "topic": "Infectología · Conjuntivitis neonatal por clamidia",
 "difficulty": "residencia",
 "src": "aao_conj23",
 "vignette": "Lactante de 12 días con conjuntivitis por <span class='hy'>Chlamydia trachomatis</span> confirmada. ¿Cuál es el tratamiento adecuado?",
 "options": [
  "Eritromicina en ungüento por 7 días",
  "Eritromicina en ungüento por 14 días",
  "Eritromicina oral 50 mg/kg al día por 7 días",
  "Eritromicina oral 50 mg/kg al día por 14 días"
 ],
 "correct": 3,
 "whyCorrect": "Más de la mitad de estos lactantes tiene infección en nasofaringe, tracto genital o pulmón, por lo que el tratamiento es sistémico: eritromicina 50 mg/kg/día en cuatro dosis por 14 días.",
 "pearl": "No hay datos que apoyen añadir tratamiento tópico.",
 "trap": "Tratar solo el ojo y dejar la neumonía en incubación.",
 "cita": [
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Apéndice 4, neonatos",
   "texto": "50 mg/kg body weight/day orally divided into four doses a day for 14 days"
  },
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Chlamydial Conjunctivitis",
   "texto": "Because more than 50% of infants with chlamydial conjunctivitis may also be infected at other sites such as the nasopharynx, genital tract, or lungs, systemic therapy is indicated"
  },
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Chlamydial Conjunctivitis",
   "texto": "There are no data to support the use of topical therapy in addition to systemic therapy"
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: el tópico no trata los otros focos.",
  "No: el tópico no trata la infección en otros sitios.",
  "No: el curso es de 14 días.",
  "Correcta: trata el ojo y los otros focos."
 ]
},
{
 "id": "ped-c332",
 "tipo": "diagnostico",
 "topic": "Infectología · Conjuntivitis neonatal: vigilancia con eritromicina",
 "difficulty": "dificil",
 "src": "aao_conj23",
 "vignette": "Lactante de 4 semanas en tratamiento con <span class='hy'>eritromicina</span> oral empieza con vómito en proyectil y avidez por comer. ¿Qué debe sospechar?",
 "options": [
  "Invaginación intestinal",
  "Estenosis hipertrófica del píloro",
  "Alergia a la proteína de leche",
  "Enfermedad por reflujo"
 ],
 "correct": 1,
 "whyCorrect": "La eritromicina oral en menores de 6 semanas se ha asociado con estenosis hipertrófica del píloro, que debe vigilarse.",
 "pearl": "El riesgo descrito es en lactantes menores de 6 semanas.",
 "trap": "Atribuir el vómito a intolerancia gástrica y seguir sin estudiar.",
 "cita": [
  {
   "donde": "Conjunctivitis Preferred Practice Pattern (American Academy of Ophthalmology, 2023), Apéndice 4, nota",
   "texto": "An association between oral erythromycin and infantile hypertrophic pyloric stenosis has been reported in infants aged less than 6 weeks who were treated with this drug."
  }
 ],
 "verificado": "2026-12-31",
 "porOpcion": [
  "No: no es la asociación descrita con este fármaco.",
  "Correcta: efecto descrito del macrólido a esta edad.",
  "No: no es la asociación descrita con este fármaco.",
  "No: no es lo que este fármaco obliga a descartar."
 ]
},
{
 "id": "ped-c333",
 "tipo": "conducta",
 "topic": "Adolescencia · Opioides: sobredosis en casa",
 "difficulty": "basica",
 "src": "jamaped_opio26",
 "vignette": "Muchacho de 16 años hallado inconsciente y con respiración muy lenta tras tomar una <span class='hy'>pastilla comprada a un amigo</span>. Hay naloxona nasal. ¿Qué hace el testigo?",
 "options": [
  "Llamar a emergencias y aplicar naloxona",
  "Acostarlo de lado y esperar a que despierte",
  "Inducir el vómito y darle agua",
  "Aplicar naloxona solo si confiesa uso"
 ],
 "correct": 0,
 "whyCorrect": "Ante sospecha de sobredosis por opioides se llama a emergencias, se administra naloxona y se dan respiraciones o reanimación según necesidad.",
 "pearl": "Las pastillas falsificadas pueden contener fentanilo.",
 "trap": "Descartar opioides porque creía tomar un ansiolítico.",
 "cita": [
  {
   "donde": "Opioides en adolescentes (JAMA Pediatrics, 2026), Tratamiento",
   "texto": "If an opioid overdose is suspected, a bystander should immediately call emergency medical services and administer naloxone, if available."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la respuesta inmediata.",
  "No: la depresión respiratoria mata en minutos.",
  "No: hay riesgo de broncoaspiración.",
  "No: se administra aunque no haya certeza."
 ]
},
{
 "id": "ped-c334",
 "tipo": "conducta",
 "topic": "Adolescencia · Opioides: sin respuesta a la primera dosis",
 "difficulty": "residencia",
 "src": "jamaped_opio26",
 "vignette": "Joven con sospecha de sobredosis por fentanilo sigue <span class='hy'>sin respirar bien</span> tras 4 mg de naloxona intranasal. ¿Qué sigue?",
 "options": [
  "Esperar 30 minutos antes de repetir",
  "Segunda dosis a los 2 a 3 minutos",
  "Administrar flumazenilo intranasal",
  "Iniciar buprenorfina sublingual"
 ],
 "correct": 1,
 "whyCorrect": "Si no respira tras la primera dosis se da una segunda a los 2 a 3 minutos, con ventilación; con fentanilo puede ser necesaria.",
 "pearl": "La naloxona puede tardar 3 a 5 minutos en su efecto pleno.",
 "trap": "Abandonar tras una sola dosis.",
 "cita": [
  {
   "donde": "Opioides en adolescentes (JAMA Pediatrics, 2026), Tratamiento",
   "texto": "a second dose should be provided after 2 to 3 minutes."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la demora causa hipoxia.",
  "Correcta: repetir mientras se ventila.",
  "No: no revierte opioides.",
  "No: no es el fármaco de rescate."
 ]
},
{
 "id": "ped-c335",
 "tipo": "diagnostico",
 "topic": "Adolescencia · Opioides: qué no revierte la naloxona",
 "difficulty": "dificil",
 "src": "jamaped_opio26",
 "vignette": "Adolescente que recibió naloxona recupera la respiración pero sigue <span class='hy'>muy somnoliento</span>; se sospecha que mezcló sustancias. ¿Qué explica mejor el cuadro?",
 "options": [
  "Alergia a la naloxona",
  "Dosis excesiva de naloxona",
  "Síndrome de abstinencia precipitado por naloxona",
  "Un sedante como benzodiacepina o alcohol"
 ],
 "correct": 3,
 "whyCorrect": "La naloxona no revierte los efectos de otros sedantes como benzodiacepinas o alcohol.",
 "pearl": "Por eso se requiere atención médica aunque responda.",
 "trap": "Asumir que todo se explica por el opioide.",
 "cita": [
  {
   "donde": "Opioides en adolescentes (JAMA Pediatrics, 2026), Naloxona",
   "texto": "Naloxone does not reverse the effects of other sedatives, such as benzodiazepines or alcohol."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se presenta con somnolencia.",
  "No: la naloxona no causa sedación.",
  "No: la abstinencia produce agitación, no sueño.",
  "Correcta: la naloxona no actúa sobre ellos."
 ]
},
{
 "id": "ped-c336",
 "tipo": "datos",
 "topic": "Adolescencia · Opioides: edad de aprobación de la buprenorfina",
 "difficulty": "basica",
 "src": "jamaped_opio26",
 "vignette": "En Estados Unidos, ¿desde qué edad está <span class='hy'>aprobada</span> por la FDA la buprenorfina para el trastorno por consumo de opioides?",
 "options": [
  "12 años",
  "14 años",
  "16 años",
  "18 años"
 ],
 "correct": 2,
 "whyCorrect": "Es el único medicamento para este trastorno aprobado en adolescentes de 16 años o más; en menores suele usarse fuera de indicación.",
 "pearl": "La aprobación depende de cada país.",
 "trap": "Creer que solo puede usarse en mayores de edad.",
 "cita": [
  {
   "donde": "Opioides en adolescentes (JAMA Pediatrics, 2026), Tratamiento",
   "texto": "the only MOUD that is US Food and Drug Administration–approved for adolescents aged 16 years and older."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: a esa edad es uso fuera de indicación.",
  "No: tampoco está aprobada.",
  "Correcta: es la edad aprobada.",
  "No: la aprobación incluye menores."
 ]
},
{
 "id": "ped-c337",
 "tipo": "conducta",
 "topic": "Adolescencia · Opioides: inducción tras fentanilo",
 "difficulty": "dificil",
 "src": "jamaped_opio26",
 "vignette": "Paciente de 17 años que consume fentanilo a diario quiere iniciar buprenorfina; <span class='hy'>usó hace 3 horas</span> y aún no tiene abstinencia. ¿Qué indicas?",
 "options": [
  "Dar naloxona y luego buprenorfina",
  "Iniciar 16 mg de inmediato",
  "Esperar al menos 12 a 24 horas y abstinencia franca",
  "Negarle la buprenorfina porque aún consume fentanilo"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda esperar al menos 12 a 24 horas desde el último consumo y una puntuación más alta en la escala de abstinencia para evitar una abstinencia precipitada; la decisión se comparte.",
 "pearl": "Se pueden dar medicamentos de alivio mientras tanto.",
 "trap": "Iniciar de inmediato y precipitar la abstinencia.",
 "cita": [
  {
   "donde": "Opioides en adolescentes (JAMA Pediatrics, 2026), Inducción",
   "texto": "waiting at least 12 to 24 hours since last use of fentanyl and higher Clinical Opioid Withdrawal Scale score."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: provoca abstinencia deliberada.",
  "No: puede precipitar una abstinencia intensa.",
  "Correcta: reduce la abstinencia precipitada.",
  "No: es justamente quien se beneficia."
 ]
},
{
 "id": "ped-c338",
 "tipo": "conducta",
 "topic": "Adolescencia · Opioides: orina positiva durante el tratamiento",
 "difficulty": "residencia",
 "src": "jamaped_opio26",
 "vignette": "Adolescente en tratamiento con buprenorfina tiene una prueba de orina <span class='hy'>positiva para opioides</span>. ¿Qué conducta es correcta?",
 "options": [
  "Suspender la buprenorfina",
  "Ajustar sin suspenderlo",
  "Dar de alta del programa",
  "Cambiar a tramadol"
 ],
 "correct": 1,
 "whyCorrect": "Si aparecen opioides se ajusta la buprenorfina en lugar de suspenderla; suspenderla aumenta el riesgo de recaída grave y muerte.",
 "pearl": "Es una enfermedad crónica con recurrencias esperables.",
 "trap": "Castigar la recaída retirando el tratamiento.",
 "cita": [
  {
   "donde": "Opioides en adolescentes (JAMA Pediatrics, 2026), Seguimiento",
   "texto": "Buprenorphine should be adjusted rather than discontinued if opioids appear on toxicology screens during treatment."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aumenta el riesgo de muerte.",
  "Correcta: mantiene la protección.",
  "No: rompe la continuidad del cuidado.",
  "No: no trata el trastorno."
 ]
},
{
 "id": "ped-c339",
 "tipo": "conducta",
 "topic": "Adolescencia · Opioides: duración del tratamiento",
 "difficulty": "residencia",
 "src": "jamaped_opio26",
 "vignette": "Familia pide retirar la buprenorfina en <span class='hy'>dos semanas</span> porque el joven ya está bien. ¿Qué les explicas?",
 "options": [
  "Puede suspenderse de golpe",
  "El retiro en pocas semanas es el estándar",
  "No debe usarse más de un mes",
  "Conviene mantenerlo varios meses o más"
 ],
 "correct": 3,
 "whyCorrect": "Las duraciones más largas, de varios meses y a menudo un año o más, se asocian con mejor retención y menos consumo que el retiro rápido.",
 "pearl": "Si se decide retirar, se reduce de forma gradual.",
 "trap": "Tratar un trastorno crónico como un episodio agudo.",
 "cita": [
  {
   "donde": "Opioides en adolescentes (JAMA Pediatrics, 2026), Duración",
   "texto": "longer durations (ie, at least several months and often at least 1 year) are associated with better treatment retention"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: produce abstinencia.",
  "No: se asocia a peores resultados.",
  "No: no hay tal límite.",
  "Correcta: es lo que muestran los estudios."
 ]
},
{
 "id": "ped-c340",
 "tipo": "datos",
 "topic": "Adolescencia · Opioides: ritmo de retiro",
 "difficulty": "dificil",
 "src": "jamaped_opio26",
 "vignette": "Cuando se decide retirar la buprenorfina, ¿cuánto es lo <span class='hy'>máximo</span> que se recomienda bajar por semana?",
 "options": [
  "De 2 a 4 mg",
  "De 6 a 8 mg",
  "De 10 a 12 mg",
  "De 14 a 16 mg"
 ],
 "correct": 0,
 "whyCorrect": "El descenso no debe superar 2 a 4 mg semanales y los últimos 2 mg pueden tardar más.",
 "pearl": "El retiro es gradual para evitar abstinencia.",
 "trap": "Reducir a la mitad de una vez.",
 "cita": [
  {
   "donde": "Opioides en adolescentes (JAMA Pediatrics, 2026), Duración",
   "texto": "pering regimens should not lower buprenorphine by more than 2 to 4 mg weekly"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el ritmo recomendado.",
  "No: es un descenso brusco.",
  "No: provocaría abstinencia.",
  "No: equivale a suspender."
 ]
},
{
 "id": "ped-c341",
 "tipo": "conducta",
 "topic": "Adolescencia · Opioides: confidencialidad y familia",
 "difficulty": "residencia",
 "src": "jamaped_opio26",
 "vignette": "Paciente de 16 años con trastorno por consumo de opioides inicia tratamiento y teme que sus padres se enteren. ¿Cuál es el enfoque adecuado?",
 "options": [
  "Informarles todo sin avisarle",
  "Animarlo a involucrarlos, con su consentimiento",
  "Excluir a la familia del proceso",
  "Condicionar el tratamiento a que sus padres asistan"
 ],
 "correct": 1,
 "whyCorrect": "Mantener la confidencialidad es fundamental; se anima a involucrar a los seres queridos con el consentimiento del adolescente, porque mejora los resultados.",
 "pearl": "Hay que explicar los límites de la confidencialidad y conocer la norma local de consentimiento.",
 "trap": "Romper la confianza o aislar al joven.",
 "cita": [
  {
   "donde": "Opioides en adolescentes (JAMA Pediatrics, 2026), Familia",
   "texto": "patients should be encouraged to involve loved ones."
  },
  {
   "donde": "Opioides en adolescentes (JAMA Pediatrics, 2026), Familia",
   "texto": "Clinicians should include caregivers in treatment whenever possible (with the consent of the adolescent)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: rompe la confianza sin valorar el riesgo.",
  "Correcta: equilibra confidencialidad y apoyo.",
  "No: la familia suele ayudar.",
  "No: es una barrera al tratamiento."
 ]
},
{
 "id": "ped-c342",
 "tipo": "diagnostico",
 "topic": "Dermatología · Mastocitosis: signo de Darier",
 "difficulty": "basica",
 "src": "jacip_masto26",
 "vignette": "Lactante de 8 meses con máculas y placas pardas desde los 3 meses; al <span class='hy'>frotarlas aparecen habón y eritema</span>. Está creciendo bien, sin organomegalias. ¿Cuál es el diagnóstico?",
 "options": [
  "Mastocitosis cutánea",
  "Urticaria colinérgica",
  "Neurofibromatosis tipo 1",
  "Histiocitosis de células de Langerhans"
 ],
 "correct": 0,
 "whyCorrect": "Las lesiones típicas con signo de Darier positivo bastan para diagnosticar mastocitosis cutánea.",
 "pearl": "En niños suele ser limitada a la piel y remitir en la adolescencia.",
 "trap": "Pedir biopsia de médula ósea de rutina.",
 "cita": [
  {
   "donde": "Mastocitosis en niños (JACI In Practice, 2026), Diagnóstico",
   "texto": "with a positive Darier’s sign is sufficient to diagnose CM."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: lesión típica con Darier positivo.",
  "No: da habones fugaces sin manchas fijas.",
  "No: las manchas no forman habón al frotar.",
  "No: cursa con pápulas descamativas y compromiso sistémico."
 ]
},
{
 "id": "ped-c343",
 "tipo": "conducta",
 "topic": "Dermatología · Mastocitosis: cuándo no provocar el signo",
 "difficulty": "dificil",
 "src": "jacip_masto26",
 "vignette": "Recién nacido con <span class='hy'>piel engrosada y eritematosa en casi toda su extensión</span> y ampollas. ¿Qué precaución tienes al examinar el signo de Darier?",
 "options": [
  "Frotar con fuerza para confirmarlo",
  "Evitarlo o provocarlo con suavidad",
  "Repetirlo en varias zonas a la vez",
  "Hacerlo tras suspender la analgesia"
 ],
 "correct": 1,
 "whyCorrect": "Con alta carga de mastocitos, como en la forma difusa, la irritación fuerte puede causar rubor e incluso hipotensión.",
 "pearl": "También aplica al mastocitoma y a la forma maculopapular polimorfa.",
 "trap": "Frotar enérgicamente una piel muy infiltrada.",
 "cita": [
  {
   "donde": "Mastocitosis en niños (JACI In Practice, 2026), Examen físico",
   "texto": "Darier’s sign should be avoided or elicited gently"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: puede desencadenar hipotensión.",
  "Correcta: evita liberar mediadores en masa.",
  "No: multiplica la liberación de mediadores.",
  "No: no tiene ningún fundamento."
 ]
},
{
 "id": "ped-c344",
 "tipo": "conducta",
 "topic": "Dermatología · Mastocitosis: cuándo sospechar enfermedad sistémica",
 "difficulty": "dificil",
 "src": "jacip_masto26",
 "vignette": "Niña de 4 años con mastocitosis cutánea. En el control hay <span class='hy'>hepatoesplenomegalia y citopenias</span>. ¿Qué procede?",
 "options": [
  "Esperar la regresión en la pubertad",
  "Aumentar solo el antihistamínico",
  "Considerar biopsia de médula ósea",
  "Repetir el signo de Darier"
 ],
 "correct": 2,
 "whyCorrect": "Citopenia, falla para crecer, disfunción orgánica u organomegalia obligan a considerar biopsia de médula ósea.",
 "pearl": "La ecografía abdominal ayuda porque la organomegalia predice enfermedad sistémica.",
 "trap": "Asumir que toda mastocitosis infantil es solo cutánea.",
 "cita": [
  {
   "donde": "Mastocitosis en niños (JACI In Practice, 2026), Médula ósea",
   "texto": "A BM biopsy should be considered if pediatric patients present with cytopenia, failure to thrive"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: retrasa el diagnóstico.",
  "No: no estudia la causa.",
  "Correcta: hay signos de enfermedad sistémica.",
  "No: no informa sobre órganos internos."
 ]
},
{
 "id": "ped-c345",
 "tipo": "datos",
 "topic": "Dermatología · Mastocitosis: triptasa tras anafilaxia",
 "difficulty": "dificil",
 "src": "jacip_masto26",
 "vignette": "Niño con mastocitosis que tuvo anafilaxia y ya se recuperó. ¿Cuándo debe medirse la <span class='hy'>triptasa basal</span>?",
 "options": [
  "Seis meses después como mínimo",
  "A los 30 minutos del inicio",
  "Durante la reacción aguda",
  "24 a 48 horas tras resolverse"
 ],
 "correct": 3,
 "whyCorrect": "La triptasa basal se determina 24 a 48 horas después de la resolución clínica, porque sube transitoriamente durante la anafilaxia.",
 "pearl": "Más de 20 ng/mL es criterio menor de enfermedad sistémica.",
 "trap": "Tomar como basal una muestra de la fase aguda.",
 "cita": [
  {
   "donde": "Mastocitosis en niños (JACI In Practice, 2026), Triptasa",
   "texto": "baseline serum tryptase levels should be determined 24 to 48 hours following the clinical resolution of anaphylaxis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es necesario esperar tanto.",
  "No: sigue elevada por la reacción.",
  "No: no representa el basal.",
  "Correcta: ya refleja el valor basal."
 ]
},
{
 "id": "ped-c346",
 "tipo": "conducta",
 "topic": "Dermatología · Mastocitosis: vacunación",
 "difficulty": "residencia",
 "src": "jacip_masto26",
 "vignette": "Madre de un lactante con mastocitosis cutánea pregunta si debe <span class='hy'>suspender las vacunas</span>. ¿Qué le indicas?",
 "options": [
  "Diferir todas hasta la pubertad",
  "Vacunar según el esquema vigente",
  "Omitir las vacunas de virus vivos",
  "Vacunar solo tras biopsia de médula"
 ],
 "correct": 1,
 "whyCorrect": "Deben vacunarse según las recomendaciones locales o nacionales, porque las reacciones no son significativamente mayores; con premedicación antihistamínica y observación según el caso.",
 "pearl": "Con piel muy extensa o triptasa alta, la primera dosis conviene en entorno controlado.",
 "trap": "Retirar la vacunación por miedo a la reacción.",
 "cita": [
  {
   "donde": "Mastocitosis en niños (JACI In Practice, 2026), Vacunas",
   "texto": "Children with mastocytosis should be vaccinated according to local institutional or national recommendations"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: deja al niño desprotegido.",
  "Correcta: es la recomendación.",
  "No: no hay esa restricción.",
  "No: no se requiere biopsia."
 ]
},
{
 "id": "ped-c347",
 "tipo": "conducta",
 "topic": "Dermatología · Mastocitosis: medicamentos sin reacción previa",
 "difficulty": "residencia",
 "src": "jacip_masto26",
 "vignette": "Niño con mastocitosis que <span class='hy'>nunca ha reaccionado a ibuprofeno</span> tiene fiebre y dolor. ¿Cuál es el criterio correcto?",
 "options": [
  "Exigir pruebas preoperatorias previas",
  "Prohibir todos los antiinflamatorios",
  "No retirar el fármaco por precaución",
  "Usar solo corticoide sistémico"
 ],
 "correct": 2,
 "whyCorrect": "En niños sin reacciones previas no se recomienda suspender medicamentos ni hacer pruebas preoperatorias de rutina; sí evitar lo que ya le causó reacción.",
 "pearl": "Varios fármacos pueden liberar mediadores, pero el antecedente personal manda.",
 "trap": "Dar una lista de prohibiciones sin antecedente.",
 "cita": [
  {
   "donde": "Mastocitosis en niños (JACI In Practice, 2026), Desencadenantes",
   "texto": "it is not recommended to withhold any medications or to perform routine preoperative drug testing."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se recomiendan de rutina.",
  "No: restringe sin beneficio.",
  "Correcta: no hay razón para retirarlo.",
  "No: expone a efectos adversos."
 ]
},
{
 "id": "ped-c348",
 "tipo": "conducta",
 "topic": "Dermatología · Mastocitosis: primera línea en síntomas",
 "difficulty": "residencia",
 "src": "jacip_masto26",
 "vignette": "Escolar de 5 años con mastocitosis maculopapular y <span class='hy'>prurito y rubor frecuentes</span>. ¿Qué inicias como primera línea?",
 "options": [
  "Imatinib por vía oral",
  "Corticoide oral por varios meses",
  "Omalizumab subcutáneo mensual",
  "Antihistamínico H1 de segunda generación"
 ],
 "correct": 3,
 "whyCorrect": "En niños sintomáticos la primera línea son los antihistamínicos H1 de segunda generación y/o estabilizadores del mastocito.",
 "pearl": "La dosis puede aumentarse hasta cuatro veces la habitual.",
 "trap": "Empezar por terapias reservadas a casos refractarios.",
 "cita": [
  {
   "donde": "Mastocitosis en niños (JACI In Practice, 2026), Tratamiento",
   "texto": "In symptomatic children, the first-line therapy includes second-generation H1 antihistamines"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se reserva para enfermedad agresiva o refractaria.",
  "No: el uso prolongado daña el crecimiento.",
  "No: es para casos graves refractarios.",
  "Correcta: es la primera línea."
 ]
},
{
 "id": "ped-c349",
 "tipo": "conducta",
 "topic": "Dermatología · Mastocitosis: autoinyector de adrenalina",
 "difficulty": "dificil",
 "src": "jacip_masto26",
 "vignette": "¿En cuál de estos niños con mastocitosis cutánea se justifica <span class='hy'>prescribir autoinyector de adrenalina</span>?",
 "options": [
  "Mastocitoma solitario asintomático",
  "Forma difusa con ampollas y triptasa alta",
  "Pocas máculas sin ningún síntoma",
  "Prurito leve controlado con loratadina"
 ],
 "correct": 1,
 "whyCorrect": "Se sugiere en lesiones extensas o difusas, síntomas graves o recurrentes, anafilaxia previa, triptasa mayor de 20 ng/mL o enfermedad sistémica.",
 "pearl": "Hay que entrenar a cuidadores y prever una segunda dosis.",
 "trap": "Formular adrenalina por el solo diagnóstico.",
 "cita": [
  {
   "donde": "Mastocitosis en niños (JACI In Practice, 2026), Medicación de emergencia",
   "texto": "suggest providing an epinephrine autoinjector to children with extensive skin lesions, including those with DCM"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el riesgo es muy bajo.",
  "Correcta: reúne factores de riesgo.",
  "No: el riesgo es muy bajo.",
  "No: no tiene datos de gravedad."
 ]
},
{
 "id": "ped-c350",
 "tipo": "datos",
 "topic": "Dermatología · Mastocitosis: pronóstico",
 "difficulty": "basica",
 "src": "jacip_masto26",
 "vignette": "Los padres de un lactante con mastocitosis maculopapular polimorfa preguntan qué esperar. ¿Cuál es la evolución <span class='hy'>más habitual</span>?",
 "options": [
  "Tiende a remitir hacia la pubertad",
  "Progresa a leucemia de mastocitos",
  "Persiste igual durante toda la vida",
  "Evoluciona a linfoma cutáneo"
 ],
 "correct": 0,
 "whyCorrect": "La mastocitosis cutánea infantil suele tener un pronóstico favorable con regresión espontánea alrededor de la pubertad.",
 "pearl": "La variante monomorfa puede persistir en la edad adulta.",
 "trap": "Extrapolar el comportamiento del adulto al niño.",
 "cita": [
  {
   "donde": "Mastocitosis en niños (JACI In Practice, 2026), Pronóstico",
   "texto": "polymorphic MPCM resolves spontaneously around puberty."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el curso habitual.",
  "No: es excepcional.",
  "No: es más propio del adulto.",
  "No: no es parte de su evolución."
 ]
},
{
 "id": "ped-c351",
 "tipo": "diagnostico",
 "topic": "Cardiología · Examen cardiovascular en niños: soplo con características benignas",
 "difficulty": "basica",
 "src": "karatza_cardio25",
 "vignette": "Niña de 4 años, asintomática y con crecimiento normal. Se oye un soplo sistólico suave, <span class='hy'>vibratorio, que disminuye al ponerse de pie</span>, con segundo ruido normal. ¿Cuál es la interpretación más adecuada?",
 "options": [
  "Soplo inocente: tranquilizar sin estudios adicionales",
  "Comunicación interventricular pequeña: pedir ecocardiograma",
  "Miocardiopatía hipertrófica: restringir el ejercicio físico",
  "Soplo dudoso: radiografía y electrocardiograma de control"
 ],
 "correct": 0,
 "whyCorrect": "Niño asintomático, ruidos normales y soplo sistólico suave, vibratorio o musical que se atenúa al pasar de supino a bipedestación orientan a soplo inocente y no requiere más estudios.",
 "pearl": "Soplo inocente: sistólico, suave, musical, baja al ponerse de pie.",
 "trap": "Pedir estudios a todo soplo en un niño sano.",
 "cita": [
  {
   "donde": "Cardiopatías en la consulta pediátrica, soplo inocente",
   "texto": "If clinical features suggest an innocent heart murmur (asymptomatic child; normal heart sounds; murmur is systolic, soft, vibratory or musical in quality; murmur is suppressed when changing position from supine to standing): provide reassurance that no further investigations are required"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: reúne todas las características de benignidad.",
  "No: ese defecto da un soplo rudo, no suave y musical.",
  "No: en ella el soplo aumenta al ponerse de pie.",
  "No: sin signos de alarma no se necesitan estudios."
 ]
},
{
 "id": "ped-c352",
 "tipo": "conducta",
 "topic": "Cardiología · Examen cardiovascular en niños: soplo que obliga a remitir",
 "difficulty": "basica",
 "src": "karatza_cardio25",
 "vignette": "Niño de 7 años sin síntomas, con buen rendimiento en educación física. En el control se ausculta un <span class='hy'>soplo diastólico</span> en el borde esternal izquierdo. ¿Qué conducta corresponde?",
 "options": [
  "Tranquilizar a la familia y reauscultar el próximo año",
  "Indicar profilaxis con antibiótico y vigilar en consulta",
  "Remitir a cardiología pediátrica para evaluación",
  "Repetir el examen de pie y dar de alta si persiste igual"
 ],
 "correct": 2,
 "whyCorrect": "Un soplo diastólico es signo de alarma, igual que el holosistólico, el de intensidad 3/6 o mayor y el de timbre rudo; se remite.",
 "pearl": "Soplo diastólico en un niño: patológico hasta demostrar lo contrario.",
 "trap": "Atribuirlo a soplo inocente porque el niño está asintomático.",
 "cita": [
  {
   "donde": "Cardiopatías en la consulta pediátrica, signos de alarma",
   "texto": "intense (≥3/6) cardiac murmur, harsh quality of the murmur, a systolic click, a diastolic or holosystolic murmur"
  },
  {
   "donde": "Cardiopatías en la consulta pediátrica, remisión",
   "texto": "When there are red flags, refer for pediatric cardiology consultation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la ausencia de síntomas no vuelve benigno un soplo diastólico.",
  "No: no hay indicación de profilaxis sin diagnóstico.",
  "Correcta: el soplo diastólico es un signo de alarma.",
  "No: su persistencia obliga a estudiar, no a dar de alta."
 ]
},
{
 "id": "ped-c353",
 "tipo": "diagnostico",
 "topic": "Cardiología · Examen cardiovascular en niños: segundo ruido desdoblado y fijo",
 "difficulty": "residencia",
 "src": "karatza_cardio25",
 "vignette": "Niña de 5 años con infecciones respiratorias ocasionales. Tiene soplo sistólico suave en foco pulmonar y un <span class='hy'>segundo ruido ampliamente desdoblado y fijo</span>. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Soplo inocente de flujo pulmonar de la infancia",
  "Comunicación interauricular tipo ostium secundum",
  "Comunicación interventricular restrictiva pequeña",
  "Persistencia del conducto arterioso hemodinámica"
 ],
 "correct": 1,
 "whyCorrect": "El desdoblamiento amplio y fijo del segundo ruido es característico de la comunicación interauricular; el soplo pulmonar puede parecer inocente.",
 "pearl": "Segundo ruido desdoblado fijo = buscar comunicación interauricular.",
 "trap": "Quedarse con el soplo suave y llamarlo inocente sin oír el segundo ruido.",
 "cita": [
  {
   "donde": "Cardiopatías en la consulta pediátrica, hallazgos",
   "texto": "The physical examination features of a wide fixed split S2, systolic pulmonary flow murmur, or diastolic rumble across the tricuspid valve can be subtle"
  },
  {
   "donde": "Cardiopatías en la consulta pediátrica, parecido con el inocente",
   "texto": "The systolic pulmonary flow murmur may resemble an innocent pulmonary flow murmur"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: en el soplo inocente el segundo ruido se comporta normal.",
  "Correcta: el desdoblamiento fijo es su dato más orientador.",
  "No: produce un soplo rudo y holosistólico paraesternal.",
  "No: su soplo típico es continuo bajo la clavícula."
 ]
},
{
 "id": "ped-c354",
 "tipo": "diagnostico",
 "topic": "Cardiología · Examen cardiovascular en niños: lactante que no sube de peso",
 "difficulty": "residencia",
 "src": "karatza_cardio25",
 "vignette": "Lactante a término de 6 semanas con taquipnea al comer y poca ganancia de peso. Tiene precordio hiperactivo, <span class='hy'>soplo holosistólico rudo y retumbo diastólico mitral</span>. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Comunicación interauricular aislada de tamaño moderado",
  "Coartación de la aorta con circulación colateral extensa",
  "Comunicación interventricular grande con hiperflujo",
  "Estenosis pulmonar leve con foramen oval permeable"
 ],
 "correct": 2,
 "whyCorrect": "La comunicación interventricular grande da síntomas entre las 4 y 6 semanas, al caer la resistencia pulmonar, con soplo holosistólico rudo y retumbo mitral por hiperflujo.",
 "pearl": "Falla de medro a las 4-6 semanas con soplo holosistólico: comunicación interventricular grande.",
 "trap": "Pensar en comunicación interauricular, que rara vez descompensa tan pronto.",
 "cita": [
  {
   "donde": "Cardiopatías en la consulta pediátrica, momento de los síntomas",
   "texto": "larger VSDs tend to manifest symptoms within four to six weeks in term infants"
  },
  {
   "donde": "Cardiopatías en la consulta pediátrica, auscultación",
   "texto": "A diastolic rumble heard in the mitral area (due to functional mitral stenosis)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: suele pasar inadvertida en el lactante y no da este soplo.",
  "No: su signo principal es la diferencia de pulsos y presiones.",
  "Correcta: edad, síntomas y auscultación corresponden.",
  "No: la forma leve no causa falla de medro."
 ]
},
{
 "id": "ped-c355",
 "tipo": "diagnostico",
 "topic": "Cardiología · Examen cardiovascular en niños: recién nacido en choque sin soplo",
 "difficulty": "dificil",
 "src": "karatza_cardio25",
 "vignette": "Neonato de 10 días, dado de alta sano, ingresa pálido, taquipneico y en choque, con sospecha de sepsis. No se oye soplo y los <span class='hy'>pulsos femorales son muy débiles</span>. ¿Qué diagnóstico se debe considerar de inmediato?",
 "options": [
  "Sepsis neonatal de inicio tardío como causa única",
  "Coartación crítica de la aorta al cerrarse el ductus",
  "Error innato del metabolismo con acidosis grave",
  "Taquicardia supraventricular con bajo gasto"
 ],
 "correct": 1,
 "whyCorrect": "La coartación crítica se manifiesta entre los 7 y 14 días, al cerrarse el conducto; no tiene soplo característico y suele confundirse con sepsis. Los femorales débiles la delatan.",
 "pearl": "Choque a la segunda semana de vida: palpar femorales y pensar en lesión ductus dependiente.",
 "trap": "Tratar solo la sepsis sin revisar pulsos.",
 "cita": [
  {
   "donde": "Cardiopatías en la consulta pediátrica, presentación",
   "texto": "Infants with CoA typically become symptomatic between 7 and 14 days after birth, and they are often misdiagnosed as having sepsis"
  },
  {
   "donde": "Cardiopatías en la consulta pediátrica, sin soplo",
   "texto": "because there are no characteristic murmurs"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: puede coexistir, pero no explica los femorales débiles.",
  "Correcta: edad, choque y pulsos femorales débiles son típicos.",
  "No: no produce asimetría de pulsos.",
  "No: el caso no describe una frecuencia propia de taquiarritmia."
 ]
},
{
 "id": "ped-c356",
 "tipo": "conducta",
 "topic": "Cardiología · Examen cardiovascular en niños: presión alta en los brazos",
 "difficulty": "residencia",
 "src": "karatza_cardio25",
 "vignette": "Niño de 9 años con presión arterial elevada en ambos brazos en dos consultas. Los <span class='hy'>pulsos femorales son débiles y retrasados</span>. ¿Cuál es el siguiente paso?",
 "options": [
  "Iniciar enalapril y controlar la presión en un mes",
  "Tomar la presión en las piernas con manguito adecuado",
  "Pedir ecografía renal con Doppler antes que nada",
  "Indicar monitoreo ambulatorio de presión de 24 horas"
 ],
 "correct": 1,
 "whyCorrect": "Con presión alta en brazos y femorales débiles y retrasados, el siguiente paso es medir la presión en las piernas con un manguito apropiado para buscar coartación.",
 "pearl": "Niño hipertenso: palpar femorales y medir presión en las piernas.",
 "trap": "Buscar causa renal sin haber explorado los miembros inferiores.",
 "cita": [
  {
   "donde": "Cardiopatías en la consulta pediátrica, siguiente paso",
   "texto": "If the arm pressure is high and associated with weak and delayed femoral pulses, the next step is obtaining leg blood pressure with an appropriate-sized cuff"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: tratar sin estudiar retrasa el diagnóstico de coartación.",
  "Correcta: confirma el gradiente entre brazos y piernas.",
  "No: es útil en otras causas, pero el examen apunta a la aorta.",
  "No: ya está documentada en consulta y falta explicar los pulsos."
 ]
},
{
 "id": "ped-c357",
 "tipo": "datos",
 "topic": "Cardiología · Examen cardiovascular en niños: cuántos soplos son patológicos",
 "difficulty": "basica",
 "src": "karatza_cardio25",
 "vignette": "Una madre pregunta, angustiada, si el <span class='hy'>soplo</span> que le oyeron a su hijo sano significa que tiene una enfermedad del corazón. ¿Qué proporción de los soplos en niños representa patología cardíaca?",
 "options": [
  "Cerca del 1 %",
  "Cerca del 10 %",
  "Cerca del 30 %",
  "Cerca del 50 %"
 ],
 "correct": 0,
 "whyCorrect": "Solo alrededor del 1 % de los soplos corresponde a patología cardíaca; la tarea es reconocer los signos que distinguen ese grupo.",
 "pearl": "La gran mayoría de los soplos pediátricos son inocentes.",
 "trap": "Asumir que un soplo equivale a cardiopatía.",
 "cita": [
  {
   "donde": "Cardiopatías en la consulta pediátrica, frecuencia",
   "texto": "only 1% of heart murmurs represent cardiac pathology"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la proporción que informa la revisión.",
  "No: sobrestima varias veces la frecuencia real.",
  "No: está muy por encima de lo descrito.",
  "No: la mitad de los soplos no es patológica."
 ]
},
{
 "id": "ped-c358",
 "tipo": "diagnostico",
 "topic": "Cardiología · Examen cardiovascular en niños: cansancio, vómito y hepatomegalia",
 "difficulty": "dificil",
 "src": "karatza_cardio25",
 "vignette": "Adolescente de 13 años con vómito, dolor abdominal y fatiga tras un cuadro viral. Lo manejaron dos veces como gastroenteritis. Tiene <span class='hy'>taquicardia en reposo y hepatomegalia</span>. ¿Qué diagnóstico hay que descartar?",
 "options": [
  "Gastroenteritis viral con deshidratación persistente",
  "Apendicitis aguda de localización subhepática",
  "Insuficiencia cardíaca, por posible miocarditis",
  "Hepatitis aguda con náuseas y astenia intensas"
 ],
 "correct": 2,
 "whyCorrect": "En adolescentes la falla cardíaca se presenta a menudo con síntomas digestivos. La hepatomegalia, rara en niños, y la taquicardia en reposo la sugieren.",
 "pearl": "Vómito más taquicardia más hepatomegalia tras un virus: pensar en el corazón.",
 "trap": "Repetir el rótulo de gastroenteritis sin revisar signos vitales.",
 "cita": [
  {
   "donde": "Cardiopatías en la consulta pediátrica, síntomas digestivos",
   "texto": "Gastroenterological symptoms are more prevalent in adolescents"
  },
  {
   "donde": "Cardiopatías en la consulta pediátrica, hepatomegalia",
   "texto": "hepatomegaly can be helpful as it is uncommon in children and more specific to HF"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no explica la taquicardia en reposo con hepatomegalia.",
  "No: el cuadro no tiene dolor focal ni evolución quirúrgica.",
  "Correcta: la presentación digestiva es típica a esta edad.",
  "No: sin ictericia ni más datos no explica la taquicardia."
 ]
},
{
 "id": "ped-c359",
 "tipo": "conducta",
 "topic": "Cardiología · Examen cardiovascular en niños: dolor torácico reproducible",
 "difficulty": "residencia",
 "src": "karatza_cardio25",
 "vignette": "Niña de 12 años con dolor torácico punzante que <span class='hy'>empeora al mover el brazo y no aparece con el ejercicio</span>. Historia personal y familiar, examen físico y electrocardiograma son normales. ¿Qué conducta es apropiada?",
 "options": [
  "Tranquilizar y no solicitar estudios adicionales",
  "Pedir ecocardiograma antes de autorizar deporte",
  "Medir troponina seriada en el servicio de urgencias",
  "Colocar Holter de 24 horas y restringir actividad"
 ],
 "correct": 0,
 "whyCorrect": "Con dolor de características no cardíacas y antecedentes, examen y electrocardiograma normales se puede excluir patología cardíaca y basta tranquilizar.",
 "pearl": "Dolor torácico pediátrico: casi nunca cardíaco si historia, examen y ECG son normales.",
 "trap": "Escalar estudios por el temor que genera el síntoma.",
 "cita": [
  {
   "donde": "Cardiopatías en la consulta pediátrica, exclusión",
   "texto": "cardiac pathology is excluded when the patient’s personal and family history, physical examination, and ECG are normal"
  },
  {
   "donde": "Cardiopatías en la consulta pediátrica, dolor no cardíaco",
   "texto": "pain with motion/cough, bilateral distribution, non-exertional chest pain"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: el patrón es musculoesquelético y todo es normal.",
  "No: no hay signo de alarma que lo justifique.",
  "No: no hay sospecha de isquemia ni de miocarditis.",
  "No: no hay palpitaciones ni síncope que motiven monitoreo."
 ]
},
{
 "id": "ped-c360",
 "tipo": "conducta",
 "topic": "Cardiología · Examen cardiovascular en niños: lectura automática del electrocardiograma",
 "difficulty": "dificil",
 "src": "karatza_cardio25",
 "vignette": "Niño de 11 años evaluado antes de ingresar a un equipo, con un tío fallecido súbitamente a los 30 años. El <span class='hy'>equipo de electrocardiografía imprime «normal»</span>. ¿Qué corresponde hacer?",
 "options": [
  "Autorizar el deporte con base en el informe automático",
  "Repetir el trazo hasta que dos informes automáticos coincidan",
  "Que lo lea un médico entrenado y remitir a cardiología",
  "Autorizar solo deporte no competitivo sin más estudios"
 ],
 "correct": 2,
 "whyCorrect": "El analizador computarizado no es confiable en niños, y el antecedente de muerte súbita familiar antes de los 50 años obliga a valoración por cardiología pediátrica.",
 "pearl": "En niños, el electrocardiograma lo lee una persona entrenada.",
 "trap": "Confiar en la etiqueta automática del equipo.",
 "cita": [
  {
   "donde": "Cardiopatías en la consulta pediátrica, lectura",
   "texto": "The computer analyzer of the ECG should not be used, as it is unreliable in children"
  },
  {
   "donde": "Cardiopatías en la consulta pediátrica, antecedente familiar",
   "texto": "A positive response to one of the above questions should prompt further investigation by a pediatric cardiologist"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el informe automático no es confiable a esta edad.",
  "No: repetir la lectura de máquina no corrige su limitación.",
  "Correcta: lectura experta y estudio por el antecedente familiar.",
  "No: el riesgo familiar exige estudio antes de decidir."
 ]
},
{
 "id": "ped-c361",
 "tipo": "conducta",
 "topic": "Neonatología · Sífilis congénita: muestra para el recién nacido",
 "difficulty": "basica",
 "src": "cdc_its21",
 "vignette": "Nace el hijo de una mujer con <span class='hy'>pruebas treponémica y no treponémica reactivas</span> en el embarazo. ¿Qué muestra y examen se piden al neonato?",
 "options": [
  "RPR o VDRL cuantitativo en suero del neonato",
  "RPR o VDRL cuantitativo en sangre del cordón",
  "Prueba treponémica en suero del recién nacido",
  "IgM antitreponema comercial en sangre capilar"
 ],
 "correct": 0,
 "whyCorrect": "Se pide una prueba no treponémica cuantitativa en suero del neonato, del mismo tipo que la materna. El cordón puede contaminarse con sangre materna y la gelatina de Wharton dar falsos negativos.",
 "pearl": "Neonato expuesto: no treponémica en su propio suero, igual a la de la madre.",
 "trap": "Usar sangre de cordón o una prueba treponémica.",
 "cita": [
  {
   "donde": "Guía CDC de ITS, sífilis congénita: muestra",
   "texto": "should be evaluated with a quantitative nontreponemal serologic test (RPR or VDRL) performed on the neonate’s serum because umbilical cord blood can become contaminated with maternal blood"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la prueba y la muestra recomendadas.",
  "No: el cordón puede dar resultados falsos.",
  "No: los anticuerpos maternos pueden persistir más de 15 meses.",
  "No: las pruebas de IgM comerciales no se recomiendan."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c362",
 "tipo": "conducta",
 "topic": "Neonatología · Sífilis congénita: evaluación del caso muy probable",
 "difficulty": "residencia",
 "src": "cdc_its21",
 "vignette": "Recién nacido con <span class='hy'>hepatoesplenomegalia, rinitis y exantema</span>; la madre tiene serología reactiva sin tratamiento. Además de iniciar penicilina, ¿qué evaluación se recomienda?",
 "options": [
  "LCR, hemograma con plaquetas y radiografías de huesos largos",
  "Solo repetir la serología a los tres meses de edad",
  "Prueba treponémica del neonato y ecografía cerebral",
  "Hemocultivos y radiografía de tórax como único estudio"
 ],
 "correct": 0,
 "whyCorrect": "En la sífilis congénita probada o muy probable se estudian el LCR (VDRL, células y proteínas), el hemograma con diferencial y plaquetas, y las radiografías de huesos largos, más lo que indique la clínica.",
 "pearl": "Neonato con signos: LCR, hemograma y huesos largos.",
 "trap": "Tratar sin evaluar compromiso neurológico, óseo y hematológico.",
 "cita": [
  {
   "donde": "Guía CDC de ITS, sífilis congénita: evaluación",
   "texto": "CSF analysis for VDRL, cell count, and protein"
  },
  {
   "donde": "Guía CDC de ITS, sífilis congénita: huesos y hemograma",
   "texto": "Long-bone radiographs"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la evaluación mínima recomendada.",
  "No: el neonato con signos requiere estudio inmediato.",
  "No: la treponémica neonatal no es interpretable.",
  "No: no evalúa líquido cefalorraquídeo ni huesos."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c363",
 "tipo": "datos",
 "topic": "Neonatología · Sífilis congénita: tratamiento de la infección muy probable",
 "difficulty": "residencia",
 "src": "cdc_its21",
 "vignette": "Neonato de <span class='hy'>3 días de vida</span> y 3 kg con examen compatible con sífilis congénita. ¿Qué esquema de penicilina G cristalina corresponde?",
 "options": [
  "25.000 U/kg IV cada 24 horas, total 5 días",
  "50.000 U/kg IM en una dosis única de benzatínica",
  "50.000 U/kg IV cada 12 horas, total 10 días",
  "100.000 U/kg IV cada 4 horas, total 21 días"
 ],
 "correct": 2,
 "whyCorrect": "Se administran 100.000 a 150.000 U/kg al día, como 50.000 U/kg por dosis cada 12 horas en los primeros 7 días de vida y cada 8 horas después, hasta completar 10 días.",
 "pearl": "Primera semana: 50.000 U/kg cada 12 h; luego cada 8 h; 10 días.",
 "trap": "Usar benzatínica en dosis única en una infección probada.",
 "cita": [
  {
   "donde": "Guía CDC de ITS, sífilis congénita: esquema",
   "texto": "administered as 50,000 units/kg body weight/dose by IV every 12 hours during the first 7 days of life and every 8 hours thereafter for a total of 10 days"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: dosis, intervalo y duración son insuficientes.",
  "No: la dosis única no basta en infección probada.",
  "Correcta: dosis e intervalo de la primera semana.",
  "No: excede la frecuencia y la duración recomendadas."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c364",
 "tipo": "conducta",
 "topic": "Neonatología · Sífilis congénita: dosis omitidas",
 "difficulty": "residencia",
 "src": "cdc_its21",
 "vignette": "Neonato en tratamiento con penicilina G cristalina por sífilis congénita. Por falta del medicamento se <span class='hy'>interrumpe durante dos días</span> en el día 6. ¿Qué se debe hacer?",
 "options": [
  "Reiniciar el esquema completo desde el primer día",
  "Continuar y añadir dos días al final del esquema",
  "Completar con una dosis única de benzatínica",
  "Suspender si la serología ya muestra descenso"
 ],
 "correct": 0,
 "whyCorrect": "Si se pierde más de un día de tratamiento, debe reiniciarse el curso completo.",
 "pearl": "Más de un día sin penicilina: volver a empezar.",
 "trap": "Sumar los días perdidos al final.",
 "cita": [
  {
   "donde": "Guía CDC de ITS, sífilis congénita: interrupción",
   "texto": "If >1 day of therapy is missed, the entire course should be restarted."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: la interrupción obliga a reiniciar.",
  "No: no garantiza niveles sostenidos del antibiótico.",
  "No: no reemplaza el curso parenteral completo.",
  "No: la serología no define suspender antes de tiempo."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c365",
 "tipo": "conducta",
 "topic": "Neonatología · Sífilis congénita: prueba rápida al parto sin control prenatal",
 "difficulty": "dificil",
 "src": "cdc_its21",
 "vignette": "Gestante que <span class='hy'>no tuvo control prenatal</span> llega en trabajo de parto y su prueba treponémica rápida es reactiva. El neonato luce sano. ¿Qué conducta corresponde con el recién nacido?",
 "options": [
  "Esperar la confirmación materna antes de actuar",
  "Evaluarlo y tratarlo sin esperar la confirmación",
  "Dar de alta y citar para serología a los tres meses",
  "Aplicar benzatínica única sin ningún estudio"
 ],
 "correct": 1,
 "whyCorrect": "Hay que confirmar con pruebas de laboratorio, pero el resultado no debe retrasar la evaluación ni el curso de 10 días de penicilina del neonato.",
 "pearl": "Sin control prenatal y rápida reactiva: estudiar y tratar ya.",
 "trap": "Aplazar el manejo del neonato hasta tener la confirmatoria.",
 "cita": [
  {
   "donde": "Guía CDC de ITS, sífilis congénita: prueba rápida",
   "texto": "results should not delay evaluation and treatment of the neonate. These neonates should be evaluated and treated with a 10-day course of penicillin"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el resultado no debe retrasar el manejo.",
  "Correcta: se evalúa y se da el curso de 10 días.",
  "No: deja sin tratar una posible infección.",
  "No: se requiere evaluación y curso completo."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c366",
 "tipo": "conducta",
 "topic": "Neonatología · Sífilis congénita: desabastecimiento de penicilina cristalina",
 "difficulty": "dificil",
 "src": "cdc_its21",
 "vignette": "Neonato con <span class='hy'>signos clínicos</span> de sífilis congénita en un hospital donde la penicilina G cristalina intravenosa está escasa. ¿Cuál es la alternativa preferida para completar las dosis?",
 "options": [
  "Penicilina G procaínica intramuscular diaria",
  "Penicilina G benzatínica en una sola aplicación",
  "Azitromicina oral durante diez días seguidos",
  "Ampicilina intravenosa como único antibiótico"
 ],
 "correct": 0,
 "whyCorrect": "Si la penicilina IV es limitada, se sustituyen algunas o todas las dosis diarias por penicilina G procaínica 50.000 U/kg IM al día durante 10 días. La ceftriaxona queda para cuando no hay cristalina ni procaínica.",
 "pearl": "Sin cristalina: procaínica; ceftriaxona solo si faltan ambas.",
 "trap": "Cambiar a benzatínica en un neonato con signos.",
 "cita": [
  {
   "donde": "Guía CDC de ITS, sífilis congénita: desabastecimiento",
   "texto": "If IV penicillin G is limited, substitute some or all daily doses with procaine penicillin G"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la sustitución recomendada.",
  "No: no basta en un neonato con signos clínicos.",
  "No: no es una alternativa para sífilis congénita.",
  "No: los datos no respaldan tratar solo con ampicilina."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c367",
 "tipo": "conducta",
 "topic": "Neonatología · Sífilis congénita: madre tratada antes del embarazo",
 "difficulty": "dificil",
 "src": "cdc_its21",
 "vignette": "Neonato sano con RPR 1:2. La madre fue tratada adecuadamente <span class='hy'>dos años antes de embarazarse</span> y mantuvo RPR 1:2 estable antes, durante la gestación y al parto. El seguimiento está garantizado. ¿Qué corresponde?",
 "options": [
  "Sin tratamiento y control serológico hasta negativizar",
  "Penicilina G cristalina intravenosa durante diez días",
  "Punción lumbar y radiografías antes de decidir",
  "Prueba treponémica neonatal para definir la conducta"
 ],
 "correct": 0,
 "whyCorrect": "Es sífilis congénita improbable: no requiere evaluación ni tratamiento, pero un neonato con prueba reactiva se sigue hasta que se negativice.",
 "pearl": "Madre serofast y tratada antes del embarazo: solo seguimiento.",
 "trap": "Tratar la serología baja y estable como infección activa.",
 "cita": [
  {
   "donde": "Guía CDC de ITS, sífilis congénita: sin tratamiento",
   "texto": "No treatment is required. However, any neonate with reactive nontreponemal tests should be followed serologically to ensure the nontreponemal test returns to negative"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: basta el seguimiento serológico.",
  "No: no hay criterios de infección en el neonato.",
  "No: no se recomienda evaluación en este escenario.",
  "No: es difícil de interpretar por anticuerpos maternos."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c368",
 "tipo": "conducta",
 "topic": "Neonatología · Sífilis congénita: serología que persiste a los seis meses",
 "difficulty": "dificil",
 "src": "cdc_its21",
 "vignette": "Lactante no tratado al nacer por considerarse la infección improbable. A los <span class='hy'>6 meses el RPR sigue reactivo</span>. ¿Qué conducta sigue?",
 "options": [
  "Esperar hasta los 18 meses sin intervenir",
  "Considerar que está infectado y tratarlo",
  "Medir anticuerpos treponémicos y decidir",
  "Dar de alta: son anticuerpos de la madre"
 ],
 "correct": 1,
 "whyCorrect": "En el neonato no tratado el título debe bajar a los 3 meses y ser no reactivo a los 6. Si sigue reactivo, probablemente está infectado y debe tratarse.",
 "pearl": "RPR reactivo a los 6 meses en un no tratado: tratar.",
 "trap": "Seguir atribuyendo la reactividad a la madre.",
 "cita": [
  {
   "donde": "Guía CDC de ITS, sífilis congénita: seguimiento",
   "texto": "if the nontreponemal test is still reactive, the infant is likely infected and should be treated."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: retrasa el tratamiento de una infección probable.",
  "Correcta: la persistencia indica infección del lactante.",
  "No: la treponémica puede persistir por IgG materna.",
  "No: a esta edad ya no se explica por paso materno."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c369",
 "tipo": "conducta",
 "topic": "Neonatología · Sífilis congénita: alergia a la penicilina",
 "difficulty": "residencia",
 "src": "cdc_its21",
 "vignette": "Neonato con sífilis congénita probada desarrolla una reacción atribuida a la penicilina. ¿Cuál es la conducta recomendada?",
 "options": [
  "Cambiar a eritromicina oral durante dos semanas",
  "Desensibilizar y continuar con penicilina G",
  "Sustituir por ampicilina en la misma dosis",
  "Pasar a una dosis única de ceftriaxona"
 ],
 "correct": 1,
 "whyCorrect": "El neonato que necesita tratamiento y es alérgico debe desensibilizarse y tratarse con penicilina G; los datos sobre otros antimicrobianos son insuficientes.",
 "pearl": "Sífilis congénita y alergia: desensibilizar.",
 "trap": "Cambiar de antibiótico por comodidad.",
 "cita": [
  {
   "donde": "Guía CDC de ITS, sífilis congénita: alergia",
   "texto": "should be desensitized and then treated with penicillin G"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay respaldo para macrólidos en este caso.",
  "Correcta: la penicilina sigue siendo el tratamiento.",
  "No: no hay datos suficientes para sustituirla.",
  "No: una dosis única de ceftriaxona es inadecuada."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c370",
 "tipo": "conducta",
 "topic": "Neonatología · Sífilis congénita: seguimiento del tratado después del mes",
 "difficulty": "dificil",
 "src": "cdc_its21",
 "vignette": "Niña tratada por sífilis congénita a los 3 meses. Tras <span class='hy'>18 meses de control</span>, el RPR apenas ha bajado de 1:32 a 1:16. ¿Qué se debe hacer?",
 "options": [
  "Repetir la prueba treponémica para confirmar curación",
  "Reevaluar con LCR y retratar con penicilina parenteral",
  "Continuar la observación sin cambios hasta los cinco años",
  "Cerrar el seguimiento porque el título ya descendió"
 ],
 "correct": 1,
 "whyCorrect": "Si los títulos no caen cuatro veces a los 12 a 18 meses, se reevalúa, incluido el LCR, se trata 10 días con penicilina G parenteral y se consulta a un experto.",
 "pearl": "Descenso menor de cuatro veces a los 12-18 meses: fracaso serológico.",
 "trap": "Tomar cualquier descenso como respuesta suficiente.",
 "cita": [
  {
   "donde": "Guía CDC de ITS, sífilis congénita: fracaso serológico",
   "texto": "do not decrease fourfold after 12–18 months, the infant or child should be evaluated (e.g., CSF examination), treated with a 10-day course of parenteral penicillin G"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: las treponémicas persisten y no miden respuesta.",
  "Correcta: no alcanzó el descenso de cuatro veces.",
  "No: retrasa el tratamiento de un fracaso.",
  "No: bajar una dilución no es respuesta adecuada."
 ],
 "estado": "pendiente"
},
{
 "id": "ped-c371",
 "tipo": "conducta",
 "topic": "Neonatología · Tamizaje neonatal: toma antes de las 48 horas",
 "difficulty": "residencia",
 "src": "res117_26",
 "vignette": "Recién nacido por parto vaginal que egresa temprano de una zona rural y no podrá regresar. Se quiere tomar la muestra de talón antes de las 48 horas. ¿Cuál es el <span class='hy'>requisito mínimo</span> para hacerlo?",
 "options": [
  "6 horas de vida y primera micción",
  "12 horas de vida y una toma de calostro",
  "24 horas de vida y tres tomas de alimentación",
  "36 horas de vida y ayuno de tres horas"
 ],
 "correct": 2,
 "whyCorrect": "Si no se puede garantizar la toma entre 48 y 72 horas, se puede tomar con mínimo 24 horas de nacido y tres tomas completas, registrando la razón; hay más falsos resultados.",
 "pearl": "Antes de 48 horas: al menos 24 horas y tres tomas.",
 "trap": "Tomar la muestra sin que el niño haya comido.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, toma temprana",
   "texto": "mínimo 24 horas del nacimiento y tres tomas completas de alimentación"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es demasiado temprano y sin alimentación.",
  "No: ni la edad ni las tomas son suficientes.",
  "Correcta: son las dos condiciones exigidas.",
  "No: el ayuno favorece falsos negativos."
 ]
},
{
 "id": "ped-c372",
 "tipo": "diagnostico",
 "topic": "Neonatología · Tamizaje neonatal: TSH de talón en el prematuro",
 "difficulty": "residencia",
 "src": "res117_26",
 "vignette": "Recién nacido de <span class='hy'>34 semanas</span> con TSH en sangre de talón de 8 µUI/mL. ¿Cómo se interpreta?",
 "options": [
  "Tamizaje positivo: el corte en pretérmino es mayor de 6",
  "Tamizaje negativo: el corte es mayor de 10",
  "Diagnóstico confirmado: iniciar levotiroxina sin más estudios",
  "Muestra inválida por tratarse de un prematuro"
 ],
 "correct": 0,
 "whyCorrect": "El punto de corte en talón es mayor de 6 µUI/mL en pretérmino y mayor de 10 en el nacido a término; un positivo debe confirmarse.",
 "pearl": "TSH de talón: >6 pretérmino, >10 a término.",
 "trap": "Aplicar el corte del término a un prematuro.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, puntos de corte",
   "texto": "Talón > 6 uUI/ml en RN pretérmino y > 10 uUI/ml en RN a término"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: supera el corte del pretérmino.",
  "No: ese corte es del recién nacido a término.",
  "No: un tamizaje no confirma ni autoriza tratar.",
  "No: la prematuridad no invalida la muestra."
 ]
},
{
 "id": "ped-c373",
 "tipo": "conducta",
 "topic": "Neonatología · Tamizaje neonatal: segunda muestra en el prematuro",
 "difficulty": "basica",
 "src": "res117_26",
 "vignette": "Prematuro de 33 semanas con <span class='hy'>primer tamizaje de TSH negativo</span>. ¿Qué sigue respecto al hipotiroidismo congénito?",
 "options": [
  "Repetir la TSH en talón a las 2 semanas de vida",
  "Dar de alta del programa porque fue negativo",
  "Medir T4 libre en suero a los 6 meses",
  "Repetir la TSH en talón a los 5 días de vida"
 ],
 "correct": 0,
 "whyCorrect": "En los prematuros (menos de 37 semanas) se indica retamizaje con TSH a las 2 semanas del nacimiento.",
 "pearl": "Prematuro: retamizaje de TSH a las 2 semanas.",
 "trap": "Cerrar el estudio con una sola muestra.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, retamizaje",
   "texto": "se indica el retamizaje con TSH a las 2 semanas del nacimiento."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el segundo paso obligatorio.",
  "No: un negativo inicial no basta en el prematuro.",
  "No: es tardío y no es el método indicado.",
  "No: ese plazo es para gemelos monocoriónicos a término."
 ]
},
{
 "id": "ped-c374",
 "tipo": "datos",
 "topic": "Neonatología · Tamizaje neonatal: gemelos monocoriónicos",
 "difficulty": "dificil",
 "src": "res117_26",
 "vignette": "Gemelos <span class='hy'>monocoriónicos</span> nacidos a término tienen TSH de talón negativa. ¿Cuándo corresponde el retamizaje?",
 "options": [
  "A los 5 días de nacidos",
  "A las 2 semanas de nacidos",
  "Al mes de nacidos",
  "No requieren otra muestra"
 ],
 "correct": 0,
 "whyCorrect": "En los gemelos monocoriónicos a término el retamizaje se indica a los 5 días del nacimiento.",
 "pearl": "Monocoriónicos a término: retamizaje al quinto día.",
 "trap": "Confundir el plazo con el del prematuro.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, retamizaje de gemelos",
   "texto": "Para los recién nacidos gemelos monocoriónicos a término, el retamizaje se indica a los 5 días de nacimiento."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el plazo definido.",
  "No: es el plazo de los prematuros.",
  "No: no es el plazo de la norma.",
  "No: son uno de los grupos que se retamizan."
 ]
},
{
 "id": "ped-c375",
 "tipo": "conducta",
 "topic": "Neonatología · Tamizaje neonatal: prematuro extremo",
 "difficulty": "dificil",
 "src": "res117_26",
 "vignette": "Nace un niño de <span class='hy'>26 semanas</span>. ¿Cómo se realiza el tamizaje de hipotiroidismo congénito?",
 "options": [
  "Muestra de talón a las 72 horas, sin usar cordón",
  "Muestra de cordón al nacer, sin talón",
  "Muestra de talón dentro de las primeras 24 horas y otra de cordón",
  "Se difiere hasta las 40 semanas corregidas"
 ],
 "correct": 0,
 "whyCorrect": "En prematuros extremos (menos de 28 semanas) no se recomienda la muestra de cordón; se toma sangre de talón a las 72 horas.",
 "pearl": "Menor de 28 semanas: talón a las 72 horas.",
 "trap": "Usar la muestra de cordón como en el niño a término.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, prematuro extremo",
   "texto": "no se recomienda el tamizaje por muestra de sangre del cordón umbilical, y debe realizarse a las 72 horas del nacimiento"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es lo que define la norma.",
  "No: el cordón no se recomienda en este grupo.",
  "No: es demasiado pronto y poco confiable.",
  "No: retrasa un diagnóstico tratable."
 ]
},
{
 "id": "ped-c376",
 "tipo": "conducta",
 "topic": "Neonatología · Tamizaje neonatal: muestra de cordón",
 "difficulty": "basica",
 "src": "res117_26",
 "vignette": "En la sala de partos se va a tomar la muestra de cordón para TSH. ¿Cuál es la <span class='hy'>forma correcta</span>?",
 "options": [
  "Antes de 20 minutos y sin usar el lado placentario",
  "Antes de 2 horas y del lado placentario",
  "Antes de 20 minutos, exprimiendo la placenta",
  "Después del alumbramiento, sin límite de tiempo"
 ],
 "correct": 0,
 "whyCorrect": "La muestra de cordón se toma máximo 20 minutos después del nacimiento y por ningún motivo del lado placentario.",
 "pearl": "Cordón: en 20 minutos y nunca del lado placentario.",
 "trap": "Recoger sangre de la placenta.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, muestra de cordón",
   "texto": "debe hacerse en un tiempo no mayor a 20 minutos posterior al nacimiento del niño o niña y por ningún motivo se debe tomar del lado placentario"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: respeta tiempo y sitio.",
  "No: excede el tiempo y usa el lado prohibido.",
  "No: exprimir la placenta contamina la muestra.",
  "No: hay un tiempo máximo definido."
 ]
},
{
 "id": "ped-c377",
 "tipo": "conducta",
 "topic": "Neonatología · Tamizaje neonatal: transfusión previa a la muestra",
 "difficulty": "dificil",
 "src": "res117_26",
 "vignette": "A un recién nacido se le tomó la muestra de talón <span class='hy'>pocas horas después de una transfusión</span>; la fenilalanina salió normal. ¿Qué procede?",
 "options": [
  "Repetir el tamizaje a los 7 a 10 días",
  "Aceptar el resultado como definitivo",
  "Repetir la muestra al día siguiente",
  "Repetir solo si aparecen síntomas"
 ],
 "correct": 0,
 "whyCorrect": "Se evita tomar la muestra en las 48 a 72 horas después de transfundir; si ya se tomó, se repite a los 7 a 10 días.",
 "pearl": "Transfundido y ya muestreado: repetir en 7 a 10 días.",
 "trap": "Confiar en un resultado normal con sangre del donante.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, transfusión",
   "texto": "Si ya se realizó la toma, repetir el tamizaje a los 7 a 10 días."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: evita un falso negativo por dilución.",
  "No: la sangre transfundida puede ocultar la enfermedad.",
  "No: aún persiste el efecto de la transfusión.",
  "No: el daño neurológico precede a los síntomas."
 ]
},
{
 "id": "ped-c378",
 "tipo": "conducta",
 "topic": "Neonatología · Tamizaje neonatal: nutrición parenteral",
 "difficulty": "residencia",
 "src": "res117_26",
 "vignette": "Recién nacido en cuidado intensivo con <span class='hy'>nutrición parenteral total</span> cumple la edad para el tamizaje metabólico. ¿Cuál es la conducta?",
 "options": [
  "Tomar la muestra y repetirla al iniciar vía enteral",
  "Esperar a suspender la parenteral para la primera toma",
  "Tomar una sola muestra ahora y darla por definitiva si es normal",
  "Suspender la parenteral durante una semana"
 ],
 "correct": 0,
 "whyCorrect": "Con nutrición parenteral total se toma la muestra inicial y se repite cuando se introduzca la alimentación enteral.",
 "pearl": "Parenteral: tomar ahora y repetir con la enteral.",
 "trap": "Aplazar la primera muestra y perder oportunidad.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, nutrición parenteral",
   "texto": "Tomar muestra inicial y repetir cuando se introduzcaalimentación enteral."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: no pierde tiempo y corrige la interferencia.",
  "No: retrasa el diagnóstico de enfermedades graves.",
  "No: puede haber falsos positivos o negativos.",
  "No: pone en riesgo la nutrición del paciente."
 ]
},
{
 "id": "ped-c379",
 "tipo": "diagnostico",
 "topic": "Neonatología · Tamizaje neonatal: 17-hidroxiprogesterona según el peso",
 "difficulty": "avanzada",
 "src": "res117_26",
 "vignette": "Recién nacido de <span class='hy'>1800 g</span> con 17-hidroxiprogesterona de 150 nmol/L en sangre de talón. ¿Cómo se interpreta?",
 "options": [
  "Negativo: el corte aquí es 180",
  "Positivo: supera el corte de 80",
  "Hiperplasia suprarrenal confirmada",
  "No interpretable por el bajo peso"
 ],
 "correct": 0,
 "whyCorrect": "Los cortes dependen del peso: mayor de 250 nmol/L con menos de 1500 g, mayor de 180 entre 1500 y 2499 g y mayor de 80 desde 2500 g.",
 "pearl": "17-OHP: el corte sube cuando baja el peso.",
 "trap": "Usar el corte del niño de peso normal.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, puntos de corte por peso",
   "texto": "Recién nacidos <1.500g: > 250nmol/L Recién nacidos entre 1.500g a 2.499g: > 180nmol/L"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: está por debajo de 180.",
  "No: ese corte es para 2500 g o más.",
  "No: el valor no es positivo ni hay prueba sérica.",
  "No: hay un corte definido para ese peso."
 ]
},
{
 "id": "ped-c380",
 "tipo": "conducta",
 "topic": "Neonatología · Tamizaje neonatal: confirmación de hiperplasia suprarrenal",
 "difficulty": "avanzada",
 "src": "res117_26",
 "vignette": "Niña con tamizaje positivo; la <span class='hy'>17-hidroxiprogesterona sérica es de 5 ng/mL</span> y está estable. ¿Cuál es el paso siguiente?",
 "options": [
  "Remitir a endocrinología para estímulo con ACTH",
  "Descartar la enfermedad y suspender el seguimiento",
  "Iniciar hidrocortisona sin más estudios",
  "Repetir el tamizaje de talón en un mes"
 ],
 "correct": 0,
 "whyCorrect": "Un valor sérico de 2 a 9,9 ng/mL no es concluyente: se remite a endocrinología pediátrica para prueba de estímulo con ACTH.",
 "pearl": "17-OHP sérica 2–9,9: zona gris, prueba de ACTH.",
 "trap": "Tratar o descartar con un valor intermedio.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, confirmación",
   "texto": "2 ng/ml a 9,9 ng/mlRemitir a endocrinología pediátrica para valoración y estudios adicionales (requiere realizar prueba de estímulo con ACTH)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el manejo del resultado no concluyente.",
  "No: se descarta con valores menores de 2.",
  "No: el tratamiento inmediato es para valores más altos.",
  "No: el tamizaje no sirve para confirmar."
 ]
},
{
 "id": "ped-c381",
 "tipo": "diagnostico",
 "topic": "Neonatología · Tamizaje neonatal: grado del déficit de biotinidasa",
 "difficulty": "dificil",
 "src": "res117_26",
 "vignette": "Lactante con tamizaje positivo tiene <span class='hy'>actividad sérica de biotinidasa del 18 %</span>. ¿Cómo se clasifica?",
 "options": [
  "Déficit parcial",
  "Déficit total",
  "Actividad normal",
  "Portador sano"
 ],
 "correct": 0,
 "whyCorrect": "En la prueba confirmatoria, menos del 10 % es déficit total o grave y entre 10 y 30 % es déficit parcial o leve.",
 "pearl": "Biotinidasa: <10 % total; 10–30 % parcial.",
 "trap": "Llamar normal a cualquier actividad detectable.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, biotinidasa",
   "texto": "< 10% déficit total o grave, entre 10-30% déficit parcial o leve."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: está entre 10 y 30 %.",
  "No: exige menos del 10 %.",
  "No: está por debajo de 30 %.",
  "No: no corresponde a la categoría de la prueba."
 ]
},
{
 "id": "ped-c382",
 "tipo": "conducta",
 "topic": "Neonatología · Tamizaje neonatal: hemoglobinopatía tras transfusión",
 "difficulty": "avanzada",
 "src": "res117_26",
 "vignette": "Neonato con posible drepanocitosis <span class='hy'>recibió glóbulos rojos</span> antes de la prueba confirmatoria. ¿Qué se debe hacer?",
 "options": [
  "Usar pruebas de ADN o aplazar al menos cuatro meses",
  "Hacer electroforesis la semana siguiente",
  "Aplicar una prueba de solubilidad",
  "Descartar la enfermedad si no hay HbS"
 ],
 "correct": 0,
 "whyCorrect": "La electroforesis después de transfundir puede errar; se usan pruebas de ADN o se pospone al menos cuatro meses.",
 "pearl": "Transfundido: ADN o esperar cuatro meses.",
 "trap": "Repetir pronto la electroforesis con sangre del donante.",
 "cita": [
  {
   "donde": "Resolución 117 de 2026, tamizaje neonatal, transfusión y hemoglobinas",
   "texto": "el diagnóstico de SCD debe utilizar pruebas de ADN o posponerse durante al menos cuatro meses después de la transfusión."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: evita interferencia de la sangre transfundida.",
  "No: la hemoglobina del donante aún predomina.",
  "No: no es válida con tanta hemoglobina fetal.",
  "No: la ausencia puede ser artefacto."
 ]
},
{
 "id": "ped-c383",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Neonatología · Ductus arterioso persistente: confirmar la repercusión",
 "difficulty": "basica",
 "src": "aap_dap25",
 "vignette": "Prematuro de 27 semanas con soplo y pulsos amplios al quinto día. ¿Qué examen se necesita para <span class='hy'>confirmar el ductus y saber si repercute</span>?",
 "options": [
  "Ecocardiografía",
  "Radiografía de tórax",
  "Péptido natriurético",
  "Electrocardiograma"
 ],
 "correct": 0,
 "whyCorrect": "La ecocardiografía es esencial para confirmar el ductus y valorar su importancia hemodinámica.",
 "pearl": "Ductus del prematuro: ecocardiografía.",
 "trap": "Tratar solo por el soplo.",
 "cita": [
  {
   "donde": "Informe clínico de la AAP sobre ductus en prematuros, resumen, diagnóstico",
   "texto": "Echocardiography is essential for confirming the presence of a PDA and assessing hemodynamic significance."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: confirma y mide la repercusión.",
  "No: muestra signos indirectos e inespecíficos.",
  "No: apoya, pero no confirma ni caracteriza.",
  "No: no visualiza el conducto."
 ]
},
{
 "id": "ped-c384",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Neonatología · Ductus arterioso persistente: tratamiento precoz",
 "difficulty": "residencia",
 "src": "aap_dap25",
 "vignette": "Prematuro de 26 semanas con ductus permeable en el ecocardiograma del <span class='hy'>tercer día de vida</span>, sin inestabilidad grave. ¿Qué conducta se recomienda?",
 "options": [
  "Manejo expectante con seguimiento",
  "Ibuprofeno profiláctico desde ya",
  "Ligadura quirúrgica temprana",
  "Cierre por cateterismo en la primera semana"
 ],
 "correct": 0,
 "whyCorrect": "El cierre médico profiláctico o antes de las 2 semanas no mostró beneficio frente al manejo expectante y no se recomienda.",
 "pearl": "Antes de 2 semanas: no cerrar de rutina.",
 "trap": "Cerrar todo ductus apenas se ve.",
 "cita": [
  {
   "donde": "Informe clínico de la AAP sobre ductus en prematuros, resumen, cierre temprano",
   "texto": "indicate the lack of benefits of prophylactic or early (<2 weeks of age) medical closure of PDA as compared with expectant management, and they are, therefore, not recommended."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es lo que sostiene la evidencia actual.",
  "No: la profilaxis no mejora los desenlaces.",
  "No: los procedimientos no son primera línea.",
  "No: no hay beneficio y agrega riesgo."
 ]
},
{
 "id": "ped-c385",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Neonatología · Ductus arterioso persistente: fármacos para el cierre médico",
 "difficulty": "residencia",
 "src": "aap_dap25",
 "vignette": "Prematuro de 3 semanas con ductus hemodinámicamente significativo en quien se decide cierre farmacológico. ¿Cuáles son <span class='hy'>las opciones reconocidas</span>?",
 "options": [
  "Ibuprofeno o paracetamol",
  "Prostaglandina E1 o sildenafil",
  "Furosemida o digoxina",
  "Dexametasona o cafeína"
 ],
 "correct": 0,
 "whyCorrect": "El cierre médico del ductus significativo se hace con ibuprofeno o paracetamol.",
 "pearl": "Cierre médico: ibuprofeno o paracetamol.",
 "trap": "Dar prostaglandina, que mantiene el ductus abierto.",
 "cita": [
  {
   "donde": "Informe clínico de la AAP sobre ductus en prematuros, resumen, fármacos",
   "texto": "Medical closure of a PDA using ibuprofen or acetaminophen is an option for a hemodynamically significant PDA (hsPDA)."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: son los fármacos reconocidos.",
  "No: la prostaglandina mantiene abierto el conducto.",
  "No: manejan síntomas, no cierran el ductus.",
  "No: tienen otras indicaciones neonatales."
 ]
},
{
 "id": "ped-c386",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Neonatología · Ductus arterioso persistente: fracaso del tratamiento médico",
 "difficulty": "dificil",
 "src": "aap_dap25",
 "vignette": "Lactante prematuro con ductus significativo que <span class='hy'>persiste pese a dos ciclos de fármacos</span> y sigue dependiente del ventilador. ¿Qué se puede considerar?",
 "options": [
  "Cierre por cateterismo o ligadura quirúrgica",
  "Repetir fármacos de forma indefinida",
  "Iniciar prostaglandina en infusión",
  "Dar de alta sin seguimiento cardiológico"
 ],
 "correct": 0,
 "whyCorrect": "Si el ductus significativo persiste pese al tratamiento médico, o este está contraindicado, se considera el cierre por catéter o la ligadura.",
 "pearl": "Falla médica: catéter o cirugía.",
 "trap": "Insistir sin límite con el mismo fármaco.",
 "cita": [
  {
   "donde": "Informe clínico de la AAP sobre ductus en prematuros, resumen, rescate",
   "texto": "If the hsPDA persists despite medical therapy (or if medical therapy is contraindicated), such infants may be considered for either transcatheter closure or surgical ligation."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: son las opciones de rescate.",
  "No: suma toxicidad sin probar beneficio.",
  "No: mantendría abierto el conducto.",
  "No: el ductus sigue repercutiendo."
 ]
},
{
 "id": "ped-c387",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Neonatología · Ductus arterioso persistente: quién es candidato a cierre por procedimiento",
 "difficulty": "avanzada",
 "src": "jperi_dap24",
 "vignette": "¿En cuál de estos niños es razonable considerar el <span class='hy'>cierre por procedimiento</span> de un ductus grande y significativo?",
 "options": [
  "Nacido a las 25 semanas, con 14 días en ventilación invasiva",
  "Nacido a las 33 semanas, respirando aire ambiente",
  "Nacido a las 26 semanas, al segundo día de vida",
  "Nacido a término, asintomático y sin ventilador"
 ],
 "correct": 0,
 "whyCorrect": "La guía plantea considerar el cierre por procedimiento en menores de 28 semanas con ventilación invasiva por más de 10 días y ductus grande y significativo.",
 "pearl": "Procedimiento: <28 semanas y >10 días ventilado.",
 "trap": "Intervenir a un prematuro tardío estable.",
 "cita": [
  {
   "donde": "Guía de cierre del ductus por procedimiento, resumen, candidatos",
   "texto": "Procedural PDA closure may be considered in extremely preterm infants (<28 weeks gestational age) requiring invasive mechanical ventilation >10 postnatal days"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: cumple edad y ventilación.",
  "No: no es extremo ni está ventilado.",
  "No: es demasiado pronto.",
  "No: no pertenece al grupo de la recomendación."
 ]
},
{
 "id": "ped-c388",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Neonatología · Ductus arterioso persistente: qué procedimiento preferir",
 "difficulty": "dificil",
 "src": "jperi_dap24",
 "vignette": "Prematuro extremo que requiere cierre por procedimiento en un centro <span class='hy'>con experiencia en hemodinamia neonatal</span> y con anatomía adecuada. ¿Qué técnica se prefiere?",
 "options": [
  "Cierre transcatéter",
  "Ligadura por toracotomía",
  "Septostomía con balón",
  "Cerclaje de la arteria pulmonar"
 ],
 "correct": 0,
 "whyCorrect": "Con experiencia institucional y características adecuadas, el cierre transcatéter puede ser la opción preferida sobre la ligadura.",
 "pearl": "Si hay experiencia, catéter antes que ligadura.",
 "trap": "Operar por costumbre.",
 "cita": [
  {
   "donde": "Guía de cierre del ductus por procedimiento, resumen, técnica",
   "texto": "transcatheter PDA closure may be considered as the preferred approach over PDA ligation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la preferida en ese contexto.",
  "No: queda como alternativa.",
  "No: se usa en cardiopatías con mezcla insuficiente.",
  "No: es un paliativo de hiperflujo por otras causas."
 ]
},
{
 "id": "ped-c389",
 "tipo": "diagnostico",
 "topic": "Pediatría · Talla baja en el pequeño para la edad gestacional: cómo definirlo",
 "difficulty": "basica",
 "src": "sga_cons23",
 "vignette": "Recién nacido de 2.400 g que se ve pequeño. ¿Qué se necesita para clasificarlo como <span class='hy'>pequeño para la edad gestacional</span>?",
 "options": [
  "Edad gestacional, medidas precisas y curva nacional",
  "Peso al nacer menor de 2.500 g",
  "Dos ecografías con caída del crecimiento del feto",
  "Índice de masa corporal bajo −2 desviaciones"
 ],
 "correct": 0,
 "whyCorrect": "El diagnóstico exige conocer la edad gestacional, medir con precisión peso y longitud al nacer y compararlos con curvas del país; el corte es −2 desviaciones estándar.",
 "pearl": "PEG: medir bien y usar curvas nacionales.",
 "trap": "Confundirlo con bajo peso al nacer o con restricción del crecimiento intrauterino.",
 "cita": [
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, resumen, diagnóstico",
   "texto": "To diagnose SGA, accurate anthropometry and use of national growth charts are recommended."
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, definición, diagnóstico",
   "texto": "The definition of SGA requires knowledge of gestational age, precise anthropometric measurements at birth, and appropriate reference data for birth weight and birth length"
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, Essential points",
   "texto": "Low birth weight is defined by the World Health Organization (WHO) as a birth weight of less than 2500 g (1). This definition includes, however, both preterm neonates, who are generally born with an appropriate size for their gestational age, and neonates with a low birth weight for gestational age."
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, Definition of SGA and Intrauterine Growth Retardation",
   "texto": "IUGR refers to inappropriate gain in estimated fetal weight and abdominal circumference during a certain period of gestation based on 2 ultrasound measurements, irrespective of the size at birth"
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, Definitions",
   "texto": "Being born SGA is defined as having a birth weight and/or birth length below −2 SDS for gestational age."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: es lo que se recomienda.",
  "No: el bajo peso incluye prematuros de tamaño adecuado.",
  "No: eso describe la restricción del crecimiento intrauterino.",
  "No: se usan el peso o la longitud, no el índice de masa corporal."
 ]
},
{
 "id": "ped-c390",
 "tipo": "conducta",
 "topic": "Pediatría · Talla baja en el pequeño para la edad gestacional: cuándo remitir",
 "difficulty": "residencia",
 "src": "sga_cons23",
 "vignette": "En el control de crecimiento, un preescolar de <span class='hy'>4 años</span> con antecedente de bajo tamaño al nacer sigue en <span class='hy'>−2,3 desviaciones estándar</span> de talla. ¿Cuál es el paso siguiente?",
 "options": [
  "Remitirlo para estudio diagnóstico",
  "Iniciar hormona de crecimiento",
  "Controlar y remitir si cae bajo −2,5",
  "Pedir edad ósea y repetir el control"
 ],
 "correct": 0,
 "whyCorrect": "Se remite si la talla persiste bajo −2,5 a los 2 años o bajo −2 entre los 3 y 4 años.",
 "pearl": "PEG sin recuperación: −2,5 a los 2; −2 a los 3–4.",
 "trap": "Seguir esperando el crecimiento compensador.",
 "cita": [
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, resumen, remisión",
   "texto": "Children born SGA with persistent short stature < −2.5 SDS at age 2 years or < −2 SDS at 3 to 4 years of age, should be referred for diagnostic workup."
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, Early Life and Childhood",
   "texto": "As bone age is inaccurate in predicting adult height in children born SGA (4), routine bone age assessment is not recommended."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: cumple el criterio a su edad.",
  "No: primero se descartan otras causas de talla baja.",
  "No: −2,5 es el corte de los 2 años; a los 3 o 4 es −2.",
  "No: la edad ósea predice mal la talla en estos niños."
 ]
},
{
 "id": "ped-c391",
 "tipo": "conducta",
 "topic": "Pediatría · Talla baja en el pequeño para la edad gestacional: adulto joven que nació pequeño",
 "difficulty": "residencia",
 "src": "sga_cons23",
 "vignette": "Hombre de 19 años, nacido pequeño para la edad gestacional y tratado con hormona de crecimiento, llegó a su talla final. Está asintomático, con <span class='hy'>peso normal y sin antecedentes familiares</span>. ¿Qué no debe faltar al darle la salida?",
 "options": [
  "Consejería para un estilo de vida saludable",
  "Perfil lipídico y glucemia de control",
  "Densitometría ósea",
  "Continuar la hormona durante la adultez"
 ],
 "correct": 0,
 "whyCorrect": "Todos los adultos jóvenes nacidos pequeños requieren consejería para adoptar un estilo de vida saludable.",
 "pearl": "Adulto nacido PEG: consejería de estilo de vida.",
 "trap": "Cerrar el seguimiento al terminar de crecer.",
 "cita": [
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, resumen, adulto joven",
   "texto": "All young adults born SGA require counseling to adopt a healthy lifestyle."
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, recomendación 28, adulto joven",
   "texto": "Long-term medical and metabolic follow-up of previously GH-treated young adults born SGA is recommended in those with risk factors for metabolic and/or cardiovascular disease"
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, Additional challenges in low- and middle-income countries",
   "texto": "Bone mineral density and kidney function should only be investigated when clinically indicated."
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, Clinical management during GH treatment (Table 5)",
   "texto": "GH treatment is discontinued in case of (near-)adult height attainment defined as growth rate less than 1 cm in 6 months in combination with closed epiphyses"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: es lo que se recomienda a todos.",
  "No: el seguimiento metabólico se reserva a quienes tienen riesgo.",
  "No: el hueso solo se estudia si hay indicación clínica.",
  "No: se suspende al alcanzar la talla casi adulta."
 ]
},
{
 "id": "ped-c392",
 "tipo": "datos",
 "topic": "Pediatría · Talla baja en el pequeño para la edad gestacional: dosis de hormona de crecimiento",
 "difficulty": "avanzada",
 "src": "sga_cons23",
 "vignette": "El endocrinólogo decide formular <span class='hy'>somatropina</span> por falta de recuperación del crecimiento tras un estudio sin otra causa. ¿En qué rango diario por kilo debe quedar?",
 "options": [
  "0,016 a 0,033 mg/kg/día",
  "0,033 a 0,067 mg/kg/día",
  "0,067 a 0,100 mg/kg/día",
  "0,100 a 0,150 mg/kg/día"
 ],
 "correct": 1,
 "whyCorrect": "Se recomienda hormona de crecimiento a 0,033–0,067 mg/kg/día cuando la talla baja persiste a los 3 o 4 años.",
 "pearl": "PEG: hormona de crecimiento 0,033–0,067 mg/kg/día.",
 "trap": "Confundir las unidades o el rango.",
 "cita": [
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, resumen, dosis",
   "texto": "Treatment with 0.033 to 0.067 mg GH/kg/day is recommended in case of persistent short stature at age of 3 to 4 years."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: queda por debajo del rango recomendado.",
  "Correcta: es el rango del consenso.",
  "No: empieza en el máximo recomendado.",
  "No: supera el máximo."
 ]
},
{
 "id": "ped-c393",
 "tipo": "conducta",
 "topic": "Pediatría · Talla baja en el pequeño para la edad gestacional: ganancia de peso en el lactante",
 "difficulty": "residencia",
 "src": "sga_cons23",
 "vignette": "Lactante de 4 meses nacido pequeño, sano, con lactancia materna y <span class='hy'>cruzando hacia arriba las curvas de peso para la talla</span>. La familia quiere sumar fórmula enriquecida. ¿Qué aconsejas?",
 "options": [
  "Mantener la lactancia sin suplementos",
  "Sumar fórmula enriquecida",
  "Favorecer una recuperación rápida del peso",
  "Iniciar alimentación complementaria"
 ],
 "correct": 0,
 "whyCorrect": "En el lactante sano no se recomienda suplementar antes de los 6 meses, y la ganancia excesiva de peso se asocia con un perfil cardiometabólico desfavorable en la adultez.",
 "pearl": "PEG: recuperar sin excesos.",
 "trap": "Creer que engordar rápido es siempre bueno.",
 "cita": [
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, resumen, peso posnatal",
   "texto": "Excessive postnatal weight gain should be avoided, as this is associated with an unfavorable cardiometabolic health profile in adulthood."
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, recomendación 5, peso posnatal",
   "texto": "It is recommended to avoid additional nutritional supplementation to healthy infants up to the age of 6 months unless the infant suffers from malnutrition."
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, Additional challenges in low- and middle-income countries",
   "texto": "This may only be achieved by changing the feeding policy based on very close monitoring of the growth trajectory—allowing neither failure to thrive nor excessive catch-up in weight."
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, Additional challenges in low- and middle-income countries",
   "texto": "Therefore, current WHO policy recommends exclusive breastfeeding or using standard formulas rather than nutrient-enriched formulas up to the age of 6 months."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: protege la salud futura.",
  "No: no se recomienda suplementar a un lactante sano.",
  "No: la ganancia acelerada aumenta el riesgo metabólico.",
  "No: se recomienda lactancia o fórmula estándar hasta los 6 meses."
 ]
},
{
 "id": "ped-c394",
 "tipo": "conducta",
 "topic": "Pediatría · Talla baja en el pequeño para la edad gestacional: pronóstico de talla baja al iniciar la pubertad",
 "difficulty": "avanzada",
 "src": "sga_cons23",
 "vignette": "Adolescente nacida pequeña, con buena respuesta a la hormona de crecimiento, inicia pubertad con una talla adulta prevista <span class='hy'>menor de −2,5 desviaciones estándar</span>. ¿Qué se puede considerar?",
 "options": [
  "Agregar un análogo de GnRH",
  "Subir la hormona por encima de 0,067 mg/kg/día",
  "Suspender la hormona hasta terminar la pubertad",
  "Agregar IGF-I recombinante al esquema actual"
 ],
 "correct": 0,
 "whyCorrect": "Cuando al inicio de la pubertad se espera una talla adulta baja, se puede considerar sumar un análogo de GnRH a la hormona de crecimiento.",
 "pearl": "Pubertad y mal pronóstico: considerar análogo de GnRH.",
 "trap": "Subir la hormona por encima del máximo en vez de posponer la pubertad.",
 "cita": [
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, resumen, análogo de GnRH",
   "texto": "Adding GnRHa treatment could be considered when short adult height is expected at pubertal onset."
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, efecto en la talla adulta, análogo de GnRH",
   "texto": "postponement of puberty with a gonadotropin-releasing hormone analogue (GnRHa) for 2 years results in an average improvement in adult height"
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, Abstract",
   "texto": "Treatment with 0.033 to 0.067 mg GH/kg/day is recommended in case of persistent short stature at age of 3 to 4 years."
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, Clinical management during GH treatment (Table 5)",
   "texto": "A French study showed that cessation of GH treatment after a positive growth response for 3 years leads to catch-down growth and is, therefore, not recommended"
  },
  {
   "donde": "Consenso internacional de pequeño para la edad gestacional, mutaciones de IGF1",
   "texto": "Children with biallelic (homozygous or compound heterozygous) IGF1 mutations (OMIM-608747) are born with a very low birth weight and length and microcephaly, although patients homozygous for less disruptive IGF1 mutations or harboring heterozygous IGF1 mutations have a milder phenotype. Recombinant IGF-I treatment is moderately effective"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: pospone la pubertad y mejora la talla adulta.",
  "No: supera el rango recomendado.",
  "No: suspender tras buena respuesta hace perder talla.",
  "No: se describe para mutaciones del gen de IGF-I."
 ]
},
{
 "id": "ped-c395",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Infectología pediátrica · Infección osteoarticular aguda: cuándo sospecharla",
 "difficulty": "basica",
 "src": "pir_oai25",
 "vignette": "Niño de 5 años previamente sano con <span class='hy'>fiebre y dolor en el muslo</span> desde hace tres días; cojea y no recuerda golpes. ¿Qué diagnóstico hay que buscar activamente?",
 "options": [
  "Dolor de crecimiento",
  "Infección de hueso o articulación",
  "Contractura muscular por ejercicio",
  "Sinovitis por uso de pantallas"
 ],
 "correct": 1,
 "whyCorrect": "La osteomielitis hematógena aguda y la artritis bacteriana exigen un alto índice de sospecha ante fiebre con dolor musculoesquelético.",
 "pearl": "Fiebre más dolor musculoesquelético: pensar en hueso o articulación.",
 "trap": "Atribuirlo a un golpe o al crecimiento.",
 "cita": [
  {
   "donde": "Pediatrics in Review, infecciones osteoarticulares, resumen, sospecha",
   "texto": "requires a high index of suspicion in children presenting with fever and musculoskeletal pain"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no cursa con fiebre ni cojera.",
  "Correcta: es el diagnóstico que no se puede perder.",
  "No: no explica la fiebre.",
  "No: no es una entidad reconocida."
 ]
},
{
 "id": "ped-c396",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Infectología pediátrica · Infección osteoarticular aguda: elección del antibiótico empírico",
 "difficulty": "residencia",
 "src": "pir_oai25",
 "vignette": "Lactante mayor con osteomielitis aguda del fémur, ya con hemocultivos tomados. Para escoger el <span class='hy'>antibiótico empírico</span>, ¿qué dato es el más necesario?",
 "options": [
  "El resultado de una gammagrafía ósea completa",
  "El antibiótico que recibió antes un hermano",
  "La marca disponible en la farmacia",
  "La susceptibilidad local, sobre todo de S. aureus"
 ],
 "correct": 3,
 "whyCorrect": "La elección empírica exige conocer los patrones locales de susceptibilidad, en especial de Staphylococcus aureus.",
 "pearl": "Empírico según la resistencia local de S. aureus.",
 "trap": "Copiar un esquema de otro contexto.",
 "cita": [
  {
   "donde": "Pediatrics in Review, infecciones osteoarticulares, resumen, empírico",
   "texto": "Choosing the appropriate empirical antibiotic requires familiarity with local susceptibility patterns, especially for Staphylococcus aureus."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no orienta la susceptibilidad.",
  "No: no informa sobre el germen actual.",
  "No: no es un criterio clínico.",
  "Correcta: el germen principal varía en resistencia según el sitio."
 ]
},
{
 "id": "ped-c397",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Infectología pediátrica · Infección osteoarticular aguda: duración habitual",
 "difficulty": "residencia",
 "src": "pir_oai25",
 "vignette": "Escolar con artritis bacteriana de rodilla, drenada y con buena evolución. La madre pregunta cuánto durará el antibiótico. ¿Cuál es el <span class='hy'>rango habitual</span> en las infecciones osteoarticulares no complicadas por gérmenes comunes?",
 "options": [
  "1 a 2 semanas",
  "2 a 4 semanas",
  "8 a 12 semanas",
  "26 a 52 semanas"
 ],
 "correct": 1,
 "whyCorrect": "La duración típica es de 2 a 4 semanas según el tipo de infección, la respuesta y las complicaciones.",
 "pearl": "Infección osteoarticular: 2 a 4 semanas en lo habitual.",
 "trap": "Prolongar meses sin motivo.",
 "cita": [
  {
   "donde": "Pediatrics in Review, infecciones osteoarticulares, resumen, duración",
   "texto": "Typical antibiotic duration for osteoarticular infection is 2-4 weeks depending on the type of infection, response to therapy, and presence of complications."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es insuficiente.",
  "Correcta: es el rango típico.",
  "No: es más de lo habitual sin complicaciones.",
  "No: corresponde a otras infecciones."
 ]
},
{
 "id": "ped-c398",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Infectología pediátrica · Infección osteoarticular aguda: paso a la vía oral",
 "difficulty": "dificil",
 "src": "pir_oai25",
 "vignette": "Niña con osteomielitis de tibia en tratamiento endovenoso: está sin fiebre, apoya el pie y la proteína C reactiva ha caído. Tolera la vía oral. ¿Qué se puede hacer?",
 "options": [
  "Suspender el antibiótico porque ya mejoró",
  "Completar toda la duración por vía endovenosa",
  "Pasar a un antibiótico oral y seguir de cerca",
  "Esperar una radiografía normal para cambiar"
 ],
 "correct": 2,
 "whyCorrect": "El paso de la vía parenteral a la oral se guía por la evidencia clínica y de laboratorio de que la infección está cediendo.",
 "pearl": "Cambiar a oral según clínica y laboratorio.",
 "trap": "Mantener el catéter hasta el final por costumbre.",
 "cita": [
  {
   "donde": "Pediatrics in Review, infecciones osteoarticulares, resumen, transición",
   "texto": "Transitioning from parenteral to oral antibiotics is guided by clinical and laboratory evidence of resolving infection."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: falta completar el tratamiento.",
  "No: agrega riesgos del acceso venoso.",
  "Correcta: cumple los criterios de mejoría.",
  "No: la imagen tarda en cambiar y no guía la decisión."
 ]
},
{
 "id": "ped-c399",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Infectología pediátrica · Infección osteoarticular aguda: Salmonella en un niño con drepanocitosis",
 "difficulty": "avanzada",
 "src": "acta_salm26",
 "vignette": "Niño con anemia de células falciformes y <span class='hy'>osteomielitis por Salmonella</span>. ¿Qué duración mínima de antibiótico recogen las guías citadas para una infección ósea por este germen?",
 "options": [
  "2 semanas",
  "3 semanas",
  "6 semanas",
  "16 semanas"
 ],
 "correct": 2,
 "whyCorrect": "Para Salmonella se recomienda un mínimo de 4 semanas si solo está la articulación y de 6 semanas si hay infección ósea.",
 "pearl": "Salmonella: 4 semanas articular, 6 ósea.",
 "trap": "Aplicar la duración de los gérmenes habituales.",
 "cita": [
  {
   "donde": "Revisión sistemática de Salmonella osteoarticular, resumen, duración por Salmonella",
   "texto": "minimum four weeks in case of joint infection only and six weeks in case of bone infection."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es el piso de gérmenes comunes.",
  "No: tampoco alcanza el mínimo articular.",
  "Correcta: es el mínimo para hueso.",
  "No: excede con mucho el mínimo pedido."
 ]
},
{
 "id": "ped-c400",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Infectología pediátrica · Tosferina: lactante pequeño con apnea",
 "difficulty": "residencia",
 "src": "adc_pert25",
 "vignette": "Lactante de 5 semanas con accesos de tos y <span class='hy'>episodios de apnea</span>. Hemograma con 42.000 leucocitos y 72 % de linfocitos. ¿Qué diagnóstico hay que investigar primero?",
 "options": [
  "Bronquiolitis por virus sincitial",
  "Sepsis por estreptococo del grupo B",
  "Infección por Bordetella pertussis",
  "Leucemia linfoblástica congénita"
 ],
 "correct": 2,
 "whyCorrect": "En lactantes de alto riesgo, la tos o la apnea con hiperleucocitosis periférica por linfocitosis obligan a investigar tosferina y manejarla con cautela.",
 "pearl": "Lactante con apnea y linfocitosis marcada: tosferina.",
 "trap": "Atribuir la apnea a un virus sin mirar el hemograma.",
 "cita": [
  {
   "donde": "Archives of Disease in Childhood, guía de tosferina, resumen, sospecha",
   "texto": "Infants at high risk of infection presenting with cough and/or apnoea with a peripheral hyperleucocytosis due to lymphocytosis should be investigated and managed with caution."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no explica una linfocitosis tan marcada.",
  "No: suele dar neutrofilia o neutropenia.",
  "Correcta: tos, apnea y linfocitosis la señalan.",
  "No: la tos paroxística orienta antes a infección."
 ]
},
{
 "id": "ped-c401",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Infectología pediátrica · Tosferina: contactos sin síntomas",
 "difficulty": "residencia",
 "src": "adc_pert25",
 "vignette": "Se confirma tosferina en un lactante. Su tío, que lo visitó, está <span class='hy'>sin ningún síntoma</span> y pide la prueba diagnóstica. ¿Qué le indicas sobre el examen?",
 "options": [
  "No se recomienda probar de rutina a asintomáticos",
  "Debe hacerse de inmediato una PCR en muestra nasofaríngea",
  "Debe pedirse serología pareada en dos semanas",
  "Debe cultivarse antes de darle cualquier cosa"
 ],
 "correct": 0,
 "whyCorrect": "La prueba a personas asintomáticas o contactos cercanos no se recomienda de rutina; la prueba rápida es para quien tiene síntomas.",
 "pearl": "Se prueba al sintomático, no al contacto sano.",
 "trap": "Pedir pruebas a toda la familia.",
 "cita": [
  {
   "donde": "Archives of Disease in Childhood, guía de tosferina, resumen, pruebas",
   "texto": "The testing of asymptomatic persons or close contacts is not routinely recommended."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la recomendación.",
  "No: se reserva para quien tiene síntomas.",
  "No: no aporta en un asintomático.",
  "No: el cultivo tampoco está indicado de rutina."
 ]
},
{
 "id": "ped-c402",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Infectología pediátrica · Tosferina: antibiótico y para qué sirve",
 "difficulty": "basica",
 "src": "adc_pert25",
 "vignette": "Lactante de 2 meses con tosferina confirmada, estable. ¿Qué antibiótico indicas y <span class='hy'>con qué objetivo</span>?",
 "options": [
  "Amoxicilina, para evitar la sobreinfección bacteriana del pulmón",
  "Cefalexina, para cubrir estafilococo",
  "Ninguno, porque la tos ya comenzó",
  "Un macrólido oral, para reducir gravedad y contagio"
 ],
 "correct": 3,
 "whyCorrect": "El tratamiento antimicrobiano, usualmente un macrólido oral, se recomienda para disminuir la gravedad y el periodo infeccioso.",
 "pearl": "Tosferina: macrólido oral.",
 "trap": "Creer que ya no vale la pena tratar.",
 "cita": [
  {
   "donde": "Archives of Disease in Childhood, guía de tosferina, resumen, tratamiento",
   "texto": "Antimicrobial treatment, usually an oral macrolide, is recommended for infants, close contacts of symptomatic patients and individuals at risk of severe disease to decrease both severity and the infectious period."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es activo de elección contra Bordetella.",
  "No: no cubre Bordetella.",
  "No: en el lactante está indicado tratar.",
  "Correcta: es el fármaco y el objetivo."
 ]
},
{
 "id": "ped-c403",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Infectología pediátrica · Tosferina: contacto en riesgo de enfermedad grave",
 "difficulty": "dificil",
 "src": "adc_pert25",
 "vignette": "Una niña de 6 años tiene tosferina. En casa vive su hermano de <span class='hy'>3 semanas</span>, por ahora sin síntomas. ¿Qué haces con el recién nacido?",
 "options": [
  "Darle un macrólido, por ser contacto de alto riesgo",
  "Observarlo y tratar solo si presenta apnea",
  "Tomar PCR y tratar únicamente si es positiva",
  "Vacunarlo hoy y no dar ningún antibiótico"
 ],
 "correct": 0,
 "whyCorrect": "El antibiótico se recomienda en lactantes, en contactos cercanos de casos sintomáticos y en quienes tienen riesgo de enfermedad grave; un recién nacido reúne esas condiciones.",
 "pearl": "Contacto lactante pequeño: profilaxis sin esperar síntomas.",
 "trap": "Esperar la apnea para tratar.",
 "cita": [
  {
   "donde": "Archives of Disease in Childhood, guía de tosferina, resumen, a quién tratar",
   "texto": "is recommended for infants, close contacts of symptomatic patients and individuals at risk of severe disease"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es contacto, lactante y de riesgo.",
  "No: la apnea puede ser la primera manifestación grave.",
  "No: no se prueba de rutina al asintomático.",
  "No: a esa edad la vacuna no protege a tiempo."
 ]
},
{
 "id": "ped-c404",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Pediatría · Enuresis: estudio inicial",
 "difficulty": "residencia",
 "src": "zkjpp_enu23",
 "vignette": "Niño de 8 años que <span class='hy'>moja la cama cuatro noches por semana</span>, sin síntomas diurnos, con examen físico normal. ¿Cómo lo estudias inicialmente?",
 "options": [
  "Cistouretrografía miccional y urodinamia",
  "Resonancia de columna lumbosacra",
  "Evaluación clínica y pruebas no invasivas",
  "Cistoscopia bajo anestesia general"
 ],
 "correct": 2,
 "whyCorrect": "Primero deben excluirse causas orgánicas, y en la mayoría basta con la evaluación clínica y pruebas no invasivas.",
 "pearl": "Enuresis: clínica y estudios no invasivos bastan casi siempre.",
 "trap": "Pedir estudios invasivos de entrada.",
 "cita": [
  {
   "donde": "Guía alemana de enuresis, resumen, evaluación",
   "texto": "Organic factors first have to be excluded. Clinical and noninvasive assessment is sufficient in most cases."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: son invasivas y no se piden de rutina.",
  "No: no hay signos neurológicos que la justifiquen.",
  "Correcta: es lo que suele bastar.",
  "No: no forma parte del estudio inicial."
 ]
},
{
 "id": "ped-c405",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Pediatría · Enuresis: pilar del tratamiento",
 "difficulty": "basica",
 "src": "zkjpp_enu23",
 "vignette": "Niña de 7 años con enuresis nocturna en quien ya se descartaron causas orgánicas. La familia quiere empezar tratamiento. ¿Cuál es la <span class='hy'>base del manejo</span>?",
 "options": [
  "Uroterapia estándar",
  "Antibiótico profiláctico",
  "Neuromodulación sacra",
  "Cirugía antirreflujo"
 ],
 "correct": 0,
 "whyCorrect": "La uroterapia estándar es el pilar del tratamiento; a ella se puede sumar uroterapia específica y fármacos si están indicados.",
 "pearl": "Uroterapia primero; fármacos como complemento.",
 "trap": "Empezar directamente por una intervención invasiva.",
 "cita": [
  {
   "donde": "Guía alemana de enuresis, resumen, tratamiento",
   "texto": "Standard urotherapy is the mainstay of treatment. If indicated, one can add specific urotherapy and pharmacotherapy."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la base recomendada.",
  "No: no hay infección que prevenir.",
  "No: no es el primer paso.",
  "No: no hay indicación anatómica."
 ]
},
{
 "id": "ped-c406",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Pediatría · Enuresis: comorbilidad",
 "difficulty": "dificil",
 "src": "zkjpp_enu23",
 "vignette": "Escolar con enuresis que además presenta <span class='hy'>inatención marcada y problemas de conducta</span>. ¿Qué debe incluir el plan?",
 "options": [
  "Posponer cualquier evaluación hasta que deje de mojar",
  "Abordar también el trastorno psicológico asociado",
  "Atribuir la conducta a la enuresis y observar",
  "Tratar solo la vejiga y remitir en un año"
 ],
 "correct": 1,
 "whyCorrect": "La enuresis tiene alta tasa de trastornos psicológicos comórbidos, que también deben atenderse junto con los factores somáticos.",
 "pearl": "Enuresis: buscar y tratar las comorbilidades.",
 "trap": "Ver solo la vejiga.",
 "cita": [
  {
   "donde": "Guía alemana de enuresis, resumen, comorbilidad",
   "texto": "Psychological and somatic comorbid disorders must also be addressed."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: retrasa la atención del niño.",
  "Correcta: la guía pide atenderlo.",
  "No: puede ser un trastorno independiente.",
  "No: deja sin atender la comorbilidad."
 ]
},
{
 "id": "ped-c407",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Pediatría · Autismo: signos tempranos",
 "difficulty": "basica",
 "src": "jama_tea23",
 "vignette": "Niño de 16 meses que <span class='hy'>no voltea cuando lo llaman</span>, casi no señala ni hace gestos y no juega a imaginar. La audición es normal. ¿Qué debes sospechar?",
 "options": [
  "Trastorno del desarrollo del lenguaje aislado",
  "Trastorno del espectro autista",
  "Mutismo selectivo de inicio temprano",
  "Discapacidad auditiva de tipo central"
 ],
 "correct": 1,
 "whyCorrect": "Son signos tempranos comunes en los primeros dos años: no responder al nombre, pocos gestos comunicativos y falta de juego imaginativo.",
 "pearl": "No responde al nombre, sin gestos, sin juego: pensar en autismo.",
 "trap": "Atribuirlo a que ya hablará.",
 "cita": [
  {
   "donde": "JAMA, trastorno del espectro autista, resumen, signos",
   "texto": "Common early signs and symptoms of ASD in a child's first 2 years of life include no response to name when called, no or limited use of gestures in communication, and lack of imaginative play."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el aislado conserva los gestos y el juego.",
  "Correcta: reúne los signos tempranos.",
  "No: el mutismo selectivo habla en algunos contextos.",
  "No: no explica la falta de juego simbólico."
 ]
},
{
 "id": "ped-c408",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Pediatría · Autismo: cómo se confirma",
 "difficulty": "residencia",
 "src": "jama_tea23",
 "vignette": "Niña de 3 años con tamización positiva para autismo. La familia pregunta <span class='hy'>cómo se confirma el diagnóstico</span>. ¿Qué respondes?",
 "options": [
  "Con un electroencefalograma de sueño",
  "Con un panel genético completo en sangre periférica",
  "Con una resonancia cerebral funcional bajo sedación",
  "Con una evaluación integral por equipo multidisciplinario"
 ],
 "correct": 3,
 "whyCorrect": "El estándar es una evaluación integral por equipo multidisciplinario, con observación directa semiestructurada del niño y entrevista al cuidador.",
 "pearl": "Autismo: diagnóstico clínico, multidisciplinario.",
 "trap": "Buscar un examen que lo confirme.",
 "cita": [
  {
   "donde": "JAMA, trastorno del espectro autista, resumen, estándar",
   "texto": "The criterion standard for the diagnosis of ASD is a comprehensive evaluation with a multidisciplinary team of clinicians"
  },
  {
   "donde": "JAMA, trastorno del espectro autista, resumen, biomarcadores",
   "texto": "No biomarkers specific to the diagnosis of ASD have been identified."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no diagnostica autismo.",
  "No: no hay un marcador que lo confirme.",
  "No: la imagen no es criterio diagnóstico.",
  "Correcta: es el estándar de referencia."
 ]
},
{
 "id": "ped-c409",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Pediatría · Autismo: tratamiento de primera línea",
 "difficulty": "basica",
 "src": "jama_tea23",
 "vignette": "Preescolar de 4 años con autismo recién diagnosticado, sin agresividad ni otras comorbilidades. ¿Cuál es el <span class='hy'>tratamiento de primera línea</span>?",
 "options": [
  "Intervenciones conductuales intensivas",
  "Risperidona a dosis bajas diarias",
  "Dieta estricta sin gluten ni caseína",
  "Metilfenidato de acción corta"
 ],
 "correct": 0,
 "whyCorrect": "La primera línea son las intervenciones conductuales; las intensivas, como el modelo de Denver de inicio temprano, benefician lenguaje, juego y comunicación social en menores de 5 años.",
 "pearl": "Primero terapia conductual; fármacos solo para comorbilidades.",
 "trap": "Medicar el núcleo del autismo.",
 "cita": [
  {
   "donde": "JAMA, trastorno del espectro autista, resumen, primera línea",
   "texto": "First-line therapy consists of behavioral interventions"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la primera línea.",
  "No: se reserva para irritabilidad o agresión.",
  "No: no es un tratamiento recomendado allí.",
  "No: es para déficit de atención asociado."
 ]
},
{
 "id": "ped-c410",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Pediatría · Autismo: irritabilidad y agresión",
 "difficulty": "residencia",
 "src": "jama_tea23",
 "vignette": "Escolar con autismo que presenta <span class='hy'>irritabilidad intensa y agresiones</span> pese a la intervención conductual. ¿Qué fármaco tiene evidencia para este blanco?",
 "options": [
  "Fluoxetina",
  "Clonazepam",
  "Aripiprazol",
  "Atomoxetina"
 ],
 "correct": 2,
 "whyCorrect": "Risperidona y aripiprazol mejoran la irritabilidad y la agresión frente a placebo, con efecto grande.",
 "pearl": "Agresión en autismo: risperidona o aripiprazol.",
 "trap": "Usar benzodiacepinas.",
 "cita": [
  {
   "donde": "JAMA, trastorno del espectro autista, resumen, fármacos",
   "texto": "Risperidone and aripiprazole can improve irritability and aggression"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el fármaco con evidencia aquí.",
  "No: puede desinhibir y no se recomienda.",
  "Correcta: tiene efecto demostrado.",
  "No: se usa para síntomas de atención."
 ]
},
{
 "id": "ped-c411",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Pediatría · Autismo: déficit de atención asociado",
 "difficulty": "dificil",
 "src": "jama_tea23",
 "vignette": "Niño de 8 años con autismo que además cumple criterios de <span class='hy'>trastorno por déficit de atención e hiperactividad</span>. ¿Qué opción es efectiva para este último?",
 "options": [
  "Un psicoestimulante, con vigilancia de apetito y sueño",
  "Ninguna, porque el autismo contraindica tratarlo",
  "Un anticonvulsivante como primera elección",
  "Un antipsicótico de depósito cada mes"
 ],
 "correct": 0,
 "whyCorrect": "Los psicoestimulantes son efectivos para el déficit de atención asociado; los efectos adversos más comunes afectan apetito, peso y sueño.",
 "pearl": "El déficit de atención asociado sí se trata.",
 "trap": "Creer que el autismo contraindica los estimulantes.",
 "cita": [
  {
   "donde": "JAMA, trastorno del espectro autista, resumen, estimulantes",
   "texto": "Psychostimulants are effective for attention-deficit/hyperactivity disorder"
  },
  {
   "donde": "JAMA, trastorno del espectro autista, resumen, adversos",
   "texto": "changes in appetite, weight, and sleep."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: hay evidencia frente a placebo.",
  "No: la comorbilidad psiquiátrica se trata.",
  "No: no es tratamiento del déficit de atención.",
  "No: no es la indicación."
 ]
},
{
 "id": "ped-c412",
 "tipo": "diagnostico",
 "topic": "Pediatría · Atresia biliar: sospecha",
 "difficulty": "residencia",
 "src": "nrdp_ab24",
 "vignette": "Lactante de 5 semanas con ictericia persistente, <span class='hy'>heces pálidas</span> y orina oscura, con bilirrubina directa elevada. ¿Qué enfermedad hay que descartar con urgencia?",
 "options": [
  "Déficit de alfa-1 antitripsina",
  "Atresia de vías biliares",
  "Síndrome de Alagille",
  "Hepatitis neonatal idiopática"
 ],
 "correct": 1,
 "whyCorrect": "En la colestasis neonatal persistente la atresia biliar es la causa más frecuente (25 a 40 %). Es una enfermedad fibroesclerosante progresiva de la vía biliar.",
 "pearl": "Colestasis en el lactante: descartar atresia biliar ya.",
 "trap": "Esperar a que la ictericia ceda sola.",
 "cita": [
  {
   "donde": "Nat Rev Dis Primers, atresia biliar, sección Diagnosis",
   "texto": "persistent neonatal cholestasis should be considered pathological, and BA is the most common cause (25–40%)"
  },
  {
   "donde": "Nat Rev Dis Primers, atresia biliar, sección Diagnosis",
   "texto": "Prompt diagnostic evaluation is necessary in all infants who remain jaundiced beyond 2 weeks of age if formula-fed or 3 weeks if breastfed"
  },
  {
   "donde": "Nat Rev Dis Primers 2024, atresia biliar, texto completo",
   "texto": "Biliary atresia (BA) is a progressive inflammatory fibrosclerosing disease of the biliary system and a major cause of neonatal cholestasis."
  },
  {
   "donde": "Nat Rev Dis Primers 2024, atresia biliar, Diagnosis",
   "texto": "Differential diagnosis includes monogenic aetiologies (25%), such as Alagille syndrome, other congenital causes, such as ɑ1-antitrypsin deficiency, cystic fibrosis, tyrosinaemia, choledochal cyst and others, total parenteral nutrition-associated cholestasis and so-called idiopathic neonatal hepatitis."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: está en el diferencial, pero no es la causa más frecuente.",
  "Correcta: es la causa más frecuente y la urgencia.",
  "No: es un diferencial de causa monogénica.",
  "No: está en el diferencial, pero no es la causa más frecuente."
 ]
},
{
 "id": "ped-c413",
 "tipo": "conducta",
 "topic": "Pediatría · Atresia biliar: cirugía inicial",
 "difficulty": "basica",
 "src": "nrdp_ab24",
 "vignette": "Lactante de 6 semanas en quien se confirma atresia de vías biliares, sin signos de falla hepática avanzada. ¿Cuál es el <span class='hy'>tratamiento inicial</span>?",
 "options": [
  "Portoenterostomía de Kasai",
  "Trasplante hepático",
  "Antibióticos y ursodesoxicólico",
  "Hepaticoyeyunostomía en Y de Roux"
 ],
 "correct": 0,
 "whyCorrect": "La portoenterostomía de Kasai realizada a tiempo restaura el flujo biliar en 50 a 75 % de los pacientes.",
 "pearl": "Primero Kasai, y a tiempo.",
 "trap": "Ir directo al trasplante.",
 "cita": [
  {
   "donde": "Nat Rev Dis Primers, atresia biliar, sección Open Kasai portoenterostomy",
   "texto": "KPE has become the global standard treatment for BA"
  },
  {
   "donde": "Nat Rev Dis Primers, atresia biliar, resumen, Kasai",
   "texto": "timely KPE restores bile flow in only 50-75% of patients"
  },
  {
   "donde": "Nat Rev Dis Primers, atresia biliar, sección Liver transplantation",
   "texto": "Liver transplantation is the treatment for real or expected KPE failures"
  },
  {
   "donde": "Nat Rev Dis Primers 2024, atresia biliar, Antibiotics and ursodeoxycholic acid",
   "texto": "The use of both agents is widespread and uncontentious but with virtually no actual evidence. Cholangitis is a common postoperative problem — it occurs in up to 80% of patients after KPE"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: es el tratamiento estándar inicial.",
  "No: es el tratamiento de los fracasos, reales o esperados, del Kasai.",
  "No: se usan como complemento, con casi ninguna evidencia.",
  "No: el estándar inicial es la portoenterostomía de Kasai."
 ]
},
{
 "id": "ped-c414",
 "tipo": "datos",
 "topic": "Pediatría · Atresia biliar: pronóstico",
 "difficulty": "avanzada",
 "src": "nrdp_ab24",
 "vignette": "Los padres de un niño operado con portoenterostomía preguntan por el futuro. ¿Qué proporción requiere <span class='hy'>trasplante hepático antes de los 18 años</span>?",
 "options": [
  "20 a 30 %",
  "35 a 50 %",
  "60 a 75 %",
  "85 a 95 %"
 ],
 "correct": 2,
 "whyCorrect": "Aun con Kasai oportuno, muchos desarrollan colangitis, hipertensión portal y fibrosis, y 60 a 75 % requiere trasplante antes de los 18 años.",
 "pearl": "Kasai gana tiempo: la mayoría acaba en trasplante.",
 "trap": "Decir que la cirugía es curativa.",
 "cita": [
  {
   "donde": "Nat Rev Dis Primers, atresia biliar, resumen, trasplante",
   "texto": "60-75% of patients require liver transplantation by the age of 18 years."
  },
  {
   "donde": "Nat Rev Dis Primers 2024, atresia biliar, texto completo",
   "texto": "timely KPE restores bile flow in only 50–75% of patients of whom many subsequently develop cholangitis, portal hypertension and progressive fibrosis; 60–75% of patients require liver transplantation by the age of 18 years."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: subestima el riesgo.",
  "No: sigue por debajo de lo descrito.",
  "Correcta: es la proporción descrita.",
  "No: sobrestima; algunos conservan su hígado."
 ]
},
{
 "id": "ped-c415",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Pediatría · Esofagitis eosinofílica: confirmación",
 "difficulty": "residencia",
 "src": "espghan_eoe24",
 "vignette": "Niño de 11 años con atopia, disfagia e impactación de alimentos. ¿Qué hallazgo define la <span class='hy'>histología</span> de la enfermedad que sospechas?",
 "options": [
  "Metaplasia intestinal del epitelio esofágico",
  "Infiltrado eosinofílico del epitelio escamoso",
  "Granulomas no caseificantes transmurales",
  "Ausencia de células ganglionares"
 ],
 "correct": 1,
 "whyCorrect": "La esofagitis eosinofílica es una inflamación crónica con síntomas de disfunción esofágica y un infiltrado predominantemente eosinofílico del epitelio escamoso.",
 "pearl": "Disfagia e impactación en atópico: biopsiar buscando eosinófilos.",
 "trap": "Tratar como reflujo sin biopsia.",
 "cita": [
  {
   "donde": "ESPGHAN, esofagitis eosinofílica, resumen, definición",
   "texto": "chronic inflammatory disease of the esophagus characterized by symptoms of esophageal dysfunction and histologically by predominantly eosinophilic infiltration of the squamous epithelium."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es el esófago de Barrett.",
  "Correcta: es el hallazgo definitorio.",
  "No: sugiere enfermedad de Crohn.",
  "No: es propia de Hirschsprung."
 ]
},
{
 "id": "ped-c416",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Pediatría · Esofagitis eosinofílica: caso refractario",
 "difficulty": "avanzada",
 "src": "espghan_eoe24",
 "vignette": "Adolescente con esofagitis eosinofílica que no responde a las opciones iniciales de dieta y fármacos. ¿Qué grupo terapéutico <span class='hy'>se incorpora para los refractarios</span>?",
 "options": [
  "Antibióticos de amplio espectro",
  "Procinéticos a dosis altas",
  "Antivirales contra herpes",
  "Medicamentos biológicos"
 ],
 "correct": 3,
 "whyCorrect": "Los biológicos pasan a formar parte de las opciones para la esofagitis eosinofílica refractaria.",
 "pearl": "Refractaria: considerar biológicos.",
 "trap": "Repetir indefinidamente lo que no funcionó.",
 "cita": [
  {
   "donde": "ESPGHAN, esofagitis eosinofílica, resumen, refractaria",
   "texto": "Biologics are becoming a part of the potential armamentarium for refractory EoE"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es una infección.",
  "No: no tratan la inflamación.",
  "No: no hay causa viral.",
  "Correcta: es la opción que se suma."
 ]
},
{
 "id": "ped-c417",
 "tipo": "datos",
 "topic": "Pediatría · Displasia del desarrollo de la cadera: factores de riesgo",
 "difficulty": "residencia",
 "src": "jno_ddh25",
 "vignette": "Cuatro recién nacidos a término llegan a control. El equipo quiere priorizar la ecografía de cadera. ¿Cuál de estos datos se asocia con <span class='hy'>mayor riesgo</span> de displasia?",
 "options": [
  "Peso al nacer mayor de 4000 g",
  "Presentación podálica",
  "Sexo femenino",
  "Nacimiento por cesárea"
 ],
 "correct": 1,
 "whyCorrect": "En el metaanálisis la presentación podálica tuvo la asociación más alta (OR 4,15). El sexo femenino y el peso alto también se asociaron, con menor fuerza; la cesárea no.",
 "pearl": "Podálica y familiar: los dos factores de mayor peso.",
 "trap": "Creer que la cesárea o el parto múltiple elevan el riesgo.",
 "cita": [
  {
   "donde": "JAMA Netw Open 2025, metaanálisis de factores de riesgo, asociados",
   "texto": "Breech presentation (OR, 4.15 [95% CI, 2.62-6.57])"
  },
  {
   "donde": "JAMA Netw Open 2025, metaanálisis de factores de riesgo, asociados",
   "texto": "female sex (OR, 2.50 [95% CI, 1.74-3.59]), high birth weight (OR, 2.00 [95% CI, 1.60-2.49])"
  },
  {
   "donde": "JAMA Netw Open 2025, metaanálisis de factores de riesgo, asociados",
   "texto": "Our study, in addition to the existing literature, supports that cesarean delivery, low birth weight, and multiple births should not be included as risk factors for selective screening programs"
  },
  {
   "donde": "JAMA Netw Open 2025, metaanálisis de factores de riesgo, texto completo",
   "texto": "family history (OR, 3.83 [95% CI, 2.05-7.15])"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: se asoció, pero con menor fuerza.",
  "Correcta: es el factor con mayor asociación.",
  "No: se asoció, pero con menor fuerza.",
  "No: la cesárea no se asoció con el riesgo."
 ]
},
{
 "id": "ped-c418",
 "tipo": "datos",
 "topic": "Pediatría · Displasia del desarrollo de la cadera: factor poco tenido en cuenta",
 "difficulty": "dificil",
 "src": "jno_ddh25",
 "vignette": "Una recién nacida a término nace en presentación cefálica, sin antecedente familiar. ¿Qué dato perinatal apoya <span class='hy'>considerar la ecografía de cadera</span>?",
 "options": [
  "Oligohidramnios",
  "Embarazo gemelar",
  "Primiparidad",
  "Bajo peso al nacer"
 ],
 "correct": 0,
 "whyCorrect": "El oligohidramnios se asoció con displasia verificada por ecografía y puede considerarse como factor adicional de remisión.",
 "pearl": "Oligohidramnios: piensa en la cadera.",
 "trap": "Limitarse a podálica y antecedente familiar.",
 "cita": [
  {
   "donde": "JAMA Netw Open 2025, metaanálisis de factores de riesgo, oligohidramnios",
   "texto": "A risk increase was detected for oligohydramnios, which had not been included in many screening programs. This finding may be useful in considering oligohydramnios as an additional risk factor for referral criteria for sonography-verified DDH."
  },
  {
   "donde": "JAMA Netw Open 2025, metaanálisis de factores de riesgo, oligohidramnios",
   "texto": "Cesarian delivery, primiparity (firstborn), low birth weight, multiple births, and prematurity were not found to be associated with a risk of DDH"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "Correcta: se asoció y se propone como criterio.",
  "No: no se asoció con el riesgo.",
  "No: no se asoció con el riesgo.",
  "No: no se asoció con el riesgo."
 ]
},
{
 "id": "ped-c419",
 "tipo": "diagnostico",
 "topic": "Pediatría · Displasia del desarrollo de la cadera: maniobra de Ortolani",
 "difficulty": "basica",
 "src": "cureus_ddh23",
 "vignette": "Al examinar a un neonato, con la cadera en flexión de 90° se abduce empujando el trocánter mayor y se percibe un <span class='hy'>chasquido de reducción</span>. ¿Qué indica?",
 "options": [
  "Cadera luxada que es reducible",
  "Cadera reducida que puede luxarse",
  "Luxación fija que no reduce",
  "Displasia acetabular con cadera estable"
 ],
 "correct": 0,
 "whyCorrect": "La maniobra de Ortolani positiva significa que la cadera estaba luxada y se logró reducir; la de Barlow detecta una cadera que puede sacarse.",
 "pearl": "Ortolani mete la cadera; Barlow la saca.",
 "trap": "Confundir Ortolani con Barlow.",
 "cita": [
  {
   "donde": "Cureus 2023, displasia del desarrollo de la cadera, Ortolani",
   "texto": "Sensing a clunk is considered to be a positive result for the Ortolani test, indicating a dislocated and reducible hip."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es el significado de Ortolani positivo.",
  "No: eso lo detecta la maniobra de Barlow.",
  "No: si reduce, no es fija.",
  "No: hay luxación, no solo displasia."
 ]
},
{
 "id": "ped-c420",
 "tipo": "conducta",
 "topic": "Pediatría · Displasia del desarrollo de la cadera: tratamiento inicial",
 "difficulty": "basica",
 "src": "cureus_ddh23",
 "vignette": "Lactante de 3 semanas con la <span class='hy'>cadera izquierda completamente luxada</span>, confirmada por ecografía. ¿Cuál es la conducta?",
 "options": [
  "Observar y repetir ecografía a los 3 meses",
  "Reducción abierta antes de los 2 meses",
  "Arnés de Pavlik de inmediato",
  "Doble pañal y control mensual"
 ],
 "correct": 2,
 "whyCorrect": "La luxación completa en el neonato se trata de inmediato; el arnés de Pavlik es la ortesis más usada hasta los 6 meses.",
 "pearl": "Luxada al nacer: Pavlik ya.",
 "trap": "Esperar resolución espontánea de una luxación completa.",
 "cita": [
  {
   "donde": "Cureus 2023, displasia del desarrollo de la cadera, inicio",
   "texto": "When the hip joint is fully dislocated at the neonatal stage, it is advised to start treatment immediately."
  },
  {
   "donde": "Cureus 2023, displasia del desarrollo de la cadera, arnés",
   "texto": "the Pavlik harness is the most often used orthosis during this period."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la luxación completa no se observa.",
  "No: la cirugía no es el primer paso.",
  "Correcta: tratamiento inmediato con arnés.",
  "No: el doble pañal no es un tratamiento."
 ]
},
{
 "id": "ped-c421",
 "tipo": "conducta",
 "topic": "Pediatría · Displasia del desarrollo de la cadera: fracaso del arnés o diagnóstico tardío",
 "difficulty": "residencia",
 "src": "cureus_ddh23",
 "vignette": "Niña de <span class='hy'>9 meses</span> con cadera luxada que no respondió al arnés. ¿Cuál es el paso siguiente?",
 "options": [
  "Mantener el arnés hasta el año de edad",
  "Reducción cerrada y yeso en espica",
  "Osteotomía pélvica de salvamento",
  "Vigilancia radiográfica cada 6 meses"
 ],
 "correct": 1,
 "whyCorrect": "Después de los 6 meses, o si el arnés falla, se indica reducción cerrada o abierta con inmovilización en espica; la cerrada es la primera opción.",
 "pearl": "Más de 6 meses o Pavlik fallido: reducir bajo anestesia y enyesar.",
 "trap": "Insistir con el arnés fuera de su ventana útil.",
 "cita": [
  {
   "donde": "Cureus 2023, displasia del desarrollo de la cadera, indicación",
   "texto": "If the hip reduction fails or the child is older than six months, then this is an indication for a closed or OR and Spica cast immobilization."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: su eficacia cae con la edad.",
  "Correcta: corresponde a esta edad y situación.",
  "No: es para casos no reducibles o de rescate.",
  "No: una luxación requiere reducción."
 ]
},
{
 "id": "ped-c422",
 "tipo": "conducta",
 "topic": "Pediatría · Displasia del desarrollo de la cadera: complicación del arnés",
 "difficulty": "residencia",
 "src": "cureus_ddh23",
 "vignette": "Al ajustar el arnés de Pavlik, los padres preguntan por qué no se debe <span class='hy'>forzar más la abducción</span> para que sane antes. ¿Qué se busca evitar?",
 "options": [
  "Necrosis avascular de la cabeza femoral",
  "Parálisis del nervio peroneo común",
  "Luxación inferior de la cadera",
  "Fractura de la diáfisis del fémur"
 ],
 "correct": 0,
 "whyCorrect": "La necrosis avascular es la complicación más grave del arnés y se asocia con abducción excesiva; la flexión excesiva puede causar luxación inferior o parálisis femoral.",
 "pearl": "Demasiada abducción: necrosis; demasiada flexión: nervio femoral.",
 "trap": "Pensar que más abducción acelera la curación.",
 "cita": [
  {
   "donde": "Cureus 2023, displasia del desarrollo de la cadera, necrosis",
   "texto": "Avascular necrosis (AVN) of the femoral head is reported as the most serious complication and is associated with excessive abduction of the hip."
  },
  {
   "donde": "Cureus 2023, displasia del desarrollo de la cadera, flexión",
   "texto": "Placing the harness such that the hips are flexed excessively may dislocate the joint in a downward direction or even result in femoral nerve palsy"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: se relaciona con abducción excesiva.",
  "No: el nervio en riesgo es el femoral.",
  "No: se asocia con flexión excesiva.",
  "No: no es complicación descrita."
 ]
},
{
 "id": "ped-c423",
 "tipo": "conducta",
 "topic": "Riesgo cardiovascular en la infancia · tamizaje universal de lípidos",
 "difficulty": "basica",
 "src": "aha_lip26",
 "vignette": "En el control de crecimiento, un niño sano de <span class='hy'>10 años</span>, sin antecedentes familiares conocidos, nunca ha tenido un perfil lipídico. ¿Qué indicas?",
 "options": [
  "Pedir el perfil lipídico como tamizaje",
  "Esperar a los 19 años para pedirlo",
  "Pedirlo solo si tiene obesidad",
  "Pedirlo si aparece un familiar afectado"
 ],
 "correct": 0,
 "whyCorrect": "Entre los 9 y los 11 años se recomienda tamizar con perfil lipídico a quienes no se han estudiado, para detectar hipercolesterolemia familiar y otros trastornos.",
 "pearl": "Perfil lipídico universal entre los 9 y 11 años.",
 "trap": "Tamizar solo al niño con obesidad o con antecedentes.",
 "cita": [
  {
   "donde": "Guía ACC/AHA de dislipidemia (Circulation 2026), tamizaje universal",
   "texto": "In children 9 to 11 y of age not previously tested, it is recommended to screen with a lipid profile"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: está en la edad recomendada.",
  "No: se pierde la ventana pediátrica.",
  "No: el tamizaje es universal a esta edad.",
  "No: muchas familias no se conocen afectadas."
 ]
},
{
 "id": "ped-c424",
 "tipo": "datos",
 "topic": "Riesgo cardiovascular en la infancia · tamizaje en cascada",
 "difficulty": "residencia",
 "src": "aha_lip26",
 "vignette": "Un hombre de 34 años acaba de recibir el diagnóstico de hipercolesterolemia familiar y pregunta por sus hijos sanos. ¿<span class='hy'>Desde qué edad</span> es razonable hacerles el perfil lipídico?",
 "options": [
  "Desde los 2 años",
  "Desde los 9 años",
  "Desde los 12 años",
  "Desde los 18 años"
 ],
 "correct": 0,
 "whyCorrect": "Con familiares de primer o segundo grado con hipercolesterolemia familiar, enfermedad prematura o hipercolesterolemia grave, el tamizaje en cascada puede empezar desde los 2 años.",
 "pearl": "Familia afectada: desde los 2 años. Sin antecedentes: 9 a 11.",
 "trap": "Aplicar la edad del tamizaje universal al hijo de un afectado.",
 "cita": [
  {
   "donde": "Guía ACC/AHA de dislipidemia (Circulation 2026), cascada",
   "texto": "starting at ≥2 y of age to identify FH"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la edad de inicio en cascada.",
  "No: es la edad del tamizaje universal.",
  "No: retrasa el diagnóstico sin motivo.",
  "No: se pierde toda la infancia."
 ]
},
{
 "id": "ped-c425",
 "tipo": "conducta",
 "topic": "Riesgo cardiovascular en la infancia · primer paso ante lípidos alterados",
 "difficulty": "basica",
 "src": "aha_lip26",
 "vignette": "Adolescente de 13 años con <span class='hy'>triglicéridos y colesterol no HDL elevados</span>, asintomático y sin criterios de hipercolesterolemia familiar. ¿Cuál es el manejo recomendado de entrada?",
 "options": [
  "Intervención sobre el estilo de vida",
  "Estatina de intensidad moderada",
  "Fibrato en dosis bajas",
  "Omega 3 en dosis altas"
 ],
 "correct": 0,
 "whyCorrect": "En niños y adolescentes con alteraciones lipídicas se recomienda el manejo del estilo de vida para mejorar el LDL, los triglicéridos y el colesterol no HDL.",
 "pearl": "Niño con dislipidemia sin causa grave: estilo de vida primero.",
 "trap": "Medicalizar antes de intervenir dieta y actividad.",
 "cita": [
  {
   "donde": "Guía ACC/AHA de dislipidemia (Circulation 2026), estilo de vida",
   "texto": "lifestyle management is recommended to improve LDL-C, TG, and non–HDL-C"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: es la base del manejo.",
  "No: no es el primer paso en este caso.",
  "No: no está indicado de entrada.",
  "No: no sustituye el estilo de vida."
 ]
},
{
 "id": "ped-c426",
 "tipo": "datos",
 "topic": "Neonatología · Dificultad respiratoria del prematuro: límite de los corticoides antenatales",
 "difficulty": "basica",
 "src": "eurds22",
 "vignette": "Una gestante tiene <span class='hy'>alto riesgo de parto pretérmino</span>. ¿Hasta cuántas semanas completas se le debe ofrecer el curso único de corticoides antenatales?",
 "options": [
  "28 semanas",
  "32 semanas",
  "34 semanas",
  "37 semanas"
 ],
 "correct": 2,
 "whyCorrect": "Se ofrece un curso único desde que el embarazo se considera potencialmente viable hasta las 34 semanas completas, idealmente al menos 24 horas antes del parto.",
 "pearl": "Curso único de corticoides hasta las 34 semanas completas.",
 "trap": "Confundirlo con el límite de 32 semanas del curso repetido.",
 "cita": [
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: corticoides",
   "texto": "from when pregnancy is considered potentially viable up to 34 completed weeks of gestation, ideally at least 24 h before birth"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: deja fuera a muchas gestantes que se benefician.",
  "No: es el límite para considerar un curso repetido.",
  "Correcta: es el límite del curso único.",
  "No: excede la recomendación."
 ]
},
{
 "id": "ped-c427",
 "tipo": "conducta",
 "topic": "Neonatología · Dificultad respiratoria del prematuro: presión de inicio al nacer",
 "difficulty": "residencia",
 "src": "eurds22",
 "vignette": "Recién nacido de 29 semanas que al nacer <span class='hy'>respira espontáneamente</span>, con quejido y retracciones. FC 140 lpm. ¿Cuál es la medida de soporte respiratorio inicial?",
 "options": [
  "CPAP con al menos 6 cm H2O",
  "Intubación y surfactante inmediatos",
  "Ventilación con bolsa y máscara",
  "Oxígeno libre por cámara cefálica"
 ],
 "correct": 0,
 "whyCorrect": "El prematuro que respira espontáneamente se estabiliza con CPAP; la intubación se reserva para quien no responde a la ventilación con presión positiva.",
 "pearl": "Prematuro que respira: CPAP de entrada, no intubación.",
 "trap": "Intubar de rutina por la prematurez.",
 "cita": [
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: CPAP",
   "texto": "Spontaneously breathing preterm infants should be stabilised using CPAP"
  },
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: presión",
   "texto": "Expert consensus is to start with CPAP pressure at least 6 cm H_2_O"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: estabiliza y evita ventilación invasiva.",
  "No: se reserva para la falla de la presión positiva.",
  "No: se usa en apnea o bradicardia, y es preferible el tubo en T.",
  "No: no entrega presión distensiva."
 ]
},
{
 "id": "ped-c428",
 "tipo": "datos",
 "topic": "Neonatología · Dificultad respiratoria del prematuro: FiO2 inicial en el menor de 28 semanas",
 "difficulty": "residencia",
 "src": "eurds22",
 "vignette": "Vas a recibir a un recién nacido de <span class='hy'>26 semanas</span> que requerirá estabilización en sala de partos. ¿Con qué FiO2 inicial programas el mezclador?",
 "options": [
  "0,21",
  "0,30",
  "0,60",
  "1,00"
 ],
 "correct": 1,
 "whyCorrect": "Se usa FiO2 inicial de 0,30 en menores de 28 semanas, 0,21 a 0,30 entre 28 y 31 semanas y 0,21 desde las 32, con ajustes por pulsooximetría.",
 "pearl": "Menor de 28 semanas: empezar con FiO2 0,30 y titular.",
 "trap": "Iniciar con oxígeno al 100 % en el prematuro extremo.",
 "cita": [
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: FiO2",
   "texto": "Use an initial FiO_2_ of 0.30 for babies <28 weeks of gestation and 0.21–0.30 for those 28–31 weeks, 0.21 for 32 weeks of gestation and above"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es la cifra desde las 32 semanas.",
  "Correcta: es la FiO2 para menores de 28 semanas.",
  "No: excede lo recomendado.",
  "No: produce hiperoxia."
 ]
},
{
 "id": "ped-c429",
 "tipo": "conducta",
 "topic": "Neonatología · Dificultad respiratoria del prematuro: cuándo dar surfactante",
 "difficulty": "dificil",
 "src": "eurds22",
 "vignette": "Prematuro de 28 semanas en CPAP de <span class='hy'>6 cm H2O</span> desde el nacimiento. A las 2 horas tiene más retracciones y necesita <span class='hy'>FiO2 0,40</span> para saturar 92 %. ¿Qué haces?",
 "options": [
  "Administrar surfactante",
  "Subir la FiO2 y observar 12 horas",
  "Iniciar ventilación mecánica convencional",
  "Iniciar dexametasona a dosis baja"
 ],
 "correct": 0,
 "whyCorrect": "Se propone tratar al prematuro que empeora con surfactante cuando requiere FiO2 mayor de 0,30 con CPAP de al menos 6 cm H2O, de forma temprana en el curso de la enfermedad.",
 "pearl": "CPAP 6 o más y FiO2 mayor de 0,30 en ascenso: surfactante.",
 "trap": "Solo subir el oxígeno y retrasar el surfactante.",
 "cita": [
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: umbral",
   "texto": "treat worsening babies with RDS when FiO_2_ > 0.30 on CPAP pressure ≥6 cm H_2_O"
  },
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: momento",
   "texto": "Rescue surfactant should be given early in the course of the disease"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: cumple el umbral de rescate.",
  "No: retrasa un tratamiento que debe ser temprano.",
  "No: se reserva para la falla de otros métodos.",
  "No: se considera tras una o dos semanas en ventilador."
 ]
},
{
 "id": "ped-c430",
 "tipo": "conducta",
 "topic": "Neonatología · Dificultad respiratoria del prematuro: técnica de administración del surfactante",
 "difficulty": "residencia",
 "src": "eurds22",
 "vignette": "Prematuro de 27 semanas que <span class='hy'>respira espontáneamente en CPAP</span> cumple criterios para surfactante. ¿Cuál es el método preferido para administrarlo?",
 "options": [
  "Catéter delgado con técnica LISA",
  "Tubo endotraqueal con ventilación prolongada",
  "Máscara laríngea como primera opción",
  "Nebulización a través de la interfaz"
 ],
 "correct": 0,
 "whyCorrect": "En quien respira espontáneamente en CPAP se prefiere la técnica LISA, con catéter delgado y sin ventilación mecánica.",
 "pearl": "Respira en CPAP: surfactante por LISA.",
 "trap": "Intubar y dejar ventilado para dar el surfactante.",
 "cita": [
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: LISA",
   "texto": "LISA is the preferred method of surfactant administration for spontaneously breathing babies on CPAP"
  },
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: máscara laríngea",
   "texto": "Laryngeal mask surfactant may be used for more mature infants >1.0 kg"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "Correcta: evita la ventilación mecánica.",
  "No: aumenta el daño pulmonar.",
  "No: es opción en niños más maduros de más de 1 kg.",
  "No: no es el método recomendado."
 ]
},
{
 "id": "ped-c431",
 "tipo": "datos",
 "topic": "Neonatología · Dificultad respiratoria del prematuro: dosis inicial de poractant alfa",
 "difficulty": "avanzada",
 "src": "eurds22",
 "vignette": "Vas a dar <span class='hy'>poractant alfa</span> como rescate a un prematuro con dificultad respiratoria. ¿Cuál es la dosis inicial preferida, en mg/kg?",
 "options": [
  "50 mg/kg",
  "100 mg/kg",
  "200 mg/kg",
  "400 mg/kg"
 ],
 "correct": 2,
 "whyCorrect": "Una dosis inicial de 200 mg/kg de poractant alfa es mejor que 100 mg/kg de poractant alfa o 100 mg/kg de beractant para el rescate.",
 "pearl": "Poractant de rescate: empezar con 200 mg/kg.",
 "trap": "Usar 100 mg/kg como primera dosis.",
 "cita": [
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: dosis",
   "texto": "An initial dose of 200 mg/kg of poractant alfa is better than 100 mg/kg of poractant alfa or 100 mg/kg beractant for rescue therapy"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es la dosis habitual de otro surfactante.",
  "No: rinde menos que la dosis alta.",
  "Correcta: es la dosis inicial preferida.",
  "No: no está recomendada como dosis inicial."
 ]
},
{
 "id": "ped-c432",
 "tipo": "datos",
 "topic": "Neonatología · Dificultad respiratoria del prematuro: meta de saturación",
 "difficulty": "basica",
 "src": "eurds22",
 "vignette": "Prematuro de 30 semanas ya estabilizado que <span class='hy'>recibe oxígeno suplementario</span> en la unidad neonatal. ¿Cuál es la meta de saturación?",
 "options": [
  "80 a 84 %",
  "85 a 89 %",
  "90 a 94 %",
  "96 a 100 %"
 ],
 "correct": 2,
 "whyCorrect": "La meta de saturación en el prematuro que recibe oxígeno es de 90 a 94 %, con alarmas en 89 y 95 %.",
 "pearl": "Prematuro con oxígeno: saturar entre 90 y 94 %.",
 "trap": "Buscar saturaciones cercanas a 100 %.",
 "cita": [
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: meta",
   "texto": "the saturation target should be between 90 and 94%"
  },
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: alarmas",
   "texto": "Alarm limits should be set to 89% and 95%"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la hipoxemia sostenida aumenta el daño.",
  "No: las metas bajas aumentan la mortalidad.",
  "Correcta: es el rango recomendado.",
  "No: la hiperoxia favorece la retinopatía."
 ]
},
{
 "id": "ped-c433",
 "tipo": "datos",
 "topic": "Neonatología · Dificultad respiratoria del prematuro: cafeína para retirar el ventilador",
 "difficulty": "avanzada",
 "src": "eurds22",
 "vignette": "Prematuro en ventilación mecánica en quien se planea la <span class='hy'>extubación</span>. ¿Cuál es la dosis de carga de citrato de cafeína?",
 "options": [
  "5 mg/kg",
  "10 mg/kg",
  "20 mg/kg",
  "40 mg/kg"
 ],
 "correct": 2,
 "whyCorrect": "La cafeína se usa para facilitar el destete con carga de 20 mg/kg y mantenimiento de 5 a 10 mg/kg.",
 "pearl": "Cafeína: carga 20 mg/kg, mantenimiento 5 a 10 mg/kg.",
 "trap": "Usar la dosis de mantenimiento como carga.",
 "cita": [
  {
   "donde": "Consenso europeo de dificultad respiratoria neonatal 2022: cafeína",
   "texto": "Caffeine (20 mg/kg loading, 5–10 mg/kg maintenance) should be used to facilitate weaning from MV"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es parte del rango de mantenimiento.",
  "No: es el límite alto del mantenimiento.",
  "Correcta: es la dosis de carga.",
  "No: duplica la carga recomendada."
 ]
},
{
 "id": "ped-c434",
 "tipo": "conducta",
 "topic": "Infectología · Sarampión: confirmación de laboratorio",
 "difficulty": "dificil",
 "src": "cdc_sar26",
 "vignette": "Niño de 3 años no vacunado con fiebre, tos, conjuntivitis y <span class='hy'>exantema maculopapular que inició hoy</span>. Sospechas sarampión. ¿Qué muestras tomas en esta primera consulta?",
 "options": [
  "Hemocultivo y biopsia de la lesión cutánea",
  "Solo suero para IgM, y repetir en un mes",
  "Suero para IgG como única prueba",
  "Suero para IgM y frotis faríngeo para RT-PCR"
 ],
 "correct": 3,
 "whyCorrect": "En todo paciente con sospecha se toman al primer contacto una muestra de suero y un frotis faríngeo o nasofaríngeo; la confirmación usa IgM y ARN viral por RT-PCR.",
 "pearl": "Sospecha de sarampión: suero más muestra respiratoria el mismo día.",
 "trap": "Pedir solo serología y perder la muestra para PCR y genotipo.",
 "cita": [
  {
   "donde": "CDC, Clinical Overview of Measles (actualizado 2026): muestras",
   "texto": "Obtain both a serum sample and a throat swab (or nasopharyngeal swab) from patients suspected to have measles at first contact with them"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no son pruebas de confirmación.",
  "No: falta la muestra respiratoria.",
  "No: no diagnostica infección aguda por sí sola.",
  "Correcta: cubre serología y detección del virus."
 ]
},
{
 "id": "ped-c435",
 "tipo": "datos",
 "topic": "Infectología · Sarampión: aislamiento",
 "difficulty": "residencia",
 "src": "cdc_sar26",
 "vignette": "Preescolar hospitalizado con sarampión confirmado. Enfermería pregunta <span class='hy'>cuánto tiempo mantener el aislamiento</span> después de la aparición del exantema.",
 "options": [
  "1 día",
  "4 días",
  "7 días",
  "14 días"
 ],
 "correct": 1,
 "whyCorrect": "El paciente debe permanecer aislado durante 4 días después de que aparece el exantema, con precauciones de transmisión aérea.",
 "pearl": "Contagioso desde 4 días antes hasta 4 días después del exantema.",
 "trap": "Levantar el aislamiento cuando cede la fiebre.",
 "cita": [
  {
   "donde": "CDC, Clinical Overview of Measles (actualizado 2026): aislamiento",
   "texto": "People who are infected should be isolated for 4 days after they develop a rash"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: todavía es contagioso.",
  "Correcta: es el periodo indicado.",
  "No: excede lo recomendado.",
  "No: excede con mucho el periodo contagioso."
 ]
},
{
 "id": "ped-c436",
 "tipo": "datos",
 "topic": "Infectología · Sarampión: vitamina A en lactantes",
 "difficulty": "avanzada",
 "src": "cdc_sar26",
 "vignette": "<span class='hy'>Lactante de 8 meses</span> hospitalizado por sarampión con neumonía. Vas a ordenar vitamina A, una dosis hoy y otra mañana. ¿Cuánto en cada dosis?",
 "options": [
  "50 000 UI",
  "100 000 UI",
  "200 000 UI",
  "400 000 UI"
 ],
 "correct": 1,
 "whyCorrect": "Los niños con sarampión grave deben recibir vitamina A: dos dosis, al diagnóstico y al día siguiente; de 6 a 11 meses son 100 000 UI cada una.",
 "pearl": "Vitamina A: 50 000 (<6 meses), 100 000 (6–11 meses), 200 000 (≥12 meses), dos días.",
 "trap": "Usar la dosis del mayor de 1 año.",
 "cita": [
  {
   "donde": "CDC, Clinical Overview of Measles (actualizado 2026): dosis",
   "texto": "100,000 IU for infants 6–11 months of age"
  },
  {
   "donde": "CDC, Clinical Overview of Measles (actualizado 2026): repetición",
   "texto": "it should be administered immediately upon diagnosis and repeated the next day for a total of 2 doses"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es la dosis del menor de 6 meses.",
  "Correcta: corresponde a 6–11 meses.",
  "No: es la dosis desde los 12 meses.",
  "No: supera la dosis y arriesga toxicidad."
 ]
},
{
 "id": "ped-c437",
 "tipo": "diagnostico",
 "topic": "Infectología · Sarampión: complicación tardía",
 "difficulty": "dificil",
 "src": "cdc_sar26",
 "vignette": "Niña de 9 años con <span class='hy'>deterioro escolar y conductual progresivo</span> de varios meses y ahora crisis convulsivas. Tuvo sarampión al año de edad. ¿Qué sospechas?",
 "options": [
  "Epilepsia de ausencias de la infancia",
  "Encefalitis aguda posinfecciosa",
  "Encefalomielitis aguda diseminada",
  "Panencefalitis esclerosante subaguda"
 ],
 "correct": 3,
 "whyCorrect": "La panencefalitis esclerosante subaguda es una degeneración rara y fatal con deterioro conductual e intelectual y convulsiones, que aparece 7 a 10 años después del sarampión.",
 "pearl": "Deterioro años después del sarampión: panencefalitis esclerosante subaguda.",
 "trap": "Confundirla con la encefalitis aguda, que ocurre durante la enfermedad.",
 "cita": [
  {
   "donde": "CDC, Clinical Overview of Measles (actualizado 2026): latencia",
   "texto": "Seizures that generally develop 7 to 10 years after measles infection"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no causa deterioro intelectual progresivo.",
  "No: ocurre durante la enfermedad aguda.",
  "No: es un cuadro agudo posinfeccioso.",
  "Correcta: latencia y clínica compatibles."
 ]
},
{
 "id": "ped-c438",
 "tipo": "conducta",
 "topic": "Infectología · Sarampión: antibióticos",
 "difficulty": "residencia",
 "src": "cdc_sar26",
 "vignette": "Niña de 5 años con sarampión, febril, con tos y conjuntivitis, <span class='hy'>sin signos de sobreinfección</span> al examen. La madre pide un antibiótico. ¿Qué indicas?",
 "options": [
  "Ribavirina oral desde el primer día",
  "Amoxicilina para prevenir la neumonía",
  "Azitromicina para acortar la enfermedad",
  "Manejo de soporte, sin antibiótico"
 ],
 "correct": 3,
 "whyCorrect": "No hay evidencia que respalde el uso rutinario de antibióticos; se reservan para las complicaciones bacterianas. El manejo es de soporte.",
 "pearl": "Antibiótico solo si hay complicación bacteriana.",
 "trap": "Formular antibiótico profiláctico por la tos y la fiebre.",
 "cita": [
  {
   "donde": "CDC, Clinical Overview of Measles (actualizado 2026): antibióticos",
   "texto": "There is no evidence to support routine use of antibiotics for measles treatment"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se ha usado en casos graves o inmunosuprimidos.",
  "No: no se recomienda profilaxis rutinaria.",
  "No: no actúa contra el virus.",
  "Correcta: no hay infección bacteriana."
 ]
},
{
 "id": "ped-c439",
 "tipo": "diagnostico",
 "topic": "Infectología · Fiebre reumática: intervalo PR en el paciente con carditis",
 "difficulty": "dificil",
 "src": "nrdp_fr26",
 "vignette": "Niña de 9 años con <span class='hy'>carditis demostrada por ecocardiograma</span>, fiebre y un intervalo PR prolongado, con infección estreptocócica reciente. ¿Cómo cuentas el PR prolongado para los criterios de Jones?",
 "options": [
  "Cuenta solo si el PR persiste a las dos semanas",
  "Cuenta como un criterio menor adicional",
  "Cuenta como un segundo criterio mayor",
  "No cuenta, porque la carditis ya es criterio mayor"
 ],
 "correct": 3,
 "whyCorrect": "El PR prolongado es criterio menor y solo se computa cuando la carditis no se ha contado como criterio mayor.",
 "pearl": "Carditis mayor anula el PR como menor.",
 "trap": "Contar dos veces la misma afectación cardiaca.",
 "cita": [
  {
   "donde": "Zühlke L, et al. Nat Rev Dis Primers 2026: Tabla 1",
   "texto": "Only counted if carditis is not a major manifestation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no existe ese requisito temporal.",
  "No: duplica la afectación cardiaca.",
  "No: el PR no es un criterio mayor.",
  "Correcta: evita contar dos veces el corazón."
 ]
},
{
 "id": "ped-c440",
 "tipo": "diagnostico",
 "topic": "Infectología · Fiebre reumática: mejor evidencia de infección estreptocócica",
 "difficulty": "residencia",
 "src": "nrdp_fr26",
 "vignette": "Niño de 8 años con artritis migratoria, evaluado tres semanas después de un dolor de garganta. ¿Cuál es la <span class='hy'>prueba más sólida</span> de infección estreptocócica previa?",
 "options": [
  "Una prueba rápida de antígeno positiva",
  "Un único título de anticuerpos elevado",
  "Un cultivo faríngeo positivo",
  "Un título de anticuerpos en ascenso"
 ],
 "correct": 3,
 "whyCorrect": "La evidencia de mayor peso es un título de anticuerpos antiestreptocócicos en ascenso; le siguen el título único elevado, el cultivo y las pruebas rápidas.",
 "pearl": "Lo más fuerte: títulos que suben.",
 "trap": "Dar al cultivo el primer lugar cuando la infección ya pasó.",
 "cita": [
  {
   "donde": "Zühlke L, et al. Nat Rev Dis Primers 2026: evidencia estreptocócica",
   "texto": "Highest evidence is a rising streptococcal antibody titre"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es inferior al ascenso de títulos.",
  "No: es válido pero de menor peso.",
  "No: puede reflejar estado de portador.",
  "Correcta: demuestra infección reciente."
 ]
},
{
 "id": "ped-c441",
 "tipo": "conducta",
 "topic": "Infectología · Fiebre reumática: analgesia antes de confirmar el diagnóstico",
 "difficulty": "avanzada",
 "src": "nrdp_fr26",
 "vignette": "Escolar con artralgias intensas y fiebre, en quien sospechas fiebre reumática aguda pero <span class='hy'>todavía no está confirmada</span>. ¿Qué das para el dolor?",
 "options": [
  "Prednisolona",
  "Naproxeno",
  "Ácido acetilsalicílico",
  "Acetaminofén"
 ],
 "correct": 3,
 "whyCorrect": "Se usa acetaminofén hasta confirmar el diagnóstico; los antiinflamatorios no esteroideos se inician después, porque pueden enmascarar la evolución articular.",
 "pearl": "Sin diagnóstico confirmado: acetaminofén.",
 "trap": "Iniciar antiinflamatorios y borrar la poliartritis migratoria.",
 "cita": [
  {
   "donde": "Zühlke L, et al. Nat Rev Dis Primers 2026: manejo sintomático",
   "texto": "Paracetamol until the diagnosis has been confirmed; NSAIDs after confirmation of the diagnosis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es de excepción y no es la primera línea.",
  "No: se reserva para después de confirmar.",
  "No: es antiinflamatorio y enmascara el cuadro.",
  "Correcta: no interfiere con el diagnóstico."
 ]
},
{
 "id": "ped-c442",
 "tipo": "conducta",
 "topic": "Infectología · Fiebre reumática: corea que interfiere con la vida diaria",
 "difficulty": "residencia",
 "src": "nrdp_fr26",
 "vignette": "Niña de 11 años con corea de Sydenham; los movimientos <span class='hy'>le impiden comer y escribir</span>. Además de la profilaxis antibiótica, ¿qué tratamiento sintomático consideras primero?",
 "options": [
  "Fenitoína",
  "Ácido valproico",
  "Levetiracetam",
  "Carbamazepina"
 ],
 "correct": 3,
 "whyCorrect": "Se puede considerar haloperidol o carbamazepina cuando la corea interfiere con las actividades; el valproato se reserva para casos refractarios.",
 "pearl": "Corea limitante: carbamazepina o haloperidol; valproato si no responde.",
 "trap": "Empezar por el fármaco reservado para refractarios.",
 "cita": [
  {
   "donde": "Zühlke L, et al. Nat Rev Dis Primers 2026: corea",
   "texto": "Haloperidol or carbamazepine can be considered if the abnormal movements interfere with daily activities; valproic acid reserved for refractory cases"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se usa para la corea reumática.",
  "No: se reserva para casos refractarios.",
  "No: no figura entre las opciones recomendadas.",
  "Correcta: es una de las opciones iniciales."
 ]
},
{
 "id": "ped-c443",
 "tipo": "datos",
 "topic": "Infectología · Fiebre reumática: intervalo de la penicilina benzatínica",
 "difficulty": "basica",
 "src": "nrdp_fr26",
 "vignette": "Adolescente que superó un primer episodio de fiebre reumática aguda e inicia profilaxis secundaria con <span class='hy'>penicilina benzatínica</span>. ¿Cada cuánto se aplica habitualmente?",
 "options": [
  "Cada 14 días",
  "Cada 28 días",
  "Cada 60 días",
  "Cada 90 días"
 ],
 "correct": 1,
 "whyCorrect": "La dosis se administra cada 28 días; en algunos pacientes con recurrencia pese a la adherencia puede acortarse a cada 3 semanas.",
 "pearl": "Profilaxis: cada 28 días.",
 "trap": "Espaciarla a intervalos que dejan niveles insuficientes.",
 "cita": [
  {
   "donde": "Zühlke L, et al. Nat Rev Dis Primers 2026: profilaxis secundaria",
   "texto": "A dose is administered every 28 days"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el intervalo habitual.",
  "Correcta: es la frecuencia recomendada.",
  "No: deja períodos sin protección.",
  "No: deja períodos sin protección."
 ]
},
{
 "id": "ped-c444",
 "tipo": "conducta",
 "topic": "Infectología · Fiebre reumática: duración de la profilaxis en enfermedad grave",
 "difficulty": "residencia",
 "src": "nrdp_fr26",
 "vignette": "Joven de 22 años con <span class='hy'>cardiopatía reumática grave</span> que cumplió 10 años de profilaxis sin recurrencias y pide suspenderla. ¿Qué le indicas?",
 "options": [
  "Cambiar a amoxicilina solo en invierno",
  "Suspenderla por superar los 10 años",
  "Suspenderla y tratar cada faringitis",
  "Mantenerla de por vida"
 ],
 "correct": 3,
 "whyCorrect": "En la cardiopatía reumática grave la profilaxis secundaria es de por vida; los 10 años o los 21 años de edad no bastan en este grupo.",
 "pearl": "Valvulopatía grave: profilaxis indefinida.",
 "trap": "Aplicar la duración de los casos leves a una enfermedad grave.",
 "cita": [
  {
   "donde": "Zühlke L, et al. Nat Rev Dis Primers 2026: duración",
   "texto": "lifelong secondary antibiotic prophylaxis in patients with severe RHD"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: deja la mayor parte del año sin protección.",
  "No: ese plazo no aplica a enfermedad grave.",
  "No: las recurrencias pueden ser inadvertidas.",
  "Correcta: la gravedad obliga a continuar."
 ]
},
{
 "id": "ped-c445",
 "tipo": "conducta",
 "topic": "Infectología · Fiebre reumática: inyección intramuscular con valvulopatía grave",
 "difficulty": "avanzada",
 "src": "nrdp_fr26",
 "vignette": "Mujer con <span class='hy'>estenosis mitral reumática grave e insuficiencia cardiaca</span> que necesita profilaxis secundaria. Según la advertencia de la American Heart Association, ¿qué penicilina prefieres?",
 "options": [
  "Benzatínica intravenosa cada 28 días",
  "Benzatínica intramuscular cada 28 días",
  "Benzatínica intramuscular cada 21 días",
  "Penicilina oral"
 ],
 "correct": 3,
 "whyCorrect": "Se han descrito colapso cardiovascular y muerte súbita tras la inyección en pacientes con valvulopatía grave, por lo que la advertencia recomienda penicilina oral.",
 "pearl": "Valvulopatía grave: pensar en penicilina oral.",
 "trap": "Aplicar la vía habitual sin valorar la reserva cardiovascular.",
 "cita": [
  {
   "donde": "Zühlke L, et al. Nat Rev Dis Primers 2026: seguridad",
   "texto": "patients with severe valve disease should receive oral penicillin instead of intramuscular BPG"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la benzatínica no se administra intravenosa.",
  "No: es la vía con el riesgo descrito.",
  "No: aumenta el número de inyecciones.",
  "Correcta: evita el riesgo de la inyección."
 ]
},
{
 "id": "ped-c446",
 "tipo": "datos",
 "topic": "Infectología · Fiebre reumática: edades del tamizaje ecocardiográfico",
 "difficulty": "dificil",
 "src": "nrdp_fr26",
 "vignette": "En un municipio con <span class='hy'>alta prevalencia de cardiopatía reumática</span> se planea tamizaje ecocardiográfico escolar según la OMS. ¿Qué grupo de edad incluyes?",
 "options": [
  "De 2 a 10 años",
  "De 5 a 19 años",
  "De 12 a 25 años",
  "De 15 a 45 años"
 ],
 "correct": 1,
 "whyCorrect": "La OMS recomienda el tamizaje en niños y adolescentes de 5 a 19 años, y en gestantes de poblaciones de alto riesgo.",
 "pearl": "Tamizaje: 5 a 19 años en zonas de riesgo.",
 "trap": "Iniciar el tamizaje en preescolares.",
 "cita": [
  {
   "donde": "Zühlke L, et al. Nat Rev Dis Primers 2026: tamizaje",
   "texto": "children and adolescents 5–19 years of age and for pregnant women in high-risk populations"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el rango recomendado.",
  "Correcta: es el grupo definido.",
  "No: deja fuera a los escolares menores.",
  "No: no es la población objetivo escolar."
 ]
},
{
 "id": "ped-c447",
 "tipo": "datos",
 "topic": "Endocrinología · Pubertad precoz: límites de edad",
 "difficulty": "basica",
 "src": "es_cpp26",
 "vignette": "Consultan por aparición de caracteres sexuales secundarios. Según la definición tradicional de pubertad precoz central, <span class='hy'>¿antes de qué edades</span> en niñas y niños se considera precoz?",
 "options": [
  "7 años en niñas y 8 en niños",
  "8 años en niñas y 9 en niños",
  "9 años en niñas y 10 en niños",
  "10 años en niñas y 11 en niños"
 ],
 "correct": 1,
 "whyCorrect": "La pubertad precoz central se define tradicionalmente como el desarrollo de caracteres sexuales secundarios antes de los 8 años en niñas y de los 9 en niños.",
 "pearl": "Precoz: antes de 8 (niñas) y 9 (niños).",
 "trap": "Usar el mismo corte para ambos sexos.",
 "cita": [
  {
   "donde": "Endocrine Society, pubertad precoz central 2026: definición",
   "texto": "before age 8 years in girls and age 9 years in boys"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: son cortes un año por debajo.",
  "Correcta: es la definición tradicional.",
  "No: son cortes un año por encima.",
  "No: son edades de pubertad normal."
 ]
},
{
 "id": "ped-c448",
 "tipo": "conducta",
 "topic": "Endocrinología · Pubertad precoz: telarquia entre los 7 y los 8 años",
 "difficulty": "residencia",
 "src": "es_cpp26",
 "vignette": "Niña de <span class='hy'>7 años y 6 meses</span> con botón mamario (Tanner B2), sin síntomas neurológicos y con velocidad de crecimiento normal. ¿Cuál es la conducta?",
 "options": [
  "Iniciar tratamiento con agonista de GnRH mensual",
  "Pedir prueba de estimulación con GnRH",
  "Solicitar resonancia cerebral contrastada",
  "Observar con examen físico cada 4 a 6 meses"
 ],
 "correct": 3,
 "whyCorrect": "Entre los 7 y los 8 años con telarquia B2 se sugiere espera vigilante antes de pedir laboratorio o imágenes.",
 "pearl": "7 a 8 años con B2: vigilar.",
 "trap": "Estudiar de inmediato toda telarquia antes de los 8 años.",
 "cita": [
  {
   "donde": "Endocrine Society, pubertad precoz central 2026: recomendación 1",
   "texto": "In girls who present with thelarche (Tanner B2) between ages 7.0 and 8.0 years, we suggest watchful waiting via periodic physical examinations"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no hay diagnóstico que tratar.",
  "No: es prematuro sin datos de progresión.",
  "No: no hay indicación de neuroimagen.",
  "Correcta: es lo sugerido en este grupo."
 ]
},
{
 "id": "ped-c449",
 "tipo": "conducta",
 "topic": "Endocrinología · Pubertad precoz: cuándo no basta observar",
 "difficulty": "avanzada",
 "src": "es_cpp26",
 "vignette": "Niña de 7 años y 3 meses con telarquia; en el último año la <span class='hy'>velocidad de crecimiento fue de 9 cm</span>. ¿Qué haces?",
 "options": [
  "Iniciar agonista de GnRH sin estudios",
  "Observar otros seis meses",
  "Tranquilizar y dar de alta",
  "Evaluar con LH basal y edad ósea"
 ],
 "correct": 3,
 "whyCorrect": "La aceleración del crecimiento, con velocidad puberal mayor de 6 cm/año, justifica evaluación inmediata con laboratorio y edad ósea.",
 "pearl": "Crecimiento acelerado: estudiar ya.",
 "trap": "Aplicar la espera vigilante pese a la aceleración.",
 "cita": [
  {
   "donde": "Endocrine Society, pubertad precoz central 2026: notas técnicas",
   "texto": "documented growth acceleration (ie, increasing height percentiles, pubertal growth velocity >6 cm/year)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: falta confirmar el diagnóstico.",
  "No: la observación no aplica con aceleración.",
  "No: hay un signo de progresión.",
  "Correcta: la aceleración obliga a estudiar."
 ]
},
{
 "id": "ped-c450",
 "tipo": "conducta",
 "topic": "Endocrinología · Pubertad precoz: hallazgos neurológicos",
 "difficulty": "residencia",
 "src": "es_cpp26",
 "vignette": "Escolar de sexo femenino, 92 meses de edad, desarrollo mamario incipiente. La madre cuenta <span class='hy'>cefaleas matutinas y que tropieza con objetos a los lados</span>. ¿Qué decides?",
 "options": [
  "Pedir solo edad ósea en forma ambulatoria",
  "Observar con examen físico cada seis meses",
  "Medir la talla y volver en un año",
  "Remitir a endocrinología pediátrica sin demora"
 ],
 "correct": 3,
 "whyCorrect": "La espera vigilante no aplica a niñas con hallazgos del sistema nervioso central; deben evaluarse con prontitud por endocrinología pediátrica.",
 "pearl": "Cefalea o campo visual alterado: evaluación inmediata.",
 "trap": "Aplicar la observación por tener 7 a 8 años.",
 "cita": [
  {
   "donde": "Endocrine Society, pubertad precoz central 2026: notas técnicas",
   "texto": "does not apply to girls with early thelarche who also exhibit CNS findings"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es insuficiente ante estos síntomas.",
  "No: la observación está excluida aquí.",
  "No: retrasa el diagnóstico de una lesión.",
  "Correcta: hay signos de alarma neurológica."
 ]
},
{
 "id": "ped-c451",
 "tipo": "diagnostico",
 "topic": "Endocrinología · Pubertad precoz: primera prueba de laboratorio",
 "difficulty": "residencia",
 "src": "es_cpp26",
 "vignette": "Niña de 6 años y medio con pubertad que progresa. ¿Cuál es la <span class='hy'>prueba inicial</span> para saber si es de origen central?",
 "options": [
  "Estradiol sérico aislado",
  "Estimulación con GnRH de entrada",
  "FSH basal aislada",
  "LH basal con ensayo ultrasensible"
 ],
 "correct": 3,
 "whyCorrect": "Se sugiere empezar con LH basal ultrasensible; la prueba de estimulación queda para cuando la LH basal es baja y la sospecha persiste.",
 "pearl": "Primero LH basal ultrasensible.",
 "trap": "Hacer prueba de estimulación a todas de entrada.",
 "cita": [
  {
   "donde": "Endocrine Society, pubertad precoz central 2026: recomendación 3",
   "texto": "we suggest an initial evaluation with a basal luteinizing hor- mone concentration by ultrasensitive assay"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no define el origen central.",
  "No: se reserva para LH basal baja.",
  "No: discrimina peor que la LH.",
  "Correcta: es el primer paso sugerido."
 ]
},
{
 "id": "ped-c452",
 "tipo": "conducta",
 "topic": "Endocrinología · Pubertad precoz: LH basal baja con clínica evidente",
 "difficulty": "dificil",
 "src": "es_cpp26",
 "vignette": "Niña con pubertad precoz <span class='hy'>rápidamente progresiva</span> y LH basal ultrasensible baja. ¿Cuál es el siguiente paso?",
 "options": [
  "Repetir la LH basal dentro de un año",
  "Descartar el origen central y dar de alta",
  "Resonancia de abdomen y pelvis",
  "Prueba de estimulación con GnRH"
 ],
 "correct": 3,
 "whyCorrect": "Con LH basal baja y evidencia clínica, el paso siguiente suele ser la estimulación con GnRH, sobre todo si la sospecha es alta o se necesita diagnóstico rápido.",
 "pearl": "LH basal baja no descarta: estimular.",
 "trap": "Excluir pubertad central solo por una LH basal baja.",
 "cita": [
  {
   "donde": "Endocrine Society, pubertad precoz central 2026: notas técnicas",
   "texto": "a GnRH/GnRH agonist stimulation test would generally be the next step in diagnostic evaluation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: demora demasiado en un cuadro rápido.",
  "No: la LH basal baja no lo descarta.",
  "No: no es el paso que sigue.",
  "Correcta: confirma o descarta el origen central."
 ]
},
{
 "id": "ped-c453",
 "tipo": "conducta",
 "topic": "Endocrinología · Pubertad precoz: resonancia cerebral",
 "difficulty": "avanzada",
 "src": "es_cpp26",
 "vignette": "Niña de <span class='hy'>7 años</span> con pubertad precoz central confirmada, sin cefalea, convulsiones ni alteraciones visuales. ¿Qué haces respecto a la resonancia cerebral?",
 "options": [
  "Cambiarla por tomografía de cráneo",
  "Pedirla por tener ya el diagnóstico",
  "Pedirla solo si la LH supera 5 UI/L",
  "No pedirla de forma rutinaria"
 ],
 "correct": 3,
 "whyCorrect": "En niñas de 6 a 8 años y niños de 8 a 9 años sin hallazgos neurológicos se sugiere no hacer resonancia de rutina.",
 "pearl": "Niña de 6 a 8 años sin síntomas: sin resonancia rutinaria.",
 "trap": "Aplicar la regla a menores de 6 años, que sí requieren imagen.",
 "cita": [
  {
   "donde": "Endocrine Society, pubertad precoz central 2026: recomendación 4",
   "texto": "In girls ages 6.0 to 8.0 years and boys ages 8.0 to 9.0 years with central precocious puberty and without central nervous system findings, we suggest that brain MRI should not be rou- tinely performed"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la tomografía no la reemplaza.",
  "No: no se justifica en este grupo.",
  "No: el nivel de LH no es el criterio.",
  "Correcta: es lo sugerido en esta edad."
 ]
},
{
 "id": "ped-c454",
 "tipo": "conducta",
 "topic": "Endocrinología · Pubertad precoz: presentación de acción prolongada",
 "difficulty": "dificil",
 "src": "es_cpp26",
 "vignette": "Niño con pubertad precoz central que iniciará tratamiento y planea usar a largo plazo una <span class='hy'>formulación trimestral o semestral</span> de agonista de GnRH. ¿Cómo comienzas?",
 "options": [
  "Con hormona de crecimiento y luego agonista",
  "Con seis meses de formulación mensual primero",
  "Con antagonista oral y luego el agonista",
  "Directamente con la formulación prolongada"
 ],
 "correct": 3,
 "whyCorrect": "Si se usará a largo plazo una preparación de acción prolongada, se sugiere iniciarla directamente sin fase mensual previa.",
 "pearl": "Si será prolongada, empezar prolongada.",
 "trap": "Exigir una fase mensual antes de la prolongada.",
 "cita": [
  {
   "donde": "Endocrine Society, pubertad precoz central 2026: recomendación 7",
   "texto": "we suggest initiating therapy with the long-acting gonadotropin-releasing hormone agonist preparation rather than initiating therapy with a monthly"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la hormona de crecimiento no se añade.",
  "No: la fase mensual previa no es necesaria.",
  "No: no forma parte del esquema.",
  "Correcta: es lo sugerido."
 ]
},
{
 "id": "ped-c455",
 "tipo": "conducta",
 "topic": "Endocrinología · Pubertad precoz: cómo monitorizar el tratamiento",
 "difficulty": "avanzada",
 "src": "es_cpp26",
 "vignette": "Niña en tratamiento con agonista de GnRH, con <span class='hy'>regresión de la mama y velocidad de crecimiento prepuberal</span>. ¿Cómo vigilas la supresión?",
 "options": [
  "Resonancia hipofisaria anual",
  "LH y estradiol antes de cada dosis",
  "Prueba de estimulación cada seis meses",
  "Seguimiento clínico y edad ósea anual"
 ],
 "correct": 3,
 "whyCorrect": "Sin datos de falla terapéutica no se recomienda la medición bioquímica rutinaria; basta el control clínico con edad ósea anual.",
 "pearl": "Si va bien clínicamente, no hace falta LH de control.",
 "trap": "Pedir hormonas de rutina sin sospecha de falla.",
 "cita": [
  {
   "donde": "Endocrine Society, pubertad precoz central 2026: recomendación 8",
   "texto": "we suggest against routine biochemical testing"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no sirve para medir la supresión.",
  "No: el control bioquímico rutinario no se sugiere.",
  "No: no está indicada sin falla.",
  "Correcta: basta la evaluación clínica."
 ]
},
{
 "id": "ped-c456",
 "tipo": "diagnostico",
 "topic": "Neonatología · Enterocolitis necrotizante: primeros signos",
 "difficulty": "basica",
 "src": "nrdp_nec26",
 "vignette": "Prematuro en la unidad neonatal, ya recibiendo leche por sonda, que empieza con <span class='hy'>residuos de leche sin digerir y abdomen distendido</span>. ¿Qué complicación debes descartar primero?",
 "options": [
  "Enfermedad de Hirschsprung",
  "Reflujo gastroesofágico",
  "Estenosis hipertrófica del píloro",
  "Enterocolitis necrotizante"
 ],
 "correct": 3,
 "whyCorrect": "La intolerancia a la vía oral con distensión abdominal suele ser la primera manifestación de la enterocolitis necrotizante, aunque es inespecífica.",
 "pearl": "Intolerancia + distensión en prematuro: pensar en enterocolitis.",
 "trap": "Atribuir los residuos a reflujo sin examinar el abdomen.",
 "cita": [
  {
   "donde": "Hackam DJ, et al. Nat Rev Dis Primers 2026: clínica",
   "texto": "The first signs of NEC are often feeding intolerance (spitting up non-digested formula or breastmilk) and abdominal distention"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: suele debutar con retraso del meconio.",
  "No: no explica la distensión abdominal.",
  "No: no es la causa típica en el prematuro.",
  "Correcta: es la urgencia a descartar."
 ]
},
{
 "id": "ped-c457",
 "tipo": "diagnostico",
 "topic": "Neonatología · Enterocolitis necrotizante: imagen diagnóstica",
 "difficulty": "residencia",
 "src": "nrdp_nec26",
 "vignette": "Prematuro de 29 semanas con distensión y deposición con sangre. ¿Qué estudio se considera el <span class='hy'>patrón de referencia</span> para confirmar la sospecha?",
 "options": [
  "Tránsito intestinal con bario",
  "Ecografía abdominal",
  "Tomografía abdominal contrastada",
  "Radiografía de abdomen"
 ],
 "correct": 3,
 "whyCorrect": "La radiografía de abdomen es el patrón de referencia: puede mostrar neumatosis, gas portal, aire libre y asas fijas o dilatadas. La ecografía es un complemento.",
 "pearl": "Primero la radiografía; la ecografía complementa.",
 "trap": "Reemplazar la radiografía por la ecografía.",
 "cita": [
  {
   "donde": "Hackam DJ, et al. Nat Rev Dis Primers 2026: imágenes",
   "texto": "The gold standard for diagnosis of NEC is abdominal radiography, which might reveal pneumatosis intestinalis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el contraste está fuera de lugar aquí.",
  "No: es un complemento útil, de baja especificidad.",
  "No: no se usa en el prematuro inestable.",
  "Correcta: es el patrón de referencia."
 ]
},
{
 "id": "ped-c458",
 "tipo": "diagnostico",
 "topic": "Neonatología · Enterocolitis necrotizante: perforación intestinal espontánea",
 "difficulty": "avanzada",
 "src": "nrdp_nec26",
 "vignette": "Prematuro extremo con distensión súbita; la radiografía muestra <span class='hy'>aire libre sin neumatosis intestinal</span>. ¿Qué diagnóstico es más probable?",
 "options": [
  "Íleo meconial complicado",
  "Enterocolitis necrotizante avanzada",
  "Vólvulo de intestino medio",
  "Perforación intestinal espontánea"
 ],
 "correct": 3,
 "whyCorrect": "La perforación intestinal espontánea se caracteriza por aire libre en ausencia de neumatosis, y su manejo difiere del de la enterocolitis.",
 "pearl": "Aire libre sin neumatosis: perforación espontánea.",
 "trap": "Llamar enterocolitis a todo neumoperitoneo del prematuro.",
 "cita": [
  {
   "donde": "Hackam DJ, et al. Nat Rev Dis Primers 2026: diagnóstico diferencial",
   "texto": "SIP is characterized by the presence of free air on abdominal X-ray, in the absence of pneumatosis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se asocia a fibrosis quística y obstrucción.",
  "No: suele acompañarse de neumatosis.",
  "No: se presenta con vómito bilioso y obstrucción.",
  "Correcta: es el patrón característico."
 ]
},
{
 "id": "ped-c459",
 "tipo": "conducta",
 "topic": "Neonatología · Enterocolitis necrotizante: manejo inicial confirmado",
 "difficulty": "residencia",
 "src": "nrdp_nec26",
 "vignette": "Recién nacido de 31 semanas con heces hemáticas; se informa gas dentro de la pared del colon. Hemodinámicamente estable. ¿Qué órdenes escribes primero?",
 "options": [
  "Colocar drenaje peritoneal preventivo",
  "Llevar a laparotomía de inmediato",
  "Continuar trofismo con leche humana",
  "Suspender vía oral e iniciar antibiótico"
 ],
 "correct": 3,
 "whyCorrect": "La enterocolitis confirmada se trata inicialmente con reposo intestinal, suspensión de la alimentación y antibióticos de amplio espectro.",
 "pearl": "Sin perforación: nada por vía oral y antibiótico.",
 "trap": "Operar por la sola presencia de neumatosis.",
 "cita": [
  {
   "donde": "Hackam DJ, et al. Nat Rev Dis Primers 2026: manejo",
   "texto": "All infants with confirmed NEC are managed initially with bowel rest and cessation of enteral feeds (nil per os, NPO)"
  },
  {
   "donde": "Hackam DJ, et al. Nat Rev Dis Primers 2026: manejo",
   "texto": "broad-spectrum antibiotics are initiated to combat bacterial infection"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el drenaje se reserva para perforación.",
  "No: no hay indicación quirúrgica.",
  "No: la alimentación debe suspenderse.",
  "Correcta: es el manejo médico inicial."
 ]
},
{
 "id": "ped-c460",
 "tipo": "datos",
 "topic": "Neonatología · Enterocolitis necrotizante: indicación quirúrgica absoluta",
 "difficulty": "residencia",
 "src": "nrdp_nec26",
 "vignette": "En la enterocolitis necrotizante, ¿cuál es la <span class='hy'>única indicación absoluta</span> de cirugía?",
 "options": [
  "Trombocitopenia progresiva",
  "Gas en la vena porta",
  "Asa intestinal fija",
  "Perforación intestinal"
 ],
 "correct": 3,
 "whyCorrect": "La perforación es la única indicación absoluta; el deterioro pese al manejo médico y otros hallazgos son indicaciones adicionales que se valoran en conjunto.",
 "pearl": "Indicación absoluta: perforación.",
 "trap": "Tomar el gas portal o el asa fija como indicación absoluta.",
 "cita": [
  {
   "donde": "Hackam DJ, et al. Nat Rev Dis Primers 2026: cirugía",
   "texto": "Intestinal perforation is the only absolute indication for surgery in NEC"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: orienta, pero no es absoluta.",
  "No: se valora junto con otros datos.",
  "No: aislada no obliga a operar.",
  "Correcta: es la única absoluta."
 ]
},
{
 "id": "ped-c461",
 "tipo": "conducta",
 "topic": "Neonatología · Enterocolitis necrotizante: asa fija como hallazgo único",
 "difficulty": "avanzada",
 "src": "ernica_nec25",
 "vignette": "Neonato pretérmino en tratamiento médico, estable, cuya radiografía de control muestra <span class='hy'>un asa fija</span> sin otro cambio clínico ni aire libre. ¿Qué haces?",
 "options": [
  "Llevar a laparotomía exploratoria",
  "Colocar un drenaje peritoneal primario",
  "Descartar el signo y reanudar la vía enteral",
  "Valorarla junto con la clínica y otros datos"
 ],
 "correct": 3,
 "whyCorrect": "La guía europea sugiere no tomar el asa fija aislada como indicación quirúrgica, sino valorarla con otros factores.",
 "pearl": "Un asa fija sola no lleva al quirófano.",
 "trap": "Operar por un único signo radiológico.",
 "cita": [
  {
   "donde": "ERNICA, cirugía de la enterocolitis necrotizante 2025: recomendación 1",
   "texto": "The panel suggests not to interpret the presence of a fixed bowel loop as single parameter as an indication for surgery but to consider the presence of a fixed bowel loop in combination with other factors"
  },
  {
   "donde": "ERNICA, cirugía de la enterocolitis necrotizante 2025: recomendación 2",
   "texto": "The panel suggests to choose either initial laparotomy or initial drainage to treat patients with suspected or confirmed perforation due to NEC"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: sola no es indicación de cirugía.",
  "No: el drenaje se plantea ante perforación.",
  "No: sigue siendo un dato a integrar.",
  "Correcta: se integra con otros factores."
 ]
},
{
 "id": "ped-c462",
 "tipo": "datos",
 "topic": "Neonatología · Enterocolitis necrotizante: frecuencia de los controles",
 "difficulty": "dificil",
 "src": "nrdp_nec26",
 "vignette": "Prematuro con enterocolitis confirmada en manejo médico. ¿Cada cuánto puede ser útil <span class='hy'>repetir la radiografía</span> para detectar a tiempo una perforación?",
 "options": [
  "Una vez por semana",
  "Cada 24 a 48 horas",
  "Cada 72 horas",
  "Cada 8 a 12 horas"
 ],
 "correct": 3,
 "whyCorrect": "Confirmada la enfermedad, repetir la radiografía cada 8 a 12 horas ayuda a seguir la evolución y a detectar neumoperitoneo o asa fija.",
 "pearl": "Radiografía seriada cada 8 a 12 horas.",
 "trap": "Esperar al deterioro clínico para repetir la imagen.",
 "cita": [
  {
   "donde": "Hackam DJ, et al. Nat Rev Dis Primers 2026: seguimiento",
   "texto": "repetitive abdominal radiological examination every 8–12h"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no sirve en la fase aguda.",
  "No: deja pasar demasiado tiempo.",
  "No: deja pasar demasiado tiempo.",
  "Correcta: es el intervalo descrito."
 ]
},
{
 "id": "ped-c463",
 "tipo": "conducta",
 "topic": "Neonatología · Enterocolitis necrotizante: alimentación después de operar",
 "difficulty": "dificil",
 "src": "ernica_nec25",
 "vignette": "Prematuro operado por enterocolitis, con estoma, <span class='hy'>sin signos de enfermedad activa ni de obstrucción</span>. ¿Cuándo reinicias la alimentación enteral?",
 "options": [
  "Tras el cierre programado del estoma",
  "Entre los días 10 y 14 posoperatorios",
  "Dentro de los 7 días tras la cirugía",
  "Al completar las 40 semanas corregidas"
 ],
 "correct": 2,
 "whyCorrect": "Sin enfermedad activa ni obstrucción se sugiere iniciar la alimentación enteral en los primeros 7 días tras la cirugía, con o sin estoma.",
 "pearl": "Alimentar temprano: dentro de la primera semana.",
 "trap": "Esperar al cierre del estoma para alimentar.",
 "cita": [
  {
   "donde": "ERNICA, cirugía de la enterocolitis necrotizante 2025: recomendación 5",
   "texto": "The panel suggests to start enteral feeding within 7 days after surgery for NEC in patients without active signs of ongoing disease or obstruction, with or without stoma"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se sugiere antes, haya o no estoma.",
  "No: es posterior al plazo sugerido.",
  "Correcta: es lo sugerido.",
  "No: la edad corregida no es el criterio."
 ]
},
{
 "id": "ped-c464",
 "tipo": "conducta",
 "topic": "Neonatología · Enterocolitis necrotizante: prevención con la alimentación",
 "difficulty": "basica",
 "src": "nrdp_nec26",
 "vignette": "Nace un prematuro de muy bajo peso y la leche de su madre es insuficiente. Para <span class='hy'>reducir el riesgo de enterocolitis</span>, ¿con qué complementas?",
 "options": [
  "Dextrosa oral hasta que la madre produzca",
  "Fórmula para lactante a término",
  "Fórmula de soya",
  "Leche humana pasteurizada de donante"
 ],
 "correct": 3,
 "whyCorrect": "La leche de banco y el uso prudente de antibióticos han reducido la incidencia de enterocolitis; si falta leche propia, las opciones son la de donante o la fórmula para prematuros.",
 "pearl": "Sin leche propia suficiente: leche de banco.",
 "trap": "Usar cualquier fórmula sin considerar el riesgo.",
 "cita": [
  {
   "donde": "Hackam DJ, et al. Nat Rev Dis Primers 2026: prevención",
   "texto": "administration of donor breast milk and avoiding excessive use of antibiotics"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no aporta la nutrición necesaria.",
  "No: no está diseñada para prematuros.",
  "No: no protege contra la enterocolitis.",
  "Correcta: es la estrategia preventiva."
 ]
},
{
 "id": "ped-c465",
 "tipo": "conducta",
 "topic": "Neonatología · Hipoglucemia neonatal: a quién tamizar",
 "difficulty": "basica",
 "src": "jcm_hipog26",
 "vignette": "En sala de partos nace un niño sano y sin síntomas. ¿En cuál de estas situaciones está indicado el <span class='hy'>control programado de glucemia</span>?",
 "options": [
  "Nacido a las 39 semanas por cesárea programada",
  "A término, peso adecuado, madre hipertensa sin fármacos",
  "Hijo de madre con diabetes gestacional",
  "A término, madre con hipotiroidismo tratado"
 ],
 "correct": 2,
 "whyCorrect": "Las guías coinciden en tamizar de forma dirigida a los neonatos de riesgo: pretérminos, pequeños para la edad gestacional, hijos de madre diabética y enfermos.",
 "pearl": "Tamizaje dirigido: prematuro, pequeño, hijo de diabética, enfermo.",
 "trap": "Medir glucemia a todo recién nacido sano.",
 "cita": [
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, 1. Introduction",
   "texto": "particularly among at-risk newborns such as preterm infants, small-for-gestational-age (SGA) neonates, infants of diabetic mothers, and critically ill neonates."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la cesárea no figura entre los grupos de riesgo.",
  "No: no está entre los grupos de riesgo descritos.",
  "Correcta: es un grupo de riesgo.",
  "No: no está entre los grupos de riesgo descritos."
 ]
},
{
 "id": "ped-c466",
 "tipo": "conducta",
 "topic": "Neonatología · Hipoglucemia neonatal: asintomático con factor de riesgo",
 "difficulty": "residencia",
 "src": "jcm_hipog26",
 "vignette": "Hijo de madre diabética, 2 horas de vida, <span class='hy'>asintomático y con succión adecuada</span>, con glucemia de 30 mg/dL. ¿Cuál es la primera medida?",
 "options": [
  "Bolo y luego infusión de dextrosa al 10 % intravenosa",
  "Glucagón intramuscular y traslado a UCI neonatal",
  "Nuevo control en 3 horas",
  "Gel oral de dextrosa al 40 % y alimentar"
 ],
 "correct": 3,
 "whyCorrect": "En neonatos asintomáticos o con síntomas leves seleccionados, el gel de dextrosa al 40 % es de primera línea, junto con la alimentación, y puede evitar la vía intravenosa.",
 "pearl": "Asintomático: gel y leche, no vena.",
 "trap": "Canalizar de entrada a un neonato que succiona bien.",
 "cita": [
  {
   "donde": "Rusu C, et al. J Clin Med 2026: tratamiento",
   "texto": "40% oral dextrose gel as first-line therapy for selected asymptomatic or mildly symptomatic neonates"
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, 5. Integrated Clinical Algorithm for Practice",
   "texto": "Transitional Management: Early and frequent feeding; consider 40% oral dextrose gel; re-test at 30–60 min."
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, 2. Historical Overview of Diagnosis and Treatment",
   "texto": "incorporation of 40% oral dextrose gel have reduced the need for intravenous therapy and NICU admission to selected cases."
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, evolución del manejo",
   "texto": "rapid escalation for severe or symptomatic cases"
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, tabla de algoritmos",
   "texto": "NO IV ACCESS give Glucagon IM"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: la vía intravenosa se reserva para casos graves o sintomáticos.",
  "No: el glucagón intramuscular figura para cuando no hay acceso venoso.",
  "No: hay que intervenir y repetir la medición en 30 a 60 minutos.",
  "Correcta: es la primera línea en el asintomático."
 ]
},
{
 "id": "ped-c467",
 "tipo": "conducta",
 "topic": "Neonatología · Hipoglucemia neonatal: neonato sintomático",
 "difficulty": "residencia",
 "src": "jcm_hipog26",
 "vignette": "Recién nacido pretérmino con <span class='hy'>temblor, hipotonía y una convulsión</span>; el glucómetro marca un valor muy bajo. ¿Qué haces?",
 "options": [
  "Pasar dextrosa al 50 % intravenosa",
  "Dar gel oral y repetir en una hora",
  "Iniciar dextrosa al 10 % intravenosa",
  "Poner glucagón intramuscular y reevaluar"
 ],
 "correct": 2,
 "whyCorrect": "La hipoglucemia sintomática se trata de inmediato; los casos graves o sintomáticos requieren glucosa intravenosa y monitorización continua.",
 "pearl": "Con síntomas: vena, sin esperar.",
 "trap": "Intentar primero la vía oral en un neonato que convulsiona.",
 "cita": [
  {
   "donde": "Rusu C, et al. J Clin Med 2026: tratamiento",
   "texto": "Severe or symptomatic cases require IV glucose infusion and continuous monitoring"
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, tabla de algoritmos",
   "texto": "Give IV 10% glucose 2.5 mL/kg"
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, tabla de algoritmos",
   "texto": "NO IV ACCESS give Glucagon IM"
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, texto completo",
   "texto": "All guidelines recommended targeted screening of at-risk neonates and immediate treatment of symptomatic hypoglycemia."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: en el neonato se usa dextrosa al 10 %, no concentrada.",
  "No: el cuadro grave exige glucosa intravenosa.",
  "Correcta: es una urgencia.",
  "No: se reserva para cuando no hay acceso venoso."
 ]
},
{
 "id": "ped-c468",
 "tipo": "conducta",
 "topic": "Neonatología · Hipoglucemia neonatal: confirmar la lectura del glucómetro",
 "difficulty": "dificil",
 "src": "jcm_hipog26",
 "vignette": "Neonato asintomático con una <span class='hy'>lectura baja en el glucómetro</span> de cabecera. ¿Qué haces?",
 "options": [
  "Repetir con glucómetro y tratar según el promedio",
  "Confirmar con laboratorio y tratar según el resultado",
  "Confirmar con laboratorio e iniciar dextrosa intravenosa",
  "Confirmar con laboratorio y dar gel oral de dextrosa"
 ],
 "correct": 3,
 "whyCorrect": "Los glucómetros son poco exactos en valores bajos; se confirma con el laboratorio sin demorar el tratamiento, y en el asintomático el gel oral de dextrosa al 40 % es de primera línea.",
 "pearl": "Glucometría baja: confirmar, pero tratar a tiempo.",
 "trap": "Tomar el glucómetro como valor definitivo o dejar de tratar esperando.",
 "cita": [
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, 6. Discussion",
   "texto": "A further challenge in neonatal hypoglycemia management is the limited accuracy of point-of-care glucometers at low glucose concentrations."
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, 5. Integrated Clinical Algorithm for Practice",
   "texto": "Severe or symptomatic cases require IV glucose infusion and continuous monitoring"
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, 6. Discussion",
   "texto": "40% oral dextrose gel as first-line therapy for selected asymptomatic or mildly symptomatic neonates"
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, 6. Discussion",
   "texto": "confirming low readings with laboratory testing or a blood gas analyzer when feasible—without delaying treatment disproportionately"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: repetir el mismo método conserva la inexactitud.",
  "No: la confirmación no debe demorar el tratamiento.",
  "No: la vía intravenosa se reserva para casos graves o sintomáticos.",
  "Correcta: confirma sin demorar el tratamiento oral."
 ]
},
{
 "id": "ped-c469",
 "tipo": "conducta",
 "topic": "Neonatología · Hipoglucemia neonatal: hipoglucemia que persiste",
 "difficulty": "avanzada",
 "src": "jcm_hipog26",
 "vignette": "Neonato de <span class='hy'>cuatro días</span> que sigue presentando hipoglucemias pese a alimentarse y recibir aportes. ¿Cuál es el paso indicado?",
 "options": [
  "Subir el aporte de glucosa y repetir el control",
  "Iniciar hidrocortisona empírica",
  "Tomar muestra crítica y estudio endocrino-metabólico",
  "Sostener gel oral y alimentación más frecuente"
 ],
 "correct": 2,
 "whyCorrect": "La hipoglucemia que persiste más allá de 48 a 72 horas exige tomar la muestra crítica, apuntar a glucemias más altas e iniciar evaluación endocrina y metabólica.",
 "pearl": "Más de 48 a 72 horas: buscar la causa.",
 "trap": "Seguir tratándola como transitoria.",
 "cita": [
  {
   "donde": "Rusu C, et al. J Clin Med 2026: hipoglucemia persistente",
   "texto": "Persistent Hypoglycemia (>48–72 h): Obtain critical sample; target higher glucose levels; initiate endocrine–metabolic evaluation"
  },
  {
   "donde": "J Clin Med 2026, hipoglucemia neonatal, 6. Discussion",
   "texto": "Persistent or recurrent hypoglycemia beyond the transitional period warrants timely etiologic evaluation, including endocrine and metabolic assessment"
  },
  {
   "donde": "Rusu C, 5. Integrated Clinical Algorithm for Practice",
   "texto": "Transitional Management: Early and frequent feeding; consider 40% oral dextrose gel; re-test at 30–60 min"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: pasadas 48 a 72 horas ya obliga a estudiar.",
  "No: primero se toma la muestra crítica y se busca la causa.",
  "Correcta: obliga a estudiar la causa.",
  "No: es manejo de la etapa transicional, ya superada."
 ]
},
{
 "id": "ped-c470",
 "tipo": "diagnostico",
 "topic": "Neonatología · Hipoglucemia neonatal: causa a sospechar",
 "difficulty": "avanzada",
 "src": "jcm_hipog26",
 "vignette": "Lactante de una semana con <span class='hy'>hipoglucemias recurrentes</span>, pasada la etapa de transición. ¿Qué causas debes estudiar?",
 "options": [
  "Ingesta insuficiente o estrés por frío",
  "Efecto de la diabetes materna o del bajo peso",
  "Policitemia o betabloqueadores maternos",
  "Hiperinsulinismo o errores del metabolismo"
 ],
 "correct": 3,
 "whyCorrect": "La hipoglucemia que persiste más allá de la transición exige estudio endocrino y metabólico; demorarlo puede retrasar el diagnóstico de hiperinsulinismo congénito o de errores innatos del metabolismo.",
 "pearl": "Persistente: estudiar hiperinsulinismo y errores innatos.",
 "trap": "Seguir atribuyéndola a factores de riesgo de la transición.",
 "cita": [
  {
   "donde": "Rusu C, et al. J Clin Med 2026: etiología",
   "texto": "Persistent or recurrent hypoglycemia beyond the transitional period warrants timely etiologic evaluation, including endocrine and metabolic assessment"
  },
  {
   "donde": "Rusu C, et al. J Clin Med 2026: etiología",
   "texto": "conditions such as congenital hyperinsulinism or inborn errors of metabolism"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: lo que persiste pide buscar causas endocrinas o metabólicas.",
  "No: tras la transición se estudian causas endocrinas o metabólicas.",
  "No: no explica por sí sola una hipoglucemia que persiste.",
  "Correcta: son las causas a descartar."
 ]
},
{
 "id": "ped-c471",
 "tipo": "conducta",
 "topic": "Endocrinología · Síndrome de Turner: cuándo ofrecer hormona de crecimiento",
 "difficulty": "residencia",
 "src": "ejendo_ts24",
 "vignette": "Niña de 3 años con síndrome de Turner confirmado, cuya talla viene cayendo de percentil. Los padres preguntan si conviene <span class='hy'>esperar a la pubertad</span> para tratar la talla. ¿Qué respondes?",
 "options": [
  "Iniciar estrógenos a dosis plena ahora",
  "Esperar a que inicie la pubertad inducida",
  "Ofrecer ya la hormona de crecimiento",
  "Tratar solo si hay deficiencia de la hormona"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda ofrecer la hormona de crecimiento temprano, incluso desde los 2 años, porque la falla de crecimiento empieza antes del nacimiento.",
 "pearl": "Turner: hormona de crecimiento temprana.",
 "trap": "Exigir una deficiencia demostrada para tratar.",
 "cita": [
  {
   "donde": "Guía internacional de síndrome de Turner 2024: recomendación 2.1",
   "texto": "We recommend offering growth hormone (GH) treatment early, because growth failure in TS starts before birth"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: adelanta el cierre de las epífisis.",
  "No: se pierde potencial de crecimiento.",
  "Correcta: previene más pérdida de talla.",
  "No: la indicación no depende de una deficiencia."
 ]
},
{
 "id": "ped-c472",
 "tipo": "conducta",
 "topic": "Endocrinología · Síndrome de Turner: inducción de la pubertad",
 "difficulty": "residencia",
 "src": "ejendo_ts24",
 "vignette": "Niña con síndrome de Turner de <span class='hy'>11 años y medio</span>, sin desarrollo mamario y con FSH elevada en dos mediciones. ¿Qué haces?",
 "options": [
  "Progesterona sola de forma cíclica",
  "Anticonceptivo oral combinado a dosis usual",
  "Vigilancia sin hormonas hasta los 16 años",
  "Estrógeno a dosis baja con ascenso gradual"
 ],
 "correct": 3,
 "whyCorrect": "Con FSH elevada en al menos dos mediciones se recomienda iniciar estrógeno a dosis baja entre los 11 y 12 años y aumentarla en 2 a 4 años.",
 "pearl": "FSH alta a los 11 o 12: estrógeno en dosis baja.",
 "trap": "Usar un anticonceptivo para inducir la pubertad.",
 "cita": [
  {
   "donde": "Guía internacional de síndrome de Turner 2024: recomendación 3.2",
   "texto": "We recommend initiation of low dose estrogen replacement between 11 and 12 years of age, if FSH is elevated on at least two sequential measurements"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la progesterona se añade después.",
  "No: aporta dosis demasiado altas para empezar.",
  "No: retrasa en exceso la maduración ósea y sexual.",
  "Correcta: reproduce la pubertad normal."
 ]
},
{
 "id": "ped-c473",
 "tipo": "conducta",
 "topic": "Endocrinología · Síndrome de Turner: cuándo añadir progesterona",
 "difficulty": "dificil",
 "src": "ejendo_ts24",
 "vignette": "Adolescente con Turner en reemplazo con estrógeno desde hace dos años que presenta su <span class='hy'>primer sangrado por disrupción</span>. ¿Qué sigue?",
 "options": [
  "Duplicar la dosis de estrógeno",
  "Suspender el estrógeno un año",
  "Añadir progesterona cíclica",
  "Cambiar a hormona de crecimiento"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda añadir progesterona cíclica cuando aparece el sangrado, habitualmente tras 18 a 24 meses de estrógeno sin oposición.",
 "pearl": "Primer sangrado: agregar progestágeno.",
 "trap": "Mantener estrógeno solo y exponer el endometrio.",
 "cita": [
  {
   "donde": "Guía internacional de síndrome de Turner 2024: recomendación 3.5",
   "texto": "We recommend adding cyclic progesterone once breakthrough bleeding occurs"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aumenta el riesgo endometrial.",
  "No: el reemplazo debe continuar.",
  "Correcta: protege el endometrio.",
  "No: no sustituye el reemplazo estrogénico."
 ]
},
{
 "id": "ped-c474",
 "tipo": "conducta",
 "topic": "Endocrinología · Síndrome de Turner: recién nacida con sospecha prenatal",
 "difficulty": "avanzada",
 "src": "ejendo_ts24",
 "vignette": "Recién nacida con diagnóstico prenatal de Turner; la ecocardiografía fetal y el examen al nacer fueron <span class='hy'>normales</span>. ¿Qué haces con el corazón?",
 "options": [
  "Cateterismo cardíaco antes del egreso",
  "Alta sin ningún otro estudio cardíaco",
  "Primer ecocardiograma al cumplir 9 años",
  "Ecocardiograma a los 2 o 3 días de vida"
 ],
 "correct": 3,
 "whyCorrect": "Ante diagnóstico o sospecha prenatal se recomienda ecocardiograma transtorácico a los 2 o 3 días de vida aunque el fetal y el examen sean normales.",
 "pearl": "Turner neonatal: ecocardiograma aunque todo parezca normal.",
 "trap": "Confiar en la ecocardiografía fetal normal.",
 "cita": [
  {
   "donde": "Guía internacional de síndrome de Turner 2024: recomendación 4.4",
   "texto": "be examined with transthoracic echocardiography (TTE) at day 2 to day 3 of life"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es invasivo y no está indicado.",
  "No: una coartación puede pasar inadvertida.",
  "No: es demasiado tarde para el primero.",
  "Correcta: es lo recomendado."
 ]
},
{
 "id": "ped-c475",
 "tipo": "conducta",
 "topic": "Endocrinología · Síndrome de Turner: estudio renal al diagnóstico",
 "difficulty": "basica",
 "src": "ejendo_ts24",
 "vignette": "Niña de 7 años recién diagnosticada de síndrome de Turner, asintomática y con presión normal. Además del corazón, ¿qué imagen pides <span class='hy'>al momento del diagnóstico</span>?",
 "options": [
  "Tomografía de abdomen",
  "Resonancia cerebral",
  "Ecografía renal",
  "Gammagrafía ósea"
 ],
 "correct": 2,
 "whyCorrect": "Se recomienda ecografía renal al diagnóstico para detectar anomalías congénitas del riñón y las vías urinarias.",
 "pearl": "Turner: corazón y riñón desde el diagnóstico.",
 "trap": "No estudiar el riñón por falta de síntomas.",
 "cita": [
  {
   "donde": "Guía internacional de síndrome de Turner 2024: recomendación 7.21",
   "texto": "We recommend a renal ultrasound at time of diagnosis to identify congenital anomalies of the kidney and urinary tract"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: irradia y no es la primera elección.",
  "No: no hay indicación neurológica.",
  "Correcta: es lo recomendado.",
  "No: no aporta al seguimiento inicial."
 ]
},
{
 "id": "ped-c476",
 "tipo": "datos",
 "topic": "Endocrinología · Síndrome de Turner: tamizaje de tiroides",
 "difficulty": "dificil",
 "src": "ejendo_ts24",
 "vignette": "En el seguimiento de una niña con síndrome de Turner, ¿cómo se tamiza el <span class='hy'>hipotiroidismo</span>?",
 "options": [
  "Ecografía de tiroides anual desde el nacimiento",
  "TSH solo si aparecen síntomas",
  "Anticuerpos antitiroideos cada mes",
  "TSH cada 1 a 2 años desde los 2 años"
 ],
 "correct": 3,
 "whyCorrect": "Se recomienda medir TSH cada 1 a 2 años desde los 2 años y durante la adultez; si está alta, buscar anticuerpos antitiroideos.",
 "pearl": "TSH periódica desde los 2 años.",
 "trap": "Esperar los síntomas en una población de alto riesgo autoinmune.",
 "cita": [
  {
   "donde": "Guía internacional de síndrome de Turner 2024: recomendación 7.41",
   "texto": "We recommend screening for hypothyroidism with measurement of TSH every 1-2 years starting at 2 years of age"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es la prueba de tamizaje.",
  "No: el tamizaje es para antes de los síntomas.",
  "No: se piden si la TSH está alta.",
  "Correcta: es el esquema recomendado."
 ]
},
{
 "id": "ped-c477",
 "tipo": "datos",
 "topic": "Endocrinología · Síndrome de Turner: tamizaje de enfermedad celíaca",
 "difficulty": "avanzada",
 "src": "ejendo_ts24",
 "vignette": "Los padres de una paciente 45,X sin molestias digestivas preguntan si hay que <span class='hy'>descartar intolerancia autoinmune al gluten</span>. ¿Qué plan les propones?",
 "options": [
  "Con síntomas, con antigliadina de tipo IgG",
  "A los 12 años, con biopsia duodenal de rutina",
  "A los 2 años, antitransglutaminasa e IgA total",
  "Desde el nacimiento, con genotipo HLA anual"
 ],
 "correct": 2,
 "whyCorrect": "En asintomáticas se recomienda antitransglutaminasa IgA con IgA total desde los 2 años y luego cada 2 a 5 años.",
 "pearl": "Celíaca: serología periódica desde los 2 años.",
 "trap": "Pedir la serología sin medir la IgA total.",
 "cita": [
  {
   "donde": "Guía internacional de síndrome de Turner 2024: recomendación 7.30",
   "texto": "We recommend screening for celiac disease by measuring tissue transglutaminase antibodies (TTG IgA with total IgA) in asymptomatic individuals starting at age 2 years"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se tamiza también sin síntomas.",
  "No: la biopsia no es prueba de tamizaje.",
  "Correcta: es lo recomendado.",
  "No: el genotipo no se repite."
 ]
},
{
 "id": "ped-c478",
 "tipo": "diagnostico",
 "topic": "Endocrinología · Síndrome de Turner: material del cromosoma Y",
 "difficulty": "avanzada",
 "src": "ejendo_ts24",
 "vignette": "Niña con cariotipo 45,X que presenta <span class='hy'>clitoromegalia y vello de patrón masculino</span>. ¿Qué estudio pides?",
 "options": [
  "Ecografía renal de control",
  "Cortisol basal como único estudio",
  "Repetir el cariotipo dentro de un año",
  "Búsqueda molecular de material del cromosoma Y"
 ],
 "correct": 3,
 "whyCorrect": "Con cariotipo 45,X y signos de virilización se recomienda buscar material del cromosoma Y por PCR u otro método molecular, por el riesgo de gonadoblastoma.",
 "pearl": "Virilización en Turner: buscar cromosoma Y.",
 "trap": "Darse por satisfecho con el cariotipo estándar.",
 "cita": [
  {
   "donde": "Guía internacional de síndrome de Turner 2024: recomendación 1.14",
   "texto": "We recommend screening for Y chromosomal material by PCR or other molecular method in TS individuals with a 45,X karyotype and signs of virilization"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no estudia la virilización.",
  "No: no explica por sí solo el cuadro.",
  "No: repetir igual no detecta mosaicos ocultos.",
  "Correcta: define el riesgo gonadal."
 ]
},
{
 "id": "ped-c479",
 "tipo": "diagnostico",
 "topic": "Endocrinología · Hiperplasia suprarrenal congénita: genitales ambiguos en 46,XX",
 "difficulty": "basica",
 "src": "jcem_hsc25",
 "vignette": "Recién nacido con <span class='hy'>clitoromegalia y fusión labial posterior</span>, sin gónadas palpables, cariotipo 46,XX. ¿Cuál es la causa más frecuente?",
 "options": [
  "Deficiencia de 11β-hidroxilasa",
  "Deficiencia de 3β-hidroxiesteroide deshidrogenasa",
  "Deficiencia de 21-hidroxilasa",
  "Deficiencia de aromatasa"
 ],
 "correct": 2,
 "whyCorrect": "La deficiencia de 21-hidroxilasa es la causa más común de ambigüedad genital en neonatos 46,XX.",
 "pearl": "46,XX virilizada: pensar en 21-hidroxilasa.",
 "trap": "Asignar el sexo por el aspecto externo sin estudiar.",
 "cita": [
  {
   "donde": "Nokoff NJ, et al. J Clin Endocrinol Metab 2025: clínica",
   "texto": "21OHD is the most common cause of genital ambiguity in 46,XX infants"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es menos frecuente que la de 21-hidroxilasa.",
  "No: es menos frecuente que la de 21-hidroxilasa.",
  "Correcta: es la causa más común en 46,XX.",
  "No: es menos frecuente que la de 21-hidroxilasa."
 ]
},
{
 "id": "ped-c480",
 "tipo": "diagnostico",
 "topic": "Endocrinología · Hiperplasia suprarrenal congénita: crisis en el varón",
 "difficulty": "residencia",
 "src": "jcem_hsc25",
 "vignette": "Lactante varón de <span class='hy'>12 días</span>, genitales de aspecto normal, con vómito, diarrea, hipotensión, sodio bajo y potasio alto. ¿Qué sospechas?",
 "options": [
  "Sepsis neonatal de inicio tardío",
  "Estenosis hipertrófica del píloro",
  "Gastroenteritis viral con deshidratación grave e hipovolemia",
  "Crisis suprarrenal por hiperplasia congénita"
 ],
 "correct": 3,
 "whyCorrect": "El varón no muestra cambios evidentes en los genitales y puede pasar inadvertido; la crisis aparece entre los 7 y 20 días con hiponatremia e hiperkalemia.",
 "pearl": "Varón con choque y potasio alto entre los 7 y 20 días: suprarrenal.",
 "trap": "Descartar una causa suprarrenal porque los genitales del varón son normales.",
 "cita": [
  {
   "donde": "Nokoff NJ, et al. J Clin Endocrinol Metab 2025: crisis",
   "texto": "Patients are at risk of developing an adrenal crisis between 7 and up to 20 days of age"
  },
  {
   "donde": "Nokoff NJ, et al. J Clin Endocrinol Metab 2025: alteraciones",
   "texto": "hypovolemia, hypoglycemia, hyponatremia, and hyperkalemia"
  },
  {
   "donde": "JCEM 2025, hiperplasia suprarrenal congénita, Newborn Screening and Diagnosis",
   "texto": "Infants with 46,XY karyotype can be missed, as there are no overt physical characteristics."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: sodio bajo y potasio alto a esta edad apuntan a crisis suprarrenal.",
  "No: sodio bajo y potasio alto a esta edad apuntan a crisis suprarrenal.",
  "No: sodio bajo y potasio alto a esta edad apuntan a crisis suprarrenal.",
  "Correcta: explica edad, choque y electrolitos."
 ]
},
{
 "id": "ped-c481",
 "tipo": "datos",
 "topic": "Endocrinología · Hiperplasia suprarrenal congénita: tamizaje neonatal",
 "difficulty": "residencia",
 "src": "jcem_hsc25",
 "vignette": "¿Qué metabolito se mide en la <span class='hy'>primera etapa del tamizaje neonatal</span> de hiperplasia suprarrenal congénita?",
 "options": [
  "Hormona adrenocorticotropa",
  "Cortisol en sangre de talón",
  "17-hidroxiprogesterona",
  "Renina plasmática"
 ],
 "correct": 2,
 "whyCorrect": "El tamizaje de primera etapa usa 17-hidroxiprogesterona con valores de referencia según la edad gestacional; los positivos requieren confirmación.",
 "pearl": "Tamizaje: 17-OH-progesterona, ajustada por edad gestacional.",
 "trap": "Tratar un tamizaje positivo como diagnóstico confirmado.",
 "cita": [
  {
   "donde": "JCEM 2025, hiperplasia suprarrenal congénita, Newborn Screening and Diagnosis",
   "texto": "Guidelines recommend that first-tier screens use 17-hydroxyprogesterone (17-OHP) assays standardized to a common technology with norms by gestational age"
  },
  {
   "donde": "JCEM 2025, hiperplasia suprarrenal congénita, Newborn Screening and Diagnosis",
   "texto": "False positive rates are high; therefore, any positive screen requires confirmatory testing"
  },
  {
   "donde": "JCEM 2025, hiperplasia suprarrenal congénita, Mineralocorticoid Treatment",
   "texto": "Therefore, careful monitoring of blood pressure and serum plasma renin activity can aid in the titration of sodium chloride and fludrocortisone dosing"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es el marcador de la primera etapa.",
  "No: no es el marcador de la primera etapa.",
  "Correcta: es el marcador de tamizaje.",
  "No: se usa para ajustar el mineralocorticoide en el seguimiento."
 ]
},
{
 "id": "ped-c482",
 "tipo": "conducta",
 "topic": "Endocrinología · Hiperplasia suprarrenal congénita: glucocorticoide en el niño en crecimiento",
 "difficulty": "dificil",
 "src": "jcem_hsc25",
 "vignette": "Lactante con forma clásica confirmada. ¿Qué glucocorticoide eliges para el <span class='hy'>mantenimiento durante el crecimiento</span>?",
 "options": [
  "Hidrocortisona en suspensión oral comercial",
  "Dexametasona en una sola dosis diaria nocturna",
  "Prednisolona en suspensión cada 12 horas",
  "Hidrocortisona en tabletas, tres veces al día"
 ],
 "correct": 3,
 "whyCorrect": "Se recomienda hidrocortisona de 10 a 15 mg/m²/día en tres tomas; se desaconsejan las suspensiones orales y los glucocorticoides de acción larga.",
 "pearl": "Niño que crece: hidrocortisona en tres dosis.",
 "trap": "Usar glucocorticoides de acción larga y frenar la talla.",
 "cita": [
  {
   "donde": "Nokoff NJ, et al. J Clin Endocrinol Metab 2025: tratamiento",
   "texto": "The 2018 Endocrine Society guidelines recommend hydrocortisone in doses of 10 to 15 mg/m2/day divided 3 times per day for growing individuals"
  },
  {
   "donde": "Nokoff NJ, et al. J Clin Endocrinol Metab 2025: presentaciones",
   "texto": "recommend against the use of oral hydrocortisone suspensions due to uneven drug distribution in the liquid form, or long-acting glucocorticoids because of adverse impacts on growth"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: la distribución del fármaco en el líquido es irregular.",
  "No: su acción larga afecta el crecimiento.",
  "No: lo recomendado es hidrocortisona en tres tomas.",
  "Correcta: es el esquema recomendado."
 ]
},
{
 "id": "ped-c483",
 "tipo": "conducta",
 "topic": "Endocrinología · Hiperplasia suprarrenal congénita: mineralocorticoide en el lactante",
 "difficulty": "avanzada",
 "src": "jcem_hsc25",
 "vignette": "Lactante con forma clásica <span class='hy'>virilizante simple</span>, sin pérdida de sal evidente. Además del glucocorticoide, ¿qué indicas?",
 "options": [
  "Fludrocortisona cuando aparezca hiponatremia",
  "Control periódico de electrolitos",
  "Fludrocortisona y sodio",
  "Suplemento de sodio"
 ],
 "correct": 2,
 "whyCorrect": "Todos los lactantes con la forma clásica, perdedora de sal o virilizante simple, deben recibir fludrocortisona y sodio suficiente.",
 "pearl": "Lactante con forma clásica: fludrocortisona siempre indicada en esta etapa.",
 "trap": "Negar el mineralocorticoide por no haber pérdida de sal clínica.",
 "cita": [
  {
   "donde": "Nokoff NJ, et al. J Clin Endocrinol Metab 2025: mineralocorticoide",
   "texto": "all infants with classic CAH (salt-wasting and simple virilizing) receive fludrocortisone and adequate dietary sodium"
  },
  {
   "donde": "JCEM 2025, hiperplasia suprarrenal congénita, Mineralocorticoid Treatment",
   "texto": "Clinically apparent aldosterone deficiency is present in those with classic CAH, but subclinical aldosterone is present in all forms of 21OHD"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el déficit de aldosterona puede ser subclínico y se trata sin esperar.",
  "No: vigilar sin tratar deja ese déficit.",
  "Correcta: hay déficit subclínico de aldosterona en todas las formas.",
  "No: el sodio solo no reemplaza al mineralocorticoide."
 ]
},
{
 "id": "ped-c484",
 "tipo": "conducta",
 "topic": "Endocrinología · Hiperplasia suprarrenal congénita: cuándo dar dosis de estrés",
 "difficulty": "residencia",
 "src": "jcem_hsc25",
 "vignette": "Niño de 6 años con hiperplasia suprarrenal congénita clásica en tratamiento. ¿En cuál de estas situaciones debe recibir <span class='hy'>dosis de estrés</span> de glucocorticoide?",
 "options": [
  "Examen escolar que le genera mucha ansiedad",
  "Resfriado común que cursa sin fiebre",
  "Golpe leve en la rodilla al jugar",
  "Anestesia para una resonancia magnética"
 ],
 "correct": 3,
 "whyCorrect": "Requieren dosis de estrés la enfermedad febril, la gastroenteritis con deshidratación, la cirugía con anestesia general, la anestesia por otras razones y el trauma mayor; no el estrés emocional.",
 "pearl": "La anestesia, aun sin cirugía, pide dosis de estrés.",
 "trap": "Creer que un procedimiento sin cirugía no necesita dosis adicional.",
 "cita": [
  {
   "donde": "Nokoff NJ, et al. J Clin Endocrinol Metab 2025: dosis de estrés",
   "texto": "require stress-dose glucocorticoids with any febrile illness, gastroenteritis with dehydration, surgery with general anesthesia, anesthesia for other reasons, or major trauma"
  },
  {
   "donde": "Nokoff NJ, et al. J Clin Endocrinol Metab 2025: dosis de estrés",
   "texto": "recommend against increased glucocorticoid doses for mental or emotional stress"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el estrés emocional no lo amerita.",
  "No: sin fiebre no está entre las indicaciones.",
  "No: se indica ante un trauma mayor, no uno leve.",
  "Correcta: la anestesia por cualquier razón la requiere."
 ]
},
{
 "id": "ped-c485",
 "tipo": "conducta",
 "topic": "Endocrinología · Hiperplasia suprarrenal congénita: meta de la 17-hidroxiprogesterona",
 "difficulty": "avanzada",
 "src": "jcem_hsc25",
 "vignette": "En el control, un niño con hiperplasia tiene <span class='hy'>17-OH-progesterona normal</span> y ha subido mucho de peso con velocidad de talla baja. ¿Qué interpretas?",
 "options": [
  "Subtratamiento: subir el glucocorticoide",
  "Control óptimo: mantener sin cambios la dosis actual",
  "Sobretratamiento: reducir el glucocorticoide",
  "Falla de adherencia: añadir dexametasona"
 ],
 "correct": 2,
 "whyCorrect": "No se debe normalizar por completo la 17-OH-progesterona: un valor normal indica sobretratamiento y riesgo de Cushing iatrogénico.",
 "pearl": "17-OHP normal en HSC no es la meta.",
 "trap": "Celebrar la cifra normal e ignorar el crecimiento.",
 "cita": [
  {
   "donde": "Nokoff NJ, et al. J Clin Endocrinol Metab 2025: seguimiento",
   "texto": "Clinicians should not attempt to completely normalize 17-OHP concentrations, as this will result in overtreatment and iatrogenic Cushing syndrome"
  },
  {
   "donde": "JCEM 2025, hiperplasia suprarrenal congénita, Monitoring",
   "texto": "On physical and radiographic examination, providers should evaluate for growth acceleration, signs of virilization, and advanced bone maturation, as these may indicate undertreatment."
  },
  {
   "donde": "Nokoff NJ, Monitoring",
   "texto": "with the exception of 17-OHP, where normal values indicate overtreatment"
  },
  {
   "donde": "Nokoff NJ, Monitoring",
   "texto": "Decreased growth velocity, accelerated weight gain, and hypertension may occur with chronic overtreatment"
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: el exceso de andrógenos aceleraría la talla.",
  "No: el crecimiento y el peso dicen lo contrario.",
  "Correcta: hay exceso de glucocorticoide.",
  "No: hay signos de sobretratamiento, no de falta de dosis."
 ]
},
{
 "id": "ped-c486",
 "tipo": "diagnostico",
 "topic": "Nutrición pediátrica · Obesidad: clasificación por percentil",
 "difficulty": "residencia",
 "src": "jama_obesped26",
 "vignette": "Niño de 8 años con un IMC que equivale al <span class='hy'>128 % del percentil 95</span> para su edad y sexo. ¿Cómo lo clasificas?",
 "options": [
  "Sobrepeso",
  "Obesidad clase 1",
  "Obesidad clase 3",
  "Obesidad clase 2"
 ],
 "correct": 3,
 "whyCorrect": "La clase 2 va de 120 % a menos de 140 % del percentil 95 (o IMC de 35 o más, lo que sea menor) y ya es obesidad grave.",
 "pearl": "Clase 1: hasta <120 % del P95; clase 2: 120 a <140 %; clase 3: 140 % o más.",
 "trap": "Quedarse en «obesidad» sin estratificar la gravedad.",
 "cita": [
  {
   "donde": "Fox CK, et al. JAMA 2026: clases",
   "texto": "Class 2: BMI ≥120% to <140% of 95th percentile (or BMI ≥35, whichever is lower)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el sobrepeso está por debajo del percentil 95.",
  "No: la clase 1 queda por debajo del 120 %.",
  "No: la clase 3 empieza en el 140 %.",
  "Correcta: está entre 120 % y 140 % del percentil 95."
 ]
},
{
 "id": "ped-c487",
 "tipo": "conducta",
 "topic": "Nutrición pediátrica · Obesidad: cuándo pensar en causa monogénica",
 "difficulty": "residencia",
 "src": "jama_obesped26",
 "vignette": "Niña de 4 años con obesidad grave desde los 2 años y <span class='hy'>hambre insaciable</span>. Crece bien y su desarrollo es normal. Además de apoyar cambios de estilo de vida, ¿qué haces?",
 "options": [
  "Solicitar prueba de tolerancia a la glucosa",
  "Pedir cortisol libre en orina de 24 horas",
  "Remitir para estudio genético",
  "Iniciar metformina y controlar en 3 meses"
 ],
 "correct": 2,
 "whyCorrect": "Obesidad grave antes de los 5 años con hiperfagia sugiere una forma monogénica y obliga a remitir a genética.",
 "pearl": "Obesidad grave antes de los 5 años + hiperfagia: genética.",
 "trap": "Atribuirlo solo a la dieta y esperar.",
 "cita": [
  {
   "donde": "Fox CK, et al. JAMA 2026: monogénica",
   "texto": "Severe obesity onset before age 5 y, hyperphagia Suggests monogenic obesity; genetics referral indicated"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no busca la causa de este cuadro temprano.",
  "No: crece bien, sin datos de exceso de cortisol.",
  "Correcta: el inicio temprano con hiperfagia lo indica.",
  "No: no aclara la causa y no es el paso inicial."
 ]
},
{
 "id": "ped-c488",
 "tipo": "diagnostico",
 "topic": "Nutrición pediátrica · Obesidad: talla que se frena",
 "difficulty": "residencia",
 "src": "jama_obesped26",
 "vignette": "Niño de 9 años que ha ganado mucho peso y en el último año <span class='hy'>casi no ha crecido en talla</span>. ¿Qué sugiere este patrón?",
 "options": [
  "Un retraso normal previo a la pubertad",
  "Obesidad exógena por exceso de ingesta",
  "Una forma monogénica con hiperfagia",
  "Una causa endocrina que amerita remisión"
 ],
 "correct": 3,
 "whyCorrect": "La velocidad de crecimiento atenuada en un niño que gana peso sugiere trastorno endocrino, como déficit de hormona de crecimiento o Cushing.",
 "pearl": "Sube de peso y no crece: buscar causa endocrina.",
 "trap": "Asumir obesidad exógena sin mirar la curva de talla.",
 "cita": [
  {
   "donde": "Fox CK, et al. JAMA 2026: endocrino",
   "texto": "Attenuated growth velocity, violaceous striae, dorsocervical hump Suggests endocrine disorder, such as growth hormone deficiency or Cushing syndrome; endocrinology referral indicated"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no se debe asumir con esta ganancia de peso.",
  "No: no explica que la talla se detenga.",
  "No: lo típico es inicio temprano e hiperfagia.",
  "Correcta: la talla frenada es la señal de alarma."
 ]
},
{
 "id": "ped-c489",
 "tipo": "conducta",
 "topic": "Nutrición pediátrica · Obesidad: tamizaje de comorbilidades",
 "difficulty": "residencia",
 "src": "jama_obesped26",
 "vignette": "Niña de 11 años, asintomática, con IMC en el <span class='hy'>percentil 96</span>. La presión arterial ya se midió. ¿Qué tamizaje metabólico pides?",
 "options": [
  "Insulina basal e índice HOMA en ayunas",
  "Perfil lipídico y TSH, sin otras pruebas",
  "Perfil lipídico, glucemia o HbA1c y ALT",
  "Ecografía hepática y cortisol de la mañana"
 ],
 "correct": 2,
 "whyCorrect": "Desde los 10 años con sobrepeso u obesidad se tamiza dislipidemia (perfil lipídico), prediabetes o diabetes (glucemia, curva o HbA1c) y esteatosis (ALT).",
 "pearl": "Desde los 10 años: lípidos, glucosa y ALT.",
 "trap": "Pedir insulina o imágenes como tamizaje.",
 "cita": [
  {
   "donde": "Fox CK, et al. JAMA 2026: lípidos",
   "texto": "Fasting lipid panel for ages ≥10 y with overweight or obesity"
  },
  {
   "donde": "Fox CK, et al. JAMA 2026: glucosa",
   "texto": "Fasting plasma glucose or oral glucose tolerance test or HbA1c for ages ≥10 y"
  },
  {
   "donde": "Fox CK, et al. JAMA 2026: hígado",
   "texto": "MASLD ALT for ages ≥10 y"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no forman parte del tamizaje indicado.",
  "No: omite glucosa e hígado.",
  "Correcta: cubre lípidos, glucosa e hígado.",
  "No: el tamizaje hepático es con ALT."
 ]
},
{
 "id": "ped-c490",
 "tipo": "datos",
 "topic": "Nutrición pediátrica · Obesidad: intensidad del tratamiento conductual",
 "difficulty": "dificil",
 "src": "jama_obesped26",
 "vignette": "Niño de 7 años con obesidad. Vas a remitirlo a un programa familiar de comportamiento y estilo de vida. ¿Qué <span class='hy'>intensidad mínima</span> debe ofrecer?",
 "options": [
  "6 horas de contacto en 3 a 12 meses",
  "12 horas de contacto en 3 a 12 meses",
  "26 horas de contacto en 3 a 12 meses",
  "52 horas de contacto en 3 a 12 meses"
 ],
 "correct": 2,
 "whyCorrect": "El tratamiento intensivo aporta 26 o más horas de contacto entre 3 y 12 meses, en formato familiar.",
 "pearl": "Intensivo = 26 horas o más en 3 a 12 meses.",
 "trap": "Creer que un par de consultas de consejería bastan.",
 "cita": [
  {
   "donde": "Fox CK, et al. JAMA 2026: intensidad",
   "texto": "IHBLT provides 26 or more contact hours over 3 to 12 months"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: queda muy por debajo de la dosis recomendada.",
  "No: no alcanza la dosis recomendada.",
  "Correcta: es el mínimo recomendado.",
  "No: supera el mínimo que define el programa."
 ]
},
{
 "id": "ped-c491",
 "tipo": "conducta",
 "topic": "Nutrición pediátrica · Obesidad: consejería breve en consulta",
 "difficulty": "residencia",
 "src": "jama_obesped26",
 "vignette": "Padres de un niño de 6 años con obesidad preguntan si bastan los <span class='hy'>consejos breves en cada control</span> de consulta. ¿Qué respondes y ofreces?",
 "options": [
  "No bastan: metformina como primera medida",
  "Sí bastan si se repiten en cada control",
  "No bastan: dieta estricta solo para el niño",
  "No bastan: programa familiar intensivo"
 ],
 "correct": 3,
 "whyCorrect": "La consejería breve en atención primaria no logra una mejoría significativa; se recomienda un programa intensivo, multicomponente y basado en la familia.",
 "pearl": "Consejería breve no es tratamiento intensivo.",
 "trap": "Repetir el mismo consejo esperando otro resultado.",
 "cita": [
  {
   "donde": "Fox CK, et al. JAMA 2026: consejería",
   "texto": "brief office-based primary care interventions did not meaningfully improve obesity in children."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no reemplaza el manejo del estilo de vida.",
  "No: no mejoran la obesidad de forma significativa.",
  "No: la intervención debe incluir a la familia.",
  "Correcta: es lo que sí reduce el IMC."
 ]
},
{
 "id": "ped-c492",
 "tipo": "conducta",
 "topic": "Nutrición pediátrica · Obesidad: ronquido y apnea del sueño",
 "difficulty": "basica",
 "src": "jama_obesped26",
 "vignette": "Niña de 7 años con obesidad que <span class='hy'>ronca todas las noches</span>, tiene cefalea matutina y dificultad para concentrarse. ¿Qué estudio pides?",
 "options": [
  "Cuestionario de sueño y control anual",
  "Oximetría puntual en la consulta",
  "Radiografía lateral del cuello",
  "Polisomnografía nocturna"
 ],
 "correct": 3,
 "whyCorrect": "Con ronquido, apneas, enuresis, cefalea matutina, fatiga o falta de concentración se indica polisomnografía.",
 "pearl": "Obesidad con ronquido y síntomas diurnos: polisomnografía.",
 "trap": "Conformarse con una saturación normal de día.",
 "cita": [
  {
   "donde": "Fox CK, et al. JAMA 2026: sueño",
   "texto": "Obtain polysomnogram with snoring, apnea, nocturnal enuresis, morning headache, fatigue, difficulty concentrating"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: ya tiene síntomas que exigen estudio.",
  "No: una medida despierta no evalúa el sueño.",
  "No: no diagnostica apnea del sueño.",
  "Correcta: es el estudio que confirma la apnea."
 ]
},
{
 "id": "ped-c493",
 "tipo": "datos",
 "topic": "Nutrición pediátrica · Obesidad: fármacos en menores de 12 años",
 "difficulty": "dificil",
 "src": "jama_obesped26",
 "vignette": "Los padres de un niño de 9 años con obesidad preguntan por medicamentos. Según la FDA, ¿cuál es el <span class='hy'>único fármaco para obesidad</span> aprobado en menores de 12 años?",
 "options": [
  "Metformina, si hay resistencia a la insulina",
  "Liraglutida, en obesidad desde los 6 años",
  "Setmelanotida, en formas genéticas específicas",
  "Semaglutida, en obesidad grave de base común"
 ],
 "correct": 2,
 "whyCorrect": "Bajo los 12 años la FDA solo aprueba setmelanotida, para ciertas obesidades monogénicas, Bardet-Biedl y obesidad hipotalámica adquirida.",
 "pearl": "Menores de 12: solo setmelanotida (formas específicas) según la FDA.",
 "trap": "Confundir la aprobación europea de liraglutida con la de la FDA.",
 "cita": [
  {
   "donde": "Fox CK, et al. JAMA 2026: FDA",
   "texto": "The only obesity pharmacotherapy currently approved by the US Food and Drug Administration (FDA) for children younger than 12 years is setmelanotide"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no está aprobada para tratar obesidad.",
  "No: esa aprobación es europea, no de la FDA.",
  "Correcta: es la única aprobación en ese grupo.",
  "No: no está aprobada en menores de 12."
 ]
},
{
 "id": "ped-c494",
 "tipo": "conducta",
 "topic": "Neonatología · Líquido meconiado: recién nacido no vigoroso",
 "difficulty": "residencia",
 "src": "amsu_mas24",
 "vignette": "Recién nacido a término con líquido amniótico meconiado, <span class='hy'>hipotónico y sin esfuerzo respiratorio</span>. Ya está bajo la lámpara de calor radiante. ¿Qué haces?",
 "options": [
  "Administrar surfactante en la sala de partos de forma inmediata",
  "Intubar y aspirar la tráquea antes de cualquier ventilación",
  "Aspirar estómago y orofaringe antes de estimular la respiración",
  "Pasos iniciales y, si no respira, ventilación con presión positiva"
 ],
 "correct": 3,
 "whyCorrect": "Ya no se recomienda la intubación y aspiración traqueal de rutina: se completan los pasos iniciales y, si persiste sin respirar o con frecuencia menor de 100, se ventila.",
 "pearl": "No retrasar la ventilación por aspirar meconio.",
 "trap": "Aplicar la conducta antigua de intubar a todo no vigoroso.",
 "cita": [
  {
   "donde": "Dini G, et al. Ann Med Surg 2024: pasos",
   "texto": "If the infant still does not show adequate breathing efforts or has a heart rate of less than 100 beats per minute after the initial steps, PPV should be initiated."
  },
  {
   "donde": "Dini G, et al. Ann Med Surg 2024: rutina",
   "texto": "recommended against routine endotracheal intubation for non-vigorous MSAF neonates"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es parte de la reanimación inicial.",
  "No: ya no se recomienda como rutina.",
  "No: retrasa la ventilación sin beneficio demostrado.",
  "Correcta: prioriza la ventilación efectiva."
 ]
},
{
 "id": "ped-c495",
 "tipo": "conducta",
 "topic": "Neonatología · Líquido meconiado: obstrucción durante la ventilación",
 "difficulty": "dificil",
 "src": "amsu_mas24",
 "vignette": "Recién nacido no vigoroso con meconio espeso. Se ventila con máscara, pero <span class='hy'>el tórax no se eleva</span> pese a corregir la técnica; se sospecha obstrucción. ¿Qué haces?",
 "options": [
  "Suspender la ventilación y dar solo oxígeno libre",
  "Continuar la misma ventilación hasta que mejore",
  "Aspirar la tráquea con un aspirador de meconio",
  "Iniciar compresiones torácicas sin ventilar"
 ],
 "correct": 2,
 "whyCorrect": "La aspiración traqueal con aspirador de meconio está indicada cuando la obstrucción impide una ventilación efectiva.",
 "pearl": "Aspirar tráquea solo si la obstrucción impide ventilar.",
 "trap": "Creer que la tráquea ya no se aspira en ningún caso.",
 "cita": [
  {
   "donde": "Dini G, et al. Ann Med Surg 2024: indicación",
   "texto": "Tracheal suction with a meconium aspirator is indicated if airway obstruction prevents effective PPV."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el oxígeno libre no ventila a quien no respira.",
  "No: sin elevación del tórax no está ventilando.",
  "Correcta: es la indicación que se mantiene.",
  "No: primero hay que lograr ventilar."
 ]
},
{
 "id": "ped-c496",
 "tipo": "datos",
 "topic": "Neonatología · Líquido meconiado: saturación objetivo",
 "difficulty": "residencia",
 "src": "amsu_mas24",
 "vignette": "Lactante recién nacido con síndrome de aspiración de meconio que recibe oxígeno. ¿Qué <span class='hy'>saturación</span> se busca?",
 "options": [
  "75 a 80 %",
  "80 a 85 %",
  "90 a 95 %",
  "99 a 100 %"
 ],
 "correct": 2,
 "whyCorrect": "El oxígeno es el tratamiento principal y se titula a una saturación de 90 a 95 %.",
 "pearl": "Meta de saturación 90–95 %.",
 "trap": "Buscar 100 % por temor a la hipertensión pulmonar.",
 "cita": [
  {
   "donde": "Dini G, et al. Ann Med Surg 2024: meta",
   "texto": "Oxygen saturations should be targeted within the range of 90–95%."
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es hipoxemia franca.",
  "No: queda por debajo de la meta.",
  "Correcta: es el rango recomendado.",
  "No: expone a hiperoxia."
 ]
},
{
 "id": "ped-c497",
 "tipo": "conducta",
 "topic": "Neonatología · Líquido meconiado: surfactante en el intubado",
 "difficulty": "dificil",
 "src": "amsu_mas24",
 "vignette": "Neonato con aspiración de meconio, <span class='hy'>intubado y con FiO₂ de 60 %</span>. La radiografía muestra infiltrados difusos. ¿Qué agregas?",
 "options": [
  "Restricción de oxígeno a FiO₂ de 30 %",
  "Corticoide sistémico",
  "Aspiración traqueal cada hora",
  "Surfactante exógeno"
 ],
 "correct": 3,
 "whyCorrect": "El meconio inactiva el surfactante; se recomienda surfactante exógeno en intubados que requieren FiO₂ de 50 % o más. El corticoide no se recomienda de rutina.",
 "pearl": "Intubado con FiO₂ ≥50 %: surfactante.",
 "trap": "Dar corticoide de rutina por la neumonitis química.",
 "cita": [
  {
   "donde": "Dini G, et al. Ann Med Surg 2024: surfactante",
   "texto": "recommends exogenous surfactant therapy for all intubated infants with MAS requiring FiO_2_ greater than or equal to 50%"
  },
  {
   "donde": "Dini G, et al. Ann Med Surg 2024: esteroide",
   "texto": "there is no conclusive evidence to propose routine steroid therapy in the management of MAS"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: agravaría la hipoxemia.",
  "No: no hay evidencia para usarlo de rutina.",
  "No: no corrige la lesión y causa estrés.",
  "Correcta: repone el surfactante inactivado."
 ]
},
{
 "id": "ped-c498",
 "tipo": "conducta",
 "topic": "Neonatología · Líquido meconiado: hipertensión pulmonar",
 "difficulty": "dificil",
 "src": "amsu_mas24",
 "vignette": "Neonato con aspiración de meconio e hipoxemia refractaria, ventilado y con surfactante. El ecocardiograma muestra <span class='hy'>hipertensión pulmonar persistente</span> e índice de oxigenación de 27. ¿Qué inicias?",
 "options": [
  "Oxigenación por membrana sin ensayo previo",
  "Sildenafil oral en dosis única",
  "Indometacina intravenosa",
  "Óxido nítrico inhalado"
 ],
 "correct": 3,
 "whyCorrect": "El óxido nítrico inhalado es un vasodilatador pulmonar selectivo que reduce la necesidad de ECMO; un índice de oxigenación de 25 se considera momento óptimo para iniciarlo.",
 "pearl": "Índice de oxigenación ≥25 con HPPRN: óxido nítrico.",
 "trap": "Saltar a ECMO sin ofrecer antes el vasodilatador inhalado.",
 "cita": [
  {
   "donde": "Dini G, et al. Ann Med Surg 2024: NO",
   "texto": "Randomized controlled trials have indicated that iNO therapy can decrease the need for ECMO"
  },
  {
   "donde": "Dini G, et al. Ann Med Surg 2024: umbral",
   "texto": "An oxygenation index of 25 may be considered the optimal time to initiate iNO therapy"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: se reserva como rescate si lo demás falla.",
  "No: hay poca evidencia en recién nacidos.",
  "No: favorece el cierre ductal y no trata la hipertensión.",
  "Correcta: es el vasodilatador de elección."
 ]
},
{
 "id": "ped-c499",
 "tipo": "conducta",
 "topic": "Neonatología · Líquido meconiado: prevención obstétrica",
 "difficulty": "basica",
 "src": "amsu_mas24",
 "vignette": "Gestante sin complicaciones que alcanza las <span class='hy'>41 semanas</span>. ¿Qué medida reduce el riesgo de síndrome de aspiración de meconio?",
 "options": [
  "Esperar el inicio espontáneo hasta las 43 semanas",
  "Ofrecer inducción electiva del trabajo de parto",
  "Indicar amnioinfusión profiláctica de rutina",
  "Programar aspiración de la vía aérea en el periné"
 ],
 "correct": 1,
 "whyCorrect": "La inducción a partir de las 41 semanas reduce la incidencia del síndrome; la amnioinfusión rutinaria no se recomienda y la aspiración intraparto no aporta.",
 "pearl": "Evitar el embarazo prolongado previene la aspiración de meconio.",
 "trap": "Confiar en medidas al nacer en vez de evitar el postérmino.",
 "cita": [
  {
   "donde": "Dini G, et al. Ann Med Surg 2024: inducción",
   "texto": "elective induction of labour for pregnancies more than or equal to 41 weeks is associated with a significant reduction in the incidence of MAS"
  },
  {
   "donde": "Dini G, et al. Ann Med Surg 2024: amnioinfusión",
   "texto": "concluded that routine prophylactic amnioinfusion for dilution of MSAF is not recommended"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el riesgo aumenta en el postérmino.",
  "Correcta: reduce el riesgo de forma demostrada.",
  "No: no se recomienda como rutina.",
  "No: no aporta beneficio."
 ]
},
{
 "id": "ped-c500",
 "tipo": "diagnostico",
 "topic": "Neonatología · Taquipnea transitoria: mecanismo y evolución",
 "difficulty": "basica",
 "src": "fped_ttn26",
 "vignette": "Recién nacido a término con dificultad respiratoria desde poco después del nacimiento, que <span class='hy'>mejora y desaparece antes de las 48 horas</span> con soporte leve. ¿Cuál es el diagnóstico más probable?",
 "options": [
  "Síndrome de aspiración de meconio",
  "Enfermedad de membrana hialina",
  "Taquipnea transitoria del recién nacido",
  "Neumonía neonatal de inicio temprano"
 ],
 "correct": 2,
 "whyCorrect": "La taquipnea transitoria se debe a un retraso en la eliminación del líquido pulmonar fetal y es autolimitada: suele resolver en 24 a 48 horas.",
 "pearl": "Autolimitada en 24–48 h: taquipnea transitoria.",
 "trap": "Etiquetar toda dificultad respiratoria como infección.",
 "cita": [
  {
   "donde": "Niu Y, et al. Front Pediatr 2026: mecanismo",
   "texto": "a self-limiting respiratory condition caused by delayed clearance of fetal lung fluid"
  },
  {
   "donde": "Niu Y, et al. Front Pediatr 2026: evolución",
   "texto": "symptoms are generally transient and typically resolve within 24–48 h"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: requiere antecedente de líquido meconiado.",
  "No: es propia del prematuro y no cede tan rápido.",
  "Correcta: curso breve y autolimitado.",
  "No: no suele resolver sin antibiótico."
 ]
},
{
 "id": "ped-c501",
 "tipo": "diagnostico",
 "topic": "Neonatología · Taquipnea transitoria: signo ecográfico",
 "difficulty": "residencia",
 "src": "fped_ttn26",
 "vignette": "Neonato con taquipnea. La ecografía pulmonar muestra una <span class='hy'>transición nítida entre campos superiores e inferiores</span>, con ecogenicidad distinta. ¿Cómo se llama el signo?",
 "options": [
  "Signo de la estratosfera",
  "Signo del punto pulmonar",
  "Broncograma aéreo dinámico",
  "Doble punto pulmonar"
 ],
 "correct": 3,
 "whyCorrect": "El doble punto pulmonar es una transición ecográfica con punto de demarcación entre los campos superiores e inferiores, descrito en la taquipnea transitoria.",
 "pearl": "Doble punto pulmonar: orienta a taquipnea transitoria.",
 "trap": "Confundirlo con el punto pulmonar del neumotórax.",
 "cita": [
  {
   "donde": "Niu Y, et al. Front Pediatr 2026: signo",
   "texto": "the double lung point (DLP), characterized by a transition in echoes between the upper and lower lung fields with a distinct demarcation point"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es un signo de neumotórax en modo M.",
  "No: es propio del neumotórax.",
  "No: se ve en consolidaciones.",
  "Correcta: define ese hallazgo."
 ]
},
{
 "id": "ped-c502",
 "tipo": "datos",
 "topic": "Neonatología · Taquipnea transitoria: especificidad del signo",
 "difficulty": "dificil",
 "src": "fped_ttn26",
 "vignette": "Un residente afirma que ver un <span class='hy'>doble punto pulmonar</span> confirma por sí solo la taquipnea transitoria. ¿Qué respondes?",
 "options": [
  "Es patognomónico y no requiere correlación",
  "No es específico: puede verse en otras causas",
  "Solo aparece en prematuros con membrana hialina",
  "Descarta cualquier enfermedad parenquimatosa"
 ],
 "correct": 1,
 "whyCorrect": "El doble punto pulmonar no es específico: también puede aparecer en neumotórax, dificultad respiratoria del prematuro y aspiración de meconio.",
 "pearl": "Doble punto: sugestivo, no patognomónico.",
 "trap": "Diagnosticar por un solo signo ecográfico.",
 "cita": [
  {
   "donde": "Niu Y, et al. Front Pediatr 2026: no específico",
   "texto": "DLP is not a specific LUS manifestation of TTN, as it may also occur in neonatal pneumothorax, NRDS, and MAS"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es patognomónico.",
  "Correcta: exige correlación clínica.",
  "No: se ve también en otros contextos.",
  "No: no descarta otras causas."
 ]
},
{
 "id": "ped-c503",
 "tipo": "conducta",
 "topic": "Neonatología · Taquipnea transitoria: papel de la ecografía",
 "difficulty": "residencia",
 "src": "fped_ttn26",
 "vignette": "Recién nacido con dificultad respiratoria; la ecografía pulmonar sugiere taquipnea transitoria pero el cuadro <span class='hy'>no evoluciona como se esperaba</span>. ¿Qué haces?",
 "options": [
  "Dar alta porque la ecografía es suficiente",
  "Mantener el diagnóstico solo con la ecografía",
  "Integrar clínica, radiografía y laboratorio",
  "Repetir la misma ecografía y no pedir más"
 ],
 "correct": 2,
 "whyCorrect": "Los hallazgos ecográficos pueden solaparse entre enfermedades; se deben integrar otras imágenes y laboratorio, y la ecografía aún no reemplaza a la radiografía.",
 "pearl": "La ecografía complementa, no reemplaza, a la radiografía.",
 "trap": "Cerrar el diagnóstico con una sola prueba.",
 "cita": [
  {
   "donde": "Niu Y, et al. Front Pediatr 2026: solapamiento",
   "texto": "ultrasound findings may overlap across different diseases, necessitating the integration of other imaging modalities and laboratory tests"
  },
  {
   "donde": "Niu Y, et al. Front Pediatr 2026: radiografía",
   "texto": "it cannot yet replace CXR in routine clinical practice"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: hay signos de alarma por la evolución.",
  "No: la mala evolución obliga a revisar.",
  "Correcta: hay que reevaluar con más datos.",
  "No: no resuelve la duda diagnóstica."
 ]
},
{
 "id": "ped-c504",
 "tipo": "conducta",
 "topic": "Bioética · Alta voluntaria: menor con peligro inminente",
 "difficulty": "dificil",
 "src": "udea_urg25",
 "vignette": "Niño de 5 años con sepsis grave. Los padres exigen <span class='hy'>llevárselo sin tratamiento</span>. ¿Qué haces?",
 "options": [
  "Esperar que un solo padre ratifique el retiro",
  "Aceptar el alta porque tienen la patria potestad",
  "Aceptar el alta si firman asumiendo el riesgo",
  "Mantener la atención y activar la protección"
 ],
 "correct": 3,
 "whyCorrect": "Ante peligro inminente para la vida se debe garantizar la actuación del personal médico; la patria potestad no permite vulnerar derechos del niño y el retiro puede constituir negligencia.",
 "pearl": "La firma de los padres no autoriza exponer la vida del niño.",
 "trap": "Tratar al menor como un adulto representado.",
 "cita": [
  {
   "donde": "Curso de Urgencias UdeA 2025, alta voluntaria",
   "texto": "exista peligro inminente para su vida"
  },
  {
   "donde": "Curso de Urgencias UdeA 2025, alta voluntaria",
   "texto": "podría estar incurriendo en un acto de maltrato infantil por negligencia"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: el número de padres no cambia el riesgo.",
  "No: la patria potestad tiene límites.",
  "No: la firma no exime ni protege al niño.",
  "Correcta: prevalecen los derechos del niño."
 ]
},
{
 "id": "ped-c505",
 "tipo": "conducta",
 "topic": "Bioética · Alta voluntaria: adolescente que rechaza",
 "difficulty": "dificil",
 "src": "udea_urg25",
 "vignette": "Paciente de <span class='hy'>15 años</span>, estable, rechaza continuar la hospitalización. ¿Cuál es la conducta apropiada?",
 "options": [
  "Aceptar su firma como si fuera un adulto",
  "Valoración urgente por equipo interdisciplinario",
  "Ignorar su opinión porque es menor de edad",
  "Programar psiquiatría en consulta externa"
 ],
 "correct": 1,
 "whyCorrect": "Debe verificarse que no esté presionado, que entienda las repercusiones y que no tenga un problema de salud mental, con evaluación urgente por psiquiatría, psicología y trabajo social.",
 "pearl": "Rechazo en adolescente: evaluación interdisciplinaria urgente.",
 "trap": "Decidir solo por la edad, en un sentido o en otro.",
 "cita": [
  {
   "donde": "Curso de Urgencias UdeA 2025, alta voluntaria",
   "texto": "en estos casos siempre debe ser evaluado de forma urgente por un equipo multidisciplinario compuesto por psiquiatría, psicología y trabajo social"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: su capacidad es apenas relativa.",
  "Correcta: es lo que exige su situación.",
  "No: su voz debe valorarse.",
  "No: la evaluación es urgente, no diferida."
 ]
},
{
 "id": "ped-c506",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Gastroenterología · Divertículo de Meckel: rectorragia indolora en niño",
 "difficulty": "basica",
 "src": "meckel_scan23",
 "vignette": "Niño de 3 años con <span class='hy'>rectorragia abundante e indolora</span>, sin diarrea ni fiebre, ya estable. Sospechas un Meckel. ¿Cuál es el estudio indicado?",
 "options": [
  "Radiografía simple de abdomen de pie",
  "Enema de bario con doble contraste",
  "Gammagrafía con pertecnetato de Tc-99m",
  "Coprocultivo con estudio de toxinas"
 ],
 "correct": 2,
 "whyCorrect": "La gammagrafía con pertecnetato de tecnecio es el estudio más preciso para el Meckel que contiene mucosa gástrica ectópica, con una precisión reportada cercana al 90 % en niños.",
 "pearl": "Sangrado indoloro en el niño: gammagrafía de Meckel.",
 "trap": "Estudiar como diarrea inflamatoria o pedir imágenes simples.",
 "cita": [
  {
   "donde": "Meckel y gammagrafía (Aboughalia, 2023), resumen: resumen",
   "texto": "The most accurate imaging tool to identify a Meckel diverticulum containing ectopic gastric mucosa is the Technetium-99m pertechnetate Meckel scan"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no identifica la fuente del sangrado.",
  "No: no muestra el divertículo sangrante con fiabilidad.",
  "Correcta: detecta la mucosa gástrica ectópica.",
  "No: no hay cuadro infeccioso."
 ]
},
{
 "id": "ped-c507",
 "tipo": "diagnostico",
 "topic": "Infectología pediátrica · Escarlatina: reconocimiento",
 "difficulty": "basica",
 "src": "idj_esc23",
 "vignette": "Niña de 6 años con fiebre, odinofagia y exantema <span class='hy'>áspero como papel de lija</span>, mejillas rojas con palidez alrededor de la boca y lengua en fresa. ¿Cuál es el diagnóstico?",
 "options": [
  "Rubéola",
  "Enfermedad de Kawasaki",
  "Sarampión",
  "Escarlatina"
 ],
 "correct": 3,
 "whyCorrect": "La escarlatina por Streptococcus pyogenes cursa con dolor de garganta, fiebre alta, exantema en papel de lija, palidez peribucal y lengua en fresa.",
 "pearl": "Lija más palidez peribucal y lengua en fresa: escarlatina.",
 "trap": "Quedarse con la lengua en fresa y pensar en Kawasaki sin ver la faringitis y el exantema en lija.",
 "cita": [
  {
   "donde": "Revisión de escarlatina (Matsubara, 2023), Clinical features",
   "texto": "a sandpaper-like skin rash"
  },
  {
   "donde": "Revisión de escarlatina (Matsubara, 2023), Orofacial manifestations",
   "texto": "a flushed face with a circumoral pallor"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es una enfermedad leve sin este cuadro.",
  "No: no explica el exantema en lija con faringitis.",
  "No: su exantema no es áspero y suele haber otros síntomas.",
  "Correcta: reúne los hallazgos típicos."
 ]
},
{
 "id": "ped-c508",
 "tipo": "diagnostico",
 "topic": "Infectología pediátrica · Escarlatina: signo en los pliegues",
 "difficulty": "dificil",
 "src": "idj_esc23",
 "vignette": "Escolar con fiebre y exantema; dudas entre escarlatina y sarampión. ¿Qué hallazgo <span class='hy'>apoya la escarlatina</span>?",
 "options": [
  "Manchas blancas en la mucosa del carrillo",
  "Líneas rojas en pliegues que no blanquean",
  "Exantema que inicia detrás de las orejas",
  "Conjuntivitis intensa con fotofobia"
 ],
 "correct": 1,
 "whyCorrect": "Las líneas de Pastia, acentuación del eritema en los pliegues de flexión que persiste a la presión, son casi patognomónicas y la diferencian del sarampión y la rubéola.",
 "pearl": "Líneas de Pastia: pliegues rojos que no desaparecen a la presión.",
 "trap": "Confundir los signos del sarampión con los de la escarlatina.",
 "cita": [
  {
   "donde": "Revisión de escarlatina (Matsubara, 2023), Differential diagnosis",
   "texto": "is the presence of Pastia's lines with persistent erythema that does not disappear when the affected skin area is compressed"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: son las manchas propias del sarampión.",
  "Correcta: son las líneas de Pastia.",
  "No: esa distribución sugiere sarampión.",
  "No: orienta a sarampión."
 ]
},
{
 "id": "ped-c509",
 "tipo": "conducta",
 "topic": "Infectología pediátrica · Escarlatina: antibiótico de elección",
 "difficulty": "residencia",
 "src": "idj_esc23",
 "vignette": "Niño de 7 años sin alergias con escarlatina confirmada por prueba rápida. ¿Cuál es el <span class='hy'>tratamiento indicado</span>?",
 "options": [
  "Trimetoprim-sulfametoxazol por 7 días",
  "Azitromicina durante 10 días",
  "Amoxicilina durante 10 días",
  "Solo acetaminofén e hidratación"
 ],
 "correct": 2,
 "whyCorrect": "Las penicilinas son de elección; la amoxicilina o la penicilina V se dan por 10 días. El antibiótico temprano acorta la infección, reduce el contagio y las complicaciones.",
 "pearl": "Escarlatina: penicilina o amoxicilina por 10 días.",
 "trap": "Tratarla como virosis o usar macrólido sin alergia.",
 "cita": [
  {
   "donde": "Revisión de escarlatina (Matsubara, 2023), Management",
   "texto": "Penicillin group drugs are the antibiotic of choice"
  },
  {
   "donde": "Revisión de escarlatina (Matsubara, 2023), Management",
   "texto": "Antibiotics should be prescribed early, as this will decrease the duration of the infection, reduce the risk of its spread, and also mitigate the development of complications"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no está entre las opciones para estreptococo.",
  "No: es alternativa en alergia, con pauta de 5 días.",
  "Correcta: es el fármaco de primera línea.",
  "No: se requiere antibiótico."
 ]
},
{
 "id": "ped-c510",
 "tipo": "datos",
 "topic": "Infectología pediátrica · Escarlatina: secuela no supurativa",
 "difficulty": "residencia",
 "src": "idj_esc23",
 "vignette": "Madre pregunta por complicaciones tardías de la escarlatina. ¿Cuál es una <span class='hy'>secuela no supurativa</span>?",
 "options": [
  "Linfadenitis cervical supurada",
  "Absceso periamigdalino",
  "Absceso retrofaríngeo",
  "Glomerulonefritis posestreptocócica"
 ],
 "correct": 3,
 "whyCorrect": "Las secuelas no supurativas son la glomerulonefritis posestreptocócica y la carditis reumática; aparecen tras la infección, lejos del sitio inicial y por respuesta inmune.",
 "pearl": "No supurativas: glomerulonefritis y fiebre reumática.",
 "trap": "Mezclar las complicaciones por diseminación con las inmunes.",
 "cita": [
  {
   "donde": "Revisión de escarlatina (Matsubara, 2023), Management",
   "texto": "Nonsuppurative sequelae include poststreptococcal glomerulonephritis and rheumatic carditis"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es una complicación supurativa.",
  "No: es una complicación supurativa.",
  "No: es una complicación supurativa.",
  "Correcta: es de mecanismo inmune."
 ]
},
{
 "id": "ped-c511",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Gastroenterología pediátrica · Enfermedad de Crohn: inducción en bajo riesgo",
 "difficulty": "residencia",
 "src": "ecco_cd26",
 "vignette": "Niño de 11 años con enfermedad de Crohn luminal de <span class='hy'>bajo riesgo</span>, recién diagnosticada. ¿Cuál es la opción preferida para inducir la remisión?",
 "options": [
  "Azatioprina como monoterapia",
  "Nutrición enteral exclusiva",
  "Terapia anti-TNF de inicio",
  "Antibióticos de amplio espectro"
 ],
 "correct": 1,
 "whyCorrect": "En la enfermedad luminal de bajo riesgo se prefieren para inducción la nutrición enteral exclusiva o la dieta de exclusión para Crohn con nutrición enteral parcial.",
 "pearl": "Crohn pediátrico de bajo riesgo: la inducción preferida es nutricional.",
 "trap": "Saltar al biológico en un paciente de bajo riesgo.",
 "cita": [
  {
   "donde": "Guía ECCO-ESPGHAN de Crohn pediátrico (2026), resumen",
   "texto": "For low-risk luminal disease, exclusive enteral nutrition or the Crohn's Disease Exclusion Diet with partial enteral nutrition are preferred induction options"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es la estrategia preferida de inducción.",
  "Correcta: induce remisión y apoya el crecimiento.",
  "No: se reserva como primera línea para el alto riesgo.",
  "No: no son la base de la inducción."
 ]
},
{
 "id": "ped-c512",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Gastroenterología pediátrica · Enfermedad de Crohn: primera línea en alto riesgo",
 "difficulty": "residencia",
 "src": "ecco_cd26",
 "vignette": "Adolescente con enfermedad de Crohn recién diagnosticada, <span class='hy'>estratificada como de alto riesgo</span>. ¿Qué tratamiento de primera línea corresponde?",
 "options": [
  "Mesalazina oral y control clínico en un año",
  "Nutrición enteral exclusiva como único manejo",
  "Iniciar un anti-TNF con medición de niveles",
  "Corticoide oral mantenido de forma indefinida"
 ],
 "correct": 2,
 "whyCorrect": "Los pacientes de alto riesgo deben iniciar terapia anti-TNF como primera línea, con monitoreo terapéutico proactivo y reactivo del fármaco.",
 "pearl": "Alto riesgo: anti-TNF desde el comienzo, vigilando niveles.",
 "trap": "Aplicar la escalera de bajo riesgo a todos.",
 "cita": [
  {
   "donde": "Guía ECCO-ESPGHAN de Crohn pediátrico (2026), resumen",
   "texto": "High-risk patients should start anti-TNF therapy as first-line treatment, with proactive and reactive therapeutic drug monitoring"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es insuficiente para un cuadro de alto riesgo.",
  "No: es opción de inducción en bajo riesgo.",
  "Correcta: es la recomendación para alto riesgo.",
  "No: el corticoide no es terapia de mantenimiento."
 ]
},
{
 "id": "ped-c513",
 "estado": "pendiente",
 "tipo": "datos",
 "topic": "Gastroenterología pediátrica · Enfermedad de Crohn: meta a largo plazo",
 "difficulty": "dificil",
 "src": "ecco_cd26",
 "vignette": "Niña con Crohn en tratamiento, sin dolor y con energía normal. La familia cree que ya se cumplió el objetivo. ¿Cuál es la <span class='hy'>meta del manejo a largo plazo</span>?",
 "options": [
  "Suspender el tratamiento al año sin síntomas",
  "Ausencia de dolor abdominal y de diarrea",
  "Normalización del hemograma cada semestre",
  "Remisión endoscópica con crecimiento normal"
 ],
 "correct": 3,
 "whyCorrect": "El manejo a largo plazo busca remisión endoscópica, crecimiento normal, mejor calidad de vida y menos daño intestinal; la sola mejoría clínica no basta.",
 "pearl": "Crohn pediátrico: tratar hasta la mucosa y el crecimiento.",
 "trap": "Conformarse con la remisión clínica.",
 "cita": [
  {
   "donde": "Guía ECCO-ESPGHAN de Crohn pediátrico (2026), resumen",
   "texto": "Long-term management emphasizes achieving endoscopic remission, normal growth, improved quality of life, and reduction of bowel damage"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: retirar por ausencia de síntomas no es la meta.",
  "No: los síntomas pueden ceder con inflamación activa.",
  "No: el hemograma no refleja la mucosa.",
  "Correcta: es el objetivo que se persigue."
 ]
},
{
 "id": "ped-c514",
 "tipo": "conducta",
 "topic": "Gastroenterología pediátrica · Enfermedad inflamatoria intestinal: niveles de anti-TNF",
 "difficulty": "dificil",
 "src": "naspg_tdm25",
 "vignette": "Escolar con enfermedad inflamatoria intestinal en mantenimiento con infliximab intravenoso presenta <span class='hy'>reaparición de síntomas</span>. Se quiere optimizar la dosis. ¿Qué muestra conviene pedir?",
 "options": [
  "Nivel del fármaco al terminar la infusión",
  "Nivel sérico justo antes de la dosis",
  "Nivel del fármaco una semana tras la dosis",
  "Anticuerpos antifármaco"
 ],
 "correct": 1,
 "whyCorrect": "El monitoreo terapéutico mide la concentración del fármaco en suero, habitualmente en el valle previo a la dosis, para ajustar y prevenir el fracaso farmacocinético; los niños pequeños pueden depurarlo rápido.",
 "pearl": "Niveles de biológico: en el valle, antes de la siguiente dosis.",
 "trap": "Tomar la muestra tras la infusión, cuando el nivel es máximo.",
 "cita": [
  {
   "donde": "NASPGHAN, niveles de biológicos (2025), resumen",
   "texto": "measurement of drug concentration in serum usually, typically at the predose trough"
  },
  {
   "donde": "NASPGHAN, niveles de biológicos (2025), resumen",
   "texto": "Young children may have rapid drug clearance"
  },
  {
   "donde": "NASPGHAN, niveles de biológicos (2025), sección What is TDM?",
   "texto": "TDM can also be performed with or without concomitant measurement of antidrug antibody (ADA) levels."
  }
 ],
 "verificado": "2026-12-28",
 "porOpcion": [
  "No: al final de la infusión la concentración no es el valle.",
  "Correcta: el valle es la referencia habitual.",
  "No: una semana después es un punto intermedio, no el valle.",
  "No: lo que se mide es la concentración del fármaco."
 ]
},
{
 "id": "ped-c515",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Dermatología · Exantemas en niños: mano, pie y boca",
 "difficulty": "basica",
 "src": "afp_rash26",
 "vignette": "Niño de 3 años con <span class='hy'>úlceras orales dolorosas</span> y vesículas en manos, pies y glúteos. ¿Cuál es el diagnóstico?",
 "options": [
  "Gingivoestomatitis por herpes simple",
  "Varicela de curso habitual",
  "Enfermedad de mano, pie y boca",
  "Impétigo ampolloso"
 ],
 "correct": 2,
 "whyCorrect": "La enfermedad de mano, pie y boca cursa con úlceras orales dolorosas y erupción vesicular en manos, pies, glúteos y genitales.",
 "pearl": "Boca, manos, pies y glúteos: enfermedad de mano, pie y boca.",
 "trap": "Confundirla con varicela, que es centrípeta y en distintos estadios.",
 "cita": [
  {
   "donde": "Revisión de exantemas infantiles (Am Fam Physician 2026), mano, pie y boca",
   "texto": "Hand-foot-and-mouth disease presents with painful oral ulcers and vesicular eruption of the hands, feet, buttocks, and genitals"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: afecta encías y labios, sin manos ni pies.",
  "No: predomina en tronco y cara.",
  "Correcta: es la distribución típica.",
  "No: son ampollas flácidas cutáneas."
 ]
},
{
 "id": "ped-c516",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Dermatología · Exantemas en niños: eritema infeccioso",
 "difficulty": "basica",
 "src": "afp_rash26",
 "vignette": "Escolar con <span class='hy'>mejillas muy rojas</span>, como abofeteadas, seguidas de un exantema reticulado en tronco y extremidades. ¿Diagnóstico?",
 "options": [
  "Roséola súbita",
  "Escarlatina",
  "Sarampión",
  "Eritema infeccioso"
 ],
 "correct": 3,
 "whyCorrect": "El eritema infeccioso comienza con el signo de la mejilla abofeteada y progresa a lesiones reticulares en tronco y extremidades.",
 "pearl": "Mejilla abofeteada y luego encaje: parvovirus.",
 "trap": "Tratarlo con antibiótico como si fuera escarlatina.",
 "cita": [
  {
   "donde": "Revisión de exantemas infantiles (Am Fam Physician 2026), eritema infeccioso",
   "texto": "Erythema infectiosum presents with the slapped cheek rash that progresses to reticular lesions on the trunk and extremities"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: aparece al ceder la fiebre en lactantes.",
  "No: la piel es áspera como lija.",
  "No: hay catarro, conjuntivitis y fiebre alta.",
  "Correcta: es la evolución característica."
 ]
},
{
 "id": "ped-c517",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Dermatología · Exantemas en niños: impétigo ampolloso",
 "difficulty": "residencia",
 "src": "afp_rash26",
 "vignette": "Niña con <span class='hy'>ampollas flácidas</span> en el tronco, sin costras color miel. ¿Qué diagnóstico y conducta corresponden?",
 "options": [
  "Molusco contagioso, se observa",
  "Impétigo ampolloso, se trata con antibiótico",
  "Impétigo no ampolloso, solo aseo",
  "Pitiriasis rosada, se trata con antihistamínico oral"
 ],
 "correct": 1,
 "whyCorrect": "El impétigo no ampolloso tiene costras color miel; el ampolloso se presenta con ampollas flácidas. Ambos se tratan con antibióticos.",
 "pearl": "Ampolla flácida: impétigo ampolloso, antibiótico.",
 "trap": "Esperar costras mielicéricas para diagnosticar impétigo.",
 "cita": [
  {
   "donde": "Revisión de exantemas infantiles (Am Fam Physician 2026), impétigo",
   "texto": "bullous impetigo presents with flaccid bullae; both are treated with antibiotics"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: son pápulas umbilicadas, no ampollas.",
  "Correcta: coincide la lesión y requiere antibiótico.",
  "No: la costra color miel es lo suyo y lleva antibiótico.",
  "No: produce placas descamativas ovales."
 ]
},
{
 "id": "ped-c518",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Dermatología · Exantemas en niños: molusco contagioso",
 "difficulty": "residencia",
 "src": "afp_rash26",
 "vignette": "Niño sano de 5 años con varias <span class='hy'>pápulas en cúpula umbilicadas</span> asintomáticas. La madre pregunta si hay que quitarlas. ¿Qué responde?",
 "options": [
  "Deben extirparse antes de que se maligne",
  "Requieren aciclovir oral diez días",
  "Suelen resolver solas en meses o años",
  "Necesitan antibiótico tópico dos semanas"
 ],
 "correct": 2,
 "whyCorrect": "El molusco contagioso se resuelve espontáneamente en meses a años; crioterapia, curetaje o tópicos son opciones, no obligaciones.",
 "pearl": "Molusco: esperar es válido.",
 "trap": "Tratarlo como herpes o infección bacteriana.",
 "cita": [
  {
   "donde": "Revisión de exantemas infantiles (Am Fam Physician 2026), molusco",
   "texto": "Molluscum contagiosum is characterized by dome-shaped umbilicated papules that spontaneously resolve over months to years without intervention"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es una lesión benigna.",
  "No: no es un herpesvirus.",
  "Correcta: es autolimitado.",
  "No: la causa es un poxvirus."
 ]
},
{
 "id": "ped-c519",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Dermatología · Exantemas en niños: pitiriasis rosada",
 "difficulty": "basica",
 "src": "afp_rash26",
 "vignette": "Adolescente con una <span class='hy'>placa grande inicial</span> en el tronco, seguida días después de múltiples lesiones pequeñas orientadas en las líneas de la piel. ¿Qué es?",
 "options": [
  "Eccema numular",
  "Tiña del cuerpo",
  "Psoriasis en gotas",
  "Pitiriasis rosada"
 ],
 "correct": 3,
 "whyCorrect": "La pitiriasis rosada suele empezar con un gran parche heraldo en el tronco y sigue con lesiones menores alineadas con las líneas de Langer.",
 "pearl": "Parche heraldo y árbol de navidad: pitiriasis rosada.",
 "trap": "Tratar el parche inicial como tiña y no reconocer la erupción posterior.",
 "cita": [
  {
   "donde": "Revisión de exantemas infantiles (Am Fam Physician 2026), pitiriasis rosada",
   "texto": "Pityriasis rosea usually presents with a large herald patch on the trunk followed by the eruption of numerous smaller lesions aligned with Langer lines"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: placas en moneda muy pruriginosas.",
  "No: no produce erupción secundaria orientada.",
  "No: suele seguir a faringitis, sin parche heraldo.",
  "Correcta: es la secuencia típica."
 ]
},
{
 "id": "ped-c520",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Infectología · Parásitos intestinales: oxiuros",
 "difficulty": "basica",
 "src": "afp_paras23",
 "vignette": "Niño de 6 años con <span class='hy'>prurito anal nocturno</span>. Se sospechan oxiuros. ¿Cómo se confirma?",
 "options": [
  "Coprocultivo en medio selectivo",
  "Test de la cinta adhesiva perianal",
  "Serología de anticuerpos IgG en sangre venosa",
  "Hemograma en busca de eosinofilia"
 ],
 "correct": 1,
 "whyCorrect": "Las infecciones por oxiuros se diagnostican visualmente o con la prueba de la cinta o de la paleta; albendazol y pamoato de pirantel son efectivos.",
 "pearl": "Oxiuros: cinta adhesiva perianal.",
 "trap": "Pedir coprológico corriente y confiarse de un resultado negativo.",
 "cita": [
  {
   "donde": "Revisión de parásitos intestinales (Am Fam Physician 2023), oxiuros",
   "texto": "Pinworm infections are diagnosed visually or by a tape test or paddle test"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: busca bacterias.",
  "Correcta: recoge los huevos de la piel perianal.",
  "No: no se usa para este parásito.",
  "No: no confirma el diagnóstico."
 ]
},
{
 "id": "ped-c521",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Infectología · Parásitos intestinales: giardiasis",
 "difficulty": "dificil",
 "src": "afp_paras23",
 "vignette": "Niño con <span class='hy'>diarrea de 10 días</span> y distensión abdominal; se sospecha giardiasis. ¿Qué examen se recomienda?",
 "options": [
  "Detección de anticuerpos séricos contra Giardia",
  "Coloración de Gram de la materia fecal fresca",
  "Microscopía fecal con anticuerpo fluorescente directo",
  "Endoscopia con biopsia duodenal"
 ],
 "correct": 2,
 "whyCorrect": "Para Giardia se recomienda la microscopía de materia fecal con inmunofluorescencia directa; se trata con metronidazol, nitazoxanida o tinidazol.",
 "pearl": "Giardia: inmunofluorescencia en heces.",
 "trap": "Ir a un estudio invasivo sin examinar las heces.",
 "cita": [
  {
   "donde": "Revisión de parásitos intestinales (Am Fam Physician 2023), giardiasis",
   "texto": "To diagnose Giardia infection, stool microscopy with direct fluorescent antibody testing is recommended"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: no es la prueba diagnóstica.",
  "No: no identifica protozoos.",
  "Correcta: es el método recomendado.",
  "No: es invasiva y no de primera línea."
 ]
},
{
 "id": "ped-c522",
 "estado": "pendiente",
 "tipo": "diagnostico",
 "topic": "Gastroenterología · Dolor abdominal agudo en el niño: signos de remisión quirúrgica",
 "difficulty": "residencia",
 "src": "afp_abdped24",
 "vignette": "Niño de 8 años con dolor abdominal. ¿Cuál característica <span class='hy'>obliga a remitir a cirugía</span>?",
 "options": [
  "Hay diarrea acuosa sin sangre ni rigidez",
  "El vómito precedió varias horas al dolor",
  "El dolor es difuso y va disminuyendo",
  "El dolor apareció antes del vómito"
 ],
 "correct": 3,
 "whyCorrect": "Sugieren causa quirúrgica el dolor intenso, localizado y progresivo, el dolor que precede al vómito, el vómito bilioso, la hematoquecia, la defensa y la rigidez.",
 "pearl": "Dolor antes del vómito: pensar quirúrgico.",
 "trap": "Atribuirlo a gastroenteritis sin mirar la secuencia.",
 "cita": [
  {
   "donde": "Revisión de dolor abdominal agudo en niños (Am Fam Physician 2024), signos de alarma",
   "texto": "pain that is severe, localized, and increases in intensity; pain preceding vomiting; bilious vomiting; hematochezia; guarding; and rigidity"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: orienta a causa infecciosa.",
  "No: es más propio de una gastroenteritis.",
  "No: su evolución es tranquilizadora.",
  "Correcta: es un signo de alarma."
 ]
},
{
 "id": "ped-c523",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Gastroenterología · Dolor abdominal agudo en el niño: imagen inicial",
 "difficulty": "basica",
 "src": "afp_abdped24",
 "vignette": "Niña de 9 años con dolor en fosa ilíaca derecha y sospecha de apendicitis. ¿Cuál es la <span class='hy'>imagen de primera elección</span>?",
 "options": [
  "Tomografía con contraste",
  "Ecografía abdominal",
  "Resonancia de abdomen",
  "Radiografía de abdomen"
 ],
 "correct": 1,
 "whyCorrect": "La ecografía, incluida la realizada en el punto de atención, es la imagen inicial preferida en niños por su bajo costo, facilidad y ausencia de radiación ionizante.",
 "pearl": "Niño con dolor abdominal: ecografía primero.",
 "trap": "Pedir tomografía de entrada e irradiar sin necesidad.",
 "cita": [
  {
   "donde": "Revisión de dolor abdominal agudo en niños (Am Fam Physician 2024), imagen",
   "texto": "is the preferred initial imaging modality due to its low cost, ease of use, and lack of ionizing radiation"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: irradia y queda como segunda opción.",
  "Correcta: es la de primera línea.",
  "No: no es la prueba inicial.",
  "No: aporta poco en apendicitis."
 ]
},
{
 "id": "ped-c524",
 "estado": "pendiente",
 "tipo": "conducta",
 "topic": "Urgencias pediátricas · Ahogamiento: prevención",
 "difficulty": "residencia",
 "src": "afp_ahog26",
 "vignette": "Padres de un niño de 2 años preguntan cómo <span class='hy'>prevenir el ahogamiento</span> en la piscina de la casa. ¿Qué medida recomienda?",
 "options": [
  "Clases de natación como única medida de protección",
  "Flotadores inflables en los brazos sin un adulto presente",
  "Cerca que rodee la piscina y supervisión al alcance",
  "Vigilancia desde una ventana mientras juega"
 ],
 "correct": 2,
 "whyCorrect": "Las medidas con respaldo incluyen cercar la piscina, usar dispositivos de flotación ajustados, supervisión atenta (al alcance de la mano en quien no nada) y clases de natación en mayores de un año.",
 "pearl": "Cerca cerrada y adulto al alcance de la mano.",
 "trap": "Confiar en una sola medida, sobre todo en la natación.",
 "cita": [
  {
   "donde": "Revisión de ahogamiento (Am Fam Physician 2026), prevención",
   "texto": "Evidence-supported methods include enclosed pool fencing"
  },
  {
   "donde": "Revisión de ahogamiento (Am Fam Physician 2026), prevención",
   "texto": "attentive supervision of children (including touch supervision for nonswimmers)"
  }
 ],
 "verificado": "2026-12-27",
 "porOpcion": [
  "No: es complemento, no basta por sí sola.",
  "No: no sustituyen la supervisión.",
  "Correcta: combina barrera y supervisión.",
  "No: no permite intervenir a tiempo."
 ]
},
{
 "id": "ped-c525",
 "tipo": "datos",
 "lote": "2027-01-02",
 "topic": "Hematología · Drepanocitosis: priapismo",
 "difficulty": "residencia",
 "src": "udea_ped26",
 "vignette": "Niño de 9 años con anemia de células falciformes, hoy asintomático, sin fiebre y con bazo no palpable, en control ambulatorio. Su madre pregunta qué hacer si presenta una erección dolorosa que no cede, como le ocurrió a un primo con la misma enfermedad. Al explicarle los signos de alarma, ¿a partir de cuánto tiempo de duración se le indica consultar a urgencias?",
 "options": [
  "Más de 1 hora",
  "Más de 4 horas",
  "Más de 8 horas",
  "Más de 12 horas"
 ],
 "correct": 1,
 "whyCorrect": "El priapismo que dura más de 4 horas es un signo de alarma en el niño con anemia de células falciformes y obliga a consultar por urgencias.",
 "pearl": "Anemia de células falciformes: el priapismo de más de 4 horas es motivo de urgencias.",
 "trap": "Esperar en casa a que ceda solo durante muchas horas.",
 "cita": [
  {
   "donde": "Curso UdeA de Pediatría, signos de alarma",
   "texto": "Priapismo que dura más de 4 horas."
  },
  {
   "donde": "Curso UdeA de Pediatría, signos de alarma",
   "texto": "debe insistirse en la importancia de consultar por urgencias en caso de los siguientes signos, pues en niños con ECF podrían representar un riesgo vital o complicaciones graves"
  }
 ],
 "porOpcion": [
  "No: el umbral que se enseña es de más de 4 horas.",
  "Correcta: es el signo de alarma indicado.",
  "No: esperar tanto supera el umbral de alarma.",
  "No: esperar tanto supera el umbral de alarma."
 ],
 "verificado": "2027-01-02"
},
{
 "id": "ped-c526",
 "tipo": "conducta",
 "lote": "2027-01-02",
 "topic": "Infectología · Fiebre sin foco: muestra de orina en el lactante febril",
 "difficulty": "residencia",
 "src": "aap_ivu26",
 "vignette": "Niña de 6 semanas, nacida a término y previamente sana, con fiebre de 38,4 °C rectal desde hace 8 horas. Se ve en buen estado, se alimenta bien y no tiene tos, diarrea ni lesiones en la piel; el examen físico no muestra el foco. La orina recogida con bolsa perineal tiene esterasa leucocitaria positiva y 20 leucocitos por campo. No ha recibido antibióticos. Con respecto al estudio de la orina, ¿cuál es el paso a seguir?",
 "options": [
  "Sembrar para urocultivo la misma muestra de bolsa",
  "Cultivar orina tomada por sonda o punción suprapúbica",
  "Iniciar antibiótico oral con este resultado",
  "Solicitar ecografía renal y de vías urinarias"
 ],
 "correct": 1,
 "whyCorrect": "En el lactante pequeño febril, una muestra de bolsa sirve para el uroanálisis; si sale positivo, el urocultivo se toma por cateterismo o punción suprapúbica.",
 "pearl": "Bolsa para tamizar; sonda o punción para cultivar.",
 "trap": "Sembrar la orina de la bolsa porque ya está recogida.",
 "cita": [
  {
   "donde": "AAP, guía de IVU: muestra en el lactante febril pequeño",
   "texto": "should obtain urine specimen by bag, spontaneous void, or stimulated void for urinalysis and, if urinalysis is positive, obtain a catheterization or SPA specimen for culture"
  },
  {
   "donde": "AAP, guía de IVU: cuándo va la ecografía",
   "texto": "in whom a first febrile UTI is diagnosed, the AAP Guideline Panel recommends performing renal and bladder ultrasonography (RBUS)"
  },
  {
   "donde": "AAP, guía de IVU: confirmación",
   "texto": "Urine culture remains the reference for confirming UTI."
  }
 ],
 "porOpcion": [
  "No: la bolsa sirve para el uroanálisis, no para el cultivo.",
  "Correcta: el cultivo exige muestra por cateterismo o punción.",
  "No: la infección se confirma con urocultivo, que aún no se ha tomado.",
  "No: la ecografía se hace cuando ya se diagnosticó la infección."
 ],
 "verificado": "2027-01-02"
},
{
 "id": "ped-c527",
 "tipo": "diagnostico",
 "lote": "2027-01-02",
 "topic": "Neumología · Asma pediátrica: gravedad de la exacerbación en el preescolar",
 "difficulty": "residencia",
 "src": "gina26",
 "vignette": "Niño de 3 años con asma y dos exacerbaciones previas, consulta por un día de tos y dificultad para respirar que empezó con un resfriado. En casa recibió salbutamol inhalado con alivio de menos de una hora. Está alerta y sin cianosis; contesta con palabras sueltas, respira 46 veces por minuto, usa los músculos supraclaviculares y tiene sibilancias en inspiración y espiración. La saturación es de 90 % al aire ambiente. No hay estridor ni antecedente de atragantamiento. ¿Cómo se clasifica esta exacerbación?",
 "options": [
  "Exacerbación leve",
  "Exacerbación moderada",
  "Exacerbación grave",
  "Exacerbación con riesgo vital"
 ],
 "correct": 2,
 "whyCorrect": "En el niño de 5 años o menos son criterios de gravedad la saturación menor de 92 %, la frecuencia respiratoria mayor de 40 y hablar en palabras; él tiene los tres. No está somnoliento, confuso ni cianótico, que serían datos de riesgo vital.",
 "pearl": "Preescolar con saturación menor de 92 % o más de 40 respiraciones por minuto: crisis grave.",
 "trap": "Llamarla moderada porque sigue alerta.",
 "cita": [
  {
   "donde": "GINA, título del cuadro 12-1",
   "texto": "Initial assessment of acute asthma exacerbations in children 5 years and younger"
  },
  {
   "donde": "GINA, cuadro 12-1, fila saturación (leve, moderada, grave)",
   "texto": "Oximetry on room air (SpO2)* ≥94% ≥92% <92%"
  },
  {
   "donde": "GINA, cuadro 12-1, fila habla (leve, moderada, grave)",
   "texto": "Speech† Sentences Phrases Words"
  },
  {
   "donde": "GINA, traslado inmediato",
   "texto": "Arrange immediate transfer to hospital if severe or life-threatening features, e.g., drowsy, confused or cyanosed, respiratory rate >40/minute, oxygen saturation <92% on room air"
  },
  {
   "donde": "GINA, rasgos de riesgo vital",
   "texto": "If the child has any feature of life-threatening asthma (drowsy, confused or cyanosed"
  }
 ],
 "porOpcion": [
  "No: la saturación y la frecuencia respiratoria ya son de gravedad.",
  "No: la moderada mantiene saturación de 92 % o más.",
  "Correcta: tiene criterios de gravedad sin datos de riesgo vital.",
  "No: está alerta y sin cianosis."
 ],
 "verificado": "2027-01-02"
},
{
 "id": "ped-c528",
 "tipo": "datos",
 "lote": "2027-01-02",
 "topic": "Oftalmología · Ambliopía: edad para medir la agudeza visual con optotipos",
 "difficulty": "residencia",
 "src": "res3280",
 "vignette": "Niña de 2 años y 4 meses en consulta de valoración integral de primera infancia. Es sana, nació a término y sus padres no notan desviación de los ojos ni dificultad para ver. El reflejo rojo es simétrico y la alineación ocular es normal. La madre pregunta desde qué edad le medirán la agudeza visual con optotipos. Según la norma colombiana, ¿cuál es esa edad?",
 "options": [
  "3 años",
  "4 años",
  "5 años",
  "6 años"
 ],
 "correct": 0,
 "whyCorrect": "La norma indica valorar la agudeza visual con optotipos a partir de los 3 años.",
 "pearl": "Agudeza visual con optotipos: desde los 3 años.",
 "trap": "Esperar a la edad escolar para medirla por primera vez.",
 "cita": [
  {
   "donde": "Resolución 3280, agudeza visual",
   "texto": "Se debe valorar la agudeza visual a partir de los tres (3) años de edad usando optotipos morfoscópicos o angulares"
  }
 ],
 "porOpcion": [
  "Correcta: la norma la fija a partir de los tres años.",
  "No: la medición empieza un año antes.",
  "No: esperar a los cinco años retrasa el tamizaje dos años.",
  "No: la edad escolar es tarde para la primera medición."
 ],
 "verificado": "2027-01-02"
}
],
  "fichas": [
    {
      "id": "hy5",
      "title": "Crup vs. epiglotitis",
      "badge": "Estridor Agudo",
      "src": "afp_croup",
      "accent": "#06b6d4",
      "thresholds": [
        {
          "label": "Crup",
          "val": "Tos perruna, disfonía, estridor inspiratorio"
        },
        {
          "label": "Edad típica",
          "val": "6 meses a 3 años (promedio 2.5)"
        },
        {
          "label": "Todo crup",
          "val": "Dexametasona VO 0.6 mg/kg, dosis única (máx. 12 mg)"
        },
        {
          "label": "Moderado a grave",
          "val": "+ Adrenalina nebulizada; vigilar 2–4 h"
        },
        {
          "label": "Epiglotitis",
          "val": "Babeo, dificultad grave, trípode; Hib en no vacunados"
        }
      ],
      "redFlag": "Babeo con dificultad respiratoria grave y posición en trípode: pensar en epiglotitis.",
      "trap": "Pedir radiografía de rutina: el signo del campanario aparece solo en cerca del 50 % y no se relaciona con la gravedad.",
      "cita": [
        {
          "donde": "Resumen",
          "texto": "A single oral dose of dexamethasone (0.6 mg/kg, maximum 12 mg) is standard. Moderate to severe croup should be treated with nebulized epinephrine and corticosteroids."
        },
        {
          "donde": "Recomendaciones clave (SORT A)",
          "texto": "Nebulized epinephrine should be used to treat moderate to severe croup. Children should be monitored for 2 to 4 hours after treatment due to its short half-life and the risk of symptom recurrence."
        },
        {
          "donde": "Epidemiología",
          "texto": "Croup usually occurs between ages 6 months and 3 years, with an average age of 2.5 years."
        },
        {
          "donde": "Diagnóstico diferencial",
          "texto": "Epiglottitis should be considered in children who are underimmunized because Haemophilus influenzae type b is the most common cause of this condition. … children with epiglottitis present with drooling, severe respiratory distress, and tripoding to promote airway opening."
        },
        {
          "donde": "Pruebas diagnósticas",
          "texto": "Radiography shows narrowing of the subglottic space (ie, steeple sign) only in approximately 50% of children with croup, and findings are often not correlated with severity of illness."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "ped-f01",
      "title": "Bronquiolitis (NICE)",
      "badge": "NICE NG9",
      "src": "nice_bq",
      "thresholds": [
        {
          "label": "Edad",
          "val": "< 2 años; pico entre 3 y 6 meses"
        },
        {
          "label": "Diagnóstico",
          "val": "Catarro 1–3 días → tos + taquipnea o tiraje + sibilancias o crepitantes"
        },
        {
          "label": "Oxígeno (≥ 6 semanas)",
          "val": "SatO₂ persistentemente < 90 %"
        },
        {
          "label": "Oxígeno (< 6 semanas o comorbilidad)",
          "val": "SatO₂ persistentemente < 92 %"
        },
        {
          "label": "No usar",
          "val": "Antibióticos, salbutamol, adrenalina, SSH, corticoides, montelukast, ipratropio"
        }
      ],
      "redFlag": "Agotamiento, apneas recurrentes o saturación que no se mantiene con oxígeno: insuficiencia respiratoria inminente.",
      "trap": "Aspirar la vía aérea de rutina: solo si las secreciones causan dificultad respiratoria o para alimentarse (o si hay apnea).",
      "cita": [
        {
          "donde": "Recomendación 1.1.1 [2015]",
          "texto": "When diagnosing bronchiolitis, take into account that it occurs in babies and children under 2 years of age and most commonly in the first year of life, peaking between 3 and 6 months."
        },
        {
          "donde": "Recomendación 1.1.3 [2015]",
          "texto": "Diagnose bronchiolitis if the baby or child has a coryzal prodrome lasting 1 to 3 days, followed by: persistent cough and either tachypnoea or chest recession (or both) and either wheeze or crackles on chest auscultation (or both)."
        },
        {
          "donde": "Recomendación 1.4.4 [2021]",
          "texto": "Give oxygen supplementation to babies and children with bronchiolitis if their oxygen saturation is: persistently less than 90%, for children aged 6 weeks and over · persistently less than 92%, for babies under 6 weeks or children of any age with underlying health conditions."
        },
        {
          "donde": "Recomendación 1.4.3 [2015]",
          "texto": "Do not use any of the following to treat bronchiolitis in babies or children: antibiotics · hypertonic saline · adrenaline (nebulised) · salbutamol · montelukast · ipratropium bromide · systemic or inhaled corticosteroids · a combination of systemic corticosteroids and nebulised adrenaline."
        },
        {
          "donde": "Recomendación 1.1.10 [2015]",
          "texto": "Suspect impending respiratory failure … if any of the following are present: signs of exhaustion, for example listlessness or decreased respiratory effort · recurrent apnoea · failure to maintain adequate oxygen saturation despite oxygen supplementation."
        },
        {
          "donde": "Recomendaciones 1.4.6 y 1.4.7 [2015]",
          "texto": "Do not routinely perform upper airway suctioning in babies or children with bronchiolitis. · Consider upper airway suctioning in babies and children who have respiratory distress or feeding difficulties because of upper airway secretions."
        }
      ],
      "verificado": "2026-11-15",
      "estado": "pendiente"
    },
    {
      "id": "ped-f02",
      "title": "Enfermedad de Kawasaki",
      "badge": "AHA 2024",
      "src": "aha_kaw",
      "thresholds": [
        {
          "label": "Diagnóstico completo",
          "val": "≥ 4 criterios principales: desde el día 4 de fiebre"
        },
        {
          "label": "IGIV",
          "val": "2 g/kg en 8–12 h"
        },
        {
          "label": "Ventana",
          "val": "Tratar dentro de los 10 días de fiebre"
        },
        {
          "label": "Aspirina dosis baja",
          "val": "3–5 mg/kg/día hasta 6–8 semanas"
        },
        {
          "label": "Sin tratamiento",
          "val": "25 % con dilatación o aneurismas coronarios"
        }
      ],
      "redFlag": "Fiebre que reaparece en la semana siguiente al alta: ecocardiograma urgente.",
      "trap": "Esperar el día 5 de fiebre: con 4 o más criterios principales, la AHA 2024 permite diagnosticar desde el día 4.",
      "cita": [
        {
          "donde": "Puntos clave, diagnóstico",
          "texto": "In the presence of ≥4 principal clinical features, the diagnosis of complete KD can be made with 4 days of fever."
        },
        {
          "donde": "Tratamiento inicial",
          "texto": "IVIg at 2 g/kg infused over 8 to 12 hours remains the standard of care for patients with acute KD to reduce inflammation."
        },
        {
          "donde": "Diagnóstico",
          "texto": "Treatment within 10 days of fever onset is strongly associated with a lower risk of CA dilation or aneurysms."
        },
        {
          "donde": "Tratamiento inicial: aspirina",
          "texto": "Low-dose aspirin (3–5 mg/kg per day) once a day has been used for its antiplatelet effect after defervescence and is continued until 6 to 8 weeks after onset of illness."
        },
        {
          "donde": "Resumen",
          "texto": "Kawasaki disease (KD), an acute self-limited febrile illness that primarily affects children <5 years old, is the leading cause of acquired heart disease in developed countries, with the potential of leading to coronary artery dilation and coronary artery aneurysms in 25% of untreated patients."
        },
        {
          "donde": "Seguimiento",
          "texto": "Patients with recurrence of fever in the week after discharge need to have an urgent echocardiogram unless there is a clear alternative diagnosis. In patients with no CA involvement during hospitalization, an echocardiogram is repeated within 1 to 2 weeks after discharge"
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "ped-f03",
      "title": "Kawasaki: coronarias por Z score",
      "badge": "AHA 2024",
      "src": "aha_kaw",
      "thresholds": [
        {
          "label": "Sin compromiso",
          "val": "Z < 2"
        },
        {
          "label": "Solo dilatación",
          "val": "Z 2 a < 2,5"
        },
        {
          "label": "Aneurisma pequeño",
          "val": "Z ≥ 2,5 a < 5"
        },
        {
          "label": "Aneurisma mediano",
          "val": "Z ≥ 5 a < 10 y < 8 mm"
        },
        {
          "label": "Aneurisma grande o gigante",
          "val": "Z ≥ 10 o ≥ 8 mm: antiagregación + anticoagulación"
        }
      ],
      "redFlag": "El riesgo de infarto es máximo en los primeros 2 a 3 meses tras el inicio.",
      "trap": "El Z score solo no define el daño de la pared: un aneurisma anatómico sí lo confirma.",
      "cita": [
        {
          "donde": "Tabla 1: clasificación de las arterias coronarias por Z score",
          "texto": "1. No involvement: always Z <2 2. Dilation only: 2 to <2.5 3. Small aneurysm: ≥2.5 to <5 4. Medium aneurysm: ≥5 to <10, and absolute dimension <8 mm 5. Large or giant aneurysm: ≥10 or absolute dimension ≥8 mm"
        },
        {
          "donde": "Puntos clave, tratamiento (2)",
          "texto": "Patients with large CAAs require antiplatelet and anticoagulation therapy."
        },
        {
          "donde": "Manejo del infarto",
          "texto": "The risk of MI in patients with KD with CAA is highest in the first 2 to 3 months after KD onset."
        },
        {
          "donde": "Ecocardiografía",
          "texto": "CA dilation does not exclude or confirm that the arterial wall has been damaged, whereas documentation of an anatomic aneurysm does."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "ped-f04",
      "title": "Kawasaki: alto riesgo y resistencia a IGIV",
      "badge": "AHA 2024",
      "src": "aha_kaw",
      "thresholds": [
        {
          "label": "Alto riesgo al diagnóstico",
          "val": "Edad < 6 meses o Z score ≥ 2,5"
        },
        {
          "label": "Conducta en alto riesgo",
          "val": "Intensificar: IGIV + antiinflamatorio adyuvante"
        },
        {
          "label": "Resistencia a IGIV",
          "val": "Fiebre ≥ 36 h después de terminar la infusión"
        },
        {
          "label": "Tratamiento de la resistencia",
          "val": "Infliximab 10 mg/kg IV, segunda IGIV o corticoides"
        },
        {
          "label": "Vacunas vivas",
          "val": "Diferir 11 meses tras la IGIV"
        },
        {
          "label": "VSG tras IGIV",
          "val": "No sirve para seguir la inflamación"
        }
      ],
      "redFlag": "Lactante < 6 meses con fiebre prolongada: piensa en Kawasaki incompleto aunque falten criterios.",
      "trap": "Esperar la resistencia para intensificar en un paciente que ya era de alto riesgo.",
      "cita": [
        {
          "donde": "Puntos clave, diagnóstico (5)",
          "texto": "substantial data indicate that right CA or left anterior descending Z score ≥2.5 at diagnosis and age <6 months are high-risk features in multiple racial and ethnic groups, and these patients should be considered for intensification of primary therapy."
        },
        {
          "donde": "Puntos clave, tratamiento (1)",
          "texto": "Intensification of primary therapy with adjunctive anti-inflammatory therapy (dual therapy) may benefit high-risk patients with KD."
        },
        {
          "donde": "Tratamiento inicial: definición de resistencia",
          "texto": "Patients with persistent or recrudescent fever ≥36 hours after the completion of the initial IVIg infusion are defined as IVIg resistant."
        },
        {
          "donde": "Tratamiento de la resistencia: infliximab",
          "texto": "The KIDCARE trial (Kawasaki Disease Comparative Effectiveness; https://www.clinicaltrials.gov; unique identifier: NCT03065244) compared infliximab (10 mg/ kg IV), a monoclonal antibody against tumor necrosis factor α, with a second IVIg infusion in IVIg-resistant patients. This study showed shorter duration of fever, reduced need for additional therapy, less severe anemia, and shorter hospitalization in the infliximab group."
        },
        {
          "donde": "Tratamiento inicial: efectos de la IGIV",
          "texto": "All live vaccines, including measles, mumps, rubella, and varicella vaccines, should be deferred for 11 months after IVIg administration, as administered IVIg may reduce efficacy of those live vaccines."
        },
        {
          "donde": "Tratamiento inicial: efectos de la IGIV",
          "texto": "The erythrocyte sedimentation rate is increased after IVIg treatment; therefore, erythrocyte sedimentation rate is not a reliable marker of inflammation after IVIg infusion."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": "ped-f05",
      "title": "Tics y síndrome de Tourette",
      "badge": "Nat Rev Dis Primers 2026",
      "src": "nrdp_ts",
      "thresholds": [
        {
          "label": "Tourette",
          "val": "Varios tics motores + ≥ 1 fónico, > 1 año, inicio < 18 años"
        },
        {
          "label": "Tics crónicos (persistentes)",
          "val": "Solo motores o solo fónicos, > 1 año"
        },
        {
          "label": "Tics provisionales",
          "val": "Menos de 1 año"
        },
        {
          "label": "Rasgos de un tic",
          "val": "Urgencia premonitoria, supresión voluntaria, sugestionabilidad"
        },
        {
          "label": "Primera línea",
          "val": "Terapia conductual: CBIT, reversión del hábito, exposición con prevención de respuesta"
        },
        {
          "label": "Si se necesita medicamento",
          "val": "Aripiprazol, primera opción del segundo escalón"
        }
      ],
      "redFlag": "Tics graves y refractarios: valorar estimulación cerebral profunda en centro especializado.",
      "trap": "Diagnosticar Tourette sin tic fónico o antes de 1 año de evolución.",
      "cita": [
        {
          "donde": "Diagnóstico",
          "texto": "Diagnosis of TS requires the presence of multiple motor tics and one or more phonic tics that begin during the developmental period and are present for more than 1 year"
        },
        {
          "donde": "Diagnóstico",
          "texto": "define TS as the presence of multiple motor tics and at least one vocal tic that begin during the developmental period (defined in the DSM-5-TR as prior to the age of 18 years) and occur multiple times a day."
        },
        {
          "donde": "Diagnóstico",
          "texto": "The term provisional tic disorder (PTD) is used in those with tics for less than 1 year, whereas chronic (persistent) tic disorder is used to refer to those with the presence of either motor or vocal tic (but not both) for more than 1 year"
        },
        {
          "donde": "Características de los tics",
          "texto": "The characteristic features of tics include a premonitory urge (like the sensations felt prior to a sneeze or itch) preceding the onset of the tic, voluntary suppression of tics with effort, suggestibility and sensitivity to potential environmental triggers."
        },
        {
          "donde": "Manejo",
          "texto": "Three major behavioural strategies are recommended as first-line treatment for TS: CBIT, habit reversal training (HRT) and exposure with response prevention (ERP) therapy"
        },
        {
          "donde": "Manejo: medicamentos",
          "texto": "several reports have ranked aripiprazole as the first-line tier 2 treatment for TS"
        },
        {
          "donde": "Manejo",
          "texto": "in individuals with severe refractory TS, deep brain stimulation (DBS)"
        }
      ],
      "verificado": "2026-11-15"
    }
  ],
  "tarjetas": [
    {
      "id": 29,
      "src": "aap_bq",
      "front": "Agente más común de bronquiolitis",
      "back": "Virus sincitial respiratorio (VSR)",
      "estado": "pendiente"
    },
    {
      "id": 30,
      "src": "afp_croup",
      "front": "Agente más común de crup",
      "back": "Parainfluenza",
      "cita": [
        {
          "donde": "Epidemiología",
          "texto": "Although there are nonviral causes of croup, most cases are caused by the human parainfluenza virus."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 31,
      "src": "aha_kaw",
      "front": "Kawasaki: tratamiento",
      "back": "IGIV 2 g/kg en 8–12 h + aspirina; tratar dentro de los 10 días de fiebre",
      "cita": [
        {
          "donde": "Tratamiento inicial",
          "texto": "IVIg at 2 g/kg infused over 8 to 12 hours remains the standard of care for patients with acute KD to reduce inflammation."
        },
        {
          "donde": "Diagnóstico",
          "texto": "Treatment within 10 days of fever onset is strongly associated with a lower risk of CA dilation or aneurysms."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 32,
      "src": "aap_fs",
      "front": "Convulsión febril simple",
      "back": "6 m–5 años, generalizada, < 15 min, una sola en 24 h",
      "estado": "pendiente"
    },
    {
      "id": 33,
      "src": "nice_ict",
      "front": "Ictericia neonatal en las primeras 24 h de vida",
      "back": "Medir la bilirrubina sérica con urgencia, dentro de las 2 horas",
      "cita": [
        {
          "donde": "Recomendación 1.2.10 [2010]",
          "texto": "In all babies with suspected or obvious jaundice in the first 24 hours of life, measure and record the serum bilirubin level urgently (within 2 hours)."
        }
      ],
      "verificado": "2026-11-15"
    },
    {
      "id": 34,
      "src": "who_dia",
      "front": "Plan B de hidratación (OMS)",
      "back": "SRO de baja osmolaridad ≈ 75 mL/kg en 4 h + zinc",
      "estado": "pendiente"
    },
    {
      "id": 35,
      "src": "nice_oma",
      "front": "Antibiótico de primera línea en otitis media aguda",
      "back": "Amoxicilina por 5 a 7 días. Muchos niños no la necesitan: considerar no dar antibiótico o una receta diferida.",
      "cita": [
        {
          "donde": "Recomendación 1.1.8 [2018]",
          "texto": "Consider no antibiotic prescription or a back-up antibiotic prescription …, taking account of: evidence that antibiotics make little difference to symptoms"
        },
        {
          "donde": "Elección del antibiótico (tabla)",
          "texto": "First-choice oral antibiotic Amoxicillin: 1 month to 11 months, 125 mg three times a day for 5 to 7 days · 1 year to 4 years, 250 mg three times a day for 5 to 7 days · 5 years to 17 years, 500 mg three times a day for 5 to 7 days"
        }
      ],
      "verificado": "2026-11-15"
    }
  ],
  "revision": "verificada"
});
