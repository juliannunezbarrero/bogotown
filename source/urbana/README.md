# Generación de Bogotá urbana

Los binarios de distribución ya están en el repositorio. Estos pasos permiten reconstruirlos desde la raíz del proyecto en Linux. La proyección local coincide con la de Chicó. Se conservan las 727 celdas anteriores y se añaden celdas de 256 m que tocan el perímetro del POT con margen de 72 m y corredores para las islas urbanas.

Se usaron Python con numpy 2.3.5, scipy 1.17.0, shapely 2.2.0, osmium 4.4.0 y GDAL. Usa una carpeta de trabajo nueva fuera del repositorio. Los archivos pickle son intermedios locales del proceso. No uses archivos pickle de terceros.

```bash
set -e
d=$(mktemp -d)
curl -fL https://datosabiertos.bogota.gov.co/dataset/12a704ee-e5bb-4c5d-bad6-a5069d12f90a/resource/2b5ed242-8e16-4afb-9f85-13790170f874/download/perimetrourbano.json -o "$d/urbano.json"
ogr2ogr -t_srs EPSG:4326 -f GeoJSON "$d/perimetro.geojson" "$d/urbano.json"
curl -fL https://datosabiertos.bogota.gov.co/dataset/397ccbd8-e2c5-4700-b90e-b68d101ab0c5/resource/2e619105-f07a-45c9-944b-ecc8ee206ef1/download/const.gpkg.11.26.zip -o "$d/construccion.zip"
unzip -j "$d/construccion.zip" '*CONST.gpkg' -d "$d"
curl -fL https://download.geofabrik.de/south-america/colombia/colombia-261217.osm.pbf -o "$d/colombia.osm.pbf"
for t in N04W074 N04W075; do
  curl -fL "https://s3.amazonaws.com/elevation-tiles-prod/skadi/N04/$t.hgt.gz" -o "$d/$t.hgt.gz"
done
for paso in base predios red terreno sectores despejar validar atlas perfil; do
  python3 "source/urbana/$paso.py" "$d"
done
python3 source/versionar_modulos.py
node source/prueba_urbana.mjs
node source/prueba_atlas_urbano.mjs
node source/prueba_bordillo.mjs
node source/prueba_horizonte.mjs
```

Si Geofabrik rota el extracto, la versión más reciente se encuentra en https://download.geofabrik.de/south-america/colombia-latest.osm.pbf. Un corte distinto puede cambiar las cifras. Las fuentes, licencias y limitaciones están en [datos.html](../../dist/datos.html).

Las vías se cortan en los bordes y los edificios se asignan por centroide. Las alturas usan el número de pisos de una parte representativa de cada lote. La validación recorre los archivos comprimidos, comprueba cobertura y continuidad de celdas, solapes del terreno, anillos e invasiones de ejes viales. La conectividad de las celdas no garantiza el giro o paso de un vehículo por cada cruce.

## Borde occidental: río Bogotá

`ampliar.py` añade, sin regenerar la ciudad, las celdas de `datos/borde_celdas.json`: el cauce del río Bogotá entre Suba y la desembocadura del Fucha y una celda de la otra orilla. Va después de toda la cadena anterior y de `source/eldorado/`. Es idempotente; las cotas originales que cambia quedan en `datos/borde_registro.json.gz`.

```bash
uv run --with shapely,numpy python source/urbana/bajarBorde.py     # OSM por Overpass (ODbL), sólo para renovar
node source/urbana/arbolesBorde.mjs                                # árboles, sólo para renovar
uv run --with shapely,numpy,scipy python source/urbana/ampliar.py "$d"   # $d con las dos baldosas SRTM
python3 source/eldorado/construir.py
uv run --with shapely,numpy python source/urbana/perfil.py --borde
node source/versionar_celdas.mjs
python3 source/versionar_modulos.py
```

## Cobertura del suelo

`coberturas.json` decide qué etiquetas de OSM se pintan y con qué tipo de zona. La leen `sectores.py`, para las celdas nuevas, y `completar_zonas.mjs`, que completa las celdas ya publicadas sin regenerarlas. `red.py` lee también las relaciones multipolígono. Lo que no está en la tabla queda en concreto por defecto: al extender el mapa conviene repetir el conteo y mirar en imagen aérea las etiquetas nuevas con más hectáreas antes de aprobarlas.

```bash
TODO=1 SALIDA=/ruta/todo.json.gz node source/urbana/bajar_cobertura.mjs /ruta/cache   # todas las áreas, sólo para contar
node source/urbana/contar_cobertura.mjs /ruta/todo.json.gz                            # tabla por etiqueta
node source/urbana/contar_cobertura.mjs /ruta/todo.json.gz --detalle natural=wetland  # polígonos mayores y dónde están
node source/urbana/bajar_cobertura.mjs /ruta/cache --unir                             # datos/cobertura_osm.json.gz
node source/urbana/campus.mjs /ruta/campus [--bajar]                                  # prados de campus y cantones, datos/campus.json
node source/urbana/completar_zonas.mjs                                                # después de los guiones de source/parques/
node source/versionar_celdas.mjs && python3 source/versionar_modulos.py               # caché del navegador
node source/urbana/comparar_agua.mjs /ruta/todo.json.gz                                # agua de OSM contra la del juego
```
