// node source/prueba_parqueaderos.mjs [--informe]
// Mecanismo común de los parqueaderos a cielo abierto (cupos.js, parqueados.js y
// parqueaderos.js): acercarse, abordar, cupo vacío, volver; y los que entran y salen.
import assert from 'node:assert/strict'
import {copyFile,mkdtemp,readFile,readdir,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'

const base=new URL('../dist/',import.meta.url),tmp=await mkdtemp(join(tmpdir(),'chico-parqueaderos-'))
const importar=n=>import(pathToFileURL(join(tmp,n+'.js')))
const gradiente=()=>({addColorStop(){}})
const ctx=new Proxy({createLinearGradient:gradiente,createRadialGradient:gradiente,measureText:()=>({width:10}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(o,k)=>o[k]||(()=>{})})
globalThis.document={createElement:()=>({getContext:()=>ctx,style:{}})}
globalThis.fetch=async p=>new Response(await readFile(String(p).startsWith('file:')?new URL(p):new URL(p,base)))
const {hypot,abs,sin,cos}=Math
try{
 const original=await readFile(new URL('render.js',base),'utf8')
 const lote=original.slice(original.indexOf('export class Batch'),original.indexOf('export function lighting'))
 await Promise.all([
  ...(await readdir(base)).filter(n=>n.endsWith('.js')&&n!=='render.js').map(n=>copyFile(new URL(n,base),join(tmp,n))),
  writeFile(join(tmp,'package.json'),'{"type":"module"}'),
  writeFile(join(tmp,'render.js'),`
   import * as T from './three.module.min.js'
   export {T}
   export const scene=new T.Scene(),camera=new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000),renderer={shadowMap:{}},mobile=false
   const material=()=>new T.MeshPhongMaterial()
   export const mats={solid:material(),steel:material(),brick:material(),cement:material(),grass:material(),env:null},PI=Math.PI,clamp=T.MathUtils.clamp,hour=0
   export const V=(...p)=>new T.Vector3(...p),col=c=>new T.Color(c),tone=(c,v)=>col(c).multiplyScalar(v)
   export const rnd=Math.random,rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[0],addMat=k=>mats[k]=material(),semillaArbolado=()=>{}
   ${lote}`)
 ])
 const [gfx,autosReales]=await Promise.all(['render','autosReales'].map(importar))
 await autosReales.prepararAutos()
 const [motor,espacio,{parqueados},transito,relieve,cupos,sedes,control,{crearParqueaderos,trazar,rutaSalida,rutaLlegada,rutaPie,fallo}]=await Promise.all(
  ['cars','espacio','parqueados','transito','relieve','cupos','sedes','control','parqueaderos'].map(importar))
 await relieve.cargarRelieve()
 const parqueo=parqueados(motor.createCars(),false),p=control.actor
 const cargadas=new Set();let datos=[]
 async function cargar(x,z){
  const i=Math.floor((x+128)/256),j=Math.floor((z+243)/256)
  for(const id of cargadas)espacio.retirar(id)
  cargadas.clear();datos=[]
  for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++){
   const id=u+'_'+v
   let bin
   for(const dir of ['ciudad/','ciudad/norte/','ciudad/urbana/','ciudad/centro/'])try{bin=await readFile(new URL(dir+id+'.bin',base));break}catch{}
   await sedes.prepararSede(id)
   if(!bin)continue
   const d=JSON.parse(gunzipSync(bin))
   for(const q of [...d[0].map(v=>v[3]),...d[1].map(v=>v[3]),...d[2].map(v=>v[1])])for(const e of q){e[0]/=10;e[1]/=10}
   for(const e of d[3]){e[0]/=10;e[1]/=10}
   for(const e of d[5]||[]){e[1]/=10;e[2]/=10}
   for(const {mod} of sedes.conjuntoDe(id)??[])mod.arboladoOnce?.(id,d)
   espacio.registrar(id,d);cargadas.add(id);datos.push(d)
  }
 }
 const ir=(x,z,a=0)=>Object.assign(p,{x,z,a,v:0,aim:0,seat:null})
 const completar=lote=>{let r;const it=trazar(lote);while(!(r=it.next()).done);return lote.plano=r.value}
 const lotesDe=re=>[...cupos.lotes.values()].filter(l=>re.test(l.id)&&l.cupos.length)

 // --- 1. El Dorado: de lejos quieto, de cerca de verdad ---
 await cargar(-9750,2530)
 const dorado=lotesDe(/^dorado-38_10\.0/)[0],{elDorado}={elDorado:await importar('elDorado')}
 const b={g:new gfx.T.Group(),face(){},box(){},rod(){}}
 for(const id of ['-38_10'])for(const _ of elDorado.dibujar(b,{id},1,[[],[],[],[]],()=>7,gfx.T,{}));
 const c=dorado.cupos.filter(c=>c.ocupado&&c.mallas.length)[70]
 const escala=e=>e.malla.name.endsWith('sombra')?hypot(...e.malla.instanceMatrix.array.slice(e.i*16,e.i*16+3))>0?1:0:hypot(...e.malla.instanceMatrix.array.slice(e.i*16,e.i*16+3))
 assert.ok(c.mallas.length&&c.mallas.every(e=>abs(escala(e)-1)<1e-6),'el carro quieto se dibuja')
 assert.ok(espacio.bloqueo(c.x,c.z,.3,null,false)===1,'el carro quieto es sólido')
 ir(c.x+200,c.z);parqueo.actualizar(p,1,datos)
 assert.ok(!c.auto&&!c.fuera,'lejos no gasta un carro completo')
 ir(c.x+4,c.z,-Math.PI/2);parqueo.actualizar(p,1,datos)
 const q=c.auto
 assert.ok(q?.obj.visible,'de cerca hay un carro de verdad')
 assert.equal(q.real,c.modelo);assert.equal(q.pintura.color.getHex(),c.color);assert.equal(q.num,c.placa)
 assert.ok(hypot(q.x-c.x,q.z-c.z)<.01&&abs(q.a-c.a)<1e-9,'sin salto de posición')
 assert.ok(c.mallas.every(e=>escala(e)<1e-6),'no se dibuja dos veces')
 assert.equal(espacio.bloqueo(c.x,c.z,.3,null,false),0,'su bulto quieto se retira')
 const relevados=dorado.cupos.filter(c=>c.auto)
 assert.ok(relevados.length>=12&&relevados.length<=40,'tope de carros completos: '+relevados.length)
 assert.equal(new Set(relevados.map(c=>c.auto)).size,relevados.length)
 for(const o of relevados)assert.ok(o.auto.real===o.modelo&&o.auto.num===o.placa)
 // Todo lo que está al alcance de la mano es de verdad.
 for(const o of dorado.cupos)if(o.ocupado&&hypot(o.x-p.x,o.z-p.z)<14)assert.ok(o.auto,'cupo próximo sin relevar')
 // Al alejarse vuelve a ser barato, y al regresar conserva carro y placa.
 ir(c.x+150,c.z);parqueo.actualizar(p,1,datos)
 assert.ok(!c.auto&&!c.fuera&&!c.vacio&&c.mallas.every(e=>abs(escala(e)-1)<1e-6))
 ir(c.x+4,c.z,-Math.PI/2);parqueo.actualizar(p,1,datos)
 assert.equal(c.auto.num,c.placa)

 // --- 2. Abordar con las mismas reglas de la calle ---
 const robo=c.auto
 ir(robo.x-1.6*cos(robo.a),robo.z-1.6*sin(robo.a),robo.a)
 const elegido=control.closest(0)
 assert.ok(elegido&&dorado.cupos.some(o=>o.auto===elegido))
 assert.equal(control.ocupado(elegido),false,'un carro sin conductor no cuenta como robo a una persona')
 assert.equal(control.enter(null),'');assert.equal(p.seat,elegido)
 const suyo=dorado.cupos.find(o=>o.auto===elegido)
 motor.ubicarAuto(elegido,suyo.x+120,suyo.z+5,0);Object.assign(p,{x:elegido.x,z:elegido.z})
 parqueo.actualizar(p,1,datos)
 assert.equal(p.seat.real,suyo.modelo);assert.ok(suyo.fuera,'el cupo queda vacío')
 const abandonado=p.seat
 ir(suyo.x+5,suyo.z);parqueo.actualizar(p,1,datos)
 assert.ok(suyo.fuera&&abandonado.obj.visible,'no reaparece con el jugador al lado')
 assert.equal(espacio.bloqueo(suyo.x,suyo.z,.3,null,true),0)
 // Abandonado a más de 240 m se recicla. El cupo sigue vacío hasta que nadie lo vea.
 motor.ubicarAuto(abandonado,suyo.x+290,suyo.z,0)
 parqueo.actualizar(p,1,datos)
 assert.ok(!suyo.auto&&suyo.vacio&&suyo.fuera&&suyo.robado)
 ir(suyo.x+330,suyo.z);parqueo.actualizar(p,1,datos)
 assert.ok(!suyo.vacio&&!suyo.fuera&&!suyo.robado,'se repone lejos')

 // Un viaje aún visible puede llegar a más de 240 m antes de que lo retire
 // tránsito. No puede prestarse al mismo tiempo para un segundo cupo.
 const enViaje=parqueo.prestar(c)
 assert.ok(enViaje)
 motor.ubicarAuto(enViaje,p.x+270,p.z,0)
 enViaje.guiado=enViaje.obj.visible=true
 parqueo.actualizar(p,1,datos)
 assert.ok(enViaje.obj.visible&&enViaje.guiado&&abs(enViaje.x-p.x-270)<.01)
 parqueo.quitar(enViaje)
 // Al descargar un sector desaparecen los vínculos de sus instancias. El
 // reemplazo de otro nivel de detalle conserva la visibilidad de cada cupo.
 const nuevas={...b,g:new gfx.T.Group()},anteriores=new Set(b.g.children)
 for(const _ of elDorado.dibujar(nuevas,{id:'-38_10'},1,[[],[],[],[]],()=>7,gfx.T,{}));
 assert.ok(c.mallas.some(e=>anteriores.has(e.malla)))
 for(const m of anteriores)if(m.isInstancedMesh)m.dispose()
 assert.ok(c.mallas.length>0&&c.mallas.every(e=>e.malla.parent===nuevas.g))
 cupos.sacar(c,true)
 assert.ok(c.mallas.every(e=>escala(e)<1e-6))
 cupos.sacar(c,false)
 assert.ok(c.mallas.every(e=>abs(escala(e)-1)<1e-6))

 // --- 3. Los que entran y salen ---
 const informar=process.argv.includes('--informe')
 const detallar=(v,t)=>{
  const {q}=v,x=q.x+t*sin(q.a),z=q.z-t*cos(q.a),otros=[...motor.cars,...motor.traffic].filter(o=>o!==q&&hypot(o.x-x,o.z-z)<4.5)
  console.log('choque',v.tipo,v.fase,'s',v.s.toFixed(1),'de',v.pasos.length/4,'t',t,'fijo',espacio.bloqueo(x,z,.6,null,false),'v',v.v.toFixed(2),
   otros.map(o=>[o.guiado?'guiado':motor.traffic.includes(o)?'tránsito':'quieto',o.real,(o.x-q.x).toFixed(1),(o.z-q.z).toFixed(1),(o.a-q.a).toFixed(2),o.marcha?.toFixed?.(1)].join(' ')))
 }
 async function convivir(nombre,x,z,a,segundos){
  await cargar(x,z);parqueo.limpiar();transito.limpiarTransito();ir(x,z,a)
  const patios=crearParqueaderos({p,parqueo,plan:{libre:()=>8},movil:false}),vistos=new Set(),cuenta={salieron:0,entraron:0,aPie:0,maximo:0,choques:0,encimados:0}
  let reloj=0
  for(;reloj<segundos;reloj+=1/20){
   parqueo.actualizar(p,1/20,datos);patios.actualizar(1/20);transito.transito(p,1/20,datos)
   cuenta.maximo=Math.max(cuenta.maximo,patios.viajes.filter(v=>v.fase!=='calle').length)
   for(const v of patios.viajes){
    if(!vistos.has(v)){vistos.add(v);v.previa=v.q&&[v.q.x,v.q.z]}
    if(v.fase==='calle'&&!v.contado){v.contado=true;cuenta.salieron++}
    if(v.fase==='apaga'&&!v.contado){v.contado=true;cuenta.entraron++;assert.equal(v.c.auto,v.q);assert.ok(hypot(v.q.x-v.c.x,v.q.z-v.c.z)<.3,'parquea dentro del cajón')}
    if(v.persona&&v.fase!=='sube'&&v.fase!=='baja'){
     cuenta.aPie++
     if(espacio.bloqueo(v.persona.x,v.persona.z,.12,v.q??null,true))cuenta.encimados++
    }
    if(v.fase==='rueda'){
     // Continuo: nada de saltos, ni por dentro de otro carro o de un muro.
     const d=hypot(v.q.x-(v.previa?.[0]??v.q.x),v.q.z-(v.previa?.[1]??v.q.z));assert.ok(d<.6,'salto de '+d.toFixed(2)+' m')
     for(const t of [-1.6,0,1.6])if(espacio.bloqueo(v.q.x+t*sin(v.q.a),v.q.z-t*cos(v.q.a),.6,v.q,true)){cuenta.choques++;if(cuenta.choques%40===1&&process.argv.includes('--dato'))detallar(v,t)}
    }
    v.previa=v.q&&[v.q.x,v.q.z]
   }
  }
  console.log(nombre,cuenta,'viajes',vistos.size,[...vistos].map(v=>v.tipo[0]+':'+v.fase).join(' '))
  assert.ok(vistos.size>=2,'hay movimiento');assert.ok(cuenta.salieron+cuenta.entraron>=1,'alguno completa el recorrido')
  assert.ok(cuenta.maximo<=3);assert.equal(cuenta.choques,0,'los carros no atraviesan nada')
  assert.ok(cuenta.encimados<=cuenta.aPie*.01,'la gente no atraviesa carros ni muros')
  patios.limpiar();assert.equal(patios.viajes.length,0)
 }
 await convivir('El Dorado',-9760,2520,-1.4,200)
 await convivir('Unicentro',-60,-3040,-2,200)

 // --- 4. Rutas de cada parqueadero (inventario, sólo con --informe) ---
 if(informar){
 const sitios=[
  ['El Dorado T1',-9750,2530,/^dorado-38/],['El Dorado conector',-9480,2470,/^dorado-37/],['El Dorado T2',-8745,2620,/^dorado-3[45]/],
  ['El Dorado lado aire',-9420,2560,/^aire-37/],['El Dorado carga',-8600,2900,/^aire-34/],
  ['Unicentro 0 y 1',-240,-3040,/^unicentro\.[01]/],['Unicentro 2 y 3',-60,-2990,/^unicentro\.[23]/],
  ['Hayuelos oriente',-6900,5320,/^hayuelos\.este/],['Modelia y Lantana',-7060,5670,/^hayuelos\.(modelia|lantana)/],
  ['Club de la Policía',-4700,-4700,/^predio\.club/],['La Salle',-1750,-8150,/^predio\.salle/],['Escuela de Cadetes',-3300,12800,/^predio\.policia/],
  ['Parque de la 93',168,20,/^parque93/]
 ]
 const informe=[],fallos=[]
 for(const [nombre,x,z,re] of sitios){
  await cargar(x,z)
  for(const l of lotesDe(re)){
   const cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2
   if(hypot(cx-x,cz-z)>230){await cargar(cx,cz)}
   // El índice de calles del tránsito se arma con los sectores a la vista.
   ir(cx,cz);transito.limpiarTransito();transito.transito(p,1/60,datos)
   for(const c of l.cupos){c.fuera=true}
   const t0=performance.now(),plano=completar(l),ms=performance.now()-t0
   let sale=0,entra=0,pie=0
   const f={},nota=(k,r)=>{if(r)return 1;const m=k+fallo.porque;if(process.argv.includes('--dato')&&fallo.porque==='no empalma'&&process.argv.includes(l.id)&&Math.random()<.15)console.log(k,fallo.dato);f[m]=(f[m]||0)+1;return 0}
   if(plano.listo)for(const c of l.cupos){sale+=nota('S ',rutaSalida(plano,c));entra+=nota('E ',rutaLlegada(plano,c));pie+=nota('P ',rutaPie(plano,c))}
   else f.plano=1
   fallos.push(l.id+' '+JSON.stringify(f))
   if(process.argv.includes('--mapa')&&process.argv.includes(l.id)){
    const {nx,nz,libre,X,Z}=plano,g=[...Array(nz)].map((_,j)=>[...Array(nx)].map((_,i)=>libre[j*nx+i]?'.':'#'))
    const pon=(x,z,s)=>{const i=Math.floor((x-X)/1.25),j=Math.floor((z-Z)/1.25);if(g[j]?.[i])g[j][i]=s}
    for(const c of l.cupos)pon(c.x,c.z,rutaSalida(plano,c)?rutaLlegada(plano,c)?'2':'s':rutaLlegada(plano,c)?'e':'x')
    for(const k of ['salida','puerta'])if(plano[k])for(let h=0;h<nx*nz;h++)if(plano[k][h]===0)pon(X+(h%nx+.5)*1.25,Z+(Math.floor(h/nx)+.5)*1.25,k==='salida'?'C':'P')
    console.log(g.map(f=>f.join('')).join('\n'))
   }
   for(const c of l.cupos)c.fuera=!c.ocupado
   informe.push({nombre,lote:l.id,cupos:l.cupos.length,carros:l.cupos.filter(c=>c.ocupado).length,quietos:l.cupos.some(c=>c.modelo),sale,entra,pie,celdas:plano.nx*plano.nz,ms:Math.round(ms)})
  }
 }
 console.table(informe);console.log(fallos.join('\n'))
 }
}finally{await rm(tmp,{recursive:true,force:true})}
