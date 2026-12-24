# Pasos a desnivel por zona

`viaductos.py` y `desniveles.py` sólo miran a 2.900 m del origen del juego: lo que queda más lejos (la 26, la 53, la 45, La Esperanza) nunca se generó.
Cada zona se agrega aparte, sin tocar los archivos generados de siempre:

| Zona | Guion | Datos que escribe |
|---|---|---|
| Calle 26, de la 3 a la 30 | `source/cruces/26.mjs` | `dist/cruces26.js` |
| Carrera 30 | `source/cruces/30.mjs` | `dist/cruces30.js` |
| Avenida 68 con La Esperanza y la 26 | `source/cruces/68.mjs` | `dist/cruces68.js` |
| Los demás, por eje | `source/cruces/motor.mjs ciudad` | `dist/crucesCiudad.js` |

- El guion lee sus ejes de `source/cruces/datos/<zona>.json` (identificadores y ejes de OSM, más las correcciones hechas contra foto) y es idempotente.
- `dist/crucesZonas.js` suma las zonas a `desnivelesDatos.js`, `tableros.js` y `accesosViales.js`. No hay que tocar ni `viaductos.js` ni `desniveles.js` para agregar un cruce.
- Formatos: `tableros` y `reemplazos` como `tableros.js` y `accesosViales.js` (grupo, nombre, carriles, semiancho, sentido, bus, …, eje `[x,z,h]`, pilares);
  `pasos` como `pasosInferiores`; `excavaciones`, `niveles`, `bordillos` y `ejes` como `excavacionesCiudad`, `nivelesCiudad`, `bordillosCiudad` y `ejesHistoricos`.
- `pasos` acepta por estación `[x,z,h,lados,semiancho]`, y rutas «separador» (noveno dato `true`, cerradas) con estaciones `[x,z,piso,0,semiancho,cima,techada]`:
  el bordillo o talud entre dos calzadas de una misma zanja, con columnas bajo la losa.
- Un tablero con `'fijo'` en el décimo dato trae cotas medidas: `rasante_tableros.mjs` no las suaviza, sólo pone estribos y pilas.
- `calzadasTM` de la 26: bahías lisas donde el bus, al arrimarse a una estación, se salía de su losa. Las calcula `26.mjs` desde `recorridosTM.js`:
  si cambian los recorridos, hay que volver a correrlo.
- `calzadasTMQuitar` (`'x,z|x,z'`): tramos de losa de TransMilenio a ras que quedaban pintados sobre una zanja.
- `cajasTM` (`[x0,z0,x1,z1]`): los puentes y pasos de `estructurasTM.js` que suben o bajan ahí se quitan, porque la zona trae los suyos. Su excavación se cierra entera, también fuera de la caja.
- Relieve: ver la sección de abajo. Lo que además haya que rellenar va en `source/cruces/<zona>_relieve.mjs`, idempotente y limitado a la caja de la zona.
  Donde el suelo es de IDECA ya trae la zanja real: bajar la calzada encima de ella la hunde dos veces.
- Orden: `relieve_ideca.mjs` → `<zona>_relieve.mjs` → `<zona>.mjs` → `node source/rasante_tableros.mjs` → sellos.
- La 26 además: `26_datos.py ~/bogotown-t-datos/via26` antes de todo, sólo si cambian ejes o cotas, y `26_suelo.mjs` después (piso de la plaza de la 34 y talud del retorno).
  `26_transversales.mjs --lista --antes <carpeta>` compara el suelo con otro. Prueba: `node source/prueba_cruces26.mjs`.
- Al final de cualquier cambio de relieve: `estaciones_relieve.mjs` (suelo parejo bajo las estaciones que rozan un talud) y otra vez `motor.mjs ciudad` y `rasante_tableros.mjs`.
- Después de `rasante_tableros.mjs`: `source/transmilenio/caminos.mjs --solo <estación>` en las estaciones con obra cerca. Una pila o un muro nuevo puede quedar en el camino guardado de la gente.
- Pruebas de cierre, además de las de cruces: `caminosTM`, `estacionesTM`, `accesosTM`, `apoyos`, `huecos_mdt`, `cruces/prueba_relieve_ideca.mjs` y todas las que dé
  `git grep -l "crucesZonas\|desniveles\|rasantes\|ciudad\.js" -- 'source/prueba_*.mjs'`: varias sacan funciones de `ciudad.js` y fallan si se les agrega un nombre nuevo.
- `salidas_elevadas` (en un cruce de `ciudad_cruces.json`): estación que va sobre el puente y no tiene puente peatonal. Da el andén por el borde del tablero, el relleno bajo la cebra y el camino hasta la calle.
- La 30 además: `30_relieve.mjs`, que deja a la cota de la calle las orillas del Río Salitre entre la 68 y la 63.
- Correr `relieve_ideca.mjs` obliga a correr después los `<zona>_relieve.mjs`: sus cotas mandan.

## Zona `ciudad`: el generador (punto 44)

Todo lo que marcó el auditor fuera de la 26, la 30 y la 68 sale de un solo guion, por eje vial. `motor.mjs <zona>` es el mismo de la 30 (`30.mjs` lo llama).

1. `datos/ciudad_cruces.json`: por eje, sus cruces: `sobre` y `bajo` (vías de OSM que van arriba o por túnel). Retoques por cruce, todos opcionales:
   `retoques` (`{"<vía>":{"pie":[a,b],"carriles":n,"semi":m,"alto":m}}`), `sin` (vías que no van), `bus` (también los puentes de TransMilenio; si no, los hace `estructuras.py`),
   `plataformas` (estación que va sobre el puente), `reemplaza` (ocupa el lugar de los tableros de `viaductos.py` que cubra), `hundidas` (vías que van juntas bajo tierra aunque OSM no las marque túnel), `sobre_ideca` (el cruce cae en una página que ya era de IDECA y sí se cambia: va en `franja_ciudad_ideca.json`), `sin_ramales`, `solo_relieve`, `omitir` y `pendiente` con `por_que`. `_hondonadas` y `_ladeadas`: lo que la rejilla de 8 m no resuelve, con su razón. `_empinadas`: cruces cuya calle real ya pasa del tope de pendiente, con su límite. `rio`: puentes largos de estribo a estribo sobre el río, con su relieve en la zona `ciudad_rio`; `franja`: ejes que se corrigen además de los del cruce. `claro`: el puente salva el río de un solo vano, sin pilas en el agua. `_losas`: retoques de una losa sobre agua (ancho, carriles). `techo` en un deprimido: tramo techado que el juego no tiene como calle. `_sin_losa`: calles sobre agua que no llevan losa, con su razón. `_misma_cota`: carriles de TransMilenio en trinchera propia que se suben a la cota de la calzada.
2. `uv run -q --with osmium,numpy,pillow python -I source/cruces/ciudad_datos.py <bogota.osm.pbf> <baldosas 2025> <ejes...>` escribe `ciudad.json` y `franja_ciudad.json`.
   Se le pasan siempre **todos** los ejes ya hechos: `boyaca cali c80 c13 autosur autonorte septima resto salidas`.
3. `relieve_ideca.py ciudad <baldosas>` → `ciudad_relieve.py <pbf> <baldosas>` (calles planas de lado a lado) → `relieve_ideca.mjs ciudad`.
   Si la franja cambia, volver antes a las páginas de relieve de la base (`git checkout <base> -- dist/ciudad/urbana/mdt dist/ciudad/mdt`) y borrar `base_ciudad.json.gz`.
4. `motor.mjs ciudad` → `source/transmilenio/estructuras.py` → `motor.mjs ciudad` otra vez → `rasante_tableros.mjs` → `previas_accesos.mjs` y `accesos.py`.
5. `node source/prueba_crucesCiudad.mjs`.

El motor imprime lo que pide retoque: `ESTRECHO` y `ROCE` (no cabe junto a otra calzada), `EMPINADO` (más de 10 %), `CORTA LA BOCA` (una calle cruza una rampa abierta).
Las baldosas ya están en `~/bogotown-t-datos/relieve2025`; `relieve_ideca.py` las busca como `<u>_<v>_m80.tif`: basta una carpeta de enlaces.

## Relieve IDECA por franjas (`relieve_ideca`)

Las páginas urbanas del relieve (`paginaUrbana(i,j)`) venían de SRTM, del año 2000, con los puentes y edificios como lomas de hasta 9 m.

1. `source/cruces/datos/franja_<zona>.json`: `ejes` y `cajas` donde manda IDECA hasta `puro` metros; de ahí a `orilla` se funde con lo que había.
   `alisar` (`[semiancho, eje]`) rellena desde los lados lo que IDECA deja mal bajo una vía: el canal que cruza por debajo, una obra abierta, un surco bajo un tablero.
   Con un tercer dato, `[semiancho, eje, cota]`, pone el suelo a esa cota sobre 2.550: lo que cubre un deprimido.
   `orilla - puro` de 40 m como mínimo; con 250 m ninguna calle nueva junto a la 30 pasa del 8 % en la orilla.
2. `uv run -q --with numpy,scipy,pillow python source/cruces/relieve_ideca.py <zona> <carpeta para las baldosas, fuera del repo>` baja IDECA y escribe `relieve_<zona>.json.gz`:
   filas `[gz, gx inicial, cotas, pesos]`. Muestra en x = 8·gx, z = 8·gz − 115; cota en 1/40 m sobre 2.550; peso de 0 a 255. Sólo si cambia la franja.
   También se puede escribir ese archivo con otro guion: las cotas se aplican tal como vienen.
3. `node source/cruces/relieve_ideca.mjs` las aplica. Junta todas las zonas con el mayor peso por muestra, es repetible y no toca las páginas que ya eran de IDECA.
   Lo que haya que rellenar en ésas va en `<zona>_relieve.mjs`.
4. Lo que guarda alturas ya calculadas se rehace después: `rasante_tableros.mjs`, y `estructuras.py` y `accesos.py` de `source/transmilenio` (órdenes en su README).
   Estaciones, metro, edificios, árboles y pasarelas de `pasarelasDatos.js` preguntan `altura()` al armarse.
5. `node source/cruces/prueba_relieve_ideca.mjs`: repetible, solapes iguales y válido si el suelo de partida ya es IDECA.
6. `node source/cruces/hondonadas.mjs [--base <commit>]`: calles a ras, también las transversales, que se hunden en un canal o una zanja de IDECA. Debe dar 0.

## Otros datos que puede dar una zona, todos opcionales

`pasarelas`, `calzadasTM`, `cajasCalzadaTM` (dentro mandan los carriles de la zona), `cambiosBordillo` (`{sector:[[los que se retiran],[los que quedan]]}`) y `aspectos`. Ejemplo completo: `68.mjs`.
   `respeta` (`[x0,z0,x1,z1,m]`): caja con relieve propio; el peso baja a cero en los `m` metros antes de llegar a ella.
5. `node source/cruces/hondonadas.mjs --base <commit>`: calles a ras que se meten en una zanja, antes y ahora.
6. `node source/cruces/prueba_relieve_ideca.mjs`: repetible, solapes iguales y válido si el suelo de partida ya es IDECA.

### Zona `deportes`: Unidad Deportiva El Salitre, Compensar y Jardín Botánico

IDECA en la caja x -4520 a -3560, z 2930 a 4200, fundido en 300 m. Sólo relieve: no hay tableros ni pasos.
`respeta` deja quieta la página -4_4 (parque y glorieta de la 63, x > -3456), que ya tenía suelo propio y hacía un escalón de 2 m.
`alisar` rellena la ciclorruta que cruza una zanja del parque en (-3456,4134).

| Suelo, mínimo a máximo | Antes | Ahora |
|---|---|---|
| Pista de atletismo | -5,0 a 2,8 m | -0,6 a 0,5 m |
| Velódromo | 1,0 a 2,9 m | 0,0 a 1,0 m |
| Coliseo El Salitre | 1,7 a 4,7 m | -0,3 a 0,6 m |
| Compensar | -2,7 a 5,6 m | -1,2 a 1,8 m |
| Jardín Botánico | 0,5 a 6,2 m | -1,2 a 4,5 m |

En las 1.333 vías, senderos y ciclorrutas de la franja y su fundido: hondonadas nuevas de más de 1,2 m, 0; tramos de 16 m
nuevos de más de 8 %, 0 (en total bajan de 37 a 15 puntos). `rasante_tableros.mjs` no cambia nada: no hay tableros en la zona.

### Zona `country`: Country Club

La zona `country` (Country Club) sale de `country_relieve.py`, que usa las muestras ya bajadas y deja planos los lagos. Después de `relieve_ideca.mjs` va `country_relieve.mjs`.

## Canal Córdoba (`franja_cordoba.json`)
En la página `mdt/-4_-4` las filas al norte de z -3230 estaban corridas hasta 130 m al occidente: la zanja del canal salía en diagonal, al lado del cauce.
1. `uv run -q --with numpy,scipy,pillow python source/cruces/franja_cordoba.py ~/bogotown-t-datos/relieve2025` escribe la franja, con las calles y edificios del borde a la cota de su eje.
2. `relieve_ideca.py cordoba <carpeta>` y `node source/cruces/relieve_ideca.mjs cordoba` (con el nombre de la zona no toca las demás).
3. `node source/cruces/medir_cordoba.mjs despues.json antes.json` compara lado, hondonadas y bases de edificios.

Si se achica la franja hay que devolver primero las dos páginas (`mdt/-4_-4` y `urbana/mdt/-4_-5`): lo que sale de ella no se deshace solo.

### Zonas `calle13` y `puenteAranda`: la 13 de la Carrera 30 a la 68

`source/calle13/relieve.sh <resultado.npz> <baldosas m80>`: `franjas.py` escribe las dos franjas (avenida, y caja de la obra de Puente
Aranda), `relieve_ideca.py` baja las cotas y `plano.py` nivela la sección de cada calle con la mezcla de la orilla ya hecha. Donde manda otra
zona (`30`, `ciudad` en la 68) no escribe. `relieve_ideca.mjs <zona>` mira el peso de todas, así que se pueden aplicar en cualquier orden.
Si `ciudad` o `30` cambian junto a la 13, se vuelve a correr `relieve.sh`.

| | Antes | Ahora |
|---|---|---|
| Puntos de calle con más de 5 % de lado a lado, `calle13` / `puenteAranda` | 578 / 446 | 0 / 3 (máximo 5,1 % en la Carrera 44) |
| Tramos de 16 m con más de 5 / 8 % a lo largo | 66 / 4 | 8 / 0 |
| Edificios con más de 1 / 2 / 3 m de desnivel bajo su huella | 397 / 102 / 37 | 303 / 75 / 25 |
| Hondonadas en toda la ciudad | 9 | 9 |

## Centro occidental (`relieve_centro.json.gz`, punto 62)
De la Carrera 30 a la Sexta A y de la 26 a la Sexta. No tiene franja: las cotas las escribe `source/relieveCentro/relieve.py`.
1. `uv run -q --with numpy,scipy,pillow python source/relieveCentro/relieve.py <carpeta con las baldosas 2025>` (sólo si cambian las calles o los rellenos).
2. `node source/cruces/relieve_ideca.mjs centro` y después `node source/cruces/26_relieve.mjs`, que repone la zanja de la 26.
   `respeta` (`[x0,z0,x1,z1,m]`): caja con relieve propio; el peso baja a cero en los `m` metros antes de llegar a ella.
5. `node source/cruces/hondonadas.mjs --base <commit>`: calles a ras que se meten en una zanja, antes y ahora.
6. `node source/cruces/prueba_relieve_ideca.mjs`: repetible, solapes iguales y válido si el suelo de partida ya es IDECA.

### Zona `deportes`: Unidad Deportiva El Salitre, Compensar y Jardín Botánico

IDECA en la caja x -4520 a -3560, z 2930 a 4200, fundido en 300 m. Sólo relieve: no hay tableros ni pasos.
`respeta` deja quieta la página -4_4 (parque y glorieta de la 63, x > -3456), que ya tenía suelo propio y hacía un escalón de 2 m.
`alisar` rellena la ciclorruta que cruza una zanja del parque en (-3456,4134).

| Suelo, mínimo a máximo | Antes | Ahora |
|---|---|---|
| Pista de atletismo | -5,0 a 2,8 m | -0,6 a 0,5 m |
| Velódromo | 1,0 a 2,9 m | 0,0 a 1,0 m |
| Coliseo El Salitre | 1,7 a 4,7 m | -0,3 a 0,6 m |
| Compensar | -2,7 a 5,6 m | -1,2 a 1,8 m |
| Jardín Botánico | 0,5 a 6,2 m | -1,2 a 4,5 m |

En las 1.333 vías, senderos y ciclorrutas de la franja y su fundido: hondonadas nuevas de más de 1,2 m, 0; tramos de 16 m
nuevos de más de 8 %, 0 (en total bajan de 37 a 15 puntos). `rasante_tableros.mjs` no cambia nada: no hay tableros en la zona.

### Zona `country`: Country Club

La zona `country` (Country Club) sale de `country_relieve.py`, que usa las muestras ya bajadas y deja planos los lagos. Después de `relieve_ideca.mjs` va `country_relieve.mjs`.

### Zona `boyacaNorte`: Avenida Boyacá, de la Calle 183 a la 201

Sale de `boyacaNorte_relieve.py`, que usa las muestras ya bajadas y pone la vía nueva en su terraplén.

### Zona `bosa`: Hospital de Bosa nuevo (punto 17b3)

IDECA en la caja x -13190 a -12920, z 11820 a 12050, fundido en 100 m (hasta x -13290..-12820, z 11720..12150). Sólo relieve. SRTM tenía una loma falsa: el lote iba de -15 a -3,6 m y es plano, a -10 m.
`relieve_bosa.json.gz` sale de `bosa_relieve.py`, con las muestras ya bajadas; se aplica con `relieve_ideca.mjs` (y después los `<zona>_relieve.mjs` de siempre). Sólo cambian las páginas -17_15 y -17_16.

| Dentro de la caja y su orilla | Antes | Después |
|---|---|---|
| Pendiente máxima de calle, en 10 m | 17,0 % (vía interna del hospital) | 4,7 % (Calle 73 Sur, -12850,11990) |
| Tramos de calle sobre 5 % | 58 de 274 | 0 |
| Ladeo máximo de calzada | 7,5 % | 4,4 % (Carrera 102) |
| Quiebre máximo entre tramos seguidos | 4,0 puntos | 1,8 puntos |
| Desnivel bajo cada casa (87): promedio y máximo | 1,50 y 5,1 m | 0,81 y 3,0 m |

Fuera de la orilla el cambio es 0. Cinco casas de la orilla quedan con entre 0,6 y 1,1 m más de desnivel (la mayor, 2200167944, de 1,1 a 2,2 m).
La Carrera 98B (-12804,12193) ya tenía 7,9 % de pendiente; queda fuera de la orilla y no se tocó. Hondonadas nuevas: 0.
