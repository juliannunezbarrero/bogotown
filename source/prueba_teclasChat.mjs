// node source/prueba_teclasChat.mjs
// Escribir en el chat o en el panel de la sala no abre el mapa ni elige destinos. Corre el oyente real de mapa.js,
// que va en captura y por eso oye la tecla antes de que el campo la detenga.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')
const mapa=leer('mapa.js'),sala=leer('multijugador.js')
const inicio=mapa.indexOf(" window.addEventListener('keydown',e=>{"),fin=mapa.indexOf('\n },true)',inicio)
assert.ok(inicio>0&&fin>inicio,'no se reconoce el oyente de teclas de mapa.js')
const trozo=mapa.slice(inicio,fin+'\n },true)'.length)

// Un campo de mentira: responde a los selectores «#padre input» y «#padre».
const campo=padre=>({
 matches:s=>s.split(',').some(q=>q.trim()===padre+' input'),
 closest:s=>s.split(',').some(q=>[padre,padre+' input'].includes(q.trim()))?{}:null
})
const CHAT=campo('#chat'),SALA=campo('#enLinea'),BUSQUEDA=campo('#atlas'),JUEGO={matches:()=>false,closest:()=>null}
function abrir(abierto=false){
 const cuenta={mapa:0,destino:0},modal={hidden:!abierto}
 let oyente
 new Function('window','modal','busqueda','$','duda','quedarme','alternar','local','elementos','panel',trozo)(
  {addEventListener(tipo,f,captura){assert.equal(tipo,'keydown');assert.equal(captura,true);oyente=f}},
  modal,BUSQUEDA,()=>({hidden:true}),{hidden:true},{onclick(){}},()=>{cuenta.mapa++;modal.hidden=!modal.hidden},()=>true,
  [{idx:0,op:{click(){cuenta.destino++}}}],{querySelectorAll:()=>[]})
 return {cuenta,tecla(target,code,key){
  const e={target,code,key,repeat:false,evitada:false,parada:false,preventDefault(){this.evitada=true},stopImmediatePropagation(){this.parada=true}}
  oyente(e);return e
 }}
}

// Los campos existen con esos nombres en multijugador.js.
assert.match(sala,/chat\.id='chat';chat\.innerHTML=`[^`]*<input /)
assert.match(sala,/panel\.id='enLinea'/)

for(const [nombre,donde] of [['chat',CHAT],['sala',SALA]])for(const abierto of [false,true]){
 const m=abrir(abierto),caso=nombre+(abierto?' con el mapa abierto':'')
 for(const [code,key] of [['KeyG','g'],['KeyG','G'],['KeyP','p'],['Digit1','1'],['Escape','Escape']]){
  const e=m.tecla(donde,code,key)
  assert.ok(!e.evitada&&!e.parada,caso+': «'+key+'» debe llegar al campo')
 }
 assert.deepEqual(m.cuenta,{mapa:0,destino:0},caso)
}
// Fuera de los campos todo sigue igual.
{
 const m=abrir()
 assert.ok(m.tecla(JUEGO,'KeyG','g').evitada);assert.equal(m.cuenta.mapa,1,'G abre el mapa')
 m.tecla(JUEGO,'Digit1','1');assert.equal(m.cuenta.destino,1,'el número elige el destino')
 m.tecla(BUSQUEDA,'KeyG','g');assert.equal(m.cuenta.mapa,1,'la G se escribe en el buscador')
 m.tecla(BUSQUEDA,'Escape','Escape');assert.equal(m.cuenta.mapa,2,'Esc cierra el mapa desde el buscador')
}
console.log('Escribir en el chat y en la sala no abre el mapa; G, números y Esc siguen igual fuera de ahí.')
