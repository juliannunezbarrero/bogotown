// Jardín Botánico: recorrido a pie de la portería al Tropicario y las colecciones, puentes apoyados, árboles fuera
// de senderos, agua y edificios, reja cerrada salvo en la entrada y nada sobre la calzada.
//   node source/prueba_jardinBotanico.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
const {cargar}=await preparar(false),fallas=[]
const jardin=await cargar('jardinBotanico').catch(()=>null),plano=await cargar('jardinBotanicoPlano').catch(()=>null)
assert.ok(jardin&&plano,'Falta el módulo del Jardín Botánico')
const {altura,cargarPagina}=await cargar('relieve'),cercas=await cargar('cerramientos'),T=await import('../dist/three.module.min.js')
const {senderos,aguas,puentes,domos,edificios,casaDe,contorno,porteria,celdasJardin,pisoMuelle,propios}=plano
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const aSegmento=(x,z,[a,b],[c,e])=>{const u=c-a,v=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-u*t,z-b-v*t)}
const aLinea=(x,z,l)=>{let m=Infinity;for(let i=1;i<l.length;i++)m=Math.min(m,aSegmento(x,z,l[i-1],l[i]));return m}
const agua=[],solidos=[],cerca=[],arboles=[],vias=[],caras=[0,0,0],piezas=[]
let maxTurno=0
for(const id of celdasJardin){
 const [i,j]=id.split('_').map(Number)
 await cargarPagina(i*256,j*256-115)
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const k of [0,1])for(const p of d[k])p[3]=p[3].map(q=>q.map(v=>v/10))
 for(const z of d[2])z[1]=z[1].map(q=>q.map(v=>v/10))
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 jardin.arboladoOnce(id,d)
 const copia=structuredClone(d);jardin.arboladoOnce(id,d);assert.deepEqual(d,copia,'Idempotente '+id)
 for(const [t,r] of d[2])if(t===3)agua.push(r)
 for(const p of d[1]){solidos.push(p[3]);assert.ok(!propios.has(p[0]))}
 for(const v of d[0])vias.push([v[0]*.01,v[3]])
 arboles.push(...d[3])
 for(const m of [jardin,cercas])m.murosInstitucionales(id,(x,z,w,l,f=0)=>{
  assert.ok([x,z,w,l,f].every(Number.isFinite)&&w>0&&l>0)
  const u=Math.cos(f),v=Math.sin(f),q=(s,t)=>[x+u*s-v*t,z+v*s+u*t],r=[q(-w/2,-l/2),q(w/2,-l/2),q(w/2,l/2),q(-w/2,l/2)]
  solidos.push(r);if(m===cercas)cerca.push(r);else if(dentro(x,z,contorno))piezas.push(['obstáculo',r])
 })
 for(const n of [0,1,2]){
  let actual=0,previo=0
  const punto=p=>assert.ok(p.every(Number.isFinite)&&Math.abs(p[1])<24,id+' '+p)
  const lote={face(m,p){assert.ok(p.length===3||p.length===4);p.forEach(punto);actual++;if(n===2)piezas.push(['cara',p.map(q=>[q[0],q[2]])])},box(m,c,x,y,z,w,h,l){assert.ok(w>0&&h>0&&l>0);punto([x,y,z]);actual+=6;if(n===2)piezas.push(['caja',[[x,z]]])},
   rod(m,c,a,b){punto(a);punto(b);assert.ok(Math.hypot(...a.map((v,k)=>v-b[k]))>1e-4,'Barra nula '+a);actual+=6}}
  for(const _ of jardin.dibujar(lote,{id},n,d,altura,T,{estanque:true})){maxTurno=Math.max(maxTurno,actual-previo);previo=actual}
  caras[n]+=actual
 }
}
const enAgua=(x,z)=>agua.some(r=>dentro(x,z,r))
const cada=(l,f)=>{for(let i=1;i<l.length;i++)for(let k=0,n=Math.ceil(Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1])*2);k<=n;k++)f(...l[i-1].map((v,m)=>v+(l[i][m]-v)*k/n))}
const falla=(q,x,z)=>{const c=q+' '+Math.round(x/4)*4+','+Math.round(z/4)*4;if(!fallas.includes(c))fallas.push(c)}
// Seis invernaderos, de 7 a 20 m.
assert.equal(domos.length,6);assert.ok(Math.min(...domos.map(d=>d.h))>=7&&Math.max(...domos.map(d=>d.h))<=20)
for(const [,,l] of senderos)cada(l,(x,z)=>{if(enAgua(x,z)&&pisoMuelle(x,z,.33)==null)falla('sendero en agua',x,z);if(!dentro(x,z,contorno))falla('sendero fuera del lindero',x,z)})
// Troncos: ni en senda, ni en agua, ni en edificio, ni en calzada.
const palmas=arboles.filter(a=>a[3]===6&&a[4]===16&&dentro(a[0],a[1],contorno)).length
for(const [x,z] of arboles){
 if(!dentro(x,z,contorno))continue
 if(enAgua(x,z))falla('árbol en agua',x,z)
 for(const [w,,l] of senderos)if(aLinea(x,z,l)<w/2+.25)falla('árbol en sendero',x,z)
 for(const e of edificios)if(dentro(x,z,casaDe(e)))falla('árbol en '+e[0],x,z)
 for(const [w,l] of vias)if(aLinea(x,z,l)<w)falla('árbol en calzada',x,z)
}
assert.ok(palmas>=90,'Palmas de cera: '+palmas)
for(const [t,p] of piezas)for(const [x,z] of p)for(const [w,l] of vias)if(aLinea(x,z,l)<w-.05)falla(t+' en calzada',x,z)
// Puentes: tablero continuo, a ras en las puntas y sobre el agua en el medio.
for(const [n,,l] of puentes){
 let previo=null,mojado=0
 cada(l,(x,z)=>{const y=pisoMuelle(x,z,.33);if(y==null)return falla('puente sin piso '+n,x,z);if(previo!==null&&Math.abs(y-previo)>.16)falla('escalón en '+n,x,z);previo=y;if(enAgua(x,z))mojado++})
 for(const p of [l[0],l.at(-1)]){if(enAgua(...p))falla('puente sin orilla '+n,...p);if(pisoMuelle(...p)>.3)falla('puente alto en la punta '+n,...p)}
 assert.ok(mojado>3,n+' cruza agua')
}
// Recorrido a pie en malla de medio metro, con el radio del jugador.
const X0=-4570,Z0=3090,W=1360,H=920,libre=new Uint8Array(W*H).fill(1),radio=.34
const pintar=(r,mojado)=>{
 const xs=r.map(p=>p[0]),zs=r.map(p=>p[1])
 for(let i=Math.max(0,Math.floor((Math.min(...xs)-radio-X0)*2));i<=Math.min(W-1,Math.ceil((Math.max(...xs)+radio-X0)*2));i++)for(let j=Math.max(0,Math.floor((Math.min(...zs)-radio-Z0)*2));j<=Math.min(H-1,Math.ceil((Math.max(...zs)+radio-Z0)*2));j++){
  const x=X0+i/2,z=Z0+j/2
  if((dentro(x,z,r)||r.some((p,k)=>aSegmento(x,z,p,r[(k+1)%r.length])<radio))&&!(mojado&&pisoMuelle(x,z,.33)!=null))libre[j*W+i]=0
 }
}
for(const r of solidos)pintar(r);for(const r of agua)pintar(r,true)
for(const [x,z,h] of arboles){const g=Math.max(.085,Math.min(.26,h*.018));pintar([[x-g,z-g],[x+g,z-g],[x+g,z+g],[x-g,z+g]])}
const nodo=(x,z)=>Math.round((z-Z0)*2)*W+Math.round((x-X0)*2)
const alcanza=desde=>{const v=new Uint8Array(W*H),c=[nodo(...desde)];assert.ok(libre[c[0]],'Salida libre '+desde);v[c[0]]=1;while(c.length){const q=c.pop(),i=q%W;for(const [m,ok] of [[q-1,i],[q+1,i<W-1],[q-W,q>=W],[q+W,q<W*(H-1)]])if(ok&&!v[m]&&libre[m]){v[m]=1;c.push(m)}}return v}
const calle=[-3945,3150],llega=(v,[x,z])=>[-2,-1,0,1,2].some(a=>[-2,-1,0,1,2].some(b=>v[nodo(x+a/2,z+b/2)])),v=alcanza(calle)
for(const [n,p] of Object.entries({'plazoleta':[-3970,3180],'aula ambiental':[-4087,3237],'plantas ornamentales':[-4170,3216],'rosaleda':[-4199,3281],'cascada':[-4006,3319],'domo herbal':[-4406,3296],'huerta':[-4251,3401],'rotonda':[-4384,3392],'páramo':[-4101,3398],'subxerofítico':[-4498,3360],'maloka':[-4034.5,3412.5]}))if(!llega(v,p))fallas.push('no se llega a '+n)
for(const d of domos)if(!llega(v,d.senda?d.senda[1]:d.c))fallas.push('no se entra a '+d.nombre)
for(const [,,l] of senderos)cada(l,(x,z)=>{if(!llega(v,[x,z]))falla('sendero tapado',x,z)})
// Con la portería principal tapada nadie entra: la reja cierra.
pintar([[porteria[0]-5,porteria[1]-5],[porteria[0]+5,porteria[1]-5],[porteria[0]+5,porteria[1]+5],[porteria[0]-5,porteria[1]+5]])
if(llega(alcanza(calle),[-4006,3207]))fallas.push('la reja tiene un hueco')
assert.ok(cerca.length>100,'Tramos de reja '+cerca.length)
assert.ok(maxTurno<400,'Turno '+maxTurno)
console.log({caras,maxTurno,arboles:arboles.filter(a=>dentro(a[0],a[1],contorno)).length,palmasDeCera:palmas,reja:cerca.length})
assert.deepEqual(fallas,[])
process.exit(0)
