# Ficha de entrega

La ficha es lo que recibe el periodista: todos los campos que se pegan en WordPress, agrupados para revisarlos de un vistazo (el orden de carga está en [checklist-wordpress-yoast.md](checklist-wordpress-yoast.md)), más la explicación de cada cambio. Con la ficha completa, cargar la nota es copiar y pegar campo por campo, y quien edita revisa de un vistazo que la frase clave esté donde debe.

Reglas para armarla:

- Cada campo va en su propio bloque de código, para copiarlo con un clic y sin que se cuelen formatos.
- Los conteos de caracteres se calculan con una herramienta, nunca a ojo.
- Si un campo no cambia respecto de prensa, se entrega igual y se anota «sin cambios».
- «Lo más importante» va siempre primero. Los errores de datos de la versión de prensa (por ejemplo, un día de la semana que no calza con la fecha) van ahí, aparte, no mezclados con los ajustes de SEO.
- Los campos se llaman igual que en el resultado del workflow (`slug`, `titulo_h1`, `titulo_seo`, `meta_descripcion`, `frase_clave`, `bajada`, `cuerpo_html`, `extracto`, `etiquetas`, `textos_alternativos`, `cambios_vs_prensa`, `cobertura`, `lo_mas_importante`), para pasar de uno a otro sin perder nada.

## Plantilla exacta

````markdown
# Ficha de entrega: [TEMA DE LA NOTA]

Preparada el [FECHA]. Base: versión de prensa del [FECHA Y HORA] (o «sin versión de prensa: redactada desde el tema con las fuentes verificadas»).
Frase clave elegida con: [Search Console / Google Trends / página de resultados en Chile / criterio editorial, sin datos de demanda].

## Lo más importante
- [Error de dato en la versión de prensa, cómo quedó y con qué fuente]
- [Dato por confirmar y quién lo confirma]
- [Decisión pendiente, por ejemplo qué hacer con la nota del año anterior]
(Si no hay nada: «Sin alertas».)

## 1. Slug
```text
[slug-de-la-nota]
```

## 2. H1 (título de la nota)
```text
[Título de la nota, sin punto final]
```

## 3. Título SEO (Yoast) · [N] caracteres
```text
[Título SEO con la frase clave al inicio, sin punto final]
```

## 4. Meta descripción (Yoast) · [N] caracteres
```text
[Meta descripción]
```

## 5. Frase clave (Yoast)
```text
[frase clave]
```

## 6. Bajada (texto plano)
```text
[Bajada]
```

## 7. Cuerpo (HTML para pegar en la pestaña «Texto» del editor)
```html
[HTML del cuerpo]
```

## 8. Extracto
```text
[Extracto]
```
Si la plantilla muestra el extracto sobre la foto o repite la bajada, déjalo vacío (revísalo en la vista previa).

## 9. Etiquetas
```text
[etiqueta 1], [etiqueta 2], [etiqueta 3]
```
Usa las que ya existen en WordPress, escritas igual.

## 10. Texto alternativo de cada imagen
| Imagen | Texto alternativo |
|---|---|
| [Imagen destacada: qué foto es] | [descripción de lo que se ve y su contexto] |

## 11. Cambios respecto de prensa (con su razón)
| Cambio (prensa → ficha) | Razón |
|---|---|
| «[texto de prensa]» → «[texto nuevo]» | [frase clave / búsqueda real con su fuente / dato verificado que faltaba / regla de redacción / exactitud] |

Sin cambios: [lo que se respetó tal cual].

## 12. Qué búsqueda cubre cada sección
| Sección | Búsquedas que responde (fuente) |
|---|---|
| [Primer párrafo] | «[búsqueda]», «[búsqueda]» ([Search Console / Otras preguntas de los usuarios / Trends]) |

## Alternativas de título SEO (opcional)
- «[Título SEO alternativo]» ([N] caracteres), con meta «[meta]» ([N] caracteres): [cuándo conviene]

## Verificación rápida
- [ ] Título SEO de [N] caracteres (máximo 60), empieza con la frase clave, sin punto final.
- [ ] Meta descripción de [N] caracteres (de 120 a 156), con la frase clave y el dato clave al comienzo.
- [ ] Frase clave también en el slug, en la meta, en la bajada o el primer párrafo, y en al menos un H2.
- [ ] Un solo H1 (el título). H1 y subtítulos sin punto final.
- [ ] Días de la semana comprobados en un calendario. Fecha completa con año en bajada, primer párrafo y preguntas frecuentes.
- [ ] Cada horario con «hora de Chile».
- [ ] Solo hechos verificados. Lo que falta está en «Lo más importante».
- [ ] Enlaces con texto que dice adónde llevan. Los que van a otros sitios se abren en otra pestaña (target="_blank" rel="noopener", sin noreferrer) y los de teleton.cl en la misma (sin target). Todos abiertos y funcionando.
- [ ] Sin rayas ni guiones largos o medios, sin palabras de espectáculo, Teletón con tilde, lenguaje inclusivo.
- [ ] HTML solo con p, h2, h3, ul, ol, li, strong y a. Bajada sin HTML.
- [ ] Texto alternativo en cada imagen informativa.
- [ ] Ninguna otra página del sitio usa esta frase clave en su título.
````

## Verificación rápida: cómo se hace

### La frase clave

- Al inicio del título SEO: el título empieza con la frase clave completa, en el mismo orden. Es lo que Yoast revisa y ayuda a que la persona reconozca su búsqueda al leer el resultado.
- También en: el slug, la meta descripción, la bajada o el primer párrafo, y al menos un H2. En esos lugares basta con que las palabras de la frase aparezcan juntas y de forma natural.
- Una sola frase clave por nota. Si dos páginas del sitio usan la misma frase en el título, compiten entre sí: propón a quien edita cuál debe ganar y, solo con su OK, cambia el título de la otra (ver `evento-recurrente`).

### El conteo de caracteres

- Cuenta con una herramienta: pídele a Claude que cuente cada campo. Claude usa el comando del paso 5 de [SKILL.md](SKILL.md), porque con el texto entre comillas dobles la terminal se come el «$5» de «$5.000» y las comillas internas, y el conteo sale corto. Cada letra con tilde cuenta como un carácter.
- Google no fija un máximo para el título: lo corta según el ancho de la pantalla ([documentación de Google sobre títulos](https://developers.google.com/search/docs/appearance/title-link)). Los 60 caracteres son el límite práctico del kit para que no se corte.
- La meta descripción tampoco tiene un máximo oficial y Google no siempre la usa. Entre 120 y 156 caracteres se ve completa en la mayoría de los casos y es el rango que pide Yoast.

### Lo demás

- Días de la semana: compruébalos con un calendario, uno por uno, aunque vengan de prensa.
- Enlaces: ábrelos todos. Lee solo el texto de cada enlace y pregúntate si se entiende adónde lleva.
- Rayas: busca «—» y «–» en todos los campos antes de entregar.

## Ejemplo FICTICIO

El evento, la ciudad, las fechas, las imágenes y las URLs de este ejemplo no existen. Los conteos sí están calculados.

````markdown
# Ficha de entrega: Corrida Inclusiva Puerto Ejemplo 2027

Preparada el [FECHA]. Base: versión de prensa del [FECHA Y HORA].
Frase clave elegida con: Search Console y página de resultados en Chile (datos ficticios).

## Lo más importante
- Error de dato en la versión de prensa: decía «sábado 17 de enero». El 17 de enero de 2027 es domingo y así lo dice la fuente oficial (sección 6.1). Confírmalo con producción antes de publicar.
- Por confirmar: hora de entrega de los números de corredor. No está en la fuente oficial, por eso no se incluyó.

## 1. Slug
```text
corrida-inclusiva-puerto-ejemplo-2027
```

## 2. H1 (título de la nota)
```text
Corrida Inclusiva Puerto Ejemplo 2027: inscripciones abiertas y gratuitas para todas las familias
```

## 3. Título SEO (Yoast) · 58 caracteres
```text
Corrida Inclusiva Puerto Ejemplo 2027: fecha e inscripción
```

## 4. Meta descripción (Yoast) · 149 caracteres
```text
La Corrida Inclusiva Puerto Ejemplo es el domingo 17 de enero de 2027 a las 10:00 (hora de Chile). Es gratis: revisa cómo inscribirte y el recorrido.
```

## 5. Frase clave (Yoast)
```text
corrida inclusiva Puerto Ejemplo
```

## 6. Bajada (texto plano)
```text
La Corrida Inclusiva Puerto Ejemplo 2027 será el domingo 17 de enero de 2027 a las 10:00 (hora de Chile). Es gratuita y pueden participar niñas, niños, jóvenes y personas adultas, con o sin discapacidad.
```

## 7. Cuerpo (HTML para pegar en la pestaña «Texto» del editor)
```html
<p>La <strong>Corrida Inclusiva Puerto Ejemplo 2027</strong> será el <strong>domingo 17 de enero de 2027 a las 10:00 (hora de Chile)</strong>, con partida en la costanera de Puerto Ejemplo. Es gratuita y la inscripción se hace en línea hasta el viernes 15 de enero de 2027.</p>
<h2>¿Cómo inscribirse en la Corrida Inclusiva Puerto Ejemplo?</h2>
<p>La inscripción se completa en el <a href="https://inscripciones.example.com/corrida-inclusiva" target="_blank" rel="noopener">formulario oficial de inscripción de la corrida</a>. Una misma persona puede inscribir a todo su grupo familiar.</p>
<h2>Recorridos y horarios</h2>
<ul>
<li><strong>Recorrido familiar de 3 km:</strong> partida a las 10:00 (hora de Chile).</li>
<li><strong>Recorrido adaptado de 1 km</strong>, plano y accesible para personas usuarias de silla de ruedas: partida a las 10:30 (hora de Chile).</li>
</ul>
<p>Revisa la <a href="https://mapas.example.com/costanera-puerto-ejemplo" target="_blank" rel="noopener">ubicación de la partida en el mapa (se abre en otra pestaña)</a> y los <a href="https://www.teleton.cl/corrida-inclusiva-puerto-ejemplo-2026/">resultados de la edición 2026 de la corrida</a>.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿La Corrida Inclusiva Puerto Ejemplo 2027 tiene costo?</h3>
<p>No. La Corrida Inclusiva Puerto Ejemplo 2027 es gratuita, pero requiere inscripción previa hasta el viernes 15 de enero de 2027.</p>
```

## 8. Extracto
```text
Corrida gratuita para todas las familias el domingo 17 de enero de 2027 en Puerto Ejemplo.
```
Si la plantilla muestra el extracto sobre la foto o repite la bajada, déjalo vacío (revísalo en la vista previa).

## 9. Etiquetas
```text
Corrida Inclusiva, Puerto Ejemplo, deporte adaptado
```
Usa las que ya existen en WordPress, escritas igual.

## 10. Texto alternativo de cada imagen
| Imagen | Texto alternativo |
|---|---|
| Imagen destacada: foto de la llegada en 2026 | Familias, entre ellas personas usuarias de silla de ruedas, cruzan la meta de la Corrida Inclusiva Puerto Ejemplo 2026 en la costanera |
| Afiche de la corrida 2027 | Afiche de la Corrida Inclusiva Puerto Ejemplo 2027: domingo 17 de enero de 2027, 10:00 hora de Chile, costanera de Puerto Ejemplo, inscripción gratuita |

## 11. Cambios respecto de prensa (con su razón)
| Cambio (prensa → ficha) | Razón |
|---|---|
| «Corrida Inclusiva: inscripciones abiertas» → H1 con «Corrida Inclusiva Puerto Ejemplo 2027» al inicio | La frase clave y el año al comienzo del título. «Gratuitas» responde a búsquedas como «corrida inclusiva gratis» (sección 2.1). |
| «este sábado 17 de enero» → «domingo 17 de enero de 2027» | El 17 de enero de 2027 es domingo (fuente oficial, sección 6.1). La fecha completa evita errores cuando la nota se lee días después. |
| «a las 10 de la mañana» → «a las 10:00 (hora de Chile)» | Regla de horarios: hora de Chile explícita. |
| «Inscríbete aquí» → «formulario oficial de inscripción de la corrida» | El texto del enlace debe decir adónde lleva. |
| Párrafo en negrita «Recorridos» → H2 «Recorridos y horarios» | Subtítulo real, que Google y los lectores de pantalla reconocen. |
| Nueva pregunta frecuente «¿La Corrida Inclusiva Puerto Ejemplo 2027 tiene costo?» | Búsqueda real «corrida inclusiva gratis» (sección 2.1) y el dato está en la fuente oficial (sección 6.1). |

Sin cambios: el orden de los párrafos y la descripción de los recorridos.

## 12. Qué búsqueda cubre cada sección
| Sección | Búsquedas que responde (fuente) |
|---|---|
| Bajada y primer párrafo | «corrida inclusiva puerto ejemplo», «cuándo es la corrida inclusiva» (Search Console) |
| H2 ¿Cómo inscribirse en la Corrida Inclusiva Puerto Ejemplo? | «inscripción corrida inclusiva» (Search Console) |
| H2 Recorridos y horarios | «corrida inclusiva horario», «recorrido corrida inclusiva» (búsquedas relacionadas de Google) |
| Pregunta frecuente sobre el costo | «corrida inclusiva gratis» (Search Console) |

## Alternativas de título SEO (opcional)
- «Corrida Inclusiva Puerto Ejemplo 2027: inscripción gratuita» (59 caracteres), con meta «Corrida Inclusiva Puerto Ejemplo 2027 es el domingo 17 de enero de 2027 a las 10:00 (hora de Chile), en la costanera. Inscripción gratuita y en línea.» (150 caracteres): conviene si en la página de resultados nadie destaca que es gratis.

## Verificación rápida
- [x] Título SEO de 58 caracteres (máximo 60), empieza con la frase clave, sin punto final.
- [x] Meta descripción de 149 caracteres (de 120 a 156), con la frase clave y el dato clave al comienzo.
- [x] Frase clave también en el slug, en la meta, en la bajada y el primer párrafo, y en el primer H2.
- [x] Un solo H1 (el título). H1 y subtítulos sin punto final.
- [x] Días de la semana comprobados en un calendario (17 de enero de 2027: domingo. 15 de enero de 2027: viernes). Fecha completa con año en bajada, primer párrafo y preguntas frecuentes.
- [x] Cada horario con «hora de Chile».
- [x] Solo hechos verificados. Lo que falta está en «Lo más importante».
- [x] Enlaces con texto que dice adónde llevan. Los que van a otros sitios se abren en otra pestaña (target="_blank" rel="noopener", sin noreferrer) y el de teleton.cl en la misma (sin target). Todos abiertos y funcionando.
- [x] Sin rayas ni guiones largos o medios, sin palabras de espectáculo, lenguaje inclusivo.
- [x] HTML solo con p, h2, h3, ul, ol, li, strong y a. Bajada sin HTML.
- [x] Texto alternativo en las dos imágenes.
- [x] Ninguna otra página del sitio usa esta frase clave en su título.
````
