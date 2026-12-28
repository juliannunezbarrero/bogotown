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
// si alguien le llega por detrás. (px,pz) es de dónde viene. Con `nivel` se mira solo a la gente que va a esa altura.
export function chocaCuerpo(x,z,r,px,pz,nivel=null){
 if(cierre.conos&&nivel===null)for(const c of cierre.conos){
  const dx=x-c.x,dz=z-c.z
  if(dx*dx+dz*dz<(r+.17)**2&&dx*dx+dz*dz<(px-c.x)**2+(pz-c.z)**2)return true
 }
 if(cierre.gente)for(const q of cierre.gente){
  if(!q.vivo||nivel!==null&&Math.abs((q.desnivel||0)-nivel)>2)continue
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
