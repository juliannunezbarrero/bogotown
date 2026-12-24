# Armas reales

Las diez armas del catálogo (`dist/arsenal.js`) están hechas hoy con cajas y
tubos en `modeloArma()` de `dist/protagonista.js`. Aquí se convierten mallas
reales al mismo formato compacto de los carros para reemplazarlas. Se ven de
muy cerca, en primera persona, así que la fidelidad importa más que en un carro.

## Método

1. Buscar la malla del arma exacta (ver "Fuentes"). Bajarla a
   `~/bogotown-mallas/armas/<id>/` con `python3 source/autos/bajar.py <uid> armas/<id>`.
2. Escribir `source/armas/modelos/<id>.json` (y, si hace falta partir o limpiar
   la malla, el ajuste `source/armas/modelos/<id>.py`, que corre dentro de
   Blender con `bpy, bmesh, np, re, math, cfg, activar, Matrix`).
3. Convertir: `blender -b --python source/armas/convertir.py -- <id>`.
   Con `PERFIL=1` delante imprime la silueta de lado cada centímetro.
4. Fotos: `source/armas/foto.sh <id>` deja `capturas/<id>-angulos.png` y
   `<id>-lado.png`. Mirarlas y corregir hasta que quede bien.

El ejemplo más sencillo es `beretta92`, que no necesita ajuste:
`modelos/beretta92.json`. El `glock17` muestra un ajuste que parte y corrige la malla.

## Configuración

```json
{"nombre":"Beretta 92FS","archivo":"armas/beretta92/<uid>.glb",
 "autor":"...","licencia":"CC BY 4.0","fuente":"https://sketchfab.com/3d-models/<uid>",
 "clase":1,"canon":"-Y","arriba":"+Z","largo":0.217,
 "agarre":[0.05,0.035],"apoyo":[0.06,0.33],
 "piezas":[["Slide|Barrel","metal",{}],["Grip","mate",{"color":"1b1b1d"}],["Bullet","omitir",{}]]}
```

- `clase`: 1 arma corta (una mano), 2 arma larga (dos manos). Es la del catálogo.
- `canon` y `arriba`: hacia dónde apunta el cañón y qué eje es arriba en la
  malla ya importada en Blender (`+X`, `-Y`, `+Z`...). El conversor deja el
  cañón en +Z y arriba en +Y, sin espejar.
- `largo`: largo total real en metros. Fija la escala.
- `agarre`: `[y, z]` del centro de la empuñadura (donde va la palma), en el
  marco de medida: y desde el punto más bajo del arma, z desde su extremo
  trasero. Se saca del perfil de `PERFIL=1` y se confirma en la foto `lado`,
  donde la marca roja debe caer en el centro de la empuñadura.
- `apoyo`: solo armas largas. `[y, z]` de donde va la otra mano, en el mismo
  marco: la cara de abajo del guardamano (o de la corredera en la escopeta).
  Marca verde.
- `mira` (opcional): `[y, z]` de la línea de mira, si el arma lleva mira telescópica.
- `piezas`: reglas `[expresión regular, pieza, opciones]` sobre "objeto|material";
  gana la primera que coincide. Piezas: `metal` (acero, aluminio, cromo),
  `mate` (polímero, madera, goma, baquelita, correas) y `omitir`.
  Opciones: `color` (hex fijo), `tris` (meta de triángulos de toda la regla),
  `reducir` (proporción), `angulo` (grados para aristas vivas, 38 por defecto),
  `textura:false` (no tomar el color de la textura).
- `soldar` (opcional, metros): une vértices coincidentes antes de reducir.

## Ejes y manos

En el juego el cañón apunta a +Z, Y es arriba y la mano derecha del jugador
queda hacia -X. La ventana de expulsión de casi todas estas armas va a la
derecha del tirador, o sea hacia **-X** (se ve en el segundo cuadro de
`angulos`). Si aparece del otro lado, la malla está espejada: corrígela en el
ajuste (escala -1 en un eje y voltear normales), no la dejes así.

Las manos las pone el juego: la malla no debe traer manos, brazos, balas
sueltas, cargadores de repuesto, bípodes abiertos, correas colgando ni bases.

## Presupuesto

Hasta 5.000 triángulos las cortas y 7.000 las largas. No hay nivel lejano.
Lo que más se ve es la parte de atrás y de arriba (corredera, mira, martillo,
cerrojo): que ahí queden los triángulos. El interior del cañón y las piezas
internas se pueden borrar.

## Color

El color va por vértice. Si la malla trae textura, el conversor toma el color
de la textura en cada vértice; si eso deja manchas, pon `color` fijo en la
regla. Acabados de fábrica: negro o pavonado, madera en el AK-47 y en el
Model 10, polímero negro en Glock y Galil ACE. Nada de pieles de colores,
dorados, calcomanías ni camuflajes.

## Fuentes

Solo mallas con licencia CC-BY o CC0 que se bajen sin iniciar sesión:

- Objaverse (Hugging Face): `python3 source/autos/buscar.py "<consulta>"` busca
  en Sketchfab y marca SI cuando el modelo está en Objaverse. El índice local
  `~/bogotown-mallas/objaverse/objaverse_nombres.tsv` (uid, nombre, licencia,
  caras, autor, etiquetas, descripción) se puede revisar con grep o awk.
- Copias en GitHub: `python3 source/autos/buscar_github.py <uid>`.

**Procedencia.** El proyecto no publica mallas sacadas de juegos comerciales
ni de vendedores, aunque estén subidas como CC-BY. Señales para descartar:
nombres de juego en el título, la descripción o las etiquetas (CS:GO, Call of
Duty, PUBG, Free Fire, CrossFire, Warface, Tarkov, Battlefield...),
nombres de archivo tipo `Prefab_1P_...`, pieles con nombre propio, o el sello
de un vendedor. Tampoco escaneos ni modelos generados con IA. Ante la duda,
otra malla; si no hay ninguna limpia, dilo en el reporte.

## Revisión

Antes de entregar, mirar las dos capturas y comprobar:

- Es el modelo y la variante pedidos; si no, cuál es y en qué se diferencia.
- Proporciones contra la ficha real: largo, alto y largo del cañón.
- La marca roja cae en el centro de la empuñadura; la verde, bajo el
  guardamano; la amarilla, en la boca del cañón.
- La ventana de expulsión mira a -X.
- No hay huecos, caras negras ni piezas rotas; metal y mate bien repartidos.

## Entrega de cada arma

Reporte con: estado (listo, listo con reservas, o sin malla), fuente (uid,
autor, licencia, de dónde se bajó), qué modelo y variante es de verdad, tabla
de medidas reales contra convertidas, triángulos, `agarre`/`apoyo` usados,
qué hace el ajuste, defectos visibles en las capturas y qué quedó sin verificar.
