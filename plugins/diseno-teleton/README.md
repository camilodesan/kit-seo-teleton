# diseno-teleton

Plugin de Claude Code para diseñar presentaciones (.pptx), documentos de Word (.docx) y PDF en español, con revisión visual antes de entregar.

- `disenar-pieza`: para cualquier tema. Arma la estructura, aplica un estilo (Teletón, institucional sobrio, editorial, minimalista, un tema de theme-factory o una marca propia), genera el archivo y lo revisa como imagen.

Se complementa con las skills de documentos y diseño de Anthropic, que se instalan desde su repositorio oficial: ver [skills-complementarias.md](skills/disenar-pieza/skills-complementarias.md).

Instalación:

```bash
claude plugin marketplace add camilodesan/kit-seo-teleton
claude plugin install diseno-teleton@kit-seo-teleton
```

No incluye logos ni fuentes con licencia. Las reglas de privacidad del kit valen igual: no pegues datos de pacientes ni de beneficiarios que no estén publicados y autorizados.
