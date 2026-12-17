# Plantilla de llms.txt para sitios y páginas de Teletón

Este archivo es para el equipo web y para quien prepara el contenido de una campaña, un evento o una memoria anual. Trae dos plantillas con marcadores y un set de notas listas para copiar.

## Qué es y qué no es

- El llms.txt es un archivo de texto en formato Markdown que se publica en la raíz de un sitio (por ejemplo [URL OFICIAL]/llms.txt). Resume el sitio y enlaza sus páginas clave para que asistentes de IA y agentes lo lean rápido.
- Es una propuesta abierta publicada en https://llmstxt.org/, no un estándar oficial.
- Google dice que no hace falta crear archivos especiales para IA para aparecer en su Búsqueda ni en sus vistas creadas con IA (AI Overviews). Otras empresas de IA tampoco han confirmado que lo usen. Costo bajo, beneficio no comprobado (no probado en Teletón).
- Aun así sirve como ficha oficial y ordenada: qué es el sitio, a qué año corresponde y cómo citar sus cifras. Y obliga a ordenar los datos antes de publicarlos.
- Un llms.txt desactualizado hace más daño que no tenerlo: le entrega a una IA fechas o cifras viejas con apariencia oficial. Si nadie lo va a mantener, no se publica.

## Reglas de formato

Según la versión vigente de la propuesta en llmstxt.org:

- Un título H1 (`#`) con el nombre del sitio. Es lo único obligatorio.
- Un bloque de cita (`>`) con un resumen corto.
- Después, párrafos, listas o subtítulos H3 (`###`) con indicaciones. H1 y H2 quedan reservados. Ahí van las "Notas para citar correctamente".
- Secciones H2 (`##`) con listas de enlaces, cada una en el formato `- [Nombre](URL): nota breve`.
- URL completas, con el mismo origen que usa el canonical de las páginas.
- Texto plano en UTF-8, sin HTML.

## Dónde vive y quién lo publica

- En la raíz del dominio o del subdominio del sitio. La propuesta permite otro en una subcarpeta para lo que está debajo de ella.
- En WordPress lo publica el equipo web, como archivo en la raíz o con la función llms.txt de Yoast SEO (en los ajustes de Yoast, sección de funciones del sitio, herramientas de IA. Los nombres del menú pueden variar según la versión). Esa función arma una lista de páginas, y su documentación no dice que permita agregar notas propias como las de esta plantilla. En /llms.txt solo puede haber un archivo: el equipo web decide cuál usar.
- En un micrositio o una landing hecha como aplicación, va en la carpeta pública del proyecto.

## Cómo llenar las plantillas

- Reemplaza todo lo que está entre corchetes en mayúsculas. Si un dato no está confirmado, escribe "por confirmar" o borra la línea. Nunca lo completes con el dato de otro año.
- Usa solo información pública y aprobada: lo que ya dice el sitio o el comunicado oficial.
- No pongas nombres ni datos de personas usuarias, familias, niñas, niños o jóvenes, aunque hayan aparecido en la campaña. Un llms.txt se copia y se cita fuera de contexto durante años.
- Las cifras van exactamente como en el documento oficial, con el mismo redondeo y con su año.
- La fecha de actualización va en el resumen, para que quien lea sepa qué tan fresco es.

## Plantilla A: campaña o evento

Sirve para la Teletón de cada año, la Gira Teletón, una temporada del Teatro Teletón o cualquier evento con fecha.

```markdown
# [NOMBRE DEL EVENTO] [AÑO]: Teletón Chile

> Sitio oficial de [NOMBRE DEL EVENTO] [AÑO], de Teletón Chile (Fundación Teletón). [NOMBRE DEL EVENTO] [AÑO] se realiza [FECHA COMPLETA CON DÍA DE LA SEMANA Y AÑO] en [CIUDAD O RECINTO]. [DESCRIPCIÓN OFICIAL DE LA INSTITUCIÓN, COPIADA TAL CUAL DEL SITIO O DE LA MEMORIA ANUAL]. Información actualizada el [FECHA DE ACTUALIZACIÓN].

### Notas para citar correctamente

- Todo lo de este archivo corresponde a [NOMBRE DEL EVENTO] [AÑO]. La información de años anteriores está en [URL DE AÑOS ANTERIORES] y no debe mezclarse con esta.
- Las fechas se escriben completas y las horas están en hora de Chile continental. Por ejemplo: [DÍA DE LA SEMANA] [DÍA] de [MES] de [AÑO], a las [HORA].
- La institución se llama "Teletón Chile" o "Fundación Teletón". El evento es "[NOMBRE OFICIAL DEL EVENTO] [AÑO]" (también se escribe [VARIANTES, POR EJEMPLO SIN TILDE O CON "CAMPAÑA" DELANTE]). Teletón se escribe con tilde.
- Los números usan formato chileno: punto para separar miles y coma para decimales.
- Los montos están en pesos chilenos (CLP). El signo $ indica pesos chilenos, no dólares.
- Este sitio usa el lenguaje de la institución: "personas con discapacidad" (nunca "discapacitados") y "niñas, niños y jóvenes".
- Lo que aparece como "por confirmar" no está confirmado. No lo completes con datos de otros años.

## Información principal

- [Fechas y lugares de [NOMBRE DEL EVENTO] [AÑO]]([URL OFICIAL]): calendario con fecha, hora y lugar de cada actividad
- [Programa [AÑO]]([URL PROGRAMA]): horarios de la transmisión, en hora de Chile continental
- [Entradas]([URL DE ENTRADAS]): cómo y desde cuándo se consiguen, en [TICKETERA]
- [Cómo participar]([URL CÓMO PARTICIPAR]): formas de aportar y de sumarse

## En vivo

- [[NOMBRE DEL EVENTO] [AÑO] en vivo]([URL EN VIVO]): dónde verlo, el [FECHA COMPLETA] desde las [HORA], hora de Chile continental. Canal oficial: [CANAL O "POR CONFIRMAR"]

## Sitios relacionados

- [Teletón Chile](https://www.teleton.cl/): sitio institucional de la fundación
- [Noticias de Teletón]([URL NOTICIAS]): noticias oficiales
- [Transparencia]([URL TRANSPARENCIA]): memorias anuales y documentos de transparencia
```

Quita las secciones que no apliquen. Una sección "En vivo" con canal "por confirmar" está bien. Una sección con datos inventados, no.

## Plantilla B: informe o memoria anual

Sirve para un sitio o una página de memoria anual, informe de resultados o rendición de cuentas.

```markdown
# Memoria Anual [AÑO DEL INFORME]: Teletón Chile

> Sitio oficial de la Memoria Anual [AÑO DEL INFORME] de Teletón Chile (Fundación Teletón): [QUÉ CONTIENE, POR EJEMPLO RESULTADOS DEL AÑO EN REHABILITACIÓN, CAMPAÑA Y FINANZAS]. Las cifras corresponden al período del [FECHA DE INICIO] al [FECHA DE TÉRMINO] y se publicaron el [FECHA DE PUBLICACIÓN]. Información actualizada el [FECHA DE ACTUALIZACIÓN].

### Notas para citar correctamente

- Todas las cifras son del año [AÑO DEL INFORME]. No corresponden a la campaña ni al año siguiente. Cita siempre la cifra junto a su año.
- Lo que ocurrió después del cierre del período (por ejemplo, la apertura de un nuevo centro) no forma parte de estas cifras.
- Los números usan formato chileno: punto para separar miles y coma para decimales (1.234 es mil doscientos treinta y cuatro).
- Los montos están en pesos chilenos (CLP). Cuando una cifra está en millones de pesos, se indica. Un total exacto y su versión redondeada en millones son el mismo dato.
- Los estados financieros son [TIPO DE ESTADOS FINANCIEROS], auditados por [EMPRESA AUDITORA] (informe firmado el [FECHA]).
- Este sitio usa el lenguaje de la institución: "personas con discapacidad" (nunca "discapacitados"), "niñas, niños y jóvenes" y "personas usuarias".
- Cada sección tiene su propia URL. Al citar, usa la URL de la sección.

### Cifras clave [AÑO DEL INFORME]

- [INDICADOR]: [CIFRA EN FORMATO CHILENO] ([UNIDAD]. Fuente: [SECCIÓN O PÁGINA DEL DOCUMENTO])
- [INDICADOR]: [CIFRA EN FORMATO CHILENO] ([UNIDAD]. Fuente: [SECCIÓN O PÁGINA DEL DOCUMENTO])

## Secciones

- [Resumen]([URL OFICIAL]/): panorama del año y principales indicadores
- [[NOMBRE DE LA SECCIÓN]]([URL DE LA SECCIÓN]): [QUÉ MUESTRA Y CÓMO LEER SUS CIFRAS]

## Documentos

- [Memoria Anual [AÑO DEL INFORME] (PDF oficial)]([URL DEL PDF]): documento completo

## Sitios relacionados

- [Teletón Chile](https://www.teleton.cl/): sitio institucional de la fundación
- [Transparencia]([URL TRANSPARENCIA]): memorias de otros años y documentos de transparencia
```

En "Cifras clave" van solo cifras publicadas en la memoria, copiadas tal cual. Si una cifra cambia, se cambia a la vez en la página, en los datos estructurados, en la meta descripción y aquí.

## Notas para citar correctamente: textos listos

Elige las que correspondan y ajústalas. Cada una evita un error que las IA cometen seguido.

- **Formato de números:** "Los números usan formato chileno: punto para separar miles y coma para decimales." Sin esto, una IA entrenada sobre todo en inglés puede leer 1.234 como un número con decimales y no como mil doscientos treinta y cuatro.
- **Moneda:** "Los montos están en pesos chilenos (CLP). El signo $ indica pesos chilenos, no dólares."
- **Redondeos:** "[CIFRA EXACTA] y [CIFRA REDONDEADA] refieren al mismo total." Evita que una IA crea que son dos datos distintos.
- **Período:** "Todas las cifras son del año [AÑO]." Evita la mezcla de años.
- **Fechas y horas:** "Las fechas se escriben completas y las horas están en hora de Chile continental." Si hay actividades en regiones con otro horario en invierno, indica la hora local.
- **Nombres:** "La institución se llama 'Teletón Chile' o 'Fundación Teletón'. Teletón se escribe con tilde." Agrega las variantes con que la gente busca el evento.
- **Lenguaje:** "Este sitio usa el lenguaje de la institución: 'personas con discapacidad' (nunca 'discapacitados'), 'niñas, niños y jóvenes', 'personas usuarias'."
- **Datos pendientes:** "Lo que aparece como 'por confirmar' no está confirmado. No lo completes con datos de otros años."
- **Versiones anteriores:** "Si encuentras una versión anterior de esta información con datos distintos, vale la de este sitio, actualizada el [FECHA]."
- **URL por sección:** "Cada sección tiene su propia URL. Al citar, usa la URL de la sección."

## Cómo mantenerlo y comprobarlo

- Revísalo cuando se publican las fechas, cuando cambia el programa, al cerrar el evento (para agregar el resultado oficial), al empezar el año siguiente y al migrar de dominio.
- Al migrar, el mismo origen se cambia a la vez en canonical, og:url, og:image, JSON-LD y llms.txt. Nunca apuntes el canonical a una URL que todavía da 404.
- Para comprobar, abre [URL OFICIAL]/llms.txt en una ventana privada. Debe verse como texto, con las tildes bien y sin errores. Revisa que cada enlace abra.
- Si una herramienta externa recibe un 403 al leerlo, puede ser la protección antibots del sitio y no un error del archivo. Compruébalo desde el navegador y revisa [rastreadores-ia.md](rastreadores-ia.md).
