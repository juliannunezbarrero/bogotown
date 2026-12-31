import {chapineroVida} from './chapineroVida.js'
import {museoTM,pisoUniandes,santaAna,pisoMuelle} from './sedes.js'
import {conRecorte} from './recortes.js'
import {binario,altura} from './relieve.js'
import {viaductos,permitePuente,offsetPuente} from './viaductos.js'
import {pasarelas} from './pasarelas.js'
import {enCiclopuente} from './calle80Datos.js'
import {hundido,hueco94,permite94,offset94} from './hundido.js'
import {apoyoPeaton94,sobreCalzada94} from './cruces94.js'
import {enlazarNivel,cars,traffic} from './cars.js'
import {bloqueo,calleCercana,operadorBus,tocaAlto} from './espacio.js'
import {objetos} from './objetos.js'
import {chocaPilar} from './apoyos.js'
import {rematado} from './corredores.js'
import {interiorAutonorte,cotaSeparador,tocaDefensa,alturaDefensa} from './medianaNorte.js'
import {carrilTM,invasionTM,realceTM,recortarSueloTM} from './carrilTM.js'
import {transmilenio} from './transmilenio.js'
import {ANDEN,estacionEn,muroTM,piezaEn,pisoTM} from './pisoTM.js'
import {viajeTM} from './viajeTM.js'
import {sillasBus} from './interiorArticulado.js'
import {crucesPeatonalesTM} from './accesosTM.js'
import {ocupantesBus,pasajerosTM} from './pasajerosTM.js'
import {zonaTVida} from './zonaTVida.js'
import {planoVictorino} from './sanVictorinoDatos.js'
import {apoyoVirrey,bloqueaVirrey,enCauceVirrey,recortarVirrey,sendaVirrey,virrey} from './virrey.js'
import {desniveles,excavado,offsetPaso,offsetPasoBus,pasoDeRuta,permitePaso,recorteDesniveles} from './desniveles.js'
// Registra al importarse el paso de la Cra 13A bajo la plaza de Bavaria.
import {cierreBavaria} from './cierreBavaria.js'
import {cierreCCI} from './cierreCCI.js'
import {capaCerro,cercaCerro,chocaCerro,ESCALON,pisoCerro,pisoCerroCerca,pisosCerro} from './pisosCerro.js'
import {estorbaSubida,subidaMonserrate} from './subidaMonserrate.js'
import {aLocal,pisoT1,chocaT1,cercaTerminal,enRecinto,F1,F2} from './elDoradoPlano.js'
const {abs,max,min,hypot,cos,sin,tan,atan}=Math
// La plaza superior sigue a nivel de calle. Solo los paños de suelo
// de las dos celdas con bocas de estación necesitan esta variante.
// También recorta la rampa del sótano del CC Santa Ana (celda 4_-8).
function recorteMuseo(mats){
 const variantes=new Map()
 const suelo=new Set([mats.road,mats.paving,mats.pavers,mats.paint,mats.grass,mats.old])
 return (grupo,i,j)=>{
  const fuente=i===6&&(j===27||j===28)?museoTM:i===4&&j===-8?santaAna:null
  if(!fuente)return
  for(const o of grupo.children){
   const base=o.material
   if(!suelo.has(base))continue
   const clave=fuente===museoTM?base:fuente.descensos[0].id+base.uuid
   if(!variantes.has(clave)){
    const m=base.clone()
    const cortes=fuente.descensos.map(({x,z,ux,uz,ancho,largo})=>{
     const f=n=>n.toFixed(6)
     return `{
      vec2 deltaBoca=plantaMuseo-vec2(${f(x)},${f(z)});
      vec2 ejeBoca=vec2(${f(ux)},${f(uz)});
      float sBoca=dot(deltaBoca,ejeBoca);
      if(sBoca>0.0&&sBoca<${f(largo)}&&abs(dot(deltaBoca,vec2(-ejeBoca.y,ejeBoca.x)))<${f(ancho/2)})discard;
     }`
    }).join('\n')
    m.customProgramCacheKey=()=>base.customProgramCacheKey()+'-museo-'+cortes
    m.onBeforeCompile=(s,renderer)=>{
     base.onBeforeCompile.call(base,s,renderer)
     s.vertexShader='varying vec2 plantaMuseo;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n plantaMuseo=position.xz;')
     s.fragmentShader='varying vec2 plantaMuseo;\n'+s.fragmentShader.replace('void main() {','void main() {\n'+cortes+'\n')
    }
    variantes.set(clave,m)
   }
   o.material=variantes.get(clave)
  }
 }
}
function escalera(x,z){
 if(x<1408||x>1664||z<6669||z>7181)return null
 return museoTM?.nivelMuseo(x,z)??null
}
// Máscara única de la excavación. Las mallas de los edificios, puentes,
// buses y el propio paso inferior mantienen todos sus materiales originales.
export async function corte94(T,mats){
 const bytes=await binario('hueco94')
 if(bytes.byteLength!==1600*2425)throw Error('Máscara del deprimido incompleta')
 const textura=new T.DataTexture(new Uint8Array(bytes),1600,2425,T.RedFormat)
 textura.magFilter=textura.minFilter=T.LinearFilter
 textura.needsUpdate=true
 const variantes=new Map()
 for(const nombre of ['solid','steel','cement','road','grass','old','paint','paving','pavers','trunk','oak','ash']){
  const original=mats[nombre]
  if(!original)continue
  // uv=(x+550, z+640)/(320, 485): llega a la rampa alargada de la Avenida 19.
  const m=conRecorte(T,original,{tipo:'paso94',textura,mapa:new T.Vector4(-550,-640,1/320,1/485)})
  variantes.set(original,m)
 }
 const corteTM=recortarSueloTM(T,mats)
 const corteVirrey=recortarVirrey(T,mats)
 const corteMuseo=recorteMuseo(mats)
 const corteVial=recorteDesniveles(T,mats)
 function inferior(g,i,j){
  if(i< -2||i> -1||j< -2||j>0)return
  for(const o of g.children){
   const m=variantes.get(o.material)
   if(m)o.material=m
  }
 }
 function cortar(g,i,j){
  const aplicarVial=corteVial(g,i,j)
  inferior(g,i,j);corteTM(g,i,j);corteVirrey(g,i,j)
  aplicarVial?.()
  corteMuseo(g,i,j)
 }
 // La transición por el Virrey descubre primero estos materiales.
 cortar.anticipar=[variantes.get(mats.steel),variantes.get(mats.old),variantes.get(mats.paint)].filter(Boolean)
 cortar.despejar=d=>{
  d[0].invasionTM=invasionTM
  d[2]=d[2].filter(([tipo,puntos])=>!sendaVirrey(tipo,puntos))
  d[3]=d[3].filter(([x,z,h])=>!excavado(x,z)&&!estorbaSubida(x,z)&&!(cerca94(x,z)&&sinAlcorque94(x,z,h))&&!enCauceVirrey(x,z,-.8)&&!invasionTM(x,z,min(.65,h*.055)))
 }
 return cortar
}
// No basta con probar el eje del tronco. Dejar espacio para la base
// y para la baranda en los islotes entre ramales.
function sinAlcorque94(x,z,h){
 if(hueco94(x,z)||sobreCalzada94(x,z,.85))return true
 if(h<3)return false
 const r=1.35
 return hueco94(x+r,z)||hueco94(x-r,z)||hueco94(x,z+r)||hueco94(x,z-r)
}
const cerca94=(x,z)=>x>=-551&&x<=-229&&z>=-641&&z<=-154
function nivelVial(x,z,a,previo,peatonal=false,plano){
 if(cerca94(x,z)){
  const h=offset94(x,z,a,previo)
  if(h<0)return h
 }
 if(previo<=.02){
  const h=offsetPaso(x,z,a,previo,peatonal)
  if(h<0)return h
 }
 return offsetPuente(x,z,a,max(0,previo),peatonal,plano)
}
function suave(x){
 const t=max(0,min(1,x))
 return t*t*(3-2*t)
}
function cotaRueda(x,z){
 const [d]=calleCercana(x,z)
 if(interiorAutonorte(x,z)){
  const bloque=realceTM(x,z,.105)
  if(bloque)return bloque
  if(d<=-.17)return 0
  const y=cotaSeparador(x,z)
  if(y!=null)return (y-.187)*suave((d+.17)/.41)
  return invasionTM(x,z)?0:-.049*suave((d+.17)/.41)
 }
 if(d<=-.17)return 0
 const nucleo=x>=-97&&x<=102&&z>=-235&&z<=6
 const anden=nucleo?.301:.287,superficie=nucleo?.147:.138
 // El neumático atraviesa el labio a lo largo de su huella. Tras el
 // andén, la rodadura vuelve a la cota de la superficie de la cuadra.
 const cota=(anden-.187)*suave((d+.17)/.41)+(superficie-anden)*suave((d-2.35)/.53)
 if(x>-86&&x<-77.42&&z>-217.26&&z<-119.69){
  // La acera oriental de la 17 es más ancha. Incluye la bahía
  // adoquinada donde los dos carros pasan de parqueados a conducibles.
  const borde=-85.67-.013*(z+115)
  const acera=suave(min(x-borde+.10,-77.42-x,z+217.26,-119.69-z)/.34)
  const bahia=suave(min(2.257-abs(x+79.84),5.135-abs(z+178.12))/.27)
  return cota+(.129-cota)*acera+.013*bahia
 }
 // En la rampa del remate peatonal no hay bordillo que subir.
 const baja=rematado(x,z)
 return baja?cota+(-.049*suave((d+.17)/2.7)-cota)*baja:cota
}
// Reutiliza en los tableros el asfalto y las losas ya residentes en la GPU.
// Proyección en metros para no estirar la textura al cambiar la longitud de un tramo.
// Los puentes de TransMilenio (u=-64, puenteTM.js) son de acero y no llevan adoquín.
function acabado(m,textura,peatonal,suelo){
 if(!textura)return
 m.customProgramCacheKey=()=>peatonal?'concretoPasarela':'asfaltoViaducto'
 m.onBeforeCompile=s=>{
  // Con el código de la calle: los tableros y las losas hundidas reciben la sombra de carros y gente.
  suelo?.(s)
  s.uniforms.acabado={value:textura}
  s.vertexShader='varying vec2 uvObra; varying float caraHorizontal;\n'+s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\n uvObra=position.xz/'+(peatonal?'3.6':'6.3')+';caraHorizontal=smoothstep(.8,.97,abs(normal.y));')
  s.fragmentShader='uniform sampler2D acabado; varying vec2 uvObra; varying float caraHorizontal;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float tramaObra=dot(texture2D(acabado,uvObra).rgb,vec3(.27,.60,.13));
    diffuseColor.rgb*=mix(1.,clamp(.17+tramaObra*${peatonal?'3.15':'7.2'},.28,1.64),caraHorizontal${peatonal?'*step(-32.,vMapUv.x)':''});
   `)
 }
}
// Lo de una sola zona llega con el jugador cerca, no con el juego. Lo que devuelve sirve de `preparar`: la pantalla de carga lo espera.
function alAcercarse(x0,z0,x1,z1,que,cargar){
 let pedido=null,reintento=0
 return (x,z)=>{
  if(x<x0||x>x1||z<z0||z>z1||!pedido&&performance.now()<reintento)return null
  return pedido??=cargar().catch(e=>{pedido=null;reintento=performance.now()+15000;console.warn(que,e)})
 }
}
export function infraestructura(T,scene,p,estatica,mats={}){
 const puentes=viaductos(T,scene,altura),peaton=pasarelas(T,scene,altura),paso=hundido(T,scene,altura,mats)
 const tuneles=desniveles(T,scene,altura),bavaria=cierreBavaria(T,scene,altura),cci=cierreCCI(T,scene,altura),subida=subidaMonserrate(T,scene,altura,{estatica,bloqueo})
 acabado(puentes.material,mats.road?.map,false,mats.sombraSuelo)
 acabado(tuneles.material,mats.road?.map,false,mats.sombraSuelo)
 acabado(peaton.material,mats.paving?.map,true,mats.sombraSuelo)
 const carriles=carrilTM(T,scene,altura,offsetPuente,mats.road)
 const quebrada=virrey(T,scene,mats)
 const autos=[...cars,...traffic],estorbos=[...autos],nadie=[]
 const nivelBus=(x,z,a,previo)=>offsetPasoBus(x,z,a,previo)||(previo===-Infinity?0:offsetPuente(x,z,a,max(0,previo)))
 const buses=transmilenio(T,scene,altura,nivelBus,mats)
 const calle={vehiculos:[{lista:autos},{lista:buses.vehiculos,tm:true}],peatones:null,conduce:0}
 const viaje=viajeTM(),cebras=crucesPeatonalesTM(T,scene,altura)
 const viajeros=estatica?null:pasajerosTM(T,scene,altura,{puente:peaton}),abordo=viajeros&&ocupantesBus(viajeros)
 const zonaT=viajeros&&zonaTVida({altura,figuras:viajeros.figuras})
 const trece=viajeros&&chapineroVida({altura,figuras:viajeros.figuras})
 // San Victorino queda entre dos estaciones: comparte las figuras con sus viajeros.
 const victorino=viajeros&&zonaTVida({altura,figuras:viajeros.figuras,plano:planoVictorino,compartir:viajeros.invitar})
 let simon=null,usaquen=null,cabinas=null
 const zonas=[
  // Cabinas y estaciones del TransMiCable: se ven desde 2,2 km.
  alAcercarse(-7100,12000,-60,20930,'TransMiCable',()=>import('./cableBolivarMarcha.js').then(m=>{cabinas=m.transmicable(T,scene,altura,{estatica})})),
  // Parque Simón Bolívar: paseo, trote y corrillos.
  ...viajeros?[alAcercarse(-4600,2200,-1200,5600,'Parque Simón Bolívar',()=>import('./simonBolivarPaseo.js').then(m=>{simon=zonaTVida({altura,figuras:viajeros.figuras,plano:m.planoSimon,compartir:viajeros.invitar})})),
  // Pueblo de Usaquén: terrazas, plaza y mercado de las pulgas (usaquenPlano.js).
  alAcercarse(-2350,-3970,3860,-1000,'Usaquén',()=>import('./usaquenPlano.js').then(m=>{usaquen=zonaTVida({altura,figuras:viajeros.figuras,plano:m.planoUsaquen})}))]:[]
 ]
 // Pasarelas y estaciones troncales comparten el mismo estado. En la boca de
 // un puente las dos cotas coinciden: gana la más cercana a la anterior.
 function superior(x,z,previo){
  const a=peaton.piso(x,z,previo),b=pisoTM(x,z,previo,altura)
  return !a?b:!b?a:abs(a-previo)<abs(b-previo)?a:b
 }
 const props=estatica?null:objetos(T,scene,altura,bloqueo,calleCercana)
 let pasarela=0,nivel=0,pasoVirrey=0,pasoMuseo=null,pasoCampus=null
 // Interior de la Terminal 1: cotas absolutas de elDoradoPlano.js.
 // La planta basta para las colisiones. Descargar mallas, viajeros y luz
 // sólo al aproximarse al aeropuerto, antes de empezar a construirlo.
 const zonaT1=(x,z)=>x>=-9960&&x<=-9580&&z>=2300&&z<=2580
 let solicitada=null,reintento=0
 let terminal={
  listo:false,comida:()=>null,ascensor:()=>null,
  tocar:()=>null,alarma:()=>false,campana:()=>false,
  piso:(x,z,y)=>pisoT1(...aLocal(x,z),y),
  choca:(x,z,r,y)=>chocaT1(...aLocal(x,z),r,y),
  contiene(x,z){
   const [u,v]=aLocal(x,z)
   return cercaTerminal(u,v)&&enRecinto(u,v)&&(pisoT1(u,v,F1)!==null||pisoT1(u,v,F2)!==null)
  },
  // La pantalla de carga espera la descarga y el montaje si se llega aquí.
  async preparar(x,z){if(x> -10250&&x< -9300&&z>2000&&z<2900){await traerTerminal();if(terminal!==esta)await terminal.preparar(x,z)}},
  actualizar(p){
   if(solicitada||p.x< -10600||p.x> -8940||p.z<1660||p.z>3220||performance.now()<reintento)return
   void traerTerminal()
  }
 }
 const esta=terminal
 function traerTerminal(){
  return solicitada||=import('./elDoradoInterior.js').then(({interiorDorado})=>{
   terminal=interiorDorado(T,scene,altura,mats)
  }).catch(e=>{solicitada=null;reintento=performance.now()+10000;console.warn('Interior de El Dorado pendiente',e)})
 }
 let pasoTerminal=null
 const enTerminal=(x,z,previo)=>{if(!zonaT1(x,z))return null;const base=altura(x,z),y=terminal.piso(x,z,base+previo);return y===null?null:y-base}
 // Sendero, estaciones y plazas de Monserrate (pisosCerro.js): cota absoluta del piso, o null sobre el terreno.
 let cotaCerro=null,llevadoCerro=[0,0,0]
 const SUELA=.28 // Pie de quien camina por el terreno: 0,19 en la calzada y 0,315 fuera de ella.
 const cotaPrevia=()=>cotaCerro??altura(p.x,p.z)+offset()+(offset()?0:apoyo())
 function libreCerro(x,z,r){
  if(!cercaCerro(x,z)&&cotaCerro===null)return null
  const previa=cotaPrevia(),h=pisoCerro(x,z,previa),capa=capaCerro.capa
  if(chocaCerro(x,z,r,h??previa))return 1
  if(h!==null)return capa.solo?0:bloqueo(x,z,r,null,true,h-altura(x,z))
  // Al borde de una capa sólo se sale si el terreno queda a un escalón.
  if(cotaCerro!==null)return abs(altura(x,z)+SUELA-previa)>ESCALON?1:bloqueo(x,z,r,null,true,0)
  return null
 }
 const abordoCerro=()=>{for(const c of pisosCerro){const y=c.abordo?.();if(y!=null)return y}return null}
 const nivelPeaton=()=>pasoTerminal??(cotaCerro===null?null:cotaCerro-altura(p.x,p.z))??pasoMuseo??pasoCampus??(pasarela||nivel||pasoVirrey)
 // Interior de una casa (casaInterior.js): cota absoluta fija, sus muros y muebles.
 let casa=null
 const offset=()=>p.seat?p.seat.nivel||0:casa?casa.y-altura(p.x,p.z):nivelPeaton()
 const cercaCampus=(x,z)=>x>=2530&&x<=2624&&z>=7972&&z<=8134
 function apoyoCampus(x,z,previo=pasoCampus??0,r=0){
  if(cercaCampus(x,z)&&pisoUniandes)return pisoUniandes(x,z,altura(p.x,p.z)+previo,altura,r)
  return null
 }
 function libreCampus(x,z,r,soloFijos=false){
  const apoyo=apoyoCampus(x,z,pasoCampus??0,r)
  if(apoyo!==null)return bloqueo(x,z,r,null,true,apoyo,soloFijos)
  if(pasoCampus!==null&&abs(pasoCampus)>.39)return 1
  return null
 }
 // La comparación con la altura previa resuelve las superposiciones de
 // calzadas sin que el rumbo de la cámara cambie el nivel del jugador.
 const plano={}
 // Altura del ciclopuente de la Calle 80 bajo una bicicleta; 0 si no va en bicicleta o no hay piso a su nivel.
 const enBici=(c,x,z)=>c?.ride&&(c.tipo==='bike'||c.tipo==='ebike')&&enCiclopuente(x,z)
 const pisoBici=(c,x,z,previo)=>enBici(c,x,z)?peaton.piso(x,z,max(0,previo||0)):0
 function planoBici(x,z,a,h){
  const y=altura(x,z)+h,cota=d=>{const X=x+d*sin(a),Z=z-d*cos(a),g=altura(X,Z);return g+(peaton.piso(X,Z,y-g)||y-g)}
  plano.y=y-.179;plano.frente=(cota(.6)-cota(-.6))/1.2;plano.lado=0
  return h
 }
 function ajustar(c,x,z,a,via,f,r){
  const nuevo=c.nx==null||abs(c.nx-x)+abs(c.nz-z)>4
  c.nx=x;c.nz=z
  let previo=nuevo?NaN:c.nivel||0
  const automatico=c.exterior&&p.seat!==c&&!c.desplazado
  if(nuevo&&cerca94(x,z))previo=c.subterraneo?-5.8:0
  const capa=automatico?c.nivelRuta||0:0
  const sube=pisoBici(c,x,z,previo),h=sube?planoBici(x,z,a,sube):capa<0?pasoDeRuta(x,z,a):capa>0?offsetPuente(x,z,a,NaN,false,plano):automatico&&!c.subterraneo?0:nivelVial(x,z,a,previo,false,plano)
  c.nivel=h
  const {position,rotation}=c.obj
  if(h>0){
   // ubicarAuto ya resolvió el MDT. Al subir, sustituir ese apoyo por la
   // rasante absoluta del tablero, con la misma transición que la malla.
   const peso=suave(h/.65)
   position.y+=h+peso*(plano.y+.187-position.y-h)
   rotation.x+=peso*(atan(plano.frente)-rotation.x)
   rotation.z+=peso*(atan(plano.lado*cos(rotation.x))-rotation.z)
  }else if(h<=-.0001){
   const dx=sin(a)*1.34,dz=-cos(a)*1.34
   const frente=capa<0?pasoDeRuta(x+dx,z+dz,a):nivelVial(x+dx,z+dz,a,h)
   const cola=capa<0?pasoDeRuta(x-dx,z-dz,a):nivelVial(x-dx,z-dz,a,h)
   position.y+=h
   if(abs(frente-cola)<.87)rotation.x+=atan((frente-cola)/2.68)
   // Alabeo: ubicarAuto lo toma del MDT bajo las ruedas; dentro de un paso
   // la calzada tiene sección plana (desniveles.js) y el desnivel cambia de
   // un lado al otro justo en lo que el terreno se inclina. Sin esto el carro
   // se ladeaba 35-40° en la ladera de El Refugio.
   const lx=cos(a)*.9,lz=sin(a)*.9
   const der=capa<0?pasoDeRuta(x+lx,z+lz,a):nivelVial(x+lx,z+lz,a,h)
   const izq=capa<0?pasoDeRuta(x-lx,z-lz,a):nivelVial(x-lx,z-lz,a,h)
   if(abs(der-izq)<1.6)rotation.z+=atan((der-izq)/1.8)
  }
  if(p.seat!==c&&!c.desplazado&&!c.ride)return
  c.inclinacionVial=rotation.x
  c.apoyo=0
  // Las rasantes ya incluyen sus tableros. La cota extra de las bahías
  // fijas de la 17 también viene incorporada desde ubicarAuto.
  if(c.bahia||abs(h)>=.22||cerca94(x,z)&&hueco94(x,z))return
  const factor=1-suave(abs(h)/.22)
  const u=sin(a),v=cos(a),dx=via*v,dz=via*u
  const xf=x+f*u,zf=z-f*v,xr=x-r*u,zr=z+r*v
  const fd=cotaRueda(xf+dx,zf+dz),fi=cotaRueda(xf-dx,zf-dz)
  const rd=cotaRueda(xr+dx,zr+dz),ri=cotaRueda(xr-dx,zr-dz)
  const frente=(fd+fi)*.5,cola=(rd+ri)*.5
  c.apoyo=factor*(r*frente+f*cola)/(f+r)
  position.y+=c.apoyo
  const lateral=tan(rotation.z)/cos(rotation.x)
  rotation.x=atan(tan(rotation.x)+factor*(frente-cola)/(f+r))
  rotation.z=atan((lateral+factor*(fd-fi+rd-ri)/(4*via))*cos(rotation.x))
 }
 enlazarNivel(ajustar)
 operadorBus(buses.bloqueo)
 function instalar(inferior=false,tablero=0){
  viaje.soltar();casa=null
  pasarela=0
  pasoTerminal=inferior?null:enTerminal(p.x,p.z,tablero??0)
  pasoMuseo=escalera(p.x,p.z)
  pasoCampus=inferior?null:apoyoCampus(p.x,p.z,tablero??0)
  pasoVirrey=apoyoVirrey(p.x,p.z)
  cotaCerro=inferior||pasoTerminal!==null?null:pisoCerroCerca(p.x,p.z,altura(p.x,p.z)+SUELA+(tablero??0))
  nivel=!inferior&&apoyoPeaton94(p.x,p.z)!=null?0:nivelVial(p.x,p.z,p.a,inferior?-5.8:tablero,true)
  if(!nivel)pasarela=superior(p.x,p.z,0)||(inferior?0:pisoTM(p.x,p.z,ANDEN,altura,1.5))
 }
 function bajar(c){
  pasarela=pisoBici(c,p.x,p.z,c.nivel)
  if(pasarela){nivel=pasoVirrey=0;pasoTerminal=cotaCerro=pasoCampus=pasoMuseo=null;return}
  pasoTerminal=enTerminal(p.x,p.z,c.nivel||0)
  cotaCerro=pisoCerroCerca(p.x,p.z,altura(p.x,p.z)+SUELA)
  pasoCampus=apoyoCampus(p.x,p.z,c.nivel||0)
  pasoMuseo=escalera(p.x,p.z)
  pasoVirrey=apoyoVirrey(p.x,p.z)
  nivel=nivelVial(p.x,p.z,p.a,c.nivel||0,true)
 }
 function permite(x,z,a,previo,peatonal=false){
  if(previo>.025)return permitePuente(x,z,a,previo,peatonal)
  if(cerca94(x,z))return permite94(x,z,a,previo)
  return permitePaso(x,z,a,previo,peatonal)
 }
 function perfilSalto(x,z,r,pie){
  if(casa&&!p.seat)return null
  // Adentro de la terminal se salta, pero no se trepa por muebles ni barandas.
  if(viaje.bus||!p.seat&&(pasoTerminal!==null||cotaCerro!==null))return null
  const forma=scene.userData.saltos?.consultar(x,z,r,pie)
  const defensa=alturaDefensa(x,z,r)
  if(!defensa)return forma
  return {cima:max(forma?.cima??0,defensa),techo:forma?.techo??Infinity,muro:true}
 }
 function libreTerminal(x,z,r){
  if(!zonaT1(x,z))return null
  const previo=pasoTerminal??offset(),h=enTerminal(x,z,previo)
  if(h!==null)return terminal.listo?terminal.choca(x,z,r,h+altura(x,z)):terminal.contiene(x,z)?1:null
  // De Salidas se pasa al tablero; en Llegadas decide la calle.
  if(pasoTerminal!==null&&pasoTerminal>1)return permitePuente(x,z,p.a,pasoTerminal,true)?0:1
  return null
 }
 function libre(x,z,r,paso){
  if(casa&&!p.seat)return casa.choca(x,z,r)?1:0
  const interior=libreTerminal(x,z,r)
  if(interior!==null)return interior
  const cerro=p.seat?null:libreCerro(x,z,r)
  if(cerro!==null)return cerro
  const enViaje=viaje.libre(x,z,r,buses.vehiculos,pasarela)
  if(enViaje!==null)return enViaje
  const local=libreCampus(x,z,r)
  if(local!==null&&!(paso?.salir&&pasoCampus>.4&&apoyoCampus(x,z)===null))return local
  const peldaño=escalera(x,z)
  if(peldaño!==null||pasoMuseo!==null){
   if(abs((peldaño??0)-(pasoMuseo??0))>.42)return 1
   if(peldaño!==null)return bloqueo(x,z,r,null,true,peldaño)
  }
  if(pasarela>.01){
   const previo=pasarela+altura(p.x,p.z)-altura(x,z)
   if(pisoTM(x,z,previo,altura)>.01&&!(peaton.piso(x,z,previo)>.01)){
    return muroTM(x,z,r)||viajeros?.bloqueo(x,z,r,previo+altura(x,z))?1:0
   }
   if(!paso?.salir&&!peaton.permite(x,z,pasarela))return 1
   if(peaton.piso(x,z,pasarela)>.01)return 0
  }else if(nivel>=0){
   if(peaton.piso(x,z,0)>0)return 0
   if(pisoTM(x,z,0,altura)>0)return muroTM(x,z,r)?1:0
  }
  const salir=paso?.salir&&nivel>.28&&!permitePeaton(x,z,nivel)
  const capa=salir?0:nivel
  if(!permitePeaton(x,z,capa)||bloqueaVirrey(x,z,r))return 1
  if(abs(capa)<.035&&tocaDefensa(x,z,r)&&!paso?.salvar)return 1
  // Pilas de los puentes y de las pasarelas (y los terraplenes, cuando
  // apoyos.js los indexe): antes sólo chocaban los carros.
  if(chocaPilar(x,z,r,capa))return 1
  return bloqueo(x,z,r,null,true,capa,false,null,paso?.salvar)||(zonaT?.bloqueo(x,z,r)||trece?.bloqueo(x,z,r)||victorino?.bloqueo(x,z,r)||simon?.bloqueo(x,z,r)||usaquen?.bloqueo(x,z,r)?1:0)
 }
 // La carrocería, no sólo el centro, se detiene ante el pretil de una zanja
 // genérica y, abajo, no entra en sus muros (antes medio carro quedaba sobre
 // el vacío y la carrocería atravesaba el muro 0,4 m).
 function carroceria(x,z,a,c){
  const n=c.nivel||0
  if(n>.02)return true
  const m=c.contorno,w=m?.ancho??.9,largo=m?.largo??2.2,centro=m?.centro??0
  const u=sin(a),v=cos(a)
  // En la 94 los costados y el centro de la carrocería deben caber en la
  // excavación (muros, bordes de zanja y separadores de permite94).
  if(cerca94(x,z)){
   for(const k of [-1,0,1]){
    const t=k*max(0,largo-w)-centro,xx=x+t*u,zz=z-t*v
    for(const lado of [-w,w])if(!permite94(xx+lado*v,zz+lado*u,a,n))return false
   }
   return true
  }
  if(n<=-.3&&n>=-.65)return true
  for(const k of [-1,0,1]){
   const t=k*max(0,largo-w)-centro,xx=x+t*u,zz=z-t*v
   if(n>-.3){
    if(abs(n)<.035&&tocaDefensa(xx,zz,w))return false
    if(excavado(xx,zz,w+.19)&&!permitePaso(xx,zz,a,n,false,w+.19))return false
   }else if(offsetPaso(xx,zz,a,n)<0&&(offsetPaso(xx+w*v,zz+w*u,a,n)>=0||offsetPaso(xx-w*v,zz-w*u,a,n)>=0))return false
  }
  return true
 }
 function permitePeaton(x,z,previo){
  return abs(previo)<.035&&apoyoPeaton94(x,z)!=null||permite(x,z,p.a,previo,true)
 }
 function actualizarPiso(){
  if(p.seat){viaje.soltar();pasoTerminal=cotaCerro=null;return}
  if(casa)return
  const antes=pasoTerminal
  pasoTerminal=enTerminal(p.x,p.z,antes??offset())
  if(pasoTerminal!==null){viaje.soltar();pasarela=nivel=pasoVirrey=0;pasoMuseo=pasoCampus=null;return}
  if(cotaCerro!==null||cercaCerro(p.x,p.z)){
   const estaba=cotaCerro!==null
   cotaCerro=pisoCerro(p.x,p.z,cotaPrevia())
   if(cotaCerro!==null){viaje.soltar();pasarela=nivel=pasoVirrey=0;pasoMuseo=pasoCampus=null;return}
   if(estaba)pasarela=nivel=0
  }
  if(viaje.revisar(p,buses.vehiculos,pasarela,(x,z)=>pisoTM(x,z,ANDEN,altura,1.2)>0))pasarela=pisoTM(p.x,p.z,ANDEN,altura,1.2)||pasarela
  if(viaje.bus){pasarela=viaje.nivel(altura,p.x,p.z);nivel=pasoVirrey=0;pasoMuseo=pasoCampus=null;return}
  if(antes!==null){pasarela=0;nivel=antes>1?antes:0}
  pasoMuseo=escalera(p.x,p.z)
  // Las cotas de un tablero son absolutas. Conservar la altura anterior
  // evita saltar al piso de arriba o al terreno que pasa bajo el puente.
  pasoCampus=apoyoCampus(p.x,p.z)
  pasoVirrey=apoyoVirrey(p.x,p.z)
  pasarela=(!nivel||pasarela)?superior(p.x,p.z,pasarela):0
  // El arranque de una pasarela a la cota del andén de la 94 es el mismo
  // andén: tomarlo subía la cámara 0,33 m (el apoyo pasa a cero).
  if(pasarela&&pasarela<.5){
   const local=apoyoPeaton94(p.x,p.z)
   if(local!=null&&abs(pasarela-local)<.09)pasarela=0
  }
  nivel=pasarela||abs(nivel)<.035&&apoyoPeaton94(p.x,p.z)!=null?0:nivelVial(p.x,p.z,p.a,nivel,true)
 }
 // Al cruzar una plataforma desde arriba, adoptar su nivel antes de
 // resolver el contacto. Pasar por debajo nunca cambia el piso del jugador.
 function recibirSalto(anterior,actual){
  if(casa)return
  if(pasoTerminal!==null||cotaCerro!==null||pasoMuseo!==null||viaje.bus||nivel<-.03)return
  const terreno=altura(p.x,p.z),desde=anterior-terreno,hasta=actual-terreno
  if(desde<.45||desde<=offset()+.01)return
  const plataforma=superior(p.x,p.z,desde)
  if(plataforma>.42&&plataforma<=desde+.001&&plataforma>=hasta){
   pasarela=plataforma;nivel=0;pasoCampus=null
   return
  }
  const campus=apoyoCampus(p.x,p.z,desde)
  if(campus!=null&&campus<=desde+.001&&campus>=hasta){
   pasoCampus=campus;nivel=pasarela=0
  }
 }
 function nivelCamara(x,z){
  if(casa&&!p.seat)return casa.y-altura(x,z)
  if(!p.seat&&pasoTerminal!==null)return enTerminal(x,z,pasoTerminal)??pasoTerminal
  if(!p.seat&&cotaCerro!==null)return (abordoCerro()??pisoCerro(x,z,cotaCerro)??altura(x,z))-altura(x,z)
  if(viaje.bus)return pasarela+altura(p.x,p.z)-altura(x,z)
  if(!p.seat&&pasoMuseo!==null)return escalera(x,z)??0
  if(!p.seat&&pasoCampus!==null)return apoyoCampus(x,z)??pasoCampus
  if(pasarela&&!p.seat){
   const previo=pasarela+altura(p.x,p.z)-altura(x,z)
   return max(0,(superior(x,z,previo)||previo)-.32)
  }
  if(!p.seat&&!nivel&&pasoVirrey)return apoyoVirrey(x,z)
  const h=offset()
  if(abs(h)<.02)return 0
  // La referencia que se conserva al mover la cámara es la cota absoluta.
  if(h>.28){
   const previo=h+altura(p.x,p.z)-altura(x,z)
   return offsetPuente(x,z,p.a,previo,!p.seat)||max(0,previo)
  }
  const valor=nivelVial(x,z,p.a,h,!p.seat)
  return abs(valor-h)>.93?h:valor
 }
 function camara(x,z,r,ojos){
  if(casa&&!p.seat)return casa.choca(x,z,r,ojos)?1:0
  if(!p.seat&&pasoTerminal!==null)return terminal.choca(x,z,r,pasoTerminal+altura(x,z))
  if(!p.seat&&cotaCerro!==null)return pisosCerro.some(c=>c.camara?.(x,z,r,ojos??cotaCerro+1.64))?1:0
  if(viaje.bus)return viaje.camara(x,z,r)
  if(!p.seat&&pasoCampus!==null)return libreCampus(x,z,r,true)??bloqueo(x,z,r,null,true)
  if(!p.seat&&pasoMuseo!==null){
   const y=escalera(x,z)
   if(y===null&&pasoMuseo<-.42)return 1
   return bloqueo(x,z,r,null,true,y??0)
  }
  const h=offset()
  if(!pasarela&&h>.28){
   if(!permitePuente(x,z,p.a,max(.29,h+altura(p.x,p.z)-altura(x,z)),!p.seat))return 1
  }else if(!pasarela&&!(p.seat?permite(x,z,p.a,h):permitePeaton(x,z,h)))return 1
  // Desde arriba de los techos los carros bajos no estorban. Al rozar uno la cámara pegaba un salto.
  const alta=p.seat||ojos!=null&&ojos-altura(x,z)>1.8
  const hit=alta?bloqueo(x,z,r,p.seat,false,h)||+tocaAlto(x,z,r,p.seat,h):bloqueo(x,z,r,p.seat,true,h)
  if(hit!==1||p.seat||ojos==null)return hit
  const y=ojos-altura(x,z)
  const q=perfilSalto(x,z,r+.09,y)
  if(q?.cima>0&&q.cima<y-.06)return alta?bloqueo(x,z,r,null,false,h,false,null,true)||+tocaAlto(x,z,r,null,h):bloqueo(x,z,r,null,true,h,false,null,true)
  return hit
 }
 function actualizar(dt,hora=.5){
  // Cabinas y vagones llevan a quien va adentro.
  for(const c of pisosCerro){
   const m=c.llevar?.(p,dt,p.seat?null:cotaCerro)
   if(m){for(let k=0;k<3;k++)llevadoCerro[k]+=m[k];if(cotaCerro!==null)cotaCerro+=m[1]}
  }
  const {x,z}=p
  if(!p.seat&&pasoTerminal!==null&&terminal.listo){
   // La escalera eléctrica lleva al jugador aunque no camine.
   const a=terminal.arrastre(x,z,pasoTerminal+altura(x,z))
   if(a&&!libreTerminal(x+a[0]*dt,z+a[1]*dt,.24)){p.x+=a[0]*dt;p.z+=a[1]*dt;actualizarPiso()}
  }
  p.nivelInterior=offset()
  p.recinto=pasoTerminal!==null&&terminal.listo&&terminal.contiene(x,z)?terminal:null
  terminal.actualizar(p,dt,mats.camara)
  // La cabina del ascensor sube y baja con el jugador adentro.
  if(pasoTerminal!==null&&terminal.viajando)actualizarPiso()
  puentes.actualizar(x,z);peaton.actualizar(x,z);paso.actualizar(x,z);tuneles.actualizar(x,z);bavaria.actualizar(x,z);cci.actualizar(x,z);subida.actualizar(p,dt);for(const traer of zonas)traer(x,z);cabinas?.actualizar(p)
  quebrada.actualizar(x,z,dt)
  carriles.actualizar(x,z)
  cebras.actualizar(x,z)
  // Los buses y los carros frenan ante quien ya va sobre una cebra.
  const cruzando=viajeros?.cruzando??nadie,caminantes=p.movilidad?.caminantes
  estorbos.length=autos.length
  for(const q of cruzando)estorbos.push(q)
  if(caminantes){caminantes.length=0;for(const q of cruzando)caminantes.push(q)}
  buses.actualizar(p,dt,estorbos,viaje.bus)
  viaje.llevar(p,dt)
  if(viaje.bus)pasarela=viaje.nivel(altura,p.x,p.z)
  if(reserva&&!viaje.sentado)liberarSilla()
  abordo?.actualizar(p,dt,buses.vehiculos,hora)
  calle.peatones=p.movilidad?.peatones;calle.conduce=p.seat&&abs(p.nivel||0)<1&&abs(p.v)>.7?p.v:0
  trece?.actualizar(p,dt,hora)
  viajeros?.actualizar(p,dt,buses.detenidos,hora,calle)
  zonaT?.actualizar(p,dt,hora,viajeros.ocioso);victorino?.actualizar(p,dt,hora,viajeros.ocioso);simon?.actualizar(p,dt,hora,viajeros.ocioso);usaquen?.actualizar(p,dt,hora,viajeros.ocioso)
  props?.actualizar(p,dt)
 }
 function apoyo(){
  if(casa)return 0
  if(pasoTerminal!==null||cotaCerro!==null)return 0
  if(pasoMuseo!==null)return .19
  if(pasoCampus!==null)return 0
  if(pasarela)return 0
  if(abs(nivel)<.035){
   const local=apoyoPeaton94(p.x,p.z)
   if(local!=null)return local
  }
  if(abs(nivel)>.01||cerca94(p.x,p.z)&&hueco94(p.x,p.z))return .191
  // calleCercana no conoce la calzada de TransMilenio (p. ej. la Caracas
  // sobre la 72): sin esto el peatón pisaba a cota de andén, 0,15 m en el aire.
  if(p.x> -2412&&p.x< -2384&&p.z>276&&p.z<320||p.x> -2389&&p.x< -2370&&p.z>11848&&p.z<11866||p.x>1230&&p.x<1248&&p.z> -1626&&p.z< -1593){const y=pisoMuelle?.(p.x,p.z);if(y!=null)return y} // teatros de la ciudad
  if(p.x>290&&p.x<318&&p.z>2810&&p.z<2828||p.x>455&&p.x<472&&p.z>5984&&p.z<6011||p.x>1655&&p.x<1670&&p.z>5902&&p.z<5914||p.x>206&&p.x<228&&p.z>2845&&p.z<2896){const y=pisoMuelle?.(p.x,p.z);if(y!=null)return y} // teatros de Chapinero
  if(p.x> -6030&&p.x< -5785&&p.z> -5015&&p.z< -4815){const y=pisoMuelle?.(p.x,p.z);if(y!=null)return y} // Mirador de los Nevados y cima de Suba (subaCerros.js)
  if(p.x< -4965&&p.x> -4991||p.x< -1600&&p.x> -1780&&p.z>3480&&p.z<3800||p.x< -4055&&p.x> -4230&&p.z>3225&&p.z<3365||p.x< -3520&&p.x> -3990&&p.z>3180&&p.z<3815||p.x>1910&&p.x<1956&&p.z>9030&&p.z<9044||p.x>2565&&p.x<2660&&p.z>8228&&p.z<8335||p.x>886&&p.x<980&&p.z>8850&&p.z<8908||p.x>520&&p.x<560&&p.z>8262&&p.z<8402||p.x>1655&&p.x<1667&&p.z>10153&&p.z<10160||p.x>994&&p.x<1350&&p.z>9100&&p.z<9503||p.x>2528&&p.x<2670&&p.z>8595&&p.z<8912||p.x< -8419&&p.x> -8449&&(p.z< -1482&&p.z> -1498||p.z< -1295&&p.z> -1313)||p.x< -2255&&p.x> -2350&&p.z>14195&&p.z<14310||p.x< -8285&&p.x> -8337&&p.z>8460&&p.z<8533||p.x< -7056&&p.x> -7153&&p.z>9321&&p.z<9418||p.x>3250&&p.x<3285&&p.z>23985&&p.z<24010||p.x>1588&&p.x<1762&&p.z>12030&&p.z<12148){
   const y=pisoMuelle?.(p.x,p.z)
   if(y!=null)return y
  }
  if(interiorAutonorte(p.x,p.z))return max(cotaSeparador(p.x,p.z)??.188,.187+realceTM(p.x,p.z))
  if(invasionTM(p.x,p.z))return .188
  return max(.188,p.height-1.64-.029*(p.velocidad>0?sin(p.bob):0))
 }
 function reaccion(...args){return props?.reaccion(...args)||0}
 const preparar=(x,z)=>Promise.all([...zonas.map(traer=>traer(x,z)),subida.preparar(x,z),terminal.preparar(x,z),paso.preparar(x,z),puentes.preparar(x,z),tuneles.preparar(x,z),buses.preparar(x,z),quebrada.preparar?.(x,z)])
 // Los buses que vienen para el vagón o la plataforma donde está el jugador. Se consulta una vez por segundo.
 let espera=null
 function proximos(){
  const e=!p.seat&&!viaje.bus&&pasarela>.3?estacionEn(p.x,p.z):null,q=e&&piezaEn(e,p.x,p.z)
  if(!q||q.tipo!==0&&q.tipo!==5)return espera=null
  const ahora=performance.now()
  if(espera?.pieza!==q||ahora>espera.hasta)espera={pieza:q,hasta:ahora+1000,proximos:buses.proximos(e.id,q.i).slice(0,5)}
  return espera.proximos.length?espera:null
 }
 // La silla del jugador queda reservada entre los puestos del bus: ningún pasajero la toma ni se le sienta encima.
 const JUGADOR={jugador:true}
 let reserva=null
 const puestoSilla=i=>{
  const s=sillasBus[i],b=s&&viajeros?.buses.get(viaje.bus)
  return b?.puestos.find(l=>l.sentado&&l.cuerpo===s.cuerpo&&l.x===s.x&&l.z===s.z)??null
 }
 const sillaOcupada=i=>!!puestoSilla(i)?.quien
 function liberarSilla(){if(reserva?.quien===JUGADOR)reserva.quien=null;reserva=null}
 // E dentro del bus: sentarse en la silla libre más cercana o levantarse. Devuelve
 // 'sienta', 'levanta', 'sinPaso' si no hay dónde pararse, o null si no hay silla a la mano.
 function usarSilla(){
  if(!viaje.bus)return null
  if(viaje.sentado){
   // La reserva se suelta cuando termina de levantarse (actualizar).
   return viaje.levantar()?'levanta':'sinPaso'
  }
  const i=viaje.sentar(sillaOcupada)
  if(i<0)return null
  reserva=puestoSilla(i)
  if(reserva)reserva.quien=JUGADOR
  return 'sienta'
 }
 // Lo que oye sonidosTM.js.
 const troncal={tarjetas:viajeros?.tarjetas??nadie,get bus(){return viaje.bus},get detenidos(){return buses.detenidos},
  get estacion(){return !p.seat&&pasarela>.3?estacionEn(p.x,p.z):null},
  get personas(){
   if(viaje.bus)return abordo?.cuantos(viaje.bus)??0
   const e=this.estacion;return e&&viajeros?.activas.find(s=>s.e===e)?.gente.length||0
  }}
 instalar()
 return {get zonaT(){return usaquen?.sonido.rumor?usaquen.sonido:zonaT?.sonido},perfilSalto,recibirSalto,sinAnden:interiorAutonorte,anticipar:[...(buses.materiales??[]),peaton.material,tuneles.material,mats.estanque,...(quebrada.anticipar??[])],buses:buses.vehiculos,atlasTM:buses.atlas,actualizar,preparar,instalar,bajar,libre,actualizarPiso,apoyo,reaccion,nivelCamara,bloqueaCamara:camara,
  bloqueaAccion(x,z,r,except){if(casa&&!p.seat)return casa.choca(x,z,r)?1:0;return !p.seat&&pasoTerminal!==null?terminal.choca(x,z,r,pasoTerminal+altura(x,z)):!p.seat&&cotaCerro!==null?+chocaCerro(x,z,r,cotaCerro):(!p.seat?libreCampus(x,z,r,true):null)??
   (bloqueaVirrey(x,z,r)||(!pasarela&&!permitePeaton(x,z,offset()))||bloqueo(x,z,r,except,true,offset(),true))},
  permiteAuto(x,z,a,c){
   // En bicicleta: se avanza sobre el ciclopuente, y al pie de la rampa se vuelve a la calle.
   if(enBici(c,x,z)){if(pisoBici(c,x,z,c.nivel))return true;if((c.nivel||0)>.025)return c.nivel<.53&&permite(x,z,a,0)}
   return (!cercaCerro(x,z)||pisoCerroCerca(x,z,altura(x,z)+SUELA)===null)&&(!zonaT1(x,z)||!terminal.contiene(x,z))&&escalera(x,z)===null&&permite(x,z,a,c.nivel||0)&&!bloqueaVirrey(x,z,1.06,true)&&carroceria(x,z,a,c)},
  // [x,z,giro,subida] que puso el vehículo, no los pasos del jugador.
  arrastrar(v){
   viaje.arrastrar(v);v[0]+=llevadoCerro[0];v[1]+=llevadoCerro[2];v[3]=llevadoCerro[1];llevadoCerro.fill(0)
   return v
  },
  // Alto libre para la cámara sobre los pies: el salón del bus o la cubierta de la estación.
  alojar(r){casa=r;if(r){viaje.soltar();pasarela=nivel=pasoVirrey=0;pasoTerminal=cotaCerro=pasoMuseo=pasoCampus=null}},get alojado(){return casa},
  get techoCamara(){return p.seat?Infinity:casa?casa.techo:cotaCerro!==null?pisosCerro.reduce((a,c)=>min(a,c.techo?.()??Infinity),Infinity):viaje.bus?viaje.altoSalon:pasarela>.3&&estacionEn(p.x,p.z)&&pasarela<2?2.75:Infinity},
  get enBus(){return viaje.bus},get sentado(){return viaje.sentado},despertar:()=>viaje.despertar(),get sillaLibre(){return viaje.sillaCerca(sillaOcupada)},usarSilla,get itinerario(){return viaje.itinerario()},get proximos(){return proximos()},troncal,get enCabina(){return viaje.enCabina()},get letreroBus(){return viaje.letrero()},
  get estacion(){return !p.seat&&pasarela>.3?estacionEn(p.x,p.z):null},
  // Encima de un piso de Monserrate, y lo que dice la barra: la cabina, la estación o el metro del sendero.
  get enCerro(){return !p.seat&&cotaCerro!==null},get letreroCerro(){if(p.seat||cotaCerro===null)return null;for(const c of pisosCerro){const t=c.letrero?.(p);if(t)return t}return null},
  get terminal(){return terminal},get enTerminal(){return !p.seat&&pasoTerminal!==null},
  get enMuseo(){return !p.seat&&pasoMuseo!==null},
  get offset(){return offset()},get apoyoAuto(){return p.seat?.apoyo||0}}
}
