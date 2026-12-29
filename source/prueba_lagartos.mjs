// Club Los Lagartos. Misma geometría de accesos, sedes y cerramiento que en el juego.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {mkdtemp,readFile,copyFile,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const base=new URL('../dist/',import.meta.url)
const tmp=await mkdtemp(join(tmpdir(),'lagartos-prueba-'))
const cargar=nombre=>import(pathToFileURL(join(tmp,nombre+'.js')))
const gfx=`
import * as T from './three.module.min.js'
// El juego sigue con el generador común si un módulo no carga; aquí eso es una falla, no un aviso.
const avisar=console.warn;let faltantes=0
console.warn=(...a)=>{if(a.some(e=>e?.code==='ERR_MODULE_NOT_FOUND')){faltantes++;process.exitCode=1}avisar(...a)}
process.on('exit',()=>{if(faltantes)console.error('Módulos sin cargar en la prueba: '+faltantes)})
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
const reales=['portalNortePlano','portal80Plano','santafeCementerio','santafeCementerioDatos','santafeLugares','simonBolivarParque','simonBolivarPlano','simonBolivarHitos','portalNorteAcceso','portalNortePlaza','portalNorteSurtidores','bolivarCampo','bolivarEscaleras','bolivarEscalerasDatos','bolivarSitios','bolivarPiezas','bolivarDatos','cableBolivar','cableBolivarDatos','cableBolivarEstaciones','cableBolivarMarcha','usmeNorte','usmeNortePiezas','usmeNorteParques','usmeNorteTorres','usmeNorteEscaleras','usmeNorteEscalerasDatos','usmeNorteGente','parqueTunal','parqueTunalDatos','tunjuelito','ciudadTunal','ciudadTunalDatos','tunjuelitoPortal','tunjuelitoColegios','tunjuelitoColegiosDatos','monserratePatio','monserrateQuinta','rayas','usaquenCasas','usaquenCasasDatos','usaquenPlaza','usaquenPlano','usaquenTerrazas','usaquenSitios','usaquenCerro','usaquenCerroDatos','usaquenCalles','usaquenCallesDatos','monumentoSilencio','monumentoSilencioDatos','monumentoSilencioTanque','tunjuelitoOccidente','tunjuelitoOccidenteDatos','tunjuelitoOccidenteEscaleras','tunjuelitoOccidenteEscalerasDatos','guaymaralCampoPiezas','guaymaralNorte','guaymaralNorteDatos','guaymaralVida','guaymaralSitios','guaymaralSitiosDatos','guaymaralGente','alrededorPortal','alrededorPortalDatos','alrededorParques','norteAgua','bosaOriente','bosaOrienteDatos','bosaOrientePiezas','kennedyOccidente','kennedyOccidenteParques','kennedyOccidenteDatos','kennedyOccidenteGente','kennedyOccidenteHumedales','kennedyOccidenteAgua','kennedyOccidenteTorres','kennedyOccidenteComercio','kennedyOccidenteCalles','kennedyOriente','kennedyOrienteDatos','kennedyOrientePatios','kennedyOrienteComercio','kennedyOrienteCalles','kennedyOrienteGente','humedalesCalle80','calle80Barrios','calle80BarriosDatos','humedalesCalle80Datos','calle80Comercio','usmeSur','usmeSurDatos','usmeSurPiezas','usmeSurCalle','usmeSurCalleDatos','usmeSurCeldas','usmeSurEscaleras','usmeSurEscalerasDatos','usmeSurComercio','usmeSurEjes','usmeSurVitrinas','usmeSurSuelo','usmeSurGente','monumentoSilencioGente','santafeGente','simonBolivarGente','calle80Gente','norteGente','kennedyGente','kennedyParquesDatos','tunjuelitoOccidenteGente','tunjuelitoGente','cedritosGente','campinGente','engativaGente','arbolesVecinos','monserrateInterior','monserrateJardin','monserrateTorres','norteComercio','tunjuelitoLetras','tunjuelitoOccidenteCalles','tunjuelitoOccidenteLadera','tunjuelitoOccidenteLaderaDatos','tunjuelitoOccidenteComercio','tunjuelitoComercio','portal80Comercio','subaCalles','subaGente','subaOccidente','subaOccidenteDatos','subaConejera','subaConejeraDatos','subaTorres','sanCristobalComercio','sanCristobalCalles','fontibonCalles','fontibonCallesDatos','fontibonGente','fontibonHumedales','fontibonHumedalesDatos','fontibonSitios','fontibonSitiosDatos','fontibonRonda','fontibonRondaDatos','bosaOrienteComercio','bosaOrienteGente','bosaOrienteTerminal','casasSimonBolivar','simonBolivarComercio','simonBolivarComercioDatos','casasSantafe','cedritosComercio','cedritosComercioDatos','cedritosLocales','cedritos','cedritosDatos','cedritosTorres','campinComercio','campinComercioDatos','campinObra','campinBarrio','campinBarrioDatos','puenteArandaRecetas','puenteArandaNaves','puenteArandaTableros','puenteArandaComercio','puenteArandaComercioDatos','puenteArandaHitos','puenteArandaHitosDatos','puenteArandaGrafiti','puenteArandaMurosDatos','bolivarComercio','bolivarCalles','bosaOccidenteComercio','bosaOccidenteComercioDatos','rafaelUribeCasas','rafaelUribeCalles','rafaelUribeConjuntosDatos','rafaelUribeGente','rafaelUribe','rafaelUribeDatos','rafaelUribeCatastro','rafaelUribeSeparadores','rafaelUribePrados','narinoLamina','narinoComercio','narinoComercioDatos','narinoVitrinas','narinoSitios','engativaSitiosDatos','engativaSitios','engativaBarriosDatos','engativaBarrios','engativaPatiosDatos','jaboqueDatos','jaboque','engativaComercioDatos','engativaComercio','portal80Gente','portal80Plaza','martiresSitios','martiresPatio','martiresComercio','martiresComercioDatos','martiresGente','martiresParques','portal80','portal80Acceso','portal80Letras','portal80Parque','portal80Conjuntos','portal80Barrio','colinaConjuntos','colinaParques','colinaSeparador','colinaSanRafael','colinaAgua','colinaParquesDatos','colinaConjuntosDatos','colinaCasasDatos','colinaRecetas','colinaComercio','colinaComercioDatos','colinaCedritos','colinaCedritosDatos','colinaGente','usaquenGente','candelariaIglesias','candelariaEdificios','candelariaParques','candelariaVacios','candelariaComercio','candelariaComercioDatos','candelariaBarrio','candelariaGente','subaPiezas','subaCerros','subaCerrosDatos','subaOrienteSitios','subaOrienteConjuntos','subaOrienteConjuntosDatos','subaOrienteSitiosDatos','subaOrienteComercio','subaOrienteLetras','subaOrienteVivienda','subaOrienteGente','bosaOccidenteGente','bosaOccidenteRecetas','bosaOccidenteConjuntos','bosaOccidente','bosaOccidentePiezas','bosaOccidenteParques','bosaOccidenteParquesDatos','bosaOccidenteDatos','bosaOccidenteParqueos','bosaOccidenteParqueosDatos','bosaCentro','bosaGente','bosaCentroDatos','bosaTibanica','bosaRio','bosaComercio','canalSanFrancisco','canalSanFranciscoDatos','plantaTM','pisoTM','despejeTM','estacionTM','interiorArticulado','accesosTM','recorridosTM','marchaTM','flotaTM','viajeTM','pasajerosTM','puenteTM','afueraTM','caminosTM','figurasTM','pasosTM','prendasTM','estructurasTM','patina','muroCortina','elDoradoPlano','elDoradoLuz','elDoradoRotulos','elDoradoGente','elDoradoPiezas','elDoradoArquitectura','elDoradoEscaleras','elDoradoEquipos','elDoradoDetalle','elDoradoCounters','elDoradoLocales','elDoradoMovil','elDoradoAcceso','elDoradoAccesoVias','elDoradoAccesoFichas','elDoradoAccesoGuion','elDoradoAccesoAutos','elDoradoAccesoAnden','elDoradoInterior','elDoradoAire','ladoAire','elDoradoT1','elDoradoLetrero','elDoradoTrazos','elDoradoGraficas','elDoradoMobiliario','elDoradoPoses','elDoradoUtileria','elDoradoSonoro','elDoradoDatos','campusNacional','campusNacionalDatos','predioPolicia','predioPoliciaDatos','medianaNorte','demarcacion','canal127','canal127Datos','fontana','lagartos','lagartosDatos','cerramientoLagartos','lagartosBarrio','bulevarNiza','nizaSur','parqueNovios','pabloSexto','parqueColina','portoalegre','pasarelas','cierreBavaria','cierreCCI','hayuelos','hayuelosBarrio','hayuelosConjuntos','elDorado','salitre','granEstacion','uniandes','javeriana','simonBolivar','campin','atrio','titan','estacionesTM','infraestructuraTM','operacionTM','loteTM','patioTaller','titanVial','accesosViales','brillo','portalNorte','portalVial','bordeVial','soachaVial','julioMario','sanFelipe','calle26','calle26Vial','salitreHyatt','ejeAmbiental','bacata','distritoCAN','teusaquillo','parquesSalitre','museoTM','septimaPeatonal','suba','unicentro','nieves','nacional','tunal','chapinero','monumento','internacional','oro','candelaria','calzadaCerrada',
 'entrada','huellasFoto','barriosLadera','clubCarmel','canalCordoba','canalCordobaDatos','calle166Piezas','colegio166','casas166Oriente','casas166Occidente','via166','calle165','montearroyoDatos','sierrasMoral','sierrasMoralDatos','montearroyo','bosqueMarques','bosqueMarquesDatos','bosqueMarquesPorteria','bosqueMedinaDatos','bosqueMedina','cerrosAlpesDatos','cerrosAlpes','bosquesCanada','bosquesCanadaDatos','laCalera','laCaleraDatos','laCaleraSitios','laCaleraPaso','adoquinDeNoche','guadalupeDatos','santuarioGuadalupe','guadalupe','colegiosChapinero','guaymaralZona','guaymaralZonaCampo','guaymaralZonaDatos','guaymaralZonaPiezas','boyacaNorte','boyacaNorteDatos','norteOriental','norteOrientalDatos','norteOrientalGente','norteOrientalCementerios','norteOrientalCementeriosDatos','norteOrientalServicios','norteOrientalServiciosDatos','norteOrientalCampus','norteOrientalCampusDatos','autopistaSur','autopistaSurPasarelas','autopistaSurDatos','autopistaSurFrentes','autopistaSurPisos','autopistaSurSeparador','separadorAvenida','hospitalesCentro','hospitalesCentroDatos','hitosOccidente','hitosOccidentePiezas','hitosOccidenteMundo','centrosSur','centrosSurDatos','centrosSurLogos','iglesiasPueblos','iglesiasPueblosDatos','hospitalesNorte','hospitalesSur','prediosGrandes','prediosGrandesDatos','prediosGrandesPiezas','prediosGrandesEscuela','prediosGrandesOlaya','prediosGrandesZona','justicia','justiciaDatos','sanAndresitos','sanAndresitosDatos','sanAndresitosMarcas','sanAndresitosAnden','centrosRestantes','hitosSoacha','venturaTerreros','granPlazaSoacha','mercurioSoacha','unisur','soachaPublicoPiezas','soachaPublicoSalud','soachaPublicoSeguridad','soachaPublicoColegios','soachaPublicoColegiosSur','soachaPublicoSena','centrosRestantesDatos','centrosRestantesLogos','centrosRestantesGente','batallones','batallonesDatos','salitreDBuses','cabinaBus','lotesParqueoIndice','planificador','turnos','telefono','soltar','techos','canchas','canchasDatos','arbolesLibres','paseosPeatonales','paseosPeatonalesDatos','zonaRosa','frentes85','autoCentro','autoNorte','autoSur','frentesAuto','obraQuince','clinicaCountry','institucionalOnce','onceNorte','octava','parqueVirrey','caiVirrey','farolesVirrey','esquinasVirrey','surVirrey','nqsAnden','nqsDatos','nqsCentro','noventaycuatro','virreyOnce','septimaDetalle','japon','moderno','felicidad','fachadasNorte','norteDatos','urbana','extensionNorte','estacion69','corredores','corredoresDatos','aguaDatos','sueloPintado','parques','parquesDatos','desniveles','recortes','desnivelesDatos','monserrateComun','teatrosHistorico','plazasVirrey','crucesZonas','cruces26','cruces30','cruces68','cargaVial','crucesEspeciales','crucesEspecialesDatos','revision100','patioLiceo','metro','metroDatos','obras','obrasDatos','carrilTM','redTM','santafe','bonnaventto','hacienda','control','rides','choques','apoyos','viaductos','boyaca','tableros','pasarelasDatos','carriles','espacio','hundido','cruces94','ramales94','torres','andino','unilago','sigma','teleport','torre90','noroccidente','sedes','cerramientos','predioObras','fiscaliaEmbajada','cerramientosDatos','cerramientosIndice','edificios','detalleNorte','parqueo93','cupos','autosQuietos','frentes','chico','relieve','metal','luzDelDia','sombraLejana','optica','pisosCerro','monserrate','monserrateDatos','monserrateCasas','santuarioMonserrate','santuariosLejanos','metroObras','metroObrasDatos','metroCalzadas','jardinBotanico','jardinBotanicoPlano','countryClub','countryClubDatos','compensar','compensarDatos','deportesSalitre','deportesCarrera60','patioMercado','patioMercadoDatos','casasIndice','casasPiezas','casasPieles','casasBarrios','casasComercio','casasZonas','casasFranjas','casasBase','casasCalle','casasPlana','casasLadera','casasObrero','casasMedia','casasAntiguas','casasConjuntos','casasNorte','casasPopulares','nivelGrafico','teatrosCentro','colegiosNorteDatos','colegiosNorte','celdasDeLote','humedalCordoba','humedalCordobaDatos','almacenesMarcas','almacenesOccidente','almacenesOccidenteDatos','clinicasPrivadas','clinicasPiezas','clinicaShaio','clinicaMarly','clinicaReinaSofia','clinicaMederi','clinicaSanJose','plazasMercado','plazasMercadoDatos','corabastosGente','salmona','salmonaDatos','edificiosNacion','zonaG','zonaGDatos','zonaGAvisos','patrimonioCentro','patrimonioCentroDatos','patrimonioCentroPiezas','quintaCamacho','quintaCamachoDatos','zonaT','zonaTPlano','zonaTMarcas','zonaTVida','centrosNorte','centrosNorteLogos','centrosOccidente','centrosOccidenteDatos','centrosOccidenteLogos','lugarPresencia','salitreE','salitreA','salitreASuelo','rotulosSalitre','salitreD','salitreDTerminal','salitreDPatio','salitreC','salitreCDatos','salitreCJardines','salitreCPiezas','salitreCPorterias','clinicaColombia','elRefugio','salitreB','salitreBPiezas','salitreCalle','salitreBTrazos','salitreBDatos','salitreBConjuntos','esperanza','esperanzaDatos','crucesEsperanza','rampaSotano','cauces','rasantesTableros','calle80','calle80Datos','calle80Frentes','calle80Franjas','calle80Separador','puenteGuadua','carrera13','carrera13Plano','carrera13Marcas','laCabreraDatos','laCabrera','santaAna','santaAnaDatos','teatrosChapinero','teatrosCiudad','letraMinuscula','almacenesSur','almacenesSurDatos','almacenesNorte','almacenesNorteDatos','universidadesCentro','universidadesChapinero','bordeDelicias','universidadesChapineroDatos','letrasCalle','chapineroTrece','chapineroTreceDatos','chapineroTreceInterior','chapineroTreceAnden','chapineroTreceMarcas','multicentroDatos','multicentro','pinceles','santaBarbaraDatos','santaBarbara','bellaSuizaDatos','bellaSuiza','alhambra','alhambraDatos','colina','colinaChoque','colinaDatos','nizaDatos','niza','lindaraja','lindarajaDatos','ciudadelaColsubsidioDatos','ciudadelaColsubsidio','colinaCentro','colinaCentroDatos','colinaNorte','colinaNorteDatos','crucesCiudad','calle13','calle13Datos','calle13Suelo','calle13Patios','calle13Frentes','calle13Cupo','calle53','calle53Datos','calle53Marcas','calle53Separador','calle53Anden','calle63','calle63Datos','calle63Marcas','calle63Separador','calle45','calle45Anden','calle45Datos','calle45Marcas','calle45Piezas','calle45Separador','calle63Anden','avenidaBoyaca','fichasChapinero','detalleCentro','avenidaBoyacaDatos','avenidaBoyacaMarcas','avenidaBoyacaPasarelas','avenidaBoyacaSeparador','cali','caliDatos','caliEje','caliFranjas','caliFrentes','caliSeparador','letrasTrazo','centrosRevisados','centrosRevisadosDatos','centrosRevisadosGente','avenidaJimenez','avenidaJimenezDatos','sanVictorinoGente','calle19','calle19Datos','calle19Gente','calle34','calle34Datos','calle34Gente','universidadesCandelaria','universidadesCandelariaDatos','universidadesNorteDatos','universidadesNorte','universidadesOccidenteDatos','sanVictorino','sanVictorinoDatos','sanVictorinoComercio','tercerMilenio','tercerMilenioDatos','tercerMilenioGente','oficinas','oficinasDatos','calle6','calle6Datos','calle6Canal','clinicaSanJoseInfantil','clinicaBarriosUnidos','salmonaVivienda','salmonaPosgrados','salitreBSueltos','three.module.min','three.core.min','soachaVida','soachaVidaIglesias','soachaVidaAvenidas','soachaVidaConjuntos','soachaInteriores','soloProfundidad']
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
 const sedes=await cargar('sedes'),{abrir}=await cargar('ciudad'),L=await cargar('lagartos')
 let predioSede,bordillosAcceso,fragmentosRetirados=0
 const cierre=await cargar('cerramientoLagartos'),barrio=await cargar('lagartosBarrio')
 const ids=new Set([...cierre.sectores,...L.celdasLagartos,'-17_-5','-17_-6','-18_-5','-18_-6'])
 let predios=0,metros=0,tramos=0,pruebas=0
 const vallas=[],laguna=new Map()
 for(const id of ids){
  await sedes.prepararSede(id)
  const [i,j]=id.split('_').map(Number),{sectorUrbano}=await cargar('urbana')
  const carpeta=sectorUrbano(i,j)?'urbana':'norte'
  const crudo=JSON.parse(gunzipSync(await readFile(new URL(`ciudad/${carpeta}/${id}.bin`,base))))
  const originales=crudo[2].filter(p=>p[0]===4).length
  const d=abrir(crudo,id)
  fragmentosRetirados+=originales-d[2].filter(p=>p[0]===4).length
  if(id==='-18_-4'){
   predioSede=d[1].find(p=>p[0]===L.predioSede)
  }
  if(id==='-19_-5'){
   assert.ok(d[3].every(([x,z])=>Math.abs(x+4868)>=28.5||Math.abs(z+1482.3)>=12.5),'Árbol dentro de la piscina')
   assert.ok(!d[1].some(([i])=>i===2210653702),'Volumen sobre la piscina')
  }
  if(id==='-16_-3')bordillosAcceso=d[4]
  if(d[2].some(([, ,m])=>m==='lagartos'))laguna.set(id,d)
  registrar(id,d)
  predios+=d[1].filter(([p])=>barrio.sustituye(p,id)).length
  if(cierre.sectores.includes(id)){
   assert.ok(sedes.conjuntoDe(id).some(q=>q.mod===cierre),'Falta registro de cierre '+id)
   cierre.murosInstitucionales(id,(x,z,l,w,a)=>{
    assert.ok([x,z,l,w,a].every(Number.isFinite)&&l>.06&&w>0)
    tramos++;metros+=l-.06;vallas.push([x,z,l,w,a])
   })
  }
 }
 assert.equal(predios,23)
 for(const [x,z,l,w,a] of vallas){
  const pasos=Math.ceil(l/1.5)
  for(let i=0;i<=pasos;i++){
   const r=(i/pasos-.5)*(l-.06),X=x+r*Math.cos(a),Z=z+r*Math.sin(a)
   assert.ok(bloqueo(X,Z,.28,null,false),'Hueco en el cerco '+[X,Z])
   assert.ok(cabeAuto(X,Z,a,{nivel:0},0,[]),'Coche atraviesa el cerco '+[X,Z])
   pruebas++
  }
 }
 assert.ok(metros>7000&&metros<7500)
 console.log({tramos,metros:Math.round(metros),pruebas,predios,celdas:cierre.sectores.length})
 const distancia=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dz)}
 for(const linea of bordillosAcceso)for(let i=1;i<linea.length;i++){
  const a=linea[i-1],b=linea[i],p=[(a[0]+b[0])/2,(a[1]+b[1])/2]
  if(p[0]>-4210&&p[0]<-4195&&p[1]>-946&&p[1]<-925)
   for(const ruta of L.acceso)for(let j=1;j<ruta.length;j++)assert.ok(distancia(p,ruta[j-1],ruta[j])>=2.3,'Bordillo invade el acceso')
 }
 for(const [x,z] of L.pilaresAcceso)assert.equal(bloqueo(x,z,.1,null,false),1,'Pilar sin colisión')
 assert.equal(bloqueo(-4868,-1482,.2,null,false),1,'Piscina sin límite físico')
 assert.equal(laguna.size,10)
 for(const x of [-5300,-5100,-4900,-4700,-4500,-4350]){
  assert.ok(bloqueo(x,-1235,.28,null,false),'Agua sin colisión en '+x)
  assert.ok(cabeAuto(x,-1235,0,{nivel:0},0,[]),'Vehículo entra al agua en '+x)
 }
 assert.equal(bloqueo(-4990,-1250,.2,null,false),0,'Península inundada')
 assert.ok(fragmentosRetirados>=12,`Cancha base aún superpuesta: ${fragmentosRetirados}`)
 assert.ok(predioSede)
 assert.ok(L.sustituye(L.predioSede,'-18_-4'))
 assert.equal(bloqueo(-4568,-1100,.2,null,false),1,'El volumen conserva colisión')
 const {T}=await cargar('render')
 const {altura,cargarPagina}=await cargar('relieve')
 for(const n of [0,1,2]){
  let area=0,agua=0,piscinas=0
  for(const [id,d] of laguna){
   const [i,j]=id.split('_').map(Number)
   await cargarPagina(i*256,j*256-115)
   const b={box(){},rod(){},face(m,p){
    if(m==='piscina'){
     assert.equal(id,'-19_-5')
     assert.equal(p.length,4)
     const niveles=p.map(([x,y,z])=>y+altura(x,z))
     assert.ok(Math.max(...niveles)-Math.min(...niveles)<.001)
     piscinas++
    }
    if(m!=='estanque')return
    for(const [x,y,z] of p)assert.ok(Math.abs(x-256*i)<=128&&Math.abs(z-256*j+115)<=128&&y>.15)
    const [a,c,v]=p
    area+=((c[2]-a[2])*(v[0]-a[0])-(c[0]-a[0])*(v[2]-a[2]))*.5
    agua++
   }}
   const previo=area
   for(const _ of sedes.dibujarConjuntos(b,{id,i,j},n,d,altura,T,{estanque:true,piscina:true})){}
   assert.ok(area>previo,'Sector sin agua '+id+' en nivel '+n)
  }
  assert.equal(piscinas,1,'La piscina debe tener una sola lámina horizontal')
  assert.ok(Math.abs(area-254476.41)<2,'Superficie del lago '+area)
  assert.ok(agua<10000,'Exceso de triángulos '+agua)
  if(n===2)console.log({area,agua})
 }
 const caras=[0,0,0]
 // Del césped a la rampa, el pabellón, el cruce y la punta del muelle.
 const muelle=(u,v)=>[-4978+u*Math.cos(-.22)-v*Math.sin(-.22),-1304+u*Math.sin(-.22)+v*Math.cos(-.22)]
 let apoyos=0
 const ruta=[[1.4,9],[1.4,-11],[8.9,-11],[8.9,-18]]
 for(let i=1;i<ruta.length;i++){
  const [a,b]=ruta[i-1],[c,e]=ruta[i]
  let anterior=.16
  for(let j=0;j<=200;j++){
   const [x,z]=muelle(a+(c-a)*j/200,b+(e-b)*j/200)
   assert.equal(bloqueo(x,z,.29,null,false),0,'Muelle bloqueado en '+[x,z])
   const y=sedes.pisoMuelle(x,z)
   if(i>1||b+(e-b)*j/200<4.5)assert.equal(y,.665)
   if(j)assert.ok(Math.abs((y??.16)-anterior)<.02,'Escalón en el muelle')
   anterior=y??.16
   apoyos++
  }
 }
 for(const [u,v] of [[1.4,-7],[1.4,-11],[8.9,-16]]){
  const [x,z]=muelle(u,v)
  assert.ok(cabeAuto(x,z,-.22,{nivel:0},0,[]),'Auto sobre el agua')
 }
 for(const [u,v] of [[0,3.9],[4,-3.9],[-5,-7],[5,-16],[8.9,-19.5]]){
  const [x,z]=muelle(u,v)
  assert.equal(bloqueo(x,z,.29,null,false),1,'Columna o agua sin colisión '+[u,v])
 }
 assert.equal(bloqueo(-4982,-1291,.29,null,false),0,'Huella antigua del pabellón')
 console.log({apoyos})
 for(const id of L.celdasLagartos)for(const n of [0,1,2]){
  const b={box(){},rod(){},face(m,p){assert.ok(p.length>=3);for(const q of p)assert(q.every(Number.isFinite));
   const [a,c,d]=p,ny=(c[2]-a[2])*(d[0]-a[0])-(c[0]-a[0])*(d[2]-a[2])
   if(p.every(q=>q[1]===a[1]))assert.ok(ny>0,`Normal hacia abajo en ${id}`);caras[n]++}}
  for(const _ of L.dibujar(b,{id},n,[[],[]],()=>0,T)){}
 }
 assert.ok(caras[2]>caras[1]&&caras[1]>0)
 for(const n of [0,1,2]){
  let cantidad=0
  const b={box(){},rod(){},face(m,p){assert.ok(p.every(q=>q.every(Number.isFinite)));cantidad++}}
  for(const _ of L.dibujar(b,{id:'-18_-4'},n,[[],[predioSede]],()=>0,T)){}
  assert.ok(cantidad>10,'Sede sin geometría')
 }
 let muestras=0
 for(const camino of L.acceso)for(let j=1;j<camino.length;j++){
  const a=camino[j-1],b=camino[j],dx=b[0]-a[0],dz=b[1]-a[1],n=Math.ceil(Math.hypot(dx,dz)*2),rumbo=Math.atan2(dx,-dz)
  for(let i=0;i<=n;i++){
   const x=a[0]+dx*i/n,z=a[1]+dz*i/n
   assert.equal(bloqueo(x,z,.29,null,false),0,`Acceso peatonal ${x},${z}`)
   assert.equal(cabeAuto(x,z,rumbo,{nivel:0},0,[]),0,`Acceso vehicular ${x},${z}`)
   muestras++
  }
 }
 const circuito=[[-4233.3,-943.3],[-4243.8,-948.7],[-4255.4,-955.9],[-4264.9,-967.8],[-4271,-980.4],[-4277.6,-997.7],[-4282.1,-1011],[-4284.5,-1017.9],[-4289.2,-1036.2],[-4296,-1052.1],[-4318.5,-1092.3],[-4322.8,-1103],[-4326.1,-1118.6],[-4328.6,-1137.8],[-4335,-1139.3],[-4347.5,-1145.3],[-4361.2,-1147.1],[-4376.3,-1147.8],[-4397.9,-1143.4],[-4433.4,-1136.6],[-4456.8,-1131.6],[-4472.6,-1129.3],[-4491.2,-1129.8],[-4509.2,-1127.2],[-4523.8,-1120],[-4535,-1110.5],[-4539,-1107.5],[-4542.9,-1108.1],[-4546.1,-1112]]
 for(let j=1;j<circuito.length;j++){
  const a=circuito[j-1],b=circuito[j],dx=b[0]-a[0],dz=b[1]-a[1],n=Math.ceil(Math.hypot(dx,dz)),rumbo=Math.atan2(dx,-dz)
  for(let i=0;i<=n;i++){
   const x=a[0]+dx*i/n,z=a[1]+dz*i/n
   assert.equal(bloqueo(x,z,.29,null,false),0,`Circuito peatonal ${x},${z}`)
   assert.equal(cabeAuto(x,z,rumbo,{nivel:0},0,[]),0,`Circuito vehicular ${x},${z}`)
   muestras++
  }
 }
 console.log({muestras,caras,fragmentosRetirados,celdasConDetalle:L.celdasLagartos.length})
}finally{await rm(tmp,{recursive:true,force:true})}
