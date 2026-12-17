# Cómo leer un borrador o una nota con Claude en Chrome

Esta guía es para Claude y para quien quiera entender qué hace. Explica cómo sacar el texto y los metadatos de una nota de teleton.cl sin cambiar nada, y cómo dejarlos en un formato estándar ("metadatos de la nota") que usan las cuatro miradas de la revisión y el script de Workflow.

## Antes de empezar

- Claude en Chrome tiene que estar instalado y conectado en el Chrome donde la persona tiene abierta su sesión de WordPress. La guía general está en el repositorio del kit, en `docs/claude-en-chrome.md`.
- Todo es de solo lectura. No hagas clic en Guardar borrador, Actualizar, Publicar ni Programar, y no elijas "Tomar el control" si WordPress avisa que otra persona está editando la nota.
- No uses el botón "Vista previa" del editor: en un borrador, ese botón guarda lo que haya en el formulario antes de mostrar la vista previa. Ábrela por su dirección (paso 4).
- No pidas ni escribas contraseñas. Si Chrome no tiene la sesión iniciada, pídele a la persona que entre a WordPress y te avise.
- ¿Por qué Chrome? Porque teleton.cl bloquea a los lectores automáticos que no son un navegador (ver la última sección), y porque el navegador integrado de la app no tiene la sesión de la persona en wp-admin.
- No copies en el chat ni en el informe datos de pacientes o familias que la nota no publica.

## Qué abrir en cada caso

| Caso | Qué abrir | Qué sacas de ahí |
|---|---|---|
| Borrador | La pantalla de edición en wp-admin y la vista previa | Del editor: campos de Yoast, slug, estado, extracto, categoría, etiquetas y bloques ACF. De la vista previa: H1, encabezados reales, imágenes, enlaces, datos estructurados y el texto como se verá |
| Nota publicada | La URL pública sin parámetros y, si la persona tiene acceso, la pantalla de edición | De la página: lo mismo que en la vista previa, más robots y canonical definitivos. Del editor: frase clave de Yoast, etiquetas y extracto |
| Sin Chrome | Nada: la persona pega el texto y los campos | Lo que pegue, con el formato de "metadatos de la nota" de más abajo |

## Paso a paso

1. Carga las herramientas de Claude en Chrome en una sola llamada a ToolSearch:
   `select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__read_page,mcp__claude-in-chrome__find`
2. Abre una pestaña nueva (no uses la que la persona tiene en pantalla) y navega a la dirección que te dio: la de edición del borrador o la pública de la nota.
3. En la pantalla de edición, ejecuta el fragmento 1. Usa el número de entrada solo para el paso siguiente: no lo copies en el informe ni en los metadatos.
4. Abre la vista previa en otra pestaña nueva, con el mismo dominio de la pantalla de edición: `https://[DOMINIO]/?p=[NÚMERO DE ENTRADA]&preview=true`. La vista previa muestra lo guardado: si la persona tiene cambios sin guardar en su propia pestaña, pídele que los guarde ella antes.
5. En la vista previa, o en la nota publicada, ejecuta los fragmentos 2, 3 y 4. El 5 muestra los datos estructurados completos. El 6 se usa en la pantalla de edición, si necesitas ver el HTML de los bloques.
6. Mira el campo "cuerpo_detectado" del fragmento 2. Si dice body, o muestra muy pocos párrafos, el tema usa otro contenedor para el cuerpo: búscalo con `find` o `read_page` y cambia `document.querySelector('article')` por ese selector en los fragmentos 2, 3 y 4.
7. Arma el bloque "metadatos de la nota" (formato más abajo) y confirma con la persona lo que no se pudo leer.

Para el texto también sirve `get_page_text`, que lee primero el `<article>` de la página. Si trae menús o el pie de página, usa el fragmento 4.

## Fragmentos de JavaScript (solo lectura)

Ejecuta cada uno con `javascript_tool`, uno por llamada, y no dentro de `browser_batch`: las barras invertidas de las expresiones regulares rompen el lote. Ninguno cambia la página ni guarda nada. Todos reemplazan los parámetros de las direcciones (lo que va después del signo `?`) por "[con parámetros]", porque la extensión bloquea las respuestas que contienen URLs con parámetros. Por la misma razón, nunca devuelvas `location.href`.

### 1. Pantalla de edición (wp-admin)

```js
(() => {
  const q = s => document.querySelector(s)
  const sinParametros = t => String(t).replace(/(https?:\/\/[^\s"'?#]+)\?[^\s"']*/g, '$1 [con parámetros]')
  const yoast = {}
  document.querySelectorAll('input[id^="yoast_wpseo_"], textarea[id^="yoast_wpseo_"]').forEach(e => {
    yoast[e.id.replace('yoast_wpseo_', '')] = String(e.value).slice(0, 300)
  })
  const { focuskw, title, metadesc, ...otrosYoast } = yoast
  return sinParametros(JSON.stringify({
    numero_de_entrada: q('#post_ID')?.value || '',
    estado: q('#post-status-display')?.innerText.trim() || '',
    titular: q('#title')?.value || '',
    slug: q('#post_name')?.value || q('#editable-post-name-full')?.innerText.trim() || '',
    frase_clave_yoast: focuskw ?? '(campo no encontrado)',
    titulo_seo_yoast: title ?? '(campo no encontrado)',
    meta_descripcion_yoast: metadesc ?? '(campo no encontrado)',
    otros_campos_yoast: otrosYoast,
    extracto: q('#excerpt')?.value || '',
    categorias: [...document.querySelectorAll('#categorychecklist input:checked')].map(i => i.parentElement.innerText.trim()),
    etiquetas: [...document.querySelectorAll('#tagsdiv-post_tag .tagchecklist li')].map(li => [...li.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim() || li.innerText.trim()),
    bloques_acf: [...document.querySelectorAll('.acf-flexible-content .layout')].filter(l => !l.closest('.clones') && !l.classList.contains('acf-clone')).map(l => l.dataset.layout),
  }, null, 1))
})()
```

- Si el título SEO de Yoast tiene variables (por ejemplo `%%sitename%%`) o está vacío, lo que cuenta es la etiqueta `<title>` de la vista previa (fragmento 2).
- Si un campo dice "(campo no encontrado)", mira la caja de Yoast en pantalla con `read_page` o una captura.
- "bloques_acf" dice qué tipo de bloque arma cada parte del cuerpo. Yoast no lee esos bloques: por eso puede marcar "0 palabras" o "sin enlaces" aunque la nota los tenga.

### 2. Cabecera y estructura (vista previa o nota publicada)

```js
(() => {
  const limpiar = u => {
    if (!u) return ''
    const [base, parametros] = String(u).split('#')[0].split('?')
    return base.replace(/^https?:\/\//, '') + (parametros !== undefined ? ' [con parámetros]' : '')
  }
  const meta = sel => document.querySelector(sel)?.getAttribute('content') || ''
  const cuerpo = document.querySelector('article') || document.querySelector('main') || document.body
  const tipos = []
  document.querySelectorAll('script[type="application/ld+json"]').forEach(s => {
    try {
      const nodos = [].concat(JSON.parse(s.textContent)).flatMap(n => (n && n['@graph']) || [n])
      nodos.forEach(n => n && tipos.push([].concat(n['@type'] || '(sin tipo)').join('/')))
    } catch (e) {
      tipos.push('(bloque JSON-LD con error de sintaxis)')
    }
  })
  const negritas = [...cuerpo.querySelectorAll('p, li')].filter(p => {
    const t = p.innerText.trim().replace(/\s+/g, ' ')
    const b = [...p.querySelectorAll('strong, b')].map(x => x.innerText).join(' ').trim().replace(/\s+/g, ' ')
    return t && t.length <= 120 && b === t
  })
  return JSON.stringify({
    titulo_de_la_pestana: document.title,
    meta_descripcion: meta('meta[name="description"]') || '(sin meta descripción)',
    robots: meta('meta[name="robots"]') || '(sin etiqueta robots)',
    canonical: limpiar(document.querySelector('link[rel="canonical"]')?.href) || '(sin canonical)',
    og_title: meta('meta[property="og:title"]'),
    og_description: meta('meta[property="og:description"]'),
    og_image: limpiar(meta('meta[property="og:image"]')).split('/').pop() || '(sin og:image)',
    datos_estructurados: tipos,
    cuerpo_detectado: cuerpo.tagName.toLowerCase() + (cuerpo.id ? '#' + cuerpo.id : '') + ' con ' + cuerpo.querySelectorAll('p').length + ' párrafos',
    encabezados: [...document.querySelectorAll('h1, h2, h3, h4')].slice(0, 80).map(h => h.tagName + (cuerpo.contains(h) ? '' : ' (fuera del cuerpo)') + ': ' + h.innerText.trim().replace(/\s+/g, ' ')),
    negritas_que_parecen_subtitulos: negritas.slice(0, 40).map(p => p.tagName + ': ' + p.innerText.trim()),
  }, null, 1)
})()
```

- Los encabezados marcados "(fuera del cuerpo)" son del menú, la barra lateral o los relacionados: no cuentan como estructura de la nota.
- "negritas_que_parecen_subtitulos" son párrafos o ítems escritos completos en negrita. Casi siempre son subtítulos que debieron ser H2 o H3.
- En un borrador, el canonical de la vista previa es provisorio (lleva el número de entrada): no es un problema.

### 3. Imágenes y enlaces

```js
(() => {
  const limpiar = u => {
    if (!u) return ''
    const [base, parametros] = String(u).split('#')[0].split('?')
    return base.replace(/^https?:\/\//, '') + (parametros !== undefined ? ' [con parámetros]' : '')
  }
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, '') } catch (e) { return '' } }
  const cuerpo = document.querySelector('article') || document.querySelector('main') || document.body
  const dominio = document.location.hostname.replace(/^www\./, '') || host(document.querySelector('link[rel="canonical"]')?.href)
  const destacada = document.querySelector('img.wp-post-image')
  const imgs = [...new Set([destacada, ...cuerpo.querySelectorAll('img')].filter(Boolean))]
  const imagenes = imgs.map(i => ({
    archivo: limpiar(i.currentSrc || i.getAttribute('src')).split('/').pop(),
    alt: i.hasAttribute('alt') ? i.getAttribute('alt').trim() || '(vacío)' : '(sin atributo alt)',
    tamano: (i.naturalWidth || i.getAttribute('width') || i.width) + 'x' + (i.naturalHeight || i.getAttribute('height') || i.height),
    carga: i.getAttribute('loading') || 'normal',
    destacada: i === destacada ? 'sí' : 'no',
  }))
  const enlaces = [...cuerpo.querySelectorAll('a[href]')].map(a => {
    const href = a.getAttribute('href')
    const h = host(a.href)
    const tipo = href.startsWith('#') ? 'ancla en la misma página'
      : /^(mailto|tel):/i.test(href) ? 'correo o teléfono'
      : !h ? 'dirección no válida'
      : h === dominio ? 'interno'
      : h.endsWith('.' + dominio) || dominio.endsWith('.' + h) ? 'otro sitio de la institución'
      : 'externo'
    return {
      texto: (a.innerText || a.getAttribute('aria-label') || a.querySelector('img')?.alt || '').trim().replace(/\s+/g, ' ').slice(0, 120) || '(sin texto)',
      destino: tipo === 'correo o teléfono' || tipo === 'ancla en la misma página' ? href.split('?')[0] : limpiar(a.href),
      tipo,
      nueva_pestana: a.target === '_blank' ? 'sí' : 'no',
      rel: a.getAttribute('rel') || '',
    }
  })
  return JSON.stringify({ imagenes, total_enlaces: enlaces.length, enlaces: enlaces.slice(0, 120) }, null, 1)
})()
```

- Revisa: imagen destacada con "carga: lazy", ALT "(vacío)" o "(sin atributo alt)", enlaces internos que abren en pestaña nueva, externos sin "noopener", con "noreferrer", o con "nofollow" cuando el destino es un sitio propio o de un aliado, textos como "aquí" o "este enlace", y destinos "[con parámetros]" o acortados. Si el enlace es parte de un acuerdo comercial (por ejemplo, a una marca auspiciadora), rel="sponsored" es lo que pide Google: no propongas quitarlo.
- Si una imagen todavía no carga, el tamaño sale de sus atributos.

### 4. Texto del cuerpo

```js
(() => {
  const cuerpo = document.querySelector('article') || document.querySelector('main') || document.body
  const texto = cuerpo.innerText.replace(/(https?:\/\/[^\s?#]+)\?\S*/g, '$1 [con parámetros]').replace(/\n{3,}/g, '\n\n').trim()
  const desde = 0
  return 'PALABRAS: ' + texto.split(/\s+/).filter(Boolean).length + ' | CARACTERES: ' + texto.length + ' | MOSTRANDO DESDE: ' + desde + '\n\n' + texto.slice(desde, desde + 15000)
})()
```

Si CARACTERES pasa de 15000, vuelve a ejecutarlo cambiando `const desde = 0` por `15000`, después por `30000`, hasta completar el texto.

### 5. Datos estructurados completos

```js
(() => [...document.querySelectorAll('script[type="application/ld+json"]')]
  .map((s, i) => 'BLOQUE ' + (i + 1) + ':\n' + s.textContent.trim())
  .join('\n\n')
  .replace(/\\\//g, '/')
  .replace(/(https?:\/\/[^"\s?#]+)\?[^"\s]*/g, '$1 [con parámetros]')
  .slice(0, 20000) || '(la página no tiene datos estructurados JSON-LD)')()
```

Sirve para revisar tipo, fechas y lugar dentro del JSON-LD. Las direcciones quedan sin parámetros, así que no pegues esta salida en un validador: para validar, ver la última sección.

### 6. HTML de los bloques del editor (opcional, en wp-admin)

```js
(() => {
  const editores = window.tinymce ? tinymce.get() || [] : []
  return editores.map(e => {
    let html = ''
    try { html = e.getContent() } catch (err) { html = '(no se pudo leer)' }
    return 'EDITOR ' + e.id + ':\n' + html.replace(/(href|src)="([^"?]*)\?[^"]*"/g, '$1="$2 [con parámetros]"').slice(0, 6000)
  }).join('\n\n') || '(no hay editores visuales en esta pantalla)'
})()
```

Sirve para ver estilos en línea, texto oculto, negritas usadas como subtítulos o enlaces sin texto.

### Si la extensión igual bloquea la respuesta

- No busques otra vía para sacar ese resultado (paneles en la página u otras herramientas): la extensión lo bloquea porque detectó direcciones con parámetros u otros datos sensibles. Revisa qué campo trae una dirección con parámetros, quítalo o recórtalo en el fragmento y vuelve a ejecutarlo.
- Si igual no se puede, pide a la persona que copie y pegue ese dato (ver "Sin Claude en Chrome: qué pedirle al periodista") y anótalo en "Lo que no se pudo revisar" del informe.
- Si el primer `javascript_tool` justo después de navegar falla, reintenta una vez.
- La extensión corta los scripts que pasan de unos 45 segundos. Estos fragmentos tardan menos de un segundo.

## Lo que ves con sesión no siempre es lo que ve el público

Lo que ves con tu sesión iniciada puede no ser lo mismo que ve el público: por un rato, el público puede seguir viendo una versión anterior de la nota. Si algo no calza con lo que dice el periodista (por ejemplo, un dato que ya corrigió), pídele que abra la URL en una ventana de incógnito y te diga qué ve. Si la copia vieja no se actualiza, eso lo resuelve el equipo web.

## Sin Claude en Chrome: qué pedirle al periodista

Pídele que copie y pegue:

1. El texto completo desde la vista previa (así se ve como lo verá el público) o, si la nota aún no está en WordPress, desde el documento de prensa.
2. De la caja de Yoast: frase clave, título SEO y meta descripción.
3. El slug, que aparece bajo el titular como enlace permanente.
4. Categoría, etiquetas y extracto.
5. Los subtítulos, indicando cuáles están como "Encabezado 2" o "Encabezado 3" en el menú de formato del editor y cuáles son solo texto en negrita.
6. El texto alternativo de cada imagen.
7. Cada enlace: texto y destino.

Avísale que con texto pegado no se pueden revisar los datos estructurados, la carga de las imágenes, robots ni canonical. En el informe van en "Lo que no se pudo revisar".

## Formato estándar: metadatos del borrador o de la nota

Llena este bloque y úsalo como contexto de la revisión. Escribe "(vacío)" cuando el campo existe pero está en blanco y "(no revisado)" cuando no se pudo ver. En el Workflow, la parte de METADATOS va en `args.metadatos` (mejor como este texto, tal cual, o como objeto con los mismos campos) y cada línea de CONTEXTO va en su propio campo de `args` (`frases_clave`, `contexto_evento`, `notas_anteriores`, `busquedas_observadas`, `fecha_hoy`).

```text
METADATOS DE LA NOTA
Estado: [borrador o publicada]
URL o slug: /[slug-de-la-nota]/
Fecha de publicación: [FECHA]
Última actualización: [FECHA]
Titular (H1): [titular]
Título SEO (Yoast): [título tal como se ve en la pestaña del navegador]
Meta descripción (Yoast): [texto]
Frase clave de Yoast: [frase o (vacío)]
Bajada: [texto]
Extracto: [texto o (vacío)]
Categoría: [categoría]
Etiquetas: [etiquetas o (vacío)]
Encabezados en orden:
  H2: [subtítulo]
  H3: [subtítulo]
Párrafos en negrita que parecen subtítulos:
  [texto]
Imágenes (archivo | ALT | tamaño | carga | destacada):
  [archivo] | ALT: [texto o (vacío)] | [ancho]x[alto] | [lazy o normal] | [sí o no]
Enlaces (texto | destino | tipo | pestaña nueva | rel):
  [texto] | [destino sin parámetros] | [interno, otro sitio de la institución o externo] | [sí o no] | [rel]
Datos estructurados: [tipos, por ejemplo Article, WebPage, BreadcrumbList]
Robots: [por ejemplo index, follow]
Canonical: [URL limpia o (provisorio en la vista previa)]
Imagen para redes (og:image): [archivo]
Palabras (aprox.): [número]
Bloques automáticos de la plantilla: [por ejemplo relacionados al final]

CONTEXTO
Frases clave objetivo: [frase principal], [variante]
Datos confirmados por prensa: [FECHA], [HORA], [CIUDAD], [RECINTO], [URL OFICIAL]
Por confirmar: [dato]
Notas anteriores del mismo tema: [URL] (título SEO, si enlaza o no a la nueva)
Búsquedas observadas: [búsqueda], [búsqueda]
Fecha de hoy: [AAAA-MM-DD]
```

## Un 403 no significa que Google no pueda leer la nota

teleton.cl usa una protección antibots que responde con un desafío o un error 403 a lo que no es un navegador: curl, el lector web de Claude y algunos validadores externos. Por eso esas herramientas pueden fallar aunque Google rastree bien la nota.

- No concluyas que Google no puede leer la nota por un 403 en una herramienta. Lee el sitio con Claude en Chrome.
- Para saber qué ve Google, quien tenga acceso a Search Console usa "Inspeccionar URL" y luego "Probar URL publicada": muestra si Google pudo obtener la página, una captura de cómo la ve y el HTML que recibió ([ayuda de Search Console](https://support.google.com/webmasters/answer/9012289?hl=es)).
- Si un validador externo de datos estructurados falla con 403, pega el código fuente de la página (en Chrome: clic derecho, "Ver código fuente de la página") en su opción de código, o usa la inspección de Search Console. El detalle de la validación está en la skill `visibilidad-ia`.
- Si Search Console dice que Google no pudo obtener la página, o las vistas previas en redes salen sin imagen, avisa al equipo web.
