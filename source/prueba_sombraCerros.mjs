// Los cerros tapan el sol: a qué hora le llega a cada lado de la ciudad.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
globalThis.fetch=async u=>new Response(await readFile(new URL('../dist/'+String(u).replace(/^.*?ciudad/,'ciudad').split('?')[0],import.meta.url)))
const {cargarRelieve,cargarPagina,lejana}=await import('../dist/relieve.js')
const {relojSolar}=await import('../dist/cielo.js')
const {sombraCerros,techoSombra,uniformsCerros}=await import('../dist/sombraCerros.js')
await cargarRelieve()
const reloj=relojSolar(T),montana=sombraCerros(T)
const sol=(h,x,z,y=2)=>{reloj.fijar(h);montana.actualizar(reloj.rumbo);return montana.solEn({x,z,y:lejana(x,z)+y})}
// Moverse carga una página de detalle, sin cambiar el relieve de 48 m.
sol(16,0,0)
const mapa=uniformsCerros.techoCerros.value,version=mapa.version
await cargarPagina(0,653)
sol(16,0,653)
assert.equal(mapa.version,version,'no volver a subir la sombra al cargar una página')
await cargarRelieve()
sol(16,0,653)
assert.equal(mapa.version,version+1,'actualizar si cambia el relieve base')
sol(7,0,653)
assert.equal(mapa.version,version+2,'actualizar al cambiar la hora')
// Al pie del cerro el sol llega después que en la sabana.
assert.equal(sol(6.5,700,2000),0,'A las 6:30 el cerro tapa el oriente')
assert.ok(sol(6.5,-4500,4300)>.999,'A las 6:30 ya hay sol en el occidente')
assert.equal(sol(7.5,700,2000),1,'A las 7:30 el sol ya pasó el cerro')
assert.ok(sol(6.5,700,2000,400)>.99,'Lo muy alto recibe el sol antes que la calle')
// La tarde, el mediodía y la hora inicial quedan como estaban en lo plano.
for(const h of [9,12,16,17])for(const [x,z] of [[5,-141],[700,2000],[-9852,2501],[-1200,9800]])assert.equal(sol(h,x,z),1,h+' h')
// De noche nadie recibe sol, ni los cerros.
for(const h of [0,5.5,6,18,22])assert.equal(sol(h,-4500,4300,900),0,h+' h')
// El aire hacia el sol está a la sombra antes de que lo esté la cámara.
reloj.fijar(6.5);montana.actualizar(reloj.rumbo)
const borde={x:-700,z:2200,y:lejana(-700,2200)+60}
assert.ok(montana.solEn(borde)>.9&&montana.aireEn(borde)<.7)
// Un muro de 100 m con el sol a 45° sombrea unos 100 m y nada del otro lado.
const suelo=new Float32Array(701*1056)
for(let j=0;j<1056;j++)suelo[j*701+300]=100
const techo=techoSombra(suelo,new T.Vector3(1,1,0).normalize()),fila=500*701
assert.ok(techo[fila+299]>45&&techo[fila+298]>0&&techo[fila+297]<0&&techo[fila+301]<0)
const C=T.ShaderChunk
assert.match(C.lights_pars_begin,/vSobreCerro\);/);assert.match(C.shadowmap_vertex,/vSobreCerro=sobreCerro/)
console.log('Sombra de los cerros: amanecer, tarde, noche y borde verificados.')
