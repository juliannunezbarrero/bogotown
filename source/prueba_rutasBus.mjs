// node source/prueba_rutasBus.mjs
// Letreros del SITP: cada bus lleva una ruta que de verdad pasa por su avenida y en su sentido.
import assert from 'node:assert/strict'
import {candidatoBus,cargarRutas,hayRutas,rutaEn} from '../dist/rutasBus.js'
import {letreros,tramos} from '../dist/rutasBusDatos.js'

assert.equal(rutaEn('Avenida Carrera 15',100,0,0,-1),null,'Sin datos no se inventa una ruta')
const bus={propia:['B906','Toberín']},acepta=(_,s)=>s.permitido
const tramo=(nombre,permitido=true)=>({s:{nombre,permitido,a:{x:110,z:-580},b:{x:110,z:-620},u:0,v:-1}})
const con=tramo('Avenida Carrera 15'),sin=tramo('Avenida sin datos'),extra={...con,extra:true},otro=tramo('Calle local',false)
assert.equal(candidatoBus([con,sin],bus,acepta),1,'Sin datos se mantiene el orden de siempre')
assert.equal(con.s.conRuta,undefined)
assert.equal(cargarRutas(),false)
for(let i=0;i<50&&!cargarRutas();i++)await new Promise(r=>setTimeout(r,10))
assert.ok(cargarRutas()&&hayRutas())

// Datos: letreros legibles y tramos con índice y puntos completos.
assert.ok(letreros.length>300)
for(const [codigo,destino] of letreros){
 assert.match(codigo,/^[A-Z]\d{2,3}[A-Z]?$/)
 assert.ok(destino.length>2&&destino.length<30&&!/\|/.test(destino),destino)
}
for(const [via,lista] of Object.entries(tramos))for(const t of lista){
 assert.ok(letreros[t[0]]&&t.length>=5&&t.length%2===1&&t.every(Number.isInteger),via)
}

const todas=(...a)=>new Set(Array.from({length:24},(_,i)=>rutaEn(...a,i)?.join(' ')))
// En la 15 con 93 se sube hacia el norte: las rutas que llevan los buses del núcleo pasan por ahí.
const quince=todas('Avenida Carrera 15',110,-600,0,-1)
assert.ok(quince.size>1,'La semilla reparte entre varias')
assert.ok(quince.has('B906 Toberín')&&quince.has('C134 Tibabuyes'),[...quince].join(', '))
// La Séptima es del dual. Hacia el sur va al ElDorado o al 20 de Julio; hacia el norte, a la 107A o la 134.
const sur=todas('Avenida Carrera 7',1170,900,0,1),norte=todas('Carrera 7',1170,900,0,-1)
assert.ok(sur.has('K86 Portal ElDorado')&&norte.has('M86 Calle 107A')&&norte.has('M82 Calle 134'))
assert.ok(![...sur].some(r=>norte.has(r)),'Cada sentido tiene sus letreros')
// Donde no pasa ninguna no hay letrero.
assert.equal(rutaEn('Avenida Carrera 7',-9000,-15000,0,-1),null)
assert.equal(rutaEn('Calle inventada',0,0,0,1),null)
console.log('Rutas del SITP ·',letreros.length,'letreros en',Object.keys(tramos).length,'avenidas · la 15 al norte:',[...quince].join(', '))

assert.equal(candidatoBus([con,sin],bus,acepta),0,'Con datos se prefiere la ruta conocida')
assert.equal(candidatoBus([sin,extra,otro],bus,acepta),0,'Sin coincidencias el bus sigue circulando en su corredor')
assert.equal(candidatoBus([extra,otro],bus,acepta),-1,'Se respetan las exclusiones originales')
