# Avisar a IndexNow

`avisar-indexnow.mjs` avisa a los buscadores que usan IndexNow que una página de un sitio es nueva, cambió o se borró, para que la revisen pronto en vez de esperar a encontrarla solos. Es una herramienta para el equipo web, no para el trabajo diario de prensa.

En todos los ejemplos, `ejemplo.cl` es un sitio FICTICIO: cámbialo por el dominio real.

## Para qué sirve

- IndexNow es un sistema abierto y gratuito para avisar cambios. Lo usan Bing y otros buscadores que comparten entre sí los avisos: basta avisar a uno para que lo reciban todos los que participan. La lista está en [indexnow.org](https://www.indexnow.org/faq).
- Bing importa más allá de su propio buscador: su índice también alimenta otros servicios, como Copilot de Microsoft.
- **Google no usa IndexNow.** Para Google se pide la indexación en Search Console (Inspeccionar URL y luego Solicitar indexación) y se mantiene al día el sitemap. Eso lo explica la skill [indexacion-y-medicion](../../plugins/seo-teleton/skills/indexacion-y-medicion/SKILL.md).
- Un aviso no garantiza que la página se indexe ni cuándo. Solo hace que el buscador sepa antes que algo cambió.

## Quién lo usa

- El equipo web, con permiso de quien administra el sitio: avisar por un sitio es hablar en su nombre.
- En WordPress puede cubrirlo un plugin: hay plugins de IndexNow y algunos plugins SEO lo traen incluido. Si el sitio ya avisa solo, no hace falta este script, porque avisar dos veces la misma página no ayuda. Pregúntale al equipo web antes de usarlo.
- Sirve para sitios que no tienen esa integración (por ejemplo, sitios hechos con código) o para avisar a mano una lista puntual: una página borrada, un cambio en varias notas a la vez.

## Qué necesitas

- Node 18 o más nuevo. Revisa tu versión con `node --version`. El script no instala nada ni usa paquetes externos.
- Una copia del repositorio del kit (con Git: `git clone https://github.com/camilodesan/kit-seo-teleton.git` y luego `cd kit-seo-teleton`) o solo el archivo `avisar-indexnow.mjs`, que no depende de nada más. Si usas solo el archivo, corre `node avisar-indexnow.mjs` desde la carpeta donde lo guardaste.
- Una clave de IndexNow publicada en el sitio (pasos 1 y 2).

## Paso 1: crear la clave

La clave es un texto de 8 a 128 caracteres, solo con letras, números y guiones. Sirve para probar que el aviso viene de quien controla el sitio. Puedes crearla de dos formas:

- En la página de Bing para empezar con IndexNow, [bing.com/indexnow/getstarted](https://www.bing.com/indexnow/getstarted), que tiene un botón para generarla.
- En la terminal, con este comando, que crea una clave de 32 caracteres al azar:

  ```bash
  node -e "console.log(require('node:crypto').randomBytes(16).toString('hex'))"
  ```

Cada dominio o subdominio se avisa por separado y necesita su propio archivo de clave, publicado en ese mismo dominio: `www.ejemplo.cl` y `ejemplo.cl` cuentan como sitios distintos.

## Paso 2: publicar la clave en el sitio

1. Fuera de la carpeta del kit (por ejemplo, en `~/claves/`), crea un archivo de texto cuyo nombre sea la clave seguida de `.txt`, por ejemplo `[CLAVE].txt`. Su nombre y su contenido son la clave: no lo guardes dentro de este repositorio.
2. Su contenido es solo la clave: sin espacios, sin otras líneas. Guárdalo en UTF-8 (lo normal en cualquier editor).
3. El equipo web lo sube a la raíz del sitio, para que se abra en `https://www.ejemplo.cl/[CLAVE].txt`.
4. Ábrelo en tu navegador y confirma que muestra la clave.

La clave queda visible en el sitio: así funciona IndexNow. Solo sirve para avisar cambios de ese sitio y no da acceso a nada más. Si el archivo no puede ir en la raíz, se puede publicar en otra carpeta del mismo dominio e indicarlo con `--ubicacion-clave`, pero entonces IndexNow solo considera las direcciones que están dentro de esa carpeta.

## Paso 3: guardar la clave en tu computador, fuera del repositorio

**Nunca subas la clave ni su archivo a este repositorio.** El repositorio es público y no debe tener claves de ningún tipo. Elige una de estas formas:

- **Un archivo fuera del repositorio (recomendado).** Por ejemplo `~/claves/ejemplo-cl.key`, con la clave como único contenido. Se indica con `--archivo-clave ~/claves/ejemplo-cl.key`, o con la variable de entorno `INDEXNOW_KEY_FILE`.
- **La variable de entorno `INDEXNOW_KEY`,** con la clave, solo para esa sesión de la terminal.
- **Un archivo `indexnow.key`** en la carpeta desde donde corres el comando. El `.gitignore` del kit ignora los archivos `*.key`, pero igual es mejor tenerlo fuera del repositorio.

Si el archivo de la clave queda dentro de un repositorio git y git no lo ignora, o si ya quedó guardado en el repositorio, el script muestra una línea que dice `Aviso: ATENCIÓN`. Si una clave llegó a GitHub, crea otra, publícala (paso 2) y borra el archivo viejo del sitio.

## Paso 4: probar sin enviar

Corre siempre primero con `--prueba`. Revisa todo (la clave, que el archivo esté publicado y que cada dirección sea del sitio) y muestra lo que enviaría, sin enviar nada. Desde la carpeta principal del kit:

```bash
node herramientas/indexnow/avisar-indexnow.mjs --sitio https://www.ejemplo.cl --archivo-clave ~/claves/ejemplo-cl.key --prueba /noticias/nota-ficticia/
```

El script nunca muestra la clave completa: solo sus primeros cuatro caracteres.

## Paso 5: enviar

Quita `--prueba` cuando el resultado de la prueba esté bien. Ejemplos con el sitio FICTICIO:

Una o dos notas, con la ruta o con la dirección completa:

```bash
node herramientas/indexnow/avisar-indexnow.mjs --sitio https://www.ejemplo.cl --archivo-clave ~/claves/ejemplo-cl.key /noticias/nota-ficticia/ https://www.ejemplo.cl/noticias/otra-nota-ficticia/
```

Una lista guardada en un archivo de texto, una dirección o ruta por línea (las líneas vacías o que empiezan con `#` se ignoran):

```text
# Notas que cambiaron hoy (FICTICIO)
/noticias/nota-ficticia/
https://www.ejemplo.cl/noticias/otra-nota-ficticia/
```

```bash
node herramientas/indexnow/avisar-indexnow.mjs --sitio https://www.ejemplo.cl --archivo-clave ~/claves/ejemplo-cl.key --archivo-urls cambios.txt
```

Desde el sitemap publicado, solo lo que cambió desde una fecha (usa la fecha de modificación que trae el sitemap):

```bash
node herramientas/indexnow/avisar-indexnow.mjs --sitio https://www.ejemplo.cl --archivo-clave ~/claves/ejemplo-cl.key --sitemap --desde 2026-12-01
```

Sin dirección, `--sitemap` lee `https://www.ejemplo.cl/sitemap.xml`. Si ese archivo es un índice que nombra otros sitemaps, el script también los lee (hasta 50). Si el sitio usa otro, indícalo: `--sitemap https://www.ejemplo.cl/sitemap_index.xml`. Para quedarte solo con una sección, agrega `--contiene /noticias/`.

Con variables de entorno en vez de opciones (Mac o Linux):

```bash
export SITE_URL=https://www.ejemplo.cl
export INDEXNOW_KEY_FILE=~/claves/ejemplo-cl.key
node herramientas/indexnow/avisar-indexnow.mjs /noticias/nota-ficticia/
```

Si el sitemap trae más de 100 direcciones y no filtraste con `--desde` ni `--contiene`, el script se detiene: IndexNow pide avisar solo lo que cambió. Si de verdad cambiaron todas (por ejemplo, después de mover el sitio a otras direcciones), agrega `--todas`.

## Qué significa cada respuesta

El script muestra el código que devolvió IndexNow y lo explica. Estos son los que documenta [indexnow.org](https://www.indexnow.org/documentation):

| Código | Qué significa | Qué hacer |
|---|---|---|
| 200 | Recibido. IndexNow aceptó el aviso y lo comparte con los demás buscadores que participan. | Nada más. En unos días, revisa la página en Bing Webmaster Tools. |
| 202 | Aceptado, pero la clave todavía se está validando. | Es normal la primera vez o después de cambiar la clave. Si se repite por varios días, revisa que el archivo de la clave siga publicado. |
| 400 | Pedido mal formado: algo del envío no tiene el formato correcto. | Revisa que las direcciones estén completas y bien escritas. |
| 403 | Clave no válida: el buscador no encontró el archivo de la clave, o el archivo no contiene la clave. | Revisa el paso 2. Si en tu navegador se ve bien, puede que la protección antibots del sitio frene a los buscadores: coordínalo con el equipo web. |
| 422 | Alguna dirección no pertenece al sitio de la clave, o la clave no cumple el formato. | Revisa que todas usen el mismo dominio exacto (con o sin www) y que estén dentro de la carpeta del archivo de la clave. |
| 429 | Demasiados avisos seguidos: el buscador lo considera posible spam. | Espera al menos 10 minutos antes de reintentar y avisa solo lo que de verdad cambió. |

Si aparece otro código, el script muestra el detalle que mandó el servicio. Espera un rato y vuelve a intentar.

## Todas las opciones

También las ves con `node herramientas/indexnow/avisar-indexnow.mjs --ayuda`.

| Opción | Para qué |
|---|---|
| `--sitio <url>` | Dominio del sitio. Obligatorio, sin valor por defecto. También sirve la variable `SITE_URL`. |
| `--archivo-clave <ruta>` | Archivo local con la clave. También sirven `INDEXNOW_KEY` (la clave) e `INDEXNOW_KEY_FILE` (la ruta). |
| direcciones o rutas | Al final del comando: direcciones completas o rutas como `/noticias/nota-ficticia/`. |
| `--archivo-urls <ruta>` | Archivo de texto con una dirección o ruta por línea. |
| `--sitemap [url]` | Toma las direcciones del sitemap publicado. Sin url, usa `/sitemap.xml` del sitio. También acepta una ruta, como `/sitemap_index.xml`. |
| `--sitemap-archivo <ruta>` | Lo mismo, desde un sitemap guardado en tu computador. |
| `--desde <AAAA-MM-DD>` | Del sitemap, solo las páginas modificadas desde esa fecha. |
| `--contiene <texto>` | Del sitemap, solo las direcciones que contienen ese texto. |
| `--todas` | Confirma que quieres avisar más de 100 direcciones del sitemap sin filtro. |
| `--prueba` | Revisa todo y muestra lo que enviaría, sin enviar nada. |
| `--sin-comprobar` | No revisa si el archivo de la clave está publicado. |
| `--ubicacion-clave <url>` | Dirección del archivo de la clave, si no está en la raíz. |
| `--endpoint <url>` | Servicio que recibe el aviso. Por defecto, `https://api.indexnow.org/indexnow`. |

## Buenas prácticas

- Avisa solo lo nuevo, lo que cambió de verdad o lo que se borró. Mandar el sitio completo cada vez va contra lo que pide IndexNow y puede terminar en un 429.
- No repitas la misma dirección varias veces al día. Si una página cambia seguido, espera entre un aviso y otro.
- Las páginas borradas también se avisan: IndexNow sirve para contar que algo ya no existe. La página tiene que responder 404 o 410.
- Si una nota anunció algo y después se actualizó con el resultado, vuelve a avisarla: el buscador puede haberla leído antes del cambio.
- Revisa en [Bing Webmaster Tools](https://www.bing.com/webmasters) que las páginas se estén indexando.

## Problemas frecuentes

**`Aviso: no pude comprobar ... (respuesta 403)`.** El sitio frenó al script al revisar el archivo de la clave. Suele ser la protección antibots, que responde con un desafío o un 403 a los programas que no son navegadores. Abre el archivo de la clave en tu navegador: si ves la clave, está todo bien. El script sigue igual.

**`Error: el archivo de la clave no está publicado`.** El archivo no está en la raíz o tiene otro nombre. Revisa el paso 2. Si al abrirlo en tu navegador sí ves la clave, repite con `--sin-comprobar`.

**`El sitio no dejó leer el sitemap`.** También es la protección antibots. Abre el sitemap en tu navegador, guárdalo en tu computador (Archivo y luego Guardar como) y usa `--sitemap-archivo`. Si el sitemap es un índice que nombra otros sitemaps, guarda directamente el que necesitas, por ejemplo el de las notas, porque el script igual intentaría descargar los demás.

**`El sitemap trae ... direcciones`.** Filtra con `--desde` o `--contiene`. Solo si de verdad cambiaron todas, agrega `--todas`.

**`Direcciones descartadas: ... es de otro dominio`.** La dirección no coincide exacto con el sitio: lo más común es `www.ejemplo.cl` contra `ejemplo.cl`. Cada uno se avisa por separado, con su propio archivo de clave.

**Una línea que dice `Aviso: ATENCIÓN`.** El archivo de la clave está dentro de un repositorio git. Muévelo fuera (paso 3).

## Más información

- [Documentación de IndexNow](https://www.indexnow.org/documentation) y sus [preguntas frecuentes](https://www.indexnow.org/faq) (en inglés).
- [Cómo empezar con IndexNow en Bing](https://www.bing.com/indexnow/getstarted) (en inglés).
- Indexación en Google y Bing para notas de prensa: skill [indexacion-y-medicion](../../plugins/seo-teleton/skills/indexacion-y-medicion/SKILL.md).

Este script se escribió para el kit y no usa paquetes externos. Se revisó en modo `--prueba`, que no envía nada. El envío real con esta versión no se ha hecho (no probado en Teletón): la primera vez, avisa una sola dirección y revisa el resultado en Bing Webmaster Tools.
