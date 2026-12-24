// Cumbre de Monserrate: pisos, caminos, esculturas y mobiliario. Metros del juego.
// Trazos: © colaboradores de OpenStreetMap (ODbL). La cota sale de altura(x,z) al armar la cumbre (monserrate.js).
import {aMundo} from './santuarioMonserrate.js'
// Atrio, patio oriental y paso entre el convento y las tiendas (OSM 86499980), en el marco del templo.
// El extremo occidental, bajo la galería, no va aquí: es del camino que rodea el templo.
// Los bordes de la explanada, de la aérea de Esri: al oriente la cierra un antepecho y por debajo pasa el camino de ladrillo.
export const atrio=[[-.3,-.3],[-.3,-6],[2.2,-13],[3.2,-18.8],[4.3,-30.5],[3.6,-44.5],[6.4,-61.6],[15.4,-58.4],[24.5,-55.2],[23.8,-47.7],[22.6,-26],[26,-18.6],[33.9,-10.9],[36.6,-2],[38.8,4],[41.6,10],[45.6,16.5],
 [54,21],[66,29.6],[67.6,32.6],[58.2,36.1],[46.9,40.5],[55.2,61.7],[64,58.2],[69.1,71.7],[61.6,73.8],[56.4,75.4],[51.6,69.2],[37.5,42],[29.9,41.7],[29.9,-.3]].map(p=>aMundo(...p))
// puerta: salida de una estación de subidaMonserrate.js; ahí el camino arranca a altura(cotaEn o puerta)+0,25 y sin baranda.
// tipo: piedra, ladrillo o placa. baranda: color de la baranda que va donde el borde cae.
export const caminos=[
 // Costado occidental del templo (OSM 30307496), desde el fin del camino de peregrinos hasta el mirador y el atrio.
 {id:30307496,ancho:2.6,tipo:'piedra',baranda:'verde',inicio:.25,p:[[3275.1,7156.2],[3275.9,7159.8],[3277.2,7163],[3278,7164.7],[3279.8,7166.6],[3282.3,7167.7],[3284.3,7168.3],[3288.6,7169.3],[3290,7170.1],[3290.7,7171.3],[3291,7172.5],[3291.3,7175],[3291.9,7176.6],[3293.2,7177.4],[3296,7177.6],[3298.4,7178.3],[3300.9,7179.8],[3303.6,7182],[3306,7184],[3307.7,7187.1],[3309.6,7192.7],[3310,7195.7],[3310.9,7197.8],[3313.1,7200.3],[3315.3,7201.9],[3329.5,7210.7],[3338.7,7215.7],[3342.1,7217.9],[3348.3,7223.9],[3350.6,7229.5],[3355.4,7235.6],[3361.4,7239.4],[3368.6,7241]]},
 // Corredor de artesanías y comidas.
 {id:360394834,ancho:4.4,tipo:'placa',p:[[3371.4,7131.5],[3372,7127],[3371.6,7115],[3371,7090],[3373,7076],[3374.5,7069.5],[3378,7061],[3383.5,7057.5],[3395,7048],[3408,7034],[3414.6,7015],[3418,7000],[3420.4,6981],[3427,6940.5]]},
 // Del atrio a los restaurantes.
 {id:86974057,ancho:3.2,tipo:'piedra',baranda:'muro',p:[[3390.6,7256.2],[3395.6,7256.4],[3400.4,7257],[3408.6,7271],[3417,7285],[3420.6,7295],[3421.4,7299],[3424.3,7303],[3426.8,7306],[3429,7310],[3430.4,7314.5],[3430.9,7319],[3431.4,7330],[3431.6,7334.5]]},
 // Pasaje bajo la terraza oriental.
 {id:1055550028,ancho:2.8,tipo:'ladrillo',baranda:'roja',p:[[3400.4,7257],[3397.2,7250],[3393.4,7241],[3391.2,7232.4],[3390.8,7221.5],[3389,7206],[3388.2,7200.5],[3386.2,7195.5],[3386,7190],[3387.4,7184.6],[3389,7180.5]]},
 // Puerta del teleférico, por detrás de la estación.
 {id:1055550029,ancho:2.4,tipo:'piedra',baranda:'muro',puerta:[3383.5,7287.3],cotaEn:[3384,7288],p:[[3383.5,7287.3],[3390.6,7294.8],[3394.6,7298.2],[3401,7296.6],[3407,7294.6],[3414,7298.2],[3421,7302],[3425.5,7304.5]]},
 // Viacrucis, de la estación del funicular a la fuente.
 {id:86499973,ancho:2.4,tipo:'ladrillo',baranda:'roja',p:[[3501.2,7338.2],[3502.2,7334],[3501,7330],[3490.4,7309],[3484,7302],[3473,7295.2],[3463,7288],[3456,7280],[3446,7267],[3439,7257],[3434.4,7249.6],[3430.9,7247.4],[3429,7250],[3428.8,7273],[3428.8,7289],[3427.6,7293.4],[3421,7296.4]]},
 {id:86974058,ancho:2.4,tipo:'piedra',baranda:'roja',p:[[3501.2,7338.2],[3496,7342],[3486,7344],[3477,7344.4],[3470,7345],[3465,7347],[3457.6,7351.2],[3452.4,7349.4]]},
 {id:869740571,ancho:2.6,tipo:'piedra',baranda:'muro',p:[[3431.2,7333],[3434.6,7336.6],[3444,7342.6],[3452.4,7349.4]]},
 // Terraza de Santa Clara y salida del funicular.
 {id:1055550027,ancho:2.4,tipo:'piedra',baranda:'muro',puerta:[3478.5,7351.5],p:[[3430.8,7327],[3426.8,7334.6],[3422.6,7339],[3420.8,7345.5],[3417.6,7353.4],[3418.6,7358],[3424,7361.6],[3431,7363.4],[3443,7364.6],[3452,7364.4],[3460,7362],[3470,7356.4],[3478.2,7351.3],[3487,7348.2],[3497,7345.4],[3501.2,7338.2]]},
 {id:28555108,ancho:2,tipo:'piedra',baranda:'muro',p:[[3501.2,7338.2],[3502.6,7343.6],[3507,7346.6]]}
]
// Viacrucis: quince grupos de bronce sobre pedestal (nodos 7300330971 a 7300727751).
// Los dos últimos caen en OSM sobre la explanada, donde las fotos no muestran nada: van en el jardín de al lado.
export const viacrucis=[[3505,7325],[3501,7310],[3474,7287],[3465,7278],[3453,7263],[3443,7247],[3429,7238],[3428,7257],[3426,7273],[3421,7284],[3414,7272],[3407,7259],[3400,7244],[3391.2,7226.6],[3389.6,7236.2]]
// Antenas y torres: x, z, alto, ancho de la base, color.
export const antenas=[[3316,6969,34,3.2,'roja'],[3336,6941,30,3,'roja'],[3287,7163,10,.8,'gris'],[3335,6982,26,4.2,'gris'],[3462,6936,8,.5,'gris']]
export const reflectores=[[-7,22],[-6.4,45],[-3.2,-15],[28.6,-14.5]].map(p=>aMundo(...p))
export const astas=[[21.4,-27],[21.6,-32],[21.8,-37]].map(p=>aMundo(...p))
export const faroles=[[9,-52],[21.8,-45],[30.4,-12.6],[43,17]].map(p=>aMundo(...p)).concat([[3412.4,7281.4],[3425.6,7311],[3436.6,7338.6],[3480.5,7296.4],[3448.6,7274.2],[3431.6,7262],[3495.4,7323.6],[3462.6,7350.8]])
export const quiosco=aMundo(43,27.4)
export const caseta=aMundo(36.4,4)
export const pozo=[3415.8,7291.4]
