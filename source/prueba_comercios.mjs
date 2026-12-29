// node source/prueba_comercios.mjs
// Ejercita el streaming real sin navegador. Solo se simulan el renderizador,
// la latencia del módulo comercial y las capas ajenas a los comercios.
import assert from 'node:assert/strict'
import {mkdtemp,readdir,readFile,writeFile,copyFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {gunzipSync} from 'node:zlib'
import {setTimeout as pausa} from 'node:timers/promises'

const base=new URL('../dist/',import.meta.url)
const tmp=await mkdtemp(join(tmpdir(),'chico-comercios-'))
const cargar=n=>import(pathToFileURL(join(tmp,n+'.js')))
const leer=p=>readFile(new URL(p,base))
const peticiones=new Map()
let atlasCompartidos=0
const originales={fetch:globalThis.fetch,performance:globalThis.performance,document:globalThis.document}
const gfx=`
import * as T from './three.module.min.js'
export {T}
export const scene=new T.Scene(),mats={},mobile=true,renderer={shadowMap:{}}
export function addMat(k){return mats[k]=new T.MeshPhongMaterial()}
export class Batch{
 constructor(g){this.g=g;g.userData.cebras=0;g.userData.avisos=[]}
 face(m,p,c,uv){
  if(m==='paint'&&c===0xc5c3b4)this.g.userData.cebras++
  if(m==='rotulos')this.g.userData.avisos.push(uv)
 }
 box(){} rod(){} finish(){}
}
`
// El número de evaluaciones se puede observar sin modificar los módulos.
const puerta=`
export const evaluados=[]
export let espera,liberar
export function retener(){espera=new Promise(resolve=>{liberar=resolve})}
export async function entrar(nombre){evaluados.push(nombre);if(nombre==='locales')await espera}
`
const observar=nombre=>`
import {entrar} from './puerta.js'
// El juego sigue con el generador común si un módulo no carga; aquí eso es una falla, no un aviso.
const avisar=console.warn;let faltantes=0
console.warn=(...a)=>{if(a.some(e=>e?.code==='ERR_MODULE_NOT_FOUND')){faltantes++;process.exitCode=1}avisar(...a)}
process.on('exit',()=>{if(faltantes)console.error('Módulos sin cargar en la prueba: '+faltantes)})
export * from './base-${nombre}.js'
await entrar('${nombre}')
`
async function preparar(){
 const stubs={
  'jardines.js':'export function* jardines(){}',
  'eje93.js':'export function* eje93(){};export function obstaculosEje93(){}',
  'package.json':'{"type":"module"}','render.js':gfx,'puerta.js':puerta,
  'parque.js':`export const parque=()=>{},ajustarArbolesParque=()=>{},apoyo=()=>0,
               cristalesParque=()=>{},hojarasca=()=>{}`,
  'espacio.js':'export const registrar=()=>{},retirar=()=>{}',
  'sedes.js':'export const prepararSede=()=>{},calleAntigua=()=>false,conjuntoDe=()=>{};export function* dibujarConjuntos(){};export function* entornoNorte(){}'
 }
 for(const n of ['arborizacion','separadores','edificios'])stubs[n+'.js']='export const '+n+'=()=>{}'
 const reales=['rayas','arbolesVecinos','portalNortePlano','portal80Plano','monserrateInterior','monserrateJardin','monserrateTorres','portal80Gente','portal80Plaza','martiresSitios','martiresPatio','martiresComercio','martiresComercioDatos','martiresGente','martiresParques','portal80','portal80Acceso','portal80Letras','portal80Parque','portal80Conjuntos','portal80Barrio','colinaConjuntos','colinaParques','colinaSeparador','colinaSanRafael','colinaAgua','colinaParquesDatos','colinaConjuntosDatos','colinaCasasDatos','colinaRecetas','colinaComercio','colinaComercioDatos','colinaCedritos','colinaCedritosDatos','cedritosLocales','colinaGente','usaquenGente','candelariaIglesias','candelariaEdificios','candelariaParques','candelariaVacios','candelariaComercio','candelariaComercioDatos','candelariaBarrio','candelariaGente','usaquenCasas','usaquenCasasDatos','usaquenPlaza','usaquenPlano','usaquenTerrazas','usaquenSitios','usaquenCerro','usaquenCerroDatos','usaquenCalles','usaquenCallesDatos','monumentoSilencio','monumentoSilencioDatos','monumentoSilencioTanque','tunjuelitoOccidente','tunjuelitoOccidenteDatos','tunjuelitoOccidenteEscaleras','tunjuelitoOccidenteEscalerasDatos','guaymaralCampoPiezas','guaymaralNorte','guaymaralNorteDatos','guaymaralVida','guaymaralSitios','guaymaralSitiosDatos','guaymaralGente','alrededorPortal','alrededorPortalDatos','alrededorParques','norteAgua','bosaOriente','bosaOrienteDatos','bosaOrientePiezas','bosaOrienteComercio','bosaOrienteGente','bosaOrienteTerminal','kennedyOccidente','kennedyOccidenteParques','kennedyOccidenteDatos','kennedyOccidenteGente','kennedyOccidenteHumedales','kennedyOccidenteAgua','kennedyOccidenteTorres','kennedyOccidenteComercio','kennedyOccidenteCalles','kennedyOriente','kennedyOrienteDatos','kennedyOrientePatios','kennedyOrienteComercio','kennedyOrienteCalles','kennedyOrienteGente','humedalesCalle80','calle80Barrios','calle80BarriosDatos','humedalesCalle80Datos','calle80Comercio','usmeSur','usmeSurDatos','usmeSurPiezas','usmeSurCalle','usmeSurCalleDatos','usmeSurCeldas','usmeSurEscaleras','usmeSurEscalerasDatos','usmeSurComercio','usmeSurEjes','usmeSurVitrinas','usmeSurSuelo','usmeSurGente','tunjuelitoGente','tunjuelitoOccidenteGente','kennedyGente','kennedyParquesDatos','norteGente','calle80Gente','simonBolivarGente','santafeGente','cedritosGente','campinGente','campinComercioDatos','fontibonGente','fontibonCallesDatos','monumentoSilencioGente','rafaelUribeGente','rafaelUribeCalles','engativaComercioDatos','engativaGente','subaPiezas','subaCerros','subaCerrosDatos','subaOrienteSitios','subaOrienteConjuntos','subaOrienteConjuntosDatos','subaOrienteSitiosDatos','subaOrienteComercio','subaOrienteLetras','subaOrienteVivienda','subaOrienteGente','bosaOccidenteGente','bosaOccidenteComercioDatos','bosaCentro','bosaGente','bosaCentroDatos','bosaTibanica','bosaRio','surVirrey','planificador','inflar','entrada','turnos','telefono','soltar','techos','canchas','canchasDatos','arbolesLibres','paseosPeatonales','paseosPeatonalesDatos','puenteTM','edificiosFoto','frentes85','corredores','corredoresDatos','urbana','extensionNorte','aguaDatos','sueloPintado','parques','parquesDatos','estacionesTM','operacionTM','portalVial','bordeVial','soachaVial','titanVial','accesosViales','desniveles','recortes','desnivelesDatos','monserrateComun','teatrosHistorico','plazasVirrey','crucesZonas','cruces26','cruces30','cruces68','cargaVial','crucesEspeciales','crucesEspecialesDatos','revision100','patioLiceo','metro','metroDatos','obras','obrasDatos','carrilTM','recorridosTM','plantaTM','pisoTM','despejeTM','accesosTM','estructurasTM','demarcacion','medianaNorte','redTM','ciudad','parqueo93','cupos','autosQuietos','frentes','cruces94','ramales94','chico','luzDelDia','sombraLejana','optica','relieve','pisosCerro','monserrate','monserrateDatos','monserrateCasas','santuarioMonserrate','santuariosLejanos','metroObras','metroObrasDatos','metroCalzadas','jardinBotanico','jardinBotanicoPlano','countryClub','countryClubDatos','compensar','compensarDatos','deportesSalitre','deportesCarrera60','nivelGrafico','teatrosCentro','colegiosNorteDatos','colegiosNorte','celdasDeLote','humedalCordoba','humedalCordobaDatos','almacenesMarcas','almacenesOccidente','almacenesOccidenteDatos','clinicasPrivadas','clinicasPiezas','clinicaShaio','clinicaMarly','clinicaReinaSofia','clinicaMederi','clinicaSanJose','plazasMercado','plazasMercadoDatos','corabastosGente','salmona','salmonaDatos','edificiosNacion','zonaG','zonaGDatos','zonaGAvisos','patrimonioCentro','patrimonioCentroDatos','patrimonioCentroPiezas','quintaCamacho','quintaCamachoDatos','zonaT','zonaTPlano','zonaTMarcas','zonaTVida','centrosNorte','centrosNorteLogos','centrosOccidente','centrosOccidenteDatos','centrosOccidenteLogos','lugarPresencia','salitreE','salitreA','salitreASuelo','rotulosSalitre','salitreD','salitreDTerminal','salitreDPatio','salitreC','salitreCDatos','salitreCJardines','salitreCPiezas','salitreCPorterias','clinicaColombia','elRefugio','salitreB','salitreBPiezas','salitreCalle','salitreBTrazos','salitreBDatos','salitreBConjuntos','esperanza','esperanzaDatos','crucesEsperanza','rampaSotano','salitreDBuses','cabinaBus','cauces','rasantesTableros','calle80','calle80Datos','calle80Frentes','calle80Franjas','calle80Separador','puenteGuadua','carrera13','carrera13Plano','carrera13Marcas','laCabreraDatos','laCabrera','santaAna','santaAnaDatos','teatrosChapinero','teatrosCiudad','letraMinuscula','almacenesSur','almacenesSurDatos','almacenesNorte','almacenesNorteDatos','universidadesCentro','universidadesChapinero','bordeDelicias','universidadesChapineroDatos','letrasCalle','chapineroTrece','chapineroTreceDatos','chapineroTreceInterior','chapineroTreceAnden','chapineroTreceMarcas','multicentroDatos','multicentro','pinceles','santaBarbaraDatos','santaBarbara','bellaSuizaDatos','bellaSuiza','alhambra','alhambraDatos','colina','colinaChoque','colinaDatos','nizaDatos','niza','lindaraja','lindarajaDatos','ciudadelaColsubsidioDatos','ciudadelaColsubsidio','colinaCentro','colinaCentroDatos','colinaNorte','colinaNorteDatos','crucesCiudad','calle13','calle13Datos','calle13Suelo','calle13Patios','calle13Frentes','calle13Cupo','calle53','calle53Datos','calle53Marcas','calle53Separador','calle53Anden','calle63','calle63Datos','calle63Marcas','calle63Separador','calle45','calle45Anden','calle45Datos','calle45Marcas','calle45Piezas','calle45Separador','calle63Anden','avenidaBoyaca','fichasChapinero','detalleCentro','casasPiezas','casasPieles','avenidaBoyacaDatos','avenidaBoyacaMarcas','avenidaBoyacaPasarelas','avenidaBoyacaSeparador','cali','caliDatos','caliEje','caliFranjas','caliFrentes','caliSeparador','letrasTrazo','centrosRevisados','centrosRevisadosDatos','centrosRevisadosGente','oficinas','oficinasDatos','avenidaJimenez','avenidaJimenezDatos','sanVictorinoGente','calle19','calle19Datos','calle19Gente','calle34','calle34Datos','calle34Gente','universidadesCandelaria','universidadesCandelariaDatos','universidadesNorteDatos','universidadesNorte','universidadesOccidenteDatos','sanVictorino','sanVictorinoDatos','sanVictorinoComercio','tercerMilenio','tercerMilenioDatos','tercerMilenioGente','calle6','calle6Datos','calle6Canal','clinicaSanJoseInfantil','clinicaBarriosUnidos','salmonaVivienda','salmonaPosgrados','barriosLadera','clubCarmel','canalCordoba','canalCordobaDatos','calle166Piezas','colegio166','casas166Oriente','casas166Occidente','via166','calle165','montearroyoDatos','sierrasMoral','sierrasMoralDatos','montearroyo','bosqueMarques','bosqueMarquesDatos','bosqueMarquesPorteria','bosqueMedinaDatos','bosqueMedina','cerrosAlpesDatos','cerrosAlpes','bosquesCanada','bosquesCanadaDatos','laCalera','laCaleraDatos','laCaleraSitios','laCaleraPaso','adoquinDeNoche','guadalupeDatos','santuarioGuadalupe','guadalupe','colegiosChapinero','guaymaralZona','guaymaralZonaCampo','guaymaralZonaDatos','guaymaralZonaPiezas','ladoAire','boyacaNorte','boyacaNorteDatos','norteOriental','norteOrientalDatos','norteOrientalGente','norteOrientalCementerios','norteOrientalCementeriosDatos','norteOrientalServicios','norteOrientalServiciosDatos','norteOrientalCampus','norteOrientalCampusDatos','autopistaSur','autopistaSurPasarelas','autopistaSurDatos','autopistaSurFrentes','autopistaSurPisos','autopistaSurSeparador','separadorAvenida','hospitalesCentro','hospitalesCentroDatos','hitosOccidente','hitosOccidentePiezas','hitosOccidenteMundo','centrosSur','centrosSurDatos','centrosSurLogos','iglesiasPueblos','iglesiasPueblosDatos','hospitalesNorte','hospitalesSur','prediosGrandes','prediosGrandesDatos','prediosGrandesPiezas','prediosGrandesEscuela','prediosGrandesOlaya','prediosGrandesZona','justicia','justiciaDatos','sanAndresitos','sanAndresitosDatos','sanAndresitosMarcas','sanAndresitosAnden','centrosRestantes','hitosSoacha','venturaTerreros','granPlazaSoacha','mercurioSoacha','unisur','soachaPublicoPiezas','soachaPublicoSalud','soachaPublicoSeguridad','soachaPublicoColegios','soachaPublicoColegiosSur','soachaPublicoSena','centrosRestantesDatos','centrosRestantesLogos','centrosRestantesGente','batallones','batallonesDatos','salitreBSueltos','three.module.min','three.core.min','soachaVida','soachaVidaIglesias','soachaVidaAvenidas','soachaVidaConjuntos','soachaInteriores','soloProfundidad']
 const diferidos=['locales','cafes','tiendas']
 for(const n of diferidos)stubs[n+'.js']=observar(n)
 stubs['edificios.js']+=';export const preparar=()=>{}'
 await Promise.all([
  ...reales.map(n=>copyFile(new URL(n+'.js',base),join(tmp,n+'.js'))),
  ...diferidos.map(n=>copyFile(new URL(n+'.js',base),join(tmp,'base-'+n+'.js'))),
  ...Object.entries(stubs).map(([n,s])=>writeFile(join(tmp,n),s))
 ])
 globalThis.fetch=async ruta=>{
  peticiones.set(ruta,(peticiones.get(ruta)||0)+1)
  return new Response(await leer(ruta))
 }
 globalThis.document={createElement(){
  const canvas={}
  const ctx=new Proxy({canvas,createLinearGradient:()=>({addColorStop(){}}),
   getTransform:()=>({e:0,f:0}),measureText:s=>({width:s.length*12})},{get:(o,k)=>o[k]??(()=>{})})
  canvas.getContext=(tipo,opciones)=>{
   if(canvas.width===1120&&canvas.height===640){
    assert.equal(opciones?.willReadFrequently,true)
    atlasCompartidos++
   }
   return ctx
  }
  return canvas
 }}
}
function casilla(uv,columnas,filas,id,m){
 let indice
 for(let i=0;i<uv.length;i+=2){
  const u=m?m[0]*uv[i]+m[3]*uv[i+1]+m[6]:uv[i]
  const v=m?m[1]*uv[i]+m[4]*uv[i+1]+m[7]:uv[i+1]
  const x=Math.floor(u*columnas),y=Math.floor((1-v)*filas)
  assert.ok(x>=0&&x<columnas&&y>=0&&y<filas,id+' fuera de su atlas')
  if(indice===undefined)indice=y*columnas+x
  else assert.equal(y*columnas+x,indice,id+' mezcla imágenes de dos locales')
 }
 assert.notEqual(indice,undefined,id+' sin coordenadas de textura')
 return indice
}
function validarAtlas(g){
 const {avisos,rotulos}=g.userData
 assert.ok(avisos.length>0&&rotulos?.map,g.name+' sin material comercial')
 const mapa=rotulos.map
 mapa.updateMatrix()
 const m=mapa.matrix.elements,usadas=new Set()
 const columnas=mapa.image.width/320,filas=mapa.image.height/56
 assert.ok(Number.isInteger(columnas)&&columnas<=3&&Number.isInteger(filas))
 for(const uv of avisos)usadas.add(casilla(uv,columnas,filas,g.name,m))
 assert.ok(columnas*filas-usadas.size<3,g.name+' reservó una fila vacía')
}
async function probarInventario(){
 const {Batch,T}=await cargar('render'),{locales}=await cargar('locales')
 let sectores=0,rotulos=0,fichas=0,vidrios=0
 // Incluir también las fichas que el parque sustituye por terrazas propias.
 // Aquí se ejerce el catálogo sin exigir que estén todos los sectores activos.
 class Inspeccion extends Batch{
  face(m,p,c,uv){
   if(m==='escaparates'){casilla(uv,5,4,this.g.name);vidrios++}
   super.face(m,p,c,uv)
  }
 }
 for(const id of await readdir(new URL('ciudad/',base))){
  if(!/^-?\d+_-?\d+\.bin$/.test(id))continue
  const d=JSON.parse(gunzipSync(await leer('ciudad/'+id)))
  if(!d[6]?.length)continue
  sectores++;fichas+=d[6].length
  for(const p of d[6]){p[0]/=10;p[1]/=10;p[2]/=1000;p[3]/=10}
  const g=new T.Group()
  g.name=id
  locales(new Inspeccion(g),d,2)
  if(g.userData.avisos.length){validarAtlas(g);rotulos++}
  else assert.ok(!g.userData.rotulos,id+' asignó un atlas vacío')
 }
 assert.ok(sectores>0&&vidrios>0&&rotulos>0)
 console.log(sectores+' sectores, '+rotulos+' atlas de rótulos, '+fichas+' fichas y '+vidrios+' paños de vitrina.')
}
try{
 await preparar()
 const html=(await leer('index.html')).toString()
 assert.doesNotMatch(html,/<link[^>]+href=["'](?:\.\/)?(?:tiendas|cafes|locales)\.js["']/i)
 const {scene,mats}=await cargar('render'),barrera=await cargar('puerta')
 // Las celdas y sitios de abajo están medidos para el detalle completo a 88 m.
 ;(await cargar('nivelGrafico')).R.fino=88
 const mapa=(await cargar('ciudad')).sectores()
 const ver=(id,n)=>scene.getObjectByName('Sector '+id+' · '+n)
 let reloj=0,paso=0
 // La prueba avanza el reloj de las decisiones de LOD de forma explícita.
 globalThis.performance={now:()=>reloj+=paso}
 async function llegar(x,z,condicion=()=>mapa.listo()){
  mapa.actualizar(x,z,true)
  for(let i=0;i<2500;i++){
   await pausa(1)
   mapa.actualizar(x,z)
   if(condicion())return
  }
  assert.fail('Sector sin preparar en '+x+','+z)
 }
 await llegar(5.45,-140.25)
 assert.deepEqual(barrera.evaluados,[],'Se importaron negocios en el sector inicial vacío')
 const datos=JSON.parse(gunzipSync(await leer('ciudad/1_0.bin')))
 const marcas=datos[7].reduce((n,[,,,w])=>n+2*Math.floor(w/100/.88)+(w>310?1:0),0)
 const medio=ver('1_0',1)
 assert.ok(marcas>0)
 assert.equal(medio.userData.cebras,marcas)
 assert.equal(medio.userData.avisos.length,0)
 // El sector ya está en caché. Acercarse recorre los umbrales de descarga
 // y de detalle sin volver a pedir su geometría y sin perder las cebras.
 barrera.retener()
 await llegar(35,-140,()=>barrera.evaluados.includes('locales'))
 assert.equal(ver('1_0',1),medio)
 mapa.actualizar(43,-140,true)
 assert.equal(ver('1_0',1),medio)
 assert.ok(!mapa.listo())
 reloj=3200
 await llegar(43,-140)
 const provisional=ver('1_0',2)
 assert.equal(provisional.userData.cebras,marcas)
 assert.equal(provisional.userData.avisos.length,0)
 barrera.liberar()
 await llegar(43,-140,()=>ver('1_0',2)?.userData.rotulos)
 const final=ver('1_0',2)
 assert.equal(final.userData.cebras,marcas)
 assert.equal(provisional.parent,null)
 validarAtlas(final)
 let liberado=0
 final.userData.rotulos.map.addEventListener('dispose',()=>liberado++)
 await llegar(393,-139.2)
 validarAtlas(ver('2_0',2))
 await llegar(77,327)
 validarAtlas(ver('0_2',2))
 validarAtlas(ver('0_1',2))
 await llegar(104,-265)
 validarAtlas(ver('1_-1',2))
 await llegar(5.45,-140.25)
 assert.equal(liberado,1,'El atlas debe liberarse al bajar de nivel')
 // Interrumpir una subida de detalle justo después de dibujar el atlas
 // y antes de terminar la malla. El sector medio sigue siendo visible.
 const anterior=ver('1_0',1),previo=mats.rotulos
 paso=.125
 for(let i=0;i<1200&&mats.rotulos===previo;i++)mapa.actualizar(43,-140,i===0,.05)
 const descartado=mats.rotulos
 assert.ok(descartado&&descartado!==previo,'Falta la textura en preparación')
 assert.equal(ver('1_0',1),anterior)
 assert.ok(!ver('1_0',2))
 let descartes=0
 descartado.map.addEventListener('dispose',()=>descartes++)
 mapa.actualizar(5.45,-140.25,true,.05)
 assert.equal(descartes,1,'Debe liberarse el atlas del sector cancelado')
 assert.notEqual(mats.rotulos,descartado)
 assert.equal(ver('1_0',1),anterior)
 paso=0
 await llegar(43,-140)
 validarAtlas(ver('1_0',2))
 assert.notEqual(ver('1_0',2).userData.rotulos,final.userData.rotulos)
 assert.deepEqual([...barrera.evaluados].sort(),['cafes','locales','tiendas'])
 assert.equal(peticiones.get('ciudad/1_0.bin?arbolado=2'),1)
 await probarInventario()
 assert.equal(atlasCompartidos,1,'Un único atlas común de vitrinas para todos los sectores')
 console.log('Comercios diferidos, cruces, caché, red lenta, cancelación y liberación de atlas verificados.')
}finally{
 Object.assign(globalThis,originales)
 await rm(tmp,{recursive:true,force:true})
}
