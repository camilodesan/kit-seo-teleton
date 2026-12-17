---
name: investigar-busquedas
description: "Investiga cómo busca la gente un tema en Chile antes de escribir o actualizar una nota de teleton.cl, sin herramientas de pago. Usa las consultas reales de Search Console, Google Trends Chile, la página de resultados de Google en Chile sin personalización, las preguntas relacionadas, el Planificador de palabras clave, el buscador interno en GA4 y Bing Webmaster Tools. Entrega una tabla de intenciones con la frase clave, las variantes, las preguntas que hay que responder, cómo titular y qué búsquedas no vale la pena perseguir. Úsala cuando pidan 'cómo busca la gente esto', 'qué palabra clave uso', 'investiga las búsquedas de la gira', 'qué aparece en Google si busco esto', 'esta nota tiene impresiones pero no clics', 'qué preguntas debería responder la nota' o 'estudio de palabras clave'. Trae un workflow opcional con varios agentes y un escéptico que repite las búsquedas."
---

# Investigar búsquedas

Antes de escribir o actualizar una nota, averigua cómo busca la gente el tema en Chile y qué muestra hoy Google. Después tradúcelo en decisiones: frase clave, variantes, preguntas que la nota tiene que responder, cómo titular y qué no vale la pena perseguir. Todo con herramientas gratuitas.

## Cuándo usarla

- Antes de una nota nueva o de actualizar una que ya existe, sobre todo de eventos que se repiten: Gira Teletón, entradas para el Teatro Teletón o el cierre, el programa, la Teletón de cada año.
- Cuando una nota tiene muchas impresiones y pocos clics.
- Cuando hay dudas entre dos palabras ("entradas" o "boletos", con año o sin año, con tilde o sin tilde).
- No es para redactar (eso lo hace `nota-seo`) ni para saber por qué una URL no aparece en Google (`indexacion-y-medicion`).

## Qué pedirle al periodista

1. El tema o evento, y cómo lo nombra la institución.
2. La frase que cree que usa la gente, si tiene una.
3. La URL de la nota, si ya existe, y las de años anteriores sobre lo mismo.
4. El año de la edición que viene y, si las sabe, las fechas de las ediciones anteriores.
5. Si tiene acceso a Search Console, GA4, una cuenta de Google Ads o Bing Webmaster Tools, y si entra con su cuenta de Google de trabajo (no hace falta que escriba el correo).
6. La fecha de hoy, para armar los rangos.

Sin accesos igual se avanza con Trends y la página de resultados. Search Console queda como pendiente y se dice en la entrega.

## Antes de empezar

- Search Console, GA4, Google Ads y Bing Webmaster Tools piden sesión. Se leen con Claude en Chrome, en la ventana normal (no en incógnito) y con la cuenta de trabajo: pídele al periodista que lo confirme antes de leer. Las técnicas están en `docs/claude-en-chrome.md` del repositorio del kit.
- Google Trends y la página de resultados de Google no piden sesión: sirven Claude en Chrome o el navegador integrado de la app de escritorio.
- Si no hay navegador, pide capturas o que pegue las tablas. No adivines lo que no ves.
- teleton.cl responde con un desafío antibots a lo que no es un navegador (WebFetch, curl, validadores externos). Ese 403 no significa que Google no lo vea. Léelo con el navegador o usa los fragmentos del buscador.
- Si Google muestra una verificación antirrobots, no la resuelvas ni la esquives: detente y pide al periodista que siga a mano.
- Lee [vocabulario-de-busqueda.md](vocabulario-de-busqueda.md) para armar la lista de consultas: forma principal, sin tilde, con año, con ciudad y en forma de pregunta.

## Pasos

### 1. Search Console: lo que la gente ya escribe para llegar al sitio

Abre Rendimiento > Resultados de búsqueda, tipo Web. Search Console guarda solo los últimos 16 meses ([ayuda de Google](https://support.google.com/analytics/answer/13682862?hl=es)): si la edición anterior quedó fuera, anótalo y pregunta si alguien exportó esos datos. Los enlaces ya filtrados están en [trucos-de-url.md](trucos-de-url.md).

1. Consultas que contienen la palabra principal, en 16 meses. La tilde cambia la palabra: usa una expresión regular como `telet[oó]n` para captar las dos formas.
2. Consultas de la misma intención que no usan la palabra principal: filtra por las palabras de la intención (por ejemplo `online|transmisi|señal|donde ver` para la transmisión) y anota las que no la traen.
3. Pestaña Páginas: qué URL recibió cada grupo de consultas. Si dos URLs del sitio se reparten la misma búsqueda, hay canibalización (la resuelve `evento-recurrente`).
4. Pestaña Fechas con el rango de la edición anterior: cuándo empezó a subir, el día del peak y cuánto duró. Compara ventanas alineadas a los días del evento, no el mismo rango del calendario, porque la fecha cambia cada año. Si no tienes las fechas de esa edición, búscalas antes en prensa o en la fuente oficial y anota la URL.
5. Separa por dispositivo (en los días del evento la mayoría llega desde el celular) y por país (las Teletones de otros países suman impresiones que no son de Chile).
6. Lee todas las filas: la tabla muestra 10, pero el informe carga hasta 1.000. Cambia las filas por página abajo a la derecha.
7. Marca las consultas con muchas impresiones y pocos clics. No cambies el título todavía: primero pasa por el paso 3.
8. Si la propiedad muestra el filtro de consultas de marca, úsalo para ver las búsquedas que no nombran a Teletón (no probado en Teletón).

Sin Search Console: GA4 > Página de destino filtrada por la palabra, con fuente/medio y fecha (enlace en trucos-de-url.md). Muestra páginas, no consultas.

### 2. Google Trends Chile: cuándo sube y qué variantes se usan

1. Abre Trends con `geo=CL` y un rango por año: cada edición anterior y el año en curso hasta hoy (enlaces en trucos-de-url.md).
2. Anota en qué semana empieza a subir cada año, el peak y cuánto antes del evento ocurre. Eso define cuándo publicar.
3. Compara variantes: con y sin tilde, con año, con ciudad, con "en vivo". Trends cuenta cada forma escrita como una búsqueda distinta ([ayuda de Google](https://support.google.com/trends/answer/4359582?hl=es)): compáralas por separado o súmalas uniéndolas con `+`.
4. Mira "Consultas relacionadas" (principales y en aumento) e "Interés por subregión", útil para una gira por ciudades.
5. Los valores van de 0 a 100 y son relativos al punto más alto del gráfico. Un término con muy pocas búsquedas aparece en 0 ([ayuda de Google](https://support.google.com/trends/answer/4365533?hl=es)). No son cantidades de búsquedas: no los escribas como si lo fueran.
6. Si responde "demasiadas solicitudes" (error 429), espera y reintenta. No abras muchos enlaces seguidos.

### 3. La página de resultados real de Chile

1. Busca cada consulta principal y las variantes clave agregando `&gl=cl&pws=0` a la URL de búsqueda de Google (y `&hl=es-419` para la interfaz en español). `gl=cl` pide los resultados como se ven en Chile y `pws=0` pide resultados sin personalización: es un parámetro de uso habitual que Google no documenta. Google ofrece además el enlace "Probar sin personalización" al pie de los resultados ([ayuda de Google](https://support.google.com/websearch/answer/12412910?hl=es)).
2. Si puedes, mírala también en tamaño de celular: ahí ocurre la mayoría de las búsquedas.
3. Anota:
   - Quién aparece arriba: qué URL del sitio (¿la del año en curso o la del anterior?), medios, la ticketera, enciclopedias, redes, YouTube o la Teletón de otro país.
   - Cómo titulan los que salen arriba. Patrón real de los medios: "Gira Teletón [AÑO]: fechas, ciudades y artistas".
   - Qué formato gana: lista, calendario, galería, video, transmisión en vivo.
   - "Otras preguntas de los usuarios" y "Búsquedas relacionadas", textuales.
   - La vista creada con IA: si aparece, qué fuentes cita y si el sitio está entre ellas. Lo que dice no es fuente: una fecha o un nombre que salga de ahí se confirma con prensa o con la fuente oficial antes de usarlo.
   - Carrusel de videos, Noticias principales, anuncios o mapa: todo lo que empuja el primer resultado web hacia abajo.
4. Espacia las búsquedas y prioriza las principales. Muchas búsquedas seguidas desde un navegador automatizado disparan la verificación antirrobots.
5. Una captura no prueba una posición: los resultados cambian por persona, lugar, hora y dispositivo. La posición se confirma en Search Console.
6. Copia y mejora: decide qué tiene el mejor resultado y qué le falta (datos más completos, horario en texto, mapa, preguntas, enlaces internos). Deja escrito qué referencia usaste y cuál es la mejora.

### 4. Planificador de palabras clave (Google Ads)

Solo si existe una cuenta de Google Ads de la institución y quien la administra está de acuerdo. Avísale antes de entrar.

1. En el menú Herramientas, abre Planificador de palabras clave ([ayuda de Google](https://support.google.com/google-ads/answer/7337243?hl=es)). "Descubre nuevas palabras clave" da ideas a partir de palabras o de una URL. "Consulta el volumen de búsquedas y las previsiones" sirve para una lista.
2. Elige ubicación Chile e idioma español. Mira el detalle por mes: el promedio mensual se calcula sobre 12 meses ([ayuda de Google](https://support.google.com/google-ads/answer/3022575?hl=es)) y esconde el peak de un evento de pocos días.
3. En cuentas con poca inversión solo muestra rangos (por ejemplo, "de 1 mil a 10 mil"). Sirven para comparar variantes, no como cifra.
4. El Planificador junta las variantes cercanas (con y sin tilde, singular y plural) bajo un mismo número. Para saber cuál escribe la gente, manda Search Console.
5. Descarta las ideas de otros países (las Teletones de México o Perú) e ignora las columnas de pujas y competencia: son datos de anuncios.
6. **Advertencia:** al entrar, Google Ads puede proponer crear una campaña o dejar un borrador. No guardes, no agregues palabras a grupos de anuncios y no actives nada. Si quedó un borrador, avísale a quien administra la cuenta y no lo borres tú.

### 5. Buscador interno del sitio en GA4

1. Abre el informe Eventos > `view_search_results` con la dimensión "Término de búsqueda" (enlace en trucos-de-url.md). Funciona si la medición mejorada de búsquedas está activa ([ayuda de Google](https://support.google.com/analytics/answer/9216061?hl=es)). WordPress busca con `?s=`, que GA4 reconoce.
2. Muestra lo que la gente no encuentra en el sitio: horarios, la cuenta para donar, sedes, entradas.
3. Los informes estándar conservan los años anteriores. Las Exploraciones solo guardan lo que permite la conservación de datos, de 2 o 14 meses ([ayuda de Google](https://support.google.com/analytics/answer/7667196?hl=es)).
4. **Privacidad:** los términos pueden traer nombres, RUT o correos. Resume patrones ("buscan la cuenta para donar") y nunca copies términos que identifiquen a alguien.

### 6. Bing Webmaster Tools

Si el sitio está registrado y tienes acceso (no probado en Teletón), revisa el rendimiento de búsqueda (las consultas con que llegan desde Bing), la investigación de palabras clave y los vínculos que apuntan al sitio y a los sitios que salen arriba ([blog oficial de Bing](https://blogs.bing.com/webmaster/August-2024/Bing-Webmaster-Tools-or-Google-Search-Console-A-Comparison)). Bing se usa mucho menos que Google en Chile: sirve para descubrir variantes, preguntas y enlaces, no para decidir volúmenes.

### 7. Verificación escéptica

Antes de entregar, intenta refutar cada hallazgo:

- ¿La consulta está en Search Console, o solo en una sugerencia o en Trends?
- ¿La URL que dices que aparece existe y dice eso? Ábrela.
- ¿La posición está confirmada en Search Console o es una captura?
- ¿Las fechas de ediciones anteriores salen de la fuente oficial o de prensa con URL?
- ¿El dato viene de la vista creada con IA? Entonces no vale hasta confirmarlo.
- ¿Comparaste ventanas alineadas a los días del evento?

Lo que no puedas confirmar con una URL, una tabla o una captura propia sale de la entrega o pasa a "Lo que no pude verificar".

## Qué entregar

Usa este formato. Las filas de la tabla son un ejemplo FICTICIO con marcadores: reemplázalas por lo que encuentres.

```markdown
## Búsquedas sobre [TEMA]
Consultado el [FECHA] en: Search Console ([RANGO]), Google Trends Chile ([RANGOS]), resultados de Google Chile sin personalización [y lo demás que se usó].

### En corto
- Frase clave: [FRASE]. Va en el título SEO, el H1, el slug y el primer párrafo.
- Publicar antes de [FECHA]: la búsqueda empieza a subir [CUÁNDO].
- No perseguir: [BÚSQUEDA], porque [RAZÓN].

### Tabla de intenciones
| Intención | Cómo lo busca la gente | Otras formas | Quién aparece hoy | Decisión | Fuente |
|---|---|---|---|---|---|
| Saber fechas y ciudades | gira teleton [AÑO] | gira teletón [AÑO], gira teleton | [quién] | Frase clave principal | Search Console y Trends |
| Saber cuándo pasa por su ciudad | gira teleton [CIUDAD] | [otras formas] | [quién] | Un subtítulo H2 por ciudad, con fecha y lugar | Search Console |
| Comprar entradas | entradas teleton [AÑO] | [otras formas] | [TICKETERA] primero | No perseguir la compra: responder cómo y cuándo, y enlazar a la boletería oficial | Resultados de Google |

### Preguntas que la nota tiene que responder
1. [PREGUNTA] (respuesta confirmada: [DATO Y FUENTE], o pendiente)

### Cómo titular
- Así titulan los que salen arriba: [PATRÓN]
- Palabras que deben ir en el título: [PALABRAS]
- Mejora frente a la competencia: [MEJORA CONCRETA]

### Término editorial y término buscado
[Si la institución usa otra palabra, dónde va cada una]

### Lo que no pude verificar
- [...]
```

- Una fila por intención, no por consulta. "Cómo lo busca la gente" es la forma más común según Search Console, casi siempre sin tilde. Si no hubo Search Console, dilo y usa Trends y los resultados.
- Decisión posible: frase clave principal, variante en título SEO o meta descripción, subtítulo H2, pregunta frecuente (H2 con la respuesta en la primera frase), mencionar sin perseguir, no perseguir u otra página del sitio.
- Sin cifras absolutas en la tabla. Si una cifra justifica una decisión, va en el texto con su fuente y fecha, y solo para uso interno.
- El título, la meta y la nota los escribe `nota-seo` a partir de esta entrega.

## Reglas de oro

1. **No inventes** volúmenes, posiciones, fechas ni consultas. Cada dato lleva su fuente y fecha. Si no hay dato, escribe "sin dato".
2. **Los resultados son personalizados.** Una captura o una búsqueda tuya no prueba una posición: confírmala en Search Console.
3. **No hacen falta herramientas de pago.** Search Console, Trends, la página de resultados, el Planificador, GA4 y Bing alcanzan. Si alguien tiene una herramienta SEO de pago, úsala como apoyo y nunca como fuente única: sus volúmenes son estimaciones mensuales y suelen no mostrar las variantes con año ni el peak de un evento de pocos días.
4. **CTR bajo (pocos clics por cada vez que la nota aparece) con muchas impresiones:** mira la página de resultados antes de cambiar el título. Si arriba hay videos, vista creada con IA, la ticketera o anuncios, el título no lo arregla. La palanca es el formato (fotos, video, en vivo) o aceptar que esa búsqueda la ocupa otro. Las búsquedas por nombre propio (del evento, del programa) reciben más clics: usa ese nombre exacto.
5. **Término editorial frente a término buscado:** si la palabra de la institución no es la que más busca la gente, déjala en el cuerpo y suma la buscada en el título SEO, la meta y, si calza, una pregunta. Nunca uses un término peyorativo ni contrario al lenguaje inclusivo de la institución, aunque se busque más.
6. **Elige por volumen, intención y formato.** Una búsqueda casi sin volumen no justifica una nota propia: se responde dentro de la nota principal. Una palabra con varios significados confunde. Si Google premia fotos o video, una nota de solo texto no recibirá clics.
7. **Copia y mejora lo que ya funciona**, y deja escrito cuál fue la referencia y cuál la mejora.
8. **Una búsqueda, una página:** cada intención tiene una sola URL del sitio que debe ganarla.
9. **Las cifras de Search Console y GA4 son internas.** Úsalas para decidir, pero no las pegues en notas, redes ni documentos públicos. Nunca copies datos de pacientes o familias que aparezcan en búsquedas o tablas.
10. **Esta skill no toca WordPress.** Lo que salga se aplica con `nota-seo` en un borrador, con el OK de quien edita o firma. Ningún dato se afirma sin confirmación de prensa o de la fuente oficial.

## Errores frecuentes

- Entrar a Search Console con una cuenta personal o a la propiedad equivocada (prefijo de URL o dominio) y concluir que "no hay datos".
- Comparar el mismo rango del calendario entre años cuando el evento cambió de fecha.
- Investigar solo la forma con tilde, cuando la mayoría escribe sin tilde.
- Leer solo las 10 primeras filas.
- Tomar un rango del Planificador, o su promedio de 12 meses, como la demanda del día del evento.
- Perseguir una búsqueda que ocupan la ticketera, un medio grande o la Teletón de otro país.
- Usar fechas o nombres que salieron de la vista creada con IA.
- Cambiar un título por CTR bajo sin mirar la página de resultados.
- Publicar tarde: si la nota del año sale después del anuncio, la búsqueda "[evento] [AÑO]" la ocupan los medios y los homónimos de otros países.

## Con varios agentes o sin ellos

[workflow-serp-y-demanda.js](workflow-serp-y-demanda.js) hace una investigación más amplia. Es opcional: ofrécelo como "revisión profunda con varios agentes" y úsalo solo si el periodista lo pide o lo acepta. Estudia la página de resultados de cada consulta principal y Google Trends (de a uno en el navegador, para no disparar la verificación antirrobots de Google) y, en paralelo, las variantes y las fechas públicas de cada edición anterior. Cada informe pasa por un escéptico que repite las búsquedas y refuta lo que no puede confirmar con una URL. Al final, una síntesis arma la tabla de intenciones solo con lo confirmado.

No lee Search Console, GA4, Google Ads ni Bing Webmaster Tools, porque piden la sesión de la persona. Haz antes los pasos 1, 4, 5 y 6 en la conversación y pásalos en `datos_propios`.

```js
Workflow({
  scriptPath: "<carpeta de esta skill>/workflow-serp-y-demanda.js",
  args: {
    evento: "Gira Teletón",
    consultas_principales: ["gira teleton [AÑO]", "gira teleton"],
    variantes: ["gira teletón [AÑO]", "gira teleton [CIUDAD]", "cuando es la gira teleton"],
    anios: ["[AÑO - 2]", "[AÑO - 1]"],
    anio_actual: "[AÑO]",
    fecha_hoy: "[AAAA-MM-DD]",
    sitio: "teleton.cl",
    fuentes_oficiales: ["https://www.teleton.cl/"],
    datos_propios: "[texto pegado o ruta del archivo con lo de Search Console, GA4 y el Planificador]",
    navegador: "integrado"
  }
})
```

- La carpeta de esta skill es la que Claude Code muestra al cargarla.
- `evento` va sin año (por ejemplo, "Gira Teletón"): el script agrega el año de cada edición. En las consultas y las variantes sí va el año, como lo escribe la gente.
- `navegador` puede ser "integrado" (el navegador de la app de escritorio), "chrome" (Claude en Chrome, que abre pestañas propias en el Chrome de la persona) o "ninguno". Con "ninguno" solo usa WebSearch, que no muestra los resultados de Chile ni Trends, y lo deja anotado en pendientes. Elige según dónde corre Claude Code: "integrado" solo en la app de escritorio. En la terminal usa "chrome" si Claude en Chrome está conectado, y si no, "ninguno".
- Con el resultado, arma la entrega con el formato de arriba y suma lo de Search Console.

Sin Workflow:

- Paso a paso: si no tienes las fechas de las ediciones anteriores, búscalas primero en prensa o en la fuente oficial y anota la URL de cada una (sirven para comparar ventanas alineadas al evento). Después haz tú los pasos 2 y 3, y termina con el paso 7.
- Con subagentes: lanza un subagente por consulta principal (página de resultados), uno para las variantes, uno para Trends y uno por edición anterior (fechas), con las instrucciones de las funciones `promptResultados`, `promptVariantes`, `promptTrends` y `promptFechas` del script. Los que usan el navegador van de a uno, para no repetir búsquedas en Google al mismo tiempo. Cuando vuelvan, lanza un subagente escéptico por informe (función `promptVerificar`) con la orden de refutar todo lo que no pueda confirmar con una URL. Usa solo lo que resista.

## Archivos de apoyo

- [vocabulario-de-busqueda.md](vocabulario-de-busqueda.md): cómo escribe la gente cuando busca a Teletón y sus eventos, erratas frecuentes e intenciones fáciles y difíciles de ganar.
- [trucos-de-url.md](trucos-de-url.md): enlaces de Search Console, GA4, Google Trends y Google ya filtrados, y las referencias oficiales.
- [workflow-serp-y-demanda.js](workflow-serp-y-demanda.js): el workflow opcional.
- Otras skills del kit: `nota-seo` (redactar con estas decisiones), `revisar-nota`, `evento-recurrente` (URL por año, cuándo publicar), `seo-en-vivo` (búsquedas "en vivo" y YouTube), `visibilidad-ia` (vistas creadas con IA y asistentes) e `indexacion-y-medicion` (Search Console, GA4 y cómo leer cifras).
- En el repositorio del kit: `docs/claude-en-chrome.md` (cómo leer Search Console, GA4 y Trends con el navegador) y `docs/privacidad-y-buenas-practicas.md`.
