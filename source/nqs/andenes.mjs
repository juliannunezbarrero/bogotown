// Andenes, separadores, arbolado y riel de la Av. NQS (Carrera 30) entre la Calle 92 y la Calle 26.
//   node source/nqs/andenes.mjs [vías.json]   → escribe dist/nqsDatos.js
// La losa del motor mide 2,57 m desde el sardinel; lo que queda hasta la fachada se veía en concreto de
// fondo. Este guion mide ese sobrante con los datos de cada celda y guarda franjas de adoquín o pasto.
// Sólo lee las celdas. El eje del Ferrocarril de la Sabana sale de OSM y queda copiado en riel.json.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {bloqueoTM} from '../../dist/pisoTM.js'
import {estorbaAccesoTM} from '../../dist/accesosTM.js'
import {invasionTM} from '../../dist/carrilTM.js'
import {datosPasarelas as pasarelas} from '../../dist/pasarelasDatos.js'
import {tableros} from '../../dist/tableros.js'
const dist=new URL('../../dist/',import.meta.url),aqui=new URL('./',import.meta.url)
const Z0=690,Z1=6335,LOSA=2.57,MAX=14,PASO=4
const {hypot,min,max,floor,round,abs}=Math
// El borde del campus de la Universidad Nacional lo lleva dist/nacional.js: ahí sólo el andén.
const campus=(x,z)=>z>5215&&z<6000&&x<-300-(6000-z)*.36
// El Movistar Arena y El Campín ya traen su plaza (dist/campin.js).
const plazas=(x,z)=>hypot(x+1016.3,z-3998.7)<75||dseg(x,z,[-889.5,4292.8],[-851.5,4378.6])<79
function leer(i,j){
 for(const s of ['','norte/','urbana/']){
  const f=new URL(`ciudad/${s}${i}_${j}.bin`,dist)
  if(existsSync(f))return JSON.parse(gunzipSync(readFileSync(f)))
 }
}
const m=p=>p.map(r=>[r[0]/10,r[1]/10])
const celdas=new Map()
for(let j=2;j<=26;j++)for(let i=-8;i<=0;i++){const d=leer(i,j);if(d)celdas.set(i+'_'+j,d)}
// Índice de 32 m con todo lo que ocupa el suelo.
const L=32,ind=new Map()
function indexar(o,p,r=0){
 const xs=p.map(q=>q[0]),zs=p.map(q=>q[1])
 for(let i=floor((min(...xs)-r)/L);i<=floor((max(...xs)+r)/L);i++)for(let j=floor((min(...zs)-r)/L);j<=floor((max(...zs)+r)/L);j++){
  const k=i+','+j;ind.has(k)?ind.get(k).push(o):ind.set(k,[o])
 }
}
const nqs=[],bordes=[]
for(const [id,d] of celdas){
 for(const v of d[0]){
  const w=v[0]/100,r=m(v[3])
  if(abs(v[6]||0)>=1)continue
  for(let k=1;k<r.length;k++){
   const s={t:'via',nqs:v[2]==='Avenida Carrera 30',a:r[k-1],b:r[k],w}
   if(hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])<.05)continue
   indexar(s,[s.a,s.b],w+6);if(s.nqs)nqs.push(s)
  }
 }
 for(const [pid,,,p] of d[1]){const r=m(p);indexar({t:'predio',p:r,id:pid},r,3)}
 for(const [t,p] of d[2]){
  const r=m(p)
  if(t<=5)indexar({t:t===3?'agua':t<=2?'verde':'piso',p:r},r)
  else if(t===7||t>=9)for(let k=1;k<r.length;k++)indexar({t:t===7?'ciclo':'agua',a:r[k-1],b:r[k],w:t===7?1.2:t===9?1.6:3.8},[r[k-1],r[k]],5)
 }
 for(const a of d[3])indexar({t:'arbol',x:a[0]/10,z:a[1]/10},[[a[0]/10,a[1]/10]],8)
 for(const p of d[4])bordes.push(m(p))
}
const cerca=(x,z)=>ind.get(floor(x/L)+','+floor(z/L))??[]
const dentro=(x,z,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[d,e]=p[j];if(b>z!==e>z&&x<(d-a)*(z-b)/(e-b)+a)c=!c}return c}
const dseg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return hypot(x-a[0]-t*u,z-a[1]-t*v)}
// Qué frena la franja en un punto: la primera ocupación que no sea la propia losa.
function ocupa(x,z){
 for(const o of cerca(x,z)){
  if(o.t==='predio'||o.t==='verde'||o.t==='piso'){if(dentro(x,z,o.p))return o}
  else if(o.t==='agua'){if(o.p?dentro(x,z,o.p):dseg(x,z,o.a,o.b)<o.w)return o}
  else if(o.t==='via'&&dseg(x,z,o.a,o.b)<o.w+LOSA+.02)return o
 }
 if(bloqueoTM(x,z,.4)||invasionTM(x,z,.7))return {t:'tm'}
}
const enCiclo=(x,z)=>cerca(x,z).some(o=>o.t==='ciclo'&&dseg(x,z,o.a,o.b)<o.w)
const puentes=[]
{
 const ver=q=>{
  if(!Array.isArray(q))return
  if(q.length>1&&q.every(v=>Array.isArray(v)&&typeof v[0]==='number'&&typeof v[1]==='number')){for(let i=1;i<q.length;i++)puentes.push([q[i-1],q[i]])}
  else q.forEach(ver)
 }
 for(const p of pasarelas){const r=puentes.length;ver(p);if(r<puentes.length&&!puentes.slice(r).some(([a])=>a[1]>Z0-100&&a[1]<Z1+100&&a[0]<300&&a[0]>-2200))puentes.length=r}
}
// Tableros de los viaductos (80, 72, 68, 63, 53, 45): sin copas debajo ni pegadas al borde.
const losas=tableros.flatMap(v=>{
 const q=v.find(q=>Array.isArray(q)&&q[0]?.length===3)??[]
 return q.slice(1).map((b,i)=>[q[i],b,v[3]]).filter(([a])=>a[1]>Z0-50&&a[1]<Z1+50)
})
const bajoPuente=(x,z,r)=>puentes.some(([a,b])=>dseg(x,z,a,b)<r)||losas.some(([a,b,w])=>dseg(x,z,a,b)<w+r)
const deCelda=(x,z)=>round(x/256)+'_'+round((z+115)/256)
const salida={},de=k=>salida[k]??={f:[],a:[],m:[],r:[],v:[]}
let largo=0,area=0,areaVerde=0,nuevos=0
const E=v=>round(v*20)/20
const puestos=[],muebles=[]
// Costado occidental (normal hacia -x) entre la Calle 53 y el campus; x y z del vano de cada portería.
const porterias=[[-787,5003],[-737,5128]]
const enReja=([x,z],v)=>v>0&&z>4890&&z<5222&&!porterias.some(q=>hypot(q[0]-x,q[1]-z)<6)&&!cerca(x,z).some(o=>o.t==='via'&&!o.nqs&&dseg(x,z,o.a,o.b)<o.w+1.5)
const isla=q=>q==='tm'||q==='agua'||q==='via'
for(const r of bordes)for(let k=1;k<r.length;k++){
 const [x,z]=r[k-1],[X,Z]=r[k],l=hypot(X-x,Z-z),mx=(x+X)/2,mz=(z+Z)/2
 if(l<1.6||mz<Z0||mz>Z1)continue
 const u=(X-x)/l,v=(Z-z)/l
 // El sardinel debe pertenecer a la NQS y correr con ella.
 if(!cerca(mx,mz).some(s=>s.nqs&&abs(dseg(mx,mz,s.a,s.b)-s.w)<.7&&abs(((s.b[0]-s.a[0])*u+(s.b[1]-s.a[1])*v)/hypot(s.b[0]-s.a[0],s.b[1]-s.a[1]))>.95))continue
 const P=(s,d)=>[x+u*s-v*d,z+v*s+u*d]
 const rayo=s=>{
  for(let d=LOSA+.1;d<=26;d+=.25){const o=ocupa(...P(s,d));if(o)return {d,t:o.t,o}}
  return {d:26,t:'libre'}
 }
 const n=max(1,round(l/PASO)),R=[]
 for(let i=0;i<=n;i++)R.push(rayo(min(l-.3,max(.3,l*i/n))))
 for(let i=0;i<n;i++){
  const a=R[i],b=R[i+1]
  let tipo=0,A,B
  if(isla(a.t)||isla(b.t)){
   if(!isla(a.t)||!isla(b.t))continue
   if(a.t==='via'&&!a.o.nqs||b.t==='via'&&!b.o.nqs){
    // Frente a una calle de servicio o transversal es andén.
    A=min(a.d,LOSA+4);B=min(b.d,LOSA+4)
   }else{
    // Separador: pasto. Dos sardineles enfrentados se reparten el ancho.
    const corte=q=>q.t==='via'?LOSA+(q.d-LOSA)/2+.1:q.d-.4
    tipo=1;A=corte(a);B=corte(b)
   }
  }else{
   const tope=q=>q.t==='predio'?(q.d>MAX?LOSA+4.4:q.d+.3):min(q.d,LOSA+4.4)
   A=tope(a);B=tope(b)
  }
  if(abs(A-B)>1.6)A=B=min(A,B)
  if(max(A,B)-LOSA<.35)continue
  if(!tipo&&plazas(...P(l*(i+.5)/n,LOSA+2)))continue
  const s=l*i/n,e=l*(i+1)/n,md=(A+B)/2,med=(s+e)/2
  // La ciclorruta conserva su franja: el adoquín sigue al otro lado.
  let d0=LOSA-.08
  for(let d=LOSA;d<md;d+=.2)if([.1,.5,.9].some(q=>enCiclo(...P(s+(e-s)*q,d))))d0=d+.25
  if(min(A,B)-d0<.3)continue
  const c=deCelda(...P(med,md/2))
  franja(c,tipo,P(s,d0),P(e,d0),P(e,B),P(s,A))
  const ancho=md-d0,ar=(e-s)*ancho
  if(tipo)areaVerde+=ar;else{area+=ar;largo+=e-s}
  // Más allá del andén, en lotes sin construir, pasto en vez de concreto.
  const g=min(a.d,b.d,LOSA+13)-.3
  if(!tipo&&g>max(A,B)+1.5&&!campus(...P(med,md))){
   franja(c,1,P(s,A-.05),P(e,B-.05),P(e,g),P(s,g));areaVerde+=(e-s)*(g-md)
   if(g-md>4)candidato(P(med,md+2),6.5,false)
  }
  // Reja del Servicio Geológico y del IGAC sobre la NQS, con los pasos abiertos.
  if(!tipo&&md>LOSA+4&&enReja(P(med,md),v))de(c).v.push([...P(s,A+.12),...P(e,B+.12)].map(E))
  if(!tipo&&ancho>2.6)candidato(P(med,max(d0+.9,LOSA+.6)),11,true)
  if(tipo&&ancho>2.4&&a.t!=='agua'&&b.t!=='agua')candidato(P(med,(d0+md)/2),12,false)
  if(!tipo&&ancho>4)mueble(P(med,LOSA+1.1),u,v)
 }
}
// Los tramos seguidos comparten su par de vértices. Decímetros, el primero absoluto y el resto en diferencias.
function franja(c,tipo,a,b,B,A){
 const D=p=>p.map(v=>round(v*10)),f=de(c).f,u=f.findLast(q=>q.tipo===tipo),i=[...D(a),...D(A)]
 if(u&&u.fin.every((v,k)=>abs(v-i[k])<=1)){u.p.push(...[...D(b),...D(B)].map((v,k)=>v-u.fin[k]));u.fin=[...D(b),...D(B)];return}
 const fin=[...D(b),...D(B)]
 f.push({tipo,p:[...i,...fin.map((v,k)=>v-i[k])],fin})
}
function candidato([x,z],sep,duro){
 if(bajoPuente(x,z,4.6)||estorbaAccesoTM(x,z,3)||bloqueoTM(x,z,3)||invasionTM(x,z,2.4)||enCiclo(x,z))return
 for(const o of cerca(x,z)){
  if(o.t==='arbol'&&hypot(o.x-x,o.z-z)<min(sep,7.5))return
  if(o.t==='via'&&dseg(x,z,o.a,o.b)<o.w+(o.nqs?2.4:5.5))return
  if(o.t==='predio'&&(dentro(x,z,o.p)||o.p.some((q,i)=>dseg(x,z,q,o.p[(i+1)%o.p.length])<2.2)))return
 }
 if(puestos.some(q=>hypot(q[0]-x,q[1]-z)<sep))return
 puestos.push([x,z]);nuevos++
 const h=(round(x*7+z*3)%7+7)%7
 de(deCelda(x,z)).a.push([round(x*10)/10,round(z*10)/10,[7,8.5,6.5,9.5,7.5,10,8][h],[1,0,2,1,3,0,2][h],duro?1:0])
}
function mueble([x,z],u,v){
 if(bajoPuente(x,z,5)||estorbaAccesoTM(x,z,3)||puestos.some(q=>hypot(q[0]-x,q[1]-z)<2.4)||muebles.some(q=>hypot(q[0]-x,q[1]-z)<34))return
 for(const o of cerca(x,z)){
  if(o.t==='arbol'&&hypot(o.x-x,o.z-z)<2.4)return
  if(o.t==='via'&&dseg(x,z,o.a,o.b)<o.w+(o.nqs?2.6:7))return
  if(o.t==='ciclo'&&dseg(x,z,o.a,o.b)<2.2)return
 }
 de(deCelda(x,z)).m.push([muebles.length%3,round(x*10)/10,round(z*10)/10,round(Math.atan2(v,u)*1000)/1000]);muebles.push([x,z])
}
// Riel del Ferrocarril de la Sabana por el separador central.
const copia=new URL('riel.json',aqui)
if(process.argv[2]){
 const o=JSON.parse(readFileSync(process.argv[2])),r=[]
 for(const [,t,p] of o.vias)if(t.railway==='rail'&&/Ferrocarril/i.test(t.name||'')&&!t.tunnel)r.push(p.filter(q=>q[1]>Z0-150&&q[1]<Z1+50&&q[0]>-2100&&q[0]<200))
 writeFileSync(copia,JSON.stringify(r.filter(p=>p.length>1))+'\n')
}
let km=0
for(const p of JSON.parse(readFileSync(copia)))for(let k=1;k<p.length;k++){
 const a=p[k-1],b=p[k],l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,round(l/6))
 for(let i=0;i<n;i++){
  const q=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],A=q(i/n),B=q((i+1)/n),C=q((i+.5)/n)
  if(C[1]<Z0||C[1]>Z1||!nqs.some(s=>dseg(...C,s.a,s.b)<32))continue
  // Sólo donde ya hay pasto del separador; en los cruces lo tapa el asfalto.
  if(![A,C,B].every(([x,z])=>{
   const o=cerca(x,z).filter(o=>o.p&&dentro(x,z,o.p))
   return o.length&&o.every(o=>o.t==='verde')&&!cerca(x,z).some(o=>o.t==='via'&&dseg(x,z,o.a,o.b)<o.w+1.2)&&!bloqueoTM(x,z,1.2)&&!invasionTM(x,z,1.2)
  }))continue
  de(deCelda(...C)).r.push([...A,...B].map(E));km+=l/n
 }
}
// Los troncos nuevos no caen sobre el riel. Al norte de z 2785 ya lo dibuja dist/crucesEspeciales.js.
const rieles=Object.values(salida).flatMap(c=>c.r)
for(const c of Object.values(salida))c.a=c.a.filter(([x,z])=>!rieles.some(r=>dseg(x,z,[r[0],r[1]],[r[2],r[3]])<2.2))
for(const c of Object.values(salida))c.f=c.f.map(q=>[q.tipo,...q.p])
km=0
for(const c of Object.values(salida)){c.r=c.r.filter(r=>r[1]>2785);for(const r of c.r)km+=hypot(r[2]-r[0],r[3]-r[1])}
const orden=Object.keys(salida).sort()
const texto=['// Generado por source/nqs/andenes.mjs. No editar. Eje del riel: © colaboradores de OpenStreetMap (ODbL).',
 '// f: franjas en dm [0 adoquín o 1 pasto, x,z del borde interior, x,z del exterior, luego diferencias]. a: árboles [x,z,alto,tipo,alcorque].',
 '// m: mobiliario [0 banca, 1 caneca, 2 bicicletero; x,z,rumbo]. r: riel y v: reja [x,z,X,Z].',
 'export const nqs={',...orden.map(k=>JSON.stringify(k)+':'+JSON.stringify(salida[k])+','),'}',''].join('\n')
writeFileSync(new URL('nqsDatos.js',dist),texto)
console.log(orden.join(' '))
console.log(round(largo),'m de andén',round(area),'m² de adoquín',round(areaVerde),'m² de pasto',nuevos,'árboles',muebles.length,'muebles',round(km),'m de riel',round(texto.length/1024),'KB')
