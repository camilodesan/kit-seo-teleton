# Paquete de datos (DATOS.md)

Antes de optimizar o redactar, junta todo en un solo archivo con secciones fijas: la versión de prensa, la demanda, lo que funcionó antes, cómo se ve hoy Google y los hechos verificados. Así la redacción (la tuya o la del workflow) trabaja solo con información comprobada, y la próxima sesión no repite la investigación.

## Regla de oro

**Lo que no está en la sección 6 (hechos verificados) no se afirma.** Si falta un dato, se omite o se marca «por confirmar» y se anota en «Lo más importante» de la ficha.

## Dónde se guarda

- En una carpeta de trabajo con fecha, fuera del repositorio del kit. Por ejemplo: `notas-seo/[AAAA-MM-DD]-[tema]/DATOS.md`.
- Trae datos internos (Search Console, GA4): no lo subas a un repositorio público ni lo compartas fuera del equipo. Si trabajas dentro de una copia del repositorio del kit, guarda la carpeta afuera.
- No anotes datos de pacientes o familias que no estén publicados y autorizados.
- Si prensa manda una versión nueva, reemplaza la sección 0, anota la hora de la nueva versión y vuelve a redactar (o a lanzar el workflow) sobre ella.

## Paquete mínimo o completo

| Caso | Secciones |
|---|---|
| Nota corta o con poco tiempo | 0, 1, 5, 6 y 7 |
| Nota de servicio de alta demanda (entradas, inscripciones) o de un evento anual | 0 a 7 |
| Workflow con varios agentes | 0 a 7 (las que no tengan datos dicen «sin datos» y por qué) |

## Plantilla

Copia este bloque en el DATOS.md y reemplaza lo que está entre corchetes. No borres secciones: si una no aplica, escribe «sin datos» o «no aplica» y la razón.

````markdown
# Paquete de datos: [TEMA DE LA NOTA]

Preparado el: [FECHA DE HOY] por [ROL, por ejemplo «periodista de prensa web»]
Estado de la nota: [no existe / borrador en WordPress / publicada]
Fecha prevista de publicación: [FECHA]
URL objetivo: https://www.teleton.cl/[slug]/ (¿está libre? [sí, da 404 / no, ya existe])

REGLA DE ORO: lo que no está en la sección 6 no se afirma. Si falta un dato, se omite o se marca «por confirmar».

## 0. Versión de prensa (tal cual)
Origen: [Google Doc / correo / borrador de WordPress], versión del [FECHA Y HORA].
Comentarios del documento: [pegar si los hay, con quién los hizo por rol]

[Pega aquí el texto completo, sin corregir nada.
Si no hay versión de prensa, escribe «No hay versión de prensa: redactar desde el tema» y describe el tema y el enfoque pedido.]

## 1. Objetivo y frase clave
- Qué debe lograr la nota: [informar / que la gente consiga entradas / se inscriba / sintonice]
- Público y cómo lee: [por ejemplo «familias, desde el celular, buscan fecha y cómo conseguir»]
- Frase clave (una sola): [frase clave]
- Variantes reales, con su fuente: «[variante]» (Search Console), «[variante]» (Otras preguntas de los usuarios), «[variante]» (Trends)
- Término editorial que se mantiene en el cuerpo, si es distinto del buscado: [término]
- URL que debe ganar esta búsqueda: [URL]
- Páginas del sitio sobre lo mismo y qué hacer con ellas: [URL] → [enlazar hacia la nueva / aviso al inicio / sin cambios]
- Lo que debe ir en las dos primeras frases: [qué, cuándo, a qué hora, dónde, gratis o precio, cómo]
- Momento de mayor demanda: [por ejemplo, el día que se abren las inscripciones]
- Largo objetivo del cuerpo: [de N a N palabras / parecido al de prensa]
- Notas relacionadas para enlazar: [URL] (año anterior), [URL] (programa), [URL] (página de la campaña)
- Borrador anterior en WordPress, si existe (solo como referencia): [pegar o resumir]

## 2. Demanda en Search Console (hasta 16 meses)
Periodo revisado: del [FECHA] al [FECHA].

### 2.1 Consultas que contienen «[término principal]»
| Consulta | Clics | Impresiones | CTR | Posición |
|---|---|---|---|---|
| [consulta] | | | | |

### 2.2 Misma intención, sin el término principal
Filtro usado: [expresión regular, por ejemplo variantes del nombre, «cuántas por persona», el nombre del recinto]
| Consulta | Clics | Impresiones | CTR | Posición |
|---|---|---|---|---|

### 2.3 Páginas que recibieron esas búsquedas
| Página | Clics | Impresiones | CTR | Posición |
|---|---|---|---|---|

### 2.4 Curva diaria del año anterior en la ventana del evento
| Fecha | Clics | Impresiones | Qué pasó ese día |
|---|---|---|---|

Sin acceso a Search Console: escribe «sin datos» y apóyate en la sección 5 y en Google Trends (Chile).

## 3. GA4 por página de destino
Informe Página de destino filtrado por [término], años [AÑO] a [AÑO].
| Página de destino | Año | Sesiones | Desde Google | Desde celular | Tiempo de interacción |
|---|---|---|---|---|---|

Lectura: [por ejemplo «casi todo llega desde Google y desde el celular, y se queda pocos segundos: la respuesta va arriba»]
Ojo: con el aviso de cookies, GA4 muestra un piso, no el total.

## 4. Qué funcionó el año anterior
- URL: [URL]
- Título SEO: [texto] · Meta: [texto] · H1: [texto] · Slug: [slug]
- Secciones y preguntas frecuentes: [lista]
- CTR y posición en el periodo clave: [datos]
- Qué falló: [por ejemplo «el día de mayor demanda los medios quedaron arriba», «sin nota del año, la gente llegó a la portada»]

## 5. Cómo se ve hoy la página de resultados en Chile
Búsqueda hecha el [FECHA] a las [HORA] con https://www.google.com/search?q=[CONSULTA]&gl=cl&hl=es-419&pws=0
- Primeros resultados (quién y en qué formato): 1. [...] 2. [...] 3. [...]
- Vista creada con IA: [no aparece / qué dice y si tiene errores]
- Otras preguntas de los usuarios: [...]
- Búsquedas relacionadas: [...]
- Lo que falta en los resultados y la nota puede dar: [...]
(Los resultados se personalizan: esto describe lo que se vio, no prueba posiciones.)

## 6. Hechos verificados
Solo esto se puede afirmar. Cada dato con su fuente.

### 6.1 [Fuente oficial 1] ([URL]), leída completa el [FECHA]
- [dato]
- [dato]

### 6.2 [Fuente oficial 2] ([URL o documento]), leída el [FECHA]
- [dato]

### 6.3 Datos de conocimiento general (solo si suman, con fuente)
- [dato] (fuente: [URL])

### 6.4 URLs comprobadas para enlazar
Abiertas una por una el [FECHA]: cargan y muestran lo que promete el texto del enlace.
- Interna: [URL] → texto sugerido: «[texto del enlace]»
- Externa: [URL] → texto sugerido: «[texto del enlace]»

### 6.5 Por confirmar
- [dato que falta] → lo confirma: [rol]

## 7. Reglas de redacción
[Pega el «Checklist para la sección 7 del paquete de datos» de reglas-de-redaccion.md.]
Reglas propias de esta nota:
- [por ejemplo «escribir [TICKETERA] como la escribe la marca y sumar una vez su variante de búsqueda»]
- [por ejemplo «no mencionar artistas: la lista no está confirmada»]
````

## Cómo llenar cada sección

### Sección 0

- Desde WordPress: con Claude en Chrome y la sesión del periodista, solo lectura (ver [checklist-wordpress-yoast.md](checklist-wordpress-yoast.md)). Si no se puede, que peguen el texto.
- Desde un Google Doc: con el conector de Drive si está disponible, o pegado. Copia también los comentarios.
- Pégala tal cual, con sus erratas: es la vara para medir cada cambio.

### Sección 1

- La frase clave sale de los datos (secciones 2 y 5), no del nombre interno del proyecto.
- Revisa que ninguna otra página del sitio use esa frase en su título. Si la hay, decide cuál gana y anótalo.
- Para eventos que vuelven cada año (URL con año o sin año, notas antiguas), sigue `evento-recurrente`.

### Secciones 2 y 3

- Search Console: Rendimiento, Resultados de búsqueda, periodo de 16 meses (lo máximo que guarda), filtro de consulta «contiene» el término. Después, la pestaña Páginas y la vista por fecha del año anterior. Para la misma intención con otras palabras, usa el filtro de consulta con expresión regular.
- GA4: informe Página de destino filtrado por el término, con fuente o medio y dispositivo.
- El paso a paso con más detalle está en `investigar-busquedas` y en `indexacion-y-medicion`. Sin acceso a esas cuentas, deja «sin datos» y sigue: la sección 5 se puede hacer siempre.

### Sección 4

- Abre la nota del año anterior y anota su título SEO, meta, H1, secciones y preguntas frecuentes. Su CTR y su posición salen de Search Console filtrando por esa página.
- Anota también lo que falló: es lo que la nota nueva tiene que resolver.

### Sección 5

- Busca con Claude en Chrome usando la URL de Google Chile sin personalizar de la plantilla. WebSearch no muestra resultados de Chile.
- Anota qué sale arriba, en qué formato y qué le falta. Copia lo que funciona y mejóralo con datos más completos y exactos, mapa, preguntas frecuentes y enlaces internos.
- Lo que dice la vista creada con IA no es fuente: puede estar equivocado.

### Sección 6

- Solo fuentes oficiales leídas completas: documento de producción, página oficial del evento, bases, comunicado. Anota la fecha de lectura.
- Escribe cada dato por separado, con su fuente, para que la verificación pueda compararlo palabra por palabra.
- Abre cada URL antes de anotarla en la 6.4. El sitio institucional bloquea a los lectores automáticos: compruébalas con Claude en Chrome o con el periodista.

### Sección 7

- Pega el checklist corto de [reglas-de-redaccion.md](reglas-de-redaccion.md) y agrega las reglas propias de la nota.

## Ejemplo FICTICIO de la sección 6

El evento, la ciudad y las URLs no existen.

```markdown
## 6. Hechos verificados

### 6.1 Bases oficiales de la Corrida Inclusiva Puerto Ejemplo 2027 (https://inscripciones.example.com/corrida-inclusiva), leídas completas el [FECHA]
- Fecha y hora: domingo 17 de enero de 2027, 10:00 (hora de Chile).
- Lugar de partida: costanera de Puerto Ejemplo.
- Participación gratuita, con inscripción previa en línea hasta el viernes 15 de enero de 2027.
- Recorridos: familiar de 3 km (10:00) y adaptado de 1 km, plano y accesible (10:30).
- Una persona puede inscribir a su grupo familiar.

### 6.4 URLs comprobadas para enlazar
- Externa: https://inscripciones.example.com/corrida-inclusiva → «formulario oficial de inscripción de la corrida»
- Externa: https://mapas.example.com/costanera-puerto-ejemplo → «ubicación de la partida en el mapa (se abre en otra pestaña)»
- Interna: https://www.teleton.cl/corrida-inclusiva-puerto-ejemplo-2026/ → «resultados de la edición 2026 de la corrida»

### 6.5 Por confirmar
- Hora de entrega de los números de corredor → lo confirma: producción del evento
```
