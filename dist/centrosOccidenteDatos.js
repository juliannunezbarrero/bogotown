// Centros comerciales del occidente: plantas y composición en metros del juego. Se edita a mano.
// Huellas: Catastro de Bogotá. Cubiertas: medidas sobre la aérea, sin copiar ninguna imagen.
// Los caminos siguen el contorno en el sentido de horario(): vistos desde la calle van de derecha a izquierda.
import * as logos from './centrosOccidenteLogos.js'

// Corre un camino hacia afuera (d > 0) o hacia adentro.
export function desplaza(c,d){
 const n=c.length,dir=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[0]-a[0])/l,(b[1]-a[1])/l]}
 const cerrado=n>3&&Math.hypot(c[0][0]-c[n-1][0],c[0][1]-c[n-1][1])<.01
 return c.map((p,i)=>{
  const a=i?dir(c[i-1],p):cerrado?dir(c[n-2],p):null,b=i<n-1?dir(p,c[i+1]):cerrado?dir(p,c[1]):null,u=a??b,v=b??a
  const x=u[1]+v[1],z=-u[0]-v[0],k=d/Math.max(.35,(x*x+z*z)/2)
  return [p[0]+x*k,p[1]+z*k]
 })
}

export const largo=c=>c.reduce((s,p,i)=>i?s+Math.hypot(p[0]-c[i-1][0],p[1]-c[i-1][1]):0,0)
export function en(c,s,sal=0){
 let i=1
 for(;i<c.length-1;i++){const l=Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);if(s<=l)break;s-=l}
 const a=c[i-1],q=c[i],l=Math.hypot(q[0]-a[0],q[1]-a[1])||1,u=(q[0]-a[0])/l,v=(q[1]-a[1])/l
 return [a[0]+u*s+v*sal,a[1]+v*s-u*sal]
}
export const celdaDe=([x,z])=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)

// ---------- Plaza Central · Carrera 65 con Calle 11 ----------
const C={ // vértices del predio 2212754949
 a:[-3875.9,7576.3],b:[-3870.9,7560.5],c:[-3847.3,7473.8],d:[-3835.1,7432.2],e:[-3831.9,7429.9],f:[-3828.9,7429.5],
 g:[-3779.8,7438.5],h:[-3777.4,7439.8],i:[-3775,7443.4],j:[-3775.4,7448.1],k:[-3810.9,7524.8],l:[-3814.9,7539.6],
 m:[-3810.4,7605.1],n:[-3812.1,7611.1],o:[-3828.7,7643.6],p:[-3836,7656.4],q:[-3865.5,7717],r:[-3867.1,7721.5],s:[-3867.4,7726.3],t:[-3866.6,7730.6],
 u:[-3851.8,7777.4],v:[-3855.7,7792.1],w:[-3858,7792.5],x:[-3923.4,7774.9],y:[-3922.1,7770],z:[-3932.4,7767.2],
 A:[-3940.1,7795.5],B:[-4018.9,7773.2],C:[-4020.9,7770.3],D:[-4017.9,7756.4],E:[-4016.2,7752],F:[-4013.3,7748.3],G:[-3996.2,7734.4],H:[-3992.9,7730.1],I:[-3991.9,7724.7],J:[-3993.4,7713.8],
 K:[-3996.2,7705.4],L:[-3996.2,7698.9],M:[-3994,7692.3],N:[-3975.8,7651],O:[-3965.4,7628.1],P:[-3969.7,7562.4],Q:[-3968.3,7558],R:[-3964.7,7555.4],S:[-3961.3,7555.4]
}
const via=s=>[...s].map(k=>C[k])
const oriente=via('defghijklmnopqrstuvw'),occidente=via('ABCDEFGHIJKLMNOPQRS'),hondo=2.6
// Distancia sobre el camino hasta un vértice, más un corrimiento.
const S=(c,k,mas=0)=>{let s=0;for(let i=1;i<c.length&&c[i-1]!==C[k];i++)s+=Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);return s+mas}
const o=(k,m)=>S(oriente,k,m),w=(k,m)=>S(occidente,k,m)
export const plazaCentral={
 piso:4.2,altos:[4.2,5.9,7.8,10,11.5,13.7,16,18.4],hondo,
 paletas:{
  miel:['#e8c787','#eeb24c','#e79a34','#8f9296','#efd098','#eeb03e','#e3962c'],
  azul:['#7d9fb4','#527f9a','#2f78d6','#8f9296','#8fb0c0','#4d7c97','#2b72dc'],
  verde:['#aecb40','#72763a','#2f6e53','#8f9296','#a9cf3a','#6c7139','#2b7057'],
  teja:['#b0604c','#c07a5e','#a4504a','#8f9296','#c98f76','#b45a48','#983f3c']
 },
 // cortes: dónde cambia el color; cruces: cuánto se corre cada franja en ese cambio.
 frentes:[
  {camino:oriente,
   cortes:[{s:0,color:'miel'},{s:o('k',7),color:'azul'},{s:o('o',7),color:'miel'},{s:o('t',4),color:'verde'}],
   cruces:[[-26,15,6,0,18,-7,4],[8,-22,10,0,-30,9,-5],[-8,5,-3,0,9,-6,2]],
   puertas:[[o('l',-7),15],[o('p',-8),15]],garajes:[[o('q',-7),9]],ranuras:[[o('l',18),o('n',6)]],escamas:[[o('f',2),o('j',58)]],
   avisos:[['plazaCentral',o('g',-19),15.2,1.5],['hym',o('g',-37),15.4,2.1],['falabella',o('g',-39),12.6,1.7],
    ['cineColombia',o('j',19),10.2,1.05],['jumbo',o('j',52),10.6,5.4],['plazaCentral',o('l',-7),11.2,1.45],['plazaCentral',o('p',-8),11.2,1.45]]},
  {camino:occidente,
   cortes:[{s:0,color:'verde'},{s:w('J',4),color:'miel'},{s:w('O',-10),color:'teja'}],
   cruces:[[-24,9,-6,0,-16,6,-5],[7,-9,12,0,-14,5,9]],
   puertas:[[w('J',3),15],[w('O',-14),12]],garajes:[[w('P',-22),9]],ranuras:[[w('L',2),w('N',-6)],[w('O',12),w('P',-6)]],
   avisos:[['bodytech',w('D',-4),14.6,2.3],['plazaCentral',w('J',3),11.2,1.45]]}
 ],
 // Linderos con la fábrica vecina y con las bodegas del sur.
 ciegos:[via('Sabcd'),via('wxyzA')],
 cubierta:via('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRS'),
 salon:[[-3963,7742],[-3939.5,7746],[-3900,7755],[-3884,7741],[-3872,7702.3],[-3848,7641.4],[-3843.1,7570.3],[-3831,7541.3],[-3839,7534.5],[-3858,7534],[-3884,7580],[-3938,7622.5]],
 norte:[[-3938,7621],[-3961,7608],[-3957,7563],[-3893,7577],[-3885.5,7580.5]],
 // [x, z, giro, largo, ancho, color]: lucernarios y paneles solares.
 lunas:[[-3870,7600,1.19,26,2.6,'#59636a'],[-3880,7640,1.19,26,2.6,'#59636a'],[-3905,7700,1.19,26,2.6,'#59636a'],[-3925,7722,1.19,18,2.6,'#59636a'],[-3856,7566,1.19,12,4,'#6b757b'],[-3900,7655,1.19,14,4,'#6b757b'],
  [-3945,7600,1.19,24,5,'#1d2b48'],[-3936,7578,-.25,15,11,'#1d2b48'],[-3914,7588,-.25,17,12,'#1d2b48']],
 // [x, z, giro, cupos]: filas pintadas en la terraza.
 cupos:[[-3807,7476,1.14,10],[-3819,7462,1.14,14],[-3958,7755,.27,9],[-3985,7745,.27,7]],
 copete:[[-3843,7566],[-3826,7543],[-3827,7537],[-3832,7532.5],[-3838,7531],[-3862,7532]]
}
// ---------- Multiplaza · Avenida Boyacá con Calle 19A ----------
const V=[ // predio 2208777728
 [-5906,6062.1],[-5864,6067.9],[-5865.4,6091.3],[-5868.1,6113.6],[-5872.1,6135.2],[-5877,6155.6],[-5883.4,6176.7],[-5890.5,6195.9],[-5899.6,6217],[-5907,6231.3],
 [-5915.6,6243.1],[-5920.7,6248.7],[-5931.6,6258.2],[-5934.7,6265.4],[-5930.2,6266.9],[-5943.1,6304.7],[-6104.1,6249.6],[-6085.5,6203.4],[-6061.2,6211.9],[-6053.1,6188.4],
 [-6043.9,6191.6],[-6036.1,6168.8],[-6031.3,6161.2],[-6037.2,6159.5],[-6022,6115.1],[-6016.3,6117.5],[-5987.9,6059.2],[-5960.3,6015.6],[-5897.5,6037.1]
]
const curva=V.slice(1,13),K=k=>{let s=0;for(let i=1;i<=k;i++)s+=Math.hypot(curva[i][0]-curva[i-1][0],curva[i][1]-curva[i-1][1]);return s}
export const multiplaza={
 borde:V,curva,alto:13,
 // Tramos de la curva de la Boyacá: muro ciego, puerta, locales y el muro del aviso grande.
 puerta:[K(5)-3,14],locales:[[K(3)-6,K(5)-11],[K(5)+5,K(6)-3]],
 avisos:[['multiplazaOscuro',K(8)-6,4.9,1.75]],
 caja:{p:[[-5960.3,6015.6],[-5897.5,6037.1],[-5910.6,6076],[-5982.5,6050.8]],h:19.6,frente:[V[27],V[28]],lado:[V[28],V[0]]},
 exito:{p:[[-6104.1,6249.6],[-6086.9,6206],[-6022,6228],[-6038,6272.2]],h:17.6,frente:[V[16],V[17]]},
 cine:[[-5967,6177.5],[-5952,6131],[-5905,6149],[-5921,6195]],
 decathlon:[V[0],V[1]],sur:[V[14],V[15]],norte:[V[23],V[24]],acceso:[V[20],V[21]],entrada73:[V[21],V[22]],
 naves:[[-5996,6152,1.24,46,13],[-5985,6100,1.24,34,16],[-5941,6090,.34,40,20],[-5952,6226,.34,46,16],[-5998,6206,.34,38,20]],
 lunas:[[-5971,6075],[-5961,6079],[-5943,6088],[-5934,6092],[-5924,6098],[-6047,6201],[-6038,6205],[-6029,6208],[-6020,6212],[-5964,6233]],
 maquinas:[[-5976,6113,1.24,18,7],[-5992,6182,1.24,20,7],[-5955,6204,1.24,18,8],[-5930,6126,1.24,16,6],[-6014,6250,.34,16,8],[-5985,6250,.34,12,8]]
}

// ---------- El Edén · Avenida Boyacá con Avenida Calle 13 ----------
const Q=[[-5941.7,6804.2],[-5830.6,6828.5],[-5831.2,6831.7],[-5741,6851.9],[-5916.4,7035.9],[-6025.4,6983.5],[-5971.7,6868.4],[-5964.6,6857.2],[-5956.2,6836],[-5946.8,6819]] // predio 2208785920
const boyaca=[Q[5],Q[6],Q[7],Q[8],Q[9],Q[0]]
export const elEden={
 borde:Q,boyaca,rio:[Q[0],Q[1],Q[2],Q[3]],alsacia:[Q[3],Q[4]],calle12:[Q[4],Q[5]],hondo:4.6,galeria:72,
 colores:{oro:['#8d8f8e','#d8a52a','#6f7373','#c79426','#a2a4a2','#7f8383'],rojo:['#a52d33','#7c2a30','#8b8d8f','#be383a','#9b2f36'],mezcla:['#8b8d8f','#a52d33','#707476','#8b8d8f','#b53539','#63676a'],gris:['#565b5e','#c39535','#565b5e','#5f6467']},
 salon:[[-5922,6950.8],[-5855.6,6829],[-5815.7,6836],[-5832.7,6903.3],[-5900.4,6973.6]],
 // [planta, alto, color de muro]: cines y bodegas de cubierta clara.
 cajas:[[[[-6014,6975],[-6002.5,6950.6],[-5939.6,6983.7],[-5947.8,7008.4]],20.4,'#c9cbca'],[[[-5997,6938],[-5982,6906],[-5953,6922],[-5966,6952]],21.5,'#b9bcbd'],[[[-5961,6858],[-5943.6,6812],[-5880,6828],[-5905,6892]],19,'#a9acab'],[[[-5795,6877],[-5786,6842],[-5764,6849],[-5785,6881]],17.4,'#cfd1d0']],
 solares:[[-5945,6843,-1.18,34,9],[-5932,6850,-1.18,34,9],[-5915,6838,-1.18,30,14],[-5899,6846,-1.18,30,14],[-5920,6876,-1.18,16,12]],
 paneles:[[-5896,6906,.52,20,9],[-5872,6870,.52,22,9],[-5848,6848,.24,14,11],[-5902,6945,.52,14,10],[-5853,6900,.6,18,8]]
}

// ---------- Mallplaza NQS · Carrera 30 con Calle 19 ----------
const Y=[ // predio 2218231296
 [-408.3,7370],[-259.3,7404],[-259.6,7405.4],[-159.4,7428.1],[-153.2,7431],[-148.4,7435.2],[-189.9,7627.5],[-193.2,7634.3],[-198.1,7639.5],[-204.1,7642.7],[-210.7,7644],
 [-268.7,7631.3],[-308.5,7620.1],[-312.9,7616.8],[-315.6,7612.4],[-327,7577.8],[-331.5,7567.8],[-338.9,7557.5],[-348.2,7549],[-357.2,7543.5],[-367,7539.6],[-441.3,7521.4]
]
const ovalo=(x,z,a,b,n=20)=>Array.from({length:n},(_,i)=>[x+a*Math.cos(i*2*Math.PI/n),z+b*Math.sin(i*2*Math.PI/n)])
export const mallplazaNQS={
 borde:Y,alto:18,
 calle22:[Y[0],Y[1]],patio:[Y[2],Y[3]],cra27:[Y[5],Y[6]],esquina:Y.slice(6,11),calle19:Y.slice(10,16),curva:Y.slice(15,21),calle30s:[Y[20],Y[21]],cra30:[Y[21],Y[0]],
 homecenter:[[-407.8,7370.6],[-261,7403.9],[-276,7468],[-421.4,7433.6]],
 ikea:[[-204.1,7642.7],[-210.7,7644],[-268.7,7631.3],[-279,7628.4],[-258,7557],[-176,7563.4],[-189.9,7627.5]],
 deck:[[-259.6,7405.4],[-159.4,7428.1],[-153.2,7431],[-148.4,7435.2],[-168.2,7527],[-231,7514],[-216,7460],[-266,7449]],
 rampa:[-163.6,7443.5,11],domo:[-257,7490,19.5,30],
 torre:ovalo(-419.5,7494,14.4,19.5),losa:[-421,7514.5,.24,27,9],
 // Bóvedas de vidrio oscuro: [extremo, extremo, ancho].
 bovedas:[[[-418,7461],[-374,7468.5],12],[[-361,7470.5],[-299,7485],12],[[-280,7554],[-270,7519.5],12],[[-290.5,7603],[-283,7572],12],[[-243,7571],[-203,7581],11]],
 // Membranas blancas entre el portal de la 30 y la curva.
 carpas:{a:[[-412,7480],[-303,7505]],b:[[-396,7511],[-313,7561]],n:8},
 cupos:[[-222,7430,.22,20],[-205,7444,.22,16],[-190,7485,-1.36,16],[-206,7486,-1.36,14]]
}

// ---------- Tintal Plaza · Avenida Ciudad de Cali con Avenida de las Américas ----------
const X=[ // predio 2204644864
 [-8514.9,8600.1],[-8520.2,8597.5],[-8510,8577.5],[-8504.7,8580.2],[-8503.7,8578.4],[-8496.8,8582.4],[-8427,8616.5],[-8428.7,8621.5],[-8420.8,8624.7],[-8409.7,8620.9],[-8402.1,8624.7],[-8416,8652.6],
 [-8401.8,8659.5],[-8404.4,8665.6],[-8410.4,8662.8],[-8412.5,8667.5],[-8404.4,8671.5],[-8421.9,8707.6],[-8426.5,8705.4],[-8437.8,8729],[-8442.3,8728],[-8445.7,8728.3],[-8449.3,8729.6],[-8452.1,8731.7],
 [-8461.4,8748.8],[-8497.1,8730.7],[-8521.2,8714.2],[-8536.9,8707.1],[-8562.5,8695.1],[-8566.2,8690.7],[-8555.1,8668.5],[-8550.2,8670.9]
]
export const tintalPlaza={
 borde:X,alto:9.4,vidrio:[X[18],X[19],X[23]],pico:[X[23],X[24]],calle6:X.slice(24,29),cra87:[X[31],X[0]],norte:[X[5],X[6]],puertaNorte:[X[6],X[7],X[8]],esquinaE:X.slice(8,11),servicio:[X[16],X[17]],
 // [planta, alto, color de cubierta]
 cuerpos:[[[[-8565.4,8690.4],[-8554.9,8669.2],[-8550,8671.6],[-8521,8612.6],[-8500,8624.5],[-8538,8706]],14.6,'#6f9cc0'],[[[-8519.4,8597.2],[-8509.8,8578.6],[-8496.8,8583.4],[-8468,8597.4],[-8486,8630],[-8505,8620]],11.4,'#6f9cc0'],
  [[[-8478.7,8624.8],[-8466,8598.6],[-8429,8616.8],[-8429.6,8622],[-8444,8641]],10.8,'#7aa5c6'],[[[-8447,8646],[-8436,8623.5],[-8410,8622.6],[-8404,8626],[-8416,8651]],12.6,'#20309c'],
  [[[-8532,8706],[-8520.9,8671],[-8485.5,8685.3],[-8441,8713],[-8460.5,8746],[-8497.1,8729.4],[-8521.2,8712.8]],10,'#6f9cc0'],[[[-8519,8668],[-8501,8628],[-8488,8634],[-8506,8674]],12,'#eef0ee'],[[[-8481,8677],[-8470.4,8651.2],[-8453,8659],[-8465.4,8685.5]],12.2,'#d8d4c8'],
  [[[-8460,8691],[-8443,8656],[-8415,8671],[-8433.6,8705]],11.8,'#e6e2d6']],
 lunas:[[-8501,8602,1.13,20,1.4],[-8496,8604.5,1.13,20,1.4],[-8491,8607,1.13,20,1.4],[-8486,8609.5,1.13,20,1.4],[-8481,8612,1.13,18,1.4]],
 teja:[[-8505,8697,.57,30,9],[-8478,8717,.57,34,9]]
}

// ---------- Alrededores ----------
// Jardineras de borde bajo sobre las franjas verdes que rodean cada centro (contornos de OpenStreetMap, ODbL).
export const jardineras=[
 // Plaza Central: plazoletas de la Carrera 62 y de la Carrera 65.
 {p:[[-3795,7555.3],[-3807.6,7550.9],[-3808,7538.6],[-3806.8,7534.7],[-3802.8,7526.3],[-3788.5,7529.7],[-3787.1,7524.7],[-3794.7,7521.1],[-3802.6,7522],[-3806.6,7524.8],[-3810.4,7533.4],[-3811.6,7537.3],[-3811.3,7554.4],[-3805.2,7559.9],[-3797.9,7563.6]]},
 {p:[[-3823.7,7666.3],[-3811.4,7622.9],[-3813.6,7622.1],[-3829,7657.8]]},
 {p:[[-3844.2,7743.9],[-3832,7696.4],[-3842.7,7702.2],[-3845.5,7718.4],[-3849.1,7733]]},
 {p:[[-3803.8,7591.3],[-3798.6,7572.5],[-3807.6,7574.5],[-3805.9,7590.9]]},
 {p:[[-4008.2,7712.1],[-4016.5,7701],[-4005.6,7634],[-3993.9,7643.9],[-4009.5,7695]]}
]
// Camino de adoquín rojo: [ancho, puntos].
export const caminos=[
 // Tintal Plaza: de la puerta de vidrio al andén de la Avenida de las Américas.
 {w:9,p:[[-8437.4,8733.5],[-8425,8749.5],[-8412.5,8765.6],[-8400,8781.6]]}
]
for(const c of caminos)c.celda=celdaDe(c.p[1])
for(const j of jardineras)j.celda=celdaDe(j.p.reduce((s,q)=>[s[0]+q[0]/j.p.length,s[1]+q[1]/j.p.length],[0,0]))

// puertas: punto de la fachada a pie y otro afuera. avisos: medida del aviso y del muro que lo recibe.
const medir=(c,bajo,tope)=>([cual,s,h,alto])=>({cual,s,h,alto,ancho:logos[cual].w*alto/logos[cual].h,largo:largo(c),bajo,tope})
export const centros=[
 {id:2212754949,celda:'-15_30',obra:'plazaCentral',vuelo:3.8,borde:plazaCentral.cubierta,zocalo:4.2,minimo:17,
  choque:[[...desplaza(oriente,-hondo),...via('xyz'),...desplaza(occidente,-hondo),...via('abc')]],
  puertas:()=>plazaCentral.frentes.flatMap(f=>{const g=desplaza(f.camino,-hondo),q=largo(g)/largo(f.camino);return f.puertas.map(([s])=>[en(g,s*q),en(g,s*q,3)])}),
  avisos:()=>plazaCentral.frentes.flatMap(f=>f.avisos.map(medir(f.camino,4.2,18.4)))},
 {id:2208777728,celda:'-23_25',obra:'multiplaza',borde:V,zocalo:8.35,minimo:18,vuelo:5.2,
  puertas:()=>[[en(curva,multiplaza.puerta[0]),en(curva,multiplaza.puerta[0],3)],[en(multiplaza.entrada73,4.4),en(multiplaza.entrada73,4.4,3)]],
  avisos:()=>[...multiplaza.avisos.map(medir(curva,0,8.6)),...[['multiplazaOscuro',33,13.4,2.5]].map(medir(multiplaza.caja.frente,8.6,19.6)),...[['decathlon',21,8.7,1.7]].map(medir(multiplaza.decathlon,7.4,9.9))]},
 {id:2208785920,celda:'-23_27',obra:'elEden',borde:Q,zocalo:5.8,minimo:20,vuelo:2.4,
  // El primer piso de la Boyacá queda retraído detrás de las columnas.
  choque:[(()=>{const g=elEden.galeria,h=elEden.hondo;return [...Q.slice(1,5),en(boyaca,0),en(boyaca,.01,-h),en(boyaca,g,-h),en(boyaca,g),...boyaca.slice(1)]})()],
  puertas:()=>[[en(boyaca,49,-elEden.hondo),en(boyaca,49,-elEden.hondo+3)]],
  avisos:()=>[...[['viziona',21,13.2,4.6],['jamar',19,4.2,2.3]].map(medir(boyaca,0,17)),...[['elEdenGris',86.5,16.4,2.4]].map(medir(boyaca,11.5,22.6)),...[['elEden',14,11.2,2.4],['alkosto',32,11.2,4.2]].map(medir(elEden.rio,7,15))]},
 {id:2218231296,celda:'-1_30',obra:'mallplazaNQS',borde:Y,zocalo:4,minimo:52,vuelo:3.4,
  puertas:()=>{const {cra30,calle19}=mallplazaNQS;return [[en(cra30,68),en(cra30,68,3)],[en(calle19,78.4),en(calle19,78.4,3)]]},
  avisos:()=>{const q=mallplazaNQS;return [...[['homecenter',33,12.5,4.6],['constructor',77,12.4,4]].map(medir(q.calle22,9,16)),...[['ikea',44,14.6,3.8],['ktronix',65.6,11.4,1.8],['mallplaza',93,9.2,1.9],['exito',118,12.6,3.6],['decathlon',118,8.4,2.1]].map(medir(q.calle19,3.4,19.4)),
   ...[['homecenter',118,9.4,3.7],['decathlon',101,16.6,1.9],['exito',46,14.4,3.4],['ikea',32,14.6,2]].map(medir(q.cra30,0,20))]}},
 {id:2204644864,celda:'-33_34',obra:'tintalPlaza',borde:X,zocalo:4.6,minimo:13,vuelo:4.6,margen:2.2,choque:[[...X.slice(0,20),...X.slice(23)]],
  puertas:()=>[[en(tintalPlaza.vidrio,33),en(tintalPlaza.vidrio,33,3)],[en(tintalPlaza.puertaNorte,7.6),en(tintalPlaza.puertaNorte,7.6,3)]],
  avisos:()=>[...[['tintal',38.4,9.4,3]].map(medir(tintalPlaza.vidrio,0,12.4)),...[['tintalConcreto',3.4,7,2.5]].map(medir(tintalPlaza.calle6,0,9.4)),...[['exito',68.5,7.6,3.4]].map(medir(tintalPlaza.norte,0,10.8))]}
]
