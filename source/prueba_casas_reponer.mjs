// node source/prueba_casas_reponer.mjs
// Al perder los gráficos sin red, las láminas y pieles de las casas vuelven cuando vuelve la conexión, sin pedirlas en ráfaga.
import assert from 'node:assert/strict'
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
const dist=new URL('../dist/',import.meta.url),tmp=await mkdtemp(join(tmpdir(),'casas-'))
const lienzo=new EventTarget(),red=new EventTarget(),mats={},pedidos=[],citas=[]
let hayRed=true
globalThis.document={getElementById:()=>lienzo}
globalThis.addEventListener=red.addEventListener.bind(red)
globalThis.createImageBitmap=async()=>({width:32,height:256,close(){this.width=this.height=0}})
globalThis.OffscreenCanvas=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
globalThis.fetch=async u=>{pedidos.push(u);if(!hayRed)throw Error('sin red');return new Response(await readFile(new URL(u.split('?')[0],dist)))}
globalThis.agregar=(k,_,o)=>mats[k]=new T.MeshPhongMaterial(o)
const {setTimeout:esperar,warn}={setTimeout:globalThis.setTimeout,warn:console.warn},un=ms=>new Promise(r=>esperar(r,ms))
try{
 const fuente=(await readFile(new URL('casasPopulares.js',dist),'utf8')).replace("({addMat}=await import('./render.js'));({calle}=await import('./casasCalle.js'))",'addMat=globalThis.agregar').replaceAll("'./","'"+dist)
 const archivo=join(tmp,'casas.mjs');await writeFile(archivo,fuente)
 const casas=await import(pathToFileURL(archivo)),id='-25_57'
 await casas.prepararCelda(id);casas.materialesFamilia(T,mats)
 const t=mats.carpinteria.map,s={uniforms:{},fragmentShader:''};mats.pielPopular.onBeforeCompile(s,{})
 const p=s.uniforms.pieles.value,puestas=()=>[t.version>0&&t.image.width>0,p.version>0&&p.image.data?.length>0]
 assert.deepEqual(puestas(),[true,true])
 t.onUpdate(t);p.onUpdate(p);assert.equal(t.image.width,0,'subidas, se sueltan')
 // Desde aquí las citas se anotan en vez de esperar de verdad.
 globalThis.setTimeout=(f,ms)=>{if(ms<1000)return esperar(f,ms);citas.push([f,ms]);return citas.length};console.warn=()=>{}
 hayRed=false;pedidos.length=0
 lienzo.dispatchEvent(new Event('webglcontextrestored'));await un(20)
 assert.deepEqual(puestas(),[false,false]);assert.equal(t.version,0,'no se sube una imagen ya soltada')
 assert.equal(pedidos.length,1,'sin red falla una y espera: no se piden todas');assert.deepEqual(citas.map(c=>c[1]),[5000])
 for(const ms of [15000,45000,60000,60000]){citas.at(-1)[0]();await un(5);assert.equal(citas.at(-1)[1],ms)}
 assert.equal(pedidos.length,5)
 // Vuelve la red: se reponen todas, una vez cada una.
 hayRed=true;pedidos.length=0;red.dispatchEvent(new Event('online'));await un(60)
 assert.deepEqual(puestas(),[true,true]);assert.equal(new Set(pedidos).size,pedidos.length)
 const n=pedidos.length;red.dispatchEvent(new Event('online'));await un(20);assert.equal(pedidos.length,n,'sin nada pendiente no pide')
 // Una falla del servidor sin cambio de red: la cita la repone.
 t.onUpdate(t);p.onUpdate(p);hayRed=false;citas.length=0
 lienzo.dispatchEvent(new Event('webglcontextrestored'));await un(20);hayRed=true;citas.at(-1)[0]();await un(60)
 assert.deepEqual(puestas(),[true,true])
 // Uno que falla siempre (un archivo roto en el servidor) no deja sin turno a los que van detrás.
 const todas=[mats.carpinteria.map,mats['carpinteria-calle'].map,p],vivas=()=>todas.filter(x=>x.version>0&&(x===p?p.image.data?.length>0:x.image.width>0)).length,pedir=globalThis.fetch
 for(const x of todas)x.onUpdate?.(x)
 let roto=null
 globalThis.fetch=async u=>{roto??=u;if(u===roto){pedidos.push(u);throw Error('404')}return pedir(u)}
 pedidos.length=citas.length=0
 lienzo.dispatchEvent(new Event('webglcontextrestored'));await un(30)
 assert.equal(vivas(),0);assert.equal(pedidos.length,1)
 citas.at(-1)[0]();await un(80)
 assert.equal(vivas(),2,'los dos de atrás vuelven')
 const van=citas.length;pedidos.length=0;citas.at(-1)[0]();await un(20)
 assert.deepEqual(pedidos,[roto],'después sólo se insiste con el roto');assert.equal(citas.length,van+1);assert.equal(citas.at(-1)[1],15000)
 globalThis.fetch=pedir;citas.at(-1)[0]();await un(40);assert.equal(vivas(),3)
 console.log('Láminas y pieles de casas · se reponen al volver la red o en el siguiente intento, sin ráfagas')
}finally{globalThis.setTimeout=esperar;console.warn=warn;await rm(tmp,{recursive:true,force:true})}
