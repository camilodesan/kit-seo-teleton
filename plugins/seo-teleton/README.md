# seo-teleton

Plugin de Claude Code con las skills de SEO del equipo de Comunicaciones de Teletón, para posicionar notas y páginas de teleton.cl (WordPress con editor clásico, ACF y Yoast SEO) en Google y en las respuestas de las IA.

## Skills

- `nota-seo`: optimiza o redacta una nota para teleton.cl y entrega la ficha lista para cargar en WordPress.
- `revisar-nota`: revisa un borrador o una nota publicada con cuatro miradas (on-page, intención, técnica y corrección del texto) y un juez. On-page es lo que está en la misma página: título, texto y enlaces.
- `investigar-busquedas`: muestra cómo busca la gente un tema, con Search Console, Google Trends, los resultados de Google en Chile y otras herramientas gratuitas.
- `evento-recurrente`: ordena lo que se repite cada año (Gira Teletón, entradas para el Teatro Teletón y el cierre, el programa), con la URL, cuándo publicar y avisos en las notas antiguas.
- `seo-en-vivo`: prepara coberturas y transmisiones en vivo, con la nota en vivo, el bloque EN VIVO hacia YouTube y el título y la descripción de la transmisión.
- `visibilidad-ia`: ayuda a que ChatGPT, Gemini, Perplexity y las respuestas con IA de Google citen bien la nota.
- `indexacion-y-medicion`: revisa por qué una nota no aparece en Google y cómo medirla, con Search Console, Bing e IndexNow, sitemaps, GA4 y enlaces con UTM (etiquetas en el enlace que dicen de dónde llegó la visita).

Se usan pidiéndole a Claude lo que necesitas o con `/seo-teleton:<skill>`, por ejemplo `/seo-teleton:nota-seo`.

## Instalar

En la terminal, con una versión reciente de Claude Code:

```bash
claude plugin marketplace add camilodesan/kit-seo-teleton
claude plugin install seo-teleton@kit-seo-teleton
```

Después reinicia Claude Code o abre una sesión nueva. Otras formas de instalar, reglas de oro y cómo proponer mejoras: [README principal](../../README.md).
