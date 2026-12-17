# PDF

Hay dos caminos. Elige según para qué es el PDF.

## Camino A: desde una presentación o un Word

Si la persona también va a querer editar la pieza, o si ya existe en PowerPoint o Word, diseña primero el .pptx o el .docx (ver sus guías) y conviértelo:

`soffice --headless --convert-to pdf archivo.docx`

Si soffice no genera el PDF, agrega `-env:UserInstallation=file:///ruta/temporal/perfil-lo`. Entrega los dos archivos: el editable y el PDF.

## Camino B: diseño directo en HTML

Para piezas que solo se van a leer o imprimir (one-pagers, informes con mucho diseño, fichas, invitaciones), arma una página HTML con CSS y conviértela a PDF con el navegador. Da más control sobre la tipografía y el diseño que Word.

1. Escribe el HTML en una carpeta temporal, con el CSS dentro del mismo archivo.
2. Define el tamaño de página con `@page { size: letter; margin: 0; }` (o `A4`) y controla los márgenes en el contenido.
3. Cada página es un bloque de tamaño fijo (`width: 8.5in; height: 11in; page-break-after: always; overflow: hidden;`).
4. Usa las fuentes del estilo. Con fuentes del sistema (Arial, Georgia) el resultado es igual en cualquier equipo, porque el PDF las incrusta.
5. Convierte con Chrome sin abrir ventanas:
   - Mac: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --print-to-pdf=salida.pdf archivo.html`
   - Windows: `chrome.exe --headless --no-pdf-header-footer --print-to-pdf=salida.pdf archivo.html`
6. Revisa el PDF como imágenes: `pdftoppm -png -r 70 salida.pdf pagina`.

Reglas del HTML para que el PDF salga bien:
- Colores de fondo: agrega `-webkit-print-color-adjust: exact; print-color-adjust: exact;` o no se imprimen.
- Nada que dependa de internet (fuentes o imágenes remotas): todo local.
- Tablas con `break-inside: avoid` en las filas para que no se corten entre páginas.

## PDF accesible y liviano

- Pon título al documento (`<title>` en HTML, Propiedades en Word): es lo que muestra el visor y lo que lee un lector de pantalla.
- Texto real, no imágenes de texto: así se puede buscar, copiar y leer en voz alta.
- Imágenes comprimidas: si el PDF pasa de 10 MB, reduce las fotos antes de convertir.

## Editar un PDF existente

Un PDF no se rediseña bien directamente. Extrae el texto (con `pdftotext` o la skill `pdf` si está instalada), arma la pieza de nuevo con el camino A o B y genera un PDF nuevo. Nunca sobrescribas el original.
