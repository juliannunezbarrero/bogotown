// Gente de las porterías de los conjuntos de la Carrera 9 (conjuntosNovena.js): el guarda, vecinos que conversan afuera y
// quien entra o sale. Son peatones de vida.js con guion propio: se asustan, corren y reciben daño como cualquiera.
const {atan2,cos,hypot,min,sin}=Math
// Portería: punto en la mitad del vano, rumbo hacia adentro (u,v) y medio ancho. fondo: hasta dónde se entra a pie; rampa: del portón al patio. El vano está en source/predios/cerramientos.
const N=[-.457,-.889],S=[.457,.889],E=[.889,-.457],O=[-.889,.457]
export const porterias=[
 {id:'Torre Kepler',rampa:5,p:[-2670.2,-10071.4],d:E,medio:3.5},{id:'Cubiertas azules',rampa:2,p:[-2749.4,-10002.2],d:N,medio:3},
 {id:'Cubiertas rojas',rampa:2,p:[-2696.2,-10021],d:N,medio:2.5},{id:'Casas',rampa:2.7,p:[-2749,-9968.7],d:S,medio:2.5,fondo:2.2},
 {id:'Santa Lucía',rampa:27,p:[-2695.2,-10003.1],d:S,medio:2.5},{id:'Torres curvas',rampa:16,p:[-2611.5,-9957.5],d:E,medio:4},
 {id:'Calle 189',rampa:3,p:[-2563.1,-9865.4],d:E,medio:3},{id:'Calle 188',rampa:3,p:[-2541.1,-9825.1],d:E,medio:3},
 {id:'Parqueadero',rampa:2,p:[-2602,-9903.1],d:O,medio:3,solo:true}]
// a metros hacia adentro (negativo, sobre el andén) y l metros a la derecha de quien entra.
export const en=(g,a,l)=>[g.p[0]+g.d[0]*a-g.d[1]*l,g.p[1]+g.d[1]*a+g.d[0]*l]
// Puesto del guarda y su ronda corta, la pareja que conversa y el camino de quien entra.
export const plan=g=>({guarda:[en(g,1.1,g.medio-.7),en(g,1.1,.2)],charla:g.solo?[]:[en(g,-1.3,-g.medio-1.2),en(g,-1.3,-g.medio-2.15)],
 camino:[en(g,-1.9,g.medio+9),en(g,-1.9,g.medio-1.6),en(g,.4,g.medio-1.7),en(g,g.fondo??5,g.medio-1.7)]})
const VECINOS=['mujer05','hombre12','oficinaf04','hombre07','mujer09','hombre17','mujer04','oficina06']
export function crearGente({p,llamar,despedir,bloqueo,movil=false}){
 const VER=movil?38:58,CUPO=movil?1:2,activas=new Map();let revision=0,reloj=0,turno=0
 const poner=([x,z],[X,Z],modelo,o)=>Object.assign(llamar({x,z,rumbo:atan2(X-x,Z-z),suelo:.2,modelo}),o)
 function abrir(g,i){
  const r=plan(g),a={r,gente:[],visita:null,sale:reloj+2+i%3*3},calle=en(g,-6,g.medio-.7)
  a.guarda=poner(r.guarda[0],calle,'vigilante01',{espera:true,afuera:atan2(-g.d[0],-g.d[1]),ronda:reloj+14+i*3,meta:0});a.gente.push(a.guarda)
  if(!movil&&r.charla.length)for(const k of [0,1])a.gente.push(poner(r.charla[k],r.charla[1-k],VECINOS[(i*2+k)%VECINOS.length],{espera:true,par:1+k*3.14,lado:0}))
  activas.set(g,a)
 }
 function cerrar(g){const a=activas.get(g);activas.delete(g);for(const q of a.gente)despedir(q)}
 // Avanza hacia un punto sin atravesar carros, muros ni al jugador. true al llegar.
 function ir(q,[X,Z],dt,vel=q.vel){
  const dx=X-q.x,dz=Z-q.z,d=hypot(dx,dz);if(d<.2){q.espera=true;return true}
  const s=min(d,.7),x=q.x+dx/d*s,z=q.z+dz/d*s
  q.rumbo=atan2(dx,dz)
  if(bloqueo(x,z,.2,null,true)||!p.seat&&hypot(x-p.x,z-p.z)<.6){q.espera=true;q.trabado=(q.trabado??0)+dt;return false}
  const paso=min(d,vel*dt);q.espera=false;q.trabado=0
  q.x=q.u=q.x+dx/d*paso;q.z=q.v=q.z+dz/d*paso
  return false
 }
 function guarda(q,a,dt){
  if(q.meta||reloj>q.ronda){
   if(!q.meta){q.meta=1;q.ronda=reloj+9}
   const listo=ir(q,a.r.guarda[q.meta===1?1:0],dt,.9)
   if(listo&&q.meta===1&&reloj>q.ronda)q.meta=2
   else if(listo&&q.meta===2){q.meta=0;q.ronda=reloj+18+(turno++%5)*4}
   if(!listo&&q.trabado<=3)return
   if(q.trabado>3){q.meta=0;q.ronda=reloj+20;q.trabado=0}
  }
  q.espera=true;q.rumbo=q.afuera
 }
 // Con un tiro o un estruendo cerca, los vecinos corren a resguardarse; el guarda se agacha en su puesto.
 function alerta(q,a,dt){
  const l=q.alarma
  if(q.reaccion||q===a.guarda||l.t<.2){q.espera=true;return}
  l.corre=true;l.ritmo=1.8;q.par=0
  q.huye??=hypot(a.r.camino[3][0]-p.x,a.r.camino[3][1]-p.z)>hypot(a.r.camino[0][0]-p.x,a.r.camino[0][1]-p.z)?[a.r.camino[1],a.r.camino[2],a.r.camino[3]]:[a.r.camino[1],a.r.camino[0]]
  if(q.huye.length&&(ir(q,q.huye[0],dt,q.vel*1.9*(l.cojea??1))||q.trabado>1)){q.huye.shift();q.trabado=0}
 }
 function actualizar(dt){
  reloj+=dt
  if(reloj>revision){
   revision=reloj+.5
   const cerca=porterias.map((g,i)=>({g,i,d:hypot(g.p[0]-p.x,g.p[1]-p.z)})).filter(c=>c.d<VER+14).sort((a,b)=>a.d-b.d).slice(0,CUPO)
   for(const g of [...activas.keys()])if(!cerca.some(c=>c.g===g))cerrar(g)
   for(const c of cerca)if(!activas.has(c.g)&&c.d<VER)abrir(c.g,c.i)
  }
  for(const a of activas.values()){
   for(const q of a.gente)if(q.reaccion||q.alarma)alerta(q,a,dt);else if(q===a.guarda)guarda(q,a,dt)
   const q=a.visita
   if(!q){
    if(reloj>a.sale){const k=turno++,ruta=k%2?[...a.r.camino].reverse():a.r.camino;a.visita=poner(ruta[0],ruta[1],VECINOS[(k*3+5)%VECINOS.length],{ruta,i:1});a.gente.push(a.visita)}
   }else if(!q.reaccion&&!q.alarma){
    if(q.i>=q.ruta.length||q.trabado>6){q.espera=q.sale=true;q.fuera=(q.fuera??0)+dt;if(q.fuera>.6){a.gente.splice(a.gente.indexOf(q),1);despedir(q);a.visita=null;a.sale=reloj+10+turno%4*4}}
    else if(ir(q,q.ruta[q.i],dt))q.i++
   }
  }
 }
 return {actualizar,activas}
}
let lista=false
export async function iniciar(){
 if(lista)return
 lista=true
 const [{llamarGuiado,despedirGuiado},{bloqueo},{actor},{scene,mobile}]=await Promise.all([import('./vida.js'),import('./espacio.js'),import('./control.js'),import('./render.js')])
 const g=crearGente({p:actor,llamar:llamarGuiado,despedir:despedirGuiado,bloqueo,movil:mobile})
 scene.userData.vidaNovena=g.actualizar
}
