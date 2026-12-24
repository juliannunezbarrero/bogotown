#!/bin/bash
# Capturas de revisión de una o varias personas (claves separadas por coma):
# source/personas/foto.sh mujer07[,hombre20] [vistas]
# Deja capturas/<primera clave>-{cuerpo,cara,fila}.png. Ver foto.mjs.
exec ~/.nvm/versions/node/v24.13.1/bin/node "$(dirname "$0")/foto.mjs" "$@"
