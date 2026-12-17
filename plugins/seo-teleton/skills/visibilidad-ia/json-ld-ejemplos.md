# Ejemplos de datos estructurados (JSON-LD) para Teletón

Este archivo es para el equipo web. Los datos estructurados son un bloque de código invisible para el lector que describe la página en un vocabulario común (schema.org): quién la publica, qué evento anuncia, cuándo y dónde. Buscadores y asistentes de IA los usan para entender la página. No posicionan solos: ayudan a que se entienda lo que la página ya dice.

El periodista no pega este código en la nota. Su parte es que los datos estén escritos en la nota (fecha, hora, lugar, precio) y confirmados, para que el equipo web los marque.

## Antes de agregar nada: qué genera ya Yoast

En el WordPress de teleton.cl, Yoast SEO ya publica en cada página un bloque con varias piezas conectadas entre sí:

- **WebSite**, con el nombre del sitio.
- **WebPage**, una por página.
- **Organization**, con los datos de la institución que se configuran en los ajustes de Yoast, en la sección de representación del sitio: nombre, nombre alternativo, logo y otros perfiles oficiales (que Yoast publica como `sameAs`).
- **Article** en las entradas, con autor, fecha de publicación y fecha de modificación.
- **BreadcrumbList**, la ruta de migas de pan.

Qué significa en la práctica:

- **No dupliques la organización.** Si se agrega otra Organization a mano, la página termina describiendo dos instituciones. Completa los datos en los ajustes de Yoast y, si se agrega marcado propio, apunta al `@id` que usa Yoast. Búscalo en el código fuente de la página: suele terminar en `#organization`.
- **Event y BroadcastEvent no los genera Yoast.** Para marcar un evento o una transmisión en vivo hace falta el equipo web (en la plantilla o con campos propios) o un plugin dedicado. El periodista entrega los datos confirmados.
- **El tipo de artículo.** Yoast marca las entradas como Article. Se puede cambiar el tipo por defecto (por ejemplo, a artículo de noticias) en los ajustes de tipos de contenido de Yoast, y nota por nota en la pestaña Schema de Yoast. Mientras el equipo web no cambie el tipo por defecto, en cada noticia se elige el tipo de artículo de noticias en la pestaña Schema, como indica la skill `nota-seo`.
- **El tipo de organización.** Yoast la marca como Organization. Cambiarla a NGO (el tipo de schema.org para organizaciones no gubernamentales) requiere código y es opcional. Lo importante es que estén bien el nombre, el nombre alternativo, el logo y los perfiles oficiales.

## Reglas para cualquier JSON-LD

- Solo datos que la página muestra y que están confirmados. Si el texto dice una fecha, el JSON-LD dice la misma.
- Fechas en formato ISO con la hora y el desfase de Chile: `AAAA-MM-DDTHH:MM:SS-03:00`. En horario de verano, todo Chile continental usa -03:00. En invierno, Santiago y casi todo Chile continental usan -04:00, mientras Aysén y Magallanes siguen en -03:00. Revisa el que rige en la fecha y en la región del evento, y cambia el -03:00 de las plantillas cuando corresponda.
- Un `@id` estable por cosa (la URL más un ancla como `#organization`, `#article` o `#evento`) para que las piezas se conecten sin repetirse.
- Nada de eventos "paraguas" con fechas supuestas. Cada actividad con fecha y lugar reales es su propio Event.
- No agregues tipos que no corresponden a la página. Una lista marcada solo para ordenar contenidos puede salir como error en Search Console.
- Una transmisión no se marca como un evento con lugar físico. Google da como ejemplo de marcado irrelevante etiquetar transmisiones como eventos locales. Para un live se usa el VideoObject con BroadcastEvent de la sección 4.
- FAQPage ya no da resultado enriquecido en Google: no aparece en su galería de resultados enriquecidos (revisada en diciembre de 2026). Las preguntas se responden en el texto, con subtítulos H2.
- JSON no admite comentarios. Las notas van fuera del bloque.
- Si el JSON se genera desde código, escapa el signo `<` (por ejemplo, reemplazándolo por la secuencia `\u003c`) para que ningún texto cierre antes de tiempo la etiqueta `<script>`.
- Una sola fuente de verdad: si cambia un dato, cambia a la vez en el texto, el JSON-LD, la meta descripción y el llms.txt.

Los marcadores entre corchetes se reemplazan completos, incluidos los corchetes.

## 1. La institución: NGO y WebSite

Va una sola vez, en la portada, porque Google lee el WebSite solo ahí. La NGO también puede ir en la página institucional. En teleton.cl esto lo resuelve Yoast con sus ajustes: este ejemplo sirve para revisar qué debería decir, o para un micrositio que no usa Yoast.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": "[URL DEL SITIO]/#organization",
      "name": "Teletón Chile",
      "alternateName": ["Teletón", "Fundación Teletón", "Teleton Chile"],
      "legalName": "[NOMBRE LEGAL DE LA FUNDACIÓN]",
      "url": "[URL DEL SITIO]/",
      "logo": "[URL DEL LOGO]",
      "description": "[DESCRIPCIÓN BREVE Y VERIFICABLE DE LA INSTITUCIÓN]",
      "areaServed": { "@type": "Country", "name": "Chile" },
      "sameAs": [
        "[URL DE WIKIPEDIA]",
        "[URL DEL CANAL OFICIAL DE YOUTUBE]",
        "[URL DE INSTAGRAM OFICIAL]",
        "[URL DE X OFICIAL]",
        "[URL DE FACEBOOK OFICIAL]",
        "[URL DE LINKEDIN OFICIAL]"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "[URL DEL SITIO]/#website",
      "url": "[URL DEL SITIO]/",
      "name": "[NOMBRE DEL SITIO]",
      "alternateName": ["[VARIANTE 1]", "[VARIANTE 2]"],
      "inLanguage": "es-CL",
      "publisher": { "@id": "[URL DEL SITIO]/#organization" }
    }
  ]
}
```

Notas:

- `alternateName` junta las variantes con que la gente nombra o escribe a la institución: sin tilde, con "Fundación" delante, abreviada. Así buscadores y asistentes asocian esas variantes con la entidad correcta (no probado en Teletón).
- `sameAs` lleva solo perfiles oficiales y activos. Cada uno ayuda a que buscadores e IA confirmen que se trata de la misma institución.
- El `legalName` va solo si está confirmado con el documento oficial.
- Para el nombre del sitio en los resultados, Google lee el WebSite de la portada y acepta varias variantes en `alternateName`, de la más a la menos importante.
- En un micrositio de campaña, la organización va como un nodo NGO mínimo (nombre, url y logo) con el mismo `@id` del sitio principal, y el WebSite del micrositio apunta a ese `@id` con `publisher`, como en la sección 5. Así se describe una sola institución y no dos.

## 2. Una nota: NewsArticle con autor y fechas

En teleton.cl Yoast ya genera el Article de cada nota. Usa este ejemplo para revisar que lo generado esté bien, o en un sitio sin Yoast.

```json
{
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "@id": "[URL DE LA NOTA]#article",
  "headline": "[TÍTULO H1 DE LA NOTA, CON AÑO SI ES ANUAL]",
  "description": "[META DESCRIPCIÓN]",
  "datePublished": "[AAAA-MM-DD]T[HH:MM]:00-03:00",
  "dateModified": "[AAAA-MM-DD]T[HH:MM]:00-03:00",
  "author": [
    {
      "@type": "Person",
      "name": "[NOMBRE DEL AUTOR, IGUAL QUE EN LA FIRMA]",
      "url": "[URL DE LA PÁGINA DE AUTOR]"
    }
  ],
  "publisher": { "@id": "[URL DEL SITIO]/#organization" },
  "image": ["[URL DE LA IMAGEN DESTACADA]"],
  "mainEntityOfPage": "[URL DE LA NOTA]",
  "inLanguage": "es-CL"
}
```

Notas:

- En `author.name` va solo el nombre, escrito igual que en la firma visible y en la página de autor. Si son dos autores, van dos entradas separadas. Si firma la institución, el autor es la organización (`{ "@id": "[URL DEL SITIO]/#organization" }`).
- `dateModified` cambia solo cuando cambió el contenido.
- El `headline` dice lo mismo que el H1, con el año si la nota es de un evento anual.

## 3. Un evento presencial y gratuito: Event

Ejemplo con marcadores para una parada de la Gira Teletón. Sirve igual para cualquier actividad con fecha, hora y lugar. Google pide una URL propia por evento: este bloque va en la página dedicada a esa parada o actividad, no en una nota que lista varias ciudades (ver `evento-recurrente`).

```json
{
  "@context": "https://schema.org",
  "@type": "Event",
  "@id": "[URL DE LA PÁGINA DEL EVENTO]#evento",
  "name": "Gira Teletón [AÑO] en [CIUDAD]",
  "alternateName": ["Gira Teleton [AÑO] [CIUDAD]"],
  "description": "[QUÉ PASA, EN UNA O DOS FRASES, IGUAL QUE EN LA NOTA]",
  "startDate": "[AAAA-MM-DD]T[HH:MM]:00-03:00",
  "endDate": "[AAAA-MM-DD]T[HH:MM]:00-03:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "Place",
    "name": "[RECINTO]",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "[DIRECCIÓN DEL RECINTO]",
      "addressLocality": "[CIUDAD]",
      "addressRegion": "[REGIÓN]",
      "addressCountry": "CL"
    }
  },
  "image": ["[URL DE LA IMAGEN]"],
  "isAccessibleForFree": true,
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "CLP",
    "url": "[URL OFICIAL]"
  },
  "organizer": {
    "@type": "Organization",
    "@id": "[URL DEL SITIO]/#organization",
    "name": "Teletón Chile",
    "url": "[URL DEL SITIO]/"
  }
}
```

Notas:

- Google pide como mínimo `name`, `startDate` y `location` con la dirección del recinto. Para un evento gratuito, Google indica `offers.price` en 0. `isAccessibleForFree` es de schema.org y refuerza lo mismo.
- Si el evento tiene entradas (por ejemplo, una función del Teatro Teletón), `offers` lleva el precio real, la moneda, la URL de [TICKETERA] y la fecha desde la que se venden (`validFrom`).
- Si la hora no está confirmada, va solo la fecha (`[AAAA-MM-DD]`) y la hora se agrega cuando se confirme. Si la fecha no está confirmada, no se publica el Event.
- Si el evento se posterga o se cancela, no se borra: se cambia `eventStatus` a `https://schema.org/EventPostponed`, `https://schema.org/EventRescheduled` (con `previousStartDate`) o `https://schema.org/EventCancelled`, y se corrige el texto de la nota.
- Google muestra los resultados enriquecidos de eventos en Latinoamérica en español, pero no garantiza que aparezcan, y no los muestra para experiencias solo virtuales (no probado en Teletón).

## 4. Una transmisión en vivo: VideoObject con BroadcastEvent

Así marca Google un video en vivo para mostrar la etiqueta EN VIVO en los resultados. Va en una página cuyo contenido principal es el reproductor del live.

```json
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": "[URL DE LA PÁGINA EN VIVO]#video",
  "name": "[TÍTULO DEL LIVE, CON EVENTO Y AÑO]",
  "description": "[QUÉ SE TRANSMITE, CON FECHA Y HORA DE CHILE]",
  "thumbnailUrl": ["[URL DE LA MINIATURA]"],
  "uploadDate": "[AAAA-MM-DD]T[HH:MM]:00-03:00",
  "embedUrl": "[URL DEL REPRODUCTOR INSERTADO]",
  "inLanguage": "es-CL",
  "publication": {
    "@type": "BroadcastEvent",
    "isLiveBroadcast": true,
    "startDate": "[AAAA-MM-DD]T[HH:MM]:00-03:00",
    "endDate": "[AAAA-MM-DD]T[HH:MM]:00-03:00"
  }
}
```

Notas:

- Google exige `endDate` cuando la transmisión ya terminó. Antes de que empiece puede ir la hora de término prevista, si está confirmada.
- Google solo indexa videos en páginas donde el video es lo principal. Una nota con el live insertado al medio del texto normalmente no califica. Si el live está en YouTube, la etiqueta EN VIVO suele mostrarse en la página de YouTube (no probado en Teletón).
- Google recomienda avisar con su Indexing API cuando el live empieza y cuando termina. Es trabajo del equipo web (no probado en Teletón).
- `videoUrl` no existe en BroadcastEvent. Para enlazar el video se usan `embedUrl` o `contentUrl` en el VideoObject.
- No agregues el canal (`publishedOn`) ni otros datos hasta que estén confirmados.
- Para la cobertura en vivo completa (página, títulos, enlace al live), usa la skill `seo-en-vivo`.

## 5. Todo conectado en un @graph: sitio de una memoria anual

Cuando un sitio aparte (un subdominio o una aplicación sin Yoast) publica una memoria anual o un informe, conviene un solo bloque con todas las piezas conectadas por `@id`. Este es el método que se usó en un sitio de memoria de Teletón, aquí sin cifras ni datos reales.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": "[URL DEL SITIO PRINCIPAL]/#organization",
      "name": "Teletón Chile",
      "alternateName": ["Teletón", "Fundación Teletón"],
      "url": "[URL DEL SITIO PRINCIPAL]/",
      "logo": "[URL DEL LOGO]",
      "sameAs": ["[URL DE WIKIPEDIA]", "[URL DEL SITIO DE TRANSPARENCIA]"]
    },
    {
      "@type": "WebSite",
      "@id": "[URL OFICIAL]/#website",
      "url": "[URL OFICIAL]/",
      "name": "Memoria Anual [AÑO DEL INFORME] | Teletón Chile",
      "inLanguage": "es-CL",
      "publisher": { "@id": "[URL DEL SITIO PRINCIPAL]/#organization" }
    },
    {
      "@type": "Report",
      "@id": "[URL OFICIAL]/#memoria-[AÑO DEL INFORME]",
      "name": "Memoria Anual [AÑO DEL INFORME] de Teletón Chile",
      "url": "[URL OFICIAL]/",
      "inLanguage": "es-CL",
      "temporalCoverage": "[AÑO DEL INFORME]",
      "spatialCoverage": { "@type": "Country", "name": "Chile" },
      "datePublished": "[AAAA-MM-DD]",
      "author": { "@id": "[URL DEL SITIO PRINCIPAL]/#organization" },
      "publisher": { "@id": "[URL DEL SITIO PRINCIPAL]/#organization" },
      "about": ["rehabilitación infantil", "personas con discapacidad", "transparencia institucional"],
      "abstract": "[RESUMEN DE LOS RESULTADOS DEL AÑO, CON LAS MISMAS CIFRAS Y REDONDEOS QUE LA PÁGINA]",
      "encoding": {
        "@type": "MediaObject",
        "name": "Memoria Anual [AÑO DEL INFORME] (PDF)",
        "contentUrl": "[URL DEL PDF]",
        "encodingFormat": "application/pdf"
      }
    }
  ]
}
```

Notas:

- La NGO lleva el mismo `@id` que publica el sitio principal (cópialo de su código fuente). Así las dos páginas describen una sola institución y no dos.
- `temporalCoverage` dice a qué año corresponden los datos y `datePublished` cuándo se publicó el informe. Son fechas distintas y las IA las confunden si no están separadas.
- Si cambia una cifra, cambia a la vez en la página, en el `abstract`, en la meta descripción y en el llms.txt. En ese sitio, una prueba automática revisaba que esas superficies dijeran lo mismo.
- El origen ([URL OFICIAL]) es el mismo del canonical, og:url, og:image y llms.txt. Si el sitio se migra de dominio, se cambia en todos esos lugares a la vez.

### Variante para la landing de una campaña

Para la landing de una campaña se diseñó un @graph con la NGO, el WebSite y un Event "Teletón [AÑO]" con nombres alternativos ("Campaña Teletón [AÑO]", "Teletón Chile [AÑO]"), fechas de inicio y término, `eventAttendanceMode` en línea, `location` de tipo `VirtualLocation` con una URL y un `subEvent` de tipo BroadcastEvent mínimo (nombre, `isLiveBroadcast`, fechas e idioma), sin canal de transmisión hasta que estuviera confirmado. Antes de usarla, ten en cuenta:

- No da resultados enriquecidos de eventos en Google, porque Google no los muestra para experiencias solo virtuales. Su objetivo era que buscadores y asistentes entendieran qué es la campaña, cuándo es y cómo se llama (efecto no medido en Teletón).
- Los datos estructurados no reemplazan al texto visible. Google pide no marcar contenido que el lector no ve: si la página no dice en texto que hay transmisión en vivo, primero se agrega ese texto y después el marcado.
- A una transmisión nunca se le pone un lugar físico: Google da como ejemplo de marcado irrelevante etiquetar transmisiones como eventos locales.
- La opción más conservadora, coherente con `evento-recurrente`, es marcar solo el WebSite con sus nombres alternativos y la transmisión con el VideoObject de la sección 4.
- Antes de darla por publicada, revisa el código fuente: si la página vive dentro de una plantilla del CMS que solo emite el marcado de Yoast, el marcado propio puede no llegar al sitio publicado.

## Cómo validarlos

1. **Antes de publicar.** Pega el código en la Prueba de resultados enriquecidos de Google (https://search.google.com/test/rich-results), pestaña Código. Muestra qué resultados enriquecidos admite la página (artículo, evento, video, organización) y los errores. Pásalo también por el validador de schema.org (https://validator.schema.org/), que revisa todo el vocabulario y detecta propiedades que no existen, como `videoUrl` en un BroadcastEvent.
2. **Después de publicar.** Prueba la URL en las dos herramientas. Si alguna responde 403, puede ser la protección antibots del sitio y no un error del marcado: abre el código fuente de la página en el navegador, cópialo completo y pégalo en la pestaña Código. Para ver lo que recibe Googlebot, usa Search Console: Inspección de URLs, "Probar URL publicada" y ver el HTML de la página probada.
3. **Revisa el código fuente publicado.** Busca `application/ld+json` y confirma que hay una sola organización, que las fechas son las del texto y que cada `@id` al que se apunta existe. Lo que no está en el código publicado no existe para los buscadores, aunque esté listo en otra parte.
4. **Si el validador muestra una versión vieja,** agrega algo antes del `#` de la URL, por ejemplo `?v=2`, para que la vuelva a leer.
5. **En Search Console,** los informes de mejoras (Eventos, Videos y otros) aparecen días después. Cuando se corrige un error, usa "Validar corrección" y vuelve a revisar en una a tres semanas.
6. **Errores típicos:** comas de más al final de una lista, comillas curvas en vez de rectas (pasa al pegar en el editor visual de WordPress), fechas sin desfase horario, y un `startDate` que no coincide con el texto.

## Fuentes oficiales (revisadas en diciembre de 2026)

- Organización: https://developers.google.com/search/docs/appearance/structured-data/organization
- Nombre del sitio (WebSite y alternateName): https://developers.google.com/search/docs/appearance/site-names
- Artículos: https://developers.google.com/search/docs/appearance/structured-data/article
- Eventos: https://developers.google.com/search/docs/appearance/structured-data/event
- Videos y transmisiones en vivo: https://developers.google.com/search/docs/appearance/structured-data/video
- Videos en páginas de reproducción: https://developers.google.com/search/docs/appearance/video
- Tipos de schema.org: https://schema.org/NGO y https://schema.org/BroadcastEvent
- Pautas generales de datos estructurados: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Galería de resultados enriquecidos: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
