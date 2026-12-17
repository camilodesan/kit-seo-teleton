# Plantilla: nota de entradas

Nota de servicio para las entradas del Teatro Teletón y del cierre, o de cualquier evento con entradas que se piden en una ticketera. Es la nota más buscada de la campaña: casi todo su tráfico llega desde Google y se lee en pocos segundos, casi siempre en el celular. Por eso la respuesta va arriba.

## Cómo usarla

1. Reemplaza cada marcador entre corchetes y borra las secciones que no apliquen.
2. Los datos salen solo de la versión de prensa y de la página oficial del evento en la ticketera. Si falta uno, se omite o se escribe «por confirmar». Nunca se completa con los datos del año anterior.
3. Las respuestas asumen entradas gratuitas, como en las últimas ediciones. Confírmalo cada año y cambia el texto si no lo son. Confirma también si son personales e intransferibles, si hay que crear una cuenta, cómo se reciben, cómo se presentan y si la reventa está prohibida.
4. Si partes de un texto de prensa, conserva su contenido, su orden y su voz, y anota cada cambio con su motivo (la frase clave, la búsqueda que cubre o el dato que faltaba).
5. Publica días antes del canje y pide la indexación ese mismo día (paso 3 de la skill).
6. Para una versión optimizada con varios agentes (tres propuestas, jurados y verificadores), usa la skill `nota-seo`, solo si el periodista lo pide o lo acepta.

Marcadores: [AÑO], [AÑO ANTERIOR], [AÑO DE ESTA NOTA], [FECHA Y HORA DE APERTURA], [TICKETERA], [URL TICKETERA], [MÁXIMO POR PERSONA], [RECINTO], [RECINTO DEL CIERRE], [DIRECCIÓN], [URL GOOGLE MAPS], [URL MAPA], [ESTACIÓN DE METRO], [MINUTOS], [URL PROGRAMA], [URL EN VIVO], [URL VIGENTE], [NOMBRE DEL BLOQUE], [PUERTA O ACCESO], [DÍA], [FECHA], [HORA]. Los corchetes que traen una instrucción (por ejemplo [SOLO LO CONFIRMADO...]) se reemplazan por el dato confirmado o se borran.

[FECHA Y HORA DE APERTURA] se escribe completa, con día de la semana, número, mes y hora, como en «lunes 1 de noviembre a las 12:00» (ejemplo FICTICIO). Nunca «este martes» ni «mañana» solos.

## Antes de escribir: junta los datos

Hechos, solo desde la página oficial del evento en la ticketera y desde la versión de prensa:

- Día y hora de apertura (hora de Chile) y hasta cuándo se pueden pedir.
- Si son gratis, personales e intransferibles.
- Máximo de entradas por persona.
- Eventos y bloques: recinto, día, hora de citación y apertura de puertas.
- Reglas para menores de edad.
- Qué se puede llevar y qué no.
- Accesos y accesibilidad confirmados por el recinto o producción.
- Lista de URL verificadas para enlazar: ticketera, programa, mapas, en vivo, donaciones.

Búsquedas en Search Console (últimos 16 meses):

- Las que contienen «entrada», con y sin año.
- La misma intención sin esa palabra: el nombre de la ticketera con sus distintas grafías, «cuántas por persona», «bloque infantil», el nombre del recinto.
- La curva día a día del año anterior alrededor del canje.
- Qué nota se llevó esas búsquedas el año pasado, con qué título y con qué CTR.

Slug: repite el patrón de cada año, `entradas-teleton-[AÑO]-[ticketera]`, y comprueba en el navegador que esa URL todavía responde 404 (está libre).

## Ficha para WordPress

| Campo | Qué va | Regla |
|---|---|---|
| Slug | `entradas-teleton-[AÑO]-[ticketera]` | El patrón de años anteriores, con el año |
| Título SEO (Yoast) | Entradas Teletón [AÑO] gratis: cuándo y cómo conseguirlas | 60 caracteres o menos, frase clave al inicio. Sin «gratis» si no lo son |
| Meta descripción | Las entradas para la Teletón [AÑO] se piden desde el [FECHA Y HORA DE APERTURA] (hora de Chile) en [TICKETERA]. Gratis, máximo [MÁXIMO POR PERSONA] por persona. | De 120 a 156 caracteres. Cuéntalos con los datos reales y acorta si se pasa |
| H1 (título de la nota) | Entradas Teletón [AÑO]: cuándo y cómo conseguirlas para el [RECINTO] y el cierre | Puede ser más largo que el título SEO. Sin punto final |
| Frase clave (Yoast) | entradas Teletón [AÑO] | Una sola. En el slug, la meta, la bajada o el primer párrafo y al menos un H2 |
| Bajada | Las entradas para la Teletón [AÑO] se piden desde el [FECHA Y HORA DE APERTURA] (hora de Chile), solo en [TICKETERA]. Son gratuitas, personales e intransferibles, con un máximo de [MÁXIMO POR PERSONA] por persona. | Texto plano, sin HTML ni enlaces |
| Tipo de artículo (Yoast, pestaña Esquema) | Artículo de noticias (NewsArticle) | |
| Extracto | Vacío si la plantilla del sitio lo muestra sobre la foto | Revisa antes cómo lo usa el tema |
| Etiquetas | Teletón [AÑO], entradas, [RECINTO] | |
| Texto alternativo de la imagen | Describe la escena, por ejemplo «Público en el [RECINTO] durante la Teletón [AÑO ANTERIOR]» | Sin nombres de niñas, niños o jóvenes que no estén autorizados |

## Cuerpo de la nota

Reglas del HTML: solo `p`, `h2`, `h3`, `ul`, `ol`, `li`, `strong` y `a`. Sin estilos, clases, tablas, scripts ni emojis. El cuerpo no lleva H1. Los enlaces internos se abren en la misma pestaña. Los externos llevan `target="_blank" rel="noopener"`, sin noreferrer, para que el sitio de destino vea de dónde vino la visita. El texto de cada enlace dice adónde lleva, nunca «aquí».

### 1. La respuesta, arriba

```html
<p>Las entradas para la Teletón [AÑO] se piden desde el [FECHA Y HORA DE APERTURA] (hora de Chile) y solo en la <a href="[URL TICKETERA]" target="_blank" rel="noopener">página oficial de la Teletón [AÑO] en [TICKETERA]</a>. Son gratuitas, personales e intransferibles, y cada persona puede pedir un máximo de [MÁXIMO POR PERSONA]. Sirven para el [RECINTO], el [FECHA], y para el cierre en el [RECINTO DEL CIERRE], el [FECHA].</p>
<p><strong>Actualizado el [FECHA] a las [HORA] (hora de Chile):</strong> [ESTADO, por ejemplo «las entradas se podrán pedir desde la fecha y hora indicadas», «ya están disponibles» o «se agotaron las del bloque [NOMBRE DEL BLOQUE]»].</p>
```

### 2. Cuándo, dónde y paso a paso

```html
<h2>Cuándo y dónde se consiguen las entradas Teletón [AÑO]</h2>
<p>Se piden desde el [FECHA Y HORA DE APERTURA] (hora de Chile) y [HASTA CUÁNDO, por ejemplo «hasta agotar los cupos»], solo en [TICKETERA]. [SI APLICA: No hay entrega presencial ni otros puntos de venta.]</p>
<h2>Cómo conseguir tus entradas en [TICKETERA], paso a paso</h2>
<ol>
<li>Entra a la <a href="[URL TICKETERA]" target="_blank" rel="noopener">página de la Teletón [AÑO] en [TICKETERA]</a> y crea tu cuenta o inicia sesión. [DATOS QUE PIDE LA TICKETERA, según su página oficial.]</li>
<li>Elige el evento: un bloque del [RECINTO] o el cierre en el [RECINTO DEL CIERRE].</li>
<li>Pide tus entradas, con un máximo de [MÁXIMO POR PERSONA] por persona.</li>
<li>[CÓMO SE RECIBEN, según la página oficial de la ticketera, por ejemplo «Descarga tus entradas digitales desde tu cuenta».]</li>
<li>[CÓMO SE PRESENTAN EL DÍA DEL EVENTO, según la ticketera, por ejemplo «El día del evento, muéstralas en tu celular».]</li>
</ol>
```

### 3. Bloques y horarios

Un H3 por bloque. Si hay bloque infantil, llámalo así: es una búsqueda frecuente. La hora de citación (cuándo llegar) es distinta de la hora en que se presenta cada artista. Si un horario no está publicado, escribe «horario aún no publicado» en vez de suponerlo.

```html
<h2>Bloques y horarios del [RECINTO] en la Teletón [AÑO]</h2>
<p>El programa en el [RECINTO] se divide en bloques, y al pedir tus entradas eliges uno. La hora de citación es la hora de llegada y no la hora en que se presenta cada artista.</p>
<h3>Bloque [NOMBRE DEL BLOQUE]: [DÍA] [FECHA], citación a las [HORA] (hora de Chile)</h3>
<ul>
<li><strong>Horario del bloque:</strong> de [HORA] a [HORA] (hora de Chile).</li>
<li><strong>Apertura de puertas:</strong> [HORA] (hora de Chile).</li>
<li><strong>Acceso:</strong> [PUERTA O ACCESO].</li>
<li><strong>Artistas:</strong> revisa el <a href="[URL PROGRAMA]">programa de la Teletón [AÑO]</a>.</li>
</ul>
<h2>Entradas para el cierre de la Teletón [AÑO] en el [RECINTO DEL CIERRE]</h2>
<p>El cierre es el [DÍA] [FECHA]. Las puertas abren a las [HORA] (hora de Chile). Para entrar, elige en [TICKETERA] el evento del [RECINTO DEL CIERRE].</p>
```

### 4. Cómo llegar y accesibilidad

Repite la sección para cada recinto. Los minutos a pie se verifican en Google Maps. En accesibilidad va solo lo que confirmó el recinto o producción, y lo demás, «por confirmar».

```html
<h2>Cómo llegar al [RECINTO]</h2>
<ul>
<li><strong>Dirección:</strong> <a href="[URL GOOGLE MAPS]" target="_blank" rel="noopener">[DIRECCIÓN]</a>.</li>
<li><strong>Metro:</strong> estación [ESTACIÓN DE METRO], a [MINUTOS] minutos a pie.</li>
<li><strong>Estacionamiento:</strong> [HAY O NO HAY estacionamiento para el público].</li>
<li><strong>Mapa de accesos:</strong> <a href="[URL MAPA]">mapa de accesos del [RECINTO]</a>.</li>
</ul>
<h3>Accesibilidad en el [RECINTO]</h3>
<ul>
<li>[SOLO LO CONFIRMADO: acceso en silla de ruedas, ascensor, baño accesible, estacionamiento reservado, intérprete de lengua de señas, espacio para acompañantes.]</li>
</ul>
<p>Te recomendamos llegar con anticipación y usar transporte público.</p>
```

### 5. Qué se puede llevar

```html
<h2>Qué puedes llevar y qué no</h2>
<p>Según las indicaciones oficiales del evento en [TICKETERA]:</p>
<ul>
<li><strong>Permitido:</strong> [LISTA OFICIAL].</li>
<li><strong>No permitido:</strong> [LISTA OFICIAL].</li>
</ul>
<p>El detalle está en la <a href="[URL TICKETERA]" target="_blank" rel="noopener">página oficial del evento en [TICKETERA]</a>.</p>
```

### 6. Programa y transmisión

```html
<h2>Programa y artistas de la Teletón [AÑO]</h2>
<p>Los horarios y artistas de cada bloque están en el <a href="[URL PROGRAMA]">programa de la Teletón [AÑO]</a>. Si no conseguiste entrada, puedes seguir la <a href="[URL EN VIVO]">Teletón [AÑO] en vivo</a>.</p>
```

### 7. Preguntas frecuentes

Cada pregunta es un subtítulo real (H3), no un párrafo en negrita, y la primera frase de la respuesta contesta directo.

```html
<h2>Preguntas frecuentes sobre las entradas Teletón [AÑO]</h2>
<h3>¿Las entradas para la Teletón [AÑO] son gratis?</h3>
<p>Sí. Son gratuitas, personales e intransferibles, y se piden solo en [TICKETERA].</p>
<h3>¿Cuántas entradas puedo pedir por persona?</h3>
<p>Un máximo de [MÁXIMO POR PERSONA] por persona.</p>
<h3>¿Desde cuándo y hasta cuándo se pueden pedir?</h3>
<p>Desde el [FECHA Y HORA DE APERTURA] (hora de Chile) y [HASTA CUÁNDO, por ejemplo «hasta agotar los cupos»].</p>
<h3>¿Se pueden comprar o revender entradas?</h3>
<p>No. Las entradas no se venden. [SOLO SI LO INDICAN LA ORGANIZACIÓN O LA TICKETERA: Su reventa está prohibida.] Si ves entradas a la venta, no las compres.</p>
<h3>¿Qué hago si se agotaron?</h3>
<p>[LO QUE INDIQUE LA ORGANIZACIÓN.] También puedes ver la <a href="[URL EN VIVO]">Teletón [AÑO] en vivo</a>.</p>
<h3>¿Pueden ir niñas y niños?</h3>
<p>[REGLAS PARA MENORES según la ticketera, por ejemplo desde qué edad necesitan entrada propia y si deben ir con una persona adulta.]</p>
<h3>¿A qué hora tengo que llegar?</h3>
<p>A la hora de citación de tu bloque. Las puertas abren a las [HORA] (hora de Chile).</p>
<h3>¿Cómo llego al [RECINTO]?</h3>
<p>Está en [DIRECCIÓN], a [MINUTOS] minutos a pie de la estación [ESTACIÓN DE METRO].</p>
```

## Aviso para las notas de entradas de años anteriores

Va como primer párrafo del cuerpo de cada nota de entradas de años anteriores, también de las muy antiguas que todavía reciben impresiones. Se pone el día en que se publica la nota nueva, con el OK de quien edita la nota vieja.

```html
<p><strong>Esta nota es de las entradas para la Teletón [AÑO DE ESTA NOTA].</strong> La información de las entradas para la Teletón [AÑO] está en <a href="[URL VIGENTE]">Entradas Teletón [AÑO]: cuándo y cómo conseguirlas</a>.</p>
```

## El día del canje y después

- Día del canje: actualiza la línea «Actualizado el...» con el estado real. Si se agotan, dilo al inicio y deja la información útil (cómo llegar, programa, en vivo).
- Ese día no cambies la URL ni el título SEO.
- Después de cada cambio, revisa la nota en una ventana privada, sin sesión.
- Terminado el evento, pon arriba un aviso de que la Teletón [AÑO] terminó, con enlace a la nota de resultado o a la página principal. Cuando se publique la nota de entradas del año siguiente, cámbialo por el aviso de arriba.

## Lista de verificación antes de publicar

- [ ] Título SEO de 60 caracteres o menos, con «Entradas Teletón [AÑO]» al inicio. Cuenta los caracteres exactos.
- [ ] Meta de 120 a 156 caracteres, con la fecha completa y «hora de Chile».
- [ ] Año en el título SEO, el H1 y el slug. Slug con el patrón de cada año.
- [ ] Frase clave en el slug, la meta, la bajada o el primer párrafo y al menos un H2.
- [ ] En el primer párrafo: cuándo, dónde, si son gratis, máximo por persona y enlace a la ticketera.
- [ ] Cada bloque y la ticketera con su propio subtítulo, no en negrita.
- [ ] Cada horario con «hora de Chile». Hora de citación separada de la hora de cada artista.
- [ ] Ningún «hoy», «mañana» ni «este martes» sin fecha completa. Ningún «show» ni «función».
- [ ] Datos que faltan marcados «por confirmar» o «aún no publicado». Accesibilidad solo con datos confirmados.
- [ ] Enlaces probados uno por uno: ticketera (pestaña nueva, `rel="noopener"`), programa, mapas, en vivo. Ningún «aquí».
- [ ] Texto alternativo en la imagen, etiquetas y tipo «Artículo de noticias» (NewsArticle) en Yoast.
- [ ] Yoast puede quedar en «Aceptable» porque no lee los bloques ACF: si el contenido cumple, no persigas el semáforo.
- [ ] Ninguna otra pestaña abierta con un borrador viejo de la nota: si alguien guarda desde ella, sobrescribe la versión nueva.
- [ ] OK explícito de quien edita antes de publicar. Después: ventana privada, Solicitar indexación una vez y aviso en las notas de años anteriores.

## Cómo pedírselo a Claude

- «Prepara la nota de entradas de la Teletón [AÑO] con la plantilla, a partir de esta versión de prensa: [texto o enlace].»
- «Revisa en Search Console cómo buscó la gente las entradas en los últimos 16 meses y qué nota se llevó esas visitas.»
- «Prepara el aviso para la nota de entradas del año pasado.» (Ponerlo en la nota publicada requiere el OK de quien la edita.)
