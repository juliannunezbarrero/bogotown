# TransMilenio troncal en el simulador

La red se levanta desde la planta real de cada estación. El inventario del 21 de diciembre de 2026 tiene 153 estaciones dentro del mapa: 145 abiertas con andenes caminables, Museo Nacional (subterránea, solo sus bocas, en `museoTM.js`) y 7 cerradas por el metro, que se ven tras un cerramiento: Tercer Milenio, Calle 19, Calle 34, Calle 45, Calle 63, Calle 76 y Hospital. Quedan fuera del mapa La Despensa, León XIII, Terreros y San Mateo, en Soacha.

## Qué hace cada módulo

| Archivo de `dist/` | Contenido | Se genera con |
| --- | --- | --- |
| `plantaTM.js` | contorno de vagones, pasillos, accesos y plataformas, bordes de abordaje, bocas y edificios que se retiran | `planta.py`, `bocas.py` |
| `pisoTM.js` | rasante del andén sobre el MDT, piso, muros, rampas y colisión. Sin mallas | |
| `estacionTM.js` | dibujo de la estación, letreros y hojas de puerta | |
| `accesosTM.js` | puentes peatonales hasta la plataforma y cruces a nivel | `accesos.py` y sus módulos |
| `puenteTM.js` | aspecto de esos puentes: celosías, barandas, pilas, jaula y mástil. Sin piso ni choque | |
| `recorridosTM.js`, `estructurasTM.js` | recorridos continuos con paradas por vagón, puentes y pasos inferiores de la troncal | `recorridos.py`, `estructuras.py` |
| `marchaTM.js`, `flotaTM.js` | cinemática del articulado, arrimo al andén, turnos y cruces | |
| `pasajerosTM.js`, `pasosTM.js`, `figurasTM.js` | personas que esperan, suben, bajan y viajan | |
| `caminosTM.js`, `afueraTM.js` | caminos a pie entre cada boca y la ciudad, y la gente que va por ellos | `caminos.mjs` |
| `interiorArticulado.js`, `viajeTM.js` | salón del bus y viaje del jugador a pie | |
| `despejeTM.js` | retira edificios, árboles y mobiliario que ocupan una estación o un acceso | |

El conductor es una persona más de `figurasTM.js`, con la pose `conduciendo`: el puesto y el timón se miden en `interiorArticulado.js` (`conductorBus`, `timonBus`) y las manos se calculan contra el aro, con dos falanges por mano que el esqueleto no trae. La fase de esa pose es el giro del timón, no el tiempo. Hay uno por bus en `b.conductor` (`sentarConductor`, al final de `pasajerosTM.js`), siempre la misma persona para el mismo turno. `oficina06` y `oficinaf01` solo conducen y viven en el lote cercano, sin llamada propia: su malla media sale de `figuras.mjs oficina06 oficinaf01` (el `.grupo` no se usa). En los buses sin gente dibujada va una silueta fundida en el casco; `modelo.conductor(0|1)` la quita y la pone.

`CONTRATO.md` fija cotas y firmas. El andén va a 1,258 m sobre el MDT, a ras del piso del bus. `estacionesTM.js`, `infraestructuraTM.js`, `refugioTM.js` y `operacionTM.js` son del modelo anterior: solo se usan la lista de troncos retirados y las losas de calzada.

## Fuentes

- **Planta de estaciones:** capa «Esquemas estaciones» de TransMilenio S.A. (1.085 polígonos). Donde no hay esquema vigente (Avenida 68, Ciudad de Cali, Danubio y las temporales o reconstruidas de la Caracas), la isla se deduce de las paradas de OpenStreetMap del 19 de diciembre de 2026.
- **Qué opera hoy y con qué rutas:** GTFS de TransMilenio S.A. del 21 de diciembre de 2026.
- **Puentes peatonales:** inventario de puentes del IDU y OpenStreetMap.
- **Vías y paradas:** © colaboradores de OpenStreetMap, ODbL.
- **Relieve:** MDT de IDECA.

Molinos se corrió 7,6 m respecto al esquema oficial para que quede entre los dos carriles y frente a las paradas de OpenStreetMap.

## Reproducir la planta

Los guiones de `fuentes/` esperan una carpeta de trabajo con `oficial/` (GeoJSON de las capas), `gtfs/g.zip` y `osm/bogota.osm.pbf`.

```sh
GIS=https://gis.transmilenio.gov.co/arcgis/rest/services
Q='query?f=geojson&outSR=4326&outFields=*&where=1%3D1'
curl "$GIS/Troncal/consulta_esquemas_estaciones/FeatureServer/0/$Q" -o oficial/esquemas.json
curl "$GIS/Troncal/consulta_estaciones_troncales/FeatureServer/0/$Q" -o oficial/est2.json
curl https://storage.googleapis.com/gtfs-estaticos/GTFS_20261221.zip -o gtfs/g.zip
curl -L https://download.bbbike.org/osm/bbbike/Bogota/Bogota.osm.pbf -o osm/bogota.osm.pbf
python3 fuentes/ext.py && python3 fuentes/gtfs.py && python3 fuentes/referencia.py
python3 planta.py referencia.json
```

## Pruebas

- `source/prueba_estacionesTM.mjs`: las 145 abiertas. Asiento del andén entre 0,75 y 1,90 m sobre el terreno, costado del bus a 0,05–0,35 m del borde, camino a pie desde la calle hasta cada grupo de andenes y personas adentro. `--detalle` lista las fallas.
- `source/prueba_estacionTM.mjs`, `prueba_accesosTM.mjs`, `prueba_recorridosTM.mjs`, `prueba_atascosTM.mjs`, `prueba_pasajerosTM.mjs`, `prueba_viajeTM.mjs` y `prueba_interiorBus.mjs`: cada pieza por separado.
- `ver_viaje.mjs` hace el viaje completo en Chrome con las teclas del juego. `medir_costo.mjs` compara tiempo, llamadas y triángulos entre dos carpetas `dist`. `diagnostico.mjs` calcula la nota por estación.

## Referencias de tipología

- Portal Norte, Terminal y Calle 187 figuran en la documentación operativa de Usaquén. Portal Tunal documenta el uso combinado de dársenas y el acceso al cable. [TransMilenio, Usaquén 2026](https://www.transmilenio.gov.co/files/a0a6bf6d-9130-4aaf-80d8-acbb1825cec9/019eae27-1175-7138-89c7-37aea1a4b67b/Rendicion-de-cuenta-de-Usaquen-2026.pdf#page=4) · [La Rolita, Portal Tunal](https://odt.gov.co/portal-del-tunal/)
- Banderas sirve de referencia para las estaciones con transbordos. La documentación de puertas diferencia los puntos del Eje Ambiental de las estaciones habituales. [TransMilenio, Estaciones Intermedias](https://prueba-portal.transmilenio.gov.co/viaje-en-transmi/como-utilizar-transmi/infraestructura-del-sitp/estaciones-intermedias) · [TransMilenio, actualización de puertas](https://www.transmilenio.gov.co/comunicaciones/publicaciones/2022/se-adjudico-la-licitacion-de-las-nuevas-puertas-para-las-estaciones-de-transmilenio)
- Boyacá se cotejó con la vista de la estación ampliada y con la referencia histórica del enlace a Titán. La referencia de Biblioteca permite comprobar proporciones de una estación sencilla. [IDU, ampliación de Boyacá](https://www.idu.gov.co/Archivos_Portal/2023/servicio-a-la-ciudadania/consulte-sus-requerimientos/06-junio/29-06-23/1202334601109951.pdf#page=3) · [Wikimedia Commons, Boyacá](https://commons.wikimedia.org/wiki/File:Bogot%C3%A1_Avenida_Ochenta_estaci%C3%B3n_Av_Boyac%C3%A1_Trnsmilenio_Centro_Tit%C3%A1n_Plaza.JPG) · [Wikimedia Commons, Biblioteca](https://commons.wikimedia.org/wiki/Category:Biblioteca_(estaci%C3%B3n))
- La señalética de la red se tomó como criterio para contrastes, cenefas y posición del nombre. [TransMilenio, señalética](https://portalold.transmilenio.gov.co/publicaciones/153345/la-nueva-senaletica-ha-transformado-la-experiencia-del-usuario-en-el-sistema/index.html)

## Accesos peatonales

`accesosTM.js` trae los puentes y las cebras que llevan de la calle a cada estación. Se genera así, después de `planta.py`:

```
P=~/bogotown-tm-datos/.venv/bin/python; D=~/bogotown-tm-datos
$P source/transmilenio/vias_accesos.py $D/referencia.json $D/osm/bogota.osm.pbf $D/accesos/vias.json
node source/transmilenio/previas_accesos.mjs $D/accesos/previas.json
$P source/transmilenio/accesos.py $D/referencia.json $D/accesos/vias.json $D/accesos/previas.json
node source/prueba_accesosTM.mjs --detalle
```

- `bocas.py` corrige la planta para que la boca quede donde llega el puente: donde TransMilenio dibuja la rampa como parte del acceso, la separa. Lo usa `planta.py`.
- `casos_accesos.py` reúne lo que no sale de los datos: trazos a mano, nodos de OSM mal compartidos, ramales de pasarelas ya hechas y bajadas que faltaban.
- El perfil se resuelve como un sistema lineal con mínimos sobre calzada (5,9 m) y sobre cubiertas, y apoyos en el andén de la calle y en `cotaPiso`. Rampas hasta 15 % (lo normal, 11,5 %), escaleras hasta 33°.
- Un punto de pasarela puede llevar un cuarto valor: `0` fija su propia cota y el id de una estación la toma del andén (`perfilPasarela.js`).
- Los túneles peatonales no se construyen: esas estaciones conservan su boca a ras.

## Aspecto de los puentes

`puenteTM.js` dibuja los puentes que entran a una estación; los demás conservan el modelo de `pasarelas.js`. El trazado, los anchos y las cotas no cambian. Las fotos se miraron en Wikimedia Commons y en notas del IDU; ninguna se usa en el juego.

| Familia | Cómo es | Dónde | Evidencia |
| --- | --- | --- | --- |
| `tipica` | dos celosías laterales grises que hacen de baranda, cordón superior ancho, piso de lama metálica y pilas en V sobre dado de concreto | NQS, Autopista Sur, Calle 80, Américas, Suba y buena parte de la Autopista Norte | [CAD](https://commons.wikimedia.org/wiki/File:Bogot%C3%A1_estaci%C3%B3n_TransMilenio_CAD_barrio_La_florida_Occidental.JPG), [SENA](https://commons.wikimedia.org/wiki/File:V%C3%ADa_peatonal_en_la_parada_Sena_Bt%C3%A1.jpg), [Prado](https://commons.wikimedia.org/wiki/File:Prado_tm_Bog_sep_2018_-_2.jpg), [Granja](https://commons.wikimedia.org/wiki/File:Tm_Granja_Cl_80_Bogot%C3%A1_3.jpg), [Mandalay](https://commons.wikimedia.org/wiki/File:BOG_Mandalay_Transmilenio.JPG) |
| `amarilla` | la misma celosía con placas de concreto y pasamanos amarillo | Calle 26, Terminal y el puente de la calle 94 | [Salitre El Greco](https://commons.wikimedia.org/wiki/File:T%C3%B3tem_de_la_estaci%C3%B3n_Transmilenio_Salitre_-_El_Greco.JPG), [Terminal](https://commons.wikimedia.org/wiki/File:2017_Bogot%C3%A1_Autopista_Norte_Puente_Peatonal_estaci%C3%B3n_Terminal.jpg) |
| `concreto` | viga y columnas de concreto con ménsula, baranda de tubos | Mazurén, Calle 142, Calle 85, Héroes y Banderas | [Héroes](https://commons.wikimedia.org/wiki/File:H%C3%A9roes_-_Estaci%C3%B3n_de_TransMilenio_en_Bogot%C3%A1.jpg), [Calle 85](https://commons.wikimedia.org/wiki/File:Bogota_estaci%C3%B3n_Calle_85.jpg), [Mazurén](https://commons.wikimedia.org/wiki/File:Bogot%C3%A1,_Autopista_Norte_estaci%C3%B3n_Transmilenio_Mazur%C3%A9n.JPG), [Calle 142](https://commons.wikimedia.org/wiki/File:C142_Bog_agt_2019.jpg), [Banderas](https://commons.wikimedia.org/wiki/File:Totem_Banderas.JPG) |
| `inferior` | cercha bajo el piso, postes y tubos arriba, columnas redondas | Pradera | [Pradera](https://commons.wikimedia.org/wiki/File:Parda_tm_Pradera_my_2019_Bog.jpg) |

- Terminal lleva una jaula de pórticos y lamas sobre el vano. En la foto se ve por dentro; el largo es estimado.
- El segundo puente de Calle 100 cruza por la calle 94 y es atirantado: mástil central, tensores hacia los dos costados y piso de concreto ([IDU, julio de 2013](https://bogota.gov.co/asi-vamos/obras/obras-del-nuevo-puente-peatonal-de-la-estacion-tm-en-la-calle-100-tien), [IDU, octubre de 2013](https://bogota.gov.co/mi-ciudad/obras/al-servicio-nuevo-puente-peatonal-de-la-calle-94)). La altura del mástil es estimada.
- Las fotos son de 2011 a 2019, salvo las del IDU. Una estación sin foto propia usa la familia típica.
- Cerca del suelo (menos de 1,2 m) la rampa es maciza con baranda de tubos, como en Granja y Avenida Boyacá.
- Nada baja más de 0,505 m del piso lejos de una pila: es el fondo con que `prueba_accesosTM.mjs` mide el gálibo.
- `source/prueba_puenteTM.mjs` revisa familias, paso libre por el eje, gálibo y triángulos.

## Gente entre la ciudad y la estación

`caminosTM.js` guarda, por boca, el camino por el puente o la cebra hasta el andén y 60 a 120 m más hacia paraderos y fachadas. Se calcula con los obstáculos del juego (`ciudad_a_pie.mjs`) y hay que rehacerlo si cambian la planta, los accesos o las celdas de la ciudad cerca de una estación:

```
node source/transmilenio/caminos.mjs --detalle      # todas, unos 6 minutos de CPU
node source/transmilenio/caminos.mjs --solo Ricaurte # solo esa, conserva el resto
node source/prueba_caminosTM.mjs
```

- `afueraTM.js` mueve a cada persona en coordenadas del camino (metros desde la boca y metros a un costado). Nadie se sale del tablero ni pisa la calzada fuera de una cebra.
- La gente nace y se retira a más de 75 m o a espaldas del jugador. Quien llega a su destino a la vista espera ahí y, si no lo dejan de mirar, se devuelve.
- Sin salida a la calle: Portal Norte (en la realidad es un túnel; solo hay transbordo entre plataformas) y Portal 20 de Julio (faltan cebras desde sus bocas).

## Recorridos, flota y estructuras

`recorridosTM.js` tiene 48 recorridos de ida o de vuelta sacados del GTFS y trazados sobre las vías exclusivas de OSM. Se genera después de `planta.py`, y las estructuras después de los recorridos:

```
P=~/bogotown-tm-datos/.venv/bin/python; D=~/bogotown-tm-datos
$P source/transmilenio/recorridos.py $D      # 5 a 10 minutos
$P source/transmilenio/estructuras.py $D
node source/prueba_recorridosTM.mjs
node source/prueba_estructurasTM.mjs
node source/prueba_tm.mjs
node source/transmilenio/prueba_red.mjs
```

- Al terminar un recorrido el bus sigue por otro (`sigue`), así que en los portales no aparece ni desaparece nadie. Solo se corta en Soacha, 30 m después del borde del mapa.
- `corregir` deja el carril paralelo al andén, lo corre hasta 4,22 m del borde donde cabe un segundo bus y lo saca de las piezas de estación. `despejar` repite la revisión con la carrocería completa. Los nodos corregidos son comunes a todas las rutas.
- Cada parada usa el vagón que dice el GTFS. `repartir` pasa rutas a los vagones que quedaban solos. Los puestos son los mismos de `centros()` en `estacionTM.js`, para que las puertas coincidan.
- El articulado abre por la izquierda. Las plataformas a la derecha de la marcha son de alimentadores y duales, y no se usan.
- `marchaTM.js` es la cinemática (eje, arrimo, huella) y `flotaTM.js` la flota. Las constantes de `marchaTM.js` están repetidas al comienzo de `recorridos.py`: hay que cambiarlas juntas.
- Entre el Portal Américas e Islandia no hay calzada exclusiva: K63 y Z63 van por la calzada mixta de la carrera 86 y la transversal 85.
- `estructuras.py` calcula la rasante sobre el MDT con 4,85 m libres y pendiente de diseño de 6,6 a 8 %. Son cotas estimadas, no levantadas. Al final imprime cada puente y cada paso inferior con su resultado, incluidos los que no caben y quedan a ras.
