---
name: visibilidad-ia
description: "Ayuda a que ChatGPT, Gemini, Perplexity, Copilot y las vistas creadas con IA de Google (AI Overviews) encuentren y citen bien a Teletón, sin mezclar años ni inventar datos. Para periodistas, revisa o reescribe una nota para que sea citable (respuesta directa al inicio, fechas completas, año en título y slug, autor y fechas visibles, preguntas como subtítulos, nombres consistentes de la institución, avisos en notas antiguas) y enseña a vigilar qué responden las IA. Para el equipo web, cubre datos estructurados (NGO, WebSite, NewsArticle, Event, BroadcastEvent), llms.txt, rastreadores de IA en robots.txt, contenido legible sin JavaScript y verificación en Bing. Se pide con frases como 'que la IA cite bien esta nota', 'ChatGPT da datos viejos de la Gira', 'la IA confunde el año', 'el resumen de IA de Google dice algo malo', 'hazla citable', 'revisa el llms.txt' o 'qué bots de IA dejamos entrar'."
---

# Visibilidad en IA: que las IA encuentren y citen bien a Teletón

Esta skill trabaja en tres niveles: la nota (lo que hace el periodista), la vigilancia (preguntarles a las IA qué dicen de Teletón y corregir las páginas cuando se equivocan) y el sitio (lo que hace el equipo web).

## Qué es la citabilidad

Una nota es citable cuando un asistente de IA puede tomar un párrafo suelto, ponerlo en su respuesta y que siga siendo verdadero y comprensible sin el resto de la página. Para eso el párrafo dice qué pasa, cuándo (fecha completa, con año), dónde, quién lo afirma y de dónde sale el dato.

Revisa siempre tres cosas, en este orden:

1. **¿La encuentran?** La página está indexada en Google y en Bing, y lo importante está escrito como texto en el HTML.
2. **¿La entienden?** Respuesta al inicio, subtítulos claros, nombres consistentes y datos estructurados que dicen lo mismo que el texto.
3. **¿La eligen para citar?** Tiene datos propios, fechados, con fuente, firmados y al día.

Cuando el periodista pregunte por "trucos para la IA", explícale que Google no pide nada especial para sus vistas creadas con IA (AI Overviews) ni para el Modo IA (AI Mode): la página tiene que estar indexada y poder mostrarse con un fragmento en la búsqueda normal, y el sitio tiene que estar incluido en el ajuste de IA generativa de Search Console. Optimizar para eso sigue siendo SEO. Ninguna técnica garantiza que una IA cite la nota.

## Cuándo usarla

- Una nota debería ser la fuente de una respuesta ("cuándo es", "dónde ver", "cómo participar") y hay que dejarla citable.
- Una IA da un dato viejo, mezcla años, corre una fecha o cita otro sitio en vez de teleton.cl.
- Se acerca un evento anual (Gira Teletón, Teatro Teletón, el cierre en el Estadio Nacional, la Teletón del año) y hay notas de años anteriores que pueden confundir.
- El equipo web revisa datos estructurados, llms.txt, robots.txt o la protección antibots.

Deriva a otra skill del kit cuando corresponda:

- Optimizar la nota completa y dejar la ficha para WordPress: [nota-seo](../nota-seo/SKILL.md).
- Revisión general de un borrador o de una nota publicada: [revisar-nota](../revisar-nota/SKILL.md).
- URL con año o sin año, calendario y avisos de eventos que se repiten: [evento-recurrente](../evento-recurrente/SKILL.md).
- Página o nota en vivo y el live de YouTube: [seo-en-vivo](../seo-en-vivo/SKILL.md).
- La nota no aparece, Search Console, Bing, IndexNow, GA4: [indexacion-y-medicion](../indexacion-y-medicion/SKILL.md).
- Qué pregunta la gente y con qué palabras: [investigar-busquedas](../investigar-busquedas/SKILL.md).

## Qué pedirle al periodista

- El texto de la nota o su URL. Para leer teleton.cl usa Claude en Chrome con la sesión de la persona: el sitio responde con un desafío antibots a los lectores automáticos y puede dar 403. Si Claude en Chrome no está disponible, pide que pegue el texto o el HTML.
- El año, las fechas y las horas confirmadas, y la fuente de cada cifra (comunicado de prensa, memoria anual, sitio de transparencia).
- Las URL de notas de años anteriores sobre el mismo tema, si existen.
- Para vigilar las IA: las preguntas que haría la gente. Si no las tiene, propón las de la sección de vigilancia o usa `investigar-busquedas`.

## Nivel 1: la nota (periodista)

Revisa la nota contra esta lista. Por cada punto que falla, entrega el texto corregido, no solo el diagnóstico.

1. **Respuesta en las dos primeras frases.** Qué, cuándo, dónde y cómo participar, antes del contexto. Es el trozo que la IA más toma.
2. **Fechas completas.** Día de la semana, número, mes y año: "el sábado [DÍA] de [MES] de [AÑO]". Si hay un día relativo, pon la fecha al lado ("mañana, [DÍA DE LA SEMANA] [DÍA] de [MES]") o elimínalo. Nunca dos días relativos en la misma oración. La nota se lee días después y la IA la cita fuera de contexto: en pruebas con un asistente de IA, las fechas relativas terminaban corridas en un día.
3. **Hora con zona.** "a las [HORA], hora de Chile continental". Sin la zona, la IA puede dar horarios de otro país. Si el evento es en una región con horario distinto en invierno (Aysén o Magallanes), di la hora local.
4. **Año en título, H1 y slug de lo que es anual.** Una nota sin año en el título ni en el slug puede aparecer en una respuesta de IA como si fuera la del año en curso: pasó con una nota de la Gira de un año anterior, que una vista creada con IA de Google presentó como la Gira del año vigente. Si el equipo decidió una página permanente sin año (ver `evento-recurrente`), su primer párrafo debe decir a qué año corresponde y cuándo se actualizó.
5. **Autor y fechas visibles.** La firma escrita igual en la nota, en la página de autor y en los metadatos. Fecha de publicación visible y, si cambió algo de fondo, una línea "Actualizado el [FECHA]: [qué cambió]". No muevas la fecha si no cambió el contenido.
6. **Preguntas como subtítulos, con respuestas que se sostienen solas.** Subtítulo H2 con la pregunta real ("¿Dónde ver la Teletón [AÑO] en vivo?") y una primera frase que responde completa y repite el sujeto: "La Teletón [AÑO] se transmite por...", no "Se transmite por..." ni "Ahí...". Cada sección debe poder citarse sola (práctica general, su efecto no se midió en Teletón).
7. **Datos concretos con fuente y año.** "Según [FUENTE], en [AÑO]...". Una cifra sin año es la que la IA mezcla con la de otro año. Si un dato no está confirmado, se omite o se marca pendiente. Nunca se completa con datos de otro año.
8. **Nombres consistentes.** En la primera mención, "Teletón Chile" o "Fundación Teletón", según se hable de la campaña o de la institución, y después "Teletón". Hay Teletón en otros países, y el "Chile" evita que la IA las mezcle. Los eventos van con su nombre oficial y su año: "Gira Teletón [AÑO]", "Teatro Teletón", "Teletón [AÑO]". Siempre con tilde. Lenguaje institucional: "niñas, niños y jóvenes", "personas con discapacidad".
9. **Cifras propias que otros quieran citar.** Una página estable con datos propios, fechados y con fuente suele ser lo que más citan la prensa y las IA, siempre que se difunda (práctica general, no probado en Teletón). Enlaza la fuente oficial en vez de repetir la cifra con otro redondeo, y usa el mismo redondeo en todo el sitio.
10. **Corregir donde se citó.** Si cambia un dato, actualiza la misma nota con la línea "Actualizado el...". Si el tema sigue en una nota nueva, enlázala desde la antigua, al inicio.
11. **Aviso en notas obsoletas.** Al comienzo de la nota antigua: "Esta nota es de [AÑO]. La información de [EVENTO] [AÑO VIGENTE] está en [enlace]." No borres la nota: tiene enlaces e historia. El detalle está en `evento-recurrente`.
12. **Lo importante, en texto.** Programa, horarios, lugares y cómo participar escritos en la nota, no solo en una imagen, un PDF, un video o un carrusel. Lo que no está en texto, la IA no lo puede citar.
13. **Nada oculto.** Ni texto blanco sobre blanco ni listas de palabras clave al pie. Google lo trata como engaño. Si una búsqueda importa ("en vivo", "cómputo"), se gana con una sección visible que la responda, publicada con tiempo para que se indexe.

Ejemplo de reescritura (FICTICIO):

- Antes: "Este sábado la Gira llega a la ciudad con un gran show. Será a las 19 horas en la plaza."
- Después: "La Gira Teletón [AÑO] llega a [CIUDAD] el sábado [DÍA] de [MES] de [AÑO], con una jornada gratuita desde las 19:00, hora de Chile continental, en [RECINTO]."

## Nivel 2: vigilar lo que dicen las IA

No existe una herramienta oficial que muestre qué responde cada IA sobre Teletón. Se hace a mano y con método:

1. Arma un set de 5 a 10 preguntas como las haría una persona en Chile, con y sin año. Por ejemplo: "¿Cuándo es la Teletón?", "¿Cuándo es la Teletón [AÑO]?", "¿Dónde ver la Teletón en vivo?", "¿Cuándo pasa la Gira Teletón por [CIUDAD]?", "¿Cómo conseguir entradas para el Teatro Teletón?", "¿Qué es la Fundación Teletón?". La pregunta sin año es la que destapa la confusión de años.
2. Pregunta en una sesión nueva y sin historial: chat temporal, o ventana privada sin iniciar sesión, con la búsqueda web activada. El historial y la memoria de la cuenta cambian las respuestas. Para las vistas creadas con IA y el Modo IA de Google, usa una ventana privada.
3. Repite cada pregunta al menos dos veces y en varias herramientas (ChatGPT, Gemini, Perplexity, Copilot y Google). Las respuestas varían según la persona, el momento y el modelo.
4. Anota fecha y hora, herramienta y modo, pregunta exacta, resumen de la respuesta, fuentes citadas (URL) y el error.
5. Mira qué fuente citó. Si es una nota vieja de Teletón, el arreglo está en esa nota. Si es otro sitio con un dato equivocado, refuerza el dato correcto en la nota de Teletón, con fuente y fecha.
6. Repite antes de cada evento grande (una semana antes y el día anterior) y una vez al mes el resto del año.

Corregir a la IA dentro del chat no sirve: solo cambia esa conversación. Lo que cambia las respuestas para todos es corregir las páginas que la IA lee.

Las preguntas las hace el periodista a mano, siguiendo los pasos 2 y 3, y te pega las respuestas con sus fuentes: tú las clasificas y propones los arreglos. No uses Claude en Chrome para preguntarle a ChatGPT, Gemini, Perplexity o Copilot: algunos de esos servicios prohíben en sus términos extraer respuestas de forma automática, y Claude en Chrome usa la sesión abierta de la persona, no una ventana privada. En esas herramientas no se pegan borradores sin publicar ni datos de pacientes o familias.

| Lo que hizo la IA | Arreglo |
|---|---|
| Presentó una nota de otro año como la vigente | Aviso al inicio de la nota antigua con enlace a la vigente, y año en título, H1 y slug de la nueva |
| Mezcló cifras de dos años | Año y fuente junto a cada cifra y, si el sitio tiene llms.txt, pedirle al equipo web que revise su sección "Notas para citar correctamente" |
| Corrió la fecha un día | Fecha completa en vez de "mañana" o "este sábado" |
| Dio horarios de otro país o mezcló la Teletón de otro país | "Hora de Chile continental" y "Teletón Chile" en la primera mención |
| Citó otro sitio con un dato malo | Dato correcto, con fuente y fecha, en la primera frase de la sección que responde, y pedir la indexación (`indexacion-y-medicion`) |
| No citó a teleton.cl | Revisar si hay una página de Teletón que responda esa pregunta en sus dos primeras frases. Si no la hay, ese es el contenido que falta |

Datos oficiales que sí existen. Confirma en la cuenta que aparezcan antes de citarlos en un informe:

- **Search Console:** el "Informe de rendimiento de IA generativa (Búsqueda)" muestra clics, impresiones y CTR en las vistas creadas con IA y el Modo IA, por página, país, dispositivo y fecha. No muestra las consultas y puede no aparecer si el sitio tiene pocas impresiones.
- **Bing Webmaster Tools:** el informe "AI Performance", en versión preliminar desde febrero de 2026, muestra cuántas veces se citó el sitio en Copilot, en los resúmenes con IA de Bing y en algunos servicios asociados, qué páginas y con qué búsquedas de respaldo (grounding queries). No muestra clics (no probado en Teletón).
- **GA4:** el canal predeterminado "Asistente de IA" agrupa las visitas desde asistentes como ChatGPT, Gemini o Copilot. Las visitas que llegan desde las vistas creadas con IA (en la ayuda de GA4, "Visión general creada por IA") y el Modo IA de Google cuentan como búsqueda orgánica, no en ese canal.

Al leer estas cifras: si en un evento suben las impresiones y bajan los clics, puede ser que la IA respondió directamente. Dilo como causa probable, no probada.

## Nivel 3: el sitio (equipo web)

El periodista no cambia nada de esto. Tu trabajo es explicarle qué pedir y entregarle una lista para el equipo web. El detalle técnico está en los archivos de apoyo.

1. **Inclusión en Search Console.** En Ajustes > IA generativa en la Búsqueda, el sitio debe estar incluido. Si se excluye, no aparece en las vistas creadas con IA ni en el Modo IA.
2. **Datos estructurados.** Yoast ya genera WebSite, WebPage, Organization, Article y BreadcrumbList. Conviene completar en Yoast el nombre alternativo (`alternateName`) y los perfiles oficiales de la organización (`sameAs`). Event y BroadcastEvent no los genera Yoast: requieren al equipo web o un plugin. Solo datos visibles en la página y ciertos. Se validan antes y después de publicar con la Prueba de resultados enriquecidos (Rich Results Test) y con validator.schema.org. Ver [json-ld-ejemplos.md](json-ld-ejemplos.md).
3. **llms.txt.** Opcional. Google dice que no necesita archivos especiales para IA y su efecto en otras IA no está probado. Sirve como ficha oficial ordenada y con notas para citar bien. Si se publica, se mantiene al día. Ver [plantilla-llms-txt.md](plantilla-llms-txt.md).
4. **Rastreadores de IA.** El robots.txt bloquea solo rutas privadas. La protección antibots deja pasar a los bots verificados de buscadores y redes sociales, y a los de búsqueda de IA si la institución quiere que la citen. Ver [rastreadores-ia.md](rastreadores-ia.md).
5. **Contenido legible sin JavaScript.** Lo importante debe venir en el HTML que entrega el servidor, porque varios rastreadores de IA no ejecutan JavaScript. Si una landing se dibuja con JavaScript, la solución completa es que el servidor entregue el HTML. Como mínimo, un `<noscript>` veraz con el H1, el texto principal y los enlaces: no es cloaking si dice lo mismo que la página y solo aparece cuando el JavaScript no corre. Para probar, abre el código fuente de la página (clic derecho, "Ver código fuente de la página") y busca la frase clave.
6. **Un canonical único y correcto.** Nunca hacia una URL que da 404, porque puede sacar la página de Google. Al migrar una página, el mismo origen se cambia a la vez en canonical, og:url, og:image, JSON-LD y llms.txt.
7. **Bing e IndexNow.** Sitio verificado en Bing Webmaster Tools, con su sitemap. Según las pautas para webmasters de Bing, lo que Bing rastrea e indexa es lo que muestra en su buscador y en Copilot, y OpenAI dice que la búsqueda de ChatGPT a veces trabaja con otros buscadores. IndexNow avisa a Bing apenas se publica o cambia una nota (Google no lo usa). Ver `indexacion-y-medicion` y la carpeta herramientas/indexnow/ del kit.
8. **Enlaces externos rastreables.** Enlaces reales `<a href>`, sin `nofollow` hacia los sitios propios de Teletón, con `rel="noopener"` y sin `noreferrer` para que el destino vea de dónde llegó la visita, y `target="_blank"` solo en enlaces externos. Los enlaces a empresas auspiciadoras, o los que aparecen por un acuerdo de auspicio o publicidad, llevan `rel="sponsored"` (o `nofollow`), como piden las políticas de spam de Google.
9. **Zona horaria de WordPress en Santiago** (Ajustes > Generales). Si no, las horas de publicación y de los datos estructurados salen corridas.
10. **Verificar en producción.** Código fuente de la página publicada, búsqueda con site: y la herramienta Inspección de URLs de Search Console. Lo que no está en el código publicado no existe para los buscadores: un JSON-LD, un llms.txt o un `<noscript>` preparados aparte pueden quedar fuera si la página se monta en una plantilla del CMS que solo emite el marcado de Yoast, o en un cambio de plantilla. Revísalo después de cada publicación y de cada cambio de plantilla.

## Qué entregar

Para una nota, en este formato:

```
## Citabilidad: [TÍTULO DE LA NOTA]

Veredicto: lista para citar / necesita cambios / riesgo de confusión de años

### Cambios propuestos (en orden de impacto)
| # | Dónde | Hoy dice | Propuesta | Por qué (una frase) |

### Datos por confirmar
- [dato]: falta [fuente o confirmación]. Mientras tanto se omite.

### Notas antiguas que pueden confundir a la IA
- [URL]: aviso sugerido al inicio: "..."

### Para el equipo web (solo si aplica)
- [pedido concreto, en lenguaje simple]
```

Para la vigilancia, una tabla con: Fecha y hora | Herramienta y modo | Pregunta | Qué respondió (resumen) | Fuentes citadas | Error | Arreglo propuesto.

Para una revisión del sitio, una lista con cada punto del nivel 3 marcado como OK, falta o no verificado, y cómo se comprobó.

## Reglas de oro

- Trabaja sobre un borrador o una copia. No publiques, programes ni cambies una nota publicada sin el OK explícito de quien la firma o la edita.
- No afirmes datos que no estén confirmados por prensa o por la fuente oficial. Si falta un dato, se omite o se marca pendiente.
- Verifica como lo ve el público: ventana privada y sin sesión. El sitio puede mostrar por un rato una copia guardada.
- No pegues datos de pacientes o familias que no estén publicados y autorizados, ni en la nota ni en las herramientas de IA.
- Los datos estructurados y el llms.txt dicen solo lo que dice la página. Nunca una fecha, un canal o una cifra sin confirmar.
- Ningún cambio garantiza una cita. No lo prometas.
- robots.txt, la protección antibots, las plantillas y los plugins son del equipo web. El periodista pide, no cambia.

## Errores frecuentes

- "Este sábado" o "mañana" sin la fecha al lado.
- Nota anual sin año en el título o en el slug.
- Cambiar solo el año de una nota vieja sin renovar el contenido.
- Una misma cifra con dos redondeos distintos en el sitio.
- Datos estructurados con una fecha distinta a la del texto.
- Creer que el llms.txt o los datos estructurados posicionan solos. Ayudan a entender la página, no reemplazan el contenido.
- Confundir los controles: Google-Extended no saca al sitio de las vistas creadas con IA (eso es el ajuste de Search Console) y bloquear GPTBot no lo saca de la búsqueda de ChatGPT (eso depende de OAI-SearchBot).
- Leer un 403 de una herramienta externa como un bloqueo de Google. Se comprueba en Search Console con Inspección de URLs y "Probar URL publicada".
- Marcar un evento "paraguas" con fechas supuestas.

## Archivos de apoyo

- [plantilla-llms-txt.md](plantilla-llms-txt.md): llms.txt para una campaña o evento y para un informe o memoria anual, con notas para citar correctamente.
- [rastreadores-ia.md](rastreadores-ia.md): user-agents de buscadores y de IA, robots.txt de ejemplo y la advertencia sobre la protección antibots.
- [json-ld-ejemplos.md](json-ld-ejemplos.md): NGO, WebSite, NewsArticle, Event y BroadcastEvent con marcadores, y cómo validarlos.
- En el repositorio del kit: docs/claude-en-chrome.md (leer el sitio, Search Console y GA4 con la sesión de la persona), docs/privacidad-y-buenas-practicas.md y docs/herramientas-de-terceros.md (la herramienta opcional geo para auditorías de sitio, que lee el sitio desde fuera y también puede recibir el 403 de la protección antibots).

## Fuentes oficiales (revisadas en diciembre de 2026)

- Google, guía sobre las funciones de IA generativa en la Búsqueda: https://developers.google.com/search/docs/appearance/ai-features
- Search Console, informe de rendimiento de IA generativa: https://support.google.com/webmasters/answer/16984139?hl=es-419
- Search Console, control de la IA generativa de la Búsqueda: https://support.google.com/webmasters/answer/16908024?hl=es-419
- Bing, AI Performance en Bing Webmaster Tools: https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview
- GA4, grupo de canales predeterminado: https://support.google.com/analytics/answer/9756891?hl=es-419
- OpenAI, búsqueda web en ChatGPT y requisitos para los sitios: https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt
- Google, políticas de spam (texto oculto, cloaking y enlaces de auspicio): https://developers.google.com/search/docs/essentials/spam-policies
