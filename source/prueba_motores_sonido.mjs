// Prueba unitaria para sonidos de motor por carro, encendido, marchas, falla y reducción de viento.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {POR_MODELO_MOTOR,perfilMotor} from '../dist/motoresSonido.js'
import {sonidos} from '../dist/sonidos.js'

const __dirname=path.dirname(fileURLToPath(import.meta.url))
const distDir=path.resolve(__dirname,'../dist')

const carsSrc=fs.readFileSync(path.join(distDir,'cars.js'),'utf8')
const bloquePerfiles=carsSrc.slice(carsSrc.indexOf('export const perfilesCarro=['),carsSrc.indexOf('const busesTrafico=['))
const clavesReales=[...bloquePerfiles.matchAll(/'([a-z0-9]+)',\d+\]/g)].map(m=>m[1])
assert.ok(clavesReales.length>=35,'debe detectar los modelos de perfilesCarro')

for(const clave of clavesReales){
 assert.ok(POR_MODELO_MOTOR[clave],`falta mapeo de sonido para modelo ${clave}`)
 const p=perfilMotor({real:clave})
 assert.ok(p&&p.familia,`perfilMotor inválido para ${clave}`)
 if(p.archivo){
  const ruta=path.resolve(distDir,p.archivo)
  assert.ok(fs.existsSync(ruta),`falta archivo de audio ${p.archivo}`)
  assert.ok(fs.statSync(ruta).size>2000,`archivo de audio vacío ${p.archivo}`)
 }
}
assert.equal(perfilMotor({sport:true}).familia,'sport')
assert.equal(perfilMotor({tipo:'moto'}).familia,'moto')
assert.equal(perfilMotor({real:'modely'}).electrico,true)
assert.equal(perfilMotor({real:'modely'}).marchas,false)
assert.equal(perfilMotor({real:'hilux8'}).familia,'diesel')
assert.equal(perfilMotor({real:'desconocido_xyz'}).familia,'sedan')

// Verificar ejecución offline de sonidos.js (encendido, marchas, falla y eléctrico)
const param=()=>({value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(){},cancelScheduledValues(){}})
let pulsosCreados=0
const acMock={
 state:'running',currentTime:1,sampleRate:24000,destination:{},
 createGain(){return {gain:param(),connect(d){return d},disconnect(){}}},
 createBiquadFilter(){return {type:'lowpass',frequency:param(),Q:param(),connect(d){return d}}},
 createStereoPanner(){return {pan:param(),connect(d){return d}}},
 createDelay(){return {delayTime:param(),connect(d){return d}}},
 createWaveShaper(){return {curve:null,connect(d){return d}}},
 createBuffer(ch,len,sr){return {duration:len/sr,sampleRate:sr,getChannelData:()=>new Float32Array(len)}},
 createBufferSource(){pulsosCreados++;return {buffer:null,loop:false,loopStart:0,loopEnd:0,playbackRate:param(),connect(d){return d},start(){},stop(){}}},
 createOscillator(){pulsosCreados++;return {type:'sine',frequency:param(),detune:param(),connect(d){return d},start(){},stop(){}}}
}
const ruidos=sonidos({contexto:()=>acMock,oyente:()=>({x:0,z:0,a:0})})
const carroTest={real:'hilux8',x:0,z:0,a:0,salud:100}
ruidos.puerta(carroTest,true)
assert.ok(pulsosCreados>0,'encendido debe generar sonido')
const pMock={seat:carroTest,x:0,z:0,a:0,v:0,steer:0}
for(let i=0;i<6;i++){acMock.currentTime+=.2;pMock.v=i*3.2;ruidos.actualizar(.2,pMock,{velocidad:0},1,false,[],false,[])}
carroTest.salud=20
acMock.currentTime+=2
ruidos.actualizar(.1,pMock,{velocidad:0},1,false,[],false,[])
carroTest.salud=0
acMock.currentTime+=2
ruidos.actualizar(.1,pMock,{velocidad:0},1,false,[],false,[])
pMock.seat={real:'modely',x:0,z:0,a:0,salud:100}
acMock.currentTime+=.2
ruidos.actualizar(.1,pMock,{velocidad:0},1,false,[],false,[])

console.log(`OK: motoresSonido (${clavesReales.length} modelos verificados)`)
