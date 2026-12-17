# Herramientas de terceros

Además de las skills del kit, probamos algunas herramientas externas para Claude. Esta guía explica qué hace cada una, para quién sirve, su licencia, cómo instalarla y qué cuidar.

Son opcionales: el kit funciona completo sin ellas. Las mantienen otras personas, están en inglés y la mayoría está pensada para sitios hechos con código o para agencias que venden servicios SEO. Antes de instalar cualquiera, lee [Antes de instalar una skill de terceros](#antes-de-instalar-una-skill-de-terceros).

## En corto

| Herramienta | Qué hace | Para quién | Licencia | Cómo se instala |
|---|---|---|---|---|
| [geo-seo-claude](#geo-seo-claude) | Audita un sitio publicado: SEO, datos estructurados y preparación para buscadores con IA | Equipo web | MIT | Con el script del kit |
| [seo-skills](#seo-skills-de-illyism) | 32 skills de SEO y redacción para sitios hechos con código | Equipo web | MIT | Como plugin, desde su repositorio |
| [SearchFit SEO](#searchfit-seo) | Revisión de la página (título, descripción, encabezados y texto), datos estructurados, grupos de palabras clave y pautas de contenido | Equipo web, o quien quiera una segunda opinión | MIT | Directorio de plugins o desde su repositorio |
| [Marketing de Anthropic](#plugin-marketing-de-anthropic) | Skills de marketing, entre ellas una auditoría SEO general | Equipo de comunicaciones o marketing | Apache-2.0 | Directorio de plugins o desde su repositorio |

## Qué usar primero

Para el trabajo de prensa, las skills del kit cubren lo necesario en español, con las reglas de Teletón y leyendo el sitio con tu sesión:

| Si necesitas | Usa la skill del kit |
|---|---|
| Revisar una nota antes de publicarla | `revisar-nota` |
| Título, slug, Yoast, extracto y etiquetas de una nota | `nota-seo` |
| Saber qué busca la gente y con qué palabras | `investigar-busquedas` |
| Datos estructurados, llms.txt y rastreadores de IA | `visibilidad-ia` |
| Por qué una nota no aparece en Google y cómo le fue | `indexacion-y-medicion` |
| Notas de eventos que se repiten cada año | `evento-recurrente` |
| Transmisiones en vivo | `seo-en-vivo` |

Las skills se activan solas cuando su descripción calza con lo que pides. Si instalas varias herramientas que hacen cosas parecidas (por ejemplo, tres auditorías SEO), Claude puede elegir una de terceros en vez de la del kit. Para usar la del kit, nómbrala: `/seo-teleton:revisar-nota`.

## geo-seo-claude

Repositorio: [github.com/zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude), de la cuenta zubair-trabzada en GitHub.

**Qué hace.** Revisa un sitio publicado y entrega un informe con puntajes y una lista de mejoras. Mira lo clásico del SEO técnico y además qué tan preparado está el sitio para los buscadores y asistentes con IA: si sus textos se pueden citar, si los rastreadores de IA pueden entrar, sus datos estructurados y su archivo llms.txt. Los comandos más útiles:

- `/geo quick <url>`: una mirada rápida a un sitio.
- `/geo audit <url>`: la auditoría completa. Lanza varios subagentes a la vez, así que tarda más y consume más uso.
- `/geo citability <url>`: qué tan fácil es citar el contenido de una página.
- `/geo schema <url>`: revisa los datos estructurados y propone otros.

**Para quién.** Para el equipo web, en una revisión general del sitio o antes de un cambio grande. Para una nota puntual, `revisar-nota` es más directo.

**Licencia.** MIT: se puede usar, modificar y compartir, siempre que se mantengan el aviso de copyright y la licencia. El kit no copia su código: el script lo descarga desde el repositorio original.

**Cómo instalarla.** Con el script del kit, que instala una versión ya revisada y fija, en vez de la última:

```bash
bash herramientas/geo/instalar-geo.sh
```

- Necesitas Git, Python 3.10 o más nuevo y una copia del repositorio del kit en tu computador. Para tenerla, escribe en la terminal `git clone https://github.com/camilodesan/kit-seo-teleton.git` y luego `cd kit-seo-teleton`. Corre el script desde esa carpeta.
- Crea un entorno de Python de unos 200 MB dentro de la carpeta de skills de Claude (`~/.claude/skills/geo`). No toca el Python de tu computador.
- El instalador hace preguntas en inglés. A `Install Playwright browsers for screenshots? (y/n)` responde `n`: las auditorías funcionan sin capturas de pantalla. Si respondes `y`, se descarga un navegador en otra carpeta (`~/Library/Caches/ms-playwright` en Mac o `~/.cache/ms-playwright` en Linux) que el desinstalador no borra. Si dice `Claude Code CLI not found in PATH` y pregunta `Continue installation anyway? (y/n)`, responde `y` si usas Claude en la app de escritorio.
- Quita tres skills que no le sirven a prensa: `geo-prospect` y `geo-proposal`, que son para que una agencia busque clientes y les arme propuestas comerciales, y `geo-update`, que reinstala la herramienta con la última versión del repositorio, sin una versión fija que alguien haya revisado.
- Después reinicia Claude Code, pero ábrelo en una carpeta de trabajo fuera del kit (por ejemplo, una carpeta nueva llamada `auditorias-geo`). geo guarda sus informes (`GEO-AUDIT-REPORT.md`, `GEO-TECHNICAL-AUDIT.md`, `GEO-REPORT.pdf`, `llms.txt` y otros) en la carpeta donde está abierta la sesión, y esos informes describen la configuración técnica y la seguridad del sitio: no los compartas ni los subas a este repositorio.
- El script usa el instalador del proyecto para Mac y Linux. En Windows no lo probamos: el proyecto trae un instalador aparte para Windows.

No uses el instalador de una sola línea del repositorio original. Descarga y ejecuta la última versión, sin una versión fija que alguien haya revisado.

**Cómo quitarla**

```bash
bash herramientas/geo/instalar-geo.sh --desinstalar
```

Quita las skills, los subagentes y el entorno de Python. Si usaste `/geo compare`, borra además a mano la carpeta `~/.geo-prospects`: ahí guarda sus informes y el desinstalador no la toca. Si instalaste los navegadores de Playwright, su carpeta también queda: bórrala a mano si ningún otro programa de tu computador usa Playwright.

**Advertencias**

- **El sitio puede responderle 403.** El sitio institucional responde con un desafío antibots, a veces un error 403, a los programas que no son un navegador. geo descarga las páginas con Python, así que puede recibir ese desafío y armar un informe equivocado, por ejemplo decir que una página no tiene título o que los rastreadores están bloqueados. Si ves un 403 o resultados raros, ese informe no sirve para ese sitio: revisa con las skills del kit, que leen el sitio con [Claude en Chrome](claude-en-chrome.md).
- **Un 403 en geo no significa que Google esté bloqueado.** Lo que recibe Google se ve en Search Console, en Inspeccionar URL y luego Probar URL publicada, y en Ajustes, Estadísticas de rastreo. Más en [mi-nota-no-aparece.md](../plugins/seo-teleton/skills/indexacion-y-medicion/mi-nota-no-aparece.md). Tampoco se le pide al equipo web que baje la protección para que geo pueda leer el sitio.
- **Los puntajes son criterio de la herramienta.** No son una medición de Google ni de los asistentes de IA: úsalos como lista de ideas, no como nota final.
- **Sus plantillas de datos estructurados son genéricas.** Algunas son para empresas, tiendas o software. Para Teletón, usa los ejemplos de [visibilidad-ia](../plugins/seo-teleton/skills/visibilidad-ia/json-ld-ejemplos.md).
- **Permitir o bloquear rastreadores de IA en robots.txt es una decisión de la institución,** que ejecuta el equipo web. Una recomendación de geo no basta para cambiarlo. Ver [rastreadores-ia.md](../plugins/seo-teleton/skills/visibilidad-ia/rastreadores-ia.md).
- **Para pasar a una versión nueva,** alguien del equipo web revisa qué cambió en el repositorio original (sobre todo el instalador y los scripts) y recién entonces actualiza la versión fijada en el script del kit.
- El repositorio original promociona una comunidad pagada de su autor. No hace falta para usar la herramienta.

## seo-skills de Illyism

Repositorio: [github.com/Illyism/seo-skills](https://github.com/Illyism/seo-skills), de la cuenta Illyism en GitHub.

**Qué hace.** Son 32 skills en inglés de SEO, redacción y marketing. Por ejemplo:

- `seo-title-optimization`: revisa y reescribe los títulos de las páginas.
- `unslop-seo`: limpia textos que suenan escritos por una IA.
- `internal-linking`: agrega enlaces internos entre las páginas del sitio.

**Para quién.** Para el equipo web. Muchas están pensadas para sitios hechos con código, donde Claude edita los archivos del proyecto, y para productos que venden suscripciones: dan por hecho que existen páginas de precios o de comparación con la competencia. En un sitio WordPress como el institucional se aprovechan como ideas, no como receta. Para títulos de notas en español, usa `nota-seo`.

**Licencia.** MIT.

**Cómo instalarla.** En la terminal:

```bash
claude plugin marketplace add Illyism/seo-skills
claude plugin install illyism-seo-skills@illyism-seo-skills
```

Para quedarte en una versión fija, agrega `#` y la versión al nombre del repositorio, por ejemplo `claude plugin marketplace add Illyism/seo-skills#v1.5.2` (no probado en Teletón).

Para quitarla: `claude plugin uninstall illyism-seo-skills@illyism-seo-skills`.

**Advertencias**

- Algunas skills recomiendan servicios pagados del propio autor o herramientas SEO de pago. No crees cuentas en esos servicios ni conectes cuentas institucionales sin que el equipo lo decida.
- Algunas, como `aiseotracker` y `scribiz`, le piden a Claude leer sus instrucciones desde el sitio de un servicio externo o conectarse a él. Esas instrucciones pueden cambiar aunque fijes la versión, y lo que Claude les envíe llega a ese servicio. No uses esas skills con datos del sitio ni aceptes las conexiones, instalaciones o pagos que propongan.
- Hay una para bloquear rastreadores de IA. Esa decisión es de la institución, igual que en geo.
- Son muchas skills juntas: suman texto que Claude lee en cada sesión y pueden ganarle a las del kit cuando el pedido es parecido. Revisa cuánto pesan con `claude plugin details illyism-seo-skills`.

## SearchFit SEO

Repositorio: [github.com/searchfit/searchfit-seo](https://github.com/searchfit/searchfit-seo), de la cuenta searchfit en GitHub.

**Qué hace.** Trae 11 skills, 6 comandos y 3 subagentes en inglés para revisar el SEO de la página (on-page) y el técnico, proponer datos estructurados, agrupar palabras clave, buscar enlaces rotos y armar pautas de contenido. Los comandos se llaman con el nombre del plugin, por ejemplo `/searchfit-seo:seo-check`.

**Para quién.** Para el equipo web, o para quien quiera una segunda opinión sobre una página. En la versión que revisamos está hecho solo de instrucciones escritas en archivos de texto (Markdown), sin scripts ni conexiones a otros servicios, así que es de las más simples de revisar.

**Licencia.** MIT.

**Cómo instalarla.** Aparece en el directorio de plugins de Claude. En la app de escritorio, en la pestaña Code, usa el botón "+" y luego Add plugins. En la terminal:

```bash
claude plugin marketplace add searchfit/searchfit-seo
claude plugin install searchfit-seo@searchfit-seo
```

Para quedarte en una versión fija: `claude plugin marketplace add searchfit/searchfit-seo#v1.1.4` (no probado en Teletón).

Para quitarla: `claude plugin uninstall searchfit-seo@searchfit-seo`.

**Advertencias**

- Algunas respuestas recomiendan el servicio pagado de la misma empresa. Ignora esas líneas: no hace falta para usar las skills.
- Sus volúmenes de búsqueda y dificultades son estimaciones. Los datos reales del sitio están en Search Console y en Google Trends (`investigar-busquedas`).

## Plugin Marketing de Anthropic

Repositorio: [github.com/anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins), carpeta `marketing`. Es un plugin oficial de Anthropic.

**Qué hace.** Trae skills para planificar campañas, redactar contenidos, revisar la voz de marca, analizar a la competencia y armar informes de resultados. La que toca el SEO es `seo-audit`: una auditoría general de palabras clave, contenido y aspectos técnicos de un sitio.

**Para quién.** Para el equipo de comunicaciones o marketing que quiera una mirada general. Para una nota, las skills del kit son más precisas.

**Licencia.** Apache-2.0: se puede usar, modificar y compartir, manteniendo la licencia y avisando qué se cambió.

**Cómo instalarla.** Desde el directorio de plugins de Claude (en la app de escritorio, pestaña Code, botón "+" y luego Add plugins) o en la terminal:

```bash
claude plugin marketplace add anthropics/knowledge-work-plugins
claude plugin install marketing@knowledge-work-plugins
```

Para quitarla: `claude plugin uninstall marketing@knowledge-work-plugins`.

**Advertencias**

- **Declara 13 conectores a servicios externos** en la versión que revisamos, como correo, calendario, mensajería, sistemas de contactos de clientes (CRM), analítica y herramientas SEO de pago. Aparecen pidiendo autorización, pero ninguno es necesario para usar `seo-audit`. No los autorices, y menos el correo (Gmail) o el calendario (Google Calendar): Claude podría leer correos y reuniones que no tienen que ver con la tarea.
- **Sin herramientas SEO de pago, los volúmenes de búsqueda son aproximados.** Para datos reales, usa `investigar-busquedas`, con Search Console, Google Trends y el Planificador de palabras clave.

## Antes de instalar una skill de terceros

Un plugin o una skill puede traer instrucciones, scripts, hooks (comandos que corren solos ante ciertos eventos) y conexiones a otros servicios. Lo que ejecuta corre con los mismos permisos que tú en tu computador. Por eso, antes de instalar:

1. **Lee lo que trae.** En el repositorio, abre cada `SKILL.md` y revisa si hay carpetas `scripts/`, `bin/` o `hooks/`, un archivo `.mcp.json` (conexiones a otros servicios) o un instalador. Si no entiendes algo, pídele a Claude que te lo explique antes de instalar.
2. **Mira a qué sitios se conecta.** Busca direcciones web, descargas y servicios externos. Pregúntate si alguna podría recibir datos del sitio, de tus cuentas o de tus documentos.
3. **Revisa si escribe fuera de su carpeta.** Algunas guardan archivos en otras carpetas de tu computador, como geo con `/geo compare`, y esos archivos no se borran al desinstalar.
4. **Revisa si se actualiza sola.** Una skill que descarga código nuevo sin versión fija puede cambiar sin que nadie lo revise. En los catálogos de plugins de terceros la actualización automática viene apagada: déjala así, y cuando quieras actualizar, revisa primero qué cambió.
5. **Mira qué se va a instalar.** Después de agregar el catálogo, en Claude Code escribe `/plugin`, busca el plugin en la pestaña Discover y ábrelo con Enter: la sección Will install muestra lo que trae. En catálogos de terceros a veces solo dice `Components will be discovered at installation`. En ese caso, revisa el repositorio (paso 1). Ojo: los comandos `claude plugin install` de esta guía instalan sin mostrar ese detalle. Ya instalado, `claude plugin details <nombre>` lista sus skills, agentes, hooks y conexiones, y cuánto contexto ocupa.
6. **No te asustes con los escáneres automáticos.** Las herramientas que revisan el código sin ejecutarlo suelen marcar falsos positivos: un desinstalador que borra su carpeta, o una dirección web en un ejemplo. Lee el aviso y decide con el contexto.
7. **Mantén la licencia y el crédito.** Si copias o adaptas una skill de terceros, conserva su archivo de licencia y di de dónde viene. No pegues sus textos en las skills del kit: el kit está escrito con palabras propias.
8. **No subas al repositorio** entornos virtuales de Python (`.venv`), carpetas `node_modules`, informes generados, claves ni rutas de tu computador.
9. **No conectes cuentas institucionales** (Google, WordPress, redes sociales) a servicios de terceros sin que el equipo lo decida.

Para quitar un plugin, usa `claude plugin uninstall <plugin>@<catálogo>`. Para quitar también el catálogo, `claude plugin marketplace remove <catálogo>`.

## Fuentes

Revisadas en diciembre de 2026, en inglés:

- [Install and manage plugins](https://code.claude.com/docs/en/plugins/install): cómo agregar catálogos, fijar versiones y manejar las actualizaciones.
- [Plugin security and trust](https://code.claude.com/docs/en/plugins/security): qué puede hacer un plugin y cómo revisarlo antes de instalar.
- Repositorios y licencias: [geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude), [seo-skills](https://github.com/Illyism/seo-skills), [searchfit-seo](https://github.com/searchfit/searchfit-seo) y [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins).
