// Calzadas cerradas a los motores (ciclovia.js). Con todo abierto `dentro` es null y preguntar cuesta una comparación.
// dentro(x,z): la calzada cerrada, sin contar los cruces por donde sí pasan carros. rutas: circuitos del núcleo suspendidos.
// solidos: vallas y puestos cerca del jugador, {x,z,r} o {x,z,X,Z,r}.
// pasos: cruces cercanos donde el guardián da paso a la gente, {x,z,u,v,medio,semi,pare}; con pare, los motores esperan.
export const cierre={dentro:null,rutas:null,solidos:null,pasos:null,conos:null,gente:null,revision:0}
export function cerrarCalzadas(dentro,rutas=null,solidos=null,pasos=null){cierre.pasos=pasos;cierre.dentro=dentro;if(!dentro)cierre.conos=cierre.gente=null;cierre.rutas=rutas;cierre.solidos=solidos;cierre.revision++}
export function tocaSolido(x,z,r){
 for(const s of cierre.solidos){
  const dx=x-s.x,dz=z-s.z,R=s.r+r
  if(s.X===undefined){if(dx*dx+dz*dz<R*R)return true;continue}
  const u=s.X-s.x,v=s.Z-s.z,t=Math.max(0,Math.min(1,(dx*u+dz*v)/(u*u+v*v||1)))
  if((dx-t*u)**2+(dz-t*v)**2<R*R)return true
 }
 return false
}
// Metros desde el morro (a `largo` del centro) hasta donde debe parar un motor con rumbo (u,v). Infinity si nadie cruza.
// Con `todos` mide también los cruces abiertos a los carros. `hallado.paso` es el cruce medido.
export const hallado={paso:null}
export function esperaPaso(x,z,u,v,largo,todos=false){
 let d=Infinity
 hallado.paso=null
 if(cierre.pasos)for(const c of cierre.pasos){
  if(!c.pare&&!todos||Math.abs(u*c.u+v*c.v)>.64)continue
  const dx=c.x-x,dz=c.z-z,f=dx*u+dz*v-c.medio-2.2-largo
  if(f>-.55&&f<55&&f<d&&Math.abs(dx*v-dz*u)<c.semi){d=f;hallado.paso=c}
 }
 return d
}
// El jugador, a pie o en bicicleta, no atraviesa conos ni gente. Sólo frena a quien se acerca: nadie queda atrapado
// si alguien le llega por detrás. (px,pz) es de dónde viene.
export function chocaCuerpo(x,z,r,px,pz){
 if(cierre.conos)for(const c of cierre.conos){
  const dx=x-c.x,dz=z-c.z
  if(dx*dx+dz*dz<(r+.17)**2&&dx*dx+dz*dz<(px-c.x)**2+(pz-c.z)**2)return true
 }
 if(cierre.gente)for(const q of cierre.gente){
  if(!q.vivo)continue
  const dx=x-q.x,dz=z-q.z
  if(dx*dx+dz*dz>4)continue
  // Una bicicleta es larga: se mide hasta la línea entre las dos ruedas.
  const bici=q.clase==='bici'||q.clase==='biciNino'||q.clase==='biciSilla',l=bici?.72:0,R=r+(bici?.2:.24),u=Math.sin(q.a),v=-Math.cos(q.a)
  const lejos=(X,Z)=>{const t=Math.max(-l,Math.min(l,X*u+Z*v));return (X-t*u)**2+(Z-t*v)**2}
  const d=lejos(dx,dz)
  if(d<R*R&&d<lejos(px-q.x,pz-q.z))return true
 }
 return false
}
// Pasos a nivel con el tren encima o por llegar. Los llena trenNovena.js; los miran los carros, las motos y las
// bicicletas (movilidad.js) y la gente de a pie (vida.js). Sin tren cerca la lista está vacía y no cuesta nada.
// Cada paso: centro (x,z), rumbo de la vía (u,v), `semi`, medio ancho del cruce a lo largo de la vía, y `cerrado`.
export const pasosTren=[]
const RAYA=4.2 // de los rieles a la trompa del que espera: antes del brazo de la talanquera
// Metros que le faltan a quien va hacia (u,v) para llegar a la raya de un paso cerrado; con `todos`, también si está abierto.
export const LIBRE=6.4 // de la raya a donde ya no estorba la cola, al otro lado
export function esperaTren(x,z,u,v,largo,todos=false){
 let d=Infinity
 for(const c of pasosTren){
  if(!c.cerrado&&!todos)continue
  const nx=-c.v,nz=c.u,de=u*nx+v*nz
  if(Math.abs(de)<.5)continue
  const f=((c.x-x)*nx+(c.z-z)*nz)/de
  if(f<=0||f>70||Math.abs((x+u*f-c.x)*c.u+(z+v*f-c.z)*c.v)>c.semi)continue
  const falta=f-RAYA/Math.abs(de)-largo
  if(falta>-.55&&falta<d)d=falta
 }
 return d
}
// Quien va de (x,z) a (X,Z) entraría a los rieles. El que ya está adentro sigue y sale.
export function entraAlTren(x,z,X,Z){
 for(const c of pasosTren){
  if(!c.cerrado||Math.abs((x-c.x)*c.u+(z-c.z)*c.v)>c.semi+8)continue
  const a=Math.abs((z-c.z)*c.u-(x-c.x)*c.v),b=Math.abs((Z-c.z)*c.u-(X-c.x)*c.v)
  if(a>2.1&&b<3.3&&b<a)return true
 }
 return false
}
// Postes, señales, bolardos y canecas del andén (arborizacion.js) para la gente que camina: los rodea al elegir su línea
// y no se para dentro. Carros y jugador siguen pasando como siempre.
const casillas=new Map(),clave=(x,z)=>Math.floor(x/8)*65536+Math.floor(z/8),RADIO=.16,MAYOR=.6
export const cambios=[] // sectores que estrenaron postes y cuyas rutas hay que revisar
/** Pone los postes de un sector y devuelve cómo quitarlos. */
export function ponerPostes(lista){
 const mios=lista.map(([x,z,r=RADIO])=>({x,z,r}))
 for(const p of mios){const k=clave(p.x,p.z),l=casillas.get(k);if(l)l.push(p);else casillas.set(k,[p])}
 if(mios.length)cambios.push(mios)
 return ()=>{
  for(const p of mios.splice(0)){
   const k=clave(p.x,p.z),l=casillas.get(k),i=l?.indexOf(p)??-1
   if(i>=0)l.splice(i,1)
   if(l&&!l.length)casillas.delete(k)
  }
 }
}
export function tocaPoste(x,z,r){
 const R=r+MAYOR
 for(let i=Math.floor((x-R)/8);i<=Math.floor((x+R)/8);i++)for(let j=Math.floor((z-R)/8);j<=Math.floor((z+R)/8);j++){
  const l=casillas.get(i*65536+j)
  if(l)for(const p of l)if((p.x-x)**2+(p.z-z)**2<(r+p.r)**2)return true
 }
 return false
}
