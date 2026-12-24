#!/bin/zsh
# Relieve y vías de Bosque Medina, en orden. Uso: source/bosqueMedina/relieve.sh ~/bogotown-t-datos/relieve2025/resultado.npz
# relieve_ideca.mjs junta todas las zonas: después mandan las cotas propias de la 26, la 30 y el Country.
set -e
cd "${0:A:h}/../.."
uv run -q --with numpy,scipy python -I source/bosqueMedina/relieve.py "$1"
node source/cruces/relieve_ideca.mjs >/dev/null
for f in 26_relieve 26_suelo 30_relieve country_relieve;do node source/cruces/$f.mjs >/dev/null;done
uv run -q --with shapely python -I source/bosqueMedina/celdas.py
node source/cruces/prueba_relieve_ideca.mjs
