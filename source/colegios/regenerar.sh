#!/bin/sh
# Todo lo de los colegios, en orden: datos y cerramientos de cada campus, celdas de sedes.js y cerramientos por celda.
set -e
cd "$(dirname "$0")/../.."
python3 source/colegios/trazo.py
node source/colegios/celdas.mjs
node source/colegios/agustinianoNorte.mjs
node source/predios/cerramientos.mjs > /dev/null
node source/cruces/colegios_relieve.mjs
