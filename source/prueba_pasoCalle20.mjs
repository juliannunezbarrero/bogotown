// node source/prueba_pasoCalle20.mjs
// Paso de la calle 20 bajo la losa de Hayuelos con la física del juego:
// celdas reales, colisiones de espacio.js y piso de pasarelas.js. Recorre a
// pie y en vehículo los dos sentidos, los andenes, las entradas a los
// parqueaderos, el pie del muro de contención y la subida a la plataforma
// de Jumbo hasta la losa. Los módulos se copian sin transformar.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {mkdtemp,readFile,copyFile,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const base=new URL('../dist/',import.meta.url)
const tmp=await mkdtemp(join(tmpdir(),'hayuelos-paso-'))
const cargar=nombre=>import(pathToFileURL(join(tmp,nombre+'.js')))
const gfx=`
import * as T from './three.module.min.js'
export {T}
export const scene=new T.Scene(),mats={urbano:{},env:null},mobile=true
export const renderer={shadowMap:{}},addMat=()=>{}
export class Batch{constructor(g){this.g=g}box(){}rod(){}face(){}finish(){}}
`
const stubs={
 'jardines.js':'export function* jardines(){}',
 'eje93.js':'export function* eje93(){};export function obstaculosEje93(){}',
 'package.json':'{"type":"module"}','render.js':gfx,
 'barrio.js':'export const walls=[],obstacles=[],nearRoad=()=>[100,""]',
 'cars.js':'export const cars=[],traffic=[],ubicarAuto=()=>{}',
 'autosReales.js':'export const autoReal=()=>null,medioAuto=()=>null,autoListo=()=>false,placasReales=()=>null,datosAuto=()=>undefined,prepararModeloAuto=async()=>{},teñir=()=>{},tintaInstancia=()=>0,separarTinta=()=>[]',
 'parque.js':'export const parque=()=>{},ajustarArbolesParque=()=>{},obstaculosParque=()=>{},cristalesParque=()=>{}'
}
for(const nombre of ['locales','arborizacion','separadores'])stubs[nombre+'.js']='export const '+nombre+'=()=>{}'
stubs['arborizacion.js']+=';export const arbustoOnce=()=>{},paraderoSitp=()=>{}'
const reales=['portalNortePlano','portal80Plano','santafeCementerio','santafeCementerioDatos','santafeLugares','simonBolivarParque','simonBolivarPlano','simonBolivarHitos','portalNorteAcceso','portalNortePlaza','portalNorteSurtidores','bolivarCampo','bolivarEscaleras','bolivarEscalerasDatos','bolivarSitios','bolivarPiezas','bolivarDatos','cableBolivar','cableBolivarDatos','cableBolivarEstaciones','cableBolivarMarcha','usmeNorte','usmeNortePiezas','usmeNorteParques','usmeNorteTorres','usmeNorteEscaleras','usmeNorteEscalerasDatos','usmeNorteGente','parqueTunal','parqueTunalDatos','tunjuelito','ciudadTunal','ciudadTunalDatos','tunjuelitoPortal','tunjuelitoColegios','tunjuelitoColegiosDatos','monserratePatio','monserrateQuinta','rayas','usaquenCasas','usaquenCasasDatos','usaquenPlaza','usaquenPlano','usaquenTerrazas','usaquenSitios','usaquenCerro','usaquenCerroDatos','usaquenCalles','usaquenCallesDatos','monumentoSilencio','monumentoSilencioDatos','monumentoSilencioTanque','tunjuelitoOccidente','tunjuelitoOccidenteDatos','tunjuelitoOccidenteEscaleras','tunjuelitoOccidenteEscalerasDatos','guaymaralCampoPiezas','guaymaralNorte','guaymaralNorteDatos','guaymaralVida','guaymaralSitios','guaymaralSitiosDatos','guaymaralGente','alrededorPortal','alrededorPortalDatos','alrededorParques','norteAgua','bosaOriente','bosaOrienteDatos','bosaOrientePiezas','kennedyOccidente','kennedyOccidenteParques','kennedyOccidenteDatos','kennedyOccidenteGente','kennedyOccidenteHumedales','kennedyOccidenteAgua','kennedyOccidenteTorres','kennedyOccidenteComercio','kennedyOccidenteCalles','kennedyOriente','kennedyOrienteDatos','kennedyOrientePatios','kennedyOrienteComercio','kennedyOrienteCalles','kennedyOrienteGente','humedalesCalle80','calle80Barrios','calle80BarriosDatos','humedalesCalle80Datos','calle80Comercio','usmeSur','usmeSurDatos','usmeSurPiezas','usmeSurCalle','usmeSurCalleDatos','usmeSurCeldas','usmeSurEscaleras','usmeSurEscalerasDatos','usmeSurComercio','usmeSurEjes','usmeSurVitrinas','usmeSurSuelo','usmeSurGente','monumentoSilencioGente','santafeGente','simonBolivarGente','calle80Gente','norteGente','kennedyGente','kennedyParquesDatos','tunjuelitoOccidenteGente','tunjuelitoGente','cedritosGente','campinGente','engativaGente','arbolesVecinos','monserrateInterior','monserrateJardin','monserrateTorres','norteComercio','tunjuelitoLetras','tunjuelitoOccidenteCalles','tunjuelitoOccidenteLadera','tunjuelitoOccidenteLaderaDatos','tunjuelitoOccidenteComercio','tunjuelitoComercio','portal80Comercio','subaCalles','subaGente','subaOccidente','subaOccidenteDatos','subaConejera','subaConejeraDatos','subaTorres','sanCristobalComercio','sanCristobalCalles','fontibonCalles','fontibonCallesDatos','fontibonGente','fontibonHumedales','fontibonHumedalesDatos','fontibonSitios','fontibonSitiosDatos','fontibonRonda','fontibonRondaDatos','bosaOrienteComercio','bosaOrienteGente','bosaOrienteTerminal','casasSimonBolivar','simonBolivarComercio','simonBolivarComercioDatos','casasSantafe','cedritosComercio','cedritosComercioDatos','cedritosLocales','cedritos','cedritosDatos','cedritosTorres','campinComercio','campinComercioDatos','campinObra','campinBarrio','campinBarrioDatos','puenteArandaRecetas','puenteArandaNaves','puenteArandaTableros','puenteArandaComercio','puenteArandaComercioDatos','puenteArandaHitos','puenteArandaHitosDatos','puenteArandaGrafiti','puenteArandaMurosDatos','bolivarComercio','bolivarCalles','bosaOccidenteComercio','bosaOccidenteComercioDatos','rafaelUribeCasas','rafaelUribeCalles','rafaelUribeConjuntosDatos','rafaelUribeGente','rafaelUribe','rafaelUribeDatos','rafaelUribeCatastro','rafaelUribeSeparadores','rafaelUribePrados','narinoLamina','narinoComercio','narinoComercioDatos','narinoVitrinas','narinoSitios','engativaSitiosDatos','engativaSitios','engativaBarriosDatos','engativaBarrios','engativaPatiosDatos','jaboqueDatos','jaboque','engativaComercioDatos','engativaComercio','portal80Gente','portal80Plaza','martiresSitios','martiresPatio','martiresComercio','martiresComercioDatos','martiresGente','martiresParques','portal80','portal80Acceso','portal80Letras','portal80Parque','portal80Conjuntos','portal80Barrio','colinaConjuntos','colinaParques','colinaSeparador','colinaSanRafael','colinaAgua','colinaParquesDatos','colinaConjuntosDatos','colinaCasasDatos','colinaRecetas','colinaComercio','colinaComercioDatos','colinaCedritos','colinaCedritosDatos','colinaGente','usaquenGente','candelariaIglesias','candelariaEdificios','candelariaParques','candelariaVacios','candelariaComercio','candelariaComercioDatos','candelariaBarrio','candelariaGente','subaPiezas','subaCerros','subaCerrosDatos','subaOrienteSitios','subaOrienteConjuntos','subaOrienteConjuntosDatos','subaOrienteSitiosDatos','subaOrienteComercio','subaOrienteLetras','subaOrienteVivienda','subaOrienteGente','bosaOccidenteGente','bosaOccidenteRecetas','bosaOccidenteConjuntos','bosaOccidente','bosaOccidentePiezas','bosaOccidenteParques','bosaOccidenteParquesDatos','bosaOccidenteDatos','bosaOccidenteParqueos','bosaOccidenteParqueosDatos','bosaCentro','bosaGente','bosaCentroDatos','bosaTibanica','bosaRio','bosaComercio','canalSanFrancisco','canalSanFranciscoDatos','fiscaliaEmbajada','pabloSexto','parqueNovios','granEstacion','salitreHyatt','campusNacional','campusNacionalDatos','nqsAnden','nqsDatos','nqsCentro','glorieta63','plantaTM','pisoTM','despejeTM','estacionTM','interiorArticulado','accesosTM','recorridosTM','marchaTM','flotaTM','viajeTM','pasajerosTM','puenteTM','afueraTM','caminosTM','figurasTM','pasosTM','prendasTM','estructurasTM','patina','muroCortina','elDoradoPlano','elDoradoLuz','elDoradoRotulos','elDoradoGente','elDoradoPiezas','elDoradoArquitectura','elDoradoEscaleras','elDoradoEquipos','elDoradoDetalle','elDoradoCounters','elDoradoLocales','elDoradoMovil','elDoradoAcceso','elDoradoAccesoVias','elDoradoAccesoFichas','elDoradoAccesoGuion','elDoradoAccesoAutos','elDoradoAccesoAnden','elDoradoInterior','elDoradoAire','ladoAire','elDoradoT1','elDoradoLetrero','elDoradoTrazos','elDoradoGraficas','elDoradoMobiliario','elDoradoPoses','elDoradoUtileria','elDoradoSonoro','elDoradoDatos','predioPolicia','predioPoliciaDatos','demarcacion','pasarelas','cierreBavaria','cierreCCI','hayuelos','hayuelosBarrio','hayuelosConjuntos','elDorado','salitre','uniandes','javeriana','simonBolivar','campin','atrio','titan','estacionesTM','infraestructuraTM','operacionTM','loteTM','patioTaller','titanVial','accesosViales','brillo','portalNorte','portalVial','bordeVial','soachaVial','julioMario','sanFelipe','calle26','calle26Vial','ejeAmbiental','bacata','distritoCAN','teusaquillo','parquesSalitre','museoTM','septimaPeatonal','suba','unicentro','nieves','nacional','tunal','chapinero','monumento','internacional','oro','candelaria',
 'entrada','huellasFoto','barriosLadera','clubCarmel','canalCordoba','canalCordobaDatos','calle166Piezas','colegio166','casas166Oriente','casas166Occidente','via166','calle165','montearroyoDatos','sierrasMoral','sierrasMoralDatos','montearroyo','bosqueMarques','bosqueMarquesDatos','bosqueMarquesPorteria','bosqueMedinaDatos','bosqueMedina','cerrosAlpesDatos','cerrosAlpes','bosquesCanada','bosquesCanadaDatos','laCalera','laCaleraDatos','laCaleraSitios','laCaleraPaso','adoquinDeNoche','guadalupeDatos','santuarioGuadalupe','guadalupe','colegiosChapinero','guaymaralZona','guaymaralZonaCampo','guaymaralZonaDatos','guaymaralZonaPiezas','boyacaNorte','boyacaNorteDatos','norteOriental','norteOrientalDatos','norteOrientalGente','norteOrientalCementerios','norteOrientalCementeriosDatos','norteOrientalServicios','norteOrientalServiciosDatos','norteOrientalCampus','norteOrientalCampusDatos','autopistaSur','autopistaSurPasarelas','autopistaSurDatos','autopistaSurFrentes','autopistaSurPisos','autopistaSurSeparador','separadorAvenida','hospitalesCentro','hospitalesCentroDatos','hitosOccidente','hitosOccidentePiezas','hitosOccidenteMundo','centrosSur','centrosSurDatos','centrosSurLogos','iglesiasPueblos','iglesiasPueblosDatos','hospitalesNorte','hospitalesSur','prediosGrandes','prediosGrandesDatos','prediosGrandesPiezas','prediosGrandesEscuela','prediosGrandesOlaya','prediosGrandesZona','justicia','justiciaDatos','sanAndresitos','sanAndresitosDatos','sanAndresitosMarcas','sanAndresitosAnden','centrosRestantes','hitosSoacha','venturaTerreros','granPlazaSoacha','mercurioSoacha','unisur','soachaPublicoPiezas','soachaPublicoSalud','soachaPublicoSeguridad','soachaPublicoColegios','soachaPublicoColegiosSur','soachaPublicoSena','centrosRestantesDatos','centrosRestantesLogos','centrosRestantesGente','batallones','batallonesDatos','salitreDBuses','cabinaBus','lotesParqueoIndice','planificador','turnos','telefono','soltar','techos','canchas','canchasDatos','arbolesLibres','paseosPeatonales','paseosPeatonalesDatos','zonaRosa','frentes85','autoCentro','autoNorte','autoSur','frentesAuto','obraQuince','clinicaCountry','institucionalOnce','onceNorte','octava','parqueVirrey','caiVirrey','farolesVirrey','esquinasVirrey','surVirrey','noventaycuatro','virreyOnce','septimaDetalle','japon','moderno','felicidad','fachadasNorte','norteDatos','urbana','extensionNorte','estacion69','corredores','corredoresDatos','aguaDatos','sueloPintado','parques','parquesDatos','desniveles','recortes','desnivelesDatos','monserrateComun','teatrosHistorico','plazasVirrey','crucesZonas','cruces26','cruces30','cruces68','cargaVial','crucesEspeciales','crucesEspecialesDatos','revision100','patioLiceo','metro','metroDatos','obras','obrasDatos','carrilTM','redTM','santafe','bonnaventto','hacienda','control','rides','choques','apoyos','viaductos','boyaca','tableros','rasantesTableros','medianaNorte','pasarelasDatos','perfilPasarela','carriles','espacio','hundido','cruces94','ramales94','torres','andino','unilago','sigma','teleport','torre90','noroccidente','sedes','cerramientos','predioObras','cerramientosDatos','cerramientosIndice','edificios','detalleNorte','parqueo93','cupos','autosQuietos','frentes','chico','relieve','metal','luzDelDia','sombraLejana','optica','pisosCerro','monserrate','monserrateDatos','monserrateCasas','santuarioMonserrate','santuariosLejanos','metroObras','metroObrasDatos','metroCalzadas','jardinBotanico','jardinBotanicoPlano','countryClub','countryClubDatos','compensar','compensarDatos','deportesSalitre','deportesCarrera60','patioMercado','patioMercadoDatos','casasIndice','casasPiezas','casasPieles','casasBarrios','casasComercio','casasZonas','casasFranjas','casasBase','casasCalle','casasPlana','casasLadera','casasObrero','casasMedia','casasAntiguas','casasConjuntos','casasNorte','casasPopulares','nivelGrafico','teatrosCentro','colegiosNorteDatos','colegiosNorte','celdasDeLote','humedalCordoba','humedalCordobaDatos','almacenesMarcas','almacenesOccidente','almacenesOccidenteDatos','clinicasPrivadas','clinicasPiezas','clinicaShaio','clinicaMarly','clinicaReinaSofia','clinicaMederi','clinicaSanJose','plazasMercado','plazasMercadoDatos','corabastosGente','salmona','salmonaDatos','edificiosNacion','zonaG','zonaGDatos','zonaGAvisos','patrimonioCentro','patrimonioCentroDatos','patrimonioCentroPiezas','quintaCamacho','quintaCamachoDatos','zonaT','zonaTPlano','zonaTMarcas','zonaTVida','centrosNorte','centrosNorteLogos','centrosOccidente','centrosOccidenteDatos','centrosOccidenteLogos','lugarPresencia','salitreE','salitreA','salitreASuelo','rotulosSalitre','salitreD','salitreDTerminal','salitreDPatio','salitreC','salitreCDatos','salitreCJardines','salitreCPiezas','salitreCPorterias','clinicaColombia','elRefugio','salitreB','salitreBPiezas','salitreCalle','salitreBTrazos','salitreBDatos','salitreBConjuntos','esperanza','esperanzaDatos','crucesEsperanza','rampaSotano','cauces','calle80','calle80Datos','calle80Frentes','calle80Franjas','calle80Separador','puenteGuadua','carrera13','carrera13Plano','carrera13Marcas','laCabreraDatos','laCabrera','santaAna','santaAnaDatos','teatrosChapinero','teatrosCiudad','letraMinuscula','almacenesSur','almacenesSurDatos','almacenesNorte','almacenesNorteDatos','universidadesCentro','universidadesChapinero','bordeDelicias','universidadesChapineroDatos','letrasCalle','chapineroTrece','chapineroTreceDatos','chapineroTreceInterior','chapineroTreceAnden','chapineroTreceMarcas','multicentroDatos','multicentro','pinceles','santaBarbaraDatos','santaBarbara','bellaSuizaDatos','bellaSuiza','alhambra','alhambraDatos','colina','colinaChoque','colinaDatos','nizaDatos','niza','lindaraja','lindarajaDatos','ciudadelaColsubsidioDatos','ciudadelaColsubsidio','colinaCentro','colinaCentroDatos','colinaNorte','colinaNorteDatos','crucesCiudad','calle13','calle13Datos','calle13Suelo','calle13Patios','calle13Frentes','calle13Cupo','calle53','calle53Datos','calle53Marcas','calle53Separador','calle53Anden','calle63','calle63Datos','calle63Marcas','calle63Separador','calle45','calle45Anden','calle45Datos','calle45Marcas','calle45Piezas','calle45Separador','calle63Anden','avenidaBoyaca','fichasChapinero','detalleCentro','avenidaBoyacaDatos','avenidaBoyacaMarcas','avenidaBoyacaPasarelas','avenidaBoyacaSeparador','cali','caliDatos','caliEje','caliFranjas','caliFrentes','caliSeparador','letrasTrazo','parqueColina','centrosRevisados','centrosRevisadosDatos','centrosRevisadosGente','avenidaJimenez','avenidaJimenezDatos','sanVictorinoGente','calle19','calle19Datos','calle19Gente','calle34','calle34Datos','calle34Gente','universidadesCandelaria','universidadesCandelariaDatos','universidadesNorteDatos','universidadesNorte','universidadesOccidenteDatos','sanVictorino','sanVictorinoDatos','sanVictorinoComercio','tercerMilenio','tercerMilenioDatos','tercerMilenioGente','oficinas','oficinasDatos','calle6','calle6Datos','calle6Canal','clinicaSanJoseInfantil','clinicaBarriosUnidos','salmonaVivienda','salmonaPosgrados','salitreBSueltos','three.module.min','three.core.min','soachaVida','soachaVidaIglesias','soachaVidaAvenidas','soachaVidaConjuntos','soachaInteriores','calzadaCerrada','soloProfundidad']
try{
 await Promise.all([
  ...reales.map(n=>copyFile(new URL(n+'.js',base),join(tmp,n+'.js'))),
  ...Object.entries(stubs).map(([n,s])=>writeFile(join(tmp,n),s)),
  readFile(new URL('ciudad.js',base)).then(s=>writeFile(join(tmp,'ciudad.js'),s+'\nexport {abrir}'))
 ])
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),measureText:t=>({width:t.length*15})},{get:(o,k)=>o[k]||(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 globalThis.requestAnimationFrame=setImmediate
 globalThis.fetch=async p=>new Response(await readFile(new URL(p,base)))
 const {bloqueo,registrar,cabeAuto,calleCercana}=await cargar('espacio')
 const {altura,cargarRelieve,cargarPagina}=await cargar('relieve')
 const sedes=await cargar('sedes')
 const {abrir}=await cargar('ciudad')
 const {T,scene}=await cargar('render')
 const {pasarelas}=await cargar('pasarelas')
 const H=await cargar('hayuelos')
 const {L,local,bocaOeste,bocaEste,apoyos,carrilesCalle20,perfilLosa,alzado,teselasPlataforma}=H
 await cargarRelieve()
 await Promise.all([cargarPagina(-7000,5250),cargarPagina(-7100,5400),cargarPagina(-6900,5150)])
 const celdas=['-28_21','-27_21','-28_22','-27_22']
 for(const id of celdas){
  await sedes.prepararSede(id)
  const crudo=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',base))))
  registrar(id,abrir(crudo,id))
 }
 assert.equal(typeof sedes.pisoHayuelos,'function','piso de Hayuelos registrado')
 const peaton=pasarelas(T,scene,altura)
 const pf=perfilLosa(altura)
 const W=([u,v])=>L(u,v)
 const fallos=[]
 const revisar=(ok,msg)=>{if(!ok)fallos.push(msg)}
 // Recorrido cada 25 cm entre puntos del marco local.
 function* tramo(a,b,paso=.25){
  const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(l/paso))
  for(let i=0;i<=n;i++)yield [a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]
 }
 const rumbo=(a,b)=>{const [x0,z0]=W(a),[x1,z1]=W(b);return Math.atan2(x1-x0,-(z1-z0))}
 const resumen={}
 // 1. Vehículos por los dos sentidos, de la avenida Ciudad de Cali a la
 //    carrera 82 y de vuelta, por el eje de cada calzada.
 for(const [nombre,eje] of carrilesCalle20){
  const a=[-40,eje],b=[130,eje],c={nivel:0}
  let n=0
  for(const s of [1,-1]){
   const [p,q]=s>0?[a,b]:[b,a]
   for(const pt of tramo(p,q,.5)){
    n++
    revisar(cabeAuto(...W(pt),rumbo(p,q),c,0)===0,'auto bloqueado en '+nombre+' '+pt.map(x=>x.toFixed(1)))
   }
  }
  resumen['auto_'+nombre]=n
 }
 // 2. Entradas de parqueaderos: rampas al sótano del centro desde el sentido
 //    norte y acceso de servicio de Jumbo desde el sentido sur. El juego solo
 //    deja conducir sobre calzada: el vehículo llega libre hasta el borde y
 //    el peatón recorre la rampa completa.
 for(const [nombre,p,q] of [['sotano_64',[64.5,206],[64.5,192.5]],['sotano_81',[81.4,206],[81.4,192.5]],['jumbo_servicio',[108.1,215.8],[108.1,234.5]]]){
  // Calzada libre frente a la entrada, en el sentido de circulación.
  for(const pt of tramo([p[0]-5,p[1]],[p[0]+5,p[1]],.5))revisar(cabeAuto(...W(pt),rumbo([0,p[1]],[1,p[1]]),{nivel:0},0)===0,'calzada ante '+nombre+' bloqueada en '+pt.map(x=>x.toFixed(1)))
  // Pasillo de un vehículo (radio 1 m) sin obstáculos hasta la fachada.
  for(const pt of tramo(p,q,.5))revisar(bloqueo(...W(pt),1,null,false)===0,'entrada '+nombre+' obstruida en '+pt.map(x=>x.toFixed(1)))
  for(const pt of tramo(p,q))revisar(bloqueo(...W(pt),.29,null,false)===0,'peatón en '+nombre+' bloqueado '+pt.map(x=>x.toFixed(1)))
 }
 // 3. A pie por el andén sur (bajo la losa y al pie del muro), por el borde
 //    del parqueo del centro y por el separador entre pilas.
 for(const [nombre,v,u0,u1] of [['anden_sur',221.4,-48,bocaEste+3],['borde_parqueo',201.8,-6,bocaEste+3]]){
  for(const pt of tramo([u0,v],[u1,v]))revisar(bloqueo(...W(pt),.29,null,false)===0,'peatón en '+nombre+' bloqueado '+pt.map(x=>x.toFixed(1)))
 }
 // Las pilas, columnas y el muro sí son sólidos a nivel de calle.
 for(const u of apoyos){
  revisar(bloqueo(...W([u,210.4]),.1,null,false)===1,'pila sin colisión '+u)
  revisar(bloqueo(...W([u,220.8]),.1,null,false)===1,'columna sur sin colisión '+u)
 }
 for(let u=bocaOeste+.5;u<bocaEste;u+=2)revisar(bloqueo(...W([u,223.4]),.29,null,false)===1,'muro bajo la losa abierto en '+u)
 // 4. Muro de contención: a nivel de calle es sólido donde supera medio
 //    metro y un vehículo no sube a la plataforma.
 let muro=0
 for(let u=H.rampaDesde;u<bocaOeste;u+=1){
  const h=alzado(pf,u,223.2)
  if(h<.5)continue
  muro++
  revisar(peaton.piso(...W([u,223.2]),0)===0,'el peatón trepa el muro en '+u)
  revisar(bloqueo(...W([u,223.4]),.29,null,false)===1,'pie del muro abierto en '+u)
  revisar(cabeAuto(...W([u,224]),0,{nivel:0},0)===1,'un auto entra a la plataforma en '+u)
 }
 resumen.muro_m=muro
 // 5. Subida a pie: desde el terreno junto a la avenida Ciudad de Cali por la
 //    plaza de McDonald's, la franja frente a Jumbo y la losa, con la regla de
 //    continuidad del piso (saltos menores de medio metro).
 const ruta=[[-53,226],[-40,228],[-20,232],[0,234],[20,232],[22.5,230],[40,226],[50,221],[50,200],[78,200],[78,221]]
 let h=0,max=0,pasos=0
 for(let i=1;i<ruta.length;i++)for(const pt of tramo(ruta[i-1],ruta[i])){
  const [x,z]=W(pt),y=peaton.piso(x,z,h)
  revisar(Math.abs(y-h)<.06||h===0&&y<.12,'salto de piso '+h.toFixed(2)+' → '+y.toFixed(2)+' en '+pt.map(a=>a.toFixed(1)))
  revisar(peaton.permite(x,z,h),'paso negado en '+pt.map(a=>a.toFixed(1)))
  h=y;max=Math.max(max,h);pasos++
 }
 const sobreLosa=pf.top(78)-altura(...W([78,221]))
 revisar(Math.abs(h-sobreLosa)<.05,'no termina sobre la losa '+h.toFixed(2)+' '+sobreLosa.toFixed(2))
 resumen.subida={pasos,alto_max:+max.toFixed(2),final_sobre_terreno:+h.toFixed(2)}
 // Bordes: desde la losa, la franja o la plaza no se cae a la calle, ni se
 // entra a McDonald's o a Jumbo caminando por encima.
 for(const [nombre,desde,hacia] of [['borde norte losa',[50,215],[50,181]],['boca oeste',[30,210],[22,210]],['boca este',[70,210],[83.5,210]],
  ['muro',[0,226],[0,221.5]],['McDonalds',[-22,236],[-22,240]],['Jumbo',[30,233],[30,239]],['franja este',[79,232],[84,232]]]){
  let y=H.cotaPeatonal(pf,...desde)-altura(...W(desde))
  revisar(y>.3&&peaton.piso(...W(desde),y)>0,'inicio fuera del piso '+nombre)
  for(const pt of tramo(desde,hacia)){
   const [x,z]=W(pt)
   if(!peaton.permite(x,z,y)){y=-1;break}
   y=peaton.piso(x,z,y)
  }
  revisar(y===-1,'se cae o atraviesa en '+nombre)
 }
 // 6. Teselas: cada una cubre plataforma de al menos 0,3 m y todas quedan
 //    fuera de las calzadas.
 for(const [u,v] of teselasPlataforma){
  revisar(alzado(pf,u,v)>=.3,'tesela sin plataforma '+[u,v])
  for(const [du,dv] of [[-3,-2],[3,-2],[-3,2],[3,2]])revisar(calleCercana(...W([u+du,v+dv]))[0]>0,'tesela sobre calzada '+[u,v])
 }
 // 7. Gálibo por carril bajo las vigas transversales, entre las bocas, desde el
 //    plano de rodadura de cars.js (relieve + 0,187 m). Tiene que pasar el
 //    vehículo más alto del tráfico con su malla real (índice de dist/autos).
 const indice=JSON.parse(await readFile(new URL('../dist/autos/indice.json',import.meta.url),'utf8'))
 const {perfilesCarro}=await import(new URL('../dist/cars.js',import.meta.url)).catch(()=>({perfilesCarro:null}))
 // Los buses del SITP (estilo 'bus' en perfilesCarro) quedan fuera de masAlto: los
 // padrones no caben bajo la losa. La prueba 8 exige, con la regla real de
 // transito.js, que ningún bus que no quepa pueda llegar a un tramo bajo la losa.
 const fuenteCars=await readFile(new URL('../dist/cars.js',import.meta.url),'utf8')
 const deBus=new Set([...fuenteCars.matchAll(/,'bus','(\w+)'/g)].map(m=>m[1]))
 const claves=(perfilesCarro?perfilesCarro.map(p=>p[6]):Object.keys(indice).filter(k=>!['bici','moto'].includes(indice[k].estilo))).filter(k=>!deBus.has(k))
 const masAlto=Math.max(...claves.map(k=>indice[k]?.caja?.[1]?.[1]??0))
 const busMasAlto=Math.max(0,...[...deBus].map(k=>indice[k]?.caja?.[1]?.[1]??0))
 const galibo={}
 let galiboMin=Infinity
 for(const [nombre,eje,semi] of carrilesCalle20){
  let m=Infinity
  for(let u=bocaOeste;u<=bocaEste;u+=.5)for(let v=eje-semi;v<=eje+semi;v+=.25)m=Math.min(m,pf.bajo(u)-H.cantoVigas-altura(...W([u,v]))-H.rodadura)
  galibo[nombre]=+m.toFixed(2);galiboMin=Math.min(galiboMin,m)
  revisar(m>=3.2&&m<3.6,'gálibo '+nombre+' '+m)
  revisar(m>=masAlto+.05,'gálibo '+nombre+' '+m.toFixed(2)+' para un vehículo de '+masAlto.toFixed(2))
 }
 resumen.galibo=galibo;resumen.vehiculoMasAlto=+masAlto.toFixed(2)
 // 8. Buses bajo la losa con la regla real. Se ejecuta una copia de transito.js sin
 //    cambiar su código: solo sus importaciones apuntan a módulos vacíos, salvo
 //    sentidos94.js, y se exportan construir, enCorredor y siguiente. Con ellas se arma
 //    el grafo vial de las cuatro celdas, que son toda la red de la zona. Un bus de
 //    cada servicio de busesTrafico entra por los tramos que enCorredor acepta sin
 //    tramo previo, como en la siembra. Avanza por las salidas que siguiente acepta
 //    cuando es la única disponible. Si alcanza un tramo que toque la huella entre
 //    las bocas, con 1 m de holgura en cada extremo, tiene que caber bajo el gálibo.
 //    Alcance: cubre cambios en los datos viales, en enCorredor y en el filtro de
 //    siguiente. No cubre otras vías de entrada que se añadan a transito.js, ni
 //    empujes por choques.
 const servicios=new Map()
 for(const [,clave,servicio] of fuenteCars.matchAll(/\['(\w+)','(\w+)',0x[\da-f]+,'/gi))
  servicios.set(servicio,Math.max(servicios.get(servicio)??0,indice[clave]?.caja?.[1]?.[1]??Infinity))
 revisar(servicios.size>0,'sin servicios de bus en busesTrafico')
 let regla=null
 try{
  const vacios=[copyFile(new URL('sentidos94.js',base),join(tmp,'sentidos94.js'))]
  const copia=(await readFile(new URL('transito.js',base),'utf8')).replace(/^import\s*\{([^}]*)\}\s*from\s*'\.\/(\w+)\.js'/gm,(linea,nombres,modulo)=>{
   if(modulo==='sentidos94'||modulo==='demarcacion')return linea
   vacios.push(writeFile(join(tmp,'vacio_'+modulo+'.js'),nombres.split(',').map(n=>'export const '+n.trim().split(/\s+/)[0]+'=()=>{}').join('\n')))
   return `import {${nombres}} from './vacio_${modulo}.js'`
  })
  await Promise.all([...vacios,writeFile(join(tmp,'transitoRegla.js'),copia+'\nexport {construir,enCorredor,siguiente}\nexport const nodosTransito=()=>nodos\n')])
  regla=await cargar('transitoRegla')
 }catch(e){revisar(false,'transito.js no carga para revisar el corredor de los buses: '+e.message)}
 const buses={}
 if(regla){
  const {construir,enCorredor,siguiente,nodosTransito}=regla
  const datos=[]
  for(const id of celdas)datos.push(abrir(JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',base)))),id))
  construir(datos)
  const tramos=[...nodosTransito().values()].flatMap(n=>n.salidas)
  const puntos=t=>{const n=Math.max(1,Math.ceil(Math.hypot(t.b.x-t.a.x,t.b.z-t.a.z)/.25));return Array.from({length:n+1},(_,i)=>local(t.a.x+(t.b.x-t.a.x)*i/n,t.a.z+(t.b.z-t.a.z)*i/n))}
  const bajoLosa=new Set(tramos.filter(t=>puntos(t).some(([u,v])=>u>=bocaOeste-1&&u<=bocaEste+1&&v>=180&&v<=226)))
  // Sin cobertura de cada carril de boca a boca la revisión no valdría nada.
  for(const [nombre,eje,semi] of carrilesCalle20)for(let u=bocaOeste;u<=bocaEste;u+=1)
   revisar([...bajoLosa].some(t=>puntos(t).some(([a,b])=>Math.abs(a-u)<=.5&&Math.abs(b-eje)<=semi+2)),'sin tramo de tránsito bajo la losa en '+nombre+' u='+u)
  for(const [servicio,alto] of servicios){
   const bus={servicio},r={corredor:bus,semilla:0,usados:new Set()}
   const vistos=new Set(tramos.filter(t=>enCorredor(bus,t))),cola=[...vistos]
   while(cola.length){
    const s=cola.pop()
    for(const t of s.b.salidas)if(!vistos.has(t)&&siguiente(s,r,[t])===t){vistos.add(t);cola.push(t)}
   }
   const bajo=[...vistos].filter(t=>bajoLosa.has(t))
   buses[servicio]={alto:+alto.toFixed(2),alcanzables:vistos.size,bajoLosa:bajo.length}
   revisar(!bajo.length||galiboMin>=alto+.05,'bus '+servicio+' de '+alto.toFixed(2)+' m llega bajo la losa por '+bajo[0]?.nombre+' con gálibo '+galiboMin.toFixed(2))
  }
  resumen.tramosBajoLosa={n:bajoLosa.size,nombres:[...new Set([...bajoLosa].map(t=>t.nombre))]}
 }
 resumen.busesBajoLosa={busMasAlto:+busMasAlto.toFixed(2),servicios:buses}
 if(fallos.length){
  // Un ejemplo y el total por clase de fallo.
  const clases=new Map()
  for(const f of fallos){const k=f.replace(/[-\d.,→ ]+$/,'');clases.set(k,[...(clases.get(k)??[]),f])}
  for(const [k,l] of clases)console.error(l.length,'×',l[0])
 }
 assert.equal(fallos.length,0)
 console.log(JSON.stringify(resumen))
}finally{
 await rm(tmp,{recursive:true,force:true})
}
