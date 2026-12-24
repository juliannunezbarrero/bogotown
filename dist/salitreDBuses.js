// Buses intermunicipales, microbuses y taxis del Terminal. Son cupos de parqueadero (cupos.js y parqueados.js):
// los más próximos se relevan por vehículos de verdad, que se manejan; el resto va en instancias de la malla
// lejana y, fuera del sector cercano, en volúmenes sencillos. Las filas salen de source/salitre/terminal.py.
import {parqueados} from './salitreDPatio.js'
import {cupo} from './cupos.js'
import {autoReal,dosTonos} from './autosReales.js'
import {instanciarAutos} from './autosQuietos.js'
const {floor,cos,sin}=Math
const PISO=.19
// Pares de colores vistos en fotos de buses de carretera colombianos y en los techos de la ortofoto:
// el primero es el fondo y el segundo, la onda, los espejos y la línea del techo.
const pinturas=[[0xb51f28,0xf0efe9],[0xb51f28,0xe8b52c],[0xf0f0ec,0xb51f28],[0xf0f0ec,0x2458a6],[0xf0f0ec,0x2f8a4b],[0xf0f0ec,0x8f9a9f],
 [0x2a5caa,0xf0f0ec],[0xe2ad25,0xb51f28],[0x2f8a4b,0xf0f0ec],[0xaeb4b6,0x26292b],[0xf0f0ec,0xd96a1c]]
const reparto=[0,0,0,0,1,1,2,2,2,3,3,3,4,4,5,5,6,6,7,8,9,10]
// La malla del microbús trae la franja verde del servicio especial: sólo le van colores claros.
const claros=[0xf0f0ec,0xf0f0ec,0xd9dadb,0xaeb4b6]
// Modelo, ancho, largo y alto. En los datos: [x, z, rumbo, clase, color de 0 a 99], con el centro del vehículo.
const clases={b:['intermunicipal',2.56,12.8,3.65],m:['sprinter',2,6.95,2.75],t:['',1.6,3.65,1.5]}
const cuposDe=new Map(Object.entries(parqueados).map(([id,lista])=>[id,lista.map(([x,z,a,clase,t])=>{
 const [uno,dos]=pinturas[reparto[floor(t*reparto.length/100)]],taxi=clase==='t'
 const c=cupo(x,z,a,{modelo:taxi?t%2?'picanto3':'grandi10':clases[clase][0],color:taxi?0xf8ba00:clase==='b'?dosTonos(uno,dos):claros[t%4],
  taxi,publico:clase==='m',escaso:true})
 return Object.assign(c,{clase,centrado:true,tonos:[uno,dos]})
})]))
export const parqueaderos=[{id:'terminal.patio',suelo:PISO,quieto:true,cupos:[...cuposDe.values()].flat()}]
// Fuera del sector cercano, como los carros de lotesParqueo.js: unas caras en el lote de la cuadra, sin malla propia.
// Anillos de abajo hacia arriba: [alto, medio ancho, recogida adelante, recogida atrás, color hasta el siguiente].
function lejano(b,c,altura,n){
 const [,w,l,h]=clases[c.clase],s=sin(c.a),q=cos(c.a),y0=altura(c.x,c.z)+PISO,[uno,dos]=c.clase==='b'?c.tonos:[c.color]
 // El lote suma después la cota del terreno en cada vértice: aquí va la altura sobre él.
 const P=(u,v,y)=>{const x=c.x+q*u-s*v,z=c.z+s*u+q*v;return [x,y0+y-altura(x,z),z]}
 const anillos=!n?[[.3,1,0,0,uno],[h,.94,.05,.02]]:c.clase==='b'?
  [[.34,1,0,0,dos],[1.5,1,0,0,uno],[2.02,1,.01,0,0x1f2628],[3.12,.95,.05,.02,uno],[h,.8,.09,.04]]:
  c.clase==='m'?[[.36,1,0,0,uno],[1.35,.98,.07,0,0x1f2628],[2.12,.92,.21,.01,uno],[h,.7,.33,.04]]:
  [[.2,.94,0,0,uno],[h*.6,.94,.03,.02,0x22282c],[h-.03,.74,.42,.1]]
 const aro=([y,k,f,a])=>[[-k*w/2,-l/2+f*l,y],[k*w/2,-l/2+f*l,y],[k*w/2,l/2-a*l,y],[-k*w/2,l/2-a*l,y]].map(p=>P(...p))
 let A=aro(anillos[0])
 for(let i=1;i<anillos.length;i++){
  const B=aro(anillos[i])
  for(let k=0;k<4;k++){const m=(k+1)%4;b.face('solid',[A[k],B[k],B[m],A[m]],anillos[i-1][4])}
  A=B
 }
 b.face('solid',[A[0],A[3],A[2],A[1]],uno)
}
// Los cinco microbuses que pasan unos metros la raya van con la cuadra de al lado, que ya trae su malla.
const con={'-19_23':'-19_22','-20_23':'-19_22'},dibujados=new Map()
for(const [id,lista] of cuposDe){const k=con[id]??id;dibujados.set(k,[...dibujados.get(k)??[],...lista])}
export function* dibujarBuses(b,t,n,altura,T,mats){
 const autos=[]
 let i=0
 for(const c of dibujados.get(t.id)??[]){
  const real=n===2&&b.g&&autoReal(c.modelo,false)
  if(real){const d=real.centroZ||0;autos.push([c.x+d*sin(c.a),c.z-d*cos(c.a),c.a,PISO,c.modelo,c.color,0,c])}
  else if(!c.fuera)lejano(b,c,altura,n)
  if(++i%8===0)yield
 }
 if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Patio del Terminal')
}
export function murosBuses(id,rect){
 for(const c of cuposDe.get(id)??[]){const [,w,l]=clases[c.clase];rect(c.x,c.z,w,l,c.a,0,false,c)}
}
