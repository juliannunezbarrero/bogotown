// Patrimonio del centro: sitio de cada hito, en metros del juego. Se edita a mano.
// Linderos: Catastro de Bogotá y © colaboradores de OpenStreetMap (ODbL), cotejados con la aérea.
import {frente,en} from './patrimonioCentroPiezas.js'
// Predios de Catastro que se vuelven a construir, por celda.
export const predios={
 // Voto Nacional; edificio de concreto al sur, el de ventanas crema y las dos casas republicanas de la Calle 11.
 '3_35':[2219570761,2219570723,2219570760,2219570759,2219570758],
 // Estación de la Sabana con sus andenes, y las bodegas del costado occidental.
 '2_33':[2219243034,2219243033],
 // Iglesia de Las Cruces con su casa cural.
 '6_40':[2220410516]
}
export const celdasPatrimonio=['3_35','4_35','2_33','6_40']

// ---------- Basílica del Voto Nacional ----------
// Línea del lote sobre la Carrera 15, de sur a norte. La fachada va 4,6 m adentro: delante quedan atrio, reja y gradas.
export const loteVoto=frente([891.6,8889.8],[896.7,8863.3])
export const RETIRO=4.6
export const naveVoto=frente([886.6,8885.6],[890.0,8866.3])
export const anilloVoto=[[828.5,8849.9],[839.9,8851.9],[839.1,8856],[890.6,8866.1],[891.3,8862.2],[896.7,8863.3],[891.6,8889.8],[886,8889.1],[886.5,8885.8],[837.4,8877.9],[836.4,8884.4],[821.6,8882.1],[822,8874.2],[823.5,8874.5]]
// Crucero y cúpula, a lo largo del eje de la nave.
export const crucero={s:-57.6,t:0,ancho:12.2,largo:31.6}

// ---------- Plaza de los Mártires ----------
// El piso de ladrillo y sus paños de concreto siguen el eje entre la iglesia y el obelisco.
export const obelisco=[950.6,8881]
export const ejePlaza=frente([948.6,8887.6],[950.9,8875.6]) // mira al oriente; t crece hacia el norte
export const plaza=[[911.2,8901.6],[918.6,8855],[952.2,8858.8],[956.4,8859.4],[955.2,8871.2],[962.6,8872.6],[976.5,8880.8],[962,8886],[957.6,8888],[950.4,8890.6],[950.8,8904.4]]
// Paños de concreto: [t, s, ancho en t, largo en s] en el eje de la plaza.
export const pañosPlaza=[
 ...[-27.6,-20.6].flatMap(s=>[-14.4,-8.6].map(t=>[t,s,5,6])),...[-28.6].flatMap(s=>[2.2,8.2].map(t=>[t,s,5.2,6.6])),
 ...[-13.6,-6.8].flatMap(s=>[-14.4,-8.6].map(t=>[t,s,5,5.8])),
 ...[-29,-22.2,-15.4,-8.6].map(s=>[15.6,s,5.4,5.8])
]
export const postesPlaza=[[-9.5,-9],[9.5,-9],[-11,8.5],[11,8.5],[-10,-26],[12,-26]]
export const talados={'4_35':[[912.3,8891.5],[922.9,8889.9],[939.3,8893.8],[925.4,8863.7]],
 '2_33':[[495.2,8442.6],[487.3,8441.3],[493.9,8403.8]],
 '6_40':[[1640,10109.8],[1634.8,10130.6],[1650.5,10106]]}
export const sembrados={'4_35':[[927.4,8860.6,6,3]]}
// Vendedores del andén de la Calle 11: parasoles. [x, z, color]
export const parasoles=[[922.5,8830.6,'#b8475a'],[929.4,8829.4,'#8d7fa8'],[918.2,8846.5,'#2f8a55'],[937.5,8830.4,'#2f6fb0']]
// Palomas: centro, radio y cuántas (las mueve centroVida.js).
export const palomas=[[[935,8878],3.4,22,.19],[[944.5,8893],2.6,12,.19],[[1698.5,10181],2,10,.19],[[1650.5,10121.5],2,12,.19]]
export const puntoPlaza=(t,s)=>en(ejePlaza,t,s)

// ---------- Estación de la Sabana ----------
export const frenteSabana=frente([498.9,8431.5],[551.9,8439.2])
// Cuerpos detrás del edificio principal: n, planta, altura.
export const cuerposSabana=[
 {n:'vestibulo',p:[[518.4,8417.8],[520.8,8400],[542.6,8402.7],[556.6,8404.4],[554.3,8423]],h:7.6},
 {n:'largo',p:[[502.3,8415.8],[508.1,8376.5],[519.3,8295.8],[524.9,8263.5],[540.6,8263.5],[520.8,8400],[518.3,8418]],h:9.4},
 {n:'ladrillo',p:[[542.6,8402.7],[546.8,8367.3],[562.4,8369.2],[557.2,8403.8]],h:13.6},
 {n:'taller',p:[[545.5,8361.5],[556.9,8266.2],[571,8268],[558.6,8363.2]],h:5.6},
 {n:'galpon',p:[[558.8,8265.7],[568.8,8196.5],[573.7,8197.4],[575.3,8183.7],[596.5,8186.6],[586,8257.1],[583.4,8268.6]],h:6.6}
]
export const cuerposBodega=[
 {n:'casona',p:[[458.8,8437.4],[463.2,8416],[484.8,8419.2],[480.5,8444.2]],h:9.6},
 {n:'teja',p:[[463.4,8413.6],[470.4,8364.4],[492.3,8367.6],[485.2,8413.6]],h:5.4},
 {n:'cobertizo',p:[[470.4,8364.4],[486,8250.5],[496.7,8248],[480.6,8365.9]],h:4.6}
]
// Patio cubierto de andenes: t avanza hacia el norte y s hacia el oriente desde la cara del cuerpo largo.
export const ejeAnden={o:[520.8,8400],d:[.1436,-.9896],n:[.9896,.1436]}
export const anden={t0:3,t1:133,s0:6.5,s1:12,eje:9.25,alto:.3}
export const carrilesAnden=[[4.3,2,150],[14.05,5,150]] // [s, desde, hasta]
// Coches estacionados: [t del centro, carril, largo]
export const coches=[[17,1,19],[37,1,19],[57,1,19],[77,1,19],[52,0,19],[72,0,19]]
export const locomotora=[21,0]
// Vías del patio occidental (OSM 403552038 y 403552039, más las dos paralelas que muestra la aérea).
export const rielesPatio=[[[490.98,8363.2],[496.87,8311],[504.99,8248.5],[511,8208]],[[499.3,8361.7],[507.3,8297.5],[513.1,8259.8],[521.1,8228.2],[527,8208]]]
export const patioPasto=[[482,8366],[488.6,8320],[498.3,8249],[503,8206],[529,8206],[516.4,8262],[509.8,8318],[503.6,8362]]
export const patioFrente=[[497.4,8433],[494.8,8449],[545.9,8456.9],[548.4,8440.6]]
// Carros de los empleados contra el cuerpo largo: [x, z].
export const parqueoSabana=Array.from({length:14},(_,i)=>[508.3+i*.445*1.05,8352-i*3.05])
export const barrera=[487.5,8447.5]

// ---------- Iglesia de Las Cruces ----------
// Línea de las dos torres de los lados sobre la Carrera 7, de sur a norte (planta de OSM 24510164).
export const frenteCruces=frente([1690.47,10192.13],[1692.97,10166.32])
// Torres: [t, s, medio ancho]. Las dos primeras, las de los lados; la tercera, la del reloj.
export const torresCruces=[[-9.93,-3.1,3.05],[9.9,-3.1,3.05],[-.6,-2.6,4.15]]
export const plantaCruces=[[1621.9,10188.3],[1651.3,10191],[1651.1,10193.8],[1664.2,10195],[1664.4,10193.2],[1667.5,10193.5],[1668.1,10188.2],[1690.5,10192.1],[1692.8,10184.1],[1693.6,10175.8],[1693,10166.3],[1671,10166],[1671.5,10161.3],[1666.8,10159.3],[1655,10158.2],[1649.6,10159.4],[1649.3,10163.6],[1627.7,10161.7]]
export const cruceroCruces={t:.4,s:-32.6}
export const casaCural=[[1615.2,10156.1],[1628.9,10157.7],[1628.2,10162.4],[1624.6,10183.4],[1624,10188.9],[1612.1,10187.9]]
// Atrio de ladrillo sobre la Carrera 7, y rejas y tapias alrededor: [t,s] en el marco del frente.
export const atrioCruces=[[1691.6,10192.6],[1694.6,10163.2],[1702.6,10160.2],[1705.3,10163.4],[1703.9,10180],[1702.2,10196.4],[1699,10198.2],[1690.8,10195.4]]
export const bolardos=[[1704.4,10166],[1704,10170.4],[1703.6,10179.2],[1703.1,10182.8],[1702.6,10189.6],[1701.9,10194]]
export const fuente=[1643.4,10117]
export const plazoleta=[[1632.6,10112],[1640.4,10104.6],[1646.8,10103.4],[1652.6,10107.6],[1655.2,10114],[1654.4,10121.4],[1648.6,10127],[1642.4,10128.6],[1636.4,10124.4],[1632.4,10118]]
