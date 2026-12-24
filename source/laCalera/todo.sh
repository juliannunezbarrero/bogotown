#!/bin/zsh
# Regenera la vía a La Calera, en orden e idempotente. Uso: source/laCalera/todo.sh
set -e
cd "${0:A:h}/../.."
python3 source/laCalera/loma.py
python3 source/laCalera/cresta.py
uv run -q --with numpy,scipy python -W ignore source/laCalera/terreno.py
node source/cruces/relieve_ideca.mjs laCalera >/dev/null
node source/laCalera/alcance.mjs >/dev/null
uv run -q --with numpy,shapely python -I source/laCalera/celdas.py
node source/laCalera/obra.mjs
uv run -q --with shapely python source/laCalera/casas.py
