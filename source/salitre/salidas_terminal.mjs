// ¿Sale un bus de 12,8 m desde cada cajón del Terminal hasta la calle? Busca un recorrido con el giro que da
// el bus en el juego (dist/control.js) y el choque del juego (rejas, edificios, árboles y los demás buses).
//   node source/salitre/salidas_terminal.mjs [--guardar] [--json salida.json]
// --guardar escribe tres recorridos en source/salitre/datos/salidas_terminal.json para prueba_busesTerminal.mjs.
import {readFile,writeFile} from 'node:fs/promises'
import {montar,celdasPatio} from './patio.mjs'
const {sin,cos,hypot,abs,floor,PI}=Math
const escena=await montar(celdasPatio),{espacio,patio}=escena
const lote=JSON.parse(await readFile(new URL('datos/terminal_osm.json',import.meta.url))).lote
const enPoligono=(x,z,q)=>{let s=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[c,d]=q[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s},dentro=(x,z)=>enPoligono(x,z,lote)
// Sólo por el asfalto del patio o por una vía: el juego deja cruzar prados, pero por ahí no hay portería.
const {planta}=await escena.importar('salitreDPatio')
const asfalto=(x,z)=>espacio.calleCercana(x,z)[0]<.3||planta.patio.some(q=>enPoligono(x,z,q))
const X0=-5330,Z0=5090,PASO=1.5,NX=480,NZ=490,N=NX*NZ
const celda=(x,z)=>{const i=floor((x-X0)/PASO),j=floor((z-Z0)/PASO);return i<0||j<0||i>=NX||j>=NZ?-1:j*NX+i}
// Meta: calle pública, a más de 12 m del lote. Lo que falta desde cada punto, para un círculo del ancho del bus.
const falta=new Float32Array(N).fill(Infinity),libre=new Uint8Array(N),meta=new Uint8Array(N),cola=[]
const fuera=(x,z)=>[[0,0],[12,0],[-12,0],[0,12],[0,-12]].every(([a,b])=>!dentro(x+a,z+b))
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){
 const x=X0+(i+.5)*PASO,z=Z0+(j+.5)*PASO,k=j*NX+i
 libre[k]=espacio.bloqueo(x,z,1.3,null,false)||!asfalto(x,z)?0:1
 if(libre[k]&&fuera(x,z)&&espacio.calleCercana(x,z)[0]<-1.6){meta[k]=1;falta[k]=0;cola.push(k)}
}
for(let n=0,ola=cola;ola.length&&n<4000;n++){
 const otra=[]
 for(const k of ola){const i=k%NX,j=(k-i)/NX;for(const [a,b,l] of [[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.42],[1,-1,1.42],[-1,1,1.42],[-1,-1,1.42]]){
  const p=i+a,q=j+b,h=q*NX+p;if(p<0||q<0||p>=NX||q>=NZ||!libre[h])continue
  const v=falta[k]+l*PASO;if(v<falta[h]-1e-3){falta[h]=v;otra.push(h)}
 }}
 ola=otra
}
// Semilargo, semiancho, corrimiento del centro y distancia entre ejes, como los calcula cars.js.
let LARGO,ANCHO,CENTRO,R,EJE,GIRO
function medir(clave){
 const m=escena.autosReales.autoReal(clave,false),e=m.dimensiones
 LARGO=m.largo/2;ANCHO=m.ancho/2;CENTRO=m.centroZ;R=ANCHO-.018;EJE=LARGO-R
 // Giro a fondo a 3 m/s, con 12 % de margen sobre el de dist/control.js.
 GIRO=.69/Math.min(6.5,Math.max(1,e.w-e.z))*.88
}
const cabe=(x,z,a)=>{
 const X=x-sin(a)*CENTRO,Z=z+cos(a)*CENTRO
 for(const t of [1,-1,0,.5,-.5])if(espacio.bloqueo(X+t*EJE*sin(a),Z-t*EJE*cos(a),R,null,false))return false
 return true
}
const TRAMO=1.8,RUMBOS=36
// Poses de los recorridos ya hallados: el que llega a una con el mismo rumbo sigue por ahí.
const hechas=new Map(),clavePose=(x,z,a)=>floor(x/.8)*1e7+floor(z/.8)*100+((Math.round(a/(2*PI)*48)%48+48)%48)
function salir(c,tope=9000){
 const monticulo=[],visto=new Map(),nodos=[],o={x:c.x+CENTRO*sin(c.a),z:c.z-CENTRO*cos(c.a),a:c.a,g:0,padre:-1,s:0,k:0}
 const meter=(f,n)=>{let i=monticulo.length;monticulo.push([f,n]);while(i){const p=i-1>>1;if(monticulo[p][0]<=f)break;monticulo[i]=monticulo[p];i=p}monticulo[i]=[f,n]}
 const sacar=()=>{const r=monticulo[0],u=monticulo.pop();if(monticulo.length){let i=0;for(;;){let h=2*i+1;if(h>=monticulo.length)break;if(h+1<monticulo.length&&monticulo[h+1][0]<monticulo[h][0])h++;if(monticulo[h][0]>=u[0])break;monticulo[i]=monticulo[h];i=h}monticulo[i]=u}return r[1]}
 const h=(x,z)=>{const k=celda(x,z);return k<0?1e4:falta[k]===Infinity?3e3:falta[k]}
 c.fuera=true
 try{
  if(!cabe(o.x,o.z,o.a))return {porque:'encajonado',cerca:h(o.x,o.z)}
  nodos.push(o);meter(h(o.x,o.z),0)
  let mejor=Infinity
  while(monticulo.length&&nodos.length<tope){
   const n=sacar(),q=nodos[n]
   if(q.listo)continue
   q.listo=true
   const k=celda(q.x,q.z);mejor=Math.min(mejor,h(q.x,q.z))
   const sigue=q.s>0&&hechas.get(clavePose(q.x,q.z,q.a))
   if(sigue||k>=0&&meta[k]){
    const r=[];for(let i=n;i>=0;i=nodos[i].padre)r.push(nodos[i])
    r.reverse()
    const pasos=sigue?r.concat(sigue[0].slice(sigue[1]+1)):r
    pasos.forEach((p,i)=>{if(p.s>0&&pasos.slice(i).every(e=>e.s>=0)){const k=clavePose(p.x,p.z,p.a);if(!hechas.has(k))hechas.set(k,[pasos,i])}})
    return {pasos,sigue:!!sigue}
   }
   for(const s of [1,-1])for(const u of [-1,-.5,0,.5,1]){
    let {x,z,a}=q,bien=true
    for(let i=0;i<2;i++){const d=s*TRAMO/2,g=u*GIRO*d;x+=sin(a+g/2)*d;z-=cos(a+g/2)*d;a+=g;if(!cabe(x,z,a)||!asfalto(x,z)){bien=false;break}}
    if(!bien)continue
    const g=q.g+TRAMO*(s<0?2.2:1)+(q.s&&s!==q.s?7:0)+abs(u-q.k)*.5
    const clave=floor(x/1.1)*1e7+floor(z/1.1)*100+((Math.round(a/(2*PI)*RUMBOS)%RUMBOS+RUMBOS)%RUMBOS)
    if((visto.get(clave)??Infinity)<=g)continue
    visto.set(clave,g);nodos.push({x,z,a,g,padre:n,s,k:u});meter(g+1.15*h(x,z),nodos.length-1)
   }
  }
  return {porque:nodos.length>=tope?'muy largo':'sin salida',cerca:mejor}
 }finally{c.fuera=false}
}
if(process.argv.includes('--mapa')){
 // Qué queda unido a la calle por asfalto: # libre y unido, o libre sin unir, . cerrado, * meta.
 await writeFile(process.argv.at(-1),JSON.stringify({X0,Z0,PASO,NX,NZ,celdas:Array.from({length:N},(_,k)=>meta[k]?3:falta[k]<Infinity?2:libre[k]?1:0),
  buses:patio.map(c=>[c.x,c.z,c.a,c.clase])}));await escena.cerrar();process.exit(0)
}
const buses=patio.filter(c=>c.clase===(process.argv.find(a=>/^--clase=/.test(a))?.slice(8)??'b')),t0=performance.now(),hechos=[]
let encimados=0
for(const c of patio){medir(c.modelo);const o=c.fuera;c.fuera=true;if(!cabe(c.x+CENTRO*sin(c.a),c.z-CENTRO*cos(c.a),c.a))encimados++;c.fuera=o}
// Primero los más próximos a la portería.
const lejania=c=>falta[celda(c.x+9*sin(c.a),c.z-9*cos(c.a))]??1e9
buses.sort((a,b)=>lejania(a)-lejania(b))
const uno=process.argv.indexOf('--uno')
for(const c of uno>0?buses.slice(0,+process.argv[uno+1]):buses){medir(c.modelo);const r=salir(c);hechos.push([c,r])}
// Los difíciles, otra vez y con más paciencia, ahora que hay recorridos a los cuales empalmar.
for(const h of hechos)if(!h[1].pasos){medir(h[0].modelo);h[1]=salir(h[0],45000)}
const bien=hechos.filter(([,r])=>r.pasos),mal=hechos.filter(([,r])=>!r.pasos)
console.log(`vehículos ${buses.length}: salen ${bien.length}, no salen ${mal.length}, tocan algo parqueados ${encimados} | ${((performance.now()-t0)/1000).toFixed(1)} s`)
for(const [c,r] of mal)console.log('  no sale',c.x,c.z,'rumbo',c.a,r.porque,'faltan',Math.round(r.cerca),'m')
const bocas=new Map();for(const [,r] of bien){const p=r.pasos.at(-1),k=Math.round(p.x/25)*25+','+Math.round(p.z/25)*25;bocas.set(k,(bocas.get(k)??0)+1)}
console.log('salen a la calle por',Object.fromEntries(bocas));console.log('con reversa',bien.filter(([,r])=>r.pasos.some(p=>p.s<0)).length)
const datos=bien.map(([c,r])=>({x:c.x,z:c.z,a:c.a,pasos:r.pasos.map(p=>[+p.x.toFixed(2),+p.z.toFixed(2),+p.a.toFixed(3),p.s])}))
const i=process.argv.indexOf('--json');if(i>0)await writeFile(process.argv[i+1],JSON.stringify({bien:datos,mal:mal.map(([c,r])=>[c.x,c.z,c.a,r.porque])}))
if(process.argv.includes('--guardar')){
 // Uno por zona del patio: el más occidental, el fondo de la espina y el más oriental.
 const elegir=f=>datos.reduce((a,b)=>f(b)<f(a)?b:a),tres=[elegir(q=>q.x),elegir(q=>hypot(q.x+5150,q.z-5440)),elegir(q=>-q.x)]
 await writeFile(new URL('datos/salidas_terminal.json',import.meta.url),JSON.stringify(tres)+'\n');console.log('guardados',tres.map(q=>[q.x,q.z]))
}
await escena.cerrar();process.exit(0)
