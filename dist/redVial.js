// La unidad de búsqueda es el arco de llegada. Dos vehículos en el mismo
// cruce pueden tener diferentes salidas legales según por dónde llegaron.
export function redVial(datos){
 const ids=new Map(),nodos=[],arcos=[],cuadros=new Map()
 function nodo(x,z){
  const k=x*1000000+z
  if(!ids.has(k)){
   ids.set(k,nodos.length)
   nodos.push({x:x/10,z:z/10,salidas:[]})
  }
  return nodos[ids.get(k)]
 }
 function arco(a,b){
  const l=Math.hypot(b.x-a.x,b.z-a.z)
  const i=arcos.length
  arcos.push({a,b,l,u:(b.x-a.x)/l,v:(b.z-a.z)/l,inverso:-1})
  a.salidas.push(i)
  return i
 }
 const celda=(i,j)=>i*65536+j
 for(let k=0;k<datos.length;k+=5){
  const a=nodo(datos[k],datos[k+1]),b=nodo(datos[k+2],datos[k+3])
  if(a===b)continue
  const i=arco(a,b)
  if(!datos[k+4])arcos[i].inverso=arco(b,a)
  for(let x=Math.floor(Math.min(a.x,b.x)/100);x<=Math.floor(Math.max(a.x,b.x)/100);x++)
   for(let z=Math.floor(Math.min(a.z,b.z)/100);z<=Math.floor(Math.max(a.z,b.z)/100);z++){
    const clave=celda(x,z)
    if(!cuadros.has(clave))cuadros.set(clave,[])
    cuadros.get(clave).push(i)
   }
 }
 ids.clear()
 function ancla(x,z){
  let mejor=null,minimo=125**2
  for(let m=Math.floor((x-125)/100);m<=Math.floor((x+125)/100);m++)
   for(let n=Math.floor((z-125)/100);n<=Math.floor((z+125)/100);n++){
    const lista=cuadros.get(celda(m,n))
    if(!lista)continue
    for(const i of lista){
     const {a,u,v,l}=arcos[i],t=Math.min(l,Math.max(0,(x-a.x)*u+(z-a.z)*v))
     const X=a.x+t*u,Z=a.z+t*v,d=(x-X)**2+(z-Z)**2
     if(d<minimo){minimo=d;mejor={x:X,z:Z,i,t}}
    }
   }
  return mejor
 }
 // La misma regla que giroLegal en transito.js: no devolvernos sobre el
 // tramo de entrada ni tomar un enlace con un ángulo mayor al admisible.
 const permitido=(s,t)=>s.a!==t.b&&s.u*t.u+s.v*t.v>=-.22
 const coste=new Float64Array(arcos.length),padre=new Int32Array(arcos.length)
 return function ruta(x,z,X,Z,rumbo){
  const a=ancla(x,z),b=ancla(X,Z)
  if(!a||!b)return []
  const origen=arcos[a.i],meta=arcos[b.i]
  const inicio=a.t<.001?origen.a:a.t>origen.l-.001?origen.b:null
  const fin=b.t<.001?meta.a:b.t>meta.l-.001?meta.b:null
  const puntos=[[a.x,a.z]]
  const frente=Number.isFinite(rumbo)?Math.sin(rumbo):0,lado=Number.isFinite(rumbo)?-Math.cos(rumbo):0
  const alineado=s=>s.u*frente+s.v*lado>=-.22
  const directo=a.i===b.i&&(a.t<=b.t?origen.inverso<0||alineado(origen):origen.inverso>=0&&alineado(arcos[origen.inverso]))
  const salida=inicio===meta.a&&alineado(meta)||
   inicio===meta.b&&meta.inverso>=0&&alineado(arcos[meta.inverso])
  if(!directo&&!salida&&!(inicio&&inicio===fin)){
   coste.fill(Infinity)
   const cola=[]
   function poner(i,d,p){
    if(d>=coste[i])return
    coste[i]=d;padre[i]=p
    const destino=arcos[i].b,q={i,d,f:d+Math.hypot(destino.x-b.x,destino.z-b.z)}
    let k=cola.length
    while(k>0){
     const j=(k-1)>>1
     if(cola[j].f<=q.f)break
     cola[k]=cola[j];k=j
    }
    cola[k]=q
   }
   if(inicio){
    for(const i of inicio.salidas)if(alineado(arcos[i]))poner(i,arcos[i].l,-1)
   }else{
    if(origen.inverso<0||alineado(origen))poner(a.i,origen.l-a.t,-1)
    if(origen.inverso>=0&&alineado(arcos[origen.inverso]))poner(origen.inverso,a.t,-1)
   }
   let ultimoArco=-1
   while(cola.length){
    const {i,d}=cola[0],ultimo=cola.pop()
    if(cola.length){
     let k=0
     while(2*k+1<cola.length){
      let j=2*k+1
      if(j+1<cola.length&&cola[j+1].f<cola[j].f)j++
      if(cola[j].f>=ultimo.f)break
      cola[k]=cola[j];k=j
     }
     cola[k]=ultimo
    }
    if(d!==coste[i])continue
    const s=arcos[i]
    if(fin?s.b===fin:(s.b===meta.a&&permitido(s,meta))||
      (s.b===meta.b&&meta.inverso>=0&&permitido(s,arcos[meta.inverso]))){
     ultimoArco=i;break
    }
    for(const j of s.b.salidas){
     const t=arcos[j]
     if(permitido(s,t))poner(j,d+t.l,i)
    }
   }
   if(ultimoArco<0)return []
   const vuelta=[]
   for(let j=ultimoArco;j!==-1;j=padre[j])vuelta.push(arcos[j].b)
   for(let j=vuelta.length-1;j>=0;j--)puntos.push([vuelta[j].x,vuelta[j].z])
  }
  puntos.push([b.x,b.z])
  return puntos.filter(([u,v],i)=>!i||Math.hypot(u-puntos[i-1][0],v-puntos[i-1][1])>.001)
 }
}
async function cargar(){
 const r=await fetch('./ciudad/rutasGPS.bin?v=1')
 if(!r.ok)throw Error('Red vial HTTP '+r.status)
 const flujo=r.body.pipeThrough(new DecompressionStream('gzip'))
 return redVial(new Int32Array(await new Response(flujo).arrayBuffer()))
}
if(typeof WorkerGlobalScope!=='undefined'){
 const listo=cargar()
 self.onmessage=async({data})=>{
  try{const ruta=await listo;self.postMessage({id:data.id,puntos:ruta(data.x,data.z,data.X,data.Z,data.rumbo)})}
  catch{self.postMessage({id:data.id,puntos:[]})}
 }
}
