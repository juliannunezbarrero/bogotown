// Pasos a desnivel por zona, sumados a los de viaductos.py y desniveles.py. Esos dos generadores
// sólo miran a 2.900 m del origen; lo demás se agrega aquí, un archivo de datos por zona
// (dist/cruces<zona>.js, que escribe source/cruces/<zona>.mjs).
import {pasarelasBoyaca} from './avenidaBoyacaPasarelas.js'
import * as base from './desnivelesDatos.js'
import * as c26 from './cruces26.js'
import * as c30 from './cruces30.js'
import * as c68 from './cruces68.js'
import * as cEsperanza from './crucesEsperanza.js'
import * as ciudad from './crucesCiudad.js'
import {pasarelasAutopista} from './autopistaSurPasarelas.js'
import {pasarelas80} from './calle80Datos.js'
import {pasarelasCali} from './caliDatos.js'
const zonas=[c26,c30,c68,cEsperanza,ciudad]
const {abs,floor,hypot,max,min}=Math
// Dos huellas abiertas en la misma celda: [x,z,ancho,alto,tiras] a 4 puntos por metro.
export function unirExcavaciones(a,b){
 const x=min(a[0],b[0]),z=min(a[1],b[1]),w=max(...[a,b].map(p=>4*(p[0]-x)+p[2])),h=max(...[a,b].map(p=>4*(p[1]-z)+p[3])),m=new Uint8Array(w*h)
 for(const [X,Z,ancho,,tiras] of [a,b])for(let k=0;k<tiras.length;k+=2){
  const i=4*((Z-z)*w+X-x)+tiras[k]+floor(tiras[k]/ancho)*(w-ancho);m.fill(1,i,i+tiras[k+1])
 }
 const tiras=[]
 for(let i=0;i<m.length;i++)if(m[i]){const y=floor(i/w);let n=i;while(n<m.length&&m[n]&&floor(n/w)===y)n++;tiras.push(i,n-i);i=n-1}
 return [x,z,w,h,tiras]
}
function juntar(inicial,campo,unir){
 const r={...inicial}
 for(const z of zonas)for(const [id,v] of Object.entries(z[campo]))r[id]=r[id]?unir(r[id],v):v
 return r
}
// Una zona puede resolver sus propias obras de TransMilenio: las de estructurasTM.js que caen en sus
// cajas [x0,z0,x1,z1] se quitan. Decide el punto más alto o más hondo de cada una.
const cajasTM=zonas.flatMap(z=>z.cajasTM??[]),enCaja=(x,z)=>cajasTM.some(([a,b,c,d])=>x>a&&x<c&&z>b&&z<d)
export function ajenaTM(eje){
 const p=eje.reduce((a,b)=>abs(b[2])>abs(a[2])?b:a)
 return abs(p[2])<.3||!enCaja(p[0],p[1])
}
export const pasosAjenosTM=pasos=>pasos.map(([n,rutas])=>[n,rutas.filter(r=>ajenaTM(r[5]))]).filter(([,r])=>r.length)
// La huella de una obra retirada se cierra entera, también donde asoma de la caja, salvo lo que abre otra que sigue.
export function excavacionesAjenasTM(datos,pasos){
 if(!cajasTM.length)return datos
 const fuera=[],quedan=[]
 for(const [,rutas] of pasos)for(const r of rutas){
  const lista=ajenaTM(r[5])?quedan:fuera
  for(let i=1;i<r[5].length;i++){const [a,b]=r[5][i-1],[c,d]=r[5][i],l=hypot(c-a,d-b);if(l)lista.push([a,b,(c-a)/l,(d-b)/l,l,r[0]+.75])}
 }
 const pisa=(lista,x,z)=>lista.some(([a,b,u,v,l,w])=>{const p=x-a,q=z-b,t=p*u+q*v;return t>-.6&&t<l+.6&&abs(p*v-q*u)<w})
 return Object.fromEntries(Object.entries(datos).map(([id,[x,z,w,h,tiras]])=>{
  const r=[],cerca=lista=>lista.filter(([a,b,u,v,l])=>max(a,a+u*l)>x-3&&min(a,a+u*l)<x+w/4+3&&max(b,b+v*l)>z-3&&min(b,b+v*l)<z+h/4+3)
  const sin=cerca(fuera),con=cerca(quedan)
  // Casi ninguna fila toca una caja: ésas pasan enteras, sin mirar punto por punto.
  const aqui=cajasTM.filter(([a,b,c,d])=>c>x&&a<x+w/4&&d>z&&b<z+h/4)
  let fila=-1,cajas=aqui
  for(let k=0;k<tiras.length;k+=2){
   const f=floor(tiras[k]/w),Z=z+(f+.5)/4;let desde=-1
   if(f!==fila){fila=f;cajas=aqui.filter(([,b,,d])=>Z>b&&Z<d)}
   if(!cajas.length&&!sin.length){if(tiras[k+1]>0)r.push(tiras[k],tiras[k+1]);continue}
   for(let i=tiras[k];i<=tiras[k]+tiras[k+1];i++){
    const X=x+(i-f*w+.5)/4,abierto=i<tiras[k]+tiras[k+1]&&!cajas.some(([a,,c])=>X>a&&X<c)&&!(sin.length&&pisa(sin,x+(i-f*w+.5)/4,Z)&&!pisa(con,x+(i-f*w+.5)/4,Z))
    if(abierto&&desde<0)desde=i
    if(!abierto&&desde>=0){r.push(desde,i-desde);desde=-1}
   }
  }
  return [id,[x,z,w,h,r]]
 }).filter(([,d])=>d[4].length))
}
// Celdas con zanja de una zona: ahí tampoco van postes ni mobiliario sobre el vano.
export const celdasHundidas=new Set(zonas.flatMap(z=>Object.keys(z.excavaciones)))
export const tablerosZonas=zonas.flatMap(z=>z.tableros)
export const reemplazosZonas=Object.assign({},...zonas.map(z=>z.reemplazos))
// Las cajas también retiran un paso de desniveles.py que una zona vuelve a hacer (el lazo de la 80 con 30).
export const pasosInferiores=[...pasosAjenosTM(base.pasosInferiores),...zonas.flatMap(z=>z.pasos)]
export const excavacionesCiudad=juntar(excavacionesAjenasTM(base.excavacionesCiudad,base.pasosInferiores),'excavaciones',unirExcavaciones)
export const nivelesCiudad=juntar(base.nivelesCiudad,'niveles',(a,b)=>({...a,...b}))
export const bordillosCiudad=juntar(base.bordillosCiudad,'bordillos',([a,h],[b,k])=>[{...a,...b},[...h,...k]])
export const ejesHistoricos=juntar(base.ejesHistoricos,'ejes',(a,b)=>[...a,...b])
// Lo que cada zona agrega fuera de esos formatos: puentes peatonales, carriles de TransMilenio a ras y aspecto por grupo.
// Puente peatonal de Compensar sobre la Carrera 69: vano de acero y una escalera por lado.
const pasarelaCompensar=['Carrera 69 Compensar',false,[[-4159,4004.2]],[['footway',2.6,[[-4183,3997.9,1],[-4181.6,3998.3,1],[-4171,4001.1,1],[-4159,4004.2,1],[-4150,4006.5,1],[-4148.6,4006.9,1]],[1,4]],
 ['steps',2.35,[[-4183,3997.9,1],[-4185.2,4006.6,.5],[-4187.4,4015.3,0]],[]],['steps',2.35,[[-4148.6,4006.9,1],[-4142.6,4014.6,.5],[-4136.6,4022.3,0]],[]]]]
// Puentes peatonales de la Avenida Boyacá frente a Multiplaza y El Edén: ejes de OSM, con
// rampa doblada y escalera en cada lado; las pilas caen en separadores y andenes.
const pasarelasMultiplaza=[
 ['Boyacá Multiplaza norte',false,[[-5757.8,6169],[-5783.7,6163.2],[-5801.2,6159.2],[-5811,6157]],[
  ['footway',2.85,[[-5711,6179.6,1],[-5732,6174.8,1],[-5770,6166.3,1],[-5792.4,6161.2,1],[-5822,6154.5,1],[-5837.6,6151,1]],[1,2,3,4]],
  ['footway',2.6,[[-5837.6,6151,1],[-5841.3,6166.5,.75],[-5845,6182,.5]],[1]],['footway',2.6,[[-5845,6182,.5],[-5848.1,6181.3,.5]],[]],['footway',2.6,[[-5848.1,6181.3,.5],[-5844.2,6165.6,.25],[-5840.2,6150,0]],[]],
  ['steps',2.35,[[-5848.1,6181.3,.5],[-5850.3,6189.6,0]],[]],['steps',2.35,[[-5711,6179.6,1],[-5705.8,6180.8,.5],[-5700.6,6182,0]],[]]]],
 ['Boyacá Multiplaza sur',false,[[-5802.5,6354.6],[-5816,6351.5],[-5825.8,6349.2],[-5842.9,6345.2],[-5854,6342.6],[-5865.3,6340]],[
  ['footway',2.85,[[-5785.4,6358.6,1],[-5809.7,6352.9,1],[-5834.1,6347.2,1],[-5875,6337.7,1],[-5881.2,6336.6,1]],[1,2,3]],
  ['footway',2.6,[[-5881.2,6336.6,1],[-5885.1,6353.3,.75],[-5889.1,6369.9,.5]],[1]],['footway',2.6,[[-5889.1,6369.9,.5],[-5893,6369,.5]],[]],['footway',2.6,[[-5893,6369,.5],[-5888.6,6350.3,.25],[-5884.1,6331.5,0]],[]],
  ['steps',2.35,[[-5893,6369,.5],[-5896.3,6379.7,0]],[]],
  ['footway',2.6,[[-5785.4,6358.6,1],[-5790.3,6378.9,.72],[-5795.1,6399.2,.45]],[1]],['footway',2.6,[[-5795.1,6399.2,.45],[-5799,6398.5,.45]],[]],['footway',2.6,[[-5799,6398.5,.45],[-5795.7,6385.3,.22],[-5792.3,6372.1,0]],[]],
  ['steps',2.35,[[-5795.1,6399.2,.45],[-5797.9,6411,0]],[]]]],
 ['Boyacá El Edén',false,[[-6028.8,6895.9],[-6042.2,6890.4],[-6068.5,6879.4],[-6077.2,6875.7]],[
  ['footway',2.85,[[-6002.3,6906.9,1],[-6015,6901.6,1],[-6035.7,6893,1],[-6055,6885,1],[-6085.5,6872.3,1],[-6088.7,6871,1]],[1,2,3,4]],
  ['footway',2.6,[[-6002.3,6906.9,1],[-5997,6895.6,.75],[-5991.8,6884.3,.5]],[1]],['footway',2.6,[[-5991.8,6884.3,.5],[-5988.8,6885.6,.5]],[]],['footway',2.6,[[-5988.8,6885.6,.5],[-5996.8,6902.6,.25],[-6004.7,6919.7,0]],[]],
  ['steps',2.35,[[-6002.3,6906.9,1],[-6006,6914.9,.5],[-6009.8,6922.9,0]],[]],['steps',2.35,[[-6088.7,6871,1],[-6091.2,6876.3,.5],[-6093.8,6881.6,0]],[]]]]
]
// Puente peatonal de la Calle 53 con 36A, de Nicolás de Federmán a la Universidad Nacional (OSM 42825689 y 1017917996, ODbL): rampas a los dos lados.
const pasarela53=['Calle 53 con 36A · puente peatonal',false,[[-1313.2,4765],[-1310,4778.2]],[['footway',2.4,[[-1276.1,4802.6,0],[-1272.7,4812.8,.14],[-1283.8,4824.4,.36],[-1294.9,4836.1,.57],[-1296.5,4834.9,.6],[-1300,4820,.8],[-1304.6,4801,1],[-1308.3,4785.4,1],[-1311.6,4771.6,1],[-1314.7,4758.5,1],[-1317.4,4747.2,.76],[-1320.1,4735.9,.54],[-1316.1,4734.6,.46],[-1311.2,4755.9,0]],[3,5,6,7,8,9,10]]]]
// Puentes peatonales junto a los centros comerciales del sur: ejes de OSM.
const pasarelasSur=[
 ['Carrera 27 Centro Mayor',false,[[-2701.2,12211.6],[-2716.8,12227.4]],[
  ['footway',2.85,[[-2728.6,12239.4,1],[-2689.4,12199.6,1]],[0,1]],
  ['footway',2.2,[[-2689.4,12199.6,1],[-2678.2,12195.1,.75],[-2667,12190.5,.5]],[1]],['footway',2.2,[[-2667,12190.5,.5],[-2668.3,12187.5,.5]],[]],['footway',2.2,[[-2668.3,12187.5,.5],[-2679.4,12192,.25],[-2690.5,12196.4,0]],[]],
  ['footway',2.2,[[-2728.6,12239.4,1],[-2732.9,12248.9,.75],[-2737.2,12258.4,.5]],[1]],['footway',2.2,[[-2737.2,12258.4,.5],[-2734.4,12259.8,.5]],[]],['footway',2.2,[[-2734.4,12259.8,.5],[-2730.2,12251.3,.25],[-2726,12242.8,0]],[]]]]
]
export const pasarelasZonas=[...zonas.flatMap(z=>z.pasarelas??[]),pasarelaCompensar,pasarela53,...pasarelas80,...pasarelasMultiplaza,...pasarelasBoyaca.filter(p=>!/Multiplaza|La Felicidad/.test(p[0])),...pasarelasCali,...pasarelasSur,...pasarelasAutopista]
// Estaciones de TransMilenio sobre un tablero: {id: eje [x,z,h] de la losa}.
export const estacionesElevadas=Object.assign({},...zonas.map(z=>z.estacionesElevadas))
const laderas=zonas.flatMap(z=>z.laderas??[])
// La franja que ciudad_relieve.py aplana junto a la calle quedaba en concreto y terminaba en casillas de 2 m, en
// escalera contra el talud. ¿Va en pasto el punto (x,z) de una celda? Sí, a menos de 26 m de un puente de ladera y a
// más de 1,2 m del borde de toda calle: el andén dibujado tapa la junta.
export function fajaDePasto(i,j,red){
 const X=i*256-128,Z=j*256-243,L=laderas.filter(e=>e.some(([x,z])=>x>X-40&&x<X+296&&z>Z-40&&z<Z+296))
 if(!L.length)return null
 const d2=(e,x,z)=>{let r=1e9;for(let k=1;k<e.length;k++){const [a,b]=e[k-1],u=e[k][0]-a,v=e[k][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));r=min(r,(x-a-u*t)**2+(z-b-v*t)**2)}return r}
 return (x,z)=>L.some(e=>d2(e,x,z)<676)&&!red.some(v=>v[6]!==3&&v[6]!==2&&d2(v[3],x,z)<(v[0]/100+1.2)**2)
}
// Los deprimidos de source/cruces/motor.mjs ciudad: su muro va 10 cm adentro para tapar los dientes del corte.
export const deprimidosCiudad=new Set(ciudad.pasos.map(p=>p[0]))
// Cuadras donde el relieve de IDECA dejó taludes y terrazas y no son ladera oriental ni cauce: con la malla gruesa de lo plano, el
// concreto de base salía entre el pasto de los parques. Lista de source/pisos_encimados.mjs («asoma»).
export const quebradas=new Set('-49_18 -46_59 -39_50 -38_44 -37_-9 -37_43 -34_-8 -33_36 -32_-7 -32_35 -31_28 -31_41 -31_55 -30_27 -30_55 -29_55 -28_-9 -28_37 -28_54 -27_-8 -27_15 -27_53 -26_12 -26_13 -26_14 -26_15 -26_53 -25_-38 -25_-22 -25_-8 -25_11 -25_24 -25_52 -25_53 -24_-19 -24_-16 -24_-7 -24_28 -24_29 -24_35 -24_36 -24_53 -23_-35 -23_-34 -23_-29 -23_-23 -23_-16 -23_-7 -23_-6 -23_-5 -23_24 -23_35 -23_36 -22_-38 -22_-16 -22_-7 -22_16 -22_28 -22_40 -21_-39 -21_-7 -21_-6 -21_16 -21_17 -21_19 -21_20 -21_29 -20_-39 -20_-17 -20_-8 -20_-7 -20_18 -20_19 -19_-6 -19_-5 -19_-3 -19_16 -19_18 -19_32 -18_-40 -18_-6 -18_-5 -18_-4 -18_-2 -18_0 -18_1 -18_14 -17_-14 -17_-13 -17_-5 -17_-4 -17_-3 -17_-2 -17_1 -16_-42 -16_-41 -16_-3 -16_-2 -16_14 -16_15 -16_19 -16_20 -15_-41 -15_1 -15_13 -15_14 -15_15 -15_20 -15_21 -14_12 -14_13 -14_15 -14_22 -13_-20 -13_13 -13_27 -12_-14 -12_-13 -12_2 -12_4 -12_12 -12_13 -12_22 -12_47 -12_58 -12_59 -12_60 -12_61 -11_-13 -11_-12 -11_-11 -11_-2 -11_3 -11_13 -11_22 -11_23 -11_30 -11_31 -11_47 -10_-24 -10_3 -10_4 -10_12 -10_32 -10_48 -10_58 -10_63 -9_12 -9_30 -8_11 -8_12 -8_13 -7_2 -7_5 -7_9 -7_10 -7_13 -7_14 -7_44 -6_5 -6_8 -6_10 -6_11 -6_12 -6_13 -6_14 -6_15 -6_19 -6_22 -6_23 -5_0 -5_2 -5_5 -5_15 -4_3 -4_4 -4_16 -4_20 -3_0 -3_21 -3_27 -3_30 -2_20 -2_23 -2_30 -1_25 -1_27 0_21 0_26 0_30 0_37 0_65 1_31'.split(' '))
// Cuadras donde el agua corre honda bajo una losa.
export const cauces=new Set(zonas.flatMap(z=>z.cauces??[]))
const sendas=zonas.flatMap(z=>z.sendas??[])
// Los pedazos de una ciclorruta o un sendero que quedan por fuera de su losa sobre el agua.
export function senderoARas(r){
 const cerca=sendas.filter(e=>r.some(([x,z])=>Math.hypot(x-e[0][0],z-e[0][1])<400))
 if(!cerca.length)return [r]
 const alto=(x,z)=>cerca.some(e=>e.some((q,i)=>{
  if(!i)return false
  const [a,b]=e[i-1],u=q[0]-a,v=q[1]-b,t=((x-a)*u+(z-b)*v)/(u*u+v*v)
  return t>=0&&t<=1&&Math.hypot(x-a-u*t,z-b-v*t)<.9
 }))
 // Un punto cada metro; de cada racha a ras quedan sus dos puntas y los vértices de siempre.
 const p=[];for(let i=1;i<r.length;i++){const [x,z]=r[i-1],[X,Z]=r[i],n=Math.max(1,Math.ceil(Math.hypot(X-x,Z-z)));for(let k=i>1?1:0;k<=n;k++)p.push([x+(X-x)*k/n,z+(Z-z)*k/n,k%n===0])}
 const partes=[];let parte=null
 p.forEach((q,i)=>{if(alto(q[0],q[1])){parte=null;return}if(!parte)partes.push(parte=[]);parte.push(q)})
 return partes.map(q=>q.filter((v,i)=>v[2]||!i||i===q.length-1).map(v=>[v[0],v[1]])).filter(q=>q.length>1)
}
// {id: camino [x,z,h,medio ancho,suelo]} de la boca de esas estaciones hasta la calle, por encima del puente.
export const salidasElevadas=Object.assign({},...zonas.map(z=>z.salidasElevadas))
export const calzadasZonas=zonas.flatMap(z=>z.calzadasTM??[])
// Bordillo y andén de las vías que subieron a un puente: cada zona da, por sector, los que se retiran y los que los reemplazan.
const cambiosBordillo=Object.assign({},...zonas.map(z=>z.cambiosBordillo))
export const bordillosDeZonas=(bordes,id)=>{
 const c=cambiosBordillo[id]
 return c?[...bordes.filter((_,i)=>!c[0].includes(i)),...c[1].map(r=>r.map(p=>p.slice()))]:bordes
}
// Donde una zona vuelve a trazar los carriles a ras, las losas de los demás archivos se cortan en el borde de su caja.
const cajasCalzada=zonas.flatMap(z=>z.cajasCalzadaTM??[])
// Y las que ya van por una zanja de la zona se quitan tramo por tramo; de cada uno puede quedar lo que sigue a ras.
const quitarTM=new Map(zonas.flatMap(z=>z.calzadasTMQuitar??[]).map(q=>{const [a,b,...ras]=q.split('|');return [a+'|'+b,ras.map(t=>t.split(':').map(Number))]}))
export function fueraDeCalzadas(lista){
 lista=lista.flatMap(via=>{
  const [p,...resto]=via,r=[];let t=[p[0]]
  for(let i=1;i<p.length;i++){
   const [a,b]=[p[i-1],p[i]],ras=quitarTM.get(a.join()+'|'+b.join())
   if(ras){
    const en=v=>v===0?a:v===1?b:[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]
    for(const [v,w] of ras){if(v){if(t.length>1)r.push([t,...resto]);t=[en(v)]}if(w<1)t.push(en(w))}
    if(ras.at(-1)?.[1]!==1){if(t.length>1)r.push([t,...resto]);t=[]}
   }
   t.push(b)
  }
  if(!r.length&&t.length===p.length)return [via]
  if(t.length>1)r.push([t,...resto])
  return r
 })
 return cajasCalzada.reduce((lista,[x0,z0,x1,z1])=>lista.flatMap(via=>{
  const [puntos,...resto]=via
  if(!puntos.some(([x,z],i)=>i&&max(x,puntos[i-1][0])>x0&&min(x,puntos[i-1][0])<x1&&max(z,puntos[i-1][1])>z0&&min(z,puntos[i-1][1])<z1))return [via]
  const r=[];let tramo=[puntos[0]]
  const cerrar=()=>{if(tramo.length>1)r.push([tramo,...resto]);tramo=[]}
  for(let i=1;i<puntos.length;i++){
   const [a,b]=puntos[i-1],[X,Z]=puntos[i],u=X-a,v=Z-b;let t0=0,t1=1
   for(const [p,q] of [[-u,a-x0],[u,x1-a],[-v,b-z0],[v,z1-b]]){
    if(!p){if(q<0)t1=-1}else if(p<0)t0=max(t0,q/p);else t1=min(t1,q/p)
   }
   if(t0>=t1){tramo.push(puntos[i]);continue}
   if(t0>0)tramo.push([a+u*t0,b+v*t0])
   else tramo=[]
   cerrar()
   tramo=t1<1?[[a+u*t1,b+v*t1],puntos[i]]:[]
  }
  cerrar()
  return r
 }),lista)
}
export const aspectosZonas=Object.assign({},...zonas.map(z=>z.aspectos))
// Árboles, postes y mobiliario no van dentro ni debajo de una rampa o un carril nuevo.
const huellas=[...tablerosZonas.map(t=>[t[7],t[3]]),...calzadasZonas.map(([e])=>[e,1.7])].map(([e,w])=>{
 const xs=e.map(p=>p[0]),zs=e.map(p=>p[1])
 return [e,w,min(...xs)-9,min(...zs)-9,max(...xs)+9,max(...zs)+9]
})
export const bajoTableroZona=(x,z,m=.1)=>huellas.some(([e,w,a,b,c,d])=>x>a&&x<c&&z>b&&z<d&&e.some(([X,Z],i)=>{
 if(!i)return false
 const [u,v]=e[i-1],p=X-u,q=Z-v,k=max(0,min(1,((x-u)*p+(z-v)*q)/(p*p+q*q||1)))
 return Math.hypot(x-u-k*p,z-v-k*q)<w+m
}))
// Sectores que toca alguna huella.
const sectoresDe=([a,b,c,d])=>{
 const r=[];for(let i=floor((a+128)/256);i<=floor((c+128)/256);i++)for(let j=floor((b+243)/256);j<=floor((d+243)/256);j++)r.push(i+'_'+j);return r
}
const conHuella=new Set(huellas.flatMap(h=>sectoresDe(h.slice(2))))
// Sectores de las zonas que volvieron a trazar sus carriles de TransMilenio: ahí ciudad.js no levanta el
// respaldo del andén por dentro de la losa de los buses.
const conCarril=new Set(zonas.filter(z=>z.cajasCalzadaTM).flatMap(z=>[...z.cajasCalzadaTM.flatMap(sectoresDe),...Object.keys(z.excavaciones),...z.tableros.flatMap(t=>t[7].flatMap(([x,z])=>sectoresDe([x,z,x,z])))]))
export const arbolesFueraDeZonas=(id,lista)=>conHuella.has(id)?lista.filter(([x,z])=>!bajoTableroZona(x,z,2.6)):lista
export function despejarZonas(vias,id){
 if(conCarril.has(id))vias.zonaTM=true
 if(!conHuella.has(id))return
 const antes=vias.bajoTablero
 vias.bajoTablero=(x,z,m)=>bajoTableroZona(x,z)||!!antes?.(x,z,m)
}
