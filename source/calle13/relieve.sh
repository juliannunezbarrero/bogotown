#!/bin/sh
# Relieve de la 13 entre la 30 y la 68: relieve.sh <resultado.npz> <carpeta de baldosas m80>. Repetible.
set -e
cd "$(dirname "$0")/../.."
uv run -q --with numpy,scipy python -I source/calle13/franjas.py "$1"
for z in calle13 puenteAranda; do uv run -q --with numpy,scipy,pillow python source/cruces/relieve_ideca.py $z "$2"; done
uv run -q --with numpy,scipy python -I source/calle13/plano.py
node source/cruces/relieve_ideca.mjs calle13 puenteAranda
