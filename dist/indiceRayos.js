// Tanto el Worker como el respaldo reciben las mismas operaciones.
// La función es autónoma para empaquetarla con el constructor del BVH.
export function iniciarIndice(self,construirBVH){
 // Cada alta llega ya en coordenadas de la ciudad. Conservar únicamente
 // los 12 campos del triángulo y cuatro datos para la selección espacial.
 const bloques=new Map()
 const paso=16
 const cuadrado=(x,z)=>x*x+z*z
 const conteos=new Uint32Array(2048)
 let pesos=new Float32Array(0),bits=new Uint32Array(pesos.buffer)

 function compactar(datos,indices){
  const caras=new Float32Array(Math.floor(indices.length/3)*paso)
  let n=0,x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
  for(let i=0;i+2<indices.length;i+=3){
   const a=indices[i]*11,b=indices[i+1]*11,c=indices[i+2]*11
   const tipo=datos[a+8]
   // Fuera las copas de hojas, asfalto, andenes y atlas con recorte alfa.
   // Los sólidos sin UV son importantes en puertas, columnas y antepechos.
   if(tipo!==0&&tipo!==4&&tipo!==7&&tipo!==8&&tipo!==11)continue
   const ax=datos[a],ay=datos[a+1],az=datos[a+2]
   const bx=datos[b],by=datos[b+1],bz=datos[b+2]
   const cx=datos[c],cy=datos[c+1],cz=datos[c+2]
   const ux=bx-ax,uy=by-ay,uz=bz-az,vx=cx-ax,vy=cy-ay,vz=cz-az
   const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
   const vertical=nx*nx+nz*nz,area2=vertical+ny*ny
   // area2 es el cuadrado del doble del área. Conservar más detalle
   // en cristales y perfiles. El suelo ya llega en una capa separada.
   const minimo=tipo===0?.08:tipo===8?.015:.025
   if(!(area2>=4*minimo*minimo))continue
   if(tipo===0&&vertical<.04*area2&&(ny>0||area2<.16))continue
   const x=(ax+bx+cx)/3,z=(az+bz+cz)/3
   const r=Math.sqrt(Math.max(cuadrado(ax-x,az-z),cuadrado(bx-x,bz-z),cuadrado(cx-x,cz-z)))
   const peso=tipo===8?2:tipo===7?1.4:tipo===4?1.15:1
   const rojo=(datos[a+3]+datos[b+3]+datos[c+3])/3
   caras[n]=ax;caras[n+1]=ay;caras[n+2]=az
   caras[n+3]=tipo*4+Math.max(0,Math.min(3.99,rojo))
   caras[n+4]=bx;caras[n+5]=by;caras[n+6]=bz
   caras[n+7]=(datos[a+4]+datos[b+4]+datos[c+4])/3
   caras[n+8]=cx;caras[n+9]=cy;caras[n+10]=cz
   caras[n+11]=(datos[a+5]+datos[b+5]+datos[c+5])/3
   caras[n+12]=x;caras[n+13]=z;caras[n+14]=r
   caras[n+15]=peso*Math.sqrt(vertical+.16*ny*ny)
   n+=paso
   x0=Math.min(x0,ax,bx,cx);x1=Math.max(x1,ax,bx,cx)
   z0=Math.min(z0,az,bz,cz);z1=Math.max(z1,az,bz,cz)
  }
  if(!n)return null
  return {caras:n===caras.length?caras:caras.slice(0,n),x0,z0,x1,z1}
 }

 function distanciaLado(ax,az,bx,bz){
  const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz
  const t=l?Math.max(0,Math.min(1,-(ax*dx+az*dz)/l)):0
  return cuadrado(ax+t*dx,az+t*dz)
 }
 // Una fachada larga puede atravesar el círculo aunque su centro y los
 // tres vértices queden fuera. Las paredes verticales proyectan segmentos.
 function distanciaCara(f,i,x,z){
  const ax=f[i]-x,az=f[i+2]-z,bx=f[i+4]-x,bz=f[i+6]-z,cx=f[i+8]-x,cz=f[i+10]-z
  const ab=ax*bz-az*bx,bc=bx*cz-bz*cx,ca=cx*az-cz*ax
  if((ab>0&&bc>0&&ca>0)||(ab<0&&bc<0&&ca<0))return 0
  return Math.min(distanciaLado(ax,az,bx,bz),distanciaLado(bx,bz,cx,cz),distanciaLado(cx,cz,ax,az))
 }

 function seleccionar(x,z,radio,maximo){
  const cercanos=[],r2=radio*radio
  let capacidad=0
  for(const {caras,x0,z0,x1,z1} of bloques.values()){
   if(cuadrado(Math.max(0,x0-x,x-x1),Math.max(0,z0-z,z-z1))>r2)continue
   cercanos.push(caras)
   capacidad+=caras.length/paso
  }
  // El índice se reconstruye con frecuencia al recorrer la ciudad. Las
  // dos vistas comparten una reserva reutilizable del hilo auxiliar.
  const reserva=pesos.length
  if(capacidad>reserva||capacidad*2<reserva){
   pesos=new Float32Array(capacidad>reserva?Math.max(capacidad,Math.ceil(reserva*1.25)):capacidad)
   bits=new Uint32Array(pesos.buffer)
  }else pesos.fill(0,0,capacidad)
  let j=0,cantidad=0
  for(const f of cercanos)for(let i=0;i<f.length;i+=paso,j++){
   const r=f[i+14]
   let d2=cuadrado(f[i+12]-x,f[i+13]-z)
   if(d2>(radio+r+.001)**2)continue
   if(d2>r2||r>4)d2=distanciaCara(f,i,x,z)
   if(d2>r2)continue
   // Área aparente con un mínimo de distancia para que los perfiles
   // junto al jugador no desplacen la silueta de edificios completos.
   pesos[j]=f[i+15]/(144+d2)
   cantidad++
  }
  const total=Math.min(cantidad,Math.max(0,Math.floor(maximo)))
  const salida=new Float32Array(total*12)
  if(!total)return salida
  // El patrón binario ordena los Float32 no negativos igual que su valor.
  // Tres histogramas bastan para hallar el peso exacto y cuántos de sus
  // empates entran en el cupo. El segundo recorrido mantiene el orden.
  let umbral=0,empates=0
  if(cantidad>total){
   empates=total
   let mascara=0
   for(let salto=22;salto>=0;salto-=11){
    conteos.fill(0)
    for(let i=0;i<capacidad;i++){
     const valor=bits[i]
     if((valor&mascara)===umbral)conteos[(valor>>>salto)&2047]++
    }
    let intervalo=2047
    while(empates>conteos[intervalo])empates-=conteos[intervalo--]
    umbral|=intervalo<<salto
    mascara|=2047<<salto
   }
  }
  let n=0
  j=0
  for(const f of cercanos)for(let i=0;i<f.length;i+=paso,j++){
   const p=bits[j]
   if(!p||p<umbral||(p===umbral&&empates--<=0))continue
   for(let k=0;k<12;k++)salida[n++]=f[i+k]
  }
  return salida
 }

 self.onmessage=({data})=>{
  const {tipo,id}=data
  if(tipo==='alta'||tipo==='altas'){
   for(const {id,datos,indices} of tipo==='alta'?[data]:data.lista){
    const bloque=compactar(datos,indices)
    if(bloque)bloques.set(id,bloque)
    else bloques.delete(id)
   }
  }else if(tipo==='baja')bloques.delete(id)
  else if(tipo==='construir'){
   const {x,z,radio,maximo,version,textura}=data
   const triangulos=seleccionar(x,z,radio,maximo)
   // El árbol conserva su longitud lógica. Si el hilo principal va a
   // usarlo como imagen, el búfer incluye las filas completas del destino.
   const dimensionar=textura?longitud=>{
    const fila=4*textura.ancho,alto=Math.max(1,Math.ceil(longitud/fila)),actual=textura.alto
    return fila*(actual>=alto&&actual<=Math.max(32,alto*2)?actual:Math.ceil(alto/16)*16)
   }:null
   const bvh=construirBVH(triangulos,x,z,dimensionar)
   self.postMessage({bvh,version,total:triangulos.length/12,x,z},[bvh.buffer])
  }
 }
}
