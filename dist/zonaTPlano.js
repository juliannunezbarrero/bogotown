// Plano de la Zona T peatonal: Calle 83 entre carreras 13 y 12 (la barra) y Carrera 12A (el tallo).
// Todo va en dos marcos de calle, en metros: s a lo largo del eje y d hacia la izquierda de quien avanza.
//   BARRA avanza hacia el oriente (d>0 es el costado norte); TALLO, hacia el norte (d>0 es el costado occidental).
// Lo usan el dibujo, los obstáculos y la gente, para que nadie se siente donde no hay silla.
// Medidas tomadas de fotos de calle de agosto de 2025.
const {atan2,sin,cos,PI,abs}=Math
export const BARRA={x:296.6,z:1020.9,u:.99594,v:.09002},TALLO={x:362.8,z:1026.9,u:.16423,v:-.98642}
const B=BARRA,T=TALLO
export const enMarco=(m,s,d)=>[m.x+m.u*s+m.v*d,m.z+m.v*s-m.u*d]
export const aMarco=(m,x,z)=>{const a=x-m.x,b=z-m.z;return [a*m.u+b*m.v,a*m.v-b*m.u]}
export const rumboDe=m=>atan2(m.v,m.u)
// Franja que siempre queda libre para caminar, entre los dos sardineles de cada calle.
export const CARRIL={B:[-3,2.3],T:[.3,6]}

// Parasoles: [marco,s,d,tipo,lado del mástil]. 0 negro de brazo, 1 rojo, 2 crudo grande con bombillos, 3 gris de centro.
export const parasoles=[
 [T,31.7,9.9,1,-1],[T,35.9,9.9,1,-1],
 [B,52.4,8.4,0,-1],[T,14.4,10.2,0,-1],[T,18.4,10.2,0,-1],
 [T,52.6,9.9,0,-1],[T,56.4,9.9,0,-1],[T,62.2,11,0,-1],[T,66.4,11,0,-1],
 [T,35.7,-3.3,2,1],[T,39.5,-3.3,2,1],[T,43.3,-3.3,2,1],
 [T,16,-3.4,0,1],[T,7,-6.6,0,1],[B,81,8.8,0,-1],
 [B,40.4,-6.2,3,0],[B,43.5,-6.2,3,0],[B,46.6,-6.2,3,0]
]
// Mesas: [marco,s,d,tipo,sillas,alto del piso]. 0 madera, 1 redonda con sillas de mimbre, 2 alta con butacos rojos.
const alPie=parasoles.flatMap(([m,s,d,tipo])=>tipo===3?[[m,s,d,0,2,0]]:tipo===2?[[m,s-.85,d-.35,1,2,0],[m,s+.85,d-.35,1,2,0]]:[[m,s-.85,d,tipo===1||d>0?0:1,2,0],[m,s+.85,d,tipo===1||d>0?0:1,2,0]])
export const mesas=[
 ...alPie,
 // Bajo techo: terraza del local de los parasoles rojos, el retiro del 60, la pérgola parda y la terraza de ladrillo.
 [T,31.8,14.6,0,4,0],[T,34.9,14.6,0,4,0],[T,38,14.6,0,4,0],
 [T,61.8,14.6,0,2,0],[T,64.8,14.6,0,2,0],[T,67.8,14.6,0,2,0],
 [T,30,-8.6,1,4,0],[T,33,-8.6,1,4,0],
 [T,15.8,-13.2,1,2,.45],[T,10.4,-18,1,2,.45],[T,21.2,-8,1,4,.45],
 // Terraza de vidrio de Vapiano.
 [B,36,4.9,2,4,0],[B,39.4,4.9,2,4,0],[B,42.8,4.9,2,4,0],[B,46.2,4.9,2,4,0],
 // La Cervecería, detrás del vidrio.
 [T,45.9,14.3,0,2,.12],[T,48.2,14.3,0,2,.12]
]
// Materas: [marco,s,d,tipo,largo]. 0 cónica de concreto, 1 cilíndrica, 2 cajón blanco, 3 cajón con seto, 4 cubo inclinado.
export const materas=[
 [T,34,-.95,0],[T,37.2,-.95,0],[T,41,-1,1],[T,45.1,-1,0],[T,46.6,-1.1,4],[T,33,-1.1,1],
 [T,56,-3.4,2,3.2],[T,60,-3.4,2,3.2],[T,64,-3.4,2,3.2],[T,68.2,-3.4,2,3.2],
 [T,30.6,-6.4,2,2.6],[T,33.2,-6.4,2,1.8],
 [T,50.2,8.4,0],[T,59.2,8.6,0],[T,60.6,8.6,0],
 [T,23.4,9.4,3,3.4],[T,27.4,9.4,3,3.4],
 [B,37.4,3.18,3,5.6],[B,44.6,3.18,3,5.6],
 [B,39.2,-4.5,3,1.8],[B,47.8,-4.5,3,1.8],[B,94.5,-7.8,3,2.6],
 [B,16.4,5,1],[B,18,5,1]
]
// Bancas de lámina plegada, donde están en la foto; las del oriente se repiten al mismo paso.
export const bancas=[[T,42.4,7.7],[T,46.9,7.7],[T,74.6,-1.9],[T,80,7.8],[B,80.2,-5.7],[B,72.4,-5.9],[B,60.6,-5.7],[B,99,-5.6]]
export const postes=[[T,22,7.4],[T,37.9,7.5],[T,53.5,7.5],[T,69,7.5],[T,84.5,7.4],[T,26.3,-1.8],[T,48.4,-1.8],[T,63.2,-1.4],[T,84,-1.7],
 [B,76,-5.6],[B,52,-5.7],[B,26.6,-5.7],[B,102.5,-5.4],[B,60,5.4],[B,24,5.4],[B,93,5]]
export const calentadores=[[T,33.8,8],[T,54.5,8.2],[T,41.4,-5.6],[B,50.4,-6.4]]
// Puestos: dulces y cigarrillos bajo sombrilla azul; manillas y collares sobre paño.
export const puestos=[[T,73.2,-3.2,'dulces'],[T,77,8.9,'collares'],[B,63.2,-7.2,'collares']]
export const canecas=[[T,48.6,-.95,0x35634a],[T,49.5,-.95,0x2b2d30],[B,56.4,4.4,0x8d9193]]
// Músicos: guitarra y cajón junto al árbol del cruce, con su amplificador.
export const musicos=[T,12.6,-1.6]
// Hilos de bombillos de lado a lado de la calle, amarrados a los postes de luz: [marco,s,s,d,d].
export const guirnaldas=[[T,22,26.3],[T,37.9,26.3],[T,37.9,48.4],[T,53.5,48.4],[T,53.5,63.2],[T,69,63.2],[T,69,84],[T,84.5,84],
 [B,24,26.6,5.4,-5.7],[B,60,52,5.4,-5.7],[B,60,76,5.4,-5.6],[B,93,76,5,-5.6],[B,93,102.5,5,-5.4]]
const TAM={0:.94,1:.74,4:1}
export function obstaculosT(rect){
 const poner=(m,s,d,w,l,g=0)=>{const [x,z]=enMarco(m,s,d);rect(x,z,w,l,rumboDe(m)+g)}
 for(const [m,s,d,,n,y] of mesas)if(!y)poner(m,s,d,n>2?2:.9,2)
 for(const [m,s,d,t,l] of materas)poner(m,s,d,l??TAM[t],l?.62:TAM[t])
 for(const [m,s,d] of bancas)poner(m,s,d,2,.62)
 for(const [m,s,d] of postes)poner(m,s,d,.3,.3)
 for(const [m,s,d,t,l] of parasoles)if(t<3)poner(m,s,d+l*1.62,.74,.74)
 for(const [m,s,d] of calentadores)poner(m,s,d,.5,.5)
 for(const [m,s,d] of puestos)poner(m,s,d,1.7,.8)
 for(const [m,s,d] of canecas)poner(m,s,d,.6,.6)
 for(const s of BOLARDOS)poner(B,13.1,s,.24,.24)
 // Muros de vidrio de la terraza de Vapiano: se entra por el costado del cruce.
 poner(B,33.4,4.9,.16,3.2);poner(B,40.8,3.35,14.8,.16)
 poner(T,musicos[1],musicos[2],1.6,.5)
}
export const BOLARDOS=[-8.4,-6.6,-4.8,-3,3,4.8,6.6]

// ---------- Gente ----------
// Azar fijo por lugar: la misma mesa tiene siempre a los mismos.
export const suerte=(a,b=0)=>{const v=sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)}
const mira=(m,ds,dd)=>atan2(m.u*ds+m.v*dd,m.v*ds-m.u*dd)
// clase: sentado, pie, fila, atiende, mesero, camina. desde: aforo mínimo (0 a 1) con el que aparece.
export function genteT(){
 const l=[],poner=(m,s,d,ds,dd,q)=>{const [x,z]=enMarco(m,s,d);l.push({x,z,a:mira(m,ds,dd),y:0,...q})}
 mesas.forEach(([m,s,d,t,n,y],i)=>{
  const alto=t===2?.3:0
  for(let k=0;k<n;k++)if(suerte(i,k)<.86){
   const g=k<2?[0,k?1:-1]:[k===2?1:-1,0],r=.74
   poner(m,s+g[0]*r,d+g[1]*r,-g[0],-g[1],{clase:'sentado',y:y+alto,desde:suerte(k,i)*.95})
  }
 })
 // Corrillos de pie: centro, cuántos y desde qué aforo.
 for(const [m,s,d,n,desde] of [[T,20.6,8.4,3,.2],[T,48.4,10.4,4,.45],[T,71.5,9.4,3,.5],[T,28.6,-3.8,3,.55],[T,2.6,-3.4,4,.3],[B,54,-7.8,3,.4],[B,70.4,-8.4,3,.25],[B,87,-6.6,2,.2],[B,34.6,-7.4,3,.6],[B,96,7.6,3,.35],[T,81.6,-3.6,3,.6],[B,20.4,6.8,3,.5]])
  for(let k=0;k<n;k++){const g=k*2*PI/n+s,r=.5+.05*n;poner(m,s+r*cos(g),d+r*sin(g),-cos(g),-sin(g),{clase:'pie',desde:desde+.02*k})}
 // Quienes ven a los músicos.
 for(let k=0;k<6;k++){const g=-.35+k*.36;poner(T,musicos[1]-2.7*cos(g)*.7,musicos[2]+2.5*sin(g)+.6,cos(g),-sin(g),{clase:'pie',desde:.3+.04*k})}
 // Filas en las puertas, sólo de noche.
 for(let k=0;k<8;k++)poner(T,40.6-k*.66,11.9-.12*(k%2),1,0,{clase:'fila',desde:.8})
 for(let k=0;k<7;k++)poner(B,49.7+k*.66,-9.4+.12*(k%2),-1,0,{clase:'fila',desde:.8})
 // Quien atiende cada puesto, y los porteros.
 for(const [m,s,d] of puestos)poner(m,s,d+(d>0?.95:-.95),0,d>0?-1:1,{clase:'atiende',desde:0})
 poner(T,41.6,12.1,0,-1,{clase:'mesero',desde:.1});poner(B,48.9,-8.6,0,1,{clase:'mesero',desde:.1})
 poner(T,musicos[1]-.5,musicos[2],0,1,{clase:'musico',desde:.25})
 poner(T,musicos[1]+.75,musicos[2]-.05,0,1,{clase:'percusion',y:0,desde:.25})
 // Meseros que van y vienen de la puerta a las mesas.
 for(const [m,...p] of [[T,[34,12.4],[34,8.6],[33.7,12.4]],[T,[41.4,-5.2],[37.6,-5.1],[41.4,-5.2]],[T,[54.4,12.2],[54.5,11.6],[50.7,11.6]],[B,[45,-7.6],[45,-5],[42,-5],[42,-7.6]],[T,[18.2,-5.6],[13.6,-5.9]]])
  l.push({clase:'camina',mesero:true,desde:.15,ruta:p.map(([s,d])=>enMarco(m,s,d)),vel:.95})
 // Peatones: por el carril de cada calle, y doblando de una a otra.
 const F=[T,93,3],O=[B,12,-.4],E=[B,116,-.4]
 const giro=66.4 // donde el tallo llega a la barra
 for(let i=0;i<34;i++){
  const c=(suerte(i,3)-.5)*4.4,k=i%5,b=c*.5-.3,t=3.15+c*.55
  const r=k===0?[[B,O[1],b],[B,E[1],b]]:k===1?[[B,O[1],b],[B,giro-5,b],[T,6,t],[T,F[1],t]]:k===2?[[B,E[1],b],[B,giro+4,b],[T,6,t],[T,F[1],t]]:k===3?[[T,F[1],t],[T,5,t],[B,giro+(c>0?-6:5),b],[B,c>0?O[1]:E[1],b]]:[[B,E[1],b],[B,O[1],b]]
  l.push({clase:'camina',desde:.04+i/36,ruta:r.map(([m,s,d])=>enMarco(m,s,d)),vel:1+.4*suerte(i,9),parte:suerte(i,5)})
 }
 return l
}
// Cuánta gente hay según la hora local (0 a 24): almuerzo, tarde y, sobre todo, noche.
const HORAS=[[0,.92],[1.5,.7],[3,.28],[5,.05],[8,.14],[11,.36],[12.5,.62],[15,.46],[17.5,.68],[19.5,.95],[21,1],[24,.92]]
export function aforoT(h){
 for(let i=1;i<HORAS.length;i++){const [a,x]=HORAS[i-1],[b,y]=HORAS[i];if(h<=b)return x+(y-x)*(h-a)/(b-a)}
 return .92
}
