// La ruta por las calles hasta el punto marcado o hasta el pasajero. La red ya viene armada y con los
// sentidos viales (ciudad/red_vial.bin, de source/red_vial.mjs): el teléfono sólo la baja y busca.

const CASILLA=80,CUADRO=6,MINIMO=.75
// Cuánto cuesta un metro según la vía (la última, las de servicio): las avenidas se prefieren.
export const PESOS=[1.25,1,.85,.75,3]
const respiro=()=>new Promise(r=>setTimeout(r,0))
// Deja respirar al juego cuando la tanda ya gastó su parte.
function relojDeTandas(){
 let desde=performance.now()
 return async()=>{if(performance.now()-desde>CUADRO){await respiro();desde=performance.now()}}
}
const casilla=(x,z)=>Math.floor(x/CASILLA)*65536+Math.floor(z/CASILLA)

// El archivo: [nodos, arcos], xs, zs, inicio, vecino (enteros y reales de 4 bytes) y la clase de cada arco.
export async function leerRed(datos){
 const [n,m]=new Int32Array(datos,0,2)
 let en=8
 const vista=(Tipo,largo)=>{const v=new Tipo(datos,en,largo);en+=largo*Tipo.BYTES_PER_ELEMENT;return v}
 const xs=vista(Float32Array,n),zs=vista(Float32Array,n),inicio=vista(Int32Array,n+1),vecino=vista(Int32Array,m),clase=vista(Uint8Array,m)
 const ceder=relojDeTandas(),casillas=new Map()
 for(let i=0;i<n;i++){
  const c=casilla(xs[i],zs[i])
  let l=casillas.get(c)
  if(!l)casillas.set(c,l=[])
  l.push(i)
  if(i%4096===0)await ceder()
 }
 return {xs,zs,inicio,vecino,clase,casillas}
}

// El tramo de calle más cercano: {a,b,u,d}. `a`→`b` es un sentido permitido.
function tramoCercano(red,p){
 const {xs,zs,inicio,vecino,casillas}=red,cx=Math.floor(p.x/CASILLA),cz=Math.floor(p.z/CASILLA)
 let mejor=null
 for(let radio=1;radio<=32&&!mejor;radio*=2)
  for(let i=cx-radio;i<=cx+radio;i++)for(let j=cz-radio;j<=cz+radio;j++)for(const a of casillas.get(i*65536+j)??[])
   for(let k=inicio[a];k<inicio[a+1];k++){
    const b=vecino[k],dx=xs[b]-xs[a],dz=zs[b]-zs[a],l=dx*dx+dz*dz
    const u=l?Math.max(0,Math.min(1,((p.x-xs[a])*dx+(p.z-zs[a])*dz)/l)):0
    const d=Math.hypot(xs[a]+dx*u-p.x,zs[a]+dz*u-p.z)
    if(!mejor||d<mejor.d)mejor={a,b,u,d}
   }
 return mejor
}
const hayArco=(red,a,b)=>{for(let k=red.inicio[a];k<red.inicio[a+1];k++)if(red.vecino[k]===b)return true;return false}

// A* sobre la red, respetando sentidos. Devuelve [[x,z],…] desde `a` hasta `b`, o null.
export async function buscarRuta(red,desde,hasta){
 const de=tramoCercano(red,desde),a_=tramoCercano(red,hasta)
 if(!de||!a_)return null
 const {xs,zs,inicio,vecino,clase}=red,ceder=relojDeTandas()
 // Se sale por el final del tramo (o por cualquiera de las dos puntas si es de doble vía) y se llega igual.
 const salidas=[de.b],llegadas=new Set([a_.a])
 if(hayArco(red,de.b,de.a))salidas.push(de.a)
 if(hayArco(red,a_.b,a_.a))llegadas.add(a_.b)
 const g=new Float64Array(xs.length).fill(Infinity),viene=new Int32Array(xs.length).fill(-1),visto=new Uint8Array(xs.length)
 // Montículo de pares [estimado, nodo].
 const cola=[]
 const meter=(f,n)=>{
  let i=cola.length
  cola.push(null)
  while(i){const k=(i-1)>>1;if(cola[k][0]<=f)break;cola[i]=cola[k];i=k}
  cola[i]=[f,n]
 }
 const sacar=()=>{
  const cima=cola[0],ultimo=cola.pop()
  if(cola.length){
   let i=0
   for(;;){
    let h=2*i+1
    if(h>=cola.length)break
    if(h+1<cola.length&&cola[h+1][0]<cola[h][0])h++
    if(cola[h][0]>=ultimo[0])break
    cola[i]=cola[h];i=h
   }
   cola[i]=ultimo
  }
  return cima[1]
 }
 const falta=n=>Math.hypot(xs[n]-hasta.x,zs[n]-hasta.z)*MINIMO
 for(const n of salidas){g[n]=Math.hypot(xs[n]-desde.x,zs[n]-desde.z);meter(g[n]+falta(n),n)}
 let meta=-1,vueltas=0
 while(cola.length){
  const n=sacar()
  if(llegadas.has(n)){meta=n;break}
  if(visto[n])continue
  visto[n]=1
  for(let k=inicio[n];k<inicio[n+1];k++){
   const m=vecino[k],c=g[n]+Math.hypot(xs[m]-xs[n],zs[m]-zs[n])*PESOS[clase[k]]
   if(c<g[m]){g[m]=c;viene[m]=n;meter(c+falta(m),m)}
  }
  if(++vueltas%256===0)await ceder()
 }
 if(meta<0)return null
 const camino=[]
 for(let n=meta;n>=0;n=viene[n])camino.push([xs[n],zs[n]])
 camino.reverse()
 return [[desde.x,desde.z],...camino,[hasta.x,hasta.z]]
}

// Distancia de p al tramo ab.
function alTramo(p,a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz
 const u=l?Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.z-a[1])*dz)/l)):0
 return Math.hypot(a[0]+dx*u-p.x,a[1]+dz*u-p.z)
}

// La ruta vigente: se rehace si cambia la meta o si el jugador se sale, y se va recortando al avanzar.
export function guia(traerRed){
 let red=null,bajando=null,puntos=null,meta=null,version=0,calculando=null,ultima=-Infinity,desvio=0
 const borrar=()=>{meta=null;if(puntos){puntos=null;version++}}
 async function calcular(p,hacia){
  try{
   bajando??=traerRed().then(leerRed)
   red=await bajando
   const camino=await buscarRuta(red,p,hacia)
   // Mientras se calculaba pudo cambiar el destino.
   if(meta===hacia){puntos=camino;desvio=0;version++}
  }catch(e){console.warn('Ruta',e);bajando=null}
  finally{calculando=null}
 }
 function seguir(p){
  if(!puntos||puntos.length<2)return
  let mejor=Infinity,en=1
  for(let i=1;i<puntos.length&&i<12;i++){const d=alTramo(p,puntos[i-1],puntos[i]);if(d<mejor){mejor=d;en=i}}
  desvio=mejor
  if(en>1){puntos.splice(0,en-1);version++}
 }
 return {
  get puntos(){return puntos},
  get version(){return version},
  // Devuelve la promesa del cálculo cuando empieza o sigue uno.
  actualizar(p,hacia,ahora=performance.now()){
   if(!hacia){borrar();return null}
   const nueva=!meta||Math.hypot(meta.x-hacia.x,meta.z-hacia.z)>15
   if(nueva){meta={x:hacia.x,z:hacia.z};puntos=null;version++}
   else seguir(p)
   if(!calculando&&(nueva||(!puntos||desvio>55)&&ahora-ultima>3000)){ultima=ahora;calculando=calcular({x:p.x,z:p.z},meta)}
   // Si la meta cambió a mitad de un cálculo, se pide otro cuando termine.
   else if(nueva&&calculando)ultima=-Infinity
   return calculando
  }
 }
}

// Pinta la línea en coordenadas de un lienzo: `a` convierte un punto del mundo.
export function trazarRuta(g,puntos,p,a,ancho){
 if(!puntos)return
 g.save()
 g.lineCap=g.lineJoin='round'
 g.beginPath()
 const [x,y]=a(p.x,p.z);g.moveTo(x,y)
 for(let i=1;i<puntos.length;i++){const [u,v]=a(puntos[i][0],puntos[i][1]);g.lineTo(u,v)}
 g.strokeStyle='#092a32';g.lineWidth=ancho*1.8;g.stroke()
 g.strokeStyle='#62ffdf';g.lineWidth=ancho;g.stroke()
 g.restore()
}
