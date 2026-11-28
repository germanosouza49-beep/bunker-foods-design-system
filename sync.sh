#!/usr/bin/env bash
# ============================================================
# Bunker Foods · Design System · sync.sh
# Copia tokens.css + components.css pra dentro do projeto atual
# ============================================================

set -e

REPO="https://github.com/germanosouza49-beep/bunker-foods-design-system.git"
REF="${1:-v1.0.0}"  # Tag ou branch, default main. Ex: ./sync.sh v1.0.0
DEST="${2:-.}"     # Destino, default dir atual

TMP=$(mktemp -d)
trap "rm -rf $TMP" EXIT

echo "→ Clonando Bunker Foods Design System (ref: $REF)..."
git clone --quiet --depth 1 --branch "$REF" "$REPO" "$TMP" 2>/dev/null || {
  echo "✗ Falha ao clonar. Verifica se a ref '$REF' existe."
  exit 1
}

echo "→ Copiando tokens.css + components.css pra $DEST/"
mkdir -p "$DEST"
cp "$TMP/tokens.css" "$DEST/tokens.css"
cp "$TMP/components.css" "$DEST/components.css"

VERSION=$(cd "$TMP" && git describe --tags --always 2>/dev/null || echo "$REF")
echo "✓ Bunker Foods Design System $VERSION instalado."
echo ""
echo "Próximo passo: adiciona no <head> do index.html:"
echo ""
echo '  <link rel="stylesheet" href="/tokens.css">'
echo '  <link rel="stylesheet" href="/components.css">'
echo ""
echo "E as fontes obrigatórias (Bricolage Grotesque + DM Sans + JetBrains Mono)."
