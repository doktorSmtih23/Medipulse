# Método para auditar casos existentes (bloques de hasta 100)

El autor no puede revisar caso por caso: las reglas de [AGENTS.md](../AGENTS.md) se cumplen completas o el
caso queda `"estado": "pendiente"`. Todos los comandos se corren dentro de `medipulse/`.

## 1. Armar el bloque

```bash
node tools/auditoria/bloque.js
```

Quedan fuera del bloque los casos cuya fuente sale de los 5 años (con un mes de margen): antes de auditarlos hay
que cambiarles la fuente. Primero las fuentes que solo se leyeron en resumen. Las que no tienen documento completo esperan en
`tools/auditoria/sin-documento.json` y se le piden al autor
([AUDITORIA_DOCUMENTOS_PENDIENTES.md](AUDITORIA_DOCUMENTOS_PENDIENTES.md)). Los libros grandes se parten entre
bloques.

**Tamaño del bloque: 100.** Sube a 150 (`node tools/auditoria/bloque.js 150`) solo cuando dos bloques seguidos
lleguen al revisor (paso 5) con fallos en 5 de cada 100 casos o menos, y vuelve a 100 si uno pasa de 10. Cada
bloque anota aquí con cuántos llegó:

| Bloque | Casos | Con fallos al llegar al revisor |
|---|---|---|
| 1 | 97 | 31 por respaldo y distractores, y 39 por pistas en una pasada aparte |
| 2 | 96 | 69 por respaldo y distractores (sobre todo perlas sin cita propia); ninguna clave con la letra equivocada. Segunda pasada (pistas): 27 |
| 3 | 100 | 40 por respaldo y distractores (5 con una segunda opción defendible); ninguna clave con la letra equivocada. Segunda pasada (pistas): 36 (29 claras y 7 menores) |
| 4 | 100 | 28 por respaldo, distractores o redacción (12 de gravedad media); ninguna clave contradice la fuente. Pasada de pistas: 39 (22 claras y 17 leves) |
| 5 | 100 | 35 por respaldo, distractores o redacción (2 de gravedad alta); ninguna clave con la letra equivocada. Pasada de pistas: 46 (casos distintos). Revisión de los 64 cambiados: 1 cita mezclada, 6 fallos medios y varios leves |
| 6 | 100 | 24 por respaldo y redacción (2 de gravedad alta); ninguna clave con la letra equivocada. Pasada de pistas: 71 (39 claras y 32 leves). Revisión de los 71 cambiados: 1 fallo alto, 6 medios y 42 leves. Tercera vuelta, 37 casos: 1 alto, 1 medio y varios leves. Cuarta, 4 casos: 1 medio y 1 leve. Quinta, 4 casos de pistas que habían quedado: 1 medio y 2 leves |
| 7 | 100 | 40 por respaldo, redacción o pistas (5 de gravedad alta: una segunda opción defendible, pasos sin respaldo y casos que se regalaban la respuesta). Revisión de los 40 cambiados: ninguno alto; 10 leves y 3 sugerencias |
| 10 | 112 | Ninguna clave con la letra equivocada; 7 fallos altos (una segunda opción defendible, generalizaciones y casos que se regalaban la respuesta), unos 17 medios y varios leves. Revisión de los 58 cambiados: ninguno alto; 4 medios y 28 leves. Tercera vuelta, 15 casos: 1 medio y 8 leves. Cuarta, 8 casos: 1 leve, corregido |

## 2. Conseguir el documento completo de cada fuente

- Orden de búsqueda: Drive del autor, PubMed Central, la revista o la entidad que publica la guía.
- Un archivo `<src>.txt` por fuente en una carpeta **fuera del repositorio** (es público y los textos tienen derechos de autor).
- Se leen completas las secciones que tratan lo que pregunta cada caso (un artículo corto, entero) y al entregar se dice
  qué se leyó. Si solo se consigue el resumen o una parte del documento, se dice; lo que no se pueda citar literal no se afirma.
- Sin documento: el caso queda `"estado": "pendiente"` y la fuente va a la lista que se le pide al autor.
- Nada visible se apoya en una fuente marcada `soloResumen`: la prueba de contenido lo exige en casos, fichas y tarjetas.

## 3. Revisar cada caso

```bash
node tools/auditoria/bloque.js ver <id> <id>
```

Cada punto se comprueba en cada caso, no por muestreo:

1. **Respuesta correcta:** es la única defendible según el documento, para esa población y situación.
2. **Fuente:** de 2021 en adelante (salvo norma legal vigente) y sin una versión más nueva que la cambie.
3. **Cita:** frase literal, leída en su contexto (misma población, fármaco y momento).
4. **Respaldo:** cada afirmación de la explicación, la perla, la trampa y cada línea de `porOpcion` tiene su
   frase en la cita o su dato en el enunciado. Si no la hay, se agrega la cita o se borra la afirmación.
5. **Distractores:** cada uno se descarta solo con un dato de la fuente. Pregunta de control: «¿alguien que no
   la leyó lo tacha por sentido común, por absurdo o porque no responde a la pregunta?». Si sí, se reescribe.
6. **Pistas:** ninguna opción se acierta o se descarta sin saber el tema. Se revisa, en cada caso: razón o
   condición pegada; calificativo que la hunde o la salva («del todo», «sola», «ya», «sin más», «desde el
   inicio»); que solo una comparta palabras con lo resaltado; que solo una tenga otra forma que las tres restantes
   (la única que no es un examen, la única sin «sin»); dos opciones que se solapan; y que la correcta sea la más
   larga.
7. **Clasificación:** `tipo` y tema coinciden con lo que se pregunta. El `id` no cambia.

Antes de pasar al revisor se repasan dos cosas que más fallaron en el bloque 2:

- **Cada perla tiene su propia cita**, y cada cita nombra de qué habla (enfermedad, fármaco o población), no solo la frase suelta.
- **Un libro o memoria de curso no basta si la guía vigente dice otra cosa:** en lo que cambia la conducta se contrasta
  con la guía, y si se contradicen se pregunta otra cosa.
- **Contraste con la norma y las guías, por tema, antes de reescribir:** primero la norma colombiana vigente (en
  materno perinatal, la Resolución 3280 de 2018, que está en el Drive del autor) y luego la guía internacional
  actual, abriendo el documento y no un fragmento del buscador. Lo que no se pueda abrir se declara sin contrastar.

Antes de aceptar una cita nueva se lee de dónde sale (encabezado, fila de la tabla o recomendación): una frase
que coincide en palabras puede hablar de otra población, fármaco o situación. Cada frase nueva de la explicación,
la perla o la trampa señala su cita, o no se escribe. Un distractor nuevo se busca primero en la fuente: ella
misma puede apoyarlo y volverlo defendible.

Los cambios se escriben en un parche (guardado fuera del repositorio) que recorta las citas del texto, sin
transcribirlas:

```bash
python3 -I tools/auditoria/aplicar.py <parche.py> <carpeta-de-textos>
```

## 4. Comprobaciones automáticas

Pasar los ids aprobados de la cola a la lista de auditados (los que quedan `"pendiente"` se quedan en la cola):

```bash
node tools/auditoria/bloque.js cerrar <n> <id> <id>
```

`cerrar` también actualiza `data/auditados.js`, la lista con la que la app decide qué casos practicar: hay que subirla junto con el bloque y cambiar `CACHE` en `sw.js`.

Y correr:

```bash
node tools/auditoria/citas.js <carpeta-de-textos>
```

```bash
npm test
```

```bash
npm run revisar
```

Antes, mirar a mano lo que salga de `node tools/auditoria/bloque.js avisos <ids del bloque>` (avisa, no bloquea).

Las pruebas exigen, en todo caso auditado: cifras con respaldo, `porOpcion`, fuente que no sea de solo resumen,
citas sin escapes. La herramienta de citas comprueba que cada frase esté en el documento.

Si el caso pide una cuenta (NNT, valor predictivo, riesgo relativo), cada resultado se declara en `calculo`
(`"100 / 2 = 50"`, `"90 % * 10 = 9"`) y la prueba la rehace. Una cita tomada de un documento distinto al `src`
del caso (p. ej., la definición de NNT en un caso sobre un ensayo) lleva `fuente` con el id de ese documento, y
`donde` lo nombra.

## 5. Segundo par de ojos

Un agente de solo lectura revisa el bloque ya corregido, con los textos, en dos pasadas separadas (juntas, la
segunda se pierde). Primera, por cada caso: (a) qué afirmación no tiene respaldo, (b) qué cita existe pero habla
de otra cosa, (c) qué distractor se cae sin haber leído la fuente, (d) qué opción es discutible. Segunda, solo
enunciado y opciones: (e) toda pista del punto 6. Cada hallazgo se verifica en la
fuente antes de aplicarlo. Después el revisor vuelve a mirar solo los casos que se cambiaron, y se repite el paso 4.

## 6. Entregar

- Subir la versión de `CACHE` en `sw.js` y la fecha `actualizado`.
- Informar cuántos quedaron aprobados, corregidos y pendientes (y por qué), qué se leyó de cada fuente y los DOI.
- Capturas a 390 px antes de cualquier PR; no se publica sin el visto bueno del autor (salvo el lote diario aprobado por el auditor: [CICLO_DIARIO.md](CICLO_DIARIO.md)).
- No habrá revisión médica (decisión del autor): no se lista como pendiente. Lo que la reemplaza es el cumplimiento estricto de AGENTS.md y de este método; lo que no se pueda sustentar no se publica.

## Cada error nuevo se vuelve regla

Si el autor o el revisor encuentran un fallo que este método dejó pasar, se agrega aquí y, si se puede
comprobar solo, se escribe primero la prueba que falla.

Fallos ya vistos (bloque 1): citas solo del resumen; frases de `porOpcion` más amplias que la cita; cifras sin
cita; distractores absurdos («a los 3 años», «dar de alta sin más»); opción correcta con la justificación
pegada; resaltado que señalaba la respuesta; barras invertidas dentro de las citas; distractor que la propia
fuente apoyaba; cita de una recomendación sobre otra situación (trombofilia antes de anticonceptivos respaldada
con una de tromboprofilaxis); opciones con la justificación pegada («…, porque…») que pasaron dos rondas del
revisor y solo salieron con una búsqueda automática: ahora hay prueba.
Fallos ya vistos (bloque 3): oponer a la clave una opción que también es correcta, solo que va después («primero separar
las tomas» frente a «subir la dosis»); afirmar que un fármaco no tiene un efecto porque no sale en una tabla; citar una
fila de una tabla de dos columnas que mezcla las dos; una cita de tabla que no nombra de qué fila es; el rótulo «tabla»
arrastrado a una cita de otra página; una pregunta que ya descarta opciones («¿qué evita un tratamiento innecesario?»);
un valor «incorrecto» que una guía vigente acepta (45° en la episiotomía).
En la pasada de pistas del mismo bloque: la clave es la única que nombra el dato resaltado; el enunciado anuncia la
respuesta («el quirófano está listo», «tiene quien la acompañe», «cree que ya está protegida»); tres opciones del mismo
tipo y una distinta (tres aplazan, tres intervienen); y dos libros que piden cifras distintas (3 h y 4 h de separación
de la levotiroxina): la clave debe cumplir ambos. Al reescribir opciones, correr `npm test`: dos casos pueden quedar
tan parecidos que la prueba de repetidos falla.
Al reescribir por pistas se crean otras: una cifra del enunciado que solo repite la clave («disponibles en 7 horas» y
«reparar a las 7 horas»). Cada caso reescrito vuelve al revisor.
Tercer fallo del bloque 3: el contraste con guías y norma se hizo al final y obligó a cambiar 22 casos que ya estaban
aprobados. Se vio: un umbral de fase activa distinto en el libro (6 cm) y en la Resolución 3280 (más de 6 cm); píldoras
de emergencia hasta 72 h en el libro y hasta 120 h en la norma; y plazos que las guías no comparten (meses de hierro,
cuándo repetir el espermograma, horas de expulsivo). Arreglo: preguntar la conducta sin la cifra discutida, o poner el
dato del enunciado donde todas coinciden, y recortar de la cita la parte que la guía ya no sostiene.
Fallos ya vistos (bloque 4): una sola opción actúa y tres esperan, o al revés (la pasada propia del punto 6 dejó
pasar 22 casos así: antes del revisor se cuenta en cada caso cuántas opciones actúan y cuántas esperan); el enunciado
trae la propuesta equivocada («un colega propone un REBOA»); una opción se descarta por un dato del propio
enunciado (una semana de gestación que ya pasó, «no acepta dispositivos»); una cifra máxima que otra guía pone en un
valor que aparece como distractor (3 g de acetaminofén en hepatopatía); y un resumen de curso que afirma algo que la
guía vigente contradice (implante con cualquier antirretroviral: con efavirenz es categoría 2 de la OMS).
El contraste con guías internacionales va antes del informe, no después: ahí salieron un distractor que era el
límite de otra guía (30 minutos de REBOA en zona 1) y una meta de anti-Xa sin contrastar para válvula mitral.
Fallos ya vistos (bloque 5): una palabra resaltada que anuncia la respuesta («primer» antes de «repetir el
examen»; «sin cirrosis» frente a un vasoactivo); un dato del enunciado que solo sirve para señalar la clave
(«tomado con EDTA» y la clave pide citrato); dos rasgos cruzados en que la correcta es la única que reúne los dos
mayoritarios («terapia endoscópica» y «vía intravenosa»); una clasificación del curso que el documento técnico
internacional no sostiene («contraindicación absoluta» de la espirometría: se pregunta sin el rótulo); un nombre
mal escrito en la memoria que se copia a la explicación (se escribe bien y se recorta la cita); una sugerencia
(«puede que») preguntada como efecto demostrado; y, en los libros de curso, capítulos que se contradicen entre sí
(colestiramina en la colestasis: no se usa como distractor lo que otro capítulo apoya).
En la segunda revisión del bloque 5: una cita literal pero sin sentido porque la extracción mezcló las dos
columnas de la página (la herramienta de citas no lo ve: cada cita nueva se lee como frase y, si no tiene sentido,
se busca la copia limpia); una pregunta que cualquiera contesta sin saber el tema («tiene fiebre, ¿juega?»):
se pregunta algo que exija el dato; y una escala de autoevaluación ofrecida para un niño que por su edad nadie
pondría a responder (el distractor se descarta por sentido común aunque la fuente dé la edad).
En la tercera y la cuarta revisión: tras reescribir una pregunta, ninguna cita nombraba la respuesta nueva
(miocarditis, FLACC): al cambiar la clave se vuelve a comprobar que una cita la nombre; una celda de tabla citada
sin decir de qué columna es (va en el localizador); y un plazo del curso que la guía vigente acorta (deporte tras
miocarditis: el curso dice seis meses y la guía AHA/ACC 2025 admite menos de tres en casos seleccionados).
Fallos ya vistos (bloque 6): la norma colombiana condiciona un fármaco («solo si no se cuenta con…») y el curso no;
un punto de corte que dos memorias de la misma universidad dan distinto (fibrinógeno 100 o 200 mg/dL: el dato del
enunciado va donde ambas coinciden); el mismo caso clínico dando la respuesta de otro (un enunciado nombra el
fármaco, la medida o la cifra que otro pregunta: antes del revisor se leen juntos los casos del mismo tema);
distractores imposibles para el paciente (teratogenia a las 33 semanas; lesiones estructurales frente a una
inmune); una cita cortada que pierde el sujeto y parece apoyar un distractor; y un caso de dos fuentes distintas
en el mismo bloque casi igual tras quitar una frase (correr la prueba de repetidos después de cada tanda). La
tasa de pistas subió frente al bloque 5: la pasada propia de pistas se hace caso por caso mirando solo enunciado y
opciones antes de abrir la clave, no con la búsqueda de palabras, que no ve estos fallos.
También: preguntar una magnitud que el curso da distinta de otras fuentes deja una segunda opción defendible
(riesgo de cardiopatía con diabetes: se pregunta la meta de control, no cuántas veces); y al reformular un caso
el tema conserva el prefijo de la especialidad («Hematología · …»).
Los hallazgos leves de pistas también se corrigen antes de cerrar, no se anotan como pendientes; y antes de
cerrar se revisa que toda cifra de las explicaciones esté en la cita o el enunciado (la prueba solo mira los
casos ya cerrados, así que hay que volver a correr `npm test` después de `bloque.js cerrar`).
El contraste se hace con el texto completo, no con el resumen: en mi-c532 la tabla de CHEST 2022 clasifica
la prótesis mitral mecánica sin factores de riesgo como riesgo moderado, al revés de lo que decía el curso,
y eso no sale en el resumen. En las tablas «qué hay de nuevo» de las guías ESC, no confundir la columna de
la versión anterior con la vigente.
Fallos ya vistos (bloque 7): un enunciado que descarta solo una opción («sin inmunoterapia» frente a una
encefalitis por inmunoterapia; paciente sin tratamiento frente a un efecto del fármaco; hemoglobina normal frente a
transfusión); un caso que regala la respuesta de otro desde el enunciado («completó las 4 dosis», «inducción de
cuatro fármacos», «remitir a un centro con soporte extracorpóreo»); tres opciones que empiezan igual y una sola
distinta («Terminar…» tres veces y «No usarlo…» una); y un examen que pone la guía en duda («es razonable
esperar» cuando la otra guía vigente no fija la cifra): se pregunta la conducta en la que ambas coinciden. Las
tablas en PDF de dos columnas no dan citas literales con la extracción normal: se prueba con `pdftotext -raw`.
Fallos ya vistos (bloque 10): explicación que generaliza un dato específico («todo intoxicado» cuando la fuente
dice «intoxicación por salicilatos»); la clave es la única opción que usa el antídoto o fármaco del caso (los
distractores también lo usan, mal); la clave es la única opción matizada («deja abierta la posibilidad» frente a
«confirma» y «descarta»); resaltado en el dato que da la regla; criterio cortado antes de su umbral por un texto de
dos columnas (se vuelve a extraer el PDF en orden de lectura); superíndices o guiones de fin de línea que quedan
dentro de la cita.
Del mismo bloque, en las vueltas siguientes: un arreglo propuesto por el revisor puede crear otra pista (una sola
opción con otra forma); un distractor no refutado por la fuente puede ser verdadero fuera de ella («menos daño local»
en serpiente juvenil) y dejar dos respuestas: no se usa.
