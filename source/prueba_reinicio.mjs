// node source/prueba_reinicio.mjs
// Al caer se sigue con una tecla, sin esperar, y si había misión se puede repetir ahí mismo. En línea se espera lo de siempre.
import assert from 'node:assert/strict'
globalThis.localStorage={getItem:()=>null,setItem(){}}
const nodo=()=>({style:{},dataset:{},hijos:[],classList:{add(){},remove(){},toggle(){}},setAttribute(){},q:{},hidden:false,
 appendChild(o){this.hijos.push(o)},querySelector(s){return this.q[s]??=nodo()},focus(){document.activeElement=this}})
const teclado=new Set();let ahora=0,citas=[]
Object.assign(globalThis,{document:{createElement:nodo,head:nodo(),body:nodo(),activeElement:null},requestAnimationFrame:f=>f(),
 addEventListener:(t,f)=>t==='keydown'&&teclado.add(f),removeEventListener:(t,f)=>teclado.delete(f),
 setTimeout:(f,ms)=>{const c={f,en:ahora+ms};citas.push(c);return c},clearTimeout:c=>{citas=citas.filter(q=>q!==c)}})
performance.now=()=>ahora
const pasar=ms=>{ahora+=ms;for(const c of citas.filter(q=>q.en<=ahora)){citas=citas.filter(q=>q!==c);c.f()}}
const oprimir=(code,mas={})=>{const e={code,preventDefault(){},stopImmediatePropagation(){e.parada=true},...mas};for(const f of [...teclado])f(e);return e}
const {salud}=await import('../dist/salud.js')
function caer({mision=null,pronto}={}){
 citas=[];teclado.clear()
 const r=[],s=salud({hud:nodo(),say(){},p:{},alCaer:()=>r.push('cae'),alMorir:()=>r.push('sigue'),reintento:()=>mision,alReintentar:()=>r.push('repite'),pronto})
 s.dañar(999,'x');assert.equal(s.muerto,true);assert.deepEqual(r,['cae']);return {r,s}
}
// La tecla con la que se venía no se salta la pantalla; después basta una, y sólo cuenta una vez.
{const {r,s}=caer();assert.ok(oprimir('Space').parada,'caído no salta');assert.deepEqual(r,['cae'])
 pasar(700);oprimir('Space',{repeat:true});assert.deepEqual(r,['cae']);oprimir('Space');assert.deepEqual(r,['cae','sigue']);assert.equal(s.vida,100);assert.equal(s.muerto,false)
 assert.equal(teclado.size,0);oprimir('Space');pasar(9999);assert.deepEqual(r,['cae','sigue'])}
// Sin tocar nada sigue sola, igual que antes.
{const {r}=caer();pasar(2599);assert.deepEqual(r,['cae']);pasar(2);assert.deepEqual(r,['cae','sigue'])}
// Con misión: R o Espacio la repiten, Esc sigue sin ella, y hay más tiempo para escoger.
for(const [tecla,fin] of [['KeyR','repite'],['Space','repite'],['Enter','repite'],['Escape','sigue']]){const {r}=caer({mision:'Mensajero'});pasar(3000);assert.deepEqual(r,['cae']);oprimir(tecla);assert.deepEqual(r,['cae',fin],tecla)}
{const {r}=caer({mision:'Mensajero'});pasar(9001);assert.deepEqual(r,['cae','sigue'])}
{const {r}=caer();pasar(700);oprimir('KeyR');assert.deepEqual(r,['cae'],'sin misión R no hace nada aquí');oprimir('KeyW');assert.deepEqual(r,['cae'])}
// En línea no se vuelve antes que los demás.
{const {r}=caer({pronto:()=>2500});pasar(2400);oprimir('Space');assert.deepEqual(r,['cae']);pasar(150);oprimir('Space');assert.deepEqual(r,['cae','sigue'])}
console.log('reinicio: una tecla, misión repetida, espera en línea y vuelta sola')
