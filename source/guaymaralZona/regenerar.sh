#!/bin/sh
# Todo Guaymaral, en orden. El relieve va aparte: relieve.py y source/cruces/relieve_ideca.mjs.
set -e
cd "$(dirname "$0")/../.."
P="uv run -q --with numpy,scipy,shapely,pillow python"
python3 source/guaymaralZona/celdas.py
$P source/guaymaralZona/campus.py
$P source/guaymaralZona/campo.py
node source/guaymaralZona/sedes.mjs
node source/predios/cerramientos.mjs > /dev/null
