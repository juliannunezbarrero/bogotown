import {numeroCarriles} from './demarcacion.js'
// Reutiliza los coches del núcleo en las calles de los sectores cercanos.
import {traffic,cars,moveTraffic,mostrarAutos,rotularBus} from './cars.js'
import {cargarRutas,candidatoBus,rutaEn} from './rutasBus.js'
import {ubicarAuto,cabeAuto} from './espacio.js'
import {enCarrilTM} from './carrilTM.js'
import {permiteParqueoEnDosSentidos} from './parqueados.js'
import {offset94} from './hundido.js'
import {viasTransito94} from './sentidos94.js'
import {pasoDeRuta} from './desniveles.js'
import {offsetPuente} from './viaductos.js'
import {cierre} from './calzadaCerrada.js'
import {ambulancias,darTurnos,acabarTurno,reiniciarTurnos} from './ambulancias.js'

// Los turnos de las esquinas y la media vuelta de las ciegas no hacen falta para abrir.
let media=null
import('./conduccion.js').then(m=>{media=m}).catch(e=>console.warn('Sin turnos en las esquinas.',e))

const {sin,cos,abs,min,max,atan2,hypot,ceil,floor}=Math
const circulando=new Map(),indice=new Map(),desplazados=[]
const vehiculos=[traffic,cars]
const alcance0=235,entrada0=165,paso=32,clave=(x,z)=>x*2048+z
const pasoAutos=24,margenAutos=1e-8,autosPorCelda=new Map(),posicionAuto=new Map(),celdasLibres=[]
const autosCercanos=[]
let registroAutos=0
const distanciaReciclaje2=260**2,distanciaDibujo2=530**2
// A velocidad de autopista un carro que entra a 165 m aparece encima. Con
// `adelanto` la entrada se corre hasta donde ocupa tres o cuatro píxeles.
let alcance=alcance0,entrada=entrada0,adelanto=0
let anterior=[],candidatos=[],exterior=false,espera=0,serie=0,sembrando=false
let desdeCentro=false,viaX,viaZ,enMarcha=0,objetivoFrente=16
let fx=0,fz=-1
let nodos=new Map(),revisionVial=0
const claveNodo=(x,z)=>Math.round(x*10)*100000+Math.round(z*10)
export function zonaExterior(x,z){
 return x*x+(z+115)**2>370**2||x< -175&&x> -558&&z< -285&&z> -482
}
function restablecer(q){
 q.enFila=q.recogiendo=q.enParada=false;q.salidaTaxi=q.salidaBus=q.proximaParada=0
 q.ambarX=undefined;q.hastaRojo=Infinity
 q.tomado=q.caido=false;q.salud=q.saludConductor=100;q.nx=null
 q.subterraneo=undefined;q.nivelRuta=0
}
function ocultar(q){
 // El motor de colisiones consulta x,z incluso si la malla no se dibuja.
 q.obj.visible=false
 q.x=q.z=1e5
 circulando.delete(q)
 if(q.ambulancia)acabarTurno(q)
}
export function limpiarTransito(ocupado=null){
 for(const q of traffic)if(q!==ocupado&&(q.exterior||q.desplazado===true)){
  ocultar(q)
  if(q.desplazado===true)liberar(q)
  devolver(q)
 }
 if(ocupado)circulando.delete(ocupado)
 for(const q of circulando.keys())if(q.pool)circulando.delete(q)
 exterior=desdeCentro=false;viaX=viaZ=undefined;enMarcha=0
 anterior=[];indice.clear();nodos.clear();candidatos=[];espera=serie=0;sembrando=true
 autosPorCelda.clear();posicionAuto.clear();celdasLibres.length=0
 reiniciarTurnos()
}
function devolver(q){
 restablecer(q)
 q.exterior=false
 q.obj.visible=!q.reincorporar
 q.obj.rotation.x=q.obj.rotation.z=0
 circulando.delete(q)
 if(q.bus?.propia)rotularBus(q,q.bus.propia)
 // El dual no tiene circuito en el núcleo: queda guardado hasta volver a salir.
 if(q.soloExterior){q.inactivo=true;q.obj.visible=false;q.x=q.z=1e5}
}
// Corredor de cada bus: el dual solo por la Séptima; los zonales por avenidas
// anchas, salvo la Séptima. Ambos siguen siempre la misma vía y sin desniveles; al acabarse el
// corredor la ruta termina y el bus se recicla, nunca se desvía.
const septima=/^(Avenida )?Carrera 7$/
function enCorredor(bus,t,s){
 if(t.ancho<3.4||t.nivelRuta||t.subterraneo!==undefined)return false
 if(bus.servicio==='dual')return septima.test(t.nombre)
 if(bus.servicio==='intermunicipal')return t.tipo>=1&&!septima.test(t.nombre)&&(s?t.nombre===s.nombre:/^(Avenida|Autopista) /.test(t.nombre))
 // La Séptima queda para el dual, así se distingue en la calle.
 return t.tipo>=1&&!septima.test(t.nombre)&&(s?t.nombre===s.nombre:/^Avenida /.test(t.nombre))
}
// Lo que el bus sobresale adelante más que un carro de 2,24 m de semilargo.
const sobra=q=>q.bus&&q.contorno?max(0,q.contorno.largo-q.contorno.centro-2.24):0
function liberar(q){
 restablecer(q)
 q.desplazado=false
 q.vxGolpe=q.vzGolpe=0
 q.marcha=0
 q.reincorporar=true
}

// Esquinas en T: la calle que llega acaba en medio de un tramo de la otra, que no trae ese punto. Sin unirlas, quien
// llega no tiene por dónde seguir. Sólo a ras: un puente o un túnel no se une con la calle que cruza.
const aRas=via=>!via[6]&&via[5]==null
function puntasDe(vias){
 const puntas=new Map()
 for(const via of vias)if(aRas(via))for(const p of [via[3][0],via[3].at(-1)]){
  const k=clave(floor(p[0]/paso),floor(p[1]/paso))
  if(!puntas.has(k))puntas.set(k,new Map())
  puntas.get(k).set(claveNodo(p[0],p[1]),p)
 }
 return puntas
}
function unirEsquinas(r,puntas){
 const s=[r[0]]
 for(let i=1;i<r.length;i++){
  const [x,z]=r[i-1],[X,Z]=r[i],dx=X-x,dz=Z-z,l=hypot(dx,dz),medio=[]
  for(let a=floor((min(x,X)-.4)/paso);a<=floor((max(x,X)+.4)/paso);a++)for(let b=floor((min(z,Z)-.4)/paso);b<=floor((max(z,Z)+.4)/paso);b++)
   for(const q of puntas.get(clave(a,b))?.values()??[]){
    const d=((q[0]-x)*dx+(q[1]-z)*dz)/l
    if(d>1&&d<l-1&&abs((q[0]-x)*dz-(q[1]-z)*dx)<.4*l)medio.push([d,q])
   }
  for(const [,q] of medio.sort((a,b)=>a[0]-b[0]))s.push(q)
  s.push(r[i])
 }
 return s
}
function construir(datos){
 nodos=new Map();revisionVial++
 function nodo([x,z]){
  const k=claveNodo(x,z)
  if(!nodos.has(k))nodos.set(k,{x,z,salidas:[],entradas:[]})
  return nodos.get(k)
 }
 indice.clear()
 const vias=[...viasTransito94(datos)],puntas=puntasDe(vias)
 for(const via of vias){
  // Por posición: en iPhone con Safari 18 y 26, repartir la lista entre corchetes falla a veces («undefined is not a function»).
  // El dato de túnel llega como null en las calles que también traen nivel (la 53 sobre la 30): ahí no hay túnel.
  const cm=via[0],tipo=via[1],nombre=via[2],r=aRas(via)?unirEsquinas(via[3],puntas):via[3],unico=via[4],subterraneo=via[5]??undefined,nivelRuta=via[6]??0
  // Mismo ancho que la pintura. En doble sentido, positivo siempre
  // significa a la derecha del conductor. Si hay una franja impar
  // compartida, ninguno de los dos sentidos ocupa el centro.
  const ancho=cm/100,n=numeroCarriles(ancho,tipo)
  // Los puentes de un sentido llevan pintados los mismos carriles que la calle (levantar, viaductos.js).
  const pintada=n>1&&subterraneo===undefined&&(!nivelRuta||nivelRuta>0&&!!unico)
  const pasoCarril=pintada?2*ancho/n:3.31
  const carril=pintada?
   (unico?(n%2?0:-pasoCarril/2):(n%2?pasoCarril:pasoCarril/2)):
   unico?cm>=500?-1.655:cm>455?-.92:0:min(2.18,ancho-1.17)
  const calzadaConParqueo=!unico&&!nivelRuta&&subterraneo===undefined&&permiteParqueoEnDosSentidos(cm,tipo,nombre)
  for(let i=1;i<r.length;i++){
   const a=nodo(r[i-1]),b=nodo(r[i]),l=hypot(b.x-a.x,b.z-a.z)
   if(l<.05)continue
   // Una calle transversal puede cruzar la troncal. Solo se excluyen
   // los tramos que permanecen dentro del carril reservado.
   const dx=b.x-a.x,dz=b.z-a.z
   if(!nivelRuta&&enCarrilTM(a.x+.18*dx,a.z+.18*dz)&&enCarrilTM(a.x+.82*dx,a.z+.82*dz))continue
   // Ciclovía: ni la calzada cerrada ni las bocacalles que mueren en ella.
   if(cierre.dentro&&!nivelRuta&&(cierre.dentro(a.x,a.z)||cierre.dentro(b.x,b.z)||cierre.dentro(a.x+dx/2,a.z+dz/2))){a.corte=b.corte=true;continue}
   for(const sentido of unico?[1]:[1,-1]){
    const u=dx*sentido/l,v=dz*sentido/l
    // En estas calzadas locales, los dos carriles quedan al lado libre del bordillo.
    const lateral=calzadaConParqueo?1.24-sentido*1.02:carril
    const tramo={a:sentido===1?a:b,b:sentido===1?b:a,u,v,l,carril:lateral,tipo,nombre,sentido,subterraneo,nivelRuta,
     ancho,pasoCarril,segunda:!!unico&&subterraneo===undefined&&(pintada||!nivelRuta&&ancho>=5),unico:!!unico}
    tramo.a.salidas.push(tramo)
    tramo.b.entradas.push(tramo)
    const espacios=max(1,ceil(l/14))
    for(let j=0;j<espacios;j++){
     const d=(j+.5)*l/espacios,x=tramo.a.x+d*u,z=tramo.a.z+d*v
     const k=clave(floor(x/paso),floor(z/paso))
     if(!indice.has(k))indice.set(k,[])
     indice.get(k).push({s:tramo,d,x,z})
    }
   }
  }
 }
 if(cierre.dentro)podar()
 marcarCiegas()
 anterior=datos.slice();anteriorCierre=cierre.revision
}
// Al cerrar una calzada quedan calles de un sentido que ya no llevan a ninguna parte: nadie entra a ellas.
let anteriorCierre=0,estreno=0
function podar(){
 const cola=[...nodos.values()].filter(n=>n.corte)
 while(cola.length){
  const n=cola.pop()
  for(let i=n.entradas.length-1;i>=0;i--){
   const s=n.entradas[i]
   if(salidasDe(s,n.salidas).length)continue
   n.entradas.splice(i,1)
   const k=s.a.salidas.indexOf(s);if(k>=0)s.a.salidas.splice(k,1)
   s.muerto=true;cola.push(s.a)
  }
 }
 for(const l of indice.values())for(let i=l.length-1;i>=0;i--)if(l[i].s.muerto)l.splice(i,1)
}
// Calles que terminan sin salida: quien entra se queda al fondo y la fila le crece detrás. Se marcan para no
// tomarlas habiendo otra. Sólo calles locales, y no las del borde de lo cargado: ésas pueden seguir.
function marcarCiegas(){
 const cola=[],M=30
 let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
 for(const n of nodos.values()){x0=min(x0,n.x);x1=max(x1,n.x);z0=min(z0,n.z);z1=max(z1,n.z)}
 const adentro=n=>n.x>x0+M&&n.x<x1-M&&n.z>z0+M&&n.z<z1-M
 for(const n of nodos.values())if(n.entradas.length&&adentro(n))cola.push(n)
 while(cola.length){
  const n=cola.pop()
  for(const s of n.entradas){
   if(s.ciega||s.tipo>1||salidasDe(s,n.salidas).some(t=>!t.ciega))continue
   s.ciega=true
   if(adentro(s.a))cola.push(s.a)
  }
 }
}
function giroLegal(s,t){
 return (t.b.x!==s.a.x||t.b.z!==s.a.z)&&s.u*t.u+s.v*t.v>=-.22
}
// Una esquina de ángulo cerrado (la 9 con 192) se dobla si no hay otra salida. Volver por la misma calle es media vuelta.
function salidasDe(s,l){
 const legales=l.filter(t=>giroLegal(s,t))
 return legales.length?legales:l.filter(t=>(t.b.x!==s.a.x||t.b.z!==s.a.z)&&s.u*t.u+s.v*t.v>-.9&&!s.nivelRuta&&!t.nivelRuta)
}
function siguiente(s,r,salidas=s.b.salidas){
 let mejor=null,puntos=-Infinity
 for(const t of salidasDe(s,salidas)){
  if(r?.corredor&&!enCorredor(r.corredor,t,s))continue
  const dot=s.u*t.u+s.v*t.v
  let score=3*dot+(t.nombre===s.nombre?1.25:0)+.12*t.sentido+.08*t.tipo
  if(r&&salidas.length>1&&(s.subterraneo!==undefined||t.subterraneo!==undefined)){
   const semilla=Math.imul(claveNodo(t.b.x,t.b.z)^r.semilla,0x45d9f3b)
   score+=((semilla^semilla>>>16)&255)*.019
   if(r.usados.has(t))score-=10
  }
  if(t.ciega)score-=20
  if(score>puntos){mejor=t;puntos=score}
 }
 // En una glorieta el rumbo siempre favorece seguir por el anillo, que OSM
 // deja sin nombre. Repartir en cada boca, con otra suerte en cada vuelta.
 if(r&&!r.corredor&&s.unico&&s.tipo>=1&&s.nombre==='Vía local'&&salidas.length>1){
  const suerte=Math.imul(r.semilla^claveNodo(s.b.x,s.b.z)^Math.round(r.l),0x45d9f3b)
  const sale=(suerte^suerte>>>16)&1
  const t=salidas.find(t=>(t.nombre!=='Vía local')==sale&&t.unico&&!t.ciega&&giroLegal(s,t))
  if(t)return t
 }
 // Si dos carriles se bifurcan en dos salidas de uno, parte de la
 // fila izquierda puede girar por su lado. Decidirlo al trazar la
 // ruta, antes del cruce. Las rutas de bus conservan su corredor.
 if(r&&!r.corredor&&s.segunda&&s.pasoCarril===s.ancho&&mejor?.unico&&mejor.ancho<3&&
    salidas.length>1&&s.u*mejor.u+s.v*mejor.v>.88&&
    (Math.imul(r.semilla^claveNodo(s.b.x,s.b.z),0x45d9f3b)>>>30)===0){
  for(const t of salidas){
   if(t!==mejor&&!t.nivelRuta&&t.subterraneo===undefined&&giroLegal(s,t)&&
      s.v*t.u-s.u*t.v>.65&&t.b.salidas.some(v=>giroLegal(t,v)))return t
  }
 }
 return mejor
}
function extender(r,distancia=440){
 let intentos=100
 while(r.siguiente&&r.l-r.d<distancia&&intentos-->0){
  const s=r.siguiente
  const prolongar=r.finCarril===r.l&&r.l-r.d>=2*radioEnlace&&admiteSegunda(s,r.pasos.at(-1).s)
  r.pasos.push({s,inicio:r.l});r.l+=s.l
  if(prolongar)r.finCarril=r.l
  if(s.subterraneo!==undefined)r.usados.add(s)
  r.siguiente=siguiente(s,r)
 }
}
function ruta(s,d,semilla,corredor,alcance){
 const r={pasos:[],l:0,d,i:0,parado:0,reintentar:0,siguiente:s,semilla,usados:new Set(),corredor}
 extender(r,alcance)
 return r
}
// Las consultas son síncronas. Se copia la pose antes de reutilizar el arreglo.
const centro=[0,0,0,0],antes=[0,0,0],despues=[0,0,0],pose=[0,0,0,0,false,0]
function indiceTramo(r,d){
 let i=r.i
 while(i>0&&d<r.pasos[i].inicio)i--
 while(i+1<r.pasos.length&&d>=r.pasos[i+1].inicio)i++
 return i
}
// Conservar el enlace completo incluso en curvas con muchos nodos próximos.
function recortar(r,d){
 let borrar=r.i-5
 while(borrar>0&&r.pasos[borrar].inicio>d-radioEnlace-10)borrar--
 if(borrar>0){r.pasos.splice(0,borrar);r.i-=borrar}
}
function tramoEn(r,d){return r.pasos[indiceTramo(r,d)]}
function punto(r,d,out){
 const i=indiceTramo(r,d),{s,inicio}=r.pasos[i]
 out[0]=s.a.x+(d-inicio)*s.u
 out[1]=s.a.z+(d-inicio)*s.v
 return i
}
// Suavizar cada cambio de sección sobre 32 m de ruta, sin reiniciar
// la curva en cada segmento corto del mapa. El desplazamiento y su
// derivada comparten la misma curva. No se crean objetos por cuadro.
const radioEnlace=16
function trayectoria(r,d,i){
 const pasos=r.pasos,s=pasos[i].s
 let base=s.carril,paso=s.pasoCarril,pendiente=0,giroPaso=0
 const segunda=d<r.finCarril
 let j=i
 while(j>0&&d-pasos[j].inicio<radioEnlace)j--
 for(j++;j<pasos.length&&pasos[j].inicio<d+radioEnlace;j++){
  const a=pasos[j-1].s,b=pasos[j].s
  const delta=b.carril-a.carril,extra=segunda?b.pasoCarril-a.pasoCarril:0
  if(!delta&&!extra)continue
  const t=.5+(d-pasos[j].inicio)/(2*radioEnlace)
  const mezcla=t*t*(3-2*t)-(j<=i?1:0),derivada=3*t*(1-t)/radioEnlace
  base+=delta*mezcla;pendiente+=delta*derivada
  paso+=extra*mezcla;giroPaso+=extra*derivada
 }
 if(segunda){
  const t=min(1,(r.finCarril-d)/(2*radioEnlace)),peso=t*t*(3-2*t)
  base+=paso*peso;pendiente+=giroPaso*peso-paso*3*t*(1-t)/radioEnlace
 }
 centro[2]=base;centro[3]=pendiente
}
// En avenidas anchas de un sentido se puede mantener una segunda fila.
// Sólo abrirla si hay espacio longitudinal para volver antes del primer
// giro, estrechamiento o cambio de nivel. No duplicar la red de calles.
function admiteSegunda(t,s){
 return t.segunda&&t.u*s.u+t.v*s.v>=.95
}
function segundoCarril(r,s){
 let fin=0
 for(const paso of r.pasos){
  const t=paso.s
  if(!admiteSegunda(t,s))break
  s=t
  fin=paso.inicio+t.l
 }
 if(fin-r.d>=105)r.finCarril=fin
}
function desplazamiento(m,d){
 if(!m||d<=m.inicio||d>=m.fin)return 0
 const t=min(1,(d-m.inicio)/m.cambio,(m.fin-d)/m.cambio)
 return m.lateral*t*t*(3-2*t)
}
function alturaTramo({subterraneo,nivelRuta},x,z,a){
 return subterraneo===true?offset94(x,z,a,-5.8):nivelRuta<0?pasoDeRuta(x,z,a):nivelRuta?offsetPuente(x,z,a,NaN):0
}
function posicion(r,d){
 // Las tangentes a ambos lados del cruce suavizan los giros y el cambio de ancho.
 const i=punto(r,d,centro)
 punto(r,d-4.5,antes);punto(r,d+4.5,despues)
 trayectoria(r,d,i)
 const dx=despues[0]-antes[0],dz=despues[1]-antes[1],a=atan2(dx,-dz)
 const m=r.maniobra
 const ancho=centro[2]+desplazamiento(m,d)+(r.orilla||0)
 pose[0]=(antes[0]+2*centro[0]+despues[0])/4+ancho*cos(a)
 pose[1]=(antes[1]+2*centro[1]+despues[1])/4+ancho*sin(a)
 const pendiente=centro[3]+(m?(desplazamiento(m,d+.3)-desplazamiento(m,d-.3))/.6:0)
 pose[2]=pendiente?a+atan2(pendiente,1):a
 const s=r.pasos[i].s
 pose[3]=alturaTramo(s,pose[0],pose[1],pose[2])
 pose[4]=s.subterraneo
 pose[5]=s.nivelRuta
 return pose
}

function enVista(x,z,p){
 const dx=x-p.x,dz=z-p.z,frente=dx*fx+dz*fz
 // Incluye el morro del coche y el campo lateral de la cámara ancha.
 return frente+8>hypot(dx,dz)*.45
}
// Proyectar el auto sobre una calzada del mismo nivel. Las muestras del
// índice distan como máximo 7 m del punto más cercano de cada tramo.
function viaConductor(p,u,v){
 const nivel=p.seat.nivel??p.nivel??0
 let primero=null,mejor=Infinity,desde=0
 for(let i=floor((p.x-16)/paso);i<=floor((p.x+16)/paso);i++)
 for(let j=floor((p.z-16)/paso);j<=floor((p.z+16)/paso);j++){
  const lista=indice.get(clave(i,j))
  if(!lista)continue
  for(const {s,x,z} of lista){
   const rumbo=u*s.u+v*s.v
   if(rumbo<.75||abs(x-p.x)>16||abs(z-p.z)>16)continue
   const dx=p.x-s.a.x,dz=p.z-s.a.z,d=max(0,min(s.l,dx*s.u+dz*s.v))
   const distancia=hypot(dx-d*s.u,dz-d*s.v),peso=distancia+8*(1-rumbo)
   if(distancia>s.ancho||peso>=mejor||abs(alturaTramo(s,p.x,p.z,p.a)-nivel)>2.4)continue
   primero=s;mejor=peso;desde=d
  }
 }
 if(!primero)return null
 // Continuar por enlaces reales, sin saltar a paralelas ni doblar en la esquina.
 const via=new Map()
 for(let s=primero,d=-desde;s&&d<alcance&&s.u*u+s.v*v>.55;){
  const k=claveNodo(s.a.x,s.a.z)
  if(via.has(k))break
  via.set(k,s);d+=s.l
  s=siguiente(s,null)
 }
 return via
}
function preparar(p,inicial){
 // Al viajar se busca además tráfico entrante lejano. En una parada
 // volver al radio local para repartir los carros entre calles cercanas.
 const u=sin(p.a),v=-cos(p.a)
 let radio=132,via=p.seat&&(inicial||enMarcha)?viaConductor(p,u,v):null
 if(!inicial){
  // Evitar que la avenida absorba todo el tráfico de sus transversales.
  let delante=0,enVia=0
  for(const q of circulando.keys()){
   const x=q.x-p.x,z=q.z-p.z
   if(x*fx+z*fz>0&&abs(x*fz-z*fx)<20)delante+=q.marcha>.5?1:.5
   if(via&&x*u+z*v>0&&x*x+z*z<alcance**2){
    // Tras cargar otro sector los itinerarios conservan sus nodos anteriores.
    const r=circulando.get(q),s=r.pasos[r.i].s,t=via.get(claveNodo(s.a.x,s.a.z))
    if(t&&s.b.x===t.b.x&&s.b.z===t.b.z&&s.nivelRuta===t.nivelRuta&&s.subterraneo===t.subterraneo)enVia++
   }
  }
  // Reservar la otra mitad del objetivo para el sentido contrario.
  if(enVia>=objetivoFrente/2)via=null
  if(via||delante<(enMarcha?objetivoFrente:1))radio=alcance
 }
 candidatos.length=0
 for(let i=floor((p.x-radio)/paso);i<=floor((p.x+radio)/paso);i++)
 for(let j=floor((p.z-radio)/paso);j<=floor((p.z+radio)/paso);j++){
  const lista=indice.get(clave(i,j))
  if(!lista)continue
  for(const {s,d,x:X,z:Z} of lista){
   // A pie se vería la fila crecer al fondo. Al conducir quedan atrás y llenan las transversales.
   if(s.ciega&&!(p.seat&&enMarcha))continue
   const x=X-p.x,z=Z-p.z,d2=x*x+z*z
   if(d2>radio*radio||d2<24*24)continue
   const dist=Math.sqrt(d2)
   const visible=x*fx+z*fz+8>dist*.45
   if(!visible&&dist>132)continue
   if(!inicial&&(dist<37||visible&&dist<entrada))continue
   const frente=(x*fx+z*fz)/dist,rumbo=-(x*s.u+z*s.v)/dist
   const enVia=via&&rumbo<-.55&&frente>.55&&via.get(claveNodo(s.a.x,s.a.z))===s
   const entrante=!inicial&&visible
   if(entrante&&!enVia&&(rumbo<.56||frente<.55||!enMarcha&&rumbo<.86))continue
   // Dar ventaja a la siguiente fila cerca del umbral de entrada. El resto
   // de los cupos sigue disponible para quienes vienen de frente y de lado.
   const peso=enVia?69-abs(dist-(inicial?65:182+adelanto))*.32:
    entrante?frente*28+rumbo*26+4*s.tipo-abs(dist-202-adelanto)*.22-abs(x*fz-z*fx)*.55:
    (inicial?frente*16:0)+rumbo*23+4*s.tipo-abs(dist-(inicial?47:59))*.56-(s.ciega?12:0)
   if(s.unico&&s.ancho>=5&&(enVia||entrante&&rumbo>.9&&frente>.9))
    candidatos.push({s,d,peso:peso-2.3,x:X,z:Z,extra:true})
   candidatos.push({s,d,peso,x:X,z:Z})
  }
 }
 candidatos.sort((a,b)=>a.peso-b.peso)
}
// Al viajar se deja un auto cerca del jugador. Evitamos enviar una fila de
// tráfico hacia él, especialmente si queda en un cruce o en una vía estrecha.
function invadeSalida(prueba,p){
 if(p.seat)return false
 const c=cars.at(-1)
 if(!c||hypot(c.x-p.x,c.z-p.z)>7)return false
 const u=sin(c.a),v=cos(c.a)
 let d=prueba.d
 while(d<prueba.l-4&&d<prueba.d+65){
  const [x,z,a,nivel]=posicion(prueba,d)
  const dx=x-c.x,dz=z-c.z
  const dif=abs(sin(a-c.a))
  if(abs((nivel??0)-(c.nivel||0))<=2.4&&abs(dx*v+dz*u)<2.09+1.5*dif&&abs(dx*u-dz*v)<5.5)return true
  d+=max(1.2,(hypot(dx,dz)-6)*.7)
 }
 return false
}
const velocidades=[6.3,8.4,10.1,11.2]
function colocar(q,p,{s,d,extra}){
 const r={...ruta(s,d,Math.imul(serie+1,0x9e3779b9),q.bus),corredor:q.bus}
 if(r.l-d<(q.bus||q.emergencia?200:56))return false
 if(extra){
  if(q.bus)return false
  segundoCarril(r,s)
  if(!r.finCarril)return false
 }
 const [x,z,a,h,capa,nivelRuta]=posicion(r,d),u=sin(a),v=cos(a)
 for(const t of circulando.keys()){
  if(abs(h-(t.nivel||0))>2.4)continue
  const dx=x-t.x,dz=z-t.z,d2=dx*dx+dz*dz
  const lado=abs(dx*v+dz*u)
  const e=sobra(q)+sobra(t)
  if(d2<(8.5+e)**2&&!(extra&&lado>3&&abs(sin(a-t.a))<.1)||d2<((s.unico?13:15)+2*e)**2&&lado<2.8)return false
 }
 if(!sembrando&&enVista(x,z,p)&&hypot(x-p.x,z-p.z)<entrada)return false
 if(hypot(x-p.x,z-p.z)<19||p.movilidad?.invade(q,x,z,a)||cabeAuto(x,z,a,q,h))return false
 // Deja espacio para avanzar antes de incorporar el coche.
 for(const avance of [7,14]){
  const [X,Z,A,H]=posicion(r,d+avance)
  if(cabeAuto(X,Z,A,q,H??h))return false
 }
 if(invadeSalida(r,p))return false
 r.tipo=s.tipo;r.orden=++serie
 r.vel=velocidades[s.tipo]+(serie*17%9)*.17
 if(q.bus)r.vel=min(r.vel,8)
 r.v=r.vel*.9
 restablecer(q);q.subterraneo=capa;q.nivelRuta=nivelRuta;q.nivel=h;q.inactivo=false
 ubicarAuto(q,x,z,a);q.obj.visible=true;q.reincorporar=false;circulando.set(q,r)
 // Cuando falta el dato de la avenida o el sentido, conservar el letrero original.
 if(q.bus?.propia)rotularBus(q,rutaEn(s.nombre,x,z,s.u,s.v,serie)??q.bus.propia)
 return true
}
function quitarDelIndice(ficha){
 const celda=autosPorCelda.get(ficha.id)
 celda.delete(ficha)
 if(!celda.size){autosPorCelda.delete(ficha.id);celdasLibres.push(celda)}
}
function indexarAuto(q,ficha){
 const id=clave(floor(q.x/pasoAutos),floor(q.z/pasoAutos))
 if(ficha.id===id)return
 if(ficha.id!==null)quitarDelIndice(ficha)
 let celda=autosPorCelda.get(id)
 if(!celda){celda=celdasLibres.pop()??new Set();autosPorCelda.set(id,celda)}
 celda.add(ficha);ficha.id=id
}
function indexarTransito(){
 // El jugador, los estacionados y el circuito del núcleo ya se movieron.
 // Se actualizan después sólo las celdas de quienes circulan por esta red.
 registroAutos++
 for(const lista of vehiculos)for(const q of lista){
  let ficha=posicionAuto.get(q)
  if(!ficha){ficha={q,id:null,estacionado:false,registro:0};posicionAuto.set(q,ficha)}
  ficha.registro=registroAutos;ficha.estacionado=lista===cars
  indexarAuto(q,ficha)
 }
 if(posicionAuto.size!==cars.length+traffic.length)for(const [q,ficha] of posicionAuto){
  if(ficha.registro!==registroAutos){quitarDelIndice(ficha);posicionAuto.delete(q)}
 }
}
// Comparar las trayectorias por delante de dos coches contiguos. Detecta
// tanto dos ramales que confluyen como el final de una segunda fila.
// posicion reutiliza su salida, copiar las coordenadas antes de la otra consulta.
function confluyen(r,b,distancia){
 for(let d=7;d<=28;d+=7){
  if(r.d+d>=r.l||b.d+d-distancia>=b.l)break
  const [x,z,a,h]=posicion(r,r.d+d)
  const [X,Z,A,H]=posicion(b,b.d+d-distancia)
  if((x-X)**2+(z-Z)**2<2.65**2&&abs(h-H)<2.4&&cos(a-A)>.6)return true
 }
 return false
}
const PACIENCIA=5
function limite(q,r,p,dt=0){
 const u=sin(q.a),v=-cos(q.a)
 r.cediendo=false;r.obstaculo=false
 const urgente=!!q.emergencia
 let maximo=min(urgente?min(19,r.vel*1.75):q.huye>p.movilidad?.reloj?r.vel*1.5:r.vel,p.movilidad?.regular(q,r)??Infinity)
 if(q.pinchadas)maximo*=.45
 if(!urgente)maximo=min(maximo,abrirPaso(q,r,u,v),media?.turno(q,r,circulando,posicion,sobra(q),dt)??Infinity)
 const conTurno=r.turno&&r.paso&&r.d>r.paso.desde-12
 function ceder(t,separacion,ancho,variacion=0){
  const dx=t.x-q.x,dz=t.z-q.z
  if(abs(dx)>22||abs(dz)>22||abs((t.seat?.nivel??t.nivel??0)-(q.nivel||0))>2.4)return
  const frente=dx*u+dz*v
  if(frente<0)return
  if(variacion)ancho+=variacion*abs(sin(t.a-q.a))
  if(abs(dx*v-dz*u)>ancho)return
  // A medio giro, el parqueado que se ve al frente puede no estar en el camino.
  if(variacion===1.13&&!r.maniobra){
   const [x,z,a]=posicion(r,min(r.l,r.d+frente))
   if(abs((t.x-x)*cos(a)+(t.z-z)*sin(a))>2.04)return
  }
  if(t!==p&&!q.bus&&frente<17&&abs(t.marcha||0)<.5){
   const s=r.pasos[r.i].s
   if(s.unico&&s.ancho>=3.5){
    // Reservar el espacio para salir aunque el otro carril siga ocupado.
    separacion=max(separacion,10)
    r.obstaculo=frente>8
   }
  }
  maximo=min(maximo,max(0,(frente-separacion)*1.02))
 }
 // En un cruce trancado todos se ceden el paso en círculo. Quien lleva más rato se decide y avanza unos metros
 // sin esperar turno; de no chocar se sigue encargando pasoLibre.
 if(!q.bus&&!q.enFila&&maximo>1&&r.parado>PACIENCIA+(r.orden%7)*.9)r.decidido=r.d+9
 const decidido=r.d<(r.decidido??-1)
 const extra=sobra(q)
 ceder(p,(p.seat?6.4:4.9)+extra,(p.seat?2.5:1.76)+(q.bus?.35:0))
 const alcance=24+margenAutos,ix=floor((q.x+alcance)/pasoAutos),j0=floor((q.z-alcance)/pasoAutos),j1=floor((q.z+alcance)/pasoAutos)
 for(let i=floor((q.x-alcance)/pasoAutos);i<=ix;i++)for(let j=j0;j<=j1;j++){
  const celda=autosPorCelda.get(clave(i,j))
  if(!celda)continue
  for(const {q:t,estacionado} of celda){
   if(estacionado&&t!==p.seat&&t!==q&&!circulando.has(t))ceder(t,5.8+extra,2.04,1.13)
   if(!estacionado&&t.desplazado===true)ceder(t,6.2+extra+sobra(t),2.04,1.3)
   const dx=t.x-q.x,dz=t.z-q.z
   if(q===t||abs(dx)>24||abs(dz)>24||abs((t.nivel||0)-(q.nivel||0))>2.4)continue
   const b=circulando.get(t)
   if(!b)continue
   if(b.vuelta){ceder(t,9.5+extra,5.2);continue}
   const frente=dx*u+dz*v,lateral=dz*u-dx*v,giro=sin(t.a-q.a)
   // Orden común en la bisectriz, incluso si ambos ven al otro delante.
   // El de atrás abre el hueco antes de perder la separación lateral.
   if(!urgente&&!decidido&&!(conTurno&&b.paso&&!b.turno)&&abs(frente)<10&&abs(lateral)<10&&cos(t.a-q.a)>.55&&
      (abs(lateral)>1.65||abs(giro)>.15)){
    const ventaja=(frente+dx*sin(t.a)-dz*cos(t.a))*.5
    if(confluyen(r,b,ventaja)){
     if(ventaja>.2||abs(ventaja)<=.2&&r.orden>b.orden||t.emergencia&&ventaja>-2.5){
      r.cediendo=true
      const espacio=(q.contorno?.largo??2.24)+(t.contorno?.largo??2.24)+2
      maximo=min(maximo,max(0,ventaja-espacio+min(b.v*.6,max(0,abs(lateral)-2.6)*2.5)))
     }
     continue
    }
   }
   // Quien viene de frente por una calle angosta pasa rozando: arrimarse y seguir, no frenar cara a cara.
   // Si de verdad no caben, pasoLibre los detiene igual.
   if(abs(giro)<.57&&cos(t.a-q.a)<0&&abs(lateral)>1.5){
    if(frente>-5&&frente<16&&abs(lateral)<2.4&&!r.maniobra&&!urgente&&!q.bus)r.arrimar=max(r.arrimar||0,holguraOrilla(r))
    continue
   }
   if(abs(giro)<.57){
    if(frente>0&&abs(lateral)<(urgente&&r.maniobra?1.98:2.04+1.3*abs(giro))){
     const hueco=max(5.5,(q.contorno?.largo??2.24)+(t.contorno?.largo??2.24)+1.72+(q.bus||t.bus?(t.contorno?.centro??0)-(q.contorno?.centro??0):0))
     if(t.enFila&&frente<hueco+4)q.enFila=true
     // La ambulancia guarda distancia para poder abrirse a pasar.
     maximo=min(maximo,max(0,(frente-hueco-(urgente&&!r.maniobra?7:0))*1.02))
    }
    continue
   }
   if(decidido||conTurno&&b.paso&&!b.turno)continue
   // El que ya entró al cruce conserva el paso. Al llegar juntos cede la vía menor.
   const otro=-lateral/giro,cruce=frente+otro*cos(t.a-q.a)
   if(otro< -4-(t.bus&&t.contorno?t.contorno.largo+t.contorno.centro-2.24:0)||cruce<3.4||cruce>17+extra||otro>18)continue
   const preferencia=urgente!==!!t.emergencia?urgente:r.tipo>b.tipo||r.tipo===b.tipo&&r.orden<b.orden
   if(otro<4||!preferencia&&otro<b.v*(cruce/r.vel+1.15)+4.3)
    maximo=min(maximo,max(0,(cruce-5.3-extra)*1.07))
  }
 }
 return maximo
}
// Comprueba también los apoyos de los otros coches contra el coche en
// movimiento. Los dos sentidos de la prueba pueden diferir en una curva.
// En una esquina angosta tres carros pueden quedar atravesados sin que ninguno quepa. Tras un buen rato, uno sale
// rozando a los que tiene cruzados. Al jugador, a la gente y a lo parqueado los respeta igual.
const ENGANCHE=14
let rozando=false
function alcanzaAuto(q,x,z,a,nivel,u,v){
 // Los apoyos de cabeAuto consultan un margen de 9 m. Reunir sus
 // candidatos aquí evita recorrer de nuevo las listas completas de coches.
 autosCercanos.length=0
 const alcance=9+margenAutos,ix=floor((x+alcance)/pasoAutos),j0=floor((z-alcance)/pasoAutos),j1=floor((z+alcance)/pasoAutos)
 for(let i=floor((x-alcance)/pasoAutos);i<=ix;i++)for(let j=j0;j<=j1;j++){
  const celda=autosPorCelda.get(clave(i,j))
  if(!celda)continue
  for(const {q:t} of celda){
   const dx=t.x-x,dz=t.z-z
   if(t===q||abs(dx)>9||abs(dz)>9||abs((t.nivel||0)-nivel)>2.4)continue
   if(rozando&&circulando.has(t)&&abs(sin(t.a-a))>.2)continue
   autosCercanos.push(t)
   const m=q.contorno,o=t.contorno,r=o?.ancho??.91
   const ancho=(m?.ancho??.98)+r,largo=(m?.largo??2.24)+r
   const seno=sin(t.a-a),coseno=cos(t.a-a),eje=o?.eje??1.37
   const lateral=dx*v+dz*u-seno*(o?.centro??0)
   const frente=dx*u-dz*v-coseno*(o?.centro??0)+(m?.centro??0)
   const sa=seno*eje,ca=coseno*eje
   if(abs(lateral)<ancho&&abs(frente)<largo||
      abs(lateral+sa)<ancho&&abs(frente+ca)<largo||
      abs(lateral-sa)<ancho&&abs(frente-ca)<largo)return true
  }
 }
 return false
}

function pasoLibre(q,p,x,z,a,h){
 const nivel=h??q.nivel??0,u=sin(a),v=cos(a)
 if(p.movilidad?.invade(q,x,z,a))return false
 if(!p.seat&&abs((p.nivel||0)-nivel)<=2.4&&
  abs((p.x-x)*v+(p.z-z)*u)<(q.contorno?.ancho??.98)+.6&&
  abs((p.x-x)*u-(p.z-z)*v+(q.contorno?.centro??0))<(q.contorno?.largo??2.24)+.86)return false
 return !alcanzaAuto(q,x,z,a,nivel,u,v)&&!cabeAuto(x,z,a,q,nivel,undefined,autosCercanos)
}
function despejado(q,r,p,desde,hasta,paso=.8){
 const n=ceil(abs(hasta-desde)/paso)
 for(let i=1;i<=n;i++)if(!pasoLibre(q,p,...posicion(r,desde+(hasta-desde)*i/n)))return false
 return true
}
function desvio(q,r,p,d){
 if(d<r.finCarril)return null
 for(let i=r.pasos.indexOf(tramoEn(r,d));i<r.pasos.length-1;i++){
  const {s,inicio}=r.pasos[i],cruce=inicio+s.l
  if(cruce<d+5)continue
  if(cruce>d+18)break
  const elegido=r.pasos[i+1].s
  for(const t of s.b.salidas){
   if(t===elegido||!giroLegal(s,t))continue
   // El índice del carro puede ir por delante de esta ruta recortada: usar el del cruce.
   const prueba={...r,d,i,pasos:[...r.pasos.slice(0,i),{...r.pasos[i]}],l:cruce,siguiente:t,usados:new Set(r.usados)}
   extender(prueba)
   if(prueba.l<cruce+13||!despejado(q,prueba,p,d,cruce+13))continue
   return {pasos:prueba.pasos,i:indiceTramo(prueba,d),l:prueba.l,siguiente:prueba.siguiente,usados:prueba.usados}
  }
 }
 return null
}
function sobrepaso(q,r,p,d){
 const {s}=tramoEn(r,d)
 if(!s.unico||s.ancho<3.5||d+26>=r.l)return null
 // Si hay una fila, comprobar también la reincorporación después del
 // último auto. Solo extender la maniobra en calzadas de un sentido.
 // Un solo carro puede ocupar el corredor de adelantamiento a la vez.
 for(const [otro,vecino] of circulando){
  if(otro===q||!(vecino.maniobra||vecino.reversa)||abs((otro.nivel||0)-(q.nivel||0))>=2.4)continue
  const dx=otro.x-q.x,dz=otro.z-q.z
  if(abs(dx*s.v-dz*s.u)<7&&abs(dx*s.u+dz*s.v)<40&&abs(s.u*sin(otro.a)-s.v*cos(otro.a))>.77)return null
 }
 const cambio=10
 let fin=d+30
 const [x,z,a]=posicion(r,d),u=sin(a),v=cos(a)
 for(const lista of vehiculos)for(const t of lista){
  if(t===q||!t.obj.visible||abs((q.nivel||0)-(t.nivel||0))>2.4||abs(t.marcha||0)>2)continue
  const dx=t.x-x,dz=t.z-z,f=dx*u-dz*v
  if(f>0&&f<37&&abs(dx*v+dz*u)<1.95){
   // Dejar espacio para el giro completo antes de salir de la fila.
   if(f<8)return null
   fin=max(fin,d+f+(t.contorno?.largo??2.24)+cambio+3.5)
  }
 }
 if(fin>=r.l)return null
 for(let e=d;e<=fin;e+=2){
  const {s:t}=tramoEn(r,e)
  if(!t.unico||t.ancho<3.5||t.nivelRuta!==s.nivelRuta||t.subterraneo!==s.subterraneo||t.u*s.u+t.v*s.v<.97)return null
 }
 trayectoria(r,d,indiceTramo(r,d))
 for(const lado of [1,-1]){
  const lateral=lado*min(s.pasoCarril,s.ancho-1.1-lado*centro[2])
  if(lateral*lado<2.4||s.segunda&&lateral*lado<s.pasoCarril-.01)continue
  const maniobra={inicio:d,fin,cambio,lateral}
  if(despejado(q,{...r,maniobra},p,d,fin,.35))return {maniobra}
 }
 return null
}
// Con una sirena encima, los demás bajan la velocidad y se arriman al borde más próximo: en doble sentido, a la
// derecha; en una calzada de dos filas, cada fila hacia su lado, y queda paso por la mitad.
const urgencias=[]
// Lo que se puede correr hacia el andén en una vía de doble sentido sin montarse en el bordillo.
function holguraOrilla(r){
 const {s}=r.pasos[r.i]
 return s.unico?0:max(0,min(.4,s.ancho-1.02-abs(s.carril)))
}
function abrirPaso(q,r,u,v){
 let tope=Infinity
 for(const t of urgencias){
  if(t===q||abs((t.nivel||0)-(q.nivel||0))>2.4)continue
  const dx=t.x-q.x,dz=t.z-q.z,f=dx*u+dz*v,rumbo=cos(t.a-q.a)
  if(abs(dx*v-dz*u)>7||!(rumbo>.7&&f<-3&&f>-48||rumbo<-.7&&f>0&&f<45))continue
  // De lejos sólo se arriman; frenan cuando ya la tienen encima.
  tope=min(tope,rumbo<0?5:f>-27?3.4:r.vel)
 }
 r.arrimar=0
 if(tope<Infinity&&!q.bus&&!r.maniobra){
  const s=r.pasos[r.i].s
  if(s.unico)trayectoria(r,r.d,r.i)
  else centro[2]=s.carril
  const lado=s.unico&&centro[2]<-.3?-1:1
  r.arrimar=lado*max(0,min(1.3,s.ancho-1.1-abs(centro[2])))
 }
 return tope
}
function moverOrilla(q,r,p,dt){
 const antes=r.orilla||0,meta=r.arrimar||0
 // Quieto no se corre de lado: al arrancar daría un salto.
 if(antes===meta||r.parado&&abs(antes)>.45)return
 r.orilla=antes+max(-.7*dt,min(.7*dt,meta-antes))
 // Si ahí hay un carro parqueado o un andén, se queda como venía. De metro en metro:
 // más separadas, las muestras se saltan al último parqueado de la fila.
 if(abs(r.orilla)>abs(antes)&&!despejado(q,r,p,r.d-1,r.d+6,1))r.orilla=antes
}
// ¿Queda libre el carril por donde pasa la ambulancia, de d a fin? Mira a dónde llegan los demás mientras ella pasa.
// Por la mitad de la vía (`mitad`) sólo estorba quien venga de frente sin arrimarse.
function carrilLibre(q,r,p,d,fin,lateral,vel,mitad=false){
 const [x,z,a]=posicion(r,d),u=sin(a),v=-cos(a),largo=fin-d,tiempo=largo/max(5,vel)
 const estorba=(t,marcha)=>{
  if(t===q||abs((t.nivel||0)-(q.nivel||0))>2.4)return false
  const dx=t.x-x,dz=t.z-z,f=dx*u+dz*v
  if(f<-12||f>largo+130||abs(dz*u-dx*v-lateral)>(mitad?1.95:2.1))return false
  const rumbo=cos(t.a-a)
  if(mitad&&rumbo>0)return false
  return rumbo<0?f<largo+10+abs(marcha)*tiempo:f+rumbo*marcha*tiempo<largo+8
 }
 for(const t of circulando.keys())if(estorba(t,t.marcha||0))return false
 return !estorba(p.seat??p,p.v||0)
}
// Tramo sin giros cerrados, puentes ni cambios de calzada, y donde quepa ir a `ancho` metros del eje.
function calzadaPareja(r,d,fin,ancho){
 let {s}=tramoEn(r,d)
 for(let e=d;e<=fin;e+=4){
  const {s:t}=tramoEn(r,e)
  if(t.unico!==s.unico||t.nivelRuta||t.subterraneo!==undefined||t.ancho<ancho||t.u*s.u+t.v*s.v<.95)return false
  s=t
 }
 return true
}
// La ambulancia en emergencia pasa por el otro carril, incluso en contravía, a quien va delante más despacio.
function adelantarDeUrgencia(q,r,p){
 const d=r.d,{s}=tramoEn(r,d),vel=min(19,r.vel*1.75)
 if(s.nivelRuta||s.subterraneo!==undefined||d<r.finCarril&&!s.unico)return null
 const u=sin(q.a),v=-cos(q.a)
 let frente=Infinity,lenta=0
 for(const t of circulando.keys()){
  const dx=t.x-q.x,dz=t.z-q.z,f=dx*u+dz*v
  if(t===q||f<6||f>32||f>=frente||abs(dx*v-dz*u)>2.2||cos(t.a-q.a)<.8||abs((t.nivel||0)-(q.nivel||0))>2.4)continue
  frente=f;lenta=max(0,t.marcha||0)
 }
 if(frente===Infinity||lenta>vel-3)return null
 const cambio=max(9,min(16,r.v*1.1)),fin=d+min(95,2*cambio+vel*(frente+9)/max(4,vel-min(lenta,3.4)))
 if(fin>=r.l-6)return null
 trayectoria(r,d,indiceTramo(r,d))
 const base=centro[2],centrada=-base,orilla=s.ancho-1.15
 // Primero un carril entero; si no, por la mitad de las dos filas o contra el borde, con los demás arrimados.
 const lados=s.unico?abs(base)>.8?[-s.pasoCarril,s.pasoCarril,centrada]:[-orilla-base,orilla-base]:[-2*base,centrada]
 for(const lateral of lados){
  const borde=abs(base+lateral)+1.05
  if(abs(lateral)<1||borde>s.ancho||!calzadaPareja(r,d,fin,borde))continue
  if(!carrilLibre(q,r,p,d,fin,lateral,vel,lateral===centrada))continue
  const maniobra={inicio:d,fin,cambio,lateral,borde,urgente:true}
  if(despejado(q,{...r,maniobra},p,d+cambio,fin-cambio,2.2))return maniobra
 }
 return null
}
// Si al lado todavía va alguien, seguir por el otro carril en vez de cerrarlo.
function alargarPaso(q,r,p){
 const m=r.maniobra
 if(r.d<m.fin-m.cambio-2||r.d>m.fin-m.cambio+1)return
 const u=sin(q.a),v=-cos(q.a)
 for(const t of circulando.keys()){
  if(t===q||abs((t.nivel||0)-(q.nivel||0))>2.4)continue
  const dx=t.x-q.x,dz=t.z-q.z,f=dx*u+dz*v
  if(f<-7||f>17||abs(dz*u-dx*v+m.lateral)>2.1||cos(t.a-q.a)<.6)continue
  const fin=m.fin+9
  if(fin<r.l-6&&calzadaPareja(r,r.d,fin,m.borde)&&carrilLibre(q,{...r,maniobra:null},p,r.d,fin,m.lateral,r.v))m.fin=fin
  return
 }
}
function resolverBloqueo(q,r,p){
 // El bus no adelanta ni se desvía: espera.
 if(q.bus)return
 if(r.maniobra){
  const d=r.maniobra.inicio
  if(r.d-d>.2&&r.d-d<=(r.maniobra.urgente?16:10)&&despejado(q,r,p,r.d,d))
   r.reversa={d,retorno:{maniobra:null}}
  return
 }
 const directo=desvio(q,r,p,r.d)||sobrepaso(q,r,p,r.d)
 if(directo){Object.assign(r,directo);return}
 const d=r.d-8.5
 if(d<r.pasos[0].inicio+1||!despejado(q,r,p,r.d,d))return
 const retorno=desvio(q,r,p,d)||sobrepaso(q,r,p,d)
 if(retorno)r.reversa={d,retorno}
}

// Carril más próximo a un punto, para los carros que entran a un parqueadero o salen
// de él. Devuelve la ruta y sus poses [x,z,a] junto al punto, unos metros antes y
// unos después; el carro la sigue con incorporar().
function tramoCercano(x,z,alcance){
 let mejor=null,menor=alcance*alcance,desde=0
 for(let i=floor((x-alcance)/paso);i<=floor((x+alcance)/paso);i++)
 for(let j=floor((z-alcance)/paso);j<=floor((z+alcance)/paso);j++){
  for(const {s} of indice.get(clave(i,j))??[]){
   if(s.nivelRuta||s.subterraneo!==undefined||s.ancho<1.6)continue
   const d=max(0,min(s.l,(x-s.a.x)*s.u+(z-s.a.z)*s.v)),lado=s.carril
   const d2=(x-s.a.x-d*s.u+lado*s.v)**2+(z-s.a.z-d*s.v-lado*s.u)**2
   if(d2<menor){menor=d2;mejor=s;desde=d}
  }
 }
 return mejor&&{s:mejor,d:desde}
}
// Una consulta para el plano no es un alta de tránsito. No cambiar la secuencia
// de los demás conductores ni extender 440 m cada sondeo de una celda del lote.
export function tieneCarril(x,z,alcance){
 const c=tramoCercano(x,z,alcance)
 return !!c&&ruta(c.s,c.d,0,undefined,30).l-c.d>=30
}
export function carrilCercano(x,z,alcance=16,antes=6,despues=8){
 const cerca=tramoCercano(x,z,alcance)
 if(!cerca)return null
 const {s:mejor,d:desde}=cerca
 const r=ruta(mejor,desde,Math.imul(serie+1,0x9e3779b9))
 if(r.l-desde<30)return null
 r.tipo=mejor.tipo;r.vel=velocidades[mejor.tipo]??6.3;r.v=0
 const en=d=>posicion(r,d).slice(0,3)
 return {r,s:mejor,desde,d:desde+despues,pose:en(desde),previa:en(desde-antes),posterior:en(desde+despues)}
}
// Poses [x,z,a,1] del mismo carril, aguas arriba, hasta `antes` metros del punto. Quien
// va a parquear viene así desde lejos en vez de aparecer en la boca.
export function carrilAntes({s,desde},antes,metros,cada){
 const pasos=[s];let largo=desde
 while(largo<metros+antes&&pasos.length<40){
  const t=pasos[0]
  let mejor=null,puntos=.5
  for(const e of t.a.entradas){
   if(e.nivelRuta||e.subterraneo!==undefined||pasos.includes(e)||e.a.x===t.b.x&&e.a.z===t.b.z)continue
   const v=e.u*t.u+e.v*t.v+(e.nombre===t.nombre?.4:0)
   if(v>puntos){puntos=v;mejor=e}
  }
  if(!mejor)break
  pasos.unshift(mejor);largo+=mejor.l
 }
 const r={pasos:[],l:0,d:0,i:0}
 for(const t of pasos){r.pasos.push({s:t,inicio:r.l});r.l+=t.l}
 const fin=r.l-s.l+desde-antes,poses=[]
 for(let d=max(0,fin-metros);d<fin;d+=cada){const [x,z,a]=posicion(r,d);poses.push([x,z,a,1])}
 return poses
}
export function incorporar(q,r,v=0){
 r.orden=++serie;r.v=v;q.nivel=0;q.nivelRuta=0;q.subterraneo=undefined;q.reincorporar=true
 q.enFila=q.recogiendo=q.enParada=false;q.ambarX=undefined;q.hastaRojo=Infinity;q.nx=null
 circulando.set(q,r)
}
const manos={circulando,ruta,posicion,salidas:s=>nodos.get(claveNodo(s.b.x,s.b.z))?.salidas??[],
 pasoLibre(q,p,x,z,a,h,roce){rozando=!!roce;const libre=pasoLibre(q,p,x,z,a,h);rozando=false;return libre},
 mover(q,x,z,a){ubicarAuto(q,x,z,a);indexarAuto(q,posicionAuto.get(q))}}
export const circula=q=>circulando.has(q)
export const anticipoTransito=(p,maximo=220)=>p.seat?min(maximo,max(0,(abs(p.v||0)-8)*11)):0
export function transito(p,dt,vecinas,metros=0){
 // Crece a la velocidad con que se alcanza a los demás: más rápido dejaría
 // un tramo de vía sin carros entre los viejos y los nuevos.
 adelanto+=max(-60*dt,min(18*dt,metros-adelanto))
 alcance=alcance0+adelanto;entrada=entrada0+adelanto
 simular(p,dt,vecinas)
 mostrarAutos(p,dt)
}
function simular(p,dt,vecinas){
 const fuera=!!vecinas&&zonaExterior(p.x,p.z)
 if(!fuera)desdeCentro=true
 // Mantener la anticipación al frenar o doblar durante dos segundos.
 const avance2=viaX===undefined?0:(p.x-viaX)**2+(p.z-viaZ)**2
 if(avance2>dt*dt){
  enMarcha=2
  // Al correr o conducir se encuentra la siguiente fila antes.
  objetivoFrente=(avance2>16*dt*dt?18:16)+Math.round(adelanto*.05)
 }else enMarcha=max(0,enMarcha-dt)
 viaX=p.x;viaZ=p.z
 if(!fuera&&!exterior&&!circulando.size&&!traffic.some(q=>q.desplazado===true))return
 const a=p.a+(p.aim||0)
 fx=sin(a);fz=-cos(a)
 let repintar=false
 desplazados.length=0
 for(const q of traffic){
  if(q.desplazado!==true)continue
  circulando.delete(q)
  if(q===p.seat){desplazados.push(q);continue}
  const d2=(q.x-p.x)**2+(q.z-p.z)**2
  if(d2<=distanciaReciclaje2||d2<distanciaDibujo2&&enVista(q.x,q.z,p)){
   desplazados.push(q)
   continue
  }
  ocultar(q);liberar(q)
  if(fuera)q.exterior=true
  else{devolver(q);repintar=true}
 }
 // Ciclovía: el carro que quedó adentro al abrir se va apenas no se le ve de cerca.
 if(cierre.dentro)for(const q of traffic)if(q!==p.seat&&q.exterior&&circulando.has(q)&&cierre.dentro(q.x,q.z)){
  const d2=(q.x-p.x)**2+(q.z-p.z)**2
  if(estreno!==cierre.revision||d2>70**2||!enVista(q.x,q.z,p))ocultar(q)
 }
 estreno=cierre.revision
 // Al caer la noche se guardan los que duermen, menos los que se ven de cerca.
 for(const q of traffic)if(q.duerme&&q!==p.seat&&q.exterior&&!q.emergencia&&circulando.has(q)&&((q.x-p.x)**2+(q.z-p.z)**2>70**2||!enVista(q.x,q.z,p)))ocultar(q)
 if(fuera){
  if(!exterior){
   exterior=true
   sembrando=!desdeCentro&&circulando.size<6
   candidatos=[];espera=0
  }
  let quedanNucleo=0
  for(const q of traffic){
   if(q===p.seat||q.exterior||q.desplazado===true)continue
   const cerca=q.obj.visible&&(q.x-p.x)**2+(q.z-p.z)**2<260**2
   if(cerca&&enVista(q.x,q.z,p))quedanNucleo++
   else{q.exterior=true;ocultar(q)}
  }
  if(quedanNucleo)moveTraffic(dt,p)
  if(cierre.revision!==anteriorCierre||vecinas.length!==anterior.length||vecinas.some((c,i)=>anterior[i]!==c)){
   construir(vecinas);p.movilidad?.reconstruir(nodos);candidatos=[];espera=0
  }
  espera-=dt
  darTurnos(p,dt)
  let cupo=traffic.length-quedanNucleo-desplazados.length
  // Las ambulancias sin turno no cuentan: si no, se buscaría puesto para ellas todo el tiempo.
  for(const q of ambulancias)if(!q.turno&&q!==p.seat&&q.exterior&&q.desplazado!==true)cupo--
  // Los que duermen a esta hora tampoco; los que ya iban por la calle siguen hasta perderse de vista.
  for(const q of traffic)if(q.duerme&&!q.ambulancia&&q!==p.seat&&q.exterior&&q.desplazado!==true&&!circulando.has(q))cupo--
  // Al avanzar, descartar propuestas viejas que ya quedaron atrás.
  if(enMarcha&&espera<=0&&!sembrando)candidatos.length=0
  if(circulando.size<cupo){
   if(!candidatos.length&&espera<=0){
    preparar(p,sembrando);espera=.35
   }
   let intentos=18,puestos=0
   for(const q of traffic){
    if(q===p.seat||!q.exterior||q.desplazado===true||circulando.has(q)||q.duerme||q.ambulancia&&!q.turno)continue
    if(q.bus){
     if(q.bus.propia)cargarRutas()
     const k=candidatoBus(candidatos,q.bus,enCorredor)
     if(k<0)continue
     intentos--
     const candidato=candidatos.splice(k,1)[0]
     if(!(q.reincorporar&&enVista(candidato.x,candidato.z,p)&&hypot(candidato.x-p.x,candidato.z-p.z)<entrada)&&colocar(q,p,candidato))puestos++
     if(!intentos||puestos>=7||!candidatos.length)break
     continue
    }
    while(intentos>0&&candidatos.length){
     intentos--
     const candidato=candidatos.pop()
     if(q.reincorporar&&enVista(candidato.x,candidato.z,p)&&hypot(candidato.x-p.x,candidato.z-p.z)<entrada)continue
     if(colocar(q,p,candidato)){puestos++;break}
    }
    if(!intentos||puestos>=7||!candidatos.length)break
   }
   // Al iniciar al volante, reservar las colocaciones visibles cercanas al
   // primer cuadro. En los siguientes ya puede avanzar la cámara.
   if(circulando.size===cupo||vecinas.length&&(p.seat||!candidatos.length))sembrando=false
  }
 }else if(exterior){
  exterior=false
  for(const q of traffic)if(q!==p.seat&&q.exterior&&q.desplazado!==true&&!circulando.has(q)){
   devolver(q);repintar=true
  }
 }
 if(circulando.size)indexarTransito()
 urgencias.length=0
 for(const q of ambulancias)if(q.emergencia&&circulando.has(q))urgencias.push(q)
 if(p.seat?.sirena)urgencias.push(p.seat)
 for(const [q,r] of circulando){
  if(q===p.seat||q.pool&&(q.desplazado||q.salud<=0)){circulando.delete(q);continue}
  const distancia2=(q.x-p.x)**2+(q.z-p.z)**2,rutaCorta=r.l-r.d<4
  // La que va con sirena sigue hasta que casi no se oye: si no, el sonido se corta de golpe.
  if(distancia2>distanciaDibujo2||distancia2>25**2&&(!fuera||distancia2>(q.emergencia?235:enMarcha?88:133)**2||rutaCorta||r.parado>5)&&!enVista(q.x,q.z,p)){
   if(fuera||q.pool)ocultar(q)
   else{devolver(q);repintar=true}
   indexarAuto(q,posicionAuto.get(q))
   continue
  }
  // Extender antes del inicio del enlace. Una frontera de carga no
  // equivale a la desaparición de un carril.
  if(r.l-r.d<55&&(r.siguiente||r.red!==revisionVial)){
   r.red=revisionVial
   if(!r.siguiente){
    const s=r.pasos.at(-1).s
    r.siguiente=siguiente(s,r,nodos.get(claveNodo(s.b.x,s.b.z))?.salidas??[])
   }
   extender(r,150)
  }
  while(r.i+1<r.pasos.length&&r.d>=r.pasos[r.i+1].inicio){
   r.i++
   r.tipo=r.pasos[r.i].s.tipo
  }
  if(r.maniobra&&r.d>=r.maniobra.fin)r.maniobra=null
  if(r.d-r.pasos[0].inicio>65&&r.i>10)recortar(r,r.d)
  if((r.vuelta||!r.siguiente&&!r.corredor&&!r.maniobra&&!r.reversa)&&media?.devolverse(q,r,p,dt,manos))continue
  // Ante un obstáculo quieto, iniciar el cambio cuando aún hay espacio
  // para el giro. Una vez pegado al parachoques tocaría dar reversa.
  if(!q.bus&&!r.cediendo&&!r.maniobra&&!r.reversa&&r.v>1&&r.d>=(r.explorar??0)){
   const dx=p.x-q.x,dz=p.z-q.z
   if(abs(dx)<17&&abs(dz)<17&&abs((p.nivel||0)-(q.nivel||0))<2.4&&
      (p.seat?abs(p.v||0):p.velocidad||0)<.85){
    const u=sin(q.a),v=cos(q.a),frente=dx*u-dz*v
    if(frente>7&&frente<15&&abs(dx*v+dz*u)<(p.seat?2.5:1.76)){
     r.explorar=r.d+4
     const salida=sobrepaso(q,r,p,r.d)
     if(salida)Object.assign(r,salida)
    }
   }
  }
  // Llegó al final de la vía o quedó trancada sin remedio: apaga la sirena y sigue como una más.
  if(q.emergencia&&(r.parado>25||r.l-r.d<8&&!r.siguiente))q.emergencia=false
  if(q.emergencia&&!r.reversa){
   if(r.maniobra?.urgente)alargarPaso(q,r,p)
   else if(!r.maniobra&&(r.buscarPaso=(r.buscarPaso??0)-dt)<=0){r.buscarPaso=.3;r.maniobra=adelantarDeUrgencia(q,r,p)}
  }
  const marchaAtras=r.reversa
  let tope=marchaAtras?2:r.maniobra&&!r.maniobra.urgente?min(4.65,p.movilidad?.regular(q,r)??Infinity):min(limite(q,r,p,dt),max(0,(r.l-r.d-2)*1.1))
  if(!marchaAtras&&!q.bus&&!q.enFila&&!r.maniobra&&!r.cediendo&&r.obstaculo&&r.d>=(r.explorar??0)){
   r.explorar=r.d+3
   const salida=sobrepaso(q,r,p,r.d)
   if(salida){Object.assign(r,salida);tope=min(p.movilidad?.regular(q,r)??Infinity,4.65)}
  }
  if(r.orilla||r.arrimar)moverOrilla(q,r,p,dt)
  r.v=min(r.v+dt*(q.bus?2.9:q.emergencia?5:3.6+(r.orden%5)*.18),max(tope,r.v-dt*7.8))
  const d=marchaAtras?max(marchaAtras.d,r.d-dt*r.v):min(r.l-1,r.d+min(dt*r.v,q.hastaRojo??Infinity))
  const [x,z,a,h,capa,nivelRuta]=posicion(r,d)
  rozando=r.d<(r.suelto??-1)
  let libre=abs(d-r.d)>=.00001&&pasoLibre(q,p,x,z,a,h)
  if(!libre&&!rozando&&!q.bus&&tope>1&&r.parado>ENGANCHE+(r.orden%7)*2){
   rozando=true
   if(libre=pasoLibre(q,p,x,z,a,h))r.suelto=r.d+8
  }
  rozando=false
  if(!libre){
   r.v=0;r.parado+=dt;q.marcha=0
   if(marchaAtras)r.reversa=null
  }else{
   q.subterraneo=capa;q.nivelRuta=nivelRuta
   ubicarAuto(q,x,z,a);q.marcha=marchaAtras?-r.v:r.v
   indexarAuto(q,posicionAuto.get(q))
   r.d=d
   if(r.v<.3)r.parado+=dt
   else r.parado=r.reintentar=0
   if(marchaAtras&&d===marchaAtras.d){
    Object.assign(r,marchaAtras.retorno);r.reversa=null;r.v=0
    while(r.i>0&&r.d<r.pasos[r.i].inicio)r.i--
   }
  }
  if(!q.bus&&!q.enFila&&!r.cediendo&&!r.reversa&&r.parado>=1.1+(r.orden%7)*.13&&r.parado>=r.reintentar&&r.l-r.d>6){
   resolverBloqueo(q,r,p)
   r.reversa??=media?.retirada(q,r,circulando,posicion,d=>despejado(q,r,p,r.d,d))??null
   r.reintentar=r.parado+1.15+(r.orden%4)*.17
  }
 }
 if(repintar)moveTraffic(0,p)
}

// Se toma una copia del itinerario, nunca la posición del carro como objetivo.
// La moto puede adelantar una fila por un hueco libre sin arrastrar al ciclista.
export function rutaLigera(q,p,inicial=false){
 if(media?.prefiereCiclorruta(q)&&media.rutaCiclo(q,p,inicial,enVista))return true
 let saltar=(q.turno*7+(q.intento??0))%max(1,circulando.size)
 q.intento=(q.intento??0)+1
 for(const [auto,r] of circulando){
  if(saltar-->0)continue
  const paso=r.pasos[r.i],s=paso.s
  if(!auto.obj.visible||s.tipo>2&&q.tipo==='bike'||s.nivelRuta||s.subterraneo||s.ancho<3.2)continue
  const d2=(auto.x-p.x)**2+(auto.z-p.z)**2
  if(d2<(inicial?16:35)**2||d2>222**2||!inicial&&d2<165**2&&enVista(auto.x,auto.z,p))continue
  // No depositar a todo el grupo a espaldas del mismo auto.
  if(p.movilidad.ligeros.some(o=>o.activo&&o.origenLigero===auto&&
   (o.x-auto.x)**2+(o.z-auto.z)**2<35**2))continue
  const inicio=r.d-paso.inicio+7+(q.turno%5)*2.65
  const copia=ruta(s,inicio,r.semilla)
  if(copia.l-inicio<45)continue
  // Las motos y bicis no bajan a los pasos a desnivel: con un itinerario que
  // termina en la boca se quedarían detenidas en el carril (Cra 13A en Bavaria).
  if(copia.pasos.some(pa=>pa.inicio+pa.s.l>inicio&&(pa.s.nivelRuta||pa.s.subterraneo)))continue
  q.ruta=copia;q.d=inicio
  copia.tope=q=>media?.turnoLigero(q,copia,circulando,posicion)??Infinity
  if(muestraLigera(q,q.d)){q.origenLigero=auto;return true}
 }
 return false
}
export function muestraLigera(q,d){
 const r=q.ruta
 if(r.pts)return media.muestraCiclo(q,d)
 if(d>r.l-35){
  r.d=d
  if(!r.siguiente){
   const fin=r.pasos.at(-1).s
   r.siguiente=siguiente(fin,r,nodos.get(claveNodo(fin.b.x,fin.b.z))?.salidas??[])
  }
  extender(r,150)
 }
 if(d>r.l-5)return false
 while(r.i+1<r.pasos.length&&r.pasos[r.i+1].inicio<=d)r.i++
 const s=tramoEn(r,d).s
 if(s.subterraneo||s.nivelRuta||s.ancho<2.25||s.tipo>2&&q.tipo==='bike')return false
 const [x,z,a]=posicion(r,d)
 if(r.i>15)recortar(r,d)
 // En calzadas de dos filas las bicicletas van por la derecha de ambas.
 const borde=s.ancho-centro[2]-.77
 q.minimo=(s.unico?-s.ancho:0)+.62-centro[2]
 q.maximo=s.ancho-.62-centro[2]
 q.lado=q.tipo==='bike'?min(s.unico&&s.ancho>=5?5.08:2.25,max(0,borde)):s.unico&&s.ancho>4.55?1.64:0
 q.X=x;q.Z=z;q.A=a
 return true
}
