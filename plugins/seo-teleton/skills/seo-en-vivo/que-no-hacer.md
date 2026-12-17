# Lo que no se hace en eventos en vivo

Cada punto dice qué no hacer, por qué y qué hacer en cambio. Sale de las políticas oficiales de Google y YouTube (enlaces al final) y de lo aprendido en coberturas de Teletón.

## En la página

1. **Texto oculto con palabras clave o erratas.** Nada de texto blanco sobre blanco, opacidad o tamaño 0, texto sacado de la pantalla con CSS ni listas de variantes al pie («teleton envivo», «teleton en vivi», «teletón en vivo hoy»). Por qué: Google lo trata como spam (texto oculto y relleno de palabras clave) y puede bajar el sitio en los resultados o sacarlo de ellos. En cambio: una sección visible que responda la búsqueda de verdad, publicada con tiempo para que Google la indexe. Las erratas van en las etiquetas de YouTube. El texto que solo leen los lectores de pantalla para describir algo visible no es spam.

2. **Cloaking.** No le muestres a Googlebot (el robot con que Google lee las páginas) un reproductor, una cifra, un texto o un marcado que las personas no ven. Por qué: presentar un contenido a los buscadores y otro a las personas es spam. En cambio: la misma página para todos.

3. **Una página «en vivo» de última hora o que no dice dónde ni cuándo ver.** Por qué: una página publicada el mismo día no alcanza a indexarse, y una que el día del evento no tiene canal ni horario no responde lo que la gente busca. Los datos estructurados o el llms.txt no la salvan: por sí solos no posicionan. En cambio: publícala unas semanas antes con lo confirmado y complétala en la misma URL a medida que se confirman el canal, el horario y la programación.

4. **Mover la URL.** Ni una URL nueva cuando ya hay una que posiciona, ni cambiar el slug durante el evento, ni crear «/en-vivo/» o «/computo/» a pocos días, ni marcarla sin querer para que Google no la muestre (noindex, en la pestaña Avanzado de Yoast) o bloquearla en robots.txt (el archivo que le dice a los buscadores qué partes del sitio no leer). Por qué: el historial de la URL es lo que posiciona. Para eventos que se repiten, Google recomienda una URL recurrente, creada con anticipación y enlazada desde la portada. En cambio: reusa la URL. Cómo se aplica en Teletón (URL por año o sin año) está en `evento-recurrente`.

5. **Una página aparte para el cómputo durante el evento.** Por qué: divide las señales con la página oficial y obliga a cargar la cifra en dos lugares que pueden no coincidir. En cambio: el cómputo vive en la página oficial, y una nota de cierre recoge el resultado final al día siguiente.

6. **Redirigir la portada en forma temporal sin plan de vuelta.** Por qué: con una redirección temporal (302 o 307), Google puede seguir indexando y mostrando la portada original y no indexar el destino, así que el destino no posiciona por sí solo. Además, una redirección puede romper la atribución en GA4 (un salto de tráfico en «Sin asignar»). En cambio: si el equipo web la necesita, que quede escrito antes por qué, desde cuándo hasta cuándo, quién la quita y cómo se comprueba. Y antes de afirmar en un informe que algo está indexado, revísalo con la Inspección de URL de Search Console.

7. **Pedir la indexación una y otra vez.** Por qué: Google dice que pedir varias veces el rastreo de la misma URL no hace que la rastree más rápido, y además hay una cuota. En cambio: una vez después de cada cambio importante (la publicación y el cierre) y luego revisa en la Inspección de URL la fecha del último rastreo.

8. **La cifra que cambia en el título SEO, la meta descripción o la imagen para compartir.** Por qué: Google puede tardar de días a semanas en tomar un título nuevo, y las redes guardan la vista previa, así que la cifra vieja queda circulando. En cambio: la cifra va en el texto de la página, con su hora. Si el equipo web quiere evitar que Google la muestre vieja en el fragmento del resultado, puede envolverla en un `div`, `span` o `section` con `data-nosnippet` (no probado en Teletón). El resultado final, que ya no cambia, sí puede ir en el título de la nota de cierre.

9. **La cifra solo como imagen.** Por qué: Google no la lee como texto y la gente busca «cuánto lleva». En cambio: «Cómputo oficial de las [HORA] (hora de Chile): [CIFRA]», en texto.

10. **Esconder el live detrás de un toque, una pestaña o una ventana que tapa la página al llegar.** Por qué: quien llega desde Google quiere ver la transmisión de inmediato, casi siempre desde el celular. Además, para que Google indexe un video en una página, el video no puede depender de un clic para aparecer ni estar tapado por otros elementos. En cambio: el reproductor visible al cargar o, como mínimo, un enlace claro arriba. Ojo: que el video parta con un clic (el reproductor ya está en la página) no es lo mismo que necesitar un clic para que aparezca.

11. **Reproducción automática esperando vistas en YouTube.** Por qué: YouTube dice que los videos insertados que se reproducen solos no suman vistas. En cambio: que parta con clic y, si se usa la reproducción automática, medir con eventos propios de GA4 ([medir-el-live.md](medir-el-live.md)).

12. **El enlace general del canal en lugar del video del día.** Por qué: el enlace «/live» del canal o el reproductor de «transmisión del canal» pueden abrir un live viejo o fallar. En cambio: el enlace y el reproductor con el ID del video del día.

13. **Dejar «EN VIVO» cuando ya terminó.** Por qué: confunde a quien llega y deja un título viejo, que Google puede reescribir. En cambio: retirar el bloque o cambiarlo por «Revive la transmisión», y actualizar el título.

14. **Inventar o copiar datos.** Ni horarios, canales o artistas sin confirmar, ni datos tomados de la vista de IA de Google o de otros medios. Por qué: un dato falso indexado puede quedar días en Google y en las respuestas de IA, y en un cierre ese resumen llegó a listar artistas que no iban. En cambio: [POR CONFIRMAR] hasta que prensa o producción lo confirme.

## En los datos estructurados

15. **Un Event con ubicación virtual inventada.** Por qué: Google exige que los eventos ocurran en un lugar físico y no admite experiencias virtuales sin componente presencial. Además, entre sus ejemplos de marcado que no corresponde está justo el de un sitio de transmisiones deportivas en vivo que marca sus transmisiones como eventos locales. En cambio: la transmisión no se marca como Event. Si hay un evento presencial real, como el cierre en un recinto, se marca en su propia página con nombre, fecha y hora con zona horaria y el lugar real.

16. **FAQPage esperando un resultado enriquecido.** Por qué: Google dejó de mostrar el resultado enriquecido de preguntas frecuentes el 7 de mayo de 2026. En cambio: responde las preguntas en el texto visible, por ejemplo con un subtítulo «¿A qué hora empieza la Teletón [AÑO]?» y su respuesta. Eso sirve a las personas y a las respuestas de IA (`visibilidad-ia`).

17. **Marcar lo que no se ve.** Por qué: Google pide que los datos estructurados representen la página y que no se marque contenido que las personas no ven. En cambio: marca solo lo visible, cuando ya está visible.

## Para el equipo web: video y transmisión

18. **Un VideoObject mal usado.** No lo pongas antes de que el reproductor esté visible, no marques dos transmisiones en la misma página y no dejes un live terminado sin su `endDate` real, que Google exige para la insignia EN VIVO. Google pide que la página de video muestre un solo video como contenido principal. Expectativa realista (no probado en Teletón): lo más probable es que la insignia EN VIVO la muestre la página de YouTube, y para el sitio lo valioso es conservar su enlace azul.

19. **La API de indexación de Google para notas comunes.** Google la acepta solo para páginas con ofertas de empleo o con transmisiones en vivo marcadas (un BroadcastEvent dentro de un VideoObject) y revisa los envíos contra el spam. Tampoco plugins que la usen para todas las notas.

## En YouTube

20. **Listas de palabras clave o un bloque de «búsquedas relacionadas» en la descripción.** Por qué: YouTube dice que el exceso de etiquetas en la descripción infringe sus políticas sobre spam, prácticas engañosas y estafas. En cambio: frases normales que respondan qué es, cuándo y dónde ver ([plantilla-youtube-live.md](plantilla-youtube-live.md)).

21. **Títulos, miniaturas o hashtags engañosos.** Artistas sin confirmar, «EN VIVO» en una repetición, hashtags sin relación o más de 60 hashtags (YouTube los ignora todos). Por qué: YouTube no permite metadatos engañosos y puede quitar el video.

22. **Cortar el live y abrir otro sin avisar.** Por qué: se pierden vistas, posición en la búsqueda y enlaces publicados. En cambio: reconectar al mismo live y, si nace otro, actualizar de inmediato el sitio, el comentario fijado y la redirección.

23. **Pautar otros videos esperando vistas en el live.** Por qué: un anuncio de otro video suma vistas a ese video, no a la transmisión. En cambio: si el objetivo es el live, la pauta lleva al live.

24. **Caras alteradas con IA en la miniatura.** Por qué: son personas reales, muchas veces niñas, niños o jóvenes. En cambio: fotos autorizadas sin retocar las caras y, si se usa IA, solo para el fondo y el texto.

## En la medición y los informes

25. **Informar la cifra de GA4 del mismo día como final.** Por qué: es provisoria por uno o dos días y en días de evento puede salir muy inflada. En cambio: la cifra procesada, con la fecha en que se leyó.

26. **Comparar rangos del calendario en vez de días del evento.** Por qué: las fechas cambian cada año. En cambio: los días del evento contra los días del evento anterior.

27. **Afirmar que algo está indexado o posiciona sin comprobarlo.** En cambio: Inspección de URL y la búsqueda real en Google.

28. **Presentar como causa probada lo que es probable.** En cambio: «la baja de clics probablemente se explica por...», salvo que haya evidencia.

29. **Confundir el 100 de SEO de Lighthouse con buena velocidad.** En cambio: los datos de visitas reales de PageSpeed Insights (Core Web Vitals), en celular.

## Fuentes oficiales

Google:

- [Políticas de spam de la Búsqueda](https://developers.google.com/search/docs/essentials/spam-policies)
- [Políticas generales de datos estructurados](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Datos estructurados de eventos](https://developers.google.com/search/docs/appearance/structured-data/event)
- [Actualizaciones de la documentación (retiro del resultado de preguntas frecuentes)](https://developers.google.com/search/updates)
- [Pedir a Google que vuelva a rastrear](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [Enlaces de título en los resultados](https://developers.google.com/search/docs/appearance/title-link)
- [Buenas prácticas de video](https://developers.google.com/search/docs/appearance/video)
- [Datos estructurados de video e insignia EN VIVO](https://developers.google.com/search/docs/appearance/structured-data/video)
- [API de indexación](https://developers.google.com/search/apis/indexing-api/v3/quickstart)
- [Meta robots y data-nosnippet](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [URL recurrente para eventos que se repiten](https://developers.google.com/search/blog/2020/10/best-practices-black-friday)

YouTube:

- [Agregar etiquetas](https://support.google.com/youtube/answer/146402)
- [Hashtags](https://support.google.com/youtube/answer/6390658)
- [Insertar videos](https://support.google.com/youtube/answer/171780)
