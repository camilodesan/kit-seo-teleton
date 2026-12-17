# Kit SEO Teletón

Kit de SEO del equipo de Comunicaciones de Teletón para Claude Code. Es lo que usamos para posicionar notas de teleton.cl en Google y en las respuestas de las IA, como las de la Gira Teletón o las de entradas para el Teatro Teletón.

El kit es un plugin de Claude Code con siete skills en español. Una skill es un conjunto de instrucciones que Claude sigue cuando le pides algo, por ejemplo "optimiza esta nota" o "¿por qué mi nota no aparece en Google?". Con el kit, Claude te ayuda a:

- saber cómo busca la gente un tema, con herramientas gratuitas como Search Console y Google Trends
- escribir el título SEO, el slug, la meta descripción y la frase clave, y entregarte la nota lista para copiar en WordPress (editor clásico, ACF y Yoast SEO)
- revisar un borrador antes de publicarlo, o una nota publicada para mejorarla
- preparar lo que se repite cada año (Gira, entradas, programa, cierre) y las coberturas en vivo
- entender por qué una nota no aparece en Google y cómo leer sus cifras

Está pensado para periodistas y editores que ya usan Claude Code, en la terminal o en la app de escritorio. No necesitas saber programar.

## Instalación

Usa una versión reciente de Claude Code. Si hace tiempo que no actualizas, escribe `claude update` en la terminal.

### En un paso: pídeselo a Claude

Abre Claude Code (en la terminal o en la pestaña Code de la app de escritorio), copia este mensaje y envíalo:

```text
Instala el kit de SEO de Teletón para Claude Code. Corre en la terminal estos dos comandos, uno después del otro:

claude plugin marketplace add camilodesan/kit-seo-teleton
claude plugin install seo-teleton@kit-seo-teleton

Después corre "claude plugin list" y confírmame que aparece seo-teleton@kit-seo-teleton.
Si un comando falla, no pruebes otra solución por tu cuenta: muéstrame el error y explícame en palabras simples qué tengo que hacer.
```

Si Claude te pide permiso para ejecutar los comandos, revisa que sean esos y acepta. Cuando termine, cierra Claude Code y vuelve a abrirlo, o abre una sesión nueva: las skills aparecen recién ahí.

### En la terminal

Si prefieres hacerlo tú, escribe esto en la terminal, fuera de Claude Code:

```bash
claude plugin marketplace add camilodesan/kit-seo-teleton
claude plugin install seo-teleton@kit-seo-teleton
```

Dentro de una sesión de Claude Code en la terminal también sirven estos dos:

```text
/plugin marketplace add camilodesan/kit-seo-teleton
/plugin install seo-teleton@kit-seo-teleton
```

Después reinicia Claude Code o abre una sesión nueva.

### En la app de escritorio

En una sesión local de la pestaña Code, el botón **+** junto a la caja de texto tiene la opción **Add plugins** (en algunas versiones dice **Plugins** y luego **Browse plugins**). Desde ahí se instalan plugins de los catálogos (marketplaces) que ya agregaste. Agregar este catálogo es más simple pidiéndoselo a Claude con el mensaje de arriba. El kit funciona en sesiones locales, en tu computador: en una sesión en la nube las skills no aparecen.

La guía paso a paso, con cómo comprobar que quedó, cómo desinstalar y qué hacer si algo falla, está en [docs/instalacion.md](docs/instalacion.md).

## Cómo se usa

Pídele a Claude lo que necesitas con tus palabras. Si el pedido calza con la descripción de una skill, Claude la usa por su cuenta. Si quieres llamar una skill directamente, escribe `/seo-teleton:` seguido de su nombre, por ejemplo `/seo-teleton:nota-seo`.

- **Claude en Chrome:** para leer wp-admin, Search Console, GA4 o YouTube Studio, las skills usan la extensión Claude en Chrome con tu sesión ya iniciada, sin pedirte contraseñas. Si no la tienes conectada, Claude te pedirá que pegues el texto o los datos. Cómo usarla: [docs/claude-en-chrome.md](docs/claude-en-chrome.md).
- **Revisión profunda con varios agentes:** nota-seo, revisar-nota e investigar-busquedas pueden repartir el trabajo entre varios agentes de Claude que se revisan entre sí. Es opcional: Claude te lo ofrece y solo lo hace si aceptas. Si tu Claude Code no tiene esa herramienta, la skill hace lo mismo paso a paso.

## Qué skill usar cuándo

| Skill | Úsala cuando | Pídelo así (ejemplo) |
|---|---|---|
| `nota-seo` | Tienes una nota (de prensa o tuya) y quieres dejarla optimizada, con la ficha lista para cargar en WordPress: título SEO, slug, meta descripción, frase clave, bajada, extracto y etiquetas. | "Optimiza esta nota de la Gira Teletón [AÑO] y dame la ficha para WordPress" |
| `revisar-nota` | Quieres una segunda opinión sobre un borrador o una nota publicada. La revisa con cuatro miradas (on-page, intención de búsqueda, técnica y corrección del texto) y un juez que descarta los falsos problemas. On-page es lo que está en la misma página: título, texto y enlaces. | "Revisa el SEO de este borrador antes de publicarlo. No cambies nada, solo dime qué mejorar" |
| `investigar-busquedas` | Necesitas saber cómo busca la gente un tema antes de escribir o titular. Usa Search Console, Google Trends, los resultados de Google en Chile y el Planificador de palabras clave, sin herramientas de pago. | "¿Cómo busca la gente las entradas para el Teatro Teletón? Revisa Search Console y Google Trends" |
| `evento-recurrente` | Se acerca algo que se repite cada año: Gira Teletón, entradas para el Teatro Teletón y el cierre, el programa, la Teletón del año. Te ayuda con la URL, cuándo publicar y qué hacer con las notas de años anteriores. | "Se viene la Gira Teletón [AÑO]: ¿hago una nota nueva o actualizo la del año pasado, y cuándo la publico?" |
| `seo-en-vivo` | Vas a cubrir algo en vivo o hay una transmisión por YouTube: nota o página en vivo, bloque EN VIVO, título y descripción de la transmisión, cierre y resultado. | "Mañana transmitimos el programa por YouTube: prepárame la nota en vivo y el título y la descripción de la transmisión" |
| `visibilidad-ia` | Quieres que ChatGPT, Gemini, Perplexity y las respuestas con IA de Google citen bien la nota, con fechas y datos correctos. | "¿Qué le cambio a esta nota para que las IA la citen con los datos correctos?" |
| `indexacion-y-medicion` | Tu nota no aparece en Google, o quieres saber cómo le fue: Search Console, Bing e IndexNow, sitemaps, GA4 y enlaces con UTM (etiquetas en el enlace que dicen de dónde llegó la visita). | "Publiqué la nota ayer y no aparece en Google, ¿qué hago?" |

## Plugin de diseño: presentaciones, Word y PDF

El repositorio trae un segundo plugin, `diseno-teleton`, con la skill `disenar-pieza`. Convierte un texto, un borrador o un archivo en una presentación de PowerPoint, un documento de Word o un PDF bien diseñado, y lo revisa como imagen antes de entregarlo. Sirve para cualquier tema, de Teletón o no. Estilos: Teletón (rojo y noche de la marca, solo para piezas de Teletón), institucional sobrio, editorial, minimalista, los temas de `theme-factory` o los colores y el logo que traigas.

Se instala desde el mismo catálogo:

```bash
claude plugin install diseno-teleton@kit-seo-teleton
```

Pídelo así: "Arma una presentación de 8 láminas con estética Teletón a partir de este texto" o "Deja este Word como minuta para jefaturas, estilo institucional sobrio, y pásalo a PDF".

Para sacarle más partido, instala también las skills de diseño y documentos de Anthropic (PowerPoint, Word, PDF, Excel, afiches, temas de color). Vienen de su repositorio oficial, no de este kit:

```bash
claude plugin marketplace add anthropics/skills
claude plugin install document-skills@anthropic-agent-skills
claude plugin install example-skills@anthropic-agent-skills
```

Qué trae cada una y cómo se combinan: [plugins/diseno-teleton/skills/disenar-pieza/skills-complementarias.md](plugins/diseno-teleton/skills/disenar-pieza/skills-complementarias.md).

El kit no trae logos ni la fuente de marca: si la pieza lleva logo, Claude te pedirá el archivo oficial. Para crear los archivos, Claude puede pedirte permiso para instalar las librerías de Python `python-pptx` y `python-docx`, y usa LibreOffice o Chrome para revisar y convertir a PDF (comprobar en tu equipo).

## Reglas de oro

Todas las skills las cumplen. Te pedimos que tú también:

1. **Siempre en borrador:** Claude trabaja sobre un borrador o una copia, nunca directo en la nota publicada.
2. **Publicar solo con OK:** nada se publica, se programa ni se cambia en una nota publicada sin el OK explícito de quien la firma o la edita.
3. **No inventar datos:** si una fecha, una hora, un lugar o una cifra no está confirmada por prensa o por la fuente oficial, se omite o se marca como pendiente. Un dato falso puede quedar días en Google y en las respuestas de las IA.
4. **Verificar como lo ve el público:** revisa el resultado en una ventana privada, sin sesión iniciada. Con tu sesión de WordPress abierta puedes ver algo distinto de lo que ve la gente.
5. **No pegar datos de pacientes:** no pegues en Claude nombres, diagnósticos ni fotos de niñas, niños, jóvenes o familias que no estén ya publicados y autorizados.

Más detalle y ejemplos en [docs/privacidad-y-buenas-practicas.md](docs/privacidad-y-buenas-practicas.md).

## Qué hay en este repositorio

```text
kit-seo-teleton/
  .claude-plugin/
    marketplace.json       catálogo que lee Claude Code al agregar el kit
  plugins/seo-teleton/     el plugin
    .claude-plugin/
      plugin.json          nombre, versión y descripción del plugin
    README.md              lista corta de skills
    skills/                una carpeta por skill, con su SKILL.md y sus archivos de apoyo
      nota-seo/
      revisar-nota/
      investigar-busquedas/
      evento-recurrente/
      seo-en-vivo/
      visibilidad-ia/
      indexacion-y-medicion/
  docs/
    instalacion.md                     instalar, comprobar, actualizar y desinstalar
    claude-en-chrome.md                cómo trabaja Claude con wp-admin, Search Console, GA4 y YouTube Studio
    herramientas-de-terceros.md        herramientas externas opcionales, con su licencia
    privacidad-y-buenas-practicas.md   qué no pegar en Claude y cómo trabajar seguro
  herramientas/
    indexnow/              para avisar a Bing y otros buscadores que una URL es nueva o cambió
    geo/                   instalador de una skill externa de auditoría SEO y GEO (opcional)
```

## Herramientas de terceros

Las skills del kit funcionan con lo que trae este repositorio y con herramientas gratuitas de Google y Bing. Además hay herramientas externas opcionales, como una skill de código abierto para auditorías SEO y GEO (que las IA encuentren y citen el contenido). Antes de instalar cualquiera, lee [docs/herramientas-de-terceros.md](docs/herramientas-de-terceros.md): ahí está qué hace cada una, su licencia, sus riesgos y cómo instalarla.

## Cómo actualizar

Para marketplaces como este, las actualizaciones automáticas vienen apagadas. Para traer la última versión, escribe en la terminal:

```bash
claude plugin marketplace update kit-seo-teleton
claude plugin update seo-teleton@kit-seo-teleton
```

Después reinicia Claude Code. Si el segundo comando responde que ya tienes la última versión (`already at the latest version`), no hay nada nuevo.

Si prefieres que se actualice solo: en una sesión de Claude Code escribe `/plugin`, ve a la pestaña Marketplaces, elige `kit-seo-teleton` y activa la actualización automática.

Para desinstalar: `claude plugin uninstall seo-teleton@kit-seo-teleton`.

## Cómo proponer mejoras

Si una skill te dio un mal resultado, le faltó algo o se te ocurre cómo mejorarla:

- **Issue:** en este repositorio, abre la pestaña Issues y elige New issue. Cuenta qué skill usaste, qué le pediste, qué esperabas y qué pasó.
- **Pull request:** si sabes usar GitHub, haz un fork, cambia los archivos y abre un pull request que explique el cambio y por qué. Claude te puede ayudar a prepararlo.

Los issues y los pull requests son públicos. No pegues borradores sin publicar, cifras internas, datos de personas, direcciones de wp-admin (traen el número interno de la nota), rutas de tu computador ni capturas de wp-admin, Search Console o GA4. Si encuentras en el kit un dato que no debería estar, no lo copies en un issue: sigue los pasos de la sección final de [docs/privacidad-y-buenas-practicas.md](docs/privacidad-y-buenas-practicas.md).

Para que un cambio entre al kit:

- Escribe en español de Chile, con tuteo y lenguaje simple. Sin nombres de personas, correos, IDs, cifras de tráfico ni montos.
- Usa marcadores como [AÑO], [FECHA] o [URL OFICIAL] en vez de datos de un año en particular.
- Títulos y encabezados sin punto final, y sin rayas ni guiones largos como puntuación.
- Marca con "(no probado en Teletón)" lo que no hayamos probado.
- En la guía de instalación, "(comprobar en tu equipo)" marca pasos que dependen de cada computador.
- Quien acepta el cambio sube la versión en `plugins/seo-teleton/.claude-plugin/plugin.json` (por ejemplo, de 1.0.0 a 1.0.1) y corre `claude plugin validate .` y `claude plugin validate ./plugins/seo-teleton` antes de publicarlo. Si la versión no cambia, nadie recibe la actualización.

## Créditos

Hecho por Camilo Bustos, con ayuda de Claude.
