# Calendario de campaña para un evento que se repite

Qué hacer y cuándo, desde semanas antes de un evento que se repite cada año (Gira Teletón, entradas, programa, la Teletón) hasta días después. Las semanas son orientativas. Lo que no se mueve es el orden y una regla: cada página tiene que estar publicada e indexada antes de que suban las búsquedas.

Asigna una persona a cada rol: periodista, quien edita, equipo web, quien administra Search Console, quien administra la ficha de Google del recinto, quien administra la pauta y, en producción, quien confirma los datos.

Cómo usarlo: copia la tabla de resumen, cambia cada fila por fechas reales y pon un nombre en cada rol. Si el anuncio llega más de tres semanas antes del evento, adelanta las fases previas: todo tiene que estar listo la víspera del anuncio. Los pasos que se citan son los de la skill (SKILL.md).

## Resumen

| Cuándo | Qué | Quién |
|---|---|---|
| De 8 a 6 semanas antes | Investigar la demanda, decidir la URL y armar el mapa de búsquedas | Periodista y quien edita |
| De 6 a 3 semanas antes | Ordenar las ediciones anteriores y preparar el sitio | Periodista y equipo web |
| Antes del anuncio (a más tardar la víspera) | Borradores con URL definitiva, título de la portada (se cambia una o dos semanas antes del evento) y enlaces listos | Periodista y equipo web |
| Día del anuncio | Publicar, pedir indexación, poner avisos en las notas viejas | Periodista, con el OK de quien edita |
| Días antes del canje | Nota de entradas publicada e indexada | Periodista |
| Semana del evento | Actualizar las notas de servicio ya publicadas: dónde ver, horarios, cómo llegar, cómo donar | Periodista |
| Día del evento | Cobertura con la skill `seo-en-vivo` | Equipo de la cobertura |
| Hasta una semana después | Nota de resultado, actualizar páginas, pedir indexación | Periodista y equipo web |
| De 2 a 4 semanas después | Medir, revisar canibalización y dejar listo el año siguiente | Periodista y quien administra Search Console |

## De 8 a 6 semanas antes: investigar y decidir

Skill: `investigar-busquedas`.

- En Google Trends (Chile, un rango por año) mira cuándo empieza a subir la búsqueda y qué variantes usa la gente: con y sin tilde, con el año, con la ciudad. La página tiene que estar indexada antes de esa subida.
- En Search Console (últimos 16 meses) revisa la edición anterior: qué búsquedas trajeron visitas, qué URL se llevó cada una, qué preguntas aparecen y cómo se movió la curva día a día cerca del anuncio, del canje y del evento.
- Exporta esos datos ahora. Search Console guarda 16 meses: los de hace dos ediciones ya no están.
- Busca en Google Chile la búsqueda principal y anota quién sale arriba, con qué formato y qué le falta. Copia lo que funciona y mejóralo.
- Anota las intenciones: fechas, ciudades, artistas, horarios, si es gratis, cómo conseguir entradas, cómo ver en vivo, cómo llegar, cómo donar.
- Decide la URL (página sin año o nota por año) y el slug definitivo (paso 2).
- Arma el mapa de búsquedas: una búsqueda, una página (paso 6).

## De 6 a 3 semanas antes: ordenar el pasado y preparar el sitio

- Haz el inventario de ediciones anteriores: cada URL del mismo evento, también las muy antiguas que todavía reciben impresiones, con lo que se hará con ella (aviso, enlace, 301 o nada) y quién da el OK.
- Redacta los avisos para esas notas, listos para pegar el día del anuncio.
- Busca páginas especiales de años anteriores que sigan en Google con «EN VIVO», una cuenta regresiva o datos viejos. Si hay una página vigente equivalente, el equipo web las redirige con 301. Si no, se actualizan con un aviso. Lo mismo con direcciones de campañas anteriores que hoy redirigen de forma temporal: que pasen a 301.
- Pide al equipo web que la portada y la página del evento queden sin redirecciones temporales. Si necesita una, que quede por escrito el motivo, desde cuándo, hasta cuándo y quién la quita.
- Acuerda hasta qué día se pueden hacer cambios técnicos en el sitio antes del evento y qué cambios quedan como excepción (por ejemplo, el título de cierre).
- Si el evento es en un recinto propio, revisa su ficha de Google con quien la administra: enlace al sitio, horario, fotos, teléfono (paso 7).
- Si habrá datos estructurados de eventos, el equipo web los prepara y los valida ahora (paso 8).
- Comprueba que tienes acceso a Search Console y que la propiedad sigue verificada. Si la verificación depende de una etiqueta en la plantilla del sitio, un cambio de diseño puede borrarla: un segundo método de verificación lo evita.

## Antes del anuncio, a más tardar la víspera: borradores y enlaces

- Borradores en WordPress con su URL definitiva: nota de la Gira, nota de entradas y página «en vivo» (solo si no existe una que ya posicione). Lo que falte va «por confirmar». Usa [plantilla-nota-gira.md](plantilla-nota-gira.md) y [plantilla-nota-entradas.md](plantilla-nota-entradas.md).
- Portada (la Teletón misma): deja redactados su título SEO y su meta, sin cifras que cambian, sin emojis y sin mayúsculas sostenidas, y cámbialos una o dos semanas antes del evento.
- Página sin año: el año nuevo entra en su título SEO, su meta y su H1 solo cuando su contenido ya esté renovado, en el anuncio o antes con lo que ya sea público (paso 5).
- Enlaces internos desde la portada y las páginas con más visitas hacia la página del evento (banner o ítem de menú), listos para activarse cuando se publique, con un texto que diga lo que es: «Gira Teletón [AÑO]: fechas y ciudades». Pide lo mismo a los otros sitios de la institución.
- Material para medios con la URL oficial y el pedido de enlazarla como fuente.
- Transmisiones agendadas en YouTube con anticipación y con la URL de la página en la descripción (skill `seo-en-vivo`).
- Si habrá pauta, que apunte a la URL vigente y parta cuando la página ya esté publicada. Si habla de entradas, revisa antes la política de Google Ads (paso 10).

## Día del anuncio

- Publica en el momento del anuncio oficial, con el OK de quien edita: el sitio tiene que ser la primera fuente, no la última.
- Ese mismo día, Solicitar indexación en Search Console (una vez por URL) y aviso por IndexNow para Bing.
- Pon los avisos en las notas de años anteriores, con el OK de quien las firma o edita, y enlaza las ediciones entre sí.
- En una ventana privada, revisa el título, la fecha, los enlaces y la imagen. Revisa también la vista previa para redes con el Depurador de Facebook.
- Comparte en redes la URL definitiva.

## Antes y durante el canje de entradas

- Nota de entradas publicada e indexada días antes del canje, nunca ese mismo día.
- El día del canje, arriba de la nota, el estado con fecha y hora completas («Disponibles desde el [FECHA] a las [HORA] (hora de Chile)») y la fecha de actualización. Si se agotan, dilo al inicio y deja el resto de la información útil.
- Ese día no cambies la URL ni el título SEO.

## Semana del evento: notas de servicio

Cada nota de servicio responde una búsqueda distinta, tiene un título propio y enlaza a la página principal. Nunca dos notas con el mismo título SEO. Esta semana se actualizan, no se estrenan: una URL nueva a días del evento no alcanza a indexarse (paso 2). Las notas de servicio nuevas (horarios, cómo llegar) se publican con el anuncio o unas semanas antes del evento, o van como secciones de la página principal.

- Dónde ver: la página que ya aparece para «[EVENTO] en vivo» (por ejemplo, la portada o la página permanente), con el título «[EVENTO] [AÑO] en vivo: horarios, dónde verla y cómo donar». Si no existe ninguna, se prepara con los borradores y se publica completa unas semanas antes (skill `seo-en-vivo`).
- Horarios: siempre con «hora de Chile». En el teatro, la hora de citación de cada bloque es distinta de la hora de cada artista.
- Cómo llegar: dirección con mapa, Metro y minutos a pie, estacionamiento, accesos y accesibilidad confirmada.
- Cómo donar: enlace a la página oficial de donaciones. No crees otra página de donación que compita con ella.
- Actualiza los datos que cambian, con la fecha de actualización visible.
- Si hay datos estructurados, vuelve a validarlos en los días previos. La mañana del evento, inspecciona la página principal en Search Console con «Probar URL publicada» para confirmar que Google la ve bien.

## Día del evento

Usa la skill `seo-en-vivo`: bloque EN VIVO hacia la transmisión, títulos y descripciones del live, cifras con su hora, cierre.

Lo que no se hace ese día:

- Cambiar una URL o estrenar páginas nuevas.
- Redirigir de forma temporal la portada o la página del evento sin un acuerdo escrito previo (motivo, desde cuándo, hasta cuándo y quién la quita).
- Poner cifras que cambian minuto a minuto en el título, la meta o la imagen para redes.
- Esconder texto, erratas o listas de palabras clave.
- Mostrarle a Google algo distinto de lo que ven las personas.
- Pedir la indexación varias veces.
- Dejar por error un bloqueo de indexación o de rastreo sobre la página del evento.

## Hasta una semana después: cierre

- Nota de resultado o de cierre, publicada a mano cuando termina el programa, con título, meta e imagen para redes propios.
- Página principal: título y meta con el resultado. Al cerrar la temporada, vuelve a su título permanente, sin «en vivo».
- Notas de servicio en tiempo pasado, con un aviso de que la edición terminó.
- Pide de nuevo la indexación de las páginas que cambiaron, una vez por URL, y revisa en la Inspección de URL la fecha del último rastreo.
- Revisa todo en una ventana privada.

## De 2 a 4 semanas después: medir y preparar el año siguiente

Skill: `indexacion-y-medicion`.

- Compara en Search Console, por búsqueda, clics, impresiones, CTR y posición contra la edición anterior, con ventanas alineadas a los días del evento (las fechas cambian cada año) y no con el mismo rango del calendario.
- Revisa qué URL se llevó cada búsqueda importante. Si ganó una que no debía, corrige títulos y enlaces (paso 6).
- Para saber cómo llegó la gente desde Google, manda Search Console: GA4 con banner de cookies muestra un piso, no el total.
- Exporta los datos de esta edición antes de que se pierdan.
- Escribe las lecciones: qué título funcionó, qué preguntas aparecieron, qué faltó, qué llegó tarde. Agenda la renovación de la próxima temporada (paso 5).
- Cuando se publique la edición siguiente, cambia el aviso de estas notas por uno con enlace a la nueva.
