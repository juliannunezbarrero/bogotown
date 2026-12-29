// Prueba unitaria para la ficha de marca, modelo y logo SVG de vehículos.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {datosFichaVehiculo} from '../dist/fichaVehiculo.js'

const __dirname=path.dirname(fileURLToPath(import.meta.url))
const carsSrc=fs.readFileSync(path.resolve(__dirname,'../dist/cars.js'),'utf8')
const bloquePerfiles=carsSrc.slice(carsSrc.indexOf('export const perfilesCarro=['),carsSrc.indexOf('const busesTrafico=['))
const clavesReales=[...bloquePerfiles.matchAll(/'([a-z0-9]+)',\d+\]/g)].map(m=>m[1])
assert.ok(clavesReales.length>=35,'debe detectar los modelos de perfilesCarro')

for(const clave of clavesReales){
 const f=datosFichaVehiculo({real:clave})
 assert.ok(f&&f.marca&&f.modelo&&f.logo.includes('<svg'),`ficha incompleta para ${clave}`)
}
assert.equal(datosFichaVehiculo({sport:true}).modelo,'458 Italia')
assert.equal(datosFichaVehiculo({real:'modely'}).marca,'T E S L A')
assert.equal(datosFichaVehiculo({tm:true}).marca,'TransMilenio')

console.log(`OK: fichaVehiculo (${clavesReales.length} modelos verificados)`)
