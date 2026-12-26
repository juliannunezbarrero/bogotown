// Dos huesos hasta un punto, doblando hacia donde señala la guía.
const {acos,cos,sin,abs,max,min}=Math

export function crearAlcance(T){
 const nuevo=()=>new T.Vector3()
 const raiz=nuevo(),codo=nuevo(),punta=nuevo(),dir=nuevo(),lado=nuevo(),medio=nuevo(),fin=nuevo(),actual=nuevo(),deseado=nuevo()
 const giro=new T.Quaternion(),padre=new T.Quaternion()
 function girar(hueso,desde,hacia){
  giro.setFromUnitVectors(actual.copy(desde).normalize(),deseado.copy(hacia).normalize())
  hueso.parent.getWorldQuaternion(padre)
  hueso.quaternion.premultiply(padre).premultiply(giro).premultiply(padre.invert())
  hueso.updateMatrixWorld(true)
 }
 return function alcanzar(a,b,c,destino,hacia){
  a.getWorldPosition(raiz);b.getWorldPosition(codo);c.getWorldPosition(punta)
  const A=raiz.distanceTo(codo),B=codo.distanceTo(punta)
  dir.subVectors(destino,raiz)
  const d=max(abs(A-B)+.001,min(A+B-.001,dir.length()))
  dir.normalize()
  lado.copy(hacia).addScaledVector(dir,-hacia.dot(dir)).normalize()
  const angulo=acos(max(-1,min(1,(A*A+d*d-B*B)/(2*A*d))))
  medio.copy(raiz).addScaledVector(dir,A*cos(angulo)).addScaledVector(lado,A*sin(angulo))
  fin.copy(raiz).addScaledVector(dir,d)
  girar(a,codo.sub(raiz),medio.sub(raiz))
  b.getWorldPosition(codo);c.getWorldPosition(punta)
  girar(b,punta.sub(codo),fin.sub(codo))
 }
}
