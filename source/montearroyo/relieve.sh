#!/bin/zsh
# Relieve y vías de Montearroyo, en orden; va después del de Bosque Medina. Uso: source/montearroyo/relieve.sh ~/bogotown-t-datos/relieve2025/resultado.npz
set -e
cd "${0:A:h}/../.."
uv run -q --with numpy,scipy python -I source/montearroyo/relieve.py "$1"
node source/cruces/relieve_ideca.mjs >/dev/null
for f in 26_relieve 26_suelo 30_relieve country_relieve;do node source/cruces/$f.mjs >/dev/null;done
uv run -q --with shapely python -I source/bosqueMedina/celdas.py source/montearroyo
node source/cruces/prueba_relieve_ideca.mjs
