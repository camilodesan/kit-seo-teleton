# Checklist para cargar la nota en WordPress con Yoast

teleton.cl usa WordPress con el editor clásico. El contenido de cada nota se arma con bloques ACF de contenido flexible (la bajada es un campo de texto plano y el cuerpo va en bloques de texto con su propio editor) y el SEO se completa en la caja de Yoast SEO. Este checklist sirve para quien carga la nota a mano y para Claude cuando el periodista le pide dejarla como borrador.

## Antes de empezar

- Trabaja sobre un borrador. Si la nota ya está publicada, no la toques sin el OK explícito de quien la firma o la edita: en una nota publicada, «Actualizar» cambia la página en vivo al instante.
- Recarga la página del editor. Si WordPress avisa que otra persona está editando la nota, no elijas «Tomar el control»: detente y coordina.
- Cierra otras pestañas con la misma nota: si alguien guarda desde una pestaña vieja, sobrescribe la versión nueva.
- Ten a mano la ficha de entrega completa.

## Carga campo por campo

| Paso | Campo de WordPress | Qué va (de la ficha) |
|---|---|---|
| 1 | Título, arriba del editor | H1 |
| 2 | Bloque ACF de bajada | Bajada, en texto plano |
| 3 | Bloque ACF de texto, pestaña «Texto» del editor | Cuerpo en HTML. Después mira la pestaña «Visual» para comprobar subtítulos, listas y enlaces |
| 4 | Caja de Yoast, frase clave objetivo | Frase clave |
| 5 | Caja de Yoast, vista previa del buscador | Título SEO, slug y meta descripción |
| 6 | Caja de Yoast, pestaña Schema | Tipo de artículo de noticias (NewsArticle), si es una noticia |
| 7 | Categorías | La categoría que corresponde, una principal |
| 8 | Etiquetas | Las de la ficha, reutilizando las que ya existen |
| 9 | Extracto | El de la ficha, o vacío si la plantilla lo muestra sobre la foto |
| 10 | Imagen destacada | La foto, con su texto alternativo |
| 11 | Biblioteca de medios | Texto alternativo de cada imagen |
| 12 | Caja «Publicar» | «Guardar borrador» y después la vista previa. Nunca «Publicar» ni «Programar» sin OK |

Detalles que importan:

- Título SEO en Yoast: haz clic en el campo, selecciona todo, borra y escribe el de la ficha. Así no quedan variables ni restos del título anterior. Revisa en la vista previa de Yoast que no se corte.
- Si el cuerpo está repartido en varios bloques de texto (por ejemplo, con imágenes entre medio), reparte el HTML respetando ese orden.
- Slug: solo en notas nuevas. Antes, confirma que esté libre abriendo `https://www.teleton.cl/[slug]/` en el navegador: si da página no encontrada, está libre. Cambiar el slug de una nota publicada cambia su dirección. WordPress suele redirigir la dirección antigua de una entrada, pero no siempre (por ejemplo, si después otra nota usa ese slug), y Google tarda en actualizarse. Por eso se decide con el equipo y se comprueba que la dirección antigua lleve a la nueva (ver `evento-recurrente` e `indexacion-y-medicion`).
- Extracto: antes de llenarlo, mira en la vista previa cómo lo usa la plantilla. En algunas aparece como bajada sobre la foto y queda repetido.
- Etiquetas: busca primero si ya existen y escríbelas igual (no «Teleton» y «Teletón» como dos etiquetas distintas). De 3 a 6 bastan.

## Yoast no lee los bloques ACF

Como el cuerpo de la nota vive en bloques ACF, Yoast no ve el texto: puede marcar «0 palabras», «sin enlaces internos» o «la frase clave no aparece en la introducción» aunque la nota cumpla. Esos semáforos no reflejan la nota real, así que no los persigas: la verificación rápida de la ficha es la que vale.

- Igual completa a mano la frase clave, el título SEO, la meta descripción y el tipo de artículo.
- Lo que sí sirve de Yoast es su vista previa del resultado: muestra si el título o la meta se cortan.
- Existe un complemento que permite a Yoast leer los campos ACF. Si el equipo web lo instala, los semáforos serán más útiles (no probado en Teletón).

## Imagen destacada

- Horizontal, en proporción 16:9 (por ejemplo, 1920 × 1080 px). Nada de fotos verticales de celular en ese espacio.
- Grande: al menos 1200 px de ancho, que es lo que Google recomienda para mostrarla en Discover ([documentación de Google sobre Discover](https://developers.google.com/search/docs/appearance/google-discover)). Recomendación de Google, no probada en Teletón.
- Liviana: menos de 1 MB después de exportarla.
- Con el sujeto lejos del borde superior: la plantilla puede recortar la parte de arriba y cortar las caras.
- Fotos reales cuando la gente espera ver el lugar o el evento, mejor que ilustraciones.
- Con crédito y licencia: fotos propias o con licencia libre comprobada (CC0, dominio público, CC BY o CC BY-SA), con autor y licencia publicados. Deja registro de dónde salió cada una.
- Si la imagen principal carga en diferido o la plantilla no genera versiones por tamaño, avísale al equipo web: afecta lo que tarda en verse la página, que Google mide. No es algo que se arregle desde la nota.

## Texto alternativo

- Toda imagen que aporta información lleva texto alternativo: describe lo que se ve y su contexto, no el nombre del archivo ni una lista de palabras clave ([buenas prácticas de imágenes de Google](https://developers.google.com/search/docs/appearance/google-images)).
- Un texto alternativo vacío no sirve: un lector de pantalla no tiene nada que leer, y en un sitio que trabaja por la inclusión eso importa.
- Afiches: incluye los datos clave que trae la imagen (fechas, horas, ciudades), porque el texto dentro de una imagen no se puede leer.
- Miniaturas de video: «Miniatura del video de [tema]». Logos: «Logo de [organización]».
- Sin datos personales que la nota no publica, como el nombre de una niña o un niño sin autorización.
- Se escribe en la biblioteca de medios, en el campo «Texto alternativo» de cada imagen. Ese texto vale para todas las notas que usan la imagen: si alguna está publicada, el cambio se verá ahí al instante. Por eso, cárgalo solo en imágenes que se subieron para esta nota. Si la imagen ya estaba en la biblioteca, o no lo sabes, trátala como usada en notas publicadas: cambia su texto alternativo solo con el OK de quien edita.

Ejemplos FICTICIOS:

| Mal | Bien |
|---|---|
| `IMG_2045.jpg` | Familias, entre ellas personas usuarias de silla de ruedas, cruzan la meta de la corrida en la costanera |
| corrida inclusiva corrida gratis corrida 2027 | Afiche de la corrida: domingo 17 de enero de 2027, 10:00 hora de Chile, inscripción gratuita |

## Enlaces internos

- Desde la nota nueva: hacia dos o tres notas relacionadas (la del año anterior, el programa, la página de la campaña).
- Hacia la nota nueva: después de publicar, desde dos o tres notas que ya reciben visitas y desde la portada o la sección de noticias, que Google revisa más seguido. Edita esas notas solo con el OK de quien las edita.
- Siempre con texto descriptivo, nunca «aquí». Internos en la misma pestaña.

## Antes de entregar: vista previa

- Guarda con «Guardar borrador» y revisa la vista previa: H1, bajada, recorte de la foto, subtítulos, listas, que el extracto no aparezca repetido y que cada enlace funcione (haz clic en todos).
- Publicar lo decide y lo hace quien edita.

## Después de publicar (lo hace quien edita)

- Abre la nota en una ventana privada, sin sesión: así la ve el público. Con la sesión iniciada los cambios se ven al instante, pero el público puede seguir viendo un rato una copia guardada. Si después de un buen rato no se actualiza, avísale al equipo web.
- Confirma que la dirección quedó como en la ficha, sin «-2» al final: WordPress lo agrega cuando el slug ya estaba usado.
- Pide la indexación en Search Console una sola vez (Inspeccionar URL, Solicitar indexación). Pedirla de nuevo no la acelera y la cuota diaria es baja. El detalle está en `indexacion-y-medicion`.
- Si existe una nota del año anterior sobre lo mismo, agrega al inicio un aviso con enlace a la nueva (ver `evento-recurrente`).
- Si la nota tiene datos que cambian, mantén visible «Actualizado el [FECHA] a las [HORA] (hora de Chile)». Después del evento, pásala a tiempo pasado con el resultado.

## Errores que se repiten

- Imágenes con texto alternativo vacío.
- Imagen destacada en carga diferida.
- Secciones (cada ciudad, fecha o bloque) escritas como párrafos en negrita en vez de subtítulos H2 o H3.
- Frase clave de Yoast vacía.
- Sin etiquetas y sin extracto, o con el extracto repetido sobre la foto.
- Enlaces a mapas que no indican que abren afuera, o que se abren en la misma pestaña.
- Enlaces con texto «aquí» y enlaces externos sin revisar.
- Meta descripción vacía, o título SEO con el lema o el año de la campaña anterior.
- Día de la semana que no calza con la fecha.
- Notas del mismo tema de años distintos sin enlaces entre sí.
- Un primer párrafo que no responde lo esencial.

## Para Claude: cargar el borrador con Claude en Chrome

Úsalo solo cuando el periodista lo pide («cárgala como borrador») y en su Chrome, con su sesión. El navegador integrado de la app no tiene esa sesión y el sitio puede responderle con su desafío antibots. La lectura completa de un borrador, con más fragmentos, está en la skill `revisar-nota` (como-leer-un-borrador.md). La guía general es `docs/claude-en-chrome.md`, en el repositorio del kit.

Reglas:

- Trabaja en una pestaña nueva, no en la que la persona tiene en pantalla.
- Lee antes de escribir: el estado debe decir «Borrador».
- Ejecuta cada fragmento con `javascript_tool`, uno por llamada.
- La extensión bloquea las respuestas que traen direcciones con parámetros (un `?` seguido de datos), porque ahí pueden ir números de entrada o datos de la sesión. No esquives ese bloqueo: las lecturas quitan los parámetros de cada dirección y dejan «[con parámetros]» en su lugar, como la guía de lectura de `revisar-nota`. Nunca devuelvas `location.href` ni pegues en el chat direcciones de wp-admin o de vista previa.
- No uses el número de la entrada ni el de las imágenes fuera de estos fragmentos: no van en la ficha ni en el chat.
- Guarda antes de recargar o de salir del editor: con cambios sin guardar, Chrome muestra un aviso que deja esperando a la extensión.
- Si algo falla dos veces, detente y explica qué pasó. No pruebes caminos que toquen otras notas.

### 1. Leer el editor sin cambiar nada

```js
(() => {
  const q = s => document.querySelector(s);
  const datos = {
    estado: q('#post-status-display')?.innerText.trim(),
    titulo: q('#title')?.value,
    slug: q('#post_name')?.value || q('#editable-post-name-full')?.innerText.trim(),
    yoast: [...document.querySelectorAll('input[id^="yoast_wpseo_"], textarea[id^="yoast_wpseo_"]')].filter(c => c.value).map(c => [c.id, c.value]),
    extracto: q('#excerpt')?.value,
    etiquetas: q('#tax-input-post_tag')?.value,
    editores: (window.tinymce ? tinymce.get() : []).map(e => ({ id: e.id, oculto: e.isHidden(), html: e.getContent().replace(/(href|src)="([^"?]*)\?[^"]*"/g, '$1="$2 [con parámetros]"').slice(0, 4000) })),
    bloquesAcf: [...document.querySelectorAll('.acf-flexible-content .layout')].filter(l => !l.closest('.clones') && !l.classList.contains('acf-clone')).map(l => l.dataset.layout),
    camposAcf: [...document.querySelectorAll('.acf-field')].filter(c => !c.closest('.clones')).map(c => [c.dataset.name, c.dataset.type].join(' | '))
  };
  return JSON.stringify(datos).replace(/(https?:\/\/[^\s"'<>?#\\]+)\?[^\s"'<>\\]*/g, '$1 [con parámetros]');
})()
```

- `editores` trae los primeros 4.000 caracteres de cada editor, con las direcciones sin parámetros. Si un texto es más largo, léelo por partes.
- `camposAcf` muestra el nombre y el tipo de cada campo: de ahí sale el nombre del campo de la bajada.
- Si el cuadro Slug no aparece, se activa en Opciones de pantalla, arriba a la derecha del editor.

### 2. Título, slug, bajada y extracto

Escribe el valor y dispara los eventos `input` y `change`: sin ellos, la página no se entera del cambio y puede no guardarlo. El slug, solo en una nota nueva. Si el extracto debe quedar vacío, usa `''`.

```js
(() => {
  const poner = (campo, texto) => {
    if (!campo) return 'no existe';
    campo.value = texto;
    campo.dispatchEvent(new Event('input', { bubbles: true }));
    campo.dispatchEvent(new Event('change', { bubbles: true }));
    return 'listo';
  };
  const bajada = [...document.querySelectorAll('.acf-field[data-name="NOMBRE_DEL_CAMPO_DE_BAJADA"] textarea, .acf-field[data-name="NOMBRE_DEL_CAMPO_DE_BAJADA"] input[type="text"]')].filter(c => !c.closest('.clones'))[0];
  return [
    'título: ' + poner(document.querySelector('#title'), 'H1 DE LA FICHA'),
    'slug: ' + poner(document.querySelector('#post_name'), 'slug-de-la-nota'),
    'bajada: ' + poner(bajada, 'BAJADA DE LA FICHA'),
    'extracto: ' + poner(document.querySelector('#excerpt'), 'EXTRACTO DE LA FICHA')
  ].join(' | ');
})()
```

### 3. Cuerpo

El cuerpo y los campos ACF de tipo editor son editores TinyMCE. El id sale de la lectura (`editores`).

```js
(() => {
  const editor = tinymce.get('ID_DEL_EDITOR');
  if (!editor) return 'no existe ese editor';
  if (editor.isHidden()) return 'pasa el editor a la pestaña Visual antes de seguir';
  editor.setContent(`HTML DEL CUERPO DE LA FICHA`);
  editor.save();
  editor.fire('change');
  return 'listo';
})()
```

### 4. Yoast

Con el almacén de datos de Yoast, no escribiendo en sus campos ocultos:

```js
(() => {
  const yoast = wp.data.dispatch('yoast-seo/editor');
  yoast.setFocusKeyword('FRASE CLAVE');
  yoast.updateData({ title: 'TÍTULO SEO', description: 'META DESCRIPCIÓN' });
  if (!yoast.setArticleType) return 'listo, pero elige a mano el tipo de artículo en la pestaña Schema';
  yoast.setArticleType('NewsArticle');
  return 'listo';
})()
```

Después, revisa en la caja de Yoast que se vean los textos nuevos. Si el almacén no responde, hazlo a mano: clic en el campo, seleccionar todo, borrar y escribir de nuevo.

### 5. Etiquetas

Primero busca las que ya existen. El resultado queda en `window.__x` y se lee después con `JSON.stringify(window.__x)`:

```js
window.__x = null;
wp.apiFetch({ path: '/wp/v2/tags?search=TÉRMINO&per_page=30&_fields=name,count' })
  .then(lista => { window.__x = lista.map(e => e.name + ' (' + e.count + ')'); }, error => { window.__x = 'error: ' + error.message; });
'buscando'
```

Si la página no tiene `wp.apiFetch`, escribe el término en la caja Etiquetas y mira las sugerencias de WordPress. Para agregarlas:

```js
(() => {
  document.querySelector('#new-tag-post_tag').value = 'ETIQUETA 1, ETIQUETA 2';
  document.querySelector('#tagsdiv-post_tag .tagadd').click();
  return document.querySelector('#tax-input-post_tag').value;
})()
```

### 6. Texto alternativo

Recuerda que se guarda en la biblioteca de medios, vale para todas las notas que usan la imagen y el cambio es inmediato: no queda en borrador. Úsalo solo con imágenes que se subieron para esta nota. Si la imagen ya estaba en la biblioteca, o no lo sabes, trátala como usada en notas publicadas: no cambies su texto alternativo sin el OK de quien edita y, mientras no lo tengas, déjalo en la ficha para que esa persona lo cargue. A mano: biblioteca de medios, clic en la imagen y campo «Texto alternativo». Con JavaScript:

```js
window.__x = null;
wp.apiFetch({ path: '/wp/v2/media/NUMERO_DE_LA_IMAGEN', method: 'POST', data: { alt_text: 'TEXTO ALTERNATIVO' } })
  .then(m => { window.__x = 'guardado: ' + m.alt_text; }, error => { window.__x = 'error: ' + error.message; });
'guardando'
```

### 7. Guardar y comprobar

- Haz clic en «Guardar borrador» (`#save-post`), pero solo si el botón dice eso. Si no existe o dice otra cosa, como «Guardar como pendiente», la nota no es un borrador: detente y pregunta.
- Recarga el editor y vuelve a correr la lectura del paso 1 para confirmar que los cambios quedaron.
- Revisa la vista previa como indica la guía de lectura de `revisar-nota`: ábrela en una pestaña nueva por su dirección, no con el botón, porque en un borrador ese botón guarda lo que haya en el formulario.
- Avisa al periodista qué quedó cargado y qué falta (imagen destacada, categoría, decisión sobre el extracto).

### 8. Después de publicar (lo publica quien edita)

Revisa la nota publicada sin cambiar nada:

```js
(() => {
  const tipos = [];
  document.querySelectorAll('script[type="application/ld+json"]').forEach(s => {
    try { [].concat(JSON.parse(s.textContent)).flatMap(x => x['@graph'] || [x]).forEach(n => tipos.push(n['@type'])); } catch (e) { tipos.push('(JSON-LD con error)'); }
  });
  const datos = {
    robots: document.querySelector('meta[name="robots"]')?.content || '(sin etiqueta robots)',
    canonical: document.querySelector('link[rel="canonical"]')?.href || '(sin canonical)',
    tipos,
    imagenes: [...document.querySelectorAll('img.wp-post-image, article img')].slice(0, 5).map(i => ({ archivo: (i.currentSrc || i.src).split('?')[0].split('/').pop(), carga: i.loading || 'normal', alt: i.alt || '(vacío)' }))
  };
  return JSON.stringify(datos).replace(/(https?:\/\/[^\s"'<>?#\\]+)\?[^\s"'<>\\]*/g, '$1 [con parámetros]');
})()
```

Qué esperar: sin `noindex`, la canonical apuntando a la propia dirección, un tipo de artículo de noticias entre los tipos y la imagen destacada sin carga diferida (`lazy`) y con texto alternativo. Lo que no calce, repórtalo al periodista. Lo de la plantilla (carga diferida, canonical) es para el equipo web.
