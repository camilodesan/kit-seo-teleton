export const meta = {
  name: 'nota-seo-optimizar',
  description: 'Optimiza una nota de teleton.cl a partir de su paquete de datos: tres propuestas, dos jurados, síntesis, cuatro verificadores y corrección final, con la ficha de entrega lista para WordPress',
  whenToUse: 'Cuando el periodista pide o acepta una revisión profunda con varios agentes de una nota importante y ya existe el paquete de datos (DATOS.md)',
  phases: [
    { title: 'Redactar', detail: 'tres propuestas completas con enfoques distintos' },
    { title: 'Juzgar', detail: 'jurado SEO y jurado editorial que verifica hechos' },
    { title: 'Sintetizar', detail: 'versión final desde la ganadora, con injertos' },
    { title: 'Verificar', detail: 'hechos, estilo y HTML, checklist SEO y Yoast, fidelidad a prensa' },
    { title: 'Corregir', detail: 'aplica los hallazgos confirmados y pasa la revisión automática' },
  ],
}

/*
 * OPTIMIZAR UNA NOTA PARA GOOGLE Y RESPUESTAS DE IA (plantilla del kit SEO de Teletón)
 *
 * Qué hace
 *   Repite el método con que se optimizó una nota de servicio de alta demanda a partir de la
 *   versión de prensa:
 *     1. Redactar: tres propuestas completas en paralelo, cada una con un enfoque distinto
 *        (cobertura de la demanda real, ganar el clic en la página de resultados e intervención
 *        mínima sobre la versión de prensa).
 *     2. Juzgar: un jurado SEO y un jurado editorial que verifica hechos ponen nota de 0 a 10 a
 *        cada propuesta. Gana la suma más alta. Cada jurado propone injertos y marca bloqueos.
 *     3. Sintetizar: versión final desde la ganadora, con los injertos y sin bloqueos.
 *     4. Verificar: cuatro revisores en paralelo (hechos, estilo y HTML, checklist SEO y Yoast,
 *        fidelidad a la versión de prensa).
 *     5. Corregir: aplica solo los hallazgos correctos con esta prioridad:
 *        exactitud > reglas de redacción > SEO con dato > fidelidad literal a prensa.
 *        Después, una revisión automática sin IA cuenta caracteres y busca errores duros
 *        (rayas, enlaces, etiquetas, días de la semana que no calzan con la fecha). Si encuentra
 *        alguno, pide un ajuste puntual una sola vez. Esta revisión automática se agregó a la
 *        plantilla y no se probó en Teletón.
 *   Ningún agente abre el navegador, entra a WordPress ni publica: todo sale del paquete de datos.
 *
 * Qué necesita
 *   El paquete de datos DATOS.md armado con paquete-de-datos.md (esta misma carpeta). Todo lo
 *   específico de la nota (frase clave, variantes, fechas, recintos, ticketera, URLs, cómo lee
 *   el público, largo) está en ese archivo o entra por args. Nada queda fijo en este script.
 *
 * Cuándo usarlo
 *   Solo si el periodista pide o acepta una "revisión profunda con varios agentes".
 *   Sin Workflow se hace lo mismo paso a paso: ver SKILL.md de esta misma carpeta.
 *
 * Cómo invocarlo (desde Claude Code)
 *   Workflow({ scriptPath: "<carpeta de la skill>/workflow-optimizar-nota.js", args: { ... } })
 *   Pasa args como objeto, no como texto con JSON adentro. Si Workflow no acepta la ruta de la
 *   carpeta de la skill, copia este archivo a la carpeta de trabajo y usa esa ruta.
 *
 * args (solo dataPath es obligatorio)
 *   dataPath            ruta ABSOLUTA del DATOS.md
 *   carpetaSkill        ruta absoluta de esta carpeta, para que los agentes lean
 *                       reglas-de-redaccion.md y ficha-de-entrega.md (recomendado)
 *   fechaHoy            fecha de hoy, "AAAA-MM-DD" (para revisar fechas y días de la semana)
 *   anio                año de las fechas que la nota escribe sin año (si no, se prueba el año de
 *                       fechaHoy y el siguiente)
 *   tema                descripción corta de la nota
 *   fraseClave          frase clave de Yoast (si no, la de la sección 1 del paquete)
 *   variantes           búsquedas reales que hay que cubrir (si no, las de las secciones 1, 2 y 5)
 *   datoArriba          lo que debe quedar en las dos primeras frases
 *   publico             cómo lee la gente la nota (si no, lo que diga la sección 3)
 *   momentoClave        cuándo se juega el clic (por ejemplo, el día que se abren las entradas)
 *   noCanibalizar       URLs del sitio que ya apuntan a búsquedas parecidas
 *   palabrasMin, palabrasMax   largo objetivo del cuerpo (si no, parecido al de prensa)
 *   sinVersionDePrensa  true si se redacta desde un tema y no hay versión de prensa
 *   tituloSeoMax (60), metaMin (120), metaMax (156)
 *   dominiosInternos    hosts que cuentan como enlace interno (["www.teleton.cl", "teleton.cl"])
 *
 * Ejemplo de args (FICTICIO: el evento, la ciudad y las rutas no existen)
 *   {
 *     dataPath: "<carpeta de trabajo>/notas-seo/AAAA-MM-DD-corrida-inclusiva/DATOS.md",
 *     carpetaSkill: "<carpeta de la skill>",
 *     fechaHoy: "AAAA-MM-DD",
 *     tema: "Corrida Inclusiva Puerto Ejemplo: fecha, horario e inscripción",
 *     fraseClave: "corrida inclusiva Puerto Ejemplo",
 *     variantes: ["inscripción corrida inclusiva", "corrida inclusiva gratis", "cuándo es la corrida inclusiva"],
 *     datoArriba: "fecha completa con día de la semana, hora de Chile, lugar, que es gratis y dónde inscribirse",
 *     momentoClave: "la semana antes de la corrida",
 *     palabrasMin: 350,
 *     palabrasMax: 600
 *   }
 *
 * Devuelve
 *   { ficha, verificacion_automatica, ganadora, puntajes, veredictos, hallazgos, descartados,
 *     verificadores_sin_respuesta, propuestas }
 *   "ficha" tiene los mismos campos que ficha-de-entrega.md. Antes de entregarla, Claude la
 *   revisa y la presenta con esa plantilla.
 */

const A = leerArgs(args)
if (!A.dataPath) {
  log('Falta args.dataPath: la ruta absoluta del paquete de datos (DATOS.md).')
  return { error: 'Falta args.dataPath. Arma primero el paquete de datos con paquete-de-datos.md y pasa su ruta absoluta.' }
}

const DATA = A.dataPath
const HOY = typeof A.fechaHoy === 'string' ? A.fechaHoy.trim() : ''
const TMAX = numero(A.tituloSeoMax, 60)
const MMIN = numero(A.metaMin, 120)
const MMAX = numero(A.metaMax, 156)
const SIN_PRENSA = A.sinVersionDePrensa === true
const DOMINIOS = lista(A.dominiosInternos).length ? lista(A.dominiosInternos).map(d => d.toLowerCase()) : ['www.teleton.cl', 'teleton.cl']
const PMIN = numero(A.palabrasMin, 0)
const PMAX = numero(A.palabrasMax, 0)

const FRASE = A.fraseClave ? `"${A.fraseClave}"` : 'la frase clave definida en la sección 1 del paquete'
const VARIANTES = lista(A.variantes).length ? lista(A.variantes).map(v => `"${v}"`).join(', ') : 'las variantes reales de las secciones 1, 2 y 5 del paquete (solo las que tienen dato)'
const ARRIBA = A.datoArriba || 'el dato que decide el clic según la sección 1 (qué, cuándo con fecha completa, a qué hora de Chile, dónde, si es gratis o cuánto cuesta y cómo se consigue)'
const PUBLICO = A.publico || 'lo que diga la sección 3 del paquete. Si no hay dato, asume lectura rápida desde el celular'
const MOMENTO = A.momentoClave || 'el momento de mayor demanda según la sección 2.4 o la sección 1 del paquete'
const NOCANIB = lista(A.noCanibalizar).length ? lista(A.noCanibalizar).join(', ') : 'las páginas del sitio que la sección 1 del paquete lista como relacionadas o competidoras'
const LARGO = PMIN && PMAX ? `cuerpo de ${PMIN} a ${PMAX} palabras` : 'un largo parecido al de la versión de prensa, sin alargar sin razón'
const TEMA = A.tema || 'la nota descrita en la sección 1 del paquete'
const APOYO = A.carpetaSkill ? ` Lee también ${A.carpetaSkill}/reglas-de-redaccion.md (detalle de las reglas) y ${A.carpetaSkill}/ficha-de-entrega.md (formato de cada campo).` : ''
const BASE = SIN_PRENSA
  ? 'No hay versión de prensa: la base es el encargo de la sección 1 y los hechos de la sección 6.'
  : 'LA BASE ES LA SECCIÓN 0 (versión de prensa tal cual).'

// ---------- Esquemas ----------

const FICHA = {
  type: 'object',
  properties: {
    lo_mas_importante: { type: 'array', items: { type: 'string' }, description: 'alertas para quien edita: datos por confirmar, errores de datos de la versión de prensa (por ejemplo, un día de la semana que no calza con la fecha) y decisiones pendientes. Lista vacía si no hay' },
    slug: { type: 'string', description: 'minúsculas, sin tildes, palabras separadas por guion, con la frase clave' },
    titulo_h1: { type: 'string', description: 'título de la nota, único H1, sin punto final' },
    titulo_seo: { type: 'string', description: 'título SEO de Yoast, con la frase clave al inicio y sin punto final' },
    meta_descripcion: { type: 'string' },
    frase_clave: { type: 'string', description: 'una sola frase clave para Yoast' },
    bajada: { type: 'string', description: 'texto plano, sin HTML' },
    cuerpo_html: { type: 'string', description: 'HTML simple para el editor clásico: p, h2, h3, ul, ol, li, strong y a. Sin H1, estilos, clases, tablas ni emojis' },
    extracto: { type: 'string', description: 'una o dos frases, o la indicación de dejarlo vacío si la plantilla lo muestra sobre la foto' },
    etiquetas: { type: 'array', items: { type: 'string' } },
    textos_alternativos: {
      type: 'array',
      items: { type: 'object', properties: { imagen: { type: 'string' }, alt: { type: 'string' } }, required: ['imagen', 'alt'] },
    },
    cambios_vs_prensa: {
      type: 'array',
      description: 'cada cambio respecto de la versión de prensa (sección 0) con su razón',
      items: { type: 'object', properties: { cambio: { type: 'string' }, razon: { type: 'string' } }, required: ['cambio', 'razon'] },
    },
    cobertura: {
      type: 'array',
      description: 'qué búsquedas reales cubre cada sección de la nota',
      items: { type: 'object', properties: { seccion: { type: 'string' }, busquedas: { type: 'string' } }, required: ['seccion', 'busquedas'] },
    },
    alternativas_titulo: {
      type: 'array',
      description: 'opcional: otras opciones de título SEO y meta, con su razón',
      items: { type: 'object', properties: { titulo_seo: { type: 'string' }, meta_descripcion: { type: 'string' }, por_que: { type: 'string' } }, required: ['titulo_seo', 'meta_descripcion', 'por_que'] },
    },
  },
  required: ['lo_mas_importante', 'slug', 'titulo_h1', 'titulo_seo', 'meta_descripcion', 'frase_clave', 'bajada', 'cuerpo_html', 'extracto', 'etiquetas', 'textos_alternativos', 'cambios_vs_prensa', 'cobertura'],
}

const JUICIO = {
  type: 'object',
  properties: {
    puntajes: {
      type: 'array',
      items: { type: 'object', properties: { enfoque: { type: 'string' }, puntaje: { type: 'number' }, fortalezas: { type: 'string' }, debilidades: { type: 'string' } }, required: ['enfoque', 'puntaje', 'fortalezas', 'debilidades'] },
    },
    ganadora: { type: 'string' },
    injertos: { type: 'array', items: { type: 'string' }, description: 'ideas concretas de las otras propuestas para injertar en la ganadora' },
    problemas_bloqueantes: { type: 'array', items: { type: 'string' } },
  },
  required: ['puntajes', 'ganadora', 'injertos', 'problemas_bloqueantes'],
}

const HALLAZGOS = {
  type: 'object',
  properties: {
    hallazgos: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          campo: { type: 'string' },
          texto_actual: { type: 'string' },
          problema: { type: 'string' },
          correccion: { type: 'string', description: 'texto exacto de reemplazo' },
          severidad: { type: 'string', enum: ['alta', 'media', 'baja'] },
        },
        required: ['campo', 'texto_actual', 'problema', 'correccion', 'severidad'],
      },
    },
  },
  required: ['hallazgos'],
}

const CORRECCION = {
  type: 'object',
  properties: {
    ...FICHA.properties,
    hallazgos_descartados: {
      type: 'array',
      items: { type: 'object', properties: { hallazgo: { type: 'string' }, razon: { type: 'string' } }, required: ['hallazgo', 'razon'] },
    },
  },
  required: [...FICHA.required, 'hallazgos_descartados'],
}

// ---------- 1. Redactar ----------

const COMUN = `Lee primero, completo, el paquete de datos ${DATA}. Secciones: 0 versión de prensa, 1 objetivo y frase clave, 2 a 5 demanda y página de resultados, 6 HECHOS VERIFICADOS (lo único que se puede afirmar, con 6.4 URLs comprobadas para enlazar), 7 reglas de redacción obligatorias.${APOYO}
${BASE}
Trabajas solo con archivos: no abras el navegador, no entres a WordPress ni a ningún panel, no publiques nada.
${HOY ? `Hoy es ${HOY}.` : ''} Tema: ${TEMA}.
Tarea: entregar la versión de esta nota optimizada para Google y para respuestas de IA, lista para cargar en WordPress (teleton.cl, editor clásico con bloque de bajada en texto plano y bloque de cuerpo en HTML, Yoast SEO gratis).
Frase clave: ${FRASE}. Variantes reales que hay que cubrir de forma natural: ${VARIANTES}.
Lo que debe quedar en las dos primeras frases: ${ARRIBA}.
Público: ${PUBLICO}.
Fidelidad: conserva el contenido, el orden y la voz de la versión de prensa y corrige sus erratas. Cada cambio necesita una razón: la frase clave, una búsqueda real de las secciones 2 o 5, un dato verificado que faltaba, una regla de la sección 7 o la exactitud. No la conviertas en otra nota ni la alargues sin razón: ${LARGO}.
Estructura: respuesta primero, preguntas reales como H2 (respondidas en la primera frase siguiente), listas para los datos que se escanean, enlaces con texto descriptivo solo hacia URLs de la sección 6.4, y preguntas frecuentes al final solo si hay preguntas reales y datos verificados para responderlas.
Exactitud: solo hechos de la sección 6. Si falta un dato, omítelo o márcalo "por confirmar" y anótalo en lo_mas_importante. Fechas completas con día de la semana (comprueba en un calendario que el día calce con la fecha) y horas con "hora de Chile".
Devuelve la ficha completa. En cambios_vs_prensa anota cada cambio con su razón. En cobertura anota qué búsquedas cubre cada sección.`

const ENFOQUES = [
  {
    key: 'demanda',
    nombre: 'Cobertura de la demanda real',
    texto: 'ENFOQUE: cobertura de la demanda real. Prioriza por volumen las consultas de las secciones 2.1 y 2.2 y las preguntas de la sección 5. Cada intención fuerte tiene su H2, su lista o su pregunta frecuente con la variante de búsqueda escrita de forma natural. No inventes intenciones que no tengan dato.',
  },
  {
    key: 'clic',
    nombre: 'Ganar el clic en la página de resultados',
    texto: `ENFOQUE: ganar el clic en la página de resultados en ${MOMENTO}. Trabaja muy fino el título SEO, la meta descripción y el H1 (concretos, con fecha, hora, si es gratis y dónde) y un primer párrafo que sirva de fragmento destacado. Aprende de lo que funcionó y de lo que falló el año anterior (sección 4) y de cómo titulan hoy los resultados que compiten (sección 5), sin copiarlos. Deja en alternativas_titulo tres opciones de título SEO y meta, y por qué elegiste la tuya.`,
  },
  SIN_PRENSA
    ? {
        key: 'lectura',
        nombre: 'Respuesta directa y lectura rápida',
        texto: 'ENFOQUE: respuesta directa y lectura rápida. Que una persona en el celular resuelva lo que busca en segundos y que un asistente de IA pueda citar la nota sin errores: respuesta al inicio (qué, cuándo, dónde, cuánto, cómo), párrafos que se entienden solos (con el nombre y el año, no "el evento"), listas y preguntas frecuentes que se responden solas.',
      }
    : {
        key: 'minimo',
        nombre: 'Intervención mínima sobre prensa',
        texto: 'ENFOQUE: intervención mínima. El menor cambio posible al texto de prensa que capture lo más importante del SEO. Respeta casi palabra por palabra los párrafos de prensa (salvo erratas y lo que exijan la exactitud, las reglas o el SEO con dato) y concentra la optimización en slug, título SEO, meta, frase clave, H2, textos de enlace, listas y preguntas frecuentes al final.',
      },
]

phase('Redactar')
const borradores = await parallel(ENFOQUES.map(e => () =>
  agent(`${COMUN}\n\n${e.texto}`, { label: `redactar:${e.key}`, phase: 'Redactar', schema: FICHA })
    .then(r => (r ? { enfoque: e.key, nombre: e.nombre, ...r } : null))))
const propuestas = borradores.filter(Boolean)
log(`${propuestas.length} de ${ENFOQUES.length} propuestas listas`)
if (!propuestas.length) {
  return { error: 'Ninguna propuesta terminó. Revisa que dataPath exista y se pueda leer, y vuelve a intentarlo.' }
}

// ---------- 2. Juzgar ----------

const CLAVES = propuestas.map(p => p.enfoque).join(', ')
const textoPropuestas = propuestas.map(p => `### PROPUESTA ${p.enfoque} (${p.nombre})\n${JSON.stringify(sinCampos(p, ['enfoque', 'nombre']), null, 1)}`).join('\n\n')

const JURADOS = [
  {
    key: 'seo',
    texto: `Eres jurado SEO (Google en Chile, notas de noticias y de servicio, Yoast). Puntúa de 0 a 10 cada propuesta por: captura de la demanda real (secciones 2 y 5), título SEO y meta (largo, frase clave al inicio, atractivo frente a los resultados que compiten), slug, estructura H2 y H3, enlaces internos y externos, preguntas frecuentes, aptitud para fragmento destacado y para respuestas de IA. Penaliza el relleno, la frase clave repetida a la fuerza y la canibalización con ${NOCANIB}.`,
  },
  {
    key: 'editorial',
    texto: SIN_PRENSA
      ? 'Eres editor o editora de prensa de la institución y verificas hechos. Puntúa de 0 a 10 cada propuesta por: exactitud estricta contra la sección 6 (un dato inventado o mal copiado es bloqueante), fidelidad al encargo de la sección 1, claridad para familias que leen en el celular, tono de causa (no de espectáculo), cero rayas o guiones largos y medios, lenguaje inclusivo, accesibilidad de enlaces y listas, y largo razonable.'
      : 'Eres editor o editora de prensa de la institución y verificas hechos. Puntúa de 0 a 10 cada propuesta por: fidelidad a la versión de prensa (que se reconozca su nota, sin reescrituras gratuitas), exactitud estricta contra la sección 6 (un dato inventado o mal copiado es bloqueante), claridad para familias que leen en el celular, tono de causa (no de espectáculo), cero rayas o guiones largos y medios, lenguaje inclusivo, accesibilidad de enlaces y listas, y largo razonable.',
  },
]

phase('Juzgar')
const veredictos = (await parallel(JURADOS.map(j => () =>
  agent(`Lee completo ${DATA}.${APOYO}\nEvalúa estas propuestas de la misma nota:\n\n${textoPropuestas}\n\n${j.texto}\nPuntúa todas las propuestas y usa en el campo enfoque exactamente una de estas claves: ${CLAVES}. Elige ganadora y lista injertos concretos (frases, secciones, preguntas, enlaces) de las otras propuestas que mejorarían la ganadora. Lista los problemas bloqueantes.`, { label: `jurado:${j.key}`, phase: 'Juzgar', schema: JUICIO })
    .then(r => (r ? { jurado: j.key, ...r } : null))))).filter(Boolean)

const orden = propuestas.map(p => p.enfoque)
const puntajes = {}
const puntajesEditorial = {}
for (const k of orden) {
  puntajes[k] = 0
  puntajesEditorial[k] = 0
}
for (const v of veredictos) {
  for (const s of v.puntajes || []) {
    const clave = claveDeEnfoque(s.enfoque)
    const n = Number(s.puntaje)
    if (clave && Number.isFinite(n)) {
      puntajes[clave] += n
      if (v.jurado === 'editorial') puntajesEditorial[clave] += n
    }
  }
}
let claveGanadora = orden.slice().sort((a, b) => (puntajes[b] - puntajes[a]) || (puntajesEditorial[b] - puntajesEditorial[a]) || (orden.indexOf(a) - orden.indexOf(b)))[0]
if (!veredictos.length) {
  claveGanadora = orden.includes('minimo') ? 'minimo' : orden[0]
  log('Los jurados no respondieron: se usa como base la propuesta más cercana a prensa (o la primera disponible).')
}
const ganadora = propuestas.find(p => p.enfoque === claveGanadora)
log(`Puntajes: ${orden.map(k => `${k} ${puntajes[k]}`).join(', ')}. Ganadora: ${claveGanadora}`)

// ---------- 3. Sintetizar ----------

const REQUISITOS = `Requisitos de la versión final. ${SIN_PRENSA ? 'Base: el encargo de la sección 1 y los hechos de la sección 6.' : 'Base: la sección 0, fiel a prensa.'} Título SEO de ${TMAX} caracteres o menos, con la frase clave al inicio y sin punto final. Meta descripción de ${MMIN} a ${MMAX} caracteres. Frase clave en el slug, en la meta, en la bajada o el primer párrafo, y en al menos un H2. Solo hechos de la sección 6. Reglas de la sección 7 al pie de la letra. HTML limpio. ${LARGO}. Cuenta los caracteres con una herramienta, no a ojo. Mantén al día lo_mas_importante, cambios_vs_prensa y cobertura.`

phase('Sintetizar')
const sintesis = await agent(`Lee completo ${DATA}.${APOYO}\nEscribe la VERSIÓN FINAL de la nota a partir de la propuesta ganadora, incorporando los injertos de los jurados y corrigiendo todo problema bloqueante.\n\nGANADORA (${claveGanadora}):\n${JSON.stringify(sinCampos(ganadora, ['enfoque', 'nombre']), null, 1)}\n\nVEREDICTOS DE LOS JURADOS:\n${JSON.stringify(veredictos, null, 1)}\n\nOTRAS PROPUESTAS (solo para tomar los injertos señalados):\n${textoPropuestas}\n\n${REQUISITOS}`, { label: 'sintetizar', phase: 'Sintetizar', schema: FICHA })
const version1 = sintesis || sinCampos(ganadora, ['enfoque', 'nombre'])
if (!sintesis) log('La síntesis no respondió: se sigue con la propuesta ganadora tal cual.')

// ---------- 4. Verificar ----------

const VERIFICADORES = [
  {
    key: 'hechos',
    texto: `Verificador de hechos adversarial. Recorre CADA afirmación (fechas, días de la semana, horas, lugares, direcciones, cupos, precios o gratuidad, requisitos, límites por persona, reglas para menores, accesos, lo permitido y lo prohibido, nombres propios, canales, cifras) y compárala palabra por palabra con ${SIN_PRENSA ? 'la sección 6' : 'las secciones 0 y 6'}. Marca lo inventado, exagerado, mal atribuido, desordenado o no respaldado. Comprueba en un calendario que cada día de la semana calce con su fecha. Verifica que cada URL sea exactamente una de la sección 6.4${SIN_PRENSA ? '' : ' o de la sección 0'}.`,
  },
  {
    key: 'estilo',
    texto: 'Revisor de estilo, tono y HTML. Busca, punto por punto: (1) rayas o guiones largos (\u2014) y medios (\u2013), también en rangos. (2) Palabras de espectáculo (show, espectáculo, función, escenario, gala, concierto, fiesta, no te lo pierdas) en texto nuevo. (3) Textos de enlace genéricos (aquí, acá, clic aquí, ver más, este enlace). (4) Enlaces externos sin target="_blank" rel="noopener" o con noreferrer, y enlaces internos con target. (5) HTML no permitido (estilos, clases, tablas, div, span, emojis), etiquetas sin cerrar, listas mal anidadas y H1 dentro del cuerpo. (6) Secciones escritas como párrafos en negrita en vez de H2 o H3. (7) Bajada con HTML. (8) Títulos y subtítulos con punto final. (9) Ortografía y tildes (Teletón), concordancia, repeticiones torpes, voseo o palabras que no se usan en Chile, y lenguaje inclusivo. (10) Horas sin "hora de Chile" y días relativos (hoy, mañana, este sábado) sin fecha completa.',
  },
  {
    key: 'seo',
    texto: `Auditor SEO con el checklist de Yoast y de Google. Cuenta con una herramienta los caracteres exactos del título SEO (máximo ${TMAX}) y de la meta descripción (de ${MMIN} a ${MMAX}). Comprueba la frase clave al inicio del título SEO y también en el slug, la meta, la bajada o el primer párrafo, y al menos un H2, con densidad natural. Revisa que estén cubiertas las intenciones de mayor volumen de las secciones 2.1, 2.2 y 5, que no haya canibalización con ${NOCANIB}, los textos de enlace internos y externos, y la calidad del texto alternativo de cada imagen (describe lo que se ve, sin listas de palabras clave ni datos personales que la nota no publica).`,
  },
  {
    key: 'fidelidad',
    texto: SIN_PRENSA
      ? 'Editor o editora que encargó la nota (sección 1). Señala cada lugar donde la propuesta se aleja del encargo o de la voz institucional sin una razón clara de exactitud, reglas o SEO con dato: enfoque cambiado, datos de la sección 6 omitidos sin motivo, afirmaciones de más. Para cada caso propone el ajuste con el texto exacto.'
      : 'Eres quien escribió la versión de prensa de la sección 0. Señala cada lugar donde la propuesta se aleja de tu nota sin una razón clara de exactitud, reglas, tono o SEO con dato: frases reescritas por gusto, datos de prensa omitidos, cambios de sentido, orden alterado sin motivo. Para cada caso propone restaurar o ajustar con el texto exacto. Revisa también que cambios_vs_prensa liste de verdad todos los cambios.',
  },
]

phase('Verificar')
const textoVersion1 = JSON.stringify(version1, null, 1)
const revisiones = await parallel(VERIFICADORES.map(c => () =>
  agent(`Lee completo ${DATA}.${APOYO}\nAudita esta versión final de la nota:\n\n${textoVersion1}\n\n${c.texto}\nReporta solo problemas reales, cada uno con su corrección exacta (el texto de reemplazo). Si no hay problemas, devuelve la lista vacía.`, { label: `verificar:${c.key}`, phase: 'Verificar', schema: HALLAZGOS })
    .then(r => (r ? { revisor: c.key, ...r } : null))))
const respondieron = revisiones.filter(Boolean)
const faltaron = VERIFICADORES.map(c => c.key).filter(k => !respondieron.some(r => r.revisor === k))
if (faltaron.length) log(`Sin respuesta de: ${faltaron.join(', ')}. Esa mirada queda sin verificar: revísala a mano.`)
const hallazgos = respondieron.flatMap(r => (r.hallazgos || []).map(h => ({ ...h, revisor: r.revisor })))
log(`${cuantos(hallazgos.length, 'hallazgo', 'hallazgos')} de verificación`)

// ---------- 5. Corregir ----------

phase('Corregir')
let fichaFinal = version1
let descartados = []
if (hallazgos.length) {
  const corregida = await agent(`Lee completo ${DATA}.${APOYO}\nAplica a la versión final SOLO los hallazgos correctos según las secciones 0, 6 y 7 del paquete. Descarta los equivocados o contradictorios y explica cada descarte en hallazgos_descartados. Si dos hallazgos chocan, decide con esta prioridad: primero la exactitud, después las reglas de redacción (sección 7), después el SEO respaldado por datos y al final la fidelidad literal a prensa. No cambies nada más. Actualiza lo_mas_importante, cambios_vs_prensa y cobertura.\n\nVERSIÓN FINAL:\n${textoVersion1}\n\nHALLAZGOS:\n${JSON.stringify(hallazgos, null, 1)}`, { label: 'corregir', phase: 'Corregir', schema: CORRECCION })
  if (corregida) {
    descartados = corregida.hallazgos_descartados || []
    fichaFinal = sinCampos(corregida, ['hallazgos_descartados'])
  } else {
    log('La corrección no respondió: se entrega la versión sintetizada y los hallazgos quedan aparte para revisarlos a mano.')
  }
}

let revision = revisar(fichaFinal)
if (revision.errores.length) {
  log(`La revisión automática encontró ${cuantos(revision.errores.length, 'error duro', 'errores duros')}: se pide un ajuste puntual.`)
  const ajustada = await agent(`Lee ${DATA} (secciones 6 y 7).${APOYO}\nUna revisión automática encontró estos errores en la ficha de una nota. Corrige SOLO estos puntos, sin tocar nada más y sin agregar datos que no estén en la sección 6. Si un punto es un falso positivo (por ejemplo, una palabra que es parte de un nombre propio o de una cita), déjalo como está y explícalo en lo_mas_importante.\n\nERRORES:\n${revision.errores.map(e => '- ' + e).join('\n')}\n\nFICHA:\n${JSON.stringify(fichaFinal, null, 1)}`, { label: 'ajuste-final', phase: 'Corregir', schema: FICHA })
  if (ajustada) {
    fichaFinal = ajustada
    revision = revisar(fichaFinal)
  }
}
log(revision.errores.length ? `Queda por revisar a mano: ${cuantos(revision.errores.length, 'error', 'errores')} (ver verificacion_automatica).` : 'La revisión automática no encontró errores duros.')

return {
  ficha: fichaFinal,
  verificacion_automatica: revision,
  ganadora: claveGanadora,
  puntajes,
  veredictos,
  hallazgos,
  descartados,
  verificadores_sin_respuesta: faltaron,
  propuestas: propuestas.map(p => ({ enfoque: p.enfoque, titulo_seo: p.titulo_seo, meta_descripcion: p.meta_descripcion, slug: p.slug })),
}

// ---------- Funciones de apoyo (sin IA) ----------

function leerArgs(entrada) {
  if (typeof entrada === 'string') {
    const t = entrada.trim()
    if (t.startsWith('{')) {
      try {
        return JSON.parse(t)
      } catch (e) {
        return {}
      }
    }
    return t ? { dataPath: t } : {}
  }
  return entrada && typeof entrada === 'object' ? entrada : {}
}

function cuantos(n, singular, plural) {
  return n === 1 ? `1 ${singular}` : `${n} ${plural}`
}

function numero(v, porDefecto) {
  const n = Number(v)
  return Number.isFinite(n) && n > 0 ? n : porDefecto
}

function lista(v) {
  if (Array.isArray(v)) return v.filter(x => typeof x === 'string' && x.trim()).map(x => x.trim())
  return typeof v === 'string' && v.trim() ? [v.trim()] : []
}

function sinCampos(obj, campos) {
  const copia = {}
  for (const k of Object.keys(obj || {})) {
    if (!campos.includes(k)) copia[k] = obj[k]
  }
  return copia
}

function sinTildes(s) {
  return String(s || '').normalize('NFD').replace(new RegExp('[\\u0300-\\u036f]', 'g'), '').toLowerCase()
}

function soloPalabras(s) {
  return sinTildes(s).replace(new RegExp('[^a-z0-9]+', 'g'), ' ').trim()
}

function contar(s) {
  return Array.from(String(s || '').normalize('NFC')).length
}

function plano(html) {
  return String(html || '')
    .replace(new RegExp('<[^>]+>', 'g'), ' ')
    .replace(new RegExp('&nbsp;', 'gi'), ' ')
    .replace(new RegExp('\\s+', 'g'), ' ')
    .trim()
}

function bloques(html, etiqueta) {
  const re = new RegExp('<' + etiqueta + '\\b[^>]*>([\\s\\S]*?)<\\/' + etiqueta + '>', 'gi')
  const out = []
  let m = re.exec(html)
  while (m !== null) {
    out.push({ completo: m[0], interior: m[1] })
    m = re.exec(html)
  }
  return out
}

function claveDeEnfoque(texto) {
  const t = soloPalabras(texto)
  const exacta = orden.find(k => k === t)
  if (exacta) return exacta
  const parcial = orden.find(k => (' ' + t + ' ').includes(' ' + k + ' '))
  return parcial || null
}

function presencia(texto, frase) {
  const t = ' ' + soloPalabras(plano(texto)) + ' '
  const f = soloPalabras(frase)
  if (!f) return 'sin frase clave'
  if (t.includes(' ' + f + ' ')) return 'exacta'
  return f.split(' ').every(p => t.includes(' ' + p + ' ')) ? 'parcial' : 'no'
}

function empiezaCon(texto, frase) {
  const t = soloPalabras(texto)
  const f = soloPalabras(frase)
  return Boolean(f) && (t === f || t.startsWith(f + ' '))
}

function hostDe(href) {
  const sinEsquema = href.slice(href.indexOf('://') + 3)
  let fin = sinEsquema.length
  for (const c of ['/', '?', '#']) {
    const i = sinEsquema.indexOf(c)
    if (i !== -1 && i < fin) fin = i
  }
  return sinEsquema.slice(0, fin).toLowerCase()
}

function atributo(etiqueta, nombre) {
  const m = new RegExp('\\b' + nombre + '\\s*=\\s*("([^"]*)"|\'([^\']*)\')', 'i').exec(etiqueta)
  return m ? (m[2] !== undefined ? m[2] : m[3]) : null
}

function revisarFechas(texto, errores, avisos) {
  const DIAS = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado']
  const MESES = { enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5, julio: 6, agosto: 7, septiembre: 8, setiembre: 8, octubre: 9, noviembre: 10, diciembre: 11 }
  const original = String(texto || '').normalize('NFC')
  const t = sinTildes(original)
  const cita = m => (t.length === original.length ? original.slice(m.index, m.index + m[0].length) : m[0])
  const anioFijo = numero(A.anio, 0)
  const anioHoy = numero(HOY.slice(0, 4), 0)
  const re = new RegExp('\\b(' + DIAS.join('|') + ')\\s*,?\\s+(\\d{1,2})[°º]?\\s+de\\s+(' + Object.keys(MESES).join('|') + ')(\\s+(de|del)\\s+(\\d{4}))?', 'g')
  let m = re.exec(t)
  while (m !== null) {
    const dia = m[1]
    const num = Number(m[2])
    const mes = MESES[m[3]]
    const anios = m[6] ? [Number(m[6])] : anioFijo ? [anioFijo] : (anioHoy ? [anioHoy, anioHoy + 1] : [])
    if (!anios.length) {
      avisos.push(`No se pudo comprobar "${cita(m)}": no trae año y no se pasó fechaHoy ni anio.`)
    } else {
      const calzan = anios.filter(y => {
        const f = new Date(Date.UTC(y, mes, num))
        return f.getUTCDate() === num && DIAS[f.getUTCDay()] === dia
      })
      if (calzan.length && anios.length > 1) avisos.push(`"${cita(m)}" no trae año y solo calza en ${calzan[0]}: confirma que el evento es de ese año o pasa args.anio.`)
      if (!calzan.length) {
        const y = anios[0]
        const f = new Date(Date.UTC(y, mes, num))
        const real = f.getUTCDate() === num ? DIAS[f.getUTCDay()] : 'una fecha que no existe'
        errores.push(`El día de la semana no calza: "${cita(m)}". En ${y} esa fecha es ${real}${anios.length > 1 ? ' (y tampoco calza en ' + anios[1] + ')' : ''}. Confírmalo con la fuente oficial.`)
      }
    }
    m = re.exec(t)
  }
  const reSinAnio = new RegExp('\\b(\\d{1,2})[°º]?\\s+de\\s+(' + Object.keys(MESES).join('|') + ')\\b(?!\\s+(de|del)\\s+\\d{4})', 'g')
  const sinAnio = t.match(reSinAnio) || []
  if (sinAnio.length) avisos.push(`${sinAnio.length === 1 ? 'Hay 1 fecha sin año' : 'Hay ' + sinAnio.length + ' fechas sin año'}. La primera mención de cada fecha, la bajada, el primer párrafo y las respuestas de preguntas frecuentes deben llevar el año.`)
}

function revisar(f) {
  const errores = []
  const avisos = []
  const frase = f.frase_clave || A.fraseClave || ''
  const cuerpo = String(f.cuerpo_html || '')
  const parrafos = bloques(cuerpo, 'p')
  const h2 = bloques(cuerpo, 'h2').map(b => plano(b.interior))
  const h3 = bloques(cuerpo, 'h3').map(b => plano(b.interior))
  const primerParrafo = parrafos.length ? parrafos[0].interior : ''
  const palabras = plano(cuerpo) ? plano(cuerpo).split(' ').length : 0
  const alts = Array.isArray(f.textos_alternativos) ? f.textos_alternativos : []

  // Largos
  const largoTitulo = contar(f.titulo_seo)
  const largoMeta = contar(f.meta_descripcion)
  if (!largoTitulo) errores.push('Falta el título SEO.')
  else if (largoTitulo > TMAX) errores.push(`El título SEO tiene ${largoTitulo} caracteres (máximo ${TMAX}).`)
  if (!largoMeta) errores.push('Falta la meta descripción.')
  else if (largoMeta < MMIN || largoMeta > MMAX) errores.push(`La meta descripción tiene ${largoMeta} caracteres (debe tener de ${MMIN} a ${MMAX}).`)
  if (PMIN && PMAX && (palabras < PMIN || palabras > PMAX)) avisos.push(`El cuerpo tiene ${palabras} palabras (objetivo de ${PMIN} a ${PMAX}).`)

  // Frase clave
  const enFrase = {
    titulo_seo_al_inicio: empiezaCon(f.titulo_seo, frase),
    slug: presencia(String(f.slug || '').split('-').join(' '), frase),
    meta: presencia(f.meta_descripcion, frase),
    bajada: presencia(f.bajada, frase),
    primer_parrafo: presencia(primerParrafo, frase),
    h2: h2.some(t => presencia(t, frase) === 'exacta') ? 'exacta' : (h2.some(t => presencia(t, frase) === 'parcial') ? 'parcial' : 'no'),
  }
  if (!frase) errores.push('Falta la frase clave.')
  else {
    if (!enFrase.titulo_seo_al_inicio) errores.push('El título SEO no empieza con la frase clave.')
    if (enFrase.slug === 'no') errores.push('La frase clave no está en el slug.')
    else if (enFrase.slug === 'parcial') avisos.push('El slug tiene las palabras de la frase clave, pero no juntas.')
    if (enFrase.meta === 'no') errores.push('La frase clave no está en la meta descripción.')
    else if (enFrase.meta === 'parcial') avisos.push('La meta tiene las palabras de la frase clave, pero no juntas.')
    if (enFrase.bajada === 'no' && enFrase.primer_parrafo === 'no') errores.push('La frase clave no está ni en la bajada ni en el primer párrafo.')
    if (enFrase.h2 === 'no') errores.push('Ningún H2 contiene la frase clave.')
    else if (enFrase.h2 === 'parcial') avisos.push('Los H2 tienen las palabras de la frase clave, pero no juntas.')
    const f2 = soloPalabras(frase)
    const veces = f2 ? (' ' + soloPalabras(plano(cuerpo)) + ' ').split(' ' + f2 + ' ').length - 1 : 0
    if (palabras && veces * 100 > palabras * 3) avisos.push(`La frase clave aparece ${veces} veces en ${palabras} palabras (más de 3 por cada 100): revisa que no esté repetida a la fuerza.`)
  }

  // Slug
  const slug = String(f.slug || '')
  if (!slug) errores.push('Falta el slug.')
  else if (!new RegExp('^[a-z0-9]+(-[a-z0-9]+)*$').test(slug)) errores.push(`El slug "${slug}" debe ir en minúsculas, sin tildes, sin espacios y con palabras separadas por guion.`)

  // Rayas, emojis y grafía en todos los textos
  const textos = {
    titulo_h1: f.titulo_h1,
    titulo_seo: f.titulo_seo,
    meta_descripcion: f.meta_descripcion,
    bajada: f.bajada,
    cuerpo: plano(cuerpo),
    extracto: f.extracto,
    textos_alternativos: alts.map(a => a.alt).join(' '),
  }
  const RAYAS = new RegExp('[\\u2012\\u2013\\u2014\\u2015]')
  const EMOJI = new RegExp('\\p{Emoji_Presentation}', 'u')
  const SIN_TILDE = new RegExp('\\bteleton\\b(?!\\.cl)', 'i')
  for (const [campo, valor] of Object.entries(textos)) {
    const v = String(valor || '')
    if (RAYAS.test(v)) errores.push(`Hay rayas o guiones largos o medios en ${campo}: usa coma, dos puntos, punto o "de... a...".`)
    if (EMOJI.test(v)) errores.push(`Hay emojis en ${campo}.`)
    if (SIN_TILDE.test(v)) avisos.push(`En ${campo} aparece "Teleton" sin tilde: la grafía oficial es Teletón.`)
  }

  // Títulos sin punto final
  const titulos = [['H1', f.titulo_h1], ['título SEO', f.titulo_seo]].concat(h2.map(t => ['H2', t]), h3.map(t => ['H3', t]))
  for (const [tipo, t] of titulos) {
    if (String(t || '').trim().endsWith('.')) errores.push(`El ${tipo} "${t}" termina con punto final.`)
  }

  // Bajada sin HTML
  if (new RegExp('<[a-z!\\/][^>]*>', 'i').test(String(f.bajada || ''))) errores.push('La bajada tiene HTML: debe ir en texto plano.')

  // Etiquetas y atributos permitidos en el cuerpo
  const PERMITIDAS = ['p', 'h2', 'h3', 'ul', 'ol', 'li', 'strong', 'a']
  const ATRIBUTOS = { a: ['href', 'target', 'rel'], h2: ['id'], h3: ['id'] }
  const reEtiqueta = new RegExp('<(\\/?)([a-z][a-z0-9]*)\\b([^>]*)>', 'gi')
  const abiertas = {}
  const cerradas = {}
  let e = reEtiqueta.exec(cuerpo)
  while (e !== null) {
    const nombre = e[2].toLowerCase()
    if (!e[1]) {
      if (nombre === 'h1') errores.push('El cuerpo tiene un H1: el único H1 es el título de la nota.')
      else if (!PERMITIDAS.includes(nombre)) {
        if (['br', 'em', 'b', 'i'].includes(nombre)) avisos.push(`Etiqueta <${nombre}> en el cuerpo: usa párrafos para separar y strong para destacar.`)
        else errores.push(`Etiqueta no permitida en el cuerpo: <${nombre}>.`)
      }
      abiertas[nombre] = (abiertas[nombre] || 0) + 1
      const sinValores = e[3].replace(new RegExp('"[^"]*"|\'[^\']*\'', 'g'), '')
      const nombresAtributos = (sinValores.match(new RegExp('[a-z-]+(?=\\s*=)', 'gi')) || []).map(x => x.toLowerCase())
      for (const at of nombresAtributos) {
        if (!(ATRIBUTOS[nombre] || []).includes(at)) errores.push(`Atributo no permitido "${at}" en <${nombre}>.`)
      }
    } else {
      cerradas[nombre] = (cerradas[nombre] || 0) + 1
    }
    e = reEtiqueta.exec(cuerpo)
  }
  for (const nombre of PERMITIDAS) {
    if ((abiertas[nombre] || 0) !== (cerradas[nombre] || 0)) errores.push(`Etiquetas <${nombre}> sin cerrar o sobrantes: ${abiertas[nombre] || 0} abiertas y ${cerradas[nombre] || 0} cerradas.`)
  }
  if (!h2.length) errores.push('El cuerpo no tiene subtítulos H2.')
  for (const p of parrafos) {
    const interior = p.interior.trim()
    if (!plano(interior)) avisos.push('Hay un párrafo vacío en el cuerpo.')
    else if (new RegExp('^<strong>[\\s\\S]*<\\/strong>$', 'i').test(interior) && contar(plano(interior)) < 90) avisos.push(`"${plano(interior)}" parece un subtítulo hecho con negrita: usa H2 o H3.`)
  }

  // Enlaces
  for (const b of bloques(cuerpo, 'a')) {
    const apertura = b.completo.slice(0, b.completo.indexOf('>') + 1)
    const href = (atributo(apertura, 'href') || '').trim()
    const target = (atributo(apertura, 'target') || '').toLowerCase()
    const rel = (atributo(apertura, 'rel') || '').toLowerCase().split(' ').filter(Boolean)
    const texto = plano(b.interior)
    const textoNorm = ' ' + soloPalabras(texto) + ' '
    if (!href || href === '#') errores.push(`El enlace "${texto}" no tiene destino.`)
    const GENERICOS = [' aqui ', ' aca ', ' clic ', ' click ', ' pincha ', ' ver mas ', ' leer mas ', ' este enlace ', ' link ']
    if (!texto || GENERICOS.some(g => textoNorm.includes(g)) || [' enlace ', ' mas informacion '].includes(textoNorm)) errores.push(`Texto de enlace genérico: "${texto}". Debe decir adónde lleva.`)
    const lower = href.toLowerCase()
    if (lower.startsWith('mailto:') || lower.startsWith('tel:')) continue
    const externo = lower.startsWith('http') && !DOMINIOS.includes(hostDe(lower))
    if (externo) {
      if (target !== '_blank' || !rel.includes('noopener')) errores.push(`El enlace externo "${texto}" debe llevar target="_blank" rel="noopener".`)
      if (rel.includes('noreferrer')) errores.push(`El enlace externo "${texto}" lleva noreferrer: quítalo para que el sitio de destino vea que la visita vino de teleton.cl.`)
      if (rel.includes('nofollow')) avisos.push(`El enlace externo "${texto}" lleva nofollow: quítalo si el destino es un sitio propio o de un aliado.`)
    } else if (target) {
      errores.push(`El enlace interno "${texto}" no debe abrirse en otra pestaña (quita target).`)
    }
  }

  // Horas, días relativos y tono
  const normal = ' ' + soloPalabras([f.bajada, plano(cuerpo), f.meta_descripcion, f.extracto].join(' ')) + ' '
  const horas = new RegExp('\\b([01]?\\d|2[0-3]):[0-5]\\d\\b').test([f.bajada, plano(cuerpo), f.meta_descripcion].join(' '))
  if (horas && !normal.includes(' hora de chile ')) errores.push('Hay horarios y no aparece "hora de Chile".')
  for (const r of [' hoy ', ' manana ', ' este fin de semana ', ' esta semana ', ' la proxima semana ']) {
    if (normal.includes(r)) avisos.push(`Aparece "${r.trim()}": revisa que vaya junto a la fecha completa.`)
  }
  for (const w of [' show ', ' shows ', ' espectaculo ', ' espectaculos ', ' funcion ', ' escenario ', ' gala ', ' fiesta ', ' concierto ', ' no te lo pierdas ']) {
    if (normal.includes(w)) avisos.push(`Revisa el tono: aparece "${w.trim()}" (la Teletón es una causa, no un espectáculo).`)
  }

  // Fechas con día de la semana
  revisarFechas([f.titulo_h1, f.titulo_seo, f.meta_descripcion, f.bajada, plano(cuerpo), f.extracto].join(' . '), errores, avisos)

  // Textos alternativos y etiquetas
  if (!alts.length) avisos.push('No hay textos alternativos: confirma si la nota lleva imágenes.')
  for (const a of alts) {
    const alt = String((a && a.alt) || '').trim()
    const imagen = (a && a.imagen) || 'sin nombre'
    if (!alt) errores.push(`La imagen "${imagen}" no tiene texto alternativo.`)
    else if (new RegExp('\\.(jpe?g|png|webp|gif)\\b', 'i').test(alt)) avisos.push(`El texto alternativo de "${imagen}" parece un nombre de archivo.`)
  }
  if (!Array.isArray(f.etiquetas) || !f.etiquetas.length) avisos.push('No hay etiquetas.')

  return {
    titulo_seo_caracteres: largoTitulo,
    titulo_seo_maximo: TMAX,
    meta_caracteres: largoMeta,
    meta_rango: `${MMIN} a ${MMAX}`,
    palabras_cuerpo: palabras,
    frase_clave: enFrase,
    errores,
    avisos,
  }
}
