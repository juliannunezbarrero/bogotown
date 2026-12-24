# Contrato del sistema TransMilenio

## Coordenadas y cotas
- Metros del juego. `a` es el rumbo: adelante = `(sin a, -cos a)`, derecha = `(cos a, sin a)`. En una malla, `rotation.y=-a`.
- `altura(x,z)` es el MDT (`dist/relieve.js`). La calzada va en `+.188`. El andén de estación en `+1.258` (`ANDEN`), que es la altura del piso del bus.
- El MDT por página llega de forma asíncrona: cuando cambia `revisionRelieve` hay que volver a asentar.

## `pisoTM.js`
`estacionesTM[i]`: `{id,nombre,abierta,viajes,portal,troncal,rutas,x,z,a,caja,grupos,piezas,entradas,bordes}`.
`piezas[k]`: `{i,tipo,puntos,grupo,bordes,entrada,rampa,caja}`; tipos 0 vagón, 1 transición (pasillo entre vagones), 2 conexión, 3 acceso (torniquetes y taquilla), 4 vestíbulo, 5 plataforma de portal, 6 edificio.
`bordes`: `[tipo,x,z,X,Z,pieza]`; 0 cerrado (muro, vidrio o baranda), 1 entrada abierta, 2 abordaje (puertas en vagón, borde libre con franja amarilla en plataforma). Lo que no aparece en `bordes` es una junta abierta con otra pieza.
`entradas`: `[x,z,rumbo hacia afuera,ancho,1 si llega un puente,pieza]`. Si no llega puente, la pieza baja en rampa hasta el andén de la calle (`cotaPiso` ya lo resuelve).
`cotaPiso(e,pieza,x,z,altura)` = cota absoluta del piso terminado. El dibujo, la gente y el jugador usan esa misma función: así nada flota ni se entierra.

## Presupuesto
Por estación cercana, hasta 6 llamadas de dibujo y 40.000 triángulos con detalle; a más de 130 m, 1 o 2 llamadas y menos de 4.500 triángulos. Pasajeros: 8 llamadas en total. Un bus con salón completo, 3 llamadas más; los demás, ninguna.

## Orden al regenerar
Si cambia `plantaTM.js`: `planta.py` → `accesos.py` → `recorridos.py` → `estructuras.py` → `caminos.mjs` → `source/versionar_modulos.py`. 
Si cambian los pasos a desnivel, las rasantes o el relieve cerca de una estación, `caminos.mjs` también se vuelve a correr (basta `--solo` con las que toque): los caminos guardados no ven los muros ni las pilas nuevos. Después, `prueba_caminosTM`, `prueba_estacionesTM` y `prueba_apoyos`. Un módulo nuevo se agrega a las listas de `prueba_carga`, `prueba_accesos`, `prueba_lagartos`, `prueba_pasoCalle20` y `prueba_comercios`.
