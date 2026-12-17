# Trucos de URL para abrir informes ya filtrados

Search Console, GA4 y Google Trends guardan el estado del informe en la dirección de la página (la URL). Si armas la URL con los filtros puestos, el informe se abre listo, sin clics, y puedes repetir la misma consulta cada temporada.

**Importante:** son parámetros observados en la interfaz, no una función documentada por Google. Pueden cambiar sin aviso. Si un enlace no aplica el filtro, ponlo a mano una vez en el informe y copia la URL que queda: esa es la versión vigente.

Cómo usarlos:

- Reemplaza lo que va entre corchetes: [PROPIEDAD], [PALABRA], [AAAAMMDD], [AÑO], [ID DE CUENTA], [ID DE PROPIEDAD], [SLUG], [CONSULTA].
- Dentro de una URL, algunos caracteres se escriben en código: espacio `%20`, á `%C3%A1`, é `%C3%A9`, í `%C3%AD`, ó `%C3%B3`, ú `%C3%BA`, ñ `%C3%B1`, `|` es `%7C`, `[` es `%5B`, `]` es `%5D`, `:` es `%3A`, `/` es `%2F`, `"` es `%22`, `,` es `%2C`, `=` es `%3D`, `&` es `%26`, `+` es `%2B`. Lo más simple es pedirle a Claude que arme el enlace: "arma el enlace de Search Console con las consultas que contienen gira, por página, en 16 meses".
- Después de abrir el enlace, confirma que el filtro aparezca aplicado arriba del gráfico.
- Los IDs de cuenta y de propiedad son privados: no pegues URLs completas en documentos públicos ni en este repositorio.

## Search Console

Informe Rendimiento > Resultados de búsqueda. Base:

```
https://search.google.com/search-console/performance/search-analytics?resource_id=[PROPIEDAD]
```

[PROPIEDAD] depende del tipo de propiedad:

- De dominio: `sc-domain%3A[dominio]`, por ejemplo `sc-domain%3Ateleton.cl`.
- De prefijo de URL: la URL codificada, por ejemplo `https%3A%2F%2Fwww.teleton.cl%2F`.

Lo más seguro es abrir Rendimiento en tu Search Console y copiar el comienzo de la URL hasta el valor de `resource_id`.

| Parámetro | Qué hace | Ejemplo |
|---|---|---|
| `num_of_months=16` | Rango máximo: 16 meses | `num_of_months=16` |
| `start_date` y `end_date` | Rango exacto, en formato AAAAMMDD | `start_date=[AAAAMMDD]&end_date=[AAAAMMDD]` |
| `query=*texto` | Consultas que contienen el texto | `query=*gira` |
| `query=~regex` | Consultas que coinciden con una expresión regular (sintaxis RE2) | `query=~telet%5Bo%C3%B3%5Dn` (es `telet[oó]n`) |
| `page=*texto` | Páginas cuya URL contiene el texto, por ejemplo parte del slug | `page=*gira-teleton` |
| `page=!URL` | Una página exacta | `page=!https%3A%2F%2Fwww.teleton.cl%2Fgira-teleton-2024%2F` |
| `page=~regex` | Páginas que coinciden con una expresión regular | `page=~gira-teleton-20` |
| `breakdown=` | Pestaña que se abre abajo: `query`, `page`, `date`, `device` o `search_appearance` | `breakdown=page` |
| `metrics=` | Muestra las cuatro métricas | `metrics=CLICKS%2CIMPRESSIONS%2CCTR%2CPOSITION` |
| `search_type=IMAGE` | Resultados de Imágenes en vez de Web | `search_type=IMAGE` |

Notas:

- La tabla muestra 10 filas. Abajo a la derecha puedes elegir más filas por página (hasta 500), y el informe carga hasta 1.000 filas: con Claude en Chrome se pueden leer todas.
- Search Console usa la sintaxis RE2 para las expresiones regulares y omite las consultas anonimizadas, así que la suma de las filas no da el total del gráfico ([ayuda de Google](https://support.google.com/webmasters/answer/17011165?hl=es)).
- Va un solo filtro de consultas a la vez. Para encontrar "la misma intención sin la palabra principal", filtra con una expresión regular de las palabras de la intención y lee en la tabla las filas que no traen la palabra principal.
- Mira por separado celular y computador (las posiciones cambian mucho) y Chile frente a otros países (las impresiones de otros países bajan el CTR, el porcentaje de clics).
- Si entras a Google con la cuenta que administra el sitio, a veces aparece sobre los resultados un recuadro con datos de Search Console de los últimos días para esa búsqueda.
- Search Console tiene el "Informe de rendimiento de IA generativa (Búsqueda)": clics, impresiones y CTR en las vistas creadas con IA y el Modo IA, por página, país, fecha y dispositivo. No muestra las consultas, así que sirve para saber qué páginas aparecen ahí, no cómo busca la gente. Puede no aparecer si el sitio tiene pocas impresiones en esas funciones ([ayuda de Google](https://support.google.com/webmasters/answer/16984139?hl=es)). Cómo usarlo está en la skill `visibilidad-ia`.
- Para pedir indexación usa la barra "Inspeccionar URL" de arriba: la URL directa de inspección no funcionó. El detalle está en la skill `indexacion-y-medicion`.

### Recetas de Search Console

Todas parten de la base con tu [PROPIEDAD].

1. Consultas que contienen la palabra principal, por página, en 16 meses:

   ```
   https://search.google.com/search-console/performance/search-analytics?resource_id=[PROPIEDAD]&num_of_months=16&query=*[PALABRA]&breakdown=page&metrics=CLICKS%2CIMPRESSIONS%2CCTR%2CPOSITION
   ```

   Cambia `breakdown=page` por `breakdown=query` para ver las consultas.

2. La misma intención sin la palabra principal. Ejemplo para la transmisión (`online|transmisi|señal|donde ver`):

   ```
   https://search.google.com/search-console/performance/search-analytics?resource_id=[PROPIEDAD]&num_of_months=16&query=~online%7Ctransmisi%7Cse%C3%B1al%7Cdonde%20ver&breakdown=query
   ```

3. Curva diaria de la edición anterior. Usa una ventana alineada al evento de ese año, por ejemplo desde dos semanas antes hasta una semana después:

   ```
   https://search.google.com/search-console/performance/search-analytics?resource_id=[PROPIEDAD]&start_date=[AAAAMMDD]&end_date=[AAAAMMDD]&query=*[PALABRA]&breakdown=date
   ```

4. Todas las consultas de una nota del año anterior:

   ```
   https://search.google.com/search-console/performance/search-analytics?resource_id=[PROPIEDAD]&num_of_months=16&page=!https%3A%2F%2Fwww.teleton.cl%2F[SLUG]%2F&breakdown=query
   ```

5. Las mismas consultas por dispositivo: agrega `&breakdown=device` en vez de `query`.

## GA4: informes estándar

Base:

```
https://analytics.google.com/analytics/web/#/a[ID DE CUENTA]p[ID DE PROPIEDAD]/reports/explorer?params=[PARÁMETROS]&r=[ID DE INFORME]
```

No necesitas buscar los IDs: abre cualquier informe en tu GA4 y copia la URL hasta `/reports/`. Lo demás se agrega detrás.

### IDs de informe (`r=`)

| ID | Informe |
|---|---|
| `landing-page` | Página de destino |
| `top-events` | Eventos |
| `lifecycle-traffic-acquisition-v2` | Adquisición de tráfico (sesiones por fuente o medio) |
| `lifecycle-user-acquisition-v2` | Adquisición de usuarios |

### Parámetros dentro de `params=`

Van uno detrás de otro, separados por `%26`, y cada `=` se escribe `%3D`.

| Parámetro | Qué hace |
|---|---|
| `_u.date00=AAAAMMDD` | Fecha de inicio |
| `_u.date01=AAAAMMDD` | Fecha de término |
| `_r.explorerCard..filterTerm=texto` | Lo que escribirías en el buscador de la tabla |
| `_r.explorerCard..seldim=["dim1","dim2"]` | Dimensión principal y secundaria, en formato JSON |
| `_r.explorerCard..rowsPerPage=250` | Hasta 250 filas, en vez de 10 |
| `_r.explorerCard..startRow=0` | Empieza en la primera fila |

Dimensiones probadas: `landingPageMinusQueryString` (página de destino sin parámetros), `sessionSourceMedium` (fuente o medio de la sesión), `city` (ciudad), `date` (fecha), `month` (mes), `eventName` (nombre del evento) y `searchTerm` (término de búsqueda).

### Recetas de GA4

1. Páginas de destino que contienen la palabra, con 250 filas, en el rango del evento anterior:

   ```
   https://analytics.google.com/analytics/web/#/a[ID DE CUENTA]p[ID DE PROPIEDAD]/reports/explorer?params=_u.date00%3D[AAAAMMDD]%26_u.date01%3D[AAAAMMDD]%26_r.explorerCard..filterTerm%3D[PALABRA]%26_r.explorerCard..rowsPerPage%3D250%26_r.explorerCard..startRow%3D0&r=landing-page
   ```

2. Lo mismo con fuente o medio como segunda dimensión: agrega dentro de `params=` el texto `%26_r.explorerCard..seldim%3D%5B%22landingPageMinusQueryString%22%2C%22sessionSourceMedium%22%5D`.

3. Buscador interno del sitio (qué escriben los lectores en el buscador de teleton.cl):

   ```
   https://analytics.google.com/analytics/web/#/a[ID DE CUENTA]p[ID DE PROPIEDAD]/reports/explorer?params=_u.date00%3D[AAAAMMDD]%26_u.date01%3D[AAAAMMDD]%26_r.explorerCard..filterTerm%3Dview_search_results%26_r.explorerCard..rowsPerPage%3D250&r=top-events
   ```

   Después agrega "Término de búsqueda" como segunda dimensión con el botón "+" de la tabla. Los términos pueden traer nombres, RUT o correos: resume patrones y no copies términos que identifiquen a alguien.

Notas:

- Si dos dimensiones en `seldim` rompen el informe, deja una y agrega la segunda con el botón "+" de la tabla.
- Los informes estándar conservan los años anteriores completos. Las Exploraciones dependen de la conservación de datos, de 2 o 14 meses ([ayuda de Google](https://support.google.com/analytics/answer/7667196?hl=es)): conviene que quien administra GA4 la deje en 14 meses.
- Con banner de cookies, GA4 muestra un piso y no el total. Las cifras de hoy y de ayer son provisorias por uno o dos días.
- Con Claude en Chrome, `get_page_text` lee las tablas de los informes estándar. Otras técnicas están en `docs/claude-en-chrome.md` del repositorio del kit.

## Google Trends

Base:

```
https://trends.google.com/trends/explore?geo=CL&hl=es&date=[RANGO]&q=[TÉRMINO]
```

| Rango (`date=`) | Qué muestra |
|---|---|
| `today%2012-m` | Últimos 12 meses, por semana |
| `today%205-y` | Últimos 5 años, por semana |
| `today%203-m` | Últimos 3 meses, por día |
| `now%207-d` | Última semana, por hora |
| `all` | Desde 2004, por mes |
| `AAAA-MM-DD%20AAAA-MM-DD` | Un rango exacto, por ejemplo un año calendario |

- **Comparar términos:** sepáralos con coma en `q=`, por ejemplo `q=gira%20teleton,gira%20telet%C3%B3n`. Compara pocos a la vez para que el gráfico se lea.
- **Sumar variantes en una sola línea:** únelas con `+` (en la URL, `%20%2B%20`), por ejemplo `q=gira%20teleton%20%2B%20gira%20telet%C3%B3n`. Trends cuenta cada forma escrita como una búsqueda distinta ([ayuda de Google](https://support.google.com/trends/answer/4359582?hl=es)).
- **Búsquedas en YouTube:** agrega `&gprop=youtube` (no probado en Teletón).
- Abajo de la página están "Interés por subregión" y "Consultas relacionadas" (principales y en aumento).
- Los valores van de 0 a 100, relativos al punto más alto del gráfico, y los términos con muy pocas búsquedas aparecen en 0 ([ayuda de Google](https://support.google.com/trends/answer/4365533?hl=es)). Al agregar o quitar un término cambian todos los valores.
- Si responde "demasiadas solicitudes" (error 429), espera y reintenta. No abras muchos enlaces seguidos.
- Las "tendencias del momento" (y su RSS, que trae solo las más recientes y con atraso) muestran lo que sube en un momento dado: no sirven para medir la demanda de un tema a lo largo del año.

### Recetas de Google Trends

1. Un año calendario completo: `https://trends.google.com/trends/explore?geo=CL&hl=es&date=[AÑO]-01-01%20[AÑO]-12-31&q=gira%20teleton`
2. Cinco años, con y sin tilde: `https://trends.google.com/trends/explore?geo=CL&hl=es&date=today%205-y&q=gira%20teleton,gira%20telet%C3%B3n`
3. Dos intenciones del día del evento: `https://trends.google.com/trends/explore?geo=CL&hl=es&date=today%205-y&q=teleton%20en%20vivo,computo%20teleton`
4. Para ver días alrededor del evento anterior, usa un rango exacto de unos tres meses: `date=[AAAA-MM-DD]%20[AAAA-MM-DD]`.

## Google: la página de resultados

```
https://www.google.com/search?q=[CONSULTA]&gl=cl&hl=es-419&pws=0
```

- `gl=cl` pide los resultados como se ven en Chile, `hl=es-419` pone la interfaz en español latinoamericano y `pws=0` pide resultados sin personalización. Este último es un parámetro de uso habitual que Google no documenta.
- Google ofrece además el enlace "Probar sin personalización" al pie de los resultados ([ayuda de Google](https://support.google.com/websearch/answer/12412910?hl=es)).
- Aun así, los resultados cambian por hora, lugar y dispositivo: sirven para ver quién aparece y con qué formato, no para probar posiciones.
- Espacia las búsquedas. Si aparece una verificación antirrobots, se espera o se revisa a mano: nunca se esquiva.

## Referencias oficiales

Revisadas en diciembre de 2026.

- Search Console guarda los últimos 16 meses: [[GA4] Informe "Consultas"](https://support.google.com/analytics/answer/13682862?hl=es).
- Filtros, expresiones regulares y consultas anonimizadas: [Informe "Rendimiento": filtros y comparaciones avanzados](https://support.google.com/webmasters/answer/17011165?hl=es).
- Informe de IA generativa en Search Console: [Informe de rendimiento de IA generativa (Búsqueda)](https://support.google.com/webmasters/answer/16984139?hl=es).
- Valores de Trends: [Preguntas frecuentes sobre los datos de Google Trends](https://support.google.com/trends/answer/4365533?hl=es).
- Variantes y signo `+` en Trends: [Consejos para hacer búsquedas en Trends](https://support.google.com/trends/answer/4359582?hl=es).
- Comparar términos en Trends: [Comparar términos de búsqueda de Trends](https://support.google.com/trends/answer/4359550?hl=es).
- Personalización de resultados: [Por qué tus resultados de búsqueda de Google son diferentes a los de otros usuarios](https://support.google.com/websearch/answer/12412910?hl=es).
- Planificador de palabras clave: [Usar Planificador de palabras clave](https://support.google.com/google-ads/answer/7337243?hl=es) y [Acerca de las previsiones de Planificador de palabras clave](https://support.google.com/google-ads/answer/3022575?hl=es).
- Búsquedas en el sitio en GA4: [Eventos de medición mejorada](https://support.google.com/analytics/answer/9216061?hl=es).
- Conservación de datos en GA4: [Conservación de datos](https://support.google.com/analytics/answer/7667196?hl=es).
- Bing Webmaster Tools: [Bing Webmaster Tools or Google Search Console: A Comparison](https://blogs.bing.com/webmaster/August-2024/Bing-Webmaster-Tools-or-Google-Search-Console-A-Comparison).
