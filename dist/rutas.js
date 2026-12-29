// Camino por las calles entre dos puntos. Corre en su propio hilo (lo abre guiaRuta.js) para no detener el juego.
// La red sale de source/red_rutas.mjs, que explica el formato del archivo.
const {hypot,max,min,floor,abs}=Math
const UNICO=4,SERVICIO=8,CUADRO=100
// Cuánto pesa cada metro según la clase de la vía: en carro se prefieren las avenidas, como haría un conductor.
const PESO=[1,.8,.66,.6],MENOR=.6

export function prepararRed([cruces,lista]){
 const n=cruces.length/2,nx=new Float32Array(n),nz=new Float32Array(n)
 for(let i=0,x=0,z=0;i<n;i++){x+=cruces[2*i];z+=cruces[2*i+1];nx[i]=x/10;nz[i]=z/10}
 let m=0,puntos=0
 for(let k=0;k<lista.length;k+=4+2*lista[k+3]){m++;puntos+=lista[k+3]+2}
 const a=new Int32Array(m),b=new Int32Array(m),tipo=new Uint8Array(m),largo=new Float32Array(m)
 const desde=new Int32Array(m+1),px=new Float32Array(puntos),pz=new Float32Array(puntos)
 for(let k=0,e=0,q=0,previo=0;e<m;e++){
  previo+=lista[k];a[e]=previo;b[e]=previo+lista[k+1];tipo[e]=lista[k+2]
  const medio=lista[k+3];k+=4;desde[e]=q
  px[q]=nx[a[e]];pz[q++]=nz[a[e]]
  let x=Math.round(nx[a[e]]*10),z=Math.round(nz[a[e]]*10)
  for(let i=0;i<medio;i++,k+=2){x+=lista[k];z+=lista[k+1];px[q]=x/10;pz[q++]=z/10}
  px[q]=nx[b[e]];pz[q++]=nz[b[e]];desde[e+1]=q
  for(let i=desde[e]+1;i<q;i++)largo[e]+=hypot(px[i]-px[i-1],pz[i]-pz[i-1])
 }
 // Salidas de cada cruce. Un arco es tramo*2, o tramo*2+1 cuando se recorre de b hacia a.
 const inicio=new Int32Array(n+1),arcos=new Int32Array(2*m)
 for(let e=0;e<m;e++){inicio[a[e]+1]++;inicio[b[e]+1]++}
 for(let i=0;i<n;i++)inicio[i+1]+=inicio[i]
 const pone=inicio.slice()
 for(let e=0;e<m;e++){arcos[pone[a[e]]++]=2*e;arcos[pone[b[e]]++]=2*e+1}
 const cuadros=new Map()
 for(let e=0;e<m;e++)for(let i=desde[e]+1;i<desde[e+1];i++){
  const u1=floor(max(px[i],px[i-1])/CUADRO),v1=floor(max(pz[i],pz[i-1])/CUADRO)
  for(let u=floor(min(px[i],px[i-1])/CUADRO);u<=u1;u++)for(let v=floor(min(pz[i],pz[i-1])/CUADRO);v<=v1;v++){
   const k=u+','+v
   if(!cuadros.has(k))cuadros.set(k,[])
   cuadros.get(k).push(e,i)
  }
 }
 return {n,m,nx,nz,a,b,tipo,largo,desde,px,pz,inicio,arcos,cuadros,
  costo:new Float64Array(2*m),previo:new Int32Array(2*m),turno:new Int32Array(2*m),listo:new Int32Array(2*m),vuelta:0}
}

// Tramos próximos a un punto: el más cercano y los que quedan casi a la misma distancia (la otra calzada, la esquina).
function cercanos(r,x,z,margen){
 const {px,pz,desde,cuadros}=r,mejor=new Map(),u0=floor(x/CUADRO),v0=floor(z/CUADRO)
 let cerca=Infinity
 for(let anillo=0;anillo<=12;anillo++){
  if(cerca+margen<(anillo-1)*CUADRO)break
  for(let u=u0-anillo;u<=u0+anillo;u++)for(let v=v0-anillo;v<=v0+anillo;v++){
   if(max(abs(u-u0),abs(v-v0))!==anillo)continue
   const c=cuadros.get(u+','+v)
   if(c)for(let k=0;k<c.length;k+=2){
    const e=c[k],i=c[k+1],dx=px[i]-px[i-1],dz=pz[i]-pz[i-1],l=dx*dx+dz*dz
    const t=l?max(0,min(1,((x-px[i-1])*dx+(z-pz[i-1])*dz)/l)):0
    const X=px[i-1]+t*dx,Z=pz[i-1]+t*dz,d=hypot(X-x,Z-z)
    if(d<(mejor.get(e)?.d??Infinity))mejor.set(e,{e,i,t,x:X,z:Z,d,dx,dz})
    if(d<cerca)cerca=d
   }
  }
 }
 const lista=[...mejor.values()].filter(q=>q.d<=cerca+margen).sort((p,q)=>p.d-q.d).slice(0,8)
 for(const q of lista){
  q.s=0
  for(let i=desde[q.e]+1;i<q.i;i++)q.s+=hypot(px[i]-px[i-1],pz[i]-pz[i-1])
  q.s+=q.t*hypot(q.dx,q.dz)
 }
 return lista
}

// Devuelve [x,z,x,z,…] sobre el eje de las calles, o null si no hay por dónde. En carro cuentan el sentido de las
// vías y el rumbo que ya se lleva. Ir en contravía cuesta mucho pero no se prohíbe: siempre hay un camino que mostrar.
export function camino(r,{x,z,a:rumbo=null,X,Z,auto=false}){
 const {a,b,nx,nz,tipo,largo,desde,px,pz,inicio,arcos,costo,previo,turno,listo}=r
 const salidas=cercanos(r,x,z,auto?14:4),metas=cercanos(r,X,Z,auto?10:4)
 if(!salidas.length||!metas.length)return null
 const peso=arco=>{
  if(!auto)return 1
  const t=tipo[arco>>1],w=PESO[t&3]*(t&SERVICIO?1.7:1)
  return t&UNICO&&arco&1?6*w:w
 }
 const giro=(p,q)=>{
  const e=p>>1,f=q>>1,i=p&1?desde[e]:desde[e+1]-2,j=q&1?desde[f+1]-2:desde[f],s=p&1?-1:1,t=q&1?-1:1
  const u=s*(px[i+1]-px[i]),v=s*(pz[i+1]-pz[i]),m=t*(px[j+1]-px[j]),n=t*(pz[j+1]-pz[j])
  const c=(u*m+v*n)/(hypot(u,v)*hypot(m,n)||1)
  // Doblar cuesta unos metros: entre dos caminos iguales gana el más derecho y no el que va en zigzag.
  return c>.8?0:c>-.7?auto?22:6:auto?90:6
 }
 const vuelta=++r.vuelta,final=new Map()
 for(const q of metas)for(const arco of [2*q.e,2*q.e+1])final.set(arco,{q,resto:(arco&1?largo[q.e]-q.s:q.s)*peso(arco)+2*q.d})
 const falta=arco=>{const n=arco&1?a[arco>>1]:b[arco>>1];return MENOR*max(0,hypot(nx[n]-X,nz[n]-Z)-60)}
 // Montículo binario de [prioridad, arco].
 const fp=[],fa=[]
 const mete=(p,q)=>{
  let i=fp.length;fp.push(p);fa.push(q)
  while(i){const j=(i-1)>>1;if(fp[j]<=p)break;fp[i]=fp[j];fa[i]=fa[j];i=j}
  fp[i]=p;fa[i]=q
 }
 const saca=()=>{
  const q=fa[0],p=fp.pop(),u=fa.pop(),n=fp.length
  if(n){
   let i=0
   for(;;){let j=2*i+1;if(j>=n)break;if(j+1<n&&fp[j+1]<fp[j])j++;if(fp[j]>=p)break;fp[i]=fp[j];fa[i]=fa[j];i=j}
   fp[i]=p;fa[i]=u
  }
  return q
 }
 let mejor=Infinity,llegada=null
 const llega=(c,arco,directo=null)=>{if(c<mejor){mejor=c;llegada={arco,directo}}}
 const abre=(arco,c,de)=>{
  if(turno[arco]===vuelta&&costo[arco]<=c)return
  turno[arco]=vuelta;costo[arco]=c;previo[arco]=de;mete(c+falta(arco),arco)
 }
 const origen=new Map()
 for(const q of salidas)for(const arco of [2*q.e,2*q.e+1]){
  const s=arco&1?-1:1
  let c=3*q.d
  if(auto&&rumbo!==null){
   const frente=s*(q.dx*Math.sin(rumbo)-q.dz*Math.cos(rumbo))/(hypot(q.dx,q.dz)||1)
   c+=frente<-.3?90:frente<.5?20:0
  }
  const w=peso(arco),f=final.get(arco)
  // El destino está en este mismo tramo, más adelante.
  if(f&&s*(f.q.s-q.s)>=0)llega(c+s*(f.q.s-q.s)*w+2*f.q.d,arco,[q,f.q])
  c+=(arco&1?q.s:largo[q.e]-q.s)*w
  if(turno[arco]!==vuelta||c<costo[arco]){origen.set(arco,q);abre(arco,c,-1)}
 }
 while(fp.length){
  if(fp[0]>=mejor)break
  const arco=saca()
  if(listo[arco]===vuelta)continue
  listo[arco]=vuelta
  const n=arco&1?a[arco>>1]:b[arco>>1],c=costo[arco]
  for(let k=inicio[n];k<inicio[n+1];k++){
   const sig=arcos[k]
   // Devolverse por la misma calle, sólo donde se acaba.
   if(sig>>1===arco>>1&&inicio[n+1]-inicio[n]>1)continue
   const base=c+giro(arco,sig),f=final.get(sig)
   if(f)llega(base+f.resto,arco,[null,f.q,sig])
   if(listo[sig]!==vuelta)abre(sig,base+largo[sig>>1]*peso(sig),arco)
  }
 }
 if(!llegada)return null
 const ruta=[]
 const punto=(u,v)=>{const n=ruta.length;if(!n||hypot(ruta[n-2]-u,ruta[n-1]-v)>.05)ruta.push(u,v)}
 // Los puntos de un arco entre dos posiciones; sin posición, desde el cruce o hasta el cruce.
 const traza=(arco,de,hasta)=>{
  const e=arco>>1
  if(de)punto(de.x,de.z)
  if(arco&1)for(let i=de?de.i-1:desde[e+1]-1,fin=hasta?hasta.i:desde[e];i>=fin;i--)punto(px[i],pz[i])
  else for(let i=de?de.i:desde[e],fin=hasta?hasta.i-1:desde[e+1]-1;i<=fin;i++)punto(px[i],pz[i])
  if(hasta)punto(hasta.x,hasta.z)
 }
 const {arco,directo:[de,meta,ultimo]}=llegada
 if(de){traza(arco,de,meta);return ruta}
 const pasos=[]
 for(let k=arco;k>=0;k=previo[k])pasos.push(k)
 pasos.reverse().forEach((k,i)=>traza(k,i?null:origen.get(k),null))
 traza(ultimo,null,meta)
 return ruta
}

let red
export function abrirRed(url){
 return red??=(async()=>{
  const respuesta=await fetch(url)
  if(!respuesta.ok)throw Error('rutas HTTP '+respuesta.status)
  const datos=new Uint8Array(await respuesta.arrayBuffer())
  // Algunos servidores ya lo entregan descomprimido.
  const texto=datos[0]===31&&datos[1]===139?new Response(new Blob([datos]).stream().pipeThrough(new DecompressionStream('gzip'))):new Response(datos)
  return prepararRed(await texto.json())
 })().catch(e=>{red=null;throw e})
}
if(typeof WorkerGlobalScope!=='undefined')self.onmessage=async({data:{url,...pedido}})=>{
 try{self.postMessage({ruta:camino(await abrirRed(url),pedido)})}
 catch(e){self.postMessage({error:String(e)})}
}
