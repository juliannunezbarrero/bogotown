// Compara cada estación real con lo que levanta el juego y le pone nota.
//   node source/transmilenio/diagnostico.mjs referencia.json salida.json [--dist dist] [--prueba prueba.json]
// Con --prueba (salida de prueba_estacionesTM.mjs --json) mide el sistema nuevo;
// sin ella, el modelo anterior a V8.1 (plataformas sólidas de estacionesTM.js).
// referencia.json sale de los scripts de referencia (planta oficial, GTFS y OSM).
import {readFile,writeFile} from 'node:fs/promises'
import * as T from '../../dist/three.module.min.js'
import {altura,cargarPagina,cargarRelieve} from '../../dist/relieve.js'
import {rutas} from '../../dist/redTM.js'
import {serviciosDistritales,calzadasDistritales,tablerosDistritales} from '../../dist/operacionTM.js'
import {estacionesDistritales,enlacesTM} from '../../dist/estacionesTM.js'
import {datosPasarelas} from '../../dist/pasarelasDatos.js'
const [entrada,salida]=process.argv.slice(2)
const i0=process.argv.indexOf('--prueba'),prueba=i0>0?JSON.parse(await readFile(process.argv[i0+1],'utf8')):null
const nuevo=prueba?{...await import('../../dist/pisoTM.js'),...await import('../../dist/recorridosTM.js')}:null
const dist=new URL('../../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
await cargarRelieve()
const {hypot,sin,cos,atan2,abs,min,max,ceil}=Math
const {estaciones,vias}=JSON.parse(await readFile(entrada,'utf8'))

// Rectángulos [x,z,rumbo,largo,ancho] de cada plataforma del juego.
const juego=[]
for(const [id,nombre,x,z,a,,,,,,anexos] of estacionesDistritales){
 const caja=([u,v,g,l,w])=>[x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a),a+g,l,w]
 juego.push({id:{5009:5008,5010:5009,5011:5010}[Number(id)]??Number(id),nombre,x,z,vagones:anexos.map(caja),enlaces:(enlacesTM[id]??[]).map(caja)})
}
const vistas=[]
for(const r of rutas)for(const p of r.paradas){
 let d=0,i=1
 for(;i<r.puntos.length;i++){const l=hypot(r.puntos[i][0]-r.puntos[i-1][0],r.puntos[i][1]-r.puntos[i-1][1]);if(d+l>=p.d)break;d+=l}
 const A=r.puntos[i-1],B=r.puntos[i],a=atan2(B[0]-A[0],A[1]-B[1]),x=p.x-3.17*cos(a),z=p.z-3.17*sin(a)
 if(vistas.some(e=>e.nombre===p.nombre&&hypot(e.x-x,e.z-z)<3.5))continue
 vistas.push({id:0,nombre:p.nombre,x,z,vagones:[[x,z,a,28,3.5]],enlaces:[]})
}
juego.push(...vistas)
if(nuevo){
 juego.length=0
 for(const e of nuevo.estacionesTM){
  const ps=e.piezas.filter(p=>p.tipo===0||p.tipo===5)
  juego.push({id:e.id,nombre:e.nombre,x:e.x,z:e.z,cerrada:!e.abierta,piezas:e.piezas,enlaces:[],vagones:ps.map(p=>{
   let m=[0];for(let i=0;i<p.puntos.length;i++){const [a,b]=p.puntos[i],[c,d]=p.puntos[(i+1)%p.puntos.length],l=hypot(c-a,d-b);if(l>m[0])m=[l,atan2(c-a,b-d)]}
   const x=p.puntos.reduce((s,q)=>s+q[0],0)/p.puntos.length,z=p.puntos.reduce((s,q)=>s+q[1],0)/p.puntos.length
   let A=0;for(let i=0;i<p.puntos.length;i++){const [a,b]=p.puntos[i],[c,d]=p.puntos[(i+1)%p.puntos.length];A+=a*d-c*b}
   return [x,z,m[1],m[0],abs(A)/2/m[0]]})})
 }
}
const paradas=nuevo?nuevo.recorridosTM.flatMap(r=>r.paradas.map(p=>[p.x,p.z])):[...rutas,...serviciosDistritales].flatMap(r=>r.paradas.map(p=>[p.x,p.z]))
const celda=30,ejes=new Map()
function eje(ps){for(let i=1;i<ps.length;i++){const s=[...ps[i-1],...ps[i]];const n=ceil(hypot(s[2]-s[0],s[3]-s[1])/celda)+1
 const vistos=new Set();for(let k=0;k<=n;k++)for(const u of [-1,0,1])for(const v of [-1,0,1]){const c=Math.floor((s[0]+(s[2]-s[0])*k/n)/celda)+u+','+(Math.floor((s[1]+(s[3]-s[1])*k/n)/celda)+v)
  if(vistos.has(c))continue;vistos.add(c);if(!ejes.has(c))ejes.set(c,[]);ejes.get(c).push(s)}}}
for(const r of nuevo?nuevo.recorridosTM:[...rutas,...serviciosDistritales])eje(r.puntos)
for(const [p] of calzadasDistritales)eje(p)
for(const p of tablerosDistritales)eje(p)
const aEje=(x,z)=>{let m=30;for(const [a,b,c,d] of ejes.get(Math.floor(x/celda)+','+Math.floor(z/celda))??[]){
 const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-t*u,z-b-t*v))}return m}
function dentro(ps,x,z){let s=false;for(let i=0,j=ps.length-1;i<ps.length;j=i++){const [a,b]=ps[i],[c,d]=ps[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
const enCaja=([x,z,a,l,w],u,v,m=0)=>abs((u-x)*cos(a)+(v-z)*sin(a))<=w/2+m&&abs((v-z)*cos(a)-(u-x)*sin(a))<=l/2+m
function muestras(ps,paso=1){const xs=ps.map(p=>p[0]),zs=ps.map(p=>p[1]),r=[]
 for(let x=min(...xs)+paso/2;x<max(...xs);x+=paso)for(let z=min(...zs)+paso/2;z<max(...zs);z+=paso)if(dentro(ps,x,z))r.push([x,z]);return r}
const pasos=datosPasarelas.flatMap(([n,ras,,piezas])=>ras?[]:piezas.map(([,w,ps])=>({n,w,ps})))
const cent=l=>[l.reduce((s,p)=>s+p[0],0)/l.length,l.reduce((s,p)=>s+p[1],0)/l.length]
const mediana=l=>l.length?[...l].sort((a,b)=>a-b)[l.length>>1]:null
const filas=[]
for(const e of estaciones){
 if(e.estado==='obra')continue
 const f={id:e.id,nombre:e.nombre,troncal:e.troncal,estado:e.estado,dentro:e.dentro,viajes:e.viajes,acceso:e.acceso}
 filas.push(f)
 if(!e.dentro){f.nota=null;continue}
 const anden=(e.piezas??[]).filter(([t])=>t==='Vagon'||t==='Plataforma').map(p=>p[1])
 let real=anden.flatMap(p=>muestras(p))
 f.referencia=real.length?'planta oficial':'paradas OSM'
 if(!real.length)real=e.paradas.map(p=>[p[0],p[1]])
 if(!real.length)real=[e.xz]
 const c=cent(real);f.x=+c[0].toFixed(1);f.z=+c[1].toFixed(1)
 const g=juego.filter(q=>q.id===e.id||(!q.id&&hypot(q.x-c[0],q.z-c[1])<150&&hypot(q.x-c[0],q.z-c[1])<=min(...estaciones.filter(o=>o.estado!=='obra').map(o=>hypot(q.x-o.xz[0],q.z-o.xz[1])))+90))
 f.existe=g.length>0
 const cajas=g.flatMap(q=>q.vagones),todas=g.flatMap(q=>[...q.vagones,...q.enlaces])
 f.vagonesReal=anden.length||null;f.vagonesJuego=cajas.length
 f.m2Real=anden.length?real.length:null;f.m2Juego=Math.round(cajas.reduce((s,q)=>s+q[3]*q[4],0))
 const dj=cent(cajas.length?cajas.map(q=>[q[0],q[1]]):[[1e9,1e9]]);f.desfase=cajas.length?+hypot(dj[0]-c[0],dj[1]-c[1]).toFixed(1):null
 f.cubre=anden.length?+(real.filter(([x,z])=>nuevo?g.some(q=>q.piezas.some(p=>dentro(p.puntos,x,z))):todas.some(q=>enCaja(q,x,z))).length/real.length).toFixed(2):null
 // Carriles reales a menos de 90 m: distancia al eje de rodadura del juego.
 const d=[]
 for(const [clase,,,,ps] of vias)for(let i=1;i<ps.length;i++){const l=hypot(ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1])
  for(let k=0;k<l;k+=4){const x=ps[i-1][0]+(ps[i][0]-ps[i-1][0])*k/l,z=ps[i-1][1]+(ps[i][1]-ps[i-1][1])*k/l;if(hypot(x-c[0],z-c[1])<110)d.push(aEje(x,z))}}
 f.carril=d.length?+(d.filter(v=>v<.8).length/d.length).toFixed(2):null
 f.carrilP90=d.length?+[...d].sort((a,b)=>a-b)[Math.floor(d.length*.9)].toFixed(1):null
 const lejos=e.paradas.map(([x,z])=>min(...paradas.map(p=>hypot(p[0]-x,p[1]-z))))
 f.paradasReales=lejos.length;f.paradasBien=lejos.filter(v=>v<4).length;f.paradaLejos=lejos.length?+mediana(lejos).toFixed(0):null
 // Asiento: la isla real completa sobre el MDT.
 await Promise.all([-1,1].flatMap(i=>[-1,1].map(j=>cargarPagina(c[0]+i*150,c[1]+j*150))))
 let escalon=0,cruce=0
 for(const [x,z,a,l,w] of cajas){cruce=max(cruce,abs(altura(x+cos(a)*w/2,z+sin(a)*w/2)-altura(x-cos(a)*w/2,z-sin(a)*w/2)))
  let peor=0;const y0=altura(x-sin(a)*l/2,z+cos(a)*l/2),y1=altura(x+sin(a)*l/2,z-cos(a)*l/2)
  for(let k=0;k<=8;k++){const t=k/8;peor=max(peor,abs(altura(x+sin(a)*l*(t-.5),z-cos(a)*l*(t-.5))-y0-(y1-y0)*t))}escalon=max(escalon,peor)}
 f.ladeo=+cruce.toFixed(2);f.ondula=+escalon.toFixed(2)
 const ys=real.map(([x,z])=>altura(x,z));f.desnivelReal=+(max(...ys)-min(...ys)).toFixed(1)
 // Acceso: el puente del juego llega a la plataforma y se puede pisar.
 let cerca=Infinity,quien=null
 for(const p of pasos)for(const [x,z] of p.ps){const q=min(...todas.map(([a,b,r,l,w])=>max(0,hypot(x-a,z-b)-l/2)),Infinity);if(q<cerca){cerca=q;quien=p.n}}
 const real2=e.acceso==='puente'?min(...pasos.flatMap(p=>p.ps.map(([x,z])=>{let m=Infinity;for(const q of e.idu)for(const [a,b] of q)m=min(m,hypot(x-a,z-b));for(const q of e.puentes)for(const [a,b] of q[3])m=min(m,hypot(x-a,z-b));return m})),Infinity):null
 f.puenteEnJuego=e.acceso==='puente'?real2<6:null
 f.puenteAPlataforma=e.acceso==='puente'&&cerca<200?+cerca.toFixed(0):null
 f.caminable=false // plataformaCercana y el bloque de 28 m son sólidos: no se entra a ninguna
 f.personas=0
 if(nuevo){
  const r=prueba.resumen.find(q=>q.id===e.id),mal=new Set(prueba.fallas.filter(q=>q.id===e.id).map(q=>q.tipo))
  f.caminable=!!r&&!['camino','calle','boca','puente'].some(t=>mal.has(t));f.personas=r?.personas??0;f.grupos=r?.grupos
  f.cerradaBien=e.estado==='cerrada'&&g.some(q=>q.cerrada)
  // Interior y acabado se califican mirando las capturas, no con esta cuenta.
  f.puntos={planta:+(f.existe?2.5*(f.cubre??.9):0).toFixed(2),carril:+(1.5*(f.carril??0)).toFixed(2),
   buses:+(f.cerradaBien?1:mal.has('buses')?0:mal.has('puertas')?.5:min(1,(r?.paradas??0)/4)).toFixed(2),
   asiento:mal.has('asiento')?.4:1,acceso:f.cerradaBien?1.6:f.caminable?1.8:r&&parseInt(r.grupos)>0?1:0,
   personas:f.cerradaBien?.8:min(.9,f.personas/12),interior:.7}
 }else f.puntos={
  planta:+(!f.existe?0:2.5*(f.cubre??max(0,1-(f.desfase??99)/40)*.6)).toFixed(2),
  carril:+(1.5*(f.carril??0)).toFixed(2),
  buses:+(e.estado==='opera'?(f.paradasReales?f.paradasBien/f.paradasReales:0):0).toFixed(2),
  asiento:+(f.existe?max(0,1-max(f.ladeo/1.2,f.ondula/.8)):0).toFixed(2),
  acceso:f.puenteEnJuego?.6:e.acceso==='a nivel'&&f.existe?.4:0,
  personas:0,interior:f.existe?.35:0}
 f.nota=+Object.values(f.puntos).reduce((a,b)=>a+b,0).toFixed(1)
}
// Trazado por kilómetro de toda la red real.
const km=[0,0,0,0,0,0],lejosVia=[]
const {enMapa}=await import('../../dist/cobertura.js')
for(const [clase,,nombre,,ps] of vias)for(let i=1;i<ps.length;i++){const l=hypot(ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1])
 for(let k=0;k<l;k+=3){const p=min(3,l-k)/1000,x=ps[i-1][0]+(ps[i][0]-ps[i-1][0])*k/l,z=ps[i-1][1]+(ps[i][1]-ps[i-1][1])*k/l
  if(!enMapa(x,z))continue
  const bien=aEje(x,z)<.8;km[clase*2]+=p;if(bien)km[clase*2+1]+=p;else lejosVia.push([clase,Math.round(x),Math.round(z),nombre])}}
const nombres=['superficie','puente','túnel'],red=Object.fromEntries(nombres.map((n,i)=>[n,{km:+km[i*2].toFixed(1),bien:+km[i*2+1].toFixed(1)}]))
await writeFile(salida,JSON.stringify({red,filas,lejosVia}))
const o=filas.filter(f=>f.dentro)
const med=k=>mediana(o.map(f=>f[k]).filter(v=>v!=null))
console.log(red);console.log('estaciones',o.length,'existen',o.filter(f=>f.existe).length,'nota media',(o.reduce((s,f)=>s+f.nota,0)/o.length).toFixed(1),'mediana cubre',med('cubre'),'desfase',med('desfase'),'carril',med('carril'))
