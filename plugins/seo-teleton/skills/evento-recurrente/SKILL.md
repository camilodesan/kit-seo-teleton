---
name: evento-recurrente
description: "Estrategia SEO para lo que Teletón publica cada año: Gira Teletón, entradas para el Teatro Teletón y el cierre, programa, la Teletón misma y campañas. Decide si usar una página sin año o una nota por año, qué hacer con las notas de años anteriores (aviso, enlaces, redirección 301), cuándo publicar y pedir indexación, cómo titular con año y ciudades, cómo evitar que dos notas compitan y qué actualizar después del evento. Trae un calendario de campaña y plantillas para la nota de entradas y la de la Gira. Úsala cuando pidan «prepara la nota de la Gira», «nota de entradas Teletón», «qué hago con la nota del año pasado», «Google sigue mostrando la nota vieja», «cuándo publico la nota», «calendario SEO de la campaña» o «URL con año o sin año»."
---

# Evento recurrente: lo que Teletón publica cada año

Lo que se repite cada año (Gira Teletón, entradas para el Teatro Teletón y el cierre, programa, la Teletón misma, campañas) es donde el sitio pierde más tráfico:

- **Google sigue mostrando la nota del año anterior,** que ya acumuló autoridad. En una edición de la Gira, la nota del año anterior recibió casi tantas visitas como la nueva: las visitas se repartieron entre las dos.
- **La IA confunde años.** Una nota antigua sin año en el título ni en el slug apareció en los resúmenes de IA de Google como si fuera la Gira del año en curso.
- **Si el sitio publica tarde, otros ganan el clic.** La búsqueda «[evento] [año]» la ocupan los medios, la ticketera y eventos homónimos de otros países.

Esta skill decide la URL, el momento de publicar, el título y qué hacer con las ediciones anteriores, y entrega un plan con calendario y plantillas.

## Cuándo usarla

- Al preparar una temporada: Gira, entradas, programa, la Teletón del año o una campaña que se repite.
- Cuando Google o una IA muestran la nota de un año anterior como si fuera la vigente.
- Para decidir si la URL lleva año, cuándo publicar o qué hacer con las notas viejas.
- Para escribir la nota de entradas o la de la Gira con las plantillas.

Para lo demás usa la skill que corresponde: `nota-seo` (optimizar el texto y entregar la ficha para WordPress), `revisar-nota` (revisar un borrador o una nota publicada), `investigar-busquedas` (la demanda a fondo), `seo-en-vivo` (la transmisión y la nota de cierre), `visibilidad-ia` (respuestas de IA) e `indexacion-y-medicion` (una nota que no aparece, medición).

## Qué pedirle al periodista

1. El evento y el año, y las fechas que ya se sepan: anuncio, canje de entradas, evento.
2. Las URL de las ediciones anteriores en teleton.cl, si las conoce. Si no, búscalas tú (paso 1).
3. Los hechos confirmados por prensa o por la fuente oficial (producción, la página del evento en la ticketera): fechas, ciudades, recintos, horarios, artistas, transmisión, cupos. Lo demás queda «por confirmar».
4. Quién da el OK para publicar y para tocar notas ya publicadas.
5. Si tiene acceso a Search Console.

Para leer teleton.cl, wp-admin o Search Console usa Claude en Chrome con la sesión de la persona (técnicas en `docs/claude-en-chrome.md`, en el repositorio del kit). El sitio responde con un desafío antibots a los lectores automáticos: un 403 en otra herramienta no significa que Google no lo vea. Si Claude en Chrome no está disponible, pide que pegue el texto o el HTML.

## Pasos

### 1. Mira qué existe y qué gana hoy

- Lista todas las notas del mismo evento en teleton.cl, también las muy antiguas: URL, año, título, y si el título y el slug dicen el año.
- Busca en Google Chile la búsqueda principal con y sin año («gira teleton», «gira teleton [AÑO]», «entradas teleton [AÑO]») y anota quién sale arriba: qué nota de teleton.cl, qué medios, la ticketera, homónimos de otros países.
- En Search Console, con los últimos 16 meses, filtra la búsqueda y desglosa por página y por fecha: qué URL se llevó las impresiones el año pasado y cuándo fue el pico.
- Anota qué funcionó el año pasado (título, meta, H1, secciones, preguntas frecuentes, slug) para copiarlo y mejorarlo.
- El estudio completo (Google Trends, preguntas, variantes, volumen) está en `investigar-busquedas`.

### 2. Decide la URL

| | Página central sin año | Nota nueva por año |
|---|---|---|
| Ejemplo | `/gira-teleton/` | `/gira-teleton-[AÑO]-fechas-ciudades-artistas/` |
| Cómo funciona | La misma página se renueva cada temporada | Cada edición tiene su nota, y las anteriores avisan y enlazan a la vigente |
| A favor | Acumula autoridad año a año | Calza con el flujo de noticias y deja cada edición archivada |
| En contra | Hay que renovarla completa y a tiempo, y suele requerir al equipo web | Cada año parte de cero y compite con la del año anterior |
| Conviene si | La búsqueda principal no lleva año y alguien se compromete a renovarla | Ya hay una serie anual con slug estable (como la de entradas) o el contenido cambia mucho |

Google recomienda una URL recurrente, sin año, para las páginas de temporada, enlazada desde la portada y creada con tiempo ([Best practices for Black Friday and Cyber Monday pages](https://developers.google.com/search/blog/2020/10/best-practices-black-friday)).

Reglas para los dos caminos:

- Elige un camino por evento y mantenlo varios años: cambiar cada año reparte la autoridad entre URL distintas.
- Página sin año: el año va en el título SEO y en el H1 de la temporada vigente, con fecha de actualización visible. Nota por año: el año va en el título SEO, el H1 y el slug, con el patrón de slug de la edición más reciente (si la URL nueva responde 404 en el navegador, está libre).
- Para la Teletón misma, la URL que se repite es la portada o una página permanente de la campaña. No estrenes una URL nueva días antes del evento: no alcanza a indexarse y compite con la que ya posiciona.
- No cambies el slug de una nota publicada.
- Pon un aviso destacado como primer párrafo del cuerpo de cada nota de años anteriores, también de las muy antiguas que todavía reciben impresiones (la bajada es texto plano y no admite enlaces):

```html
<p><strong>Esta nota es de la [EVENTO] [AÑO DE ESTA NOTA].</strong> La información de la [EVENTO] [AÑO] está en <a href="[URL VIGENTE]">[EVENTO] [AÑO]: [lo que trae la nota]</a>.</p>
```

- Enlaza entre sí las ediciones: las viejas con el aviso hacia la vigente y, cuando le sirva al lector (como en la Gira), la vigente con una sección de ediciones anteriores.
- Redirige con 301 una nota vieja solo cuando ya no aporte: no recibe búsquedas de su propio año, la vigente cubre su contenido y sigue compitiendo pese al aviso. Siempre hacia una página equivalente: si se manda a la portada, Google puede tratarla como página vacía o «soft 404» ([guía de Google sobre migraciones](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)).
- Las redirecciones las hace el equipo web. Cuando una nota vieja se redirige, la redirección es permanente (301 o 308), nunca temporal (302 o 307): con una temporal, Google sigue mostrando la dirección original y no la de destino ([Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects)). La portada y la página del evento, mejor sin redirecciones temporales: si el equipo web necesita una, que quede por escrito el motivo, desde cuándo, hasta cuándo y quién la quita.

### 3. Fija cuándo publicar

- Nota por año: borrador listo con su URL definitiva antes del anuncio y publicación en el momento del anuncio oficial, no después. Si la nota del sitio es la primera fuente, puede quedarse con la búsqueda «[evento] [año]». Si llega tarde, la ocupan los medios.
- Página sin año: ya existe, así que se renueva en el momento del anuncio, o antes con lo que ya sea público. El año nuevo entra en su título SEO, su meta y su H1 solo cuando el contenido ya esté renovado (paso 5).
- Nota de entradas: publicada e indexada días antes del canje, nunca ese mismo día. Si no está indexada cuando sube la búsqueda, los medios se quedan con los clics y cae el CTR del sitio (el porcentaje de personas que hacen clic al ver el resultado).
- Pide la indexación en Search Console el mismo día (Inspección de URL, Solicitar indexación), una vez por URL: repetirla no acelera nada y hay un límite diario ([Ask Google to recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)). Para Bing, IndexNow. Detalle en `indexacion-y-medicion`.
- Portada (la Teletón misma): cambia el título SEO y la meta una o dos semanas antes del evento, porque Google puede tardar de días a semanas en volver a leerla.
- No publiques una página vacía «para que se indexe antes». Publica cuando lo esencial esté confirmado y marca el resto «por confirmar».

### 4. Titula como busca la gente

- Gira: «Gira Teletón [AÑO]: fechas, ciudades y artistas», la fórmula con que busca la gente y titulan los medios.
- Entradas: «Entradas Teletón [AÑO] gratis: cuándo y cómo conseguirlas» (sin «gratis» si no lo son).
- La Teletón en vivo: «Teletón [AÑO] en vivo: horarios, dónde verla y cómo donar».
- Frase clave al inicio del título SEO, de 60 caracteres o menos. Medidas y checklist de Yoast en `nota-seo`.
- Sin tilde: casi todos escriben «gira teleton» o «entradas teleton». El texto mantiene la grafía oficial «Teletón» y el slug ya va sin tilde. Si se usa la forma sin tilde en el texto, que sea una o dos veces y de forma natural. Revisa las dos formas por separado en Search Console, porque pueden comportarse distinto.
- Cada ciudad de la Gira con su propio H2 o H3 con fecha, hora y lugar («[CIUDAD]: [DÍA] [FECHA], [HORA] (hora de Chile)»), nunca en un párrafo en negrita. Igual cada bloque del teatro y la ticketera, que tienen búsquedas propias («teatro teletón», «bloque infantil teletón», «[ticketera] teletón»).
- Nada que caduque en el título, la meta ni la primera frase: ni «hoy», «mañana», «este sábado» ni «últimas entradas». Fechas completas: Google puede mostrar por días el título que leyó antes.
- Tono: la Teletón es una causa, no un espectáculo. Evita «show», «función», «gala», «concierto» y «no te lo pierdas». Usa «programa», «transmisión», «bloque», «jornada» y «cierre».

### 5. Renueva de verdad y deja a la vista lo que caduca

- No cambies solo el año. Actualiza fechas, lugares, artistas, fotos y enlaces cuando exista la información nueva, y recién ahí cambia el título, el H1 y la fecha de actualización. Un año nuevo sobre contenido viejo es una promesa falsa para el lector y para Google. Agenda esa revisión al comienzo de cada temporada.
- Datos que cambian (horarios, entradas disponibles, artistas, recintos): «Actualizado el [FECHA] a las [HORA] (hora de Chile)» visible arriba, con una persona a cargo y una frecuencia de revisión. Si un dato no se pudo actualizar, dilo.
- «Hora de Chile» junto a cada horario: hay resúmenes de IA que presentaron horarios de otro país como si fueran de Chile (no probado en Teletón). Si el lugar tiene otro huso horario, como Rapa Nui, o Aysén y Magallanes en invierno, escribe las dos horas.
- Nunca completes una hora, un recinto, un artista, un canal o un cupo que falta. Escribe «por confirmar» o «aún no publicado» y actualízalo cuando sea oficial: un dato falso indexado puede quedar días en Google y en las respuestas de IA. Los datos de terceros (canal de transmisión, ticketera) se verifican en su fuente oficial.
- Autor y fechas de publicación y de actualización visibles ([guía de Google sobre fechas](https://developers.google.com/search/docs/appearance/publication-dates)).
- Si el programa o una fecha cambia, corrige la misma página y su fecha de actualización. Una segunda nota «actualizada» compite con la primera, y las IA siguen citando la versión vieja.
- Si una parada se suspende o cambia de fecha, dilo arriba y en el subtítulo de esa ciudad. No borres la sección.
- Después de cada cambio, revisa la página en una ventana privada, sin sesión. Si el público sigue viendo la versión anterior, avisa al equipo web.

### 6. Una búsqueda, una página

- Arma el mapa de búsquedas: cada búsqueda importante tiene una sola URL que debe ganarla.
- Dos páginas propias con la misma frase clave en el título compiten entre sí (canibalización) y Google termina alternándolas o eligiendo la menos indicada. Pasa con las notas anuales del mismo evento, con la nota de una parada que copia el título de la nota de la Gira y con páginas que repiten la frase de la portada.
- Quita la frase clave del título de la que no debe ganar y enlázala hacia la elegida. Yoast avisa cuando una frase clave ya se usó en otra nota.
- Si en unas tres semanas la elegida sigue sin impresiones para esa búsqueda, evalúa con el equipo web unirlas con una 301 (no probado en Teletón).

### 7. Recintos físicos: ficha de Google y cómo llegar

- En un recinto que atiende público, como el Teatro Teletón, la ficha de Google (Perfil de Empresa en Google) suele pesar más que la web en las búsquedas locales y «cerca de mí» (no probado en Teletón). Revisa con quien la administra que enlace al sitio oficial y no a una red social, y que tenga teléfono, fotos reales y el mismo horario que el sitio. Nombre, dirección y teléfono se escriben igual en la ficha, en el sitio y en los datos estructurados. Conviene replicarla en Bing Places y Apple Business Connect. Editar la ficha es un cambio público: nunca sin quien la administra.
- En cada nota de un evento presencial: dirección enlazada a Google Maps, estación de Metro o hito cercano con los minutos a pie verificados en Maps, estacionamiento si lo hay y accesos.
- Accesibilidad con detalle (acceso en silla de ruedas, ascensor, baño accesible, estacionamiento reservado, intérprete de lengua de señas), solo con lo que confirmó el recinto o producción. Lo demás, «por confirmar». En una institución que trabaja con personas con discapacidad, un dato de accesibilidad equivocado es un error grave.

### 8. Datos estructurados de eventos (para el equipo web)

No probado en Teletón. El periodista no los carga desde el editor: si el equipo web los implementa, que siga la [guía de Google para eventos](https://developers.google.com/search/docs/appearance/structured-data/event):

- Solo en páginas centradas en un evento presencial: Google pide una URL propia por evento y no admite experiencias solo virtuales. La nota de la Gira con muchas ciudades no es la página para marcar varios eventos (sí lo sería una página por parada o la del cierre). Una transmisión no se marca como evento ([pautas generales de datos estructurados](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)).
- Cada evento con nombre, fecha de inicio con hora y desfase horario, y lugar con dirección. En horario de verano rige `-03:00` en todo Chile continental (`[AAAA-MM-DD]T[HH:MM]:00-03:00`). En invierno el desfase no es igual en todas las regiones, por ejemplo Aysén y Magallanes siguen en `-03:00`: revisa el que rige en la fecha y la región del evento. Si la hora no está confirmada, solo la fecha. Nada de eventos «paraguas» con fechas supuestas ni de marcado sobre lo que no se ve en la página.
- Si un evento se cancela o se reprograma, se cambia su estado (`eventStatus`) en vez de borrarlo.
- Valida antes y después de publicar con la [Prueba de resultados enriquecidos](https://search.google.com/test/rich-results) (acepta el código pegado si la herramienta no puede leer el sitio) y con [validator.schema.org](https://validator.schema.org/). Luego revisa los informes de resultados enriquecidos de Search Console y usa «Validar corrección» cuando arregles algo.
- No agregues tipos que no corresponden: Search Console puede marcar como carrusel no válido una lista `ItemList` puesta solo para ordenar contenidos.

### 9. Después del evento

- Actualiza la nota con el resultado (qué pasó, fotos, cifra final oficial si corresponde) y pide de nuevo la indexación, una vez. Google pudo leerla días antes y no volver: en la Inspección de URL, la fecha del último rastreo dice qué versión tiene.
- Página de cierre o agradecimiento: título, meta, og:title y og:description con el resultado, e imagen propia para compartir (og:image con URL absoluta, con dominio) para que WhatsApp y las redes muestren bien la vista previa. Se publica a mano cuando termina el programa, no programada por hora. Detalle en `seo-en-vivo`.
- Pasa a tiempo pasado la bajada, la meta y el primer párrafo de las notas de servicio, y deja arriba un aviso de que la edición terminó. Cuando exista la nota de la edición siguiente, cambia ese aviso por uno con enlace a ella (paso 2).
- Mide y anota las lecciones para el año siguiente ([calendario](calendario-de-campana.md)).

### 10. Pauta: complemento, nunca reemplazo

- Los anuncios, pagados o de Google Ad Grants, dejan de traer visitas cuando termina la campaña. El SEO es el canal principal y la pauta suma sobre una página ya publicada e indexada, con la página vigente como URL final.
- Antes de pautar entradas, revisa la política de Google Ads de [venta de entradas para eventos](https://support.google.com/adspolicy/answer/7577050?hl=es-419): exige confirmar elegibilidad, y un anuncio que no la cumpla puede ser rechazado.
- Google Ad Grants (anuncios gratuitos para organizaciones sin fines de lucro) solo publica anuncios de texto en la Búsqueda de Google y exige, entre otras reglas, un CTR mensual de al menos 5 %, nada de palabras clave de una sola palabra salvo la marca y las excepciones, al menos dos grupos de anuncios por campaña, dos vínculos a sitio y seguimiento de conversiones ([guía de cumplimiento de Ad Grants](https://support.google.com/nonprofits/answer/9314402)). En el informe de términos de búsqueda, revisa que la marca en concordancia amplia no se lleve el presupuesto con búsquedas ajenas (por ejemplo, de empleo): esas se excluyen como palabras clave negativas.
- Todo esto se coordina con quien administra la cuenta.

## Qué entregar

Un plan en lenguaje simple, en el chat (en un archivo .md solo si lo piden), con este formato:

```markdown
## Plan SEO: [EVENTO] [AÑO]

**1. URL:** [página sin año | nota por año] en [URL]. Por qué, en dos frases.

**2. Mapa de búsquedas**
| Búsqueda | URL que debe ganarla | Qué hacer con las demás |
|---|---|---|

**3. Ficha:** slug, título SEO (N caracteres), H1, meta (N caracteres), frase clave.

**4. Fechas:** borrador listo, publicación (día y hora), pedido de indexación, avisos en notas viejas.

**5. Ediciones anteriores**
| URL | Año | Qué hacer (aviso, enlace, 301 o nada) | Quién da el OK |
|---|---|---|---|
Debajo, el aviso en HTML listo para pegar.

**6. Por confirmar**
| Dato | Quién lo confirma | Para cuándo |
|---|---|---|

**7. Para el equipo web** (si aplica): redirecciones 301, datos estructurados, ficha de Google, enlaces desde la portada.

**8. Calendario** con fechas reales.
```

Si además piden la nota, usa la plantilla que corresponda y entrega la ficha para WordPress como la define `nota-seo`.

## Reglas de oro

- Trabaja sobre un borrador o una copia. No publiques, programes ni cambies una nota publicada sin el OK explícito de quien la firma o edita. Poner el aviso en una nota vieja también es cambiar una nota publicada.
- No afirmes datos que no estén confirmados por prensa o por la fuente oficial. Si falta uno, se omite o se marca «por confirmar».
- Verifica el resultado como lo ve el público: ventana privada, sin sesión.
- No pegues datos de pacientes o familias que no estén publicados y autorizados.
- Una búsqueda, una página. Una URL estable por evento. Cuando una nota vieja se redirige, la redirección es permanente (301 o 308). La portada y la página del evento, mejor sin redirecciones temporales: si el equipo web necesita una, que quede por escrito el motivo, desde cuándo, hasta cuándo y quién la quita.
- Una solicitud de indexación por URL y por cambio importante, nunca varias seguidas.
- Nada de texto escondido, erratas a propósito ni listas de palabras para captar búsquedas.

## Errores frecuentes

- Publicar la nota nueva días después del anuncio, con otra URL y sin aviso en la vieja: la del año anterior sigue ganando.
- Una nota de un año concreto con título y slug sin año: una IA la presenta como la vigente. La página sin año sí lleva el año en el título y el H1, con fecha de actualización visible (paso 2).
- Cambiar solo el año del título sobre contenido viejo.
- Ciudades o bloques en párrafos en negrita en vez de H2 o H3.
- «Este sábado», «mañana» o «últimas entradas» en el título o la meta.
- Horarios sin «hora de Chile», o la hora de citación confundida con la hora de cada artista.
- Rellenar con una hora, un artista o un canal supuestos.
- Redirigir una nota vieja a la portada o con una redirección temporal.
- Notas de distintos años del mismo evento sin enlaces entre sí.
- Enlaces con el texto «aquí»: el texto del enlace dice adónde lleva.
- Marcar como evento una transmisión o una página con muchas fechas.

## Archivos de apoyo

- [calendario-de-campana.md](calendario-de-campana.md): qué hacer desde semanas antes hasta días después.
- [plantilla-nota-entradas.md](plantilla-nota-entradas.md): nota de servicio de entradas con marcadores y lista de verificación.
- [plantilla-nota-gira.md](plantilla-nota-gira.md): nota de la Gira con un H2 por zona y un H3 por ciudad.
