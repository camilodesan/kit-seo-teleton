---
name: seo-en-vivo
description: "SEO para coberturas y transmisiones en vivo de Teletón, como el programa, el cierre y cada show de la Gira Teletón. Prepara la página o nota en vivo (horarios en hora de Chile, dónde ver, cómo donar y enlace a la página oficial), el bloque EN VIVO que lleva de la nota al live de YouTube, el paquete de cada live (título, descripción, etiquetas, hashtags, comentario fijado y miniatura), la nota de cierre con el resultado y la medición de cómo llegó la audiencia. Úsala cuando pidan «prepara la nota en vivo de la Gira», «título y descripción para el live de YouTube», «etiquetas del live», «pon el bloque EN VIVO en la nota», «qué hacemos el día de la Teletón para salir en teletón en vivo y cómputo», «nota de cierre con el resultado», «cómo saber si la nota llevó gente al live» o «qué no hacer en un evento en vivo»."
---

# SEO en vivo: coberturas y transmisiones de Teletón

La meta: que quien busca «teletón en vivo», «cómputo teletón», «programación teletón» o «gira teletón [ciudad]» encuentre en teleton.cl una página con contenido real y desde ahí llegue a la transmisión. El SEO puede funcionar y aun así perder a la audiencia si la página no tiene el camino al live.

## Cuándo usarla

- Antes, durante y después del programa de la Teletón, del cierre, de cada show de la Gira Teletón y de cualquier transmisión del canal de YouTube de Teletón.
- Para escribir o ajustar la página o nota «en vivo», el bloque EN VIVO, el paquete de cada live, la nota de cierre y el informe de cómo llegó la audiencia.
- No es para redactar una nota común (`nota-seo`), decidir la URL de un evento que se repite ni su calendario anual (`evento-recurrente`), averiguar cómo busca la gente (`investigar-busquedas`), una nota que no aparece en Google (`indexacion-y-medicion`) o que las IA citen bien a Teletón (`visibilidad-ia`).

## Qué pedirle al periodista

1. Evento, año, fechas y horarios oficiales, ciudad y recinto, con la fuente de cada dato (prensa, producción o página oficial).
2. Dónde se transmite: el enlace del live de ese día en YouTube (del tipo youtube.com/watch?v=[ID DEL VIDEO], no el enlace general del canal) y los canales de TV o radios confirmados.
3. [URL OFICIAL] del evento, [URL PROGRAMA] y [URL DONAR].
4. Qué página o nota del sitio ya aparece en Google para el evento. Si no lo sabe, revísalo en Search Console con los días del evento anterior.
5. Quién edita, quién aprueba y quién activa y retira el bloque EN VIVO.
6. Qué accesos tiene: WordPress, YouTube Studio, Search Console, GA4 y Claude en Chrome.

Si falta un dato, escribe [POR CONFIRMAR] y sigue. No lo completes con la vista creada con IA de Google ni con notas de otros medios: en un cierre, ese resumen llegó a listar artistas que no iban. La lista de artistas sale de producción.

## Pasos

### Antes: semanas y días previos

1. **Elige la URL que va a posicionar.** Si una página o nota ya aparece para «[evento] en vivo», úsala: no crees otra a pocos días del evento ni le cambies la dirección. Si no existe, publica la página del en vivo unas semanas antes, con los datos ya confirmados, para que Google alcance a indexarla. Esto vale para la página del en vivo: la nota del anuncio de cada año se publica en el momento del anuncio oficial, como dice `evento-recurrente`, donde también está la estrategia de URL por año o sin año.
2. **Contenido real, no una página delgada.** Publícala con lo que ya está confirmado (qué es, la fecha, cómo donar y el enlace a [URL OFICIAL]) y suma en la misma URL el horario con «hora de Chile», dónde ver (YouTube y los canales confirmados) y la programación o los artistas, apenas prensa o producción los confirmen. Lo que juega en contra es llegar al día del evento con una página «en vivo» que no dice dónde ni a qué hora ver.
3. **Palabras del día.** Usa la tabla de abajo para el título SEO, el H1 y los subtítulos, y responde en texto las preguntas de horario. Confirma la demanda del año con `investigar-busquedas` y mira la página de resultados de Chile: si hay carrusel de videos, vista de IA o lives viejos del canal.
4. **Publica y conecta.** Enlázala desde la portada y desde las notas relacionadas, revisa que esté en el sitemap y pide la indexación una sola vez en Search Console (Bing e IndexNow, en `indexacion-y-medicion`). Si hay kit de prensa, que pida a los medios enlazar la página oficial para ver, seguir el cómputo y donar.
5. **Prepara los lives.** Pide a producción que los agende en YouTube Studio con anticipación (YouTube recomienda compartir el enlace al menos 48 horas antes). Así cada live tiene su ID para enlazarlo e insertarlo. Revisa que no queden transmisiones viejas o programadas olvidadas: el enlace general «/live» del canal y el reproductor genérico de «transmisión del canal» pueden abrir un live antiguo o fallar. Arma el paquete de cada live con [plantilla-youtube-live.md](plantilla-youtube-live.md).
6. **Prepara el bloque EN VIVO** (formato en «Qué entregar») en sus tres versiones y deja escrito quién lo activa, a qué hora y quién lo retira.
7. **Deja lista la medición.** Revisa que GA4 registre clics salientes, guarda los datos de Search Console de los días del evento anterior (Search Console conserva solo 16 meses) y define con qué vas a comparar. Detalle en [medir-el-live.md](medir-el-live.md).
8. **Velocidad real.** En PageSpeed Insights mira los datos de visitas reales en celular (Core Web Vitals), no el puntaje SEO de Lighthouse. Reserva el espacio del video y de las imágenes para que la página no salte al cargar.

### Durante: el día del evento

1. **Activa el bloque EN VIVO con margen,** por ejemplo dos horas antes de la hora anunciada: los lives parten antes o después de lo anunciado. Va arriba, donde se vea sin bajar en el celular, en la nota que ya posiciona y en las notas antiguas que siguen recibiendo visitas en esas horas.
2. **Enlaza el video del día,** con su ID. Si agregas el reproductor, que parta con un clic: YouTube no cuenta como vista la reproducción automática de un video insertado. El enlace en texto va igual, porque mucha gente no toca el reproductor.
3. **Cifras que cambian, en texto y con su hora:** «Cómputo oficial de las [HORA] (hora de Chile): [CIFRA]». Nunca solo en una imagen. Cópiala de la fuente oficial dígito por dígito y que otra persona la revise antes de publicar. Mientras cambie, no va en el título SEO ni en la meta descripción.
4. **No muevas la URL ni cambies el slug.** Pide la indexación solo después de un cambio importante: pedirla una y otra vez no acelera el rastreo.
5. **Mira Search Console cada cierto rato** (vista de 24 horas, por página y por consulta). Si una página tiene muchas impresiones y pocos clics, agrégale arriba lo que la gente busca. Ejemplo: si «artistas del cierre» cae en la nota de la Gira, pon ahí un bloque con los artistas confirmados y el enlace al live y a la programación.
6. **Revisa la hora real de inicio en YouTube** y ajusta el bloque si el live se atrasa, se corta o cambia de ID. Si producción abre un live nuevo, actualiza de inmediato el enlace del sitio y el comentario fijado.
7. **Si la página oficial es la portada,** su diseño lo decide el equipo web, pero pide lo esencial: la transmisión y la cifra visibles apenas se abre, sin un toque extra, y el horario escrito en texto.
8. **Revisa como lo ve el público:** ventana privada y celular.
9. **Al terminar, retira el bloque** o cámbialo por «Revive la transmisión», sin la palabra EN VIVO.

### Después: cierre y resultado

1. **Nota o página de cierre** con el resultado oficial, la fecha y lo que pasó. Título post evento, sin «en vivo» (Google puede reescribir un título que quedó viejo). Ejemplos: «Teletón [AÑO]: cómputo final de [CIFRA OFICIAL]», «Así fue la Gira Teletón [AÑO] en [CIUDAD]».
2. **Cambia todo junto:** título SEO, meta descripción, H1, og:title, og:description y cada lugar donde aparece la cifra. La imagen para compartir (og:image) va con URL absoluta, en 1200 × 630 y sin cifras que puedan cambiar. Revísala con el Depurador de Facebook.
3. **Publica a mano cuando termine el programa,** no programada por hora: el final suele atrasarse.
4. **Avisa a los buscadores:** pide la indexación una vez en Search Console y avisa por IndexNow (Bing y otros buscadores). Google pudo leer la nota días antes y no volver a mirarla: en la Inspección de URL revisa la fecha del último rastreo.
5. **Enlaces hacia la siguiente edición:** cuando se anuncie, agrega arriba un aviso con el enlace a la página nueva (`evento-recurrente`).
6. **YouTube después del evento:** título y descripción de archivo, sin EN VIVO, con [plantilla-youtube-live.md](plantilla-youtube-live.md).
7. **Mide con cifras procesadas,** al menos dos días después: [medir-el-live.md](medir-el-live.md).

### Palabras del día del evento

| Intención | Cómo busca la gente | Qué debe estar escrito en la página |
|---|---|---|
| Ver en vivo | teletón en vivo, teleton en vivo, teletón online, señal en vivo, transmisión, dónde ver la teletón, teletón hoy | «[Evento] [AÑO] en vivo», dónde ver y el enlace al live del día |
| Cómputo | cómputo teletón, último cómputo, cuánto lleva la teletón, cómo va la teletón | «Cómputo oficial [Evento] [AÑO]» y la cifra en texto con su hora |
| Meta y resultado | meta teletón, llegó a la meta, resultado, cómputo final | La meta solo después del anuncio. El resultado, en la nota de cierre |
| Horario | a qué hora empieza la teletón, a qué hora termina, cuándo es | Horario completo con «hora de Chile» |
| Programación | programación, bloques, parrilla, cronograma, itinerario, artistas del cierre | Programa por bloques y artistas confirmados, con enlace al live |
| Donar | donar teletón, cómo donar, aporte | Formas de donar vigentes y [URL DONAR] |
| Gira | gira teletón [año], gira teletón [ciudad], gira teletón en vivo | Un subtítulo por ciudad con fecha, hora, recinto y enlace al live del día |

Casi todas estas búsquedas llegan desde el celular. Las erratas («teleton envivo», «teleton en vivi») van en las etiquetas de YouTube, nunca escondidas en la página.

## Qué entregar

Entrega en el chat (y en un archivo .md si el periodista lo pide) un «Plan en vivo» con este formato:

```
# Plan en vivo: [Evento] [AÑO] [CIUDAD]
Lo más importante (tres líneas)
1. Datos del evento: tabla Dato | Valor | Fuente | Estado (confirmado o [POR CONFIRMAR])
2. Página que va a posicionar: URL y por qué, título SEO, meta descripción, H1, subtítulos y desde dónde se enlaza
3. Bloque EN VIVO: HTML de antes, durante y después, dónde va, quién lo activa y a qué hora
4. YouTube: un paquete por live (plantilla-youtube-live.md)
5. Checklist del día con horas (hora de Chile)
6. Cierre: título, meta, og, texto y cuándo se publica
7. Medición: qué mirar, cuándo y con qué herramienta
Pendientes y riesgos
```

Bloque EN VIVO en HTML simple para el editor clásico, sin estilos, clases, scripts ni emojis. Versión del día, antes de que parta:

```html
<p><strong>HOY EN VIVO:</strong> [Evento] [AÑO] desde las [HORA] (hora de Chile). <a href="https://www.youtube.com/watch?v=[ID DEL VIDEO]" target="_blank" rel="noopener">Ver la transmisión en YouTube</a></p>
```

Mientras transmite:

```html
<p><strong>EN VIVO:</strong> [Evento] [AÑO] se transmite ahora desde [CIUDAD]. <a href="https://www.youtube.com/watch?v=[ID DEL VIDEO]" target="_blank" rel="noopener">Ver en YouTube</a></p>
```

Al terminar (o se quita):

```html
<p>La transmisión terminó. <a href="https://www.youtube.com/watch?v=[ID DEL VIDEO]" target="_blank" rel="noopener">Revive el show completo en YouTube</a></p>
```

- El enlace lleva `rel="noopener"` y no `noreferrer`, para que YouTube registre que la visita vino del sitio.
- Para mostrar el reproductor, usa el bloque de video del sitio o pega la URL del video del día sola en una línea, y comprueba en la vista previa que aparezca. Sin reproducción automática.

## Reglas de oro

- Trabaja sobre un borrador o una copia. No publiques, no programes ni cambies una nota publicada sin el OK explícito de quien la firma o la edita. Activar y retirar el bloque EN VIVO también necesita ese OK: déjalo acordado antes, con horas.
- No afirmes datos que no haya confirmado prensa o la fuente oficial. Si falta, va [POR CONFIRMAR] o se omite.
- Escribe «hora de Chile» junto a cada horario.
- Una búsqueda, una URL: la que ya posiciona no se mueve.
- El enlace al live es siempre el del video del día.
- Verifica como lo ve el público: ventana privada, sin sesión y en el celular.
- No pegues datos de pacientes o familias que no estén publicados y autorizados. En miniaturas, solo fotos autorizadas y nunca caras alteradas con IA, menos aún de niñas, niños o jóvenes.
- No cambies nada en YouTube Studio, GA4 ni Search Console sin OK: entrega el paquete listo para pegar.
- Para leer el sitio o wp-admin usa Claude en Chrome con la sesión de la persona: el sitio responde con un desafío antibots a clientes que no son navegadores (curl o lectores web pueden recibir 403). Si no está disponible, pide que peguen el texto o el HTML.

## Lecciones de Teletón

- **Una nota que posiciona durante un live debe llevar al live.** En una Gira, la nota recibió muchas visitas desde Google justo en las horas de los shows, pero casi nadie pasó al live porque la nota no tenía enlace ni reproductor. El SEO funcionó y faltó el camino.
- **Si YouTube o la vista de IA ganan el clic, ofrece lo que no está allí.** Para «[evento] en vivo», Google puede mostrar primero el live de YouTube y además una respuesta con IA, y los clics al sitio pueden bajar aunque suban las impresiones y mejore la posición. Las dos cosas son de Teletón: optimiza ambas y ofrece en el sitio lo que no está en YouTube ni en la respuesta de IA (el cómputo oficial con su hora, el horario completo, todos los canales, la programación y cómo donar). Mide sumando vistas de YouTube, impresiones y clics. Si informas una baja, sus causas son probables y no probadas, salvo que haya evidencia.
- **Reproductores insertados y vistas.** YouTube no cuenta como vista la reproducción automática de un video insertado. En una Gira contó menos de un tercio de las reproducciones que midió el sitio. Si importa la cifra de YouTube, que parta con clic. Si se usa reproducción automática, mide con eventos propios de GA4.
- **Las búsquedas del día.** «[evento] en vivo» y «[evento] cómputo» traen el grueso del tráfico, casi todo desde el celular, y las preguntas más buscadas son de horario. Para comparar con el año anterior usa los días del evento, no el mismo rango del calendario (las fechas cambian cada año).
- **La pauta de video debe llevar al live si el objetivo es el live.** Un anuncio de otro video suma vistas a ese video, no a la transmisión. En la Gira, las vistas de los lives llegaron sobre todo por la página principal de YouTube y por búsquedas de marca («gira teleton», «teleton en vivo»). Los nombres de los artistas casi no se buscaron.
- **El título del live importa.** En la Gira, los lives con «EN VIVO», evento, año y ciudad en el título tuvieron más vistas (no está probado que sea solo por el título). En el live del programa, cerca de la mitad de las vistas llegó desde la búsqueda de YouTube, y las búsquedas que más trajeron estaban en el título o en las etiquetas.
- **Un live por día** mantuvo el canal activo y sumó suscriptores durante la Gira.
- **Core Web Vitals no es el puntaje SEO de Lighthouse.** Una portada de evento tuvo 100 en SEO y reprobó Core Web Vitals con datos de visitas reales, por saltos de diseño y por la carga lenta del elemento principal.
- **Una redirección temporal de la portada no posiciona el destino.** Con una redirección temporal (302 o 307) de la portada a otra página, Google puede seguir indexando y mostrando la portada original. Antes de decir que algo está indexado, compruébalo con la Inspección de URL.

## Google Discover y Noticias destacadas (no probado en Teletón)

Solo lo que dice la documentación oficial. No hay experiencia de Teletón en estos canales.

- **Discover** no pide marcado especial: la página tiene que estar indexada y cumplir sus políticas de contenido. Google recomienda imágenes grandes y de calidad, de al menos 1200 px de ancho y en 16:9, habilitadas con `max-image-preview:large` (WordPress y Yoast la agregan por defecto en páginas indexables, compruébalo en el código fuente), y no usar el logo como imagen. Pide títulos que reflejen el contenido, sin ciberanzuelo ni detalles exagerados o engañosos, y evitar el sensacionalismo. Su tráfico es menos predecible que el de la búsqueda: tómalo como un extra. Fuente: [Discover y tu sitio web](https://developers.google.com/search/docs/appearance/google-discover).
- **Noticias destacadas** (Top stories, a veces llamadas noticias principales): Google considera a los editores en forma automática, sin postulación. Pide contenido de calidad y cumplir las políticas de Google Noticias, que incluyen fechas y firmas claras, información sobre autores y sobre quién publica, y datos de contacto. Fuentes: [Contenido de noticias en Google](https://support.google.com/news/publisher-center/answer/9607025) y [Políticas de Google Noticias](https://support.google.com/news/publisher-center/answer/6204050).
- Search Console tiene un informe de rendimiento de Discover, que aparece solo cuando hay suficientes impresiones.

## Errores frecuentes

- Dejar el bloque EN VIVO activo después del live, o con el enlace general del canal que abre un live viejo.
- Horarios sin «hora de Chile», o una hora distinta en el sitio y en YouTube.
- Publicar la página «en vivo» el mismo día, o llegar al evento sin canal ni horario confirmados en la página.
- La cifra del cómputo solo como imagen, o en el título SEO mientras cambia.
- Esconder erratas o listas de palabras clave en la página.
- Informar la cifra de GA4 del mismo día: es provisoria y puede salir muy inflada.
- Presentar como causa probada lo que es una hipótesis.

La lista completa, con el porqué de cada punto, está en [que-no-hacer.md](que-no-hacer.md).

## Revisión profunda con varios agentes (opcional)

Úsala solo si el periodista la pide o la acepta cuando se la ofreces, por ejemplo para planificar el día del programa. Método en tres fases:

1. **Investigar en paralelo:** demanda y página de resultados de Chile (`investigar-busquedas`), documentación vigente de Google y YouTube (cada afirmación con su fuente oficial), qué puede hacer el sitio (con el equipo web: dónde va el bloque y qué se ve al cargar en el celular) y qué se puede medir.
2. **Integrar:** un solo plan con decisiones, alternativas, responsables y horas.
3. **Verificar con escépticos:** uno contrasta cada afirmación externa con la fuente primaria y otro revisa la operación real (quién activa el bloque, qué pasa si el live se atrasa, se corta o cambia de ID).

Sin la herramienta Workflow, hazlo en orden en la misma conversación o lanza subagentes, uno por investigación, y al final uno o dos verificadores. Marca cada punto como VERIFICADO o SUPUESTO.

## Archivos de apoyo

- [plantilla-youtube-live.md](plantilla-youtube-live.md): título, descripción, etiquetas, hashtags, comentario fijado y miniatura del live, antes, durante y después.
- [que-no-hacer.md](que-no-hacer.md): lo que no se hace en eventos en vivo y por qué.
- [medir-el-live.md](medir-el-live.md): de dónde llegó la audiencia (YouTube Studio), si la nota llevó gente al live (GA4) y cómo leer las cifras en días de evento.
- Skills relacionadas: `evento-recurrente`, `nota-seo`, `revisar-nota`, `investigar-busquedas`, `visibilidad-ia` e `indexacion-y-medicion`.
- En el repositorio del kit, `docs/claude-en-chrome.md` explica cómo usar Claude en Chrome con wp-admin, Search Console, GA4 y YouTube Studio.
