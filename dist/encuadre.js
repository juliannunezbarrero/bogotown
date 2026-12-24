import {R,conSliders} from './nivelGrafico.js'
// Se comparte la malla original entre el sol y los reflejos. En la cámara
// principal se conserva el orden de los triángulos, incluidos los coplanares.
// Una caja que cruza cualquier borde se conserva completa.
const paso=72*3,margen=.08
// Cajas contiguas en doble precisión para conservar exactamente el margen.
// Cada grupo de 16 puede resolverse con seis planos si queda entero a un lado.
const grupo=16
function planosPendientes(cajas,k,vista){
 let estado=0
 for(let i=0;i<6;i++){
  const {normal,constant}=vista.planes[i],{x,y,z}=normal
  const a=x>0?3:0,b=y>0?4:1,c=z>0?5:2
  if(x*cajas[k+a]+y*cajas[k+b]+z*cajas[k+c]+constant<0)return -1
  if(x*cajas[k+3-a]+y*cajas[k+5-b]+z*cajas[k+7-c]+constant<0)estado|=1<<i
 }
 return estado
}
function dentro(cajas,k,vista,mascara){
 if(mascara<0)return false
 while(mascara){
  const bit=mascara&-mascara
  const {normal:{x,y,z},constant}=vista.planes[31-Math.clz32(bit)]
  if(x*cajas[k+(x>0?3:0)]+y*cajas[k+(y>0?4:1)]+z*cajas[k+(z>0?5:2)]+constant<0)return false
  mascara^=bit
 }
 return true
}
// El sol y la cámara recorren los mismos vértices. Compartir las cajas
// inmutables, manteniendo independientes la lista visible y el índice GPU.
const preparadas=new WeakMap()
function* limites(g,bloquesPorTurno){
 const pos=g.attributes.position,idx=g.index,vp=pos.version,vi=idx.version
 const anterior=preparadas.get(g)
 if(anterior&&anterior.pos===pos&&anterior.idx===idx&&anterior.vp===vp&&anterior.vi===vi)return anterior
 const indice=g.index.array,xyz=g.attributes.position.array
 const cantidad=Math.ceil(indice.length/paso)
 const cajas=new Float64Array(cantidad*6),grandes=new Float64Array(Math.ceil(cantidad/grupo)*6)
 for(let i=0;i<indice.length;i+=paso){
  if(i&&i%(bloquesPorTurno*paso)===0)yield
  const fin=Math.min(indice.length,i+paso)
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity
  for(let j=i;j<fin;j++){
   const k=indice[j]*3,x=xyz[k],y=xyz[k+1],z=xyz[k+2]
   if(x<x0)x0=x;if(x>x1)x1=x
   if(y<y0)y0=y;if(y>y1)y1=y
   if(z<z0)z0=z;if(z>z1)z1=z
  }
  const k=i/paso*6,b=Math.floor(i/paso/grupo)*6
  cajas[k]=x0-margen;cajas[k+1]=y0-margen;cajas[k+2]=z0-margen
  cajas[k+3]=x1+margen;cajas[k+4]=y1+margen;cajas[k+5]=z1+margen
  if(k%(grupo*6)===0)for(let e=0;e<6;e++)grandes[b+e]=cajas[k+e]
  else for(let e=0;e<3;e++){
   grandes[b+e]=Math.min(grandes[b+e],cajas[k+e])
   grandes[b+3+e]=Math.max(grandes[b+3+e],cajas[k+3+e])
  }
 }
 const datos={pos,idx,vp,vi,cajas,grandes,cantidad}
 preparadas.set(g,datos)
 return datos
}
export function* desglosar(T,g,bloquesPorTurno=64){
 const {idx,cajas,grandes,cantidad}=yield* limites(g,bloquesPorTurno)
 // Una máscara por grupo. Comparar también las entradas y salidas
 // completas sin comprobar otra vez los 16 bloques interiores.
 const indice=idx.array,anterior=new Uint16Array(Math.ceil(cantidad/grupo)),actual=new Uint16Array(anterior.length)
 let parcial=null
 function liberar(){
  g.removeEventListener('dispose',liberar)
  if(parcial){parcial.attributes={};parcial.dispose()}
  parcial=null
 }
 function recortar(vista,sol){
  let n=0,desde=cantidad,prefijo=0,ultimo=-1,hasta=0
  for(let j=0,k=0;j<cantidad;j+=grupo,k+=6){
   const fin=Math.min(j+grupo,cantidad)
   const camara=planosPendientes(grandes,k,vista)
   const sombra=sol&&camara!==0?planosPendientes(grandes,k,sol):-1
   const bloque=j>>4,inicio=n
   let bits=0
   if(camara===0||sombra===0){
    bits=(1<<(fin-j))-1
    ultimo=fin-1;n+=fin-j
   }else if(camara>=0||sombra>=0){
    for(let i=j;i<fin;i++)if(dentro(cajas,i*6,vista,camara)||dentro(cajas,i*6,sol,sombra)){
     bits|=1<<(i-j);ultimo=i;n++
    }
   }
   actual[bloque]=bits
   if(bits===anterior[bloque])continue
   hasta=fin
   if(desde===cantidad){
    desde=j;prefijo=inicio*paso
    let cambios=bits^anterior[bloque]
    while(!(cambios&1)){
     if(bits&1)prefijo+=paso
     cambios>>=1;bits>>=1;desde++
    }
   }
  }
  if(!n)return null
  // Evitar tocar el búfer si la malla cabe casi entera en el campo de visión.
  if(n*10>=cantidad*9)return g
  if(!parcial){
   parcial=new T.BufferGeometry()
   parcial.attributes=g.attributes
   parcial.boundingBox=g.boundingBox
   parcial.boundingSphere=g.boundingSphere
   // Largo par: ver el redondeo del tramo que se sube, más abajo.
   parcial.setIndex(new T.BufferAttribute(new indice.constructor(indice.length+(indice.length&1)),1).setUsage(T.DynamicDrawUsage))
   g.addEventListener('dispose',liberar)
   desde=prefijo=0
  }
  if(desde<cantidad){
   // Los bloques anteriores al primer cambio ya están en su lugar. No
   // perder una escritura todavía pendiente si la GPU aún no vio la malla.
   // Si entran y salen tantos índices como antes, el sufijo posterior
   // al último cambio ya está en su posición, también en la GPU.
   const cuenta=n*paso-(ultimo===cantidad-1?cantidad*paso-indice.length:0)
   if(cuenta===parcial.drawRange.count)ultimo=Math.min(ultimo,hasta-1)
   anterior.set(actual.subarray(desde>>4,Math.ceil(hasta/grupo)),desde>>4)
   const idx=parcial.index,buffer=idx.array
   let total=prefijo
   for(let i=desde;i<=ultimo;){
    const desde=i*paso
    while(i<=ultimo&&(anterior[i>>4]&(1<<(i&15))))i++
    const fin=Math.min(i*paso,indice.length)
    buffer.set(indice.subarray(desde,fin),total);total+=fin-desde
    while(i<=ultimo&&!(anterior[i>>4]&(1<<(i&15))))i++
   }
   parcial.setDrawRange(0,cuenta)
   if(total>prefijo){
    const previo=idx.updateRanges[0]
    const inicio=previo?Math.min(prefijo,previo.start):prefijo
    // Con índices de 16 bits, un tramo que no llega a múltiplo de 4 bytes
    // obliga al controlador a esperar el cuadro anterior. El que sobra no
    // se dibuja: lo acota drawRange.
    const par=total+(total&1)
    const fin=previo?Math.max(par,previo.start+previo.count):par
    idx.clearUpdateRanges();idx.addUpdateRange(inicio,fin-inicio);idx.needsUpdate=true
   }
  }
  return parcial
 }
 recortar.liberar=liberar
 return recortar
}

export function encuadre(T,scene,camera,movil=false,escritorio=false,enVuelo=null){
 const frustum=new T.Frustum(),vp=new T.Matrix4(),grupos=new Map(),ocultos=[],cambios=[]
 const anterior=new T.Matrix4(),local=new T.Frustum(),matriz=new T.Matrix4()
 let revision=0
 // Escuchar al objeto. Three r178 reutiliza el evento childremoved
 // si al liberar un sector también se quita su copia en el espejo.
 function retirar(){
  for(const item of grupos.get(this)??[]){
   cola.delete(item)
   if(item.reserva){bytes-=item.reserva;item.recorte?.liberar()}
  }
  grupos.delete(this)
  this.removeEventListener('removed',retirar)
 }
 // En escritorio mantener un presupuesto separado del índice del sol.
 // Una cámara nueva siempre puede dibujar la malla completa hasta que esté
 // listo el recorte. No construir índices durante el primer cuadro visible.
 const preparados=new WeakMap(),cola=new Set()
 let bytes=0,cita=false
 function preparar(plazo){
  cita=false
  adelantar(Math.min(.65,plazo.didTimeout?.18:plazo.timeRemaining()))
  programar()
 }
 function adelantar(ms){
  if(!cola.size)return
  const fin=performance.now()+ms
  for(const item of cola){
   if(performance.now()>=fin)break
   const n=item.g.index.array.byteLength
   if(bytes+n>12*1024*1024){cola.delete(item);continue}
   item.pasos??=desglosar(T,item.g,16)
   do{
    const paso=item.pasos.next()
    if(paso.done){
     cola.delete(item);item.pasos=null;item.recorte=paso.value;item.revision=-1
     bytes+=n;item.reserva=n
     break
    }
   }while(performance.now()<fin)
  }
 }
 function programar(){
  if(!cola.size||cita)return
  cita=true
  if(globalThis.requestIdleCallback)requestIdleCallback(preparar,{timeout:85})
  else setTimeout(()=>preparar({didTimeout:true}),8)
 }
 function acotable(g){
  const p=g.attributes.position
  return (movil||escritorio)&&g.index?.count>=(movil?1728:3456)&&p.itemSize===3&&p.array instanceof Float32Array&&!p.isInterleavedBufferAttribute&&
   !g.groups.length&&!g.drawRange.start&&g.drawRange.count===Infinity
 }
 // La primera vista de un sector puede descubrir decenas de mallas de
 // golpe. Calcular sus cajas por turnos antes de activar la cuadra.
 if(movil)scene.userData.prepararEncuadre=function*(sector){
  for(const o of sector.children)if(o.isMesh&&acotable(o.geometry)){
   preparados.set(o,yield* desglosar(T,o.geometry))
   yield
  }
 }
 function agregar(o){
  if(!o?.userData.calleFija)return
  const cajas=[]
  for(const objeto of o.isMesh?[o]:o.children){
   if(!objeto.isMesh||objeto.isInstancedMesh||objeto.isSkinnedMesh)continue
   const g=objeto.geometry,p=g.attributes.position
   if(!p)continue
   if(!g.boundingBox)g.computeBoundingBox()
   const caja=g.boundingBox.clone().expandByScalar(margen)
   const radioArbol=objeto.material?.userData?.radioArbol
   cajas.push({objeto,caja,g,radioArbol,radioSuelo:objeto.material?.userData?.radioSuelo,menudo:!!objeto.userData.menudo,acotable:acotable(g),recorte:preparados.get(objeto),resultado:g})
   preparados.delete(objeto)
  }
  if(cajas.length){
   // Solo agrupar sectores cerrados cuyos hijos ya tienen matrices locales
   // fijas. Si hay instancias u otros objetos, usar las pruebas individuales.
   if(o.userData.sectorEstatico&&cajas.length===o.children.length&&cajas.every(c=>!c.objeto.matrixAutoUpdate&&!c.objeto.children.length)){
    const limite=new T.Box3()
    for(const {caja,objeto} of cajas)limite.union(caja.clone().applyMatrix4(objeto.matrix))
    cajas.limite=limite
   }
   grupos.set(o,cajas);o.addEventListener('removed',retirar)
  }
 }
 scene.children.forEach(agregar)
 scene.addEventListener('childadded',({child})=>agregar(child))
 const solVP=new T.Matrix4(),solLocal=new T.Frustum(),solMundo=new T.Frustum()
 function excluir(sol,luz=null){
  // Un objeto fuera de pantalla puede proyectar su sombra en el andén.
  // En cuadros que refrescan el mapa se toma la unión de ambos volúmenes.
  if(luz){
   solVP.multiplyMatrices(luz.projectionMatrix,luz.matrixWorldInverse)
   solMundo.setFromProjectionMatrix(solVP)
  }
  vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  // Un lote oculto puede reaparecer después de que ya giró la cámara.
  if(!anterior.equals(vp)){anterior.copy(vp);revision++}
  frustum.setFromProjectionMatrix(vp)
  for(const [g,items] of grupos){
   if(!g.visible)continue
   if(items.limite&&!sol&&g.matrixWorld.equals(identidad)&&!frustum.intersectsBox(items.limite)){
    ocultos.push(g);g.visible=false
    continue
   }
   for(const item of items){
    const {objeto,caja}=item
    if(!objeto.visible||(sol&&!luz&&objeto.castShadow))continue
    const proyecta=luz&&objeto.castShadow
    if(proyecta||item.revision!==revision){
     item.revision=proyecta?-1:revision
     // Los tramos con letreros y las fachadas del obrero tienen matrices
     // locales. Pasar los planos a su base evita transformar cada caja.
     const f=objeto.matrixWorld.equals(identidad)?frustum:
      local.setFromProjectionMatrix(matriz.multiplyMatrices(vp,objeto.matrixWorld))
     const sombra=!proyecta?null:f===frustum?solMundo:
      solLocal.setFromProjectionMatrix(matriz.multiplyMatrices(solVP,objeto.matrixWorld))
     // La caja puede incluir varias copas que cruzan el límite. Sólo
     // descartar el lote cuando hasta la esquina más cercana quedó fuera.
     let fuera=false
     const limite=(!enVuelo?.value&&item.radioSuelo)||(conSliders&&item.radioArbol?R.copas:item.radioArbol)||(item.menudo&&enVuelo?.value?450:0)
     if(limite&&f===frustum){
      const {x,z}=camera.position
      const dx=Math.max(caja.min.x-x,0,x-caja.max.x),dz=Math.max(caja.min.z-z,0,z-caja.max.z)
      fuera=dx*dx+dz*dz>limite*limite
     }
     if((fuera||!f.intersectsBox(caja))&&!sombra?.intersectsBox(caja))item.resultado=null
     else if(escritorio&&item.acotable&&!item.recorte){
      cola.add(item);item.resultado=item.g
     }else if(item.acotable){
      if(!item.recorte){
       const pasos=desglosar(T,item.g)
       let p
       do p=pasos.next();while(!p.done)
       item.recorte=p.value
      }
      item.resultado=item.recorte(f,sombra)
     }else item.resultado=item.g
    }
    if(!item.resultado){ocultos.push(objeto);objeto.visible=false}
    else if(item.resultado!==item.g){cambios.push(item);objeto.geometry=item.resultado}
   }
  }
  if(escritorio)programar()
 }
 const identidad=new T.Matrix4()
 function restaurar(){
  for(let i=0;i<ocultos.length;i++)ocultos[i].visible=true
  for(let i=0;i<cambios.length;i++)cambios[i].objeto.geometry=cambios[i].g
  cambios.length=ocultos.length=0
 }
 return {excluir,restaurar,adelantar}
}
