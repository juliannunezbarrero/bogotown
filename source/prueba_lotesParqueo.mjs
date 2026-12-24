// node source/prueba_lotesParqueo.mjs
// Parqueaderos por programa (source/parqueaderos/generar.py): cada cajón sirve de verdad.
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

 // Los lotes por programa: a la mayoría de los cajones llega y sale un carro solo, y
 // casi toda la gente alcanza la calle a pie. A los demás se entra manejando uno mismo.
 const lista=[];for(const f of await readdir(new URL('ciudad/parqueo/',base)))lista.push(...JSON.parse(await readFile(new URL('ciudad/parqueo/'+f,base),'utf8')))
 const notas={},suma={n:0,salen:0,llegan:0,pie:0}
 for(const l of lista){
  await cargar(...l.entrada);const lote=cupos.lotes.get('lote.'+l.id),partes=[...cupos.lotes.values()].filter(q=>q.id===('lote.'+l.id)||q.id.startsWith('lote.'+l.id+'#'))
  assert.ok(lote,'sin registrar '+l.id)
  const q=notas[l.id]={n:0,salen:0,llegan:0,pie:0,por:{}}
  for(const parte of partes){
   if(!parte.cupos.length)continue
   if(parte!==lote)await cargar(parte.cupos[0].x,parte.cupos[0].z)
   ir(...l.entrada);for(let i=0;i<30;i++){parqueo.actualizar(p,1/20,datos);transito.transito(p,1/20,datos)}
   const plano=completar(parte),no=t=>{const k=t+fallo.porque;q.por[k]=(q.por[k]||0)+1}
   for(const c of parte.cupos){q.n++;if(rutaSalida(plano,c))q.salen++;else no('sale: ');if(rutaLlegada(plano,c))q.llegan++;else no('llega: ');if(rutaPie(plano,c))q.pie++}
  }
  for(const k in suma)suma[k]+=q[k]
  if(process.argv.includes('--detalle'))console.log(l.id,q)
 }
 const j=process.argv.indexOf('--json');if(j>0)await writeFile(process.argv[j+1],JSON.stringify(notas))
 console.log(Object.keys(notas).length+' lotes, '+suma.n+' cajones; se llega a '+suma.llegan+', se sale de '+suma.salen+', a pie '+suma.pie)
 assert.ok(suma.llegan>suma.n*.6&&suma.salen>suma.n*.4&&suma.pie>suma.n*.85,'los parqueaderos dejaron de conectar con la calle')
}finally{await rm(tmp,{recursive:true,force:true})}
