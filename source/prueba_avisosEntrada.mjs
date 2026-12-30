// node source/prueba_avisosEntrada.mjs
// Mientras carga, los avisos de una cuadra lejana no se piden y los de una cercana llegan en la lámina pequeña. Al entrar llegan las completas.
// Los que esperaban pasan de a dos.
// En computador, lo que falle se vuelve a pedir, la pequeña y la completa, cada vez con más espera y más plazo.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
const {cargar,construirSector,mats,limpiar}=await preparar(false)
try{
 const ventana=new EventTarget(),laminas=[]
 for(const k of ['addEventListener','dispatchEvent'])globalThis[k]=ventana[k].bind(ventana)
 globalThis.document.querySelector=q=>q==='#loading'?{}:null
 const fotos=await cargar('edificiosFoto'),{addMat}=await cargar('render'),leer=globalThis.fetch
 addMat('concretoFoto','concrete_wall_004');addMat('ladrilloFoto','red_bricks_04')
 globalThis.fetch=url=>{url=url.split('?')[0];if(url.startsWith('edificios/')&&url.endsWith('.webp')){laminas.push(url);if(url.includes(id)&&fallan-->0)return Promise.resolve(new Response('',{status:503}));return Promise.resolve(new Response(new Uint8Array(40)))}return leer(url)}
 globalThis.Image=class{}
 globalThis.createImageBitmap=async()=>({width:8,height:8,close(){}})
 const esperar=globalThis.setTimeout,vencer=AbortSignal.timeout,{warn}=console,un=ms=>new Promise(r=>esperar(r,ms)),hasta=async(cond,ms=5000)=>{const fin=Date.now()+ms;while(!cond()&&Date.now()<fin)await un(2);return cond()},id='-5_-5',plazos=[],citas=[];let fallan=0
 // Las esperas largas se anotan y se cumplen de una vez.
 globalThis.setTimeout=(f,ms,...a)=>{if(ms<1000)return esperar(f,ms,...a);citas.push(ms);return esperar(f,1)}
 AbortSignal.timeout=ms=>{plazos.push(ms);return vencer.call(AbortSignal,60000)};console.warn=()=>{}
 const lejanos=['-10_-1','-10_-10','-10_0','-10_1','-10_-21'];let juntas=0,maximo=0
 for(const k of lejanos){assert.ok(await fotos.prepararFotos(k,()=>300));await construirSector(k,2,null,null,null,fotos)}
 assert.deepEqual(laminas,[],'los lejanos esperan')
 for(const [metros,antes] of [[300,[]],[40,Array(3).fill('edificios/telefono/'+id+'.webp')]]){
  laminas.length=plazos.length=citas.length=0;fallan=antes.length-1
  assert.ok(await fotos.prepararFotos(id,()=>metros))
  const g=await construirSector(id,2,null,null,null,fotos)
  if(antes.length)assert.ok(await hasta(()=>laminas.length>=antes.length),'a '+metros+' m, cargando llegan')
  else await un(20)
  assert.deepEqual(laminas,antes,'a '+metros+' m, cargando')
  if(!antes.length){g.userData.liberarLetrerosFoto();continue}
  const pequena=mats['letreros_'+id].map.image;assert.ok(pequena,'la pequeña llega aunque haya fallado')
  assert.deepEqual([citas,plazos.slice(-3)],[[5000,15000],[20000,40000,60000]])
  const abrir=globalThis.createImageBitmap;globalThis.createImageBitmap=async()=>{maximo=Math.max(maximo,++juntas);await un(15);juntas--;return {width:8,height:8,close(){}}}
  fallan=2;dispatchEvent(new Event('juego-listo'))
  assert.ok(await hasta(()=>lejanos.every(k=>mats['letreros_'+k]?.map?.image)&&mats['letreros_'+id]?.map?.image!==pequena&&laminas.filter(l=>l.includes(id)).length>=antes.length+3),'al entrar llegan las completas')
  globalThis.createImageBitmap=abrir
  for(const k of lejanos)assert.ok(mats['letreros_'+k].map.image,'llega '+k)
  assert.equal(maximo,2,'de a dos al entrar')
  laminas.splice(0,laminas.length,...laminas.filter(l=>l.includes(id)))
  assert.deepEqual(laminas,[...antes,...Array(3).fill('edificios/'+id+'.webp')],'al entrar')
  assert.notEqual(mats['letreros_'+id].map.image,pequena,'la completa releva a la pequeña')
  assert.ok(mats['letreros_'+id].map.image)
 }
 globalThis.setTimeout=esperar;AbortSignal.timeout=vencer;console.warn=warn
 console.log('Avisos: los lejanos esperan a entrar y los cercanos entran con la lámina pequeña')
}finally{await limpiar()}
