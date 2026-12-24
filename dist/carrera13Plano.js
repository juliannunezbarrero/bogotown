// Plano de la Carrera 13 entre las calles 82 y 87. Como en la Zona T, todo va en marcos de calle, en metros:
// s avanza hacia el norte por el eje y d>0 es el costado occidental. Lo usan el dibujo, los obstáculos y la gente.
import {enMarco,rumboDe,suerte} from './zonaTPlano.js'
const {atan2,sin,cos,PI,hypot}=Math
const marco=(x,z,X,Z)=>{const l=hypot(X-x,Z-z);return {x,z,u:(X-x)/l,v:(Z-z)/l,l}}
// Sur: de la 82 a la 84A. Medio: de la 85 a la 86A, en adoquín. Norte: de la 86A a la 87.
export const SUR=marco(298.75,1118,305,907),MEDIO=marco(308.65,831,312.1,692),NORTE=marco(327.1,668,320.9,538)
const S=SUR,M=MEDIO,N=NORTE
// s de cada marco a partir de la coordenada z del juego, para anotar lo medido en la foto.
export const en=(m,z)=>(z-m.z)/m.v
const S_=z=>en(S,z),M_=z=>en(M,z),N_=z=>en(N,z)
// Franja que queda siempre libre para caminar en cada andén: [marco,z del sur,z del norte,d0,d1].
export const PASO=[
 [S,1112,908,5,7.4],[S,1111,1036,-5.8,-4.75],[S,1008,908,-5.8,-4.75],
 [M,819,697,-5.4,-4.65],[M,826,697,5.2,7.2],
 [N,664,540,4.8,6.6],[N,662,590,-7,-5.6]
]
const fila=(m,a,b,paso,d)=>{const l=[];for(let z=a;z>=b;z-=paso)l.push([m,en(m,z),d]);return l}
// Bancas de lámina plegada en el borde del andén, como en la Zona T.
export const bancas=[
 ...[1104,1094,1080,1045,1000,942,934].map(z=>[S,S_(z),-4.12]),...[1066,1055,955,927,919].map(z=>[S,S_(z),3.5]),
 ...[804.6,797,789.4].map(z=>[M,M_(z),-4.22]),[M,M_(753),4.15],[M,M_(813),4.3]
]
export const bolardos=[...fila(S,1112.5,1108,2.2,-3.95),...fila(S,1113,1109,2,3.1),...fila(S,914,909,2,-3.95),...fila(S,913,908,2.2,3.1),
 ...fila(M,776,734,3.4,4.02),...fila(M,730,697,3.4,4.02),...fila(M,784,746,3.4,-4.02),...fila(M,734,697,3.4,-4.02)]
export const ciclas=[...fila(S,990.6,986.4,1.05,-6.7),...fila(M,772.4,767.4,1.1,8.2),...fila(M,701.6,698.4,.8,-9.3)]
export const canecas=[[S,S_(1101),-4.2],[S,S_(1037.4),-4.2],[S,S_(993.6),-4.2],[S,S_(1030),3.5],[M,M_(806.4),4.5],[M,M_(702),7.6],[N,N_(618),4.4]]
export const postes=[...[1076,1049,964,929].map(z=>[S,S_(z),-4]),[M,M_(771),-4.3]]
// Árboles grandes de la foto que el censo no trae: [marco,z,d,alto].
export const arboles13=[
 [S,1053.6,-4.1,11],[S,1039.6,-4.6,12],[S,1007,-4.6,13],[S,988,-5.0,14],[S,968,-4.1,13],[S,959.5,-4.1,12],[S,1049,3.7,12],[S,1031,3.7,12.5],[S,985.6,3.9,14],
 [N,650,-11.5,15],[N,633,-13,17],[N,615,-10.5,14],[N,600,-14,15]
]
// Materas y setos: [marco,z sur,z norte,d de la cara a la calle,fondo,alto del cajón,color,alto del follaje].
export const setos=[
 // Belle Farma, el edificio blanco y Agadon.
 [M,775.6,764.8,10.6,.7,.95,0xaaa59a,.75],[M,763,758.6,10.4,.6,.6,0x8d9094,.8],[M,753.4,749.4,10.4,.6,.6,0x8d9094,.8],
 [M,732.2,721.4,11.4,.6,.6,0x3c4148,.75],
 // Four Seasons y Sofitel.
 [M,771.4,765.6,-7.4,1.6,.5,0xab6f58,.5],
 [M,736.4,728,-6.6,.7,.72,0x202124,.8],[M,724,715.6,-6.6,.7,.72,0x202124,.8]
]
// Muros, rejas y terrazas que salen del lote: [x0,z0,x1,z1].
const muros=[
 [314.95,808,317.4,815.4],[316.9,794,317.4,800.6],[316.9,801.6,317.1,808],[317.2,783.6,317.6,788],[317.2,788.4,317.6,791.6],[317.2,792.6,317.6,793.4],
 [317,744,320.6,753.4],[317,759,320.2,764.4],[317.6,728,321.4,736.6],[317.6,715.4,321.4,723.2],[318.4,693.4,322.4,704],
 [317.7,690.9,318.5,691.9],[315.3,610.5,315.5,613.6],[315.3,618.8,315.5,621.2],[315.3,600.4,315.5,610.3],[313.6,555.6,314.6,566],[312.5,530.7,313,550.2],
 [309.2,983,313.2,992.4],[307.8,1072.4,308.6,1078],[307.8,1080,308.6,1082.4]
]
// El muro de piedra del lote arbolado va con la calle, un poco sesgado.
export const PIEDRA=[664,589,-7.7]
export function obstaculos13(rect,celda){
 const poner=(m,s,d,w,l,g=0)=>{const [x,z]=enMarco(m,s,d);if('1_'+Math.floor((z+243)/256)===celda)rect(x,z,w,l,rumboDe(m)+g)}
 for(const [m,s,d] of bancas)poner(m,s,d,2,.62)
 for(const [m,s,d] of bolardos)poner(m,s,d,.18,.18)
 for(const [m,s,d] of ciclas)poner(m,s,d,.1,.8)
 for(const [m,s,d] of canecas)poner(m,s,d,.95,.5)
 for(const [m,s,d] of postes)poner(m,s,d,.3,.3)
 for(const [m,a,b,d,q] of setos)poner(m,(en(m,a)+en(m,b))/2,d+(d>0?q/2:-q/2),a-b,q)
 for(const [x,z,X,Z] of muros)if('1_'+Math.floor(((z+Z)/2+243)/256)===celda)rect((x+X)/2,(z+Z)/2,X-x,Z-z,0)
 const [a,b,d]=PIEDRA;poner(N,(en(N,a)+en(N,b))/2,d,a-b,.5)
}

// ---------- Gente ----------
// Mismas clases y mismo aforo por hora que la Zona T; en cada celda, un tope propio (ver la prueba).
export function gente13(){
 const l=[],mira=(m,ds,dd)=>atan2(m.u*ds+m.v*dd,m.v*ds-m.u*dd)
 const poner=(m,z,d,ds,dd,q)=>{const [x,y]=enMarco(m,en(m,z),d);l.push({x,z:y,a:mira(m,ds,dd),y:0,...q})}
 // Corrillos frente a los bares: centro, cuántos y desde qué aforo.
 for(const [m,z,d,n,desde] of [[S,1099,-6.9,3,.25],[S,1077.5,-6.4,4,.5],[S,1046,-7.6,3,.4],[S,981,-4.9,3,.45],[S,945.5,-4.9,3,.6],[S,926,-7.4,4,.35],[S,1000,8.6,3,.5],[S,962,9.4,4,.55],[S,934,8.2,4,.6],[S,1076,9,3,.4],
  [M,809,7.8,3,.45],[M,788,7.9,3,.3],[M,740,8.9,4,.6],[M,726,8.7,3,.5],[M,803,-5.9,2,.35],[M,762,-5.3,2,.15],[M,711,-5.6,3,.3],[N,606,7.6,2,.4]])
  for(let k=0;k<n;k++){const g=k*2*PI/n+z,r=.46+.05*n,s=en(m,z);const [x,y]=enMarco(m,s+r*cos(g),d+r*sin(g));l.push({x,z:y,a:mira(m,-cos(g),-sin(g)),y:0,clase:'pie',desde:desde+.02*k})}
 // Filas de la noche: Cimi Bombon, OSK y el 4.40.
 for(let k=0;k<7;k++)poner(M,735.6+k*.68,9.4+.1*(k%2),1,0,{clase:'fila',desde:.8})
 for(let k=0;k<5;k++)poner(M,798.2+k*.7,8.2+.1*(k%2),1,0,{clase:'fila',desde:.85})
 for(let k=0;k<6;k++)poner(S,958+k*.68,8+.1*(k%2),1,0,{clase:'fila',desde:.82})
 // Porteros y botones, de espaldas a su puerta.
 for(const [m,z,d] of [[M,734.6,10.2],[M,771.2,-5.7],[M,722.6,-5.9],[S,957,9],[S,1079,-7.2]])poner(m,z,d,0,d>0?-1:1,{clase:'mesero',desde:.1})
 // Sentados en las bancas.
 bancas.forEach(([m,s,d],i)=>{for(const k of [-.5,.45])if(suerte(i,k*9)<.6){const [x,z]=enMarco(m,s+k,d);l.push({x,z,a:mira(m,0,d>0?1:-1),y:0,clase:'sentado',banca:true,desde:.15+.7*suerte(i,4)})}})
 // Peatones por la franja libre, de esquina a esquina.
 PASO.forEach(([m,a,b,d0,d1],i)=>{
  const n=i<3?[10,5,6][i]:i<5?9:i===5?7:3
  for(let k=0;k<n;k++){const d=d0+.3+(d1-d0-.6)*suerte(k,i+3),q=[enMarco(m,en(m,a),d),enMarco(m,en(m,b),d)];l.push({clase:'camina',desde:.05+.9*k/n,ruta:k%2?q:q.reverse(),vel:1+.4*suerte(k,9+i),parte:suerte(k,5+i)})}
 })
 return l
}
