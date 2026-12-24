# Contrato de las personas: lo que el código supone de `calle/*.bin`

Lectura del código en el worktree `bogotown-personas` (rama `personas/realistas`, base V8.0.7), 18 dic 2026.
No se editó nada del juego ni se corrió el juego. Los GLB se inspeccionaron descomprimiendo el gzip con Python y leyendo el JSON y el binario.

Convención: **[V]** = verificado leyendo el código o el GLB (con archivo y línea). **[S]** = supuesto o inferencia que no comprobé ejecutando.

---

## 0. Resumen de lo que más condiciona el reemplazo

1. **El esqueleto es contrato duro, incluida la pose A de 50°.** Los 17 huesos deben tener rotación de reposo identidad, la misma jerarquía exacta (sin clavículas, sin Spine1/2) y los brazos en pose A con el húmero y el antebrazo a 50° bajo la horizontal (dirección (±0.643, −0.766, 0)). `brazos()` escribe rotaciones absolutas (`giro=k*(-.64+…)`) y un eje de codo fijo `(cos .68, sin .68, 0)` que solo es perpendicular al antebrazo con ese ángulo [V vida.js:844-861, 1059; protagonista.js:505, 595-599]. Un modelo en pose T sale con los brazos abiertos 37° y el codo torcido.
2. **Toda la "ropa" de los peatones de hoy depende de los 4 GLB actuales**: el orden de las primitivas, los nombres de material e imagen, rangos de índices de vértice (manos, mangas), coordenadas UV de la cara y unas 60 alturas en metros escritas a mano [V vida.js:191-352, 355-604]. Nada de eso sirve para una malla nueva. Lo de menor riesgo es una rama `asset.extras.realista` que se salte `prepararPieza`, `vestir` (shader actual) y `accesorios`, y deje intactos animación, IK, sombras, reflejos y colisión.
3. **Una sola malla con piel por persona.** Reflejos, sombra solar de actores y la pose compartida toman la *primera* `SkinnedMesh` del grupo [V moviles.js:145, vida.js:963]. Si el modelo nuevo trae varias primitivas, hay que unirlas (hoy lo hace `mergeGeometries`, vida.js:596).
4. **El protagonista, los enemigos, la policía y los otros jugadores son todos `casual-man`** con morral amarillo [V protagonista.js:16; enemigos.js:13-17; multijugador.js:273]. Si se reemplaza `casual-man.bin` en el sitio, `puños()` escribe *morph targets* en índices de vértice fijos (576 y 1043) y `cerrar[i]=…` revienta si no hay morphs [V protagonista.js:380-400, 493, 601]. Hay que meter los modelos nuevos con **nombres de archivo nuevos** y dejar el protagonista en el viejo hasta una segunda fase.
5. **El hundimiento de los personajes de misión no es escala ni clip: es la altura del suelo.** Se ponen en `altura(x,z)` (el terreno), sin sumar el andén (~0.30-0.32 m) ni la calzada (~0.19 m) [V personajes.js:28, 56]. Kevin está en el mismo punto exacto que una ruta de peatón que usa `suelo=.299` [V misiones.js:42 vs vida.js:38, 44]. Enemigos y jugadores remotos tienen el mismo error (0.19 m en calzada) [V enemigos.js:84, 124; multijugador.js:404].

---

## 1. Inventario de usos

| Dónde aparece una persona | Archivo:línea | Modelo | Cómo se instancia |
|---|---|---|---|
| Peatón de andén (rutas fijas y rutas generadas por tramo) | vida.js:30-54, 1226-1238, 1046-1071 | tipo 0-3 (`rutas[i][0]`, `semilla%4`) | `SkeletonUtils.clone` de una plantilla ya **unida en una sola `SkinnedMesh`** (`prepararUnion`); geometría compartida por tipo, material clonado por peatón (vida.js:1053) y esqueleto propio |
| Peatón "lejano" | — | — | **No existe LOD ni impostor.** Más allá de `rad` (69 m escritorio, 46 m móvil) el peatón no se dibuja (vida.js:1076, 1308-1310) |
| Peatón que sólo sale en reflejos (a espaldas del jugador) | vida.js:1306, 1325-1337 | igual | mismo objeto con `visible=false` y `userData.soloReflejo=true` |
| Conductor que se baja del carro robado | vida.js:1097-1106, juego.js:434 | primer tipo cargado de `[0,2,1,3]` | peatón normal (`conductor:true`), con pose de salida en `poseReaccion` (vida.js:990-1008) |
| Conductor dentro del carro (tráfico y carro del jugador) | cars.js:637-741 (`habitaculo`), 926-930, 972-973, 1128-1129 | **ninguno**: malla procedural `'persona'` de óvalos y tubos con textura de cara en lienzo (`caraConductor`, cars.js:127) | pieza fija del vehículo; sólo junto al jugador (≤33 m, 22 m móvil, cars.js:951-953) |
| Jugador en carro | accion.js:193; cars.js:1129 | el mismo conductor procedural del carro | el avatar del jugador se oculta (`p.seat`) |
| Jugador en bici o moto | rides.js:178-236, 300, 304 | **ninguno**: jinete procedural (óvalos, casco) | grupo `rider` visible sólo si `tomado` |
| Ciclistas o motociclistas no jugadores | — | — | no hay [V rides.js:300, 304: `rider.visible=!!q.tomado`] |
| Jugador a pie | accion.js:23; protagonista.js:607-625 | `casual-man` (tipo 0) | `escenaEditable(modelo,true)` (geometría y materiales propios, **9 `SkinnedMesh` sin unir**), morral `Cordillera` en `Chest`, *morph targets* de puño, armas en la mano derecha |
| Personaje de misión y vendedor de la armería | personajes.js:9-22; misiones.js:40-107; armeria.js:6, 31 | `modelo` 0-3 según la misión | `clone(plantilla)` **crudo**: materiales y texturas originales del GLB, sin unir, sin `vestir`, escala 0.92 |
| Enemigos de misión | enemigos.js:13-17, 31-39 | `casual-man` vía `protagonista()` | un avatar de protagonista completo por enemigo (con reserva para reutilizar) |
| Policías | policia.js:112-127 → enemigos | `casual-man` vía `protagonista()` | 2 por patrulla, hasta 5 patrullas |
| Otros jugadores (multijugador) | multijugador.js:260-279, 404-423 | `casual-man` vía `protagonista()` | un avatar de protagonista por jugador |
| Reflejos (vidrios, cubo de entorno) | moviles.js:3-5, 112-170 | el del peatón | `SkinnedMesh.clone(false)` que comparte huesos, geometría y material; sólo para `userData.peaton` (no para protagonista, enemigos ni personajes) y a menos de 25 m (moviles.js:117) |
| Sombra solar de los peatones | sombras.js:139-156 | el del peatón | otra copia `clone(false)` en un pase de profundidad propio (`overrideMaterial` de profundidad), a menos de 28 m y en vista (sombras.js:144-146) |
| Sombra de contacto de peatón | vida.js:867-957 | — | malla de 16 cuadriláteros por peatón, `ShadowMaterial`, recalculada con la pose |
| Sombra de contacto del protagonista | protagonista.js:402-425 | — | 3 cuadriláteros |
| Precalentado de shaders | prepararProgramas.js:35, 43, 47 | — | recorre `userData.peaton` y precarga `material.userData.tejidos` |

Los peatones no proyectan sombra en el mapa de sombras normal (`castShadow` queda en `false` por defecto en `crear`, vida.js:1046-1071) [V]. Los personajes de misión sí activan `castShadow=true` y `frustumCulled=false` en cada malla (personajes.js:16) [V]; si el mapa de sombras estático los vuelve a dibujar no lo comprobé [S].

---

## 2. Lo que el código exige del GLB

### 2.1 Formato y carga

- GLB autocontenido, opcionalmente gzip (primer byte 0x1F) [V modelosPersonas.js:14-25]. `parseAsync(datos,'')`: sin recursos externos.
- Sin `EXT_meshopt_compression`, `KHR_draco_mesh_compression` ni `KHR_texture_basisu`: el loader no tiene decodificador ni KTX2 configurados [V GLTFLoader.js:131-132; modelosPersonas.js:24]. `EXT_texture_webp` y `KHR_mesh_quantization` sí los resuelve el loader de r178 [S por lectura de la lista de extensiones registradas].
- Nombres de archivo fijos: `['casual-man','casual-woman','business-man','business-woman']`, índice = tipo [V modelosPersonas.js:1]. El `.bin` se pide **sin** parámetro de versión [V modelosPersonas.js:15]; el import map sí versiona los `.js` (source/versionar_modulos.py). Un archivo con el mismo nombre puede quedar en caché vieja [S].
- `modeloPersona` devuelve sólo `{scene,animations,asset,clone}`; el `parser` se descarta a propósito para liberar memoria (comentario modelosPersonas.js:4-5). Por eso todo metadato que lea el juego tiene que ir en `asset.extras` (hoy `patronPrenda`, vida.js:498) o en `userData` de algún nodo.
- Semántica del tipo [V]: `tipo%2` = mujer (vida.js:818, 1064, 1138; accesorios 762), `tipo>=2` = formal (vida.js:202, 762). Misiones usan 0 hombre casual, 1 mujer casual, 2 ejecutivo, 3 ejecutiva (misiones.js:40).

### 2.2 Huesos y jerarquía

Medido en los 4 GLB [V]: nodo `Armature` (sin transformación) → `Hips`; la malla es otro nodo raíz sin transformación con `skin 0`. Los 17 *joints*, en este orden:

```
Hips ─┬─ Spine ── Chest ─┬─ Neck ── Head
      │                  ├─ UpperArm_L ── LowerArm_L ── Hand_L
      │                  └─ UpperArm_R ── LowerArm_R ── Hand_R
      ├─ UpperLeg_L ── LowerLeg_L ── Foot_L
      └─ UpperLeg_R ── LowerLeg_R ── Foot_R
```

Qué lo exige:
- Nombres exactos por `getObjectByName`: `Hips`, `Head` (vida.js:1061), `UpperArm_/LowerArm_/Hand_` (vida.js:1058-1059; protagonista.js:505), `UpperLeg_/LowerLeg_/Foot_` (vida.js:800; protagonista.js:502), `Neck` y `Chest` (accesorios, vida.js:779; morral, protagonista.js:20), `Spine` (protagonista.js:495). Los clips se ligan por nombre de nodo (`Hips.quaternion`…). El loader **sanea** los nombres (quita `[ ] . : /`, GLTFLoader.js:3781): `mixamorig:Hips` llegaría como `mixamorigHips`.
- Jerarquía directa sin huesos intermedios:
  - `suela = Hips.y + UpperLeg.y + LowerLeg.y + Foot.y` supone `Hips` hijo de una raíz en y=0 y la cadena de pierna directa (vida.js:803).
  - El IK de pierna usa `muslo.position` en el espacio de `Hips` (vida.js:825; carrera.js:69, 87).
  - El IK de brazo del protagonista usa `h.position` (hombro) en el espacio `cadera·espalda·torso` (protagonista.js:478, 583), o sea `UpperArm` hijo directo de `Chest`, `Chest` de `Spine`, `Spine` de `Hips`. Una clavícula en medio rompe el cálculo.
- Huesos hoja extra (dedos, dedos del pie, mandíbula) no los lee nadie, pero se quedarían en reposo [S]. Lo seguro es **exactamente 17 joints**.
- Escala: metros, sin escala en `Armature` ni en la malla. Todo el código lee `bone.position` como metros.

### 2.3 Orientación y pose de reposo

[V] En los 4 GLB ningún nodo trae `rotation` ni `scale`; las matrices inversas de enlace son traslaciones puras. El código depende de eso:
- Rotaciones absolutas, no relativas al reposo: `muslo.rotation.set(u,0,roll)`, `tibia.rotation.set(w-u,0,0)`, `pie.rotation.set(...)` (vida.js:836-839; protagonista.js:575-578); `b.h.rotation.set(atras,k*.022,giro,'XZY')`, `b.c.quaternion.setFromAxisAngle(b.eje,-flex)`, `b.m.rotation.set(...)` (vida.js:858-860; protagonista.js:595-600).
- Frente +Z, arriba +Y, brazo derecho en −X ("El rig local mira hacia +Z. Su brazo derecho queda en −X", protagonista.js:1-2). La raíz gira con `PI-estado.a` (protagonista.js:621) y los peatones con `atan2` del rumbo (vida.js:1020-1022).
- **Pose A de 50°**: `LowerArm.position` y `Hand.position` van en la dirección (±0.643, −0.766, 0) en los 4 modelos (p. ej. casual-man `LowerArm_L=(0.1929,−0.2299,0)`, `atan(0.2299/0.1929)=50.0°`). Lo usan:
  - `giro=k*(-.64+…)` baja el brazo ~37° hasta ~87° bajo la horizontal (vida.js:857; protagonista.js:595, `-.61`).
  - Eje del codo `(cos .68, ±sin .68, 0)` (vida.js:1059) y `(.766044, ±.642788, 0)` (protagonista.js:505), perpendiculares a ese antebrazo. Comentario: "la plantilla parte en A" (vida.js:842).
  - La geometría de mangas y puños en el shader usa el mismo plano: `a*.643 - y*.766` (vida.js:108, 525, 542; protagonista.js:349, 388).
  - El clip `Idle` lleva el brazo a 85-87° bajo la horizontal con un giro de 35-37° del húmero [V medido en los 4 GLB].
- Codo recto en reposo: `Hand` en la misma dirección que `LowerArm`.
- Piernas verticales con desfases pequeños en z (rodilla +1.0 cm, tobillo −3.6 cm). El IK los lee de los huesos (`alfa=atan2(a.z,-a.y)`, vida.js:802; `ejeMuslo`, carrera.js:20), así que se adapta a otros valores.
- Malla enlazada (bind) en esa misma pose: suela en y=0 (min y de `Sole_*`/zapato = 0.000 en los 4).

### 2.4 Medidas y proporciones escritas como constantes

Medidas actuales [V GLB]:

| | casual-man | casual-woman | business-man | business-woman |
|---|---|---|---|---|
| Hips y | 0.966 | 0.905 | 0.977 | 0.916 |
| Head (joint, mundo) y | 1.582 | 1.483 | 1.599 | 1.500 |
| Tope del pelo y | 1.788 | 1.667 | 1.812 | 1.692 |
| Foot (tobillo) y | 0.0865 | 0.0835 | 0.0874 | 0.0847 |
| Hombro (UpperArm) x | ±0.181 | ±0.159 | ±0.183 | ±0.161 |
| Cadera (UpperLeg) x | ±0.095 | ±0.091 | ±0.096 | ±0.092 |
| Muslo / tibia | 0.427 / 0.429 | 0.402 / 0.399 | 0.432 / 0.434 | 0.407 / 0.404 |
| Húmero / antebrazo | 0.300 / 0.259 | 0.277 / 0.236 | 0.303 / 0.262 | 0.280 / 0.239 |

Constantes que dependen de esas medidas:

- **Leídas de los huesos (se adaptan solas)** [V]: largo de muslo y tibia, ángulos de reposo, altura del tobillo `suela` (vida.js:799-804; carrera.js:18-20); ancho de cadera `l.muslo.position.x` (vida.js:819, 925); largo de húmero y antebrazo del protagonista (protagonista.js:440).
- **Escritas a mano (no se adaptan)** [V]:
  - Zapato del protagonista: `suela=.08646`, `talon=-.08076`, `punta=.20292` (carrera.js:7); pivotes de punta y talón de los peatones `.195`/`-.076`, ×0.94 en mujeres (vida.js:818); pie del protagonista `.086`, pivote `.2`/`-.078` (protagonista.js:557, 560).
  - Altura de cadera del protagonista al correr `.914` (carrera.js:41), en el aire `.955` y tope `1.12` (protagonista.js:549, 565); caída tendida `.25` (vida.js:997).
  - Zancada de peatón `q.paso=1.307` hombre, `1.225` mujer (vida.js:1064); `.805` en el *roll* de pierna (vida.js:827).
  - Colisión de bala con peatón: cápsula de `.28·s` a `1.49·s` hombre / `1.40·s` mujer, radio `.28·s` (vida.js:1136-1138). Enemigos: cilindro de 0 a 1.9 m, radio .4 (enemigos.js:56-59). Disparo enemigo desde 1.42 m (enemigos.js:94).
  - Esferas fijas: peatón `(0,.83,0)` r 1.36 (vida.js:600); protagonista `(0,.96,0)` r 1.35 (protagonista.js:321); reflejo `(0,.92,0)` r 1.28 (moviles.js:150).
  - Cámara en tercera persona a `suelo+1.63` (seguimiento.js:73). Rombo de misión a 2.45 m (personajes.js:27); etiquetas a 2.35 m (enemigos.js:126; multijugador.js:423).
  - Accesorios anclados a `Head`, `Neck` o `Chest` con alturas por tipo: ojos `[.0753,.0614,.0761,.0621]`, coronilla `[.206,.1826,.2127,.1899]`, escalas 0.94 en mujer (vida.js:780-791); toda la geometría del morral, gorra y demás está en metros relativos al hueso (vida.js:637-753). El morral del protagonista igual (protagonista.js:72-110).
  - El shader y la preparación de ropa (sólo modelos actuales, ver 3.1): ~60 alturas absolutas en el espacio del objeto en reposo (hombro 1.27-1.54, torso .91-1.46, cadera .66-1.08, cintura 1.046/1.103, rodilla .464/.495, cuello de camisa `moda.w=[1.502,1.416,1.502,1.421]`, fin de manga `[-.8086,-.4213,-.4761,-.4687]`, etc.; vida.js:102-188, 223, 240-285, 498, 509-571).
- **Escala por persona** [V]: peatones `h=.88…1.06`, ancho `w=.922…1.130`, profundo `.971…1.053` (vida.js:1050-1051); personajes de misión `.92` fija (personajes.js:15); protagonista 1.0.

### 2.5 Clips

[V GLB]: dos clips por archivo, `Idle` (4.0 s, 121 llaves) y `Walk` (1.1 s, 34 llaves). Pistas: rotación de Hips, Spine, Chest, Neck, Head, UpperArm_L/R, LowerArm_L/R, UpperLeg_L/R (Idle) y además LowerLeg y Foot (Walk); traslación de `Hips`. Ninguna en `Hand_*`. Los 4 archivos tienen los mismos clips; sólo cambia la traslación de Hips, escalada a la altura de cada modelo (Idle y 0.962-0.966 en casual-man, igual a su reposo 0.966).

Qué usa cada consumidor:
- Peatones (`ciclos`, vida.js:76-86): exige nombres `Walk` e `Idle` (si falta uno, `clip.duration` revienta en vida.js:1066). **Descarta** las pistas de `UpperArm`/`LowerArm` en los dos y las de pierna en `Walk`. En la práctica el clip sólo mueve tronco, cabeza y cadera; brazos y piernas son procedurales. La traslación `Hips.y` del clip es el techo de la cadera antes del IK (vida.js:811, 828-830) y, en reposo (`q.len=0`), es la altura final (no hay IK de pies parado).
- La duración de `Walk` sólo fija `timeScale` (vida.js:1066); la fase del pie se cuenta desde `action.time/duration` (vida.js:809, 845).
- Protagonista: exige `Idle` y `Walk` y **quita** todo `Arm_`, `Leg_`, `Foot_` (protagonista.js:21-24). Mezcla los dos y congela el tiempo de `Walk` en la fase de la zancada (protagonista.js:525-527).
- Personajes de misión: reproducen `Idle` **completo** si existe (personajes.js:18-19). Es el único consumidor que ve los brazos del clip.

### 2.6 Primitivas, materiales, imágenes y vértices (sólo para el camino actual)

[V GLB] Un solo `mesh` con 8-10 primitivas, una por material; el loader las convierte en hijos `SkinnedMesh` de un grupo con el nombre del mesh y sufijos `_1`, `_2`… (GLTFLoader.js:3971; la prueba busca `Casual_Man_3`, prueba_carga_personas.mjs:76).

| Índice | casual-man | casual-woman | business-man | business-woman | Qué supone el código |
|---|---|---|---|---|---|
| 0 | Skin_3 (sin UV) | Skin_1 | Skin_2 | Skin_5 | cuerpo y manos; manos en rangos fijos de vértices y triángulos `manos=[[[576,998],[1043,1840]],[[300,506],[542,928]],[[262,450],[519,900]],[[227,382],[499,860]]]` (vida.js:426-429, 507); cuello por debajo de `menton` (vida.js:518-522); puños del protagonista en 576…742 y 1043…1209 (protagonista.js:387) |
| 1 | Face_Casual_Man | Face_Casual_Woman | Face_Business_Man | Face_Business_Woman | cara; **el nombre del material decide mujer (`Woman`) y formal (`Business`)** (vida.js:495, 497); su `boundingBox.min.y` es el mentón (vida.js:495-496); UV de cara con ojos en u=.5±.063, v=.499, boca v=.755, mejilla v=.618 (vida.js:295-331, 361-377) |
| 2 | Hair_Black | Hair_Auburn | Hair_Brown | Hair_Black | pelo, volumen por `position.y` y cola (vida.js:266-285); el protagonista busca `Hair_Black` (protagonista.js:324) |
| 3 | Denim | Denim_Dark | Shirt_White | Shirt_White | `i===3&&k<2` = pantalón (zona 3); en formal, camisa (zona 9 si `|x|<.14`) (vida.js:510, 514) |
| 4 | Tee_Navy | Knit_Mustard | Suit_Charcoal | Suit_Navy | prenda superior, dividida por `asset.extras.patronPrenda` en tramos de índice de vértice (vida.js:498, 513) |
| 5 | Sneaker_White | Leather_Tan | Tie_Burgundy | Tights | `i===5&&k===2` corbata reconstruida (vida.js:508, 380-404); `k===3&&i===5` "falda" (vida.js:568-570) |
| 6-9 | suela, reloj, correa | suela, moño | zapato, suela, reloj, correa | zapato, suela | color de `base[i]`; tono `tonos[i]` |

- `patronPrenda` (`asset.extras`) [V GLB]: casual-man `[[0,1],[465,2]]`, casual-woman `[[0,1],[490,2]]`, business-man `[[0,4],[674,6],[1305,5]]`, business-woman `[[0,4],[623,5],[877,7]]`. Pares `[primer vértice, zona]`. Lo genera `reducir_modelos.mjs` (líneas 61-65) al simplificar; el respaldo escrito en vida.js:355-360 (`950`, `876`, `1137`…) es el de las mallas **antes** de simplificar.
- Imágenes por **nombre** (`texture.name` toma el nombre de la imagen): `telas={hair:1,denim:2,oxford:2,jersey:3,rib:3,suiting:3,mesh:4,leather:4}` y la de la primitiva 1 va al canal 5; un nombre desconocido lanza `'Tejido sin índice'` (vida.js:93, 501-503).
- Texturas actuales [V]: cara 1024×512 JPEG (~5 KB, **un dibujo vectorial plano**: relleno de piel liso, cejas, ojos y labios dibujados); pelo 256² y telas 256² o 512² JPEG en mosaico (`wrapS/T=REPEAT`).
- Atributos: el juego exige `position`, `normal`, `skinIndex`, `skinWeight` e índices en todas; `uv` lo crea en cero si falta (vida.js:504). Agrega `prenda` (u8×3: pieza, tejido, zona) y `acabado` (u8×3 normalizado: rugosidad, metal, luz horneada) (vida.js:505, 573-576, 585-586). `mergeGeometries` exige el mismo juego de atributos en todas las piezas.
- Material base por pieza: `color`, `roughness`, `metalness` de cada material del GLB (vida.js:192, 509, 575).
- Protagonista: busca por nombre `Hair_Black`, `Face_Casual_Man`, `Tee_Navy`, `Denim`, `Skin_3`, `Sneaker_White` (protagonista.js:324-341); nombres desconocidos se ignoran sin error.

---

## 3. Qué hace el juego encima del modelo

### 3.1 Preparación de la plantilla de peatón (una vez por tipo, `prepararUnion`, vida.js:491-604)

En pasos que ceden el hilo cada 4 ms (vida.js:64-68, 477-489):
1. Rehace cada mano (una manopla) como palma y cuatro dedos con el mismo presupuesto de vértices, en los rangos fijos de `manos` (vida.js:423-476).
2. Esculpe la cara por coordenadas UV: mandíbula, nariz, pómulos, cejas, labios (`relieveCara`, vida.js:361-377).
3. Adelgaza el cuello, ahueca las manos y hornea oclusión en `acabado.z` (vida.js:516-532).
4. Pliegues de tela por desplazamiento de vértices en cintura, codos, rodillas y tobillos; levanta cuellos, hombros caídos, bota del pantalón, falda (vida.js:533-571).
5. Corbata reconstruida (business-man, vida.js:380-404) y unión de normales de solapa (vida.js:405-422).
6. Une todo en **una geometría y un material** `MeshStandardMaterial({map: cara, side: DoubleSide})` (vida.js:596-603).

### 3.2 Por peatón (`vestir`, vida.js:191-352; `crear`, vida.js:1046-1071)

- Material clonado y `onBeforeCompile` con un solo programa para todos (`customProgramCacheKey='chico-persona-10'`, vida.js:351).
- Color: `tonos[10]` uniformes, índice = número de primitiva. Piel: 17 tonos (`paletaPiel`) con brillo ±7% y corrección de la cara horneada (`tonos[1]=piel/original`) (vida.js:195-200); pelo 8 tonos más canas por edad (vida.js:201, 220); camisetas, pantalones, sastres, camisas y corbatas por paletas (vida.js:89-92, 202-210); hilo de costura (vida.js:224).
- Tela en el fragmento: multiplica por la textura de tejido según `prenda.y` y dibuja costuras, cuellos, puños, cremalleras, grecas, bolsillos, solapas y botones con `confeccion()` en coordenadas de reposo (vida.js:97-189, 333-346).
- Cara en el fragmento: deforma UV para párpados y boca, ojos con iris y brillo, **parpadeo** (`guino`), sombras de cuenca, mejillas, arrugas por edad, barba con ruido (vida.js:292-332, 1039).
- Deformaciones en el vértice, antes de la piel: ancho de torso, pelvis y hombros por `cuerpo` (0.79-1.21, 0.82-1.18, 0.78-1.22; vida.js:217-218, 240-249); "chaqueta abierta" con pliegue (vida.js:254-257); facciones por UV (vida.js:258-265); peinado, cola de caballo con vaivén, pelo largo (vida.js:266-285, 846).
- Estatura y complexión por escala del grupo (vida.js:1050-1051, ver 2.4).
- Accesorio (uno o ninguno): gorra, gorro, audífonos, gafas, gafas de sol, morral, bandolera, capota, carnet, bufanda; malla rígida `MeshPhongMaterial` con color por vértice colgada de `Head`, `Neck` o `Chest`; visible a menos de 39 m (vida.js:606-795, 1043). Con gorra o audífonos se aplasta el pelo (`peinado.x=.24`, vida.js:778).

### 3.3 Animación procedural

- Peatón (`animar`, vida.js:1017-1044): clip de tronco + IK de pierna con planta fija en el andén, pendiente longitudinal y lateral (`apoyar`, vida.js:808-841) + brazos procedurales con vaivén, gesto al conversar y respiración (`brazos`, vida.js:844-863) + mirada y cabeceo (vida.js:1037-1038) + reacciones a golpes, caída y salida del carro (`poseReaccion`, vida.js:986-1016). El IK y los brazos se recalculan cada cuadro hasta 18 m, cada 41 ms hasta 45 m y cada 83 ms más lejos (vida.js:1027).
- Protagonista (`animaciones`, protagonista.js:491-605): clips sólo de tronco, IK de pierna caminando y corriendo (`carrera.js`), saltos y aterrizajes, IK de brazos con arma de una o dos manos (`brazosEquipo`, protagonista.js:427-489), golpes, y puño por *morph target* (protagonista.js:380-400, 601).
- Personajes de misión: nada; sólo `Idle` crudo y giro instantáneo hacia el jugador a menos de 25 m (personajes.js:63).

### 3.4 Niveles de detalle y distancias [V]

| Qué | Escritorio | Móvil | Dónde |
|---|---|---|---|
| Radio de peatones | 69 m | 46 m | vida.js:1076 |
| Peatones visibles a la vez | 16 | 8 | vida.js:1076, 1328 |
| Cupo extra sólo en reflejos (detrás del jugador, ≤15 m) | 3 | 1 | vida.js:1306-1308, 1325 |
| Conductores bajándose | 2 | 1 | vida.js:1100 |
| Accesorio visible | < 39 m | igual | vida.js:1043 |
| Sombra solar proyectada en la huella | se apaga de 30 a 42 m | igual | vida.js:908 |
| Reflejo de peatón | < 25 m | igual | moviles.js:117 |
| Silueta en el mapa solar de actores | < 28 m y en vista | igual | sombras.js:144 |
| Personaje de misión dibujado y animado | < 160 m, sin descarte por frustum | igual | personajes.js:16, 55-64 |
| Conductor dentro del carro | < 33 m | < 22 m | cars.js:951 |

No hay malla simplificada, ni impostor, ni instanciado de personas.

---

## 4. Presupuesto actual medido

### 4.1 Por modelo [V: GLB descomprimido]

| | casual-man | casual-woman | business-man | business-woman |
|---|---|---|---|---|
| Triángulos | 10,106 | 9,316 | 9,698 | 10,144 |
| Vértices | 7,009 | 5,828 | 6,849 | 6,416 |
| Primitivas | 9 | 8 | 10 | 8 |
| Texturas | 5 (cara 1024×512, pelo 256², tela 512², 2 telas 256²) | 5 (ídem) | 6 (cara, pelo, 4 de 256²) | 5 |
| Bytes `.bin` (gzip) | 228,811 | 211,092 | 200,658 | 205,641 |
| Bytes GLB crudo | 560,984 | 498,432 | 512,636 | 480,536 |

`prueba_diversidad.mjs:25` exige **entre 9,000 y 10,500 triángulos** por modelo; un modelo nuevo fuera de esa ventana la rompe.

### 4.2 Dibujos por persona [V por lectura; el conteo de vistas de reflejo por cuadro no lo medí]

| Quién | Llamadas de dibujo en la vista principal | Notas |
|---|---|---|
| Peatón | 1 cuerpo + 1 huella + 0-1 accesorio = **2-3** | además 1 por cada vista de reflejo que lo incluya (<25 m) y 1 en el pase solar de actores (<28 m) |
| 16 peatones (máximo escritorio) | 32-48 | 8 en móvil: 16-24 |
| Protagonista | 9 piezas + morral + huella (+2 del arma) = **11-13** | sin reflejo ni sombra solar de actor |
| Enemigo, policía, otro jugador | igual que el protagonista, **11-13 cada uno** | hasta 10 policías con 5 estrellas |
| Personaje de misión | 8-10 piezas + rombo = **9-11**, sin descarte por frustum | dibujado aunque esté detrás de la cámara, hasta 160 m |
| Conductor en carro | 0 extra | es parte de la pieza `persona` del carro |

Memoria de geometría unida de un peatón ≈ 7k vértices × ~58 B ≈ 0.4 MB más índices, compartida por tipo [S cálculo]. Texturas por tipo ≈ 2.8 MB de GPU (cara 1024×512 con mipmaps) más las telas [S cálculo].

---

## 5. Plan de menor riesgo para un modelo con una textura horneada

### 5.1 Contrato del GLB nuevo (lo que el convertidor debe garantizar)

1. 17 joints con los mismos nombres, padres y orden; nodos de hueso **sólo con `translation`**; `Armature` y el nodo de la malla sin transformación; metros, +Y arriba, +Z frente, brazo derecho en −X.
2. Pose de enlace A: `LowerArm` y `Hand` en la dirección (±0.643, −0.766, 0) con tolerancia de ±1°, codo y muñeca rectos; piernas verticales; suela en y=0.
3. **Una primitiva**, un material, atributos `POSITION`, `NORMAL`, `TEXCOORD_0`, `JOINTS_0`, `WEIGHTS_0` (máximo 4 influencias, sólo los 17 joints), índices `uint16` si hay menos de 65,536 vértices.
4. `baseColorTexture` horneada 1024² JPEG o WebP (cara, ojos, pliegues de ropa incluidos).
5. Clips `Idle` y `Walk` copiados del GLB actual del mismo tipo (las rotaciones valen tal cual porque el reposo es identidad) y la pista `Hips.translation` multiplicada por `Hips_nuevo / Hips_viejo`. Así lo plantea `source/personas/convertir.py` (cabecera, líneas 1-12).
6. Triángulos entre 9,000 y 10,500 o, si no, ajustar la prueba.
7. `asset.extras`: `realista:true`, `tipo` 0-3 y, opcionales, `ojos` y `coronilla` (altura sobre `Head`), `zonas` (color medio lineal de piel, pelo, prenda superior, prenda inferior y zapatos medido al hornear) y `mascara` (índice de textura, ver 5.3).
8. Archivo nuevo, por ejemplo `calle/persona-0.bin` … `persona-3.bin`: evita la caché del `.bin` y deja vuelta atrás con una constante.

### 5.2 Cambios de código, de menor a mayor

| Paso | Archivo | Cambio | Riesgo |
|---|---|---|---|
| A | modelosPersonas.js:1-26 | segunda lista `realistas=['persona-0',…]` y `modeloPersona(tipo,{realista})`; si `asset.extras.mascara` existe, `await parser.getDependency('texture',i)` dentro de `cargar` y devolverla como `mascara` (el parser se sigue soltando) | bajo |
| B | vida.js:57-71 `cargar` | pedir el modelo realista según una bandera por tipo | bajo |
| C | vida.js:491 `prepararUnion` | al inicio: si `gltf.asset?.extras?.realista`, juntar las `SkinnedMesh` (unir si son varias), poner `boundingSphere`, `frustumCulled`, `receiveShadow`, material `MeshStandardMaterial({map})` y devolver `{base,maps:[map,mascara],realista:true,zonas}`. **Se salta** `perfilarManos`, `relieveCara`, cuello, pliegues, `ajustarCorbata`, `unirSolapa`, atributos `prenda` y `acabado` | bajo si el GLB cumple 5.1 |
| D | vida.js:191 `vestir` | rama realista: uniformes `tonos[5]` (piel, pelo, superior, inferior, zapatos) sacados de las mismas paletas y `ref[5]` de `extras.zonas`; en `map_fragment`: `base=texture(map)`, `w=texture(mascara)`, `tinte = 1 + Σ w_i·(tonos_i/ref_i − 1)` con un límite al cociente, `diffuseColor.rgb *= base*tinte`. Sin cara procedural, sin parpadeo, sin confección. `customProgramCacheKey='persona-realista-1'`. `m.userData.tejidos=[map,mascara]` para el precalentado (prepararProgramas.js:35). Definir `q.guino` y `q.peinado` igual (los usan `animar` y `brazos`, vida.js:846, 1039) | medio: color de piel con cocientes grandes (piel muy clara a muy oscura) puede saturar |
| E | vida.js:761 `accesorios` | `return` si realista en la primera fase; luego, anclas desde `extras.ojos/coronilla` | bajo |
| F | vida.js:1050 `crear` | si el modelo nuevo ya trae estatura real, reducir el rango `h` (hoy ±9%) | bajo |
| G | personajes.js:13-15 | usar también el modelo realista; con material crudo y textura horneada ya se ve bien. Corregir el suelo (ver 6) | bajo |
| H | protagonista.js (fase 2) | si realista: saltar `vestir` y `puños`, proteger `cerrar` (`morphTargetInfluences` indefinido revienta en la línea 601) o traer dos *morph targets* de puño en el GLB; revisar `carrera.js:7` y alturas `.914/.955/1.12` contra la cadera nueva | **alto** hoy; por eso va aparte |

Se dejan sin tocar y siguen sirviendo si se cumple 5.1: `ciclos`, `pierna`, `apoyar`, `brazos`, `poseReaccion`, `sombraSuela`, `compartirPose`, `tocarPeaton`, `moviles.js`, `sombras.js`.

### 5.3 Máscara de zonas

- Formato recomendado: RGBA de pesos suaves, R piel, G pelo, B prenda superior, A prenda inferior; zapatos = 1 − (R+G+B+A). Con pesos (no IDs) el filtrado lineal y los mipmaps no crean bordes falsos. 256² o 512² PNG o WebP sin pérdida.
- Cómo llevarla en el GLB: como textura que ningún material usa, con su índice en `asset.extras.mascara`, cargada con `parser.getDependency('texture',i)` en `modelosPersonas` (queda en espacio de color lineal y `flipY=false`, como necesita). Hay que pedirle al escritor del GLB que no la pode. No ponerla en `occlusionTexture`: los personajes de misión usan el material crudo y la oclusión oscurecería la ropa [S].
- Recoloreo multiplicativo `tono/ref` conserva sombras y pliegues horneados. Para la piel conviene mezclar en luminancia o limitar el cociente a [0.35, 2.5] [S].

### 5.4 Qué se rompe si cambian proporciones o posiciones de articulaciones, con nombres y orientaciones iguales

| Qué | Efecto | Cómo verificar |
|---|---|---|
| Ángulo de la pose A distinto de 50° (o pose T) | brazos separados del cuerpo o metidos en el muslo; codo dobla fuera del plano | ángulo de `LowerArm.position` en 50.0±1°; producto punto del eje del codo con el antebrazo < 0.02 |
| Cadera nueva ≠ `Hips.translation` del clip | **Idle sin IK: pies bajo el andén o flotando** por la diferencia completa; al caminar, rodillas dobladas si el clip queda bajo | tras `mixer.update` de Idle, mínimo `y` de los vértices con piel en [−0.005, 0.01] m |
| Tobillo a otra altura | peatones: se adapta (`suela` se lee); protagonista corriendo: pie hundido o flotando por la diferencia con `.08646` (carrera.js:7) | comparar `Foot.y` mundial con 0.0865 |
| Zapato más largo o corto | punta o talón atraviesa el piso al rodar (pivotes `.195/-.076`, carrera `.20292/-.08076`) | medir `max z` y `min z` del zapato respecto al tobillo |
| Cabeza a otra altura | gafas y gorras mal puestas (constantes por tipo, vida.js:782-787); cápsula de bala corta o larga (vida.js:1138) | desactivar accesorios en fase 1; medir altura de ojos |
| Hombros, cadera o largos distintos | se adapta solo (IK, sombras, brazos) | prueba_reacciones y prueba_carrera |
| Varias primitivas sin unir | reflejo y sombra solar sólo de la primera pieza; pose compartida sólo del primer esqueleto | contar `SkinnedMesh` = 1 en la plantilla |
| Rotaciones de reposo no nulas (rol de hueso de Blender, Mixamo) | todo torcido: el código escribe rotaciones absolutas | ningún nodo con `rotation`/`scale`; IBM sin rotación |
| Huesos extra intermedios | IK del protagonista y `suela` mal | lista de padres exacta |
| Escala en `Armature` (cm) | largos de hueso ×100 en todo el IK | nodos sin `scale` |
| Material o imagen con otro nombre en el camino viejo | `'Tejido sin índice'` o mujer/formal mal detectados | irrelevante si se usa la rama realista |
| Mismo nombre de `.bin` | clientes con el archivo viejo en caché | nombre nuevo |

### 5.5 Verificación

1. Script de contrato en Node que lea cada `.bin` nuevo y compruebe los puntos 1-7 de 5.1 y las filas de 5.4 (mismo patrón que `prueba_diversidad.mjs`).
2. Pruebas existentes que tocan personas, sin servidor: `prueba_carga_personas`, `prueba_diversidad`, `prueba_reacciones`, `prueba_protagonista`, `prueba_carrera`, `prueba_atuendos`, `medir_huellas`. Varias cortan el código fuente por marcadores de texto (`const paso=t=>`, `function pierna(g,lado)`, `const camisetas=`, `const detalles=new Map`, `const {sin,cos,PI,atan2`, `const patronPrenda=`, `function relieveCara`); al editar vida.js hay que conservar esos marcadores o actualizar las pruebas.
3. Correr `source/versionar_modulos.py` después de tocar cualquier `.js`.
4. Visual: pies sobre el andén parado y caminando, manos a 3-6 cm del muslo en reposo, reflejo de cuerpo entero en un vidrio, silueta solar completa, recoloreo de 16 peatones sin saturar la piel.

---

## 6. Defectos de hoy relacionados con el aspecto falso

1. **Personajes de misión hundidos ~30 cm (no es la escala ni el clip)** [V]. `g.position.set(x, altura(x,z), z)` y luego `q.g.position.y=altura(q.x,q.z)` (personajes.js:28, 56): sólo el terreno. Los peatones en los mismos andenes usan `altura + suelo` con `suelo` de 0.289 a 0.325 (vida.js:44-45, 54, 1025; comentario: "el andén… está a 32,5 cm"). El jugador camina a `altura + .19` en calzada y `altura + .315` fuera de ella (control.js:120 con altura de ojos 1.83/1.955; pisos.js:229 `p.height-1.64`). Ejemplo: Kevin `x:20, z:-235.71` (misiones.js:42) es el mismo punto que la ruta `[2,20,-235.71,…]` con `suelo=.299` (vida.js:38, 44). Otros que caen en rutas de peatón: Marta, Valentina, Andrés, El Flaco, Lucho, Detective Rojas y Don Jairo (misiones.js:41-83; armeria.js:6). La escala 0.92 (personajes.js:15) da 1.64 m al hombre y 1.53 m a la mujer, no hunde. El clip tampoco: la traslación de `Hips` en Idle (0.962-0.966) coincide con el reposo (0.966) [V GLB]. Con 0.92 de escala (tobillo a 0.08 m, rodilla a 0.40 m), 0.30 m tapan el zapato y más de la mitad de la canilla; en una calle (0.19 m) quedan cortados unos 10 cm encima del tobillo. Si en la captura se ven hundidos "hasta el tobillo", lo más probable es que estén en calzada o en un andén más bajo [S].
2. **Enemigos, policía y otros jugadores también hundidos** [V]: `suelo=altura(e.x,e.z)` (enemigos.js:84, 124) y `altura(a.x,a.z)+a.n` donde `n` es sólo `piso.offset` (multijugador.js:389, 404, 421). 0.19 m en calzada, ~0.31 m en andén.
3. **Pose rígida de los personajes de misión** [V]. Reproducen el `Idle` crudo (personajes.js:18-19), que es casi una estatua: tronco ≤2°, cabeza 1.3-4.2°, cadera 4 mm en 4 s, piernas rectas, brazos fijos a 85-87° bajo la horizontal con el codo a 6-10° [V medido en el GLB]. No tienen ni brazos procedurales, ni mirada, ni parpadeo, ni IK, y giran de golpe hacia el jugador (personajes.js:63). Encima usan el material crudo: manos de manopla, cara plana sin relieve ni sombreado, telas en mosaico con el color del GLB.
4. **Cara de muñeco por la textura** [V]. La cara es un dibujo vectorial de 1024×512 en ~5 KB: piel de un solo color con cejas, ojos y labios dibujados. El shader le suma ojos con brillo, cuencas, rubor y barba, y `relieveCara` deforma la malla, pero sólo en peatones (vida.js:292-332, 361-377).
5. **Piel sin textura** [V]: la primitiva 0 (manos, cuello, brazos) no trae UV y el juego le pone UV en cero (vida.js:504); la piel es un color plano.
6. **Manos de manopla** en el original [V comentario vida.js:423-425]; los peatones las rehacen como cilindros (vida.js:430-476); protagonista y personajes las conservan.
7. **Todos los que no son peatones son el mismo hombre** de camiseta azul y morral amarillo: protagonista, enemigos, policías y otros jugadores (protagonista.js:16, 20; enemigos.js:13-17; multijugador.js:273).
8. **Mangas del protagonista sin detectar** [V]. `manga=i>=950` (protagonista.js:349), pero `Tee_Navy` tiene 729 vértices tras la simplificación y las mangas empiezan en el 465 (`patronPrenda` de casual-man). El color de manga y el puño nunca se aplican. El respaldo `patronPrenda` de vida.js:355-360 tiene el mismo número viejo, pero no se usa porque el GLB trae `extras`.
9. **Conductores y jinetes son otro sistema** [V]: maniquí procedural de óvalos con cara en lienzo (cars.js:670-740, 127-160) y jinete de óvalos con casco (rides.js:178-236). Reemplazar los GLB no los toca; el conductor que se baja tras un robo cambia de aspecto al salir (vida.js:1104).
10. **Los 4 modelos comparten los mismos clips** [V], así que toda la gente camina igual salvo la escala y la variación procedural.
