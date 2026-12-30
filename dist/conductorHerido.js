// Quien va al volante también recibe los disparos que entran a la cabina: herido, acelera; muerto, el carro se queda
// donde está con él encima del timón.
const {min,max}=Math
let rayo,caja,inversa,desde,hasta,punto
/** Fracción del tramo donde la bala le da al conductor visible de c, o null. */
export function tocarConductor(T,c,x,y,z,tx,ty,tz){
 const m=c.persona
 if(!m?.visible||c.caido||!m.geometry)return null
 rayo??=new T.Ray();caja??=new T.Box3();inversa??=new T.Matrix4();desde??=new T.Vector3();hasta??=new T.Vector3();punto??=new T.Vector3()
 if(!m.geometry.boundingBox)m.geometry.computeBoundingBox()
 c.obj.updateWorldMatrix(true,false)
 inversa.copy(c.obj.matrixWorld).invert()
 desde.set(x,y,z).applyMatrix4(inversa);hasta.set(tx,ty,tz).applyMatrix4(inversa)
 const L=desde.distanceTo(hasta);if(L<1e-6)return null
 caja.copy(m.geometry.boundingBox).expandByScalar(.03)
 rayo.origin.copy(desde);rayo.direction.copy(hasta).sub(desde).divideScalar(L)
 if(!rayo.intersectBox(caja,punto))return null
 const t=punto.distanceTo(desde)/L
 if(t>1)return null
 const alto=(punto.y-caja.min.y)/max(.1,caja.max.y-caja.min.y)
 return {t,cabeza:alto>.72}
}
/** Devuelve el delito, como los peatones. `ahora`: reloj del tráfico. */
export function herirConductor(c,danio,ahora){
 if(c.caido||!(danio>0))return
 const primera=(c.saludConductor??100)===100
 c.saludConductor=max(0,min(100,c.saludConductor??100)-danio)
 if(c.saludConductor===0){
  // tomado: sin conductor que lo mueva. caido: el cuerpo sigue en el puesto.
  c.caido=c.tomado=c.desplazado=true;c.inclinar=inclinar;c.marcha=0;c.huye=0
  return 'bajaPeaton'
 }
 c.huye=ahora+14
 return primera?'peaton':'herida'
}
/** El cuerpo se va sobre el timón. */
export function inclinar(T,c,caido){
 const m=c.persona
 if(!m||!!m.userData.caido===!!caido)return false
 m.userData.caido=!!caido
 if(caido){
  if(!m.geometry.boundingBox)m.geometry.computeBoundingBox()
  const b=m.geometry.boundingBox,y=b.min.y+.12,z=b.max.z-.15
  m.matrix.makeTranslation(0,y,z).multiply(new T.Matrix4().makeRotationX(-.42)).multiply(new T.Matrix4().makeRotationZ(.16)).multiply(new T.Matrix4().makeTranslation(0,-y,-z))
 }else m.matrix.identity()
 m.matrixWorldNeedsUpdate=true
 return true
}
