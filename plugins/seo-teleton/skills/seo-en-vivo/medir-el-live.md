# Medir el live

Cómo saber por dónde llegó la audiencia a cada transmisión, si la nota del sitio llevó gente al live y cómo leer las cifras en días de evento. Todo es de solo lectura: no cambies configuraciones de YouTube Studio, GA4 ni Search Console sin OK de quien las administra.

## Qué preguntas responde

| Pregunta | Dónde se mira |
|---|---|
| ¿Por dónde llegó la gente a cada live? | YouTube Studio, fuentes de tráfico |
| ¿Qué buscó en YouTube para encontrarlo? | YouTube Studio, detalle de Búsqueda de YouTube |
| ¿La nota del sitio llevó gente al live? | GA4 (clics salientes hacia YouTube) y YouTube Studio (Fuentes externas) |
| ¿El live llevó gente al sitio? | GA4, con UTM en los enlaces de YouTube |
| ¿Qué buscaron en Google y qué página lo recibió? | Search Console |

## Antes de empezar

- Usa Claude en Chrome con la sesión de la persona (en el repositorio del kit, `docs/claude-en-chrome.md`).
- En YouTube Studio, entra con la cuenta que administra el canal (menú del avatar > Cambiar de cuenta). Si Studio abre otra cuenta y ofrece crear o restablecer un canal, no aceptes: cambia de cuenta.
- Espera al menos dos días después del live para el informe. Durante la transmisión, el contador público y Analytics no coinciden: los datos en tiempo real son estimaciones y YouTube valida las vistas con el tiempo.
- Antes del evento, prueba que GA4 registre los clics salientes: desde un celular o computador real, acepta las cookies, haz clic en el enlace y míralo en el informe Tiempo real. En Teletón, las pruebas hechas desde un navegador automatizado no aparecieron en GA4, y Tiempo real resultó mejor testigo que DebugView.

## 1. YouTube Studio: por dónde llegó la audiencia

### La lista de lives

Studio > Contenido > pestaña En vivo: muestra las transmisiones con sus vistas.

### Fuentes de tráfico de un live

En la interfaz: Estadísticas (Analytics) del video > Modo avanzado > dimensión Fuente de tráfico. Con Claude en Chrome es más rápido abrir directo esta URL (parámetros observados en Studio, no documentados, así que YouTube puede cambiarlos):

```
https://studio.youtube.com/video/[ID DEL VIDEO]/analytics/tab-reach/period-default/explore?entity_type=VIDEO&entity_id=[ID DEL VIDEO]&time_period=lifetime&explore_type=TABLE_AND_CHART&metric=EXTERNAL_VIEWS&granularity=DAY&t_metrics=EXTERNAL_VIEWS&dimension=TRAFFIC_SOURCE_TYPE
```

- `time_period` es obligatorio: sin él la página queda en blanco. Acepta `lifetime`, `4_weeks`, `current_year` o un rango `[inicio_ms],[fin_ms]` en milisegundos (hora del Pacífico).
- Otras dimensiones observadas: `VIDEO`, `PLAYBACK_LOCATION_TYPE` (ubicación de reproducción, por ejemplo insertado en otros sitios), `COUNTRY` y `CREATOR_CONTENT_TYPE`.

### Detalle de una fuente

Agrega `&ddr_dimension=TRAFFIC_SOURCE_TYPE&ddr_value=YT_SEARCH` y cambia `dimension=TRAFFIC_SOURCE_TYPE` por `dimension=TRAFFIC_SOURCE_DETAIL`. Valores de `ddr_value` observados:

- `YT_SEARCH`: los términos que buscó la gente en YouTube.
- `EXT_URL` (Fuentes externas): los sitios, redes y apps que mandaron vistas. Ahí aparece teleton.cl si el sitio llevó gente, con un enlace o con el reproductor insertado. También aparece la Búsqueda de Google: son las vistas de quienes hicieron clic en el live desde los resultados de Google. Cuando YouTube se quede con el clic de «[evento] en vivo», míralas junto con las impresiones y los clics de Search Console.
- `SUBSCRIBER` (Funciones de exploración): la página principal de YouTube y las suscripciones.
- `YT_RELATED`: los videos que lo sugirieron.

Si un valor no funciona, haz clic en la fuente dentro de la tabla para ver su detalle.

### Leer la tabla con Claude en Chrome

Las tablas del modo avanzado no salen con la lectura de texto normal de la página. Léelas con la herramienta de JavaScript de Claude en Chrome (solo lectura) o con capturas:

```js
[...document.querySelectorAll('yta-explore-table-row')].map(r => r.innerText.split(String.fromCharCode(10)).join(' | '))
```

Recorre todas las transmisiones en una sola pasada (una URL por ID de video) y arma una tabla comparativa.

### Qué mirar y qué hacer con eso

- **Funciones de exploración como fuente principal:** la gente llegó desde la página principal de YouTube y las suscripciones, donde deciden la miniatura y las primeras palabras del título. En la Gira, un live por día mantuvo el canal activo y sumó suscriptores.
- **Búsqueda de YouTube con casi todo de marca** («teleton», «gira teleton», «teleton en vivo»): el evento, el año y «EN VIVO» van al inicio del título, y las variantes en las etiquetas.
- **Fuentes externas sin el sitio, o con muy poco:** la nota no llevó al live. Revisa que tenga el bloque EN VIVO con el video del día.
- **No aparece «Publicidad de YouTube»:** los anuncios en YouTube no trajeron vistas a ese live. Las vistas pagadas en otras redes quedan mezcladas dentro de Fuentes externas.
- **Aparece la redirección de transmisiones (Live Redirect):** la redirección desde otro live funcionó.
- **Reproducciones insertadas (dimensión Ubicación de reproducción):** son vistas desde reproductores insertados en otros sitios, como el de la nota. Las que partieron solas no aparecen, porque YouTube no las cuenta.

Patrón observado en los lives de una Gira, para comparar y no como meta: más de la mitad de las vistas llegó por funciones de exploración, entre un quinto y un cuarto por la búsqueda de YouTube (casi todo con términos de marca), pocas por fuentes externas y ninguna por anuncios. El sitio casi no aportó porque la nota no tenía el camino al live.

### Propiedades de plataforma en Search Console (no probado en Teletón)

Search Console está sumando de forma gradual las «propiedades de plataforma»: el canal de YouTube se agrega como propiedad y se ve cómo aparece su contenido en la Búsqueda de Google, Discover y Google Noticias. No muestra las vistas dentro de YouTube. Si el canal ya está agregado, ahí se puede ver si el live apareció en Google para «[evento] en vivo». Pídeselo a quien administra Search Console y el canal. Fuente: [Acerca de las propiedades de plataforma](https://support.google.com/webmasters/answer/17148418).

## 2. GA4: ¿la nota llevó gente al live?

### Revisa que se mida

1. Administrar > Flujos de datos (en Recopilación y modificación de datos) > [flujo web] > Medición mejorada. Deben estar activados los «Clics salientes» (evento `click`, con los parámetros `link_url`, `link_domain` y `outbound`) y, si la nota tiene reproductor, la «Interacción con videos».
2. Si los clics salientes estaban apagados, no hay forma de saberlo para lo que ya pasó. Con OK de quien administra GA4, actívalos para el próximo live o pide al equipo web un evento propio (por ejemplo `outbound_click` con `link_url` y `link_domain`).
3. Los enlaces a YouTube deben ser enlaces reales (`<a href>`), con `rel="noopener"` y sin `noreferrer`, para que YouTube también registre que la visita vino del sitio.

### Clics desde la nota hacia YouTube

En Explorar > Exploración libre:

- Dimensiones: Nombre del evento, Dominio de enlace, URL del enlace y Ruta de la página y clase de pantalla.
- Métricas: Número de eventos y Total de usuarios.
- Filtros: Nombre del evento es exactamente `click`, y Dominio de enlace contiene `youtube`.
- Filas: la ruta de la nota. Como segunda dimensión, la URL del enlace, para ver a qué live fue cada clic.

Los nombres pueden variar un poco según el idioma de la cuenta (por ejemplo, «video» o «vídeo»). Compara esos clics con las visitas de la nota en las mismas horas del live: así ves qué parte de quienes llegaron siguió hasta la transmisión. Crúzalo con el detalle de Fuentes externas en YouTube Studio.

### El reproductor dentro de la nota

- La «Interacción con videos» registra `video_start`, `video_progress` y `video_complete`, pero solo en reproductores de YouTube con la API de JavaScript activada (`enablejsapi=1`). Pregúntale al equipo web si lo está.
- Las dimensiones Proveedor de video, Título del video y URL del video dicen qué se reprodujo.
- Si el sitio usa reproducción automática, YouTube no cuenta esas reproducciones: mídelas con un evento propio que diga cómo partió (sola o con clic) y qué transmisión era. Registra antes esos parámetros como dimensiones personalizadas, porque no son retroactivas.

## 3. GA4: ¿el live llevó gente al sitio?

- Usa UTM en el enlace al sitio de la descripción y del comentario fijado, con la convención de `indexacion-y-medicion`: `utm_source=youtube&utm_medium=social&utm_campaign=[evento]-[AÑO]` y un `utm_content` distinto para cada lugar, por ejemplo `descripcion-live` y `comentario-fijado`.
- En GA4: Informes > Adquisición > Adquisición de tráfico, con «Campaña de la sesión» y «Fuente/Medio de la sesión».
- Sin UTM, esas visitas quedan mezcladas con el resto de las que vienen de YouTube.
- Nunca pongas UTM en enlaces de una página del sitio a otra: desordenan la fuente de la visita.

## 4. Search Console durante y después

- **Durante:** Rendimiento > Resultados de búsqueda > «24 horas». Muestra datos por hora con unas pocas horas de atraso. Los últimos puntos son preliminares (línea punteada) y pueden cambiar.
- Mira por página y por consulta: si una página tiene muchas impresiones y pocos clics para una búsqueda del día, falta la respuesta visible (por ejemplo, los artistas del cierre o la hora de inicio).
- Para revisar por página en un rango de fechas, con Claude en Chrome sirve esta URL (parámetros observados):

```
https://search.google.com/search-console/performance/search-analytics?resource_id=[PROPIEDAD]&start_date=[AAAAMMDD]&end_date=[AAAAMMDD]&breakdown=page&metrics=CLICKS%2CIMPRESSIONS%2CCTR%2CPOSITION
```

  Para filtrar una página, agrega `&page=*[parte-del-slug]`. [PROPIEDAD] es la propiedad del sitio tal como aparece en la URL de Search Console. Más parámetros en `trucos-de-url.md`, de la skill `investigar-busquedas`.

- **Después:** compara los días del evento con los días del evento anterior, por consulta («en vivo», «cómputo», «programación», «gira [ciudad]») y por página.
- Search Console es la referencia para lo que pasó en Google, porque no depende del banner de cookies. Pero sus clics no son las sesiones de GA4: son métricas distintas y no tienen por qué coincidir.

## 5. Cómo leer las cifras en días de evento

- **GA4 es provisorio por uno o dos días.** Google dice que procesar los datos puede tomar de 24 a 48 horas y que mientras tanto los informes pueden cambiar. En Teletón, la cifra de usuarios leída el mismo día del evento salió varias veces más alta que la ya procesada. Informa siempre la cifra procesada y la fecha en que la leíste.
- **Con banner de cookies, GA4 es un piso.** Los eventos de quienes rechazan las cookies no aparecen en los informes. Si la propiedad usa modelado (pide umbrales altos de tráfico), una parte es estimada: dilo en el informe.
- **«Usuarios» en GA4 son navegadores o dispositivos, no personas.**
- **Los eventos de «latido»** (por ejemplo, uno cada cierto tiempo de video) inflan el total de eventos, no los usuarios. Para hablar de audiencia, usa usuarios o sesiones.
- **Revisa las anomalías antes de informar:** una página con muchísimas vistas de muy pocos usuarios, o un salto del canal «Sin asignar» (suele venir de redirecciones, de UTM mal escritas o del consentimiento).
- **YouTube consolida con el tiempo:** las vistas se validan y pueden ajustarse en los primeros días.
- **Compara ventanas alineadas:** los días del evento contra los del evento anterior, con la misma duración.
- **Mira el conjunto:** si YouTube o la vista de IA se quedan con clics, suma las vistas del live, las impresiones y los clics de Search Console antes de concluir.
- **Causas probables, no probadas,** salvo que haya evidencia.
- **Las cifras son internas:** no van en notas ni en documentos públicos sin autorización.

## Qué entregar

```
# Cómo llegó la audiencia a [Evento] [AÑO]
Cifras procesadas, leídas el [FECHA]. GA4 con banner de cookies: es un piso.

Resumen en tres líneas

## Lives
Tabla: Live | Fecha | Vistas | Funciones de exploración | Búsqueda de YouTube | Fuentes externas | Videos sugeridos | Shorts | Otras | Publicidad de YouTube

## Qué buscó la gente en YouTube
Términos principales por live: marca, con año, preguntas, artistas

## El sitio y el live
- Visitas de la nota en las horas del live (GA4)
- Clics desde la nota hacia el live (GA4, evento click hacia YouTube)
- Vistas que YouTube atribuye al sitio (Fuentes externas > teleton.cl)
- Reproducciones en el reproductor de la nota (si se mide)

## Google
- Consultas y páginas de los días del evento contra los del evento anterior
- Vistas del live que llegaron desde la Búsqueda de Google (YouTube Studio, Fuentes externas)

## Qué cambiar para el próximo live
Acciones concretas, con responsable

## Advertencias
Qué es provisorio, qué es piso y qué es hipótesis
```

## Fuentes oficiales

- [Medición mejorada de GA4: clics salientes e interacción con videos](https://support.google.com/analytics/answer/9216061)
- [Frescura de los datos de GA4](https://support.google.com/analytics/answer/11198161)
- [Modelado de comportamiento del modo de consentimiento](https://support.google.com/analytics/answer/11161109)
- [Dimensiones y métricas de GA4](https://support.google.com/analytics/answer/9143382)
- [Informe de rendimiento de Search Console](https://support.google.com/webmasters/answer/35252)
- [Vista de 24 horas en Search Console](https://developers.google.com/search/blog/2024/12/recent-data-search-console)
- [Propiedades de plataforma en Search Console](https://support.google.com/webmasters/answer/17148418)
- [Cómo cuenta YouTube las vistas](https://support.google.com/youtube/answer/2991785)
- [Insertar videos (la reproducción automática no suma vistas)](https://support.google.com/youtube/answer/171780)
- [Fuentes de tráfico en la API de YouTube Analytics (referencia, los códigos de Studio pueden variar)](https://developers.google.com/youtube/analytics/dimensions)
