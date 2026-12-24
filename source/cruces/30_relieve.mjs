// Orillas del Río Salitre junto a la Carrera 30, entre la 68 y la 63 (páginas de IDECA).
//
//   node source/cruces/30_relieve.mjs [--medir]     (después de relieve_ideca.mjs)
//
// El cauce está bien, unos 4 m por debajo de la calle, pero con una muestra cada 8 m su talud llegaba hasta la calzada
// y la ladeaba hasta 27 %. Aquí las muestras de 6 a 25 m del eje suben a la cota de la calle vecina; las del cauce no se
// tocan. La cota sale de las muestras de 26 a 44 m de esa misma orilla, que tampoco cambian: correrlo otra vez da lo mismo.
import {readFileSync,writeFileSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {paginaUrbana} from '../../dist/urbana.js'
const EJE=[[-1417,3420],[-1443,3350],[-1458,3313],[-1479,3262],[-1550,3076],[-1559,3053],[-1579,2983],[-1593,2916],[-1603,2842],[-1633,2687],[-1662,2560],[-1688,2450]]
const DESDE=6,HASTA=25,N=103,{hypot,max,min,round,floor,ceil,exp}=Math,medir=process.argv.includes('--medir')
const paginas=new Map(),ruta=(u,v)=>new URL('../../dist/ciudad/'+(paginaUrbana(u,v)?'urbana/mdt/':'mdt/')+u+'_'+v+'.bin',import.meta.url)
function pagina(u,v){
 const id=u+','+v;if(paginas.has(id))return paginas.get(id)
 let b=readFileSync(ruta(u,v));if(b[0]===31&&b[1]===139)b=gunzipSync(b)
 const d=new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)),q=new Int32Array(N*N)
 for(let j=0;j<N;j++)for(let i=0,k=j*N,a=0;i<N;i++,k++){a+=d[k];q[k]=a+(j?q[k-N]:0)}
 const p={u,v,q,cambio:false};paginas.set(id,p);return p
}
const leer=(gx,gz)=>{const u=round(gx/96),v=round(gz/96);return pagina(u,v).q[(gz-v*96+51)*N+gx-u*96+51]}
function escribir(gx,gz,q){
 for(let u=floor((gx-51)/96);u<=ceil((gx+51)/96);u++)for(let v=floor((gz-51)/96);v<=ceil((gz+51)/96);v++){
  const X=gx-u*96+51,Z=gz-v*96+51;if(X<0||X>=N||Z<0||Z>=N)continue
  const p=pagina(u,v),k=Z*N+X;if(p.q[k]!==q){p.q[k]=q;p.cambio=true}
 }
}
// Distancia con signo al eje (la orilla) y avance a lo largo; nulo antes y después de los extremos.
function lugar(x,z){
 let r=null,s=0
 for(let i=1;i<EJE.length;i++){
  const [a,b]=EJE[i-1],[c,e]=EJE[i],u=c-a,v=e-b,L=hypot(u,v),t=((x-a)*u+(z-b)*v)/(L*L),T=max(0,min(1,t)),d=hypot(x-a-T*u,z-b-T*v)
  if((i>1||t>=0)&&(i<EJE.length-1||t<=1)&&(!r||d<r.d))r={d,s:s+T*L,lado:(x-a)*v-(z-b)*u<0?-1:1}
  s+=L
 }
 return r&&{...r,total:s}
}
const orillas=[],fondo=[],calle=[]
for(let gx=-218;gx<=-168;gx++)for(let gz=316;gz<=450;gz++){
 const l=lugar(gx*8,gz*8-115);if(!l||l.d>44)continue
 const q={gx,gz,...l,q:leer(gx,gz)}
 if(l.d<DESDE)fondo.push(q);else if(l.d<=HASTA)orillas.push(q);else if(l.d>26)calle.push(q)
}
const media=(lista,s,ancho)=>{let a=0,b=0;for(const q of lista){const w=exp(-(((q.s-s)/ancho)**2));a+=w*q.q;b+=w};return a/b}
const lados=new Map([-1,1].map(k=>[k,calle.filter(q=>q.lado===k)]))
const puestas=new Map();let suben=0,mayor=0
for(const o of orillas){
 const cota=media(lados.get(o.lado),o.s,22),cauce=media(fondo,o.s,14)
 // El spline promedia cada muestra con sus vecinas: la primera de la orilla va un poco más alta para que la calle quede plana.
 const borde=o.d<17?max(0,cota-cauce)*.17*(17-o.d)/(17-DESDE):0
 const nuevo=max(o.q,round(cota+borde));if(o.q>=round(cota+borde)-1)puestas.set(o.gz*4096+o.gx+2048,nuevo)
 if(nuevo>o.q){suben++;mayor=max(mayor,(nuevo-o.q)/40);puestas.set(o.gz*4096+o.gx+2048,nuevo);if(!medir)escribir(o.gx,o.gz,nuevo)}
}
for(const p of paginas.values())if(p.cambio){
 const d=new Int16Array(N*N),q=p.q
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,f=a=>q[a]-(j?q[a-N]:0);d[k]=f(k)-(i?f(k-1):0)}
 writeFileSync(ruta(p.u,p.v),gzipSync(Buffer.from(d.buffer),{level:9}))
}
// La lista de cotas propias, para que prueba_relieve_ideca.mjs no las reclame: [gz, gx inicial, cotas].
const filas=[];for(const [k,c] of [...puestas].sort((a,b)=>a[0]-b[0])){const gz=floor(k/4096),gx=k%4096-2048,u=filas.at(-1);if(u&&u[0]===gz&&u[1]+u[2].length===gx)u[2].push(c);else filas.push([gz,gx,[c]])}
if(!medir)writeFileSync(new URL('datos/suelo_30.json.gz',import.meta.url),gzipSync(JSON.stringify(filas),{level:9}))
console.log({orillas:orillas.length,suben,mayor:+mayor.toFixed(2),paginas:[...paginas.values()].filter(p=>p.cambio).map(p=>p.u+'_'+p.v)})
