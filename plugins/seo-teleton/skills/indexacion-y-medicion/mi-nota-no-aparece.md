# Mi nota no aparece en Google

Guía paso a paso para periodistas. Sirve cuando una nota de teleton.cl (o de otro sitio de la institución) no aparece en Google, aparece mal o dejó de aparecer. Puedes seguirla por tu cuenta o pedirle a Claude que la haga contigo: «mi nota no aparece en Google, revísala».

Necesitas la URL exacta de la nota y acceso a Search Console con tu cuenta de trabajo. Si no tienes acceso, pídeselo a quien administra Search Console: el acceso se da sumando tu cuenta, nadie debería pasarte una contraseña.

## Antes de alarmarte

- Una nota nueva puede tardar desde horas hasta días en aparecer. Google advierte que rastrear una página puede tomar de unos días a algunas semanas.
- Que no salga con una búsqueda no significa que no esté en Google. Puede estar indexada y perder contra otras páginas, incluida una nota anterior del mismo sitio.
- Si una herramienta externa (un validador, un revisor SEO, un lector web o Claude sin navegador) recibió un error 403, no te asustes. El sitio responde con un desafío a todo lo que no es un navegador real, pero deja pasar a Google. Lo que ve Google se revisa en Search Console, como explica el paso 3.

## Paso 1: comprueba si está en Google

1. Abre Search Console con tu cuenta de trabajo y revisa, arriba a la izquierda, que estés en la propiedad del sitio de la nota.
2. Pega la URL completa en la barra de arriba, la de inspeccionar URLs. Escríbela tal como se publicó: con https, con www y con la barra final si la lleva. Si el enlace directo a una inspección da error, usa siempre esa barra.
3. Lee el mensaje principal: «La URL está en Google» o «La URL no está en Google».

Pista rápida, que no es prueba: busca en Google `site:teleton.cl` seguido de una palabra distintiva del título. Si aparece, está indexada. Si no aparece, igual puede estarlo. La fuente confiable es la inspección.

## Paso 2: entiende el estado

| Lo que dice Search Console | Qué significa | Qué haces |
|---|---|---|
| «La URL está en Google» | Está indexada. Si no aparece al buscar, el problema es de relevancia o hay otra página que se queda con esa búsqueda | Revisa título e intención con la skill nota-seo, o busca qué nota compite |
| «Google no reconoce esta URL» | Google todavía no sabe que existe. Puede pasar aunque esté en el sitemap (la lista de páginas que el sitio le entrega a Google), si Google aún no vuelve a leerlo | Enlázala desde notas con visitas y solicita indexación una vez |
| «Descubierta: actualmente sin indexar» | Google sabe que existe, pero todavía no la visita | Enlaces internos. Si es un PDF pesado, mira el paso 4 |
| «Rastreada: actualmente sin indexar» | Google la leyó y decidió no indexarla por ahora. No es un error técnico: es un juicio sobre cuánto aporta la página. En una nota de uno o dos días es normal | Espera una semana. Si sigue igual, revisa en el paso 4 el contenido propio, los duplicados y los enlaces |
| «La URL se ha marcado como "noindex"» | La página le pide a Google que no la muestre | Revisa la pestaña Avanzado de Yoast en la nota |
| «Página alternativa con etiqueta canónica adecuada» o un estado que empieza con «Duplicada» | Google tomó otra URL como la versión principal | Mira cuál es en «Seleccionada por Google como canónica» |
| «Página con redirección» | Esa URL lleva a otra | Inspecciona la URL final |
| «No se ha encontrado (404)» o «Soft 404» | No existe, o parece vacía o de error | Revisa si cambió la URL o si la página tiene contenido real |
| «El archivo robots.txt ha bloqueado la URL», «Se ha bloqueado debido a que el acceso no está permitido (403)» o «Error del servidor (5xx)» | Google no puede entrar | Escala al equipo web con una captura |

## Paso 3: mira lo que ve Google

1. En la misma inspección, pulsa «Probar URL publicada». Tarda alrededor de un minuto.
2. Si la prueba dice que la URL está disponible para Google, el acceso funciona y el problema es otro.
3. Pulsa «Ver página probada» y revisa tres cosas:
   - La captura: ¿se ve la nota, o un aviso, una pantalla de carga o una página en blanco?
   - El HTML: busca el título, una frase del cuerpo y la fecha. Lo que no está ahí, Google no lo ve.
   - «Más información»: los recursos que no cargaron y los mensajes de error.
4. En la sección de indexación, anota lo que dice en «¿Se permite el rastreo?», «Obtención de página», «¿Se permite la indexación?», «Declarada por el usuario como canónica» y «Seleccionada por Google como canónica».

Segunda opinión: la Prueba de resultados enriquecidos de Google también abre la página como Google y dice si pudo rastrearla y si cargó todos los recursos.

## Paso 4: descarta causas, con evidencia

Para cada causa, anota qué miraste y qué encontraste. Así nadie persigue la causa equivocada.

| Causa posible | Cómo se ve en Search Console | Evidencia para confirmarla o descartarla | Qué hacer | Quién |
|---|---|---|---|---|
| La nota pide no indexarse (noindex) | «¿Se permite la indexación?» dice que no | Pestaña Avanzado de Yoast en la nota: la opción de mostrarla en los resultados de búsqueda | Volver a permitirla, con el OK de quien edita | Quien edita. Si no está en Yoast, el equipo web |
| Canonical (la URL que la nota declara como su versión principal) hacia otra URL | «Declarada por el usuario como canónica» no es la URL de la nota | Campo de URL canónica en la pestaña Avanzado de Yoast (vacío significa la propia nota) | Dejarlo vacío, salvo que haya una razón | Quien edita |
| El mismo texto o PDF está en otra URL | «Seleccionada por Google como canónica» muestra otra URL, o un estado «Duplicada» | Busca en Google una frase exacta de la nota entre comillas | Dejar una sola versión y enlazarla desde las demás | Quien edita y el equipo web |
| La URL cambió | «Página con redirección» o «No se ha encontrado (404)» | Compara con la URL publicada al principio | Inspeccionar la URL final y pedir una redirección permanente si falta | Equipo web |
| Google no puede entrar | Bloqueo por robots.txt, 403 o 5xx dentro de Search Console | Captura de la inspección | Escalar | Equipo web |
| Google no ve el contenido | La captura o el HTML de la página probada no muestran el texto | Paso 3 | Escalar con la captura | Equipo web |
| Poco contenido propio | «Rastreada: actualmente sin indexar» por más de una o dos semanas | ¿Qué aporta la nota que no esté ya en otra? ¿Tiene texto propio o solo un video y dos líneas? | Darle texto propio, datos y contexto, o sumarla a una nota existente | Periodista |
| Nadie la enlaza | «Descubierta» o «Google no reconoce esta URL» | ¿La enlazan otras notas, la portada o la página del tema? | Enlazarla desde dos o tres notas con visitas y desde la página del tema | Periodista y quien edita la portada |
| PDF muy pesado | El PDF queda en «Descubierta» | Peso del archivo y si el texto se puede seleccionar | Comprimir las imágenes a resolución web, mantener la capa de texto y publicar lo clave también como página | Periodista y equipo web |
| Está indexada, pero no aparece | «La URL está en Google» | Impresiones de la nota en Search Console > Rendimiento | Es relevancia o competencia entre notas: ver las skills nota-seo e investigar-busquedas | Periodista |

Sobre los PDF: si el problema de fondo es que Google valora poco el sitio, comprimir el archivo mejora la descarga en celular, pero no resuelve la indexación.

## Paso 5: qué hacer, en orden

1. **Arregla la causa real.** Sin un cambio real, nada de lo que sigue sirve.
2. **Suma enlaces internos.** Enlaza la nota desde dos o tres notas antiguas que todavía reciben visitas y desde la portada o la página principal del tema, que Google revisa más seguido. El texto del enlace dice adónde lleva («fechas de la Gira Teletón [AÑO]»), nunca «aquí». Debe ser un enlace normal, sin nofollow (una marca que le pide a Google no seguir el enlace).
3. **Solicita indexación una sola vez.**
   - En la inspección de la URL, pulsa «Solicitar indexación».
   - Google limita las solicitudes diarias y no publica la cifra. En la práctica se agotan tras unas pocas (no probado en Teletón cómo se reparten entre sitios ni cuándo se renuevan). Úsalas en lo importante: la nota del evento, las notas clave.
   - Inspeccionar no gasta esa cuota, aunque la inspección tiene su propio límite diario por propiedad. Antes de pulsar, confirma que la URL inspeccionada es la de tu nota: un clic apurado vuelve a pedir la anterior y gasta un cupo.
   - Si aparece «Cuota superada», sigue al día siguiente. No pasa nada malo.
4. **El sitemap ya la incluye.** Yoast agrega la nota al sitemap sin que hagas nada. Reenviar el sitemap es tarea del equipo web después de cambios grandes.
5. **Bing.** Bing a veces indexa antes que Google y alimenta otros buscadores y asistentes. Si el sitio avisa por IndexNow (un aviso automático a Bing y otros buscadores cuando una página se publica o cambia), ya está. Si no, el equipo web puede avisar las URLs nuevas o cambiadas con la herramienta de IndexNow del kit. Una respuesta 200 o 202 significa que el aviso se recibió, no que la página quedó indexada.
6. **Anota la fecha y vuelve a mirar en una semana.** Si sigue igual dos o tres semanas después de corregir la causa, escala.

## Lo que no hay que hacer

- Pedir indexación muchas veces sin un cambio real. No acelera nada y gasta la cuota del equipo.
- Pulsar «Validar corrección» antes de corregir. La validación falla y hay que empezarla de nuevo.
- Publicar el mismo texto o el mismo PDF en dos URL (por ejemplo, la nota en teleton.cl y una copia en otro sitio de la institución). Google elige una y la otra queda fuera, a veces la que no querías. Lo correcto es una versión y enlaces hacia ella.
- Cambiar la URL de una nota publicada para «reiniciarla», o borrarla y volver a publicarla. Se pierde lo acumulado y el problema de fondo sigue.
- Crear notas casi vacías o rellenar con texto genérico para tener más páginas.
- Esconder palabras clave: texto del color del fondo, listas de términos al pie.
- Pedir que bajen la protección antibots del sitio para «arreglar» la indexación.
- Usar un 403 de una herramienta externa como prueba de que Google está bloqueado.
- Esperar que IndexNow, Bing, el llms.txt o los datos estructurados cambien la decisión de Google.

## Cuándo escalar al equipo web

Escala si ves:
- «El archivo robots.txt ha bloqueado la URL», «Se ha bloqueado debido a que el acceso no está permitido (403)» o «Error del servidor (5xx)» dentro de Search Console.
- Un noindex o una canonical que no puedes cambiar desde Yoast.
- La página probada sin el texto de la nota, en blanco o con un aviso.
- Una URL cambiada sin redirección permanente.
- Muchas notas a la vez con el mismo problema.
- Un sitemap en «No se ha podido obtener» por más de unos días, o una propiedad que perdió la verificación.

Mándale:
- La URL exacta.
- El estado tal como aparece, con captura de la inspección y de la página probada.
- Desde cuándo pasa y qué ya hiciste, con fechas.

No mandes contraseñas ni capturas con datos personales.

## Revisión profunda de un sitio que no entra a Google (opcional)

Para casos difíciles: un subsitio completo fuera de Google, muchas notas con el mismo estado o semanas sin respuesta. Pídele a Claude una «revisión profunda con varios agentes». Si prefieres no usar varios agentes, Claude hace los mismos pasos uno tras otro.

1. **Cuatro líneas de investigación,** en paralelo, cada una con su evidencia:
   - **Acceso.** Qué responde cada parte del sitio: la página, robots.txt, el sitemap, los PDF y las imágenes. Separa «una herramienta recibió el desafío antibots», que es lo esperable, de «hay un noindex real o un error del servidor». La prueba de lo que recibe Google está en Search Console: la Inspección de URL y Ajustes > Estadísticas de rastreo > Respuestas del rastreo.
   - **Contenido en el HTML.** Cuánto texto propio trae el HTML que entrega el servidor, si todas las secciones están ahí o solo aparecen al hacer clic, si una pantalla de carga tapa el contenido. Veredicto: contenido sustancial o delgado.
   - **Duplicados y PDF.** Si el mismo texto o el mismo PDF ya está publicado en otra URL, cuánto pesa el PDF, si tiene capa de texto o son imágenes escaneadas, si está en el sitemap.
   - **Search Console y documentación oficial.** Estado y fecha de primera detección en el informe de páginas, Estadísticas de rastreo, informe Enlaces, Acciones manuales, Problemas de seguridad, Retiradas e historial de Rendimiento. Y qué dice la documentación de Google sobre ese estado.
2. **Síntesis.** Una tabla con cada causa candidata, por qué se descarta o no y con qué evidencia, y las causas que quedan, con una probabilidad aproximada. Search Console no informa juicios de calidad, así que parte de la duda solo se resuelve probando.
3. **Verificación escéptica.** Por cada hipótesis, dos revisores que parten suponiendo que es falsa: uno mira la evidencia y otro el mecanismo (¿puede esa causa producir este estado?).
4. **Plan.** Acciones con responsable y esfuerzo, y métricas de éxito en Search Console: páginas indexadas, «La URL está en Google» en la inspección, impresiones varias semanas seguidas y Estadísticas de rastreo sin 403 ni 5xx. Fija una fecha de decisión, unas seis semanas después del cambio. Si no entra nada, se evalúa otra estructura (por ejemplo, una sección dentro del sitio principal) en vez de esperar sin fin.

Guarda la evidencia el mismo día: exporta o captura el informe de páginas y las Estadísticas de rastreo, que muestran solo una ventana corta de tiempo.

## Ejemplo de diagnóstico (caso tipo)

Un micrositio nuevo queda fuera de Google con «Rastreada: actualmente sin indexar». La primera sospecha suele ser la protección antibots, porque las herramientas externas reciben 403. Search Console puede decir otra cosa: rastreo permitido, obtención de página correcta, indexación permitida, la canonical elegida por Google es la propia URL y no hay ningún 403 en las estadísticas de rastreo. Que Bing sí lo tenga indexado no anticipa la decisión de Google: cada buscador decide por su cuenta qué indexar.

En casos así, la causa suele estar en el contenido: una sola URL con texto (las demás secciones solo aparecen al hacer clic), poco texto propio y contenido que ya está publicado en otra URL, a veces el mismo PDF. El plan: darle a cada sección su propia URL con texto propio y fecha visible, sacar del sitemap el PDF duplicado, enlazar las secciones desde el sitio principal, solicitar indexación una sola vez por URL y revisar a las dos, cuatro y seis semanas.

## Fuentes oficiales

- Herramienta de inspección de URLs: https://support.google.com/webmasters/answer/9012289?hl=es
- Informe de indexación de páginas: https://support.google.com/webmasters/answer/7440203?hl=es
- Pedir a Google que vuelva a rastrear las URLs: https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=es
- Informe de estadísticas de rastreo: https://support.google.com/webmasters/answer/9679690?hl=es
- IndexNow, preguntas frecuentes: https://www.indexnow.org/faq
