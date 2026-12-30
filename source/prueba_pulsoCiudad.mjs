// node source/prueba_pulsoCiudad.mjs. De noche hay menos gente y menos carros; de día, los de siempre.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {pulsoDe,dormirAutos} from '../dist/pulsoCiudad.js'
for(const h of [-1,undefined,6,9,12,16,17,19.5,20])assert.deepEqual(pulsoDe(h),{gente:1,autos:1},'De día no cambia nada: '+h)
let antes=1
for(let h=20;h<24;h+=.5){const q=pulsoDe(h);assert.ok(q.gente<=antes&&q.autos>=q.gente,'Se vacía sin saltos: '+h);antes=q.gente}
for(let h=0;h<24;h+=.5){const q=pulsoDe(h);assert.ok(q.gente>=.12&&q.gente<=1&&q.autos>=.18&&q.autos<=1)}
assert.ok(Math.abs(pulsoDe(23.5).gente-pulsoDe(0).gente)<.06,'La medianoche no salta')
const lista=Array.from({length:60},(_,i)=>({i,ambulancia:i===50}))
assert.equal(dormirAutos(lista,1),60);assert.ok(lista.every(q=>!q.duerme))
const noche=dormirAutos(lista,.18),quedan=new Set(lista.filter(q=>!q.duerme))
assert.ok(noche>=9&&noche<=14&&!lista[50].duerme,'Quedan '+noche)
dormirAutos(lista,.52);assert.ok([...quedan].every(q=>!q.duerme),'Quien trasnocha también circula más temprano')
// Los tres sitios que reparten carros y gente respetan la hora.
const lee=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')
assert.match(lee('transito.js'),/circulando\.has\(q\)\|\|q\.duerme/)
assert.match(lee('cars.js'),/q\.duerme\|\|cierre\.rutas/)
assert.match(lee('vida.js'),/turnoDe\(q\)>=p\.gente/)
console.log('Pulso de la ciudad:',noche,'de 60 carros en la madrugada')
