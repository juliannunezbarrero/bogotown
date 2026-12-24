#!/bin/zsh
# Sierras del Moral, en orden; va después de Montearroyo y Bosque del Marqués. ejes.py sólo se corre si cambia un trazo.
set -e
cd "${0:A:h}/../.."
uv run -q --with shapely python -I source/sierrasMoral/celdas.py
uv run -q --with shapely python -I source/sierrasMoral/datos.py
node source/predios/cerramientos.mjs >/dev/null
