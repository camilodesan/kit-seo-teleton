#!/usr/bin/env bash
# Instala geo-seo-claude (licencia MIT, https://github.com/zubair-trabzada/geo-seo-claude)
# fijado a la versión que revisamos, y quita las tres skills que no le sirven a prensa:
# geo-prospect y geo-proposal (venta de servicios de agencia) y geo-update (se actualiza
# sola descargando código sin versión fija).
#
# Uso:
#   bash herramientas/geo/instalar-geo.sh               instala o reinstala
#   bash herramientas/geo/instalar-geo.sh --desinstalar  quita todo lo que instala geo
#
# Requisitos: Git y Python 3.10 o superior. Crea un entorno virtual de Python de unos
# 200 MB dentro de ~/.claude/skills/geo. Después de instalar, reinicia Claude Code.
#
# Para actualizar a una versión nueva: revisa los cambios del repositorio original
# (sobre todo install.sh, scripts/ y hooks/) y recién entonces cambia COMMIT.

set -euo pipefail

REPO="https://github.com/zubair-trabzada/geo-seo-claude.git"
COMMIT="9eec32f5f700a1e6c3cb1cb735a56ee5ec49a964"   # versión revisada, 27 de mayo de 2026

CLAUDE_DIR="${HOME}/.claude"
SKILLS=(geo geo-audit geo-brand-mentions geo-citability geo-compare geo-content geo-crawlers
        geo-llmstxt geo-platform-optimizer geo-proposal geo-prospect geo-report geo-report-pdf
        geo-schema geo-technical geo-update)
AGENTES=(geo-ai-visibility geo-content geo-platform-analysis geo-schema geo-technical)
NO_SIRVEN_A_PRENSA=(geo-prospect geo-proposal geo-update)

desinstalar() {
  for s in "${SKILLS[@]}"; do rm -rf "${CLAUDE_DIR}/skills/${s}"; done
  for a in "${AGENTES[@]}"; do rm -f "${CLAUDE_DIR}/agents/${a}.md"; done
  echo "Listo: se quitaron las skills y subagentes de geo. Reinicia Claude Code."
}

if [ "${1:-}" = "--desinstalar" ]; then
  desinstalar
  exit 0
fi

command -v git >/dev/null 2>&1 || { echo "Falta Git. Instálalo y vuelve a correr este script."; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo "Falta Python 3.10 o superior."; exit 1; }
if ! python3 -c 'import sys; sys.exit(0 if sys.version_info >= (3, 10) else 1)'; then
  echo "Tu Python es anterior a 3.10. Actualízalo y vuelve a correr este script."
  exit 1
fi

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "Descargando geo-seo-claude en la versión revisada..."
git clone --quiet "$REPO" "$TMP/geo-seo-claude"
git -C "$TMP/geo-seo-claude" checkout --quiet "$COMMIT"

echo "Instalando (usa el instalador del propio proyecto)..."
( cd "$TMP/geo-seo-claude" && bash ./install.sh )

for s in "${NO_SIRVEN_A_PRENSA[@]}"; do rm -rf "${CLAUDE_DIR}/skills/${s}"; done

echo
echo "Listo. Reinicia Claude Code en una carpeta de trabajo fuera del kit y prueba, por ejemplo:"
echo "  /geo quick https://www.teleton.cl/"
echo "  /geo citability <URL de una nota publicada>"
echo "Ojo: el sitio puede responder 403 a herramientas automáticas. Ver docs/herramientas-de-terceros.md"
echo "geo guarda sus informes (GEO-*.md, GEO-REPORT.pdf, llms.txt) en la carpeta de la sesión: no los subas a este repositorio."
