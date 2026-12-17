# Privacidad y buenas prácticas

Teletón acompaña a niñas, niños y jóvenes con discapacidad y a sus familias. Sus historias y sus datos de salud son de lo más delicado que manejamos. Esta guía explica qué no pegar en Claude, quién más puede ver lo que pegas, cómo armar ejemplos y cómo publicar sin errores.

## Qué no pegar en Claude

Lo que pegas en una conversación sale de tu computador para que Claude lo procese, y queda en el historial de esa sesión. Una regla simple: si un dato sobre una persona no está ya publicado con autorización, no lo pegues. Reemplázalo por un marcador como [NOMBRE] y complétalo tú en WordPress.

Si usas una cuenta personal de Claude (Free, Pro o Max), revisa en Configuración > Privacidad la opción que permite usar tus conversaciones para mejorar los modelos y decide si la dejas activa.

### Datos de personas usuarias y sus familias

- Nombres, edades, diagnósticos, tratamientos, fotos, colegios, comunas, RUT, direcciones o teléfonos de niñas, niños y jóvenes que se atienden en Teletón, o de sus familias, si no están ya publicados y autorizados.
- Fichas clínicas, informes médicos o de rehabilitación, conversaciones con familias (por ejemplo, mensajes de WhatsApp) y notas internas de los institutos.
- Fotos o videos donde se reconozca a alguien sin una autorización publicada.

Si la historia ya está publicada en teleton.cl con autorización de la familia, puedes trabajar con ese texto publicado. Si todavía no se publica, trabaja con marcadores (mira los ejemplos más abajo).

En la nota, cuenta solo lo que prensa confirmó con la familia. Si Claude propone agregar un detalle de salud, una edad o una comuna que no está en tu texto, bórralo: los detalles no se amplían ni se inventan. Lo mismo vale para el texto alternativo de las fotos: describe lo que se ve, sin nombres ni diagnósticos que la nota no publica.

### Cuentas y contraseñas

- Contraseñas, códigos de verificación, claves de API, tokens y accesos de WordPress, Google, YouTube o redes sociales.
- Capturas de pantalla donde se vean correos, nombres de usuario o datos de cuentas. Recórtalas antes de pegarlas.

Claude no necesita tus contraseñas. Para wp-admin, Search Console, GA4 o YouTube Studio, usa Claude en Chrome con tu sesión ya iniciada ([claude-en-chrome.md](claude-en-chrome.md)). Si Claude llega a una pantalla de inicio de sesión, se detiene y te pide que entres tú.

### Datos de donantes

- Nombres, RUT, correos, teléfonos, montos o medios de pago de personas o empresas que donan, si no son públicos.
- Planillas o exportaciones de bases de datos de donantes, aunque sea "solo para ordenarlas".

Si necesitas un agradecimiento o un resumen, pídelo en términos generales o usa solo nombres y cifras que ya sean oficiales y públicos.

## Quién más puede ver lo que pegas

- Cualquier persona que pueda entrar a tu cuenta de Claude puede ver tus conversaciones y lo que pegaste en ellas. Escribe como si alguien más fuera a leerlo.
- Claude Code guarda el historial de tus sesiones en el computador donde trabajas. Si otra persona usa tu mismo usuario en ese computador, también puede llegar a verlo.
- Claude en Chrome usa las sesiones abiertas de ese navegador. En un computador compartido, cierra tus sesiones de WordPress, Google y YouTube al terminar. Y pídele a Claude solo lo necesario: no lo mandes a tu correo ni a sistemas con datos de personas.

## Ejemplos con casos ficticios

Para probar una skill, mostrarle a alguien cómo funciona o pedir ayuda con una nota que todavía no se publica, usa casos inventados y márcalos como FICTICIO. Nunca uses los datos de una persona real "solo para probar".

### Ejemplo 1: la historia de una joven en la Gira (FICTICIO)

No hagas esto: pegar el borrador completo con el nombre y apellido de la joven, su diagnóstico, su colegio y el teléfono de su mamá.

Haz esto:

```text
Ayúdame con el título SEO y la meta descripción de esta nota.
[NOMBRE], joven usuaria del Instituto Teletón de [CIUDAD], participa en la Gira Teletón [AÑO] en [CIUDAD].
No agregues detalles de salud: los completo yo en WordPress, solo con lo que prensa confirmó con la familia.
```

### Ejemplo 2: agradecer a quienes donaron (FICTICIO)

No hagas esto: pegar una planilla con nombres, correos y montos de donantes para que Claude elija a quiénes nombrar.

Haz esto:

```text
Escribe un párrafo breve de agradecimiento a las personas y empresas que donaron en la Teletón [AÑO].
Sin nombres ni montos. Si hace falta una cifra, deja [CIFRA OFICIAL] para completarla con el dato publicado.
```

### Ejemplo 3: revisar un borrador en WordPress (FICTICIO)

No hagas esto: escribirle a Claude tu usuario y tu contraseña de WordPress para que entre y publique.

Haz esto:

```text
Abre en Chrome esta nota en borrador: [URL DE EDICIÓN]. Ya inicié sesión en WordPress.
Revisa su SEO sin publicar ni cambiar nada: solo dime qué mejorar.
```

## Publicar solo con OK

- Claude no publica, no programa y no cambia una nota publicada sin el OK explícito de quien la firma o la edita. Un "se ve bien" no es un OK: tiene que ser claro, por ejemplo "publícala" o "sí, aplica los cambios".
- Antes de pedir el OK, muestra qué cambia: el texto de antes, el de después y el motivo de cada cambio.
- Si la nota la escribió prensa, se respetan su contenido, su orden y su voz. Cada cambio va con su razón (la frase clave, una búsqueda real o un dato que faltaba), y lo que se cambió por gusto vuelve a como estaba.
- Después de publicar, revisa la nota como la ve el público: en una ventana privada, sin sesión, y también en el celular. Si ves la versión anterior, puede ser una copia guardada del sitio: espera un rato y, si sigue igual, avisa al equipo web.

## Trabajar en borrador

- Pide a Claude que trabaje sobre un borrador o una copia. Si la nota ya está publicada, prepara los cambios aparte y aplícalos solo con OK.
- Antes de cambiar algo, guarda una copia del texto original para poder volver atrás.
- Revisa el borrador con la vista previa de WordPress.
- Trabaja una nota a la vez, con una revisión independiente antes de publicar. Lanzar muchos agentes en paralelo puede agotar el límite de uso y dejar trabajos a medias.

## Lo que aprendimos en el camino

- Verifica en el sitio publicado antes de dar algo por logrado: que la nota cargue, que el título y los enlaces funcionen y que se vea bien en el celular.
- No inventes datos. Si falta una hora, un lugar o un canal de transmisión, escribe "por confirmar" y actualízalo cuando sea oficial. Junto a cada horario, escribe "hora de Chile".
- Lo que dice una respuesta de IA, como las que muestra Google arriba de los resultados, se confirma con la fuente oficial o con producción antes de usarlo.
- Los resultados de Google y YouTube cambian según quién busca. Busca en una ventana privada, sin sesión, y no tomes tu pantalla como la de todo el mundo.
- Lee las cifras de GA4 como un mínimo: si el sitio pide aceptar cookies antes de medir, no cuenta a quienes no aceptan.
- Para los picos de búsqueda de un evento, las herramientas de pago de palabras clave sirven poco. Sirven más Search Console (lo que buscó la gente el año anterior) y Google Trends.

## Si algo del kit trae un dato que no debería

Este repositorio es público. Si encuentras en él el nombre o el correo de una persona real, un ID, una clave, una cifra interna o cualquier otro dato que no debería ser público:

1. No lo copies, no lo reenvíes y no le saques captura.
2. Avisa por el canal interno del equipo digital de Comunicaciones. Indica solo el archivo y la sección donde está.
3. Si no tienes ese canal, usa el reporte privado de GitHub: en este repositorio, abre la pestaña Security and quality (la del escudo) y elige Report a vulnerability. Escribe solo el archivo y la sección. No abras un issue: los issues son públicos. Si no ves ese botón, tampoco abras un issue: avisa por el canal interno.
4. Quien mantiene el kit lo saca del repositorio y de su historial. Si era una contraseña, una clave o un token, hay que cambiarlo de inmediato: borrarlo del repositorio no basta, porque alguien pudo copiarlo antes.
