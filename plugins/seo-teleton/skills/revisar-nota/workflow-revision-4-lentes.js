export const meta = {
  name: 'revision-4-lentes',
  description: 'Revisión SEO de solo lectura de una nota de teleton.cl: cuatro miradas independientes (on-page, intención, técnica y corrección) y un juez que verifica cada hallazgo contra el texto, junta los repetidos y prioriza',
  whenToUse: 'Cuando el periodista pide o acepta una revisión profunda con varios agentes de un borrador o de una nota publicada',
  phases: [
    { title: 'Revisar', detail: 'cuatro miradas independientes sobre el mismo texto' },
    { title: 'Consolidar', detail: 'el juez verifica contra el texto, junta los repetidos y prioriza' },
  ],
}

/*
 * REVISIÓN SEO CON CUATRO MIRADAS Y UN JUEZ (plantilla del kit SEO de Teletón)
 *
 * Qué hace
 *   Revisa un borrador o una nota publicada de teleton.cl SIN cambiar nada. Cuatro agentes leen
 *   el mismo texto, cada uno con una sola pregunta:
 *     1. on-page y palabras clave
 *     2. intención de búsqueda y contenido faltante
 *     3. técnica y estructura
 *     4. corrección y exactitud
 *   Después un juez verifica cada hallazgo contra el texto, descarta lo genérico o sin evidencia,
 *   junta los repetidos y deja como máximo 15, ordenados por impacto y esfuerzo, más lo que está
 *   bien y propuestas de título SEO, meta descripción, H1, subtítulos y preguntas frecuentes.
 *
 *   Antes de llamar a los agentes, el script calcula sin IA lo que los modelos suelen errar:
 *   largo del título SEO y de la meta, palabras, dónde aparece cada frase clave, el día de la
 *   semana real de cada fecha escrita con día ("martes 13 de octubre") y si cada cita que traen
 *   los agentes existe de verdad en el texto.
 *
 * Cuándo usarlo
 *   Solo si el periodista pide o acepta una "revisión profunda con varios agentes".
 *   Sin Workflow se hace lo mismo paso a paso: ver SKILL.md de esta misma carpeta.
 *
 * Cómo invocarlo (desde Claude Code)
 *   Workflow({ scriptPath: "<carpeta de la skill>/workflow-revision-4-lentes.js", args: { ... } })
 *   Pasa args como objeto, no como texto con JSON adentro.
 *
 * args (ejemplo con marcadores; como-leer-un-borrador.md explica cómo obtener cada dato)
 *   {
 *     contenido: "Texto completo de la nota tal como se ve en la vista previa o publicada",
 *     metadatos: {                  // también acepta el bloque de texto "METADATOS DE LA NOTA"
 *       estado: "borrador",         // o "publicada"
 *       url_o_slug: "/[slug-de-la-nota]/",
 *       h1: "[Titular de la nota]",
 *       titulo_seo: "[Evento] [AÑO]: fechas, ciudades y artistas",
 *       meta_descripcion: "[Texto de la meta descripción]",
 *       frase_clave_yoast: "",
 *       bajada: "[Bajada]",
 *       extracto: "",
 *       categoria: "[Categoría]",
 *       etiquetas: [],
 *       encabezados: ["H2: [subtítulo]", "H3: [subtítulo]"],
 *       negritas_como_subtitulo: ["[Párrafo en negrita que hace de subtítulo]"],
 *       imagenes: [{ archivo: "[foto].webp", alt: "", destacada: "sí", carga: "lazy" }],
 *       enlaces: [{ texto: "aquí", destino: "teleton.cl/[slug]/", tipo: "interno", nueva_pestana: "no" }],
 *       datos_estructurados: ["Article", "WebPage", "BreadcrumbList", "Organization"],
 *       robots: "index, follow",
 *       canonical: "(provisorio en la vista previa)",
 *       og_imagen: "[foto].webp",
 *       bloques_automaticos: ["Relacionados al final de la nota"]
 *     },
 *     frases_clave: ["[evento] [año]", "[evento]"],
 *     contexto_evento: "Confirmado por prensa: [FECHA], [CIUDAD], [RECINTO]. Por confirmar: [HORA].",
 *     notas_anteriores: ["[URL de la nota del año anterior]: título SEO '[...]', no enlaza a la nueva"],
 *     busquedas_observadas: ["[evento] [año]", "[evento] [ciudad]", "cómo ver [evento] en vivo"],
 *     fecha_hoy: "[AAAA-MM-DD]",
 *     anio_evento: "[AÑO]",        // opcional: año de las fechas que el texto escribe sin año (sin él, se deduce del título, de la fecha de publicación o de hoy)
 *     max_hallazgos: 15             // opcional (entre 5 y 25)
 *   }
 *
 * Qué devuelve
 *   { resultado, avisos, calculos, miradas, miradas_fallidas }
 *   resultado es el informe del juez. Antes de entregarlo, Claude corrige los avisos (título o
 *   meta fuera de rango, citas que no aparecen en el texto) y lo presenta con el formato de
 *   "Qué entregar" del SKILL.md.
 *
 * Privacidad: no pongas en args datos de pacientes o familias que la nota no publica, ni
 * direcciones con parámetros, usuarios, contraseñas o IDs internos.
 */

// ===== Datos fijos (van arriba: las funciones del final los usan) =====

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
const DIAS_CORTOS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

const ETIQUETAS = {
  estado: 'Estado',
  url_o_slug: 'URL o slug',
  url: 'URL o slug',
  slug: 'URL o slug',
  fecha_publicacion: 'Fecha de publicación',
  fecha_actualizacion: 'Última actualización',
  h1: 'Titular (H1)',
  titular: 'Titular (H1)',
  titulo_seo: 'Título SEO (Yoast)',
  titulo_seo_yoast: 'Título SEO (campo de Yoast)',
  meta_descripcion: 'Meta descripción (Yoast)',
  meta_descripcion_yoast: 'Meta descripción (campo de Yoast)',
  frase_clave_yoast: 'Frase clave de Yoast',
  bajada: 'Bajada',
  extracto: 'Extracto',
  categoria: 'Categoría',
  etiquetas: 'Etiquetas',
  encabezados: 'Encabezados en orden',
  negritas_como_subtitulo: 'Párrafos en negrita que parecen subtítulos',
  imagenes: 'Imágenes',
  enlaces: 'Enlaces',
  datos_estructurados: 'Datos estructurados',
  robots: 'Robots',
  canonical: 'Canonical',
  og_imagen: 'Imagen para redes (og:image)',
  palabras: 'Palabras (aprox.)',
  bloques_automaticos: 'Bloques automáticos de la plantilla',
}

// ===== Entrada =====

let A = args
if (typeof A === 'string') {
  try {
    A = JSON.parse(A)
  } catch (e) {
    A = { contenido: A }
  }
}
if (!A || typeof A !== 'object') {
  throw new Error('Faltan los args. Revisa el ejemplo del comentario al inicio de este archivo.')
}

const contenido = comoTexto(A.contenido)
if (contenido.length < 20) {
  throw new Error('args.contenido está vacío o casi vacío: pasa el texto completo de la nota tal como se ve en la vista previa o publicada.')
}
if (contenido.length < 200) log('La nota tiene muy poco texto: si es el texto completo, trátala como nota casi vacía')

const MAX = acotar(parseInt(A.max_hallazgos, 10) || 15, 5, 25)
const M = A.metadatos && typeof A.metadatos === 'object' && !Array.isArray(A.metadatos) ? A.metadatos : null
const metadatosTexto = formatearMetadatos(A.metadatos)

const tituloSeo = campo(['titulo_seo', 'title', 'titulo_yoast', 'titulo_de_la_pestana', 'titulo_seo_yoast'], /t[ií]tulo seo[^:\n]*:[ \t]*(.*)/i)
const metaDesc = campo(['meta_descripcion', 'meta', 'description', 'meta_descripcion_yoast'], /meta descripci[oó]n[^:\n]*:[ \t]*(.*)/i)
const h1 = campo(['h1', 'titular'], /\(H1\)[^:\n]*:[ \t]*(.*)/i)
const slug = campo(['url_o_slug', 'slug', 'url'], /(?:url o slug|slug)[^:\n]*:[ \t]*(.*)/i)
const estado = campo(['estado'], /^[-\s]*estado[^:\n]*:[ \t]*(.*)/im) || 'no informado (puede ser borrador o publicada)'

const frases = comoLista(A.frases_clave)
const hoy = leerFecha(A.fecha_hoy)
const hoyAnio = hoy ? hoy.anio : null

// Año de las fechas que el texto escribe sin año: el de anio_evento. Si no llegó, el año que aparece en el título SEO
// o en el H1 cuando es el de publicación, el de actualización, el de hoy o el siguiente. Si no, el de publicación y al final el de hoy.
const anioPublicacion = anioEn(campo(['fecha_publicacion'], /fecha de publicaci[oó]n[^:\n]*:[ \t]*(.*)/i))
const anioActualizacion = anioEn(campo(['fecha_actualizacion'], /[uú]ltima actualizaci[oó]n[^:\n]*:[ \t]*(.*)/i))
const aniosDelTitulo = (`${tituloSeo || ''} ${h1 || ''}`.match(/\d{4}/g) || []).map(Number)
const anioDelTitulo = [anioPublicacion, anioActualizacion, hoyAnio, hoyAnio && hoyAnio + 1].find(a => a && aniosDelTitulo.includes(a)) || null
const anioBase = anioValido(A.anio_evento) || anioDelTitulo || anioPublicacion || hoyAnio
const aniosPista = [anioPublicacion, anioActualizacion, hoyAnio].filter(a => a && a !== anioBase)

// ===== Cálculos sin IA =====

const palabras = contenido.split(/\s+/).filter(Boolean).length
const revisionFechas = revisarFechas(contenido + '\n' + metadatosTexto, anioBase, aniosPista)
const fechasNoCalzan = revisionFechas.filter(f => f.estado !== 'calza')
const meses = mesesMencionados(contenido + '\n' + metadatosTexto, anioBase, hoy)

const calculos = {
  palabras,
  largo_titulo_seo: tituloSeo === null ? null : largo(tituloSeo),
  largo_meta_descripcion: metaDesc === null ? null : largo(metaDesc),
  frases_clave: frases.map(f => ({
    frase: f,
    veces_en_texto: contar(contenido, f),
    en_titulo_seo: tituloSeo === null ? null : contar(tituloSeo, f) > 0,
    en_meta: metaDesc === null ? null : contar(metaDesc, f) > 0,
    en_h1: h1 === null ? null : contar(h1, f) > 0,
    en_slug: slug === null ? null : formaDeSlug(slug).includes(formaDeSlug(f)),
    en_primeros_400_caracteres: contar(contenido.slice(0, 400), f) > 0,
  })),
  fechas: revisionFechas,
  calendario: meses.lista.map(([anio, mes]) => calendario(anio, mes)),
  hoy: hoy ? `${DIAS[diaDeLaSemana(hoy.anio, hoy.mes, hoy.dia)]} ${hoy.dia} de ${MESES[hoy.mes - 1]} de ${hoy.anio}` : null,
}

log(`Nota de ${palabras} palabras, ${frases.length} frases clave, ${revisionFechas.length} fechas con día de la semana revisadas`)
if (!frases.length) log('No llegaron frases clave: las miradas las deducirán del tema y lo dirán como supuesto')
if (!hoy) log('No llegó fecha_hoy (AAAA-MM-DD): no se puede ubicar la nota en el tiempo ni asumir el año de las fechas')
if (fechasNoCalzan.length) log(`Ojo: ${fechasNoCalzan.length} fechas con un día de la semana que no calza o que no se pudo verificar`)
if (meses.omitidos) log(`El calendario de referencia muestra 6 meses: quedaron fuera ${meses.omitidos}`)

const calculosTexto = formatearCalculos(calculos)

// ===== Contexto común =====

const base = `Eres parte de una revisión SEO de SOLO LECTURA de una nota del sitio teleton.cl (WordPress con editor clásico, cuerpo armado con bloques ACF de contenido flexible y Yoast SEO gratis). Teletón Chile es una institución sin fines de lucro que rehabilita a niñas, niños y jóvenes con discapacidad.

ESTADO DE LA NOTA: ${estado}
HOY: ${calculos.hoy || 'no informado'}
FRASES CLAVE OBJETIVO: ${frases.length ? frases.map(f => '"' + f + '"').join(', ') : 'no informadas: dedúcelas del titular y del tema, y dilo como supuesto'}

CONTEXTO DEL EVENTO O TEMA (datos confirmados por prensa o por la fuente oficial: lo que no esté aquí ni en la nota NO está confirmado):
${comoTexto(A.contexto_evento) || '(no se entregó: toda fecha, lugar, horario o nombre que no esté en la nota se considera no confirmado)'}

NOTAS ANTERIORES DEL MISMO TEMA EN EL SITIO:
${comoTexto(A.notas_anteriores) || '(no se entregaron: si el tema se repite cada año, anótalo en preguntas_abiertas)'}

BÚSQUEDAS OBSERVADAS (Search Console, Google Trends Chile, buscador interno, Google en Chile):
${comoTexto(A.busquedas_observadas) || '(no se entregaron: deduce la intención del tema y dilo como supuesto)'}

METADATOS DE LA NOTA (leídos del editor, de la vista previa o de la página publicada):
${metadatosTexto}

DATOS CALCULADOS POR EL SCRIPT (son exactos: úsalos en vez de contar o calcular tú):
${calculosTexto}

TEXTO COMPLETO DE LA NOTA (tal como se ve en la vista previa o publicada):
<<<INICIO DEL TEXTO>>>
${contenido}
<<<FIN DEL TEXTO>>>

REGLAS PARA TODOS
- Trabaja solo con lo que está arriba. No abras el navegador ni WordPress, no edites ni publiques nada y no busques en internet. Si te falta un dato, anótalo en preguntas_abiertas.
- Cada hallazgo cita el texto o el metadato EXACTO, copiado tal cual, sin recortar con puntos suspensivos y sin agregar comillas. Si el problema es algo que falta, deja la cita vacía y explica en evidencia qué falta y dónde lo buscaste.
- Nada genérico ("mejora el SEO", "agrega más contenido", "usa palabras clave"): cada hallazgo se aplica a esta nota y trae la corrección lista para pegar.
- No inventes datos (fechas, horarios, lugares, participantes, precios, cifras, nombres): si la corrección necesita un dato que no está confirmado, escribe "por confirmar con prensa".
- No reportes como problema lo que es normal en un borrador: la dirección provisoria de la vista previa o un canonical con número de entrada. Tampoco los avisos de Yoast de "0 palabras" o "sin enlaces": Yoast no lee los bloques ACF.
- Lo que depende de la plantilla del sitio (carga de imágenes, datos estructurados que no son de Yoast, migas de pan, redirecciones) va con quien = "equipo web".
- Escribe en español de Chile, con tuteo y lenguaje simple. Títulos y subtítulos sin punto final. Sin rayas ni guiones largos o medios como puntuación. Evita el punto y coma. "Teletón" con tilde (en URL y slug va sin tilde). Lenguaje institucional: "niñas, niños y jóvenes", "personas con discapacidad", "personas usuarias".
- No agregues datos de pacientes o familias que la nota no publica (tampoco en textos alternativos).
- Impacto alto: afecta que la nota aparezca o reciba clics en su búsqueda principal, o publica un dato falso. Impacto medio: mejora visible pero no decisiva. Impacto bajo: detalle. Esfuerzo bajo: cambiar un campo o una frase. Esfuerzo medio: agregar o reordenar secciones, enlaces o textos alternativos. Esfuerzo alto: requiere al equipo web o decidir la estrategia de URL.
- Máximo 12 hallazgos por mirada: los más importantes.`

// ===== Las cuatro miradas =====

const MIRADAS = [
  {
    clave: 'on-page',
    prompt: `TU MIRADA: on-page y palabras clave. Revisa:
- Título SEO: frase clave principal al comienzo. Unos 60 caracteres o menos para que no se corte (usa el largo calculado). Distinto del de otras páginas del sitio, sobre todo de la nota anterior del mismo tema. Sin punto final. Sin palabras que caducan ("hoy", "mañana", "este sábado", "últimas entradas"). Con el año si el tema se repite cada año.
- Meta descripción: de 120 a 156 caracteres (el rango que pide Yoast), con la frase clave y lo que decide el clic al comienzo (qué, cuándo, dónde, cómo). Sin faltas de ortografía ni datos que caducan. Google puede armar el fragmento con el texto de la página, así que el primer párrafo también importa.
- H1: un solo H1 (el titular), con el tema principal. Puede ser más largo y periodístico que el título SEO.
- Frase clave de Yoast: vacía o distinta de la búsqueda principal.
- Ubicación de la frase clave (usa la tabla calculada): título SEO, slug, meta, bajada o primer párrafo y al menos un subtítulo H2. Señala el relleno de palabras clave si se nota forzado.
- Variantes que la gente usa según las búsquedas observadas (con año, con ciudad, en forma de pregunta) y dónde caben de forma natural. La forma sin tilde no se escribe en el título SEO ni en la meta: el texto mantiene "Teletón" y el slug ya va sin tilde. Si la institución usa otro término, se mantiene en el cuerpo y la variante buscada va en título SEO, meta o una pregunta frecuente, nunca si es peyorativa.
- Slug: corto, con la frase clave, sin tildes ni palabras vacías. En una nota publicada no propongas cambiar el slug sin redirección permanente (quien = "equipo web").
- Etiquetas, categoría y extracto (en algunas plantillas el extracto aparece como bajada sobre la foto).
Propón textos concretos listos para pegar y cita el original exacto.`,
  },
  {
    clave: 'intencion',
    prompt: `TU MIRADA: intención de búsqueda y contenido faltante. Revisa:
- Qué quiere resolver quien busca cada frase clave y cada búsqueda observada (cuándo, dónde, a qué hora, cómo llegar, si es gratis, cómo conseguir entradas, cómo ver en vivo, quiénes participan, cómo ayudar o donar) y cuáles de esas preguntas la nota no responde.
- Si lo esencial (fecha absoluta, lugar, qué es, dónde comprar o ver) está en las dos primeras frases.
- Preguntas que conviene responder con un subtítulo H2 real escrito como pregunta, con la respuesta en la primera frase del párrafo siguiente. Si hay varias ciudades, fechas o paradas, un subtítulo por cada una.
- Si conviene un bloque de preguntas frecuentes o un índice con anclas porque la nota es larga.
- Si la nota seguirá siendo útil durante y después del evento (fecha de actualización visible, qué habrá que cambiar después) y si los días relativos ("mañana", "este sábado") van con la fecha completa.
- Si la nota aporta contenido propio suficiente o es casi vacía (dos líneas y un video).
Propón el contenido faltante con redacción concreta, usando solo datos confirmados del texto o del contexto. Lo que no esté confirmado va como "por confirmar con prensa".`,
  },
  {
    clave: 'tecnica',
    prompt: `TU MIRADA: técnica y estructura. Revisa:
- Jerarquía de encabezados: un solo H1, secciones como H2 o H3 reales y no como párrafos en negrita, sin saltos de nivel. Los bloques automáticos de la plantilla (relacionados, menú, pie) no cuentan como estructura de la nota.
- Enlaces internos: cuántos apuntan a otras páginas de teleton.cl o a otros sitios de la institución, y si faltan enlaces hacia notas relacionadas y entre notas del mismo tema de años distintos. Textos de enlace que digan adónde llevan (nunca "aquí", "este enlace" o "clic aquí"). Internos en la misma pestaña. Externos en pestaña nueva con rel="noopener", sin "noreferrer" y sin "nofollow" cuando el destino es un sitio propio o de un aliado. Si el enlace es parte de un acuerdo comercial (por ejemplo, a una marca auspiciadora), rel="sponsored" es lo que pide Google: no propongas quitarlo. Revisa también los enlaces con parámetros o acortadores.
- Si la nota es nueva: propón que la enlacen dos o tres notas antiguas del sitio que ya reciben visitas y la página principal del tema, para que Google la descubra antes (es un cambio en otras notas: quien = "periodista", con el visto bueno de quien las edita).
- Imágenes: texto alternativo en cada imagen informativa que describa lo que se ve y su contexto (no el nombre del archivo ni una lista de palabras clave, sin datos personales no publicados). Imagen destacada grande y horizontal. La imagen principal no debería cargar en modo diferido (lazy) porque retrasa la carga que mide Google (lo corrige el equipo web).
- Datos estructurados: tipo de artículo en Yoast (NewsArticle para noticias). Si la nota trata de un evento con fecha y lugar y no hay tipo Event (nombre, fecha de inicio, lugar con dirección y, si es gratis, precio 0), es un hallazgo para el equipo web. No prometas resultados enriquecidos de preguntas frecuentes: Google dejó de mostrarlos. Las preguntas respondidas en el texto, con subtítulos H2, igual sirven a las personas y a las respuestas de IA.
- Robots y canonical: en una nota publicada, index, follow y canonical hacia su propia URL limpia, nunca hacia una URL que no existe. En un borrador revisa solo que no esté marcado para ocultarse de los buscadores.
- Estrategia de URL si el tema se repite cada año: si la nota anterior compite por la misma búsqueda (mismo título SEO o misma frase clave), si las notas anteriores tienen arriba un aviso que enlace a la vigente, y si conviene una página sin año que se actualiza o una nota por año. Di qué URL debería ganar cada búsqueda.
- Fechas de publicación y de actualización coherentes con el contenido, e imagen para redes (og:image) presente.
Prioriza por impacto y esfuerzo y marca quién lo resuelve (periodista o equipo web).`,
  },
  {
    clave: 'correccion',
    prompt: `TU MIRADA: corrección y exactitud del texto, línea por línea, con ojo SEO. Revisa:
- Fechas: usa la revisión de días de la semana y el calendario calculados por el script, no calcules de memoria. Toda fecha cuyo día de la semana no calza es impacto alto (si el script dice "año asumido", confirma con el contexto de qué año habla el texto). El año debe ser el mismo en título SEO, meta, H1, texto y datos estructurados. Días relativos sin fecha completa.
- Horarios: formato parejo y "hora de Chile" cuando la nota puede leerse desde otro país o citarse en respuestas de IA.
- Ortografía y tipografía: tildes (también en la meta y el título SEO), mayúsculas (días de la semana y meses van con minúscula salvo al inicio de frase), espacios dobles, paréntesis o comillas sin cerrar, títulos y subtítulos con punto final.
- Inconsistencias entre el resumen y el detalle (un nombre, ciudad, fecha o lugar que aparece en una parte y no en la otra, o con otro dato) y nombres escritos de dos formas.
- Datos "por confirmar", marcadores olvidados (XX, [ ], TBD, "completar") o datos que contradicen el contexto confirmado: lístalos para que prensa los confirme. No los completes tú.
- Afirmaciones de salud o rehabilitación que van más allá de la fuente.
- Tono: la Teletón es una causa solidaria, no un espectáculo. Evita el lenguaje de cartelera en títulos, sin quitar las palabras que la gente busca (entradas, en vivo, programa, cómputo).
- Lenguaje institucional: "personas con discapacidad", "niñas, niños y jóvenes".
Lista cada error con la cita exacta y la corrección.`,
  },
]

// ===== Esquemas =====

const HALLAZGO_PROPS = {
  area: { type: 'string', description: 'Dónde está: título SEO, meta descripción, H1, subtítulos, cuerpo, enlaces, imágenes, datos estructurados, URL, fechas, ortografía, etc.' },
  problema: { type: 'string', description: 'Qué está mal, en una o dos frases simples' },
  cita: { type: 'string', description: 'Texto exacto copiado del contenido o de los metadatos, sin recortar. Vacío solo si el problema es algo que falta.' },
  evidencia: { type: 'string', description: 'Si la cita está vacía: qué falta y dónde lo buscaste. Si no, contexto breve.' },
  correccion: { type: 'string', description: 'Texto listo para pegar o instrucción concreta, sin inventar datos' },
  por_que: { type: 'string', description: 'Una frase simple: por qué importa para Google, las IA o el lector' },
  impacto: { type: 'string', enum: ['alto', 'medio', 'bajo'] },
  esfuerzo: { type: 'string', enum: ['bajo', 'medio', 'alto'] },
  quien: { type: 'string', enum: ['periodista', 'equipo web'] },
}
const HALLAZGO_REQ = ['area', 'problema', 'cita', 'evidencia', 'correccion', 'por_que', 'impacto', 'esfuerzo', 'quien']

const MIRADA_SCHEMA = {
  type: 'object',
  properties: {
    mirada: { type: 'string' },
    hallazgos: { type: 'array', items: { type: 'object', properties: HALLAZGO_PROPS, required: HALLAZGO_REQ } },
    lo_que_esta_bien: { type: 'array', items: { type: 'string' } },
    preguntas_abiertas: { type: 'array', items: { type: 'string' }, description: 'Datos que hay que confirmar con prensa o con la fuente oficial' },
  },
  required: ['mirada', 'hallazgos', 'lo_que_esta_bien', 'preguntas_abiertas'],
}

const JUEZ_SCHEMA = {
  type: 'object',
  properties: {
    resumen: { type: 'string', description: 'Dos o tres frases: estado general de la nota y lo más urgente' },
    hallazgos: {
      type: 'array',
      maxItems: MAX,
      items: {
        type: 'object',
        properties: {
          orden: { type: 'number' },
          ...HALLAZGO_PROPS,
          miradas: { type: 'array', items: { type: 'string' }, description: 'Qué miradas lo detectaron' },
          verificado_en_texto: { type: 'boolean' },
        },
        required: ['orden', ...HALLAZGO_REQ, 'miradas', 'verificado_en_texto'],
      },
    },
    rechazados: {
      type: 'array',
      items: { type: 'object', properties: { problema: { type: 'string' }, motivo: { type: 'string' } }, required: ['problema', 'motivo'] },
    },
    fuera_del_maximo: { type: 'number', description: 'Cuántos hallazgos válidos quedaron fuera por el máximo' },
    lo_que_esta_bien: { type: 'array', items: { type: 'string' } },
    propuesta: {
      type: 'object',
      properties: {
        titulo_seo: { type: 'string' },
        meta_descripcion: { type: 'string' },
        h1: { type: 'string' },
        encabezados: {
          type: 'array',
          items: { type: 'object', properties: { nivel: { type: 'string', enum: ['H2', 'H3'] }, texto: { type: 'string' } }, required: ['nivel', 'texto'] },
        },
        preguntas_frecuentes: {
          type: 'array',
          minItems: 5,
          maxItems: 7,
          items: { type: 'object', properties: { pregunta: { type: 'string' }, respuesta: { type: 'string' } }, required: ['pregunta', 'respuesta'] },
        },
      },
      required: ['titulo_seo', 'meta_descripcion', 'h1', 'encabezados', 'preguntas_frecuentes'],
    },
    preguntas_abiertas: { type: 'array', items: { type: 'string' } },
  },
  required: ['resumen', 'hallazgos', 'rechazados', 'fuera_del_maximo', 'lo_que_esta_bien', 'propuesta', 'preguntas_abiertas'],
}

// ===== Fase 1: revisar (las cuatro en paralelo; el juez necesita todas) =====

phase('Revisar')
const respuestas = await parallel(MIRADAS.map(m => () =>
  agent(`${base}\n\n${m.prompt}\n\nEn el campo mirada escribe "${m.clave}".`, { label: 'mirada:' + m.clave, phase: 'Revisar', schema: MIRADA_SCHEMA })
))

const miradas = []
respuestas.forEach((r, i) => {
  if (!r) return
  miradas.push({
    mirada: MIRADAS[i].clave,
    lo_que_esta_bien: r.lo_que_esta_bien || [],
    preguntas_abiertas: r.preguntas_abiertas || [],
    hallazgos: (r.hallazgos || []).map((h, j) => ({ id: `${MIRADAS[i].clave}-${j + 1}`, ...h, cita_encontrada: citaEncontrada(h.cita) })),
  })
})
const brutos = miradas.reduce((n, m) => n + m.hallazgos.length, 0)
const sinCita = miradas.reduce((n, m) => n + m.hallazgos.filter(h => h.cita_encontrada === false).length, 0)
log(`${miradas.length}/${MIRADAS.length} miradas completas, ${brutos} hallazgos en bruto (${sinCita} con una cita que no aparece en el texto)`)

const avisos = []
if (miradas.length < MIRADAS.length) {
  const faltan = MIRADAS.filter(m => !miradas.some(x => x.mirada === m.clave)).map(m => m.clave)
  avisos.push(`No terminaron estas miradas: ${faltan.join(', ')}. Revisa tú esos puntos con la lista del SKILL.md antes de entregar.`)
}
if (!miradas.length) {
  return { resultado: null, avisos: avisos.concat('Ninguna mirada terminó: haz la revisión paso a paso con el SKILL.md.'), calculos, miradas, miradas_fallidas: MIRADAS.length }
}

// ===== Fase 2: consolidar =====

phase('Consolidar')
const juez = await agent(`${base}

ERES EL JUEZ de esta revisión. Recibes los hallazgos de ${miradas.length} revisores independientes. Cada hallazgo trae cita_encontrada, calculado por el script: true = la cita aparece tal cual en el texto o en los metadatos, false = no aparece, null = el hallazgo es sobre algo que falta.

Tareas:
1. Verifica cada hallazgo contra el texto y los metadatos de arriba. Si cita_encontrada es false y no encuentras el texto real, recházalo. Si es sobre algo que falta, comprueba que de verdad falta. Rechaza también lo genérico, lo que no se puede aplicar a esta nota, lo que es normal en un borrador y lo que inventa datos. Explica cada rechazo en una frase.
2. Junta los repetidos: el mismo problema visto por dos miradas es un solo hallazgo. Anota en miradas cuáles lo vieron.
3. Prioriza: primero impacto alto con esfuerzo bajo, luego impacto alto con más esfuerzo, luego impacto medio y al final bajo. Un dato falso o un día de la semana que no calza siempre va arriba.
4. Deja como máximo ${MAX} hallazgos, numerados en orden (orden = 1, 2, 3...). En fuera_del_maximo indica cuántos hallazgos válidos quedaron fuera.
5. Cada hallazgo final lleva la cita exacta (vacía si es algo que falta), la corrección lista para pegar y por qué importa en una frase simple, sin jerga. Pon verificado_en_texto = true solo si comprobaste la cita o la ausencia.
6. lo_que_esta_bien: de 3 a 6 fortalezas concretas y comprobadas en el texto, sin elogios genéricos.
7. propuesta: título SEO de 60 caracteres o menos con la frase clave al comienzo, meta descripción de 120 a 156 caracteres, H1, subtítulos H2 y H3 en orden para la nota completa, y de 5 a 7 preguntas frecuentes como las escribiría la gente, con respuestas breves que usen solo datos confirmados (si falta el dato, la respuesta es "Por confirmar"). Cuenta los caracteres antes de responder.
8. preguntas_abiertas: los datos que prensa debe confirmar antes de publicar o corregir, sin repetir.

HALLAZGOS DE LOS REVISORES:
${JSON.stringify(miradas, null, 1)}`, { label: 'juez', phase: 'Consolidar', schema: JUEZ_SCHEMA })

if (!juez) {
  avisos.push('El juez no terminó: consolida tú los hallazgos de miradas siguiendo el paso 3 del SKILL.md.')
  return { resultado: null, avisos, calculos, miradas, miradas_fallidas: MIRADAS.length - miradas.length }
}

// ===== Revisión final sin IA =====

juez.hallazgos = (juez.hallazgos || []).slice(0, MAX).map(h => ({ ...h, cita_encontrada: citaEncontrada(h.cita) }))
juez.hallazgos.forEach(h => {
  if (h.cita_encontrada === false) avisos.push(`Hallazgo ${h.orden}: la cita no aparece tal cual en el texto. Búscala en la nota y, si no existe, saca ese hallazgo.`)
})
const p = juez.propuesta || {}
const largoTitulo = largo(p.titulo_seo || '')
const largoMeta = largo(p.meta_descripcion || '')
if (largoTitulo > 60) avisos.push(`El título SEO propuesto tiene ${largoTitulo} caracteres: acórtalo a 60 o menos.`)
if (largoMeta < 120 || largoMeta > 156) avisos.push(`La meta descripción propuesta tiene ${largoMeta} caracteres: ajústala a un largo de 120 a 156.`)
if (/\.\s*$/.test(p.titulo_seo || '') || /\.\s*$/.test(p.h1 || '')) avisos.push('El título SEO o el H1 propuesto termina en punto: los títulos van sin punto final.')
const informeSinCitas = { ...juez, hallazgos: juez.hallazgos.map(({ cita, ...resto }) => resto), rechazados: [] }
if (/[\u2013\u2014]/.test(JSON.stringify(informeSinCitas))) avisos.push('El informe trae rayas o guiones largos o medios fuera de las citas: cámbialos por dos puntos, coma o punto. Las citas van tal cual.')
calculos.propuesta = { largo_titulo_seo: largoTitulo, largo_meta_descripcion: largoMeta }

log(`El juez dejó ${juez.hallazgos.length} hallazgos, rechazó ${(juez.rechazados || []).length} y dejó fuera ${juez.fuera_del_maximo || 0} por el máximo de ${MAX}`)
if (avisos.length) log(`${avisos.length} avisos para corregir antes de entregar`)

return { resultado: juez, avisos, calculos, miradas, miradas_fallidas: MIRADAS.length - miradas.length }

// ===== Funciones de apoyo (sin IA, reproducibles) =====

function comoTexto(v) {
  if (v === undefined || v === null) return ''
  if (typeof v === 'string') return v.trim()
  if (Array.isArray(v)) return v.map(x => '- ' + (typeof x === 'string' ? x : unaLinea(x))).join('\n')
  if (typeof v === 'object') return Object.entries(v).map(([k, x]) => `- ${k}:${conEspacio(valorComoTexto(x))}`).join('\n')
  return String(v)
}

function comoLista(v) {
  if (!v) return []
  if (Array.isArray(v)) return v.map(x => String(x).trim()).filter(Boolean)
  return String(v).split(/[\n;,]+/).map(s => s.trim()).filter(Boolean)
}

function acotar(n, min, max) {
  return Math.min(Math.max(n, min), max)
}

function anioValido(v) {
  const n = parseInt(v, 10)
  return n >= 1900 && n <= 2200 ? n : null
}

// Primer año de cuatro cifras de un texto, por ejemplo de "2024-10-01" o "1 de octubre de 2024".
function anioEn(v) {
  return v ? anioValido((String(v).match(/\d{4}/) || [])[0]) : null
}

function leerFecha(v) {
  const r = String(v || '').match(/^\s*(\d{4})-(\d{1,2})-(\d{1,2})/)
  if (!r) return null
  const f = { anio: parseInt(r[1], 10), mes: parseInt(r[2], 10), dia: parseInt(r[3], 10) }
  if (f.mes < 1 || f.mes > 12 || f.dia < 1 || f.dia > diasDelMes(f.anio, f.mes)) return null
  return f
}

function largo(s) {
  return [...String(s).normalize('NFC')].length
}

function sinTildes(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function contar(texto, frase) {
  const t = sinTildes(texto).replace(/\s+/g, ' ')
  const f = sinTildes(frase).replace(/\s+/g, ' ').trim()
  if (!f) return 0
  let i = 0
  let n = 0
  while ((i = t.indexOf(f, i)) !== -1) {
    n++
    i += f.length
  }
  return n
}

function formaDeSlug(s) {
  return sinTildes(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

// Lee un campo del objeto de metadatos por su clave o, si no está, de la línea con esa etiqueta.
function campo(claves, regex) {
  if (M) {
    for (const k of claves) {
      if (M[k] !== undefined && M[k] !== null && typeof M[k] !== 'object') return limpiarValor(M[k])
    }
  }
  const r = metadatosTexto.match(regex)
  return r ? limpiarValor(r[1]) : null
}

// "(no revisado)" o "(campo no encontrado)" es un dato que falta (null). "(vacío)" es un campo en blanco ('').
function limpiarValor(v) {
  const s = String(v).trim()
    .replace(/\s*\(\s*\d+\s*caracteres\s*\)\s*$/i, '')
    .replace(/^["“«]\s*/, '')
    .replace(/\s*["”»]$/, '')
    .trim()
  if (/^\(?\s*(no revisad[oa]|campo no encontrado|no se pudo (leer|ver))\s*\)?$/i.test(s)) return null
  return /^\(?(vac[ií]o|vac[ií]a|ninguno|ninguna|sin datos?|sin meta descripci[oó]n)\)?$/i.test(s) ? '' : s
}

function formatearMetadatos(m) {
  if (!m) return '(no se entregaron metadatos: revisa el texto y marca como "no revisado" lo técnico que no se puede ver)'
  if (typeof m === 'string') return m.trim()
  if (Array.isArray(m)) return comoTexto(m)
  return Object.entries(m).map(([clave, valor]) => `- ${ETIQUETAS[clave] || clave}:${conEspacio(valorComoTexto(valor))}`).join('\n')
}

function valorComoTexto(v) {
  if (v === undefined || v === null || v === '') return '(vacío)'
  if (Array.isArray(v)) {
    if (!v.length) return '(lista vacía)'
    return '\n' + v.map(x => '    · ' + (typeof x === 'string' ? x : unaLinea(x))).join('\n')
  }
  if (typeof v === 'object') return unaLinea(v)
  return String(v)
}

function conEspacio(t) {
  return t.startsWith('\n') ? t : ' ' + t
}

function unaLinea(o) {
  if (!o || typeof o !== 'object') return String(o)
  return Object.entries(o).map(([k, x]) => `${k}: ${x === '' ? '(vacío)' : x !== null && typeof x === 'object' ? JSON.stringify(x) : String(x)}`).join(' | ')
}

// Normaliza para comparar citas: sin mayúsculas, espacios simples y comillas rectas.
function normalizarCita(s) {
  return String(s || '')
    .normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[“”«»„"]/g, '"')
    .replace(/[‘’‚']/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function citaEncontrada(cita) {
  const limpia = normalizarCita(cita).replace(/^["'\s]+|["'\s]+$/g, '')
  if (!limpia) return null
  const trozos = limpia.split(/\.\.\.|…/).map(x => x.trim()).filter(Boolean)
  const partes = trozos.length === 1 ? trozos : trozos.filter(x => x.length >= 4)
  if (!partes.length) return false
  const referencia = normalizarCita(contenido + '\n' + metadatosTexto)
  return partes.every(x => referencia.includes(x))
}

// ----- Fechas -----

// Algoritmo de Sakamoto: 0 = domingo. Se calcula sin Date para que el resultado sea reproducible.
function diaDeLaSemana(anio, mes, dia) {
  const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4]
  const y = mes < 3 ? anio - 1 : anio
  return (y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + t[mes - 1] + dia) % 7
}

function diasDelMes(anio, mes) {
  const bisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0
  return [31, bisiesto ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mes - 1]
}

function numeroDeMes(nombre) {
  const n = sinTildes(nombre)
  return n === 'setiembre' ? 9 : MESES.indexOf(n) + 1
}

// Busca "martes 13 de octubre", "sábado 17 y domingo 18 de octubre", "domingo 1° de noviembre de [AÑO]".
function revisarFechas(texto, anioSupuesto, otrosAnios) {
  const reDia = /(?<!\p{L})(?<!santo\s)(lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)\s*,?\s+(\d{1,2})(?!\d)(?:\s*[°º]|\.º)?/giu
  const reMes = /^[^.\n]{0,60}?\bde\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\b(?:\s+(?:de|del)\s+(\d{4}))?/iu
  const salida = []
  const vistas = new Set()
  for (const m of texto.matchAll(reDia)) {
    const fin = m.index + m[0].length
    const resto = texto.slice(fin, fin + 90)
    const mm = resto.match(reMes)
    if (!mm) continue
    const cita = (m[0] + resto.slice(0, mm[0].length)).replace(/\s+/g, ' ').trim()
    if (vistas.has(cita.toLowerCase() + '|' + m[1].toLowerCase() + m[2])) continue
    vistas.add(cita.toLowerCase() + '|' + m[1].toLowerCase() + m[2])
    const dia = parseInt(m[2], 10)
    const mes = numeroDeMes(mm[1])
    const anioEscrito = mm[2] ? parseInt(mm[2], 10) : null
    const anio = anioEscrito || anioSupuesto
    const escrito = DIAS.map(sinTildes).indexOf(sinTildes(m[1]))
    const fecha = `${dia} de ${MESES[mes - 1]}`
    if (!anio) {
      // 2000 fue bisiesto: sirve como el máximo de días posible de cada mes.
      if (dia < 1 || dia > diasDelMes(2000, mes)) salida.push({ cita, estado: 'no_existe', detalle: `El ${fecha} no existe en ningún año.` })
      else salida.push({ cita, estado: 'sin_anio', detalle: `No se sabe el año de "${m[1]} ${fecha}": falta fecha_hoy o anio_evento.` })
      continue
    }
    if (dia < 1 || dia > diasDelMes(anio, mes)) {
      salida.push({ cita, estado: 'no_existe', detalle: `El ${fecha} de ${anio} no existe.` })
      continue
    }
    const real = diaDeLaSemana(anio, mes, dia)
    const nota = anioEscrito ? '' : ' (año asumido: el texto no lo escribe)'
    if (real === escrito) {
      salida.push({ cita, estado: 'calza', detalle: `El ${fecha} de ${anio} es ${DIAS[real]}${nota}.` })
    } else {
      let pista = ''
      if (!anioEscrito) {
        const candidatos = [...new Set([anio - 1, anio + 1].concat(otrosAnios || []))].filter(a => a !== anio).sort((x, y) => x - y)
        const otros = candidatos.filter(a => dia <= diasDelMes(a, mes) && diaDeLaSemana(a, mes, dia) === escrito)
        if (otros.length) pista = ` Calzaría en ${otros.join(' o ')}: confirma de qué año habla el texto.`
      }
      salida.push({ cita, estado: 'no_calza', detalle: `NO CALZA: el ${fecha} de ${anio} es ${DIAS[real]}, no ${DIAS[escrito]}${nota}.${pista}` })
    }
    if (salida.length >= 60) {
      log('Se revisaron solo las primeras 60 fechas con día de la semana')
      break
    }
  }
  return salida
}

function mesesMencionados(texto, anioSupuesto, hoyFecha) {
  const pares = new Map()
  if (hoyFecha) pares.set(hoyFecha.anio * 100 + hoyFecha.mes, [hoyFecha.anio, hoyFecha.mes])
  const re = /\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\b(?:\s+(?:de|del)\s+(\d{4}))?/giu
  for (const m of texto.matchAll(re)) {
    const anio = m[2] ? parseInt(m[2], 10) : anioSupuesto
    if (!anio) continue
    const mes = numeroDeMes(m[1])
    pares.set(anio * 100 + mes, [anio, mes])
  }
  const todos = [...pares.entries()].sort((a, b) => a[0] - b[0]).map(e => e[1])
  return { lista: todos.slice(0, 6), omitidos: Math.max(0, todos.length - 6) }
}

function calendario(anio, mes) {
  const dias = []
  for (let d = 1; d <= diasDelMes(anio, mes); d++) dias.push(`${DIAS_CORTOS[diaDeLaSemana(anio, mes, d)]} ${d}`)
  return `${MESES[mes - 1]} de ${anio}: ${dias.join(', ')}`
}

function formatearCalculos(c) {
  const siNo = v => (v === null ? 'sin dato' : v ? 'sí' : 'no')
  const lineas = [
    `- Palabras del texto: ${c.palabras}`,
    `- Título SEO: ${c.largo_titulo_seo === null ? 'no informado' : c.largo_titulo_seo === 0 ? 'vacío' : c.largo_titulo_seo + ' caracteres'} (guía: 60 o menos)`,
    `- Meta descripción: ${c.largo_meta_descripcion === null ? 'no informada' : c.largo_meta_descripcion === 0 ? 'vacía' : c.largo_meta_descripcion + ' caracteres'} (guía: de 120 a 156)`,
  ]
  c.frases_clave.forEach(f => {
    lineas.push(`- Frase clave "${f.frase}": ${f.veces_en_texto} ${f.veces_en_texto === 1 ? 'vez' : 'veces'} en el texto (cuenta también las que están dentro de frases más largas, sin distinguir tildes ni mayúsculas); título SEO: ${siNo(f.en_titulo_seo)}; meta: ${siNo(f.en_meta)}; H1: ${siNo(f.en_h1)}; slug: ${siNo(f.en_slug)}; primeros 400 caracteres del texto: ${siNo(f.en_primeros_400_caracteres)}`)
  })
  if (c.fechas.length) {
    lineas.push('- Días de la semana de las fechas escritas con día:')
    c.fechas.forEach(f => lineas.push(`    · "${f.cita}": ${f.detalle}`))
  } else {
    lineas.push('- No hay fechas escritas con día de la semana y mes (revisa a mano las que tengan otro formato).')
  }
  if (c.calendario.length) {
    lineas.push('- Calendario de referencia:')
    c.calendario.forEach(x => lineas.push('    · ' + x))
  }
  return lineas.join('\n')
}
