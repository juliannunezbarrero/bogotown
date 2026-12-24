// Trazado de los sitios de justicia (justicia.js): marcos, huellas, cupos, gente y puestos de comida.
// Sin dependencias: también lo lee vendedores.js.
const {hypot,cos,sin,atan2,PI}=Math
// Marco propio: s a lo largo de su eje y d a la derecha (en planta, 90° horarios vistos desde arriba).
export function marco([ox,oz],[bx,bz]){
 const l=hypot(bx-ox,bz-oz),u=(bx-ox)/l,v=(bz-oz)/l,q=(s,d)=>[ox+u*s-v*d,oz+v*s+u*d]
 q.inv=(x,z)=>{x-=ox;z-=oz;return [x*u+z*v,-x*v+z*u]}
 q.giro=atan2(v,u)
 return q
}
export const caja=(q,s0,d0,s1,d1)=>[q(s0,d0),q(s1,d0),q(s1,d1),q(s0,d1)]
// Persona de pie en (s,d) que mira hacia (s+a, d+b) del mismo marco.
const parada=(q,s,d,a,b,modelo,gesto)=>{const [x,z]=q(s,d),[X,Z]=q(s+a,d+b);return {x,z,a:atan2(X-x,Z-z),modelo,...gesto&&{gesto}}}
// Pocos modelos y repetidos: cada uno ocupa memoria de video una sola vez.
const calle=['oficina06','mujer05','hombre17','oficinaf04','mujer14','hombre07','mujer07','hombre20']
// Fila de n personas desde (s,d), cada 0,8 m en la dirección (a,b), todas mirando hacia la cabeza.
const fila=(q,s,d,a,b,n,k=0)=>Array.from({length:n},(_,i)=>parada(q,s+a*i*.82,d+b*i*.82+(i%3-1)*.09,-a,-b,calle[(i+k)%calle.length]))

// ---------- Complejo judicial de Paloquemao: s al sur por la Carrera 28, d al occidente ----------
export const pq=marco([-255.5,7745.7],[-270,7811.3])
const P=(...a)=>caja(pq,...a)
export const paloquemao={
 barraNorte:[-12.7,7.4,55,24.3],barraSur:[100,7.9,172.9,24.9],torre:[75.7,-39.7,89.7,18],blanco:[104.6,-22.4,156,-10.2],
 piedra:[[66.6,58.8,104,86.3],[104,68.8,109.3,82.3],[109.3,55,126,105.1],[109.3,47.8,126,55]],
 ladrillo:[[-10.3,135.2,32.9,149],[16.4,149,32.9,239.5],[-14.3,149,16.4,166.5],[-14.3,166.5,16.4,239.5],[-52,135.8,-29.9,196.4],[-29.9,166.5,-14.3,191.9],[-50.8,218.2,-14.3,239.5]]
}
const c=paloquemao
// Predio de catastro -> bloques que chocan. El que queda sin bloques ya no existe o se reemplaza por otra cosa.
export const huellasPq={
 2218235410:[P(-12.7,7.4,55,21.6),P(-4,.2,67.2,7.4),P(...c.torre),P(89.7,-38,101.5,-27),P(89.7,-27,96.4,-9),P(89.7,-9,100.2,18.2),P(100,7.9,172.9,22.2),P(...c.blanco),P(104.6,-2.2,157.1,-.2)],
 2218235412:[P(16.8,-39.9,21.3,-36.4)],2218235411:[P(173.7,9.4,176.6,18.3)],2218235413:[P(172.1,-38,176.4,-34.5)],
 2218235420:[P(59.7,47.7,66.2,51.7)],2218235421:c.piedra.map(r=>P(...r)),2218235422:[P(103.6,99.4,107.7,105.2)],
 2217883145:c.ladrillo.map(r=>P(...r))
}
// Carros oficiales en batería frente a la barra norte, con la cola contra el edificio.
export const carrosPq=[[2,'duster1',0xe9eaea],[5,'duster1',0xd9dcdd],[8,'logan2',0xe9eaea],[11.2,'ducato',0xb7bcbf],[17,'duster1',0x2b2e31],[19.8,'logan2',0xd9dcdd],[25.6,'duster1',0xe9eaea],[28.4,'duster1',0x9ea4a8],[34.4,'logan2',0x2b2e31],[37.2,'duster1',0xe9eaea]]
// ---------- Cárcel La Modelo: s al sur por la Carrera 56 y d al occidente, desde la esquina norte del frente ----------
// Sólo lo que se ve desde la calle y en mapas públicos: muro, portería y volúmenes generales sin detalle.
export const mo=marco([-3137.1,6781.1],[-3200.4,7054.9])
const F=1
export const modelo={
 volumenes:[[16.3,57.5,94,160,7.4],[96,57.5,157,160,7.4],[176,61.8,241.5,192,8.6],[118,12.6,157,56,6.2]],
 // Lo que asoma detrás del muro del frente: bodega de ladrillo y edificio gris de cubierta a dos aguas.
 bodega:[184,5,206,27],gris:[222,6,241,27],
 caseta:[42.3,2.4,51.5,8.5],
 piedra:[[164,F,171,F+1.6],[176,F,181.5,F+1.6]]
}
const m=modelo,B=(...a)=>caja(mo,...a)
export const huellasMo={2213651968:m.volumenes.map(v=>B(...v.slice(0,4))),2213651969:[],2214102738:[B(...m.bodega),B(...m.gris)],2213656143:[],2213656144:[],2214098448:[B(...m.caseta)],2213656142:[]}
const interior=['muroPuas',5.6,0,0xd9dad5,0]
export const cercosMo=[
 ['muroPuas',4.3,1,0xe9eae7,0x9a9c93,[40.2,F],[164,F]],['muroPuas',4.3,1,0xe9eae7,0x9a9c93,[181.5,F],[280.6,F]],['muroPuas',4.3,1,0xe9eae7,0x9a9c93,[280.6,F],[276.6,44.4]],
 [...interior,[2,34.2],[64.5,36.4],[276.4,44.6],[259.1,238.4],[6.5,221.8],[2,34.2]]
]
export const pilaresMo=m.piedra.map(([s0,d0,s1,d1])=>[...mo((s0+s1)/2,(d0+d1)/2),d1-d0,s1-s0,mo.giro+PI/2]).concat([[...mo(173.5,F+.5),.3,5,mo.giro+PI/2]])
// ---------- La Picota: en coordenadas del juego. Entrada de la Avenida Caracas, muro y volúmenes generales ----------
export const pi=marco([0,0],[1,0])
export const acceso=marco([-200.1,16003.2],[-176,15991.3]),oficinas=marco([-198.8,16041.5],[-162.8,16048.3]),patio=marco([-226.5,15978],[-195,16036]),reja=marco([-168.8,16105.1],[-148.9,16140])
// Hemiciclo de la entrada: centro, radios y ángulos.
export const hemiciclo={c:[-166.3,16079.8],r:17,R:24,a:-85*PI/180,b:30*PI/180}
export const picota={
 // Pabellones del edificio nuevo, en planta gruesa: cinco cuerpos altos, el eje que los une y el vestíbulo bajo.
 altos:[[[-99.4,15802.7],[-107,15806.7],[-116.6,15833.9],[-113.9,15843.4],[-87.2,15852],[-73,15845],[-96.3,15803.3]],
  [[-126.1,15874.5],[-131.3,15880.4],[-139.6,15907.3],[-135.3,15915.4],[-132,15916.4],[-93.7,15896.5],[-95.5,15883.5]],
  [[-86.8,15892],[-88.5,15905.4],[-66.9,15937.7],[-63.6,15938.4],[-55.9,15934.5],[-45.8,15907.3],[-48.5,15897.5]],
  [[-30.8,15824.3],[-68.4,15843.7],[-66,15862],[-37,15875.3],[-23.2,15833.7],[-27.6,15825.3]],
  [[13.3,15854.1],[4.7,15856.1],[-5.4,15887.8],[5.5,15894.4],[43.2,15874.6],[45.2,15871.2],[40.3,15863.1]],
  [[3.5,15902.9],[-9.9,15900.4],[-13.4,15939],[13.6,15946.9],[22.2,15942.8],[22.8,15939.1]]],
 eje:[[-92,15857],[-96,15876],[-8,15903],[-2,15884]],vestibulo:[[-125.5,15846],[-137,15864],[-96,15876],[-90,15857]],
 bloque:[[-220,15716.2],[-215.6,15694],[-92.6,15711],[-80.5,15713.4],[-85.4,15738.2]]
}
const arco=(r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return [hemiciclo.c[0]+r*cos(t),hemiciclo.c[1]+r*sin(t)]})
export const gajos=n=>{const h=hemiciclo,e=arco(h.R,h.a,h.b,n),i=arco(h.r,h.a,h.b,n);return e.slice(1).map((p,k)=>[i[k],e[k],p,i[k+1]])}
export const huellasPi={2218698247:[...picota.altos,picota.eje,picota.vestibulo],2218362372:[picota.vestibulo],2218362371:[picota.bloque]}
// La entrada no está en Catastro: choca por piezas.
const centroDe=(q,s0,d0,s1,d1)=>[...q((s0+s1)/2,(d0+d1)/2),d1-d0,s1-s0,q.giro+PI/2]
export const pilaresPi=[centroDe(acceso,1,1,17,11.5),centroDe(oficinas,0,0,36.6,7),centroDe(reja,-7.4,-6.4,-.9,-1.2),
 ...gajos(6).map(([a,b,c,d])=>{const x=(a[0]+b[0]+c[0]+d[0])/4,z=(a[1]+b[1]+c[1]+d[1])/4;return [x,z,6.6,8.2,atan2(z-hemiciclo.c[1],x-hemiciclo.c[0])+PI]})]
const malla=['malla',3.6,0,0x2f5fc4,0]
export const cercosPi=[
 [...malla,[-404.1,15780.9],[-391.2,15800.3],[-359.7,15846],[-320.8,15889.6],[-305.9,15915.8],[-284.8,15930.4],[-272.9,15949.7],[-231.7,16013.2],[-219.1,16035],[-211.5,16040.5]],
 [...malla,[-203.4,16052],[-187.1,16075],[-176.4,16092.2]],[...malla,[-172.8,16098.2],[-168.8,16105.1],[-148.9,16140],[-153.6,16153.8],[-132.6,16197.5],[-130.2,16244.1],[-63.6,16370.5]],
 ['muroPuas',3,0,0xa3a297,0,[-269.6,15629],[-216.1,15638],[-158.2,15656.8],[-82.5,15677.9],[7.6,15695.3],[74.6,15711.5],[122,15722.8]],
 ['muroPuas',3,0,0xa3a297,0,[158,15732.2],[194.5,15740.8],[316.1,15737.7],[356.2,15734.5]]
]
export const genteJusticia=[
 // Visitantes en fila junto a la reja de La Picota y alrededor de los puestos.
 ...fila(reja,-15.4,1.4,-1,0,8,1),...[[14.2,3.2,-.2,-1,0],[15.4,3.4,0,-1,5],[21.6,3.1,.2,-1,2],[9,4,1,.2,6],[10.1,4.2,-1,0,3]].map(([s,d,a,b,k])=>parada(reja,s,d,a,b,calle[k])),
 // Visitantes en fila junto al muro de La Modelo, quienes esperan en la portería y frente a la ventanilla.
 ...fila(mo,183.4,F-.75,1,0,8,2),...[[172.5,-.9,0,1,0],[174.2,-1.1,-1,.3,4],[272.6,-.1,1,1,1],[275,-.3,0,1,6],[277.6,-.2,-1,1,3],[206,F-.7,1,-.2,5],[207.1,F-.8,-1,-.2,7]].map(([s,d,a,b,k])=>parada(mo,s,d,a,b,calle[k])),
 // Fila de la entrada por la Carrera 28, bajo la pérgola, y otra en la portería de la Carrera 27.
 ...fila(pq,65.4,25.4,-1,0,7),...fila(pq,24.6,-42.3,1,0,5,4),
 // Quienes esperan en el andén de la 27 y conversan frente al Centro de Servicios.
 ...[[34,-42.4,0,-1,0],[38.5,-42.3,0,-1,7],[52,-42.2,1,-.6,2],[53,-42.7,-1,.6,9]].map(([s,d,a,b,k])=>parada(pq,s,d,a,b,calle[k%8])),
 ...[[29,131.6,1,0,3],[30.1,131.5,-1,0,8]].map(([s,d,a,b,k])=>parada(pq,s,d,a,b,calle[k%8]))
]
// Puestos de tinto, fruta y dulces: vendedores.js los acomoda en el andén más cercano.
const puesto=(q,s,d)=>{const [x,z]=q(s,d);return {x,z,cat:'comercial'}}
// Cerramientos: cada corrida es [tipo, alto, zócalo, colores, ...puntos del marco]. Los vanos son las puertas.
const negra=(z,cz,h=2.6)=>['reja',h,z,0x232527,cz],blanco=['muro',2.8,0,0xe2e3df,0]
export const cercosPq=[
 [...negra(.6,0xa79f8c),[16.6,-40.2],[-17,-40.2],[-17,5],[-12.9,7.5]],[...negra(.6,0xa79f8c),[21.5,-40.2],[23,-40.2]],[...negra(.6,0xa79f8c),[26,-40.2],[75.6,-40.2]],
 [...negra(.35,0x9c5442),[55.2,23.8],[66,23.8]],[...negra(.35,0x9c5442),[70,23.8],[75.6,23.8]],[...blanco,[101.6,-40.2],[178,-40.2]],
 [...negra(.5,0x8f4a39,2.3),[56.6,88],[56.6,45.4],[101,45.4]],[...negra(.5,0x8f4a39,2.3),[107,45.4],[128,45.4],[128,60]],
 ['malla',2.2,.7,0xb99a3a,0x9a4a38,[-49,45.9],[-14,45.9]],['malla',2.2,.7,0xb99a3a,0x9a4a38,[-6,45.9],[31.6,45.9],[36.6,51],[36.6,78.6]],
 ['muro',1.9,0,0xb9b4a6,0,[-49,79.3],[29,79.3]]
]
export const cercosServicios=[[...negra(.5,0x9c4c3a,2.4),[34.4,151],[36.6,151],[36.6,239.6]],[...negra(.5,0x9c4c3a,2.4),[13,134.9],[13,131.2],[-52,131.2],[-52,135.6]]]
export const murosDe=(q,cercos)=>cercos.flatMap(c=>{const p=c.filter(Array.isArray);return p.slice(1).map((e,i)=>{const [x,z]=q(...p[i]),[X,Z]=q(...e);return [(x+X)/2,(z+Z)/2,.3,hypot(X-x,Z-z),atan2(X-x,z-Z)]})})
// Parqueaderos: filas de cajones [s0, s1, d, hacia dónde mira el frente (+1 al occidente), ocupación].
export const filasPq=[[-46,33,75.4,1,.8],[-44,31,64.6,-1,.75],[-44,31,59.8,1,.7],[-44,31,49,-1,.8],[-44,28,83.6,-1,.7],[-44,28,94.4,1,.6],[-44,20,99.4,-1,.75],[-15.5,3.5,-6.6,1,.7],[-15.5,3.5,-36.6,-1,.75]]
export const pisosPq=[[-49,46.2,36.2,78.2],[-47,80.4,31,105],[-16.6,-39.7,4.6,-.4]]
// Pies de la pérgola de la entrada y columnas de las dos arcadas.
const columnas=([s0,,s1,d1])=>{const N=Math.round((s1-s0)/6.8);return Array.from({length:N+1},(_,j)=>[...pq(s0+Math.max(.25,Math.min(s1-s0-.25,j*(s1-s0)/N)),d1-.22),.6,.6,pq.giro])}
export const pilaresPq=[...columnas(c.barraNorte),...columnas(c.barraSur),...[56.2,60.95,65.7,70.45,75.2].flatMap(s=>[22.5,15.3].map(d=>[...pq(s,d),.16,.16,0]))]
// Puestos pegados al muro, donde el andén es angosto: fija es hacia dónde queda el muro.
const fijo=(q,s,d,a,b)=>{const [x,z]=q(s,d),[X,Z]=q(s+a,d+b);return {x,z,fija:atan2(X-x,Z-z),cat:'comercial'}}
export const puestosJusticia=[fijo(mo,212,F-.8,0,1),fijo(mo,240,F-.8,0,1),fijo(mo,152,F-.8,0,1),fijo(reja,14.6,1.5,0,-1),fijo(reja,21,1.5,0,-1),fijo(reja,27.5,1.5,0,-1),puesto(pq,72,31),puesto(pq,44,-43.5),puesto(pq,10,-43.5)]
