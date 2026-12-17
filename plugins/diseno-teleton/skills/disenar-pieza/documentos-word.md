# Documentos de Word (.docx)

## Herramienta

Genera el archivo con la librería de Python `python-docx`. Si no está instalada, pide permiso para instalarla (`pip install python-docx`). Escribe el script en una carpeta temporal y deja en la carpeta de la persona solo el .docx final.

## Estructura

- **Usa los estilos de Word** (Título, Título 1, Título 2, Normal, Lista con viñetas) y cámbiales la fuente, el tamaño y el color según el estilo elegido. No formatees a mano párrafo por párrafo: así el documento queda con índice navegable y se puede editar sin romperse.
- Página carta (21,59 × 27,94 cm) salvo que pidan A4 u oficio. Márgenes de 2,5 cm.
- Interlineado de 1,15 y 6 pt de espacio después de cada párrafo. Sin sangría de primera línea.
- Encabezado con el nombre del documento en chico y pie con número de página («Página X de Y»).
- Si el documento pasa de 6 páginas, agrega un índice al comienzo (campo TOC; avisa que se actualiza con clic derecho > Actualizar campo).

## Tipos de documento

- **Minuta o informe para jefaturas:** arriba, en un recuadro, lo que se pide decidir y para cuándo. Después el contexto en tres o cuatro párrafos cortos y las opciones con su efecto. Máximo dos páginas.
- **One-pager:** una sola página con título, bajada, tres bloques con subtítulo y un cierre con el contacto o el siguiente paso.
- **Informe largo:** portada, índice, resumen de media página, secciones numeradas y anexos.
- **Brief o pauta:** tabla de dos columnas con los campos (objetivo, público, mensaje, plazos, responsables por cargo) y espacio para completar.

## Elementos

- **Tablas:** encabezado con fondo de la paleta y texto en negrita, filas alternadas con el fondo suave, sin bordes verticales y celdas con 0,1 cm de margen interior. Marca la fila de encabezado para que se repita si la tabla cruza de página.
- **Recuadros destacados:** una tabla de una celda con fondo suave y borde izquierdo de color de acento.
- **Cifras destacadas:** párrafo propio con la cifra en grande y en color de acento, y su explicación debajo.
- **Imágenes:** ancho máximo del área de texto, con pie de foto y texto alternativo.
- **Listas:** viñetas para elementos sin orden y numeración para pasos.

## Mejorar un documento existente

1. Léelo completo y conviértelo a PDF e imágenes para ver cómo está.
2. Guarda el resultado como archivo nuevo (`nombre-rediseno.docx`): nunca sobrescribas el original.
3. Mantén el texto tal cual salvo lo que la persona pidió cambiar. Si ves errores, avísalos.

## Convertir a imágenes para revisar

`soffice --headless --convert-to pdf archivo.docx` y luego `pdftoppm -png -r 70 archivo.pdf pagina`. Si soffice no genera el PDF, agrega `-env:UserInstallation=file:///ruta/temporal/perfil-lo`.
