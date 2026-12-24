// La extensión WEBGL_multi_draw no está presente en todos los navegadores.
// En su ausencia, reunir los índices visibles por cámara. Los vértices, con
// sus luces y coordenadas de textura, se suben una vez y se comparten.
export function planosPendientes({min,max},planos){
 let pendientes=0
 for(let i=0;i<6;i++){
  const {normal:{x,y,z},constant}=planos[i]
  const u=x>0,v=y>0,w=z>0
  if(x*(u?max.x:min.x)+y*(v?max.y:min.y)+z*(w?max.z:min.z)+constant<0)return -1
  if(x*(u?min.x:max.x)+y*(v?min.y:max.y)+z*(w?min.z:max.z)+constant<0)pendientes|=1<<i
 }
 return pendientes
}
export function dentro({min,max},planos,pendientes){
 while(pendientes){
  const bit=pendientes&-pendientes
  const {normal:{x,y,z},constant}=planos[31-Math.clz32(bit)]
  if(x*(x>0?max.x:min.x)+y*(y>0?max.y:min.y)+z*(z>0?max.z:min.z)+constant<0)return false
  pendientes^=bit
 }
 return true
}
export function* loteEspejo(T,geometrias,acotar,material,cerca){
 let nv=0,ni=0
 for(const g of geometrias){nv+=g.attributes.position.count;ni+=g.index.count}
 const Tipo=nv<65535?Uint16Array:Uint32Array
 const vert=new T.InterleavedBuffer(new Float32Array(nv*11),11),indices=new Tipo(ni)
 const atributos={}
 for(const [k,a] of Object.entries(geometrias[0].attributes)){
  atributos[k]=new T.InterleavedBufferAttribute(vert,a.itemSize,a.offset)
 }
 let v=0,i=0,n=0,usados=0
 const celdas=[]
 for(const g of geometrias){
  vert.array.set(g.attributes.position.data.array,v*11)
  const esfera=g.boundingSphere,tramos=acotar(g,i),caja=new T.Box3()
  const datos=g.index.array
  for(let j=0;j<datos.length;j++)indices[i++]=datos[j]+v
  v+=g.attributes.position.count
  for(const t of tramos){t.id=n++;caja.union(t.caja)}
  celdas.push({esfera,caja,tramos,limite:(cerca+esfera.radius)**2})
  usados+=datos.length
  if(usados>=8192){usados=0;yield}
 }
 const vacia=new T.BufferGeometry(),malla=new T.Mesh(vacia,material)
 malla.frustumCulled=false
 const vistas=new Map(),visibles=new Int32Array(n)
 const esfera=new T.Sphere().setFromPoints(celdas.map(c=>c.esfera.center))
 let activas=0
 const presentes=[]
 function ubicar(pos,visible,radio=cerca){
  activas=0
  if(visible)for(const c of celdas){
   const limite=radio===cerca?c.limite:(radio+c.esfera.radius)**2
   if(pos.distanceToSquared(c.esfera.center)<limite)presentes[activas++]=c
  }
  if(!activas)malla.visible=false
 }
 function preparar(cam,frustum,vp){
  malla.visible=false
  if(!activas||!cam.layers.test(malla.layers))return
  let estado=vistas.get(cam)
  if(!estado){
   estado={vp:new T.Matrix4(),presentes:[],geo:null,lista:null,cantidad:0}
   vistas.set(cam,estado)
  }
  const celdasPrevias=estado.presentes
  // Si el radio cambió pero selecciona las mismas celdas, la vista puede
  // conservar su índice. La escena y sus actores se dibujan en cada pase.
  let iguales=celdasPrevias.length===activas
  for(let j=0;iguales&&j<activas;j++)iguales=celdasPrevias[j]===presentes[j]
  if(iguales&&estado.vp.equals(vp)){
   if(estado.cantidad){malla.geometry=estado.geo;malla.visible=true}
   return
  }
  estado.vp.copy(vp)
  celdasPrevias.length=activas
  for(let j=0;j<activas;j++)celdasPrevias[j]=presentes[j]
  let cantidad=0,total=0,prefijo=0,desde=0
  const previa=estado.lista
  const planos=frustum.planes
  for(let j=0;j<activas;j++){
   const c=presentes[j]
   if(!frustum.intersectsSphere(c.esfera))continue
   // Toda caja de tramo queda dentro de la celda. Si un plano contiene
   // la celda, tampoco necesita comprobarse contra cada tramo.
   const pendientes=c.tramos.length>1?planosPendientes(c.caja,planos):63
   if(pendientes<0)continue
   for(const t of c.tramos){
    if(pendientes&&!dentro(t.caja,planos,pendientes))continue
    visibles[cantidad++]=t.id
    total+=t.fin-t.inicio
   }
  }
  if(!total){estado.cantidad=0;return}
  const comun=Math.min(cantidad,estado.cantidad)
  while(prefijo<comun&&previa[prefijo]===visibles[prefijo]){
   const t=tramos[visibles[prefijo++]]
   desde+=t.fin-t.inicio
  }
  if(!estado.geo||estado.geo.index.count<total){
   // Reservar sólo los tramos actuales al abrir esta vista. Dejar margen
   // para crecer si su encuadre empieza a contener más geometría.
   const anterior=estado.geo?.index.count??0
   if(estado.geo){estado.geo.attributes={};estado.geo.dispose()}
   const geo=new T.BufferGeometry()
   geo.attributes=atributos
   geo.boundingSphere=esfera.clone()
   const capacidad=Math.min(ni,288*Math.ceil(Math.max(total*1.1,1.45*anterior)/288))
   geo.setIndex(new T.BufferAttribute(new Tipo(capacidad),1).setUsage(T.DynamicDrawUsage))
   estado.geo=geo
   prefijo=desde=0
  }
  if(!previa||previa.length<cantidad)estado.lista=new Int32Array(Math.min(n,2**Math.ceil(Math.log2(cantidad))))
  const {geo,lista}=estado
  if(prefijo!==cantidad||cantidad!==estado.cantidad){
   const idx=geo.index
   let k=desde,hasta=cantidad
   // Si el final sigue en el mismo lugar, sus índices tampoco cambian.
   if(geo.drawRange.count===total)for(let anterior=estado.cantidad-1;
     hasta>prefijo&&anterior>=prefijo&&previa[anterior]===visibles[hasta-1];anterior--)hasta--
   for(let j=prefijo;j<hasta;){
    const inicio=tramos[visibles[j]].inicio
    let fin=tramos[visibles[j++]].fin
    while(j<hasta&&tramos[visibles[j]].inicio===fin)fin=tramos[visibles[j++]].fin
    idx.array.set(indices.subarray(inicio,fin),k);k+=fin-inicio
   }
   if(k>desde){
    // Otra cámara puede cambiar esta vista antes de que Three la suba.
    const rango=idx.updateRanges[0]
    if(rango){
     const inicio=Math.min(rango.start,desde)
     rango.count=Math.max(k,rango.start+rango.count)-inicio;rango.start=inicio
    }else idx.addUpdateRange(desde,k-desde)
    idx.needsUpdate=true
   }
   geo.setDrawRange(0,total)
   lista.set(visibles.subarray(0,cantidad));estado.cantidad=cantidad
  }
  malla.geometry=geo;malla.visible=true
 }
 const tramos=celdas.flatMap(c=>c.tramos)
 function liberar(){
  for(const v of vistas.values())v.geo?.dispose()
  vacia.dispose();vistas.clear()
 }
 return {malla,preparar,ubicar,liberar}
}
