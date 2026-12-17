# Rastreadores de buscadores y de IA: quién es quién y un robots.txt de ejemplo

Este archivo es para el equipo web y para quien decide qué bots entran al sitio. El periodista no cambia el robots.txt ni la protección antibots: solo pide.

Los nombres se revisaron en la documentación oficial de cada empresa en diciembre de 2026. Para los bots de vista previa de X, LinkedIn y WhatsApp no hay una página oficial verificable: la nota bajo la tabla lo explica. Las empresas agregan y renombran bots seguido: revisa las fuentes del final antes de cada temporada de campaña.

## Cuatro familias de bots

1. **Buscadores.** Rastrean e indexan para mostrar resultados. Las vistas creadas con IA (AI Overviews) y el Modo IA de Google usan el mismo rastreo de Googlebot. Si se bloquean, el sitio desaparece del buscador.
2. **Búsqueda de IA.** Indexan para que un asistente pueda citar y enlazar el sitio en sus respuestas. Si se bloquean, el asistente deja de citarlo o lo cita menos.
3. **Navegación pedida por una persona.** Entran cuando alguien le pide a un asistente que abra o lea una página. Como lo pidió una persona, varios no siguen el robots.txt.
4. **Entrenamiento.** Reúnen contenido para entrenar modelos de IA. Bloquearlos no saca al sitio de las búsquedas de esas empresas, según su propia documentación. Algunos son solo "tokens de control": no rastrean, sino que deciden cómo se usa lo que otro bot ya rastreó.

Aparte están los bots de **vista previa en redes sociales**, que arman la tarjeta con título e imagen cuando alguien comparte un enlace.

## Lista comentada

| Token (nombre en robots.txt) | Empresa | Familia | Para qué sirve | ¿Sigue robots.txt? |
|---|---|---|---|---|
| `Googlebot` | Google | Buscador | Búsqueda de Google, incluidas las vistas creadas con IA y el Modo IA | Sí |
| `Googlebot-Image`, `Googlebot-Video`, `Googlebot-News` | Google | Buscador | Imágenes, videos y noticias en Google | Sí |
| `Google-Extended` | Google | Token de control | No rastrea. Decide si Google usa lo ya rastreado para entrenar sus modelos y para fundamentar respuestas en sus productos de IA generativa que no son la Búsqueda. No afecta la inclusión ni el ranking en la Búsqueda | Se usa solo en robots.txt |
| `Google-Agent` | Google | Pedida por una persona | Agentes alojados en Google que navegan y hacen acciones por encargo de una persona | Por lo general no |
| `bingbot` | Microsoft | Buscador | Bing. Según las pautas para webmasters de Bing, lo que Bing rastrea e indexa es lo que muestra en su buscador y en Copilot | Sí |
| `OAI-SearchBot` | OpenAI | Búsqueda de IA | Que el sitio aparezca y se cite en las respuestas con búsqueda de ChatGPT. Si se bloquea, el sitio sale de esas respuestas, aunque puede seguir apareciendo como enlace de navegación. OpenAI dice que los cambios tardan cerca de 24 horas | Sí |
| `ChatGPT-User` | OpenAI | Pedida por una persona | Visitas que ChatGPT hace cuando una persona se lo pide. No decide si el sitio aparece en la búsqueda | Puede que no |
| `GPTBot` | OpenAI | Entrenamiento | Contenido que puede usarse para entrenar los modelos de OpenAI | Sí |
| `Claude-SearchBot` | Anthropic | Búsqueda de IA | Mejorar los resultados de búsqueda de Claude | Sí |
| `Claude-User` | Anthropic | Pedida por una persona | Visitas cuando una persona le pregunta algo a Claude | Sí, según Anthropic |
| `ClaudeBot` | Anthropic | Entrenamiento | Contenido que puede usarse para entrenar los modelos de Anthropic | Sí |
| `PerplexityBot` | Perplexity | Búsqueda de IA | Que el sitio aparezca y se enlace en las respuestas de Perplexity. Perplexity dice que no lo usa para entrenar modelos base | Se controla con robots.txt |
| `Perplexity-User` | Perplexity | Pedida por una persona | Visitas cuando una persona hace una pregunta en Perplexity | Por lo general no |
| `Applebot` | Apple | Buscador | Búsquedas de Spotlight, Siri y Safari. Apple dice que lo rastreado también puede servir para entrenar sus modelos, salvo que se bloquee Applebot-Extended | Sí |
| `Applebot-Extended` | Apple | Token de control | No rastrea. Decide si Apple usa lo rastreado por Applebot para entrenar sus modelos. No afecta la búsqueda | Se usa solo en robots.txt |
| `meta-webindexer` | Meta | Búsqueda de IA | Indexar contenido para las respuestas de la IA de Meta, para poder citarlo y enlazarlo | Se controla con robots.txt |
| `meta-externalagent` | Meta | Entrenamiento | Entrenar modelos de IA o mejorar productos indexando contenido | Se controla con robots.txt |
| `meta-externalfetcher` | Meta | Pedida por una persona | Traer enlaces puntuales que pide una persona | Puede saltárselo |
| `Amzn-SearchBot` | Amazon | Búsqueda de IA | Búsquedas en productos de Amazon, como Alexa. Amazon dice que no lo usa para entrenar modelos | Sí |
| `Amzn-User` | Amazon | Pedida por una persona | Información en vivo para responder a una persona, por ejemplo en Alexa | Puede que no siga todas las reglas |
| `Amazonbot` | Amazon | Entrenamiento y productos | Mejorar productos y servicios. Puede usarse para entrenar sus modelos de IA | Sí |
| `CCBot` | Common Crawl | Archivo abierto | Archivo público de la web. Lo usan investigadores y empresas, y se ha usado mucho para entrenar modelos de IA | Se puede bloquear con robots.txt |
| `facebookexternalhit` | Meta | Vista previa en redes | Arma la tarjeta (título, descripción, imagen) cuando alguien comparte un enlace en las plataformas de Meta | Puede saltárselo en revisiones de seguridad |
| `Twitterbot` | X | Vista previa en redes | Tarjeta del enlace en X | No confirmado |
| `LinkedInBot` | LinkedIn | Vista previa en redes | Tarjeta del enlace en LinkedIn | No confirmado |
| User-agent que empieza con `WhatsApp` | WhatsApp | Vista previa en redes | Vista previa del enlace en WhatsApp | No confirmado |

Notas:

- OpenAI también documenta `OAI-AdsBot`, que solo visita páginas enviadas como anuncios en ChatGPT.
- Anthropic usa `Claude-Agent` para identificar los navegadores alojados por Anthropic que Claude usa por encargo de personas (https://support.claude.com/en/articles/18234133).
- Google tiene otros rastreadores (`GoogleOther`, `Google-CloudVertexBot` y más) que no afectan la Búsqueda. No hace falta nombrarlos en el robots.txt.
- Copilot no tiene un rastreador propio documentado: usa lo que rastrea e indexa Bing.
- Para X, LinkedIn y WhatsApp no hay una página oficial verificable como las de las demás empresas: los nombres de la tabla son los que aparecen en los registros de visitas (no probado en Teletón).

## Qué conviene permitir

- **Buscadores** (Googlebot, bingbot, Applebot): siempre.
- **Búsqueda de IA** (OAI-SearchBot, Claude-SearchBot, PerplexityBot, meta-webindexer, Amzn-SearchBot): sí, si la institución quiere que las IA la citen con enlace, que es el objetivo de esta skill.
- **Pedida por una persona:** el robots.txt casi no los frena. Si la protección antibots los bloquea, el asistente no puede abrir la página que una persona le pidió y responde con otra fuente.
- **Entrenamiento y tokens de control** (GPTBot, ClaudeBot, meta-externalagent, Amazonbot, CCBot, Google-Extended, Applebot-Extended): es una decisión institucional, no del periodista. Según su documentación, bloquearlos no saca al sitio de las búsquedas de esas empresas. Ojo con Google-Extended: también decide si el contenido sirve para fundamentar respuestas en productos de IA de Google que no son la Búsqueda, así que bloquearlo puede restar presencia en esos productos (Google no los nombra en su página).
- Para un sitio de transparencia o una memoria anual, que existe para ser leído y citado, lo coherente es permitirlos todos.

## Cómo lee un bot el robots.txt

- Un bot que encuentra un grupo con su nombre sigue solo ese grupo e ignora el de `*`. Por eso, si se declara un grupo para los bots de IA, hay que repetir ahí las rutas privadas.
- El nombre del bot no distingue mayúsculas de minúsculas. Las rutas sí.
- Cuando dos reglas chocan, gana la de ruta más larga. Por eso `Allow: /wp-admin/admin-ajax.php` le gana a `Disallow: /wp-admin/`.
- El robots.txt es público. No pongas rutas secretas: lo privado se protege con contraseña.
- Bloquear el rastreo no saca una página de Google si otros sitios la enlazan. Para eso se usa `noindex`, y el bot tiene que poder leer la página para ver esa etiqueta.
- Los cambios pueden tardar alrededor de un día en notarse, porque los bots guardan el archivo por un rato.

## robots.txt de ejemplo

Bloquea solo rutas privadas y deja todo lo demás abierto a buscadores y a asistentes de IA. Reemplaza los marcadores. Las rutas de WordPress son las habituales: confírmalas con el equipo web.

```
# robots.txt de [DOMINIO]
# Bloquea solo rutas privadas. Todo lo demás queda abierto a buscadores y asistentes de IA.
# Este archivo es público: no listes aquí rutas secretas, protégelas con contraseña.

User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
Disallow: [RUTA PRIVADA 1]
Disallow: [RUTA PRIVADA 2]

# Bots de IA declarados de forma explícita (búsqueda, navegación pedida por personas y entrenamiento).
# Un bot que encuentra su propio grupo ignora el grupo "*", por eso se repiten las rutas privadas.
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: GPTBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: ClaudeBot
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: meta-webindexer
User-agent: meta-externalagent
User-agent: Amzn-SearchBot
User-agent: Amazonbot
User-agent: CCBot
Allow: /
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
Disallow: [RUTA PRIVADA 1]
Disallow: [RUTA PRIVADA 2]

Sitemap: [URL DEL SITEMAP]
```

Declarar los bots de IA no es obligatorio: si no aparecen, siguen el grupo `*`. Se declaran para dejar la decisión por escrito y poder cambiar uno sin tocar los demás. En sitios con Yoast, el sitemap suele estar en [URL OFICIAL]/sitemap_index.xml.

### Variante: permitir la búsqueda y bloquear el entrenamiento

Solo si la institución lo decide. Saca de la lista anterior los bots de entrenamiento y los tokens de control, y agrega este grupo. Ojo: si un bot queda nombrado en los dos grupos, sus reglas se suman y el `Allow: /` le gana al `Disallow: /`, así que el bloqueo no funciona.

```
# Entrenamiento de modelos de IA: bloqueado por decisión institucional.
# La búsqueda de esas empresas sigue permitida en el grupo anterior.
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: meta-externalagent
User-agent: Amazonbot
User-agent: CCBot
Disallow: /
```

### Cómo comprobarlo

- Abre [URL OFICIAL]/robots.txt en una ventana privada y revisa que sea el archivo esperado.
- En Search Console, el informe de robots.txt (en Ajustes) muestra qué archivo encontró Google, cuándo lo leyó y si tiene errores.
- Con Inspección de URLs y "Probar URL publicada", confirma que Googlebot puede leer una página clave.

## La protección antibots del sitio

El robots.txt es un pedido. La protección antibots es la puerta: si desafía o bloquea a un bot, da lo mismo lo que diga el robots.txt.

- La protección debe dejar pasar a los bots verificados de buscadores (Googlebot, bingbot, Applebot) y de redes sociales (facebookexternalhit, Twitterbot, LinkedInBot y la vista previa de WhatsApp). Si no, el sitio sale de Google y las vistas previas en redes quedan sin imagen.
- Si la institución quiere que ChatGPT, Perplexity o Claude la citen, también tiene que dejar pasar a sus bots de búsqueda. OpenAI pide de forma explícita que el hosting o la red de distribución permitan las direcciones IP que publica para su bot de búsqueda.
- A un bot se le reconoce por su IP o por su DNS, no por el nombre que declara, porque cualquiera puede escribir "Googlebot". Google publica listas de IP y explica cómo verificarlas con DNS inverso, y Bing Webmaster Tools tiene una herramienta para verificar Bingbot. Las demás empresas publican sus métodos en las páginas del final.
- No sirve probar haciéndose pasar por Googlebot con curl u otra herramienta: la protección reconoce al verdadero por su IP y a una imitación la desafía igual. Para probar, usa Search Console (Inspección de URLs, "Probar URL publicada"), la inspección de URL de Bing Webmaster Tools y el Depurador de Facebook para las tarjetas en redes.
- Un 403 en una herramienta externa (un validador, curl o el lector web de Claude) no es un bloqueo de Google. Antes de alarmarte, revisa lo que ve Googlebot en Search Console.
- Cada vez que se activa o se endurece la protección, repite esas pruebas el mismo día.

## Fuentes oficiales (revisadas en diciembre de 2026)

- OpenAI: https://developers.openai.com/api/docs/bots y https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt
- Anthropic: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Perplexity: https://docs.perplexity.ai/guides/bots
- Google, rastreadores comunes: https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
- Google-Extended: https://developers.google.com/crawling/docs/google-extended
- Google, solicitudes iniciadas por personas y Google-Agent: https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers
- Google, cómo verificar que una visita es de Google: https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests
- Apple: https://support.apple.com/en-us/119829
- Meta: https://developers.facebook.com/docs/sharing/webmasters/web-crawlers
- Amazon: https://developer.amazon.com/amazonbot
- Common Crawl: https://commoncrawl.org/ccbot
- Bing, nombre de su rastreador: https://blogs.bing.com/webmaster/2022/4/Announcing-user-agent-change-for-Bing-crawler-bingbot/
- Reglas de robots.txt (RFC 9309): https://www.rfc-editor.org/rfc/rfc9309.html
