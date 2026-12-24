#!/bin/sh
# barrio.sh: baja las fichas que falten para las celdas de celdas.json y deja todo publicado.
set -e
cd "$(dirname "$0")/../.."
uv run -q --with shapely python source/casas/datos.py
uv run -q --with pillow python source/casas/lamina.py
uv run -q --with pillow,numpy python source/casas/pieles.py
uv run -q --with shapely python source/casas/publicar.py
python3 source/versionar_modulos.py && node source/al_dia.mjs && python3 source/versionar_modulos.py
node source/prueba_casasPopulares.mjs
