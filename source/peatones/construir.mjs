// node source/peatones/construir.mjs   (cerca de un minuto; escribe dist/paseosPeatonalesDatos.js)
// Da paseos a las zonas que auditar.mjs encuentra sin gente, en los sitios más concurridos (LUGARES). Prueba tramos rectos
// de 14 a 31 m a lo largo de cada zona y sólo deja los que la ruta real de vida.js recorre enteros sobre un piso peatonal:
// ni calzada, ni carril de TransMilenio, ni agua, ni edificio, ni pasto. La altura del piso sale de la malla dibujada.
import {writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {espacio,vida,invasionTM,celdas,soltarCelda} from './comun.mjs'
import {auditar,aSeg,puntos} from './auditar.mjs'
import {pisos} from './piso.mjs'
const {hypot,min,max,ceil,round,abs,atan2,cos,sin}=Math
// Centro; Chapinero y norte hasta Usaquén; Salitre, Nacional y CAN.
export const LUGARES=[[900,7000,2800,9300],[-1100,-2700,1700,6999],[-7500,2500,-1101,6500]]
// Por estos se anda aunque la zona no lo diga: adoquín, losa, concreto. Pasto, asfalto, tierra y agua no.
export const PISABLE=new Set(['paving','pavers','piedraCentro','adoquinSeptima','losaSeptima','ladrilloVirrey','adoquinUsaquen','ladrilloFoto','cement','losa'])
const PASO=.5
// Un tramo tal como lo recorre la gente, o null. r: [[x,z],[X,Z]].
export function revisar(r,piso,rutasFijas=[]){
 const [[x,z],[X,Z]]=r,L=hypot(X-x,Z-z);if(L<14||L>31)return null
 const datos={4:[],paseos:[r]},rutas=tramo(r)
 if(!rutas.length||rutas[0].len<min(11,L-3.4))return null
 const perfiles=[]
 for(const q of rutas){
  const u=(q.u-q.x)/q.len,v=(q.v-q.z)/q.len,desde=hypot(q.x-x,q.z-z),alturas=[]
  for(let s=0;s<=q.len+.01;s+=PASO){
   const a=q.x+u*s,b=q.z+v*s
   if(!espacio.fueraCalzada(a,b,.25)||invasionTM(a,b,.38)||espacio.bloqueo(a,b,.36,null,false))return null
   // El cuerpo entero sobre piso peatonal.
   for(const o of [-.25,.25]){const f=piso(a-v*o,b+u*o);if(!f||!PISABLE.has(f[1])||f[0]<-.02||f[0]>.42)return null}
   alturas.push(piso(a,b)?.[0]??null)
  }
  if(alturas.includes(null))return null
  perfiles.push({desde,alturas})
 }
 // Escalones a lo largo: cada cambio de más de 2,5 cm.
 const {desde,alturas}=perfiles[0],p=[alturas[0]]
 let h=alturas[0]
 for(let i=1;i<alturas.length;i++)if(abs(alturas[i]-h)>.025){h=alturas[i];p.push(rutaS(r,rutas[0])+(i-.5)*PASO,h)}
 if(p.length>7)return null
 // La pareja va al lado: el mismo piso o no sirve.
 if(perfiles[1])for(let i=0;i<min(alturas.length,perfiles[1].alturas.length);i++)if(abs(perfiles[1].alturas[i]-alturas[i])>.05)return null
 // No repetir una ruta que ya pasa por ahí.
 const q=rutas[0],m=[(q.x+q.u)/2,(q.z+q.v)/2]
 if(rutasFijas.some(f=>aSeg(...m,f)<1.6))return null
 return {r,rutas,pisos:p}
}
// Distancia sobre la línea del tramo: la que usa pisoDe en vida.js.
const rutaS=([[x,z],[X,Z]],q)=>((q.x-x)*(X-x)+(q.z-z)*(Z-z))/hypot(X-x,Z-z)
function tramo(r){
 const [[x,z],[X,Z]]=r
 vida.aceras([],{x:1e6,z:1e6})
 return vida.aceras([{4:[],paseos:[r]}],{x:(x+X)/2,z:(z+Z)/2}).filter(q=>q.len&&hypot(q.x-x,q.z-z)<40&&!q.pasajera&&q.suelo===.289)
}
// Punto a s metros de una cadena y su rumbo.
function recorrer(cadena){
 const t=[0];for(let i=1;i<cadena.length;i++)t.push(t[i-1]+hypot(cadena[i][0]-cadena[i-1][0],cadena[i][1]-cadena[i-1][1]))
 return {l:t.at(-1),p(s,o){let i=1;while(i<t.length-1&&t[i]<s)i++;const [a,b]=cadena[i-1],[c,d]=cadena[i],l=t[i]-t[i-1]||1,k=(s-t[i-1])/l,u=(c-a)/l,v=(d-b)/l;return [a+(c-a)*k-v*o,b+(d-b)*k+u*o]}}
}
const LARGOS=[30.5,27,24,21,18,15.5,14.1],dm=p=>p.map(v=>round(v*10)/10)
// Corre a lo largo de la cadena y va dejando el tramo más largo que quepa, por los corrimientos dados, en su orden.
function sembrar(cadena,corridos,sentido,piso,fijas,salida){
 const {l,p}=recorrer(cadena)
 for(let s=0;s<l-14;){
  let hecho=null
  for(const L of LARGOS){
   if(s+L>l)continue
   for(const o of corridos){
    const a=dm(p(s,o)),b=dm(p(s+L,o)),q=revisar(sentido>0?[a,b]:[b,a],piso,fijas)
    if(q){hecho=[L,q];break}
   }
   if(hecho)break
  }
  if(!hecho){s+=2;continue}
  salida.push(hecho[1]);fijas.push(...hecho[1].rutas);s+=hecho[0]
 }
}
// Líneas a lo largo de una plaza, cada 7 m, recortadas a su contorno.
function franjas(r){
 let mejor=[0,0];r.forEach((p,i)=>{const q=r[(i+1)%r.length],l=hypot(q[0]-p[0],q[1]-p[1]);if(l>mejor[0])mejor=[l,atan2(q[1]-p[1],q[0]-p[0])]})
 const c=cos(mejor[1]),s=sin(mejor[1]),R=r.map(([x,z])=>[x*c+z*s,z*c-x*s]),zs=R.map(p=>p[1]),l=[]
 for(let z=min(...zs)+3;z<max(...zs)-1;z+=7){
  const k=[];R.forEach((p,i)=>{const q=R[(i+1)%R.length];if((p[1]>z)!==(q[1]>z))k.push(p[0]+(q[0]-p[0])*(z-p[1])/(q[1]-p[1]))});k.sort((a,b)=>a-b)
  for(let i=0;i+1<k.length;i+=2)if(k[i+1]-k[i]>=14.2)l.push([k[i],k[i+1]].map(x=>[x*c-z*s,x*s+z*c]))
 }
 return l.slice(0,8)
}
async function construir(){
 const celda=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
 const datos={},resumen=[],P=await pisos(),alturaDe=new Map()
 const leer=async id=>{if(!alturaDe.has(id)){alturaDe.set(id,await P.leer(id));if(alturaDe.size>14)alturaDe.delete(alturaDe.keys().next().value)}return alturaDe.get(id)}
 // Un tramo cerca del borde pisa la celda vecina.
 const visitar=async(id,zonas,rutas)=>{
  const [i,j]=id.split('_').map(Number),mallas=new Map()
  for(const q of zonas)for(const [x,z] of puntos(q.tipo,q.r))for(const [u,v] of [[14,14],[-14,14],[14,-14],[-14,-14]]){const c=celda(x+u,z+v);if(!mallas.has(c)&&celdas.get(c))mallas.set(c,await leer(c))}
  const piso=(x,z)=>mallas.get(celda(x,z))?.(x,z)??null,fijas=rutas.filter(q=>q.len)
  const centro=j>=27&&i>=4
  for(const [n,q] of zonas.entries()){
   const s=[]
   if(q.nombre==='Eje Ambiental')continue
   if(q.tipo===8){sembrar(q.r,[0,.5,-.5],1,piso,fijas,s);if(centro)sembrar(q.r,[0,.5,-.5],-1,piso,fijas,s)}
   else franjas(q.r).forEach((f,k)=>sembrar(f,[0,1.5,-1.5],k%2?1:-1,piso,fijas,s))
   for(const e of s)guardar(id,e)
   resumen.push([id,q.tipo,q.x,q.z,s.length])
  }
 }
 const guardar=(id,e)=>(datos[id]??=[]).push([...e.r.flat().map(v=>round(v*10)),round(e.pisos[0]*100),...e.pisos.slice(1).map((v,k)=>k%2?round(v*100):round(v*10))])
 const sinPropios=d=>d.paseos?.some(r=>r.pisos)?Object.assign([...d],{paseos:d.paseos.filter(r=>!r.pisos)}):d
 // El Eje Ambiental entero, por los dos lados del carril, antes que lo demás.
 const {carrilEje}=await import('../../dist/avenidaJimenezDatos.js')
 await auditar([1380,8000,2420,8700],{preparar:sinPropios,visitar:async()=>{}})
 {
  const {cargarCelda}=await import('./comun.mjs'),mallas=new Map(),fijas=[]
  for(let i=5;i<=10;i++)for(let j=31;j<=35;j++)if(await cargarCelda(i,j)&&i>=5&&i<=9&&j>=32&&j<=34)mallas.set(i+'_'+j,await leer(i+'_'+j))
  const piso=(x,z)=>mallas.get(celda(x,z))?.(x,z)??null
  for(const [lado,corridos] of [[1,[8,7,9,10,11,12]],[-1,[-7,-8,-9,-10,-11]]]){
   const s=[];sembrar(carrilEje,corridos,lado,piso,fijas,s)
   for(const e of s)guardar(celda((e.r[0][0]+e.r[1][0])/2,(e.r[0][1]+e.r[1][1])/2),e)
   console.log('Eje Ambiental lado',lado,s.length,'tramos',round(s.reduce((t,e)=>t+e.rutas[0].len,0)),'m')
  }
  ejes=fijas
  for(const id of [...celdas.keys()])soltarCelda(id)
 }
 for(const lugar of LUGARES)await auditar(lugar,{preparar:sinPropios,visitar:(id,z,r)=>visitar(id,z,r.concat(ejes))})
 await P.limpiar()
 const orden=Object.keys(datos).sort()
 await writeFile(new URL('../../dist/paseosPeatonalesDatos.js',import.meta.url),'// Generado por source/peatones/construir.mjs. No editar a mano.\nexport const paseosPeatonales={\n'+orden.map(k=>JSON.stringify(k)+':'+JSON.stringify(datos[k])).join(',\n')+'\n}\n')
 console.log('zonas con paseos',resumen.filter(r=>r[4]).length,'de',resumen.length,'tramos',orden.reduce((s,k)=>s+datos[k].length,0))
}
let ejes=[]
if(import.meta.url===pathToFileURL(process.argv[1]).href)await construir()
