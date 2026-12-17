# GA4 y Search Console: cómo responder las preguntas de medición

Para periodistas y editores que quieren saber cómo le fue a una nota y, en la última sección, para el equipo web. Claude puede hacer estas consultas contigo con Claude en Chrome y tu sesión (técnicas en `docs/claude-en-chrome.md` del repositorio del kit).

Los nombres de los menús cambian un poco con las versiones de GA4 y Search Console. Si no encuentras uno, búscalo por su nombre en la barra de búsqueda de la herramienta.

## Qué herramienta responde qué

| Herramienta | Qué mide | Ojo al leer |
|---|---|---|
| Search Console | Lo que pasa en Google antes del clic: impresiones, clics, CTR (porcentaje de impresiones que terminan en clic), posición y consultas, por página, país, dispositivo y fecha | Cuenta aunque la persona rechace cookies. Guarda 16 meses. Oculta las búsquedas muy poco frecuentes, por privacidad |
| GA4 | Lo que pasa dentro del sitio: sesiones, vistas, de dónde llegó la visita, clics y búsquedas internas | Con banner de cookies ve solo a quienes aceptaron: toda cifra es un piso |
| YouTube Studio | Vistas y fuentes de tráfico de los videos | Es otra métrica: no la sumes con GA4 como si midieran lo mismo |
| Bing Webmaster Tools | Búsquedas, clics y enlaces desde Bing | Gratis. Sirve para ver palabras clave y enlaces desde otra fuente |

Para los clics que vienen de Google manda Search Console. Para lo que pasa dentro del sitio, GA4.

## Antes de mirar

- Confirma la cuenta de Google y la propiedad. Con otra cuenta o en la propiedad equivocada vas a ver «sin datos».
- Elige días completos y deja fuera hoy y ayer si la cifra es para un informe: GA4 tarda de 24 a 48 horas en procesar y las cifras cambian después.
- Si comparas un evento entre años, alinea las ventanas a los días del evento (por ejemplo, los tres días previos y el día del cierre), no el mismo rango del calendario.
- Anota la ruta, los filtros y las fechas para que otra persona pueda repetir la consulta.

## Preguntas típicas

### ¿Cuántas visitas tuvo la nota?

Hay dos respuestas correctas. Di cuál estás dando:

- **Sesiones que empezaron en la nota,** es decir, personas que llegaron a la nota desde fuera del sitio: GA4 > Informes > Interacción > Página de destino. Escribe la ruta de la nota en el buscador de la tabla (por ejemplo `/gira-teleton-2024/`).
- **Vistas de la nota,** cada vez que se cargó, también al llegar desde otra página del sitio o al recargar: GA4 > Informes > Interacción > Páginas y pantallas, con el mismo filtro.

Si el sitio tiene banner de cookies, escribe el resultado como piso: «al menos [N] sesiones entre el [FECHA] y el [FECHA], según GA4». Los clics desde Google se buscan en Search Console (más abajo): son otra cifra y no se suman.

### ¿De dónde llegaron?

GA4 > Informes > Interacción > Página de destino. Filtra la nota y agrega con el botón «+» de la tabla una dimensión secundaria: «Fuente / medio de la sesión» para el detalle, o el grupo de canales de la sesión para el resumen.

Cómo leerlo:
- `google / organic`: búsqueda en Google. `bing / organic`: búsqueda en Bing.
- `(direct) / (none)`: directo. Incluye a quien escribió la dirección y, muchas veces, visitas desde apps de mensajería como WhatsApp, que suelen no informar de dónde vienen.
- Fuentes con `social` o `referral`: redes y otros sitios. Si hubo UTM, verás sus valores (por ejemplo `ig / social`).
- «Sin asignar»: GA4 no pudo clasificar la visita, a menudo por UTM mal escritas.

Respuesta tipo: «La gran mayoría llegó desde Google, después directo y redes».

### ¿Con qué búsquedas la encontraron?

Search Console > Rendimiento > Resultados de búsqueda:
1. Activa las cuatro métricas: clics, impresiones, CTR medio y posición media.
2. Añadir filtro > Página > URL exacta, y pega la URL de la nota.
3. Pestaña Consultas: ahí están las búsquedas. Ordénalas por impresiones para ver la demanda y por clics para ver lo que de verdad trajo visitas.
4. Revisa también las pestañas Dispositivos y Países: las posiciones en celular y en computador difieren, y las búsquedas desde otros países bajan el CTR. Cada tipo de búsqueda (web, imágenes, videos, noticias) se mira por separado, con el filtro de tipo de búsqueda de arriba.

La suma de las consultas da menos que el total de la página porque Google oculta las búsquedas muy poco frecuentes. Si GA4 está vinculado con Search Console, lo mismo se ve en GA4, en el informe «Consultas de búsqueda orgánica de Google».

### ¿La nota mandó lectores a otro sitio?

Sirve para saber si una nota llevó a la boletería, a YouTube, a la página de donaciones o a un sitio aliado.

1. Revisa que la medición exista: GA4 > Administrar > Flujos de datos > [flujo web] > Medición mejorada > «Clics de salida». Si está activa, GA4 registra el evento `click` con los parámetros `link_url`, `link_domain` y `outbound`. Algunos sitios usan además un evento propio, por ejemplo `outbound_click`.
2. Para verlo por nota, usa Explorar: el evento de clic, con la página donde ocurrió y la URL o el dominio del enlace como dimensiones.
3. Si el destino es YouTube, YouTube Studio muestra en sus fuentes de tráfico externas cuántas vistas llegaron desde el sitio.

Si los clics salientes no estaban activos en esas fechas, no se pueden reconstruir. Dilo así y pide al equipo web activarlos antes de la próxima campaña.

Dos detalles de los enlaces, para el equipo web: para que el sitio de destino vea de dónde viene la visita, los enlaces propios hacia afuera llevan `rel="noopener"` sin `noreferrer`. Para que Google los siga, son enlaces normales (`<a href>`) y sin `nofollow`.

### ¿Qué buscan los lectores dentro del sitio?

Si la búsqueda interna está medida, GA4 registra el evento `view_search_results` con la dimensión «Término de búsqueda» (Informes > Interacción > Eventos, o Explorar). Sirve para descubrir qué no encuentran los lectores y qué notas faltan.

Cuidado: lo que la gente escribe puede incluir nombres, correos o datos de salud. Comparte solo temas agrupados («muchas búsquedas sobre el horario del cierre»), nunca la lista cruda, y no la pegues en otras herramientas.

### ¿Funcionó el cambio que hicimos?

Para un cambio de título, descripción, contenido o enlaces (no probado en Teletón como método formal):
1. Anota el día del cambio, la URL, qué cambió y por qué.
2. En Search Console > Rendimiento, filtra la página y usa Fecha > Comparar: los 28 días antes del cambio contra los 28 días después, empezando el día siguiente al cambio.
3. Mira a los 14 días y a los 28 días. No reviertas por una semana mala.
4. Elige un grupo de control: tres a cinco páginas parecidas que no cambiaste. Si también subieron o bajaron, el efecto es de Google o de la temporada, no de tu cambio. Las actualizaciones de Google mueven todo el sitio a la vez.
5. En temas de temporada (la Gira, el Teatro, el cierre), compara además con la misma ventana del año anterior, alineada a los días del evento.

Al reportar, «el CTR de la nota subió en los 28 días siguientes, mientras el grupo de control se mantuvo» es una afirmación sólida. «El cambio de título duplicó las visitas», sin grupo de control, no lo es.

## Atajos: tablas filtradas desde la dirección

Search Console y GA4 guardan los filtros en la dirección de la página, así que se pueden abrir tablas ya filtradas sin hacer clics:
- Search Console: en Rendimiento, `&page=!` seguido de la URL de la nota fija el filtro de página exacta, y `&start_date=AAAAMMDD&end_date=AAAAMMDD` fija las fechas. Confirma que el filtro aparezca aplicado sobre la tabla.
- GA4: los informes estándar aceptan el estado de la tabla en el parámetro `params`: fechas, texto del buscador de la tabla, dimensiones y hasta 250 filas, en vez de las 10 que muestra por defecto. La dirección incluye el número de la propiedad, que en ejemplos se escribe [ID DE PROPIEDAD].

El detalle y los ejemplos están en [trucos-de-url.md](../investigar-busquedas/trucos-de-url.md), en la skill investigar-busquedas.

## Guarda los datos de cada campaña

Search Console guarda solo 16 meses. Al cerrar cada campaña, exporta desde Rendimiento las páginas, consultas y fechas de la campaña para compararlas el año siguiente. Los informes estándar de GA4 conservan los años anteriores, pero las exploraciones dependen de la conservación de datos (ver «GA4 limpio»).

## GA4 limpio

Si GA4 está desordenado, ninguna cifra sirve. Esto lo revisa quien administra GA4, una vez y después de cada cambio grande. Cambiar estos ajustes requiere el OK de quien administra la cuenta.

**Tráfico interno.** Con datos chicos (una nota nueva, una página de servicio), las visitas del propio equipo distorsionan todo.
1. Define la regla: Administrar > Recogida y modificación de datos > Flujos de datos > [flujo web] > Configurar ajustes de etiquetas > Mostrar más > Definir tráfico interno (por ejemplo, por la IP de la oficina).
2. Revisa el filtro en Administrar > Recogida y modificación de datos > Filtros de datos. Tiene tres estados: Pruebas (solo marca las visitas, que se ven en Explorar con la dimensión «Nombre de filtro de datos de prueba»), Activo (las excluye) e Inactivo. Mientras esté en Pruebas, no excluye nada.
3. Pásalo a Activo cuando la prueba muestre que marca bien. El filtro activo excluye de forma permanente y no corrige los datos anteriores.

Quien trabaja fuera de la oficina no entra en una regla por IP: tenlo en cuenta al leer cifras pequeñas.

**Eventos clave.** En Administrar > Visualización de datos > Eventos clave, desmarca los que GA4 creó solo y nunca se disparan. Marca como evento clave el clic en el botón principal de una página de servicio (por ejemplo «Comprar entradas» o «Donar»), con un parámetro que diga en qué parte de la página está. Si la tasa de clics es buena, lo que faltan son visitas, no una página mejor.

**Robots y tráfico raro.** GA4 excluye los robots conocidos, pero con poco tráfico una parte de los «usuarios» pueden ser robots. Antes de concluir, segmenta por país y mira si hay picos desde lugares sin relación con el tema.

**Datos que no necesitas.** Revisa si está encendida la recolección de datos proporcionados por usuarios (correos o teléfonos para publicidad) y apágala si no se usa.

**Conservación de datos.** En Administrar, busca «Conservación de datos» y déjala en 14 meses, el máximo de la versión gratuita. Afecta a las exploraciones, no a los informes estándar.

## UTM: etiqueta los enlaces que pones fuera del sitio

Los UTM son parámetros que se agregan al final de un enlace para que GA4 sepa de qué publicación vino la visita. Van en los enlaces que pones fuera de teleton.cl: redes sociales, correos, códigos QR, pauta. Nunca en enlaces de una página del sitio a otra, porque desordenan la fuente de la visita.

### Convención

| Parámetro | Para qué | Valores |
|---|---|---|
| `utm_source` | Dónde estaba el enlace | `ig`, `facebook`, `x`, `tiktok`, `youtube`, `linkedin`, `whatsapp`, `newsletter` |
| `utm_medium` | Qué tipo de canal | `social` (publicación sin pago), `paid_social` (pauta en redes), `cpc` (pauta en buscadores), `email` (correo) |
| `utm_campaign` | Qué campaña o evento | `[evento]-[AÑO]`, por ejemplo `gira-[AÑO]`, `entradas-teatro-[AÑO]`, `teleton-[AÑO]` |
| `utm_content` | Qué pieza o botón | Uno distinto por pieza: `carrusel-ciudades`, `historia-dia-1`, `link-bio`, `boton-entradas` |

Reglas:
- Todo en minúsculas, sin tildes ni espacios (guion entre palabras), siempre con los mismos valores.
- En `utm_source`, usa el mismo nombre con que GA4 ya muestra esa red (Instagram suele aparecer como `ig`), para no partir los datos en dos.
- En `utm_medium`, usa valores que GA4 reconoce (`social`, `email`, `cpc`, `paid_social`). Con otros valores la visita queda en «Sin asignar» y solo la encuentras filtrando por campaña.
- Un `utm_content` distinto por pieza o botón. Si todos llevan el mismo valor, no podrás separarlos.
- Nunca datos personales en un UTM: nombres, correos, RUT.
- Comprueba que el UTM sobreviva a las redirecciones: abre el enlace y mira que la dirección final conserve los parámetros (de http a https, con y sin www, acortadores).
- Lleva una planilla compartida con cada enlace etiquetado: fecha, pieza y URL final.

### Ejemplos (FICTICIOS)

- Carrusel de Instagram sobre las ciudades de la Gira: `https://www.teleton.cl/[slug-de-la-nota]/?utm_source=ig&utm_medium=social&utm_campaign=gira-[AÑO]&utm_content=carrusel-ciudades`
- Botón de un correo con el programa: `https://www.teleton.cl/[slug-del-programa]/?utm_source=newsletter&utm_medium=email&utm_campaign=teleton-[AÑO]&utm_content=boton-programa`
- Pauta en redes para la nota de entradas: `https://www.teleton.cl/[slug-de-entradas]/?utm_source=facebook&utm_medium=paid_social&utm_campaign=entradas-teatro-[AÑO]&utm_content=video-corto`

### Dónde se ven

- GA4 > Informes > Adquisición > Adquisición de tráfico, con «Campaña de la sesión» y «Fuente / medio de la sesión».
- `utm_content` se ve en Explorar, con la dimensión de contenido de anuncio manual de la sesión.
- Si una campaña mezcla redes y buscador pagado, filtra por fuente / medio para separarlas.

## Para el equipo web

### Dimensiones personalizadas y diseño de eventos

- Registra las dimensiones personalizadas antes del evento que quieres medir (Administrar > Visualización de datos > Definiciones personalizadas). GA4 las muestra desde que se crean, sin rellenar hacia atrás, y tardan de 24 a 48 horas en aparecer.
- Nombres simples: letras, números, espacios y guion bajo. Nada de guiones ni de signos como los dos puntos.
- Diseña cada evento con todos los parámetros que vas a necesitar después: qué transmisión, pestaña o sección estaba activa, si el contenido partió solo o por clic, minutos vistos, en qué parte de la página estaba el botón. Lo que el evento no guarda no se puede separar después. Pasó en una cobertura en vivo: no se pudo saber cuánto se vio de cada señal porque el evento no registraba cuál estaba activa.
- Escribe un plan de medición antes de la campaña: evento, parámetros, dimensión registrada y qué pregunta responde cada uno.
- Prueba cada evento desde un dispositivo real y aceptando las cookies. GA4 puede descartar las visitas de navegadores automatizados (por ejemplo, los que corren sin ventana) y, sin consentimiento, el evento no aparece en Tiempo real ni en DebugView. Claude en Chrome usa tu Chrome real, así que sus visitas al sitio sí pueden contarse. Tiempo real suele ser mejor testigo que DebugView.
- Ningún parámetro con datos personales.
- Los eventos de «latido» (por ejemplo, cada tantos segundos de video) inflan el total de eventos, no los usuarios. No reportes ese total como audiencia.

### El error del fragmento de gtag que apaga toda la medición

Síntoma: el archivo gtag.js carga (se ve en la pestaña Red del navegador), la consola no muestra errores, pero Tiempo real y DebugView quedan en cero.

Causa: alguien reescribió a mano la función `gtag` de una forma «moderna» que empuja una lista (por ejemplo, una función flecha que recibe `...args`) en vez del objeto `arguments`. gtag.js ignora esos comandos en silencio y GA4 no recibe nada.

Arreglo: usa la línea del fragmento oficial tal cual, sin «mejorarla»:

```js
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
```

Después de cada despliegue, comprueba Tiempo real desde un dispositivo real con las cookies aceptadas. En sitios que se compilan, el ID de medición que se inyecta al compilar solo mide cuando ese código ya está publicado: una vista previa sin esa variable no mide.

### Cambiar una landing o un contenedor sin perder etiquetas

- Antes de reemplazar un contenedor de Google Tag Manager o la plantilla de una landing, haz la lista de lo que depende de él: la etiqueta de Google con GA4, las conversiones y audiencias de Google Ads, el banner de consentimiento, la verificación de Search Console (si se verificó con Tag Manager), los píxeles de otras plataformas y los eventos propios. Lo que no se migra deja de registrarse sin aviso.
- Prueba la versión nueva en un entorno de prueba, con el modo vista previa del contenedor, antes de pasarla a producción.
- La etiqueta de Google Ads se puede combinar con la etiqueta de Google que ya carga GA4 en todas las páginas, desde la configuración de la etiqueta y sin tocar código. Combinar etiquetas no se puede deshacer: hazlo solo con quien administra ambas cuentas.
- El mismo día del cambio, revisa Tiempo real de GA4, el estado de las conversiones en Google Ads y la verificación en Search Console.
- Si una landing de campaña pasa a ser la portada, su URL anterior redirige con 301 a la raíz y la canonical es la portada (detalle en [para-el-equipo-web.md](para-el-equipo-web.md)).

### Verificación de Search Console sin sorpresas

Search Console revisa cada cierto tiempo que la verificación siga en su lugar. Si no la encuentra, después de un período de gracia los permisos caducan, y nadie lo nota hasta que alguien no puede ver datos.

- Ten al menos dos métodos: un registro DNS (TXT o CNAME, el único método que verifica una propiedad de dominio, que cubre todos los subdominios) y, para la propiedad de prefijo de URL, la metaetiqueta `google-site-verification` en el `<head>` de la portada (en Yoast: Ajustes > Conexiones del sitio > Google, pegando solo el código).
- No dependas solo de la etiqueta de Tag Manager o de Analytics: puede desaparecer con un cambio de plantilla.
- No borres el registro DNS ni la metaetiqueta después de verificar.
- Entrega los códigos como texto para copiar y pegar, nunca en imagen, y compáralos carácter por carácter con lo publicado. Un solo carácter de diferencia rompe la verificación.
- Que haya más de un propietario verificado, para que la propiedad no dependa de una sola persona.
- Nunca uses «Quitar propiedad» para arreglar algo.

### Recuperar una verificación perdida

1. No pulses «Quitar propiedad»: no arregla nada y se pueden perder la configuración y los accesos.
2. En Search Console > Ajustes, revisa la verificación de la propiedad y qué método se usaba. Lo típico: dependía de Tag Manager o de Analytics y la portada nueva ya no los carga. Google revisa la portada.
3. Agrega un método que no dependa de la plantilla: la metaetiqueta desde Yoast (o en la plantilla, con un comentario del tipo «NO QUITAR: verificación de Search Console») y, mejor todavía, el registro TXT en el DNS con una propiedad de dominio.
4. Pide que se limpie la caché del sitio, abre la portada en una ventana privada, revisa con «ver código fuente» que la etiqueta esté en el HTML y recién ahí pulsa Verificar. Para el registro DNS sirve `dig TXT [DOMINIO] +short` o cualquier consulta DNS pública.
5. Si la verificación falla aunque la etiqueta esté en el código fuente, lo más probable es que la protección antibots esté frenando al verificador de Google. Pide que deje pasar a los bots verificados de Google, no que se apague la protección.
6. Al terminar, anota la fecha y el método en el registro de cambios del equipo, sin pegar el código en documentos compartidos.

## Fuentes oficiales

- Definir el tráfico interno en GA4: https://support.google.com/analytics/answer/10104470?hl=es
- Filtros de datos de GA4: https://support.google.com/analytics/answer/10108813?hl=es
- Grupos de canales predeterminados de GA4: https://support.google.com/analytics/answer/9756891?hl=es
- Actualización de los datos de GA4: https://support.google.com/analytics/answer/11198161?hl=es
- Vincular Search Console con GA4: https://support.google.com/analytics/answer/10737381?hl=es
- Medición mejorada de GA4: https://support.google.com/analytics/answer/9216061?hl=es
- Conservación de datos de GA4: https://support.google.com/analytics/answer/7667196?hl=es
- Parámetros UTM en GA4: https://support.google.com/analytics/answer/10917952?hl=es
- Instalar la etiqueta de Google: https://developers.google.com/tag-platform/gtagjs/install?hl=es
- Verificar la propiedad en Search Console: https://support.google.com/webmasters/answer/9008080?hl=es
- Tipos de propiedad de Search Console: https://support.google.com/webmasters/answer/34592?hl=es
