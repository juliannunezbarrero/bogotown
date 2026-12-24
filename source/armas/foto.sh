#!/bin/zsh
# Capturas de revisión de un arma convertida, con el visor.
# Uso: source/armas/foto.sh <id>   → source/armas/capturas/<id>-{angulos,lado}.png
set -e
raiz=${0:A:h:h:h};id=$1;puerto=8770
curl -s -o /dev/null "http://127.0.0.1:$puerto/source/armas/visor.html" || { (cd $raiz && nohup python3 -m http.server $puerto >/dev/null 2>&1 &); sleep 1.5 }
mkdir -p $raiz/source/armas/capturas
perfil=$(mktemp -d)
for vista in angulos lado; do
 "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=metal --enable-gpu --ignore-gpu-blocklist --hide-scrollbars --window-size=1800,1100 --virtual-time-budget=8000 --user-data-dir=$perfil --screenshot=$raiz/source/armas/capturas/$id-$vista.png "http://127.0.0.1:$puerto/source/armas/visor.html?m=$id&vista=$vista&w=1800&h=1100" >/dev/null 2>&1 || true
done
rm -rf $perfil
ls $raiz/source/armas/capturas/$id-*.png
