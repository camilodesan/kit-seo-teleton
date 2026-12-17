# Plantilla para el live de YouTube

Para cada transmisión, Claude entrega este paquete listo para pegar. Nada se aplica en YouTube Studio sin el OK de quien administra el canal.

Marcadores: [Evento] (Teletón o Gira Teletón), [AÑO], [CIUDAD], [RECINTO], [DÍA], [FECHA], [HORA], [CANALES], [CANAL], [REDES SOCIALES], [URL OFICIAL], [URL DONAR], [URL NOTA], [URL NOTA DE CIERRE], [ID DEL VIDEO], [#LEMA DE LA CAMPAÑA].

## Antes de escribir: mira los datos

1. En YouTube Studio, cómo llegó la gente a los lives de años anteriores: fuentes de tráfico y, dentro de Búsqueda de YouTube, los términos exactos ([medir-el-live.md](medir-el-live.md)).
2. En Search Console, las consultas de los días del evento anterior: «en vivo», «dónde ver», «a qué hora».
3. En Google (Chile, sin personalizar), qué aparece para «[evento] en vivo»: carrusel de videos, vista de IA o lives viejos del canal (`investigar-busquedas`).
4. Con producción: fecha, hora de inicio, recinto, artistas, canales de TV y si el live será uno solo o varios.
5. Guarda el plan escrito y con fecha antes de la transmisión. Sirve para compararlo con lo que quedó aplicado en Studio y para mostrar que el resultado vino de una estrategia.

## 1. Antes: agendar y dejar todo listo

### Título

Patrones usados en Teletón:

- Gira, un live por ciudad: `🔴 EN VIVO ¡Gira Teletón [AÑO] en [CIUDAD]!` (los lives de la Gira con este formato tuvieron más vistas, aunque no está probado que sea solo por el título)
- Programa, con la palabra clave al inicio: `🔴 [Evento] [AÑO] EN VIVO | Señal oficial y cómputo en directo`
- Cierre: `🔴 [Evento] [AÑO] EN VIVO | Cierre desde [RECINTO]` (mantiene el inicio que ya posiciona y cambia solo el final)

Reglas del título:

- Evento, año y «EN VIVO» en las primeras palabras, y en la Gira también la ciudad. La gente llega buscando la marca con el año.
- Apunta a unos 60 o 70 caracteres. YouTube acepta hasta 100, pero en la página principal y en el celular se corta antes, y ahí deciden las primeras palabras y la miniatura.
- El punto rojo (🔴) es opcional. Si se usa, se quita al terminar.
- Nada que la transmisión no cumpla: ni artistas sin confirmar ni «EN VIVO» en una repetición. Los títulos engañosos van contra las políticas de YouTube.
- Las mismas palabras que el sitio: el nombre del evento con año, «en vivo» y la ciudad.

### Descripción

YouTube recomienda usar las primeras líneas para decir de qué trata el video, porque es lo que se ve antes de «Mostrar más». En la práctica, deja dentro de los primeros 150 caracteres el evento, el año, «en vivo», la fecha y la hora con «hora de Chile». La descripción admite hasta 5.000 caracteres y cada video debe tener la suya.

Programa o cierre:

```
[Evento] [AÑO] EN VIVO: la señal oficial desde [RECINTO], el [DÍA] [FECHA] a las [HORA] (hora de Chile).

Programación, horarios y cómputo oficial: [URL OFICIAL]
Dona aquí: [URL DONAR]

¿Dónde ver [Evento] [AÑO] en vivo? Aquí en YouTube, en [URL OFICIAL] y en [CANALES].
¿A qué hora empieza? El [DÍA] [FECHA] a las [HORA], hora de Chile.
¿A qué hora termina? El [DÍA] [FECHA], con el cierre en [RECINTO] desde las [HORA], hora de Chile.

Síguenos en [REDES SOCIALES]

#Teletón[AÑO] #TeletónChile [#LEMA DE LA CAMPAÑA]
```

Gira, un show por ciudad:

```
EN VIVO desde [CIUDAD]: la Gira Teletón [AÑO] llega a [RECINTO] el [DÍA] [FECHA] a las [HORA] (hora de Chile).

Todas las ciudades, fechas y artistas de la Gira Teletón [AÑO]: [URL NOTA]
Dona aquí: [URL DONAR]

¿A qué hora empieza? El show parte a las [HORA], hora de Chile.
¿Dónde ver la Gira Teletón en vivo? Aquí en YouTube y en [URL NOTA].

#GiraTeletón[AÑO] #Teletón[AÑO] [#LEMA DE LA CAMPAÑA]
```

Reglas de la descripción:

- Responde las preguntas de horario en frases normales, como en la plantilla.
- No pegues listas de palabras clave ni un bloque de «búsquedas relacionadas». YouTube dice que agregar una cantidad excesiva de etiquetas a la descripción infringe sus políticas sobre spam, prácticas engañosas y estafas. Las palabras ya aparecen de forma natural en el texto.
- El enlace al sitio va en las primeras líneas y en el comentario fijado. Si quieres medir en GA4 cuánta gente pasó del live al sitio, usa un enlace con UTM (la convención está en `indexacion-y-medicion`).
- Un dato [POR CONFIRMAR] no se publica: se confirma o se quita la línea.

### Etiquetas

Según YouTube, las etiquetas tienen un papel mínimo para que encuentren el video, salvo cuando el nombre se escribe mal a menudo. Úsalas para variantes y erratas. El campo de Studio tiene un límite de 500 caracteres y muestra el contador: usa casi todo.

En este orden:

1. Evento y año, con y sin tilde: Teletón [AÑO], Teleton [AÑO], [Evento] [AÑO] en vivo, Teleton [AÑO] vivo.
2. Marca: Teletón, Teleton, Teletón Chile, Teleton en vivo, Teletón online, Teletón hoy, Señal Teletón en vivo.
3. Preguntas: Dónde ver la Teletón, A qué hora empieza la Teletón, A qué hora termina la Teletón.
4. Momento: Cómputo Teletón [AÑO], Computo Teleton, Cierre Teletón [AÑO], Teletón [RECINTO].
5. Canales de TV más «en vivo», solo los confirmados: [CANAL] en vivo.
6. Erratas frecuentes: teleton envivo, teleton en vivi, teleron.
7. Gira: Gira Teletón [AÑO], Gira Teleton [AÑO], Gira Teletón [CIUDAD], Teletón [CIUDAD], [RECINTO].
8. Artistas: solo los confirmados por producción, con la misma lista que el sitio.

Pídele a Claude que cuente los caracteres antes de pegar.

### Hashtags

- Tres, al final de la descripción. YouTube muestra hasta tres junto al título.
- Si un video tiene más de 60 hashtags, YouTube los ignora todos.
- Solo hashtags relacionados con el video: los engañosos pueden hacer que YouTube lo elimine.

### Comentario fijado

```
Dona aquí: [URL DONAR]
Programación, horarios y cómputo oficial: [URL OFICIAL]
¿Desde qué ciudad nos acompañas?
```

### Miniatura

- 16:9, en JPG o PNG. YouTube recomienda hoy 3840 × 2160 px, con un mínimo de 640 px de ancho.
- «EN VIVO», la marca y el año (y la ciudad en la Gira), caras grandes, alto contraste y pocas palabras. Tiene que leerse en tamaño chico, en el celular.
- Deja libre la esquina inferior derecha: ahí YouTube pone su insignia de en vivo y, después, la duración.
- Solo fotos autorizadas. Si usas una herramienta de IA, que haga solo el fondo y el texto, y las fotos reales se ponen encima en un editor de imágenes. Nunca alteres caras, menos aún de niñas, niños o jóvenes. No inventes logos, cifras ni fechas, y revisa la ortografía letra por letra.
- Antes de subirla: ¿se ven la marca y el año? ¿Las caras son grandes? ¿Se pierde en modo oscuro? ¿Hay texto cortado o contornos tipo sticker? ¿Tapa la esquina de la insignia?
- Prueba A/B de títulos y miniaturas, «Probar y comparar» en Studio (no probado en Teletón): no está disponible para transmisiones en vivo programadas. Úsala en el archivo, después del evento. YouTube elige la ganadora por tiempo de reproducción, solo funciona en computador y pide tener activadas las funciones avanzadas del canal.

### Configuración en Studio

- Programa el live con fecha y hora, y comparte el enlace al menos 48 horas antes.
- Categoría: organizaciones sin fines de lucro y activismo. Idioma del video: español.
- Chat en vivo activado, con moderación.
- «Permitir inserción» activado: sin eso, el sitio no puede mostrar el reproductor.
- Banner del canal con el nombre, la fecha y la hora del evento (lo sugiere YouTube).
- Si hay una transmisión previa o paralela que termina antes, la redirección de transmisiones (Live Redirect) puede llevar a su audiencia, al terminar, al live principal (no probado en Teletón). La ayuda de YouTube la describe hacia un estreno (Premiere) o hacia el live de otro canal: si el live de origen es de otro canal, por ejemplo de un medio aliado, el canal de Teletón tiene que permitirlo en Studio > Configuración > Comunidad. Si los dos lives son del mismo canal, comprueba con anticipación en Studio que el live principal aparezca como destino. El canal que redirige debe tener más de 1.000 suscriptores y ninguna falta por los Lineamientos de la Comunidad.
- Revisa que no queden lives viejos o programados olvidados.

### Checklist antes de salir al aire

- [ ] Live programado, con su ID, avisado al equipo web y a quien edita la nota.
- [ ] Bloque EN VIVO listo en el sitio con el ID del día (formato en [SKILL.md](SKILL.md)).
- [ ] Las mismas palabras y datos en el sitio y en YouTube: evento con año, «en vivo», horario con hora de Chile, canales, artistas confirmados y URL para donar.
- [ ] Enlaces de ida y vuelta: YouTube enlaza al sitio (descripción y comentario fijado) y el sitio enlaza al live.
- [ ] Redes, canal de WhatsApp y sitios secundarios de la institución con el enlace al live.
- [ ] Ningún [POR CONFIRMAR] publicado.

## 2. Durante: mientras transmite

- Confirma la hora real de inicio y avísale a quien activa el bloque EN VIVO.
- Si la señal se cae, que producción reconecte al mismo live en vez de crear uno nuevo: así se conservan las vistas, la posición en la búsqueda y los enlaces publicados. Si nace un live nuevo, actualiza de inmediato el enlace del sitio, el comentario fijado y la redirección.
- Cuando parta, y de nuevo en el cierre, publica en la pestaña Publicaciones del canal (antes Comunidad) y sube 2 o 3 Shorts con el live como video relacionado.
- Comparte el enlace en redes y en el canal de WhatsApp, y anima el chat.
- Para el cierre, cambia el final del título y renueva las etiquetas, pero mantén el inicio que ya posiciona. Un cambio por momento (programa, cierre y archivo), no muchos.
- Si la transmisión dura más de 12 horas, YouTube puede no archivarla. Confirma con producción si se dividirá en varios lives (cada uno con su ID y su paquete) o si guardará una copia propia.

## 3. Después: el archivo

Título:

- `[Evento] [AÑO] completa | Transmisión oficial del [FECHA]`
- `Gira Teletón [AÑO] en [CIUDAD] | Show completo`

Primeras líneas de la descripción:

```
Revive la transmisión completa de [Evento] [AÑO], emitida el [FECHA]. [RESULTADO OFICIAL, solo si ya se publicó]. Más en [URL NOTA DE CIERRE].
```

- Quita el punto rojo y «EN VIVO» del título, de la descripción y de la miniatura.
- Actualiza el comentario fijado con el enlace a la nota de cierre.
- En videos largos, agrega capítulos (marcas de tiempo) para los momentos principales.
- Ordena el archivo y los clips destacados en playlists. Según YouTube, dejar públicos los archivos puede aumentar el alcance de las próximas transmisiones.
- Ahora sí puedes hacer la prueba A/B de título y miniatura.
- En el sitio, la nota de cierre enlaza al archivo y el bloque EN VIVO ya no está.

## Reglas

- No pegues listas de palabras clave en la descripción (política de spam de YouTube).
- Las mismas palabras y los mismos datos en el sitio y en YouTube: horario, canales y artistas.
- Enlace al sitio desde el live y enlace al live desde el sitio, siempre con el video del día.
- Nada sin confirmar: artistas, canales u horarios.
- Sin datos de pacientes o familias que no estén publicados y autorizados.
- Plan escrito y con fecha antes de transmitir.

## Fuentes oficiales de YouTube

- [Agregar etiquetas](https://support.google.com/youtube/answer/146402)
- [Hashtags](https://support.google.com/youtube/answer/6390658)
- [Consejos para descripciones](https://support.google.com/youtube/answer/12948449)
- [Miniaturas personalizadas](https://support.google.com/youtube/answer/72431)
- [Pruebas A/B de títulos y miniaturas](https://support.google.com/youtube/answer/13861714)
- [Promocionar una transmisión en vivo](https://support.google.com/youtube/answer/2524542)
- [Archivo de transmisiones (límite de 12 horas)](https://support.google.com/youtube/answer/6247592)
- [Redirección de transmisiones (Live Redirect)](https://support.google.com/youtube/answer/10359590)
- [Insertar videos (la reproducción automática no suma vistas)](https://support.google.com/youtube/answer/171780)
