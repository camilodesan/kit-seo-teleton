---
name: nota-seo
description: "Optimiza o redacta una nota para teleton.cl y entrega una ficha lista para pegar campo por campo en WordPress: slug, H1, título SEO, meta descripción, frase clave de Yoast, bajada, cuerpo en HTML simple, extracto, etiquetas y texto alternativo de cada imagen, más cada cambio respecto de prensa con su razón y la búsqueda que cubre cada sección. Respeta la voz de prensa y afirma solo datos verificados. Sirve con un texto de prensa, un Google Doc pegado, un borrador de WordPress o solo un tema con sus fuentes. Úsala cuando pidan «optimiza esta nota», «pásala a SEO», «déjala lista para WordPress», «hazme el título SEO y la meta», «qué frase clave uso», «redacta una nota sobre...» o «súbela como borrador». Trae un workflow opcional con tres propuestas, dos jurados y cuatro verificadores."
---

# Nota SEO para teleton.cl

Convierte una nota de prensa (o un tema con sus fuentes) en una versión que Google y los asistentes de IA entienden y citan bien, sin perder la voz de prensa, y entrega la ficha lista para WordPress. Quien recibe el resultado es un periodista: escríbele simple, sin jerga.

## Cuándo usarla

- El periodista trae una nota (texto pegado, Google Doc, borrador de WordPress) y quiere que funcione en Google.
- Hay que redactar una nota nueva desde un tema y sus fuentes.
- Pide solo una pieza (título SEO, meta, slug, frase clave, preguntas frecuentes, textos alternativos): entrégala con su conteo de caracteres y su razón, y ofrece la ficha completa.

Otras skills del kit, según el caso:

- Revisar una nota escrita o publicada sin reescribirla: `revisar-nota`.
- Investigar a fondo cómo busca la gente un tema: `investigar-busquedas`.
- Notas que vuelven cada año (Gira Teletón, entradas, programa, cierre): `evento-recurrente` define la URL, el calendario y trae plantillas. Después vuelve aquí para redactar.
- Coberturas y transmisiones en vivo: `seo-en-vivo`.
- Que ChatGPT, Gemini o las vistas de IA de Google citen bien la nota: `visibilidad-ia`.
- La nota no aparece en Google o hay que medirla: `indexacion-y-medicion`.

## Qué pedirle al periodista

Pide solo lo que falte. Con el texto y la fuente oficial ya puedes empezar.

1. El texto base: la versión de prensa tal cual o, si no hay, el tema, el enfoque y las fuentes.
2. La fuente oficial de cada dato: documento de producción, página oficial del evento, bases, comunicado. Sin fuente, el dato no se publica.
3. Qué debe lograr la nota (informar, que la gente consiga entradas, se inscriba, sintonice) y cuándo se publica.
4. Si existe una nota del año anterior o una página del sitio sobre lo mismo (URL).
5. Las imágenes que llevará: qué muestran, crédito y licencia.
6. Quién firma o edita la nota y quién da el OK para publicar.
7. Si quiere que dejes la nota cargada en WordPress como borrador. Solo lo haces si lo pide.

Si el texto trae datos de pacientes o de sus familias (nombres, diagnósticos, fotos) que no estén publicados y autorizados, no los uses ni los repitas: trabaja con lo que prensa confirmó y avisa.

## Pasos

### 1. Fija la base

- Guarda la versión de prensa tal cual, sin corregir: es la sección 0 del paquete de datos y la vara para medir cada cambio.
- Si está en WordPress, léela con Claude en Chrome y la sesión del periodista, solo lectura: sigue la guía de lectura de la skill `revisar-nota` o el paso 1 de la sección para Claude de [checklist-wordpress-yoast.md](checklist-wordpress-yoast.md). El sitio responde con un desafío antibots a lo que no es un navegador: un 403 de curl o del lector web no dice nada de la nota. Sin Claude en Chrome, pide que peguen el texto.
- Si es un Google Doc, léelo con el conector de Drive si está disponible, o pide que lo peguen. Revisa sus comentarios: a veces corrigen un dato.
- Si prensa manda una versión nueva a mitad de camino, reemplaza la base y rehace desde el paso 4.

### 2. Investiga la demanda

Para una nota importante y con tiempo, usa `investigar-busquedas`. Si no, haz lo mínimo:

- Busca la consulta principal en Google Chile sin personalizar, con Claude en Chrome: `https://www.google.com/search?q=CONSULTA&gl=cl&hl=es-419&pws=0`. Anota quién sale arriba y con qué formato, las preguntas de «Otras preguntas de los usuarios» y las búsquedas relacionadas. WebSearch no sirve para esto: no muestra resultados de Chile. Sin Claude en Chrome, pide al periodista que abra esa dirección en una ventana privada y pegue lo que ve, o una captura.
- Compara dos o tres variantes en Google Trends con Chile como país (con y sin tilde, con y sin año).
- Si el periodista tiene acceso a Search Console: Rendimiento, últimos 16 meses, consultas que contienen la palabra principal y qué páginas las reciben.
- Elige una sola frase clave (lo que la gente escribe, no el nombre interno) y de 3 a 8 variantes con dato. Si no hubo datos, dilo en la ficha: «frase clave elegida por criterio editorial, sin datos de demanda».
- Revisa que otra página del sitio no tenga ya esa frase en su título: dos páginas con la misma búsqueda compiten entre sí. Para comprobarlo, busca `site:teleton.cl "[frase clave]"` con la misma dirección de Google Chile y, si hay acceso, mira en Search Console (pestaña Páginas) qué URLs reciben esa búsqueda.
- No tomes como dato lo que diga la vista creada con IA de Google: confírmalo con la fuente oficial.

### 3. Arma el paquete de datos

Escribe un DATOS.md con la plantilla [paquete-de-datos.md](paquete-de-datos.md), en una carpeta de trabajo con fecha, fuera del repositorio del kit. Para una nota corta basta el paquete mínimo (secciones 0, 1, 5, 6 y 7). Para una nota de servicio de alta demanda o de un evento anual, el completo (0 a 7).

Regla de oro: lo que no está en la sección 6 (hechos verificados) no se afirma. Si falta un dato, se omite o se marca «por confirmar».

### 4. Redacta

Lee [reglas-de-redaccion.md](reglas-de-redaccion.md) antes de escribir.

- Si hay versión de prensa: conserva contenido, orden y voz, y corrige erratas. Cada cambio necesita una razón: la frase clave, una búsqueda real, un dato verificado que faltaba, una regla de redacción o la exactitud. Lo que cambiarías por gusto, no se cambia.
- Si no hay versión de prensa: escribe solo con hechos de la sección 6 y la estructura del tipo de nota (servicio, noticia, historia, salud, efeméride), descrita en las reglas.
- En ambos casos: lo esencial en las dos primeras frases, preguntas reales como H2, listas para los datos que se escanean, enlaces con texto descriptivo y preguntas frecuentes al final solo con datos verificados.
- Título SEO de 60 caracteres o menos, con la frase clave al inicio y sin punto final. Meta descripción de 120 a 156 caracteres. El H1 puede ser más largo y periodístico.
- Para la nota de entradas o la de la Gira, parte de las plantillas de `evento-recurrente`.

### 5. Verifica con cuatro revisiones

Relee la propuesta cuatro veces, una por revisión, como si fueran personas distintas:

1. Hechos: cada fecha, día de la semana, hora, lugar, precio, requisito, nombre y cifra contra la sección 6. Comprueba con un calendario que cada día de la semana calce con su fecha. Cada URL debe estar en la lista de URLs comprobadas.
2. Estilo y HTML: reglas de redacción, etiquetas permitidas, enlaces, rayas, palabras de espectáculo, títulos sin punto final.
3. SEO y Yoast: cuenta los caracteres con una herramienta, nunca a ojo (comando abajo). Frase clave en sus lugares. Sin competir con otra página del sitio.
4. Fidelidad: lee como quien escribió la nota de prensa y restaura todo cambio sin razón.

Para contar caracteres, pasa el texto por un heredoc con el delimitador entre comillas: así la terminal no toca los «$» ni las comillas. Con el texto entre comillas dobles como argumento, la terminal se come el «$5» de «$5.000» y las comillas internas, y el conteo sale corto. Copia el bloque sin espacios al inicio de las líneas:

```bash
python3 -c 'import sys, unicodedata; print(len(unicodedata.normalize("NFC", sys.stdin.read().rstrip("\n"))))' <<'FIN'
[texto a contar]
FIN
```

Si dos revisiones chocan, decide en este orden: exactitud, reglas de redacción, SEO con dato y, al final, fidelidad literal.

### 6. Entrega la ficha

Usa la plantilla exacta de [ficha-de-entrega.md](ficha-de-entrega.md): todos los campos de WordPress, cada uno en su bloque para copiar, con los conteos de caracteres, los cambios respecto de prensa con su razón y la búsqueda que cubre cada sección. Arriba de todo, el bloque «Lo más importante» con los datos por confirmar y los errores de datos que encontraste en la versión de prensa (por ejemplo, un día de la semana que no calza): eso va primero y aparte, no perdido en una lista. Cierra con la verificación rápida de la misma plantilla. Guarda también la ficha en la carpeta de trabajo, junto al DATOS.md.

### 7. Carga en WordPress, solo si lo pide

Solo con un pedido explícito («cárgala como borrador»), con Claude en Chrome y la sesión del periodista, y siguiendo [checklist-wordpress-yoast.md](checklist-wordpress-yoast.md):

- Recarga el editor y confirma que la nota sigue en borrador. Si WordPress avisa que otra persona la está editando, no elijas «Tomar el control»: pregunta. Si está publicada, detente y pide el OK explícito de quien la firma o edita.
- Carga título, slug (solo en una nota nueva), bajada, cuerpo, campos de Yoast y etiquetas. El texto alternativo se guarda en la biblioteca de medios y vale para todas las notas que usan la imagen. Cárgalo solo si la imagen se subió para esta nota. Si ya estaba en la biblioteca, o no lo sabes, trátala como usada en notas publicadas: no cambies su texto alternativo sin el OK de quien edita y, mientras no lo tengas, déjalo en la ficha para que esa persona lo cargue. Pulsa «Guardar borrador». Nunca «Publicar», «Programar» ni «Actualizar» en una nota publicada.
- Recarga, confirma que los cambios quedaron y revisa la vista previa.
- Avisa qué quedó cargado y qué falta (imagen destacada, categoría, decisión sobre el extracto). Publicar lo decide y lo hace quien edita.

## Versión profunda con varios agentes (opcional)

Para una nota de alta demanda (entradas, una Gira, un cierre) ofrece una «revisión profunda con varios agentes». Úsala solo si el periodista acepta: tarda más y usa más del límite de uso.

- Requisito: el DATOS.md completo del paso 3.
- Lanza el script de esta carpeta. La carpeta de la skill es el directorio base que aparece al cargarla:

```
Workflow({
  scriptPath: "<carpeta de la skill>/workflow-optimizar-nota.js",
  args: {
    dataPath: "<ruta absoluta del DATOS.md>",
    carpetaSkill: "<carpeta de la skill>",
    fechaHoy: "AAAA-MM-DD",
    anio: [AÑO DEL EVENTO],
    fraseClave: "[FRASE CLAVE]",
    palabrasMin: 400,
    palabrasMax: 800
  }
})
```

- Si Workflow no acepta esa ruta, copia el archivo a la carpeta de trabajo y úsalo desde ahí. Los demás args posibles están explicados al inicio del script.
- El resultado trae la ficha, los puntajes de los jurados, los hallazgos, los descartes y una revisión automática con conteos y errores duros. No lo entregues tal cual: pásalo por los pasos 5 y 6.
- Si prensa manda una versión nueva mientras corre, detenlo, actualiza la sección 0 y lánzalo de nuevo.

Sin Workflow, haz lo mismo en esta conversación, o con un subagente por tarea si están disponibles:

1. Escribe tres propuestas completas con enfoques distintos: cobertura de la demanda real, ganar el clic en la página de resultados e intervención mínima sobre la versión de prensa.
2. Evalúa cada una de 0 a 10 como jurado SEO y como jurado editorial que verifica hechos. Gana la suma más alta. Anota qué vale la pena injertar de las otras.
3. Escribe la versión final desde la ganadora, con esos injertos.
4. Haz las cuatro revisiones del paso 5, cada una en una lectura separada.
5. Corrige con la prioridad exactitud, reglas, SEO con dato y fidelidad literal. Anota lo que descartaste y por qué.

Trabaja una nota a la vez: lanzar muchas en paralelo agota el límite de uso y deja trabajos a medias.

## Reglas de oro

1. La base es la versión de prensa: se conservan contenido, orden y voz, y cada cambio lleva su razón.
2. Lo que no está en los hechos verificados no se afirma. Si falta un dato, se omite o se marca «por confirmar» y va a «Lo más importante».
3. Trabaja sobre un borrador o una copia. No publiques, no programes ni cambies una nota publicada sin el OK explícito de quien la firma o edita.
4. Verifica como lo ve el público: vista previa antes de publicar y ventana privada, sin sesión, después.
5. No pegues ni publiques datos de pacientes o familias que no estén publicados y autorizados. Los ejemplos se inventan y se marcan FICTICIO.
6. Una búsqueda, una página: la frase clave de esta nota no va en el título de otra página del sitio.
7. Nada escondido: ni texto oculto, ni listas de palabras clave, ni datos estructurados que digan algo que la página no muestra.
8. Los caracteres se cuentan con una herramienta.
9. Guarda el paquete de datos con fecha: la próxima sesión no repite la investigación.

## Errores frecuentes

- Reescribir toda la nota «para SEO»: el periodista la rechaza y se pierde la voz. Cambia solo lo que tiene razón.
- Completar datos «lógicos» que la fuente no dice (hora de apertura, dirección, canal, precio).
- Día de la semana que no calza con la fecha, o «hoy», «mañana», «este sábado» sin la fecha completa.
- Horarios sin «hora de Chile».
- Secciones escritas como párrafos en negrita en vez de H2 o H3.
- Enlaces con texto «aquí», externos sin `target="_blank" rel="noopener"` o con `noreferrer`.
- Título SEO de más de 60 caracteres o que no empieza con la frase clave, meta vacía o muy corta.
- Rayas y guiones largos que se cuelan en la redacción con IA, palabras de espectáculo («show», «escenario») y voseo o palabras de otros países.
- Perseguir el semáforo de Yoast: no lee los bloques ACF, así que sus avisos no reflejan la nota real.
- Copiar el slug o el título del año anterior sin revisar la estrategia del evento en `evento-recurrente`.

## Archivos de apoyo

- [reglas-de-redaccion.md](reglas-de-redaccion.md): reglas de estilo, tono, fechas, enlaces, HTML, salud, efemérides y datos de pacientes, con el checklist corto para el paquete de datos.
- [ficha-de-entrega.md](ficha-de-entrega.md): plantilla exacta de la ficha, ejemplo FICTICIO y verificación rápida.
- [paquete-de-datos.md](paquete-de-datos.md): plantilla del DATOS.md (secciones 0 a 7) y cómo llenarla.
- [checklist-wordpress-yoast.md](checklist-wordpress-yoast.md): cómo cargar la nota en el editor clásico con ACF y Yoast, errores que se repiten y técnicas para Claude en Chrome.
- [workflow-optimizar-nota.js](workflow-optimizar-nota.js): plantilla de Workflow con tres propuestas, dos jurados, síntesis, cuatro verificadores, corrección y revisión automática.
