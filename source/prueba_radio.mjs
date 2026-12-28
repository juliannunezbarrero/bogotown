import assert from 'node:assert/strict'
import {EMISORAS,tieneRadio,emisoraParaVehiculo,quitarId3,radioColombia} from '../dist/radio.js'

const nombresEsperados=[
 'Tropicana Bogotá',
 'Candela Estéreo',
 'El Sol Bogotá',
 'La Mega Bogotá',
 'La Kalle',
 'Radiónica',
 'Blu Radio',
 'Caracol Radio'
]

// 1. Catálogo de 8 emisoras bogotanas con HTTPS, teclas 1-8 y logos SVG inline.
assert.equal(EMISORAS.length,8)
assert.deepEqual(EMISORAS.map(e=>e.nombre),nombresEsperados)
for(let i=0;i<EMISORAS.length;i++){
 const e=EMISORAS[i]
 assert.equal(e.tecla,i+1)
 assert.match(e.dial,/^\d+(\.\d)? FM$/)
 assert.ok(e.urls.length>=1&&e.urls.every(u=>u.startsWith('https://')),`URLs HTTPS requeridas en ${e.nombre}`)
 assert.ok(e.logo.startsWith('<svg ')&&e.logo.includes('viewBox="0 0 64 64"')&&e.logo.endsWith('</svg>'),`Logo SVG inválido en ${e.nombre}`)
 assert.ok(!e.logo.includes('http'),`El logo de ${e.nombre} no debe depender de recursos externos`)
}

// 2. Vehículos compatibles con radio (sin TransMilenio ni SITP).
assert.equal(tieneRadio(null),false)
assert.equal(tieneRadio({ride:true,tipo:'bike'}),false)
assert.equal(tieneRadio({ride:true,tipo:'moto'}),false)
assert.equal(tieneRadio({avion:true}),false)
assert.equal(tieneRadio({tm:true}),false)
assert.equal(tieneRadio({bus:{servicio:'zonal'}}),false)
assert.equal(tieneRadio({bus:{servicio:'dual'}}),false)
assert.equal(tieneRadio({bus:{}}),false)
assert.equal(tieneRadio({taxi:true}),true)
assert.equal(tieneRadio({suv:true}),true)
assert.equal(tieneRadio({sport:true}),true)
assert.equal(tieneRadio({bus:{servicio:'intermunicipal'}}),true)

// 3. Selección contextual por vehículo y hora del día.
const vistasMañana=new Set()
for(const placa of ['VFR 307','KRY 416','DMP 893','JWN 932','LHN 135','MSL 825','KVM 052','NRM 870']){
 for(const h of [6,7.5,10]){
  const idx=emisoraParaVehiculo({taxi:true,num:placa},h)
  assert.ok(idx===6||idx===7,`Un taxi a las ${h} h debe sintonizar noticias (Blu o Caracol), dio ${idx}`)
  vistasMañana.add(idx)
 }
}
assert.equal(vistasMañana.size,2,'Las placas distintas deben alternar entre Blu Radio y Caracol Radio')

for(const placa of ['VFR 307','KRY 416','DMP 893','JWN 932']){
 const idxTarde=emisoraParaVehiculo({taxi:true,num:placa},15)
 assert.ok([0,1,2].includes(idxTarde),`Un taxi en la tarde debe sintonizar música tropical/salsa, dio ${idxTarde}`)
 const idxSport=emisoraParaVehiculo({sport:true,num:placa},15)
 assert.ok([3,5].includes(idxSport),`Un deportivo debe sintonizar La Mega o Radiónica, dio ${idxSport}`)
}

// 4. Utilidad quitarId3 para segmentos AAC de Radiónica.
const aacPuro=new Uint8Array([0xff,0xf1,0x50,0x80,0x11,0x22]).buffer
assert.equal(quitarId3(aacPuro),aacPuro,'No debe modificar un buffer sin cabecera ID3')
const id3=new Uint8Array([0x49,0x44,0x33,0x04,0x00,0x00,0x00,0x00,0x00,0x05,1,2,3,4,5,0xff,0xf1,0xaa,0xbb])
const sinId3=new Uint8Array(quitarId3(id3.buffer))
assert.deepEqual([...sinId3],[0xff,0xf1,0xaa,0xbb],'Debe eliminar la cabecera ID3v2 completa')

// 5. Flujo completo de radioColombia con mocks offline.
function crearAudioMock({nativoHls=false}={}){
 const instancia={
  preload:'',volume:1,src:'',reproducciones:[],pausas:0,cargadas:0,
  onplaying:null,onerror:null,onwaiting:null,onstalled:null,
  canPlayType(t){return nativoHls&&t==='application/vnd.apple.mpegurl'?'maybe':''},
  play(){instancia.reproducciones.push(instancia.src);return Promise.resolve()},
  pause(){instancia.pausas++},
  load(){instancia.cargadas++},
  removeAttribute(n){if(n==='src')instancia.src=''}
 }
 return instancia
}

let audiosCreados=0,ultimoAudio=null,sonidoActivo=false,activaciones=0
const r=radioColombia({
 crearAudio:()=>{audiosCreados++;return ultimoAudio=crearAudioMock()},
 activarSonido:()=>{activaciones++;sonidoActivo=true;r.sincronizar(true)},
 puedeSonar:()=>sonidoActivo
})

const taxiMañana={taxi:true,num:'VFR 307'}
const deportivo={sport:true,num:'F458'}
assert.equal(audiosCreados,0,'Carga diferida: no debe crear <audio> antes de encender')

// Encender mientras el sonido está silenciado debe activar sonido y sintonizar sin doble reproducción.
r.alternar(taxiMañana,7.5)
assert.equal(activaciones,1)
assert.equal(audiosCreados,1)
assert.ok([6,7].includes(r.estadoActual().indice))
assert.equal(ultimoAudio.reproducciones.length,1,'No debe duplicar play() al activar el sonido')
ultimoAudio.onplaying?.()
assert.equal(r.estadoActual().estado,'vivo')

// Apagar con alternar (R).
r.alternar(taxiMañana,7.5)
assert.equal(r.estadoActual().encendida,false)
assert.equal(r.estadoActual().estado,'apagada')
assert.equal(ultimoAudio.src,'')

// Elegir emisora específica y recordar por vehículo al cambiar.
r.elegir(3,deportivo)
assert.equal(r.estadoActual().indice,3)
assert.equal(deportivo.emisora,3)
assert.equal(ultimoAudio.src,EMISORAS[3].urls[0])

// Salir a pie pausa/detiene stream pero mantiene preferencia encendida.
r.actualizarVehiculo(null,7.5)
assert.equal(r.estadoActual().encendida,true)
assert.equal(ultimoAudio.src,'')

// Entrar al taxi en la mañana cambia a la emisora propia del taxi (noticias).
r.actualizarVehiculo(taxiMañana,7.5)
assert.ok([6,7].includes(r.estadoActual().indice))
assert.equal(ultimoAudio.src,EMISORAS[r.estadoActual().indice].urls[0])

// Volver al deportivo recuerda La Mega (índice 3).
r.actualizarVehiculo(deportivo,15)
assert.equal(r.estadoActual().indice,3)

// Pausa / silencio detiene y reanuda automáticamente.
sonidoActivo=false
r.sincronizar(false)
assert.equal(ultimoAudio.src,'')
sonidoActivo=true
r.sincronizar(true)
assert.equal(ultimoAudio.src,EMISORAS[3].urls[0])

// Respaldo automático de URL cuando la primaria falla, y estado sin_senal cuando fallan todas.
r.elegir(0,deportivo)
assert.equal(ultimoAudio.src,EMISORAS[0].urls[0])
ultimoAudio.onerror?.()
assert.equal(ultimoAudio.src,EMISORAS[0].urls[1],'Debe reintentar con la URL de respaldo')
ultimoAudio.onerror?.()
assert.equal(r.estadoActual().estado,'sin_senal','Si fallan todas las URLs debe marcar sin_senal')

r.apagar(true)

// 6. Ruta HLS-AAC para Radiónica sin soporte nativo de m3u8.
const fuentesCreadas=[]
const acMock={
 state:'running',
 currentTime:0,
 sampleRate:24000,
 destination:{},
 resume(){return Promise.resolve()},
 async decodeAudioData(buf){
  assert.deepEqual([...new Uint8Array(buf)],[0xff,0xf1,0x55,0x66],'Debe recibir AAC sin cabecera ID3')
  return {duration:10}
 },
 createGain(){return {gain:{value:1},connect(){return this}}},
 createBufferSource(){
  const s={buffer:null,onended:null,detenido:false,connect(n){return n},start(){},stop(){this.detenido=true}}
  fuentesCreadas.push(s)
  return s
 }
}
const peticiones=[]
const rHls=radioColombia({
 contexto:()=>acMock,
 crearAudio:()=>crearAudioMock({nativoHls:false}),
 puedeSonar:()=>true,
 pedir:async url=>{
  peticiones.push(url)
  if(url.endsWith('playlist.m3u8'))return {ok:true,status:200,text:async()=>'#EXTM3U\nchunklist_1.m3u8\n'}
  if(url.endsWith('chunklist_1.m3u8'))return {ok:true,status:200,text:async()=>'#EXTM3U\nmedia_1.aac\nmedia_2.aac\n'}
  if(url.endsWith('.aac')){
   const payload=new Uint8Array([0x49,0x44,0x33,0x04,0x00,0x00,0x00,0x00,0x00,0x02,0x01,0x02,0xff,0xf1,0x55,0x66])
   return {ok:true,status:200,arrayBuffer:async()=>payload.buffer}
  }
  throw Error('URL inesperada: '+url)
 }
})

rHls.elegir(5,deportivo)
await new Promise(res=>setTimeout(res,30))
assert.equal(rHls.estadoActual().indice,5)
assert.equal(rHls.estadoActual().estado,'vivo','Radiónica debe pasar a estado vivo tras decodificar el primer segmento')
assert.ok(peticiones.some(u=>u.endsWith('chunklist_1.m3u8')))
assert.ok(fuentesCreadas.length>=1,'Debe programar al menos un segmento AAC decodificado')
rHls.apagar(true)
assert.ok(fuentesCreadas.every(s=>s.detenido),'Al apagar debe detener todas las fuentes HLS activas')

console.log('Pruebas de radio colombiana superadas: 8 emisoras HTTPS, taxis mañana, respaldos, quitarId3 y HLS.')
