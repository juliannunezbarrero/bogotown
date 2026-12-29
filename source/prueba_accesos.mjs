// node source/prueba_accesos.mjs
// Aísla el renderizador y el tráfico. Los módulos del juego se copian sin
// transformar para conservar los enlaces vivos tras el import() de sedes.js.
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {mkdtemp,readFile,copyFile,writeFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const base=new URL('../dist/',import.meta.url)
const tmp=await mkdtemp(join(tmpdir(),'chico-accesos-'))
const cargar=nombre=>import(pathToFileURL(join(tmp,nombre+'.js')))
const gfx=`
import * as T from './three.module.min.js'
export {T}
export const scene=new T.Scene(),mats={urbano:{},env:null},mobile=true
export const renderer={shadowMap:{}},addMat=()=>({userData:{}})
const mat=new T.MeshBasicMaterial({side:T.DoubleSide})
export class Batch {
 constructor(g){this.g=g;this.xyz=[]}
 box(){}
 rod(){}
 face(m,p){
  if(!/^Sector (2_5|0_6|0_7|-2_-2|-2_-1|-1_-2) · 2$/.test(this.g.name))return
  if(p.every(v=>v[1]>4))return
  if(!p.some(([x,,z])=>Math.abs(x-426)<17&&Math.abs(z-1094)<15||
   x>435&&x<556&&z>967&&z<1010||x>417&&x<445&&z>1015&&z<1048||x>520&&x<551&&z>1038&&z<1072||
   x>74&&x<91&&z>1425&&z<1548||x>38&&x<47&&z>1422&&z<1435||
   x< -360&&x> -580&&z< -520&&z> -675))return
  this.xyz.push(...p[0],...p[1],...p[2])
  if(p.length===4)this.xyz.push(...p[0],...p[2],...p[3])
 }
 finish(){
  if(!this.xyz.length)return
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3))
  this.g.add(new T.Mesh(geo,mat))
 }
}
`
async function preparar(){
 const stubs={
  'jardines.js':'export function* jardines(){}',
  'eje93.js':'export function* eje93(){};export function obstaculosEje93(){}',
  'package.json':'{"type":"module"}','render.js':gfx,
  'barrio.js':'export const walls=[],obstacles=[],nearRoad=()=>[100,""]',
  'cars.js':'export const cars=[],traffic=[],ubicarAuto=()=>{}',
  // Sin mallas reales las motos y bicicletas usan su versión generada.
  'autosReales.js':'export const autoReal=()=>null,medioAuto=()=>null,autoListo=()=>false,placasReales=()=>null,datosAuto=()=>undefined,prepararModeloAuto=async()=>{},teñir=()=>{},tintaInstancia=()=>0,separarTinta=()=>[]',
  'parque.js':'export const parque=()=>{},ajustarArbolesParque=()=>{},obstaculosParque=()=>{},cristalesParque=()=>{}'
 }
 for(const nombre of ['locales','arborizacion','separadores'])stubs[nombre+'.js']='export const '+nombre+'=()=>{}'
 stubs['arborizacion.js']+=';export const arbustoOnce=()=>{},paraderoSitp=()=>{}'
 const reales=['rayas','arbolesVecinos','portalNortePlano','portal80Plano','santafeCementerio','santafeCementerioDatos','santafeLugares','simonBolivarParque','simonBolivarPlano','simonBolivarHitos','sanCristobal','sanCristobalDatos','cableSanCristobal','sanCristobalEscaleras','sanCristobalEscalerasDatos','portalNorteAcceso','portalNortePlaza','portalNorteSurtidores','bolivarCampo','bolivarEscaleras','bolivarEscalerasDatos','bolivarSitios','bolivarPiezas','bolivarDatos','cableBolivar','cableBolivarDatos','cableBolivarEstaciones','cableBolivarMarcha','usmeNorte','usmeNortePiezas','usmeNorteParques','usmeNorteTorres','usmeNorteEscaleras','usmeNorteEscalerasDatos','usmeNorteGente','parqueTunal','parqueTunalDatos','tunjuelito','ciudadTunal','ciudadTunalDatos','tunjuelitoPortal','tunjuelitoColegios','tunjuelitoColegiosDatos','monserratePatio','monserrateQuinta','candelariaIglesias','candelariaEdificios','candelariaParques','candelariaVacios','candelariaComercio','candelariaComercioDatos','candelariaBarrio','candelariaGente','usaquenCasas','usaquenCasasDatos','usaquenPlaza','usaquenPlano','usaquenTerrazas','usaquenSitios','usaquenCerro','usaquenCerroDatos','usaquenCalles','usaquenCallesDatos','monumentoSilencio','monumentoSilencioDatos','monumentoSilencioTanque','tunjuelitoOccidente','tunjuelitoOccidenteDatos','tunjuelitoOccidenteEscaleras','tunjuelitoOccidenteEscalerasDatos','guaymaralCampoPiezas','guaymaralNorte','guaymaralNorteDatos','guaymaralVida','guaymaralSitios','guaymaralSitiosDatos','guaymaralGente','alrededorPortal','alrededorPortalDatos','alrededorParques','norteAgua','bosaOriente','bosaOrienteDatos','bosaOrientePiezas','kennedyOccidente','kennedyOccidenteParques','kennedyOccidenteDatos','kennedyOccidenteGente','kennedyOccidenteHumedales','kennedyOccidenteAgua','kennedyOccidenteTorres','kennedyOccidenteComercio','kennedyOccidenteCalles','kennedyOriente','kennedyOrienteDatos','kennedyOrientePatios','kennedyOrienteComercio','kennedyOrienteCalles','kennedyOrienteGente','humedalesCalle80','calle80Barrios','calle80BarriosDatos','humedalesCalle80Datos','calle80Comercio','usmeSur','usmeSurDatos','usmeSurPiezas','usmeSurCalle','usmeSurCalleDatos','usmeSurCeldas','usmeSurEscaleras','usmeSurEscalerasDatos','usmeSurComercio','usmeSurEjes','usmeSurVitrinas','usmeSurSuelo','usmeSurGente','tunjuelitoGente','tunjuelitoOccidenteGente','kennedyGente','kennedyParquesDatos','norteGente','calle80Gente','simonBolivarGente','santafeGente','cedritosGente','campinGente','monumentoSilencioGente','engativaGente','monserrateInterior','monserrateJardin','monserrateTorres','norteComercio','tunjuelitoLetras','tunjuelitoOccidenteCalles','tunjuelitoOccidenteLadera','tunjuelitoOccidenteLaderaDatos','tunjuelitoOccidenteComercio','tunjuelitoComercio','portal80Comercio','subaCalles','subaGente','subaOccidente','subaOccidenteDatos','subaConejera','subaConejeraDatos','subaTorres','sanCristobalComercio','sanCristobalCalles','fontibonCalles','fontibonCallesDatos','fontibonGente','fontibonHumedales','fontibonHumedalesDatos','fontibonSitios','fontibonSitiosDatos','fontibonRonda','fontibonRondaDatos','bosaOrienteComercio','bosaOrienteGente','bosaOrienteTerminal','casasSimonBolivar','simonBolivarComercio','simonBolivarComercioDatos','casasSantafe','cedritosComercio','cedritosComercioDatos','cedritosLocales','cedritos','cedritosDatos','cedritosTorres','campinComercio','campinComercioDatos','campinObra','campinBarrio','campinBarrioDatos','puenteArandaRecetas','puenteArandaNaves','puenteArandaTableros','puenteArandaComercio','puenteArandaComercioDatos','puenteArandaHitos','puenteArandaHitosDatos','puenteArandaGrafiti','puenteArandaMurosDatos','bolivarComercio','bolivarCalles','bosaOccidenteComercio','bosaOccidenteComercioDatos','rafaelUribeCasas','rafaelUribeCalles','rafaelUribeConjuntosDatos','rafaelUribeGente','rafaelUribe','rafaelUribeDatos','rafaelUribeCatastro','rafaelUribeSeparadores','rafaelUribePrados','narinoLamina','narinoComercio','narinoComercioDatos','narinoVitrinas','narinoSitios','engativaSitiosDatos','engativaSitios','engativaBarriosDatos','engativaBarrios','engativaPatiosDatos','jaboqueDatos','jaboque','engativaComercioDatos','engativaComercio','portal80Gente','portal80Plaza','martiresSitios','martiresPatio','martiresComercio','martiresComercioDatos','martiresGente','martiresParques','portal80','portal80Acceso','portal80Letras','portal80Parque','portal80Conjuntos','portal80Barrio','colinaConjuntos','colinaParques','colinaSeparador','colinaSanRafael','colinaAgua','colinaParquesDatos','colinaConjuntosDatos','colinaCasasDatos','colinaRecetas','colinaComercio','colinaComercioDatos','colinaCedritos','colinaCedritosDatos','colinaGente','usaquenGente','subaPiezas','subaCerros','subaCerrosDatos','subaOrienteSitios','subaOrienteConjuntos','subaOrienteConjuntosDatos','subaOrienteSitiosDatos','subaOrienteComercio','subaOrienteLetras','subaOrienteVivienda','subaOrienteGente','bosaOccidenteGente','bosaOccidenteRecetas','bosaOccidenteConjuntos','bosaOccidente','bosaOccidentePiezas','bosaOccidenteParques','bosaOccidenteParquesDatos','bosaOccidenteDatos','bosaOccidenteParqueos','bosaOccidenteParqueosDatos','bosaCentro','bosaGente','bosaCentroDatos','bosaTibanica','bosaRio','bosaComercio','huellasFoto','lotesParqueo','lotesParqueoIndice','planificador','inflar','entrada','turnos','telefono','soltar','techos','canchas','canchasDatos','arbolesLibres','paseosPeatonales','paseosPeatonalesDatos','canalSanFrancisco','canalSanFranciscoDatos','plantaTM','pisoTM','despejeTM','estacionTM','interiorArticulado','accesosTM','recorridosTM','marchaTM','flotaTM','viajeTM','pasajerosTM','puenteTM','afueraTM','caminosTM','figurasTM','pasosTM','prendasTM','estructurasTM','edificiosFoto','patina','muroCortina','elDoradoPlano','elDoradoLuz','elDoradoRotulos','elDoradoGente','elDoradoPiezas','elDoradoArquitectura','elDoradoEscaleras','elDoradoEquipos','elDoradoDetalle','elDoradoCounters','elDoradoLocales','elDoradoMovil','elDoradoAcceso','elDoradoAccesoVias','elDoradoAccesoFichas','elDoradoAccesoGuion','elDoradoAccesoAutos','elDoradoAccesoAnden','elDoradoInterior','elDoradoAire','ladoAire','elDoradoT1','elDoradoLetrero','elDoradoTrazos','elDoradoGraficas','elDoradoMobiliario','elDoradoPoses','elDoradoUtileria','elDoradoSonoro','elDoradoDatos','predioClub','campusNacional','campusNacionalDatos','predioPolicia','predioPoliciaDatos','predioTecnico','predioTecnicoDatos','pasarelas','cierreBavaria','cierreCCI','elDorado','salitre','granEstacion','uniandes','javeriana','simonBolivar','campin','atrio','titan','santaAnaCentro','veinteJulio','estacionesTM','infraestructuraTM','operacionTM','loteTM','patioTaller','titanVial','accesosViales','brillo','portalNorte','portalVial','bordeVial','soachaVial','julioMario','sanFelipe','calle26','calle26Vial','salitreHyatt','ejeAmbiental','bacata','distritoCAN','teusaquillo','parquesSalitre','parqueNovios','museoTM','septimaPeatonal','suba','unicentro','nieves','nacional','tunal','chapinero','monumento','internacional','oro','candelaria','candelariaTejido','candelariaCalles','centroVida','centroHitos','chorro','estacionUsaquen','calzadaCerrada',
  'barriosLadera','clubCarmel','canalCordoba','canalCordobaDatos','calle166Piezas','colegio166','casas166Oriente','casas166Occidente','via166','calle165','montearroyoDatos','sierrasMoral','sierrasMoralDatos','montearroyo','bosqueMarques','bosqueMarquesDatos','bosqueMarquesPorteria','bosqueMedinaDatos','bosqueMedina','cerrosAlpesDatos','cerrosAlpes','bosquesCanada','bosquesCanadaDatos','laCalera','laCaleraDatos','laCaleraSitios','laCaleraPaso','adoquinDeNoche','guadalupeDatos','santuarioGuadalupe','guadalupe','colegiosChapinero','guaymaralZona','guaymaralZonaCampo','guaymaralZonaDatos','guaymaralZonaPiezas','boyacaNorte','boyacaNorteDatos','norteOriental','norteOrientalDatos','norteOrientalGente','norteOrientalCementerios','norteOrientalCementeriosDatos','norteOrientalServicios','norteOrientalServiciosDatos','norteOrientalCampus','norteOrientalCampusDatos','autopistaSur','autopistaSurPasarelas','autopistaSurDatos','autopistaSurFrentes','autopistaSurPisos','autopistaSurSeparador','separadorAvenida','hospitalesCentro','hospitalesCentroDatos','hitosOccidente','hitosOccidentePiezas','hitosOccidenteMundo','centrosSur','centrosSurDatos','centrosSurLogos','iglesiasPueblos','iglesiasPueblosDatos','hospitalesNorte','hospitalesSur','prediosGrandes','prediosGrandesDatos','prediosGrandesPiezas','prediosGrandesEscuela','prediosGrandesOlaya','prediosGrandesZona','justicia','justiciaDatos','sanAndresitos','sanAndresitosDatos','sanAndresitosMarcas','sanAndresitosAnden','centrosRestantes','hitosSoacha','venturaTerreros','granPlazaSoacha','mercurioSoacha','unisur','soachaPublicoPiezas','soachaPublicoSalud','soachaPublicoSeguridad','soachaPublicoColegios','soachaPublicoColegiosSur','soachaPublicoSena','centrosRestantesDatos','centrosRestantesLogos','centrosRestantesGente','batallones','batallonesDatos','salitreDBuses','cabinaBus','zonaRosa','frentes85','autoCentro','autoNorte','autoSur','frentesAuto','obraQuince','clinicaCountry','institucionalOnce','onceNorte','octava','parqueVirrey','caiVirrey','farolesVirrey','esquinasVirrey','surVirrey','nqsAnden','nqsDatos','nqsCentro','noventaycuatro','virreyOnce','septimaDetalle','japon','moderno','felicidad','fachadasNorte','norteDatos','urbana','extensionNorte','estacion69','corredores','corredoresDatos','aguaDatos','sueloPintado','parques','parquesDatos','desniveles','recortes','desnivelesDatos','monserrateComun','teatrosHistorico','plazasVirrey','crucesZonas','cruces26','cruces30','cruces68','cargaVial','crucesEspeciales','crucesEspecialesDatos','revision100','patioLiceo','metro','metroDatos','obras','obrasDatos','carrilTM','redTM','santafe','bonnaventto','hacienda','control','rides','choques','apoyos','viaductos','boyaca','tableros','rasantesTableros','demarcacion','medianaNorte','pasarelasDatos','perfilPasarela','carriles','espacio','hundido','cruces94','ramales94','torres','andino','unilago','sigma','teleport','torre90','noroccidente','sedes','cerramientos','predioObras','fiscaliaEmbajada','cerramientosDatos','cerramientosIndice','ciudad','edificios','detalleNorte','parqueo93','cupos','autosQuietos','frentes','chico','relieve','metal','luzDelDia','sombraLejana','optica','pisosCerro','monserrate','monserrateDatos','monserrateCasas','santuarioMonserrate','santuariosLejanos','metroObras','metroObrasDatos','metroCalzadas','jardinBotanico','jardinBotanicoPlano','countryClub','countryClubDatos','compensar','compensarDatos','deportesSalitre','deportesCarrera60','patioMercado','patioMercadoDatos','casasIndice','casasPiezas','casasPieles','casasBarrios','casasComercio','casasZonas','casasFranjas','casasBase','casasCalle','casasPlana','casasLadera','casasObrero','casasMedia','casasAntiguas','casasConjuntos','casasNorte','casasPopulares','nivelGrafico','teatrosCentro','colegiosNorteDatos','colegiosNorte','celdasDeLote','humedalCordoba','humedalCordobaDatos','almacenesMarcas','almacenesOccidente','almacenesOccidenteDatos','clinicasPrivadas','clinicasPiezas','clinicaShaio','clinicaMarly','clinicaReinaSofia','clinicaMederi','clinicaSanJose','plazasMercado','plazasMercadoDatos','corabastosGente','salmona','salmonaDatos','edificiosNacion','zonaG','zonaGDatos','zonaGAvisos','patrimonioCentro','patrimonioCentroDatos','patrimonioCentroPiezas','quintaCamacho','quintaCamachoDatos','zonaT','zonaTPlano','zonaTMarcas','zonaTVida','centrosNorte','centrosNorteLogos','centrosOccidente','centrosOccidenteDatos','centrosOccidenteLogos','lugarPresencia','salitreE','salitreA','salitreASuelo','rotulosSalitre','salitreD','salitreDTerminal','salitreDPatio','salitreC','salitreCDatos','salitreCJardines','salitreCPiezas','salitreCPorterias','clinicaColombia','elRefugio','salitreB','salitreBPiezas','salitreCalle','salitreBTrazos','salitreBDatos','salitreBConjuntos','esperanza','esperanzaDatos','crucesEsperanza','rampaSotano','cauces','calle80','calle80Datos','calle80Frentes','calle80Franjas','calle80Separador','puenteGuadua','carrera13','carrera13Plano','carrera13Marcas','laCabreraDatos','laCabrera','santaAna','santaAnaDatos','teatrosChapinero','teatrosCiudad','letraMinuscula','almacenesSur','almacenesSurDatos','almacenesNorte','almacenesNorteDatos','universidadesCentro','universidadesChapinero','bordeDelicias','universidadesChapineroDatos','letrasCalle','chapineroTrece','chapineroTreceDatos','chapineroTreceInterior','chapineroTreceAnden','chapineroTreceMarcas','multicentroDatos','multicentro','pinceles','santaBarbaraDatos','santaBarbara','bellaSuizaDatos','bellaSuiza','alhambra','alhambraDatos','colina','colinaChoque','colinaDatos','nizaDatos','niza','lindaraja','lindarajaDatos','ciudadelaColsubsidioDatos','ciudadelaColsubsidio','colinaCentro','colinaCentroDatos','colinaNorte','colinaNorteDatos','crucesCiudad','calle13','calle13Datos','calle13Suelo','calle13Patios','calle13Frentes','calle13Cupo','calle53','calle53Datos','calle53Marcas','calle53Separador','calle53Anden','calle63','calle63Datos','calle63Marcas','calle63Separador','fichasChapinero','detalleCentro','calle45','calle45Anden','calle45Datos','calle45Marcas','calle45Piezas','calle45Separador','calle63Anden','avenidaBoyaca','avenidaBoyacaDatos','avenidaBoyacaMarcas','avenidaBoyacaPasarelas','avenidaBoyacaSeparador','cali','caliDatos','caliEje','caliFranjas','caliFrentes','caliSeparador','letrasTrazo','parqueColina','centrosRevisados','centrosRevisadosDatos','centrosRevisadosGente','avenidaJimenez','avenidaJimenezDatos','sanVictorinoGente','calle19','calle19Datos','calle19Gente','calle34','calle34Datos','calle34Gente','universidadesCandelaria','universidadesCandelariaDatos','universidadesNorteDatos','universidadesNorte','universidadesOccidenteDatos','sanVictorino','sanVictorinoDatos','sanVictorinoComercio','tercerMilenio','tercerMilenioDatos','tercerMilenioGente','oficinas','oficinasDatos','calle6','calle6Datos','calle6Canal','clinicaSanJoseInfantil','clinicaBarriosUnidos','salmonaVivienda','salmonaPosgrados','salitreBSueltos','three.module.min','three.core.min','soachaVida','soachaVidaIglesias','soachaVidaAvenidas','soachaVidaConjuntos','soachaInteriores','soloProfundidad','jinete','cicloviaPoses','pilotosTrafico','cicloviaGente']
 await Promise.all([
  ...reales.map(n=>copyFile(new URL(n+'.js',base),join(tmp,n+'.js'))),
  ...Object.entries(stubs).map(([n,s])=>writeFile(join(tmp,n),s))
 ])
 const ctx=new Proxy({
  createImageData:(w,h)=>({data:new Uint8ClampedArray(4*w*h)}),
  createLinearGradient:()=>({addColorStop(){}}),
  createRadialGradient:()=>({addColorStop(){}}),
  measureText:t=>({width:t.length*15})
 },{get:(o,k)=>o[k]||(()=>{})})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 globalThis.requestAnimationFrame=setImmediate
 // La página de relieve de las gradas de la 84A llega tarde, como pasa con la máquina cargada: la celda 2_5 debe esperarla.
 globalThis.fetch=async p=>{const b=await readFile(new URL(p,base));if(/mdt\/1_1\./.test(p))await new Promise(r=>setTimeout(r,300));return new Response(b)}
}
try{
 await preparar()
 const {actor,step}=await cargar('control')
 const {bloqueo,registrar,retirar}=await cargar('espacio')
 const {altura,cargarRelieve}=await cargar('relieve')
 const sedes=await cargar('sedes')
 const {obstaculosTorres}=await cargar('torres')
 const {T,scene}=await cargar('render')
 // Celdas y sitios medidos con las distancias del celular, que es el que simula el render de arriba.
 Object.assign((await cargar('nivelGrafico')).R,{fino:88,cargar:406})
 const mapa=(await cargar('ciudad')).sectores()
 assert.equal(sedes.andino,undefined)
 assert.equal(sedes.unilago,undefined)
 assert.equal(sedes.teleport,undefined)
 await cargarRelieve()
 // Los faroles se registran una vez por sector. Verificar tanto el poste
 // como el espacio lateral para caminar por la senda que lo acompaña.
 const {hileras}=await cargar('farolesVirrey')
 const {farolesPlaza}=await cargar('parqueVirrey')
 const faroles=Object.values(hileras).flat()
 assert.equal(faroles.length,267)
 assert.equal(farolesPlaza.length,15)
 const celdas=Object.keys(hileras)
 for(const id of celdas){
  await sedes.prepararSede(id)
  const lotes=id==='0_2'?[[3311831,1,1,[[70,457],[76,457],[76,461],[70,461]]]]:[]
  registrar(id,[[],lotes,[],[]])
  for(const [x,z] of hileras[id])assert.equal(id,Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256))
 }
 for(const [x,z] of [...faroles,...farolesPlaza])assert.equal(bloqueo(x,z,.09),1,'poste '+x+','+z)
 for(const [i,[x,z,a]] of faroles.entries()){
  for(let j=0;j<i;j++)assert.ok(Math.hypot(x-faroles[j][0],z-faroles[j][1])>=9)
  assert.equal(bloqueo(x+1.59*Math.cos(a),z+1.59*Math.sin(a),.29),0,'paso libre '+x+','+z)
 }
 for(const z of [455.4,457.3,459.2])assert.equal(bloqueo(75.2,z,.29),1,'CAI')
 for(let z=452;z<483;z+=.2)for(const x of [80.5,81.61,83.4,95])assert.equal(bloqueo(x,z,.29),0,'cruce libre '+x+','+z)
 for(const id of celdas)retirar(id)
 for(const [x,z] of [...faroles,...farolesPlaza])assert.equal(bloqueo(x,z,.09),2,'sector retirado')
 // Comprobar el mismo piso que consulta libre() antes de la colisión de agua.
 const {pasarelas}=await cargar('pasarelas')
 const {cargarPagina}=await cargar('relieve')
 const {cabeAuto}=await cargar('espacio')
 const peaton=pasarelas(T,scene,altura)
 // Medir cada 25 cm con el radio peatonal real. Incluir los predios vecinos
 // y los árboles, que también pueden tapar un recorrido libre en el catastro.
 const {paseoBiblioteca,paseoFeria}=await cargar('nacional')
 for(const {ancho,puntos} of [paseoBiblioteca,paseoFeria]){
  await mapa.centrar(...puntos[Math.floor(puntos.length/2)])
  for(let i=1;i<puntos.length;i++){
   const [x,z]=puntos[i-1],[u,v]=puntos[i],l=Math.hypot(u-x,v-z)
   const dx=(u-x)/l,dz=(v-z)/l,pasos=Math.ceil(l/.25)
   for(let j=0;j<=pasos;j++)for(const w of [0,.3-ancho/2,ancho/2-.3]){
    const X=x+dx*l*j/pasos+dz*w,Z=z+dz*l*j/pasos-dx*w
    assert.equal(bloqueo(X,Z,.29,null,false),0,'Sendero bloqueado en '+X+', '+Z)
   }
  }
 }
 // En la plaza se suben las tres gradas. La piedra bajo la estatua es sólida.
 await sedes.prepararSede('7_36')
 registrar('7_36',[[],[],[],[]])
 assert(bloqueo(1702,8981,.29,null,false))
 assert(!bloqueo(1705,8981,.29,null,false))
 let hPlaza=0
 for(let i=0;i<=40;i++){
  const h=sedes.apoyoMonumento(1708-i*.1,8981)
  assert(h>=hPlaza&&h-hPlaza<.045)
  hPlaza=h
 }
 assert.equal(hPlaza,.48)
 retirar('7_36')
 const isla='-13_17'
 await sedes.prepararSede(isla)
 await cargarPagina(-3332,4179)
 const parque=[[],[],[],[]]
 const simon=await cargar('simonBolivar','simonBolivarParque','simonBolivarPlano','simonBolivarHitos')
 simon.arboladoOnce(isla,parque)
 registrar(isla,parque)
 for(const orientacion of [1,-1]){
  let h=0
  for(let i=-50;i<=50;i++){
   const t=i*orientacion/100,x=-3331.75+9.5*t,z=4179.4+11.4*t
   const previo=h
   h=peaton.piso(x,z,h)
   assert.ok(h>0&&(!previo||Math.abs(h-previo)<.04),'Isla sin apoyo continuo')
  }
  const x=-3331.75+orientacion*2.3,z=4179.4-orientacion*1.92
  assert.equal(peaton.piso(x,z,.65),0)
  assert.equal(bloqueo(x,z,.29),1,'Se permitió caminar fuera del puente sobre el lago')
 }
 retirar(isla)
 await cargarPagina(-2673,3888.7)
 assert.ok(peaton.piso(-2673,3888.7,0)>0)
 assert.equal(peaton.piso(-2617.8,3927.1,.4),0,'Diagonal ficticia del puente')
 const aeropuerto='-37_10'
 const [vias]=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+aeropuerto+'.bin',base))))
 const {asignarNiveles}=await cargar('desniveles')
 asignarNiveles(vias,aeropuerto)
 for(const via of vias)for(const p of via[3]){p[0]/=10;p[1]/=10}
 registrar(aeropuerto,[vias,[],[],[]])
 const punto=[-9470.828653,2494.75348,-1.4262,{}]
 assert.equal(cabeAuto(...punto,0),1,'Calzada fantasma a nivel del suelo')
 assert.equal(cabeAuto(...punto,6.15),0,'La vía superior quedó cerrada')
 retirar(aeropuerto)
 // Comprobar ambos lados de cada muro del zócalo, sin árboles u otros lotes.
 const {completar85}=await cargar('frentes85')
 for(const [sector,id,x,z,u,v,w,l] of [
  ['1_4',1546875844,374.8,830.8,-.99891,-.0466,34.8,18.1],
  ['1_4',589442402,174.3,854.7,.999946,-.01031,29,18.8],
  ['2_4',811960218,550.5,866.62,.9925,.1222,21,94]
 ]){
  const raw=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+sector+'.bin',base))))
  completar85(raw,sector)
  const predio=raw[1].find(a=>a[0]===id)
  predio[3]=predio[3].map(([a,h])=>[a/10,h/10])
  registrar(sector,[[],[predio],[],[]])
  // La torre de la 85 choca por su modelo de fotos, que se aparta del lote: basta que adentro no se pase.
  for(const d of id===811960218?[1.4]:[-.45,.45])for(const t of [.06,.3,.5,.7,.94]){
   for(const [a,h] of [[d,t*l],[w-d,t*l],[t*w,d],[t*w,l-d]]){
    // Las dos muñecas de la fachada del AC ocupan parte de la banda exterior.
    const mano=id===1546875844&&h===-.45&&(t===.06||t===.3)
    assert.equal(bloqueo(x+u*a-v*h,z+v*a+u*h,.24),Number(d>0||mano),id+' '+a+' '+h)
   }
  }
  if(id===1546875844){
   const toca=(s,d)=>bloqueo(x+u*s+v*d,z+v*s-u*d,.24)
   for(const [s,d] of [[13.45,1.87],[2.45,.89],[10.6,.76],[13.23,.76],[23.7,1.06],[15.6,1.62],[19.3,1.62],[23,1.62]])assert.equal(toca(s,d),1)
   for(let d=.35;d<4;d+=.1)assert.equal(toca(6.45,d),0,'acceso del AC Hotel')
   for(let s=.5;s<w;s+=.2)assert.equal(toca(s,2.75),0,'andén del AC Hotel')
  }
  retirar(sector)
 }
 // Estación de Usaquén: la huella modelada sustituye a la catastral. El andén,
 // los corredores, el sendero a la Novena y el cruce de la vía quedan libres.
 {
  const est=await cargar('estacionUsaquen')
  await sedes.prepararSede('3_-8')
  const raw=JSON.parse(gunzipSync(await readFile(new URL('ciudad/3_-8.bin',base))))
  const predio=raw[1].find(a=>a[0]===est.predioEstacion)
  predio[3]=predio[3].map(([x,z])=>[x/10,z/10])
  registrar('3_-8',[[],[predio],[],[]])
  const toca=(s,d,r=.29)=>bloqueo(...est.mundo(s,d),r,null,false)
  for(const [s,d] of [[2,12.4],[-7.5,12.4],[8.5,9.6],[15.7,12],[20.8,11.8],[-16.8,12.2]])assert.equal(toca(s,d),1,'Usaquén sólido '+s+','+d)
  for(let s=-11;s<=19;s+=.25)assert.equal(toca(s,7.9),0,'Usaquén andén '+s)
  for(let s=-11;s<=9;s+=.25)for(const d of [16.4,17.3])assert.equal(toca(s,d),0,'Usaquén corredor oriental '+s)
  for(let d=16.2;d<23.5;d+=.25)assert.equal(toca(1.2,d),0,'Usaquén sendero a la Novena '+d)
  const centro=(est.pasoSendero[0]+est.pasoSendero[1])/2
  for(let d=est.dBaranda(centro)-.6;d<9;d+=.25)assert.equal(toca(centro+d*.35,d),0,'Usaquén sendero de tierra '+d)
  for(const s of [-20,0,40,100])assert.equal(toca(s,est.dBaranda(s),.2),1,'Usaquén baranda '+s)
  retirar('3_-8')
  await sedes.prepararSede('2_-6')
  registrar('2_-6',[[],[],[],[]])
  const cruce=(s,d,r=.29)=>bloqueo(...est.mundo106(s,d),r,null,false)
  const {s0,s1,d0,d1}=est.caseta106
  assert.equal(cruce((s0+s1)/2,(d0+d1)/2),1,'Caseta del paso a nivel')
  for(const {talanquera} of est.cruces106)assert.equal(cruce(...talanquera,.2),1,'Talanquera')
  for(let d=-5;d<=5;d+=.25)assert.equal(cruce(0,d),0,'Calle 106 sobre la vía '+d)
  retirar('2_-6')
 }
 // Verificar los objetos y los huecos adyacentes con la física del juego.
 for(const [sector,id,indices] of [
  ['-4_-1',748633953,[2,10]],['-6_-10',994648653,[2]],['-6_-10',1824078781,[4]]
 ]){
  const raw=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+sector+'.bin',base))))
  const predio=raw[1].find(a=>a[0]===id)
  const r=predio[3]=predio[3].map(([x,z])=>[x/10,z/10])
  registrar(sector,[[],[predio],[],[]])
  const pruebas=[]
  for(const i of indices){
   const [x,z]=r[i],[X,Z]=r[(i+1)%r.length],w=Math.hypot(X-x,Z-z)
   function probar(s,d,esperado){
    const a=x+((X-x)*s+(Z-z)*d)/w,h=z+((Z-z)*s-(X-x)*d)/w
    assert.equal(bloqueo(a,h,.18),esperado,id+' '+i+' '+s+' '+d)
    pruebas.push([a,h])
   }
   if(id===748633953){
    probar(.27*w,.55,1)
    probar(.55*w+.85,.55,0)
    probar(w-.23,.55,1)
    probar(.45,2.7,1)
    probar(1.5,2.7,0)
   }else if(id===994648653){
    for(const d of [3.4,6.6,9.73]){
     probar(.5*w,d,1)
     probar(.26*w,d,0)
    }
    probar(.5*w,10.4,0)
   }else{
    for(const k of [.48,.67,.86,.95])probar(k*w,4.04,1)
    probar(.58*w,4.04,0)
    probar(.31*w,5.28,1)
    assert.equal(bloqueo(-1506.3,-2757.2,.18),1)
   }
  }
  retirar(sector)
  registrar(sector,[[],[],[],[]])
  for(const [x,z] of pruebas)assert.equal(bloqueo(x,z,.18),0,'obstáculo residual '+id)
  retirar(sector)
 }
 const sitios=[
  ['Andino',430,1095,'andino',[290958839,1021602355]],
  ['Norte',-445,-581,'noroccidente',[246911031,639406226,606849547,1070840639,1951756753,1498816433,929612547,763003358,1202728658,335165057]],
  ['Teleport',964,-2439,'teleport',[1559119938,1776668749,1258164935]],
  ['Unilago',85,1525,'unilago',[1371193890,1906796595]],
  ['Sigma',-264,-596,'sigma',[1104197653]],
  ['Torre 90',-36,284,'torre90',[577342218]]
 ]
 function probarObstaculos(nombre,x,z,modulo,ids){
  assert.equal(typeof sedes[modulo],'function')
  const barreras=[],predios=mapa.vecinas(x,z).flatMap(d=>d[1])
  for(const id of ids){
   const r=predios.find(([i])=>i===id)?.[3]
   assert.ok(r,'Falta el predio '+id)
   const agregar=(a,b)=>barreras.push([a,b])
   if(id===290958839)sedes.obstaculosAndino(agregar,r)
   if(id===1371193890||id===1906796595)sedes.obstaculosUnilago(agregar,id)
   if(modulo==='noroccidente')sedes.obstaculosNoroccidente(agregar,id,r)
   obstaculosTorres(id,r,agregar)
  }
  assert.ok(barreras.length)
  for(const [a,b] of barreras)assert.equal(bloqueo(a,b,.29),1,nombre+' obstáculo '+a+','+b)
  return barreras
 }
 function probarDescarga(barreras){
  const ids=new Set()
  for(const [x,z] of barreras){
   assert.equal(bloqueo(x,z,.29),2,'Sector sin liberar en '+x+','+z)
   ids.add(Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256))
  }
  for(const id of ids)registrar(id,[[],[],[],[]])
  for(const [x,z] of barreras)assert.equal(bloqueo(x,z,.29),0,'Colisión residual en '+x+','+z)
  for(const id of ids)retirar(id)
 }
 // X, Z, dirección del frente, profundidad hasta el andén y puntos de cruce.
 const rutas=[
  ['Andino',430.6,1090.65,-.496,-Math.sqrt(1-.496**2),14,[-2.5,-1.25,2.75,2.93]],
  ['Rampa de la 15',81.4,1474.4,-.8,23.6,7.07,[1.69,3.515,5.4]],
  ['Escalera 15',81.4,1474.4,-.8,23.6,1.376,[10.5,14.71,19.9]],
  ['Parqueadero 79',40.8,1430.4,5.7,.2,2.932,[1.84]],
  ['Esquina 79',76.8,1429.4,10.8,11.8,1.506,[6.85,8,9.1]],
  ['Alta Tecnología',84.1,1536.7,-.3,8.9,1.376,[1.7,4.2,6.5]]
 ]
 const galerias=[
  ['Andino 83',427.8,1057.7,14.2,-50.1,5.02,[20.16,22.5,28.29]],
  ['Andino 11',548.7,1039,-37.8,29.5,3.46,[17.17,21.96,25.68]]
 ]
 const delNorte=[
  ['UAN',-560.568,-566.101,-1.465,-4.305,4.552,[-3,-1,0,1,3]],
  ['Loft',-459.615,-660.868,-1.732,.551,1.818,[-.9,0,.9]],
  ['Ozum',-379.325,-595.244,-.416,-1.276,1.342,[-.62,0,.62]]
 ]
 let totalRayos=0,maxSalto=0,maxRampa=0,maxEscalera=0
 const arrojar=new T.Raycaster(),abajo=new T.Vector3(0,-1,0)
 function caminata([nombre,X,Z,U,V,pie,sendas],s){
  const L=Math.hypot(U,V),u=U/L,v=V/L
  const norte=delNorte.some(q=>q[0]===nombre)
  const apoyo=nombre.startsWith('Andino')?sedes.apoyoAndino:norte?sedes.apoyoNoroccidente:sedes.apoyoUnilago
  const inicio=pie+.5,distancia=()=>(actor.x-X)*v-(actor.z-Z)*u
  Object.assign(actor,{x:X+u*s+v*inicio,z:Z+v*s-u*inicio,a:Math.atan2(-v,-u),bob:0,height:1.955})
  let error=0,rayos=0
  const etiqueta=nombre+' en '+s,cuadros=Math.ceil(inicio/(.016*1.7))   // 1,7 m/s: la caminata de control.js
  let anterior=altura(actor.x,actor.z)+actor.height
  function avanzar(sentido){
   assert.equal(step(.016,sentido,0,false,false),0,etiqueta)
   const y=altura(actor.x,actor.z)+actor.height
   maxSalto=Math.max(maxSalto,Math.abs(y-anterior))
   anterior=y
  }
  for(let i=0;i<cuadros+12;i++){
   const d0=distancia()
   avanzar(1)
   const {x,z}=actor,d=distancia(),h=apoyo(x,z)
   if(d<.41||d>pie-.01||d0-d<.01)continue
   const piso=altura(x,z)+h+.29
   arrojar.set(new T.Vector3(x,piso+.38,z),abajo)
   const r=arrojar.intersectObject(scene,true)[0]
   assert.ok(r,'Sin suelo en '+etiqueta)
   error=Math.max(error,Math.abs(r.point.y-piso))
   rayos++
   arrojar.set(new T.Vector3(x,piso+1,z),new T.Vector3(-v,0,u))
   const q=arrojar.intersectObject(scene,true)[0]
   assert.ok(!q||q.distance>=.08,'Muro en '+etiqueta)
  }
  assert.ok(distancia()>.08&&distancia()<.39,'No llega al umbral de '+etiqueta)
  for(let i=0;i<45;i++)avanzar(0)
  const h=apoyo(actor.x,actor.z)
  assert.ok(h>(nombre==='Ozum'?.23:.3)&&Math.abs(actor.height-h-1.955)<.005,'Apoyo incorrecto en '+etiqueta)
  for(let i=0;i<cuadros;i++)avanzar(-1)
  assert.ok(distancia()>pie&&rayos>15,'Falla al bajar en '+etiqueta)
  if(nombre==='Rampa de la 15')maxRampa=Math.max(maxRampa,error)
  else maxEscalera=Math.max(maxEscalera,error)
  totalRayos+=rayos
 }
 // Las pilastras sobresalen del predio. Un rayo contra la malla,
 // más allá de los peldaños, debe llegar a una superficie sólida.
 function probarMuros(){
  for(const [ruta,puntos] of [[rutas[1],[.55,7.03,16.58,23]],[rutas[3],[4.91]],[rutas[5],[8.32]]]){
   const [nombre,X,Z,U,V]=ruta,L=Math.hypot(U,V),u=U/L,v=V/L
   for(const s of puntos){
    const x=X+u*s+v*2.1,z=Z+v*s-u*2.1
    arrojar.set(new T.Vector3(x,altura(x,z)+2.54,z),new T.Vector3(-v,0,u))
    const r=arrojar.intersectObject(scene,true)[0]
    assert.ok(r&&r.distance<1.6,'Falta pared en '+nombre)
    assert.equal(bloqueo(r.point.x+v*.12,r.point.z-u*.12,.29),1,'Pared atravesable en '+nombre)
   }
  }
 }
 // Subir y bajar por los cuatro frentes de la 84A, sin pasar sobre los pasamanos.
 const gradas84=[
  [466.5,973.7,476.4,973.4,1.5],[442.5,1002.1,438.7,1001.45,3.1],
  [521.2,989.57,532.6,990.76,2.4],[541,995,550.3,1004.3,2.7]
 ]
 function caminar84(){
  for(const [X,Z,B,C,l] of gradas84)for(const fraccion of [.3,.68]){
   const L=Math.hypot(B-X,C-Z),u=(B-X)/L,v=(C-Z)/L,s=fraccion*L
   const inicio=l+.4,d=()=>(actor.x-X)*v-(actor.z-Z)*u
   Object.assign(actor,{x:X+u*s+v*inicio,z:Z+v*s-u*inicio,a:Math.atan2(-v,-u),bob:0,height:1.955,seat:null})
   const pasos=Math.ceil((inicio+.36)/(.016*1.7))
   let salto=0,error=0,n=0,y=altura(actor.x,actor.z)+actor.height
   for(const sentido of [1,-1]){
    for(let i=0;i<pasos;i++){
     step(.016,sentido,0,false,false)
     const {x,z}=actor,h=altura(x,z)+actor.height
     salto=Math.max(salto,Math.abs(h-y));y=h
     if(d()<-.1||d()>l-.14||sentido<0)continue
     const piso=altura(x,z)+sedes.apoyoAndino(x,z)+.3
     arrojar.set(new T.Vector3(x,piso+.4,z),abajo)
     const r=arrojar.intersectObject(scene,true)[0]
     assert.ok(r,'Sin peldaño en '+X)
     error=Math.max(error,Math.abs(r.point.y-piso))
     n++
    }
    assert.ok(sentido>0?d()<-.2:d()>l+.2,'Paso bloqueado en '+X+' a '+fraccion)
    if(sentido>0)assert.ok(sedes.apoyoAndino(actor.x,actor.z)>.2)
   }
   assert.ok(n>35&&error<.12&&salto<.035,`Altura de las gradas en ${X} a ${fraccion}: ${n} apoyos, error ${error.toFixed(3)} m, salto ${salto.toFixed(3)} m`)
   maxSalto=Math.max(maxSalto,salto)
   maxEscalera=Math.max(maxEscalera,error)
   totalRayos+=n
   recorridos++
  }
 }
 // Orden con suficiente distancia para expulsar la celda anterior.
 let anterior=[],recorridos=0,obstaculos=0
 for(let vuelta=0;vuelta<2;vuelta++)for(const sitio of sitios){
  const [nombre,x,z]=sitio
  await mapa.centrar(x,z)
  probarDescarga(anterior)
  anterior=probarObstaculos(...sitio)
  obstaculos+=anterior.length
  if(nombre==='Unilago'){
   // Reducir el detalle de las dos celdas, conservar las barreras y
   // volver a generar los descansos al acercarse otra vez.
   probarMuros()
   const apoyo=sedes.apoyoUnilago(82,1477.7)
   assert.ok(apoyo>.4)
   await mapa.centrar(275,1525)
   assert.equal(sedes.apoyoUnilago(82,1477.7),0)
   assert.deepEqual(probarObstaculos(...sitio),anterior)
   await mapa.centrar(x,z)
   assert.equal(sedes.apoyoUnilago(82,1477.7),apoyo)
  }
  if(nombre==='Andino'&&!vuelta)caminar84()
  const accesos=nombre==='Andino'?[rutas[0],...galerias]:nombre==='Unilago'?rutas.slice(1):nombre==='Norte'?delNorte:[]
  for(const ruta of accesos)for(const s of ruta[6]){
   caminata(ruta,s)
   recorridos++
  }
 }
 // 19007 pertenece al núcleo. Servir por separado el firme de la 15.
 await mapa.centrar(107,22)
 for(const z of [17,22,26]){
  const x=108.9+(28.49-z)*.4/13.3
  Object.assign(actor,{x:x-2.85,z,a:Math.PI/2,bob:0,height:1.955,seat:null})
  for(const sentido of [1,-1]){
   // 86 cuadros a 1,7 m/s recorren lo mismo que 60 a la caminata anterior.
   for(let k=0;k<86;k++){
    const previo=actor.height
    assert.equal(step(.016,sentido,0,false,false),0,'paso libre por las gradas')
    assert.ok(Math.abs(actor.height-previo)<.035)
   }
   for(let k=0;k<32;k++)step(.016,0,0,false,false)
   assert.ok(Math.abs(actor.height-(sentido===1?2.615:1.955))<.01,actor.height)
   recorridos++
  }
 }
 // En la 84C la entrada se cerró. Por la carrera 8 queda una hoja
 // peatonal abierta de 1,25 m. Atravesarla con las colisiones del juego.
 await mapa.centrar(952,1080)
 assert.equal(bloqueo(917.35,982.96,.29),1,'Puerta cerrada de la 84C')
 assert.equal(bloqueo(957,1086.16,.29),1,'Hojas vehiculares de la carrera 8')
 const rumbo=Math.atan2(53.95,-20.67),u=Math.cos(rumbo),v=Math.sin(rumbo)
 const X=968.1+u*27.825,Z=1057.21+v*27.825
 Object.assign(actor,{x:X+v*1.8,z:Z-u*1.8,a:Math.atan2(-v,-u),bob:0,height:1.955})
 for(let i=0;i<156;i++)assert.equal(step(.016,1,0,false,false),0,'Paso del Liceo')   // 110 cuadros a la caminata anterior
 assert.ok((X-actor.x)*v+(actor.z-Z)*u>1.8,'No alcanzó el jardín por la hoja lateral')
 recorridos++
 // Comprobar los dos ejes del carro en los accesos y en cada carril del río.
 const {tablerosBorde}=await cargar('bordeVial','soachaVial')
 const {offsetPuente}=await cargar('viaductos')
 for(const [,,carriles,ancho,,,,eje] of tablerosBorde){
  await mapa.centrar(...eje[0].slice(0,2))
  for(let carril=0;carril<carriles;carril++){
   const lateral=((carril+.5)/carriles*2-1)*ancho
   let nivel=0
   for(let i=1;i<eje.length;i++){
    const [a,b]=eje[i-1],[x,z]=eje[i],d=Math.hypot(x-a,z-b),u=(x-a)/d,v=(z-b)/d
    const rumbo=Math.atan2(u,-v)
    for(let t=i===1?-3:0;t<d+(i===eje.length-1?3:0);t+=.25){
     const X=a+t*u-v*lateral,Z=b+t*v+u*lateral
     nivel=offsetPuente(X,Z,rumbo,nivel)
     assert.equal(cabeAuto(X,Z,rumbo,null,nivel,[]),0,'Puente del río bloqueado en '+X+', '+Z)
    }
   }
  }
 }
 await mapa.centrar(-1800,-1300)
 // El sector periférico se descarga en segundo plano. Resolver su import antes de retirar el directorio temporal.
 await sedes.prepararSede('-5_-5')
 probarDescarga(anterior)
 assert.ok(maxSalto<.035&&maxRampa<.025&&maxEscalera<.12)
 const mm=x=>Math.ceil(1000*x)
 console.log({obstaculos,recorridos,totalRayos,saltoMm:mm(maxSalto),rampaMm:mm(maxRampa),escaleraMm:mm(maxEscalera)})
}finally{
 await rm(tmp,{recursive:true,force:true})
}
