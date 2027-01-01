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

 // San Francisco (Ciudad Bolívar). Los cuatro de la Carrera 19D van repartidos a lo largo de sus 915 m: se sabe
 // que son cuatro y que están en esa vía, pero no en qué punto exacto, así que quedan a distancia pareja. Si
 // alguien pasa por ahí y los mira, que corrija la latitud y la longitud: para eso son números y no una regla.
 [4.560579,-74.147442,'mini_bumps','Carrera 19D, San Francisco · 1 de 4, repartido'],
 [4.561046,-74.145861,'mini_bumps','Carrera 19D, San Francisco · 2 de 4, repartido'],
 [4.561512,-74.144279,'mini_bumps','Carrera 19D, San Francisco · 3 de 4, repartido'],
 [4.561980,-74.142698,'mini_bumps','Carrera 19D, San Francisco · 4 de 4, repartido'],
 // Ojo con el nombre: hay otra Carrera 19D kilómetro y medio al sur, y es clase 0. Ésta, la de San Francisco,
 // es clase 1 y baja hacia la Calle 68 Sur.
 // Este sí está situado: el cruce sale de la cartografía, y el resalto va a 14 m de él.
 [4.532669,-74.149889,'mini_bumps','Carrera 19 junto a la Calle 82A Bis Sur, San Francisco'],
]
