// node source/prueba_segundoPlano.mjs
// La carga avanza aunque la pestaña quede oculta y no haya cuadros; a la vista sigue yendo al ritmo de la pantalla.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
let cuadros=[]
globalThis.document={hidden:false}
globalThis.requestAnimationFrame=f=>cuadros.push(f)
const {cuadro,alCuadro}=await import('../dist/turnos.js')
const pintar=()=>{const l=cuadros;cuadros=[];for(const f of l)f(performance.now())}
const pronto=(p,ms)=>Promise.race([p.then(()=>true),new Promise(r=>setTimeout(r,ms,false))])
// A la vista espera al cuadro, y una pantalla lenta no la adelanta.
let p=cuadro()
assert.equal(await pronto(p,600),false,'sin cuadro no avanza')
pintar();assert.equal(await pronto(p,50),true)
// Oculta, trescientas pausas con trabajo pasan sin un solo cuadro.
document.hidden=true
// Con la máquina ocupada el reloj de pared engaña: se cuentan las esperas al reloj.
let relojes=0;const relojReal=globalThis.setTimeout
const contar=(f,ms,...a)=>{if(ms>=20)relojes++;return relojReal(f,ms,...a)}
globalThis.setTimeout=contar
for(let i=0;i<300;i++){const t=performance.now();while(performance.now()-t<1.1);await cuadro()}
globalThis.setTimeout=relojReal
assert.equal(relojes,0,'las pausas no esperan al reloj mientras haya trabajo')
// Sin trabajo que hacer no se queda dando vueltas.
let vueltas=0;const fin=performance.now()+400
while(performance.now()<fin){await cuadro();vueltas++}
assert.ok(vueltas<2500,'sólo falta la red: '+vueltas+' vueltas')
// Si se oculta con un cuadro ya pedido, ese también sale. Y una sola vez.
document.hidden=false;let veces=0
const q=new Promise(r=>alCuadro(()=>{veces++;r()}))
document.hidden=true;assert.equal(await pronto(q,900),true,'se ocultó mientras esperaba')
pintar();assert.equal(veces,1)
// Los pasos de la carga usan esta pausa; el juego ya abierto sigue con la pantalla.
const leer=n=>readFileSync(new URL('../dist/'+n+'.js',import.meta.url),'utf8')
for(const n of ['ciudad','hundido','cargaVial','flotaTM','transmilenio'])assert.ok(!leer(n).includes('await new Promise(requestAnimationFrame)'),n+' se detiene con la pestaña oculta')
assert.match(leer('juego'),/if\(!comprobarInicio\(\)\)alCuadro\(tick\)\n  return\n \}\n requestAnimationFrame\(tick\)/)
console.log('La carga sigue con la pestaña oculta.')
process.exit(0)
