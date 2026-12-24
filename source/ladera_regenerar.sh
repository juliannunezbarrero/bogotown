#!/bin/zsh
# Los seis barrios de la ladera de la Séptima, en el orden en que se apoyan unos en otros.
#   source/ladera_regenerar.sh ~/bogotown-t-datos/relieve2025/resultado.npz
# Bosque Medina, Montearroyo y Bosque del Marqués restauran celdas enteras; Bosques de la Cañada y Sierras del Moral deshacen sólo lo suyo,
# y se sacan en orden contrario al que entraron.
set -e
cd "${0:A:h}/.."
P=(uv run -q --with shapely python -I)
$P source/sierrasMoral/celdas.py quitar >/dev/null;$P source/bosquesCanada/celdas.py quitar >/dev/null
source/bosqueMedina/relieve.sh "$1" >/dev/null
$P source/bosqueMedina/datos.py >/dev/null;$P source/bosqueMedina/borde.py >/dev/null
source/montearroyo/relieve.sh "$1" >/dev/null
$P source/montearroyo/datos.py >/dev/null
$P source/bosqueMedina/celdas.py source/bosqueMarques;$P source/bosqueMarques/borde.py >/dev/null;$P source/bosqueMarques/datos.py >/dev/null
$P source/bosquesCanada/celdas.py;$P source/sierrasMoral/celdas.py
$P source/bosquesCanada/datos.py;$P source/sierrasMoral/datos.py
source/cerrosAlpes/regenerar.sh "$1"
