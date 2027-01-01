// Policías acostados que existen en la calle pero todavía no están en OpenStreetMap. Los usa
// source/bajar_resaltos_osm.mjs, que los mezcla con los del mapa y los pega al eje de su calle igual que a ellos:
// pasan por el mismo filtro, así que si uno cae donde el juego no tiene calzada, se descarta como cualquier otro.
//
// Para añadir uno: abre el sitio en cualquier mapa, copia la latitud y la longitud, y pon una línea aquí con el
// tipo y una nota de dónde es. El tipo es el mismo vocabulario de OSM (traffic_calming):
//
//   mini_bumps  la fila de resaltos pequeños, los más comunes en Bogotá
//   bump        el corto y brusco, el que de verdad obliga a frenar
//   hump        el redondeado, más largo y suave
//   table       el trapezoidal de meseta plana, el de los pasos peatonales elevados
//
// Y mejor todavía: añádelo también en openstreetmap.org. De ahí lo toma el juego en la siguiente descarga, y le
// sirve a todo el mundo, no sólo a Bogotown.
export const aMano=[
 // [latitud, longitud, tipo, 'dónde es'],
]
