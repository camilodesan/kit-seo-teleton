# Claude en Chrome con WordPress y los paneles de Google

Claude en Chrome es la extensión que deja a Claude trabajar en tu propio Chrome, con las sesiones que ya tienes abiertas. Con ella, Claude puede leer y preparar un borrador en wp-admin y revisar Search Console, Google Analytics 4 (GA4), YouTube Studio y Google Trends sin que tengas que copiar y pegar. Esta guía explica cuándo usarla, cómo pedirle las cosas y las técnicas que nos funcionaron.

- Cómo instalarla y conectarla: [instalacion.md](instalacion.md#chrome-no-conectado).
- Documentación oficial, en inglés: [Get started with Claude in Chrome](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome) y [Use Claude Code with Chrome](https://code.claude.com/docs/en/chrome).
- Si no tienes la extensión, las skills igual funcionan: pega el texto o el HTML del borrador, o los datos que te pida Claude.

## En corto

- Para todo lo que pide iniciar sesión (wp-admin, Search Console, GA4, YouTube Studio), usa Claude en Chrome.
- En WordPress, Claude trabaja solo en borradores y guarda con "Guardar borrador". Publicar es decisión de quien firma o edita la nota.
- Las contraseñas y las verificaciones antirrobots las haces tú. Claude se detiene y te avisa.
- Lo que Claude lee en tus paneles queda en la conversación: pídele solo lo necesario.

## Chrome o el navegador integrado

La app de escritorio de Claude trae su propio navegador, el navegador integrado. Es un navegador aparte, con su propio perfil: no ve las sesiones de tu Chrome, así que no tiene tu sesión de wp-admin ni tu cuenta de Google. Además, el sitio institucional tiene una protección antibots que puede responder con un desafío o con un error 403 a lo que no reconoce como un navegador normal. En wp-admin, eso le pasó al navegador integrado.

| Tarea | Usa | Por qué |
|---|---|---|
| Leer o preparar un borrador en wp-admin | Claude en Chrome | Necesita tu sesión de WordPress |
| Search Console, GA4 y YouTube Studio | Claude en Chrome | Necesitan tu cuenta de Google de trabajo |
| Buscar en Google como se ve desde Chile | Claude en Chrome | Google le pidió su verificación antirrobots antes al navegador integrado |
| Google Trends | Cualquiera de los dos | Es público y no pide sesión |
| Ver una nota publicada como la ve el público | Una ventana privada que abres tú | Sin tu sesión ves lo mismo que la gente. El navegador integrado también sirve, salvo que el sitio le muestre el desafío antibots |
| Leer páginas públicas de otros sitios | Cualquiera de los dos | No piden sesión |

No hace falta iniciar sesión con tu cuenta de trabajo en el navegador integrado: para todo lo que pide cuenta, usa Chrome. Si en tu Claude aparecen otros conectores para controlar Chrome, no los necesitas: esta guía usa solo Claude en Chrome.

## Antes de empezar

1. Abre Chrome en el perfil donde tienes tu cuenta de trabajo, en una ventana normal. En una ventana de incógnito no están tus sesiones. La extensión funciona en el perfil de Chrome donde la instalaste.
2. Inicia sesión tú en wp-admin y en tu cuenta de Google de trabajo. Si tienes varias cuentas de Google en el mismo Chrome, fíjate cuál está activa: una cuenta puede ver GA4 y no tener acceso a la propiedad de Search Console. Si la propiedad no aparece, pide acceso a quien la administra antes de seguir.
3. Revisa la conexión. En la terminal, abre Claude con `claude --chrome`, o escribe `/chrome` dentro de la sesión para ver el estado, los permisos y la opción de reconectar. En la app de escritorio, pídelo explícitamente: "usa Claude en Chrome". Si no lo pides, Claude puede abrir el navegador integrado, que no tiene tus sesiones. Si algo falla, sigue [Chrome no conectado](instalacion.md#chrome-no-conectado).
4. Cuando Claude o la extensión te pidan permiso para un sitio, autoriza solo los que la tarea necesita: el wp-admin del sitio, Search Console, GA4, YouTube Studio, Google Trends o la búsqueda de Google.
5. Deja la ventana de Chrome a la vista mientras Claude trabaja: hay paneles de Google que no dibujan sus tablas si la ventana está minimizada u oculta. Claude abre sus propias pestañas: no las cierres ni trabajes en ellas mientras tanto.

## Cómo pedirle las cosas

Pídelo con tus palabras y di siempre si Claude puede cambiar algo o solo mirar. Ejemplos:

- "Abre en Chrome el borrador [URL DE EDICIÓN] y léeme el título, el slug, la frase clave y la meta de Yoast, el extracto y las etiquetas. No cambies nada."
- "Aplica en el borrador el título SEO, la meta descripción y la frase clave que acordamos. Guarda como borrador y no publiques."
- "En Search Console, dime con qué búsquedas llegó la gente a /gira-teleton-2024/ en los últimos 16 meses."
- "En GA4, muéstrame las páginas de destino que contienen 'gira' entre [FECHA] y [FECHA]."
- "En YouTube Studio, dime de dónde vinieron las vistas de la transmisión [NOMBRE DEL LIVE]. No descargues planillas."
- "Busca 'entradas teleton' en Google como se ve desde Chile y dime qué aparece arriba."

Las skills del kit ya traen estos pasos. Por ejemplo, [revisar-nota](../plugins/seo-teleton/skills/revisar-nota/SKILL.md) lee el borrador e [investigar-busquedas](../plugins/seo-teleton/skills/investigar-busquedas/SKILL.md) abre Search Console y Google Trends.

## Reglas para trabajar en wp-admin

- Claude trabaja sobre un borrador o una copia. No publica, no programa y no cambia una nota publicada sin el OK explícito de quien la firma o la edita.
- Para guardar, Claude usa "Guardar borrador". En una nota ya publicada ese botón no existe: "Actualizar" cambia la nota en vivo al instante. Por eso, en una nota publicada, Claude prepara los cambios y te los muestra (antes, después y por qué) para que la persona responsable dé el OK.
- Antes de editar, Claude recarga el editor y revisa que nadie más tenga abierta la nota. WordPress avisa cuando otra persona la está editando: en ese caso Claude no elige "Tomar el control" y te pregunta. WordPress no avisa si la nota está abierta en otra pestaña con tu mismo usuario: ciérrala mientras Claude edita, o recárgala antes de volver a trabajar en ella, porque guardar desde una pestaña vieja borra los cambios de Claude.
- Sin decisión del equipo no se tocan el slug de una nota publicada, las notas de otros años ni las redirecciones.
- Claude no agrega datos que prensa o la fuente oficial no hayan confirmado. Si falta uno, lo deja marcado como pendiente.
- Después de guardar, revisa la vista previa. Cuando la nota se publique, mírala como el público: en una ventana privada, sin sesión.
- No pegues ni dejes en la nota datos de pacientes o familias que no estén publicados y autorizados.

## Técnicas que funcionaron

Esta parte es más técnica. No necesitas entenderla, pero sirve para saber qué pedir. Las skills ya traen lo esencial: si algo falla, pídele a Claude que lea esta guía y dale su enlace en GitHub, `https://github.com/camilodesan/kit-seo-teleton/blob/main/docs/claude-en-chrome.md`. Varias técnicas dependen de cómo se comportó la extensión en nuestras pruebas y pueden cambiar con nuevas versiones. Los fragmentos se corren con la herramienta `javascript_tool` de Claude en Chrome. Los selectores de WordPress (como `#title`) son los del editor clásico. Los de ACF pueden cambiar según la versión del plugin: si uno no aparece, Claude revisa primero la página antes de seguir.

### Leer un borrador sin tocar nada

Claude abre la pantalla de edición del borrador y lee todos los campos en una sola pasada:

```js
(() => {
  const valor = (selector) => document.querySelector(selector)?.value ?? null;
  const datos = {
    titulo: valor('#title'),
    slug: valor('#post_name') || document.querySelector('#editable-post-name-full')?.innerText.trim(),
    estado: document.querySelector('#post-status-display')?.innerText.trim(),
    yoast: [...document.querySelectorAll('input[id^="yoast_wpseo_"], textarea[id^="yoast_wpseo_"]')]
      .filter((campo) => campo.value)
      .map((campo) => [campo.id, campo.value]),
    extracto: valor('#excerpt'),
    etiquetas: valor('#tax-input-post_tag'),
    editores: (window.tinymce ? tinymce.get() : []).map((editor) => ({ id: editor.id, html: editor.getContent().slice(0, 4000) })),
    bloquesAcf: [...document.querySelectorAll('.acf-flexible-content .layout')]
      .filter((bloque) => !bloque.closest('.clones') && !bloque.classList.contains('acf-clone'))
      .map((bloque) => bloque.dataset.layout),
  };
  return JSON.stringify(datos).split('?').join('[?]');
})()
```

- La última línea cambia cada `?` por `[?]`, porque la extensión bloquea las respuestas que traen direcciones con parámetros (ver más abajo). Al leer el resultado, `[?]` es un signo de interrogación.
- `editores` trae los primeros 4.000 caracteres de cada editor. Si un texto es más largo, Claude lo lee por partes.
- `bloquesAcf` lista los bloques del contenido flexible en orden. Se descartan los clones, que son plantillas ocultas que ACF guarda en la misma página.
- Si el cuadro Slug no aparece, se activa en Opciones de pantalla, arriba a la derecha del editor.
- La guía completa para leer un borrador o una nota publicada, con más fragmentos, está en [como-leer-un-borrador.md](../plugins/seo-teleton/skills/revisar-nota/como-leer-un-borrador.md).

Para ubicar los campos ACF de cada bloque (por ejemplo, la bajada), Claude lee sus atributos `data-name` y `data-type`:

```js
[...document.querySelectorAll('.acf-field')]
  .filter((campo) => !campo.closest('.clones'))
  .map((campo) => [campo.dataset.name, campo.dataset.type].join(' | '))
  .join(String.fromCharCode(10))
```

La vista previa de WordPress muestra cómo la plantilla arma el H1, la bajada, el extracto y la imagen destacada. Claude también puede leerla, sin devolver la dirección de la página. Para mirar sin cambiar nada, Claude la abre en una pestaña nueva por su dirección y no con el botón Vista previa: en un borrador, ese botón puede guardar lo que haya en el formulario.

### Editar campos del borrador

Solo con una instrucción explícita, como "aplica los cambios", y solo en borrador.

Los campos de texto (título, extracto, los campos ACF de texto simple como la bajada y el slug, este último solo si se acordó cambiarlo) se cambian escribiendo el valor y disparando los eventos `input` y `change`. Sin esos eventos, la página no se entera del cambio y puede no guardarlo:

```js
(() => {
  const poner = (selector, texto) => {
    const campo = document.querySelector(selector);
    if (!campo) return selector + ': no existe';
    campo.value = texto;
    campo.dispatchEvent(new Event('input', { bubbles: true }));
    campo.dispatchEvent(new Event('change', { bubbles: true }));
    return selector + ': listo';
  };
  return [poner('#title', '[TITULAR NUEVO]'), poner('#excerpt', '[EXTRACTO NUEVO]')].join(' | ');
})()
```

El cuerpo de la nota y los campos ACF de tipo editor son editores TinyMCE. Se cambian con su propio método y después se guarda el contenido en el formulario y se avisa el cambio. El id de cada editor sale de la lectura anterior (`editores`):

```js
(() => {
  const editor = tinymce.get('[ID DEL EDITOR]');
  if (!editor) return 'no existe ese editor';
  if (editor.isHidden()) return 'pasa el editor a la pestaña Visual antes de seguir';
  editor.setContent('[HTML NUEVO]');
  editor.save();
  editor.fire('change');
  return 'listo';
})()
```

Yoast (frase clave, título SEO y meta descripción) se cambia mejor con su propio almacén de datos que escribiendo en sus campos ocultos:

```js
(() => {
  const yoast = wp.data.dispatch('yoast-seo/editor');
  yoast.setFocusKeyword('[FRASE CLAVE]');
  yoast.updateData({ title: '[TÍTULO SEO]', description: '[META DESCRIPCIÓN]' });
  return 'listo';
})()
```

- Después, Claude revisa en la caja de Yoast que se vean los textos nuevos.
- `wp.data.select('yoast-seo/editor').getResultsForFocusKeyword()` entrega los puntos del análisis de Yoast con su puntaje: los de 7 o menos no están en verde. Al devolverlos, Claude cambia los `?` igual que en la lectura del borrador.
- Si el almacén no responde, se hace a mano en la caja de Yoast: clic en el campo, seleccionar todo, borrar y escribir de nuevo.

Etiquetas: primero se reutilizan las que ya existen, porque una etiqueta nueva por cada nota no ayuda. Al escribir en la caja Etiquetas, WordPress sugiere las existentes. Para agregarlas:

```js
(() => {
  document.querySelector('#new-tag-post_tag').value = '[ETIQUETA 1], [ETIQUETA 2]';
  document.querySelector('#tagsdiv-post_tag .tagadd').click();
  return document.querySelector('#tax-input-post_tag').value;
})()
```

Para buscar etiquetas existentes con la sesión abierta, si la página tiene `wp.apiFetch`, el resultado se guarda en `window.__x` y se lee después (ver "Barridos largos"):

```js
window.__x = null;
wp.apiFetch({ path: '/wp/v2/tags?search=[TÉRMINO]&per_page=30&_fields=name,count' })
  .then((lista) => { window.__x = lista.map((etiqueta) => etiqueta.name + ' (' + etiqueta.count + ')'); });
'buscando'
```

Para guardar, Claude hace clic en "Guardar borrador" (`#save-post`), pero solo si el botón dice eso. Si no existe o dice otra cosa, como "Guardar como pendiente", la nota no es un borrador: Claude se detiene y pregunta. Después recarga el editor, vuelve a leer los campos para confirmar que los cambios quedaron y revisa la vista previa.

El texto alternativo de la biblioteca de medios lo usan la imagen destacada y los campos de imagen de ACF: si esa imagen está en notas publicadas, el cambio se ve ahí al instante, así que pide el OK antes de tocarlo. Las imágenes insertadas dentro del editor guardan su texto alternativo en el HTML de la nota: se corrige en la misma nota (clic en la imagen, lápiz y campo Texto alternativo), porque cambiarlo en la biblioteca no las actualiza.

### Respuestas bloqueadas por direcciones con parámetros

En nuestras pruebas, la extensión bloqueó las respuestas de JavaScript que traían direcciones con parámetros, es decir, con un `?` seguido de datos, como `?p=` o `?utm_source=`. Para evitarlo:

- Devuelve índices, conteos o textos, no direcciones. Nunca devuelvas `location.href`.
- Cambia los `?` por `[?]` antes de devolver el resultado, como en la lectura del borrador. Hazlo solo con el texto de la nota (por ejemplo, para revisar enlaces con UTM).
- Si necesitas leer muchas direcciones, quítales los parámetros antes de devolverlas, o vuélcalas sin parámetros en un panel sobre la página y léelo con `get_page_text`. Úsalo en páginas públicas o con el contenido de la nota, nunca para listar enlaces de wp-admin, Search Console, GA4 o YouTube Studio: ahí los parámetros traen códigos de sesión e IDs de notas o de cuentas. Por ejemplo, para listar sin parámetros los enlaces de una página pública:

```js
(() => {
  const filas = [...document.querySelectorAll('a')].map((enlace) => enlace.innerText.trim() + ' | ' + enlace.origin + enlace.pathname);
  const panel = document.createElement('article');
  panel.id = 'volcado-claude';
  panel.style.cssText = 'position:fixed;inset:0;z-index:99999;overflow:auto;background:#fff;color:#000;white-space:pre-wrap;font:13px monospace;padding:16px';
  panel.textContent = filas.join(String.fromCharCode(10));
  document.body.appendChild(panel);
  return 'panel listo con ' + filas.length + ' filas';
})()
```

Al terminar, Claude quita el panel con `document.getElementById('volcado-claude').remove()`. El panel solo se ve en tu pantalla: no cambia nada del sitio.

### Barridos largos

En nuestras pruebas, la extensión cortó cada ejecución de JavaScript cerca de los 45 segundos. Para recorrer muchas páginas, Claude lanza el trabajo en segundo plano con `async`, guarda el resultado en `window.__x` y lo lee después. Este ejemplo junta el título SEO que Yoast le da a las 1.000 notas más recientes, con la API de WordPress y desde wp-admin:

```js
window.__x = { listo: false, filas: [], error: null };
(async () => {
  try {
    for (let pagina = 1; pagina <= 10; pagina++) {
      const respuesta = await fetch('/wp-json/wp/v2/posts?per_page=100&page=' + pagina + '&_fields=slug,yoast_head_json.title');
      if (!respuesta.ok) break;
      const lista = await respuesta.json();
      if (!lista.length) break;
      for (const item of lista) window.__x.filas.push([item.slug, item.yoast_head_json?.title ?? '']);
    }
  } catch (error) {
    window.__x.error = String(error);
  }
  window.__x.listo = true;
})();
'lanzado'
```

Después, Claude pregunta cómo va con `JSON.stringify({ listo: window.__x.listo, total: window.__x.filas.length, error: window.__x.error })` y lee las filas por partes, por ejemplo `JSON.stringify(window.__x.filas.slice(0, 200))`.

Dentro de `browser_batch`, que encadena varios pasos en una sola orden, evita las barras invertidas en el JavaScript: en nuestras pruebas rompieron el formato del pedido. Para un salto de línea usa `String.fromCharCode(10)`, como en los ejemplos.

### Avisos que bloquean la extensión

- Un `alert()` deja a la extensión esperando: no recibe más órdenes hasta que alguien cierre el aviso. Si Claude va a hacer clic en un botón que muestra un `alert`, antes define `window.alert = () => {}` en esa página.
- Claude no hace clic en botones que borran, como "Mover a la papelera" o "Eliminar permanentemente". Además de borrar, algunos muestran un aviso de confirmación que también bloquea.
- Si sales del editor o lo recargas con cambios sin guardar, Chrome pregunta si quieres salir del sitio, y ese aviso también bloquea. Guarda el borrador antes de salir o recargar.
- Si un aviso quedó abierto y Claude no responde, ciérralo tú en Chrome y dile a Claude que siga.

### Si `javascript_tool` falla justo después de abrir una página

A veces la primera ejecución de JavaScript después de `navigate` falla, por ejemplo con un error que menciona páginas `chrome://`. Reintenta una vez. Si vuelve a fallar, abre una pestaña nueva o detente y explica qué pasó: no insistas con lo mismo.

### Tablas que `get_page_text` no ve

- `get_page_text` lee bien las tablas de los informes estándar de GA4 y de Search Console.
- Las tablas hechas como grilla se leen con JavaScript sobre sus filas y celdas:

```js
[...document.querySelectorAll('[role="row"]')]
  .map((fila) => [...fila.querySelectorAll('[role="gridcell"], [role="columnheader"]')]
    .map((celda) => celda.innerText.trim())
    .join(' | '))
  .join(String.fromCharCode(10))
```

- Las tablas del modo avanzado de YouTube Studio tienen su propio formato (ver más abajo).

### Search Console

- El informe de rendimiento guarda hasta 16 meses de datos. La tabla carga en la página hasta 1.000 filas aunque muestre 10: cambia las filas por página abajo a la derecha de la tabla, o pide a Claude que las lea todas con JavaScript.
- Para abrir un informe ya filtrado (fechas, consulta, página o desglose), Claude arma la dirección con parámetros, sin hacer clic en cada filtro: ver [trucos-de-url.md](../plugins/seo-teleton/skills/investigar-busquedas/trucos-de-url.md).
- Para pedir indexación, Claude escribe la dirección en la barra "Inspeccionar URL" de arriba, porque el enlace directo a la inspección no funcionó en nuestras pruebas. Una dirección a la vez, y antes de hacer clic confirma que la inspeccionada es la correcta: un clic apurado vuelve a pedir la anterior y gasta cupo.
- La cuota diaria para pedir indexación es baja: úsala en las notas importantes. Si aparece el aviso de cuota superada, se sigue otro día. Más en [indexacion-y-medicion](../plugins/seo-teleton/skills/indexacion-y-medicion/SKILL.md).

### GA4

- `get_page_text` lee las tablas de los informes estándar.
- Para abrir un informe ya filtrado (rango de fechas, filtro de la tabla y 250 filas por página): ver [trucos-de-url.md](../plugins/seo-teleton/skills/investigar-busquedas/trucos-de-url.md).
- Los informes estándar conservan los años anteriores. Las Exploraciones solo llegan hasta donde lo permita la retención de datos configurada en la propiedad.
- Las cifras de hoy y de ayer todavía pueden cambiar mientras GA4 termina de procesarlas: compáralas recién cuando estén cerradas.
- No devuelvas la dirección de la página: en GA4 trae parámetros y la extensión bloquea la respuesta.

### YouTube Studio sin exportar planillas

- Entra con la cuenta que administra el canal (menú del avatar y luego Cambiar de cuenta). Si Studio abre otra cuenta y ofrece algo como "Restablecer el canal", no lo aceptes.
- Abre Analytics y después Modo avanzado desde el menú. Desde ahí, Claude cambia estos parámetros en la dirección y no necesita descargar planillas:
  - `dimension`: cómo se agrupa la tabla. Por ejemplo `VIDEO`, `TRAFFIC_SOURCE_TYPE` (fuente de tráfico), `PLAYBACK_LOCATION_TYPE` (dónde se reprodujo), `COUNTRY` o `CREATOR_CONTENT_TYPE`.
  - `time_period`: es obligatorio, porque sin él la página queda en blanco. Acepta `current_year`, `lifetime` o un rango de dos fechas en milisegundos separadas por coma. Las fechas del rango se cuentan en hora del Pacífico de Estados Unidos.
  - Para bajar al detalle de una fuente: `ddr_dimension=TRAFFIC_SOURCE_TYPE`, `ddr_value` con la fuente y `dimension=TRAFFIC_SOURCE_DETAIL`. Con `YT_SEARCH` ves los términos que buscó la gente en YouTube, con `EXT_URL` los sitios externos que mandaron vistas (incluido el sitio propio) y con `YT_RELATED` los videos sugeridos.
  - Para ver en qué sitios se vio el video incrustado: primero `PLAYBACK_LOCATION_TYPE` y después `ddr_value=EMBEDDED` con `dimension=PLAYBACK_LOCATION_DETAIL`.
- Son parámetros que observamos en la interfaz, no una función documentada por Google. Si uno deja de funcionar, aplica el filtro a mano una vez y copia la dirección que queda.
- Si entre las fuentes de tráfico no aparece "Publicidad de YouTube", los anuncios no le trajeron vistas a ese video en ese período.
- Las tablas del modo avanzado no se leen con `get_page_text`. Se leen con JavaScript:

```js
[...document.querySelectorAll('yta-explore-table-row')]
  .map((fila) => fila.innerText.split(String.fromCharCode(10)).join(' | '))
  .join(String.fromCharCode(10))
```

- Las pestañas normales de Analytics sí se leen con `get_page_text`.
- Leer en pantalla evita descargar planillas, que dejan archivos con datos del canal en el computador.
- En Studio no hay borrador: si cambias el título, la descripción o las etiquetas de un video y guardas, el cambio se publica. Pide el OK antes de guardar.

### Google Trends

- Es público: sirve Chrome o el navegador integrado.
- Filtra por Chile y mira un año a la vez para ver cuándo empieza a subir una búsqueda. Compara variantes: con y sin tilde, con el año, con la ciudad.
- Las cifras de Trends son relativas (de 0 a 100 dentro del mismo gráfico), no cantidades de búsquedas.
- Si Trends responde que hay demasiadas solicitudes (error 429), espera un rato antes de reintentar y no abras muchos enlaces seguidos.
- Cómo armar la dirección con los filtros y cómo leer los resultados: [investigar-busquedas](../plugins/seo-teleton/skills/investigar-busquedas/SKILL.md) y [trucos-de-url.md](../plugins/seo-teleton/skills/investigar-busquedas/trucos-de-url.md).

### Google como se ve desde Chile

Para ver los resultados como alguien en Chile y con menos personalización, se agregan parámetros a la búsqueda:

```text
https://www.google.com/search?q=entradas+teleton&gl=cl&hl=es-419&pws=0
```

- `gl=cl`: resultados de Chile.
- `hl=es-419`: interfaz en español de Latinoamérica.
- `pws=0`: pide resultados sin personalizar según tu historial. Google no documenta este parámetro, así que su efecto puede cambiar.

Aun así, los resultados cambian según el lugar, el dispositivo y el momento. Úsalo para ver qué formatos aparecen (videos, la etiqueta "En vivo", respuestas con IA, preguntas relacionadas) y quién está arriba, no como prueba de posición: las posiciones se leen en Search Console.

No hagas muchas búsquedas seguidas desde un navegador manejado por Claude. Si Google muestra su verificación antirrobots, no se esquiva: espera o revisa tú a mano. En nuestras pruebas, el navegador integrado recibió la verificación a la tercera búsqueda seguida, y Chrome con estos parámetros no la pidió.

## Cuando algo falla

| Lo que ves | Qué hacer |
|---|---|
| Claude dice que la extensión no está conectada | Sigue [Chrome no conectado](instalacion.md#chrome-no-conectado): Chrome abierto, extensión con la misma cuenta y organización de Claude, y `/chrome` para reconectar. |
| Claude quedó esperando y no hace nada en Chrome | Probablemente hay un aviso abierto en la página. Ciérralo tú y dile que siga. |
| Aparece una pantalla de inicio de sesión o una verificación antirrobots | Hazlo tú y avísale a Claude. Claude no escribe contraseñas ni resuelve verificaciones. |
| Una tabla sale vacía | Deja la ventana de Chrome a la vista y pide leer la tabla con JavaScript. |
| La respuesta de Claude llega bloqueada | Traía direcciones con parámetros: quítaselos antes de devolver el resultado (ver "Respuestas bloqueadas por direcciones con parámetros"). |
| Un script se corta a medias | Pasó el límite de tiempo: usa un barrido en segundo plano con `window.__x`. |
| Search Console no muestra la propiedad | Estás con otra cuenta de Google o sin acceso: cambia de cuenta o pide acceso. |
| Studio abre otra cuenta u ofrece "Restablecer el canal" | No aceptes. Cambia de cuenta desde el avatar. |

Si después de dos o tres intentos algo sigue fallando, Claude se detiene, explica qué intentó y te pregunta cómo seguir.

## Privacidad

- Lo que Claude lee en wp-admin, Search Console, GA4 o YouTube Studio queda en la conversación. Pídele solo lo necesario para la tarea.
- No le pidas abrir tu correo, formularios con datos de personas, la lista de usuarios de WordPress ni sistemas con datos de pacientes o donantes.
- La extensión puede grabar lo que hace en un GIF. Esas grabaciones muestran todo lo que está en pantalla, incluidos datos de tu cuenta: revísalas antes de compartirlas.
- Claude no escribe contraseñas ni códigos de verificación. Si llega a una pantalla de inicio de sesión, se detiene y te pide que entres tú.
- Más en [privacidad-y-buenas-practicas.md](privacidad-y-buenas-practicas.md).
