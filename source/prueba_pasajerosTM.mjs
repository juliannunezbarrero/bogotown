// Gente de TransMilenio sin red ni DOM: 145 estaciones abiertas, 60 s simulados
// cada una con buses que llegan, abren y se van.
//   node source/prueba_pasajerosTM.mjs [--segundos 60] [--solo texto] [--hora .5]
import assert from 'node:assert/strict'
import {contiene,cotaPiso,estacionesTM,piezaEn} from '../dist/pisoTM.js'
import {gruposPuertas,puertasEstacion} from '../dist/estacionTM.js'
import {aforoTM,intercambio,mueblesTM} from '../dist/pasosTM.js'
import {ocupantesBus,pasajerosTM,plazasTM} from '../dist/pasajerosTM.js'
import * as T from '../dist/three.module.min.js'
import {ANDA,HUESOS,FILAS,POSE,cocina,figurasTM,huesosDe} from '../dist/figurasTM.js'
import {pasarelas} from '../dist/pasarelas.js'
const {abs,cos,hypot,max,min,sin}=Math
// ---- Dibujo: cada plaza del lote cercano debe traer la malla de su persona ----
{
 // Seis modelos de mentira, cada uno con otro número de triángulos.
 const lugar={Hips:[0,.84,0],Spine:[0,.1,0],Chest:[0,.16,0],Neck:[0,.22,0],Head:[0,.09,.02],UpperArm:[.17,.13,0],LowerArm:[.18,-.215,0],Hand:[.164,-.196,0],UpperLeg:[.09,-.02,0],LowerLeg:[0,-.37,.01],Foot:[0,-.37,-.03]}
 const padre=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15]
 const falso=k=>{
  const h=HUESOS.map((n,i)=>{const b=new T.Bone(),v=lugar[n.split('_')[0]];b.name=n;b.position.set(n.endsWith('_R')?-v[0]:v[0],v[1],v[2]);return b})
  h.forEach((b,i)=>{if(i)h[padre[i]].add(b)});h[0].updateMatrixWorld(true)
  const g=new T.BoxGeometry(.4,1.7,.3,k+1,k+2,2);g.translate(0,.85,0);const n=g.attributes.position.count
  g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(n*4),4));const w=new Float32Array(n*4);for(let i=0;i<n;i++)w[i*4]=1;g.setAttribute('skinWeight',new T.BufferAttribute(w,4))
  const m=new T.SkinnedMesh(g,new T.MeshStandardMaterial({map:new T.Texture()})),scene=new T.Group();scene.add(m,h[0]);m.bind(new T.Skeleton(h))
  return {scene,animations:[]}
 }
 const cuantos=new Map(),escena=new T.Scene(),camara=new T.PerspectiveCamera()
 const f=figurasTM(T,escena,{cargar:async k=>{const m=falso(cuantos.size);cuantos.set(k,m.scene.children[0].geometry.index.count);return m},indice:async()=>new Uint16Array([0,1,2,2,1,3]).buffer})
 for(let i=0;i<4000&&!f.construir(50);i++)await new Promise(r=>setTimeout(r,0))
 assert.ok(f.completo,'no se armaron los modelos')
 const lote=f.mallas.find(m=>m.isBatchedMesh),q=(m,x)=>({m,x,y:0,z:0,a:0,pend:0,lado:0,pose:0,fase:.2,cambio:1,cabeza:0,escala:1,ancho:1,alfa:1,borde:1,brillo:1,sup:[0,0,0,0],inf:[0,0,0,0],bolso:[0,0,0]})
 for(const orden of [[0,1,2,3,4,5],[3,4,5,0,1,2],[5,5,1,2,0,3],[2,1]])for(let c=0;c<14;c++){
  const l=orden.map(q);f.dibujar(l,l.length,3,1,0,0,0,20)
  if(!lote.visible)continue
  lote.onBeforeRender(null,escena,camara,lote.geometry,lote.material)
  const n=min(4,l.length);assert.equal(lote._multiDrawCount,n)
  for(let i=0;i<n;i++){
   const g=i<3?f.modelos[l[i].m].trisCerca:f.modelos[l[i].m].trisMedia
   assert.equal(lote._multiDrawCounts[i]/3,g,`plaza ${i}: malla de otro modelo`)
   assert.equal(f.D[i*32+27],l[i].m)
  }
  const sombra=f.mallas.find(m=>m.name.startsWith('Contacto')),cuerpos=f.mallas.reduce((s,m)=>s+(m===sombra||!m.visible?0:m.isBatchedMesh?m._multiDrawCount:m.count),0)
  assert.equal(sombra.count,cuerpos,'sombra sin cuerpo')
 }
 assert.ok(lote.visible)
 // Los pies pisan: en ninguna pose quieta el tobillo se aleja de su cota.
 const esq=huesosDe(falso(1)),c=cocina(T,esq),d=new Float32Array(252)
 for(let i=0;i<FILAS;i++){c.hornear(i,d,0);assert.ok(d.every(Number.isFinite));if(i<ANDA*8&&(i<72||i>=88))for(const k of [13,16])assert.ok(abs(c.P[k].y-c.suela)<.006,'pose '+(i>>3)+' despega el pie '+(c.P[k].y-c.suela))}
 console.log('dibujo: plazas, sombras y poses en orden')
}
const arg=(k,d)=>{const i=process.argv.indexOf(k);return i<0?d:process.argv[i+1]}
const segundos=+arg('--segundos',60),solo=arg('--solo',''),hora=+arg('--hora',.5),dt=1/30
// Terreno suave de prueba: la cota correcta es la de cotaPiso, cualquiera que sea el MDT.
const altura=(x,z)=>3+.006*x-.004*z+.25*sin(x*.02)*cos(z*.017)
// Los puentes se asientan sobre el mismo terreno: la gente de afuera va por ellos.
const puente=pasarelas(T,new T.Scene(),altura)
const figuras=()=>({claves:['a','b','c','d','e','f'],modelos:[],CERCA:4,MEDIA:14,completo:true,construir:()=>true,ocultar(){},dibujar(l,n,nc,nm){this.n=n;this.maximo=max(this.maximo??0,n);assert.ok(nc<=4&&nm<=14)}})
function alSegmento(x,z,a,b,c,d){const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));return hypot(x-a-t*u,z-b-t*v)}
// ---- Conductor: uno por bus, siempre el mismo, y nunca junto a la silueta -------
{
 const todas=['hombre20','mujer14','hombre17','mujer07','hombre05','mujer68','oficina06','oficinaf01'];let listo=false
 const fig={...figuras(),claves:todas.slice(0,6),todas,listo:()=>listo,dibujar(l,n){this.l=l.slice(0,n)}}
 const gente=pasajerosTM(null,null,altura,{figuras:fig,movil:false,semilla:3,tanda:1e9}),abordo=ocupantesBus(gente)
 const bus=(turno,z)=>{const b={turno,x:9000,z,a:.2,b:.1,v:8,silueta:1};b.modelo={grupo:{visible:true},conductor(n){b.silueta=n}};return b}
 // El mock no trae matrices: se usa el camino sintético de marcos().
 const flota=[1,2,3,4,5,6].map(i=>bus(i,9000+i*9));for(const b of flota)Object.defineProperty(b.modelo,'grupo',{value:Object.assign(new T.Group(),{visible:true}).add(new T.Group())})
 const p={x:9003,z:9000,a:Math.PI},pasar=n=>{for(let i=0;i<n;i++){for(const b of flota){b.modelo.grupo.position.set(b.x,3,b.z);b.modelo.grupo.rotation.y=-b.a}abordo.actualizar(p,dt,flota,hora);gente.actualizar(p,dt,[],hora)}}
 const alVolante=()=>fig.l.filter(q=>q.pose===POSE.conduciendo)
 pasar(3);assert.deepEqual(flota.map(b=>b.silueta),[1,1,1,1,1,1],'sin modelo cargado queda la silueta')
 listo=true;pasar(600)
 assert.deepEqual(flota.map(b=>b.silueta),[0,0,0,0,1,1],'una sola figura por cabina');assert.equal(alVolante().length,4)
 for(const [v,b] of gente.buses){
  assert.ok(!b.gente.includes(b.conductor)&&b.conductor.puesto===null,'cuenta como pasajero')
  assert.ok(b.gente.length&&b.gente.every(q=>q.m<fig.claves.length)&&b.conductor.m>=fig.claves.length,'un pasajero repite al conductor')
  if(b.dibuja)assert.ok(hypot(b.conductor.x-(v.x+9.4*sin(v.a)-.6*cos(v.a)),b.conductor.z-(v.z-9.4*cos(v.a)-.6*sin(v.a)))<1e-6,'fuera de su silla')
  assert.ok(b.conductor.escala===1&&b.conductor.ancho===1&&b.conductor.fase>=0&&b.conductor.fase<=7/8)
 }
 const quien=b=>{const q=gente.buses.get(b).conductor;return [q.m,...q.sup,...q.inf].join()},antes=flota.slice(0,4).map(quien)
 // El jugador toma el segundo bus: su puesto queda libre.
 flota[1].tomado=true;pasar(5);assert.equal(alVolante().length,3);assert.equal(gente.buses.get(flota[1]).conductor,null);assert.equal(flota[1].silueta,0)
 flota[1].tomado=false
 // Lejos vuelve la silueta; al regresar, la misma persona.
 p.x=0;pasar(120);assert.deepEqual(flota.map(b=>b.silueta),[1,1,1,1,1,1]);assert.equal(gente.buses.size,0)
 p.x=9003;pasar(5);assert.deepEqual(flota.slice(0,4).map(quien),antes)
 const variedad=new Set(),trajes=new Set();for(let t=0;t<40;t++){const g=pasajerosTM(null,null,altura,{figuras:fig,movil:false}),b=bus(t,0);b.modelo=undefined;const q=g.registrar(b).conductor;variedad.add(todas[q.m]);trajes.add([q.m,...q.sup,...q.inf].join())}
 assert.ok(trajes.size>=6,trajes.size+' combinaciones')
 assert.deepEqual([...variedad].sort(),['oficina06','oficinaf01'])
 console.log('conductor: uno por bus, estable y sin duplicados')
}
const total={estaciones:0,min:1e9,max:0,subieron:0,bajaron:0,peor:0},fallas=[],tiempos=[]
// Los puestos de espera se revisan en todas las estaciones. El minuto de gente andando, en una de
// cada cinco: el guion es el mismo. `probar.mjs --todo` las simula todas.
const roces={},T0=performance.now()
let turnoEstacion=0
for(const e of estacionesTM){
 if(!e.abierta||solo&&!e.nombre.includes(solo))continue
 const espera0=aforoTM(e,hora),plazas=plazasTM(e,altura,hora)
 if(espera0>=8&&plazas.length<4)fallas.push(`${e.nombre}: ${plazas.length} plazas`)
 for(const q of plazas){const p=e.piezas[q.pieza];if(!p||!contiene(p.puntos,q.x,q.z)||abs(q.y-cotaPiso(e,p,q.x,q.z,altura))>.02)fallas.push(e.nombre+': plaza fuera de lugar')}
 if(turnoEstacion++%5&&!process.env.PROBAR_A_FONDO&&!solo)continue
 const gente=pasajerosTM(null,null,altura,{figuras:figuras(),movil:false,semilla:e.id,tanda:1e9,puente}),abordo=ocupantesBus(gente)
 const p={x:e.x+40,z:e.z,a:0},grupos=gruposPuertas(e),pasos=mueblesTM(e).pasos,cajas=mueblesTM(e).cajas
 gente.actualizar(p,dt,[],hora)
 const st=gente.activas.find(s=>s.e===e)
 if(!st?.plano){fallas.push(e.nombre+': sin plano');continue}
 for(let i=gente.activas.length;i--;)if(gente.activas[i]!==st)gente.activas.splice(i,1)
 const inicial=st.gente.length,espera=aforoTM(e,hora)
 // Buses: cada 12 s (30 de noche) para uno en un grupo de puertas distinto, abre 8,5 s y sigue.
 const flota=[];let turno=0
 let caja=0,tope=0;const vistos=new Map(),datos={muro:9,par:9,cota:0,fuera:0,saltos:0,mueble:9}
 for(let c=0;c<segundos/dt;c++){
  const t=c*dt
  if(grupos.length&&t>=turno*(espera<8?30:12)){
   const g=grupos[(turno*5)%grupos.length]
   if(!flota.some(b=>hypot(b.x-g.x,b.z-g.z)<24)){const nx=sin(g.a+Math.PI/2),nz=-cos(g.a+Math.PI/2);flota.push({turno,x:g.x+nx*1.45,z:g.z+nz*1.45,a:g.a,b:g.a,desde:t+4,porLlegar:30,ladoParada:-1,g})}
   turno++
  }
  const detenidos=[]
  for(let i=flota.length;i--;){
   const b=flota[i],k=t-b.desde
   b.porLlegar=k<1?-k*8+8:NaN
   if(k>11){flota.splice(i,1);continue}
   if(k>1&&k<9.5)detenidos.push({id:b.turno,pieza:b.g.pieza,x:b.x,z:b.z,a:b.a,b:b.b,abierta:min(1,(k-1)/.6,(9.5-k)/.6),resta:9.5-k,bus:b})
   else if(k>=9.5){b.x+=sin(b.a)*dt*6*(k-9.5);b.z-=cos(b.a)*dt*6*(k-9.5)}
  }
  const t0=process.cpuUsage()
  abordo.actualizar(p,dt,flota,hora);gente.actualizar(p,dt,detenidos,hora)
  const u=process.cpuUsage(t0),ms=(u.user+u.system)/1000;caja+=ms;tope=max(tope,ms);tiempos.push(ms)
  // Cada quien nace o se borra solo en una boca, en el vano de un bus o sin que lo vean.
  for(const q of st.gente){
   const v=vistos.get(q)
   if(v&&v.c===c-1&&hypot(q.x-v.x,q.z-v.z)>.09&&!(q.estado===1&&v.e===1&&(q.d2>200||v.lejos))){datos.saltos++;datos.salto??=[v.e,q.estado,q.paso,hypot(q.x-v.x,q.z-v.z).toFixed(2),q.lugar?.tipo,t.toFixed(1)]}
   vistos.set(q,{c,x:q.x,z:q.z,e:q.estado,lejos:q.d2>3600})
  }
  if(c*dt>segundos-15)for(const q of st.fuera)if(q.g>0)datos.van=true;else datos.vienen=true
  if(c%6)continue
  for(const q of st.gente){
   const cruza=q.estado===3&&q.paso>=1||q.estado===7
   for(const o of st.gente)if(o!==q&&o.id>q.id){const d=hypot(o.x-q.x,o.z-q.z);if(d<.335){datos.par=min(datos.par,d);datos.pares=(datos.pares??0)+1;const k=[q,o].map(q=>q.estado+'.'+q.paso+(q.alfa<1?'n':'')+'/'+(q.lugar?.tipo??'')).join(' ');roces[k]=(roces[k]??0)+1}}
   if(cruza)continue
   const pi=piezaEn(e,q.x,q.z)
   if(!pi){datos.fuera++;datos.donde??=[q.x,q.z,q.estado];continue}
   datos.cota=max(datos.cota,abs(q.y-cotaPiso(e,pi,q.x,q.z,altura)))
   for(const b of e.bordes)if(b[0]!==1){const d=alSegmento(q.x,q.z,b[1],b[2],b[3],b[4]);if(d<datos.muro){datos.muro=d;datos.quien=q.estado+'/'+q.lugar?.tipo}}
   if(q.lugar?.tipo!==2&&!q.banca)for(const m of cajas){const X=q.x-m[0],Z=q.z-m[1],d=hypot(max(0,abs(X*m[2]+Z*m[3])-m[4]),max(0,abs(Z*m[2]-X*m[3])-m[5]));if(d<datos.mueble){datos.mueble=d;datos.choque=[q.estado,q.paso,q.lugar?.tipo,q.fin,q.i,q.ruta?.slice(q.i*3-6,q.i*3+6).map(v=>+v.toFixed(1)).join(),q.x.toFixed(1),q.z.toFixed(1),m.map(v=>+v.toFixed(2)).join()].join(' ')}}
  }
 }
 const n=gente.estado(),mitad=tiempos.slice(-Math.round(segundos/dt)).sort((a,b)=>a-b)[Math.round(segundos/dt/2)]
 if(mitad>(total.medianaPeor??0)){total.medianaPeor=+mitad.toFixed(3);total.masCara=e.nombre}
 total.estaciones++;total.min=min(total.min,inicial);total.max=max(total.max,inicial);total.peor=max(total.peor,tope)
 total.subieron+=gente.cuenta.suben;total.bajaron+=gente.cuenta.bajan
 const mal=[]
 if(espera>=8&&inicial<8)mal.push('solo '+inicial+' personas')
 if(n.personas<espera*.5-2||n.personas>espera*1.6+9)mal.push(`de ${espera} esperadas quedan ${n.personas}`)
 if(datos.muro<.2)mal.push('a '+datos.muro.toFixed(2)+' m de un muro ('+datos.quien+')')
 if(datos.par<.335)mal.push(datos.pares+' roces, el peor a '+datos.par.toFixed(2)+' m')
 if(datos.cota>.02)mal.push('cota a '+datos.cota.toFixed(3))
 if(datos.fuera)mal.push(datos.fuera+' fuera de pieza '+datos.donde)
 if(datos.saltos&&process.env.S)console.log(datos.salto)
 if(datos.saltos)mal.push(datos.saltos+' saltos')
 if(datos.mueble<.15)mal.push('mueble a '+datos.mueble.toFixed(2))
 if(espera>=8&&grupos.length&&!gente.cuenta.suben&&!gente.cuenta.bajan)mal.push('nadie usó el bus')
 if(gente.cuenta.descuadre)mal.push('ocupantes descuadrados')
 // Afuera, gente que viene y gente que se va (prueba_caminosTM.mjs los sigue de cerca).
 total.afuera=max(total.afuera??0,st.fuera.length)
 if(st.deCalle.length){total.conCalle=(total.conCalle??0)+1;if(espera>=8&&!(datos.van&&datos.vienen))mal.push('afuera no hay gente en los dos sentidos')}
 if(mal.length)fallas.push(e.nombre+': '+mal.join('; '))
 if(solo||process.argv.includes('--detalle'))console.log(e.nombre,intercambio(e)?'intercambio':'',{inicial,espera,...n,...datos,cuenta:gente.cuenta,ms:(caja/(segundos/dt)).toFixed(3)})
}
tiempos.sort((a,b)=>a-b)
const q=f=>+tiempos[Math.floor((tiempos.length-1)*f)].toFixed(3)
console.log(total,{msMedia:+(tiempos.reduce((a,b)=>a+b,0)/tiempos.length).toFixed(3),p50:q(.5),p95:q(.95),p99:q(.99),maximo:q(1)},'duró',Math.round((performance.now()-T0)/1000)+' s')
if(Object.keys(roces).length)console.log('roces',roces)
if(fallas.length)console.log(fallas.length+' fallas\n'+fallas.join('\n'))
assert.equal(fallas.length,0)
