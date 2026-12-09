# Fichas: Sprint como único modo de estudio

## Intención y por qué

Hoy "Fichas" (HYS) tiene un modo de estudio ("Repasar fichas"): se
muestra el título y los rótulos de la ficha con los valores ocultos
(`renderH`/`flipH` en `js/fichas-hy.js`), el usuario intenta recordarlos,
voltea la tarjeta y se autocalifica (✗/~/✓), lo que agenda el repaso vía
el mismo motor de repetición espaciada que usan los casos
(`grade("h"+id, g)`, `js/estado.js`).

El usuario considera que esto no aporta valor cognitivo: leer una ficha y
autocalificarse es, en la práctica, una flashcard extensa, y no distingue
entre "la primera vez que ves un dato" y "ya lo habías visto". Decidimos
eliminar ese modo clásico y que **Sprint sea el único punto de entrada a
Fichas**: lo nuevo se enseña con una tarjeta corta; lo ya visto se
examina con una pregunta de opción múltiple sobre el dato exacto
(umbral, dosis, criterio), en vez de pedir autocalificación.

## Alcance: proyecto (full design)

Toca el flujo de estudio de fichas de punta a punta: pantalla de
entrada, el motor de sesión (`js/sesion.js`), el renderizado por tipo de
ítem, y cómo se agenda el repaso. No toca casos, recuerdo libre, ni el
editor/creación de fichas (`➕ Crear ficha`, `✨ Fichas automáticas`).

**El cambio aplica a toda ficha en cualquier sesión, no solo a las que
se abren desde el botón Sprint de la pestaña Fichas.** "Hoy" (sesión
normal, modo a tope, sin ganas), Enfoque y el refuerzo de fallos
(`fichasDeFallos()` en `js/vulnerabilidades.js`) usan `pickHY()` y
terminan en el mismo `renderItem()`/`it.t==="h"` de `sesion.js`; el
despacho se decide por si existe `S.srs["h"+id]`, sin importar quién
armó la sesión. Así ningún lugar de la app vuelve a mostrar el modo
clásico (flashcard + autocalificación de 3 niveles): se retira por
completo, no solo de la pestaña Fichas.

**La lista de fichas (buscador/filtros/estado, con "💎 Repasar esta" y
"Eliminar" por fila, `renderHY()` en `js/fichas-hy.js`) se queda igual.**
Solo cambia el botón "Repasar N fichas" de arriba por "⚡ Sprint"; el
botón "💎 Repasar esta" de una fila individual debe entrar también por
el nuevo dispatch (tarjeta si es nueva, pregunta si ya se vio), no por
`renderH`/`flipH`.

## Goals

- Un único botón de entrada a Fichas: Sprint.
- Un dato que el usuario ve por primera vez (sin entrada en `S.srs`) se
  enseña con una tarjeta corta — el dato, la bandera roja y la trampa si
  las tiene — con un botón "Entendido", sin pedirle que se autocalifique
  sobre algo que nunca intentó recordar.
- Un dato que ya tiene entrada en `S.srs["h"+id]` se examina con una
  pregunta de opción múltiple sobre uno de sus umbrales/datos, con
  distractores reales tomados del propio banco de contenido (nunca
  inventados — regla de AGENTS.md).
- Mismo motor de repetición espaciada que ya existe (`grade`, `repasoDe`,
  `isDue`, `dueKeys`, `itemExists` en `js/estado.js`) — ya soporta claves
  `"h"+id` sin cambios, porque es genérico por prefijo.
- La sesión de Sprint mezcla lo nuevo (tarjeta) y lo vencido (pregunta)
  en el mismo flujo, como ya mockeado: cabecera de sesión real
  (`#sessTag`/`#sessStage`/`#sessCount`/`#sessBar`), progreso, resumen
  final.

## Non-goals

- No se agregan puntos, temporizador de cuenta regresiva ni tabla de
  posiciones. El único elemento de "juego" ya existente en la app es la
  racha (`streak()`), y Sprint no introduce vocabulario nuevo de
  gamificación.
- No se cambia el editor de fichas ni la extracción asistida por IA
  desde PDF (`js/taller-ia.js`); eso ya resuelve "crear una ficha
  asistida", que es un problema distinto.
- No se migra el historial de repaso existente de forma especial: una
  ficha que ya tenía entrada en `S.srs` (de la autocalificación clásica)
  simplemente entra a Sprint ya como "en repaso", con su caja/fecha
  vigente — no se resetea.

## Anti-goals

- Que una ficha nueva se sienta examinada antes de enseñada (de ahí la
  tarjeta "Entendido" en vez de una pregunta de opción múltiple en el
  primer encuentro).
- Que los distractores de la pregunta de opción múltiple sean números
  inventados o aproximados: deben ser valores reales que ya existen en
  el banco (de otra ficha, u otro umbral), citables, nunca fabricados.
- Perder la trampa/bandera roja de cada ficha: ambas pantallas (tarjeta
  y pregunta) deben seguir mostrándolas, porque son el contenido de
  mayor valor de la ficha.

## Restricciones

- Regla de citación de AGENTS.md: ningún distractor ni dato puede
  presentarse si no es literal de una fuente ya registrada en el banco.
- El motor de sesión (`js/sesion.js`) despacha por `it.t` en
  `renderItem()`; hoy `"h"` es la flashcard clásica. Hay que introducir
  un nuevo tipo (o un campo que distinga "tarjeta" vs "pregunta" para un
  mismo `t:"h"`) sin romper sesiones ya guardadas en curso (poco
  frecuente, pero `sess` vive en memoria, no en `S`, así que no hay
  estado persistido de sesiones a migrar).
- `specStats()`/`weakestSpec()`/paneles de progreso cuentan
  "visto"/"acertado" leyendo `S.srs["q"+id]`; un equivalente para fichas
  (si existe en `js/progreso.js`) debe seguir funcionando igual, porque
  `S.srs["h"+id]` sigue siendo la misma estructura `{b,due,n,ok}`.

## Enfoques considerados

1. **Mantener dos modos** (clásico + Sprint opcional). Descartado: es
   justo lo que el usuario pidió eliminar — el modo clásico es el que no
   aporta valor, y mantenerlo solo añade una decisión más en la pantalla
   de entrada.
2. **Sprint sustituye al clásico, pero lo nuevo también entra como
   pregunta de opción múltiple desde el primer encuentro** (sin tarjeta
   de enseñanza). Descartado por el usuario: no tiene sentido examinar
   sobre un dato que nunca se mostró; sería adivinar, no recordar.
3. **Sprint como único modo, con tarjeta corta de enseñanza para lo
   nuevo y pregunta de opción múltiple para lo ya visto** — el enfoque
   elegido (mockeado y aprobado). Separa limpiamente "enseñar" de
   "examinar" sin agregar una pantalla extra fuera de la sesión.

## Decisiones (ya tomadas en la conversación/mockups)

- Pantalla de entrada de Fichas: un solo botón "⚡ Sprint" con el
  conteo de nuevas/en repaso; se quita el botón "Repasar fichas
  (clásico)". Incluye una nota breve explicando por qué cambió (mockup
  `1-inicio.html` ya enviado y aprobado).
- Tarjeta de enseñanza (dato nuevo): reutiliza `hyCardHTML`-style markup
  (`.hycard`, `.th`, `.note`/`.note.trap`) con el dato completo (no
  oculto), bandera roja y trampa visibles, y un solo botón "Entendido,
  seguir" (mockup `2-nuevo.html` ya enviado y aprobado). No hay
  autocalificación en esta pantalla.
- Pregunta de opción múltiple (dato ya visto): mockeada en la primera
  ronda de capturas (pantallas 2-pregunta/3-feedback), reutilizando
  `.opt`/`.opt.sel`/`.opt.right`/`.opt.wrong` y `.fb.ok`/`.fb.bad`, igual
  que el estilo de preguntas de casos.
- El resumen final de sesión es el mismo componente que ya existe para
  cualquier sesión (`sess-head`/`sess-badge`), sin cambios de fondo.

## Lo que queda a cargo de quien construya

- **Cuándo se crea la entrada en `S.srs["h"+id]` al enseñar una ficha
  nueva.** Mi llamada: al pulsar "Entendido" se crea vía `repasoDe(key)`
  con `due` a un día vista (igual que una duda en `grade`, `g===1`), sin
  tocar `n`/`ok` (no se incrementan, porque no hubo intento de
  recordar) — así la ficha aparece como "en repaso" desde el día
  siguiente, pero las estadísticas de aciertos no se inflan con un
  "Entendido" que no fue una respuesta.
- **Cómo se elige qué umbral de la ficha se convierte en pregunta** (si
  tiene varios) y **cómo se generan los 3 distractores reales** desde el
  banco de contenido (misma especialidad primero, mismo tipo de dato —
  p. ej. umbral numérico con unidad comparable —, evitando reutilizar un
  distractor ya usado en la misma sesión). Deben ser valores literales
  de otras fichas/umbrales ya existentes en `data/contenido/*.js`, nunca
  generados; si una ficha no tiene suficientes candidatos reales
  comparables en todo el banco, se deja a criterio del builder si la
  pregunta usa otro umbral de la misma ficha como distractor o si esa
  ficha cae de vuelta a formato más simple — pero nunca se inventa un
  número.
- **La pregunta se genera al momento, no se fija.** Cada vez que una
  ficha vuelve a tocar, se puede elegir un umbral distinto (si tiene
  varios) y distractores distintos; no hace falta guardar en `S.srs`
  ni en la ficha qué se preguntó la vez anterior. Esto no cambia la
  forma `{b,due,n,ok}` de `S.srs`.
- **Calificación de la pregunta de opción múltiple**: mi llamada es
  calcar el patrón ya usado por los casos (`grade("h"+id, ok?2:0)` —
  binario, sin "dudé" — en `answerQ`/`sesion.js`), para no introducir un
  mecanismo de calificación nuevo. El builder puede revisar si conviene
  reusar también los chips de confianza (`CONFIANZA`,
  `ajustarPorConfianza`) que ya usan los casos, ya que el motor de `S.srs`
  los soporta igual para `"h"` que para `"q"`.
- Nombre exacto del nuevo tipo de ítem de sesión (`t:"hn"` para la
  tarjeta vs. `t:"h"` para la pregunta, o un solo tipo con un campo
  interno) — detalle de implementación, sin impacto en lo que ve el
  usuario.
- Si `js/progreso.js` tiene algo que asuma que toda entrada `"h"` en
  `S.srs` vino de una autocalificación de 3 niveles (y no de un
  "Entendido" con `n=0`), revisar y ajustar ahí mismo.
- Retirar del código el modo clásico (`renderH`/`flipH`/`gradeH`,
  botón "Repasar fichas", `pickHY` si deja de usarse igual) y sus tests,
  sin tocar el editor de fichas ni el banco de datos.
