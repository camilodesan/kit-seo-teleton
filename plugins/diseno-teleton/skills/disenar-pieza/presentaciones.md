# Presentaciones (.pptx)

## Herramienta

Genera el archivo con la librería de Python `python-pptx`. Si no está instalada, pide permiso para instalarla (`pip install python-pptx`) y explícale a la persona en una línea para qué es. Escribe el script en una carpeta temporal, no en la carpeta de la persona, y deja ahí solo el .pptx final.

- Formato 16:9: `prs.slide_width = Inches(13.333)` y `prs.slide_height = Inches(7.5)`.
- Usa el diseño en blanco (`prs.slide_layouts[6]`) y dibuja tú cada elemento: así controlas colores, fuentes y posiciones.
- Márgenes de 0,6 pulgadas como mínimo. Alinea todo a una misma grilla (por ejemplo, 12 columnas).
- Define la paleta y las fuentes una vez, al inicio del script, y úsalas en todo.
- Para cada cuadro de texto: `word_wrap = True`, sin ajuste automático de tamaño, y calcula el alto según las líneas. El texto nunca puede salirse del cuadro ni de la lámina.
- Escribe en las notas del orador lo que no cabe en la lámina (`slide.notes_slide.notes_text_frame.text`).
- Para esquinas redondeadas usa la forma `MSO_SHAPE.ROUNDED_RECTANGLE` y ajusta `adjustments[0]`.
- Gráficos: usa gráficos nativos de PowerPoint (`chart_data`), así la persona puede editar los datos. Colores de la paleta, sin efectos 3D ni leyendas si hay una sola serie.

## Tipos de lámina

Combina estos tipos. No repitas el mismo tipo más de tres veces seguidas.

1. **Portada:** etiqueta en mayúsculas, título grande, bajada de una línea y fecha. En estilo Teletón, fondo rojo con texto blanco.
2. **Separador de sección:** número grande y título de la sección.
3. **Idea + apoyo:** título que es la conclusión y de dos a cuatro puntos cortos (máximo 6 líneas en total).
4. **Cifra destacada:** un número grande, qué mide en una línea y la fuente abajo en chico.
5. **Dos columnas:** comparación (antes y después, opción A y B) o texto e imagen.
6. **Tarjetas:** de tres a seis tarjetas iguales con título corto y una línea cada una.
7. **Línea de tiempo o pasos:** de tres a seis hitos en una fila, con fecha o número.
8. **Tabla:** máximo 5 columnas y 7 filas. Si hay más, resume o pasa el detalle a un anexo.
9. **Cita:** frase grande, nombre y cargo de quien la dijo (solo citas reales y confirmadas).
10. **Cierre:** el mensaje o la decisión que se pide, y el contacto si corresponde.

## Reglas

- Una idea por lámina. Si una lámina necesita más de 40 palabras, sepárala en dos.
- El título de cada lámina se entiende solo: leyendo los títulos seguidos, se entiende toda la presentación.
- Numera las láminas (menos la portada) en chico, abajo a la derecha.
- Fuente de cada cifra en la misma lámina, en chico.
- Agrega texto alternativo a cada imagen y gráfico: con `python-pptx` se escribe en el atributo `descr` del elemento `cNvPr` de la forma. Si no se puede, pon la descripción en las notas del orador.

## Mejorar una presentación existente

1. Lee el texto de todas las láminas con `python-pptx` y conviértela a imágenes para ver cómo está.
2. Propón el estilo y la nueva estructura antes de tocar nada.
3. Crea un archivo nuevo (`nombre-rediseno.pptx`): nunca sobrescribas el original.
4. Mantén todos los datos, cifras y nombres tal como venían. Si encuentras un error, avísalo en vez de corregirlo en silencio.

## Convertir a imágenes para revisar

- Con LibreOffice: `soffice --headless --convert-to pdf archivo.pptx` y luego `pdftoppm -png -r 80 archivo.pdf lamina`. Si soffice no genera el PDF, agrega un perfil propio: `-env:UserInstallation=file:///ruta/temporal/perfil-lo`.
- Si no hay LibreOffice y la persona tiene PowerPoint en Mac, se puede exportar a PDF con AppleScript desde PowerPoint (pide permiso antes de abrir la aplicación).
- Si no hay cómo convertirla, dilo al entregar y pide a la persona que la abra y te cuente si algo se ve cortado.
