# Ciclo diario: 10 casos nuevos

Meta del autor: cada día 10 preguntas limpias para ejercitarse y, al final de la semana, uno o dos simulacros de
70 (la app los arma sola en Hoy). Se publica sin pedir permiso **solo lo que el auditor aprueba**.

Antes de empezar se leen [AGENTS.md](../AGENTS.md), [AUDITORIA_CASOS.md](AUDITORIA_CASOS.md) y
[ESTILO_PREGUNTAS.md](ESTILO_PREGUNTAS.md). Los comandos se corren dentro de `medipulse/`.

1. **Rama al día.** Partir de `origin/main` en la rama de trabajo; si el lote anterior quedó sin publicar, decirlo.
2. **Elegir 10 temas** con `node tools/temas-prioritarios.js 60`: **solo temas que no hayan salido en un lote**
   (columna «en lotes» en 0), mientras queden (regla del autor).
   Primero los que no tienen nada escrito y luego
   los de menos casos, repartidos entre áreas (unos 4 de Medicina Interna y el resto entre Cirugía, Pediatría,
   Ginecología y las demás). Mezcla: 7 de conducta, 2 de diagnóstico, 1 de datos. Sin dos casos del mismo tema en
   un lote. Antes de escribir se leen los casos que ya hay del tema, con
   `node tools/auditoria/bloque.js tema "<tema>"` (y por la palabra de la respuesta que se piensa preguntar): el
   nuevo pregunta otra cosa.
   Cuando ya hayan salido todos se repiten temas, **cada vuelta con un enfoque distinto** al de las anteriores
   (ejemplo del autor: primero diagnóstico, luego conducta y, más cerca del examen, datos duros); la mezcla de
   abajo se ajusta a eso. La meta es repasar el temario varias veces antes del examen.
   Lo ya publicado está en [TRAZABILIDAD_LOTES.md](TRAZABILIDAD_LOTES.md), por tema, con enfoque, aspecto y
   respuesta: antes de repetir un tema se lee su bloque.
3. **Fuente de cada tema.** Primero el Drive del autor; luego la norma colombiana vigente, PubMed Central, la
   revista o la entidad. Documento completo, de los últimos 5 años, guardado como `<src>.txt` fuera del
   repositorio. Sin documento completo se cambia de tema y la fuente se anota en
   [AUDITORIA_DOCUMENTOS_PENDIENTES.md](AUDITORIA_DOCUMENTOS_PENDIENTES.md). Los exámenes, bancos de preguntas y
   cursos comerciales solo sirven de estilo o para saber qué entra: nunca son fuente.
4. **Escribir** cada caso en el archivo de su especialidad, con `"lote": "AAAA-MM-DD"` (hoy en Colombia), el
   siguiente id del prefijo y `cita`, `porOpcion`, `tipo`, `verificado`. La fuente nueva va en `data/fuentes.js`.
5. **Auditar** con el agente `auditor-preguntas` (`.claude/agents/auditor-preguntas.md`), pasándole los ids y la
   carpeta de textos (y, si el tema ya salió, su bloque del registro, para que rechace un enfoque repetido).
   Quien escribe no se aprueba a sí mismo. Se corrige y vuelve a pasar **solo lo cambiado**,
   hasta tres vueltas; lo que siga rechazado queda `"estado": "pendiente"` y no se publica.
6. **Cerrar:** `node tools/auditoria/bloque.js cerrar <lote AAAA-MM-DD> <ids aprobados>`, subir `CACHE` en
   `sw.js` y la fecha `actualizado`.
   `cerrar` vuelve a generar el registro de trazabilidad; si un caso de lote cambia después, se corre
   `node tools/trazabilidad.js` (una prueba avisa si quedó atrasado).
7. **Comprobar:** `node tools/auditoria/citas.js <carpeta> <ids>`, `node tools/auditoria/bloque.js avisos <ids>`,
   `npm test` y `npm run revisar`. Si algo falla y no se arregla, no se publica.
8. **Publicar:** commit, push, PR y merge a `main` cuando las pruebas de GitHub pasen.
9. **Resumen al autor**, corto: cuántos se publicaron, temas, fuentes con DOI o norma, cuáles quedaron fuera y
   por qué, y qué PDF hace falta.

Si no se llega a 10 aprobados, se publican los que haya y se dice cuántos faltaron. Nunca se completa bajando la
exigencia.
