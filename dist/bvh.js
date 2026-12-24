// Construcción local en el Worker. No se reordena la malla de la ciudad.
// Cada vértice ocupa un texel RGBA32F. W es opaco para el constructor.
export function construirBVH(triangulos,x=0,z=0,dimensionar=null){
 if(!(triangulos instanceof Float32Array)||triangulos.length%12)
  throw new TypeError('Se requieren tres vértices de cuatro componentes por triángulo')
 const total=triangulos.length/12
 if(!total)return new Float32Array(dimensionar?.(0)??0).subarray(0,0)
 const {min,max}=Math
 const cajas=new Float32Array(9*total),orden=new Uint32Array(total)
 for(let i=0,p=0,j=0;i<total;i++,p+=12,j+=9){
  orden[i]=j
  for(let eje=0;eje<3;eje++){
   const a=triangulos[p+eje],b=triangulos[p+4+eje],c=triangulos[p+8+eje]
   const lo=min(a,b,c),hi=max(a,b,c)
   if(!Number.isFinite(lo+hi))throw new RangeError('Posición no finita en la malla')
   cajas[j+eje]=lo;cajas[j+3+eje]=hi;cajas[j+6+eje]=(lo+hi)*.5
  }
 }

 // SAH por intervalos. Un único juego de acumuladores para todos los nodos.
 // La superficie se divide por dos en ambos lados de la comparación.
 const maxBins=16,cuentas=new Uint32Array(maxBins)
 const limites=new Float32Array(6*maxBins),izquierda=new Float64Array(maxBins)
 const proximidad=new Float64Array(maxBins)
 const minimos=new Float32Array(3),maximos=new Float32Array(3)
 // Un rayo reflejado suele regresar hacia la calle del observador. Visitar
 // primero ese lado permite podar antes las cajas tras el primer impacto.
 function distancia(x0,z0,x1,z1){
  const dx=max(0,x0-x,x-x1),dz=max(0,z0-z,z-z1)
  return dx*dx+dz*dz
 }
 function corte(desde,hasta){
  const cantidad=hasta-desde,bins=cantidad<12?4:cantidad<48?8:maxBins
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity
  for(let i=desde;i<hasta;i++){
   const k=orden[i]+6
   const x=cajas[k],y=cajas[k+1],z=cajas[k+2]
   x0=min(x0,x);y0=min(y0,y);z0=min(z0,z)
   x1=max(x1,x);y1=max(y1,y);z1=max(z1,z)
  }
  minimos[0]=x0;minimos[1]=y0;minimos[2]=z0
  maximos[0]=x1;maximos[1]=y1;maximos[2]=z1
  let mejor=Infinity,eje=-1,escala=0,separacion=0,area=0,invertir=false
  for(let e=0;e<3;e++){
   const base=minimos[e],rango=maximos[e]-base
   if(!rango)continue
   const factor=bins/rango
   cuentas.fill(0,0,bins)
   for(let i=desde;i<hasta;i++){
    const k=orden[i]
    const b=min(bins-1,((cajas[k+6+e]-base)*factor)|0),j=6*b
    if(cuentas[b]++===0){
     limites[j]=cajas[k];limites[j+1]=cajas[k+1];limites[j+2]=cajas[k+2]
     limites[j+3]=cajas[k+3];limites[j+4]=cajas[k+4];limites[j+5]=cajas[k+5]
    }else{
     limites[j]=min(limites[j],cajas[k]);limites[j+1]=min(limites[j+1],cajas[k+1]);limites[j+2]=min(limites[j+2],cajas[k+2])
     limites[j+3]=max(limites[j+3],cajas[k+3]);limites[j+4]=max(limites[j+4],cajas[k+4]);limites[j+5]=max(limites[j+5],cajas[k+5])
    }
   }
   for(let sentido=1;sentido>=-1;sentido-=2){
    let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity,n=0
    for(let b=sentido>0?0:bins-1;b>=0&&b<bins;b+=sentido){
     if(!cuentas[b])continue
     const j=6*b
     n+=cuentas[b]
     x0=min(x0,limites[j]);y0=min(y0,limites[j+1]);z0=min(z0,limites[j+2])
     x1=max(x1,limites[j+3]);y1=max(y1,limites[j+4]);z1=max(z1,limites[j+5])
     const x=x1-x0,y=y1-y0,z=z1-z0,s=x*y+x*z+y*z
     if(n===cantidad){area=s;break}
     if(sentido>0){
      // El siguiente intervalo ocupado puede no ser adyacente.
      let proximo=b+1
      while(!cuentas[proximo])proximo++
      izquierda[proximo]=s*n
      proximidad[proximo]=distancia(x0,z0,x1,z1)
     }else{
      const coste=izquierda[b]+s*n
      if(coste<mejor){
       mejor=coste;eje=e;escala=factor;separacion=b
       invertir=proximidad[b]>distancia(x0,z0,x1,z1)
      }
     }
    }
   }
  }
  // En hojas pequeñas, evitar dos pruebas de caja si apenas ahorran trabajo.
  if(cantidad<=6&&mejor+1.35*area>=cantidad*area)return 0
  const centro=desde+(cantidad>>1)
  if(eje<0||area===0)return centro
  const origen=minimos[eje]
  let i=desde,j=hasta
  while(i<j){
   const k=orden[i]
   if((cajas[k+6+eje]-origen)*escala<separacion)i++
   else{orden[i]=orden[--j];orden[j]=k}
  }
  if(i===desde||i===hasta)return centro
  return invertir?-i:i
 }

 // Registrar sólo la topología para dimensionar exactamente el búfer
 // transferible. Las hojas coincidentes y los casos extremos se bisecan.
 // Los tres bits bajos guardan la cantidad (0 si es rama) y el resto
 // señala el primer triángulo de la hoja en la tabla de permutación.
 const hojas=new Uint32Array(2*total-1)
 let nodos=0
 function dividir(desde,hasta,nivel){
  const id=nodos++,cantidad=hasta-desde
  const punto=cantidad<=3?0:nivel<32?corte(desde,hasta):cantidad<=6?0:desde+(cantidad>>1)
  if(!punto){hojas[id]=(desde<<3)|cantidad;return}
  if(punto<0){
   dividir(-punto,hasta,nivel+1)
   dividir(desde,-punto,nivel+1)
  }else{
   dividir(desde,punto,nivel+1)
   dividir(punto,hasta,nivel+1)
  }
 }
 dividir(0,total,0)
 const texeles=2*nodos+3*total
 if(texeles>16777216)throw new RangeError('Los saltos del BVH exceden la precisión de Float32')
 const longitud=4*texeles,salida=new Float32Array(dimensionar?.(longitud)??longitud)
 const fuente=new Uint32Array(triangulos.buffer,triangulos.byteOffset,triangulos.length)
 const bits=new Uint32Array(salida.buffer)
 let nodo=0,cursor=0
 function escribir(){
  const p=cursor,hoja=hojas[nodo++],n=hoja&7
  cursor+=8
  if(n){
   // Medio milímetro de margen para las fachadas de espesor cero.
   for(let e=0;e<3;e++){salida[p+e]=Infinity;salida[p+4+e]=-Infinity}
   for(let i=0;i<n;i++){
    const k=orden[(hoja>>>3)+i],inicio=k/9*12
    for(let e=0;e<3;e++){
     salida[p+e]=min(salida[p+e],cajas[k+e]-.0005)
     salida[p+4+e]=max(salida[p+4+e],cajas[k+3+e]+.0005)
    }
    for(let j=0;j<12;j++)bits[cursor++]=fuente[inicio+j]
   }
  }else{
   const a=cursor
   escribir()
   const b=cursor
   escribir()
   for(let e=0;e<3;e++){
    salida[p+e]=min(salida[a+e],salida[b+e])
    salida[p+4+e]=max(salida[a+4+e],salida[b+4+e])
   }
  }
  salida[p+3]=cursor/4
  salida[p+7]=n
 }
 escribir()
 return salida.length===longitud?salida:salida.subarray(0,longitud)
}
