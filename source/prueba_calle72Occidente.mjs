// Comprueba que las piezas se dibujen sólo en su celda y no sustituyan predios.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {fachadas,andenes,celdasCalle72Occidente,cebrasCali72,despejarCentroCali72,rayaEnCajaCali72,cajasCali72,arbolEnSeparadorCali72} from '../dist/calle72OccidenteDatos.js'
import {dibujar,sustituye,ciclorutaPintada} from '../dist/calle72Occidente.js'

const caras=[],b={face:(...args)=>caras.push(args)}
fachadas.prueba=[{id:1,a:[0,0],b:[2,0],alto:3,color:'#ffffff'}]
andenes.prueba=[{puntos:[[0,0],[0,2],[2,2],[2,0]],color:'#888888'}]
assert.equal(sustituye(1,'prueba'),false)
assert.equal([...dibujar(b,{id:'otra'},2)].length,0)
assert.equal([...dibujar(b,{id:'prueba'},2)].length,2)
assert.equal(caras.length,2)
assert.deepEqual(caras[0][1][2],[2,3,0])
assert.equal(caras[1][1].length,4)
assert.ok(celdasCalle72Occidente.has('-24_4'))
assert.ok(ciclorutaPintada(-6169.9,878.6,-6168.9,854.1))
assert.ok(ciclorutaPintada(-6168.9,854.1,-6169.9,878.6))
assert.ok(!ciclorutaPintada(-6168.9,854.1,-6166.8,812.3))
caras.length=0
assert.equal([...dibujar(b,{id:'-24_4'},2)].length,8)
assert.equal(cebrasCali72.length,6,'tres accesos, dos calzadas cada uno')
assert.equal(caras.length,60,'dos cajas y las rayas de los seis tramos')
assert.ok(caras.every(([m,p])=>m==='paint'&&p.length===4&&p.every(q=>q[1]===.208||q[1]===.203)))
assert.ok(caras.every(([,p])=>(p[1][2]-p[0][2])*(p[2][0]-p[0][0])-(p[1][0]-p[0][0])*(p[2][2]-p[0][2])>0),'pintura visible desde arriba')
assert.equal(cajasCali72.length,2)
assert.ok(cajasCali72[0][1][0]<cajasCali72[1][0][0],'las dos calzadas tienen cajas separadas')
assert.ok(rayaEnCajaCali72(-6192,849,-6192,853),'quita rayas que entren en la primera caja')
assert.ok(rayaEnCajaCali72(-6177,854,-6177,858),'quita rayas que entren en la segunda caja')
assert.ok(!rayaEnCajaCali72(-6185,860,-6185,865),'mantiene libre el espacio entre cajas')
assert.ok(!rayaEnCajaCali72(-6205,845,-6205,849),'conserva rayas fuera del cruce')
caras.length=0
assert.equal([...dibujar(b,{id:'-24_4'},0)].length,0)
const celda=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/-24_4.bin',import.meta.url))))
assert.ok(celda[5].filter(([tipo,x,z])=>tipo===1&&x> -62100&&x< -61500&&z>8400&&z<8900).length>=4,'el cruce conserva sus semáforos')
celda[4]=celda[4].map(r=>r.map(([x,z])=>[x/10,z/10]))
celda[5]=celda[5].map(([t,x,z])=>[t,x/10,z/10])
const bordes=celda[4].length,nodos=celda[5].length
despejarCentroCali72(celda)
assert.equal(celda[4].length,bordes-1,'quita sólo el andén central')
assert.equal(celda[5].length,nodos,'conserva los semáforos de los accesos')
assert.ok(arbolEnSeparadorCali72(-6184.5,853))
assert.ok(arbolEnSeparadorCali72(-6167.1,867.3))
assert.ok(!arbolEnSeparadorCali72(-6159.3,890),'conserva árboles de la esquina')
delete fachadas.prueba
delete andenes.prueba
