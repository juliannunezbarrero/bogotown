// Mallas de vehículos reales convertidas por source/autos/convertir.py.
// Los niveles lejanos de todos los modelos llegan juntos antes de crear el
// tráfico. El nivel cercano de cada modelo se pide la primera vez que un
// carro de ese modelo se acerca; mientras llega se sigue viendo el lejano.
import {telefono} from './telefono.js'
import {conPlazo} from './turnos.js'
import * as T from './three.module.min.js'
import {mergeGeometries} from './BufferGeometryUtils.js'
import {agregarInterior,conInterior} from './interiorAuto.js'
let indice=null,lejos=null,medios=null
const cercanos=new Map(),hechos=new Map(),reintentos=new Map()
const lineal=c=>c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)
const colores=Float32Array.from({length:256},(_,i)=>lineal(i/255))
// Pintura de dos tonos en un solo color por instancia, para los intermunicipales. dosTonos junta los dos en
// un número; teñir los guarda en un Color (la fracción de cada canal es el primero y la parte entera, el
// segundo) y dosTintas los separa en el sombreador según el gris de la chapa (source/autos/intermunicipal.py).
// Un carro de un solo color no pasa por aquí: su color nunca llega a 2.
export const dosTonos=(uno,dos)=>(dos+1)*0x1000000+uno
export function teñir(color,n){
 if(n<0x1000000)return color.setHex(n)
 const dos=Math.floor(n/0x1000000)-1
 color.setHex(n%0x1000000)
 for(const [k,s] of [['r',16],['g',8],['b',0]])color[k]=Math.min(.9999,color[k])+2+2*Math.round(31*Math.sqrt(colores[dos>>s&255]))
 return color
}
const separar=`vec3 separarTinta(vec3 t,float m){
 vec3 k=floor(t*.5),d=(k-1.)/31.;
 return mix(d*d,t-2.*k,clamp((m-.503)/.497,0.,1.));
}
`
export const tintaInstancia=`
#if defined(USE_COLOR)&&defined(USE_BATCHING_COLOR)
 if(batchingColor.r>=2.)vColor.xyz=separarTinta(batchingColor.xyz,color.g);
#elif defined(USE_COLOR)&&defined(USE_INSTANCING_COLOR)
 if(instanceColor.r>=2.)vColor.xyz=separarTinta(instanceColor.xyz,color.g);
#endif
`
export const separarTinta=separar
export function dosTintas(material){
 const previo=material.onBeforeCompile,clave=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>clave+'-tintas'
 material.onBeforeCompile=function(s,r){
  previo.call(this,s,r)
  if(s.vertexShader)s.vertexShader=separar+s.vertexShader.replace('#include <color_vertex>','#include <color_vertex>'+tintaInstancia)
  s.fragmentShader=separar+s.fragmentShader.replace('#include <color_fragment>',`if(diffuse.r>=2.)diffuseColor.rgb=separarTinta(diffuse,vColor.g);
 else{
  #include <color_fragment>
 }`)
 }
 return material
}
async function leer(ruta,tipo){
 const control=new AbortController(),limite=telefono?0:setTimeout(()=>control.abort(),8000)
 try{
  const r=await fetch(ruta,telefono?conPlazo(8000):{signal:control.signal})
  if(!r.ok)throw Error(ruta)
  const datos=await r[tipo]()
  // Sites puede servir las mallas comprimidas como binarios estáticos.
  // El árbol de desarrollo y la caché anterior conservan las originales.
  if(tipo==='arrayBuffer'&&datos.byteLength>=3){
   const b=new Uint8Array(datos,0,3)
   if(b[0]===31&&b[1]===139&&b[2]===8){
    const flujo=new Blob([datos]).stream().pipeThrough(new DecompressionStream('gzip'))
    return await new Response(flujo).arrayBuffer()
   }
  }
  return datos
 }finally{clearTimeout(limite)}
}
function comprobar(datos,base,tabla){
 for(const [desde,nv,ni] of Object.values(tabla))
  if(base+desde+nv*16+ni*2>datos.byteLength)throw Error('Malla de auto incompleta')
}
// Las mallas cercanas viajan apretadas, en autos/cerca (source/autos/apretar.mjs). Las de siempre siguen en autos/ con su formato: una
// partida abierta desde antes de publicar las pide ahí y no sabe abrir éstas. Cómo van: cada dato se guarda como lo que falta para llegar a él desde otro
// vértice de su triángulo, y por columnas; así el gzip pesa la mitad. Al abrir queda el archivo original, byte por byte: el orden de
// los vértices también cuenta, porque el reflejo y la sombra (moviles.js) se quedan con el primero de cada casilla. Una malla sin la firma se usa tal cual.
export const firmaApretada=0x31525041 // «APR1»
// Normal de la cara en la escala del archivo. La usan el que aprieta y el que abre: sólo sumas, productos y raíz, que dan igual en
// todos los navegadores.
export function normalCara(P,a,b,c,sale){
 const x=P[a],y=P[a+1],z=P[a+2],u=P[b]-x,v=P[b+1]-y,w=P[b+2]-z,r=P[c]-x,s=P[c+1]-y,t=P[c+2]-z
 const X=v*t-w*s,Y=w*r-u*t,Z=u*s-v*r,l=Math.sqrt(X*X+Y*Y+Z*Z)
 sale[0]=l?Math.round(X/l*127):0;sale[1]=l?Math.round(Y/l*127):0;sale[2]=l?Math.round(Z/l*127):0
}
// Cada llamada a `pieza` llena la siguiente de la tabla: quien la usa decide los turnos. Una espera de más por pieza demoraba la entrada
// al juego cerca de medio segundo, porque la pantalla de carga aguarda a los carros cercanos.
export function abrirPorPiezas(datos,tablas){
 if(datos.byteLength<8||new DataView(datos).getUint32(0,true)!==firmaApretada)return {datos,pieza(){}}
 const largo=new DataView(datos).getUint32(4,true),fuente=new Uint8Array(datos,8),abierto=new ArrayBuffer(largo),lista=Object.values(tablas)
 let NV=0,NI=0,U=0
 for(const [,nv,ni] of lista){NV+=nv;NI+=ni}
 const repite=2*NI,puntos=repite+2*NV
 for(let i=0;i<NV;i++)if(!(fuente[repite+i]|fuente[repite+NV+i]))U++
 const normales=puntos+6*U,resto=normales+3*NV
 if(fuente.length!==resto+7*NV)throw Error('Malla de auto incompleta')
 let vi=0,ii=0,ui=0,n=0
 const cara=[0,0,0]
 function pieza(){
  const [desde,nv,ni]=lista[n++]
  const v16=new Int16Array(abierto,desde,nv*8),v8=new Int8Array(abierto,desde,nv*16),indices=new Uint16Array(abierto,desde+nv*16,ni),P=new Int32Array(nv*3)
  let hay=0
  for(let t=0;t<ni;t+=3){
   const primero=hay
   for(let e=0;e<3;e++,ii++){
    const k=hay-(fuente[ii]|fuente[NI+ii]<<8)
    indices[t+e]=k;if(k===hay)hay++
   }
   if(hay===primero)continue
   for(let e=0;e<3;e++){
    const x=indices[t+e];if(x<primero||e&&x===indices[t]||e===2&&x===indices[t+1])continue
    const r=vecino(indices,t,x),j=3*x,k=3*r,m=vi+x,d=fuente[repite+m]|fuente[repite+NV+m]<<8
    if(d)for(let q=0;q<3;q++)P[j+q]=P[3*(x-d)+q]
    else{
     for(let q=0;q<3;q++){const z=fuente[puntos+2*q*U+ui]|fuente[puntos+(2*q+1)*U+ui]<<8;P[j+q]=((x?P[k+q]:0)+(z>>>1^-(z&1)))<<16>>16}
     ui++
    }
    for(let q=0;q<3;q++)v16[8*x+q]=P[j+q]
   }
   normalCara(P,3*indices[t],3*indices[t+1],3*indices[t+2],cara)
   for(let x=primero;x<hay;x++){
    const r=vecino(indices,t,x),o=16*x,m=vi+x
    for(let q=0;q<3;q++){const z=fuente[normales+q*NV+m];v8[o+6+q]=cara[q]+(z>>>1^-(z&1))}
    for(let q=0;q<7;q++)v8[o+9+q]=(x?v8[16*r+9+q]:0)+fuente[resto+q*NV+m]
   }
  }
  devolverOrden(abierto,desde,nv,indices)
  vi+=nv
 }
 return {datos:abierto,pieza}
}
export function abrirMalla(datos,tablas){
 const abierta=abrirPorPiezas(datos,tablas)
 for(const _ in tablas)abierta.pieza()
 return abierta.datos
}
// convertir.py deja los vértices de cada pieza sin repetir y ordenados por sus 16 bytes. Apretados van por orden de aparición: aquí se
// vuelven a ordenar. La clave lleva los seis bytes de la posición y el número del vértice; los que comparten posición se ordenan aparte.
function devolverOrden(abierto,desde,nv,indices){
 const b=new Uint8Array(abierto,desde,nv*16),claves=new BigUint64Array(nv),k32=new Uint32Array(claves.buffer),lugar=new Uint16Array(nv)
 const [bajo,alto]=ordenBytes
 for(let i=0,o=0;i<nv;i++,o+=16){
  k32[2*i+bajo]=(b[o+4]<<24|b[o+5]<<16|i)>>>0
  k32[2*i+alto]=(b[o]<<24|b[o+1]<<16|b[o+2]<<8|b[o+3])>>>0
 }
 claves.sort()
 const antes=i=>k32[2*i+bajo]&65535,misma=(i,j)=>k32[2*i+alto]===k32[2*j+alto]&&k32[2*i+bajo]>>>16===k32[2*j+bajo]>>>16
 const menor=(x,y)=>{for(let q=6;q<16;q++){const d=b[16*x+q]-b[16*y+q];if(d)return d<0}return false}
 const orden=new Uint16Array(nv)
 for(let i=0;i<nv;i++){
  const x=antes(i);let j=i
  while(j&&misma(j-1,i)&&menor(x,orden[j-1])){orden[j]=orden[j-1];j--}
  orden[j]=x
 }
 const copia=new Uint32Array(abierto.slice(desde,desde+nv*16)),v=new Uint32Array(abierto,desde,nv*4)
 for(let i=0;i<nv;i++){
  const o=4*orden[i],d=4*i
  lugar[orden[i]]=i;v[d]=copia[o];v[d+1]=copia[o+1];v[d+2]=copia[o+2];v[d+3]=copia[o+3]
 }
 for(let i=0;i<indices.length;i++)indices[i]=lugar[indices[i]]
}
// En qué mitad de un entero de 64 bits queda cada palabra de 32.
const ordenBytes=new Uint32Array(new BigUint64Array([1n]).buffer)[0]?[0,1]:[1,0]
// La última esquina del triángulo que ya se conocía cuando nació el vértice x; si no hay, el vértice anterior.
export function vecino(indices,t,x){
 for(let e=2;e>=0;e--)if(indices[t+e]<x)return indices[t+e]
 return x?x-1:0
}
// Nivel medio: índices sobre los vértices de la malla lejana y unos puntos propios, en milímetros (source/autos/medio.mjs).
function repartirMedios(modelos,datos){
 if(datos.byteLength&1)return null
 const n=new Uint16Array(datos,0),salida=new Map()
 let i=0
 for(const clave of Object.keys(modelos)){
  if(i+3>n.length)return null
  const vertices=n[i],puntos=n[i+1]*3,cuantos=n[i+2],k=i+3+puntos
  if(k+cuantos>n.length)return null
  if(cuantos)salida.set(clave,{vertices,puntos:new Int16Array(datos,(i+3)*2,puntos),indices:n.subarray(k,k+cuantos)})
  i=k+cuantos
 }
 return i===n.length?salida:null
}
export const medioAuto=clave=>medios?.get(clave)
export async function prepararAutos(){
 try{
  // La tabla y la malla comparten desplazamientos. Renovar las dos juntas
  // con la versión del módulo, incluso si el navegador conserva la anterior.
  const version=new URL(import.meta.url).search
  // El nivel medio de los carros quietos es opcional: sin él siguen con la malla lejana.
  const [modelos,datos,medio]=await Promise.all([leer('autos/indice.json'+version,'json'),leer('autos/lejos.bin'+version,'arrayBuffer'),
   leer('autos/medio.bin'+version,'arrayBuffer').catch(()=>null)])
  for(const m of Object.values(modelos))comprobar(datos,m.baseLejos,m.lejos)
  indice=modelos;lejos=datos;medios=medio&&repartirMedios(modelos,medio)
 }catch(e){
  // Sin mallas el tráfico usa las carrocerías generadas en cars.js.
  console.warn('autos reales no disponibles',e);indice=null
 }
}
// 16 bytes por vértice: posición int16, normal int8, color sRGB uint8 y dos
// bytes de marca (u: tipo de vidrio o de luz, v: lado de la direccional).
export function geometria(datos,base,[desde,nv,ni],escala,marcas){
 const inicio=base+desde,dv=new DataView(datos,inicio,nv*16)
 const p=new Float32Array(nv*3),n=new Float32Array(nv*3),c=new Float32Array(nv*3),uv=marcas?new Float32Array(nv*2):null
 for(let i=0,o=0;i<nv;i++,o+=16){
  const j=i*3
  p[j]=dv.getInt16(o,true)/escala;p[j+1]=dv.getInt16(o+2,true)/escala;p[j+2]=dv.getInt16(o+4,true)/escala
  n[j]=dv.getInt8(o+6)/127;n[j+1]=dv.getInt8(o+7)/127;n[j+2]=dv.getInt8(o+8)/127
  c[j]=colores[dv.getUint8(o+10)];c[j+1]=colores[dv.getUint8(o+11)];c[j+2]=colores[dv.getUint8(o+12)]
  if(uv){uv[i*2]=dv.getUint8(o+13)/32;uv[i*2+1]=dv.getUint8(o+14)/32}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3))
 g.setAttribute('color',new T.BufferAttribute(c,3))
 if(uv)g.setAttribute('uv',new T.BufferAttribute(uv,2))
 g.setIndex(new T.BufferAttribute(new Uint16Array(datos,inicio+nv*16,ni),1))
 return g
}
// Placa delantera y trasera en una sola malla, con la misma textura. En el
// taxi la textura trae además el rótulo; corte deja ver solo la placa.
const placasHechas=new Map()
export function placasReales(clave,corte=0){
 const k=clave+'|'+corte
 let g=placasHechas.get(k)
 if(g)return g
 const pos=[],nor=[],uv=[],tri=[]
 for(const [x,y,z,w,h,a] of indice[clave].placas){
  const u=Math.cos(a)*w/2,v=-Math.sin(a)*w/2,b=pos.length/3,k=Math.cos(a)
  pos.push(x-u,y-h/2,z-v,x+u,y-h/2,z+v,x+u,y+h/2,z+v,x-u,y+h/2,z-v)
  for(let i=0;i<4;i++)nor.push(0,0,k)
  uv.push(0,corte,1,corte,1,1,0,1);tri.push(b,b+1,b+2,b,b+2,b+3)
 }
 g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(tri)
 placasHechas.set(k,g)
 return g
}
// Señalización medida por source/autos/rotulos.mjs. Las franjas se unen
// a las molduras en ambos niveles sin añadir llamadas por vehículo.
function rotulo({p,n,i,c,uv}){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(n,3))
 if(c)g.setAttribute('color',new T.Float32BufferAttribute(c,3))
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(i)
 return g
}
// Reparto vertical de la textura de la placa, de abajo hacia arriba: tinta
// (recuadros y letreros sobre la pintura), aviso del taxi y la placa.
export const texturaTaxi={tinta:151/441,corte:262/441},texturaServicio={corte:61/240}
// Bus: lienzo de 256 × 232 (alto = ancho·alto). De arriba abajo, en píxeles:
// placa 0–119 (decal), rutero 122–162 sobre negro y costado 166–230 sobre
// transparente (rotulosBus.js). Las bandas están en v, de abajo hacia arriba.
export const texturaBus={corte:113/232,rutero:[70/232,110/232],costado:[2/232,66/232],alto:232/256}
// Cinta medida por rotulos.mjs sobre la lámina: alturas de las filas, tramo a
// lo largo y la x de la carrocería en cada cruce. Se arma en los dos costados.
// Con uv, el rectángulo de textura se lee de izquierda a derecha desde afuera.
function cinta({y,z:[z0,z1],x,uv}){
 const pos=[],nor=[],tex=[],tri=[],filas=y.length-1,columnas=x[0].length-1,e=.007
 for(const k of [-1,1])for(let j=0;j<filas;j++)for(let i=0;i<columnas;i++){
  const a=x[j],b=x[j+1]
  if(!(a[i]&&a[i+1]&&b[i]&&b[i+1]))continue
  const za=z0+(z1-z0)*i/columnas,zb=z0+(z1-z0)*(i+1)/columnas,base=pos.length/3
  pos.push(k*(a[i+1]+e),y[j],zb,k*(a[i]+e),y[j],za,k*(b[i]+e),y[j+1],za,k*(b[i+1]+e),y[j+1],zb)
  for(let v=0;v<4;v++)nor.push(k,0,0)
  if(uv){
   const [u0,v0,u1,v1]=uv,U=t=>u0+(u1-u0)*(k>0?1-t:t),V=t=>v0+(v1-v0)*t
   const ua=U(i/columnas),ub=U((i+1)/columnas),va=V(j/filas),vb=V((j+1)/filas)
   tex.push(ub,va,ua,va,ua,vb,ub,vb)
  }
  if(k>0)tri.push(base,base+1,base+2,base,base+2,base+3);else tri.push(base,base+2,base+1,base,base+3,base+2)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3))
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
 g.setIndex(tri)
 return g
}
// Placas con lo que cada servicio lleva pintado en la misma textura: el aviso
// y la placa de puerta del taxi, y la tinta (recuadro de la empresa en el
// taxi, letrero en el servicio especial). Todo en una sola malla.
// Identificación posterior, sobre la tapa del motor de cada modelo.
function identificacionBus(clave){
 const z={padron:6.94,padrongnv:7.18,buseta:5.235,dual:6.94}[clave]
 if(!z)return []
 const [a,b]=texturaBus.costado
 return [rotulo({p:[-.75,1.365,z,.75,1.365,z,.75,1.74,z,-.75,1.74,z],
  n:[0,0,1,0,0,1,0,0,1,0,0,1],i:[0,1,2,0,2,3],uv:[0,a,1,a,1,b,0,b]})]
}
const rotuladas=new Map()
export function placasTaxi(clave,corte){
 const base=placasReales(clave,corte),{rotulo:r,tinta}=indice[clave]
 if(!r?.uv&&!tinta?.length)return base
 const k=clave+'|'+corte
 if(!rotuladas.has(k))rotuladas.set(k,mergeGeometries([base,...(r?.uv?[rotulo(r)]:[]),...(tinta??[]).map(cinta),...identificacionBus(clave)]))
 return rotuladas.get(k)
}
// Distintivos de policía de un modelo: franja y letrero pegados a la lámina
// y la altura del techo para la baliza. Geometrías compartidas: no liberarlas.
const patrullas=new Map()
export function patrullaReal(clave){
 const d=indice?.[clave]?.patrulla
 if(!d)return null
 if(!patrullas.has(clave))patrullas.set(clave,{franja:cinta(d.franja),letrero:d.letrero&&cinta(d.letrero),techo:d.techo})
 return patrullas.get(clave)
}
// Ficha de un modelo: ejes, caja y, en motos y bicicletas, ruedas y montura.
export const datosAuto=clave=>indice?.[clave]
// Hasta dos descargas en paralelo. Cada parte se convierte en un turno
// ocioso, incluso cuando varias respuestas llegan en el mismo cuadro.
const cola=[],avisos=new Map()
let alCargar=null
export function enlazarSubidas(fn){alCargar=fn}
let activas=0
export const autosPendientes=()=>activas+cola.length
// Con la pantalla de carga puesta no hay cuadros que cuidar: más descargas a la vez y sin esperar turnos ociosos.
let deprisa=false
export const apurados=()=>deprisa
export function apurarAutos(si){deprisa=si;if(si)for(let i=activas;i<4;i++)pedir()}
// Los modelos que hacen falta, del más urgente al menos: se piden en ese orden y no en el que se pidieron.
export function ordenarAutos(lista){
 if(cola.length<2)return
 const orden=new Map()
 for(const q of lista)if(!orden.has(q.real))orden.set(q.real,orden.size)
 cola.sort((a,b)=>(orden.get(a)??999)-(orden.get(b)??999))
}
function turno(){
 return new Promise(resolve=>{
  if(deprisa)setTimeout(resolve,0)
  else if(globalThis.requestIdleCallback)requestIdleCallback(()=>resolve(),{timeout:120})
  else setTimeout(resolve,0)
 })
}
async function pedir(){
 if(activas>=(deprisa?4:2)||!cola.length)return
 const clave=cola.shift(),meta=indice[clave]
 activas++
 try{
  const apretada=await leer('autos/cerca/'+clave+'.bin','arrayBuffer'),{datos,pieza:abrirPieza}=abrirPorPiezas(apretada,meta.cerca),partes={}
  comprobar(datos,0,meta.cerca)
  for(const [pieza,tabla] of Object.entries(meta.cerca)){
   await turno()
   abrirPieza()
   partes[pieza]=geometria(datos,0,tabla,meta.escala,pieza==='luna'||pieza==='faro')
  }
  // El índice era una ventana sobre la malla abierta y la retenía entera, a 16 bytes por vértice. Se copia y lo demás se devuelve.
  for(const {index} of Object.values(partes))index.array=index.array.slice()
  if(datos!==apretada)apretada.transfer?.(0)
  datos.transfer?.(0)
  if(conInterior(clave)){await turno();partes.moldura=agregarInterior(clave,partes.moldura,partes.luna,meta)}
  cercanos.set(clave,partes)
  reintentos.delete(clave)
  // Adelantar los atributos a la GPU antes de que el auto se acerque.
  if(alCargar)for(const g of Object.values(partes))alCargar(g)
 }catch(e){
  // Reintentar solo si el modelo sigue cerca. Nunca retener un turno de descarga.
  const n=(reintentos.get(clave)?.n??0)+1
  reintentos.set(clave,{n,desde:n<3?performance.now()+1500*n:telefono?performance.now()+60000:Infinity})
  cercanos.delete(clave)
  console.warn('malla cercana no disponible',clave,e)
 }
 finally{
  activas--;avisos.get(clave)?.resolver();avisos.delete(clave);pedir()
 }
}
export function autoListo(clave,solicitar=true){
 if(cercanos.has(clave))return !!cercanos.get(clave)
 if(solicitar&&indice?.[clave]?.cerca){
  const fallo=reintentos.get(clave)
  if(fallo&&performance.now()<fallo.desde)return false
  cercanos.set(clave,null);cola.push(clave);pedir()
 }
 return false
}
// Para una escena fija que se construye junto al sector. Las solicitudes
// comparten las mismas descargas y el mismo límite que el tráfico.
export function prepararModeloAuto(clave){
 if(autoListo(clave)||!cercanos.has(clave))return Promise.resolve()
 if(!avisos.has(clave)){
  let resolver
  const listo=new Promise(resolve=>{resolver=resolve})
  avisos.set(clave,{listo,resolver})
 }
 return avisos.get(clave).listo
}
// Mismo contrato que plantilla() en cars.js: piezas por material y los
// cuatro datos de las ruedas (media vía, radio, eje delantero y trasero).
export function autoReal(clave,detalle){
 const meta=indice?.[clave]
 if(!meta?.lejos||!meta?.cerca)return null
 const k=clave+(detalle?'|cerca':'|lejos')
 let listo=hechos.get(k)
 if(listo)return listo
 if(detalle&&!autoListo(clave))return null
 const partes=detalle?cercanos.get(clave):{}
 if(!detalle)for(const [pieza,tabla] of Object.entries(meta.lejos))
  partes[pieza]=geometria(lejos,meta.baseLejos,tabla,meta.escala,pieza==='luna'||pieza==='faro')
 if(meta.rotulo?.c)partes.moldura=mergeGeometries([partes.moldura,rotulo(meta.rotulo)])
 const [[,,z0],[,alto,z1]]=meta.caja
 listo={partes,dimensiones:new T.Vector4(...meta.ejes),real:clave,conductor:meta.conductor,placas:meta.placas.length>0,
  largo:z1-z0,centroZ:(z0+z1)/2,ancho:2*meta.ejes[0]+meta.anchoRueda+.12,alto}
 // El borde alto de los vidrios da la altura útil de la cabina para sentar al conductor.
 if(detalle&&partes.luna){partes.luna.computeBoundingBox();listo.techo=partes.luna.boundingBox.max.y}
 hechos.set(k,listo)
 return listo
}
