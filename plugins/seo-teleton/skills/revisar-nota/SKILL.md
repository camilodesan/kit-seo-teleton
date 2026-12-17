---
name: revisar-nota
description: "Revisa el SEO de un borrador o de una nota ya publicada de teleton.cl sin cambiar nada. Lee el texto y los campos de Yoast con Claude en Chrome (o con lo que pegue el periodista), mira la nota desde cuatro ángulos (on-page y palabras clave, intención de búsqueda, técnica y estructura, corrección y exactitud) y un juez deja como máximo 15 hallazgos priorizados por impacto y esfuerzo, cada uno con la cita exacta y la corrección lista para pegar, más lo que está bien y propuestas de título SEO, meta descripción, H1, subtítulos y preguntas frecuentes. Úsala cuando digan \"revisa esta nota\", \"revisa el SEO del borrador\", \"¿está lista para Google?\", \"qué le falta a esta nota\", \"audita esta nota publicada\" o \"revisión profunda con varios agentes\". Si piden reescribir o aplicar los cambios, usa nota-seo."
---

# Revisar el SEO de una nota de teleton.cl

Revisa un borrador o una nota publicada y entrega un informe para el periodista: como máximo 15 hallazgos priorizados, cada uno con la cita exacta y la corrección lista para pegar, lo que está bien y propuestas de título SEO, meta descripción, H1, subtítulos y preguntas frecuentes.

Esta skill solo informa. Nunca cambia la nota: no edita campos, no guarda, no publica. Si el periodista pide aplicar los cambios, pasa a la skill `nota-seo` y trabaja en el borrador o en una copia.

## Cuándo usarla

- "Revisa el SEO de esta nota", "¿qué le falta?", "¿está lista para Google?", "revisa el borrador antes de publicar", "audita esta nota que ya salió".
- "Revisión profunda con varios agentes": la misma revisión con Workflow (ver "Cómo correrla").

Deriva a otra skill del plugin cuando piden:
- escribir, reescribir u optimizar la nota, o cargarla en WordPress: `nota-seo`
- saber cómo busca la gente un tema: `investigar-busquedas`
- decidir la URL de un evento que se repite cada año, los avisos en notas viejas o cuándo publicar: `evento-recurrente`
- coberturas y transmisiones en vivo: `seo-en-vivo`
- que las IA citen bien la nota, datos estructurados en detalle o llms.txt: `visibilidad-ia`
- "mi nota no aparece en Google", Search Console, GA4 o cifras: `indexacion-y-medicion`

## Qué pedirle al periodista

Pide solo lo que falte. Si ya te dio la URL, empieza a leer.

1. La nota: URL publicada, borrador (su dirección de edición en WordPress o el enlace de vista previa) o texto pegado.
2. La búsqueda principal (frase clave) y una o dos variantes. Si no la sabe, propón una a partir del titular y del tema, y dilo como supuesto en el informe.
3. Los datos confirmados por prensa o por la fuente oficial (fechas, horarios, lugares, participantes) y lo que sigue por confirmar.
4. Si el tema se repite cada año: las URL de las notas anteriores del mismo tema.
5. Opcional: búsquedas observadas (Search Console, Google Trends Chile, buscador interno, Google en Chile). Si la nota es importante y no las hay, ofrece antes `investigar-busquedas`.

No pidas contraseñas: si Chrome no tiene la sesión de WordPress, la persona inicia sesión y te avisa.

## Paso 1: obtener el texto y los metadatos

Con Claude en Chrome, que usa la sesión de la persona, sigue [como-leer-un-borrador.md](como-leer-un-borrador.md). Reúne:
- título SEO, meta descripción y frase clave de Yoast, slug, estado, categoría, etiquetas y extracto
- el H1 y la jerarquía real de encabezados, más los párrafos en negrita que hacen de subtítulo
- cada imagen con su texto alternativo, tamaño, tipo de carga y si es la destacada
- los enlaces internos y externos con texto, destino, pestaña y rel
- datos estructurados, robots y canonical
- el texto completo tal como se ve

Sin Claude en Chrome, pide lo que lista la sección "Sin Claude en Chrome: qué pedirle al periodista" de ese archivo y arma tú el bloque "metadatos de la nota" con lo que pegue. Lo que no se pudo ver va al informe como "no revisado", sin suponer.

Arma un contexto base con metadatos, frases clave, datos confirmados, notas anteriores, búsquedas observadas, fecha de hoy y texto completo. Las cuatro miradas y el juez trabajan sobre ese mismo contexto.

Si una herramienta recibe 403 al leer teleton.cl, no concluyas que Google no puede leer la nota: el sitio bloquea a los lectores automáticos que no son navegadores (ver el final de [como-leer-un-borrador.md](como-leer-un-borrador.md)).

## Paso 2: las cuatro miradas

Cada mirada relee la nota completa con una sola pregunta. Anota cada hallazgo con: problema, cita exacta (o qué falta y dónde lo buscaste), corrección lista para pegar, por qué importa en una frase, impacto, esfuerzo y quién lo resuelve (periodista o equipo web).
- Impacto alto: afecta que la nota aparezca o reciba clics en su búsqueda principal, o publica un dato falso. Medio: mejora visible pero no decisiva. Bajo: detalle.
- Esfuerzo bajo: cambiar un campo o una frase. Medio: agregar o reordenar secciones, enlaces o textos alternativos. Alto: requiere al equipo web o decidir la estrategia de URL.

### 1. On-page y palabras clave
- Título SEO: frase clave al comienzo, unos 60 caracteres o menos para que no se corte, distinto del de otras páginas del sitio (sobre todo la nota del año anterior), sin punto final, sin palabras que caducan ("hoy", "este sábado") y con el año si el tema se repite.
- Meta descripción: de 120 a 156 caracteres (el rango que pide Yoast y que usa `nota-seo`), con la frase clave y lo que decide el clic al comienzo (qué, cuándo, dónde, cómo), sin faltas. Google puede armar el fragmento con el texto de la página, así que el primer párrafo también cuenta.
- H1: uno solo, el titular. Puede ser más largo y periodístico que el título SEO.
- Frase clave de Yoast vacía o distinta de la búsqueda principal.
- La frase clave en título SEO, slug, meta, bajada o primer párrafo y al menos un H2, sin relleno.
- Variantes reales (con año, con ciudad, en pregunta) donde calcen natural. La forma sin tilde no se escribe en el título SEO ni en la meta: el texto mantiene "Teletón" y el slug ya va sin tilde (ver `investigar-busquedas`). Si la institución usa otro término, queda en el cuerpo y la variante buscada va en título SEO, meta o una pregunta, nunca si es peyorativa.
- Slug corto con la frase clave. En una nota publicada no se cambia sin redirección (equipo web).
- Etiquetas, categoría y extracto (en algunas plantillas el extracto se ve como bajada).

### 2. Intención de búsqueda y contenido faltante
- ¿Qué quiere resolver quien busca la frase clave y cada búsqueda observada (cuándo, dónde, horario, cómo llegar, si es gratis, entradas, cómo ver en vivo, quiénes participan, cómo ayudar)? ¿Qué no responde la nota?
- Lo esencial (fecha absoluta, lugar, qué es, dónde comprar o ver) en las dos primeras frases.
- Preguntas como subtítulos H2 reales, con la respuesta en la primera frase siguiente. Con varias ciudades o fechas, un subtítulo por cada una.
- Preguntas frecuentes o índice con anclas si la nota es larga.
- ¿Seguirá siendo útil durante y después del evento? Fecha de actualización visible y días relativos siempre con la fecha completa.
- ¿Aporta contenido propio o es casi vacía (dos líneas y un video)?

### 3. Técnica y estructura
- Secciones como H2 o H3 reales, no párrafos en negrita, sin saltos de nivel. Los bloques automáticos de la plantilla (relacionados, menú, pie) no cuentan.
- Enlaces internos hacia notas relacionadas y entre notas del mismo tema de años distintos, con texto que diga adónde llevan (nunca "aquí" ni "este enlace"). Los internos se abren en la misma pestaña. Los externos, en pestaña nueva con rel="noopener", sin "noreferrer", sin "nofollow" cuando el destino es un sitio propio o de un aliado, y revisados uno por uno (rotos, acortados o con parámetros). Si el enlace es parte de un acuerdo comercial (por ejemplo, a una marca auspiciadora), rel="sponsored" es lo que pide Google: no propongas quitarlo.
- Si la nota es nueva, propón que la enlacen dos o tres notas antiguas que ya reciben visitas y la página principal del tema: así Google la descubre antes. Es un cambio en otras notas, con el visto bueno de quien las edita.
- Imágenes: texto alternativo que describe la escena en cada imagen informativa (no el nombre del archivo ni palabras clave, sin datos personales no publicados), imagen destacada grande y horizontal, y la imagen principal sin carga diferida (equipo web).
- Datos estructurados: tipo de artículo en Yoast (NewsArticle para noticias). Si la nota trata de un evento con fecha y lugar y no hay tipo Event, es un hallazgo para el equipo web (ver `visibilidad-ia`). No prometas preguntas frecuentes enriquecidas en Google.
- Robots y canonical: en una nota publicada, index, follow y canonical hacia su propia URL. En un borrador, la dirección y el canonical de la vista previa son provisorios: no es un problema.
- Si el tema se repite cada año: ¿compite con la nota anterior (mismo título SEO o frase clave)? ¿Las notas anteriores avisan arriba y enlazan a la vigente? Di qué URL debería ganar cada búsqueda (detalle en `evento-recurrente`).
- Imagen para redes (og:image) y fechas de publicación y actualización coherentes.

### 4. Corrección y exactitud
- Días de la semana calculados, nunca de memoria: cada "martes 13 de octubre" debe calzar con el calendario de ese año (ver "Cómo correrla").
- El mismo año en título SEO, meta, H1, texto y datos estructurados. Horarios con formato parejo y "hora de Chile" cuando corresponde.
- Tildes (también en la meta y el título SEO), mayúsculas (días y meses con minúscula), espacios dobles, paréntesis o comillas sin cerrar, títulos con punto final.
- Inconsistencias entre el resumen y el detalle, y nombres escritos de dos formas.
- Datos "por confirmar" o marcadores olvidados (XX, [ ], TBD): se listan para prensa y nunca se completan con supuestos.
- Afirmaciones de salud que van más allá de la fuente. Tono de causa solidaria, no de espectáculo, sin quitar las palabras que la gente busca (entradas, en vivo, programa). Lenguaje institucional: "personas con discapacidad", "niñas, niños y jóvenes".

## Paso 3: el juez

Con todos los hallazgos juntos:
1. Verifica cada uno contra el texto: busca la cita literal. Si no aparece, o si lo que "falta" en realidad está, se descarta.
2. Descarta lo genérico ("mejora el SEO"), lo que no se puede aplicar a esta nota, lo que es normal en un borrador y toda corrección que invente datos.
3. Junta los repetidos.
4. Prioriza: impacto alto con esfuerzo bajo primero. Un dato falso o un día de la semana que no calza siempre va arriba.
5. Deja máximo 15 y di cuántos válidos quedaron fuera.
6. Escribe lo que está bien (3 a 6 cosas concretas) y las propuestas: título SEO, meta, H1, subtítulos H2 y H3 en orden y de 5 a 7 preguntas frecuentes con respuestas que usan solo datos confirmados ("Por confirmar" si falta).
7. Cuenta los caracteres del título y de la meta con una herramienta, no a ojo.

## Cómo correrla

### Sin Workflow (lo normal)
Haz las cuatro miradas una tras otra sobre el mismo contexto base, anotando los hallazgos en bruto sin mostrárselos aún al periodista, y después haz de juez. Calcula con un comando lo que se presta a error: el largo de un texto y el día de la semana de cada fecha. Por ejemplo, este comando de Python responde "martes" (fecha de ejemplo):

    python3 -c "import datetime as d; print(['lunes','martes','miércoles','jueves','viernes','sábado','domingo'][d.date(2027, 10, 12).weekday()])"

### Con subagentes
Si tu Claude Code puede lanzar subagentes, lanza cuatro en paralelo, uno por mirada, con el mismo contexto base y la lista de esa mirada. Pídeles los campos del paso 2 y que no abran el navegador ni editen nada. Después haz tú de juez. No lances más de cuatro: cada subagente gasta del límite de uso.

### Con Workflow (solo si el periodista lo pide o lo acepta)
Ofrécelo cuando la nota es importante: "¿Quieres una revisión profunda con varios agentes? Tarda unos minutos más y usa más del límite de uso". Si acepta:

    Workflow({
      scriptPath: "<carpeta de esta skill>/workflow-revision-4-lentes.js",
      args: {
        contenido: "<texto completo>",
        metadatos: "<bloque METADATOS DE LA NOTA, tal cual>",
        frases_clave: ["<frase principal>", "<variante>"],
        contexto_evento: "<datos confirmados y por confirmar>",
        notas_anteriores: ["<URL anterior y su título SEO>"],
        busquedas_observadas: ["<búsqueda>"],
        fecha_hoy: "AAAA-MM-DD",
        anio_evento: "AAAA"
      }
    })

La carpeta de esta skill es la carpeta base que aparece al cargarla. Pasa args como objeto, no como texto. Dentro, `metadatos` va mejor como el bloque "metadatos de la nota" tal cual. En `anio_evento` va el año del que hablan las fechas de la nota: no lo omitas si revisas una nota de otro año o una página sin año que se renueva cada temporada, porque sin él el script deduce el año del título, de la fecha de publicación o de `fecha_hoy`, y puede equivocarse. El script calcula sin IA los largos, dónde aparece cada frase clave, los días de la semana y si cada cita existe en el texto. Si el resultado trae `avisos` (título o meta fuera de rango, citas que no aparecen, rayas), corrígelos antes de entregar. El formato de entrega es el mismo.

## Qué entregar

Usa este formato, en lenguaje simple y sin jerga sin explicar. Si nombras un campo de Yoast, di dónde está.

```markdown
## Revisión SEO: [titular de la nota]

**En resumen:** [2 o 3 frases: cómo está la nota y qué es lo más urgente]
Frase clave revisada: [frase] [si la supusiste: "(supuesta, confírmala)"]

### Qué corregir, de lo más importante a lo menos

**1. [El problema en una línea]**
Impacto alto, esfuerzo bajo. Lo resuelve: periodista
Dice: "[cita exacta]" (o "Falta: [qué falta]")
Cámbialo por: "[corrección lista para pegar]"
Por qué: [una frase simple]

[... hasta 15. Si quedaron más: "Hay [N] detalles menores más, te los paso si quieres"]

### Lo que está bien
- [fortaleza concreta]

### Propuestas listas para pegar
- Título SEO ([N] caracteres): [texto]
- Meta descripción ([N] caracteres): [texto]
- Titular (H1, el título de la nota en WordPress): [texto]
- Subtítulos (en el editor, menú de formato: "Encabezado 2" para H2 y "Encabezado 3" para H3): H2 [texto], H3 [texto] (en orden)
- Preguntas frecuentes: de 5 a 7, cada una con su respuesta breve

### Datos por confirmar con prensa
- [dato]

### Lo que no se pudo revisar
- [por ejemplo: datos estructurados y carga de imágenes, porque solo hubo texto pegado]

¿Quieres que aplique estos cambios? Lo hago con la skill nota-seo, en el borrador o en una copia, sin publicar.
```

## Reglas de oro

- Solo lectura: no edites, no guardes, no publiques. No uses el botón "Vista previa" del editor (en un borrador, guarda el formulario) ni tomes el control de una nota que otra persona está editando.
- No inventes datos. Si falta uno, la corrección dice "por confirmar con prensa".
- Cada hallazgo lleva su cita exacta o la prueba de que algo falta. Sin eso, no entra.
- Máximo 15 hallazgos, de lo más importante a lo menos.
- No repitas en el chat ni en el informe datos de pacientes o familias que no estén publicados y autorizados, tampoco en textos alternativos.
- En teleton.cl los semáforos de Yoast no son la verdad: Yoast no lee los bloques ACF, así que "0 palabras" o "sin enlaces" no son problemas reales. Igual hay que llenar a mano la frase clave, el título SEO y la meta.
- En una nota publicada, lo que ve el público puede ser una copia guardada (caché). Si algo no calza, pide revisarla en una ventana de incógnito.
- Un 403 en una herramienta no prueba que Google no pueda leer la nota.
- Aplicar cambios es otra tarea: `nota-seo`, en borrador o copia, y publicar solo con el visto bueno de quien firma o edita.

## Errores frecuentes en notas de teleton.cl

- Secciones (cada ciudad, fecha o bloque) escritas como párrafo en negrita en vez de H2 o H3.
- Imágenes con texto alternativo vacío, incluida la destacada.
- Frase clave de Yoast vacía, sin etiquetas y extracto sin revisar.
- Cero enlaces internos, textos de enlace como "aquí" o "ingresar a este enlace", y enlaces externos sin revisar.
- Notas del mismo tema de años distintos sin enlaces entre sí, y la del año anterior compitiendo con un título SEO casi igual.
- Un día de la semana que no calza con la fecha.
- Meta descripción sin año, con faltas de tildes o con datos que caducan.
- Primer párrafo que no dice lo esencial.
- Imagen principal con carga diferida y nota de evento sin datos estructurados de evento.

## Archivos de apoyo

- [como-leer-un-borrador.md](como-leer-un-borrador.md): leer la nota con Claude en Chrome, fragmentos de JavaScript de solo lectura, formato "metadatos de la nota" y qué hacer ante un 403.
- [workflow-revision-4-lentes.js](workflow-revision-4-lentes.js): plantilla de Workflow con las cuatro miradas y el juez.
- En el repositorio del kit: `docs/claude-en-chrome.md` y `docs/privacidad-y-buenas-practicas.md`.

## Documentación oficial (revisada en diciembre de 2026)

- Títulos en Google: https://developers.google.com/search/docs/appearance/title-link?hl=es
- Meta descripciones: https://developers.google.com/search/docs/appearance/snippet?hl=es
- Enlaces y texto de los enlaces: https://developers.google.com/search/docs/crawling-indexing/links-crawlable?hl=es
- Imágenes y texto alternativo: https://developers.google.com/search/docs/appearance/google-images?hl=es
- Datos estructurados de eventos: https://developers.google.com/search/docs/appearance/structured-data/event?hl=es
- Preguntas frecuentes enriquecidas: Google dejó de mostrarlas el 7 de mayo de 2026 (registro de cambios de la documentación de Google): https://developers.google.com/search/updates
- Inspección de URL en Search Console: https://support.google.com/webmasters/answer/9012289?hl=es
