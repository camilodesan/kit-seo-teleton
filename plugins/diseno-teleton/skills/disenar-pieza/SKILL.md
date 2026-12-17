---
name: disenar-pieza
description: "Diseña presentaciones de PowerPoint (.pptx), documentos de Word (.docx) y PDF con buen diseño y en español de Chile, sobre cualquier tema, de Teletón o no, a partir de un texto, un borrador, notas o un archivo existente. Ofrece estilos propios (Teletón, institucional sobrio, editorial, minimalista), los temas de theme-factory si está instalada, o los colores y el logo que traiga la persona. Arma la estructura, escribe o ajusta los textos, genera el archivo y lo revisa visualmente antes de entregarlo. Úsala cuando pidan «hazme una presentación», «arma un PPT», «diseña este documento», «pásalo a PDF con buen diseño», «deja bonito este Word», «un informe con la estética de Teletón», «una presentación para mi clase», «una minuta», «un one-pager», «un brief», «un CV» o «mejora el diseño de esta presentación»."
---

# Diseñar una presentación, un documento Word o un PDF

Convierte el contenido que te dan en una pieza bien diseñada, lista para abrir y compartir: una presentación de PowerPoint, un documento de Word o un PDF. Sirve para cualquier tema: piezas de Teletón, de otro trabajo o personales. Elige con la persona un estilo, genera el archivo y revísalo como imagen antes de entregarlo.

Está pensada para periodistas y equipos de comunicaciones que no diseñan ni programan. Habla simple, no muestres código salvo que lo pidan y entrega siempre un archivo que se pueda abrir.

## Antes de empezar: qué preguntar

Pregunta solo lo que falte, todo en un mensaje y con opciones:

1. **Formato:** presentación (.pptx), documento Word (.docx) o PDF. Si dudan: para exponer, presentación. Para que otros editen, Word. Para enviar o imprimir sin que cambie, PDF.
2. **Estilo:** ofrece estas opciones, cada una en una línea:
   - los estilos de [estilos.md](estilos.md): Teletón, institucional sobrio, editorial o minimalista;
   - uno de los temas de la skill `theme-factory`, si está instalada (muéstrale su catálogo);
   - **marca propia:** los colores, las fuentes y el logo de otra organización o de la persona. Pídele los colores en código (por ejemplo `#1A5FB4`) o un archivo de su marca, y arma la paleta con la misma estructura de [estilos.md](estilos.md).
   Usa el estilo Teletón solo en piezas de Teletón. Si la pieza es de Teletón y no dicen nada, propón Teletón. Si no es de Teletón y no dicen nada, propón minimalista o editorial.
3. **Para quién y para qué:** quién la va a ver (jefaturas, prensa, público, un aliado) y qué tiene que pasar después (decidir algo, entender un tema, sumarse).
4. **Contenido:** el texto, el borrador o el archivo. Si solo hay una idea, propón una estructura y pide los datos que faltan.
5. **Extensión:** cuántas láminas o páginas, si hay límite.

Si te pasan un archivo existente para mejorar, primero léelo completo y respeta su contenido: cambias el diseño y el orden, no los datos.

## Reglas de contenido

- **No inventes datos.** Fechas, cifras, nombres, cargos y citas salen del material que te dieron. Si falta uno, deja un marcador visible como [CIFRA PENDIENTE] o [FECHA] y avísalo al entregar.
- **Nada de datos de pacientes ni beneficiarios** que no estén ya publicados y autorizados: nombres, diagnósticos ni fotos de niñas, niños, jóvenes o familias. Si los ves en el material, pregunta antes de usarlos. En piezas que no son de Teletón, el mismo cuidado con datos de salud o de menores de edad.
- **Ejemplos inventados, marcados.** Si la persona pide un ejemplo o una plantilla, usa datos ficticios genéricos y márcalos con la palabra FICTICIO.
- **Títulos sin punto final**, aunque la marca use punto en otras piezas.
- **Sin rayas ni guiones largos como puntuación.** Usa dos puntos, coma o punto seguido.
- **Español de Chile** salvo que pidan otro idioma, tuteo si la pieza habla al público, y lenguaje claro: frases cortas, una idea por lámina o por párrafo.
- **Títulos que dicen algo.** Mejor «La Gira llega a 6 ciudades en [MES]» que «Gira». En una presentación, el título de cada lámina es la conclusión de esa lámina.

## Cómo trabajar

1. **Estructura primero.** Antes de generar el archivo, muestra el esquema en pocas líneas (láminas o secciones, con su título) y pide un OK rápido. Si la persona dijo «hazlo directo», sigue sin preguntar.
2. **Genera el archivo** siguiendo la guía del formato:
   - Presentación: [presentaciones.md](presentaciones.md)
   - Word: [documentos-word.md](documentos-word.md)
   - PDF: [pdf.md](pdf.md)
   Si están instaladas las skills `pptx`, `docx`, `pdf` o `xlsx` de Anthropic (ver [skills-complementarias.md](skills-complementarias.md)), úsalas para la parte técnica. El estilo y las reglas de esta skill mandan sobre el diseño. Para un afiche, una portada o una pieza más artística, usa `canvas-design` si está instalada.
3. **Revisa como imagen.** Convierte el resultado a imágenes y míralo lámina por lámina o página por página con la lista de [revision-visual.md](revision-visual.md). Corrige y vuelve a mirar hasta que no haya problemas.
4. **Entrega.** Guarda el archivo en la carpeta donde está trabajando la persona, con un nombre claro (`AAAA-MM-DD-tema.pptx`), y dile dónde quedó. Resume en tres o cuatro líneas qué hiciste, qué marcadores quedaron pendientes y qué le conviene revisar a ella (datos, nombres, logos).

## Logos, fuentes e imágenes

- **El kit no trae logos ni fuentes de marca.** Si la pieza lleva logo, pídele a la persona el archivo oficial (PNG con fondo transparente o SVG) y úsalo tal cual: sin deformarlo, sin cambiarle los colores y con aire alrededor. Usa la versión blanca sobre rojo o noche, y la de color o negra sobre fondo claro.
- **Fuentes:** usa las de [estilos.md](estilos.md). Si la fuente de marca no está instalada en el computador, usa la alternativa indicada: nunca la descargues de sitios no oficiales.
- **Imágenes:** solo las que te den o las que la persona confirme que se pueden usar. No uses imágenes de internet sin saber su licencia. Si no hay imágenes, el diseño se sostiene con color, tipografía y espacio.

## Qué no hacer

- No llenes las láminas de texto: si no cabe, divide en dos o pasa el detalle a notas del orador.
- No uses más de dos fuentes ni más colores que los de la paleta del estilo.
- No pongas texto sobre fotos sin una capa de color que asegure el contraste.
- No envíes, publiques ni subas la pieza a ningún lado. Solo la guardas y avisas.
