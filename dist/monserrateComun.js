// Medidas compartidas por el santuario (monserrate.js) y la subida (subidaMonserrate.js). Metros del juego.
// Plantas de OpenStreetMap; la cota sale siempre de altura(x,z).
export const basilica={x:3350,z:7221,osm:99625014}
// Plazoleta del atrio, entre la basílica y la estación del teleférico: la hace el santuario.
export const plazoleta={x0:3352,x1:3402,z0:7224,z1:7276}
// Cada estación de arriba la hace la subida, con su andén y su puerta; desde la puerta hacia afuera es del santuario.
export const teleferico={abajo:[2953.2,7722.6],pilona:[3355.1,7305.7],arriba:[3378.6,7281.2],osmArriba:99625009,puerta:[3383,7285]}
export const funicular={abajo:[2951.2,7706.8],bocaTunel:[3283.7,7488.9],salidaTunel:[3475.3,7362.8],arriba:[3480.5,7360.1],osmArriba:86499977,puerta:[3478.5,7351.5]}
// Fin del camino de peregrinos (OSM). Hasta aquí es de la subida; de aquí al mirador del atrio, por el costado
// occidental de la basílica, y el corredor de comidas (3407.9,7033.6) son de la cumbre.
export const llegadaSendero=[3275.1,7156.2]
export const miradorAtrio=[3348.3,7223.9]
