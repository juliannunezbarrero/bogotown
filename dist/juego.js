import {navegador} from './gps.js'
import {configurarVista} from './preferenciasVista.js'
import {ruedaArmas} from './ruedaArmas.js'
import {clima,climaInicial,cambiarClima,precipitacion} from './clima.js'
import {R,ritmo,FIJAS,calidadGuardada} from './nivelGrafico.js'
import {uso,claseVehiculo} from './uso.js'
import {sereno} from './luzDelDia.js'
import {precisa} from './profundidad.js'
import {principal,posicionGuardada,iniciarDeNuevo} from './principal.js'
import {tr,region} from './idioma.js'
import {offsetPuente} from './viaductos.js'
import {paradasUrbanas} from './urbana.js'
import {nombrePaso} from './desniveles.js'
import {superficiesSalto} from './salto.js'
import {accion} from './accion.js'
import {infraestructura,corte94} from './pisos.js'
import {mirada,orientar} from './mirada.js'
import {mandoListo,segun,doble,glifo} from './leyendas.js'
import {circular} from "./rodantes.js"
import {ambulancias} from './ambulancias.js'
import {anticipoTransito,transito,limpiarTransito,zonaExterior,rutaLigera,muestraLigera} from './transito.js'
import {repartirSubidas} from './subidas.js'
import {telefono} from './telefono.js'
import {insistir} from './turnos.js'
import {prepararProgramas,anticiparInicio,anticiparVariantes,puertaProgramas,filaGPU} from './prepararProgramas.js'
import {reflejar} from './metal.js'
import {interiorMapa,enMapa} from './cobertura.js'
import {sectores} from './ciudad.js'
import {preparar as prepararMuros} from './edificios.js'
import {calles} from './calles.js'
import {parqueados} from './parqueados.js'
import {crearParqueaderos} from './parqueaderos.js'
import {tocaVehiculo,calleCercana,estacionar,cabeAuto,patrullas,ejeCercano} from './espacio.js'
import {aparicion,zonaAlAzar,puntoEn} from './aparicion.js'
import {altura,cargarRelieve,cargarPagina,pendiente,asentar} from './relieve.js'
import {cerros} from './cerros.js'
import {suavizado,hour,horaLocal,cambiarAngular,lenteReferencia,enfocar,lenteActual,lighting} from './render.js'
import {cine as lenteCine,lentePara,acercarLente,toma,rezago,brazo} from './lente.js'
import {actualizarTramos,materialTela} from './tramos.js'
import {anticiparExcavacion} from './desniveles.js'
import {primero,entradaCilindro,libre as tramoLibre} from './impactos.js'
import {vida,bajarConductor,tocarPeaton,alarmaPeatones} from './vida.js'
import {perros} from './perros.js'
import {deportistas} from './deportistas.js'
import {desgaste} from './desgaste.js'
import {plano94} from './ramales94.js'
import {mapa} from './mapa.js'
import {ejesMini,nombresMini} from './cartografia.js'
import {nombreTroncal,pintarTroncal} from './viasTroncal.js'
import {iniciar,montarThree} from './chico.js'
import {T,mats,Batch,scene,camera,renderer,setup,iniciarEncuadre,iniciarReflejos,adelantarRecortes,anticiparActores,texturasListas,draw,adjust,fijarResolucion,ahorrarPixeles,$,V,PI,mobile,clamp} from './render.js'
import {build} from './barrio.js'
import {arborizacion} from './arborizacion.js'
import {basePatrulla,circuitosCerrados,createCars,programasAutos,mallasAutos,ubicarAuto,cars,traffic,moveTraffic,mostrarAutos,autosPorVer,enlazarManiobra,circuitoLigero} from './cars.js'
import {crearCiclovia} from './ciclovia.js'
import {calidadInicial,limiteAhorro,quiereReconstruccion} from './escala.js'
import {modeloPersona,realistas} from './modelosPersonas.js'
import {estilista} from './estilo.js'
import {PERSONA} from './protagonista.js'
import {prepararAutos,enlazarSubidas,apurarAutos} from './autosReales.js'
import {crearMovilidad} from './movilidad.js'
import {senales} from './semaforos.js'
import {createRides,updateRides,pilotos,pintarPilotos,pose as posePiloto} from './rides.js'
import {actor as p,vehiculoAccion,ocupado,step,reset,blocked,enter} from './control.js'
import {misiones} from './misiones.js'
import {trabajos} from './trabajos.js'
import {COMIDAS,taller} from './economia.js'
import {arsenal,pesos} from './arsenal.js'
import {personajes,puntoMini} from './personajes.js'
import {armeria} from './armeria.js'
import {barrioSur} from './marlene.js'
import {escenas} from './escenas.js'
import {ropero,personaDe} from './ropero.js'
import {ropa} from './ropa.js'
import {casas,llegadaCasa,puertaVisita} from './casas.js'
import {salud} from './salud.js'
import {multijugador} from './multijugador.js'
import {enemigos} from './enemigos.js'
import {sonidos} from './sonidos.js'
import {tableroTM} from './tableroBus.js'
import {policia} from './policia.js'
import {precargaGeometria} from './precargaGeometria.js'
import {plan} from './planificador.js'
import {calentarFuentes} from './fuentes.js'
import {bebes} from './bebes.js'
import {vendedores} from './vendedores.js'
const opciones=new URLSearchParams(location.search)
const larga=opciones.get('prueba')==='fluidez',probar=larga||opciones.get('prueba')==='15'
const ruta=opciones.get('prueba'),paseo=['costado','giro','angulo'].includes(ruta)
const vista=probar||paseo?null:opciones.get('vista')
// Vuelo desde Guaymaral: ?avioneta=1. Con ?avioneta=medir, sobrevuelo de medición
// y &vida=no apaga el tráfico y los peatones sólo para esa prueba.
const modoVuelo=!vista&&!probar&&!paseo&&['1','medir','aire'].includes(opciones.get('avioneta'))?opciones.get('avioneta'):null
const vuelo=modoVuelo?await import('./avioneta.js'):null
// Sin ese parámetro la avioneta espera en la misma pista y se carga al acercarse.
// Todavía no tiene mandos táctiles: en el celular no se ofrece.
const PISTA=[-8898.3,-12468.9],conAvioneta=!mobile&&!vista&&!probar&&!paseo&&opciones.get('avioneta')!=='0'
// El segundo sitio: rodaje de los hangares de aviación general de El Dorado, junto a su portón abierto.
const HANGAR=[-8128,2597,-1.405]
const sinVida=(modoVuelo==='medir'||modoVuelo==='aire')&&opciones.get('vida')==='no'
const bancoInicial=vista?fetch('vistas.json').then(r=>r.json()).catch(()=>({})):null
// Compartir la petición del personaje con el primer peatón de su tipo.
const modeloInicial=!vista&&!paseo&&!probar?modeloPersona(realistas.length?personaDe(ropero.puesta):0).catch(()=>null):null
const autosPreparados=opciones.get('autos')==='no'?null:prepararAutos()
uso.etapa('abriendo la ciudad')
const [data,roads,ids]=await Promise.all([...['barrio.json','vias.json','ciudad/nucleo.json'].map(f=>insistir(()=>fetch(f).then(r=>r.json()))),setup(),cargarRelieve()])
$('#status').textContent=tr('Preparando la cuadra…');uso.etapa('armando la cuadra')
await new Promise(r=>requestAnimationFrame(r))
// Sin enlace en paralelo cada programa ocupa al proceso de la GPU de 30 a 300 ms. Armar el núcleo no le deja el hilo a nadie por
// más de un segundo: pedir antes los materiales que lleva toda cuadra, para que se compilen en ese rato.
const deUnoEnUno=telefono&&!renderer.extensions.has('KHR_parallel_shader_compile')
if(deUnoEnUno)try{
 prepararMuros()
 const grupo=new T.Group(),geo=new T.BufferGeometry()
 for(const k of ['urbano','glass','paving','road','solid','steel','pavers','cement'])grupo.add(new T.Mesh(geo,mats[k]))
 anticiparInicio(T,scene,camera,renderer,[grupo],new Set())
 filaGPU(renderer).anotar()
}catch(e){console.warn('No se pudieron adelantar los materiales.',e)}
data[0]=data[0].filter(([id])=>ids.includes(id))
const anteriores=new Set(scene.children)
scene.userData.saltos=superficiesSalto()
const {arbolesFondo,mobiliario}=build(data)
const conjunto=scene.children.filter(mesh=>!anteriores.has(mesh))
for(const mesh of conjunto){
 asentar(mesh)
 if(mesh.isMesh&&!mesh.position.lengthSq()&&!mesh.rotation.x&&!mesh.rotation.y&&!mesh.rotation.z&&
    mesh.scale.x===1&&mesh.scale.y===1&&mesh.scale.z===1){
   mesh.userData.calleFija=true
   mesh.matrixAutoUpdate=false
   mesh.updateMatrix()
 }
}
// La arquitectura del núcleo se conserva hasta la niebla. A varias cuadras
// sus árboles pasan al mismo atlas que los sectores remotos de la ciudad.
let nivelNucleo=-1,copasLejanas,nucleoEnCola=false,esferasNucleo=0
const precarga=mobile?null:precargaGeometria(T,scene)
const porSubir=mobile?[]:conjunto.filter(o=>o.isMesh&&(mobiliario.has(o)||o.material?.emissiveMap))
function actualizarNucleo(x,z){
 const d=hypot(x,z+115)
 // En vuelo se enciende junto con las cuadras de alrededor: antes se veía el lote vacío.
 const nivel=d>(nivelNucleo===0?695:715)+plan.lejos?0:d>(nivelNucleo===2?439:409)+Math.max(0,R.medio-214)?1:2
 // El mobiliario del núcleo tiene prioridad durante el acceso.
 if(nivel===2&&porSubir.length)porSubir.length=0
 const prioritaria=d<520?porSubir.pop():null
 // Al acercarse, adelantar a la GPU las mallas del núcleo por tramos: al
 // cambiar de nivel aparecen cientos de mallas (más de 30 MiB) a la vez.
 if(d<900+plan.lejos&&!nucleoEnCola&&cargaInicial?.hidden){
  nucleoEnCola=true
  for(const o of conjunto)if(o.isMesh&&!o.isSkinnedMesh)subidas.encolar(null,o.geometry)
 }
 // Y sus esferas: Three las calcula en el primer recorte, todas a la vez.
 if(nucleoEnCola&&esferasNucleo<conjunto.length){
  const fin=performance.now()+.4
  do{
   const g=conjunto[esferasNucleo++].geometry
   if(g&&!g.boundingSphere)g.computeBoundingSphere()
  }while(esferasNucleo<conjunto.length&&performance.now()<fin)
 }
 if(nivel===nivelNucleo)return prioritaria
 const entrando=nivel&&nivelNucleo<=0
 if(entrando)precompilar?.mapas(conjunto)
 nivelNucleo=nivel
 if(nivel===1&&!copasLejanas){
  copasLejanas=new T.Group()
  const b=new Batch(copasLejanas,false)
  arborizacion(b,[[],[],[],arbolesFondo],0)
  b.finish();asentar(copasLejanas)
  copasLejanas.userData.calleFija=true
  scene.add(copasLejanas)
 }
 if(copasLejanas)copasLejanas.visible=nivel===1
 for(const mesh of conjunto){
  mesh.visible=nivel===2||nivel===1&&!mobiliario.has(mesh)&&!mesh.material?.emissiveMap
  if(entrando&&mesh.visible)precarga?.agregar(mesh)
 }
 return prioritaria
}
// Los niveles lejanos de las mallas reales deben estar antes de crear el tráfico.
await autosPreparados
const parqueo=parqueados(createCars(),mobile)
const patios=crearParqueaderos({p,parqueo,plan,movil:mobile,sonido:q=>{if(sound)ruidos.puerta(q,false)}})
p.movilidad=crearMovilidad(traffic,cars)
p.movilidad.movil=mobile
p.movilidad.monturas=createRides()
p.movilidad.ligeros.push(...pilotos(mobile))
const actualizarSur=barrioSur(T,scene,altura)
const lucesCruce=senales(T,scene,altura,p.movilidad)
enlazarManiobra(cabeAuto,patrullas)
reset()
const paradasNorte=[
 ['dosruedas','Bicicletas y motos','Carrera 16 entre calles 93 y 93B',4.8,-140.5,.02,-.19],
 ['plazoletavirrey','Plazoleta del Virrey','Carrera 15 · CAI Virrey',87.1,457.4,-1.43,-.04],
 ['esculturavirrey','Entrada oriental del Virrey','Carrera 15 · costado oriental',101.7,455.1,1.15,.23],
 ['farolesvirrey','Faroles del Virrey','Sendero hacia la Autopista',-347,448.65,1.55,.06],
 ['senderovirrey','Sendero del Virrey','Parque El Virrey · costado norte',132.2,452.6,1.76,.29],
 ['achotel85','AC Hotel Bogotá Zona T','Calle 85 · acceso al hotel',386,850,-.86,.53],
 ['obra85','Obras de Quora','Carrera 15 con calle 85',94,845,.66,.11],
 ['quintessencevirrey','Quintessence Virrey','Carrera 7A #87-81',1079.7,461.6,-2.22,.56],
 ['qbo','QBO','Calle 93A #13-24',351.7,-134.1,-.72,.49],
 ['cortezza','Cortezza Calle 93','Carrera 14 #93-68',184.5,-71.4,.93,.45],
 ['pasarela103','Puente peatonal de la 103','Carrera 11',633,-1354.2,0,.09],
 ['puente11','Carrera 11 sobre la Novena','Acceso sur',631.8,-1733.9,-.09,.07],
 ['octava','Octava · La Cabrera','Calle 84C',916,980,.62,.51],
 ['liceocervantes','Liceo de Cervantes El Retiro','Calle 84C',919.4,971.8,-2.95,.069],
 ['quintessencemuseo','Quintessence Museo','Museo del Chicó',1103,20,-3,.46],
 ['metro','Metro · Estación 16','Caracas con calle 72',-90,2180,.624,.15],
 ['heroesmetro','Metro · Héroes','Cola de maniobras',-211,1468,-3.02,.22],
 ['hacienda','Hacienda Santa Bárbara','Carrera 7 con calle 116',1107,-2608,1.57,.15],
 ['usaquen','Plaza de Usaquén','Casco antiguo',1232,-2870,1.38,.13],
 ['cien9','Paso inferior de la Novena','Calle 100 · Acceso sur',-.792,-879.437,.565,.045],
 ['tablero100','Calle 100 sobre la Novena','Puente · Acceso occidental',-166.98,-947.63,1.311,.075],
 ['paso72','Paso inferior de la 72','Avenida Caracas · Acceso occidental',-186.494,2196.282,1.584,.045],
 ['cien7','Puente de la calle 100','Carrera 7',1241,-983,1.14,.098],
 ['bonaventto','Bonaventto','Carrera 45A con calle 104B',-1271.5,-1258.1,.076,.46],
 ['santaana','Centro Comercial Santa Ana','Avenida 9',921,-2060,-1.32,.21],
 ['fundacion','Fundación Santa Fe','Usaquén',933,-2881,2.468,.29]
]
const inicios=new Map([
 ...paradasNorte.map(([clave,,, ...pose])=>[clave,pose]),
 ...paradasUrbanas.map(([clave,,, ...pose])=>[clave,pose]),
 ['superficie94',[-355.40,-302.52,-.607,-.09]],['salida94',[-538.6,-238.47,-.37,-.13]],
 ['puente94',[-492.65,-244.5,1.62,.12]],
 ['panorama',[1507.65,1366.80,-1.1,.03]],['quebrada',[175.1,462.95,2.075,-.11]],
 ['deprimido94',[-538.381,-245.841,1.187,.015]],['glorieta',[-403.28,-241.81,1.03,.045]],
 ['paso94',[-440,-246,1.865,.045]],['diagonal92',[-440,-246,.57,.045]],
 ['viaducto',[-1079.86,-674.82,1.198,.08]],['pasarela',[-594.41,102.35,1.56,.09]],
 ['transmilenio',[-580,470,.91,.115]],['estacion100',[-854,-389,2.1,.13]],
 ['cinemania',[187.87,-229.03,-1.72,.15]],['previsora',[36.2,1.3,0,.17]],['avante',[47.5,-1.2,Math.PI,.123]],['portico93',[-21.3,-1.6,Math.PI,.17]],
 ['galeria93',[40,-231.5,Math.PI,.075]],['prestige',[-36,-227.6,0,.115]],
 ['corral93',[156.25,-140.1,0,.055]],['centro93',[156.25,-140.1,Math.PI,.118]],
 ['antejardines',[846.52,-221.62,2.265,-.05]],['setos',[851.13,-99.33,.692,-.055]],
 ['quintessence',[1083,133,.33,.61]],['torre94',[723,-361,1.21,.48]],
 ['bicis',[934,-202,-.78,.02]],
 ['juegos',[518.9,-181.7,.68,-.045]],['oncea',[542.9,-158.6,.62,.17]],
 ['museo',[944,-45,PI/2,.05]],['portales',[869.54,-142.8,0,.1]],
 ['terrazas',[511.96,-181.44,-1.13,-.16]],['alameda',[744.4,-116.60,-1.57,.1]],
 ['cercano',[-8.9,-164.5,-.41,.29]],['costado',[-7,-159.5,-.43,.29]],['dieciseis',[0,-149.8,-.32,.04]],
 ['giro',[4,-140.4,-.51,.281]],['lateral',[4,-140.4,-.80,.281]],
 ['plaza',[-19.60,-180.45,.012374,.30]],['oblicuo',[-5.6,-180.277,-1.015,.16]],
 ['vidrios',[-5.5,-154.30,-5*PI/6,0]],
 ['chico',[5.45,-140.90,-1.45,.13]],['reflejos',[-5.5,-145.125,-PI/2,-.035]],['andino',[405.4,1103.65,1.322,.23]],['unilago',[96.39,1536.3,-1.57,.09]],
 ['lote',[1.21,-78.34,1.728,.07]],['vitrina',[76.96,-.594,-.051,.09]],
 ['comercios',[389.27,-140.20,1.846,.052]],['paneles',[96.92,-212.54,-2.28,.10]],['garaje',[96.92,-212.54,1.98,.12]],
 ['subida',[1582,2400.7,1.765,.10]],['cerros',[420,-989,1.57,.094]],['ladera',[1317.9,2379.1,1.951,.12]],
 ['calle100',[1001.41,-999.5,1.49,.13]],['virrey',[94.9,432.1,1.56,.08]],
 ['torre90',[-112,289,1.236,.38]],['sigma',[-272,-552,.302,.55]],['teleport',[922,-2462,.961,.56]],
 ['parque93',[393,-139.2,1.613,.065]],['seki',[1.21,-78.33,.425,.14]],
 ['93b',[-16.1,-231.1,-2.61,.12]],['cime',[1.41,-122.2,.88,.1]],
 ['norte',[1.41,-122.2,0,.08]],['portones',[1.21,-78.33,-1.63,.1]],
 ['accesos',[1.41,-122.2,2.01,.13]]
])
inicios.set('bonnaventto',inicios.get('bonaventto'))
const paradasCiudad=[...paradasUrbanas,...paradasNorte].map(([,nombre,zona,...pose])=>[nombre,zona,...pose])
for(const [clave,nombre,zona] of [
 ['panorama','Mirador del sendero','Transversal 2'],['quebrada','Quebrada del Virrey','Parque El Virrey'],
 ['puente94','Pasarela de la Diagonal 92','Calle 94'],['superficie94','Cruces de la 94','Carrera 19'],['deprimido94','Deprimido de la 94','Calle 94']
])paradasCiudad.push([nombre,zona,...inicios.get(clave)])
if(conAvioneta)paradasCiudad.push(['Avioneta · El Dorado, aviación general','Calle 26',-8190.5,2628.6,.776,.06])
if(conAvioneta)paradasCiudad.push(['Avioneta · pista de Guaymaral','Calle 235',-8895.7,-12464.6,-.544,.06])
paradasCiudad.push(
 ['Santuario de Monserrate · Santa Fe','Cerro de Monserrate',3377.9,7245.1,-.45,.13],
 ['Santuario de Guadalupe · Santa Fe','Cerro de Guadalupe',4151,8495,.57,.4],
 ['Guadalupe · redondel y parqueadero','Vía al Cerro de Guadalupe',4264,8480,-.5,.06],
 ['Andino · entrada oriental','Carrera 11',563,1023,-1.94,.23],
 ['Centro Felicidad','Chapinero',548,1113,2.45,.29],
 ['La Tavola · Parque Japón','Calle 86A',583,619,-2.92,.095],
 ['Muro de piedra','Carrera 11 con 88',633.4,445.2,-.85,.12],
 ['Balcones sobre la 94','Calle 94',-290,-324,3.14,.32],
 ['Columnas y aleros','Carrera Séptima',871.89,2055,-.89,.24],
 ['Gimnasio Moderno','Patio del colegio',575,1966,2.76,.17],
 ['Arcos de la 70A','Carrera 11',392.88,2436,-.8956,.24],
 ['Columnas en V','Carrera 11 con calle 81',551.42,1188,-.8975,.24],
 ['Esquina de ladrillo','Carrera 19 con calle 100',-378.93,-919,.705,.24],
 ['Circunvalar sur','Avenida Carrera 5 Este',2696.5,8409,.005,.045],
 ['Circunvalar en la ladera','Rosales',1392.65,1522,.8,.24],
 ['Calle 127 occidental','Suba',-6672.5,-2144.5,2.1245,.045],
 ['Calle 127 oriental','Usaquén',283.5,-3484,1.6258,.045],
 ['Calle 116 occidental','Suba',-3412,-934.5,-1.536,.045],
 ['Calle 94 oriental','Chicó',943,-319,2.6016,.24],
 ['Teleférico y funicular de Monserrate','Estación de abajo',2954.4,7730.2,.7,.12],
 ['Sendero de Monserrate','Registradoras',2803.7,7337.3,-.1,.1],
 ['Monserrate · estación del teleférico','Cumbre',3384.2,7288,2.4,.05],
 ['Mirador de La Calera','Vía a La Calera, km 3',2608.7,-1181.2,-.9,.03],
 ['Peaje Los Patios','Vía a La Calera, km 6',4823.3,-829.9,2.43,.03]
)

let inicio=inicios.get(larga?'parque93':probar?'reflejos':paseo?(ruta==='giro'?'giro':ruta==='angulo'?'plaza':'cercano'):opciones.get('lugar')),referencia=false,alturaVista=2.65
// Enlaces del tablero. El juego nunca descarga el inventario de calles.
// Cambiar de idioma recarga la página: ahí se vuelve donde iba el jugador.
let regreso='';try{regreso=sessionStorage.getItem('bogotown.regreso')||'';sessionStorage.removeItem('bogotown.regreso')}catch{}
const conMenu=!vista&&!probar&&!paseo&&!vuelo&&!opciones.has('prueba')&&!opciones.has('visita')
const nuevaInicial=iniciarDeNuevo()
if(conMenu&&!nuevaInicial&&!inicio&&!opciones.has('calle'))regreso||=posicionGuardada()
if(!vista&&!probar&&!paseo&&(regreso||opciones.has('calle'))){
 const raw=(regreso||opciones.get('calle')).split(',')
 const [x,z,a,pitch=.09]=raw.map(Number)
 if((raw.length===3||raw.length===4)&&raw.every(n=>n.trim()&&Number.isFinite(Number(n)))&&
    interiorMapa(x,z)&&Math.abs(a)<7&&Math.abs(pitch)<1.3)inicio=[x,z,a,pitch]
}
// Visita directa sin comprar ni mover el punto de reaparición.
const visita=!vuelo&&!inicio&&!vista&&!probar&&!paseo&&!opciones.has('calle')&&!opciones.has('lugar')?opciones.get('visita'):null
const porteriaVisita=puertaVisita(visita)
if(porteriaVisita)inicio=[porteriaVisita.x,porteriaVisita.z,porteriaVisita.a,.09]
// Con casa propia se empieza en su puerta.
let enCasa=false
if(!vuelo&&!inicio&&!vista&&!probar&&!paseo&&!larga&&!opciones.has('lugar')&&!opciones.has('calle')){
 const h=llegadaCasa()
 if(h&&interiorMapa(h.x,h.z)){inicio=[h.x,h.z,h.a,.09];enCasa=true}
}
// Sin casa ni enlace a un sitio, en una de las manzanas principales. El punto
// exacto se elige con la cuadra ya cargada.
let zonaInicial=null
if(!vuelo&&!inicio&&!vista&&!probar&&!paseo&&!larga){
 zonaInicial=zonaAlAzar()
 inicio=[...puntoEn(zonaInicial),0,.13]
}
if(vista){
 const pose=(await bancoInicial)[vista]
 if(Array.isArray(pose)){
  const [lat,lon,h,pitch,fov]=pose,a=(lon+74.0526848)*110954,b=(lat-4.6771797)*110585
  inicio=[.889*a-.4579*b,-.4579*a-.889*b,h*PI/180-Math.atan2(.4579,.889),pitch*PI/180]
  referencia=true
  if(/^[a-z]/.test(vista))alturaVista=1.955
  lenteReferencia(fov)
 }
}
function soltarVista(){
 if(!referencia)return
 referencia=false;lenteReferencia(0)
}
if(vuelo)inicio=vuelo.CABECERA
if(inicio)[p.x,p.z,p.a,p.pitch]=inicio
const soloVista=!!(paseo||probar||vista)&&!(larga&&opciones.get('camara')==='3')
const subidas=repartirSubidas(T,scene,renderer)
enlazarSubidas(g=>subidas.encolar(null,g))
const precompilar=prepararProgramas(T,scene,camera,renderer)
// Tras la carga sólo los objetos cercanos esperan el enlace de un programa nuevo.
// ?puerta=0 vuelve al comportamiento anterior para comparar; ?precalentar=0
// deja la puerta solo para el enlace, sin esperar al pipeline de Metal.
const puerta=opciones.get('puerta')==='0'?null:puertaProgramas(renderer,camera,4000,opciones.get('precalentar')!=='0')
let pielInicial
if(realistas.length)modeloInicial?.then(modelo=>{
 // Anticipar los dos tipos de piel en la escena principal. El
 // protagonista lleva morph targets y por sí solo no calienta estos programas.
 const piel=modelo?.scene.getObjectByProperty('isSkinnedMesh',true)
 if(!piel?.material.map)return
 const grupo=new T.Group()
 grupo.userData.peaton=true
 for(const alphaTest of [0,.45]){
  const tela=piel.material.clone()
  tela.alphaTest=alphaTest
  const o=piel.clone(false)
  o.material=tela
  grupo.add(o)
 }
 if(precompilar?.paralelo||deUnoEnUno)precompilar?.(grupo)
 else pielInicial=grupo
})
// El núcleo ya tiene sus cotas. Adelantar las cajas de las cuadras móviles.
if(mobile)iniciarEncuadre()
iniciarReflejos()
const diagnostico=opciones.get('diagnostico')==='1'?(await import('./diagnostico.js')).diagnostico():null
const recorte94=await corte94(T,mats)
const ciudad=sectores(precompilar,recorte94,diagnostico?.evento,calles)
mats.camara=camera;mats.renderizador=renderer
const piso=infraestructura(T,scene,p,soloVista,mats)
const remota=opciones.get('lugar')
const inicialInferior=remota==='paso94'||remota==='glorieta'
// Lo que hay que tener listo para entrar, en metros. Lo de más allá se pide al quitar la pantalla de carga.
const cercaInicial=telefono?265:530
ciudad.alcanceInicial=cercaInicial
// Programas que hacen falta al entrar o al rato de jugar. En celular se piden desde aquí, de a uno, mientras se arman las
// cuadras: sin enlace en paralelo, pedidos todos al final eran varios segundos de carga sin nada más que hacer.
async function pedirVariantes(goteo=false){
 const autos=programasAutos(),marcados=anticiparActores(autos)
 const calles=[...autos,materialTela(),...piso.anticipar,...anticiparExcavacion(mats,T)]
 if(Math.hypot(p.x,p.z+115)<760)calles.push(...recorte94.anticipar)
 const figuras=[]
 if(Math.hypot(p.x-1750,p.z-8600)<1200){
  const {anticipoEstatua}=await import('./centroVida.js')
  figuras.push(anticipoEstatua(T))
 }
 return anticiparVariantes(T,scene,camera,renderer,mats.windows,calles,figuras,marcados,reflejar(mats.windows.clone(),mats.sonda),goteo?mallasAutos():[],goteo)
}
const sinVariantes=e=>console.warn('No se pudo adelantar el enlace de materiales.',e)
let variantes=null
if(deUnoEnUno&&precompilar&&!soloVista){
 pedirVariantes(true).then(v=>{variantes=v},sinVariantes)
 ciudad.alCeder=()=>variantes?.paso()
}
const preparandoCiudad=Promise.all([ciudad.centrar(p.x,p.z),piso.preparar(p.x,p.z)])
const fachadas=iniciar({hayCelda:(i,j)=>i===-1&&j===-2,montar:montarThree(T,scene,mats.env,altura,mats.sonda,mats.ash),alCambiar:()=>{renderer.shadowMap.needsUpdate=true}})
fachadas.actualizar({x:p.x,z:p.z,dx:Math.sin(p.a),dz:-Math.cos(p.a)})
// En celular, ir subiendo a la GPU lo que ya está pintado: con todos los letreros de las primeras cuadras esperando en lienzos
// se juntaban unos 300 MB justo antes de entrar.
const subir=telefono&&setInterval(()=>precompilar?.adelantar(),12)
try{await preparandoCiudad}finally{if(subir)clearInterval(subir)}
piso.instalar(inicialInferior,inicio?.[4])
function ofrecerAuto(){
 if(piso.offset>.28)return
 if(Math.abs(p.x)<=121&&Math.abs(p.z+115)<=137)return
 if(paradasNorte.some(([clave,,,x,z])=>clave!=='cien7'&&Math.hypot(p.x-x,p.z-z)<9))return
 for(const nombre of ['transmilenio','estacion100','pasarela','glorieta','paso94','diagonal92','panorama','quebrada','superficie94','salida94','puente94']){
  const [x,z]=inicios.get(nombre)
  if(Math.hypot(p.x-x,p.z-z)<9)return
 }
 estacionar(p)
}
const llegada=aparicion({calle:(x,z)=>calleCercana(x,z)[0],eje:ejeCercano,bloqueado:(x,z,r)=>blocked(x,z,r,null,true),
 cabe:(x,z,a)=>!cabeAuto(x,z,a,cars[0],0)})
// El cupé espera junto a quien empieza, salvo que esté guardado en un garaje.
function traerCupe(q=llegada.cupe(p.x,p.z)){
 const c=cars[0]
 if(!q||c.garaje||p.seat===c)return false
 Object.assign(c,{desplazado:false,bahia:false,salud:100,apoyo:0,inclinacionVial:undefined,contacto:0})
 ubicarAuto(c,q.x,q.z,q.a);c.obj.visible=true
 return true
}
function aparecer(zona){
 const q=llegada.buscar(zona)
 if(!q)return traerCupe()
 Object.assign(p,{x:q.x,z:q.z,a:q.a,pitch:.13})
 return traerCupe(q.cupe)
}
if(!vuelo&&!(zonaInicial?aparecer(zonaInicial):enCasa&&traerCupe()))ofrecerAuto()
let avioneta=null,trayendoAvioneta=null
const armarAvioneta=m=>m.crear({T,scene,camera,p,altura,pendiente,cargarPagina,enMapa,say,hud:$('#hud'),invalidar:()=>suavizado.invalidar(),mats,audio:()=>sound?ac:null,alSiniestro:()=>aCabecera(),
 choca:m.choca({ciudad,altura,mats}),alEstrellarse:causa=>jugadorSalud.dañar(1e3,causa,true)})
if(vuelo)avioneta=armarAvioneta(vuelo)
// Una sola avioneta para los dos aeropuertos: espera en el que esté cerca. Si alguien
// la dejó en otra parte y se fue, vuelve a aparecer en su puesto.
function traerAvioneta(x,z){
 if(!conAvioneta||p.seat?.avion)return
 const q=[PISTA,HANGAR].find(q=>Math.hypot(x-q[0],z-q[1])<1500)
 if(!q)return
 if(avioneta){
  if(Math.hypot(avioneta.c.x-q[0],avioneta.c.z-q[1])>3000)avioneta.reponer(q===HANGAR?HANGAR:null)
  return
 }
 return trayendoAvioneta??=import('./avioneta.js').then(m=>{
  avioneta??=armarAvioneta(m)
  if(q===HANGAR)avioneta.reponer(HANGAR)
 }).catch(e=>{console.warn(e);trayendoAvioneta=null})
}
avioneta?.c.subir()
let medicionVuelo
const horizonte=cerros(ciudad,()=>!mobile&&cargaInicial.hidden,vuelo||conAvioneta?()=>p.seat?.avion?p.seat.nivel:0:null)
$('#track').style.setProperty('--avance',.9)
const view=$('#game'),cargaInicial=$('#loading')
let keys={},fwd=0,right=0,paused=false,clean=false,stick=null,hood=false,sound=false,ac
let raton
// Hasta que aparezca un mando (leyendas.js), uno que no pide nada.
let joy={f:0,side:0,correr:false,freno:false,vuelo:null,leer(){},soltar(){}}
const {sin,cos,hypot,abs,min,max}=Math
let lastMsg=0,timeout,ultimoChoque=-1000
function say(str){
 clearTimeout(timeout);let t=$('#toast');t.textContent=str;t.style.opacity=1;timeout=setTimeout(()=>t.style.opacity=0,2310)
}
let cine
const puedeSonar=()=>sound&&!paused&&!viajando&&!document.hidden
function sincronizarAudio(){
 cine?.sincronizar()
 if(!ac)return
 const activo=puedeSonar()
 if(!activo)ruidos.detenerAviso()
 const cambio=activo?ac.resume():ac.suspend()
 cambio.catch(()=>{}) // Si el navegador interrumpe el audio, reintentar con el siguiente gesto.
}
function audio(){
 if(!ac){
  try{ac=new (window.AudioContext||window.webkitAudioContext)()}
  catch{say(tr('Sonido no disponible en este navegador'));return}
 }
 sound=!sound
 if(sound)void ruidos.cargar()
 sincronizarAudio()
 try{localStorage.setItem('bogotown.sonido',sound?'on':'off')}catch{}
 $('#sonidoMando').textContent=tr(sound?'Silenciar':'Activar sonido')
 $('#sound').setAttribute('aria-label',tr(sound?'Silenciar':'Activar sonido'))
 $('#wave').setAttribute('d',sound?'M16 8q4 4 0 8m3-11q7 7 0 14':'m16 10 5 5m0-5-5 5')
}
$('#sound').onclick=audio
// El constructor del contexto bloquea unos 100 ms en Mac. Crearlo suspendido
// durante la carga saca ese tirón del primer gesto, que solo lo reanuda.
// En pantallas táctiles se sigue creando dentro del gesto.
if(!mobile)try{ac=new (window.AudioContext||window.webkitAudioContext)();ac.suspend().catch(()=>{})}catch{ac=undefined}
// El primer gesto habilita Web Audio. En pantallas táctiles el navegador
// puede exigir que se suelte el dedo antes de permitir la reproducción.
let primerGesto=true
function sonidoInicial(e){
 if(e.target?.closest?.('#sound')||e.code==='KeyM'){primerGesto=false;return}
 if(primerGesto){
  primerGesto=false
  let pref='on';try{pref=localStorage.getItem('bogotown.sonido')||'on'}catch{}
  if(pref!=='off'&&!sound){audio();return}
 }
 if(sound&&ac.state!=='running')sincronizarAudio()
}
for(const evento of ['pointerdown','pointerup','keydown'])addEventListener(evento,sonidoInicial,true)
function stop(){jugador?.detener();joy.soltar();keys={};fwd=right=0;stick=null;raton?.soltar();$('#stick').style.transform='none';document.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))}
let viajando=false
const tercera=opciones.get('camara')==='3'||opciones.get('camara')!=='1'&&
 (!inicio||zonaInicial||enCasa||!!regreso||paradasUrbanas.some(([clave])=>clave===remota)||paradasNorte.some(([clave])=>clave===remota)||remota==='bonnaventto'||['superficie94','salida94','puente94','panorama','quebrada','virrey','deprimido94','viaducto','pasarela','transmilenio','glorieta','paso94','diagonal92','estacion100'].includes(remota))
const desgasteAutos=desgaste(T,scene)
// Mantener un solo blanco por acción, incluidos los jugadores de la sala.
function contacto(x,y,z,tx,ty,tz,r=0){
 const auto=desgasteAutos.tocarAuto(x,y,z,tx,ty,tz,r,p.seat)
 const persona=tocarPeaton(x,y,z,tx,ty,tz,r)
 const rival=primero(red.tocar(x,y,z,tx,ty,tz,r),malos.tocar(x,y,z,tx,ty,tz,r))
 let elegido=primero(rival,primero(auto,persona))
 const centro=scene.userData.oficiosCentro
 if(centro)for(const q of centro){
  if(q.pose!=='guardia'||!q.g?.visible||q.agente)continue
  const P=q.g.position
  const t=entradaCilindro(x-P.x,y-P.y,z-P.z,tx-x,ty-y,tz-z,.4+r,1.78*q.g.scale.y)
  if(t<=1&&(!elegido||t<elegido.t))elegido={t,golpe:d=>malos.golpear(ley.incorporar(q),d)}
 }
 // La gente de la terminal responde igual que los peatones.
 const viajero=piso.terminal.tocar(x,y,z,tx,ty,tz,r)
 if(viajero&&(!elegido||viajero.t<elegido.t))elegido=viajero
 if(elegido&&(elegido===persona||elegido===viajero)){
  const golpe=elegido.golpe
  elegido.golpe=d=>{
   const tipo=golpe(d)
   if(tipo){ley.crimen(tipo);return 'delito'}
  }
 }
 return elegido
}
const objetivoY=()=>altura(p.x,p.z)+piso.offset+(p.seat?1.1:piso.apoyo()+jugador.salto+1.2-jugador.estado.descenso)
function despejado(e){
 const y=objetivoY(),h=e.suelo??altura(e.x,e.z)+.315
 // Desde el jugador en ambos sentidos para que coincidan las muestras.
 return tramoLibre(altura,piso,p.x,y,p.z,e.x,h+1.42,e.z,.09,null,e.seguimiento?e:null)&&
  !desgasteAutos.tocarAuto(p.x,y,p.z,e.x,h+1.42,e.z,.09,p.seat)
}
// A distancia de arresto se comprueba que se pueda caminar hasta el agente.
// Incluye los coches, el borde de puentes y los desniveles de los accesos.
function accesible(e){
 if(Math.abs(objetivoY()-1.2-(e.suelo??altura(e.x,e.z)+.315))>.7)return false
 const dx=e.x-p.x,dz=e.z-p.z,n=Math.ceil(hypot(dx,dz)/.22)
 for(let i=1;i<=n;i++)if(piso.libre(p.x+dx*i/n,p.z+dz*i/n,.27))return false
 return true
}
function alarma(x,z){
 ciclo.susto(x,z)
 let oido=alarmaPeatones(x,z)
 if(ambulantes.alarmar(x,z))oido=true
 if(piso.terminal.alarma(x,z,altura(p.x,p.z)+piso.offset))oido=true
 for(const q of gente.lista){
  if(!q.cuerpo?.visible||!q.g.visible||hypot(q.x-x,q.z-z)>38)continue
  if(!q.g.userData.alarma||q.g.userData.alarma<2.6)q.g.userData.alarma=3
  oido=true
 }
 const centro=scene.userData.oficiosCentro
 if(centro)for(const q of centro){
  if(!q.g?.visible||hypot(q.g.position.x-x,q.g.position.z-z)>38)continue
  if(!q.alarma||q.alarma<2.6)q.alarma=3
  oido=true
 }
 return oido
}
function disparoJugador(x,y,z,tx,ty,tz,delito){
 red.tiro(x,y,z,tx,ty,tz)
 let oido=alarma(p.x,p.z)
 if(hypot(tx-p.x,tz-p.z)>28&&alarmaPeatones(tx,tz,10))oido=true
 if(!delito&&!red.activo&&(oido||ley.estrellas))ley.crimen('disparo')
 if(!ley.estrellas)return
 const centro=scene.userData.oficiosCentro
 if(centro)for(const q of centro){
  if(q.pose==='guardia'&&q.g?.visible&&!q.agente&&hypot(q.x-p.x,q.z-p.z)<38&&despejado(q))ley.incorporar(q)
 }
}
const gente=personajes({T,scene,p,altura})
const coches=bebes()
const ambulantes=vendedores({T,scene,altura})
const jauria=perros()
const deporte=deportistas()
// Domingos y festivos de 7 a 2, hora de Bogotá (ciclovia.js). ?ciclovia=1 la abre siempre y ?ciclovia=0 la quita.
const claveCiclovia='bogotown.ciclovia'
let modoCiclovia='real'
try{const v=localStorage.getItem(claveCiclovia);if(v==='siempre'||v==='no')modoCiclovia=v}catch{}
if(opciones.has('ciclovia'))modoCiclovia=opciones.get('ciclovia')==='0'?'no':'siempre'
const ciclo=crearCiclovia({T,scene,camera,altura,telefono,circuitos:circuitosCerrados,modo:modoCiclovia,
 armado:()=>jugador.estado.arma>0||ley.estrellas>0,motores:l=>red.motores(l),cargando:()=>!cargaInicial.hidden,alCambiar:abierta=>{
 if(modoCiclovia!=='real')return
 const avisar=()=>cargaInicial.hidden?say(abierta?tr('Hoy hay ciclovía hasta las 2 de la tarde'):tr('Se acabó la ciclovía por hoy')):setTimeout(avisar,900)
 avisar()
}})
ciclo.preparar()
const ruidos=sonidos({mobile,piso,distanciaCalle:(x,z)=>calleCercana(x,z)[0],contexto:()=>puedeSonar()?ac:null,oyente:()=>({x:p.x,z:p.z,a:p.a+(p.aim||0)})})
// Nada suena antes del primer toque: se baja al entrar, no mientras se espera.
let silenciado=probar
try{silenciado||=localStorage.getItem('bogotown.sonido')==='off'}catch{}
const jugadorSalud=salud({hud:$('#hud'),say,p,alMorir:()=>{mision.fallar(tr('Misión fallida'));camello.fallar();volver()}})
const malos=enemigos({T,scene,p,altura,salud:jugadorSalud,despejado,objetivoY,
 alDisparar:(x,z,id)=>{ruidos.disparo(id,{x,z});alarma(x,z)},
 alGolpear:(e,muerto,primera)=>{if(e.policia)ley.crimen(muerto?'bajaPolicia':primera?'policia':'herida')}})
const ley=policia({T,scene,p,altura,say,hud:$('#hud'),salud:jugadorSalud,enemigos:malos,ruidos,
 despejado,accesible,alCapturar:()=>{mision.fallar(tr('Te capturaron'));camello.fallar();volver()},armado:()=>jugador.estado.arma>0})
cine=escenas({p,altura,actor:()=>jugador,stop,puedeSonar,hud:$('#hud')})
const mision=misiones({cine,donante:basePatrulla,T,scene,p,altura,say,hud:$('#hud'),gente,ley,alCompletar:id=>uso.encargo(id)})
const camello=trabajos({T,scene,p,altura,say,hud:$('#hud'),gente,paradas:paradasCiudad,ocupado:()=>mision.activa,buscado:()=>ley.estrellas})
const red=multijugador({T,scene,p,altura,piso,say,hud:$('#hud'),salud:jugadorSalud,sonar:(id,pos)=>{ruidos.disparo(id,pos);alarma(pos.x,pos.z)},liberar:stop,
 ir:(x,z,a,nombre)=>paused||hogar.ocupado||jugadorSalud.muerto||mision.activa?say(tr('Termina lo que estás haciendo para ir')):viajar(x,z,a,.13,nombre)})
const mecanica=taller({hud:$('#hud'),say,gente,liberar:()=>raton?.soltar(),auto:()=>ultimoAuto,reparar:c=>desgasteAutos.reparar(c),ley,alPagar:()=>ruidos.compra()})
let ultimoAuto=null
// En el radar se da prioridad al encargo. El atlas conserva los servicios.
const enEncargo=()=>mision.activa||camello.activo
// Comida de los vendedores ambulantes: E junto al puesto.
const elevador=()=>p.seat||!piso.enTerminal?null:piso.terminal.ascensor(p.x,p.z,altura(p.x,p.z)+piso.offset)
const puestoCercano=()=>p.seat||piso.enBus?null:piso.enTerminal?piso.terminal.comida(p.x,p.z,altura(p.x,p.z)+piso.offset):ambulantes.cercano(p.x,p.z,3.2)
function comer(puesto){
 const c=COMIDAS[puesto.tipo]
 if(!c)return false
 if(jugadorSalud.vida>=100){say(tr('Estás lleno: no te cabe {comida}',{comida:tr(c.nombre)}));return true}
 if(!arsenal.pagar(c.precio)){say(tr('No te alcanza para {comida} ({precio})',{comida:tr(c.nombre),precio:pesos(c.precio)}));return true}
 jugadorSalud.curar(c.vida);ruidos.compra()
 say(tr('Compraste {comida} · +{vida} de vida',{comida:tr(c.nombre),vida:c.vida}));return true
}
const tienda=armeria({hud:$('#hud'),say,gente,liberar:()=>raton?.soltar(),alComprar:()=>ruidos.compra()})
const jugador=accion({T,scene,camera,p,contacto,altura,bloqueo:blocked,piso,say,sonido:(i,id)=>id?ruidos.disparo(id):i===-1?ruidos.vacio():ruidos.gesto(i),
 habilitado:()=>!cine.activa&&!p.puerta&&!paused&&!viajando&&!hogar.ocupado&&!clean&&!jugadorSalud.muerto&&cargaInicial.hidden&&!document.hidden,
 activar:soltarVista,invalidar:()=>suavizado.invalidar(),tercera:tercera&&!soloVista,estatica:soloVista,alDisparar:disparoJugador,persona:personaDe(ropero.puesta)})
const revisarRueda=ruedaArmas(jugador,()=>!p.puerta&&!p.seat&&!paused&&!viajando&&!hogar.ocupado&&!gente.ocupado&&!clean&&!jugadorSalud.muerto&&cargaInicial.hidden&&!document.hidden)
const vestuario=ropa({hud:$('#hud'),say,gente,liberar:()=>raton?.soltar(),vestir:id=>jugador.vestir(id),alComprar:()=>ruidos.compra()})
const actualizarAspecto=estilista(T,jugador,$('#estilista'))
const hogar=casas({parqueo,hud:$('#hud'),say,gente,liberar:()=>raton?.soltar(),p,auto:()=>ultimoAuto,curar:n=>jugadorSalud.curar(n),alPagar:()=>ruidos.compra(),
 mundo:{T,scene,mats,altura,piso,camera,renderer,jugador,invalidar:()=>suavizado.invalidar(),
  puede:()=>viajando||jugadorSalud.muerto?tr('Espera a llegar'):ley.estrellas?tr('Con la policía detrás no te dejan subir'):null}})
async function viajar(x,z,a,pitch,nombre,reinicio=false,tablero=0){
 if(viajando)return
 hogar.cancelar()
 soltarVista();viajando=true;stop();sincronizarAudio()
 $('#status').textContent=tr('Preparando {nombre}…',{nombre:tr(nombre)});$('#loading').hidden=false
 try{
 await Promise.all([ciudad.centrar(x,z),piso.preparar(x,z)])
 await traerAvioneta(x,z)
 if(reinicio){camello.fallar();ultimoAuto=null;ley.limpiar();limpiarTransito();patios.limpiar();parqueo.limpiar();desgasteAutos.limpiar();reset();aparecer(reinicio);piso.instalar();jugador.reiniciar();hood=false;updateUI();uiTime=-1e4;return}
 let encontrado=false
 const libreLlegada=(X,Z)=>{
  // Se llega a pie: el andén del tablero también sirve.
  const nivel=tablero?offsetPuente(X,Z,a,tablero,true):0
  return (!tablero||nivel>.28)&&!blocked(X,Z,.33,null,true,nivel)
 }
 for(let d=0;d<6&&!encontrado;d+=.45)for(let k of [-1,1]){
  const X=x+d*k*sin(a),Z=z-d*k*cos(a)
  if(libreLlegada(X,Z)){x=X;z=Z;encontrado=true;break}
 }
 if(!encontrado){
  for(let d=.5;d<12&&!encontrado;d+=.5)for(let t=0;t<16;t++){
    const X=x+d*sin(t*PI/8),Z=z-d*cos(t*PI/8)
    if(libreLlegada(X,Z)){x=X;z=Z;encontrado=true;break}
  }
 }
 if(!encontrado)throw Error('No hay un paso libre')
 camello.fallar();ultimoAuto=null
 ley.limpiar()
 if(p.seat?.ride){p.seat.tomado=false;p.seat.ocultaCapo=false}
 if(p.seat&&!p.seat.pool&&!traffic.includes(p.seat))p.seat.obj.visible=true
 limpiarTransito();patios.limpiar();parqueo.limpiar()
 suavizado.invalidar()
 Object.assign(p,{x,z,a,pitch,seat:null,aim:0,steer:0,v:0,bob:0,height:1.955})
 piso.instalar(false,tablero);jugador.reiniciar()
 ofrecerAuto()
 hood=false;uiTime=-1e4;updateUI();say(tr(nombre))
 }catch(e){
  console.warn(e);say(tr('No se pudo llegar. Prueba otra calle.'))
  await ciudad.centrar(p.x,p.z).catch(console.warn)
 }finally{viajando=false;$('#loading').hidden=true;stop();sincronizarAudio()}
}
// Al caer se vuelve a la última casa; sin casa, al punto de partida del Chicó.
const volver=()=>{
 if(p.seat?.avion)return aCabecera()
 const h=hogar.llegada()
 if(h)return viajar(h.x,h.z,h.a,.13,h.nombre).then(()=>{traerCupe()})
 const zona=zonaAlAzar()
 return viajar(...puntoEn(zona),0,.13,zona.nombre,zona)
}
async function aCabecera(){
 if(viajando)return
 if(medicionVuelo){medicionVuelo.cancelar();medicionVuelo=window.medicionVuelo=null}
 viajando=true;stop();sincronizarAudio()
 $('#status').textContent=tr('Volviendo a la pista…');$('#loading').hidden=false
 try{
  const [x,z]=avioneta.puesto
  await Promise.all([ciudad.centrar(x,z),piso.preparar(x,z)])
  limpiarTransito();parqueo.limpiar()
 }catch(e){console.warn(e)}
 finally{avioneta.reponer();avioneta.c.subir();hood=false;uiTime=-1e4;updateUI();viajando=false;$('#loading').hidden=true;stop();sincronizarAudio()}
}
const prediosChico=[null,data[0]]
const gps=navegador(p,$('.rutaRadar'),$('#metrosRadar'))
function serviciosMapa(){
 const sitios=[]
 for(const [grupo,lista] of [['armas',tienda.puntos()],['taller',mecanica.puntos()],['ropa',vestuario.puntos()],['casa',hogar.puntos()]]){
  for(const sitio of lista)sitios.push({...sitio,grupo})
 }
 for(const {tipo,x,z} of ambulantes.puntos())if(COMIDAS[tipo])sitios.push({x,z,nombre:tr(COMIDAS[tipo].nombre),grupo:'comida'})
 return sitios
}
const navegacion=mapa(p,estado=>{
 paused=estado;stop()
 sincronizarAudio()
},(x,z,...mas)=>{uso.viaje(x,z);return viajar(x,z,...mas)},paradasCiudad,()=>enEncargo()?[...(mision.activa?mision.puntos():[]),...camello.puntos(),...red.puntos()]:[...mision.puntos(),...camello.puntos(),...red.puntos()],()=>[prediosChico,...ciudad.vecinas(p.x,p.z,600)],gps,serviciosMapa,ley.radar)
// De desarrollo: sólo con ?pruebas=1 salen en el menú y responden las teclas I, L y T.
const pruebas=opciones.get('pruebas')==='1'
const herramienta=()=>{const b=document.createElement('button');b.className='wide';if(pruebas)$('#graficos').append(b);return b}
$('#cota').hidden=!pruebas
let contador,midiendo=false
const medir=herramienta(),lectura=$('#lectura')
medir.textContent=tr('Ver rendimiento · I')
async function rendimiento(){
 midiendo=!midiendo
 medir.setAttribute('aria-pressed',String(midiendo))
 medir.textContent=tr(midiendo?'Ocultar rendimiento · I':'Ver rendimiento · I')
 lectura.hidden=!midiendo
 if(!midiendo){contador?.reiniciar();return}
 lectura.textContent=tr('Midiendo…')
 try{
  if(!contador)contador=(await import('./monitor.js')).monitor(renderer,lectura,mats.sonda)
  contador.reiniciar()
 }catch{lectura.textContent=tr('Medición no disponible')}
}
medir.onclick=()=>{rendimiento();pause()}
if(!probar&&opciones.get('medir')==='1')rendimiento()
const indirecta=herramienta()
indirecta.textContent=tr('Luz indirecta activada')+' · L'
function alternarLuz(){
 if(!mats.iluminacion)return
 const activa=mats.iluminacion.alternar()
 const texto=activa==null?tr('Luz indirecta aún no disponible'):tr(activa?'Luz indirecta activada':'Luz indirecta desactivada')
 if(activa!=null){
  suavizado.invalidar()
  contador?.reiniciar()
  indirecta.setAttribute('aria-pressed',String(activa))
 }
 indirecta.textContent=texto+' · L'
 if(!paused)say(texto)
}
indirecta.hidden=!mats.iluminacion
indirecta.onclick=alternarLuz
const filtro=herramienta()
function mostrarFiltro(){
 filtro.setAttribute('aria-pressed',String(suavizado.activo))
 filtro.textContent=tr(suavizado.activo?'Suavizado temporal · T':'Suavizado espacial · T')
}
function alternarFiltro(){
 suavizado.activar(!suavizado.activo)
 contador?.reiniciar()
 mostrarFiltro()
 if(!paused)say(tr(suavizado.activo?'Suavizado temporal':'Suavizado espacial'))
}
if(opciones.get('aa')==='espacial')suavizado.activar(false)
filtro.onclick=alternarFiltro
mostrarFiltro()
const marcha=ritmo(paso=>{suavizado.parte(paso.vista);if(sereno.value[2]){sereno.value[0]=paso.exacto;sereno.value[1]=paso.exacto*1.8}})
// Opciones del menú: siempre hay una marcada y una línea que dice qué hace. Las que no traen nota no aplican aquí.
function selector(nombre,valor,notas,elegir){
 const radios=[...document.querySelectorAll(`.opciones [name=${nombre}]`)],nota=radios[0].closest('fieldset').querySelector('small')
 nota.textContent=notas[valor]
 for(const r of radios){
  if(!(r.value in notas))r.parentNode.remove()
  r.checked=r.value===valor
  r.onchange=()=>{nota.textContent=notas[r.value];elegir(r.value)}
 }
}
const llover=precipitacion(T,scene,mobile)
selector('clima',climaInicial,{seco:tr('Pavimento seco y agarre normal.'),llovizna:tr('Menos agarre en las curvas.'),aguacero:tr('Visibilidad reducida. Frena con anticipación.')},v=>{
 cambiarClima(v)
 try{localStorage.setItem('bogotown.clima',v)}catch{}
 lighting(horaLocal)
})
const preferencia='bogota.resolucion',claveCalidad='bogota.calidad',mac=!mobile&&navigator.platform.startsWith('Mac')
let guardada,elegida
try{guardada=localStorage.getItem(preferencia);elegida=localStorage.getItem(claveCalidad)}catch{}
// Las pruebas y los enlaces con ?calidad= mandan sobre lo elegido.
if(probar||['maxima','auto','reconstruida'].includes(opciones.get('calidad')))elegida=null
const maxima=calidadInicial(opciones.get('calidad'),guardada,mac)
let fija=false,reconstruida=quiereReconstruccion(opciones.get('calidad'),guardada)
let calidad=calidadGuardada(elegida,opciones.get('calidad')||guardada)
selector('calidad',calidad,{auto:tr('Se ajusta sola a tu equipo.'),alta:tr('La mejor imagen. Pide un equipo potente.'),
 ...'fluida' in FIJAS&&{fluida:tr('Más fluidez, con menos detalle en la imagen y los reflejos.'),equilibrada:tr('Un punto medio entre fluidez e imagen.')}},v=>{
 try{
  localStorage.setItem(claveCalidad,v)
  // La resolución se guarda como siempre: escala.js la lee antes de crear el lienzo.
  if(v==='auto')localStorage.removeItem(preferencia)
  else localStorage.setItem(preferencia,v==='alta'?'maxima':'reconstruida')
 }catch{}
 ponerCalidad(v)
})
function ponerCalidad(v){
 calidad=v;marcha.fijar(FIJAS[v]);reconstruida=v!=='alta'
 // Sin historial para reconstruir la vista, Fluida y Equilibrada usan la resolución automática.
 configurarResolucion(v==='alta'||(v==='auto'?mac:suavizado.admiteReconstruccion))
}
// Ahorro de batería: 30 cuadros por segundo y menos píxeles. En automático
// se activa cuando el equipo no está conectado a la corriente.
const claveAhorro='bogota.ahorro',siguienteAhorro=limiteAhorro()
let modoAhorro='auto',conBateria=false,ahorrando=false
try{const v=localStorage.getItem(claveAhorro);if(v==='si'||v==='no')modoAhorro=v}catch{}
if(opciones.get('ahorro')==='1')modoAhorro='si'
function aplicarAhorro(avisar=true){
 const activo=modoAhorro==='si'||modoAhorro==='auto'&&conBateria
 if(activo===ahorrando)return
 ahorrando=activo
 // La elección de resolución nativa tiene prioridad sobre el tope de píxeles.
 ahorrarPixeles(ahorrando)
 siguienteAhorro.reiniciar()
 adjust(0);suavizado.invalidar();contador?.reiniciar()
 if(avisar&&cargaInicial.hidden)say(tr(ahorrando?'Ahorro de batería activado · Cámbialo en Pausa':'Ahorro de batería desactivado'))
}
// Donde el navegador no dice si hay corriente, Automático nunca ahorra: es lo mismo que Sin límite.
selector('ahorro',modoAhorro==='auto'&&!navigator.getBattery?'no':modoAhorro,{...navigator.getBattery&&{auto:tr('Sin corriente, limita a 30 cuadros por segundo.')},
 si:tr('Siempre a 30 cuadros por segundo.'),no:tr('Sin tope de cuadros por segundo.')},v=>{
 modoAhorro=v
 try{localStorage.setItem(claveAhorro,v)}catch{}
 aplicarAhorro(false)
})
selector('ciclovia',modoCiclovia,{real:tr('Domingos y festivos, de 7 a. m. a 2 p. m., como en Bogotá.'),siempre:tr('Abierta todos los días, a cualquier hora.'),
 no:tr('Sin ciclovía: todas las calles con carros.')},v=>{
 modoCiclovia=v
 try{localStorage.setItem(claveCiclovia,v)}catch{}
 ciclo.modo(v)
})
navigator.getBattery?.().then(b=>{
 const leer=()=>{conBateria=!b.charging;aplicarAhorro()}
 b.addEventListener('chargingchange',leer);leer()
}).catch(()=>{})
function configurarResolucion(valor){
 fija=valor
 suavizado.permitirReconstruccion(fija&&reconstruida)
 fijarResolucion(fija)
 suavizado.invalidar()
 contador?.reiniciar()
}
if(elegida&&elegida===calidad)ponerCalidad(calidad)
else configurarResolucion(maxima||probar&&!larga)
aplicarAhorro(false)
if(diagnostico)diagnostico.configuracion=()=>({
 ancho:renderer.domElement.width,alto:renderer.domElement.height,dpr:renderer.getPixelRatio(),
 temporal:suavizado.activo,fija,hora:Number($('#hora').value),tercera:jugador.estado.visible,
 geometria:renderer.info.memory.geometries,texturas:renderer.info.memory.textures,programas:renderer.info.programs?.length
})
let recorrido
if(probar){
 const {prueba}=await import('./prueba.js')
 recorrido=prueba(renderer,lectura,p,()=>{
  recorrido=null
  if(!maxima&&fija)configurarResolucion(false)
 },larga,larga?diagnostico:null)
}else if(paseo){
 const {pasear}=await import('./prueba.js')
 recorrido=pasear(p,inicios,()=>{recorrido=null},ruta)
 if(opciones.get('rendimiento')==='1')rendimiento()
}else if(opciones.get('rendimiento')==='1')rendimiento()
document.addEventListener('visibilitychange',()=>{suavizado.invalidar();contador?.reiniciar()})
renderer.domElement.addEventListener('webglcontextrestored',suavizado.invalidar)
const horaControl=$('#hora'),horaTexto=$('#horaTexto')
let esperaHora
function indicarHora(h){
 const texto=tr(h<12?'{h} a. m.':'{h} p. m.',{h:(Math.floor(h)%12||12)+(h%1?':30':':00')})
 horaTexto.textContent=texto
 horaControl.setAttribute('aria-valuetext',texto)
}
function aplicarHora(){
 clearTimeout(esperaHora)
 const h=horaControl.valueAsNumber
 if(h===horaLocal)return
 lighting(h)
 $('#luz').textContent=tr(h>=16?'Ver de día':'Ver al atardecer')
 horizonte(hour)
 if(paused)draw(null,null,avioneta)
}
horaControl.oninput=()=>{
 indicarHora(horaControl.valueAsNumber)
 clearTimeout(esperaHora)
 esperaHora=setTimeout(aplicarHora,140)
}
horaControl.onchange=aplicarHora
function listarRetos(){
 const lista=$('#listaRetos')
 lista.replaceChildren()
 if(enEncargo()){
  lista.textContent=tr('Termina el encargo actual para elegir otro.')
  return
 }
 const ayuda=document.createElement('p')
 ayuda.textContent=tr('Elige una misión para marcar en el GPS a quien la ofrece.')
 lista.append(ayuda)
 for(const q of mision.disponibles().sort((a,b)=>Number(!!b.capitulo)-Number(!!a.capitulo)||Number(!!b.bono)-Number(!!a.bono))){
  const boton=document.createElement('button'),titulo=document.createElement('b'),pago=document.createElement('strong'),detalle=document.createElement('span')
  titulo.textContent=(q.capitulo?tr('Historia')+' 0'+q.capitulo+' · ':'')+q.titulo;pago.textContent=q.pago
  if(q.capitulo)boton.classList.add('capitulo')
  detalle.textContent=q.nombre+(q.bono?' · '+q.bono:'')
  boton.append(titulo,pago,detalle)
  boton.onclick=()=>{navegacion.marcarMision(q);pause();say(tr('Habla con {nombre}',{nombre:q.nombre}))}
  lista.append(boton)
 }
}
for(const seccion of document.querySelectorAll('#opcionesPausa details')){
 seccion.ontoggle=()=>{
  if(!seccion.open)return
  if(seccion.id==='retos')listarRetos()
  seccion.querySelector('summary').scrollIntoView({block:'nearest'})
 }
}
function pause(){
 if(paused){aplicarHora();$('#sinMando').hidden=true}
 else{
  // Lo que con mando sólo vive en la interfaz, repetido en la pausa.
  $('#salaMando').hidden=!$('#abrirSala');$('#chatMando').hidden=$('#chat .abrir')?.hidden!==false
  $('#cancelarMando').hidden=!$('#mision')?.classList.contains('activa')
  horaControl.value=horaLocal;$('#zoomMando').value=escalaMini
  indicarHora(horaLocal)
 }
 mostrarFiltro()
 contador?.reiniciar()
 paused=!paused;stop();$('#help').hidden=!paused
 $('#hud').inert=paused
 if(paused){
  for(const d of document.querySelectorAll('#panel details'))d.open=false
  $('#panel').scrollTop=$('#opcionesPausa').scrollTop=$('#sesionPausa').scrollTop=0
  $('#zonaPausa span').textContent=nombreVia()||'Bogotá'
  $('#zonaPausa b').textContent=pesos(arsenal.plata)
  $('#sonidoMando').textContent=tr(sound?'Silenciar':'Activar sonido')
  $('#close').focus({preventScroll:true})
 }
 sincronizarAudio()
}
$('#menu').onclick=$('#close').onclick=pause;$('#help').onclick=e=>{if(e.target===$('#help'))pause()}
$('#reset').onclick=()=>{pause();volver()}
$('#sonidoMando').onclick=audio
$('#zoomMando').oninput=e=>{escalaMini=Number(e.target.value)}
$('#mapaMando').onclick=()=>{pause();$('#mini').click()}
configurarVista($('#hud'),()=>suavizado.invalidar())
$('#salaPausa').onclick=()=>{pause();$('#abrirSala')?.click()}
$('#salaPausa').hidden=!$('#abrirSala')
$('#salaMando').onclick=()=>{pause();if($('#enLinea').hidden)$('#abrirSala').click()}
$('#chatMando').onclick=()=>{pause();$('#chat .abrir').click()}
$('#cancelarMando').onclick=()=>{pause();$('#mision').click()}
for(const cuando of ['cambio-idioma','guardar-lugar'])addEventListener(cuando,()=>{
 // En la avioneta o dentro de una casa no hay punto de calle al cual volver.
 if(p.seat?.avion||hogar.adentro||viajando)return
 try{sessionStorage.setItem('bogotown.regreso',[p.x,p.z,Math.atan2(Math.sin(p.a),Math.cos(p.a)),.09].map(n=>n.toFixed(3)).join())}catch{}
})
const rayoCivil=new T.Vector3(),asaltados=new WeakSet()
function civilEnMira(){
 const e=jugador.estado
 if(!e.arma||!e.encarando||p.seat||cine.activa||gente.ocupado||hogar.adentro||jugadorSalud.muerto)return null
 const o=camera.position,d=camera.getWorldDirection(rayoCivil)
 const q=tocarPeaton(o.x,o.y,o.z,o.x+d.x*11,o.y+d.y*11,o.z+d.z*11,.085)?.peaton
 if(!q||q.guion||q.conductor||q.pasajera||q.alarma||asaltados.has(q))return null
 const {x,y,z}=q.g.position
 if(hypot(p.x-x,p.z-z)>6||!despejado({x,z,suelo:y}))return null
 return q
}
function use(){
 if(p.puerta||paused||viajando||jugador.marcha.enVuelo||jugador.salto>.025)return
 const civil=civilEnMira()
 if(civil){
  asaltados.add(civil)
  const monto=1000+Math.floor(Math.random()*21)*100
  arsenal.sumar(monto);alarmaPeatones(p.x,p.z,12);ley.crimen('atraco')
  say(tr('Atraco · +{plata}',{plata:pesos(monto)}));uiTime=-1e4;return
 }
 // Adentro de la casa E solo sirve para lo de la casa.
 if(hogar.usar()){uiTime=-1e4;return}
 const cabina=p.seat?.avion?null:elevador()
 if(cabina){cabina.usar();ruidos.gesto(5);uiTime=-1e4;return}
 if(!p.seat?.avion&&!piso.enBus&&gente.hablar()){uiTime=-1e4;return}
 // Con un carro al lado y sin hambre, E sigue sirviendo para subirse.
 const puesto=p.seat?.avion?null:puestoCercano(),cerca=p.seat?null:vehiculoAccion(piso)
 if(puesto&&(jugadorSalud.vida<100||!cerca)&&comer(puesto))return
 const robo=ocupado(cerca)
 const antesX=p.x,antesZ=p.z,antesA=p.a,v=p.v
 soltarVista();const anterior=p.seat,msg=enter(piso,bajarConductor,true)
 if(msg){say(tr(msg));return}
 ruidos.puerta(anterior||p.seat,!anterior)
 if(robo)ley.crimen('robo')
 if(anterior){
  piso.bajar(anterior)
  if(!anterior.avion&&!anterior.ride&&!anterior.tm&&!anterior.bus){ultimoAuto=anterior;hogar.estacionar(anterior)}
 }
 jugador.reiniciar();suavizado.invalidar();hood=false;uiTime=-1e4;updateUI()
 const auto=anterior||p.seat
 if(auto&&!auto.bus&&!auto.tm&&!auto.ride&&!auto.avion){
  const x=anterior?p.x:antesX,z=anterior?p.z:antesZ
  const lado=(x-auto.x)*cos(auto.a)+(z-auto.z)*sin(auto.a)<0?-1:1
  p.puerta={entra:!anterior,x,z,lado,a:auto.a,t:0,v:anterior?v:0,
   fueraA:anterior?p.a:antesA,origenX:auto.x,origenZ:auto.z,
   ojo:camera.position.clone(),vista:camera.quaternion.clone(),
   duracion:anterior?1.04+min(.28,abs(v)*.019):1.24,auto}
 }
}
// Interior del bus que se maneja: se descarga la primera vez que se mira desde el puesto (cabinaBus.js).
let cabina=null,pidiendoCabina=false
function cabinaPropia(dt){
 const q=p.seat?.bus?.ojo?p.seat:null
 if(q&&hood&&!cabina&&!pidiendoCabina){
  pidiendoCabina=true
  import('./cabinaBus.js').then(m=>{cabina=m.cabinaBus({T,scene,mats,persona:()=>realistas.length?personaDe(ropero.puesta):0,compilar:g=>renderer.compileAsync(g,camera,scene)})}).catch(e=>console.warn('Cabina del bus',e))
 }
 // Los ojos van fijos al bus, que se apoya más alto que el terreno y cabecea; si no, la cámara queda en el pecho.
 if(q&&hood)camera.position.set(...q.bus.ojo).applyQuaternion(q.obj.quaternion).add(q.obj.position)
 cabina?.actualizar(q&&hood?q:null,p,dt,!!q)
}
function switchCam(){if(p.seat?.avion){p.seat.cambiarVista();return}if(!p.seat){jugador.alternar();return}if(p.seat){suavizado.invalidar();hood=!hood;p.aim=p.pitch=0;if(p.seat.ride||p.seat.tm)p.seat.ocultaCapo=hood;p.seat.obj.visible=!hood}}
$('#speed').style.pointerEvents='auto';$('#speed').onclick=switchCam;$('#salirAuto').onclick=$('#action').onclick=use
const botonPito=document.createElement('button')
botonPito.className='round'
botonPito.style.cssText='position:absolute;right:0;top:49px;width:64px;border-radius:22px;font-size:13px;font-weight:600'
botonPito.onclick=pitar
// En la ambulancia el pito pasa por los dos tonos de la sirena y la apaga. Las balizas van con ella, también sin sonido.
const TONOS_SIRENA=[['larga','Sirena larga'],['doble','Sirena de dos tonos']]
let sirena=null,tonoSirena=-1,autoSirena=null
function pitar(){
 if(p.seat?.real!=='ambulancia')return ruidos.pito(p.seat)
 callarSirena()
 tonoSirena=sound||tonoSirena<0?tonoSirena+1:TONOS_SIRENA.length
 if(tonoSirena===TONOS_SIRENA.length){apagarSirena();return say(tr('Sirena apagada'))}
 autoSirena=p.seat;autoSirena.sirena=true
 say(tr(sound?TONOS_SIRENA[tonoSirena][1]:'Luces prendidas · activa el sonido para oír la sirena'))
}
// Cada cuadro mientras está prendida. Se apaga al bajarse; al quitar el sonido sólo se calla.
function llevarSirena(){
 if(p.seat!==autoSirena)return apagarSirena()
 if(!sound)return callarSirena()
 sirena??=ruidos.sirena(TONOS_SIRENA[tonoSirena][0])
 sirena.mover(p.x,p.z)
}
// Las del tráfico que van en emergencia: se oyen venir y se pierden con la distancia.
const sirenasVecinas=new Map()
function sirenasDelTrafico(){
 for(const q of ambulancias){
  const s=sirenasVecinas.get(q)
  if(sound&&q.emergencia&&q!==p.seat&&q.obj.visible&&Math.hypot(q.x-p.x,q.z-p.z)<260){
   if(s)s.mover(q.x,q.z)
   else sirenasVecinas.set(q,ruidos.sirena(TONOS_SIRENA[ambulancias.indexOf(q)%2][0]))
  }else if(s){s.parar(.35);sirenasVecinas.delete(q)}
 }
}
function callarSirena(){sirena?.parar();sirena=null}
function apagarSirena(){callarSirena();if(autoSirena)autoSirena.sirena=false;autoSirena=null;tonoSirena=-1}
if(mobile)$('#tools').append(botonPito)
function updateUI(){
 let on=!!p.seat
 botonPito.hidden=!on||!!p.seat.avion
 botonPito.textContent=p.seat?.tipo==='bike'||p.seat?.tipo==='ebike'?tr('Timbre'):p.seat?.real==='ambulancia'?tr('Sirena'):tr('Pito')
 const espacio=tr('Espacio'),camara=tr('Cámara')
 const controles=on?`<kbd>W A S D</kbd><span>${tr('Conducir')}</span><kbd>C</kbd><span>${camara}</span><kbd>${espacio}</kbd><span>${tr('Frenar')}</span><kbd class="ancho">B</kbd><span class="ancho">${botonPito.textContent}</span>`:`<kbd>W A S D</kbd><span>${tr('Mover')}</span><kbd>⇧</kbd><span>${tr('Correr')}</span><kbd>${espacio}</kbd><span>${tr('Saltar')}</span><kbd class="ancho">C</kbd><span class="ancho">${camara}</span>`
 // Cada glifo viaja con su texto; «menos» es lo que se quita primero si no cabe.
 const punta=(boton,texto,menos)=>'<span class="par'+(menos?' menos':'')+'">'+boton.split(' ').map(glifo).join('')+texto+'</span>'
 const teclas=p.seat?.avion?`<kbd>W S</kbd><span>${tr('Potencia')}</span><kbd>A D</kbd><span>${tr('Timón')}</span><kbd>↓ ↑</kbd><span>${tr('Subir y bajar la nariz')}</span><kbd>← →</kbd><span>${tr('Alabeo')}</span><kbd>${espacio}</kbd><span>${tr('Frenos')}</span><kbd>C</kbd><span>${camara}</span>`:controles+(on&&raton?.activa?'<kbd>Esc</kbd>'+tr('Pausa'):`<kbd>${tr('Clic')}</kbd>`+tr(on?'Mirar':'Atacar'))
 const botones=p.seat?.avion?punta('RT LT',tr('Potencia'))+punta('L',tr('Cabeceo y alabeo'))+punta('LB RB',tr('Timón'))+punta('Y',tr('Bajar'))
  :on?punta('RT',tr('Acelerar'))+punta('LT',tr('Frenar'))+punta('RB',tr('Freno de mano'))+punta('L3',botonPito.textContent,true)+punta('Y',tr('Bajar'))
  :punta('L',tr('Mover'))+punta('A',tr('Correr'))+punta('X',tr('Saltar'))+punta('RT',tr('Atacar'))+punta('LB',tr('Arma'),true)
 $('#hint').innerHTML=doble(teclas,botones)
 $('#action span').textContent=tr(on?'Bajar':'Subir al carro')
 $('#action').hidden=true
 document.body.classList.toggle('driving',on);$('#speed').hidden=$('#pedals').hidden=!on
}
updateUI()
function panorama(){soltarVista();say(cambiarAngular()?tr('Vista panorámica'):tr('Vista normal'))}
addEventListener('keydown',e=>{
 if(!cargaInicial.hidden)return
 if(e.code==='Escape'&&raton.escapeReciente)return
 if(e.code==='Escape'||e.code==='KeyP'){if(!e.repeat)pause();return}
 if(viajando||paused||e.metaKey||e.ctrlKey||e.altKey)return
 if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()
 keys[e.code]=true
 if(e.repeat)return
 if((!mobile||matchMedia('(any-pointer:fine)').matches)&&/^(Key[WASD]|Arrow(Left|Right|Up|Down))$/.test(e.code))raton.tomar()
 if(!p.seat)jugador.tecla(e.code)
 if(e.code==='KeyE'||e.code==='KeyF')use()
 if(e.code==='KeyC')switchCam()
 if(e.code==='KeyV')panorama()
 if(e.code==='KeyR'){volver()}
 if(e.code==='KeyB'&&p.seat&&!p.seat.avion&&!(e.repeat&&p.seat.real==='ambulancia'))pitar()
 if(e.code==='KeyM')audio()
 if(e.code==='KeyK')camello.alternar()
 if(!pruebas)return
 if(e.code==='KeyI')rendimiento()
 if(e.code==='KeyT')alternarFiltro()
 if(e.code==='KeyL')alternarLuz()
})
addEventListener('keyup',e=>keys[e.code]=false)
addEventListener('blur',stop)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();sincronizarAudio()})
raton=mirada(view,{
 disponible:()=>!paused&&!viajando&&cargaInicial.hidden&&!document.hidden&&!gente.ocupado&&!hogar.ocupado,
 limpia:()=>clean,cambiar:updateUI,pausar:pause,
 mover(dx,dy,tactil){
  soltarVista()
  orientar(p,dx,dy,tactil)
 }
})
mandoListo.then(m=>{joy=m.mando(document,{p,
 disponible:()=>cargaInicial.hidden&&!viajando,limpia:()=>clean,
 avisar:()=>{$('#sinMando').hidden=true;say(tr('Mando conectado · Los controles están en la pausa (Menu)'))},
 incompatible:()=>say(tr('Este navegador no reconoce los botones de tu mando')),
 desconectado:()=>{if(!paused){pause();$('#sinMando').hidden=false}},
 interfaz:()=>photo(),panorama,enMapa:navegacion.mando,
 mirar:raton.rotar,atacar:jugador.gatillos,agachar:()=>jugador.tecla('KeyZ'),saltar:()=>jugador.tecla('Space'),arma:()=>jugador.tecla('KeyQ'),
 usar:use,camara:switchCam,pausa:pause,mapa:()=>$('#mini').click(),camello:()=>camello.alternar(),pito:pitar})}).catch(e=>console.warn('Mando',e))
const pad=$('#pad')
let zonaPad
function stickMove(e){
 if(stick!==e.pointerId)return
 let r=zonaPad??=pad.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2
 let k=max(r.width*.321,hypot(x,y));right=x/k;fwd=-y/k
 $('#stick').style.transform='translate('+right*r.width*.29+'px,'+(-fwd*r.width*.29)+'px)'
}
addEventListener('resize',()=>{zonaPad=null})
pad.onpointerdown=e=>{zonaPad=null;stick=e.pointerId;pad.setPointerCapture(stick);stickMove(e)}
pad.onpointermove=stickMove
pad.onlostpointercapture=()=>{right=fwd=0;stick=null;$('#stick').style.transform='none'}
for(let [id,code] of [['go','KeyW'],['back','KeyS']]){
 let b=$('#'+id);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[code]=true;b.classList.add('held')}
 b.onlostpointercapture=()=>{keys[code]=false;b.classList.remove('held')}
}
addEventListener('contextmenu',e=>e.preventDefault())
const map=$('#map').getContext('2d')
let base=document.createElement('canvas');base.width=1400;base.height=1640
let ctx=base.getContext('2d')
ctx.translate(700,1270);ctx.scale(4,4);ctx.clearRect(-175,-320,350,420)
for(let [id,lo,hi,ring] of data[0]){
 ctx.beginPath();for(let [x,z] of ring)ctx.lineTo(x,z)
 ctx.fillStyle=lo?'#3d505b':'#354954';ctx.fill();ctx.strokeStyle='#192b33';ctx.lineWidth=.65;ctx.stroke()
}
for(let [street,path] of roads){
 ctx.lineWidth=street.includes('15')?10:6.7;ctx.strokeStyle='#8098a3';ctx.lineCap='round'
 ctx.beginPath();for(let [x,z] of path)ctx.lineTo(x,z);ctx.stroke()
}
// El fondo es cartografía fija. Mantener un margen de 80 píxeles alrededor
// del recorte y conservar coches y textos en la capa móvil.
const plano=document.createElement('canvas')
plano.width=plano.height=600
const fondoMini=plano.getContext('2d')
let escalaMini=1
$('#mini').addEventListener('wheel',e=>{
 if(paused||!e.deltaY)return
 e.preventDefault()
 escalaMini=clamp(escalaMini*Math.exp(-clamp(e.deltaY,-120,120)*.0025),.55,1.5)
},{passive:false})
// Se actualiza junto con los objetivos, sin volver a recorrer la flota
// cada vez que la cámara gira.
mision.buscarCarro=()=>{
 let mejor=null,d=Infinity
 for(const c of cars){
  if(c.inactivo||c.salud===0||!c.obj.visible||c.bus)continue
  const r=(c.x-p.x)**2+(c.z-p.z)**2
  if(r<d){mejor=c;d=r}
 }
 return mejor
}
const avisoAccion=$('#action'),anclaAccion=V()
let objetoAccion=null,altoAccion=0,puertaAccion=false
function proyectarAccion(){
 if(avisoAccion.hidden)return
 const q=objetoAccion
 avisoAccion.style.visibility='hidden'
 if(p.puerta||p.seat||jugador.marcha.enVuelo||jugador.salto>.025||!q)return
 {
  const base=q.obj?.position??q
  if(!Number.isFinite(base.x)||!Number.isFinite(base.z))return
  if(puertaAccion){
   // Manija delantera en el sistema del carro. La transformación incluye
   // escala, giro, cabeceo, peralte y la altura del viaducto.
   const lado=(p.x-q.x)*cos(q.a)+(p.z-q.z)*sin(q.a)<0?-1:1
   const ancho=q.semiancho??(q.sport?.99:.91)
   const frente=q.sport?-.04:clamp((q.dimensiones?.z??-1.38)*.26,-.76,-.28)
   anclaAccion.set(lado*(ancho+.07),q.sport?.94:q.suv?1.21:1.09,frente)
    .multiply(q.obj.scale).applyQuaternion(q.obj.quaternion).add(base)
  }else anclaAccion.set(base.x,(base.y??(altura(base.x,base.z)+piso.offset))+altoAccion,base.z)
  anclaAccion.project(camera)
  const {x,y,z}=anclaAccion
  if(z< -1||z>1||abs(x)>.98||abs(y)>.97)return
  avisoAccion.style.left=(50+50*x)+'%';avisoAccion.style.top=(50-50*y)+'%'
 }
 avisoAccion.style.visibility='visible'
}
const norteMini=$('#norteMini'),atajoMini=$('#mini span')
let rumboMini,tramosMini=[],etiquetasMini=[],ultimaMarca
function orientarMini(a){
 if(a===rumboMini)return
 rumboMini=a
 // El canvas incluye las marcas de misiones, tiendas y jugadores en coordenadas
 // del mundo. Girarlo de una pieza conserva la caché y deja fija la flecha.
 map.canvas.style.transform='rotate('+(-a)+'rad)'
 const c=cos(a),s=sin(a)
 // El norte geográfico apunta hacia (-86,-166) en el plano de Chicó.
 // Desplazar la N sin inclinarla y despejar el borde si coincide con el atajo.
 const dx=-86*c-166*s,dz=86*s-166*c
 norteMini.setAttribute('transform','translate('+(220+dx)+' '+(220+dz)+')')
 atajoMini.classList.toggle('arriba',dz>82)
}
// La Caracas la dibuja TransMilenio y no está en las celdas: gana si es la calzada más cercana.
const nombreVia=()=>{const [d,via]=calleCercana(p.x,p.z);return nombreTroncal(p.x,p.z,d)??via}
let revisionMini=-1,zoomMini=0,mapX,mapZ,miniX,miniZ,conJugadores=false
function mini(){
 const scale=(p.seat?2.09:3.5)*escalaMini
 const marca=navegacion.marca
 const u=cos(rumboMini),v=sin(rumboMini)
 // Repintar también el primer cuadro tras salir de la sala para borrar las marcas.
 if(!p.seat&&!mision.sucio&&!camello.sucio&&!red.activo&&!conJugadores&&!ley.estrellas&&zoomMini===scale&&revisionMini===ciudad.revision&&
    p.x===miniX&&p.z===miniZ&&marca===ultimaMarca&&
    !etiquetasMini.some(q=>(q.ux*u+q.uz*v<0)!==q.inverso))return
 conJugadores=red.activo||ley.estrellas>0
 miniX=p.x;miniZ=p.z;ultimaMarca=marca
 const xp=Math.round(p.x*scale),zp=Math.round(p.z*scale)
 if(revisionMini!==ciudad.revision||zoomMini!==scale||abs(xp-mapX)>79||abs(zp-mapZ)>79){
  revisionMini=ciudad.revision;zoomMini=scale;mapX=xp;mapZ=zp
  fondoMini.setTransform(scale,0,0,scale,300-xp,300-zp)
  const vias=ciudad.pintar(fondoMini,xp/scale,zp/scale,301/scale)
  vias.push(...pintarTroncal(fondoMini,xp/scale,zp/scale,301/scale))
  if(abs(p.x)<300&&abs(p.z+115)<300)vias.push(...roads)
  tramosMini=ejesMini(vias,xp/scale,zp/scale,scale)
 }
 map.drawImage(plano,80+xp-mapX,80+zp-mapZ,440,440,0,0,440,440)
 map.save();map.translate(220,220)
 map.scale(scale,scale);map.translate(-p.x,-p.z)
 if(abs(p.x)<255&&abs(p.z+115)<259)map.drawImage(base,-175,-317.5,350,410)
 if(abs(p.x+418)<235&&abs(p.z+280)<204){
  map.save()
  map.lineCap=map.lineJoin='round'
  for(const [,anillo,puntos] of plano94.rasantes){
   map.beginPath()
   for(const [x,z] of puntos)map.lineTo(x,z)
   map.lineWidth=anillo?10:6
   map.strokeStyle=piso.offset< -1?'#697375':'#586566ac'
   map.stroke()
  }
  for(const [,anillo,puntos] of plano94.rasantes)if(anillo){
   for(let i=1;i<puntos.length;i+=4){
    const [x,z]=puntos[i-1],[X,Z]=puntos[i]
    map.save();map.translate((x+X)/2,(z+Z)/2);map.rotate(Math.atan2(Z-z,X-x))
    map.scale(1/scale,1/scale);map.lineWidth=4;map.strokeStyle='#bce9ef'
    map.beginPath();map.moveTo(-4,-6);map.lineTo(3,0);map.lineTo(-4,6);map.stroke();map.restore()
   }
  }
  map.restore()
 }
 map.restore()
 if(ley.estrellas)ley.radar(map,(x,z)=>[220+(x-p.x)*scale,220+(z-p.z)*scale],scale)
 etiquetasMini=nombresMini(map,tramosMini,p,scale,rumboMini)
 const encargo=enEncargo()
 if(!encargo){tienda.mini(map,p,scale);mecanica.mini(map,p,scale);vestuario.mini(map,p,scale);hogar.mini(map,p,scale)}
 if(!encargo||mision.activa)mision.mini(map,scale)
 else mision.sucio=false
 camello.mini(map,scale);red.mini(map,scale);ley.mini(map,scale,puntoMini)
 if(marca)navegacion.indicar(map,scale)
}
// Nivel de los ojos a pie: sigue el piso con un retardo de 70 ms para que
// un cambio de superficie (andén, pasarela, losa) no suba la vista de golpe.
let ojoNivel=null
function cam(dt){
 enfocar(acercarLente(lenteActual(),lentePara({sentado:!!p.seat,cabina:hood,vuela:!!p.seat?.avion,tercera:jugador.cam3,interior:(piso.techoCamara??Infinity)<6,holgura:jugador.holgura,velocidad:p.v}),dt))
 // Ver desde 8 cm deja 25 cm de precisión a 600 m: desde el aire el pasto y las fachadas se pelean con
 // lo que tienen detrás y titilan. Lejos del suelo sólo está cerca el propio avión. Cada cambio borra el
 // historial del suavizado (temporal.js): entre 16 y 22 m se queda como estaba.
 const corte=!precisa&&p.seat?.avion&&p.seat.nivel>(camera.near>.1?16:22)?[2.5,.22,.8][p.seat.vista]:.085
 if(camera.near!==corte){camera.near=corte;camera.updateProjectionMatrix()}
 if(p.seat?.avion){ojoNivel=null;p.seat.camara(dt);return}
 if(referencia){camera.position.set(p.x,alturaVista,p.z);camera.rotation.set(p.pitch,-p.a,0,'YXZ');return}
 if(!p.seat){
  if(jugador.colocar(dt))return
  const n=piso.offset,base=altura(p.x,p.z)
  // Filtrar la cota de los ojos, no la diferencia con el suelo de abajo.
  const y=base+n+(n>0||piso.enCerro?1.64+piso.apoyo():p.height)
  // Al dejar un borde cambia el piso de referencia, no la altura de los ojos.
  if(jugador.marcha.enVuelo||jugador.salto>.01)ojoNivel=y
  ojoNivel=ojoNivel===null||abs(y-ojoNivel)>2.5?y:ojoNivel+(y-ojoNivel)*(1-Math.exp(-14*dt))
  let inclinacion=pendiente(p.x,p.z,p.a,6)
  if(n>.28||piso.enCerro){
   const u=2*sin(p.a),v=-2*cos(p.a)
   const g=pendiente(p.x,p.z,p.a,2)+(piso.nivelCamara(p.x+u,p.z+v)-piso.nivelCamara(p.x-u,p.z-v))/4
   inclinacion+=(piso.enCerro?1:clamp((n-.28)/.4,0,1))*(clamp(g,-.2,.2)-inclinacion)
  }
  camera.position.set(p.x,ojoNivel-base+jugador.salto-jugador.estado.descenso,p.z)
  camera.rotation.set(p.pitch+.55*Math.atan(inclinacion),-p.a,0,'YXZ')
 }else{
  if(!raton.mirando&&abs(p.v)>.34){
   let k=1-Math.exp(-3*dt)
   p.aim-=Math.atan2(sin(p.aim),cos(p.aim))*k;p.pitch*=1-k
  }
  let a=p.a+p.aim
  ojoNivel=null
  // El cuadro añade el MDT en la posición de la cámara. Sobre un tablero
  // anclar la vista al carro, no al terreno varios metros detrás de él.
  const peso=clamp(piso.offset/.65,0,1)
  // El furgón de la ambulancia tapa la vía desde la cámara de un carro: va más alta, más atrás y mira más adelante.
  const bus=p.seat.tm||p.seat.bus,furgon=p.seat.real==='ambulancia'
  if(hood){
   // ojo: la cabina del intermunicipal tiene tablero y timón, y se mira desde los ojos del conductor.
   const ojo=p.seat.bus?.ojo,lado=ojo?ojo[0]:-.32,f=ojo?-ojo[2]:p.seat.tm?9.3:p.seat.bus?p.seat.bus.puerta+.65:0
   camera.position.set(p.x+lado*cos(p.a)+f*sin(p.a),piso.offset+piso.apoyoAuto+(ojo?ojo[1]:bus?2.44:furgon?1.9:p.seat.suv?1.63:1.34),p.z+lado*sin(p.a)-f*cos(p.a))
   if(peso)camera.position.y+=peso*(altura(p.x,p.z)-altura(camera.position.x,camera.position.z))
   camera.rotation.set(p.pitch-(ojo?.12:.045),-a,0,'YXZ')
  }else{
   const seguimiento=1-clamp(abs(p.aim)*1.45,0,1),plano=lenteCine?toma(bus?'bus':furgon?'furgon':p.seat.ride?'moto':'carro'):null
   {const r=p.a-sigue.rumbo(p,dt);if(plano)a-=Math.atan2(sin(r),cos(r))*seguimiento}
   if(!plano)a-=(p.arrastre||0)*seguimiento
   let d=(plano?plano.d:bus?14:furgon?10:p.seat.ride?5.18:6.74)+abs(p.v)*(plano?.03:.066)+(p.empuje||0)*(plano?.09:.038)
   if(sigue.nuevo)detras.reiniciar()
   const entera=d
   d=detras.medir(d,(r,g)=>piso.bloqueaCamara(p.x-r*sin(a+g),p.z+r*cos(a+g),.12),dt)
   let y=clamp((plano?plano.y:bus?6.4:furgon?5.4:p.seat.ride?2.63:3.12)-p.pitch*(plano?8:6.1)-(p.empuje||0)*.011,plano?.8:1.15,bus?9:furgon?8:5.82)+(1-d/entera)*1.1+(bus||furgon?0:1.35*detras.alzar(r=>tocaVehiculo(p.x-r*sin(a),p.z+r*cos(a),.3,p.seat,p.seat.nivel||0),entera,dt))
   if(p.seat.ride)y+=max(0,4.5-d)*.72
   camera.position.set(p.x-d*sin(a),y+piso.offset+piso.apoyoAuto,p.z+d*cos(a))
   const frente=plano?4:(furgon?5.5:2.5)+clamp(p.v*.067,0,1.7)*seguimiento,ax=p.x+sin(a)*frente,az=p.z-cos(a)*frente
   const base=altura(camera.position.x,camera.position.z)
   const ajuste=peso?peso*(altura(p.x,p.z)-base):0
   camera.position.y+=ajuste
   const alto=plano?plano.mira:bus?2.25:p.seat.suv?1.33:1.12
   camera.position.y=max(camera.position.y,altura(p.x,p.z)-base+piso.offset+piso.apoyoAuto+alto+.6)
   camera.lookAt(ax,piso.offset+piso.apoyoAuto+alto+p.pitch*1.6+ajuste+(1-peso)*(altura(ax,az)-base),az)
   if(plano&&sigue.ladeo)camera.rotateZ(sigue.ladeo*seguimiento)
  }
 }
}
const sigue=rezago(),detras=brazo()
const formatoAltura=new Intl.NumberFormat(region),coma=region==='es-CO'?',':'.'
function informar(id,texto){
 const nodo=$(id)
 if(nodo.textContent!==texto)nodo.textContent=texto
}
const tableroBus=tableroTM($('#place'))
let then=performance.now(),uiTime=-1e4,t0=0
// Descartar los intervalos de carga y los de pestañas en segundo plano.
document.addEventListener('visibilitychange',()=>{then=performance.now();t0=0;adjust(0)})
function medirDiagnostico(fase){
 const t=performance.now()
 diagnostico.medir(fase,t)
 recorrido?.medir?.(fase,t)
}
let menuInicio=null,ultimoMenu=0
function tick(now){
 if(menuInicio&&!menuInicio.saliendo){
  if(document.hidden||now-ultimoMenu<32){requestAnimationFrame(tick);return}
  ultimoMenu=now
 }
 if(ahorrando&&cargaInicial.hidden&&!paused&&!siguienteAhorro(now)){
  requestAnimationFrame(tick);return
 }
 const dt=(cargaInicial.hidden||menuInicio)?max(0,min(.09,(now-then)/1000)):1/60;then=now
 const inicioTick=medicionVuelo?performance.now():0
 // Desde lo alto no se distinguen carros ni peatones. Su reloj se detiene hasta bajar.
 const quieta=sinVida||!!avioneta?.lejosDeLaCalle()
 revisarRueda()
 if(!menuInicio)joy.leer(dt)
 if(!paused&&!viajando){
  if(cargaInicial.hidden)plan.empezar(now)
  const medirCuadro=(midiendo||diagnostico||recorrido?.registrar)&&cargaInicial.hidden
  const inicioCuadro=medirCuadro?performance.now():0
  if(diagnostico){
   if(medirCuadro&&!document.hidden)diagnostico.cuadro(inicioCuadro,p)
   else diagnostico.pausa()
  }
  if(recorrido&&cargaInicial.hidden)recorrido(larga?inicioCuadro:now)
  let gas=Number(!!(keys.KeyW||keys.ArrowUp))-Number(!!(keys.KeyS||keys.ArrowDown))
  let s=Number(!!keys.KeyD)-Number(!!keys.KeyA),turn=Number(!!keys.ArrowRight)-Number(!!keys.ArrowLeft)
  if(gas||s||turn||fwd||right||joy.f||joy.side)soltarVista()
  if(!p.seat)p.a+=turn*dt*1.95
  let f=clamp(gas+(p.seat?0:fwd)+joy.f,-1,1),side=clamp(s+right+joy.side+(p.seat?turn:0),-1,1)
  if(p.puerta){
   const q=p.puerta
   q.t+=dt
   if(q.t>=q.duracion||q.entra&&q.auto!==p.seat)p.puerta=null
   else f=side=0
  }
  if(menuInicio||hogar.ocupado||cine.activa)f=side=0
  cine.paso(dt)
  let it=Math.ceil(dt/.016)
  p.seat?.leer?.(keys,joy.vuelo)
  const freno=keys.Space||joy.freno
  if(!quieta)p.movilidad.avanzar(p,dt)
  // Incorporar las caras visibles antes de que el tráfico consulte el rojo.
  // La segunda llamada sólo procesa cambios de sectores durante este cuadro.
  lucesCruce(p)
  const reversa=p.v<0
  for(let i=0;i<it;i++){
   if(!menuInicio&&step(dt/it,f,side,freno,keys.ShiftLeft||keys.ShiftRight||joy.correr||(!p.seat&&hypot(fwd,right)>.91),piso,jugador.marcha,clima.value,jugador.estado)===2){
     if(diagnostico&&interiorMapa(p.x,p.z,9))diagnostico.espera()
     if(now-lastMsg>3300){
      say(interiorMapa(p.x,p.z,9)?tr('Cargando la siguiente cuadra…'):segun(tr('Límite del mapa · G para viajar'),tr('Límite del mapa · Cruceta ↑ para viajar')));lastMsg=now
     }
   }
   if(!quieta&&!zonaExterior(p.x,p.z))moveTraffic(dt/it,p,i===it-1)
  }
  if(p.impacto>2.3&&now-ultimoChoque>320){
   ultimoChoque=now;ruidos.choque(p.impacto,p.golpeUrbano)
   desgasteAutos.choque(p.seat,p.impacto,reversa)
   jugadorSalud.choque(p.impacto);mision.choque(p.impacto);camello.choque(p.impacto)
  }
  if(p.golpeUrbano){
   const golpe=p.golpeUrbano
   if(golpe.caida&&!golpe.parqueada&&golpe.fuerza>=7&&!red.activo)ley.crimen('peaton')
   if(golpe.caida)p.movilidad.susto={x:golpe.x,z:golpe.z,hasta:p.movilidad.reloj+1.32}
   p.golpeUrbano=null
  }
  p.impacto=0
  p.nivel=piso.offset
  // Si ya se construyeron puentes o estaciones en este cuadro, ceder
  // parte del tiempo de la cuadra. Mantener un mínimo para que avance.
  const inicioPiso=performance.now()
  piso.actualizar(dt,horaLocal<0?.5:horaLocal/24)
  const excesoPiso=Math.max(0,performance.now()-inicioPiso-.5)
  jugador.preparar(dt)
  if(!p.seat&&jugador.estado.impactoSuelo>8)jugadorSalud.caida(jugador.estado.impactoSuelo)
  avioneta?.actualizar(dt)
  cam(dt)
  llover(dt,hogar.adentro||piso.enTerminal||piso.enMuseo||piso.offset< -1||piso.enBus||hood&&p.seat&&!p.seat.ride,Math.max(0,Math.min(1,6-Math.abs(horaLocal-12))))
  if(!clean)orientarMini(p.a+p.aim)
  const medirFase=diagnostico?medirDiagnostico:recorrido?.medir
  medirFase?.('Movimiento')
  // El turno de las cuadras sale del presupuesto común del cuadro.
  const inicioCuadras=performance.now()
  plan.vuelo=!!p.seat?.avion&&p.seat.nivel>0
  ciudad.actualizar(p.x,p.z,false,cargaInicial.hidden?plan.turno((plan.vuelo?6.5:p.seat?4.8:3.5)-excesoPiso,plan.vuelo?3:1.5):0,p,undefined,dt)
  plan.gastar(performance.now()-inicioCuadras)
  medirFase?.('Cuadras')
  camera.position.y+=altura(camera.position.x,camera.position.z)
  if(p.puerta&&jugador.cam3&&!hood){
   const q=p.puerta,t=clamp(q.t/q.duracion,0,1),resto=1-t*t*(3-2*t)
   camera.position.lerp(q.ojo,resto)
   camera.quaternion.slerp(q.vista,resto)
  }
  jugador.animar(dt,menuInicio?.plano(dt))
  actualizarAspecto()
  if(p.seat&&hood)camera.rotation.x+=p.seat.obj.rotation.x
  cabinaPropia(dt)
  const prioritaria=actualizarNucleo(p.x,p.z)
  horizonte(hour,dt)
  const entorno=ciudad.vecinas(p.x,p.z)
  if(!quieta){
  parqueo.actualizar(p,dt,R.parqueados>164?ciudad.vecinasHasta(p.x,p.z,R.parqueados):entorno)
  updateRides(p)
  patios.actualizar(dt)
  // La red vial se corre hacia adelante lo mismo que la entrada de carros.
  const adelanto=anticipoTransito(p,mobile?90:220),corrido=Math.sign(p.v||0)*adelanto*.8
  transito(p,dt,zonaExterior(p.x,p.z)?ciudad.vecinas(p.x+sin(p.a)*corrido,p.z-cos(p.a)*corrido,260):null,adelanto)
  circular(p,dt,zonaExterior(p.x,p.z),rutaLigera,muestraLigera,blocked,posePiloto,circuitoLigero,!cargaInicial.hidden)
  if(cargaInicial.hidden)pintarPilotos(p.movilidad.ligeros,camera,dt,telefono)
  }
  if(piso.terminal.campana()&&sound&&piso.enTerminal)ruidos.campana()
  if(!menuInicio&&sound&&!p.seat?.avion)ruidos.actualizar(dt,p,jugador.estado,f,freno,traffic,hour>.55,piso.buses,entorno,piso.troncal)
  if(autoSirena)llevarSirena()
  sirenasDelTrafico()
  desgasteAutos.actualizar(dt,p)
  if(!quieta){
  vida(p,dt,now,entorno)
  coches.actualizar(dt,p,entorno,!cargaInicial.hidden)
  ambulantes.actualizar(dt,p,entorno,now)
  jauria.actualizar(dt,p)
  // También mientras carga: al entrar, la calle ya está cerrada y no hay tirones por armar a la gente.
  ciclo.actualizar(dt,p,!!p.seat?.avion)
  deporte.actualizar(dt,p,entorno)
  }
  actualizarTramos(p,now)
  lucesCruce(p)
  if(!quieta){
   scene.userData.vidaCentro?.(dt)
   scene.userData.vidaZonaG?.(dt)
   gente.actualizar(dt,now)
  }
  if(cargaInicial.hidden){mision.actualizar(dt,now);camello.actualizar(dt,now);jugadorSalud.actualizar(dt);malos.actualizar(dt);ley.actualizar(dt,(jugador.estado.velocidad||0)<.5);mecanica.actualizar();if(!quieta)hogar.actualizar(dt);red.actualizar(dt,jugador.estado)}
  fachadas.actualizar({x:p.x,z:p.z,vx:p.v*sin(p.a),vz:-p.v*cos(p.a),dx:sin(p.a+p.aim),dz:-cos(p.a+p.aim)})
  if(now-uiTime>90){
   actualizarSur(p,horaLocal)
   const volando=p.seat?.avion
   if(pruebas&&volando)informar('#cota',tr('{n} m s. n. m.',{n:formatoAltura.format(Math.round(2550+p.seat.e.y))}))
   else if(pruebas){
    const pct=pendiente(p.x,p.z,p.a)*100+(piso.nivelCamara(p.x+3*sin(p.a),p.z-3*cos(p.a))-piso.nivelCamara(p.x-3*sin(p.a),p.z+3*cos(p.a)))*100/6
    informar('#cota',tr('{n} m s. n. m.',{n:formatoAltura.format(Math.round(2550+altura(p.x,p.z)+piso.offset))})+'   ·   '+(pct>.05?'↗ +':pct<-.05?'↘ −':'→ ')+tr('{n} %',{n:Math.abs(pct).toFixed(1).replace('.',coma)}))
   }
   tableroBus.mostrar(piso.itinerario)
   informar('#road',hogar.adentro?hogar.lugar:piso.enMuseo?tr('Estación {nombre}',{nombre:'Museo Nacional'}):piso.enTerminal?tr('Aeropuerto El Dorado · {nivel}',{nivel:tr(piso.offset>9?'Nivel 3':piso.offset>4?'Salidas':'Llegadas')}):piso.enBus?tableroBus.titulo(piso.itinerario):piso.letreroCerro?piso.letreroCerro:piso.estacion?tr('Estación {nombre}',{nombre:piso.estacion.nombre}):tr(piso.offset< -1?nombrePaso(p.x,p.z)||'Deprimido de la 94':nombreVia()))
   informar('#place .micro',abs(p.x)<131&&abs(p.z+115)<150?'Bogotá  /  Chicó':(p.x>345&&p.x<570&&p.z> -253&&p.z< -103?'Bogotá  /  Parque de la 93':tr('Bogotá  /  Distrito Capital')));informar('#km',String(Math.round(abs(p.v)*3.6)))
   const cerca=p.seat?null:vehiculoAccion(piso)
   const charlar=volando||piso.enBus?null:gente.etiqueta(),puesto=volando||charlar?null:puestoCercano(),comida=puesto&&COMIDAS[puesto.tipo]
   const cabina=volando?null:elevador(),casa=hogar.adentro?hogar.etiqueta():null
   const comprar=comida&&(jugadorSalud.vida<100||!cerca)
   objetoAccion=hogar.adentro?hogar.objetivo:cabina|| (charlar?gente.objetivo:comprar?puesto:p.seat||cerca)
   altoAccion=charlar?2.08:cabina||casa?1.1:comprar?1.68:objetoAccion?.ride?1.35:objetoAccion?.sport?1.47:objetoAccion?.bus?3.2:1.98
   avisoAccion.hidden=!!p.seat||!!p.puerta||(hogar.adentro?!casa:!(cabina||cerca||charlar||comida))
   $('#salirAuto').hidden=!p.seat||!!p.puerta||(volando?!p.seat.puedeBajar():!!(p.seat.bus||p.seat.tm||p.seat.ride)&&abs(p.v)>1.05)
   if(casa)informar('#action span',casa)
   else if(hogar.adentro){} // adentro no se ofrece nada de la calle
   else if(cabina)informar('#action span',tr(cabina.texto))
   else if(charlar)informar('#action span',charlar)
   else if(comida&&(jugadorSalud.vida<100||!cerca))informar('#action span',tr('Comprar {comida} · {precio}',{comida:tr(comida.nombre),precio:pesos(comida.precio)}))
   else if(cerca){
    const quitar=!cerca.ride?'Quitar carro':cerca.tipo==='bike'?'Quitar bicicleta':'Quitar moto'
    informar('#action span',cerca.avion?tr('Subir a la avioneta'):cerca.tm?tr('Manejar TransMilenio'):cerca.bus?tr(cerca.bus.servicio==='intermunicipal'?'Manejar bus intermunicipal':'Manejar SITP'):ocupado(cerca)?tr(quitar):cerca.ride?tr('Subir a {modelo}',{modelo:tr(cerca.modelo)}):tr('Subir al carro'))
   }
   const civil=civilEnMira()
   if(civil){
    objetoAccion=civil.g.position;altoAccion=2.07;avisoAccion.hidden=false
    informar('#action span',tr('Robar'))
   }
   avisoAccion.classList.toggle('atraco',!!civil)
   puertaAccion=!!objetoAccion?.obj&&!objetoAccion.ride&&!objetoAccion.avion&&!objetoAccion.bus&&!objetoAccion.tm
   if(p.seat)informar('#action span',tr('Bajar'))
   else if(puertaAccion&&!ocupado(cerca))informar('#action span',tr('Subir'))
   avisoAccion.setAttribute('aria-label',$('#action span').textContent)
   avisoAccion.classList.toggle('enPuerta',puertaAccion&&!p.seat)
   // Un desvío marcado a un servicio dura hasta llegar o quitar la marca.
   const destino=navegacion.marca
   gps.guiar(destino?.sitio?null:mision.guia()||camello.guia(),destino,rumboMini,escalaMini)
   if(p.seat){
    $('#speed').style.setProperty('--avance',min(100,abs(p.v)*3.2)+'%')
    const estado=p.seat.salud??100
    const vidaAuto=$('#estadoAuto')
    vidaAuto.style.setProperty('--vida',estado+'%')
    vidaAuto.style.setProperty('--tinta',estado>50?'var(--menta)':estado>25?'#ffcc72':'#ff5474')
    informar('#estadoAuto',p.seat.ride||p.seat.avion||p.seat.tm||p.seat.bus?'':estado>0?tr('Estado {n} %',{n:Math.round(estado)}):tr('Averiado'))
   }
   if(!menuInicio&&$('#hud').style.display!=='none')mini()
   traerAvioneta(p.x,p.z)
   uso.sala(red.activo);uso.vehiculo(piso.enBus?'TransMilenio de pasajero':claseVehiculo(p.seat))
   uiTime=now
  }
  if(cargaInicial.hidden&&!document.hidden)uso.cuadro(now,p.x,p.z)
  if(!cargaInicial.hidden||document.hidden)t0=0
  else if(ahorrando)t0=0
  else{const ms=t0?now-t0:0;adjust(ms);marcha.cuadro(ms);t0=now}
  medirFase?.('Calle')
  if(midiendo&&contador&&cargaInicial.hidden)contador.preparar(now)
  // Un turno compartido por cuadro. Primero el mobiliario de acceso,
  // luego las cuadras en construcción o el espejo y al final las mallas
  // ya publicadas. Un envío grande no se suma al de otra cola.
  const anticipando=cargaInicial.hidden&&!prioritaria&&subidas.comenzar()
  precarga?.avanzar(prioritaria,anticipando)
  // El suavizado y la oclusión siguen a lo que avanza con la cámara.
  // En la cámara de capó no se ve: buscarlo costaba en toda la pantalla.
  const carroPropio=hood?null:p.seat?.obj
  if(carroPropio&&p.seat.avion)suavizado.propio(p.seat.vista?null:carroPropio,5.7,1.5,4.1,1.45,1)
  else if(carroPropio){const q=p.seat,moto=q.tipo==='bike'||q.tipo==='moto';suavizado.propio(carroPropio,moto?.55:q.semiancho||1.05,moto?.9:.77,q.semilargo||(moto?1.25:2.45),moto?.91:.74,q.centroZ||0)}
  else suavizado.propio(jugador.estado.visible?jugador.figura:null,.62,.9,.62,1,0,true)
  try{draw(medirFase,diagnostico?.detalle,avioneta)}
  finally{if(anticipando)subidas.terminar();plan.terminar()}
  proyectarAccion()
  medirFase?.('Dibujo')
  medicionVuelo?.cuadro(now,performance.now()-inicioTick)
  if(medirCuadro){
   const ms=performance.now()-inicioCuadro
   diagnostico?.fin(ms)
   recorrido?.registrar?.(ms)
   if(midiendo)contador?.dibujar(now,ms)
  }
 }else{t0=0;uso.pausa();contador?.reiniciar();diagnostico?.pausa()}
 if(menuInicio?.listo){
  const fin=menuInicio;menuInicio=null;fin.finalizar();return
 }
 if(!menuInicio&&!cargaInicial.hidden&&!viajando&&comprobarInicio())return
 requestAnimationFrame(tick)
}
await prepararInicio()
let precalentado=null,arranque=performance.now(),estables=0,programas=-1,cuadrosInicio=0
then=arranque
tick(arranque)
$('#hud').style.display='block'
async function prepararMedicion(){
 const {medidor,piloto}=await import('./medirVuelo.js')
 // &desde= y &km= limitan la prueba a un tramo de los 24,3 km. &alto= cambia los 200 m de crucero.
 const ruta=piloto(altura,undefined,1000*(Number(opciones.get('desde'))||0),1000*(Number(opciones.get('km'))||99),Number(opciones.get('alto'))||undefined)
 if(ruta.desde){
  viajando=true;$('#loading').hidden=false
  try{await Promise.all([ciudad.centrar(...ruta.salida),piso.preparar(...ruta.salida)])}
  finally{viajando=false;$('#loading').hidden=true}
 }
 // Sin el tope de 30 cuadros por segundo del ahorro de batería.
 modoAhorro='no';aplicarAhorro(false)
 if(sinVida)for(const o of [...cars,...traffic])o.obj.visible=false
 medicionVuelo=window.medicionVuelo=medidor({T,scene,camera,renderer,altura,c:avioneta.c,tablero:avioneta.tablero,vida:!sinVida,ruta})
 // &avioneta=aire: el mismo punto de partida, pero manda quien juega.
 if(modoVuelo==='aire'){medicionVuelo.cancelar();medicionVuelo=window.medicionVuelo=null}
}
// Sin gráficos no hay a qué entrar: seguir borraba el aviso de graficos.js y quitaba la pantalla de carga sobre un lienzo negro.
function exigirGraficos(){if(renderer.getContext().isContextLost())throw Error('Se perdieron los gráficos')}
async function prepararInicio(){
 exigirGraficos()
 const estado=$('#status'),barra=$('#track')
 estado.textContent=tr('Preparando el personaje y el tráfico…');uso.etapa('calles y tráfico')
 let personaje=!jugador.preparado
 jugador.preparado?.then(()=>{personaje=true})
 if(hypot(p.x,p.z+115)<760)precompilar?.mapas(conjunto)
 // Adelantar mallas y programas opcionales mientras se preparan las calles.
 // Las peticiones se comparten con el juego y no bloquean el arranque.
 coches.preparar()
 if(!soloVista&&!variantes)variantes=await pedirVariantes().catch(sinVariantes)
 const limite=performance.now()+10000,canal=new MessageChannel()
 apurarAutos(true)
 // Resolver las fuentes de los rótulos mientras carga (1 a 4 ms cada una en juego).
 const calentar=calentarFuentes()
 // Construir la zona inicial y montar vehículos y peatones antes de
 // presentar la cámara. Fragmentar el trabajo sin hacer avanzar el juego.
 let entorno,personas=false,autos=false
 do{
  const ahora=performance.now()
  ciudad.actualizar(p.x,p.z,false,12,p)
  mats.iluminacion?.actualizar?.(p.x,p.z,ahora)
  const vecinas=ciudad.vecinas(p.x,p.z)
  if(entorno!==vecinas){
   entorno=vecinas;personas=autos=false
   parqueo.actualizar(p,0,entorno)
   gente.actualizar(0,ahora)
  }
  coches.actualizar(0,p,entorno,true)
  if(!personas)personas=vida(p,0,ahora,entorno,true)
  if(!autos){
   const dosRuedas=updateRides(p)
   autos=!mostrarAutos(p,0)&&!dosRuedas&&!autosPorVer()
  }
  precompilar?.adelantar()
  variantes?.paso?.()
  calentar?.(3)
  if(personaje&&personas&&autos&&!gente.lista.some(q=>q.cargando&&!q.cuerpo)){
   barra.style.setProperty('--avance',.95)
   if(ciudad.listo(cercaInicial)&&fachadas.listo()&&!mats.iluminacion?.pendientes?.()&&!precompilar?.pendientes())break
  }
  // Los assets opcionales conservan su reintento normal si falla la red.
  // Si hay una cuadra a medio armar, seguir en cuanto el navegador atienda lo demás. Si sólo falta la red, esperar.
  await new Promise(r=>{if(ciudad.armando){canal.port1.onmessage=r;canal.port2.postMessage(0)}else setTimeout(r,4)})
 }while(performance.now()<limite)
 await texturasListas
 canal.port1.close()
 exigirGraficos()
 ciudad.alcanceInicial=Infinity
 ciudad.soloBajar=ciudad.listo(cercaInicial)
 // Los perros no hacen falta para entrar.
 jauria.preparar()
 if(!precompilar?.paralelo&&!soloVista){
  // Las motos y el pavimento de ciclorruta también aparecen lejos de Chicó.
  // Reusar sus mallas para anticipar esos programas sin cargar otro sector.
  const cercanos=scene.children.filter(o=>o.userData.anticiparMateriales||o.userData.ride)
  if(hypot(p.x,p.z+115)<760)cercanos.push(...conjunto)
  else for(const o of conjunto)if(o.material===mats.old)cercanos.push(o)
  if(pielInicial)cercanos.push(pielInicial)
  try{
   anticiparInicio(T,scene,camera,renderer,cercanos)
   // Este mapa de 1024 ya está descargado. Preparar sólo su primera subida,
   // que de otro modo coincide con la aparición del primer tramo de ciclorruta.
   if(mats.old?.map)renderer.initTexture?.(mats.old.map)
   if(piso.atlasTM)renderer.initTexture?.(piso.atlasTM)
  }
  catch(e){console.warn('No se pudo anticipar la vista inicial.',e)}
 }
 try{variantes?.()}catch(e){console.warn('No se pudo preparar un material.',e)}
 variantes=null;ciudad.alCeder=null
 // Solo las piezas ya montadas de los vehículos, sin pedir otros modelos.
 if(precarga)for(const o of scene.children)if(o.userData.auto&&o.visible)o.traverseVisible(precarga.agregar)
 pielInicial=null
 // Lo que falte de las fuentes, en los turnos ociosos.
 if(calentar&&!calentar(0)&&typeof requestIdleCallback==='function'){
  const seguir=plazo=>{if(!calentar(Math.max(0,plazo.timeRemaining()-2)))requestIdleCallback(seguir)}
  requestIdleCallback(seguir)
 }
 estado.textContent=tr('Preparando la vista…');uso.etapa('últimos detalles')
 barra.style.setProperty('--avance',.98)
}
function comprobarInicio(){
 if(renderer.getContext().isContextLost())return false
 adelantarRecortes()
 const n=renderer.info.programs.length
 const lista=ciudad.listo(265)&&fachadas.listo()&&!autosPorVer()&&ciclo.listo
 // Lo lejano sigue llegando durante varios segundos: aquí sólo cuenta lo que está cerca.
 estables=lista&&programas===n?estables+1:0
 programas=n
 if(++cuadrosInicio<6||estables<3&&performance.now()-arranque<6500)return false
 // Con todo cargado, crear los pipelines de Metal de lo que ya está en la
 // escena (también lo oculto por distancia) antes de quitar la pantalla.
 if(puerta?.precalentarEscena&&!soloVista){
  if(!precalentado)precalentado=puerta.precalentarEscena(scene,1500).catch(e=>console.warn('No se pudieron preparar los pipelines.',e)).then(()=>{precalentado=true})
  if(precalentado!==true)return false
 }
 // Esperar de forma asíncrona a que la GPU termine los primeros cuadros.
 // No acumular otros dibujos mientras la pantalla de carga sigue encima.
 const gl=renderer.getContext(),valla=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
 gl.flush()
 const limite=performance.now()+3500
 function presentar(){
  if(valla&&gl.clientWaitSync(valla,0,0)===gl.TIMEOUT_EXPIRED&&performance.now()<limite){
   requestAnimationFrame(presentar);return
  }
  if(valla)gl.deleteSync(valla)
  $('#track').style.setProperty('--avance',1)
  apurarAutos(false);ciudad.soloBajar=false
  if(conMenu&&!nuevaInicial){
   stop()
   menuInicio=principal({T,panel:cargaInicial,datos:(nombreVia()||'Bogotá')+'   ·   '+pesos(arsenal.plata),entrar,p,camera,jugador,blocked,calleCercana})
   then=performance.now();requestAnimationFrame(tick)
  }else entrar()
 }
 function entrar(){
  if(conMenu){
   function guardarCalle(){
    if(viajando||p.seat?.avion||hogar.adentro||piso.enTerminal||piso.enMuseo||piso.enBus||!interiorMapa(p.x,p.z))return
    const punto=[p.x,p.z,Math.atan2(Math.sin(p.a),Math.cos(p.a)),.09]
    try{localStorage.setItem('bogotown.posicion',punto.map(n=>n.toFixed(3)).join())}catch{}
   }
   guardarCalle()
   addEventListener('pagehide',guardarCalle)
   document.addEventListener('visibilitychange',()=>{if(document.hidden)guardarCalle()})
  }
  dispatchEvent(new Event('juego-listo'))
  cargaInicial.hidden=true;cargaInicial.classList.add('visto');cargaInicial.querySelector('.idiomas')?.remove()
  if(porteriaVisita)void hogar.visitar(visita)
  if(puerta)puerta.activa=true
  if(!silenciado)void ruidos.cargar()
  if((modoVuelo==='medir'||modoVuelo==='aire'))void prepararMedicion()
  if(referencia)say(tr('Vista de referencia · Muévete para caminar'))
  uso.cargado(()=>{
   const k=suavizado.reconstruye?suavizado.escala3d():1,{width,height}=renderer.domElement
   return {ancho:width*k,alto:height*k,calidad,ahorro:modoAhorro,limitado:+ahorrando,paso:marcha.paso,bajadas:marcha.bajadas}
  })
  then=performance.now();t0=0
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(presentar)
 return true
}
if(paseo)say(tr('Carrera 16 · Toca para tomar el control'))
else if(mobile&&!probar)say(tr('Mueve el círculo para caminar. Desliza para mirar.'))
function photo(){clean=!clean;$('#hud').style.display=clean?'none':'block';$('#shade').hidden=clean}
$('#photo').onclick=photo
view.addEventListener('click',()=>{if(clean)photo()})
addEventListener('keydown',e=>{if(e.code==='KeyH'&&!paused&&!e.repeat)photo()})

// Panel de prueba de los alcances (nivelGrafico.js): ?sliders=1
if(opciones.has('sliders')){
 const ir=async()=>{
  raton?.soltar()
  const gx=(-74.0563+74.0526848)*110954,gz=(4.6893-4.6771797)*110585,x=.889*gx-.4579*gz,z=-.4579*gx-.889*gz
  await viajar(x,z,-.45,.05,'Autopista Norte con 103')
  let m=null
  for(const [,q] of ciudad.activos)for(const [,,n,r] of q.d[0]||[])if(/autopista|autonorte|carrera 45\b/i.test(n||''))for(let i=1;i<r.length;i++){
   const u=r[i][0]-r[i-1][0],w=r[i][1]-r[i-1][1],l=hypot(u,w);if(l<1||w>0)continue
   const t=max(0,min(1,((x-r[i-1][0])*u+(z-r[i-1][1])*w)/l/l)),X=r[i-1][0]+u*t,Z=r[i-1][1]+w*t,d=hypot(X-x,Z-z)
   if(!m||d<m.d)m={d,X,Z,a:Math.atan2(u,-w),n}
  }
  const c=cars.find(c=>c.sport)
  if(!m||!c)return m
  c.obj.visible=true;ubicarAuto(c,m.X,m.Z,m.a);Object.assign(c,{bahia:false,contacto:0,desplazado:true,tomado:true})
  Object.assign(p,{seat:c,x:c.x,z:c.z,a:c.a,pitch:0,steer:0,aim:0,v:0,balance:0,empuje:0,arrastre:0,volante:0})
  jugador.reiniciar();suavizado.invalidar();hood=false;updateUI();return m
 }
 ;(await import('./panelGrafico.js')).sliders({ciudad,renderer,espejos:mats.sonda.espejos,ir,soltar:()=>raton?.soltar()})
}
