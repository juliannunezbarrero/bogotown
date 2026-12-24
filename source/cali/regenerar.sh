#!/bin/sh
# Regenera la Avenida Ciudad de Cali. Node 24 en el PATH. Idempotente. Va después de cualquier cambio de celdas, cruces o carriles.
set -e
cd "$(dirname "$0")/../.."
uv run -q --with shapely python source/cali/faltantes.py
uv run -q --with shapely python source/cali/separador.py
uv run -q --with shapely python source/cali/franjas.py
uv run -q --with shapely python source/cali/cierres.py
node source/predios/cerramientos.mjs | tail -1
node source/prueba_cali.mjs
