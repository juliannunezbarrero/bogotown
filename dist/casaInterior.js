// Interiores caminables de las casas. Se cargan con import() la primera vez
// que se entra y se quedan en memoria, ocultos, al salir.
// Cada interior vive en el mismo mundo, encima de su torre y más alto que
// todo lo de alrededor: la ciudad sigue cargada y se ve por la ventana, pero
// el tráfico, los peatones y la policía quedan abajo, en la calle. pisos.js
// lo aloja como piso propio (piso.alojar): cota fija, muros y muebles.
// Para sumar otro: un módulo con el plano y el mobiliario (ver interiorNiza.js)
// y una línea en INTERIORES con la clave que lleva la casa en casas.js.
import {materiales,Obra,atlas} from './casaObra.js'
const salonDe=id=>()=>Promise.all([import('./interiorDiscoteca.js'),import('./discotecasSitios.js')]).then(([m,s])=>m.discoteca(id,s.salon(s.SITIOS.find(q=>q.id===id))))
export const INTERIORES={
 niza:()=>import('./interiorNiza.js').then(m=>m.niza),
 // Discotecas (discotecas.js)
 neblina:salonDe('neblina'),ladrillo:salonDe('ladrillo'),paramo:salonDe('paramo')
}
const {hypot,max,abs,exp}=Math
const pausa=()=>new Promise(r=>setTimeout(r,0))

export function interiorCasa({T,scene,mats,altura,piso,p,camera,renderer,jugador,invalidar}){
 const hechos=new Map()
 let actual=null,apertura=0,meta=0,retratando=false
 // Arma el interior por turnos cortos, compila sus programas y lo deja oculto.
 function cargar(id){
  if(!INTERIORES[id])return Promise.reject(Error('Sin interior: '+id))
  if(!hechos.has(id))hechos.set(id,(async()=>{
   const plano=await INTERIORES[id]()
   const lista=materiales(T,mats),R=atlas(T,plano.dibujar)
   const propios={...lista,rotulo:lista.rotuloCon(R.map)}
   const g=new T.Group();g.name='Interior · '+plano.nombre;g.visible=false
   const o=new Obra(T,plano),obra=(function*(){yield* plano.construir(o,R);yield* o.entregar(g,propios)})()
   for(let listo=false;!listo;){
    const fin=performance.now()+4
    while(performance.now()<fin)if(obra.next().done){listo=true;break}
    await pausa()
   }
   const {x,z,sobre}=plano.sitio
   g.position.set(x,altura(x+plano.ancho/2,z+plano.fondo/2)+sobre,z)
   g.updateMatrixWorld(true)
   // Compilar fuera de la escena evita que el piso aparezca sobre la torre.
   if(renderer?.extensions?.has('KHR_parallel_shader_compile'))await renderer.compileAsync(g,camera,scene)
   else renderer?.compile?.(g,camera,scene)
   scene.add(g)
   const hojas=(plano.hojas||[]).map(([nombre,abierta])=>({o:g.getObjectByName(nombre),abierta})).filter(h=>h.o)
   return {id,plano,g,hojas,lista}
  })().catch(e=>{hechos.delete(id);throw e}))
  return hechos.get(id)
 }
 // Lo que pisos.js consulta mientras el jugador está adentro.
 function alojamiento(c){
  const {plano,g}=c,X=plano.ancho,Z=plano.fondo,y0=g.position.y
  return {
   y:y0,techo:plano.alto-.18,
   choca(x,z,r,y){
    const u=x-g.position.x,v=z-g.position.z
    if(u-r<0||v-r<0||u+r>X||v+r>Z)return true
    // Un sólido va del piso (o de desde) hasta alto. A pie todo lo bajo estorba;
    // la cámara solo choca con lo que está a su altura (alacenas, nevera, clóset).
    for(const [a,b,e,f,alto,desde=0] of plano.solidos){
     if(y==null?desde>1.85:alto<y-y0-.05||desde>y-y0+.05)continue
     const du=max(a-u,0,u-e),dv=max(b-v,0,v-f)
     if(du*du+dv*dv<r*r)return true
    }
    return false
   }
  }
 }
 const local=()=>actual&&[p.x-actual.g.position.x,p.z-actual.g.position.z]
 function soltar(){
  if(!actual)return
  for(const h of actual.hojas)h.o.rotation.y=0
  actual.g.visible=false;actual=null;retrato(false);apertura=meta=0
  if(renderer)renderer.shadowMap.needsUpdate=true
 }
 function retrato(si){
  retratando=si;meta=si?1:0
  jugador.retratar(si&&actual?camara:null)
 }
 // Cámara delante del jugador, para verse la ropa frente al clóset.
 function camara(cam){
  const {g,plano}=actual,{camara:c,mira}=plano.retrato,O=g.position
  cam.position.set(O.x+c[0],O.y+c[1],O.z+c[2])
  cam.lookAt(O.x+mira[0],O.y+mira[1],O.z+mira[2])
  cam.position.y-=altura(cam.position.x,cam.position.z)
 }
 return {
  cargar,
  get adentro(){return actual?.plano??null},
  // Entra al interior ya cargado: deja al jugador junto a la puerta.
  entrar(c){
   if(actual)soltar()
   actual={...c,registro:alojamiento(c)}
   const {g,plano}=c,e=plano.entrada
   g.visible=true
   Object.assign(p,{x:g.position.x+e.u,z:g.position.z+e.v,a:e.a,pitch:.02,seat:null,aim:0,v:0,steer:0,bob:0})
   piso.alojar(actual.registro)
   jugador.reiniciar();invalidar?.()
   if(renderer)renderer.shadowMap.needsUpdate=true
  },
  // Sale a la calle, a (x,z) mirando a a.
  salir(x,z,a){
   piso.alojar(null);soltar()
   Object.assign(p,{x,z,a,pitch:.09,aim:0,v:0,bob:0})
   piso.instalar();jugador.reiniciar();invalidar?.()
  },
  // El uso al alcance: {id,etiqueta} o null.
  cercano(){
   if(!actual)return null
   const [u,v]=local()
   let mejor=null,puntaje=Infinity
   for(const q of actual.plano.usos){
    const d=hypot(u-q.u,v-q.v)
    if(d>q.r)continue
    // Pesa también hacia dónde mira el jugador.
    const frente=((q.u-u)*Math.sin(p.a)-(q.v-v)*Math.cos(p.a))/max(d,.01)
    const s=d-.25*frente
    if(s<puntaje){puntaje=s;mejor=q}
   }
   return mejor
  },
  // Frente al clóset, mirando al cuarto, con las hojas abiertas.
  retrato(si){
   if(!actual)return
   if(si){const {g,plano}=actual,r=plano.retrato;Object.assign(p,{x:g.position.x+r.u,z:g.position.z+r.v,a:r.a,pitch:0,v:0});jugador.reiniciar()}
   retrato(si);invalidar?.()
  },
  get retratando(){return retratando},
  actualizar(dt){
   if(!actual)return
   // Un viaje, la muerte o la R sacan al jugador sin pasar por la puerta.
   if(piso.alojado!==actual.registro){soltar();return}
   actual.lista.actualizar(scene,camera,actual.g.position)
   if(abs(apertura-meta)>.001){
    apertura+=(meta-apertura)*(1-exp(-dt*7))
    for(const h of actual.hojas)h.o.rotation.y=h.abierta*apertura
    if(renderer)renderer.shadowMap.needsUpdate=true
   }
  }
 }
}
