// node source/prueba_iconosMapa.mjs
// Cada tipo de lugar tiene su ícono; en el minimapa quedan derechos y a la vista, y el tejo se puede buscar y visitar.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pintarIcono,iconoMini,empezarIconos,iconosTorcidos} from '../dist/cartografia.js'
import {puertaTejo} from '../dist/tejoPuerta.js'
const [,X,Z]=readFileSync(new URL('../dist/tejo.js',import.meta.url),'utf8').match(/export const CALLE=\{x:(-?[\d.]+),z:(-?[\d.]+)/).map(Number),CALLE={x:X,z:Z}
const lienzo=()=>{const pasos=[];return new Proxy({pasos},{get:(o,k)=>k in o?o[k]:(...a)=>{pasos.push([k,...a])},set:(o,k,v)=>{pasos.push([k,v]);return true}})}
const TIPOS=['tejo','arma','llave','camiseta','casa'],firmas=new Set()
for(const t of TIPOS){const g=lienzo();pintarIcono(g,t,50,60,'#39404a');firmas.add(JSON.stringify(g.pasos))
 // Todo cabe en el círculo.
 for(const [k,x,y] of g.pasos)if(k==='moveTo'||k==='lineTo')assert.ok(Math.hypot(x,y)<9.6,t+' se sale: '+x+','+y)
 assert.equal(g.pasos.filter(q=>q[0]==='save').length,g.pasos.filter(q=>q[0]==='restore').length,t+': save y restore parejos')}
assert.equal(firmas.size,TIPOS.length,'ninguno se repite')
const tinta=c=>{const g=lienzo();pintarIcono(g,'casa',0,0,c);return g.pasos.filter(q=>q[0]==='fillStyle')[1][1]}
assert.equal(tinta('#ff6a2b'),'#fff');assert.notEqual(tinta('#f2b81c'),'#fff','sobre claro va oscuro')
// Todo local que declara ícono usa uno que existe.
for(const f of ['armeria','economia','ropa','casas','tejoPuerta']){
 const usa=[...readFileSync(new URL('../dist/'+f+'.js',import.meta.url),'utf8').matchAll(/icono:'(\w+)'/g)].map(m=>m[1])
 assert.ok(usa.length&&usa.every(t=>TIPOS.includes(t)),f+': '+usa)}
// Minimapa: dentro, ícono; en el borde, flecha; a más de 600 m, nada.
const p={x:0,z:0},pinta=(x,a=0)=>{const g=lienzo();empezarIconos(a);iconoMini(g,p,x,0,2,'#f2b81c','tejo');return g.pasos}
assert.ok(pinta(20,.7).some(q=>q[0]==='rotate'&&q[1]===.7),'contrarresta el giro');assert.ok(!iconosTorcidos(.75)&&iconosTorcidos(1)&&!iconosTorcidos(.7+2*Math.PI))
assert.ok(pinta(200).length>0);assert.ok(!iconosTorcidos(3),'una flecha no obliga a repintar');assert.equal(pinta(700).length,0)
// El tejo: un punto que se busca por su nombre y deja en la entrada.
const puerta=puertaTejo({T:null,scene:null,altura:()=>0}),[q]=puerta.puntos()
assert.ok(q.icono==='tejo'&&/tejo/.test(q.buscar));const [via,x,z]=q.entrada
assert.ok(via&&x===CALLE.x&&z===CALLE.z,'se llega donde sale la cancha');assert.ok(puerta.cerca({x,z,seat:null}),'desde ahí ya se puede entrar')
console.log('Íconos en orden:',TIPOS.join(', '))
