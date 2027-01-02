// Línea 1 en operación: estaciones por pisos, casetas, patio, marcha con bloqueo móvil, mando manual y dibujo.
import assert from 'node:assert/strict'
import {readFile,access} from 'node:fs/promises'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {activarMetro,metroActivo,prepararOperacion,celdasMetro,dibujarMetro,obstaculosMetro} from '../dist/metro.js'
import * as L from '../dist/metroLinea.js'
import {estilos} from '../dist/cerramientosDatos.js'
import {pistaEstacion} from '../dist/sonidosMetro.js'

const local=new URL('../dist/',import.meta.url)
globalThis.fetch=async nombre=>new Response(await readFile(new URL(nombre,local)))
await cargarRelieve()
await Promise.all(celdasMetro().map(id=>{const [i,j]=id.split('_').map(Number);return cargarPagina(i*256,j*256-115)}))

L.preparar()
// Nombres de operación y tipologías: cuatro estaciones con mezzanine bajo el viaducto.
assert.deepEqual(L.estaciones.map(e=>e.nombre),['Gibraltar','Portal Américas','Ciudad Kennedy','Timiza','Hospital de Kennedy','Avenida Boyacá',
 'Avenida 68','Puente Aranda','SENA','Santa Isabel','Hospital','Avenida Jiménez','Central','Calle 45','Calle 63','Calle 72'])
assert.deepEqual(L.estaciones.filter(e=>e.tipo==='mezzanine').map(e=>e.i),[0,1,5,7])
assert.equal(L.estaciones[6].tipo,'especial')
assert.equal(L.casetas.length,17)
assert.ok(L.casetas.some(c=>c.patio))

const pisoEn=(x,z,y,tope=.12)=>{let r=null;L.losasEn(x,z,h=>{if(Math.abs(h-y)<tope&&(r===null||Math.abs(h-y)<Math.abs(r-y)))r=h});return r}
for(const e of L.estaciones){
 L.asegurar(e)
 assert.ok(e.accesos.length>=1,e.nombre)
 for(const a of e.accesos){
  // Cada parada del ascensor tiene piso, y el vestíbulo queda entre la calle y el andén.
  assert.ok(a.y1<a.yV&&a.yV<e.anden0,e.nombre)
  // La pasarela del edificio lateral llega a nivel al andén de su lado, y las escaleras unen los pisos sin saltos.
  if(!a.mezz){
   const q=e.puentes.find(q=>q.acceso===a),[x,z]=e.M.xz(a.sb,a.m*(e.ancho-.8))
   assert.ok(q&&Math.abs(q.y0-e.yA(a.sb))<.01,e.nombre+': pasarela fuera de nivel')
   assert.notEqual(pisoEn(x,z,q.y0,.05),null,e.nombre+': la pasarela no toca el andén')
  }
  assert.ok(a.tramos.length>=(a.mezz?3:2),e.nombre)
  for(const t of a.tramos)for(const y of [t.y0,t.y1]){const s=Math.abs(L.cotaLosa({...t,eje:'s',l0:t.l-(t.w??.8),l1:t.l+(t.w??.8),s0:Math.min(t.s0,t.s1),s1:Math.max(t.s0,t.s1),y0:t.s0<t.s1?t.y0:t.y1,y1:t.s0<t.s1?t.y1:t.y0},y===t.y0?t.s0:t.s1,t.l)-y);assert.ok(s<.01,e.nombre+': tramo de escalera mal armado')}
  for(const p of a.paradas){const [x,z]=e.M.xz(p.s,p.l);assert.notEqual(pisoEn(x,z,p.y),null,`${e.nombre} · ${p.nombre}`)}
  // Las salas de la ficha no tapan la entrada de ninguna puerta ni las paradas del ascensor.
  for(const p of a.puertas)for(let d=.6;d<=3.5;d+=.5){
   const [x,z]=p.eje==='l'?e.M.xz(p.s,p.l-p.o*d):e.M.xz(p.s-p.o*d,p.l)
   assert.ok(!L.chocaMuro(x,z,.3,a.y1+.05),e.nombre+': sala tapando una puerta')
  }
  for(const q of a.paradas)if(q.anden==null){const [x,z]=e.M.xz(q.s,q.l);assert.ok(!L.chocaMuro(x,z,.3,q.y+.05),e.nombre+': sala sobre el ascensor')}
  // Cada puerta de la ficha oficial tiene su rampa, y la punta baja de la rampa queda a un escalón de la acera.
  const rampas=e.losas.filter(q=>q.acceso===a&&q.entrada&&!q.puenteCalle)
  assert.equal(rampas.length,a.puertas.length,e.nombre)
  // Puentes de la calle al segundo piso (Puente Aranda): la escalera baja a la acera y se sube a pie, sin muro, hasta el mezzanine.
  const subidas=e.losas.filter(q=>q.acceso===a&&q.entrada&&q.puenteCalle)
  assert.equal(subidas.length,a.salidas.length,e.nombre)
  for(const q of a.salidas){
   let y=q.g,antes=null
   for(let t=.003;t<=1.001;t+=.01){
    const l=q.le+(q.lf-q.m*2-q.le)*t,[x,z]=e.M.xz(q.s,l),h=pisoEn(x,z,y,.45)
    assert.ok(h!==null,e.nombre+': puente de la calle sin piso en l='+l.toFixed(1))
    assert.ok(!L.chocaMuro(x,z,.3,h+.05),e.nombre+': muro en el puente de la calle en l='+l.toFixed(1))
    y=h
   }
   assert.ok(Math.abs(y-a.yV)<.05,e.nombre+': el puente de la calle no llega al segundo piso')
  }
  if(e.i===7)assert.equal(a.salidas.length,2)
  for(const q of [...rampas,...subidas]){
   const puntas=q.eje==='l'?[[(q.s0+q.s1)/2,q.l0],[(q.s0+q.s1)/2,q.l1]]:[[q.s0,(q.l0+q.l1)/2],[q.s1,(q.l0+q.l1)/2]]
   const baja=Math.min(...puntas.map(([s,l])=>L.cotaLosa(q,s,l)-altura(...e.M.xz(s,l))))
   assert.ok(baja<.45,e.nombre+': rampa de entrada sin llegar a la acera '+baja.toFixed(2))
  }
  // Edificio dentro del mapa y con la caseta afuera, en la calle.
  assert.ok(Number.isFinite(a.g))
 }
 const c=L.casetas.find(c=>c.e===e)
 assert.ok(c,e.nombre)
 assert.equal(pisoEn(c.x,c.z,altura(c.x,c.z)+.2,.3),null,`la caseta de ${e.nombre} no queda dentro de un edificio`)
 // Recorrido a pie de la pasarela al andén sin saltos de más de un escalón.
 for(const q of e.escaleras){
  const n=40
  let antes=null
  for(let k=0;k<=n;k++){
   const s=q.s0+(q.s1-q.s0)*k/n,l=(q.l0+q.l1)/2,[x,z]=e.M.xz(s,l),h=L.cotaLosa(q,s,l)
   if(antes!==null)assert.ok(Math.abs(h-antes)<.45,`${e.nombre}: escalera con salto`)
   antes=h
  }
  // Una punta en el andén.
  const s=Math.abs(L.cotaLosa(q,q.s0,0)-e.yA(q.s0))<Math.abs(L.cotaLosa(q,q.s1,0)-e.yA(q.s1))?q.s0:q.s1
  assert.ok(Math.abs(L.cotaLosa(q,s,0)-e.yA(s))<.05,`${e.nombre}: escalera sin llegar al andén`)
 }
}

// Cada escalera fija se sube y se baja caminando: el piso más cercano a los pies cambia de losa sin perderse.
for(const e of L.estaciones)for(const a of e.accesos)for(const t of a.tramos)for(const sube of [true,false]){
 const [sa,ya]=t.y0<t.y1?[t.s0,t.y0]:[t.s1,t.y1],[sb,yb]=t.y0<t.y1?[t.s1,t.y1]:[t.s0,t.y0]
 const [desde,hasta,y0,meta]=sube?[sa,sb,ya,yb]:[sb,sa,yb,ya],ext=1/Math.abs(hasta-desde)
 let y=y0
 for(let f=-ext;f<=1+ext;f+=.002){
  const [x,z]=e.M.xz(desde+(hasta-desde)*f,t.l)
  const h=pisoEn(x,z,y,.45)
  assert.notEqual(h,null,`${e.nombre}: la escalera se corta al ${sube?'subir':'bajar'}`)
  assert.ok(!L.chocaMuro(x,z,.3,h),`${e.nombre}: muro en la escalera`)
  y=h
 }
 assert.ok(Math.abs(y-meta)<.05,`${e.nombre}: la escalera no lleva al otro piso al ${sube?'subir':'bajar'}`)
}
// Pasarelas del segundo piso: se cruza caminando de un vestíbulo al del otro costado sin saltos ni muros.
let pasarelas=0
for(const e of L.estaciones)for(const c of e.cruces){
 if(c.omitida)continue
 pasarelas++
 const A=c.a,B=c.b,dentro=(X,s)=>[s,X.m>0?X.l0+1.2:X.l1-1.2]
 const m=c.lC!=null?(c.lB+c.lC)/2:c.lB,ruta=[dentro(A,c.s),[c.s,c.lA],[c.s,m],[c.sB,m],[c.sB,c.lB],dentro(B,c.sB)]
 let y=A.yV
 for(let k=1;k<ruta.length;k++){const [s0,l0]=ruta[k-1],[s1,l1]=ruta[k],n=Math.max(1,Math.ceil(Math.hypot(s1-s0,l1-l0)/.3))
  for(let j=0;j<=n;j++){const [x,z]=e.M.xz(s0+(s1-s0)*j/n,l0+(l1-l0)*j/n),h=pisoEn(x,z,y,.45)
   assert.notEqual(h,null,e.nombre+': la pasarela del segundo piso se corta en '+[k,j,n,y.toFixed(2)]);assert.ok(!L.chocaMuro(x,z,.3,h),e.nombre+': muro en la pasarela');y=h}}
 assert.ok(Math.abs(y-B.yV)<.05,e.nombre+': la pasarela no llega al otro vestíbulo')
}
assert.ok(pasarelas>=12,'pasarelas '+pasarelas)
// Un tren parado en cada andén: sus puertas quedan frente al andén y a ras de él.
for(const e of L.estaciones)for(const sentido of [1,-1]){
 const p=L.paradaDe(e,sentido),t={u:p.u}
 for(let k=0;k<L.COCHES;k++){
  const o=L.poseCoche(t,k)
  for(const d of L.PUERTAS){
   const x=o.x+o.fx*d+o.rx*(L.ANCHO/2+.3),z=o.z+o.fz*d+o.rz*(L.ANCHO/2+.3)
   const h=pisoEn(x,z,o.y+L.PISO+d*o.m,.08)
   assert.notEqual(h,null,`${e.nombre} ${sentido>0?'hacia Calle 72':'hacia Gibraltar'}: puerta ${k}/${d} sin andén`)
  }
 }
}

// Espacio libre de a hasta la cola de b en el circuito (la línea más la vuelta por el patio taller).
const brechaEntre=(a,b)=>{const C=L.circuito();return (((L.avance(b)-L.LARGO_TREN-L.avance(a))%C)+C)%C}
// Marcha automática: nunca pasa de 80 km/h, ningún tren alcanza al de adelante y la velocidad comercial es la publicada.
const trenes=L.crearTrenes(10)
let vmax=0,brecha=Infinity,recorrido=0,antes=trenes[0].u,llegadas=0
for(let i=0;i<20*60*3;i++){
 for(const t of trenes){
  const ev=L.marchar(t,1/20);vmax=Math.max(vmax,t.v)
  if(ev.includes('llega')&&t.parada?.e){llegadas++;const {s,sentido}=L.enLinea(t.u);assert.ok(Math.abs(s-sentido*L.LARGO_TREN/2-t.parada.e.centro)<.5,'tren mal parado')}
 }
 for(const a of trenes)for(const b of trenes)if(a!==b){const g=brechaEntre(a,b);if(g<L.circuito()/2)brecha=Math.min(brecha,g)}
 const d=L.modU(trenes[0].u-antes);if(trenes[0].modo==='auto'&&d<L.LOOP/2)recorrido+=d;antes=trenes[0].u
}
assert.ok(vmax<=L.VMAX+1e-9&&vmax>L.VMAX-.5,'velocidad máxima '+vmax*3.6)
assert.ok(brecha>0,'trenes encimados')
const comercial=recorrido/(3*60)*3.6
assert.ok(comercial>36&&comercial<50,'velocidad comercial '+comercial)
assert.ok(llegadas>8,"llegadas "+llegadas)

// Vuelta por el patio taller: pasado Gibraltar cada tren sigue por su vía al patio, cambia de sentido en la cola del fondo y
// vuelve a la línea por la otra vía, sin alcanzar a nadie y con todos sus coches sobre la vía (poses finitas).
{
 let entradas=0,parqueos=0,vueltas=0,g=Infinity
 for(let i=0;i<20*60*30;i++){
  for(const t of trenes){
   const ev=L.marchar(t,1/20)
   if(ev.includes('patio'))entradas++
   if(ev.includes('parqueado'))parqueos++
   // Vuelve a la línea: estaba en el patio y sale en automático.
   if(t.patioAntes&&!L.enPatioTaller(t))vueltas++
   t.patioAntes=L.enPatioTaller(t)
   for(let k=0;k<L.COCHES;k+=L.COCHES-1){const o=L.poseCoche(t,k);assert.ok([o.x,o.y,o.z,o.fx,o.m].every(Number.isFinite),'pose inválida en el patio')}
  }
  for(const a of trenes)for(const b of trenes)if(a!==b){const d=brechaEntre(a,b);if(d<L.circuito()/2)g=Math.min(g,d)}
 }
 assert.ok(entradas>=1&&parqueos>=1&&vueltas>=1,`patio: ${entradas} entradas, ${parqueos} parqueos, ${vueltas} vueltas`)
 assert.ok(g>0,'trenes encimados con el viaje al patio')
}

// Mando manual: a fondo no pasa de 80, frena antes del tren de adelante y del final de la vía.
{
 const t=trenes[3];L.tomarMando(t)
 let vm=0,fin=false
 for(let i=0;i<20*900&&!fin;i++){
  const ev=L.marchar(t,1/20,{f:1,freno:false});vm=Math.max(vm,t.v)
  if(t.puertas>0)L.marchar(t,1/20,{f:1})
  for(const q of trenes)if(q!==t)L.marchar(q,1/20)
  const [ , ]=[0,0]
  for(const q of trenes)if(q!==t){const g=brechaEntre(t,q);if(g<L.circuito()/2)assert.ok(g>0,'el tren manual alcanzó a otro')}
  if(ev.includes('fin'))fin=true
 }
 assert.ok(vm<=L.VMAX+1e-9,'manual pasó de 80: '+vm*3.6)
 L.soltarMando(t)
 assert.equal(t.modo,'auto')
}

// Dibujo: obra intacta y línea terminada en los tres niveles, sin cotas inválidas.
const contar=()=>{let n=0;const b={face(m,pts){for(const p of pts)for(const v of p)if(!Number.isFinite(v))throw Error('cota inválida en '+m);n++}};for(const id of celdasMetro())for(const nivel of [0,1,2])for(const _ of dibujarMetro(b,id,nivel,altura));return n}
assert.equal(metroActivo(),false)
const obra=contar()
activarMetro(true)
await prepararOperacion()
const operando=contar()
assert.ok(operando>0&&obra>0)
assert.ok(operando<obra*1.6,'la línea terminada pesa demasiado: '+operando+' contra '+obra)
let pilas=0;for(const id of celdasMetro())obstaculosMetro(id,r=>{pilas++;assert.ok(r.flat().every(Number.isFinite))})
assert.ok(pilas>700)
activarMetro(false)

// Las cercas de la obra del metro se pueden quitar.
assert.ok(estilos.some(e=>e.obraMetro))
// Avisos: las grabaciones reutilizadas de TransMilenio existen.
for(let i=0;i<16;i++){const p=pistaEstacion(i);if(p)await access(new URL('calle/'+p[0]+'.mp3',local))}
console.log('Metro en operación: '+L.estaciones.length+' estaciones, '+L.casetas.length+' casetas, '+comercial.toFixed(1)+' km/h comerciales')
