#!/bin/zsh
# Capturas de revisión de un modelo convertido, con el visor.
# COLORES="00658e,196939,e31837" cambia los colores de la fila.
# PUERTO cambia el puerto del servidor y VISTAS la lista de vistas (buses: "angulos costados detalle fila lejos").
# Uso: source/autos/foto.sh <clave> [color hex]   → source/autos/capturas/<clave>-{angulos,detalle,fila,lejos}.png
set -e
raiz=${0:A:h:h:h};clave=$1;color=${2:-8c1720};puerto=${PUERTO:-8770}
curl -s -o /dev/null "http://127.0.0.1:$puerto/source/autos/visor.html" || { (cd $raiz && nohup python3 -m http.server $puerto >/dev/null 2>&1 &); sleep 1.5 }
mkdir -p $raiz/source/autos/capturas
perfil=$(mktemp -d)
for vista in ${=VISTAS:-angulos detalle fila lejos}; do
 q="m=$clave&vista=$vista&color=$color&w=1800&h=1100"
 [[ -n $COLORES ]] && q="$q&colores=$COLORES"
 [[ $vista == lejos ]] && q="m=$clave&vista=fila&lod=1&w=1800&h=1100"
 "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=metal --enable-gpu --ignore-gpu-blocklist --hide-scrollbars --window-size=1800,1100 --virtual-time-budget=8000 --user-data-dir=$perfil --screenshot=$raiz/source/autos/capturas/$clave-$vista.png "http://127.0.0.1:$puerto/source/autos/visor.html?$q" >/dev/null 2>&1 || true
done
rm -rf $perfil
ls $raiz/source/autos/capturas/$clave-*.png
