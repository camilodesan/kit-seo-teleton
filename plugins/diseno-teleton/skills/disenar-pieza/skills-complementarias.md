# Skills de diseño complementarias

Estas skills no vienen en este kit: son de Anthropic y se instalan desde su repositorio oficial ([github.com/anthropics/skills](https://github.com/anthropics/skills)). Las traemos así, y no copiadas, por dos razones: algunas tienen una licencia que no permite redistribuirlas, y así cada persona recibe las actualizaciones de Anthropic.

## Cómo instalarlas

En la terminal, uno después del otro:

```bash
claude plugin marketplace add anthropics/skills
claude plugin install document-skills@anthropic-agent-skills
claude plugin install example-skills@anthropic-agent-skills
```

Después reinicia Claude Code. Si una persona prefiere que Claude lo haga, puede pedirle: «Instala las skills de documentos y de ejemplo de Anthropic con estos tres comandos» y pegarlos.

## Qué trae cada paquete

**document-skills** (licencia propia de Anthropic: se pueden usar, no copiar ni redistribuir)

| Skill | Para qué |
|---|---|
| `pptx` | Crear, leer y editar presentaciones de PowerPoint, con revisión visual |
| `docx` | Crear y editar documentos de Word, incluidos cambios con control y comentarios |
| `pdf` | Leer, unir, separar, rellenar formularios y crear PDF |
| `xlsx` | Planillas de Excel con fórmulas, formato y gráficos |

**example-skills** (licencia Apache 2.0)

| Skill | Para qué |
|---|---|
| `canvas-design` | Afiches, portadas y piezas visuales en PNG o PDF con criterio de diseño |
| `theme-factory` | Diez temas de color y tipografía listos para aplicar a presentaciones, documentos o páginas |
| `frontend-design` | Páginas web y componentes con diseño cuidado |
| `web-artifacts-builder` | Páginas web interactivas más elaboradas |
| `algorithmic-art` | Arte generativo con código (fondos, texturas) |
| `doc-coauthoring` | Escribir un documento largo en conjunto, por etapas |
| `internal-comms` | Comunicaciones internas: boletines, actualizaciones de estado, preguntas frecuentes |

El paquete también trae otras skills que no son de diseño (por ejemplo, para crear skills o probar aplicaciones web). No molestan: solo se usan si se piden.

## Skills de diseño de otros autores (opcionales)

Dos skills de código abierto que suman criterio de diseño, sobre todo para páginas web, y que también ayudan con paletas, tipografías y láminas. Se instalan desde el repositorio de sus autores, con licencia MIT:

| Skill | Autor y repositorio | Para qué |
|---|---|---|
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Base de estilos, paletas, pares de fuentes y pautas de UX. Trae además skills de láminas, banners, marca y sistemas de diseño |
| `design-taste-frontend` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Páginas web y landings que no se ven como plantilla |

```bash
claude plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
claude plugin install ui-ux-pro-max@ui-ux-pro-max-skill
claude plugin marketplace add Leonxlnx/taste-skill
claude plugin install taste-skill@taste-skill
```

Son de terceros: el kit no las revisó en detalle ni controla sus cambios. Al instalarlas, aceptas el código que sus autores publiquen. Si una pieza es de Teletón, sus estilos y reglas mandan menos que [estilos.md](estilos.md) y las reglas de `disenar-pieza`.

## Cuidado con `brand-guidelines`

El paquete de ejemplo trae una skill llamada `brand-guidelines` con la marca de Anthropic (sus colores y fuentes). No la uses para piezas de Teletón ni de otras organizaciones: para eso están los estilos de [estilos.md](estilos.md) o la marca que traiga la persona.

## Cómo se combinan con `disenar-pieza`

- `disenar-pieza` decide la estructura, el estilo, las reglas de texto y la revisión final.
- `pptx`, `docx`, `pdf` y `xlsx` hacen la parte técnica de crear el archivo.
- `theme-factory` suma diez estilos más para piezas que no son de Teletón.
- `canvas-design` sirve cuando la pieza es más imagen que texto: afiche, portada, invitación.
