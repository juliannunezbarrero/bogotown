// node source/prueba_volumen.mjs
// Efectos, ambiente y música por separado: cada canal baja sólo lo suyo, al instante, y queda guardado.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const caja=new Map()
globalThis.localStorage={getItem:k=>caja.get(k)??null,setItem:(k,v)=>caja.set(k,String(v))}
const contexto=()=>({destination:{},createGain(){return {gain:{value:1},connect(a){this.a=a}}}})
const v=await import('../dist/volumen.js'),ac=contexto(),limite={}
const e=v.canal(ac,'efectos'),a=v.canal(ac,'ambiente',limite),m=v.canal(ac,'musica',limite)
assert.equal(e.a,ac.destination);assert.equal(a.a,limite);assert.equal(v.canal(ac,'efectos'),e,'una ganancia por canal y destino')
assert.deepEqual([e,a,m].map(q=>q.gain.value),[1,1,1],'sin tocar nada suena como siempre')
v.silenciarCanal('musica');assert.deepEqual([e,a,m].map(q=>q.gain.value),[1,1,0])
v.ponerVolumen('ambiente',.4);assert.deepEqual([e,a,m].map(q=>q.gain.value),[1,.4,0])
v.silenciarCanal('ambiente');v.silenciarCanal('ambiente');assert.equal(a.gain.value,.4,'al activarlo vuelve a donde estaba')
v.ponerVolumen('efectos',0);assert.equal(v.canalMudo('efectos'),true);v.silenciarCanal('efectos');assert.equal(e.gain.value,1,'desde cero, activar sí suena')
assert.equal(v.canal(contexto(),'musica').gain.value,0,'lo que nace después respeta lo elegido')
const otra=await import('../dist/volumen.js?otra');assert.deepEqual(otra.CANALES.map(otra.volumen),[1,.4,0])
caja.set('bogotown.volumen','{"efectos":{"nivel":9},"musica":3}');const mala=await import('../dist/volumen.js?mala');assert.deepEqual(mala.CANALES.map(mala.volumen),[1,1,1])
// Nada se salta los canales: a la salida sólo llega el límite de sonidos.js.
for(const f of ['explosion.js','malabarista.js','motorAvioneta.js','paisajeSonoro.js','sonidoTerminal.js','sonidosTM.js','sonidos.js']){
 const n=(readFileSync(new URL('../dist/'+f,import.meta.url),'utf8').match(/\.connect\(\w+\.destination\)/g)||[]).length
 assert.equal(n,f==='sonidos.js'?1:0,f+' va directo a la salida')
}
console.log('volumen: canales, silencio, guardado y nada por fuera')
