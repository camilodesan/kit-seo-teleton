# Para el equipo web: higiene técnica de indexación

Lo que Comunicaciones le pide al proveedor o al equipo que administra el sitio para que Google y Bing encuentren, lean e indexen bien las páginas. No toca el contenido de las notas. Una periodista puede leerla para saber qué pedir, pero lo ejecuta el equipo web.

Cada punto tiene tres partes: qué se pide, por qué y cómo se comprueba. Para comprobar, usa un navegador real («ver código fuente») y Search Console. curl y las herramientas externas pueden recibir el desafío antibots del sitio, así que no prueban lo que ve Google.

## 1. Sitemaps limpios

Qué se pide:
- El sitemap (o el índice de sitemaps) declarado en robots.txt existe y responde 200.
- Lista solo URLs que responden 200, canónicas e indexables. Nada de redirecciones, 404, páginas con noindex, adjuntos ni categorías o etiquetas vacías.
- URLs absolutas y con la misma forma que la canonical: https, www y barra final iguales en todas partes.
- La fecha de modificación (`lastmod`) es la del último cambio real, no la de hoy en todas las URLs.

Por qué: el sitemap es una pista para Google. Si lista URLs rotas o fechas falsas, Google aprende a no confiar en él.

Cómo se comprueba:
- Abre en el navegador el índice y cada sitemap.
- En Search Console > Sitemaps, el estado debe ser «Correcto». «Tiene errores» o «No se ha podido obtener» requieren revisión.
- Un sitemap recién enviado puede aparecer como «No se ha podido obtener» aunque responda bien. Comprueba que abra con 200 y que robots.txt no lo bloquee, y espera unos días antes de cambiar algo.
- Reenvíalo solo después de cambios importantes: Google vuelve a leer por su cuenta los sitemaps que ya conoce.

## 2. Paginación sin trampas de rastreo

Qué se pide:
- Enlaces de paginación limpios, que solo lleven el número de página (por ejemplo `/page/2/`), incluidos los que van dentro de `<noscript>`.
- Que esos enlaces no copien los parámetros que traiga la URL actual.
- Que el sitio no responda 404 a parámetros desconocidos: una nota debe abrir igual con `?utm_source=...`, `?fbclid=...` o `?gclid=...`, con la canonical apuntando a la versión sin parámetros.

Por qué: si la paginación arrastra parámetros, cada visita con un parámetro distinto genera URLs nuevas con el mismo contenido, sin fin, y los robots gastan su tiempo en eso. Y un 404 por un parámetro rompe los enlaces de campaña y de redes.

Cómo se comprueba: abre un listado con `?prueba=1` y revisa en el código fuente que los enlaces de paginación no lo copien. Abre una nota con `?utm_source=prueba` y revisa que cargue y que la canonical no lleve el parámetro.

## 3. Copias de prueba y páginas internas fuera de Google

Qué se pide:
- Toda copia de prueba o de presentación, en cualquier dominio que no sea el oficial: con inicio de sesión, o con noindex en todas sus páginas (metaetiqueta robots y cabecera `X-Robots-Tag`).
- Si se usa noindex, no bloquear esas copias en robots.txt: Google no podría leer el noindex y la página podría seguir apareciendo.
- El dominio técnico que entrega la plataforma de alojamiento redirige con 301 o 308 al dominio oficial.
- Páginas de administración e inicio de sesión con noindex. Servicios internos sin contenido público, bloqueados en robots.txt.
- Las páginas de resultados de la búsqueda interna, con noindex.
- Los PDF que no deben indexarse, con la cabecera `X-Robots-Tag: noindex`.

Por qué: una copia indexada compite con la original y puede mostrar contenido viejo en Google y en las respuestas de IA.

Cómo se comprueba: busca en Google `site:` con el dominio de la copia. En una propiedad de dominio de Search Console aparecen subdominios indexados que nadie esperaba.

## 4. Canonical al migrar o reemplazar una página

Qué se pide:
- Cambiar juntas, en el momento del corte, todas las señales del origen oficial: canonical, `og:url`, `og:image`, datos estructurados (JSON-LD) y llms.txt.
- Nunca apuntar la canonical a una URL que todavía no existe. Si responde 404, Google puede sacar la página del índice.
- Canonical absoluta y siempre con la misma forma.
- Si una landing de campaña pasa a ser la portada: su URL anterior redirige con 301 a la raíz y la canonical es la portada.
- Si la portada se reemplaza por una copia estática o por una plantilla nueva: misma URL, misma etiqueta de verificación de Search Console, mismo banner de consentimiento y misma medición.

Por qué: con señales contradictorias, Google elige la URL que no queremos. Y si se pierde la etiqueta de verificación o el banner, Search Console y GA4 se cortan sin aviso.

Cómo se comprueba: «ver código fuente» de la página nueva y de la vieja. En la Inspección de URL, «Declarada por el usuario como canónica» y «Seleccionada por Google como canónica» deben coincidir con la URL que queremos.

Si una nota cambia de dirección o se retira:
- Cambio de dirección: redirección permanente (301 o 308). Con una temporal (302 o 307), Google puede seguir tratando la dirección vieja como la principal.
- Nota retirada: redirígela solo a una página equivalente. Google recomienda no mandar muchas URLs viejas a la portada o a una categoría general, y en la práctica suele tratar esas redirecciones como páginas inexistentes («Soft 404»).
- Si no hay equivalente, deja que responda 404 o 410 y avisa el cambio por IndexNow.

## 5. Micrositios nuevos: orden de lanzamiento

Qué se pide, en este orden (no probado en Teletón):
1. Publicar en producción el sitio ya abierto a Google: robots.txt que permite el rastreo y sin noindex. Las copias de prueba siguen con clave o noindex (sección 3).
2. Conectar el dominio oficial.
3. Verificar en Search Console (si existe una propiedad de dominio, ya cubre el subdominio) y enviar el sitemap.
4. Enlazar el micrositio desde páginas fuertes del sitio principal con enlaces normales y visibles.

Por qué: si el dominio se conecta mientras robots.txt bloquea a Google, Google guarda esa copia de robots.txt (en general hasta 24 horas), marca las páginas como bloqueadas y la solicitud de indexación falla mientras tanto.

Antes de abrir un subdominio nuevo, ten en cuenta que uno con una sola URL de contenido y casi sin enlaces puede quedar fuera del índice. Si se puede elegir, una sección dentro del sitio principal (`teleton.cl/[seccion]/`) aprovecha desde el primer día sus enlaces internos y su rastreo. Y si el micrositio tiene varias secciones con contenido propio, cada una necesita su propia URL con su texto en el HTML.

## 6. Migrar un sitio sin perder lo ganado

Cuando un sitio cambia de plataforma o de rutas.

Qué se pide:
- **Mapa completo de URLs viejas a nuevas.** Cada URL vieja redirige con 301 (o 308) a su equivalente nueva, no todas a la portada. Las redirecciones se mantienen al menos un año, como recomienda Google.
- **Canonical absoluta y consistente.** Siempre la misma forma de https, www y barra final, igual en la canonical, el sitemap y los enlaces internos.
- **Título y descripción en el HTML inicial.** Cada página trae su título y su meta descripción en el HTML que entrega el servidor, no agregados después por JavaScript. Se comprueba con «ver código fuente» (Ctrl+U en Windows, Cmd+Opción+U en Mac), no con el inspector del navegador, que muestra la página ya modificada por JavaScript.
- **Sitemap solo con las URLs nuevas,** publicado y enviado a Search Console el mismo día del cambio.
- **robots.txt que declara el sitemap y bloquea solo lo privado** (administración, servicios internos). No se bloquean las rutas viejas: Google tiene que poder leer sus redirecciones.
- **Enlaces internos actualizados** a las URLs nuevas.
- **Medición y verificación:** etiqueta de Google, eventos y banner de consentimiento probados en el entorno de prueba y en producción. Verificación de Search Console intacta.

El día del cambio: Search Console con la propiedad verificada, sitemap enviado y una muestra de URLs viejas y nuevas revisadas con la Inspección de URL. Las semanas siguientes: informe de páginas (en las URLs viejas, «Página con redirección» es lo esperable), Estadísticas de rastreo sin 403 ni 5xx y Rendimiento de las páginas principales.

Dudas frecuentes:
- «Las 301 rompen enlaces o métricas.» Es al revés: conservan los enlaces que otros sitios ya tienen y llevan a las personas a la página correcta. Sin ellas, esas visitas llegan a un 404.
- «Si las URLs viejas ya no existen, no hace falta.» Siguen indexadas y enlazadas desde otros sitios y redes. La 301 traslada sus señales a la URL nueva.
- «El sitemap no es necesario.» Ayuda a que Google descubra rápido la estructura nueva.

Cómo se comprueba: abre en el navegador una muestra de URLs viejas y revisa que lleguen a su equivalente. Revisa el código fuente de cada plantilla. Revisa Search Console > Sitemaps y la inspección de una URL vieja y una nueva.

## 7. La protección antibots deja pasar a los bots verificados

Qué se pide:
- Que la protección del sitio (la que muestra desafíos o responde 403 a quien no es un navegador) deje pasar a los bots verificados de los buscadores: Googlebot, Bingbot y las herramientas de prueba de Google que usan Search Console y la Prueba de resultados enriquecidos, incluido el verificador de propiedad. También a los bots que arman las vistas previas en redes sociales y mensajería.
- Que la verificación se haga con las listas oficiales de IP o con DNS inverso, no por el nombre del navegador que dice traer la petición: cualquiera puede escribir «Googlebot» ahí.
- No abrir excepciones amplias, como todo el rango de red de una empresa de nube: es mucho más que su buscador.
- Si la protección ofrece bloquear categorías de bots (por ejemplo, bots de IA), revisar qué rastreadores incluye cada una antes de activarla. Los rastreadores de IA se tratan en la skill [visibilidad-ia](../visibilidad-ia/SKILL.md).
- Después de endurecer la protección o de cambiar de servicio, revisar la semana siguiente Search Console > Ajustes > Estadísticas de rastreo > Respuestas del rastreo: no debería haber 403 ni 5xx.

Por qué: si la protección bloquea a los bots verificados, el sitio sale de Google y las vistas previas en redes quedan sin imagen. Al revés también importa: un 403 a curl o a un validador externo es esperable y no prueba un bloqueo a Google.

Regla: no se baja la protección para «arreglar» una indexación sin evidencia en Search Console (403 en la Inspección de URL o en las Estadísticas de rastreo).

Cómo se comprueba: «Probar URL publicada» en Search Console, la Prueba de resultados enriquecidos, el Depurador de Facebook con una nota y un mensaje de prueba con un enlace en WhatsApp.

## 8. Bing e IndexNow

- Registra el sitio en Bing Webmaster Tools y envía el sitemap. Se puede importar desde Search Console (no probado en Teletón). Bing alimenta su buscador y otros servicios, como DuckDuckGo y Copilot.
- IndexNow avisa al instante a Bing y a otros buscadores cuando una URL se publica, cambia o se elimina. Google no está entre ellos.
- Para usarlo, el sitio publica en su raíz un archivo de texto con una clave. Lo hace un plugin de WordPress o el servicio que entrega el sitio, o se avisa con la herramienta del kit, en `herramientas/indexnow/` del repositorio. La clave no se copia en este repositorio ni en documentos compartidos.
- Envía solo las URLs nuevas, cambiadas o eliminadas, no el sitio entero cada vez (salvo después de una migración).
- Respuestas: 200 significa recibido y 202 recibido con la clave aún por validar. Ninguna garantiza que la página se indexe. Un 403 suele indicar un problema con la clave, un 422 una URL que no pertenece al sitio y un 429 demasiados avisos.
- Los avisos dentro de Bing Webmaster Tools tardan días en actualizarse. Revisa la página en vivo antes de «arreglar» algo que quizás ya está bien.

## 9. Velocidad: Core Web Vitals con datos reales

- Lo que cuenta son los datos de usuarios reales: la sección de experiencia real de PageSpeed Insights y el informe Core Web Vitals de Search Console. El puntaje de laboratorio (Lighthouse) sirve para encontrar problemas, y un 100 en su categoría SEO no dice que la página sea rápida.
- Umbrales de «bueno», que deben cumplir al menos 3 de cada 4 visitas (Google mira el percentil 75): LCP (carga del elemento principal) hasta 2,5 segundos, INP (respuesta al tocar o hacer clic) hasta 200 milisegundos y CLS (saltos de diseño) hasta 0,1.
- Arreglos típicos en un sitio de noticias: reservar el espacio de videos, imágenes y contenidos incrustados para que la página no salte al cargar, y hacer que el elemento principal (la foto o el reproductor de arriba) cargue rápido.
- Para comparar un antes y un después: tres pasadas por página, en el panel de celular. La primera pasada sobre un dominio recién estrenado puede salir peor que las siguientes (no probado en Teletón). Cada análisis queda en una dirección propia que se puede reabrir sin volver a medir.

## 10. Tarea programada opcional: pedir indexación desde una cola

Patrón para no olvidar las solicitudes de indexación y no pasarse de la cuota (no probado en Teletón). Una vez al día, Claude abre Search Console en Chrome con la sesión ya iniciada, toma las URLs pendientes de un archivo de cola, inspecciona cada una, pide indexación solo si hace falta, anota fecha y resultado y se detiene al ver «Cuota superada».

Requisitos:
- Claude en Chrome con la sesión iniciada por la persona dueña del acceso, en la cuenta que tiene la propiedad. Claude nunca escribe contraseñas.
- Que tu instalación de Claude permita tareas programadas locales (corren en tu computador), y el computador encendido a esa hora.
- Un archivo de cola en una carpeta del equipo, no en este repositorio público.
- Alguien a cargo de la cola: agrega URLs nuevas o con un cambio real y revisa los resultados.

Archivo de cola, `cola-indexacion.md` (filas FICTICIAS):

```markdown
# Cola de indexación

Reglas: una fila por URL. Solo URLs públicas, canónicas e indexables.
Nada de páginas legales, copias de prueba ni URLs con datos personales.
Estados: pendiente, solicitada, ya indexada, cuota superada, revisar.

| Prioridad | URL | Motivo | Agregada | Estado | Fecha | Resultado |
|---|---|---|---|---|---|---|
| 1 | https://www.teleton.cl/[slug-nota-nueva]/ | nota nueva | [FECHA] | pendiente | | |
| 2 | https://www.teleton.cl/[slug-nota-actualizada]/ | cambio real: horarios confirmados | [FECHA] | pendiente | | |
| 3 | https://www.teleton.cl/[slug-otra-nota]/ | nota nueva | [FECHA] | solicitada | [FECHA] | solicitud enviada |
```

Instrucción de la tarea (plantilla):

```text
Tarea diaria de indexación. Solo lectura, salvo el botón «Solicitar indexación».
1. Abre [RUTA DE LA COLA] y toma las filas en estado «pendiente», por prioridad. Máximo [N] por día.
2. En Chrome, abre Search Console con la sesión ya iniciada. Si no hay sesión o la cuenta no es la de trabajo, detente y avisa. No escribas contraseñas.
3. Para cada URL: escríbela en la barra superior de inspección, espera el resultado y confirma que la URL inspeccionada sea exactamente la de la fila.
   - Si dice «La URL está en Google» y el motivo es «nota nueva»: marca «ya indexada» con la fecha.
   - Si dice «La URL está en Google» y el motivo es un cambio real posterior al último rastreo que muestra la inspección: pulsa «Solicitar indexación» una sola vez y marca «solicitada» con la fecha. Si el último rastreo ya es posterior al cambio, marca «ya indexada».
   - Si no está: pulsa «Solicitar indexación» una sola vez y marca «solicitada» con la fecha.
   - Si aparece «Cuota superada»: marca la fila «cuota superada», no intentes más URLs y termina.
   - Si aparece otro estado (noindex, 404, bloqueada, error): marca «revisar» con el texto exacto y sigue con la siguiente.
4. Nunca pidas dos veces la misma URL si no hay un cambio nuevo anotado en «Motivo».
5. Al final, agrega una línea de resumen: fecha, cuántas solicitadas y cuántas quedan pendientes.
```

Sin tarea programada se hace igual a mano: cinco minutos al día con la misma cola y las mismas reglas. Prioriza la landing del evento y las notas clave. El resto lo cubre el sitemap.

## Lista rápida después de cada cambio grande

- [ ] «Ver código fuente» de la portada, una nota y una sección: título, descripción, canonical absoluta y etiqueta de verificación de Search Console en el HTML inicial.
- [ ] robots.txt abre, declara el sitemap y bloquea solo lo privado.
- [ ] El índice de sitemaps y cada sitemap responden 200 y listan solo URLs canónicas que responden 200.
- [ ] Una nota con `?utm_source=prueba` abre bien y su canonical no lleva el parámetro.
- [ ] Copias de prueba con clave o noindex. Dominio técnico redirigido al oficial.
- [ ] Search Console: Sitemaps sin errores, Estadísticas de rastreo sin 403 ni 5xx y «Probar URL publicada» correcto en una nota nueva.
- [ ] GA4: Tiempo real recibe datos desde un celular real con las cookies aceptadas.
- [ ] La vista previa de una nota en redes muestra imagen.

## Fuentes oficiales

- Crear y enviar un sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=es
- Informe de sitemaps de Search Console: https://support.google.com/webmasters/answer/7451001?hl=es
- Cómo interpreta Google robots.txt (incluye cuánto tiempo guarda el archivo): https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec?hl=es
- Bloquear la indexación con noindex: https://developers.google.com/search/docs/crawling-indexing/block-indexing?hl=es
- Redirecciones y Búsqueda de Google: https://developers.google.com/search/docs/crawling-indexing/301-redirects?hl=es
- Mover un sitio con cambios de URL: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=es
- Consolidar URLs duplicadas (canonical): https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=es
- Cómo afectan los códigos de estado HTTP a los rastreadores de Google: https://developers.google.com/crawling/docs/troubleshooting/http-status-codes?hl=es
- Verificar Googlebot y otros rastreadores de Google: https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests?hl=es
- Acerca de PageSpeed Insights: https://developers.google.com/speed/docs/insights/v5/about?hl=es
- Informe Core Web Vitals de Search Console: https://support.google.com/webmasters/answer/9205520?hl=es
- Documentación de IndexNow: https://www.indexnow.org/documentation
- IndexNow en Bing: https://www.bing.com/indexnow
