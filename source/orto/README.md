# Muestreo de la ortoimagen de Bogotá 2025

La clasificación de antejardines usa tres bandas visibles y el infrarrojo cercano de la ortoimagen de la Secretaría Distrital de Planeación. La caché de cálculo ocupa aproximadamente 1 GB fuera del sitio. El juego recibe la clasificación resultante y funciona sin conectarse al servicio.

## Preparación

Desde la raíz del proyecto, con Python 3, curl y OpenCV para Python (incluye NumPy como dependencia), elegir una carpeta de trabajo externa.

```sh
export CHICO_ORTO="$HOME/.cache/chico2600/orto2025"
python3 -B source/orto/preparar.py
python3 -B source/orto/validar.py --nucleo
```

La descarga se reanuda al repetir el comando. Con `--local` se reconstruyen las teselas que falten a partir de los JPEG locales sin consultar el servicio. La validación comprueba las 16 teselas y cuantifica la cobertura sobre la superficie y los bordillos del juego. La opción `--nucleo` calcula el desplazamiento relativo al recorte local de Chicó. Ese control mide la alineación entre las dos imágenes, no su precisión geográfica absoluta.

Para regenerar antejardines, pasar `--ortos source/orto` a `source/antejardines.py` en la misma terminal. Su primer argumento es la carpeta separada con los obstáculos calculados por la ciudad.

## Consultas

Con `source/orto` en la ruta de módulos y `CHICO_ORTO` definido, basta la biblioteca estándar de Python para llamar a `ortos.muestra(x,z)` (RGB e infrarrojo cercano), `ortos.color(x,z)` (RGB) o `ortos.ndvi(x,z)` (índice de vegetación aparente). Las coordenadas son metros en el sistema del juego. Cada banda vale entre 0 y 255. Cuando faltan observaciones, estas funciones devuelven `None`.

El servicio remuestrea las bandas a unos 56 cm por píxel. Las sombras, los árboles y las cubiertas pueden ocultar el material del terreno. El índice usa intensidades JPEG de ocho bits y se omite si la suma de rojo e infrarrojo es inferior a 35.

[Fuente oficial](https://datosabiertos.bogota.gov.co/dataset/servicio-web-geografico-ortoimagen-para-la-zona-urbana-de-la-ciudad-de-bogota-d-c-2025) de SDP, generada por SIGLA S.A.S. y publicada por IDECA y UAECD bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Metadatos y parámetros de descarga](meta.json).

## Vista desde el aire

`uv run --with numpy,pillow python source/orto/aerea.py CARPETA` descarga la ciudad completa (unos 220 MB de trabajo) y genera `dist/ciudad/orto/`: teselas de 1280 m a 1,25 m por píxel y un mapa general a 10 m. `dist/ortoAerea.js` las usa sólo en vuelo.
