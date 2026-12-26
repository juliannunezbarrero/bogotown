# Vehículos con mallas reales

Cada vehículo del tráfico sale de una malla 3D de un modelo real (Creative
Commons), convertida a un formato compacto. Una sola malla por modelo: el color
de la pintura lo pone cada carro en el juego, así que la pintura debe quedar
como pieza aparte (`chapa`).

## Archivos de un modelo (clave, por ejemplo `duster1`)

| Archivo | Qué es |
|---|---|
| `~/bogotown-mallas/<clave>/` | Malla original y su ficha. Fuera del repositorio. |
| `source/autos/modelos/<clave>.json` | Configuración: fuente, medidas y reglas de piezas. |
| `source/autos/modelos/<clave>.py` | Opcional. Ajuste en Blender antes de clasificar. |
| `dist/autos/<clave>.bin` | Nivel cercano (lo genera `convertir.py`). |
| `dist/autos/cerca/<clave>.bin` | El mismo, apretado: lo que baja el jugador (`comprimir.mjs`). |
| `source/autos/lejos/<clave>.bin`, `source/autos/meta/<clave>.json` | Nivel lejano y metadatos (generados). |
| `source/autos/capturas/<clave>-*.png` | Capturas de revisión (las genera `foto.sh`). |

`juntar.py` arma `dist/autos/indice.json` y `dist/autos/lejos.bin` con todos los
modelos. Después, `medio.mjs` escribe `dist/autos/medio.bin`: el nivel medio de los
carros quietos, unos 280 triángulos sobre los vértices de la malla lejana. Hay que
repetirlo si cambia una malla lejana. Los tres archivos son lo que el juego carga al inicio.
De último, `node source/comprimir.mjs dist/autos`: todo se publica en gzip, y de cada malla cercana sale una copia apretada
en `dist/autos/cerca/` (`apretar.mjs`), que pesa la mitad y es la que pide el juego. Al abrirla sale el archivo original, byte
por byte; para eso los vértices tienen que estar ordenados por sus bytes, como los deja `convertir.py`. La original se queda en
`dist/autos/`: de ella sale la copia, y la usan las partidas abiertas desde antes. `prueba_autos_gzip.mjs` y
`prueba_autos_apretados.mjs` avisan si falta algo.

## Pasos

1. **Buscar** una malla: `python3 source/autos/buscar.py "renault sandero" 6`.
   Solo sirven las marcadas `SI` (están en Objaverse 1.0 y se bajan sin cuenta)
   con licencia CC Attribution, CC0 o CC Attribution-ShareAlike. No usar
   licencias NonCommercial ni NoDerivs. Mirar la miniatura antes de bajar.
   Preferir mallas limpias de 20 a 200 mil caras, con materiales separados
   (pintura, vidrio, plástico, luces, ruedas) y de la generación correcta.
2. **Bajar**: `python3 source/autos/bajar.py <uid> <clave>`.
3. **Inspeccionar**: `blender -b --python source/autos/inspeccionar.py -- <archivo.glb>`
   lista objetos, materiales, triángulos y la caja. De ahí salen el eje del
   frente, las reglas y qué material es la pintura.
4. **Configurar** `modelos/<clave>.json` (ver `duster1.json`).
5. **Convertir**: `blender -b --python source/autos/convertir.py -- <clave> 2>&1 | grep -v INFO`.
   Con `PERFIL=1` imprime el perfil del frente y la cola para ubicar las placas.
6. **Mirar**: `source/autos/foto.sh <clave> [color]` y abrir las cuatro capturas.
   Repetir 4 a 6 hasta que se vea limpio.

## Configuración

```json
{
 "nombre":"Renault Duster (2012-2020)",
 "archivo":"duster1/duster1.glb",          // relativo a ~/bogotown-mallas
 "autor":"razor24","licencia":"CC BY 4.0","fuente":"https://sketchfab.com/3d-models/<uid>",
 "frente":"-Y",                            // hacia dónde mira el frente en Blender: -Y, +Y, -X o +X (Z es arriba)
 "largo":4.315,                            // largo real en metros; la malla se escala a esa medida
 "familia":1,"estilo":"suv",               // familia 0 carro bajo, 1 alto; estilo: micro, hatch, sedan, crossover, suv, pickup, van
 "placas":[[0.57,-1],[0.88,1]],            // altura del centro de la placa delantera (-1) y trasera (1)
 "conductor":[0.05,-0.15,0.03],            // corrimiento del conductor; dejar [0,0,0] si no se ajusta
 "piezas":[ ["expresión regular","pieza",{opciones}], ... ]
}
```
(El JSON real no lleva comentarios.) Opciones generales poco usadas: `"rotar":[x,y,z]`
en grados si la malla no trae Z arriba, `"espejar":true` si el timón está a la
derecha (en Colombia va a la izquierda), `"soldar":0.0004` para mallas de caras
sueltas, `"llantas":0.62` para reemplazar las llantas por unas lisas generadas
(el número es el radio del rin en proporción; la regla de la llanta original
pasa a `"omitir"`).

**Reglas.** Cada objeto se nombra `objeto|material` y toma la primera regla cuya
expresión coincida. Los objetos de una misma regla se unen. Piezas:

- `chapa`: pintura. Tiene que existir y cubrir toda la carrocería pintada.
- `moldura`: plásticos, cromos, bajos, interior. Color fijo.
- `luna`: vidrios. Opción `"color":"273946"` (tono del juego). Espejos: `"uv":3.5`.
- `rin`: solo las cuatro ruedas de rodadura (rin, llanta, freno). La rueda de
  repuesto y el timón van a `moldura`. De aquí salen ejes, vía y radio.
- `faro`: luces. `"luz"`: 0 delantera, 1 freno y posición trasera, 2 direccional, 3 reversa, 4 y 5 balizas que se alternan.
- `omitir`: descarta el objeto (cubiertas transparentes de faros, motor, bajos invisibles).

Opciones de regla: `"color":"rrggbb"` fija el color (si no, sale del material o
de su textura), `"tris":3500` meta de triángulos de cerca para toda la regla (o
`"reducir":0.4` como proporción), `"trisLejos":350` (o `"lejos":0.09`; 0 la quita
del nivel lejano), `"angulo":38` para el suavizado, `"textura":false`.

## Presupuesto

- Cerca: 9 a 14 mil triángulos en total. Reparto típico: pintura 3,5 mil,
  molduras e interior 4 a 5 mil, ruedas 2,5 a 3 mil, vidrios 700, luces 700.
- Lejos: menos de 1.500. Solo pintura (~350), vidrios (~90), plásticos
  exteriores grandes (~350) y luces grandes; el conversor agrega cuatro ruedas simples.
- El conversor avisa si se pasa y falla si una pieza supera 65 mil vértices.

## Qué revisar en las capturas

- Es el modelo y la generación pedidos, y las medidas impresas (largo, ancho,
  alto, batalla) calzan con la ficha real a pocos centímetros.
- La pintura cambia de color completa en la fila; lo que no es pintura no cambia.
- Sin huecos, caras negras, parches ni piezas rotas por la reducción. Si una
  malla no queda limpia con el presupuesto, probar otra candidata.
- Ruedas redondas, en su sitio y tocando el suelo; radio de rueda creíble (0,28 a 0,40 m).
- Stops rojos, direccionales ámbar, faros claros. Vidrios donde van.
- Timón a la izquierda. Placas sobre la carrocería, no flotando ni hundidas.
- El nivel lejano conserva la silueta.

## Reglas de trabajo

- Tocar solo los archivos del modelo propio. No editar `convertir.py`,
  `visor.html`, `dist/cars.js` ni archivos de otros modelos; si falta algo en el
  conversor, resolverlo en el ajuste `modelos/<clave>.py` o reportarlo.
- Nada de `git commit`, `git stash` ni cambios de rama.
- Solo bajar mallas (glb, gltf, obj, fbx) de fuentes con licencia clara y sin
  cuenta. No abrir archivos `.blend` ajenos ni ejecutar nada descargado. No
  extraer mallas de juegos ni de configuradores de fabricantes.

El ajuste `modelos/<clave>.py` corre dentro de Blender después de importar y de
separar por material, con `bpy`, `np`, `cfg` y `activar(objeto)` disponibles.
Sirve para borrar objetos, renombrar materiales o partir una pieza.

## Segunda fuente: colección en GitHub

`~/bogotown-mallas/assetscarros3d-CREDITS.md` lista 532 carros de Sketchfab
(CC BY o CC BY-SA) que alguien republicó en GitHub con su crédito. Sirven aunque
no estén en Objaverse: `grep -i "onix" ~/bogotown-mallas/assetscarros3d-CREDITS.md`
y luego `python3 source/autos/bajar_espejo.py chevrolet-onix.glb <clave>`.
Ya vienen reducidas (60 a 200 mil triángulos) y con materiales separados. En la
configuración, `autor`, `licencia` y `fuente` son los del original en Sketchfab
que quedan en la ficha .json. No usar las que digan venir de un juego (por
ejemplo "[Real Racing 3]").

Para otras copias, `python3 source/autos/buscar_github.py <uid>` busca en GitHub
un modelo de Sketchfab por su uid.

## Emblemas de la marca

El emblema debe verse claro adelante y atrás: es lo que más ayuda a reconocer
el carro. Dejarlo en una regla propia sin reducir (`"reducir":1`), con color que
contraste (cromo `c9cbcc` o el propio de la marca), y comprobarlo en la captura
de detalle. Si la malla trae el emblema de otra marca (Dacia por Renault, Opel
u Holden por Chevrolet) o no lo trae, construir el correcto en el ajuste
`modelos/<clave>.py` como geometría sencilla del tamaño real y ponerlo en su
sitio en la parrilla y en la tapa trasera.

## Si no aparece la malla exacta

Probar otros nombres del mismo carro (Dacia por Renault, Daewoo o Holden por
Chevrolet, Morning por Picanto, Navara por Frontier, nombres de plataforma),
más páginas en `buscar.py` y el año. Orden de preferencia:

1. Modelo y generación exactos.
2. Mismo modelo, otra generación o carrocería (sedán por hatch). Convertirlo y
   decir claramente qué es.
3. Otra fuente legítima, descargable sin cuenta y con licencia clara (CC BY,
   CC0, CC BY-SA, MIT). Anotar la fuente y la licencia en la configuración.
4. Si no hay nada usable, no inventar ni sustituir por otro carro: reportar
   "sin malla" con las mejores candidatas vistas y por qué no sirven (licencia,
   no están en Objaverse, calidad).

## Entrega de cada modelo

Antes de terminar, abrir las cuatro capturas y compararlas con fotos reales del
carro (por ejemplo de Wikimedia Commons). El reporte final, corto y honesto:

- Clave y estado: listo, listo con reservas o sin malla.
- Fuente: uid, autor, licencia, y qué modelo y generación es de verdad la malla.
- Medidas convertidas contra las reales (largo, ancho, alto, batalla).
- Triángulos de cerca y de lejos.
- Defectos que quedan a la vista (escudos de otra marca, parrilla distinta,
  huecos, llantas generadas, timón, lo que sea) y qué no se pudo verificar.

## Publicación y pruebas

Desde la raíz, ejecutar `python3 source/autos/juntar.py` con Node instalado.
También calcula las franjas de las vans y los avisos del taxi una sola vez.
Lo mismo con lo que va pintado sobre la carrocería: el recuadro de la empresa
del taxi, el letrero del servicio especial y la franja y el letrero de las
patrullas. `rotulos.mjs` guarda en el índice una cinta por rótulo (alturas de
las filas y la x de la lámina en cada punto) y el juego solo la arma. Los
textos van en la textura de la placa de cada carro, sobre fondo transparente,
así que no suman llamadas de dibujo.
Los modelos excluidos por procedencia o calidad no se empaquetan. Comprobar
que no haya binarios extra en dist/autos/ y revisar los créditos generados.

`node source/prueba_autos_reales.mjs` verifica los dos niveles de malla,
la iluminación de los materiales, la precarga, el reparto y las colisiones.
Por cada 20 carros en circulación hay tres taxis, una H1 y una Sprinter de
servicio especial. Los demás se eligen con los pesos relativos de los perfiles.
El reparto no cuenta vehículos estacionados, motos, bicicletas ni buses.

## Intermunicipal (hecho por código)

`intermunicipal.py` arma el bus de carretera del Terminal; no sale de una malla bajada. En `~/bogotown-mallas`
no hay ninguno, y el índice de Objaverse sólo trae el Marcopolo Gran Viale, que es urbano. Referencia: fotos de Copetran y Berlinave
en Wikimedia Commons (Marcopolo Paradiso). Medidas: 12,78 m de largo, 2,55 de ancho, 3,64 de alto sin el aire
acondicionado, 6,6 entre ejes.

```
uv run -q --with numpy,scipy,shapely python -I source/autos/intermunicipal.py
python3 source/autos/juntar.py <todas las claves de dist/autos/indice.json, en su orden>
uv run -q --with numba,numpy,pillow python -I source/autos/mirar.py salida.jpg intermunicipal tono=f0f0ec,2458a6 38,3,20
```

El nivel lejano (516 triángulos) lleva silueta y vidrios en la carcasa; franjas, faros, parrilla, stops, aviso y parales
van encima como calcomanías (`pega`), a la misma altura que en el cercano. En el patio del Terminal hay 93.
El de la Sprinter se rehace igual con `sprinter_lejos.py`, que se corre **después** de `convertir.py sprinter` y antes de
`juntar.py` (440 triángulos; la reducida de la malla original tenía 1.328 y la parte baja rota).

- Pintura de dos tonos sobre una sola malla: el gris de cada vértice de la chapa dice cuál va. `dosTonos(uno,dos)`
  junta los dos colores en un número que viaja como el color de cualquier carro (`teñir` y `dosTintas`, en
  `dist/autosReales.js`). No hay material, textura ni llamada de dibujo nuevos.
- Sin nombres ni logos de empresas. El rutero lleva el destino.
- `mirar.py` dibuja cualquier malla de `dist/autos` con el procesador.

## Ambulancia (hecha por código)

`ambulancia.py` arma la ambulancia de furgón sobre camión liviano; tampoco sale de una malla bajada. Referencia: las que
compró el Distrito en 2022, en fotos de bogota.gov.co, con sus franjas amarilla y roja y placa amarilla. Las medidas son
estimadas a ojo: 5,3 m de largo con el peldaño, 2,25 de ancho con espejos, 2,86 de alto con la barra y 2,46 entre ejes.

```
uv run -q --with numpy,scipy,shapely python -I source/autos/ambulancia.py
python3 source/autos/juntar.py <todas las claves de dist/autos/indice.json, en su orden>
uv run -q --with numba,numpy,pillow python -I source/autos/mirar.py salida.jpg ambulancia tono=f1f1ec 320,2,8.5,1.35,.2
```

- Rótulos del numeral 13 de ambulancias terrestres (Resolución 3100 de 2019): «ambulancia» en todos los lados y el techo,
  al revés adelante; TAB, municipio y estrella de la vida. Van en la malla como letras de trazo, sin textura.
- Sin escudos ni logos de entidades. La estrella va sin la vara de Esculapio.
- Las balizas son luces de tipo 4 y 5 en la pieza `faro`. Comparten un reloj en `dist/cars.js` y no suman material ni
  llamadas de dibujo. De lejos quedan fijas.
- Circula una sola, puesta en `createCars`; con peso 0 no entra al reparto ni cambia el de los demás.

### Cabina del conductor

`dist/cabinaBus.js` arma por código el interior que se ve al manejar: tablero, relojes, timón, puerta, espejos y
salón. Se descarga la primera vez que se entra a esa cámara, reemplaza al bus mientras se mira y se libera al
bajarse. El cuerpo es el de la persona que lleva puesta el jugador, con las manos en el aro.
`node source/autos/ver_cabina.mjs cabina.json [giro]` la vuelca y `mirar.py foto.jpg cabina.json dentro=-.62,2.37,-4.62,0,-5.4`
la dibuja sin GPU. Los relojes salen lisos ahí: su lámina necesita un navegador.
