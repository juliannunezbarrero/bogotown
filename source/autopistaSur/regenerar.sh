#!/bin/sh
# Autopista Sur: rehace separadores, pisos y rejas, en este orden, y la lista de celdas de sedes.js. Idempotente.
set -e
cd "$(dirname "$0")/../.."
uv run -q --with shapely python source/autopistaSur/separador.py
uv run -q --with shapely python source/autopistaSur/pisos.py
uv run -q --with shapely python source/autopistaSur/pasarelas.py
uv run -q --with shapely python source/autopistaSur/cierres.py
node source/predios/cerramientos.mjs
node source/autopistaSur/celdas.mjs
