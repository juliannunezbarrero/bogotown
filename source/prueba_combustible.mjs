// Prueba unitaria para el sistema de combustible, consumo, gasolineras y sonidos de repostaje.
import assert from 'node:assert/strict'
import {especificacionCombustible,asegurarCombustible,consumirCombustible,porcentajeCombustible,esTableroModerno,GASOLINERAS,MONTOS_TANQUEO} from '../dist/combustible.js'
import {auditarGasolineras} from './calcular_isleros.mjs'
import {sonidos} from '../dist/sonidos.js'

assert.ok(GASOLINERAS.length>=40,'deben existir las gasolineras reales del mapa')
assert.equal(GASOLINERAS.length,53,'deben estar las 53 gasolineras del mapa')
assert.ok(GASOLINERAS.some(g=>g.marca==='Primax'&&Math.hypot(g.x-1165,g.z-909.8)<10),'debe incluir la Primax de Cra. 7 con Cl. 85')
assert.equal(esTableroModerno({sport:true}),false,'Ferrari debe usar aguja E/F analógica')
assert.equal(esTableroModerno({real:'logan2'}),false,'Logan debe usar aguja E/F analógica')
assert.equal(esTableroModerno({real:'modely'}),true,'Tesla Model Y debe usar medidor digital %')
assert.equal(esTableroModerno({real:'corollacross'}),true,'Corolla Cross debe usar medidor digital %')
assert.deepEqual(MONTOS_TANQUEO,[1000,5000,10000])

const picanto={real:'picanto3',x:0,z:0,salud:100}
const hilux={real:'hilux8',x:0,z:0,salud:100}
const bus={real:'padron',x:0,z:0,salud:100}
assert.ok(especificacionCombustible(picanto).tanque<especificacionCombustible(hilux).tanque,'Hilux debe tener tanque mayor que Picanto')
assert.ok(especificacionCombustible(hilux).tanque<especificacionCombustible(bus).tanque,'Bus debe tener tanque mayor que Hilux')
asegurarCombustible(picanto);asegurarCombustible(hilux)
const gNormal=consumirCombustible({...hilux,combustible:50,tanque:80},10,12,.8,false)
const gTrancon=consumirCombustible({...hilux,combustible:50,tanque:80},10,2,.8,true)
const gApagado=consumirCombustible({...hilux,combustible:50,tanque:80,motorApagado:true},10,0,0,false)
assert.ok(gNormal>0&&gTrancon>0,'debe consumir combustible en marcha y en trancón')
assert.equal(gApagado,0,'con motor apagado no consume gasolina')
assert.ok(porcentajeCombustible(picanto)>0&&porcentajeCombustible(picanto)<=100)

// Verificar sonidos offline de repostaje y arranque
const param=()=>({value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(){},cancelScheduledValues(){}})
let pulsos=0
const acMock={
 state:'running',currentTime:1,sampleRate:24000,destination:{},
 createGain(){return {gain:param(),connect(d){return d},disconnect(){}}},
 createBiquadFilter(){return {type:'lowpass',frequency:param(),Q:param(),connect(d){return d}}},
 createStereoPanner(){return {pan:param(),connect(d){return d}}},
 createDelay(){return {delayTime:param(),connect(d){return d}}},
 createWaveShaper(){return {curve:null,connect(d){return d}}},
 createBuffer(ch,len,sr){return {duration:len/sr,sampleRate:sr,getChannelData:()=>new Float32Array(len)}},
 createBufferSource(){pulsos++;return {buffer:null,loop:false,loopStart:0,loopEnd:0,playbackRate:param(),connect(d){return d},start(){},stop(){}}},
 createOscillator(){pulsos++;return {type:'sine',frequency:param(),detune:param(),connect(d){return d},start(){},stop(){}}}
}
const ruidos=sonidos({contexto:()=>acMock,oyente:()=>({x:0,z:0,a:0})})
ruidos.repostar(false,.4)
ruidos.repostar(true)
ruidos.arrancar(hilux)
assert.ok(pulsos>0,'repostar y arrancar deben generar audio')

// Auditar que los 53 isleros estén despejados respecto a la geometría 3D real de cada estación
for(const g of GASOLINERAS){
 assert.ok(Number.isFinite(g.isleroX)&&Number.isFinite(g.isleroZ)&&g.mediaW>0,`datos de islero/patio incompletos en ${g.nombre}`)
}
const audit=auditarGasolineras(GASOLINERAS)
assert.equal(audit.ok,true,'todos los isleros deben quedar fuera de bombas/oficinas con despeje >= 1.0 m')
for(const r of audit.resultados){
 assert.equal(r.adentro,false,`islero dentro de obstáculo en ${r.nombre} (${r.despeje.toFixed(2)} m)`)
 assert.ok(r.despeje>=1.0,`despeje insuficiente en ${r.nombre}: ${r.despeje.toFixed(2)} m`)
 assert.ok(r.distBomba<=12.5,`islero demasiado lejos en ${r.nombre}: ${r.distBomba.toFixed(1)} m`)
}
for(const clave of ['Terpel Bosa · Sur','Terpel Avenida 68','Texaco Carrera 9','Primax Carrera 7']){
 const match=audit.resultados.filter(r=>r.nombre===clave)
 assert.ok(match.length>0&&match.every(r=>!r.adentro&&r.despeje>=1.0),`falló verificación explícita de ${clave}`)
}

console.log('OK: combustible (53 estaciones auditadas)')
