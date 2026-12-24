// La cámara virtual tiene el ojo simétrico respecto al plano del cristal.
// Un marco de fachada fija la proyección aunque el jugador gire la cabeza.
export function camaraEspejo(T,camera,renderer,copia){
 const virtual=camera.clone(),dir=new T.Vector3(),mirar=new T.Vector3(),corte=new T.Plane()
 // Capa 2: los peatones de moviles.js solo se ven en los espejos de fachada,
 // no en el cubo de entorno.
 virtual.layers.enable(2)
 const ecuacion=new T.Vector4(),q=new T.Vector4()
 function encuadrar(n,d,marco){
  const {min,max,atan2,sin,cos}=Math,p=camera.position
  // A la derecha del ojo virtual le corresponde la tangente negativa
  // del selector. Todas las esquinas quedan a distancia normal d.
  const u=n.z*p.x-n.x*p.z
  const x0=u-marco.r,x1=u-marco.l,y0=marco.b-p.y,y1=marco.h-p.y
  // Orientar por la bisectriz angular, no por el centro en metros. Incluso
  // al mirar de rasante, las cuatro esquinas quedan delante de la cámara.
  const giro=.5*(atan2(x0,d)+atan2(x1,d)),s=sin(giro),c=cos(giro)
  const z0=c*d+s*x0,z1=c*d+s*x1
  const a=min(z0,z1),b=max(z0,z1)
  const alza=.5*(atan2(y0,y0<0?a:b)+atan2(y1,y1>0?a:b))
  const v=sin(alza),w=cos(alza)
  dir.set((c*n.x-s*n.z)*w,v,(c*n.z+s*n.x)*w)
  virtual.up.set(0,1,0)
  // Proyectar las cuatro esquinas en el plano a profundidad uno.
  let l=Infinity,r=-Infinity,inferior=Infinity,superior=-Infinity
  for(let i=0;i<4;i++){
   const x=i&1?x1:x0,y=i&2?y1:y0,z=i&1?z1:z0
   const k=1/(w*z+v*y),horizontal=(c*x-s*d)*k,vertical=(w*y-v*z)*k
   l=min(l,horizontal);r=max(r,horizontal)
   inferior=min(inferior,vertical);superior=max(superior,vertical)
  }
  // Reservar espacio para la inclinación de cada hoja y los retranqueos.
  const mx=.1*(r-l)+.028,my=.1*(superior-inferior)+.028
  const t=camera.near
  virtual.projectionMatrix.makePerspective((l-mx)*t,(r+mx)*t,
   (superior+my)*t,(inferior-my)*t,t,camera.far)
 }
 function pintar(normal,constante,destino,matriz,vidrio,fraccionX=1,fraccionY=1,marco){
  const p=camera.position
  const d=normal.dot(p)+constante
  virtual.position.copy(p).addScaledVector(normal,-2*d)
  const fija=vidrio&&marco&&marco.r>marco.l&&marco.h>marco.b&&d>.023&&Math.abs(normal.y)<1e-6
  if(fija)encuadrar(normal,d,marco)
  else{
   dir.setFromMatrixColumn(camera.matrixWorld,2).negate().reflect(normal)
   virtual.up.setFromMatrixColumn(camera.matrixWorld,1).reflect(normal)
   virtual.projectionMatrix.copy(camera.projectionMatrix)
  }
  virtual.lookAt(mirar.copy(virtual.position).add(dir))
  virtual.updateMatrixWorld()
  if(vidrio){
   virtual.layers.enable(1)
   const e=virtual.projectionMatrix.elements
   // La ventana de WebGL sólo admite tamaños enteros. Proyectar en la
   // fracción exacta que corresponde a la distancia conserva la fase de
   // muestreo cuando el ancho o el alto atraviesan un píxel entero.
   const escala=fija?1:.906
   e[0]*=escala*fraccionX;e[5]*=escala*fraccionY
   e[8]=e[8]*fraccionX+1-fraccionX;e[9]=e[9]*fraccionY+1-fraccionY
   // El corte oblicuo impide ver el interior del edificio detrás del vidrio.
   corte.set(normal,constante-.023).applyMatrix4(virtual.matrixWorldInverse)
   ecuacion.set(corte.normal.x,corte.normal.y,corte.normal.z,corte.constant)
   q.set((Math.sign(ecuacion.x)+e[8])/e[0],(Math.sign(ecuacion.y)+e[9])/e[5],-1,(1+e[10])/e[14])
   ecuacion.multiplyScalar(2/ecuacion.dot(q))
   e[2]=ecuacion.x;e[6]=ecuacion.y;e[10]=ecuacion.z+1;e[14]=ecuacion.w
  }else virtual.layers.disable(1)
  virtual.projectionMatrixInverse.copy(virtual.projectionMatrix).invert()
  matriz.multiplyMatrices(virtual.projectionMatrix,virtual.matrixWorldInverse)
  renderer.setRenderTarget(destino)
  // El recorte y la matriz de reproyección ya usan la pose de este pase.
  const auto=virtual.matrixWorldAutoUpdate
  virtual.matrixWorldAutoUpdate=false
  try{renderer.render(copia,virtual)}finally{virtual.matrixWorldAutoUpdate=auto}
 }
 return pintar
}
