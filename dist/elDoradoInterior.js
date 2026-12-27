// Interior caminable de la Terminal 1: Llegadas, Salidas y terraza del nivel 3.
// Vive en el mismo mundo que la calle. Se arma por turnos cortos al acercarse y
// reemplaza el vidrio opaco de la fachada pública por uno transparente.
import {aLocal,aMundo,GIRO,OX,OZ,F1,F2,enRecinto,pisoT1,chocaT1,cercaTerminal,enRampa,comidaCerca,ascensores,SEMI,enCabina} from './elDoradoPlano.js'
import {materialesInterior,Obra,ALCANCE_FINO} from './elDoradoLuz.js'
import {crearRotulos} from './elDoradoRotulos.js'
import {bandasEquipaje} from './elDoradoPiezas.js'
import {arquitectura} from './elDoradoArquitectura.js'
import {counters} from './elDoradoCounters.js'
import {tiendas} from './elDoradoLocales.js'
import {movimiento,VEL_BANDA} from './elDoradoMovil.js'
import {genteDorado} from './elDoradoGente.js'
import {acceso} from './elDoradoAcceso.js'
import {sonoroT1} from './elDoradoSonoro.js'
const {abs,sin,hypot,max,min}=Math
function* construir(T,g,lista,R){
 const o=new Obra(T)
 yield* arquitectura(T,o,R);yield* counters(T,o,R);yield* tiendas(T,o,R)
 yield* o.entregar(g,lista)
 g.userData.triangulos=o.caras
}

export function interiorDorado(T,scene,altura,mats){
 // 0 sin armar, 1 armando, 1.5 revelando por partes, 2 listo, 3 con error.
 let revisa=0,fina=null,estado=0,ocultas=[],compilado=false,obra=null,g=null,lista=null,mover=null,gente=null,llegan=null
 const ACERCARSE=245,ALEJARSE=420
 const distancia=(u,v)=>{const a=hypot(max(-81-u,0,u-216),max(-69-v,0,v+33)),b=hypot(max(-81-u,0,u),max(-45-v,0,v-88));return min(a,b)}
 function* preparar(){
  lista=materialesInterior(T,mats);yield
  const R=crearRotulos(T);R.bandas=bandasEquipaje
  g=new T.Group();g.name='El Dorado interior';g.position.set(OX,0,OZ);g.rotation.y=-GIRO;g.visible=false;g.updateMatrixWorld(true)
  yield* construir(T,g,lista,R)
  const mapa=R.textura();if(mapa){lista.rotulo.map=mapa;lista.rotulo.needsUpdate=true}
  yield
  mover=movimiento(T,g,lista);yield
  gente=genteDorado(T,g,lista,mats);llegan=acceso(T,g,lista,mats)
  g.updateMatrixWorld(true)
 }
 const sonoro=sonoroT1()
 const api={
  // Qué suena alrededor del jugador, para sonidos.js.
  sonoro,
  get listo(){return estado===2},get grupo(){return g},get gente(){return gente},
  // Cota absoluta del piso bajo (x,z) partiendo de la cota y, o null afuera.
  piso(x,z,y){const [u,v]=aLocal(x,z);return cercaTerminal(u,v,2)?pisoT1(u,v,y):null},
  choca(x,z,r,y){const [u,v]=aLocal(x,z);return chocaT1(u,v,r,y)||(gente?.choca(u,v,r,y)??0)},
  contiene(x,z){const [u,v]=aLocal(x,z);return cercaTerminal(u,v)&&enRecinto(u,v)&&(!!enCabina(u,v)||pisoT1(u,v,F1)!==null||pisoT1(u,v,F2)!==null)},
  // Ascensor al alcance: qué ofrece la tecla de acción, o null.
  ascensor(x,z,y){
   if(estado!==2)return null
   const [u,v]=aLocal(x,z),dentro=enCabina(u,v),nombres=['Llegadas','Salidas','Nivel 3']
   if(dentro){
    if(dentro.y!==dentro.meta||abs(dentro.y-y)>.8)return null
    const i=dentro.paradas.indexOf(dentro.y),n=dentro.paradas.length;let s=dentro.sentido;if(i+s<0||i+s>=n)s=-s
    const [px,pz]=aMundo(dentro.u,dentro.v)
    return {x:px,z:pz,texto:(s>0?'Subir a ':'Bajar a ')+nombres[i+s],usar(){dentro.sentido=s;dentro.meta=dentro.paradas[i+s]}}
   }
   for(const a of ascensores){
    const d=(u-a.u)*a.n[0]+(v-a.v)*a.n[1]-SEMI,l=abs((u-a.u)*a.n[1]-(v-a.v)*a.n[0]),i=a.paradas.findIndex(h=>abs(h-y)<.4)
    if(d>0&&d<2.6&&l<1.7&&i>=0&&a.meta!==a.paradas[i]&&a.y===a.meta){const [px,pz]=aMundo(a.u+a.n[0]*SEMI,a.v+a.n[1]*SEMI);return {x:px,z:pz,texto:'Llamar ascensor',usar(){a.meta=a.paradas[i]}}}
   }
   return null
  },
  get viajando(){return ascensores.some(a=>a.y!==a.meta)},
  // Verdadero una vez, al llegar una cabina.
  campana(){const a=ascensores.find(a=>a.llego);if(a)a.llego=false;return !!a},
  alarma(x,z,y,radio=42){
   if(estado!==2||!g.visible)return false
   const [u,v]=aLocal(x,z)
   return cercaTerminal(u,v,radio)&&gente.alarma(u,v,y,radio)
  },
  // Contacto de un disparo o golpe con la gente: {t,golpe} como tocarPeaton.
  tocar(x,y,z,tx,ty,tz,r=0){
   if(estado!==2||!gente||!g.visible)return null
   const [u,v]=aLocal(x,z),[U,V]=aLocal(tx,tz);return cercaTerminal(u,v,60)?gente.tocar(u,y,v,U,ty,V,r):null
  },
  comida(x,z,y){return estado===2?comidaCerca(...aLocal(x,z),y):null},
  // Arrastre de la escalera eléctrica en metros por segundo, en ejes del mundo.
  arrastre(x,z,y){
   const [u,v]=aLocal(x,z),e=enRampa(u,v,y);if(!e||!e.r.sube||e.s<-.85||e.s>e.r.l+.85)return null
   const s=VEL_BANDA*e.r.sube,[a,b]=aMundo(u+e.r.u*s,v+e.r.v*s);return [a-x,b-z]
  },
  // Construcción inmediata, para pruebas y viajes.
  // Al viajar o al abrir la partida aquí, la pantalla de carga espera a que el
  // interior esté dibujado y con gente. Antes aparecía vacío unos segundos.
  async preparar(x,z){
   if(distancia(...aLocal(x,z))>=ACERCARSE||estado>=2)return
   const pausa=()=>new Promise(r=>setTimeout(r,0)),limite=performance.now()+9000
   if(estado===0){obra=preparar();estado=1}
   while(estado===1&&performance.now()<limite){
    const fin=performance.now()+14
    try{while(estado===1&&performance.now()<fin)if(obra.next().done)terminar()}
    catch(e){console.error('No se pudo armar el interior de El Dorado.',e);estado=3;return}
    await pausa()
   }
   while(estado===1.5&&performance.now()<limite){revelar(16);await pausa()}
   await Promise.race([gente?.primeros,new Promise(r=>setTimeout(r,Math.max(0,Math.min(4000,limite-performance.now()))))])
  },
  completar(){if(estado===0){obra=preparar();estado=1}if(estado===1){for(const _ of obra);terminar()}if(estado===1.5)revelar(1e4)},
  *construir(){
   if(estado===0){obra=preparar();estado=1}
   if(estado===1){yield* obra;terminar()}
   if(estado===1.5)revelar(1e4)
  },
  actualizar(p,dt,camara){
   if(estado===0&&(p.x< -10250||p.x> -9300||p.z<2000||p.z>2900))return
   const [u,v]=aLocal(p.x,p.z),d=distancia(u,v)
   if(estado===1&&d>ALEJARSE)return
   if(estado===0&&d<ACERCARSE){obra=preparar();estado=1}
   if(estado===1){
    const fin=performance.now()+(d<12?5:2.5)
    try{while(performance.now()<fin)if(obra.next().done){terminar();break}}
    catch(e){console.error('No se pudo armar el interior de El Dorado.',e);estado=3}
   }
   if(estado===1.5){revelar(d<12?10:4);if(estado===1.5&&lista)lista.actualizar(scene,camara)}
   if(estado!==2)return
   const ver=d<ALEJARSE
   g.visible=ver
   // El material exterior puede llegar después del interior en un viaje.
   if(mats.cristalFachada)mats.cristalFachada.visible=!ver
   if(!ver)return
   lista.actualizar(scene,camara)
   const y=altura(p.x,p.z)+(p.nivelInterior??0)
   // El detalle menor sólo se dibuja cerca; se revisa cuatro veces por segundo.
   if((revisa-=dt)<=0){
    revisa=.25;fina??=g.children.filter(o=>o.userData.fino)
    for(const o of fina){const c=o.geometry.boundingBox;o.visible=hypot(max(c.min.x-u,0,u-c.max.x),max(c.min.z-v,0,v-c.max.z))<ALCANCE_FINO&&abs((c.min.y+c.max.y)/2-y)<7}
   }
   mover(min(dt,.1),u,v,y);llegan?.(min(dt,.1),u,v,y,camara);gente.actualizar(min(dt,.1),u,v,y,camara);sonoro.actualizar(min(dt,.1),u,v,y,gente)
  }
 }
 // Compilar antes de mostrar y subir pocas mallas por cuadro evita el tirón.
 function terminar(){
  obra=null;estado=1.5;scene.add(g);ocultas=[...g.children]
  const r=mats.renderizador
  if(r?.compileAsync&&mats.camara){
   g.visible=true;const promesa=r.compileAsync(g,mats.camara,scene);for(const o of ocultas)o.visible=false
   // Dejar que el navegador resuelva la promesa antes de revelar.
   // Un bucle síncrono de espera bloquearía el primer viaje.
   promesa.catch(e=>console.warn('Compilación anticipada de T1',e)).then(()=>{compilado=true})
  }else{for(const o of ocultas)o.visible=false;compilado=true}
  g.visible=true
 }
 function revelar(n){
  if(!compilado)return
  for(;n>0&&ocultas.length;n--)ocultas.pop().visible=true
  if(!ocultas.length){estado=2;if(mats.cristalFachada)mats.cristalFachada.visible=false}
 }
 return api
}
export {construir}
