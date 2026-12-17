# Plantilla: nota de la Gira Teletón

Para la nota de la Gira de cada año, o para la página central sin año si se eligió ese camino (paso 2 de la skill). La gente busca «gira teleton [año]» y «gira teleton [ciudad]», casi siempre sin tilde, y quiere saber cuándo pasa por su ciudad, dónde, a qué hora, si es gratis, quién va y cómo verla en vivo.

## Cómo usarla

1. Decide antes la URL (página sin año o nota por año) y no la cambies después de publicar.
2. Reemplaza cada marcador entre corchetes. Todo dato sale de producción o de prensa. Si falta, «por confirmar». Nunca artistas, horarios ni lugares supuestos o copiados del año anterior.
3. Publica en el momento del anuncio oficial y pide la indexación ese mismo día (paso 3 de la skill).
4. Cambia la línea «Actualizado el...» cada vez que cambie algo.
5. Si no hay transmisión confirmada, borra lo que habla de verla en vivo: la sección «Cómo ver la Gira Teletón [AÑO] en vivo», la pregunta «¿Dónde se puede ver en vivo?», el ítem «En vivo» del resumen y de cada ciudad, la mención en la bajada y el primer párrafo, y «cómo verla en vivo» del H1 y la meta. Agrégalo cuando se confirme.

Marcadores: [AÑO], [AÑO ANTERIOR], [AÑO DE ESTA NOTA], [N CIUDADES], [FECHA INICIO], [FECHA FIN], [ZONA], [CIUDAD], [DÍA], [FECHA], [HORA], [LUGAR], [DIRECCIÓN], [URL GOOGLE MAPS], [ARTISTA], [CANAL OFICIAL], [URL TRANSMISIÓN], [URL TELETÓN DEL AÑO], [URL EDICIÓN ANTERIOR], [URL OTRA EDICIÓN], [OTRO AÑO], [URL VIGENTE]. Los corchetes que traen una instrucción (por ejemplo [SOLO LO CONFIRMADO...]) se reemplazan por el dato confirmado o se borran.

## Ficha para WordPress

| Campo | Qué va | Regla |
|---|---|---|
| Slug | `gira-teleton-[AÑO]-fechas-ciudades-artistas` (nota por año) o `gira-teleton` (página sin año) | Usa el patrón de la edición más reciente y mantenlo desde ahí. Si una edición antigua usó otro (como `/gira-teleton-2024/`), no la cambies |
| Título SEO (Yoast) | Gira Teletón [AÑO]: fechas, ciudades y artistas | 60 caracteres o menos. Con el año en los dos caminos |
| Meta descripción | La Gira Teletón [AÑO] recorre [N CIUDADES] ciudades del [FECHA INICIO] al [FECHA FIN]. Revisa fechas, horarios, lugares, artistas y cómo verla en vivo. | De 120 a 156 caracteres. Sin «hoy» ni «este sábado». Si listas las próximas dos o tres paradas, actualízala a medida que pasan |
| H1 (título de la nota) | Gira Teletón [AÑO]: fechas, ciudades, artistas y cómo verla en vivo | Sin punto final |
| Frase clave (Yoast) | gira Teletón [AÑO] | Una sola. En la meta, la bajada o el primer párrafo, al menos un H2 y, si es nota por año, el slug. En la página sin año el slug no lleva año: si Yoast lo marca, es esperado |
| Bajada | La Gira Teletón [AÑO] recorre [N CIUDADES] ciudades del [FECHA INICIO] al [FECHA FIN]. [GRATIS O NO, por ejemplo «Todas las jornadas son gratuitas»] y se transmiten en vivo por [CANAL OFICIAL]. | Texto plano, sin HTML ni enlaces |
| Tipo de artículo (Yoast, pestaña Esquema) | Artículo de noticias (NewsArticle) | |
| Etiquetas | Gira Teletón, Teletón [AÑO], una por ciudad | |
| Texto alternativo de la imagen | Describe la escena, por ejemplo «Público en la Gira Teletón [AÑO ANTERIOR] en [CIUDAD]» | Sin nombres de niñas, niños o jóvenes que no estén autorizados |

## Cuerpo de la nota

Reglas del HTML: solo `p`, `h2`, `h3`, `ul`, `ol`, `li`, `strong` y `a`. Sin estilos, clases, tablas, scripts ni emojis. El cuerpo no lleva H1. Enlaces internos en la misma pestaña, externos con `target="_blank" rel="noopener"` y sin noreferrer. El texto de cada enlace dice adónde lleva, nunca «aquí».

### 1. Resumen arriba

Lo que más se busca va en las primeras líneas: fechas, recorrido, si es gratis y cómo ver en vivo.

```html
<p>La Gira Teletón [AÑO] recorre [N CIUDADES] ciudades del [FECHA INICIO] al [FECHA FIN] de [AÑO]. [GRATIS O NO, por ejemplo «Todas las jornadas son gratuitas y sin inscripción»] y se transmiten en vivo por <a href="[URL TRANSMISIÓN]" target="_blank" rel="noopener">[CANAL OFICIAL]</a>.</p>
<p><strong>Actualizado el [FECHA] a las [HORA] (hora de Chile).</strong></p>
<ul>
<li><strong>Fechas:</strong> del [FECHA INICIO] al [FECHA FIN] de [AÑO].</li>
<li><strong>Recorrido:</strong> [CIUDAD] ([DÍA] [FECHA]), [CIUDAD] ([DÍA] [FECHA]) y [CIUDAD] ([DÍA] [FECHA]).</li>
<li><strong>Entrada:</strong> [GRATUITA Y SIN INSCRIPCIÓN, o cómo se consigue].</li>
<li><strong>En vivo:</strong> por [CANAL OFICIAL], desde las [HORA] (hora de Chile) cada día de jornada.</li>
</ul>
```

### 2. Bloque EN VIVO, solo durante cada transmisión

Mientras dura cada transmisión, va arriba del resumen un bloque visible que lleve al live del día, y se quita al terminar. Se activa con margen, porque los lives parten antes o después de la hora anunciada. Formato y reglas en la skill `seo-en-vivo`.

### 3. Un H2 por zona y un H3 por ciudad

Usa las zonas que correspondan al recorrido (por ejemplo, norte, centro y sur) y las ciudades en el orden de la Gira. Cada ciudad es un subtítulo real, nunca un párrafo en negrita: así la nota aparece en «gira teleton [ciudad]». Si una jornada se suspende o cambia de fecha, dilo en su H3 y en el resumen, sin borrar la sección.

```html
<h2>Gira Teletón [AÑO] en la zona [ZONA]: [CIUDAD], [CIUDAD] y [CIUDAD]</h2>
<h3>[CIUDAD]: [DÍA] [FECHA], [HORA] (hora de Chile)</h3>
<ul>
<li><strong>Lugar:</strong> <a href="[URL GOOGLE MAPS]" target="_blank" rel="noopener">[LUGAR], [DIRECCIÓN]</a>.</li>
<li><strong>Entrada:</strong> [GRATUITA Y SIN INSCRIPCIÓN, o cómo se consigue].</li>
<li><strong>Artistas confirmados:</strong> [ARTISTA], [ARTISTA] [o «por confirmar»].</li>
<li><strong>Cómo llegar:</strong> [INDICACIONES VERIFICADAS EN GOOGLE MAPS].</li>
<li><strong>Accesibilidad:</strong> [SOLO LO CONFIRMADO por producción, o «por confirmar»].</li>
<li><strong>En vivo:</strong> por <a href="[URL TRANSMISIÓN]" target="_blank" rel="noopener">[CANAL OFICIAL]</a>.</li>
</ul>
```

Ejemplo FICTICIO de una ciudad (no copiar los datos, solo el formato):

```html
<h3>Ciudad Ejemplo: sábado 10 de octubre, 19:00 (hora de Chile)</h3>
<ul>
<li><strong>Lugar:</strong> <a href="[URL GOOGLE MAPS]" target="_blank" rel="noopener">Plaza Ejemplo, avenida Ejemplo 100</a>.</li>
<li><strong>Entrada:</strong> gratuita y sin inscripción.</li>
<li><strong>Artistas confirmados:</strong> por confirmar.</li>
<li><strong>Cómo llegar:</strong> a 5 minutos a pie del terminal de buses.</li>
<li><strong>Accesibilidad:</strong> por confirmar.</li>
<li><strong>En vivo:</strong> por <a href="[URL TRANSMISIÓN]" target="_blank" rel="noopener">[CANAL OFICIAL]</a>.</li>
</ul>
```

### 4. Artistas confirmados

Una lista completa ayuda a quien busca el nombre de un artista junto a «gira teletón». Solo nombres que producción confirmó.

```html
<h2>Artistas confirmados de la Gira Teletón [AÑO]</h2>
<p>Estos son los artistas confirmados al [FECHA]. La lista se actualiza a medida que producción confirma nuevos nombres.</p>
<ul>
<li>[ARTISTA] ([CIUDAD] y [CIUDAD])</li>
<li>[ARTISTA] ([CIUDAD])</li>
</ul>
```

### 5. Cómo ver la transmisión

```html
<h2>Cómo ver la Gira Teletón [AÑO] en vivo</h2>
<p>Cada jornada se transmite en vivo por <a href="[URL TRANSMISIÓN]" target="_blank" rel="noopener">[CANAL OFICIAL]</a> desde las [HORA] (hora de Chile). [OTRAS SEÑALES CONFIRMADAS.] La transmisión puede partir antes o después de la hora anunciada.</p>
```

### 6. Preguntas frecuentes

Cada pregunta es un subtítulo real (H3) y la primera frase de la respuesta contesta directo.

```html
<h2>Preguntas frecuentes sobre la Gira Teletón [AÑO]</h2>
<h3>¿Cuándo es la Gira Teletón [AÑO]?</h3>
<p>Del [FECHA INICIO] al [FECHA FIN] de [AÑO].</p>
<h3>¿Qué ciudades recorre la Gira Teletón [AÑO]?</h3>
<p>[CIUDAD], [CIUDAD] y [CIUDAD], en ese orden.</p>
<h3>¿La Gira Teletón es gratis?</h3>
<p>[RESPUESTA CONFIRMADA, por ejemplo «Sí, todas las jornadas son gratuitas y sin inscripción».]</p>
<h3>¿A qué hora empieza cada jornada?</h3>
<p>[HORA] (hora de Chile). La hora de cada ciudad está en su subtítulo.</p>
<h3>¿Qué artistas van a la Gira Teletón [AÑO]?</h3>
<p>[RESUMEN DE LOS CONFIRMADOS.] La lista completa está en la sección de artistas confirmados.</p>
<h3>¿Dónde se puede ver en vivo?</h3>
<p>Por [CANAL OFICIAL], desde las [HORA] (hora de Chile).</p>
```

### 7. Ediciones anteriores y la Teletón del año

```html
<h2>Ediciones anteriores de la Gira Teletón</h2>
<ul>
<li><a href="[URL EDICIÓN ANTERIOR]">Gira Teletón [AÑO ANTERIOR]: fechas, ciudades y artistas</a></li>
<li><a href="[URL OTRA EDICIÓN]">Gira Teletón [OTRO AÑO]</a></li>
</ul>
<p>La Gira es parte de la campaña de la <a href="[URL TELETÓN DEL AÑO]">Teletón [AÑO]</a>.</p>
```

Ejemplo de URL pública de una edición anterior: `/gira-teleton-2024/`.

## Aviso para las notas de la Gira de años anteriores

Va como primer párrafo del cuerpo de cada nota de la Gira de años anteriores, también de las muy antiguas que todavía reciben impresiones. Se pone el día en que se publica la nota nueva, con el OK de quien edita la nota vieja.

```html
<p><strong>Esta nota es de la Gira Teletón [AÑO DE ESTA NOTA].</strong> Las fechas, ciudades y artistas de la Gira Teletón [AÑO] están en <a href="[URL VIGENTE]">Gira Teletón [AÑO]: fechas, ciudades y artistas</a>.</p>
```

## Durante la Gira

- Después de cada jornada, agrega bajo el H3 de esa ciudad una línea con lo que pasó y fotos con texto alternativo. Deja el subtítulo con su fecha y lugar.
- Si una jornada tiene su propia nota de cobertura, que su título no copie el de la nota de la Gira (por ejemplo, «Así fue la Gira Teletón [AÑO] en [CIUDAD]»), que enlace a la nota de la Gira y que la nota de la Gira la enlace desde el H3 de esa ciudad.
- Cada cambio actualiza la línea «Actualizado el...». Revisa en una ventana privada.

## Después de la Gira

- Pasa a tiempo pasado la bajada, la meta y el primer párrafo («recorrió», no «recorre») y suma el cierre de cada ciudad. Así ningún resumen de Google ni de IA anuncia como futura una jornada que ya pasó.
- Pide la indexación de nuevo, una vez.
- Pon arriba un aviso de que la Gira Teletón [AÑO] terminó, con enlace a la [URL TELETÓN DEL AÑO]. Cuando se publique la Gira siguiente, cámbialo por el aviso de arriba.
- Página sin año: al renovarla para la temporada siguiente, guarda lo de este año en una nota «Así fue la Gira Teletón [AÑO]» y enlázala desde la sección de ediciones anteriores.

## Lista de verificación antes de publicar

- [ ] Título SEO de 60 caracteres o menos, con «Gira Teletón [AÑO]» al inicio. Cuenta los caracteres exactos.
- [ ] Meta de 120 a 156 caracteres, sin días relativos.
- [ ] Año en el título SEO y el H1 (y en el slug, si es nota por año).
- [ ] Frase clave en la meta, la bajada o el primer párrafo, al menos un H2 y el slug (si es nota por año).
- [ ] Resumen arriba con fechas, recorrido, entrada y cómo ver en vivo (si hay transmisión confirmada).
- [ ] Un H2 por zona y un H3 por ciudad con fecha, hora de Chile y lugar enlazado a Google Maps.
- [ ] Ningún artista, horario ni lugar sin confirmar: lo que falta dice «por confirmar».
- [ ] Ningún «show», «concierto» ni «no te lo pierdas».
- [ ] Enlaces probados: mapas, transmisión, ediciones anteriores, Teletón del año. Ningún «aquí».
- [ ] Texto alternativo en las imágenes, etiquetas y tipo «Artículo de noticias» (NewsArticle) en Yoast.
- [ ] OK explícito de quien edita antes de publicar. Después: ventana privada, Solicitar indexación una vez y aviso en las notas de años anteriores.

## Cómo pedírselo a Claude

- «Arma la nota de la Gira Teletón [AÑO] con la plantilla, con estos datos confirmados: [texto de prensa o lista de ciudades, fechas y lugares].»
- «Revisa qué nota de la Gira aparece hoy en Google para "gira teleton [AÑO]" y qué hacemos con la del año pasado.»
- «Prepara los avisos para las notas de la Gira de años anteriores.» (Ponerlos en las notas publicadas requiere el OK de quien las edita.)
