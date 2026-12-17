---
name: indexacion-y-medicion
description: "Resuelve 'mi nota no aparece en Google' y mide resultados con criterio. Lee los estados de Search Console (Inspección de URL, Probar URL publicada, 'Rastreada: actualmente sin indexar', 'Descubierta'), descarta causas con evidencia, pide indexación una sola vez y revisa sitemaps, Bing e IndexNow. Responde cuántas visitas tuvo una nota, de dónde llegaron, con qué búsquedas y si mandó lectores a otro sitio (GA4 y Search Console), arma UTM, mide un cambio con 28 días y grupo de control y explica cómo leer cifras (cookies, días de evento, Core Web Vitals). Trae secciones para el equipo web. Se pide con frases como 'mi nota no sale en Google', 'pide indexación', 'Search Console no funciona', 'cuántas visitas tuvo la nota', 'de dónde llegaron las visitas', 'arma los UTM', 'el sitemap da error', 'se perdió la verificación' o 'por qué no cuadran GA4 y Search Console'."
---

# Indexación y medición

Responde dos preguntas que llegan seguido: «¿por qué mi nota no aparece en Google?» y «¿cómo le fue a la nota?». Trabajas con Search Console, Google Analytics 4 (GA4), Bing Webmaster Tools e IndexNow. A la periodista le entregas un diagnóstico o una cifra con su fuente, en lenguaje simple. Lo marcado «Para el equipo web» es para quien administra el sitio: no se lo pidas a una periodista.

## Cuándo usarla

- Una nota publicada no aparece en Google, aparece la de otro año o apareció y luego desapareció.
- Preguntan cuántas visitas tuvo una nota, de dónde llegaron, con qué búsquedas o si mandó lectores a la boletería, a YouTube u otro sitio.
- Hay que etiquetar con UTM los enlaces de redes, correos o una campaña.
- Hay que saber si un cambio de título o de contenido funcionó, o preparar cifras para un informe.
- «Search Console no funciona», «no veo datos», «se perdió la verificación».
- Hay cifras que no cuadran: GA4 contra Search Console, el dato de hoy contra el de mañana, PageSpeed contra Core Web Vitals.

Deriva cuando corresponda:
- Optimizar o reescribir la nota: [nota-seo](../nota-seo/SKILL.md). Revisarla a fondo: [revisar-nota](../revisar-nota/SKILL.md).
- Cómo busca la gente el tema: [investigar-busquedas](../investigar-busquedas/SKILL.md).
- Google muestra la nota del año anterior en vez de la nueva: [evento-recurrente](../evento-recurrente/SKILL.md).
- Transmisiones y coberturas en vivo: [seo-en-vivo](../seo-en-vivo/SKILL.md).
- Cómo aparece la institución en ChatGPT, Gemini, Perplexity o las vistas de IA de Google: [visibilidad-ia](../visibilidad-ia/SKILL.md).

## Qué pedirle a la persona

1. La URL exacta publicada (copiada de la barra del navegador) y la fecha de publicación o del último cambio.
2. Qué pasa exactamente: qué búsqueda hizo, en qué dispositivo y qué aparece en lugar de la nota.
3. Si es para medir: la pregunta concreta, el rango de fechas y para quién es la respuesta (ella misma, una jefatura, un informe).
4. Si tiene acceso a Search Console y GA4 con su cuenta de trabajo, abiertos en Chrome. Si no tiene acceso, que lo pida a quien administra la cuenta (se suma su cuenta, sin compartir contraseñas). Si tiene acceso pero Claude en Chrome no está disponible, pídele capturas o que pegue la tabla.

Nunca pidas contraseñas ni códigos de verificación. Si no hay sesión iniciada, la persona inicia sesión por su cuenta.

## Cómo acceder a los datos

- Lee Search Console, GA4 y wp-admin con Claude en Chrome, en la ventana normal y con la sesión de la persona (no en incógnito). Antes de leer, confirma la cuenta de Google (avatar, arriba a la derecha) y la propiedad (selector, arriba a la izquierda). Técnicas en `docs/claude-en-chrome.md` del repositorio del kit. Si Claude en Chrome no está disponible, pide capturas o que la persona pegue el texto o el código fuente de la página.
- No diagnostiques el acceso de Google con curl, WebFetch ni validadores externos. El sitio responde con un desafío antibots (a veces un 403) a todo lo que no es un navegador real, y eso no dice nada de Googlebot, que pasa como bot verificado. Las fuentes válidas son la Inspección de URL de Search Console y la Prueba de resultados enriquecidos de Google.
- Trabajas en modo lectura. Solicitar indexación requiere el OK explícito de la persona que tiene acceso a Search Console, una URL a la vez (o que la URL esté en la cola de indexación aprobada, descrita en la tarea programada de [para-el-equipo-web.md](para-el-equipo-web.md)). Crear vínculos o cambiar filtros, eventos clave o usuarios en GA4 o Search Console requiere el OK explícito de quien administra la cuenta, una acción a la vez.

## Ruta A: «mi nota no aparece en Google»

Guía para la periodista, con la tabla de causas: [mi-nota-no-aparece.md](mi-nota-no-aparece.md). Tus pasos:

1. **Comprueba si de verdad no está.** Pega la URL en la barra superior de Search Console (inspección de URLs). La búsqueda `site:` sirve como pista, no como prueba. Si la nota tiene menos de un día, lo normal es que aún no esté: dilo y fija una fecha para volver a mirar.
2. **Lee el estado tal como aparece** y tradúcelo con la tabla de abajo.
3. **Mira lo que ve Google:** «Probar URL publicada» y luego «Ver página probada». Revisa que el título, el texto y la fecha estén en el HTML y en la captura, y qué recursos no cargaron.
4. **Descarta causas con evidencia,** de la más simple a la más difícil: noindex en Yoast, canonical hacia otra URL, el mismo texto o PDF en otra URL, redirección, error de acceso, contenido delgado, PDF pesado, nota sin enlaces internos. Cada causa descartada lleva su evidencia (qué informe y qué dato).
5. **Propón de 1 a 3 acciones,** en este orden: corregir la causa real, sumar enlaces internos desde notas con visitas y desde la portada o la página del tema, y recién entonces solicitar indexación una sola vez (la cuota diaria es chica). Si el sitio no avisa solo a Bing por IndexNow, el equipo web puede hacerlo. El sitemap de Yoast incluye la nota sin que nadie haga nada.
6. **Escala al equipo web** si ves bloqueo por robots.txt, 403 o 5xx dentro de Search Console, un noindex o una canonical que no se cambian desde Yoast, problemas de sitemap o una verificación perdida. Lo que se le pide está en [para-el-equipo-web.md](para-el-equipo-web.md).

| Estado en Search Console | Qué significa | Qué hacer |
|---|---|---|
| «La URL está en Google» | Está indexada. Si no aparece al buscar, es relevancia u otra página del sitio que se queda con esa búsqueda | Título e intención con nota-seo, búsquedas con investigar-busquedas |
| «Google no reconoce esta URL» | Google no la ha visto antes: todavía no sabe que existe (por ejemplo, aún no lee el sitemap actualizado ni hay enlaces hacia ella) | Enlaces internos y una solicitud de indexación |
| «Descubierta: actualmente sin indexar» | Google sabe que existe, pero no la ha rastreado | Enlaces internos. Si es un PDF pesado, comprimirlo y publicar lo clave en HTML |
| «Rastreada: actualmente sin indexar» | Google la leyó y decidió no indexarla por ahora. Es un juicio sobre el valor de la página, no un error técnico. En una nota de uno o dos días es normal | Esperar una semana. Si sigue, texto propio y enlaces. No repetir la solicitud |
| «La URL se ha marcado como "noindex"» | La página pide no ser indexada | Pestaña Avanzado de Yoast. Si no está ahí, equipo web |
| «Página alternativa con etiqueta canónica adecuada» o «Duplicada: ...» | Google eligió otra URL como la principal | Ver «Seleccionada por Google como canónica». Si es otra copia del mismo texto o PDF, dejar una sola |
| «Página con redirección», «No se ha encontrado (404)» o «Soft 404» | La URL lleva a otra, no existe o parece vacía | Inspeccionar la URL final, revisar si cambió el slug o si la página tiene contenido |
| Bloqueo por robots.txt, acceso no permitido (403) o error del servidor (5xx) | Google no puede entrar | Equipo web, con la captura de la inspección |

Si el problema es de un sitio completo o la causa no aparece, ofrece la revisión profunda descrita en [mi-nota-no-aparece.md](mi-nota-no-aparece.md). Solo si la persona acepta: un subagente por cada línea de investigación y luego verificadores escépticos. Sin varios agentes, haz las mismas líneas una tras otra.

## Ruta B: medir una nota

Rutas de menú, UTM y detalle: [ga4-y-search-console.md](ga4-y-search-console.md). Parámetros de URL para abrir tablas filtradas: [trucos-de-url.md](../investigar-busquedas/trucos-de-url.md).

| Pregunta | Fuente | Dónde |
|---|---|---|
| ¿Cuántas visitas tuvo? | GA4 | Informes > Interacción > Página de destino (sesiones que empezaron en la nota) o Páginas y pantallas (vistas), filtrando la ruta de la nota |
| ¿De dónde llegaron? | GA4 | Página de destino con la dimensión secundaria «Fuente / medio de la sesión» o el grupo de canales |
| ¿Con qué búsquedas? | Search Console | Rendimiento > Resultados de búsqueda, filtro de página con la URL exacta, pestaña Consultas |
| ¿Mandó gente a otro sitio? | GA4 | Evento de clic saliente (medición mejorada «Clics de salida» o un evento propio), por URL de destino |
| ¿Cuánto trajo cada publicación o campaña? | GA4 | Adquisición de tráfico por «Campaña de la sesión» y «Fuente / medio de la sesión». Necesita UTM |
| ¿Funcionó el cambio? | Search Console | La página 28 días antes contra 28 días después, frente a un grupo de control |

Reglas al medir:
- Para clics desde Google manda Search Console: los cuenta aunque la persona rechace cookies. GA4 mide lo que pasa dentro del sitio.
- Medir un cambio: anota la fecha, compara la página 28 días antes y después (mira a los 14 y a los 28 días) y compárala con un grupo de páginas parecidas que no cambiaste, porque las actualizaciones de Google mueven todo el sitio a la vez. No reviertas por una semana mala (no probado en Teletón).
- Para comparar un evento entre años, usa ventanas alineadas a los días del evento, no el mismo rango del calendario.
- Si una medición no existía en esas fechas (clics salientes, una dimensión personalizada), no se reconstruye hacia atrás: dilo y propón activarla.

### Qué se puede afirmar en un informe

Se puede afirmar:
- Lo que verificaste en producción: la página publicada, el dato visible, la nota indexada según la Inspección de URL.
- Cifras con su fuente, su rango de fechas y su advertencia de lectura.
- Comparaciones con ventanas alineadas y dentro de una misma fuente.

No se puede afirmar:
- Una causa como probada cuando es probable. Escribe «probable» y por qué.
- Que algo está indexado sin haberlo visto en la Inspección de URL.
- Sumas o comparaciones entre fuentes que no miden lo mismo: clics de Search Console, sesiones de GA4, vistas de YouTube Studio, registros del servidor.
- Una cifra de hoy o de ayer como definitiva.

Guarda evidencia: captura la página de resultados de Google en los momentos clave (recortada a la búsqueda y los primeros resultados), porque cambia en horas.

## Ruta C: «Search Console no funciona»

Revisa en este orden:
1. **La cuenta.** Chrome puede estar con una cuenta personal sin acceso. Mira el avatar y cambia a la cuenta de trabajo.
2. **La propiedad.** Una propiedad de dominio (por ejemplo `teleton.cl`) cubre todos los subdominios y protocolos. Una de prefijo de URL (por ejemplo `https://www.teleton.cl/`) cubre solo lo que empieza exactamente así. Un subsitio puede no estar en la propiedad abierta.
3. **El permiso.** En Ajustes > Usuarios y permisos se ve quién es propietario. Un propietario suma a la persona con su propia cuenta: nadie comparte contraseñas.
4. **La verificación.** Si la propiedad perdió la verificación, escala al equipo web (sección «Para el equipo web» de [ga4-y-search-console.md](ga4-y-search-console.md)). Nunca pulses «Quitar propiedad».
5. **El vínculo con GA4.** Si en GA4 no aparecen los informes de Search Console, falta el vínculo (Administrar > Vinculaciones con otros productos > Vinculaciones con Search Console) o falta publicar la colección de Search Console en la Biblioteca. El vínculo que existía con la versión anterior de Analytics no pasó solo a GA4. Los vínculos que otros productos de Google piden desde su lado (por ejemplo, una app) se aprueban en Search Console, en Ajustes > Asociaciones.
6. **La ventana de datos.** Search Console guarda 16 meses. Lo más antiguo ya no está: por eso se exportan cada año los datos de la campaña.

## Ruta D: leer cifras sin equivocarse

- **Con banner de cookies, GA4 es un piso.** Cuenta a quienes aceptaron la medición, salvo que el informe marque datos estimados (modelados). Escribe «al menos» y no lo compares con Search Console o con el servidor como si midieran lo mismo.
- **Hoy y ayer son provisorios.** GA4 tarda de 24 a 48 horas en procesar y los datos cambian después. En días de evento, la cifra del momento puede salir muy por encima de la procesada (se vio en Teletón y Google no documenta la causa). Reporta la cifra procesada y di si incluye estimación.
- **«Usuarios» son navegadores o dispositivos, no personas.**
- **Los clics de Search Console y las sesiones orgánicas de GA4 no tienen por qué coincidir.**
- **Revisa anomalías antes de reportar:** una página con muchísimas vistas de muy pocos usuarios, un salto del canal «Sin asignar», eventos de «latido» (cada tantos segundos de video) que inflan el total de eventos y no los usuarios.
- **Core Web Vitals no es el puntaje de Lighthouse.** Un 100 en la categoría SEO de PageSpeed Insights no dice que la página sea rápida. Mira la sección de datos de usuarios reales, sobre todo en celular, o el informe Core Web Vitals de Search Console.
- **Una sola pasada de PageSpeed varía mucho.** Haz tres por página antes de comparar un antes y un después, y lee el panel correcto (celular o computador).
- **Un 403 de una herramienta externa no significa que Google esté bloqueado.** Lo que recibe Googlebot se ve en «Probar URL publicada» y en Ajustes > Estadísticas de rastreo.

## Qué entregar

Ruta A, para la periodista:

```text
Diagnóstico de [URL]
Estado en Search Console: «[texto exacto]» (revisado el [FECHA])
Qué significa: [una frase]
Qué ve Google: [título, texto y fecha visibles o no en la página probada, recursos que no cargaron]
Causas descartadas: [cada una con su evidencia: informe y dato]
Causa probable: [una sola] ([probada con ...] o [probable, porque ...])
Qué hacer ahora: [de 1 a 3 acciones, cada una con quién la hace: tú, quien edita o el equipo web]
Qué no hacer: [solo lo pertinente]
Volver a mirar: [FECHA COMPLETA] y qué mirar ese día
```

Ruta B:

```text
[Pregunta]
Respuesta corta: [una o dos frases, con «al menos» si GA4 tiene banner de cookies]
| Dato | Valor | Fuente | Fechas | Cómo leerlo |
Advertencias: [piso por cookies, datos provisorios, métricas que no se suman]
Cómo repetirlo: [ruta de menú y filtros, sin IDs de cuenta ni de propiedad]
```

Para un informe: tres secciones, «Lo que se puede afirmar», «Lo que todavía no se puede afirmar» y «Fuentes y fechas». Rutas C y D: lista corta de lo revisado, lo encontrado y el siguiente paso, con quién lo hace.

## Reglas de oro

- Trabaja sobre un borrador o una copia. No publiques, programes ni cambies una nota publicada (tampoco su noindex, su canonical ni su URL) sin el OK explícito de quien la firma o edita.
- No afirmes datos que no estén confirmados por prensa o por la fuente oficial. Si falta un dato, se omite o se marca pendiente.
- Verifica el resultado como lo ve el público: ventana privada, sin sesión.
- No pegues datos de pacientes o familias que no estén publicados y autorizados. No copies a otras herramientas datos de GA4 que puedan identificar a alguien (por ejemplo, términos de la búsqueda interna con nombres o correos).
- Solicitar indexación: una sola vez por cada cambio real en la nota (la publicación o una actualización importante), nunca varias veces por el mismo cambio.
- Un contenido, una URL: nunca el mismo texto o PDF en dos direcciones.
- No cambies la URL de una nota publicada para «reiniciarla», ni la borres para volver a publicarla.
- No propongas bajar la protección antibots para «arreglar» la indexación.
- Cada cifra va con su fuente, su rango de fechas y su advertencia de lectura. Separa causas probadas de probables.

## Errores frecuentes

- Pedir indexación varias veces el mismo día por la misma nota.
- Concluir «Google nos bloquea» por un 403 de un validador o de curl.
- Leer «Rastreada: actualmente sin indexar» como un error técnico.
- Mirar Search Console con la cuenta o la propiedad equivocada y concluir que «no hay datos».
- Reportar la cifra de hoy de GA4 como definitiva, o sumar clics de Search Console con sesiones de GA4.
- Comparar el mismo rango del calendario entre dos años cuando el evento cayó en fechas distintas.
- Poner UTM en enlaces de una página del sitio a otra: desordenan la fuente de la visita.
- Tomar un 100 en la categoría SEO de PageSpeed como prueba de que la página es rápida.

## Archivos de apoyo

- [mi-nota-no-aparece.md](mi-nota-no-aparece.md): guía paso a paso para la periodista, con estados, causas y evidencia, lo que no hay que hacer, cuándo escalar y la revisión profunda opcional. Léela en la Ruta A.
- [ga4-y-search-console.md](ga4-y-search-console.md): preguntas típicas de medición con rutas de menú, GA4 limpio, UTM y la sección para el equipo web (eventos, gtag, contenedores, verificación de Search Console). Léela en las Rutas B y C.
- [para-el-equipo-web.md](para-el-equipo-web.md): higiene técnica que se le pide al proveedor web (sitemaps, copias de prueba, canonical, migraciones, protección antibots, IndexNow) y la tarea programada opcional de indexación.
- [trucos-de-url.md](../investigar-busquedas/trucos-de-url.md), en la skill investigar-busquedas: parámetros de URL de Search Console y GA4.
- En el repositorio del kit: `docs/claude-en-chrome.md`, `docs/privacidad-y-buenas-practicas.md` y la herramienta de IndexNow en `herramientas/indexnow/`.
