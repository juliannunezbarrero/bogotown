#!/bin/zsh
# Cerros de los Alpes, en orden. Uso: source/cerrosAlpes/regenerar.sh ~/bogotown-t-datos/relieve2025/resultado.npz
# Va después de los demás guiones de relieve (relieve_ideca.mjs, 26, 30, country): sólo cambia muestras de páginas IDECA.
set -e
cd "${0:A:h}/../.."
uv run -q --with numpy,scipy python -I source/cerrosAlpes/relieve.py "$1"
node source/cerrosAlpes/relieve.mjs
uv run -q --with shapely python -I source/cerrosAlpes/celdas.py
uv run -q --with shapely python -I source/cerrosAlpes/datos.py
uv run -q --with shapely python -I source/cerrosAlpes/borde.py
node source/predios/cerramientos.mjs | tail -1
node source/prueba_cerrosAlpes.mjs
