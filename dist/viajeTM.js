// El jugador como pasajero: entra a pie por una puerta abierta, camina dentro
// del articulado en marcha y baja en otra estación. Las posiciones se guardan
// en el sistema del cuerpo del bus (x derecha, z hacia atrás), así la vista y
// los pasos siguen el giro de la articulación. Manejar el bus es otra acción.
// También puede sentarse en una silla libre: queda fijo en ella hasta levantarse.
import {puertasBus} from './articulado.js'
import {cuerposBus,libreBus,sillasBus,PISO_BUS,TECHO_BUS,ALTO_ASIENTO} from './interiorArticulado.js'
import {servicio} from './marchaTM.js'
const {abs,atan2,cos,hypot,max,sin}=Math
const MEDIO=1.29,VANO=.40
// Desde dónde se alcanza una silla, medido de la cadera de quien va de pie a la de la silla.
export const ALCANCE_SILLA=1.2
// Sentarse o levantarse toma este tiempo. El paso hasta la silla y la bajada se montan: al levantarse ya va
// saliendo mientras sube, para que las piernas no queden metidas en el cojín.
export const TIEMPO_SILLA=.85,FRENTE_SILLA=.42
// En el fuelle, con el bus lleno, la gente se sienta en el piso del plato, de espaldas al pasamanos. Siguen a
// sillasBus en la numeración de sentar().
export const pisoFuelle=[0,1].flatMap(cuerpo=>[-1,1].map(k=>({cuerpo,x:.36*k,z:0,a:-k*Math.PI/2,alto:.1})))
// En un viaje largo le va cogiendo el sueño: empieza tras este tiempo sentado y quieto, y en otro tanto ya cabecea del todo.
export const SUEÑO_DESDE=50,SUEÑO_LLENO=40
const suave=t=>{t=max(0,Math.min(1,t));return t*t*(3-2*t)}
export function viajeTM(){
 const accesible=q=>q.modelo?.grupo?.visible&&q.disponible!==false&&!q.tomado&&q.salud!==0
 let bordo=null
 // Lo que el bus movió al jugador desde la última consulta: no son pasos suyos.
 const arrastre=[0,0,0]
 const rumbo=(q,cuerpo)=>cuerpo?q.b:q.a
 function local(q,cuerpo,x,z){
  const a=rumbo(q,cuerpo),u=x-q.x,v=z-q.z
  return [u*cos(a)+v*sin(a),v*cos(a)-u*sin(a)]
 }
 function mundo(q,cuerpo,x,z){
  const a=rumbo(q,cuerpo)
  return [q.x+x*cos(a)-z*sin(a),q.z+x*sin(a)+z*cos(a)]
 }
 const abiertas=q=>q.p>0&&(q.apertura??0)>.75
 // Cuerpo cuya puerta queda frente al punto, o -1.
 function vano(q,x,z,desde=-2.05){
  if(!abiertas(q)||!accesible(q)||abs(x-q.x)>13||abs(z-q.z)>13)return -1
  for(let cuerpo=0;cuerpo<2;cuerpo++){
   const [u,v]=local(q,cuerpo,x,z)
   if(u<desde||u>-.7)continue
   for(const d of puertasBus)if((d>0)===(cuerpo===1)&&abs(v-d)<VANO)return cuerpo
  }
  return -1
 }
 const cuerpoDe=(q,x,z)=>{
  const f=local(q,0,x,z)[1]+local(q,1,x,z)[1]
  return f>0?1:0
 }
 // 0 libre, 1 ocupado, null si este módulo no decide.
 function libre(x,z,r,buses,nivel){
  if(!bordo){
   if(nivel<.7)return null
   for(const q of buses)if(vano(q,x,z)>=0)return 0
   return null
  }
  if(bordo.silla)return 1
  const {q}=bordo,cuerpo=cuerpoDe(q,x,z),[u,v]=local(q,cuerpo,x,z)
  return libreBus(cuerpo,u,v,r)||vano(q,x,z)>=0?0:1
 }
 // Después de cada paso del jugador. `anden(x,z)` dice si hay piso de estación.
 // En la rendija entre el andén y el bus manda el bus: nadie cae a la calle.
 // Devuelve true si acaba de bajar.
 function revisar(p,buses,nivel,anden){
  if(!bordo){
   if(nivel<.7)return false
   for(const q of buses){
    const cuerpo=vano(q,p.x,p.z)
    if(cuerpo<0)continue
    const [u,v]=local(q,cuerpo,p.x,p.z)
    if(!anden(p.x,p.z)){bordo={q,cuerpo,u,v,a:rumbo(q,cuerpo)};break}
   }
   return false
  }
  if(bordo.silla)return false
  const {q}=bordo,cuerpo=cuerpoDe(q,p.x,p.z),[u,v]=local(q,cuerpo,p.x,p.z)
  if(u<-MEDIO&&anden(p.x,p.z)){bordo=null;return true}
  Object.assign(bordo,{cuerpo,u,v,a:rumbo(q,cuerpo)})
  return false
 }
 // Después de mover la flota: lleva al jugador con el bus.
 function llevar(p,dt=0){
  if(!bordo)return
  const {q,cuerpo,u,v,a}=bordo,b=rumbo(q,cuerpo)
  if(!accesible(q)||p.seat){bordo=null;return}
  let [x,z]=mundo(q,cuerpo,u,v)
  const giro=atan2(sin(b-a),cos(b-a))
  arrastre[0]+=x-p.x;arrastre[1]+=z-p.z;arrastre[2]+=giro
  // El paso hasta la silla, o desde ella, sí es del jugador: no entra en el arrastre.
  const s=bordo.silla
  if(s){
   const t=bordo.avance=max(0,Math.min(1,bordo.avance+(bordo.meta?dt:-dt)/TIEMPO_SILLA)),k=suave(t/.75)
   // No va derecho a la silla, que sería pasar por encima del vecino: primero al frente de ella, por donde
   // van las piernas, y de ahí hacia atrás hasta el cojín.
   const fx=s.x+FRENTE_SILLA*sin(s.a),fz=s.z-FRENTE_SILLA*cos(s.a),k1=Math.min(1,k/.6),k2=max(0,(k-.6)/.4)
   const u=bordo.pie[0]+(fx-bordo.pie[0])*k1+(s.x-fx)*k2,w=bordo.pie[1]+(fz-bordo.pie[1])*k1+(s.z-fz)*k2
   // A qué paso va, para que mueva las piernas y no se deslice.
   bordo.postura.paso=dt>0?hypot(u-bordo.u,w-bordo.v)/dt:0
   bordo.u=u;bordo.v=w
   bordo.postura.peso=suave((t-.25)/.75)
   if(!bordo.meta&&t<=0)bordo.silla=bordo.postura=bordo.pie=null
   ;[x,z]=mundo(q,cuerpo,bordo.u,bordo.v)
   // Lo que siente en la silla: cuánto arranca o frena el bus hacia donde mira (`empuje`) y hacia su derecha
   // (`costado`), en m/s² y suavizado. Y de vez en cuando mira un rato por la ventana, si la tiene a un lado.
   const o=bordo.postura
   if(o&&dt>0){
    // Sólo ya sentado: mientras llega a la silla, lo que se mueve es él.
    const quieto=t>=1,vx=quieto?(x-p.x)/dt:NaN,vz=(z-p.z)/dt,A=b+s.a
    if(!quieto){const k=Math.min(1,dt*6);o.empuje-=o.empuje*k;o.costado-=o.costado*k}
    else if(o.vx===o.vx&&hypot(vx,vz)<45){
     const ax=(vx-o.vx)/dt,az=(vz-o.vz)/dt,k=1-Math.exp(-dt*2.5)
     o.empuje+=(max(-4,Math.min(4,ax*sin(A)-az*cos(A)))-o.empuje)*k
     o.costado+=(max(-4,Math.min(4,ax*cos(A)+az*sin(A)))-o.costado)*k
    }
    o.vx=vx;o.vz=vz;o.reloj+=dt
    // A ratos saca el celular; si no, puede que mire por la ventana.
    o.celular=quieto?suave((sin(o.reloj*.11+2)+sin(o.reloj*.17)-.3)/.5):max(0,o.celular-dt*4)
    // El sueño: guarda el celular y cabecea, la cabeza se le va cayendo despacio y la levanta de un respingo.
    o.sueño=quieto?suave((o.reloj-o.vigilia-SUEÑO_DESDE)/SUEÑO_LLENO):0
    const f=o.reloj*.19%1
    o.cabeceo=o.sueño*(f<.82?suave(f/.82):1-suave((f-.82)/.18))
    o.celular*=1-o.sueño
    o.mirar=(1-o.sueño)*(1-o.celular)*.6*Math.sign(s.x)*cos(s.a)*suave((sin(o.reloj*.23)+sin(o.reloj*.37+1.3)-1.1)/.6)
   }
  }
  p.x=x;p.z=z;p.a+=giro;bordo.a=b
 }
 // Silla más cercana al jugador en su cuerpo del bus, o null. `ocupada(i)` dice
 // si en la silla i de sillasBus ya va alguien.
 function sillaCerca(ocupada){
  if(!bordo||bordo.silla)return null
  let mejor=null,dm=ALCANCE_SILLA
  for(let i=0;i<sillasBus.length;i++){
   const s=sillasBus[i]
   if(s.cuerpo!==bordo.cuerpo||ocupada?.(i))continue
   const d=hypot(s.x-bordo.u,s.z-bordo.v)
   if(d<dm){dm=d;mejor=s}
  }
  for(const s of pisoFuelle){
   if(s.cuerpo!==bordo.cuerpo)continue
   const d=hypot(s.x-bordo.u,s.z-bordo.v)
   if(d<dm){dm=d;mejor=s}
  }
  return mejor
 }
 // Sienta al jugador en la silla libre más cercana, o en el piso del fuelle: llevar() lo va acercando y bajando. Devuelve su índice en sillasBus, o -1.
 function sentar(ocupada){
  const s=sillaCerca(ocupada)
  if(!s)return -1
  Object.assign(bordo,{silla:s,pie:[bordo.u,bordo.v],avance:0,meta:1,postura:{a:0,alto:s.alto??ALTO_ASIENTO,silla:s,peso:0,paso:0,empuje:0,costado:0,mirar:0,celular:0,sueño:0,cabeceo:0,vigilia:0,reloj:0,vx:NaN,vz:0}})
  const i=sillasBus.indexOf(s)
  return i<0?sillasBus.length+pisoFuelle.indexOf(s):i
 }
 // De pie otra vez: donde estaba antes de sentarse o, si ya hay algo ahí, en
 // el punto libre más cercano a la silla. Devuelve false si no hay dónde pararse.
 // Sigue contando como sentado hasta que llevar() lo deja de pie.
 function levantar(){
  const s=bordo?.silla
  if(!s)return false
  if(!bordo.meta)return true
  let sitio=libreBus(s.cuerpo,...bordo.pie,.27)?bordo.pie:null
  for(let r=.45;!sitio&&r<1.6;r+=.15)for(let k=0;k<12;k++){
   const a=s.a+k*Math.PI/6,x=s.x+r*sin(a),z=s.z-r*cos(a)
   if(libreBus(s.cuerpo,x,z,.27)){sitio=[x,z];break}
  }
  if(!sitio)return false
  bordo.pie=sitio;bordo.meta=0
  return true
 }
 // La cámara cabe en todo el salón: pasa sobre las sillas y las barandas,
 // pero no atraviesa la carrocería. 0 libre, 1 ocupado.
 function camara(x,z,r){
  const {q}=bordo,cuerpo=cuerpoDe(q,x,z),[u,v]=local(q,cuerpo,x,z),c=cuerposBus[cuerpo]
  return u-r>=c.x0&&u+r<=c.x1&&(cuerpo?v+r<=c.z1:v-r>=c.z0)?0:1
 }
 // Desnivel del piso del bus sobre el MDT en el punto del jugador.
 function nivel(altura,x,z){
  const {q,cuerpo}=bordo,g=q.modelo.grupo,[,v]=local(q,cuerpo,x,z)
  return g.position.y+PISO_BUS-v*sin(g.rotation.x)-altura(x,z)
 }
 function letrero(){
  const {q}=bordo,r=servicio(q),s=q.r.paradas[q.indice-(q.p>0?1:0)]??(r===q.r?null:r.paradas[0])
  return (r.ruta?r.ruta+' · ':'')+r.destino+(s?(q.p>0?' · ':' · Próxima: ')+s.nombre:' · Última parada')
 }
 // Lo que muestra el tablero: la parada actual o la próxima, y las que siguen.
 let hoja=null
 function itinerario(){
  if(!bordo)return hoja=null
  const {q}=bordo,en=q.p>0,i=q.indice-(en?1:0),r=servicio(q)
  if(hoja?.r!==r||hoja.i!==i||hoja.en!==en){
   const vienen=q.r.paradas.slice(i)
   if(r!==q.r)vienen.push(...r.paradas)
   hoja={r,i,en,ruta:r.ruta,destino:r.destino,paradas:vienen.slice(0,4).map(s=>s.nombre),faltan:max(0,vienen.length-(en?1:0))}
  }
  return hoja
 }
 return {camara,altoSalon:TECHO_BUS-PISO_BUS-.2,
  arrastrar(v){const [x,z,a]=arrastre;arrastre.fill(0);v[0]=x;v[1]=z;v[2]=a;return v},
  libre,revisar,llevar,nivel,letrero,itinerario,soltar(){bordo=null},vano,mundo,local,
  // Se espabila: el sueño vuelve a empezar de cero.
  despertar(){const o=bordo?.postura;if(o)o.vigilia=o.reloj},
  sillaCerca,sentar,levantar,
  // Sentado, sentándose o levantándose: rumbo de la silla en el mundo, altura de la cadera sentada y `peso`,
  // de 0 de pie a 1 sentado. null si va de pie.
  get sentado(){
   const s=bordo?.silla
   if(!s)return null
   bordo.postura.a=rumbo(bordo.q,s.cuerpo)+s.a
   return bordo.postura
  },
  get bus(){return bordo?.q??null},
  enCabina:()=>!!bordo&&bordo.cuerpo===0&&hypot(bordo.u,bordo.v+8.75)<.85}
}
