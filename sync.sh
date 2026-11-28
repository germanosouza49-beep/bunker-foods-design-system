#!/usr/bin/env bash
# Instala uma versão do design system em um projeto estático.
set -euo pipefail

ref=${1:-v2.2.0}
dest=${2:-.}
script_dir=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
repo=https://github.com/germanosouza49-beep/bunker-foods-design-system.git
if [[ -e "$script_dir/.git" ]]; then
  repo=$(git -C "$script_dir" remote get-url origin)
fi

temp_dir=$(mktemp -d)
trap 'rm -rf -- "$temp_dir"' EXIT
git clone --quiet --depth 1 --branch "$ref" "$repo" "$temp_dir"
mkdir -p "$dest"
# Conserva os dois pontos de entrada usados pelas landings de abril.
cp "$temp_dir/tokens.css" "$temp_dir/components.css" "$dest/"
if [[ -f "$temp_dir/food.css" ]]; then
  cp "$temp_dir/food.css" "$dest/"
  # js/ e modelos/ entram a partir da v2.2.0 (componentes de interface); versões antigas não têm.
  for dir in css fontes marca elementos js modelos; do
    [[ -d "$temp_dir/$dir" ]] || continue
    mkdir -p "$dest/$dir"
    cp -R "$temp_dir/$dir/." "$dest/$dir/"
  done
  echo "Bunker Food $ref instalado. Importe food.css; para sites, também css/site.css. Scripts em js/."
else
  echo "Bunker Foods $ref instalado. Importe tokens.css e components.css."
fi
